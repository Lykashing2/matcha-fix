"use client";

import { motion } from "framer-motion";

const placeholderPosts = Array.from({ length: 6 }, (_, i) => ({
  id: i,
  color: i % 2 === 0 ? "#4A5D3A" : "#7A8F5E",
}));

export default function Instagram() {
  return (
    <section className="py-28 bg-[#F7F3E9]">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <h2
            className="font-[family-name:var(--font-fraunces)] text-[#1F2419] leading-tight"
            style={{ fontSize: "clamp(2.2rem, 7vw, 4.5rem)" }}
          >
            See what&apos;s pouring today.
          </h2>
          <a
            href="https://www.instagram.com/matchafix.kh"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#4A5D3A] text-[#F7F3E9] text-sm font-bold px-5 py-2.5 rounded-full hover:bg-[#3a4a2d] hover:scale-[1.02] active:scale-[0.98] transition-all whitespace-nowrap"
          >
            Follow @matchafix.kh ↗
          </a>
        </motion.div>

        {/* Placeholder grid — replace with real Instagram embed */}
        <div className="grid grid-cols-3 gap-3">
          {placeholderPosts.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="aspect-square rounded-2xl overflow-hidden"
              style={{ background: p.color }}
              aria-hidden
            >
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-[#F7F3E9]/20 text-5xl select-none">
                  {i % 3 === 0 ? "抹茶" : i % 3 === 1 ? "茶" : "✦"}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
