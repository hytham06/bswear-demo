"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  type PanInfo,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import {
  type CuratedLook,
  type GenderCollection,
  PRODUCT_BY_ID,
} from "@/data/bswear-products";
import { TRANSLATIONS, formatPrice, type Lang } from "@/lib/i18n";

interface LookbookStageProps {
  gender: GenderCollection;
  looks: CuratedLook[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  isInspectMode: boolean;
  onEnterInspect: () => void;
  onExitInspect: () => void;
  highlightedProductId: number | null;
  onHighlightProduct: (productId: number | null) => void;
  onSelectHotspot: (productId: number) => void;
  lang: Lang;
}

const CAROUSEL_SPRING = {
  type: "spring" as const,
  stiffness: 260,
  damping: 28,
  mass: 0.85,
};

export function LookbookStage({
  gender,
  looks,
  activeIndex,
  onSelectIndex,
  isInspectMode,
  onEnterInspect,
  onExitInspect,
  highlightedProductId,
  onHighlightProduct,
  onSelectHotspot,
  lang,
}: LookbookStageProps) {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === "ar";

  const stageRef = useRef<HTMLElement | null>(null);
  const wheelLockRef = useRef<number>(0);
  const didDragRef = useRef<boolean>(false);
  const [viewportWidth, setViewportWidth] = useState<number>(1440);
  const [isPointerOnStage, setIsPointerOnStage] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  // Smooth 60fps dark circular pointer dot tracking (desktop)
  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);
  const smoothX = useSpring(pointerX, { stiffness: 520, damping: 38, mass: 0.4 });
  const smoothY = useSpring(pointerY, { stiffness: 520, damping: 38, mass: 0.4 });

  useEffect(() => {
    const updateWidth = () => setViewportWidth(window.innerWidth);
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const activeLook = looks[activeIndex] || looks[0];
  const getLookName = (look: CuratedLook) => t.lookNames[look.id] || look.name;

  const stepVisual = (direction: -1 | 1) => {
    const logicalDelta = isRtl ? -direction : direction;
    onSelectIndex((activeIndex + logicalDelta + looks.length) % looks.length);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isInspectMode) {
        onExitInspect();
        return;
      }
      if (isInspectMode) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        stepVisual(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepVisual(-1);
      } else if (e.key === "Enter") {
        onEnterInspect();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, isInspectMode, isRtl, looks.length, onEnterInspect, onExitInspect]);

  // Trackpad / mouse wheel horizontal & vertical navigation
  const handleWheel = (e: React.WheelEvent<HTMLElement>) => {
    if (isInspectMode) return;
    const now = Date.now();
    if (now - wheelLockRef.current < 300) return;

    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) < 16) return;

