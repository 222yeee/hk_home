// AI 생성 원본(scripts/ai-images/.raw) → public/images/ai/ 최적화 webp
// 실행: node scripts/ai-images/optimize.mjs
// - 사진류: 품질 80 webp, 최대 폭 1920
// - 등록증·면허 수첩: 코드로 그린 SAMPLE 문서형 예시 (AI 생성 아님, 번호·직인·QR 없음)
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const HERE = dirname(fileURLToPath(import.meta.url));
const RAW = join(HERE, ".raw");
const OUT = join(HERE, "..", "..", "public", "images", "ai");
const manifest = JSON.parse(readFileSync(join(HERE, "manifest.json"), "utf8"));

let done = 0;
for (const item of manifest.items) {
  const src = join(RAW, `${item.id}.webp`);
  if (!existsSync(src)) continue;
  const dest = join(OUT, `${item.out}.webp`);
  mkdirSync(dirname(dest), { recursive: true });
  let img = sharp(src);
  if (item.flip) img = img.flop();
  // 로컬 생성본(약 1MP)은 표시 크기에 맞춰 확대, FLUX 원본은 그대로 축소
  await img.resize({ width: item.w >= 1700 ? 1920 : 1440 }).webp({ quality: 80, effort: 5 }).toFile(dest);
  done++;
}

// ---- 문서형 SAMPLE 이미지 (AI 생성 아님 — 코드로 그린 예시. 번호·직인·QR 없음) ----
const FONT = "Pretendard, 'Malgun Gothic', sans-serif";
const W = 900, H = 1200;
function registrationSvg() {
  const lines = Array.from({ length: 9 }, (_, i) => {
    const y = 420 + i * 56;
    return `<rect x="250" y="${y}" width="110" height="10" rx="2" fill="#a9aea7" opacity=".55"/>
<rect x="390" y="${y}" width="${150 + ((i * 53) % 110)}" height="10" rx="2" fill="#a9aea7" opacity=".38"/>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
<defs><filter id="s" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="18" stdDeviation="22" flood-color="#0f1e29" flood-opacity=".28"/></filter>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a3a46"/><stop offset="1" stop-color="#15232e"/></linearGradient>
<linearGradient id="pp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfaf5"/><stop offset="1" stop-color="#efede4"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/>
<g filter="url(#s)"><rect x="170" y="130" width="560" height="940" fill="url(#pp)"/></g>
<rect x="196" y="156" width="508" height="888" fill="none" stroke="#b9b49f" stroke-width="2"/>
<rect x="204" y="164" width="492" height="872" fill="none" stroke="#cfcab6" stroke-width="1"/>
<text x="450" y="300" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="44" fill="#2f3b44" letter-spacing="6">건설업 등록증</text>
<rect x="390" y="330" width="120" height="2" fill="#b9b49f"/>
${lines}
<g transform="rotate(-30 450 600)"><text x="450" y="650" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="150" fill="#456b60" opacity=".28" letter-spacing="10">SAMPLE</text></g>
<rect x="230" y="930" width="440" height="66" fill="#172b3a"/>
<text x="450" y="972" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="24" fill="#fff">SAMPLE · 실제 문서로 교체 예정</text>
</svg>`;
}
function bookletSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
<defs><filter id="s" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="22" stdDeviation="26" flood-color="#000" flood-opacity=".3"/></filter>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ecebe4"/><stop offset="1" stop-color="#d9d8cf"/></linearGradient>
<linearGradient id="cv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22384a"/><stop offset="1" stop-color="#132330"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/>
<g filter="url(#s)"><rect x="200" y="150" width="500" height="900" rx="10" fill="url(#cv)"/></g>
<rect x="200" y="150" width="34" height="900" rx="6" fill="#0d1922" opacity=".7"/>
<rect x="262" y="190" width="408" height="820" rx="4" fill="none" stroke="#8a9aa6" stroke-opacity=".45" stroke-width="2"/>
<text x="466" y="520" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="46" fill="#e9e6dd" letter-spacing="6">건설업 면허 수첩</text>
<rect x="406" y="552" width="120" height="2" fill="#8a9aa6" opacity=".7"/>
<g transform="rotate(-30 466 640)"><text x="466" y="690" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" font-size="140" fill="#ffffff" opacity=".16" letter-spacing="10">SAMPLE</text></g>
<rect x="276" y="900" width="380" height="62" fill="#f5f5f0"/>
<text x="466" y="940" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="22" fill="#172b3a">SAMPLE · 실제 문서로 교체 예정</text>
</svg>`;
}
for (const [name, svg] of [["license-registration", registrationSvg()], ["license-booklet", bookletSvg()]]) {
  const dest = join(OUT, "license", `${name}.webp`);
  mkdirSync(dirname(dest), { recursive: true });
  await sharp(Buffer.from(svg)).webp({ quality: 88 }).toFile(dest);
  done++;
}

console.log(`optimized ${done} images → public/images/ai/`);
