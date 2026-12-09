"""
AI 시각 자료 생성 스크립트 — FLUX.1-schnell (Apache-2.0) 공개 Hugging Face Space 사용.

  pip install gradio_client truststore
  python scripts/ai-images/generate.py [--only id1,id2] [--force] [--seed-offset N]

- 원본(.webp)은 scripts/ai-images/.raw/ 에 저장된다(커밋 제외).
- 이후 `node scripts/ai-images/optimize.mjs` 로 public/images/ai/ 에 최적화본을 만든다.
- 유료 서비스·API 키를 사용하지 않는다. 익명 GPU 할당량이 소진되면 중단되며, 다시 실행하면 이어서 생성한다.
- 생성물은 개발·디자인 검수용 예시이며 실제 시공 실적·보유 장비·면허의 증빙으로 사용하지 않는다.
"""
import argparse
import json
import os
import shutil
import sys
import time
from pathlib import Path

try:
    import truststore  # 사내 인증서 환경에서 Windows 인증서 저장소로 TLS 검증

    truststore.inject_into_ssl()
except ImportError:
    pass

from gradio_client import Client

HERE = Path(__file__).resolve().parent
RAW = HERE / ".raw"
SPACE = "black-forest-labs/FLUX.1-schnell"


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", default="")
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--seed-offset", type=int, default=0)
    args = ap.parse_args()

    manifest = json.loads((HERE / "manifest.json").read_text(encoding="utf-8"))
    only = {s for s in args.only.split(",") if s}
    RAW.mkdir(exist_ok=True)
    # 익명 사용은 ZeroGPU 실행 횟수가 매우 적다. 무료 계정 토큰(HF_TOKEN)이 있으면 할당량이 늘어난다.
    client = Client(SPACE, verbose=False, token=os.environ.get("HF_TOKEN") or None)

    for item in manifest["items"]:
        if only and item["id"] not in only:
            continue
        out = RAW / f"{item['id']}.webp"
        if out.exists() and not args.force:
            continue
        prompt = f"{item['prompt']}, {manifest['style']}"
        seed = item["seed"] + args.seed_offset
        for attempt in range(3):
            try:
                result, _ = client.predict(
                    prompt=prompt,
                    seed=seed,
                    randomize_seed=False,
                    width=item["w"],
                    height=item["h"],
                    num_inference_steps=4,
                    api_name="/infer",
                )
                path = result["path"] if isinstance(result, dict) else result
                shutil.copy(path, out)
                print(f"ok   {item['id']}", flush=True)
                break
            except Exception as e:  # noqa: BLE001
                msg = str(e)
                print(f"fail {item['id']} ({attempt + 1}/3): {msg[:200]}", flush=True)
                if "quota" in msg.lower() or "limit" in msg.lower():
                    print("GPU quota exhausted - set HF_TOKEN or retry later.", flush=True)
                    return 2
                time.sleep(5)
    return 0


if __name__ == "__main__":
    sys.exit(main())
