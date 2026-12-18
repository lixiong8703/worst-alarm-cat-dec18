// raster.ts — zero-dependency deterministic rasterizer + PNG encoder.
// Signed-distance shapes with 1px anti-aliasing over an RGB buffer.
import { deflateSync } from "node:zlib";

export const W = 1024, H = 1024;
export type C = [number, number, number];
export const hex = (s: string): C =>
  [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16)];

export class Canvas {
  buf = new Uint8Array(W * H * 3);
  blend(x: number, y: number, c: C, a: number) {
    if (x < 0 || y < 0 || x >= W || y >= H || a <= 0) return;
    if (a > 1) a = 1;
    const i = (y * W + x) * 3, b = this.buf;
    b[i] += (c[0] - b[i]) * a;
    b[i + 1] += (c[1] - b[i + 1]) * a;
    b[i + 2] += (c[2] - b[i + 2]) * a;
  }
  // filled shape from a distance function over a bbox; d<0 inside
  shape(x0: number, y0: number, x1: number, y1: number, c: C, alpha: number,
        d: (x: number, y: number) => number) {
    const xa = Math.max(0, Math.floor(x0)), xb = Math.min(W - 1, Math.ceil(x1));
    const ya = Math.max(0, Math.floor(y0)), yb = Math.min(H - 1, Math.ceil(y1));
    for (let y = ya; y <= yb; y++) for (let x = xa; x <= xb; x++) {
      const dist = d(x + 0.5, y + 0.5);
      if (dist < 0.6) this.blend(x, y, c, alpha * Math.max(0, Math.min(1, 0.5 - dist)));
    }
  }
  circle(cx: number, cy: number, r: number, c: C, a = 1) {
    this.shape(cx - r - 1, cy - r - 1, cx + r + 1, cy + r + 1, c, a,
      (x, y) => Math.hypot(x - cx, y - cy) - r);
  }
  ring(cx: number, cy: number, r: number, w: number, c: C, a = 1) {
    const R = r + w / 2;
    this.shape(cx - R - 1, cy - R - 1, cx + R + 1, cy + R + 1, c, a,
      (x, y) => Math.abs(Math.hypot(x - cx, y - cy) - r) - w / 2);
  }
  ellipse(cx: number, cy: number, rx: number, ry: number, c: C, a = 1, rot = 0) {
    const R = Math.max(rx, ry), cs = Math.cos(-rot), sn = Math.sin(-rot);
    this.shape(cx - R - 1, cy - R - 1, cx + R + 1, cy + R + 1, c, a, (x, y) => {
      const dx = x - cx, dy = y - cy;
      const u = (dx * cs - dy * sn) / rx, v = (dx * sn + dy * cs) / ry;
      return (Math.hypot(u, v) - 1) * Math.min(rx, ry);
    });
  }
  rrect(x: number, y: number, w: number, h: number, r: number, c: C, a = 1) {
    this.shape(x - 1, y - 1, x + w + 1, y + h + 1, c, a, (px, py) => {
      const qx = Math.abs(px - (x + w / 2)) - (w / 2 - r);
      const qy = Math.abs(py - (y + h / 2)) - (h / 2 - r);
      return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
    });
  }
  rect(x: number, y: number, w: number, h: number, c: C, a = 1) { this.rrect(x, y, w, h, 0.01, c, a); }
  segDist(px: number, py: number, x1: number, y1: number, x2: number, y2: number) {
    const dx = x2 - x1, dy = y2 - y1, L = dx * dx + dy * dy || 1;
    let t = ((px - x1) * dx + (py - y1) * dy) / L; t = t < 0 ? 0 : t > 1 ? 1 : t;
    return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
  }
  line(x1: number, y1: number, x2: number, y2: number, w: number, c: C, a = 1) {
    const r = w / 2;
    this.shape(Math.min(x1, x2) - r - 1, Math.min(y1, y2) - r - 1,
               Math.max(x1, x2) + r + 1, Math.max(y1, y2) + r + 1, c, a,
               (x, y) => this.segDist(x, y, x1, y1, x2, y2) - r);
  }
  // polyline through points (for tails, cords, motion trails)
  path(pts: [number, number][], w: number, c: C, a = 1) {
    for (let i = 1; i < pts.length; i++)
      this.line(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], w, c, a);
  }
  poly(pts: [number, number][], c: C, a = 1) {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const p of pts) {
      x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]);
      x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]);
    }
    this.shape(x0 - 1, y0 - 1, x1 + 1, y1 + 1, c, a, (x, y) => {
      let inside = false, md = 1e9;
      for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
        const [xi, yi] = pts[i], [xj, yj] = pts[j];
        if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
        md = Math.min(md, this.segDist(x, y, xi, yi, xj, yj));
      }
      return inside ? -md : md;
    });
  }
  arc(cx: number, cy: number, r: number, a0: number, a1: number, w: number, c: C, alpha = 1) {
    const n = Math.max(8, Math.floor(Math.abs(a1 - a0) * r / 6));
    let px = cx + r * Math.cos(a0), py = cy + r * Math.sin(a0);
    for (let i = 1; i <= n; i++) {
      const t = a0 + (a1 - a0) * i / n;
      const x = cx + r * Math.cos(t), y = cy + r * Math.sin(t);
      this.line(px, py, x, y, w, c, alpha); px = x; py = y;
    }
  }
  // quadratic-bezier-ish sampled curve
  curve(x0: number, y0: number, cx: number, cy: number, x1: number, y1: number,
        w: number, c: C, a = 1) {
    let px = x0, py = y0;
    for (let i = 1; i <= 24; i++) {
      const t = i / 24, u = 1 - t;
      const x = u * u * x0 + 2 * u * t * cx + t * t * x1;
      const y = u * u * y0 + 2 * u * t * cy + t * t * y1;
      this.line(px, py, x, y, w, c, a); px = x; py = y;
    }
  }
  drop(x: number, y: number, s: number, c: C, a = 1) {
    this.poly([[x, y - s * 1.5], [x - s * 0.62, y + s * 0.25], [x + s * 0.62, y + s * 0.25]], c, a);
    this.circle(x, y + s * 0.28, s * 0.62, c, a);
    this.circle(x - s * 0.22, y + s * 0.35, s * 0.16, hex("#ffffff"), a * 0.85);
  }
  star(x: number, y: number, r: number, c: C, a = 1) {
    const pts: [number, number][] = [];
    for (let i = 0; i < 10; i++) {
      const t = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
      pts.push([x + rr * Math.cos(t), y + rr * Math.sin(t)]);
    }
    this.poly(pts, c, a);
  }
  // vertical gradient band
  vgrad(y0: number, y1: number, top: C, bot: C) {
    for (let y = Math.floor(y0); y < y1; y++) {
      const t = (y - y0) / (y1 - y0);
      this.rect(0, y, W, 1.2, [
        top[0] + (bot[0] - top[0]) * t,
        top[1] + (bot[1] - top[1]) * t,
        top[2] + (bot[2] - top[2]) * t,
      ]);
    }
  }
}

