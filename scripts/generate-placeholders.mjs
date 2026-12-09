// 임시 이미지(SVG) 생성 스크립트
// 실제 사진·AI 생성 사진 확보 전까지 레이아웃 확인용으로 사용한다.
// 실행: node scripts/generate-placeholders.mjs  → public/images/placeholder/*.svg
// 실제 현장 사진이 아니며, 시공 실적·장비 보유·면허의 증빙으로 사용하지 않는다.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "images", "placeholder");
mkdirSync(OUT, { recursive: true });

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const P = {
  dusk: { skyTop: "#9FB0B8", skyBottom: "#E9E6DD", ground: "#7D776B", far: "#B9BDB9", mid: "#5D6B73", near: "#2F3E49" },
  day: { skyTop: "#B7C6CC", skyBottom: "#F1EEE6", ground: "#8A8478", far: "#C6C9C4", mid: "#6A7880", near: "#34444F" },
  night: { skyTop: "#14222D", skyBottom: "#3D4F59", ground: "#2A2D2C", far: "#33434D", mid: "#253540", near: "#111B23" },
};

function svg(w, h, defs, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice">
<defs>
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.07 0"/></filter>
<radialGradient id="sun" cx="0.78" cy="0.22" r="0.55"><stop offset="0" stop-color="#FFF8E8" stop-opacity="0.75"/><stop offset="1" stop-color="#FFF8E8" stop-opacity="0"/></radialGradient>
<linearGradient id="haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0.55" stop-color="#FFFFFF" stop-opacity="0"/><stop offset="1" stop-color="#E9E6DD" stop-opacity="0.35"/></linearGradient>
${defs}
</defs>
${body}
<rect width="${w}" height="${h}" filter="url(#grain)"/>
</svg>
`;
}

function sky(w, h, p) {
  return `<rect width="${w}" height="${h}" fill="${p.skyBottom}"/>
<rect width="${w}" height="${h}" fill="url(#skyg)"/>
<rect width="${w}" height="${h}" fill="url(#sun)"/>`;
}
function skyDef(p) {
  return `<linearGradient id="skyg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.skyTop}"/><stop offset="1" stop-color="${p.skyBottom}"/></linearGradient>`;
}

function skyline(w, gy, color, r, count, minH, maxH) {
  let out = "";
  let x = -20;
  for (let i = 0; i < count && x < w; i++) {
    const bw = 40 + r() * 90;
    const bh = minH + r() * (maxH - minH);
    out += `<rect x="${x.toFixed(0)}" y="${(gy - bh).toFixed(0)}" width="${bw.toFixed(0)}" height="${bh.toFixed(0)}" fill="${color}"/>`;
    x += bw + r() * 12;
  }
  return out;
}

let clipId = 0;
function building(x, gy, bw, bh, color, winColor, r, broken = 0) {
  const id = `b${clipId++}`;
  const top = gy - bh;
  let poly;
  if (broken > 0) {
    const bx = x + bw * (1 - broken);
    const pts = [[x, gy], [x, top], [bx, top]];
    let cx = bx;
    let cy = top;
    const steps = 7;
    for (let i = 1; i <= steps; i++) {
      cx = bx + ((x + bw - bx) * i) / steps;
      cy = top + (bh * 0.75 * i) / steps + (r() - 0.5) * 40;
      pts.push([cx, cy]);
    }
    pts.push([x + bw, gy]);
    poly = pts.map((p) => p.map((v) => v.toFixed(0)).join(",")).join(" ");
  } else {
    poly = `${x},${gy} ${x},${top} ${x + bw},${top} ${x + bw},${gy}`;
  }
  let wins = "";
  const floors = Math.max(3, Math.floor(bh / 46));
  const cols = Math.max(3, Math.floor(bw / 42));
  for (let f = 0; f < floors; f++) {
    for (let c = 0; c < cols; c++) {
      const wx = x + 14 + (c * (bw - 28)) / cols;
      const wy = top + 16 + (f * (bh - 30)) / floors;
      const dark = r() > 0.55;
      wins += `<rect x="${wx.toFixed(0)}" y="${wy.toFixed(0)}" width="${((bw - 28) / cols - 10).toFixed(0)}" height="${(bh / floors - 20).toFixed(0)}" fill="${dark ? "#1E2A33" : winColor}" opacity="${dark ? 0.55 : 0.5}"/>`;
    }
    wins += `<rect x="${x}" y="${(top + (f * (bh - 30)) / floors + 6).toFixed(0)}" width="${bw}" height="4" fill="#000" opacity="0.12"/>`;
  }
  return `<clipPath id="${id}"><polygon points="${poly}"/></clipPath>
<polygon points="${poly}" fill="${color}"/>
<g clip-path="url(#${id})">${wins}<rect x="${x}" y="${top}" width="${(bw * 0.18).toFixed(0)}" height="${bh}" fill="#000" opacity="0.12"/></g>`;
}

