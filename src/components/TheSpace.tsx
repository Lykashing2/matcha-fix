"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const photos = [
  {
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80",
    alt: "Matcha Fix cafe interior — clean and bright",
    // PLACEHOLDER — replace with owner-supplied photo
  },
  {
    src: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=800&q=80",
    alt: "Matcha Fix cafe corner seating",
    // PLACEHOLDER — replace with owner-supplied photo
  },
  {
    src: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800&q=80",
    alt: "Matcha Fix drinks on counter",
    // PLACEHOLDER — replace with owner-supplied photo
  },
  {
    src: "https://images.unsplash.com/photo-1493857671505-72967e2e2760?w=800&q=80",
    alt: "Matcha Fix warm ambiance",
    // PLACEHOLDER — replace with owner-supplied photo
  },
];

export default function TheSpace() {
  return (
    <section className="py-20 bg-[#EDE8DC]">
      <div className="max-w-5xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-[family-name:var(--font-fraunces)] text-[#1F2419] mb-8 leading-tight"
          style={{ fontSize: "clamp(1.8rem, 6vw, 3.5rem)" }}
        >
          The space.
        </motion.h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative overflow-hidden rounded-xl ${
                i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"
              }`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 640px) 50vw, 25vw"
              />
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-[family-name:var(--font-caveat)] text-[#4A5D3A] text-xl sm:text-2xl mt-8 text-center"
        >
          Come stay a while. Or take it to go. Either way, you&apos;re welcome here.
        </motion.p>
      </div>
    </section>
  );
}
