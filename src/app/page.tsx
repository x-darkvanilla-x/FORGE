import CNCLandingPage from "@/components/CNCLandingPage";
import CTASection from "@/components/CTASection";
import ManufacturingHero from "@/components/ManufacturingHero";
import PopularDetailsSection from "@/components/PopularDetailsSection";
import YoutubeEmbed from "@/components/Video";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <CNCLandingPage />
      <YoutubeEmbed videoId="E1czmX6bjFA" />
      <ManufacturingHero />
      <CTASection />
      <PopularDetailsSection />
    </div>
  );
}
