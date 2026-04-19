"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

type Branch = "TK" | "Santhormuk" | "Factory";

type Drink = {
  name: string;
  price?: string;
  desc: string;
  rank?: number;
  img: string;
  category: "matcha" | "creative" | "coffee" | "hojicha";
  branches: Branch[];
};

const drinks: Drink[] = [
  // ── Signature Matcha ──────────────────────────────────────
  {
    name: "Pure Matcha",
    desc: "A smooth, vibrant green tea drink made from finely ground matcha — earthy, refreshing, and naturally energizing with no additives. Clean taste, clean boost.",
    img: "https://images.deliveryhero.io/image/global-menu-service/FP_KH/vendor/ej9d/product/85194f40-3fd5-4270-b429-1744c03e72b6.jpg?width=500",
    category: "matcha",
    branches: ["TK", "Factory", "Santhormuk"],
  },
  {
    name: "Silky Cold Whisk Matcha Latte",
    price: "from $3.95",
    desc: "A smooth and refreshing matcha latte, whisked to perfection for a light, frothy texture with a creamy finish.",
    rank: 1,
    img: "https://images.deliveryhero.io/image/fd-kh/Products/3903958.jpg?width=500",
    category: "matcha",
    branches: ["TK", "Factory", "Santhormuk"],
  },
  {
    name: "Classic Matcha Latte",
    price: "from $3.75",
    desc: "A timeless favorite, combining rich, vibrant matcha with steamed milk for a creamy, slightly sweet and comforting drink.",
    img: "https://images.deliveryhero.io/image/fd-kh/Products/3903959.jpg?width=500",
    category: "matcha",
    branches: ["TK", "Factory", "Santhormuk"],
  },
  {
    name: "Go-Hard Latte",
    price: "$3.95",
    desc: "Extra bold, full-bodied matcha latte — richer, deeper, and crafted for matcha lovers.",
    img: "https://images.deliveryhero.io/image/global-menu-service/FP_KH/vendor/bmrs/product/c5aaf2ce-7c67-4f3b-94ec-c21fa3ced89a.jpg?width=500",
    category: "matcha",
    branches: ["TK", "Factory"],
  },
  {
    name: "Go-Home Latte",
    price: "$3.55",
    desc: "A light, easygoing matcha latte — smooth, gentle, and perfect for beginners.",
    img: "https://images.deliveryhero.io/image/global-menu-service/FP_KH/vendor/bmrs/product/263683fe-cbcd-4e90-8387-397bb68a0566.jpg?width=500",
    category: "matcha",
    branches: ["TK", "Factory"],
  },
  {
    name: "Matcha-Cinno",
    price: "$3.85",
    desc: "Airy matcha topped with a light cream cap for a fluffy, cloud-like texture.",
    img: "https://images.deliveryhero.io/image/global-menu-service/FP_KH/vendor/bmrs/product/24cc587c-8b03-4346-8596-e3429ba8d521.jpg?width=500",
    category: "matcha",
    branches: ["TK", "Factory"],
  },
  {
    name: "Dirty Matcha",
    price: "$3.95",
    desc: "Matcha calm, espresso fire. Perfect harmony in a cup.",
    img: "https://images.deliveryhero.io/image/fd-kh/Products/3903960.jpg?width=500",
    category: "matcha",
    branches: ["TK", "Factory"],
  },
  {
    name: "Golden Fusion Latte",
    price: "$3.95",
    desc: "Earthy matcha meets bold coffee, swirled with creamy salted caramel — bold, smooth and perfectly balanced.",
    img: "https://images.deliveryhero.io/image/fd-kh/Products/3903956.jpg?width=500",
    category: "matcha",
    branches: ["TK", "Factory"],
  },

  // ── Hojicha ───────────────────────────────────────────────
  {
    name: "Hojicha Latte",
    price: "from $3.75",
    desc: "A soothing blend of roasted green tea and silky steamed milk — warm, nutty aroma with gentle caramel notes. Smooth, comforting, and deeply relaxing.",
    rank: 3,
    img: "https://images.deliveryhero.io/image/fd-kh/Products/3903961.jpg?width=500",
    category: "hojicha",
    branches: ["TK", "Factory", "Santhormuk"],
  },
  {
    name: "Pure Hojicha",
    price: "$3.20",
    desc: "Straight hojicha — roasted, earthy, and soothing. No extras, just the tea.",
    img: "https://images.deliveryhero.io/image/global-menu-service/FP_KH/vendor/bmrs/product/95ebb038-9200-4f7f-884d-36d84d764741.jpg?width=500",
    category: "hojicha",
    branches: ["TK", "Factory"],
  },

  // ── Creative ──────────────────────────────────────────────
  {
    name: "Sea Salt Matcha Latte",
    price: "from $4.25",
    desc: "A balanced blend of earthy matcha and velvety milk, topped with a hint of sea salt for a subtle savory twist.",
    rank: 4,
    img: "https://images.deliveryhero.io/image/global-menu-service/FP_KH/vendor/ej9d/product/4078277/71395562-fdc4-4192-8cda-2e8bf025d7d5.jpg?width=500",
    category: "creative",
    branches: ["TK", "Factory", "Santhormuk"],
  },
  {
    name: "Pink Pink Fix",
    price: "$4.25",
    desc: "Smooth matcha layered over fluffy strawberry cream and finished with Oreo crumbs — sweet, fruity, dessert-style.",
    img: "https://images.deliveryhero.io/image/global-menu-service/FP_KH/vendor/bmrs/product/0873e1f3-7c65-4a32-bba3-43de564bd916.jpg?width=500",
    category: "creative",
    branches: ["TK", "Factory"],
  },
  {
    name: "Cookie Delight",
    price: "from $4.25",
    desc: "Sweet matcha paired with cookie-inspired flavors — a dessert-like treat in every sip.",
    rank: 2,
    img: "https://images.deliveryhero.io/image/global-menu-service/FP_KH/vendor/ej9d/product/4078280/551c015c-0305-4dbd-95ce-084aff8f7386.jpg?width=500",
    category: "creative",
    branches: ["TK", "Factory", "Santhormuk"],
  },
  {
    name: "Banana Bread Matcha",
    price: "$4.25",
    desc: "Warm banana-bread flavor folded into creamy matcha — cozy, bakery-style sip.",
    img: "https://images.deliveryhero.io/image/global-menu-service/FP_KH/vendor/bmrs/product/2e70072f-5d05-4525-9666-2845a4d23f75.jpg?width=500",
    category: "creative",
    branches: ["TK", "Factory"],
  },
  {
    name: "Earl Green Delight",
    price: "$4.25",
    desc: "Matcha infused with Earl Grey notes for a floral, aromatic twist.",
    img: "https://images.deliveryhero.io/image/global-menu-service/FP_KH/vendor/bmrs/product/42490576-7e4e-4930-a0bd-551b3ab07ed9.jpg?width=500",
    category: "creative",
    branches: ["TK", "Factory"],
  },
  {
    name: "Matcha Tastes Like Grass",
    price: "$4.25",
    desc: "A playful nod to matcha's natural flavor — earthy, vegetal, with notes of bitterness and umami.",
    img: "https://images.deliveryhero.io/image/global-menu-service/FP_KH/vendor/ej9d/product/4078279/a182522b-4cf4-4edd-bfb8-506f84c087bb.jpg?width=500",
    category: "creative",
    branches: ["TK", "Factory", "Santhormuk"],
  },
  {
    name: "Matcha Te-Jrouk",
    price: "$3.95",
    desc: "Refreshing lemonade mixed with matcha — bright, tangy, and uplifting.",
    img: "https://images.deliveryhero.io/image/global-menu-service/FP_KH/vendor/bmrs/product/8f6921d8-c7f3-45e7-99c1-5cbf5f32d8dc.jpg?width=500",
    category: "creative",
    branches: ["TK", "Factory"],
  },
  {
    name: "Kyoto Sweet Latte",
    price: "$3.25",
    desc: "A sweet, smooth latte with a Japanese-inspired touch.",
    img: "https://images.deliveryhero.io/image/global-menu-service/FP_KH/vendor/bmrs/product/694c3ada-e56d-4966-bd84-d927b8b252c4.jpg?width=500",
    category: "creative",
    branches: ["TK", "Factory"],
  },

  // ── Coffee ────────────────────────────────────────────────
  {
    name: "Espresso",
    price: "$2.50",
    desc: "Hot espresso. Bold and clean.",
    img: "https://images.deliveryhero.io/image/global-menu-service/FP_KH/vendor/bmrs/product/55fbabf1-7356-4ba4-9c49-ff1ae90fd312.jpg?width=500",
    category: "coffee",
    branches: ["TK", "Factory"],
  },
  {
    name: "Hot Americano",
    price: "$2.20",
    desc: "Espresso diluted with hot water.",
    img: "https://images.deliveryhero.io/image/fd-kh/Products/3903970.jpg?width=500",
    category: "coffee",
    branches: ["TK", "Factory"],
  },
  {
    name: "Hot Cappuccino",
    price: "$2.70",
    desc: "Equal parts espresso, steamed milk and milk foam.",
    img: "https://images.deliveryhero.io/image/fd-kh/Products/3903969.jpg?width=500",
    category: "coffee",
    branches: ["TK", "Factory"],
  },
  {
    name: "Hot Latte",
    price: "$2.50",
    desc: "Espresso with mostly steamed milk and a thin foam layer.",
    img: "https://images.deliveryhero.io/image/fd-kh/Products/3903971.jpg?width=500",
    category: "coffee",
    branches: ["TK", "Factory"],
  },
  {
    name: "Iced Americano",
    price: "$2.40",
    desc: "Espresso and cold water served over ice.",
    img: "https://images.deliveryhero.io/image/fd-kh/Products/3903972.jpg?width=500",
    category: "coffee",
    branches: ["TK", "Factory"],
  },
  {
    name: "Iced Latte",
    price: "$2.70",
    desc: "Espresso and cold milk served over ice.",
    img: "https://images.deliveryhero.io/image/fd-kh/Products/3903973.jpg?width=500",
    category: "coffee",
    branches: ["TK", "Factory"],
  },
];

