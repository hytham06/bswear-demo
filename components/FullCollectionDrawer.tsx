"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  LayoutGrid,
  Plus,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import {
  BSWEAR_PRODUCTS,
  type BswearProduct,
  type GenderCollection,
} from "@/data/bswear-products";
import { TRANSLATIONS, formatPrice, type Lang } from "@/lib/i18n";

type GenderFilter = "all" | GenderCollection;
type CategoryFilter =
  | "all"
  | "jackets"
  | "shirts"
  | "tshirts"
  | "pants"
  | "knitwear";

interface FullCollectionDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Lang;
  initialGender?: GenderCollection;
  onAddToCart: (product: BswearProduct, size: string) => void;
  onOpenCart: () => void;
}

const WOMEN_PRODUCT_IDS = new Set([
  15604705919220, // Women's Essential Heavyweight Hoodie
  15604579729652, // Cropped Leather Effect Jacket
  15604577370356, // Leather Effect Jacket
  9553743282420, // Sleeveless Top and Wide-Leg Pants
  9184132333812, // Ferrari Pink Jacket
  9554020499700, // Tank Top
  9480602910964, // Ringer T-shirt
  15604567048436, // Printed Fleece Pant
  9553729847540, // B's Pant
  15470544945396, // Winter Sweatpants
  15589277991156, // Regular Fit Tracksuit Trousers
]);

const MEN_EXCLUSIVE_IDS = new Set([
  15604570390772, // Wool Jacket
  15589360173300, // Regular Fit Tracksuit Jacket
  15589277729012, // Viscose Rib Knit Zip Up Cardigan
  15589277761780, // Unfinished Crewneck Sweatshirt
  15472646684916, // Half-Zip Knit Sweater
  15472644292852, // Teddy Jacket
  15472627745012, // Active Zip Jacket
  15470510702836, // Heavyweight Zip Jacket
  15468744114420, // Henley Shirt
  9242081362164, // Cropped Leather Jacket (men's model)
  9437053911284, // Classic Polo T-shirt
  9437080617204, // Zip-up Polo T-shirt
  9433280545012, // Textured Polo T-shirt
  9422593982708, // Henley T-shirt
]);

function matchesGender(product: BswearProduct, gender: GenderFilter): boolean {
  if (gender === "all") return true;
  const title = product.title.toLowerCase();
  if (gender === "her") {
    return (
      WOMEN_PRODUCT_IDS.has(product.id) ||
      title.includes("women") ||
      title.includes("cropped") ||
      title.includes("sleeveless") ||
      title.includes("pink")
    );
  }
  // For Him: exclude strictly women-titled pieces
  return (
    MEN_EXCLUSIVE_IDS.has(product.id) ||
    (!title.includes("women") &&
      !title.includes("sleeveless") &&
      !title.includes("pink") &&
      product.id !== 15604579729652)
  );
}

function matchesCategory(
  product: BswearProduct,
  category: CategoryFilter
): boolean {
  if (category === "all") return true;
  const title = product.title.toLowerCase();

  switch (category) {
    case "jackets":
      return title.includes("jacket");
    case "shirts":
      return (
        title.includes("henley") ||
        title.includes("polo") ||
        (title.includes("shirt") &&
          !title.includes("t-shirt") &&
          !title.includes("sweatshirt"))
      );
    case "tshirts":
      return (
        title.includes("t-shirt") ||
        title.includes("tank") ||
        title.includes("sleeveless")
      );
    case "pants":
      return (
        title.includes("pant") ||
        title.includes("trouser") ||
        title.includes("sweatpant") ||
        title.includes("short")
      );
    case "knitwear":
      return (
        title.includes("knit") ||
        title.includes("cardigan") ||
        title.includes("sweater") ||
        title.includes("hoodie") ||
        title.includes("sweatshirt")
      );
    default:
      return true;
  }
}

