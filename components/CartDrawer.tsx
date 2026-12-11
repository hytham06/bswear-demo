"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Banknote,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
  Zap,
} from "lucide-react";
import { TRANSLATIONS, formatPrice, type Lang } from "@/lib/i18n";
import type { CartItem } from "@/types/cart";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
  lang: Lang;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  lang,
}: CartDrawerProps) {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === "ar";

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const buildWhatsAppUrl = () => {
    const lines =
      lang === "ar"
        ? [
            "مرحباً B's Wear عمّان 👋",
            "أرغب بإتمام طلب سريع:",
            "",
            ...items.map(
              (item, idx) =>
                `${idx + 1}. ${item.product.title} (المقاس: ${item.size}) × ${item.quantity} — ${formatPrice(
                  item.product.price * item.quantity,
                  lang
                )}`
            ),
            "",
            `المجموع: ${formatPrice(subtotal, lang)} (توصيل مجاني لجميع محافظات الأردن)`,
            "طريقة الدفع: الدفع عند الاستلام / CliQ",
          ]
        : [
            "Hello B's Wear Amman 👋",
            "I'd like to place a Quick Order from Try the Look:",
            "",
            ...items.map(
              (item, idx) =>
                `${idx + 1}. ${item.product.title} (Size: ${item.size}) × ${item.quantity} — ${formatPrice(
                  item.product.price * item.quantity,
                  lang
                )}`
            ),
            "",
            `Total: ${formatPrice(subtotal, lang)} (Free Delivery Across Jordan)`,
            "Payment preference: Cash on Delivery / CliQ",
          ];
    const encoded = encodeURIComponent(lines.join("\n"));
    return `https://wa.me/962790000000?text=${encoded}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#111111]/30 backdrop-blur-[3px]"
          />

          {/* Slide-Over Panel (mirrors cleanly in RTL) */}
          <motion.div
            key="cart-panel"
            initial={{ x: isRtl ? "-100%" : "100%" }}
            animate={{ x: 0 }}
            exit={{ x: isRtl ? "-100%" : "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            role="dialog"
            aria-modal="true"
            aria-label={t.yourBag}
            className={`fixed top-0 bottom-0 z-50 flex w-full sm:w-[420px] flex-col bg-[#F7F7F5] shadow-[-24px_0_60px_-20px_rgba(17,17,17,0.28)] ${
              isRtl ? "left-0" : "right-0"
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#111111]/10 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4 w-4 text-[#111111]" />
                <h2 className="text-[16px] font-semibold tracking-[-0.02em] text-[#111111]">
                  {t.yourBag}
                </h2>
                <span className="rounded-full bg-[#111111]/8 px-2 py-0.5 font-mono text-[11px] text-[#111111]/70">
                  {totalCount}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="text-[11.5px] text-[#111111]/45 transition-colors hover:text-[#111111] cursor-pointer"
                  >
                    {t.clear}
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close bag"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#111111]/12 bg-white text-[#111111] transition-colors hover:border-[#111111]/35 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Free Delivery Across Jordan Badge */}
            <div className="border-b border-[#111111]/8 bg-white/80 px-6 py-3">
              <div className="flex items-center gap-2.5 text-[12px] font-medium text-[#111111]">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#111111] text-[#F7F7F5]">
                  <Truck className="h-3.5 w-3.5" />
                </span>
                <span>{t.freeDelivery}</span>
              </div>
            </div>

            {/* Cart Items List */}
            <div className="editorial-scroll flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#111111]/10 bg-white text-[#111111]/40">
                    <ShoppingBag className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-[14px] font-medium text-[#111111]">
                    {t.emptyBagTitle}
                  </p>
                  <p className="mt-1 max-w-[260px] text-[12.5px] text-[#111111]/55">
                    {t.emptyBagDesc}
                  </p>
                </div>
              ) : (
                <ul className="space-y-3.5">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={item.key}
                        layout
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                        transition={{ duration: 0.2 }}
                        className="flex gap-3.5 rounded-2xl border border-[#111111]/8 bg-white p-3"
                      >
                        <div className="relative h-22 w-[68px] shrink-0 overflow-hidden rounded-xl bg-[#EFEFEF]">
                          <img
                            src={item.product.image}
                            alt={item.product.title}
                            className="h-full w-full object-cover object-top"
                          />
                        </div>

                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h3 className="truncate text-[13.5px] font-medium text-[#111111]">
                                {item.product.title}
                              </h3>
                              <p className="mt-0.5 text-[11px] text-[#111111]/50">
                                {t.sizeLabel} {item.size}
                                {item.lookName ? ` · ${item.lookName}` : ""}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.key)}
                              aria-label={`Remove ${item.product.title}`}
                              className="text-[#111111]/35 transition-colors hover:text-[#111111] cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="mt-2.5 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full border border-[#111111]/12 bg-[#F7F7F5]">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.key, -1)}
                                aria-label="Decrease quantity"
                                className="flex h-7 w-7 items-center justify-center text-[#111111]/70 hover:text-[#111111] cursor-pointer"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="min-w-5 text-center font-mono text-[11.5px] font-medium text-[#111111]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.key, 1)}
                                aria-label="Increase quantity"
                                className="flex h-7 w-7 items-center justify-center text-[#111111]/70 hover:text-[#111111] cursor-pointer"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            <span className="text-[13px] font-semibold text-[#111111]">
                              {formatPrice(
                                item.product.price * item.quantity,
                                lang
                              )}
                            </span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-[#111111]/10 bg-white px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6 sm:py-5">
              {/* Payment Method Badges */}
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#111111]/12 bg-[#F7F7F5] px-3 py-1.5 text-[11.5px] font-medium text-[#111111]">
                  <Banknote className="h-3.5 w-3.5 text-[#111111]/70" />
                  <span>{t.cod}</span>
                </span>
                <span className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#111111]/12 bg-[#F7F7F5] px-3 py-1.5 text-[11.5px] font-medium text-[#111111]">
                  <Zap className="h-3.5 w-3.5 text-[#111111]/70" />
                  <span>{t.cliq}</span>
                </span>
              </div>

              {/* Totals */}
              <div className="space-y-1.5 text-[13px]">
                <div className="flex items-center justify-between text-[#111111]/60">
                  <span>{t.deliveryLabel}</span>
                  <span className="text-[12px] font-medium text-[#111111]">
                    {t.free}
                  </span>
                </div>
                <div className="flex items-baseline justify-between pt-1 text-[15px] font-semibold text-[#111111]">
                  <span>{t.total}</span>
                  <span className="text-[17px] font-bold">
                    {formatPrice(subtotal, lang)}
                  </span>
                </div>
              </div>

              {/* Quick Order via WhatsApp */}
              {items.length > 0 ? (
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#111111] px-5 text-[13.5px] font-medium text-[#F7F7F5] shadow-[0_12px_28px_-12px_rgba(17,17,17,0.55)] transition-all hover:bg-[#1E2B22] active:scale-[0.985]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.whatsappOrder}</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#111111]/20 px-5 text-[13.5px] font-medium text-[#111111]/45 cursor-not-allowed"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.whatsappOrder}</span>
                </button>
              )}

              <p className="mt-2.5 text-center text-[11px] text-[#111111]/45">
                {t.cartFootnote}
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