function rubble(x0, x1, gy, r, n, colors, maxSize = 46) {
  let out = "";
  for (let i = 0; i < n; i++) {
    const cx = x0 + r() * (x1 - x0);
    const s = 8 + r() * maxSize;
    const cy = gy - r() * s * 0.6;
    const pts = [];
    const k = 4 + Math.floor(r() * 3);
    for (let j = 0; j < k; j++) {
      const a = (j / k) * Math.PI * 2 + r() * 0.5;
      const rr = s * (0.5 + r() * 0.5);
      pts.push(`${(cx + Math.cos(a) * rr).toFixed(0)},${(cy + Math.sin(a) * rr * 0.6).toFixed(0)}`);
    }
    out += `<polygon points="${pts.join(" ")}" fill="${colors[Math.floor(r() * colors.length)]}"/>`;
  }
  return out;
}

function pile(cx, gy, pw, ph, color) {
  return `<path d="M${cx - pw / 2},${gy} Q${cx - pw / 4},${gy - ph * 1.1} ${cx},${gy - ph} Q${cx + pw / 4},${gy - ph * 0.9} ${cx + pw / 2},${gy} Z" fill="${color}"/>`;
}

// 굴삭기 실루엣 (상호·로고 없음)
function excavator(x, gy, s, flip = false, reach = 0) {
  const body = "#C6922F";
  const dark = "#262C30";
  const t = flip ? `translate(${x},${gy}) scale(${-s},${s})` : `translate(${x},${gy}) scale(${s})`;
  const armTipX = 330 + reach * 60;
  const armTipY = -60 - reach * 120;
  return `<g transform="${t}">
<rect x="-10" y="-46" width="250" height="46" rx="23" fill="${dark}"/>
<rect x="6" y="-38" width="218" height="30" rx="15" fill="#3A4247"/>
${[20, 60, 100, 140, 180, 214].map((cx) => `<circle cx="${cx}" cy="-23" r="11" fill="#1A1F22"/>`).join("")}
<rect x="40" y="-66" width="150" height="22" fill="${dark}"/>
<path d="M18,-70 L18,-130 L150,-130 L196,-110 L196,-70 Z" fill="${body}"/>
<rect x="18" y="-128" width="30" height="58" fill="#A67824"/>
<path d="M110,-196 L176,-196 L196,-170 L196,-128 L110,-128 Z" fill="${body}"/>
<path d="M122,-188 L170,-188 L184,-170 L184,-140 L122,-140 Z" fill="#3E4A52" opacity="0.85"/>
<path d="M176,-140 L200,-150 L${armTipX - 80},${armTipY - 150} L${armTipX - 60},${armTipY - 128} L210,-112 Z" fill="${body}"/>
<path d="M${armTipX - 80},${armTipY - 150} L${armTipX - 56},${armTipY - 142} L${armTipX + 8},${armTipY} L${armTipX - 12},${armTipY + 6} Z" fill="${body}"/>
<path d="M${armTipX - 16},${armTipY - 4} L${armTipX + 34},${armTipY + 6} L${armTipX + 26},${armTipY + 52} L${armTipX - 10},${armTipY + 40} Z" fill="${dark}"/>
<path d="M${armTipX - 6},${armTipY + 40} l6,14 l6,-12 l6,14 l6,-12 l6,10" stroke="${dark}" stroke-width="5" fill="none"/>
<path d="M186,-146 L${armTipX - 70},${armTipY - 136}" stroke="#7A5A1C" stroke-width="7"/>
</g>`;
}

