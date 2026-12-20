// Builds the icon set and the GitHub social preview from src/assets/mark.svg.
// Run with `npm run brand` after changing the mark. Outputs are committed.
import { readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";
import { renderCard } from "../src/lib/og.mjs";

const mark = readFileSync("src/assets/mark.svg", "utf8");
const INK = "#161514";

// The mark without its rounded tile, for icons that the OS crops itself.
const glyph = mark.replace(/<rect[^>]*\/>/, "");
const square = (size, pad) =>
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64"><rect width="64" height="64" fill="${INK}"/><g transform="translate(${pad} ${pad}) scale(${(64 - pad * 2) / 64})">${glyph.replace(/<\/?svg[^>]*>/g, "")}</g></svg>`,
  );
const png = (svg, size) => sharp(svg, { density: 384 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

writeFileSync("public/favicon.svg", mark);
writeFileSync("public/apple-touch-icon.png", await png(square(180, 4), 180));
writeFileSync("public/icon-192.png", await png(Buffer.from(mark), 192));
writeFileSync("public/icon-512.png", await png(Buffer.from(mark), 512));
writeFileSync("public/icon-maskable-512.png", await png(square(512, 7), 512));

// favicon.ico: an ICO container holding 16, 32 and 48 px PNGs.
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map((s) => png(Buffer.from(mark), s)));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, i) => {
  const at = 6 + 16 * i;
  header.writeUInt8(s, at);
  header.writeUInt8(s, at + 1);
  header.writeUInt16LE(1, at + 4);
  header.writeUInt16LE(32, at + 6);
  header.writeUInt32LE(images[i].length, at + 8);
  header.writeUInt32LE(offset, at + 12);
  offset += images[i].length;
});
writeFileSync("public/favicon.ico", Buffer.concat([header, ...images]));

// GitHub's social preview is 1280x640. Upload it in the repo's Settings > General > Social preview.
writeFileSync(
  "assets/social-preview.png",
  await renderCard({
    width: 1280,
    height: 640,
  }),
);

console.log("Wrote favicon.svg, favicon.ico, apple-touch-icon.png, icon-192/512, icon-maskable-512 and assets/social-preview.png");
