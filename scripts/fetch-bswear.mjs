import fs from "node:fs";
import path from "node:path";

const CATALOG_URL = "https://bswearofficial.com/products.json?limit=30";

async function main() {
  console.log(`Fetching B's Wear catalog from ${CATALOG_URL}...`);
  const res = await fetch(CATALOG_URL, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) BswearLookbookDemo/1.0",
      Accept: "application/json",
    },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch catalog: ${res.status} ${res.statusText}`);
  }

  const json = await res.json();
  const products = (json.products || []).map((p) => {
    const rawPrice = p.variants?.[0]?.price ?? "0";
    const numericPrice = Math.round(Number.parseFloat(rawPrice) || 0);
    const sizes = Array.from(
      new Set(
        (p.variants || [])
          .map((v) => v.option1 || v.title)
          .filter((s) => s && s !== "Default Title")
      )
    );

    return {
      id: p.id,
      handle: p.handle,
      title: p.title,
      productType: p.product_type || "",
      tags: p.tags || [],
      price: numericPrice,
      rawPrice,
      sizes: sizes.length > 0 ? sizes : ["S", "M", "L", "XL"],
      variants: (p.variants || []).map((v) => ({
        id: v.id,
        title: v.title,
        price: Math.round(Number.parseFloat(v.price) || numericPrice),
        available: Boolean(v.available),
      })),
      images: (p.images || []).map((img) => ({
        src: img.src,
        width: img.width,
        height: img.height,
        alt: img.alt || p.title,
      })),
      url: `https://bswearofficial.com/products/${p.handle}`,
    };
  });

  const outDir = path.resolve("scripts");
  fs.mkdirSync(outDir, { recursive: true });
  const rawOut = path.join(outDir, "catalog-raw.json");
  fs.writeFileSync(rawOut, JSON.stringify(products, null, 2), "utf8");

  console.log(`Saved ${products.length} products to ${rawOut}`);
  for (const p of products) {
    console.log(
      `- [${p.id}] ${p.title} | type="${p.productType}" | ${p.price} JOD | sizes=${p.sizes.join(",")} | imgs=${p.images.length}`
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
