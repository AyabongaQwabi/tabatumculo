import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { JukeboxSection } from "@/components/JukeboxSection";
import { LinkUpSection } from "@/components/LinkUpSection";
import { Room27Section } from "@/components/Room27Section";
import { SpazaSection } from "@/components/SpazaSection";

export const metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <JukeboxSection />
      <Room27Section />
      <SpazaSection />
      <LinkUpSection />
      <Footer />
    </main>
  );
}
