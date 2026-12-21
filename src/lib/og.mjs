// Social cards (1200x630 PNG by default). Used by the /og/*.png pages and scripts/brand.mjs.
// satori lays the card out as SVG with text turned into paths, then sharp turns it into a PNG.
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import satori from "satori";
import sharp from "sharp";

const require = createRequire(import.meta.url);
const woff = (pkg, file) => readFileSync(require.resolve(`@fontsource/${pkg}/files/${file}`));
const fonts = [
  { name: "Figtree", data: woff("figtree", "figtree-latin-500-normal.woff"), weight: 500, style: "normal" },
  { name: "Figtree", data: woff("figtree", "figtree-latin-700-normal.woff"), weight: 700, style: "normal" },
  { name: "Figtree", data: woff("figtree", "figtree-latin-800-normal.woff"), weight: 800, style: "normal" },
  { name: "Mono", data: woff("jetbrains-mono", "jetbrains-mono-latin-400-normal.woff"), weight: 400, style: "normal" },
];

const INK = "#141312";
const PAPER = "#F6F5F2";
const MUTED = "#A9A39A";
const FAINT = "#6E6860";
const ORANGE = "#FF7A4D";
const TOOLS = [
  ["specstarter", "#3B82F6"],
  ["groundwork", "#10B981"],
  ["vibepatrol", "#FF6A3D"],
];

// Chapter colours, matching the [data-hue] colours in theme.css, lifted for a dark card.
const HUES = {
  start: "#A8B0BD", plan: "#60A5FA", structure: "#2DD4BF", prompting: "#FBBF24",
  agents: "#F472B6", extend: "#A3E635", security: "#F87171", ship: "#4ADE80",
  "after-launch": "#22D3EE", tutorial: ORANGE, advanced: "#9CC7F2", toolkit: "#E7E5E4", reference: "#A8B0BD",
};

const MARK = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#24211E"/><path d="M15 21.5 25.5 32 15 42.5" fill="none" stroke="${PAPER}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M31 37.5c3.2-5.5 6.4-5.5 9.6 0s6.4 5.5 9.4 0" fill="none" stroke="${ORANGE}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const uri = (svg) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

