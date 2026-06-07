import NavBar from "@/components/NavBar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Occasions from "@/components/Occasions";
import FeaturedKit from "@/components/FeaturedKit";
import Ecosystem from "@/components/Ecosystem";
import RaffleBanner from "@/components/RaffleBanner";
import RealCouples from "@/components/RealCouples";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <NavBar />
      <Hero />
      <Marquee />
      <Ecosystem />
      <Occasions />
      <FeaturedKit />
      <RaffleBanner />
      <RealCouples />
      <Footer />
    </div>
  );
}
