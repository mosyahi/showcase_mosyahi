import { FloatingNav } from "@/components/FloatingNav";
import { HeroConstellation } from "@/components/HeroConstellation";
import { BentoShowcase } from "@/components/BentoShowcase";
import { DeepDiveSection } from "@/components/DeepDiveSection";
import { GitHubStatsSection } from "@/components/GitHubStatsSection";
import { EcosystemFooter } from "@/components/EcosystemFooter";
import { AppDetailModal } from "@/components/AppDetailModal";
import { CommandPalette } from "@/components/CommandPalette";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <FloatingNav />
      <HeroConstellation />
      <BentoShowcase />
      <DeepDiveSection />
      <GitHubStatsSection />
      <EcosystemFooter />
      <AppDetailModal />
      <CommandPalette />
    </main>
  );
}
