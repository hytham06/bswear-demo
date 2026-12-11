import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const OUT_DIR = path.resolve("public/looks");
fs.mkdirSync(OUT_DIR, { recursive: true });

// 1. Copy verified For Him cutouts -> him-1.png .. him-5.png
for (let i = 1; i <= 5; i++) {
  const src = path.join(OUT_DIR, `look-${i}.png`);
  const dest = path.join(OUT_DIR, `him-${i}.png`);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log(`Copied look-${i}.png -> him-${i}.png`);
  }
}

// 2. Normalize 5 For Her cutouts -> her-1.png .. her-5.png
const HER_RAW_DIR = path.resolve("scripts/cutouts-her-raw");
const HER_MAPPING = [
  { src: "her-cand-7.png", dest: "her-1.png", cleanLowAlpha: true }, // Amman Chic (White Cropped Leather)
  { src: "her-cand-8.png", dest: "her-2.png", cleanLowAlpha: true }, // Minimalist Layers (Charcoal Hoodie)
  { src: "her-cand-3.png", dest: "her-3.png", cleanLowAlpha: false }, // Soft Knit (Burgundy Set)
  { src: "her-cand-1.png", dest: "her-4.png", cleanLowAlpha: false }, // Downtown Street (Red Cropped Leather)
  { src: "her-cand-2.png", dest: "her-5.png", cleanLowAlpha: false }, // Evening Sharp (Burgundy Hoodie)
];

async function stripFaintHalo(inputBuffer) {
  const { data, info } = await sharp(inputBuffer)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const leftChairEdge = Math.floor(width * 0.31);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * channels;
      const a = data[idx + 3];
      // Strip faint semi-transparent white studio chair ghosting on the far left
      if (x < leftChairEdge && a < 90) {
        data[idx + 3] = 0;
      } else if (a < 28) {
        data[idx + 3] = 0;
      }
    }
  }

  return sharp(data, { raw: { width, height, channels } }).png().toBuffer();
}

async function main() {
  for (const item of HER_MAPPING) {
    const inPath = path.join(HER_RAW_DIR, item.src);
    const outPath = path.join(OUT_DIR, item.dest);

    let buf = fs.readFileSync(inPath);
    if (item.cleanLowAlpha) {
      buf = await stripFaintHalo(buf);
    }

    const trimmed = await sharp(buf)
      .trim({ threshold: 16 })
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
      `Normalized ${item.dest} (${trimmed.info.width}x${trimmed.info.height}) from ${item.src}`
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
