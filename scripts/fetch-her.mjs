import fs from "node:fs";
import path from "node:path";

async function fetchJson(url) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) BswearLookbook/2.0",
      Accept: "application/json",
    },
  });
  if (!res.ok) return null;
  return res.json();
}

async function main() {
  let products = [];
  const col = await fetchJson(
    "https://bswearofficial.com/collections/for-her/products.json?limit=50"
  );
  if (col && Array.isArray(col.products) && col.products.length > 0) {
    console.log(`Fetched ${col.products.length} products from /collections/for-her`);
    products = col.products;
  } else {
    console.log("Collection /collections/for-her empty or unavailable, fetching /products.json?limit=250...");
    const all = await fetchJson(
      "https://bswearofficial.com/products.json?limit=250"
    );
    products = all?.products || [];
    console.log(`Fetched ${products.length} total products from /products.json`);
  }

  const mapped = products
    .filter((p) => p.product_type !== "Fee" && p.images && p.images.length > 0)
    .map((p) => ({
      id: p.id,
      handle: p.handle,
      title: p.title,
      productType: p.product_type || "",
      tags: p.tags || [],
      price: Math.round(Number.parseFloat(p.variants?.[0]?.price || "0") || 0),
      variants: (p.variants || []).map((v) => ({
        id: v.id,
        title: v.title,
        price: Math.round(Number.parseFloat(v.price) || 0),
        available: Boolean(v.available),
      })),
      images: (p.images || []).map((img) => ({
        src: img.src,
        width: img.width,
        height: img.height,
      })),
      url: `https://bswearofficial.com/products/${p.handle}`,
    }));

  fs.writeFileSync(
    path.resolve("scripts/catalog-her-raw.json"),
    JSON.stringify(mapped, null, 2),
    "utf8"
  );

  for (const p of mapped) {
    console.log(
      `- [${p.id}] ${p.title} | ${p.price} JOD | imgs=${p.images.length} | first=${p.images[0]?.width}x${p.images[0]?.height}`
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