export function FullCollectionDrawer({
  isOpen,
  onClose,
  lang,
  onAddToCart,
  onOpenCart,
}: FullCollectionDrawerProps) {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === "ar";

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [genderFilter, setGenderFilter] = useState<GenderFilter>("all");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [cardSizes, setCardSizes] = useState<Record<number, string>>({});
  const [recentAddedId, setRecentAddedId] = useState<number | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BSWEAR_PRODUCTS.filter((product) => {
      if (!matchesGender(product, genderFilter)) return false;
      if (!matchesCategory(product, categoryFilter)) return false;
      if (q) {
        const haystack = `${product.title} ${product.category} ${product.colors.join(" ")}`.toLowerCase();
        return haystack.includes(q);
      }
      return true;
    });
  }, [searchQuery, genderFilter, categoryFilter]);

  const handleAdd = (product: BswearProduct) => {
    const size = cardSizes[product.id] || product.sizes[1] || product.sizes[0] || "M";
    onAddToCart(product, size);
    setRecentAddedId(product.id);
    setToastMessage(t.collectionDrawer.addedToast(product.title, size));

    setTimeout(() => {
      setRecentAddedId((prev) => (prev === product.id ? null : prev));
    }, 1000);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3000);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const genderPills: { id: GenderFilter; label: string }[] = [
    { id: "all", label: t.collectionDrawer.genderAll },
    { id: "him", label: t.forHim },
    { id: "her", label: t.forHer },
  ];

  const categoryPills: { id: CategoryFilter; label: string }[] = [
    { id: "all", label: t.collectionDrawer.catAll },
    { id: "jackets", label: t.collectionDrawer.catJackets },
    { id: "shirts", label: t.collectionDrawer.catShirts },
    { id: "tshirts", label: t.collectionDrawer.catTshirts },
    { id: "pants", label: t.collectionDrawer.catPants },
    { id: "knitwear", label: t.collectionDrawer.catKnitwear },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Soft Darkened Backdrop */}
          <motion.div
            key="collection-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/30 backdrop-blur-[2px]"
          />

          {/* Slide-Over Panel (from left in LTR, from right in RTL) */}
          <motion.aside
            key="collection-drawer"
            initial={{ x: isRtl ? "100%" : "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: isRtl ? "100%" : "-100%" }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 32,
              mass: 0.9,
            }}
            role="dialog"
            aria-modal="true"
            aria-label={t.collectionDrawer.title}
            className={`fixed top-0 bottom-0 z-50 flex w-full flex-col bg-[#F7F7F5] shadow-[24px_0_64px_-20px_rgba(17,17,17,0.28)] sm:w-[480px] md:w-[540px] ${
              isRtl ? "right-0" : "left-0"
            }`}
          >
            {/* Drawer Header */}
            <div className="shrink-0 border-b border-[#E5E5E5] bg-[#F7F7F5] px-5 pt-5 pb-4 sm:px-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <LayoutGrid className="h-4 w-4 text-[#111111]" />
                  <h2 className="text-[17px] font-semibold tracking-[-0.025em] text-[#111111]">
                    {t.collectionDrawer.title}
                  </h2>
                  <span className="rounded-full bg-[#111111]/8 px-2 py-0.5 font-mono text-[11px] font-medium text-[#111111]/70">
                    {filteredProducts.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close collection drawer"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E2E2DE] bg-white text-[#111111] transition-colors hover:border-[#111111]/40 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Compact Search Input */}
              <div className="relative mt-3.5">
                <Search
                  className={`pointer-events-none absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8A8A85] ${
                    isRtl ? "right-3.5" : "left-3.5"
                  }`}
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.collectionDrawer.searchPlaceholder}
                  className={`h-9 w-full rounded-full border border-[#E2E2DE] bg-white text-[12.5px] text-[#111111] placeholder:text-[#9A9A95] focus:border-[#111111] focus:outline-none ${
                    isRtl ? "pr-9 pl-8" : "pr-8 pl-9"
                  }`}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className={`absolute top-1/2 -translate-y-1/2 text-[#8A8A85] hover:text-[#111111] cursor-pointer ${
                      isRtl ? "left-3" : "right-3"
                    }`}
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Filter Row 1: Gender Pills */}
              <div className="mt-3 flex items-center gap-1.5">
                {genderPills.map((pill) => {
                  const isActive = genderFilter === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setGenderFilter(pill.id)}
                      className={`rounded-full px-3 py-1 text-[11.5px] font-medium transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#111111] text-[#F7F7F5]"
                          : "border border-[#E2E2DE] bg-white/80 text-[#555552] hover:border-[#111111]/40 hover:text-[#111111]"
                      }`}
                    >
                      {pill.label}
                    </button>
                  );
                })}
              </div>

              {/* Filter Row 2: Category Pills */}
              <div className="mt-2 flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {categoryPills.map((pill) => {
                  const isActive = categoryFilter === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setCategoryFilter(pill.id)}
                      className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#111111]/90 text-[#F7F7F5]"
                          : "bg-[#ECECE8]/90 text-[#666662] hover:bg-[#E2E2DC] hover:text-[#111111]"
                      }`}
                    >
                      {pill.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Drawer Body: 2-Column Editorial Product Grid */}
            <div className="editorial-scroll flex-1 overscroll-contain overflow-y-auto px-4 py-4 sm:px-5">
              {filteredProducts.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <p className="text-[13.5px] font-medium text-[#111111]">
                    {t.collectionDrawer.noResults}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setGenderFilter("all");
                      setCategoryFilter("all");
                    }}
                    className="mt-3 rounded-full border border-[#111111]/20 bg-white px-4 py-1.5 text-[12px] font-medium text-[#111111] hover:border-[#111111] cursor-pointer"
                  >
                    {t.collectionDrawer.resetFilters}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3.5 pb-16 sm:gap-4">
                  {filteredProducts.map((product) => {
                    const selectedSize =
                      cardSizes[product.id] ||
                      product.sizes[1] ||
                      product.sizes[0] ||
                      "M";
                    const isJustAdded = recentAddedId === product.id;

                    return (
                      <article
                        key={product.id}
                        className="group flex flex-col overflow-hidden rounded-xl border border-[#E8E8E4] bg-white/80 p-2 transition-colors hover:border-[#D4D4CE] hover:bg-white"
                      >
                        {/* Product Photo Tile */}
                        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-[#EFEFEF]">
                          <img
                            src={product.image}
                            alt={product.title}
                            loading="lazy"
                            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>

                        {/* Title & Price */}
                        <div className="mt-2.5 flex flex-1 flex-col justify-between px-0.5">
                          <div>
                            <h3 className="line-clamp-1 text-[12.5px] font-medium tracking-[-0.015em] text-[#111111]">
                              {product.title}
                            </h3>
                            <p className="mt-0.5 text-[12px] font-semibold text-[#111111]">
                              {formatPrice(product.price, lang)}
                            </p>
                          </div>

                          {/* Compact Size Pills */}
                          <div className="mt-2 flex items-center gap-1">
                            {product.sizes.slice(0, 4).map((size) => {
                              const isSelected = selectedSize === size;
                              return (
                                <button
                                  key={size}
                                  type="button"
                                  onClick={() =>
                                    setCardSizes((prev) => ({
                                      ...prev,
                                      [product.id]: size,
                                    }))
                                  }
                                  className={`h-6 flex-1 rounded text-[10px] font-medium transition-colors cursor-pointer ${
                                    isSelected
                                      ? "bg-[#111111] text-[#F7F7F5]"
                                      : "border border-[#E5E5E1] bg-[#F7F7F5] text-[#555552] hover:border-[#111111]/40"
                                  }`}
                                >
                                  {size}
                                </button>
                              );
                            })}
                          </div>

                          {/* Add Button */}
                          <button
                            type="button"
                            onClick={() => handleAdd(product)}
                            className={`mt-2 flex h-8 w-full items-center justify-center gap-1.5 rounded-lg text-[11.5px] font-medium transition-colors cursor-pointer ${
                              isJustAdded
                                ? "bg-[#1E2B22] text-[#F7F7F5]"
                                : "bg-[#111111] text-[#F7F7F5] hover:bg-[#242422]"
                            }`}
                          >
                            {isJustAdded ? (
                              <>
                                <Check className="h-3.5 w-3.5" />
                                <span>{t.collectionDrawer.added}</span>
                              </>
                            ) : (
                              <>
                                <Plus className="h-3.5 w-3.5" />
                                <span>{t.collectionDrawer.add}</span>
                              </>
                            )}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Subtle Floating Added-to-Bag Toast inside Drawer */}
            <AnimatePresence>
              {toastMessage && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 16 }}
                  transition={{ duration: 0.2 }}
                  className="absolute inset-x-4 bottom-4 z-30 flex items-center justify-between gap-3 rounded-xl bg-[#111111] px-4 py-3 text-[12px] text-[#F7F7F5] shadow-xl sm:inset-x-5"
                >
                  <span className="truncate font-medium">{toastMessage}</span>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenCart();
                    }}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium text-white transition-colors hover:bg-white/25 cursor-pointer"
                  >
                    <ShoppingBag className="h-3 w-3" />
                    <span>{t.collectionDrawer.viewBag}</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
