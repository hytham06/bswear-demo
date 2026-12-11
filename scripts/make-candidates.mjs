import fs from "node:fs";
import path from "node:path";
import { removeBackground } from "@imgly/background-removal-node";

const rawCatalog = JSON.parse(
  fs.readFileSync(path.resolve("scripts/catalog-raw.json"), "utf8")
);
const byId = new Map(rawCatalog.map((p) => [p.id, p]));

const CANDIDATES = [
  { file: "cand-wool-2.png", productId: 15604570390772, imageIndex: 1 }, // Wool Jacket alt
  { file: "cand-tracksuit-0.png", productId: 15589360173300, imageIndex: 0 }, // Regular Fit Tracksuit Jacket
  { file: "cand-hoodie-0.png", productId: 15604573044980, imageIndex: 0 }, // Basic Heavyweight Hoodie
  { file: "cand-leather-0.png", productId: 15604577370356, imageIndex: 0 }, // Leather Effect Jacket
  { file: "cand-crewneck-0.png", productId: 15589277761780, imageIndex: 0 }, // Unfinished Crewneck Sweatshirt
];

const TMP_DIR = path.resolve("scripts/cutouts-raw");
fs.mkdirSync(TMP_DIR, { recursive: true });

async function main() {
  for (const c of CANDIDATES) {
    const product = byId.get(c.productId);
    const imgUrl = product.images[c.imageIndex]?.src;
    if (!imgUrl) continue;
    console.log(`Processing ${c.file} (${product.title})...`);
    const res = await fetch(imgUrl, {
      headers: { "User-Agent": "Mozilla/5.0 BswearCutoutPipeline/1.0" },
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
