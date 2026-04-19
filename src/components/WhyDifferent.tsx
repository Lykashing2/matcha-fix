"use client";

import { motion } from "framer-motion";

const points = [
  {
    icon: "🍃",
    title: "Ceremonial-grade matcha",
    body: "Sourced, not substituted. You taste the difference immediately.",
  },
  {
    icon: "🥄",
    title: "Whisked to order",
    body: "Nothing pre-made, nothing sitting. Every drink starts fresh.",
  },
  {
    icon: "✦",
    title: "Balanced, not bitter",
    body: "The way matcha should taste. Rich, smooth, and worth every sip.",
  },
];

export default function WhyDifferent() {
  return (
    <section className="py-28 bg-[#4A5D3A]">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex items-end gap-4"
        >
          <h2
            className="font-[family-name:var(--font-fraunces)] text-[#F7F3E9] leading-tight"
            style={{ fontSize: "clamp(2.2rem, 7vw, 4.5rem)" }}
          >
            Why our matcha
            <br />
            is different.
          </h2>
          <span aria-hidden className="text-[#F7F3E9]/15 text-6xl pb-1 select-none">
            茶
          </span>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-6">
          {points.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="bg-[#3a4a2d] rounded-2xl p-8 hover:bg-[#334227] transition-colors"
            >
              <span className="text-3xl mb-4 block">{p.icon}</span>
              <h3 className="font-[family-name:var(--font-fraunces)] text-[#F7F3E9] text-xl mb-3">
                {p.title}
              </h3>
              <p className="text-[#c8d4b8] text-sm leading-relaxed">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