function truck(x, gy, s) {
  const dark = "#232A2F";
  return `<g transform="translate(${x},${gy}) scale(${s})">
<path d="M0,-60 L0,-170 L280,-170 L300,-150 L300,-60 Z" fill="#4E5E68"/>
<path d="M10,-160 L286,-160" stroke="#3A4852" stroke-width="6"/>
<rect x="306" y="-150" width="110" height="90" rx="8" fill="#D7D5CE"/>
<path d="M330,-140 L400,-140 L410,-108 L330,-108 Z" fill="#3E4A52"/>
<rect x="-6" y="-66" width="430" height="20" fill="${dark}"/>
${[50, 110, 250, 360].map((cx) => `<circle cx="${cx}" cy="-30" r="30" fill="#15191C"/><circle cx="${cx}" cy="-30" r="12" fill="#5B6268"/>`).join("")}
</g>`;
}

function steelFrame(x, gy, fw, fh, bays, levels, color, r, partial = 0) {
  let out = "";
  const bw = fw / bays;
  const lh = fh / levels;
  for (let i = 0; i <= bays; i++) {
    const colH = i / bays > 1 - partial ? fh * (0.35 + r() * 0.3) : fh;
    out += `<rect x="${(x + i * bw - 6).toFixed(0)}" y="${(gy - colH).toFixed(0)}" width="12" height="${colH.toFixed(0)}" fill="${color}"/>`;
  }
  for (let l = 1; l <= levels; l++) {
    const y = gy - l * lh;
    for (let i = 0; i < bays; i++) {
      if ((i + 1) / bays > 1 - partial && l > levels * 0.4) continue;
      out += `<rect x="${(x + i * bw).toFixed(0)}" y="${(y - 5).toFixed(0)}" width="${bw.toFixed(0)}" height="10" fill="${color}"/>`;
      if ((i + l) % 2 === 0) {
        out += `<line x1="${(x + i * bw).toFixed(0)}" y1="${y.toFixed(0)}" x2="${(x + (i + 1) * bw).toFixed(0)}" y2="${(y + lh).toFixed(0)}" stroke="${color}" stroke-width="4" opacity="0.8"/>`;
      }
    }
  }
  return out;
}

function tank(x, gy, tw, th, color) {
  return `<rect x="${x}" y="${gy - th}" width="${tw}" height="${th}" fill="${color}"/>
<ellipse cx="${x + tw / 2}" cy="${gy - th}" rx="${tw / 2}" ry="${tw * 0.12}" fill="${color}"/>
${[0.25, 0.5, 0.75].map((f) => `<rect x="${x}" y="${(gy - th * f).toFixed(0)}" width="${tw}" height="3" fill="#000" opacity="0.15"/>`).join("")}`;
}

function ground(w, h, gy, p) {
  return `<rect x="0" y="${gy}" width="${w}" height="${h - gy}" fill="${p.ground}"/>
<rect x="0" y="${gy}" width="${w}" height="${(h - gy) * 0.35}" fill="#000" opacity="0.08"/>`;
}

// ---------- Scenes ----------
function sceneDemolition(w, h, { seed = 1, palette = "dusk", stage = "during", excavatorX = 0.56, scale = 1 } = {}) {
  const p = P[palette];
  const r = rng(seed);
  const gy = h * 0.78;
  let b = sky(w, h, p);
  b += skyline(w, gy - 20, p.far, r, 30, h * 0.12, h * 0.3);
  b += `<rect width="${w}" height="${h}" fill="url(#haze)"/>`;
  b += ground(w, h, gy, p);
  const bx = w * 0.16;
  const bw = w * 0.42;
  if (stage === "before") {
    b += building(bx, gy, bw, h * 0.5, p.mid, "#C9D0D2", r, 0);
  } else if (stage === "during") {
    b += building(bx, gy, bw, h * 0.5, p.mid, "#C9D0D2", r, 0.55);
    b += pile(bx + bw * 0.95, gy + 4, bw * 0.7, h * 0.12, "#8F8A80");
    b += rubble(bx + bw * 0.5, bx + bw * 1.4, gy + 6, r, 60, ["#9A958B", "#6F6B63", "#B4AFA4", "#585650"]);
  } else {
    b += pile(w * 0.42, gy + 4, w * 0.5, h * 0.05, "#8F8A80");
    b += rubble(w * 0.1, w * 0.8, gy + 10, r, 40, ["#9A958B", "#6F6B63", "#B4AFA4"], 20);
  }
  if (stage !== "before") b += excavator(w * excavatorX, gy + 8, (h / 900) * 1.35 * scale, false, stage === "during" ? 0.5 : 0);
  b += rubble(0, w, h * 0.97, r, 30, ["#6F6B63", "#585650", "#8F8A80"], 30);
  return svg(w, h, skyDef(p), b);
}