// An ordered-dither glow of dots, like the one behind the landing page hero.
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function ditherField(width, height, color, fx, fy, reach) {
  const gap = 15;
  let dots = "";
  for (let y = gap / 2, row = 0; y < height; y += gap, row++) {
    for (let x = gap / 2, col = 0; x < width; x += gap, col++) {
      const d = Math.hypot((x - fx) / reach, (y - fy) / (reach * 0.8));
      const v = Math.max(0, 1 - d);
      const t = (BAYER[(row % 4) * 4 + (col % 4)] + 0.5) / 16;
      if (v * v * 1.15 > t) dots += `<circle cx="${x}" cy="${y}" r="${(1.6 + v * 2.2).toFixed(2)}" fill="${color}" fill-opacity="${(0.18 + v * 0.62).toFixed(2)}"/>`;
    }
  }
  return uri(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${dots}</svg>`);
}

const h = (type, style, children = "") => ({ type, props: { style, children } });
const img = (src, width, height, style = {}) => ({ type: "img", props: { src, width, height, style } });
const clip = (text, max) =>
  text.length <= max ? text : `${text.slice(0, text.lastIndexOf(" ", max)).replace(/[,;:]$/, "")}...`;

const brandRow = (extra) =>
  h("div", { display: "flex", alignItems: "center", gap: 18 }, [
    img(uri(MARK), 58, 58),
    h("div", { fontSize: 36, fontWeight: 800, letterSpacing: -1 }, "howtovibe"),
    ...(extra ? [extra] : []),
  ]);

const pill = (label, color) =>
  h(
    "div",
    {
      display: "flex", alignItems: "center", gap: 10, padding: "9px 16px 9px 13px", borderRadius: 999,
      backgroundColor: `${color}1F`, border: `1.5px solid ${color}66`, color: PAPER, fontSize: 21, fontWeight: 700,
    },
    [h("div", { width: 10, height: 10, borderRadius: 5, backgroundColor: color }), label],
  );

// A terminal window with an agent working through one task.
function terminal() {
  const line = (mark, markColor, text, note) =>
    h("div", { display: "flex", alignItems: "center", gap: 14, fontSize: 20 }, [
      h("div", { color: markColor, width: 18 }, mark),
      h("div", { color: PAPER, width: 168 }, text),
      h("div", { color: FAINT }, note),
    ]);
  return h(
    "div",
    {
      display: "flex", flexDirection: "column", width: 470, borderRadius: 22, overflow: "hidden",
      backgroundColor: "#1D1B19", border: "1.5px solid #3A3631", fontFamily: "Mono",
      boxShadow: "0 30px 80px rgba(0,0,0,0.55)",
    },
    [
      h("div", { display: "flex", alignItems: "center", gap: 9, padding: "16px 20px", borderBottom: "1.5px solid #2E2B27" }, [
        h("div", { width: 12, height: 12, borderRadius: 6, backgroundColor: "#4A453F" }),
        h("div", { width: 12, height: 12, borderRadius: 6, backgroundColor: "#4A453F" }),
        h("div", { width: 12, height: 12, borderRadius: 6, backgroundColor: "#4A453F" }),
        h("div", { marginLeft: 12, fontSize: 17, color: FAINT }, "~/studybuddy"),
      ]),
      h("div", { display: "flex", flexDirection: "column", gap: 15, padding: "22px 24px 26px" }, [
        h("div", { display: "flex", gap: 12, fontSize: 20, color: PAPER }, [
          h("div", { color: ORANGE }, ">"),
          h("div", {}, "Do task M0.1 from ROADMAP.md"),
        ]),
        line("+", "#4ADE80", "Spec and plan", "SPEC.md"),
        line("+", "#4ADE80", "Tests pass", "24 passed"),
        line("+", "#4ADE80", "vibepatrol", "0 high"),
        line("*", ORANGE, "Shipped", "live URL"),
      ]),
    ],
  );
}

/**
 * Home card when no title is given, lesson card otherwise.
 * @param {{ title?: string, description?: string, chapter?: string, chapterKey?: string, width?: number, height?: number }} card
 * @returns {Promise<Buffer>} PNG bytes
 */
export async function renderCard({ title, description = "", chapter, chapterKey, width = 1200, height = 630 }) {
  const home = !title;
  const hue = home ? ORANGE : (HUES[chapterKey] ?? ORANGE);
  const field = home
    ? img(ditherField(width, height, hue, width * 0.92, height * 0.12, width * 0.62), width, height, { position: "absolute", left: 0, top: 0 })
    : img(ditherField(width, height, hue, width * 1.02, height * 0.05, width * 0.5), width, height, { position: "absolute", left: 0, top: 0 });
  // Content sits in a full-size layer painted after the dots, so windows and text stay clean.
  const layer = { position: "absolute", left: 0, top: 0, width, height, display: "flex", boxSizing: "border-box" };
  const base = {
    width, height, display: "flex", position: "relative", backgroundColor: INK, color: PAPER, fontFamily: "Figtree",
  };

  let tree;
  if (home) {
    tree = h("div", base, [
      field,
      h("div", layer, [
      h("div", { display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 0 64px 72px", width: 640 }, [
        brandRow(),
        h("div", { display: "flex", flexDirection: "column", gap: 20 }, [
          h("div", { display: "flex", flexDirection: "column", fontSize: 66, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2.5 }, [
            h("div", {}, "Build real apps"),
            h("div", {}, "with AI agents."),
            h("div", { color: ORANGE }, "Properly."),
          ]),
          h("div", { fontSize: 26, fontWeight: 500, lineHeight: 1.35, color: MUTED, maxWidth: 540 },
            "Plan, prompt, secure and ship like an engineer. A free course with a full build tutorial."),
        ]),
        h("div", { display: "flex", gap: 12 }, TOOLS.map(([n, c]) => pill(n, c))),
      ]),
      h("div", { display: "flex", alignItems: "center", justifyContent: "center", flexGrow: 1, paddingRight: 56 }, [terminal()]),
      ]),
    ]);
  } else {
    const titleSize = title.length > 56 ? 62 : title.length > 30 ? 74 : 88;
    tree = h("div", base, [
      field,
      h("div", { ...layer, flexDirection: "column", justifyContent: "space-between", padding: "64px 72px" }, [
        brandRow(
          chapter
            ? h("div", {
                display: "flex", alignItems: "center", gap: 10, marginLeft: 14, padding: "8px 18px 8px 14px",
                borderRadius: 999, backgroundColor: `${hue}22`, border: `1.5px solid ${hue}77`, fontSize: 24, fontWeight: 700,
              }, [h("div", { width: 12, height: 12, borderRadius: 6, backgroundColor: hue }), chapter])
            : null,
        ),
        h("div", { display: "flex", flexDirection: "column", gap: 22, maxWidth: 960 }, [
          h("div", { fontSize: titleSize, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2.5 }, title),
          description ? h("div", { fontSize: 28, fontWeight: 500, lineHeight: 1.35, color: MUTED, maxWidth: 900 }, clip(description, 140)) : h("div", {}),
        ]),
        h("div", { display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 24, fontWeight: 700 }, [
          h("div", { display: "flex", alignItems: "center", gap: 12 }, [
            h("div", { width: 28, height: 4, borderRadius: 2, backgroundColor: hue }),
            h("div", { color: PAPER }, "howtovibe.iabd.dev"),
          ]),
          h("div", { color: MUTED, fontWeight: 500 }, "A free course for building with AI agents"),
        ]),
      ]),
    ]);
  }
  const svg = await satori(tree, { width, height, fonts });
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}
