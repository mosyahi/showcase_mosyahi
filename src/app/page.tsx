import { FloatingNav } from "@/components/FloatingNav";
import { HeroConstellation } from "@/components/HeroConstellation";
import { BentoShowcase } from "@/components/BentoShowcase";
import { DeepDiveSection } from "@/components/DeepDiveSection";
import { GitHubStatsSection } from "@/components/GitHubStatsSection";
import { SaweriaSupporters } from "@/components/SaweriaSupporters";
import { EcosystemFooter } from "@/components/EcosystemFooter";
import { AppDetailModal } from "@/components/AppDetailModal";
import { CommandPalette } from "@/components/CommandPalette";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <a
        href="#main-content"
        className="sr-only fixed top-3 left-3 z-[100] rounded-lg border-2 border-[#18181b] bg-[#faae2b] px-4 py-2 text-sm font-extrabold text-[#18181b] shadow-[3px_3px_0_#18181b] focus:not-sr-only"
      >
        Langsung ke konten utama
      </a>
      <FloatingNav />
      <main id="main-content">
        <HeroConstellation />
        <BentoShowcase />
        <DeepDiveSection />
        <GitHubStatsSection />
        <SaweriaSupporters />
      </main>
      <EcosystemFooter />
      <AppDetailModal />
      <CommandPalette />
    </div>
  );
}
