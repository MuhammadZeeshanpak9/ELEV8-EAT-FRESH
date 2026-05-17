import { Hero } from "@/components/Hero";
import { Countdown } from "@/components/Countdown";
import { EmailCapture } from "@/components/EmailCapture";
import { Teaser } from "@/components/Teaser";
import { BrandVision } from "@/components/BrandVision";
import { SocialLinks } from "@/components/SocialLinks";
import { ReturnButton } from "@/components/ReturnButton";
import { Footer } from "@/components/Footer";
import { GalaxyBackground } from "@/components/GalaxyBackground";

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden selection:bg-indigo-primary/20">
      <GalaxyBackground />
      <ReturnButton />
      
      <div className="relative z-10 flex flex-col items-center w-full">
        <Hero 
          brandName="ELEV8 EAT FRESH" 
          subtitle="Organic, clean food, and the natural motion of life."
        />
        <Countdown targetDate="2026-12-31T23:59:59" />
        <Teaser />
        <BrandVision />
        <EmailCapture />
        <SocialLinks />
      </div>
      
      <Footer brandName="ELEV8 EAT FRESH" />
    </main>
  );
}
