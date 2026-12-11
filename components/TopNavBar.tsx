"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import type { GenderCollection } from "@/data/bswear-products";
import { TRANSLATIONS, type Lang } from "@/lib/i18n";

interface TopNavBarProps {
  gender: GenderCollection;
  onChangeGender: (gender: GenderCollection) => void;
  lang: Lang;
  onToggleLang: (lang: Lang) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export function TopNavBar({
  gender,
  onChangeGender,
  lang,
  onToggleLang,
  cartCount,
  onOpenCart,
}: TopNavBarProps) {
  const t = TRANSLATIONS[lang];

  return (
    <div className="pointer-events-none fixed inset-x-0 top-2.5 z-40 flex justify-center px-3 sm:top-3.5 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto flex h-11 w-full max-w-[1380px] items-center justify-between gap-2 rounded-full border border-[#E5E5E5]/90 bg-[#F7F7F5]/88 px-2.5 shadow-[0_8px_30px_-18px_rgba(17,17,17,0.18)] backdrop-blur-md sm:px-4"
      >
        {/* Left: B'S WEAR Wordmark */}
        <span className="shrink-0 px-1 text-[11px] font-semibold tracking-[0.18em] text-[#111111] uppercase sm:px-1.5 sm:text-[12px] sm:tracking-[0.2em]">
          {t.brand}
        </span>

        {/* Center: Sleek For Him | For Her Segmented Pill Switcher */}
        <div
          role="tablist"
          aria-label="Collection gender"
          className="relative flex items-center rounded-full bg-[#ECECE8]/90 p-0.5"
        >
          {(
            [
              { id: "him", label: t.forHim },
              { id: "her", label: t.forHer },
            ] as const
          ).map((tab) => {
            const isActive = gender === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => onChangeGender(tab.id)}
                className={`relative z-10 rounded-full px-3 py-1 text-[11.5px] font-medium transition-colors cursor-pointer sm:px-4 sm:text-[12px] ${
                  isActive
                    ? "text-[#F7F7F5]"
                    : "text-[#6E6E6A] hover:text-[#111111]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="genderPill"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 32,
                      mass: 0.8,
                    }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#111111]"
                  />
                )}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right: EN / عربي Toggle + Cart Icon with Live Badge */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <div className="flex items-center rounded-full border border-[#E5E5E5] bg-white/80 p-0.5 text-[10.5px] font-medium sm:text-[11px]">
            <button
              type="button"
              onClick={() => onToggleLang("en")}
              className={`rounded-full px-1.5 py-0.5 transition-colors cursor-pointer sm:px-2 ${
                lang === "en"
                  ? "bg-[#111111] text-[#F7F7F5]"
                  : "text-[#6E6E6A] hover:text-[#111111]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onToggleLang("ar")}
              className={`rounded-full px-2 py-0.5 transition-colors cursor-pointer sm:px-2.5 ${
                lang === "ar"
                  ? "bg-[#111111] text-[#F7F7F5]"
                  : "text-[#6E6E6A] hover:text-[#111111]"
              }`}
            >
              عربي
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={t.yourBag}
            className="relative flex h-8 items-center gap-1.5 rounded-full border border-[#E5E5E5] bg-white px-2 text-[12px] font-medium text-[#111111] transition-colors hover:border-[#111111]/40 cursor-pointer sm:px-2.5"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#111111] px-1 font-mono text-[10px] font-semibold text-[#F7F7F5]">
              {cartCount}
            </span>
          </button>
        </div>
      </nav>
    </div>
  );
}
