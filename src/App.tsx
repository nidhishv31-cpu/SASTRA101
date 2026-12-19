import { HandbookProvider, useHandbook } from './context/HandbookContext';
import { useChapterSpy } from './hooks/useChapterSpy';
import { TopNav } from './components/layout/TopNav';
import { ChapterRail } from './components/layout/ChapterRail';
import { ColophonFooter } from './components/layout/ColophonFooter';
import { HeroStage } from './components/hero/HeroStage';
import { Ch1BeforeArrival } from './components/chapters/Ch1BeforeArrival';
import { Ch2HostelRules } from './components/chapters/Ch2HostelRules';
import { Ch3CampusMap } from './components/chapters/Ch3CampusMap';
import { Ch4Academics } from './components/chapters/Ch4Academics';
import { Ch5PortalsBanking } from './components/chapters/Ch5PortalsBanking';
import { Ch6MessSportsInfra } from './components/chapters/Ch6MessSportsInfra';
import { Ch7CultureGrowth } from './components/chapters/Ch7CultureGrowth';
import { StudentAppsSection } from './components/sections/StudentAppsSection';
import { ImageLightbox } from './components/widgets/ImageLightbox';
import { CommandPalette } from './components/widgets/CommandPalette';

function HandbookShell() {
  const { setActiveChapter } = useHandbook();
  useChapterSpy(setActiveChapter);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to handbook content
      </a>

      {/* Decorative scroll progress indicator (CSS scroll-timeline + JS fallback) */}
      <div id="scroll-progress" aria-hidden="true" />

      <TopNav />
      <HeroStage />

      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-4 pt-8 sm:px-6 lg:px-8 xl:grid-cols-[230px_minmax(0,1fr)]">
        <ChapterRail />
        <main id="main-content" tabIndex={-1} className="min-w-0 max-w-[940px]">
          <Ch1BeforeArrival />
          <Ch2HostelRules />
          <Ch3CampusMap />
          <Ch4Academics />
          <Ch5PortalsBanking />
          <Ch6MessSportsInfra />
          <Ch7CultureGrowth />
          <StudentAppsSection />
        </main>
      </div>

      <ColophonFooter />

      {/* Native top-layer modal dialogs */}
      <ImageLightbox />
      <CommandPalette />
    </>
  );
}

export default function App() {
  return (
    <HandbookProvider>
      <HandbookShell />
    </HandbookProvider>
  );
}
