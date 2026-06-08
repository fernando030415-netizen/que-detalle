import NavBar from "@/components/NavBar";
import JourneyThread from "@/components/JourneyThread";
import Marquee from "@/components/Marquee";
import Occasions from "@/components/Occasions";
import FeaturedKit from "@/components/FeaturedKit";
import ProductShowcase3D from "@/components/ProductShowcase3D";
import Ecosystem from "@/components/Ecosystem";
import CoupleToolkit from "@/components/CoupleToolkit";
import RaffleBanner from "@/components/RaffleBanner";
import RealCouples from "@/components/RealCouples";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <NavBar />
      <JourneyThread />
      <ProductShowcase3D />
      <Marquee />
      <Ecosystem />
      <CoupleToolkit />
      <Occasions />
      <FeaturedKit />
      <RaffleBanner />
      <RealCouples />
      <Footer />
    </div>
  );
}
