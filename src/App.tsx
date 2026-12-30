import { AboutSection } from './components/AboutSection';
import { EventsSection } from './components/EventsSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { LocationFooter } from './components/LocationFooter';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { ReserveTableSection } from './components/ReserveTableSection';
import { ReviewsSection } from './components/ReviewsSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FBF8F3] text-[#1D1612]">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <MenuSection />
        <ReserveTableSection />
        <EventsSection />
        <ReviewsSection />
        <GallerySection />
      </main>
      <LocationFooter />
      <FloatingWhatsApp />
    </div>
  );
}
