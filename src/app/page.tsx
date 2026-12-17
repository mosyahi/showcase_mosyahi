import { Preloader } from "@/components/Preloader";
import { FloatingNav } from "@/components/FloatingNav";
import { HeroConstellation } from "@/components/HeroConstellation";
import { StickySpotlight } from "@/components/StickySpotlight";
import { BentoShowcase } from "@/components/BentoShowcase";
import { AppDetailModal } from "@/components/AppDetailModal";
import { CommandPalette } from "@/components/CommandPalette";
import { EcosystemFooter } from "@/components/EcosystemFooter";

export default function HomePage() {
  return (
    <main className="relative min-h-screen">
      <Preloader />
      <FloatingNav />
      <HeroConstellation />
      <StickySpotlight />
      <BentoShowcase />
      <EcosystemFooter />
      <AppDetailModal />
      <CommandPalette />
    </main>
  );
}