function sceneInterior(w, h, { seed = 2, stage = "during" } = {}) {
  const r = rng(seed);
  const vx0 = w * 0.3, vx1 = w * 0.7, vy0 = h * 0.28, vy1 = h * 0.7;
  let b = `<rect width="${w}" height="${h}" fill="#D9D5CB"/>`;
  b += `<polygon points="0,0 ${w},0 ${vx1},${vy0} ${vx0},${vy0}" fill="#B9B4A9"/>`;
  b += `<polygon points="0,0 ${vx0},${vy0} ${vx0},${vy1} 0,${h}" fill="#C9C4B9"/>`;
  b += `<polygon points="${w},0 ${vx1},${vy0} ${vx1},${vy1} ${w},${h}" fill="#AFAA9F"/>`;
  b += `<polygon points="0,${h} ${vx0},${vy1} ${vx1},${vy1} ${w},${h}" fill="#8C877C"/>`;
  b += `<rect x="${vx0}" y="${vy0}" width="${vx1 - vx0}" height="${vy1 - vy0}" fill="#CFCAC0"/>`;
  b += `<rect x="${vx0 + (vx1 - vx0) * 0.18}" y="${vy0 + (vy1 - vy0) * 0.15}" width="${(vx1 - vx0) * 0.64}" height="${(vy1 - vy0) * 0.5}" fill="#F4F1E8"/>`;
  b += `<line x1="${w / 2}" y1="${vy0 + (vy1 - vy0) * 0.15}" x2="${w / 2}" y2="${vy0 + (vy1 - vy0) * 0.65}" stroke="#9B968B" stroke-width="5"/>`;
  b += `<polygon points="${vx0 + (vx1 - vx0) * 0.18},${vy0 + (vy1 - vy0) * 0.65} ${vx1 - (vx1 - vx0) * 0.18},${vy0 + (vy1 - vy0) * 0.65} ${w * 0.86},${h} ${w * 0.14},${h}" fill="#FFF8E8" opacity="0.18"/>`;
  for (let i = 1; i < 6; i++) {
    const t = i / 6;
    b += `<line x1="${(w * t).toFixed(0)}" y1="0" x2="${(vx0 + (vx1 - vx0) * t).toFixed(0)}" y2="${vy0}" stroke="#8E897E" stroke-width="10"/>`;
  }
  if (stage !== "after") {
    for (let i = 0; i < 4; i++) {
      const sx = w * 0.04 + i * w * 0.055;
      b += `<line x1="${sx}" y1="${h * 0.08 + i * 14}" x2="${sx + w * 0.02}" y2="${h * 0.85 - i * 20}" stroke="#7E796E" stroke-width="6" opacity="${stage === "before" ? 0 : 0.8}"/>`;
    }
  }
  if (stage === "before") {
    b += `<rect x="${w * 0.04}" y="${h * 0.12}" width="${w * 0.2}" height="${h * 0.55}" fill="#E5E1D7" opacity="0.9"/>`;
    b += `<rect x="${w * 0.76}" y="${h * 0.12}" width="${w * 0.2}" height="${h * 0.55}" fill="#DAD6CC" opacity="0.9"/>`;
    b += `<rect x="${w * 0.36}" y="${h * 0.74}" width="${w * 0.28}" height="${h * 0.08}" fill="#6E6A61"/>`;
  } else if (stage === "during") {
    b += rubble(w * 0.05, w * 0.95, h * 0.95, r, 90, ["#A29D92", "#7C776D", "#BDB8AD", "#5F5B54"], 34);
    b += pile(w * 0.22, h * 0.98, w * 0.3, h * 0.12, "#9A958B");
    b += pile(w * 0.74, h * 0.98, w * 0.26, h * 0.09, "#8C877C");
  } else {
    b += rubble(w * 0.2, w * 0.8, h * 0.97, r, 12, ["#A29D92", "#7C776D"], 12);
  }
  return svg(w, h, "", b);
}

