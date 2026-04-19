"use client";

import { motion } from "framer-motion";

const branches = [
  {
    branch: "Toul Kork (TK)",
    url: "https://www.foodpanda.com.kh/en/restaurant/bmrs/matcha-fix-tk",
  },
  {
    branch: "Santhormuk",
    url: "https://www.foodpanda.com.kh/en/restaurant/ej9d/matcha-fix-santhormuk",
  },
];

export default function Delivery() {
  return (
    <section id="delivery" className="py-28 bg-[#4A5D3A]">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <h2
            className="font-[family-name:var(--font-fraunces)] text-[#F7F3E9] leading-tight"
            style={{ fontSize: "clamp(2.2rem, 7vw, 4.5rem)" }}
          >
            Can&apos;t come to us?
            <br />
            We&apos;ll come to you.
          </h2>
          <p className="text-[#c8d4b8] text-sm max-w-[200px] text-right hidden sm:block">
            Order on Foodpanda from your nearest branch.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
          {branches.map((b, i) => (
            <motion.a
              key={b.branch}
              href={b.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-[#3a4a2d] rounded-2xl p-7 flex items-center justify-between hover:bg-[#334227] hover:scale-[1.01] hover:shadow-xl active:scale-[0.99] transition-all"
            >
              <div>
                <p className="text-[#c8d4b8] text-xs font-semibold uppercase tracking-widest mb-1">
                  Order from
                </p>
                <p className="font-[family-name:var(--font-fraunces)] text-[#F7F3E9] text-2xl">
                  {b.branch}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-3xl">🐼</span>
                <span className="text-[#D4A574] text-2xl group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
