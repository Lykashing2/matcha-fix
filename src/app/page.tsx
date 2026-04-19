import Hero from "@/components/Hero";
import SignatureDrinks from "@/components/SignatureDrinks";
import WhyDifferent from "@/components/WhyDifferent";
import Locations from "@/components/Locations";
import Delivery from "@/components/Delivery";
import Reviews from "@/components/Reviews";
import Instagram from "@/components/Instagram";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import StickyOrder from "@/components/StickyOrder";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      {/* Fixed top-left logo */}
      <div className="fixed top-4 left-4 z-50">
        <Image
          src="/logo.jpg"
          alt="Matcha Fix"
          width={48}
          height={48}
          className="rounded-full shadow-lg border border-white/20"
        />
      </div>
      <Hero />
      <SignatureDrinks />
      <WhyDifferent />
      <Locations />
      <Delivery />
      <Reviews />
      <Instagram />
      <Newsletter />
      <Footer />
      <StickyOrder />
    </main>
  );
}
