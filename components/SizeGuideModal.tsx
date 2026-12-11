"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Ruler, X } from "lucide-react";
import { TRANSLATIONS, type Lang } from "@/lib/i18n";

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Lang;
  targetProductTitle?: string;
  onApplySize: (size: string, applyToAllInLook: boolean) => void;
}

const SIZE_SPECS: Record<string, { chest: string; length: string }> = {
  S: { chest: "108 cm", length: "67 cm" },
  M: { chest: "114 cm", length: "70 cm" },
  L: { chest: "120 cm", length: "73 cm" },
  XL: { chest: "126 cm", length: "76 cm" },
};

function recommendSize(
  heightCm: number,
  weightKg: number,
  fit: "regular" | "oversized"
): "S" | "M" | "L" | "XL" {
  // Streetwear scoring model combining stature & build
  const score = (heightCm - 150) * 0.45 + (weightKg - 45) * 0.85;
  let idx = 0;
  if (score < 27) idx = 0; // S
  else if (score < 42) idx = 1; // M
  else if (score < 58) idx = 2; // L
  else idx = 3; // XL

  if (fit === "oversized" && idx < 3) {
    idx += 1;
  }

  return (["S", "M", "L", "XL"] as const)[idx];
}

export function SizeGuideModal({
  isOpen,
  onClose,
  lang,
  targetProductTitle,
  onApplySize,
}: SizeGuideModalProps) {
  const t = TRANSLATIONS[lang];
  const [heightCm, setHeightCm] = useState<number>(178);
  const [weightKg, setWeightKg] = useState<number>(74);
  const [fit, setFit] = useState<"regular" | "oversized">("regular");

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  const recommended = useMemo(
    () => recommendSize(heightCm, weightKg, fit),
    [heightCm, weightKg, fit]
  );

  const spec = SIZE_SPECS[recommended];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="size-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#111111]/35 backdrop-blur-[3px]"
          />

          <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              key="size-modal-card"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ type: "spring", stiffness: 360, damping: 30 }}
              role="dialog"
              aria-modal="true"
              aria-label={t.sizeModal.title}
              className="pointer-events-auto w-full max-w-[440px] overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#F7F7F5] shadow-[0_32px_80px_-24px_rgba(17,17,17,0.38)]"
            >
              {/* Header */}
              <div className="flex items-start justify-between border-b border-[#E5E5E5] px-6 py-5">
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.14em] text-[#7A7A76] uppercase">
                    <Ruler className="h-3.5 w-3.5" />
                    <span>{t.sizeGuide}</span>
                  </div>
                  <h2 className="mt-1 text-[19px] font-semibold tracking-[-0.025em] text-[#111111]">
                    {t.sizeModal.title}
                  </h2>
                  <p className="mt-0.5 text-[12.5px] text-[#7A7A76]">
                    {targetProductTitle || t.sizeModal.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close size guide"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E5E5E5] bg-white text-[#111111] transition-colors hover:border-[#111111]/40 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Body */}
              <div className="space-y-5 px-6 py-5">
                {/* Height Slider */}
                <div>
                  <div className="mb-2 flex items-baseline justify-between">
                    <label
                      htmlFor="height-slider"
                      className="text-[12.5px] font-medium text-[#111111]"
                    >
                      {t.sizeModal.height}
                    </label>
                    <span className="font-mono text-[14px] font-semibold text-[#111111]">
                      {heightCm} {t.sizeModal.cm}
                    </span>
                  </div>
                  <input
                    id="height-slider"
                    type="range"
                    min={155}
                    max={200}
                    value={heightCm}
                    onChange={(e) => setHeightCm(Number(e.target.value))}
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#DCDCD7] accent-[#111111]"
                  />
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-[#8A8A85]">
                    <span>155</span>
                    <span>178</span>
                    <span>200</span>
                  </div>
                </div>

                {/* Weight Slider */}
                <div>
                  <div className="mb-2 flex items-baseline justify-between">
                    <label
                      htmlFor="weight-slider"
                      className="text-[12.5px] font-medium text-[#111111]"
                    >
                      {t.sizeModal.weight}
                    </label>
                    <span className="font-mono text-[14px] font-semibold text-[#111111]">
                      {weightKg} {t.sizeModal.kg}
                    </span>
                  </div>
                  <input
                    id="weight-slider"
                    type="range"
                    min={48}
                    max={115}
                    value={weightKg}
                    onChange={(e) => setWeightKg(Number(e.target.value))}
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#DCDCD7] accent-[#111111]"
                  />
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-[#8A8A85]">
                    <span>48</span>
                    <span>80</span>
                    <span>115</span>
                  </div>
                </div>

                {/* Fit Preference */}
                <div>
                  <p className="mb-2 text-[12.5px] font-medium text-[#111111]">
                    {t.sizeModal.fitPref}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setFit("regular")}
                      className={`rounded-lg border px-3 py-2 text-[12px] font-medium transition-colors cursor-pointer ${
                        fit === "regular"
                          ? "border-[#111111] bg-[#111111] text-[#F7F7F5]"
                          : "border-[#E5E5E5] bg-white text-[#555552] hover:border-[#111111]/40"
                      }`}
                    >
                      {t.sizeModal.regularFit}
                    </button>
                    <button
                      type="button"
                      onClick={() => setFit("oversized")}
                      className={`rounded-lg border px-3 py-2 text-[12px] font-medium transition-colors cursor-pointer ${
                        fit === "oversized"
                          ? "border-[#111111] bg-[#111111] text-[#F7F7F5]"
                          : "border-[#E5E5E5] bg-white text-[#555552] hover:border-[#111111]/40"
                      }`}
                    >
                      {t.sizeModal.oversizedFit}
                    </button>
                  </div>
                </div>

                {/* Live Recommendation Card */}
                <div className="flex items-center justify-between rounded-xl border border-[#E5E5E5] bg-white p-4">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.12em] text-[#7A7A76] uppercase">
                      {t.sizeModal.recommended}
                    </p>
                    <div className="mt-1.5 flex items-center gap-3 font-mono text-[11.5px] text-[#6E6E6A]">
                      <span>
                        {t.sizeModal.chest}: {spec.chest}
                      </span>
                      <span>·</span>
                      <span>
                        {t.sizeModal.length}: {spec.length}
                      </span>
                    </div>
                  </div>
                  <motion.div
                    key={recommended}
                    initial={{ scale: 0.85, opacity: 0.5 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 420, damping: 24 }}
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#111111] font-mono text-[18px] font-bold text-[#F7F7F5]"
                  >
                    {recommended}
                  </motion.div>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="flex flex-col gap-2 border-t border-[#E5E5E5] bg-white px-6 py-4">
                <button
                  type="button"
                  onClick={() => {
                    onApplySize(recommended, false);
                    onClose();
                  }}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#111111] px-4 text-[13px] font-medium text-[#F7F7F5] transition-colors hover:bg-[#232321] cursor-pointer"
                >
                  <Check className="h-4 w-4" />
                  <span>{t.sizeModal.applyForPiece(recommended)}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onApplySize(recommended, true);
                    onClose();
                  }}
                  className="flex h-9 w-full items-center justify-center rounded-lg border border-[#E5E5E5] bg-transparent px-4 text-[12px] font-medium text-[#555552] transition-colors hover:border-[#111111]/40 hover:text-[#111111] cursor-pointer"
                >
                  {t.sizeModal.applyForLook(recommended)}
                </button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