// ---------- PNG encode (hand-written, deterministic) ----------
const crcTable = new Int32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  crcTable[n] = c;
}
function crc32(data: Uint8Array) {
  let c = 0xffffffff;
  for (let i = 0; i < data.length; i++) c = crcTable[(c ^ data[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type: string, data: Uint8Array) {
  const out = new Uint8Array(12 + data.length);
  const dv = new DataView(out.buffer);
  dv.setUint32(0, data.length);
  for (let i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i);
  out.set(data, 8);
  dv.setUint32(8 + data.length, crc32(out.subarray(4, 8 + data.length)));
  return out;
}
export function encodePng(cv: Canvas): Buffer {
  const raw = new Uint8Array(H * (1 + W * 3));
  for (let y = 0; y < H; y++) {
    const ro = y * (1 + W * 3);
    raw[ro] = 1; // Sub filter
    for (let x = 0; x < W * 3; x++) {
      const v = cv.buf[y * W * 3 + x];
      const left = x >= 3 ? cv.buf[y * W * 3 + x - 3] : 0;
      raw[ro + 1 + x] = (v - left) & 0xff;
    }
  }
  const ihdr = new Uint8Array(13);
  const dv = new DataView(ihdr.buffer);
  dv.setUint32(0, W); dv.setUint32(4, H);
  ihdr[8] = 8; ihdr[9] = 2; // 8-bit RGB
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", new Uint8Array(0)),
  ]);
}
