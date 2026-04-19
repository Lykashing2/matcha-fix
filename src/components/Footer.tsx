import Image from "next/image";

const socials = [
  {
    label: "Instagram",
    handle: "@matchafix.kh",
    href: "https://www.instagram.com/matchafix.kh",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    handle: "@matcha.fix",
    href: "https://www.tiktok.com/@matcha.fix",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.19 8.19 0 0 0 4.79 1.53V6.78a4.85 4.85 0 0 1-1.02-.09z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    handle: "Matcha Fix",
    href: "https://www.facebook.com/matchafix.kh",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
];

const locations = [
  {
    name: "Toul Kork (TK)",
    address: "Unit 01-60, Street 335",
    hours: "Closes 6:00 PM",
    phone: "+855 96 321 7799",
    mapsUrl: "https://maps.app.goo.gl/7KrWgwgCNrWcnx9s8",
  },
  {
    name: "Factory Phnom Penh",
    address: "GWFJ+77W (inside Factory PNH)",
    hours: "Closes 6:30 PM",
    phone: "+855 96 781 7799",
    mapsUrl: "https://maps.app.goo.gl/d5VcdoEQ61N6Dg2b8",
  },
  {
    name: "Santhormuk",
    address: "#119B, Street 150 (Toy Series)",
    hours: "8:00 AM – 7:00 PM",
    phone: "+855 96 321 7799",
    mapsUrl: "https://maps.app.goo.gl/kQHcjEM7k4ZBDSa18",
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#1F2419] text-[#F7F3E9] pt-16 pb-28 md:pb-16 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Main grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">

          {/* Brand */}
          <div className="flex flex-col gap-5 lg:col-span-1">
            <Image src="/logo.jpg" alt="Matcha Fix" width={60} height={60} className="rounded-full" />
            <div>
              <p className="font-[family-name:var(--font-fraunces)] text-xl mb-1">Matcha Fix</p>
              <p className="text-[#c8d4b8] text-sm leading-relaxed">
                Real matcha, made right.<br />Phnom Penh, Cambodia.
              </p>
            </div>
            <p className="font-[family-name:var(--font-caveat)] text-[#7A8F5E] text-lg">
              抹茶 is for everyone.
            </p>
          </div>

          {/* Locations */}
          <div className="lg:col-span-2">
            <p className="text-[#7A8F5E] text-xs font-semibold uppercase tracking-widest mb-5">
              Our Locations
            </p>
            <div className="grid sm:grid-cols-3 gap-5">
              {locations.map((loc) => (
                <div key={loc.name}>
                  <p className="font-[family-name:var(--font-fraunces)] text-[#F7F3E9] text-sm mb-1">
                    {loc.name}
                  </p>
                  <p className="text-[#c8d4b8] text-xs leading-relaxed mb-1">{loc.address}</p>
                  <p className="text-[#7A8F5E] text-xs mb-2">{loc.hours}</p>
                  <div className="flex gap-2">
                    <a
                      href={loc.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] font-semibold bg-[#2d3827] text-[#c8d4b8] px-2.5 py-1 rounded-full hover:bg-[#4A5D3A] hover:text-[#F7F3E9] transition-colors"
                    >
                      Map ↗
                    </a>
                    <a
                      href={`tel:${loc.phone.replace(/\s/g, "")}`}
                      className="text-[10px] font-semibold bg-[#2d3827] text-[#c8d4b8] px-2.5 py-1 rounded-full hover:bg-[#4A5D3A] hover:text-[#F7F3E9] transition-colors"
                    >
                      Call
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <p className="text-[#7A8F5E] text-xs font-semibold uppercase tracking-widest mb-5">
              Connect
            </p>
            <ul className="space-y-4">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-[#c8d4b8] hover:text-[#F7F3E9] transition-colors group"
                  >
                    <span className="text-[#7A8F5E] group-hover:text-[#D4A574] transition-colors">
                      {s.icon}
                    </span>
                    <div>
                      <p className="text-xs font-semibold">{s.label}</p>
                      <p className="text-[10px] text-[#7A8F5E]">{s.handle}</p>
                    </div>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-6 border-t border-[#2d3827]">
              <p className="text-[#7A8F5E] text-xs font-semibold uppercase tracking-widest mb-3">
                Order Online
              </p>
              <div className="flex flex-col gap-2">
                <a
                  href="https://www.foodpanda.com.kh/en/restaurant/bmrs/matcha-fix-tk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#c8d4b8] hover:text-[#F7F3E9] transition-colors"
                >
                  🐼 Foodpanda — TK
                </a>
                <a
                  href="https://www.foodpanda.com.kh/en/restaurant/ej9d/matcha-fix-santhormuk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#c8d4b8] hover:text-[#F7F3E9] transition-colors"
                >
                  🐼 Foodpanda — Santhormuk
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#2d3827] pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-[family-name:var(--font-caveat)] text-[#7A8F5E] text-lg">
            See you soon.
          </p>
          <p className="text-[#4A5D3A] text-xs">
            © {new Date().getFullYear()} Matcha Fix · Phnom Penh, Cambodia
          </p>
        </div>
      </div>
    </footer>
  );
}