function sceneIndustrial(w, h, { seed = 3, palette = "day", stage = "during" } = {}) {
  const p = P[palette];
  const r = rng(seed);
  const gy = h * 0.8;
  let b = sky(w, h, p);
  b += skyline(w, gy - 10, p.far, r, 22, h * 0.06, h * 0.18);
  b += `<rect x="${w * 0.78}" y="${h * 0.12}" width="${w * 0.035}" height="${gy - h * 0.12}" fill="${p.mid}"/>`;
  b += tank(w * 0.66, gy, w * 0.1, h * 0.32, p.mid);
  b += `<rect width="${w}" height="${h}" fill="url(#haze)"/>`;
  b += ground(w, h, gy, p);
  const partial = stage === "before" ? 0 : stage === "during" ? 0.4 : 0.9;
  if (stage !== "after") b += steelFrame(w * 0.08, gy, w * 0.52, h * 0.56, 6, 4, p.near, r, partial);
  else b += steelFrame(w * 0.08, gy, w * 0.2, h * 0.2, 2, 1, p.near, r, 0);
  if (stage !== "before") {
    b += rubble(w * 0.35, w * 0.75, gy + 8, r, 50, ["#5E676C", "#7C776D", "#3F474C", "#9A958B"], 30);
    b += excavator(w * 0.6, gy + 6, (h / 900) * 1.15, false, 0.8);
  }
  return svg(w, h, skyDef(p), b);
}

function concreteTexture(x, y, cw, ch, r, n = 260) {
  let out = `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="#A7A399"/>`;
  for (let i = 0; i < n; i++) {
    out += `<circle cx="${(x + r() * cw).toFixed(0)}" cy="${(y + r() * ch).toFixed(0)}" r="${(1 + r() * 4).toFixed(1)}" fill="${r() > 0.5 ? "#8E8A80" : "#BDB9AF"}" opacity="0.7"/>`;
  }
  return out;
}

function sawBlade(cx, cy, rad) {
  const teeth = 36;
  let d = "";
  for (let i = 0; i < teeth; i++) {
    const a0 = (i / teeth) * Math.PI * 2;
    const a1 = ((i + 0.5) / teeth) * Math.PI * 2;
    const x0 = cx + Math.cos(a0) * rad, y0 = cy + Math.sin(a0) * rad;
    const x1 = cx + Math.cos(a1) * (rad + 12), y1 = cy + Math.sin(a1) * (rad + 12);
    d += `${i === 0 ? "M" : "L"}${x0.toFixed(1)},${y0.toFixed(1)} L${x1.toFixed(1)},${y1.toFixed(1)} `;
  }
  return `<path d="${d}Z" fill="#9AA3A8"/>
<circle cx="${cx}" cy="${cy}" r="${rad - 4}" fill="#B7BEC2"/>
<circle cx="${cx}" cy="${cy}" r="${rad * 0.75}" fill="none" stroke="#8D969B" stroke-width="3"/>
<circle cx="${cx}" cy="${cy}" r="${rad * 0.22}" fill="#3B4349"/>
<circle cx="${cx}" cy="${cy}" r="${rad * 0.08}" fill="#B7BEC2"/>`;
}

