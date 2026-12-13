import Navigation from '@/components/Navigation';
import Hud from '@/components/Hud';
import LandingScene from '@/components/scenes/LandingScene';
import OpeningScene from '@/components/scenes/OpeningScene';
import AboutScene from '@/components/scenes/AboutScene';
import WorkScene from '@/components/scenes/WorkScene';
import JourneyScene from '@/components/scenes/JourneyScene';
import CvScene from '@/components/scenes/CvScene';
import ClosingScene from '@/components/scenes/ClosingScene';

export default function Home() {
  return (
    <>
      <Navigation />
      <Hud />
      <main>
        <LandingScene />
        <OpeningScene />
        <WorkScene />
        <AboutScene />
        <JourneyScene />
        <CvScene />
        <ClosingScene />
      </main>
      <footer className="flex flex-wrap items-center justify-between gap-3 bg-ink px-6 pb-20 pt-10 font-mono text-xs uppercase tracking-[0.14em] text-muted sm:px-10 lg:px-16">
        <p>© 2026 Lim Jun Hao, Kuala Lumpur</p>
        <a href="#top" className="hover:text-paper">
          Back to the start
        </a>
      </footer>
    </>
  );
}
