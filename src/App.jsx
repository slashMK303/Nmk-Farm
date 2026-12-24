import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactFooter } from './components/ContactFooter';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OrderSection } from './components/OrderSection';
import { ServicesSection } from './components/ServicesSection';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState('Sapi Kurban');

  return (
    <>
      <a href="#main-content" className="skip-link">
        Lewati ke konten utama
      </a>

      <Navbar
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onCloseMenu={() => setMenuOpen(false)}
      />

      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <AboutSection />
        <ServicesSection onSelectTopic={setSelectedTopic} />
        <OrderSection selectedTopic={selectedTopic} />
      </main>

      <ContactFooter />
    </>
  );
}