function sceneCutting(w, h, { seed = 4, wide = false } = {}) {
  const r = rng(seed);
  let b = `<rect width="${w}" height="${h}" fill="#4A565D"/>`;
  b += concreteTexture(0, 0, w, h * 0.82, r, wide ? 420 : 300);
  b += `<rect x="0" y="${h * 0.82}" width="${w}" height="${h * 0.18}" fill="#5E5A52"/>`;
  b += `<rect x="${w * 0.52}" y="0" width="8" height="${h * 0.82}" fill="#2C3136" opacity="0.85"/>`;
  b += `<rect x="${w * 0.08}" y="${h * 0.16}" width="${w * 0.84}" height="20" fill="#3B4349"/>`;
  b += `<rect x="${w * 0.08}" y="${h * 0.16 + 26}" width="${w * 0.84}" height="6" fill="#2A3035"/>`;
  b += sawBlade(w * 0.52, h * 0.45, h * 0.3);
  b += `<rect x="${w * 0.47}" y="${h * 0.12}" width="${w * 0.1}" height="${h * 0.1}" rx="6" fill="#262C30"/>`;
  b += `<rect x="${w * 0.5}" y="${h * 0.2}" width="${w * 0.04}" height="${h * 0.22}" fill="#2F363B"/>`;
  for (let i = 0; i < 70; i++) {
    const a = Math.PI * (0.55 + r() * 0.35);
    const len = 30 + r() * 120;
    const sx = w * 0.52 + Math.cos(a) * h * 0.3;
    const sy = h * 0.45 + Math.sin(a) * h * 0.3;
    b += `<line x1="${sx.toFixed(0)}" y1="${sy.toFixed(0)}" x2="${(sx + Math.cos(a) * len).toFixed(0)}" y2="${(sy + Math.sin(a) * len).toFixed(0)}" stroke="#F1F3F2" stroke-width="${(1 + r() * 2).toFixed(1)}" opacity="${(0.25 + r() * 0.4).toFixed(2)}"/>`;
  }
  b += `<rect width="${w}" height="${h}" fill="url(#sun)" opacity="0.5"/>`;
  return svg(w, h, "", b);
}

