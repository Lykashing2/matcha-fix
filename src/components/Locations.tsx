"use client";

import { motion } from "framer-motion";

const locations = [
  {
    name: "Toul Kork (TK)",
    address: "Unit 01-60, Street 335, Phnom Penh 120407",
    hours: "Closes 6:00 PM · Daily",
    phone: "+855 96 321 7799",
    mapsUrl: "https://maps.app.goo.gl/7KrWgwgCNrWcnx9s8",
  },
  {
    name: "Factory Phnom Penh",
    address: "GWFJ+77W, Phnom Penh\n(inside Factory Phnom Penh)",
    hours: "Closes 6:30 PM · Daily",
    phone: "+855 96 781 7799",
    mapsUrl: "https://maps.app.goo.gl/d5VcdoEQ61N6Dg2b8",
  },
  {
    name: "Santhormuk",
    address: "#119B, Street 150, Phnom Penh\n(inside Toy Series shop)",
    hours: "8:00 AM – 7:00 PM · Daily",
    phone: "+855 96 321 7799",
    mapsUrl: "https://maps.app.goo.gl/kQHcjEM7k4ZBDSa18",
  },
];

export default function Locations() {
  return (
    <section id="locations" className="py-28 bg-[#F7F3E9]">
      <div className="max-w-5xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-[family-name:var(--font-fraunces)] text-[#1F2419] mb-12 leading-tight"
          style={{ fontSize: "clamp(2.2rem, 7vw, 4.5rem)" }}
        >
          Find us.
        </motion.h2>

        <div className="grid sm:grid-cols-3 gap-6">
          {locations.map((loc, i) => (
            <motion.div
              key={loc.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-[#EDE8DC] rounded-2xl p-7 flex flex-col gap-5"
            >
              <h3 className="font-[family-name:var(--font-fraunces)] text-[#1F2419] text-2xl leading-tight">
                {loc.name}
              </h3>

              <div className="space-y-1.5 text-sm text-[#4A5D3A] leading-relaxed flex-1">
                <p className="whitespace-pre-line">{loc.address}</p>
                <p className="text-[#7A8F5E]">{loc.hours}</p>
                <a
                  href={`tel:${loc.phone.replace(/\s/g, "")}`}
                  className="block font-medium hover:text-[#3a4a2d] transition-colors"
                >
                  {loc.phone}
                </a>
              </div>

              <div className="flex gap-3">
                <a
                  href={loc.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center bg-[#4A5D3A] text-[#F7F3E9] text-sm font-bold py-3 px-4 rounded-full hover:bg-[#3a4a2d] hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  Directions
                </a>
                <a
                  href={`tel:${loc.phone.replace(/\s/g, "")}`}
                  className="flex-1 text-center border-2 border-[#4A5D3A] text-[#4A5D3A] text-sm font-bold py-3 px-4 rounded-full hover:bg-[#4A5D3A] hover:text-[#F7F3E9] hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  Call
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-[#7A8F5E] text-sm mt-10 font-[family-name:var(--font-caveat)] text-lg"
        >
          More locations coming soon.
        </motion.p>
      </div>
    </section>
  );
}
