import fs from "node:fs";
import path from "node:path";
import { removeBackground } from "@imgly/background-removal-node";

const rawCatalog = JSON.parse(
  fs.readFileSync(path.resolve("scripts/catalog-raw.json"), "utf8")
);
const byId = new Map(rawCatalog.map((p) => [p.id, p]));

const TARGET_LOOKS = [
  {
    file: "look-1.png",
    name: "Amman Winter",
    productId: 15604570390772, // Wool Jacket
    imageIndex: 0,
  },
  {
    file: "look-2.png",
    name: "Gallery Opening",
    productId: 15589277729012, // Viscose Rib Knit Zip Up Cardigan
    imageIndex: 0,
  },
  {
    file: "look-3.png",
    name: "Studio Day",
    productId: 15470510702836, // Heavyweight Zip Jacket (tall 2:3 portrait)
    imageIndex: 1,
  },
  {
    file: "look-4.png",
    name: "Downtown Sharp",
    productId: 15589360173300, // Regular Fit Tracksuit Jacket (tall 2:3 portrait)
    imageIndex: 1,
  },
  {
    file: "look-5.png",
    name: "Weekend Heavyweight",
    productId: 15472644292852, // Teddy Jacket (tall 2:3 portrait)
    imageIndex: 0,
  },
];

const TMP_DIR = path.resolve("scripts/cutouts-raw");
fs.mkdirSync(TMP_DIR, { recursive: true });

async function processLook(look) {
  const product = byId.get(look.productId);
  if (!product) {
    throw new Error(`Missing product ${look.productId} for ${look.name}`);
  }
  const imgUrl = product.images[look.imageIndex]?.src || product.images[0]?.src;
  console.log(`\n[${look.file}] Fetching ${look.name} (${product.title})...`);

  const res = await fetch(imgUrl, {
    headers: { "User-Agent": "Mozilla/5.0 BswearCutoutPipeline/1.0" },
  });
  if (!res.ok) {
    throw new Error(`Failed to download ${imgUrl}: ${res.status}`);
  }
  const arrayBuf = await res.arrayBuffer();
  const blob = new Blob([arrayBuf], { type: "image/jpeg" });

  console.log(`[${look.file}] Running @imgly/background-removal-node...`);
  const resultBlob = await removeBackground(blob, {
    model: "medium",
    output: {
      format: "image/png",
      quality: 1,
    },
  });

  const cutoutBuffer = Buffer.from(await resultBlob.arrayBuffer());
  const outPath = path.join(TMP_DIR, look.file);
  fs.writeFileSync(outPath, cutoutBuffer);
  console.log(`[${look.file}] Saved raw cutout -> ${outPath} (${cutoutBuffer.length} bytes)`);
}

async function main() {
  for (const look of TARGET_LOOKS) {
    await processLook(look);
  }
  console.log("\nAll 5 raw cutouts complete!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
