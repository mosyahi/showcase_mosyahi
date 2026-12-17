import { SpatialGlassScene3D } from "@/components/SpatialGlassScene3D";
import { Preloader } from "@/components/Preloader";
import { FloatingNav } from "@/components/FloatingNav";
import { HeroConstellation } from "@/components/HeroConstellation";
import { TechMarquee } from "@/components/TechMarquee";
import { StickySpotlight } from "@/components/StickySpotlight";
import { BentoShowcase } from "@/components/BentoShowcase";
import { EcosystemFooter } from "@/components/EcosystemFooter";
import { IosFloatingDock } from "@/components/IosFloatingDock";
import { AppDetailModal } from "@/components/AppDetailModal";
import { CommandPalette } from "@/components/CommandPalette";

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-grid-pattern">
      <SpatialGlassScene3D />
      <Preloader />
      <FloatingNav />
      <HeroConstellation />
      <TechMarquee />
      <StickySpotlight />
      <BentoShowcase />
      <EcosystemFooter />
      <IosFloatingDock />
      <AppDetailModal />
      <CommandPalette />
    </main>
  );
}
