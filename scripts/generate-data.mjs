import fs from "node:fs";
import path from "node:path";

const rawPath = path.resolve("scripts/catalog-her-raw.json");
const rawProducts = JSON.parse(fs.readFileSync(rawPath, "utf8"));

const STANDARD_SIZES = ["S", "M", "L", "XL"];

function extractSizes(variants) {
  const found = new Set();
  for (const v of variants || []) {
    const parts = String(v.title || "")
      .split("/")
      .map((s) => s.trim());
    for (const part of parts) {
      if (["XS", "S", "M", "L", "XL", "XXL"].includes(part.toUpperCase())) {
        found.add(part.toUpperCase());
      }
    }
  }
  const ordered = ["S", "M", "L", "XL"].filter((s) => found.has(s));
  return ordered.length >= 2 ? ordered : STANDARD_SIZES;
}

function extractColors(variants) {
  const found = new Set();
  for (const v of variants || []) {
    const first = String(v.title || "").split("/")[0]?.trim();
    if (
      first &&
      !["XS", "S", "M", "L", "XL", "XXL", "Default Title"].includes(first)
    ) {
      found.add(first);
    }
  }
  return Array.from(found);
}

function inferCategory(title) {
  const t = title.toLowerCase();
  if (t.includes("jacket") || t.includes("cardigan") || t.includes("hoodie"))
    return "JACKET";
  if (t.includes("pant") || t.includes("trouser") || t.includes("sweatpant"))
    return "PANTS";
  if (t.includes("birkenstock")) return "FOOTWEAR";
  if (t.includes("cap")) return "ACCESSORIES";
  return "TOP";
}

const cleanProducts = rawProducts
  .filter((p) => p.productType !== "Fee" && p.images && p.images.length > 0)
  .map((p) => ({
    id: p.id,
    handle: p.handle,
    title: p.title,
    category: inferCategory(p.title),
    price: Math.round(Number(p.price) || 0),
    sizes: extractSizes(p.variants),
    colors: extractColors(p.variants),
    image: p.images[0].src,
    images: p.images.slice(0, 4).map((i) => i.src),
    url: p.url,
  }));

