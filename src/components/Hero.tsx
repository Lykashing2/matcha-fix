"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-svh min-h-[640px] flex flex-col items-center justify-center overflow-hidden">
      {/* Hero background — artisan pour concept */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=1200&q=90"
          alt="Matcha Fix artisan matcha being prepared"
          fill
          className="object-cover object-center scale-105"
          priority
          sizes="100vw"
        />
        {/* Rich bottom-heavy gradient so text is always readable */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1F2419]/90 via-[#1F2419]/50 to-[#1F2419]/20" />
      </div>

      {/* Japanese accent */}
      <span
        aria-hidden
        className="absolute top-6 right-6 font-[family-name:var(--font-fraunces)] text-[#F7F3E9]/15 text-5xl select-none z-10 tracking-widest"
      >
        抹茶
      </span>

      {/* Content */}
      <div className="relative z-10 text-center px-6 flex flex-col items-center gap-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-4"
        >
          <Image
            src="/logo.jpg"
            alt="Matcha Fix logo"
            width={100}
            height={100}
            className="rounded-full border-2 border-[#F7F3E9]/25 shadow-2xl"
            priority
          />
          <h1
            className="font-[family-name:var(--font-fraunces)] text-[#F7F3E9] leading-[1.0] tracking-tight"
            style={{ fontSize: "clamp(3.5rem, 14vw, 8rem)" }}
          >
            Real matcha.
            <br />
            Made right.
          </h1>
          <p
            className="font-[family-name:var(--font-caveat)] text-[#D4A574]"
            style={{ fontSize: "clamp(1.6rem, 5vw, 2.8rem)" }}
          >
            Phnom Penh.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row gap-3 w-full max-w-xs"
        >
          <a
            href="#delivery"
            className="flex-1 bg-[#D4A574] text-[#1F2419] font-bold text-center py-4 px-7 rounded-full hover:bg-[#c4955e] hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all text-sm tracking-wide"
          >
            Order Delivery
          </a>
          <a
            href="#locations"
            className="flex-1 border-2 border-[#F7F3E9] text-[#F7F3E9] font-bold text-center py-4 px-7 rounded-full hover:bg-[#F7F3E9] hover:text-[#1F2419] hover:scale-[1.02] active:scale-[0.98] transition-all text-sm tracking-wide"
          >
            Find Us
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-[#F7F3E9]/60 text-xs tracking-widest uppercase"
        >
          Three locations · Delivery citywide
        </motion.p>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1"
        aria-hidden
      >
        <div className="w-px h-12 bg-gradient-to-b from-[#F7F3E9]/50 to-transparent" />
      </motion.div>
    </section>
  );
}