const BRANCH_COLORS: Record<Branch, { bg: string; text: string }> = {
  TK:         { bg: "#4A5D3A", text: "#F7F3E9" },
  Santhormuk: { bg: "#D4A574", text: "#1F2419" },
  Factory:    { bg: "#7A8F5E", text: "#F7F3E9" },
};

const tabs = [
  { key: "matcha",   label: "Matcha"   },
  { key: "hojicha",  label: "Hojicha"  },
  { key: "creative", label: "Creative" },
  { key: "coffee",   label: "Coffee"   },
] as const;

const CARD_W = 260 + 16; // card width + gap

export default function SignatureDrinks() {
  const [active, setActive] = useState<"matcha" | "hojicha" | "creative" | "coffee">("matcha");
  const [selectedDrink, setSelectedDrink] = useState<Drink | null>(null);
  const filtered = drinks.filter((d) => d.category === active);
  const totalWidth = filtered.length * CARD_W;

  return (
    <section id="menu" className="py-28 bg-[#F7F3E9]">
      <div className="px-6 mb-8 max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-[family-name:var(--font-fraunces)] text-[#1F2419] leading-tight mb-6"
          style={{ fontSize: "clamp(2rem, 7vw, 4rem)" }}
        >
          What everyone&apos;s ordering.
        </motion.h2>

        {/* Category tabs */}
        <div className="flex gap-2 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActive(tab.key)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
                active === tab.key
                  ? "bg-[#4A5D3A] text-[#F7F3E9]"
                  : "bg-[#EDE8DC] text-[#4A5D3A] hover:bg-[#d8d2c4]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Endless marquee — key forces remount + fresh animation on every tab switch */}
      <div className="overflow-hidden pb-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="flex gap-4 w-max"
            style={{ willChange: "transform" }}
            initial={{ x: 0 }}
            animate={{ x: -totalWidth }}
            transition={{
              duration: Math.max(totalWidth / 80, 10),
              repeat: Infinity,
              ease: "linear",
              repeatType: "loop",
            }}
          >
            {[...filtered, ...filtered].map((drink, i) => (
              <motion.div
                key={`${drink.name}-${i}`}
                animate={{ y: [0, -10, 0] }}
                transition={{
                  y: {
                    duration: 3 + (i % 3) * 0.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.15,
                  },
                }}
                className="relative flex-shrink-0 w-[260px] bg-[#EDE8DC] rounded-2xl overflow-hidden group"
              >
                <div className="relative h-44 w-full overflow-hidden">
                  <Image
                    src={drink.img}
                    alt={drink.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="260px"
                  />
                  {drink.rank && (
                    <span className="absolute top-3 left-3 bg-[#D4A574] text-[#1F2419] text-[10px] font-semibold px-2 py-1 rounded-full tracking-wide">
                      #{drink.rank} Most Liked
                    </span>
                  )}
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-[family-name:var(--font-fraunces)] text-[#1F2419] text-lg leading-tight">
                      {drink.name}
                    </h3>
                    {drink.price && (
                      <span className="text-[#7A8F5E] text-sm font-semibold shrink-0 mt-0.5">
                        {drink.price}
                      </span>
                    )}
                  </div>

                  <p className="text-[#4A5D3A] text-xs leading-relaxed line-clamp-2 mb-3">
                    {drink.desc}
                  </p>

                  {/* Branch availability */}
                  <div className="flex gap-1 flex-wrap mb-3">
                    {drink.branches.map((b) => (
                      <span
                        key={b}
                        className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                        style={{ background: BRANCH_COLORS[b].bg, color: BRANCH_COLORS[b].text }}
                      >
                        {b}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setSelectedDrink(drink)}
                      className="flex-1 text-center border border-[#4A5D3A] text-[#4A5D3A] text-[10px] font-semibold py-2 px-3 rounded-full hover:bg-[#4A5D3A] hover:text-[#F7F3E9] transition-colors"
                    >
                      Quick View
                    </button>
                    <a
                      href="#delivery"
                      className="flex-1 text-center bg-[#4A5D3A] text-[#F7F3E9] text-[10px] font-semibold py-2 px-3 rounded-full hover:bg-[#3a4a2d] transition-colors"
                    >
                      Order Now
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Quick View Modal */}
      <AnimatePresence>
        {selectedDrink && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDrink(null)}
              className="fixed inset-0 z-[60] bg-[#1F2419]/80 backdrop-blur-md flex items-center justify-center p-6"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[70] w-full max-w-lg bg-[#F7F3E9] rounded-3xl overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setSelectedDrink(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-[#1F2419]/10 hover:bg-[#1F2419]/20 rounded-full flex items-center justify-center text-[#1F2419] transition-colors"
                aria-label="Close"
              >
                ✕
              </button>

              <div className="flex flex-col md:flex-row">
                <div className="relative h-64 md:h-auto md:w-1/2 overflow-hidden">
                  <Image
                    src={selectedDrink.img}
                    alt={selectedDrink.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-8 md:w-1/2 flex flex-col gap-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#7A8F5E]">
                      {selectedDrink.category}
                    </span>
                    <h3 className="font-[family-name:var(--font-fraunces)] text-[#1F2419] text-3xl leading-tight mt-1">
                      {selectedDrink.name}
                    </h3>
                  </div>
                  
                  <p className="text-[#4A5D3A] text-sm leading-relaxed">
                    {selectedDrink.desc}
                  </p>

                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xl font-bold text-[#1F2419]">
                      {selectedDrink.price || "Contact for price"}
                    </span>
                    <div className="flex gap-1">
                      {selectedDrink.branches.map((b) => (
                        <span
                          key={b}
                          className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                          style={{ background: BRANCH_COLORS[b].bg, color: BRANCH_COLORS[b].text }}
                        >
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>

                  <a
                    href="#delivery"
                    onClick={() => setSelectedDrink(null)}
                    className="mt-4 block text-center bg-[#4A5D3A] text-[#F7F3E9] font-bold py-4 rounded-2xl hover:bg-[#3a4a2d] transition-all"
                  >
                    Order Now
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
