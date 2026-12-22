// Vectorise the official logo (rendered from the Corporate Profile PDF) into clean SVG paths.
// Usage: node _legacy/tools/trace-logo.cjs <hires.png> <out.json>
// Requires: sharp (project dep) + potrace (installed with --no-save).
const sharp = require("sharp");
const potrace = require("potrace");
const fs = require("node:fs");

const [src, out] = process.argv.slice(2);
const BG = [230, 230, 230];
const COLORS = { gray: [109, 110, 113], navy: [31, 61, 73], steel: [62, 116, 150] };
const OUT_W = 600; // viewBox width of the full logo

function trace(mask, W, H) {
  return new Promise(async (resolve, reject) => {
    const png = await sharp(mask, { raw: { width: W, height: H, channels: 1 } }).png().toBuffer();
    const t = new potrace.Potrace({ turdSize: 30, optTolerance: 0.25, alphaMax: 1, threshold: 128, blackOnWhite: true });
    t.loadImage(png, (err) => {
      if (err) return reject(err);
      const tag = t.getPathTag("#000");
      const d = /d="([^"]+)"/.exec(tag)[1];
      resolve(d);
    });
  });
}

function rescale(d, ox, oy, s) {
  // potrace emits absolute M/L/C commands; numbers alternate x,y.
  let isX = true;
  return d
    .replace(/-?\d+(\.\d+)?/g, (m) => {
      const v = parseFloat(m);
      const r = isX ? (v - ox) * s : (v - oy) * s;
      isX = !isX;
      return String(Math.round(r * 100) / 100);
    })
    .replace(/\s+/g, " ")
    .trim();
}

(async () => {
  const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height;
  const cls = new Uint8Array(W * H); // 0 bg, 1 gray, 2 navy, 3 steel
  const names = ["gray", "navy", "steel"];
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 3;
      const p = [data[i] - BG[0], data[i + 1] - BG[1], data[i + 2] - BG[2]];
      let best = 0, br = 1e9, ba = 0;
      names.forEach((n, k) => {
        const c = COLORS[n];
        const v = [c[0] - BG[0], c[1] - BG[1], c[2] - BG[2]];
        const vv = v[0] * v[0] + v[1] * v[1] + v[2] * v[2];
        let a = (p[0] * v[0] + p[1] * v[1] + p[2] * v[2]) / vv;
        a = Math.max(0, Math.min(1, a));
        const r = Math.hypot(p[0] - a * v[0], p[1] - a * v[1], p[2] - a * v[2]);
        if (r < br - 0.5 || (Math.abs(r - br) <= 0.5 && a > ba)) { br = r; best = k + 1; ba = a; }
      });
      cls[y * W + x] = ba >= 0.5 ? best : 0;
    }
  }

  // content bounding box
  let x0 = W, x1 = 0, y0 = H, y1 = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (cls[y * W + x]) {
    if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
  }

  // geometry landmarks (fractions measured on the 2599x1472 render)
  const yBeamCut = Math.round(H * (574 / 1472)); // below the flat beam ends: hangers start
  const yNavySplit = Math.round(H * (800 / 1472)); // LR monogram above, wordmark below
  const yOverlap = Math.round(H * (552 / 1472));
  const cx = Math.round((x0 + x1) / 2);

  // knob column extents right under the beam (so the hanger masks can overlap the beam a little)
  const rowK = yBeamCut + 4;
  const ext = { L: [W, 0], R: [W, 0] };
  for (let x = 0; x < W; x++) if (cls[rowK * W + x] === 1) {
    const side = x < cx ? "L" : "R";
    if (x < ext[side][0]) ext[side][0] = x;
    if (x > ext[side][1]) ext[side][1] = x;
  }

  const mk = () => Buffer.alloc(W * H, 255);
  const masks = { lrTop: mk(), lrBottom: mk(), wordmark: mk(), beam: mk(), scaleL: mk(), scaleR: mk() };
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const c = cls[y * W + x];
      if (!c) continue;
      const i = y * W + x;
      if (c === 2) (y < yNavySplit ? masks.lrTop : masks.wordmark)[i] = 0;
      else if (c === 3) masks.lrBottom[i] = 0;
      else {
        if (y < yBeamCut) masks.beam[i] = 0;
        if (y >= yBeamCut) (x < cx ? masks.scaleL : masks.scaleR)[i] = 0;
        else if (y >= yOverlap) {
          if (x >= ext.L[0] && x <= ext.L[1]) masks.scaleL[i] = 0;
          if (x >= ext.R[0] && x <= ext.R[1]) masks.scaleR[i] = 0;
        }
      }
    }
  }

  const s = OUT_W / (x1 - x0 + 1);
  const result = {
    viewBox: [0, 0, OUT_W, Math.round((y1 - y0 + 1) * s * 100) / 100],
    colors: { navy: "#1F3D49", steel: "#3E7496", gray: "#6D6E71" },
    landmarks: {
      beamCenter: [Math.round((cx - x0) * s * 100) / 100, Math.round((H * (540 / 1472) - y0) * s * 100) / 100],
      monogramBottom: Math.round((H * (760 / 1472) - y0) * s * 100) / 100,
      beamBottom: Math.round((yBeamCut - y0) * s * 100) / 100,
      wordmarkTop: Math.round((H * (880 / 1472) - y0) * s * 100) / 100,
      wordmarkBottom: Math.round((H * (1150 / 1472) - y0) * s * 100) / 100,
    },
    paths: {},
  };
  for (const [k, m] of Object.entries(masks)) {
    const d = await trace(m, W, H);
    result.paths[k] = rescale(d, x0, y0, s);
    console.log(k, "path chars:", result.paths[k].length);
  }
  fs.writeFileSync(out, JSON.stringify(result, null, 2));
  console.log("bbox", x0, y0, x1, y1, "scale", s.toFixed(4), "viewBox", result.viewBox.join(" "));
})();
