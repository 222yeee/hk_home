"""
로컬 GPU용 AI 이미지 생성 — RealVisXL V5.0 Lightning (SDXL, OpenRAIL++), API 키·계정 불필요.
저사양 GPU(4GB)에서도 CPU 오프로딩으로 동작한다. (GTX 1050 Ti 기준 장당 수 분)

  pip install torch --index-url https://download.pytorch.org/whl/cu126
  pip install diffusers transformers accelerate safetensors torchsde truststore
  python scripts/ai-images/generate_local.py [--only id1,id2] [--force] [--seed-offset N]

원본은 scripts/ai-images/.raw/<id>.webp 로 저장되고, `node scripts/ai-images/optimize.mjs` 로 최적화한다.
manifest.json의 프롬프트를 공유하므로 generate.py(FLUX)로 다시 생성해도 파일 구조는 같다.
"""
import argparse
import json
import math
import sys
import time
from pathlib import Path

try:
    import truststore

    truststore.inject_into_ssl()
except ImportError:
    pass

import torch
from diffusers import DPMSolverMultistepScheduler, StableDiffusionXLPipeline

HERE = Path(__file__).resolve().parent
RAW = HERE / ".raw"
MODEL = "SG161222/RealVisXL_V5.0_Lightning"
STYLE = "RAW documentary photo, natural light, muted desaturated colors, realistic, sharp focus"
NEGATIVE = (
    "text, letters, words, logo, watermark, signage, brand name, numbers, cartoon, illustration, cgi, 3d render, "
    "painting, hdr, oversharpened, oversaturated, deformed machine, extra arms, duplicated boom, distorted, blurry, lowres, bad anatomy"
)


def sdxl_size(w: int, h: int) -> tuple[int, int]:
    """manifest 비율을 유지하며 약 1MP(64 배수)로 맞춘다."""
    scale = math.sqrt(1024 * 1024 / (w * h))
    return int(round(w * scale / 64) * 64), int(round(h * scale / 64) * 64)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", default="")
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--seed-offset", type=int, default=0)
    ap.add_argument("--steps", type=int, default=6)
    args = ap.parse_args()

    manifest = json.loads((HERE / "manifest.json").read_text(encoding="utf-8"))
    only = {s for s in args.only.split(",") if s}
    RAW.mkdir(exist_ok=True)

    pipe = StableDiffusionXLPipeline.from_pretrained(MODEL, torch_dtype=torch.float16, variant="fp16", use_safetensors=True)
    pipe.scheduler = DPMSolverMultistepScheduler.from_config(
        pipe.scheduler.config, algorithm_type="sde-dpmsolver++", use_karras_sigmas=True
    )
    # SDXL VAE는 fp16에서 NaN이 날 수 있어 디코딩은 fp32로
    pipe.vae.to(torch.float32)
    pipe.vae.enable_tiling()
    if torch.cuda.is_available() and torch.cuda.get_device_properties(0).total_memory < 8 * 1024**3:
        pipe.enable_sequential_cpu_offload()
    else:
        pipe.to("cuda" if torch.cuda.is_available() else "cpu")

    for item in manifest["items"]:
        if only and item["id"] not in only:
            continue
        out = RAW / f"{item['id']}.webp"
        if out.exists() and not args.force:
            continue
        w, h = sdxl_size(item["w"], item["h"])
        seed = item["seed"] + args.seed_offset
        t = time.time()
        latents = pipe(
            prompt=f"{item['prompt']}, {STYLE}",
            negative_prompt=NEGATIVE,
            width=w,
            height=h,
            num_inference_steps=args.steps,
            guidance_scale=1.8,
            generator=torch.Generator("cpu").manual_seed(seed),
            output_type="latent",
        ).images
        with torch.no_grad():
            latents = latents.to(device=pipe.vae.device if pipe.vae.device.type != "meta" else "cpu", dtype=torch.float32)
            image = pipe.vae.decode(latents / pipe.vae.config.scaling_factor, return_dict=False)[0]
        image = pipe.image_processor.postprocess(image, output_type="pil")[0]
        image.save(out, quality=95)
        print(f"ok   {item['id']} {w}x{h} {time.time() - t:.0f}s", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
