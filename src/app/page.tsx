import CNCLandingPage from "@/components/CNCLandingPage";
import CTASection from "@/components/CTASection";
import ManufacturingHero from "@/components/ManufacturingHero";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      {/* <CNCLandingPage /> */}
      <ManufacturingHero />
      <CTASection />
    </div>
  );
}
