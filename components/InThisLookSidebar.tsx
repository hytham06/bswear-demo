"use client";

import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Ruler } from "lucide-react";
import {
  type CuratedLook,
  type GenderCollection,
  PRODUCT_BY_ID,
} from "@/data/bswear-products";
import { TRANSLATIONS, formatPrice, type Lang } from "@/lib/i18n";

interface InThisLookSidebarProps {
  gender: GenderCollection;
  look: CuratedLook;
  selectedSizes: Record<number, string>;
  onChangeSize: (productId: number, size: string) => void;
  highlightedProductId: number | null;
  onHighlightProduct: (productId: number | null) => void;
  onCompleteLook: () => void;
  justAddedLook: boolean;
  onOpenSizeGuide: (productId: number) => void;
  lang: Lang;
}

export function InThisLookSidebar({
  gender,
  look,
  selectedSizes,
  onChangeSize,
  highlightedProductId,
  onHighlightProduct,
  onCompleteLook,
  justAddedLook,
  onOpenSizeGuide,
  lang,
}: InThisLookSidebarProps) {
  const t = TRANSLATIONS[lang];
  const rowRefs = useRef<Record<number, HTMLDivElement | null>>({});

  useEffect(() => {
    if (!highlightedProductId) return;
    const el = rowRefs.current[highlightedProductId];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [highlightedProductId]);

  const lookProducts = look.items
    .map((item) => ({
      item,
      product: PRODUCT_BY_ID[item.productId],
    }))
    .filter((entry) => Boolean(entry.product));

  const lookTotal = lookProducts.reduce(
    (sum, entry) => sum + entry.product.price,
    0
  );

  return (
    <aside className="relative flex w-full flex-1 flex-col border-t border-[#E5E5E5] bg-[#F7F7F5] lg:h-[100dvh] lg:flex-none lg:border-t-0 lg:border-s lg:border-[#E5E5E5]">
      {/* Top Header */}
      <div className="flex items-center justify-between px-5 pt-4 pb-3 sm:px-6 lg:pt-22 lg:pb-4">
        <p className="text-[13px] font-medium tracking-[-0.01em] text-[#7A7A76]">
          {t.inThisLook}
        </p>
        <span className="text-[12px] font-medium text-[#111111] lg:hidden">
          {t.lookNames[look.id] || look.name}
        </span>
      </div>

      {/* 3 Stacked Garment Rows with Smooth Staggered Transitions */}
      <div className="editorial-scroll flex-1 overflow-y-auto px-4 pb-6 sm:px-5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${gender}-${look.id}-${lang}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-2.5"
          >
            {lookProducts.map(({ item, product }, idx) => {
              const currentSize =
                selectedSizes[product.id] ||
                item.defaultSize ||
                product.sizes[0] ||
                "L";
              const isHighlighted = highlightedProductId === product.id;

              return (
                <motion.div
                  key={`${gender}-${look.id}-${product.id}`}
                  ref={(el) => {
                    rowRefs.current[product.id] = el;
                  }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.26,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onMouseEnter={() => onHighlightProduct(product.id)}
                  onMouseLeave={() => onHighlightProduct(null)}
                  className={`group flex items-start gap-3.5 rounded-xl border p-2.5 transition-all duration-200 ${
                    isHighlighted
                      ? "border-[#111111]/40 bg-white shadow-[0_6px_22px_-12px_rgba(17,17,17,0.18)]"
                      : "border-transparent bg-white/45 hover:border-[#E5E5E5] hover:bg-white/85 lg:bg-transparent"
                  }`}
                >
                  {/* 64x64px Square Thumbnail on #EFEFEF Soft Gray Tile */}
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-[#EFEFEF]">
                    <img
                      src={product.image}
                      alt={product.title}
                      loading="eager"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Garment Details */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[10px] font-medium tracking-[0.14em] text-[#8A8A85] uppercase">
                        {t.roles[item.role]}
                      </span>
                      <span className="shrink-0 text-[12.5px] font-semibold tracking-[-0.01em] text-[#111111]">
                        {formatPrice(product.price, lang)}
                      </span>
                    </div>

                    <h3 className="mt-0.5 truncate text-[13.5px] font-medium tracking-[-0.015em] text-[#111111]">
                      {product.title}
                    </h3>

                    {/* Touch-Friendly Inline Size Pills + Subtle Size Guide Button */}
                    <div className="mt-2 flex flex-wrap items-center gap-1.5 sm:gap-1">
                      {product.sizes.map((size) => {
                        const isSelected = currentSize === size;
                        return (
                          <button
                            key={size}
                            type="button"
                            onClick={() => onChangeSize(product.id, size)}
                            className={`h-7 min-w-[30px] rounded px-2 text-[11px] font-medium transition-colors cursor-pointer sm:h-[22px] sm:min-w-[24px] sm:px-1.5 sm:text-[10px] ${
                              isSelected
                                ? "bg-[#111111] text-[#F7F7F5]"
                                : "border border-[#E2E2DE] bg-white/80 text-[#555552] hover:border-[#111111]/40 hover:text-[#111111]"
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}

                      <button
                        type="button"
                        onClick={() => onOpenSizeGuide(product.id)}
                        className="ms-1 inline-flex items-center gap-1 py-1 text-[10.5px] font-medium text-[#7A7A76] underline decoration-[#D0D0CC] underline-offset-2 transition-colors hover:text-[#111111] hover:decoration-[#111111] cursor-pointer"
                      >
                        <Ruler className="h-2.5 w-2.5" />
                        <span>{t.sizeGuide}</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Sticky Bottom Footer with Safe-Area Padding */}
      <div className="sticky bottom-0 z-20 border-t border-[#E5E5E5] bg-[#F7F7F5]/95 px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:px-6 sm:py-5">
        <div className="mb-3 flex items-baseline justify-between">
          <span className="text-[13px] text-[#6E6E6A]">
            {t.completeTheLook}
          </span>
          <span className="text-[15px] font-bold tracking-[-0.02em] text-[#111111]">
            {formatPrice(lookTotal, lang)}
          </span>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.985 }}
          onClick={onCompleteLook}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#111111] px-4 text-[13.5px] font-medium tracking-[-0.01em] text-[#F7F7F5] transition-colors hover:bg-[#232321] cursor-pointer sm:h-11 sm:text-[13px]"
        >
          {justAddedLook ? (
            <>
              <Check className="h-4 w-4" />
              <span>{t.addedToBag}</span>
            </>
          ) : (
            <span>{t.addCompleteLook}</span>
          )}
        </motion.button>
      </div>
    </aside>
  );
}
