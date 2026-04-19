"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const branches = [
  {
    label: "Toul Kork (TK)",
    address: "Unit 01-60, Street 335, Phnom Penh",
    href: "https://www.foodpanda.com.kh/en/restaurant/bmrs/matcha-fix-tk",
  },
  {
    label: "Santhormuk",
    address: "#119B, Street 150 (Toy Series), Phnom Penh",
    href: "https://www.foodpanda.com.kh/en/restaurant/ej9d/matcha-fix-santhormuk",
  },
];

export default function StickyOrder() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(label);
    });
  };

  return (
    <>
      {/* Mobile-only sticky button — bottom-right, appears after 400px scroll */}
      <AnimatePresence>
        {visible && (
          <motion.button
            key="sticky-btn"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(true)}
            aria-label="Order Now"
            className="md:hidden fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-[#D4A574] text-white font-bold px-5 py-3 rounded-full shadow-lg active:scale-95 transition-transform"
            style={{ willChange: "opacity" }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
            Order Now
          </motion.button>
        )}
      </AnimatePresence>

      {/* Modal */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden fixed inset-0 z-50 bg-[#1F2419]/60 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />

            {/* Modal card */}
            <motion.div
              key="modal"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.2 }}
              className="md:hidden fixed inset-x-6 top-1/2 -translate-y-1/2 z-50 bg-[#F7F3E9] rounded-2xl shadow-2xl p-6"
            >
              {/* Close */}
              <button
                onClick={() => setOpen(false)}
                className="absolute top-4 right-4 text-[#4A5D3A] hover:text-[#1F2419] text-xl leading-none"
                aria-label="Close"
              >
                ✕
              </button>

              <h3 className="font-[family-name:var(--font-fraunces)] text-[#1F2419] text-xl mb-1">
                Order on Foodpanda
              </h3>
              <p className="text-[#7A8F5E] text-sm mb-5">
                Choose your nearest branch.
              </p>

              <div className="flex flex-col gap-3">
                {branches.map((b) => (
                  <div key={b.label} className="flex flex-col gap-1">
                    <a
                      href={b.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between bg-[#4A5D3A] text-[#F7F3E9] font-semibold px-5 py-4 rounded-xl hover:bg-[#3a4a2d] transition-colors"
                    >
                      <span>Order from {b.label}</span>
                      <span className="text-[#D4A574]">↗</span>
                    </a>
                    <button
                      onClick={() => copyToClipboard(b.address, b.label)}
                      className="text-left px-5 py-2 text-[10px] font-bold uppercase tracking-widest text-[#7A8F5E] hover:text-[#1F2419] transition-colors flex items-center gap-2"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                      {copied === b.label ? "Address Copied!" : "Copy Address"}
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