const himLooks = [
  {
    id: "him-1",
    slug: "amman-winter",
    indexLabel: "01",
    name: "Amman Winter",
    subtitle: "Structured burgundy wool outerwear over crisp essentials",
    season: "AW / 26",
    cutoutImage: "/looks/him-1.png",
    items: [
      {
        productId: 15604570390772, // Wool Jacket
        role: "JACKET",
        hotspot: { x: 60, y: 31 },
        defaultSize: "L",
      },
      {
        productId: 15472643408116, // Slim Fit Basic T-shirt
        role: "TOP",
        hotspot: { x: 48, y: 34 },
        defaultSize: "L",
      },
      {
        productId: 9553729847540, // B's Pant
        role: "PANTS",
        hotspot: { x: 56, y: 64 },
        defaultSize: "L",
      },
    ],
  },
  {
    id: "him-2",
    slug: "gallery-opening",
    indexLabel: "02",
    name: "Gallery Opening",
    subtitle: "Monochrome rib knit zip silhouette with tailored drape",
    season: "AW / 26",
    cutoutImage: "/looks/him-2.png",
    items: [
      {
        productId: 15589277729012, // Viscose Rib Knit Zip Up Cardigan
        role: "JACKET",
        hotspot: { x: 59, y: 31 },
        defaultSize: "M",
      },
      {
        productId: 15468744114420, // Henley Shirt
        role: "TOP",
        hotspot: { x: 49, y: 21 },
        defaultSize: "M",
      },
      {
        productId: 15589277991156, // Regular Fit Tracksuit Trousers
        role: "PANTS",
        hotspot: { x: 55, y: 65 },
        defaultSize: "M",
      },
    ],
  },
  {
    id: "him-3",
    slug: "studio-day",
    indexLabel: "03",
    name: "Studio Day",
    subtitle: "Heavyweight zip fleece layered for everyday Amman movement",
    season: "AW / 26",
    cutoutImage: "/looks/him-3.png",
    items: [
      {
        productId: 15470510702836, // Heavyweight Zip Jacket
        role: "JACKET",
        hotspot: { x: 57, y: 31 },
        defaultSize: "L",
      },
      {
        productId: 9554026856692, // Boxy Fit T-shirt
        role: "TOP",
        hotspot: { x: 43, y: 28 },
        defaultSize: "L",
      },
      {
        productId: 15470544945396, // Winter Sweatpants
        role: "PANTS",
        hotspot: { x: 51, y: 66 },
        defaultSize: "L",
      },
    ],
  },
  {
    id: "him-4",
    slug: "downtown-sharp",
    indexLabel: "04",
    name: "Downtown Sharp",
    subtitle: "Coordinated tonal tracksuit set with heavyweight drape",
    season: "AW / 26",
    cutoutImage: "/looks/him-4.png",
    items: [
      {
        productId: 15589360173300, // Regular Fit Tracksuit Jacket
        role: "JACKET",
        hotspot: { x: 58, y: 33 },
        defaultSize: "L",
      },
      {
        productId: 15472643408116, // Slim Fit Basic T-shirt
        role: "TOP",
        hotspot: { x: 47, y: 26 },
        defaultSize: "L",
      },
      {
        productId: 15589277991156, // Regular Fit Tracksuit Trousers
        role: "PANTS",
        hotspot: { x: 54, y: 66 },
        defaultSize: "L",
      },
    ],
  },
  {
    id: "him-5",
    slug: "weekend-heavyweight",
    indexLabel: "05",
    name: "Weekend Heavyweight",
    subtitle: "Tactile ribbed half-zip knit paired with relaxed black bottoms",
    season: "AW / 26",
    cutoutImage: "/looks/him-5.png",
    items: [
      {
        productId: 15472646684916, // Half-Zip Knit Sweater
        role: "JACKET",
        hotspot: { x: 53, y: 33 },
        defaultSize: "M",
      },
      {
        productId: 15589277761780, // Unfinished Crewneck Sweatshirt
        role: "TOP",
        hotspot: { x: 44, y: 26 },
        defaultSize: "M",
      },
      {
        productId: 9553729847540, // B's Pant
        role: "PANTS",
        hotspot: { x: 51, y: 66 },
        defaultSize: "M",
      },
    ],
  },
];

