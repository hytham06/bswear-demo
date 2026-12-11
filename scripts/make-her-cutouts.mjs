import fs from "node:fs";
import path from "node:path";
import { removeBackground } from "@imgly/background-removal-node";

const rawCatalog = JSON.parse(
  fs.readFileSync(path.resolve("scripts/catalog-her-raw.json"), "utf8")
);
const byId = new Map(rawCatalog.map((p) => [p.id, p]));

const HER_CANDIDATES = [
  { file: "her-cand-1.png", productId: 15604579729652, imageIndex: 0 }, // Cropped Leather Effect Jacket
  { file: "her-cand-2.png", productId: 15604705919220, imageIndex: 0 }, // Women's Essential Heavyweight Hoodie
  { file: "her-cand-3.png", productId: 9553743282420, imageIndex: 0 }, // Sleeveless Top and Wide-Leg Pants
  { file: "her-cand-4.png", productId: 15604567048436, imageIndex: 0 }, // Printed Fleece Pant
  { file: "her-cand-5.png", productId: 9242081362164, imageIndex: 0 }, // Cropped Leather Jacket
  { file: "her-cand-6.png", productId: 15604577370356, imageIndex: 2 }, // Leather Effect Jacket full-body alt
];

const TMP_DIR = path.resolve("scripts/cutouts-her-raw");
fs.mkdirSync(TMP_DIR, { recursive: true });

async function main() {
  for (const c of HER_CANDIDATES) {
    const product = byId.get(c.productId);
    if (!product) continue;
    const imgUrl = product.images[c.imageIndex]?.src || product.images[0]?.src;
    if (!imgUrl) continue;
    console.log(`Processing ${c.file} (${product.title})...`);
    const res = await fetch(imgUrl, {
      headers: { "User-Agent": "Mozilla/5.0 BswearCutoutPipeline/2.0" },
    });
    if (!res.ok) continue;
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
  console.log("All For Her candidate cutouts complete!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
