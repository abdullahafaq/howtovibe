// Animated dot fields for the home page. Canvas only, pauses off-screen, still frame for reduced motion.

type Opts = { gap: number; text?: string; mode: "field" | "word" };

const PALETTE = ["#ff7a4d", "#f0568c", "#8b6cff", "#38bdf8"];

function hexToRgb(h: string) {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
const RGB = PALETTE.map(hexToRgb);
const mix = (t: number) => {
  // t in [0,1] across the palette
  const x = Math.min(0.9999, Math.max(0, t)) * (RGB.length - 1);
  const i = Math.floor(x), f = x - i;
  const a = RGB[i], b = RGB[i + 1];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
};

export function dotField(canvas: HTMLCanvasElement, opts: Opts) {
  const ctx = canvas.getContext("2d")!;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w = 0, h = 0, dpr = 1, cols = 0, rows = 0;
  let mask: Uint8Array | null = null;
  let mx = -9999, my = -9999, raf = 0, visible = true, t0 = performance.now();

  const light = () => document.documentElement.dataset.theme === "light";

  function buildMask() {
    if (opts.mode !== "word" || !opts.text) { mask = null; return; }
    const off = document.createElement("canvas");
    off.width = cols; off.height = rows;
    const o = off.getContext("2d")!;
    o.fillStyle = "#000";
    let size = rows * 0.95;
    o.font = `800 ${size}px Figtree, system-ui, sans-serif`;
    const tw = o.measureText(opts.text).width;
    if (tw > cols * 0.96) { size *= (cols * 0.96) / tw; o.font = `800 ${size}px Figtree, system-ui, sans-serif`; }
    o.textAlign = "center";
    o.textBaseline = "middle";
    o.fillText(opts.text, cols / 2, rows * 0.54);
    const data = o.getImageData(0, 0, cols, rows).data;
    mask = new Uint8Array(cols * rows);
    for (let i = 0; i < cols * rows; i++) mask[i] = data[i * 4 + 3] > 110 ? 1 : 0;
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

  function frame(now: number) {
    const t = reduce ? 0 : (now - t0) / 1000;
    ctx.clearRect(0, 0, w, h);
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
