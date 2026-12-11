import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const RAW_DIR = path.resolve("scripts/cutouts-raw");
const OUT_DIR = path.resolve("public/looks");
fs.mkdirSync(OUT_DIR, { recursive: true });

const MAPPING = [
  { src: "look-1.png", dest: "look-1.png", cleanLeftProp: true }, // Amman Winter (Wool Jacket)
  { src: "look-2.png", dest: "look-2.png", cleanLeftProp: false }, // Gallery Opening (Viscose Rib Knit Zip Up Cardigan)
  { src: "look-3.png", dest: "look-3.png", cleanLeftProp: false }, // Studio Day (Heavyweight Zip Jacket)
  { src: "cand-tracksuit-full.png", dest: "look-4.png", cleanLeftProp: false }, // Downtown Sharp (Tracksuit Set)
  { src: "cand-halfzip-0.png", dest: "look-5.png", cleanLeftProp: false }, // Weekend Heavyweight (Half-Zip Knit Sweater)
];

async function cleanDetachedLeftProp(inputBuffer) {
  const { data, info } = await sharp(inputBuffer)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  // Clear the small studio chair edge on the far left below mid-torso and under the hand
  const maxX = Math.floor(width * 0.305);
  const minY = Math.floor(height * 0.47);
  const maxY = Math.floor(height * 0.68);

  for (let y = minY; y < maxY; y++) {
    for (let x = 0; x < maxX; x++) {
      const idx = (y * width + x) * channels;
      data[idx + 3] = 0;
    }
  }

  // Clear tiny remaining beige chair sliver below hand knuckles
  const sliverMaxX = Math.floor(width * 0.38);
  const sliverMinY = Math.floor(height * 0.565);
  const sliverMaxY = Math.floor(height * 0.65);
  for (let y = sliverMinY; y < sliverMaxY; y++) {
    for (let x = 0; x < sliverMaxX; x++) {
      const idx = (y * width + x) * channels;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      // Only clear light beige/off-white chair pixels, keep dark jeans & skin intact
      if (r > 155 && g > 145 && b > 130) {
        data[idx + 3] = 0;
      }
    }
  }

  return sharp(data, { raw: { width, height, channels } }).png().toBuffer();
}

async function main() {
  for (const item of MAPPING) {
    const inPath = path.join(RAW_DIR, item.src);
    const outPath = path.join(OUT_DIR, item.dest);

    let workingBuf = fs.readFileSync(inPath);
    if (item.cleanLeftProp) {
      workingBuf = await cleanDetachedLeftProp(workingBuf);
    }

    const trimmed = await sharp(workingBuf)
      .trim({ threshold: 14 })
      .resize({
        width: 820,
        height: 1290,
        fit: "inside",
        withoutEnlargement: false,
      })
      .toBuffer({ resolveWithObject: true });

    const canvasWidth = 900;
    const canvasHeight = 1350;
    const left = Math.round((canvasWidth - trimmed.info.width) / 2);
    const top = Math.max(24, canvasHeight - trimmed.info.height - 20);

    await sharp({
      create: {
        width: canvasWidth,
        height: canvasHeight,
        channels: 4,
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      },
    })
      .composite([{ input: trimmed.data, left, top }])
      .png({ compressionLevel: 9 })
      .toFile(outPath);

    console.log(
      `Saved ${item.dest} (${trimmed.info.width}x${trimmed.info.height}) from ${item.src}`
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