function sceneWireSaw(w, h, { seed = 5, stage = "during" } = {}) {
  const r = rng(seed);
  let b = `<rect width="${w}" height="${h}" fill="#D8D4CA"/>`;
  b += `<rect x="0" y="${h * 0.74}" width="${w}" height="${h * 0.26}" fill="#8A8478"/>`;
  const bx = w * 0.2, by = h * 0.22, bw = w * 0.5, bh = h * 0.52;
  b += concreteTexture(bx, by, bw, bh, r, 220);
  b += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="none" stroke="#7B776D" stroke-width="4"/>`;
  if (stage === "after") {
    b += `<rect x="${bx + bw * 0.55}" y="${by}" width="6" height="${bh}" fill="#2C3136"/>`;
  } else {
    b += `<rect x="${bx + bw * 0.55}" y="${by + bh * 0.35}" width="6" height="${bh * 0.65}" fill="#2C3136"/>`;
  }
  const px = w * 0.84, py = h * 0.58;
  b += `<rect x="${w * 0.76}" y="${h * 0.62}" width="${w * 0.18}" height="${h * 0.12}" rx="6" fill="#3B4349"/>`;
  b += `<circle cx="${px}" cy="${py}" r="${h * 0.07}" fill="#2A3035"/><circle cx="${px}" cy="${py}" r="${h * 0.03}" fill="#9AA3A8"/>`;
  b += `<circle cx="${w * 0.8}" cy="${h * 0.34}" r="${h * 0.04}" fill="#2A3035"/>`;
  const wy = stage === "after" ? by : by + bh * 0.35;
  b += `<path d="M${px},${py - h * 0.07} L${w * 0.8},${h * 0.3} L${bx + bw * 0.55},${wy} L${bx + bw * 0.55 + 3},${by + bh} L${px},${py + h * 0.07}" fill="none" stroke="#1E2327" stroke-width="5"/>`;
  b += rubble(w * 0.15, w * 0.75, h * 0.8, r, 20, ["#A29D92", "#7C776D"], 16);
  return svg(w, h, "", b);
}

function sceneExcavator(w, h, { seed = 6, palette = "day" } = {}) {
  const p = P[palette];
  const r = rng(seed);
  const gy = h * 0.8;
  let b = sky(w, h, p);
  b += skyline(w, gy - 10, p.far, r, 26, h * 0.08, h * 0.22);
  b += `<rect width="${w}" height="${h}" fill="url(#haze)"/>`;
  b += ground(w, h, gy, p);
  b += excavator(w * 0.14, gy + 10, (h / 900) * 1.7, false, 0.3);
  b += rubble(w * 0.6, w, gy + 10, r, 30, ["#9A958B", "#6F6B63"], 26);
  return svg(w, h, skyDef(p), b);
}

function sceneTruck(w, h, { seed = 7, palette = "day" } = {}) {
  const p = P[palette];
  const r = rng(seed);
  const gy = h * 0.82;
  let b = sky(w, h, p);
  b += skyline(w, gy - 10, p.far, r, 26, h * 0.08, h * 0.22);
  b += `<rect width="${w}" height="${h}" fill="url(#haze)"/>`;
  b += ground(w, h, gy, p);
  b += pile(w * 0.22, gy - h * 0.2 * 0 + 2, w * 0.3, h * 0.1, "#8F8A80");
  b += truck(w * 0.14, gy + 4, (h / 900) * 1.55);
  return svg(w, h, skyDef(p), b);
}

function sceneDocument(w, h, { title, sub }) {
  let b = `<rect width="${w}" height="${h}" fill="#E7E5DE"/>`;
  const px = w * 0.1, py = h * 0.06, pw = w * 0.8, ph = h * 0.88;
  b += `<rect x="${px + 8}" y="${py + 10}" width="${pw}" height="${ph}" fill="#000" opacity="0.08"/>`;
  b += `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" fill="#FCFBF7"/>`;
  b += `<rect x="${px + 24}" y="${py + 24}" width="${pw - 48}" height="${ph - 48}" fill="none" stroke="#C9C6BB" stroke-width="3"/>`;
  b += `<text x="${w / 2}" y="${py + 120}" text-anchor="middle" font-family="Pretendard, 'Malgun Gothic', sans-serif" font-size="44" font-weight="700" fill="#5B6670">${title}</text>`;
  for (let i = 0; i < 9; i++) {
    const y = py + 210 + i * 64;
    b += `<rect x="${px + 70}" y="${y}" width="${pw * 0.22}" height="16" fill="#D9D6CC"/>`;
    b += `<rect x="${px + 90 + pw * 0.24}" y="${y}" width="${pw * (0.25 + ((i * 37) % 30) / 100)}" height="16" fill="#E6E3DA"/>`;
  }
  b += `<g transform="translate(${w / 2},${h * 0.52}) rotate(-28)"><text text-anchor="middle" font-family="Pretendard, Arial, sans-serif" font-size="150" font-weight="800" fill="#456B60" opacity="0.22" letter-spacing="12">SAMPLE</text></g>`;
  b += `<rect x="${px + 60}" y="${py + ph - 170}" width="${pw - 120}" height="96" fill="#172B3A"/>`;
  b += `<text x="${w / 2}" y="${py + ph - 128}" text-anchor="middle" font-family="Pretendard, 'Malgun Gothic', sans-serif" font-size="32" font-weight="700" fill="#FFFFFF">SAMPLE · 교체 예정</text>`;
  b += `<text x="${w / 2}" y="${py + ph - 90}" text-anchor="middle" font-family="Pretendard, 'Malgun Gothic', sans-serif" font-size="22" fill="#C9D3D9">${sub}</text>`;
  return svg(w, h, "", b);
}

function sceneBooklet(w, h) {
  let b = `<rect width="${w}" height="${h}" fill="#E7E5DE"/>`;
  const px = w * 0.16, py = h * 0.08, pw = w * 0.68, ph = h * 0.84;
  b += `<rect x="${px + 10}" y="${py + 14}" width="${pw}" height="${ph}" rx="18" fill="#000" opacity="0.12"/>`;
  b += `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="18" fill="#22394A"/>`;
  b += `<rect x="${px}" y="${py}" width="28" height="${ph}" rx="10" fill="#172B3A"/>`;
  b += `<rect x="${px + 60}" y="${py + 60}" width="${pw - 100}" height="${ph - 120}" rx="8" fill="none" stroke="#5E7684" stroke-width="2"/>`;
  b += `<text x="${px + pw / 2 + 14}" y="${py + ph * 0.36}" text-anchor="middle" font-family="Pretendard, 'Malgun Gothic', sans-serif" font-size="46" font-weight="700" fill="#D9E1E6">면허 수첩</text>`;
  b += `<text x="${px + pw / 2 + 14}" y="${py + ph * 0.36 + 56}" text-anchor="middle" font-family="Pretendard, 'Malgun Gothic', sans-serif" font-size="24" fill="#8FA4B0">샘플 자리표시 이미지</text>`;
  b += `<g transform="translate(${px + pw / 2 + 14},${py + ph * 0.62}) rotate(-24)"><text text-anchor="middle" font-family="Pretendard, Arial, sans-serif" font-size="110" font-weight="800" fill="#FFFFFF" opacity="0.16" letter-spacing="10">SAMPLE</text></g>`;
  b += `<rect x="${px + 70}" y="${py + ph - 190}" width="${pw - 112}" height="80" fill="#F5F5F0"/>`;
  b += `<text x="${px + pw / 2 + 14}" y="${py + ph - 140}" text-anchor="middle" font-family="Pretendard, 'Malgun Gothic', sans-serif" font-size="28" font-weight="700" fill="#172B3A">SAMPLE · 교체 예정</text>`;
  return svg(w, h, "", b);
}

