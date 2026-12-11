import type { BswearProduct } from "@/data/bswear-products";

export interface CartItem {
  key: string; // `${product.id}-${size}`
  product: BswearProduct;
  size: string;
  quantity: number;
  lookName?: string;
}