const herLooks = [
  {
    id: "her-1",
    slug: "amman-chic",
    indexLabel: "01",
    name: "Amman Chic",
    subtitle: "Cropped off-white leather jacket over crisp essential layers",
    season: "AW / 26",
    cutoutImage: "/looks/her-1.png",
    items: [
      {
        productId: 15604579729652, // Cropped Leather Effect Jacket
        role: "JACKET",
        hotspot: { x: 63, y: 34 },
        defaultSize: "S",
      },
      {
        productId: 9554020499700, // Tank Top
        role: "TOP",
        hotspot: { x: 52, y: 36 },
        defaultSize: "S",
      },
      {
        productId: 9553729847540, // B's Pant
        role: "PANTS",
        hotspot: { x: 58, y: 66 },
        defaultSize: "S",
      },
    ],
  },
  {
    id: "her-2",
    slug: "minimalist-layers",
    indexLabel: "02",
    name: "Minimalist Layers",
    subtitle: "Oversized heavyweight charcoal fleece paired with dark drape",
    season: "AW / 26",
    cutoutImage: "/looks/her-2.png",
    items: [
      {
        productId: 15604705919220, // Women's Essential Heavyweight Hoodie
        role: "JACKET",
        hotspot: { x: 56, y: 38 },
        defaultSize: "M",
      },
      {
        productId: 9554020499700, // Tank Top
        role: "TOP",
        hotspot: { x: 45, y: 30 },
        defaultSize: "S",
      },
      {
        productId: 15589277991156, // Regular Fit Tracksuit Trousers
        role: "PANTS",
        hotspot: { x: 56, y: 70 },
        defaultSize: "S",
      },
    ],
  },
  {
    id: "her-3",
    slug: "soft-knit",
    indexLabel: "03",
    name: "Soft Knit",
    subtitle: "Fluid burgundy sleeveless co-ord with wide-leg movement",
    season: "AW / 26",
    cutoutImage: "/looks/her-3.png",
    items: [
      {
        productId: 9553743282420, // Sleeveless Top and Wide-Leg Pants
        role: "TOP",
        hotspot: { x: 49, y: 34 },
        defaultSize: "S",
      },
      {
        productId: 15604577370356, // Leather Effect Jacket
        role: "JACKET",
        hotspot: { x: 61, y: 42 },
        defaultSize: "S",
      },
      {
        productId: 9553729847540, // B's Pant
        role: "PANTS",
        hotspot: { x: 52, y: 72 },
        defaultSize: "S",
      },
    ],
  },
  {
    id: "her-4",
    slug: "downtown-street",
    indexLabel: "04",
    name: "Downtown Street",
    subtitle: "Statement crimson leather outerwear with relaxed dark bottoms",
    season: "AW / 26",
    cutoutImage: "/looks/her-4.png",
    items: [
      {
        productId: 15604579729652, // Cropped Leather Effect Jacket
        role: "JACKET",
        hotspot: { x: 62, y: 46 },
        defaultSize: "S",
      },
      {
        productId: 15472643408116, // Slim Fit Basic T-shirt
        role: "TOP",
        hotspot: { x: 48, y: 50 },
        defaultSize: "S",
      },
      {
        productId: 15604567048436, // Printed Fleece Pant
        role: "PANTS",
        hotspot: { x: 52, y: 82 },
        defaultSize: "S",
      },
    ],
  },
  {
    id: "her-5",
    slug: "evening-sharp",
    indexLabel: "05",
    name: "Evening Sharp",
    subtitle: "Deep burgundy heavyweight silhouette for cool Amman evenings",
    season: "AW / 26",
    cutoutImage: "/looks/her-5.png",
    items: [
      {
        productId: 15604705919220, // Women's Essential Heavyweight Hoodie
        role: "JACKET",
        hotspot: { x: 56, y: 50 },
        defaultSize: "M",
      },
      {
        productId: 9480602910964, // Ringer T-shirt
        role: "TOP",
        hotspot: { x: 42, y: 42 },
        defaultSize: "S",
      },
      {
        productId: 15470544945396, // Winter Sweatpants
        role: "PANTS",
        hotspot: { x: 53, y: 86 },
        defaultSize: "S",
      },
    ],
  },
];

const tsContent = `// Auto-generated from live B's Wear Shopify catalog (https://bswearofficial.com/products.json)

export type GenderCollection = "him" | "her";

export interface BswearProduct {
  id: number;
  handle: string;
  title: string;
  category: string;
  price: number;
  sizes: string[];
  colors: string[];
  image: string;
  images: string[];
  url: string;
}

export interface LookGarment {
  productId: number;
  role: "JACKET" | "TOP" | "PANTS";
  hotspot: {
    x: number; // percentage from left (0-100)
    y: number; // percentage from top (0-100)
  };
  defaultSize: string;
}

export interface CuratedLook {
  id: string;
  slug: string;
  indexLabel: string;
  name: string;
  subtitle: string;
  season: string;
  cutoutImage: string;
  items: LookGarment[];
}

export function formatJod(amount: number): string {
  return \`\${Math.round(amount)} JOD\`;
}

export const BSWEAR_PRODUCTS: BswearProduct[] = ${JSON.stringify(cleanProducts, null, 2)};

export const PRODUCT_BY_ID: Record<number, BswearProduct> = Object.fromEntries(
  BSWEAR_PRODUCTS.map((product) => [product.id, product])
);

export const HIM_LOOKS: CuratedLook[] = ${JSON.stringify(himLooks, null, 2)};

export const HER_LOOKS: CuratedLook[] = ${JSON.stringify(herLooks, null, 2)};

export const LOOKS_BY_GENDER: Record<GenderCollection, CuratedLook[]> = {
  him: HIM_LOOKS,
  her: HER_LOOKS,
};
`;

const dataDir = path.resolve("data");
fs.mkdirSync(dataDir, { recursive: true });
fs.writeFileSync(path.join(dataDir, "bswear-products.ts"), tsContent, "utf8");
console.log(
  `Generated data/bswear-products.ts with ${cleanProducts.length} real products, ${himLooks.length} For Him looks, and ${herLooks.length} For Her looks.`
);