    wheelLockRef.current = now;
    if (delta > 0) {
      onSelectIndex((activeIndex + 1) % looks.length);
    } else {
      onSelectIndex((activeIndex - 1 + looks.length) % looks.length);
    }
  };

  // Velocity-aware drag/swipe snapping
  const handlePanStart = () => {
    didDragRef.current = false;
    if (!isInspectMode) setIsDragging(true);
  };

  const handlePan = (_: PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 8) {
      didDragRef.current = true;
    }
  };

  const handlePanEnd = (_: PointerEvent, info: PanInfo) => {
    setIsDragging(false);
    if (isInspectMode) return;

    // Velocity-weighted projection for silky natural flicks & gentle drags
    const projected = info.offset.x + info.velocity.x * 0.18;
    const threshold = viewportWidth < 768 ? 36 : 48;

    if (projected < -threshold) {
      stepVisual(1);
    } else if (projected > threshold) {
      stepVisual(-1);
    }

    setTimeout(() => {
      didDragRef.current = false;
    }, 60);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerX.set(e.clientX - rect.left);
    pointerY.set(e.clientY - rect.top);
  };

  // Infinite wrapping circular offset (-2, -1, 0, +1, +2)
  const getRelativeOffset = (index: number) => {
    let diff = index - activeIndex;
    const half = Math.floor(looks.length / 2);
    if (diff > half) diff -= looks.length;
    if (diff < -half) diff += looks.length;
    return isRtl ? -diff : diff;
  };

  const isMobile = viewportWidth < 768;
  const stageWidth = isMobile ? viewportWidth : viewportWidth * 0.74;
  const stepOneX = isMobile
    ? Math.min(126, stageWidth * 0.31)
    : Math.min(230, stageWidth * 0.215);
  const stepTwoX = isMobile
    ? Math.min(225, stageWidth * 0.56)
    : Math.min(435, stageWidth * 0.405);

  return (
    <section
      ref={stageRef}
      onWheel={handleWheel}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setIsPointerOnStage(true)}
      onPointerLeave={() => {
        setIsPointerOnStage(false);
        setIsDragging(false);
      }}
      className="relative flex h-[54dvh] min-h-[390px] w-full flex-col justify-between overflow-hidden bg-[#F7F7F5] select-none sm:h-[64dvh] lg:h-[100dvh] lg:min-h-0"
    >
      {/* Subtle dark circular pointer dot on desktop hover/drag */}
      <motion.div
        aria-hidden="true"
        style={{ x: smoothX, y: smoothY }}
        animate={{
          opacity: isPointerOnStage ? (isDragging ? 0.85 : 0.65) : 0,
          scale: isDragging ? 1.55 : 1,
        }}
        transition={{ duration: 0.16 }}
        className="pointer-events-none absolute top-0 left-0 z-30 hidden h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#111111] lg:block"
      />

      {/* Top Editorial Header (spaced cleanly below floating TopNavBar) */}
      <header className="relative z-30 flex items-start justify-between px-5 pt-16 sm:px-10 sm:pt-22">
        <div className="min-h-[54px] sm:min-h-[68px]">
          <AnimatePresence mode="wait" initial={false}>
            {!isInspectMode ? (
              <motion.div
                key={`carousel-header-${lang}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <h1 className="text-[24px] leading-[1.06] font-semibold tracking-[-0.04em] text-[#111111] sm:text-[38px]">
                  {t.tryTheLookTitle}
                </h1>
                <p className="mt-1 text-[12px] tracking-[-0.01em] text-[#7A7A76] sm:mt-2 sm:text-[13px]">
                  {t.tryTheLookSubtitle}
                </p>
              </motion.div>
            ) : (
              <motion.div
                key={`inspect-header-${lang}-${activeLook.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-start"
              >
                <button
                  type="button"
                  onClick={onExitInspect}
                  className="group inline-flex items-center gap-1.5 text-[12px] font-medium tracking-[-0.01em] text-[#7A7A76] transition-colors hover:text-[#111111] cursor-pointer sm:text-[12.5px]"
                >
                  {isRtl ? (
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  ) : (
                    <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
                  )}
                  <span>{t.backToLooks}</span>
                </button>
                <h2 className="mt-1 text-[24px] leading-[1.06] font-semibold tracking-[-0.04em] text-[#111111] sm:mt-1.5 sm:text-[38px]">
                  {getLookName(activeLook)}
                </h2>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Top-End Close/Reset Circular Outline Button in Inspect Mode */}
        <div className="flex items-center">
          <AnimatePresence>
            {isInspectMode && (
              <motion.button
                key="inspect-close-btn"
                type="button"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.2 }}
                onClick={onExitInspect}
                aria-label="Return to carousel"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4D4D0] bg-white/60 text-[#111111] transition-colors hover:border-[#111111] hover:bg-white cursor-pointer sm:h-10 sm:w-10"
              >
                <X className="h-4 w-4 stroke-[1.6]" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Center Infinite Wrapping Full-Body Cutout Carousel / Focus Stage */}
      <motion.div
        onPanStart={handlePanStart}
        onPan={handlePan}
        onPanEnd={handlePanEnd}
        className={`relative flex flex-1 items-center justify-center overflow-visible ${
          isInspectMode ? "cursor-default" : "cursor-grab active:cursor-grabbing"
        }`}
        style={{ touchAction: "pan-y" }}
      >
        {/* Mobile subtle left/right tap chevrons positioned cleanly below side trigger */}
        {!isInspectMode && (
          <>
            <button
              type="button"
              onClick={() => stepVisual(-1)}
              aria-label="Previous outfit"
              className="absolute left-2.5 top-[66%] z-40 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5E5E5] bg-[#F7F7F5]/85 text-[#111111] shadow-sm backdrop-blur-sm transition-colors active:scale-95 md:hidden"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => stepVisual(1)}
              aria-label="Next outfit"
              className="absolute right-2.5 top-[66%] z-40 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5E5E5] bg-[#F7F7F5]/85 text-[#111111] shadow-sm backdrop-blur-sm transition-colors active:scale-95 md:hidden"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}

        {/* Smooth crossfade when switching between For Him and For Her */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={gender}
            dir="ltr"
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-[34dvh] min-h-[250px] w-full items-center justify-center sm:h-[46dvh] lg:h-[72vh] lg:max-h-[740px]"
          >
            {looks.map((look, index) => {
              const offset = getRelativeOffset(index);
              const absOffset = Math.abs(offset);
              const isCenter = offset === 0;

              let targetX = 0;
              let targetScale = 1;
              let targetOpacity = 1;
              let targetBlur = "blur(0px)";
              let zIndex = 30;

              if (isInspectMode) {
                if (isCenter) {
                  targetX = 0;
                  targetScale = 1.04;
                  targetOpacity = 1;
                  targetBlur = "blur(0px)";
                  zIndex = 35;
                } else {
                  targetX = offset > 0 ? stepTwoX * 1.18 : -stepTwoX * 1.18;
                  targetScale = 0.64;
                  targetOpacity = 0;
                  targetBlur = "blur(4px)";
                  zIndex = 1;
                }
              } else {
                if (isCenter) {
                  targetX = 0;
                  targetScale = 1;
                  targetOpacity = 1;
                  targetBlur = "blur(0px)";
                  zIndex = 30;
                } else if (absOffset === 1) {
                  targetX = offset * stepOneX;
                  targetScale = 0.8;
                  targetOpacity = 0.92;
                  targetBlur = "blur(1.5px)";
                  zIndex = 20;
                } else {
                  targetX = offset * stepTwoX;
                  targetScale = 0.64;
                  targetOpacity = 0.78;
                  targetBlur = "blur(3.5px)";
                  zIndex = 10;
                }
              }

              return (
                <motion.div
                  key={look.id}
                  initial={false}
                  animate={{
                    x: targetX,
                    scale: targetScale,
                    opacity: targetOpacity,
                    filter: targetBlur,
                  }}
                  transition={CAROUSEL_SPRING}
                  style={{
                    zIndex,
                    pointerEvents: isInspectMode && !isCenter ? "none" : "auto",
                    willChange: "transform, opacity",
                  }}
                  onClick={() => {
                    if (didDragRef.current) return;
                    if (isInspectMode) return;
                    if (isCenter) {
                      onEnterInspect();
                    } else {
                      onSelectIndex(index);
                    }
                  }}
                  className={`absolute h-full aspect-[2/3] ${
                    isInspectMode ? "cursor-default" : "cursor-pointer"
                  }`}
                >
                  {/* Pure Transparent Cutout Silhouette — Zero Boxes, Zero Borders */}
                  <div className="relative h-full w-full">
                    <img
                      src={look.cutoutImage}
                      alt={`${getLookName(look)} — B's Wear`}
                      className="h-full w-full object-contain object-bottom"
                      draggable={false}
                    />

                    {/* Interactive White Circular Garment Hotspots (Focus Mode Only) */}
                    <AnimatePresence>
                      {isInspectMode && isCenter && (
                        <motion.div
                          key="hotspots-layer"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.25, delay: 0.08 }}
                          className="absolute inset-0 z-20"
                        >
                          {look.items.map((item, idx) => {
                            const product = PRODUCT_BY_ID[item.productId];
                            if (!product) return null;
                            const isHighlighted =
                              highlightedProductId === item.productId;
                            const tooltipOnLeft = item.hotspot.x > 52;

                            return (
                              <motion.div
                                key={item.productId}
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0, opacity: 0 }}
                                transition={{
                                  type: "spring",
                                  stiffness: 380,
                                  damping: 24,
                                  delay: 0.08 + idx * 0.055,
                                }}
                                style={{
                                  left: `${item.hotspot.x}%`,
                                  top: `${item.hotspot.y}%`,
                                }}
                                className="absolute -translate-x-1/2 -translate-y-1/2"
                              >
                                <button
                                  type="button"
                                  aria-label={`Inspect ${product.title}`}
                                  onMouseEnter={() =>
                                    onHighlightProduct(item.productId)
                                  }
                                  onMouseLeave={() => onHighlightProduct(null)}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onSelectHotspot(item.productId);
                                  }}
                                  className="relative flex h-9 w-9 items-center justify-center cursor-pointer focus:outline-none"
                                >
                                  <motion.span
                                    animate={{
                                      scale: isHighlighted
                                        ? [1, 2.25, 1]
                                        : [1, 1.9, 1],
                                      opacity: isHighlighted
                                        ? [0.7, 0.1, 0.7]
                                        : [0.55, 0, 0.55],
                                    }}
                                    transition={{
                                      duration: isHighlighted ? 1.35 : 2.1,
                                      repeat: Infinity,
                                      ease: "easeInOut",
                                    }}
                                    className="absolute h-4 w-4 rounded-full bg-white/80"
                                  />

                                  <motion.span
                                    animate={{
                                      scale: isHighlighted ? 1.35 : 1,
                                    }}
                                    transition={{
                                      type: "spring",
                                      stiffness: 420,
                                      damping: 24,
                                    }}
                                    className={`relative block h-3 w-3 rounded-full bg-white shadow-[0_1px_8px_rgba(0,0,0,0.35)] ring-1 ${
                                      isHighlighted
                                        ? "ring-[#111111]/70"
                                        : "ring-black/15"
                                    }`}
                                  />
                                </button>

                                <AnimatePresence>
                                  {isHighlighted && (
                                    <motion.div
                                      dir={isRtl ? "rtl" : "ltr"}
                                      initial={{ opacity: 0, y: 4, scale: 0.96 }}
                                      animate={{ opacity: 1, y: 0, scale: 1 }}
                                      exit={{ opacity: 0, y: 4, scale: 0.96 }}
                                      transition={{ duration: 0.16 }}
                                      className={`pointer-events-none absolute top-1/2 z-30 -translate-y-1/2 whitespace-nowrap rounded-full bg-[#111111]/92 px-2.5 py-1 text-white shadow-lg backdrop-blur-md sm:px-3 sm:py-1.5 ${
                                        tooltipOnLeft ? "right-8 sm:right-9" : "left-8 sm:left-9"
                                      }`}
                                    >
                                      <div className="flex items-center gap-1.5 text-[10.5px] leading-none sm:gap-2 sm:text-[11px]">
                                        <span className="max-w-[130px] truncate font-medium sm:max-w-none">
                                          {product.title}
                                        </span>
                                        <span className="font-mono text-[10px] text-white/70 sm:text-[10.5px]">
                                          {formatPrice(product.price, lang)}
                                        </span>
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </motion.div>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Ultra-minimal bottom look selector strip */}
      <footer className="relative z-30 flex items-center justify-between px-5 pb-3.5 sm:px-10 sm:pb-6">
        <div className="flex items-center gap-1 sm:gap-1.5">
          {looks.map((look, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={look.id}
                type="button"
                onClick={() => {
                  if (isInspectMode && !isActive) onExitInspect();
                  onSelectIndex(index);
                }}
                aria-label={`Select ${getLookName(look)}`}
                className={`group flex items-center gap-1.5 rounded-full px-2 py-1 text-[10.5px] transition-all cursor-pointer sm:gap-2 sm:px-2.5 sm:text-[11px] ${
                  isActive
                    ? "bg-[#111111] text-[#F7F7F5]"
                    : "text-[#7A7A76] hover:bg-[#111111]/6 hover:text-[#111111]"
                }`}
              >
                <span className="font-mono text-[10px]">{look.indexLabel}</span>
                {isActive && (
                  <span className="font-medium tracking-[-0.01em]">
                    {getLookName(look)}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <span className="hidden font-mono text-[10px] tracking-[0.14em] text-[#9A9A95] uppercase sm:inline">
          {t.brandCity}
        </span>
      </footer>
    </section>
  );
}