// ---------- Asset list ----------
const W169 = [1600, 900];
const W43 = [1200, 900];
const W32 = [1200, 800];
const W34 = [900, 1200];

const assets = {
  "hero-poster": () => sceneDemolition(...W169, { seed: 11, palette: "dusk", stage: "during", excavatorX: 0.6, scale: 1.05 }),
  "service-business": () => sceneDemolition(...W43, { seed: 21, palette: "day", stage: "during", excavatorX: 0.5 }),
  "service-property": () => sceneInterior(...W43, { seed: 22, stage: "during" }),
  "service-industrial": () => sceneIndustrial(...W43, { seed: 23, palette: "day", stage: "during" }),
  "technology-cutting": () => sceneCutting(...W43, { seed: 31 }),
  "technology-wire-saw": () => sceneWireSaw(...W43, { seed: 32, stage: "during" }),
  "technology-structure": () => sceneDemolition(...W43, { seed: 33, palette: "dusk", stage: "during", excavatorX: 0.48 }),
  "equipment-excavator-01": () => sceneExcavator(...W43, { seed: 41 }),
  "equipment-cutter-01": () => sceneCutting(...W43, { seed: 42 }),
  "equipment-wire-saw-01": () => sceneWireSaw(...W43, { seed: 43, stage: "after" }),
  "equipment-truck-01": () => sceneTruck(...W43, { seed: 44 }),
  "cta-background": () => sceneDemolition(...W169, { seed: 51, palette: "night", stage: "during", excavatorX: 0.62 }),
  "about-field": () => sceneIndustrial(...W169, { seed: 52, palette: "dusk", stage: "during" }),
  "license-registration": () => sceneDocument(...W34, { title: "건설업 등록증", sub: "실제 등록증 확보 후 교체" }),
  "license-booklet": () => sceneBooklet(...W34),
};

const projectScenes = [
  (stage, seed) => (stage === "before" ? sceneCutting(...W32, { seed }) : sceneWireSaw(...W32, { seed, stage: "after" })),
  (stage, seed) => sceneIndustrial(...W32, { seed, palette: "day", stage: stage === "before" ? "before" : "after" }),
  (stage, seed) => sceneInterior(...W32, { seed, stage: stage === "before" ? "before" : "after" }),
  (stage, seed) => sceneDemolition(...W32, { seed, palette: "day", stage: stage === "before" ? "before" : "after", excavatorX: 0.58 }),
  (stage, seed) => sceneWireSaw(...W32, { seed, stage: stage === "before" ? "during" : "after" }),
  (stage, seed) => sceneDemolition(...W32, { seed, palette: "dusk", stage: stage === "before" ? "before" : "during", excavatorX: 0.52 }),
];
projectScenes.forEach((fn, i) => {
  const id = String(i + 1).padStart(3, "0");
  assets[`project-${id}-before`] = () => fn("before", 100 + i);
  assets[`project-${id}-after`] = () => fn("after", 100 + i);
});

for (const [name, make] of Object.entries(assets)) {
  writeFileSync(join(OUT, `${name}.svg`), make());
}
console.log(`Generated ${Object.keys(assets).length} placeholder SVGs → ${OUT}`);
