import { AppProvider } from '@/context/AppContext';
import { useLenis } from '@/hooks/useLenis';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { CustomCursor } from '@/components/shared/CustomCursor';
import { Preloader } from '@/components/shared/Preloader';
import { GrainOverlay } from '@/components/shared/GrainOverlay';
import { ScrollToTop } from '@/components/shared/ScrollToTop';
import { HeroSection } from '@/components/sections/HeroSection';
import { IntroStatementSection } from '@/components/sections/IntroStatementSection';
import { PhotoGallerySection } from '@/components/sections/PhotoGallerySection';
import { SignatureExperiencesSection } from '@/components/sections/SignatureExperiencesSection';
import { ExperienceStatsSection } from '@/components/sections/ExperienceStatsSection';
import { VideosSection } from '@/components/sections/VideosSection';
import { ShowreelSection } from '@/components/sections/ShowreelSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { WhyLaksnarraSection } from '@/components/sections/WhyLaksnarraSection';
import { FooterCTASection } from '@/components/sections/FooterCTASection';

function AppContent() {
  useLenis();

  return (
    <>
      <Preloader />
      <CustomCursor />
      <GrainOverlay />
      <Navigation />
      <main>
        <HeroSection />
        <IntroStatementSection />
        <PhotoGallerySection />
        <SignatureExperiencesSection />
        <ExperienceStatsSection />
        <VideosSection />
        <ShowreelSection />
        <TestimonialsSection />
        <WhyLaksnarraSection />
        <FooterCTASection />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
