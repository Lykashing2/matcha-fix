"use client";

import { motion } from "framer-motion";

const reviews = [
  { quote: "Best matcha in Phnom Penh.", author: "Davin Cha" },
  { quote: "Rich, smooth, and perfectly balanced — not too bitter. You can really feel the quality.", author: "Rida Mith" },
  { quote: "One of the best places in Phnom Penh for a proper matcha drink.", author: "Seihak Reach Lay" },
  { quote: "Silky cold whisk. 10/10.", author: "Chhean Chhean" },
  { quote: "Perfect place within walking distance from my gym.", author: "David Oudom" },
  { quote: "Probably my most favorite matcha place.", author: "Infinite HP" },
];

export default function Reviews() {
  return (
    <section className="py-28 bg-[#EDE8DC]">
      <div className="max-w-5xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-[family-name:var(--font-fraunces)] text-[#1F2419] mb-12 leading-tight"
          style={{ fontSize: "clamp(2.2rem, 7vw, 4.5rem)" }}
        >
          What people say.
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-[#F7F3E9] rounded-2xl p-7 flex flex-col justify-between gap-5 hover:shadow-md transition-shadow"
            >
              <p className="font-[family-name:var(--font-fraunces)] text-[#1F2419] text-xl leading-snug">
                &ldquo;{r.quote}&rdquo;
              </p>
              <div className="flex items-center gap-2">
                <span className="text-[#D4A574] text-sm">★★★★★</span>
                <p className="text-[#7A8F5E] text-sm">— {r.author}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-[#4A5D3A] text-sm mt-10"
        >
          ★★★★★ Based on Google Reviews
        </motion.p>
      </div>
    </section>
  );
}
