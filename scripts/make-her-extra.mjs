import fs from "node:fs";
import path from "node:path";
import { removeBackground } from "@imgly/background-removal-node";

const rawCatalog = JSON.parse(
  fs.readFileSync(path.resolve("scripts/catalog-her-raw.json"), "utf8")
);
const byId = new Map(rawCatalog.map((p) => [p.id, p]));

const EXTRA = [
  { file: "her-cand-7.png", productId: 15604579729652, imageIndex: 12 }, // Cropped Leather Effect Jacket (Pink/alt)
  { file: "her-cand-8.png", productId: 15604705919220, imageIndex: 6 }, // Women's Essential Heavyweight Hoodie (Black/Gray alt)
];

const TMP_DIR = path.resolve("scripts/cutouts-her-raw");
fs.mkdirSync(TMP_DIR, { recursive: true });

async function main() {
  for (const c of EXTRA) {
    const product = byId.get(c.productId);
    const imgUrl = product.images[c.imageIndex]?.src;
    if (!imgUrl) continue;
    console.log(`Processing ${c.file} (${product.title} #${c.imageIndex})...`);
    const res = await fetch(imgUrl, {
      headers: { "User-Agent": "Mozilla/5.0 BswearCutoutPipeline/2.0" },
    });
    const blob = new Blob([await res.arrayBuffer()], { type: "image/jpeg" });
    const outBlob = await removeBackground(blob, {
      model: "medium",
      output: { format: "image/png", quality: 1 },
    });
    fs.writeFileSync(
      path.join(TMP_DIR, c.file),
      Buffer.from(await outBlob.arrayBuffer())
    );
    console.log(`Saved ${c.file}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
