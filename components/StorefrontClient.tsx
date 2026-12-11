"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { LayoutGrid } from "lucide-react";
import {
  LOOKS_BY_GENDER,
  PRODUCT_BY_ID,
  type BswearProduct,
  type GenderCollection,
} from "@/data/bswear-products";
import { TRANSLATIONS, type Lang } from "@/lib/i18n";
import type { CartItem } from "@/types/cart";
import { TopNavBar } from "./TopNavBar";
import { LookbookStage } from "./LookbookStage";
import { InThisLookSidebar } from "./InThisLookSidebar";
import { SizeGuideModal } from "./SizeGuideModal";
import { CartDrawer } from "./CartDrawer";
import { FullCollectionDrawer } from "./FullCollectionDrawer";

export function StorefrontClient() {
  const [gender, setGender] = useState<GenderCollection>("him");
  const [lang, setLang] = useState<Lang>("en");
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isInspectMode, setIsInspectMode] = useState<boolean>(false);
  const [highlightedProductId, setHighlightedProductId] = useState<
    number | null
  >(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCollectionOpen, setIsCollectionOpen] = useState<boolean>(false);
  const [justAddedLook, setJustAddedLook] = useState<boolean>(false);

  // Size Guide Modal state
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState<boolean>(false);
  const [sizeGuideProductId, setSizeGuideProductId] = useState<number | null>(
    null
  );

  // Sync HTML dir and lang attributes for seamless RTL / LTR
  useEffect(() => {
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [lang]);

  // Initialize default sizes for all For Him + For Her look products
  const [selectedSizes, setSelectedSizes] = useState<Record<number, string>>(
    () => {
      const initial: Record<number, string> = {};
      for (const collection of Object.values(LOOKS_BY_GENDER)) {
        for (const look of collection) {
          for (const item of look.items) {
            if (!initial[item.productId]) {
              initial[item.productId] = item.defaultSize;
            }
          }
        }
      }
      return initial;
    }
  );

  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const looks = LOOKS_BY_GENDER[gender];
  const activeLook = looks[activeIndex] || looks[0];
  const t = TRANSLATIONS[lang];

  const handleChangeGender = (nextGender: GenderCollection) => {
    if (nextGender === gender) return;
    setGender(nextGender);
    setActiveIndex(0);
    setIsInspectMode(false);
    setHighlightedProductId(null);
  };

  const handleSelectIndex = (nextIndex: number) => {
    setActiveIndex(nextIndex);
    setHighlightedProductId(null);
  };

  const handleEnterInspect = () => {
    setIsInspectMode(true);
  };

  const handleExitInspect = () => {
    setIsInspectMode(false);
    setHighlightedProductId(null);
  };

  const handleSelectHotspot = (productId: number) => {
    setHighlightedProductId((prev) => (prev === productId ? null : productId));
  };

  const handleChangeSize = (productId: number, size: string) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  };

  const handleOpenSizeGuide = (productId?: number) => {
    setSizeGuideProductId(productId ?? null);
    setIsSizeGuideOpen(true);
  };

  const handleApplyRecommendedSize = (
    size: string,
    applyToAllInLook: boolean
  ) => {
    setSelectedSizes((prev) => {
      const next = { ...prev };
      if (applyToAllInLook || !sizeGuideProductId) {
        for (const item of activeLook.items) {
          next[item.productId] = size;
        }
      } else {
        next[sizeGuideProductId] = size;
      }
      return next;
    });
  };

  const handleAddSingleProduct = (product: BswearProduct, size: string) => {
    setCartItems((prev) => {
      const next = [...prev];
      const key = `${product.id}-${size}`;
      const existingIdx = next.findIndex((c) => c.key === key);
      if (existingIdx >= 0) {
        next[existingIdx] = {
          ...next[existingIdx],
          quantity: next[existingIdx].quantity + 1,
        };
      } else {
        next.push({
          key,
          product,
          size,
          quantity: 1,
        });
      }
      return next;
    });
  };

  const handleCompleteLook = () => {
    const localizedLookName = t.lookNames[activeLook.id] || activeLook.name;
    setCartItems((prev) => {
      const next = [...prev];
      for (const item of activeLook.items) {
        const product = PRODUCT_BY_ID[item.productId];
        if (!product) continue;
        const size = selectedSizes[product.id] || item.defaultSize || "L";
        const key = `${product.id}-${size}`;
        const existingIdx = next.findIndex((c) => c.key === key);
        if (existingIdx >= 0) {
          next[existingIdx] = {
            ...next[existingIdx],
            quantity: next[existingIdx].quantity + 1,
          };
        } else {
          next.push({
            key,
            product,
            size,
            quantity: 1,
            lookName: localizedLookName,
          });
        }
      }
      return next;
    });

    setJustAddedLook(true);
    setIsCartOpen(true);
    setTimeout(() => setJustAddedLook(false), 1400);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const sizeGuideProduct = sizeGuideProductId
    ? PRODUCT_BY_ID[sizeGuideProductId]
    : undefined;

  return (
    <main
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="min-h-[100dvh] w-full bg-[#F7F7F5] text-[#111111]"
    >
      {/* Compact Floating Header Bar with For Him | For Her Switcher */}
      <TopNavBar
        gender={gender}
        onChangeGender={handleChangeGender}
        lang={lang}
        onToggleLang={setLang}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Minimal Floating Side Trigger Pill for Full Collection Drawer */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setIsCollectionOpen(true)}
        aria-label={t.collectionDrawer.title}
        className={`fixed top-[26dvh] z-40 flex -translate-y-1/2 flex-col items-center gap-1.5 border border-[#E2E2DE] bg-white/92 px-2 py-2.5 text-[#111111] shadow-[0_12px_30px_-14px_rgba(17,17,17,0.28)] backdrop-blur-md transition-colors hover:border-[#111111]/45 hover:bg-white cursor-pointer sm:top-1/2 sm:rounded-full sm:px-2.5 sm:py-3.5 ${
          lang === "ar"
            ? "right-0 rounded-s-xl sm:right-3"
            : "left-0 rounded-e-xl sm:left-3"
        }`}
      >
        <LayoutGrid className="h-4 w-4 stroke-[1.75]" />
        <span
          className="hidden text-[10px] font-semibold tracking-[0.16em] uppercase sm:block"
          style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
        >
          {t.collectionTab}
        </span>
      </motion.button>

      {/* Signature Full-Viewport Split Lookbook (Mobile stacked, Desktop 74% / 26%) */}
      <div className="flex min-h-[100dvh] flex-col lg:grid lg:h-[100dvh] lg:grid-cols-[74%_26%]">
        {/* Left (~74% Desktop / ~54dvh Mobile): Interactive Cutout Lookbook Stage */}
        <LookbookStage
          gender={gender}
          looks={looks}
          activeIndex={activeIndex}
          onSelectIndex={handleSelectIndex}
          isInspectMode={isInspectMode}
          onEnterInspect={handleEnterInspect}
          onExitInspect={handleExitInspect}
          highlightedProductId={highlightedProductId}
          onHighlightProduct={setHighlightedProductId}
          onSelectHotspot={handleSelectHotspot}
          lang={lang}
        />

        {/* Right (~26% Desktop / Stacked Below Mobile): Sticky "In This Look" Panel */}
        <InThisLookSidebar
          gender={gender}
          look={activeLook}
          selectedSizes={selectedSizes}
          onChangeSize={handleChangeSize}
          highlightedProductId={highlightedProductId}
          onHighlightProduct={setHighlightedProductId}
          onCompleteLook={handleCompleteLook}
          justAddedLook={justAddedLook}
          onOpenSizeGuide={handleOpenSizeGuide}
          lang={lang}
        />
      </div>

      {/* Interactive Size Guide Modal */}
      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
        lang={lang}
        targetProductTitle={sizeGuideProduct?.title}
        onApplySize={handleApplyRecommendedSize}
      />

      {/* Slide-Over Full Collection Drawer */}
      <FullCollectionDrawer
        isOpen={isCollectionOpen}
        onClose={() => setIsCollectionOpen(false)}
        lang={lang}
        initialGender={gender}
        onAddToCart={handleAddSingleProduct}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Full-Width Mobile / Sleek Desktop Slide-Over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        lang={lang}
      />
    </main>
  );
}
