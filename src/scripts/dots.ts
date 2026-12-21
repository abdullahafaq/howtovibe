// Animated dot fields for the home page. Canvas only, pauses off-screen, still frame for reduced motion.

type Opts = { gap: number; text?: string; mode: "field" | "word" | "dither"; palette?: string[] };

const PALETTE = ["#ff7a4d", "#f0568c", "#8b6cff", "#38bdf8"];

function hexToRgb(h: string) {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
const mixer = (RGB: number[][]) => (t: number) => {
  // t in [0,1] across the palette
  const x = Math.min(0.9999, Math.max(0, t)) * (RGB.length - 1);
  const i = Math.floor(x), f = x - i;
  const a = RGB[i], b = RGB[i + 1];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
};

// Original mini agents, drawn as dot pixel art. "#" = body, "o" = eye.
const SPRITES = [
  ["..#.#..", ".#####.", "##o#o##", "#######", ".#...#."],
  [".###.", "#####", "#o#o#", "#####", "#.#.#"],
  ["..#..", ".###.", "#o#o#", ".###.", "#...#"],
  ["#....", "##...", "#o#..", "####.", "#.##."],
];

type Critter = { x: number; dir: number; speed: number; phase: number; sprite: string[]; color: number[] };

export function dotField(canvas: HTMLCanvasElement, opts: Opts) {
  const ctx = canvas.getContext("2d")!;
  const RGB = (opts.palette ?? PALETTE).map(hexToRgb);
  const mix = mixer(RGB);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w = 0, h = 0, dpr = 1, cols = 0, rows = 0;
  let mask: Uint8Array | null = null;
  let tops: number[] = [];
  let critters: Critter[] = [];
  let mx = -9999, my = -9999, raf = 0, visible = true, t0 = performance.now(), last = performance.now();

  const light = () => document.documentElement.dataset.theme === "light";

  function buildMask() {
    if (opts.mode !== "word" || !opts.text) { mask = null; return; }
    const off = document.createElement("canvas");
    off.width = cols; off.height = rows;
    const o = off.getContext("2d")!;
    o.fillStyle = "#000";
    let size = rows * 0.78;
    o.font = `800 ${size}px Figtree, system-ui, sans-serif`;
    const tw = o.measureText(opts.text).width;
    if (tw > cols * 0.96) { size *= (cols * 0.96) / tw; o.font = `800 ${size}px Figtree, system-ui, sans-serif`; }
    o.textAlign = "center";
    o.textBaseline = "middle";
    o.fillText(opts.text, cols / 2, rows * 0.62);
    const data = o.getImageData(0, 0, cols, rows).data;
    mask = new Uint8Array(cols * rows);
    for (let i = 0; i < cols * rows; i++) mask[i] = data[i * 4 + 3] > 110 ? 1 : 0;
    // Surface of the letters: the first filled row in each column (-1 for gaps).
    tops = Array.from({ length: cols }, (_, x) => {
      for (let y = 0; y < rows; y++) if (mask![y * cols + x]) return y;
      return -1;
    });
    const filled = tops.map((v, i) => (v >= 0 ? i : -1)).filter((i) => i >= 0);
    const first = filled[0] ?? 0, last = filled[filled.length - 1] ?? cols - 1;
    critters = SPRITES.map((sprite, i) => ({
      x: first + ((last - first) * (i + 0.5)) / SPRITES.length,
      dir: i % 2 ? -1 : 1,
      speed: 2.2 + i * 0.55,
      phase: i * 1.7,
      sprite,
      color: RGB[i % RGB.length],
    }));
    (critters as any).first = first;
    (critters as any).last = last;
  }

  // Height of the letter surface at a column, bridging gaps between letters.
  function surface(x: number) {
    const c = Math.max(0, Math.min(cols - 1, Math.round(x)));
    if (tops[c] >= 0) return tops[c];
    let l = c, r = c;
    while (l > 0 && tops[l] < 0) l--;
    while (r < cols - 1 && tops[r] < 0) r++;
    const tl = tops[l] >= 0 ? tops[l] : tops[r], tr = tops[r] >= 0 ? tops[r] : tops[l];
    const f = r === l ? 0 : (c - l) / (r - l);
    return tl + (tr - tl) * f - Math.sin(f * Math.PI) * 4; // arc over the gap
  }

  function drawCritters(t: number, dt: number) {
    if (!critters.length) return;
    const g = opts.gap;
    const first = (critters as any).first as number, last = (critters as any).last as number;
    for (const c of critters) {
      const w = c.sprite[0].length;
      if (!reduce) {
        c.x += c.dir * c.speed * dt;
        if (c.x < first + 1) { c.x = first + 1; c.dir = 1; }
        if (c.x > last - w) { c.x = last - w; c.dir = -1; }
      }
      const cx = (c.x + w / 2) * g;
      const baseRow = surface(c.x + w / 2);
      const near = Math.max(0, 1 - Math.hypot(cx - mx, baseRow * g - my) / 140);
      const hop = reduce ? 0 : Math.abs(Math.sin(t * 3.2 + c.phase)) * (1.6 + near * 4);
      const topRow = baseRow - c.sprite.length - hop;
      c.sprite.forEach((line, sy) => {
        for (let sx = 0; sx < line.length; sx++) {
          const ch = line[c.dir < 0 ? line.length - 1 - sx : sx];
          if (ch === ".") continue;
          const px = (c.x + sx) * g + g / 2, py = (topRow + sy) * g + g / 2;
          ctx.fillStyle = ch === "o" ? (light() ? "#161514" : "#f6f5f2") : `rgb(${c.color[0]},${c.color[1]},${c.color[2]})`;
          ctx.beginPath();
          ctx.arc(px, py, g * 0.42, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    }
  }

  function resize() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    w = r.width; h = r.height;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(w / opts.gap); rows = Math.ceil(h / opts.gap);
    buildMask();
  }

  // 4x4 Bayer matrix for an ordered-dither glow.
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

  function dither(t: number) {
    const g = opts.gap, cx = w / 2, cy = h / 2;
    const rx = w * 0.5, ry = h * 0.5;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const px = x * g, py = y * g;
        const d = Math.hypot((px - cx) / rx, (py - cy) / ry);
        const ring = Math.max(0, 1 - d) ** 0.9;
        const wave = 0.75 + 0.25 * Math.sin(x * 0.09 + t * 0.8) * Math.cos(y * 0.11 - t * 0.5);
        const near = Math.max(0, 1 - Math.hypot(px - mx, py - my) / 160) * 0.5;
        const v = Math.min(1, ring * wave * 1.7 + near);
        if (v <= BAYER[(y & 3) * 4 + (x & 3)]) continue;
        const c = mix(((px / w) * 0.7 + (py / h) * 0.3 + t * 0.02) % 1);
        ctx.fillStyle = `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${0.45 + 0.5 * v})`;
        ctx.fillRect(px, py, g * 0.62, g * 0.62);
      }
    }
  }

  function frame(now: number) {
    const t = reduce ? 0 : (now - t0) / 1000;
    ctx.clearRect(0, 0, w, h);
    if (opts.mode === "dither") {
      dither(t);
      if (!reduce && visible) raf = requestAnimationFrame(frame);
      return;
    }
    const isLight = light();
    const g = opts.gap;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const px = x * g + g / 2, py = y * g + g / 2;
        const dx = px - mx, dy = py - my;
        const near = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / 180);
        const wave = 0.5 + 0.5 * Math.sin(x * 0.16 + t * 0.9) * Math.cos(y * 0.2 - t * 0.6);
        const inWord = mask ? mask[y * cols + x] === 1 : false;
        let r: number, a: number, col: number[];
        if (opts.mode === "word") {
          if (inWord) {
            r = g * (0.24 + 0.14 * wave + 0.2 * near);
            a = 0.55 + 0.35 * wave + 0.3 * near;
            col = mix((x / cols) * 0.85 + 0.1 * Math.sin(t * 0.5 + y * 0.1));
          } else {
            r = g * (0.07 + 0.05 * wave + 0.22 * near);
            a = 0.08 + 0.1 * wave + 0.5 * near;
            col = near > 0.05 ? mix(x / cols) : isLight ? [120, 113, 105] : [140, 136, 128];
          }
        } else {
          const fade = 1 - Math.min(1, Math.hypot(px - w * 0.72, py - h * 0.42) / (Math.max(w, h) * 0.7));
          r = g * (0.06 + 0.07 * wave * fade + 0.2 * near);
          a = (0.12 + 0.32 * wave) * fade + 0.6 * near;
          col = wave * fade > 0.55 || near > 0.05 ? mix((x / cols + t * 0.03) % 1) : isLight ? [120, 113, 105] : [150, 146, 138];
        }
        if (a < 0.02) continue;
        ctx.fillStyle = `rgba(${col[0] | 0},${col[1] | 0},${col[2] | 0},${Math.min(1, a) * (isLight ? 0.85 : 1)})`;
        ctx.beginPath();
        ctx.arc(px, py, Math.max(0.6, r), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (opts.mode === "word") drawCritters(t, dt);
    if (!reduce && visible) raf = requestAnimationFrame(frame);
  }

  const start = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); };
  const host = canvas.parentElement!;
  host.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    mx = e.clientX - r.left; my = e.clientY - r.top;
    if (reduce) start();
  });
  host.addEventListener("pointerleave", () => { mx = my = -9999; if (reduce) start(); });
  new ResizeObserver(() => { resize(); start(); }).observe(canvas);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); }).observe(canvas);
  new MutationObserver(() => start()).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  document.fonts?.ready.then(() => { buildMask(); start(); });
  resize();
  start();
}
