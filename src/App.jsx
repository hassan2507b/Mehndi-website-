import { useCallback, useState } from 'react';
import Header from './components/layout/Header.jsx';
import MobileMenu from './components/layout/MobileMenu.jsx';
import FloatingActions from './components/layout/FloatingActions.jsx';
import Footer from './components/layout/Footer.jsx';
import Hero from './components/sections/Hero.jsx';
import About from './components/sections/About.jsx';
import Services from './components/sections/Services.jsx';
import Portfolio from './components/sections/Portfolio.jsx';
import Testimonials from './components/sections/Testimonials.jsx';
import Packages from './components/sections/Packages.jsx';
import Process from './components/sections/Process.jsx';
import Faq from './components/sections/Faq.jsx';
import Booking from './components/sections/Booking.jsx';
import useActiveSection from './hooks/useActiveSection.js';
import useScrollY from './hooks/useScrollY.js';
import { sectionIds } from './data/nav.js';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  // "View details" / "Reserve date" buttons pre-select the service in the booking form
  const [service, setService] = useState('royal-bridal');

  const activeId = useActiveSection(sectionIds);
  const scrollY = useScrollY();
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <Header activeId={activeId} scrolled={scrollY > 40} onOpenMenu={() => setMenuOpen(true)} />
      <MobileMenu open={menuOpen} onClose={closeMenu} activeId={activeId} />

      <main id="main" className="w-full">
        <Hero />
        <About />
        <Services onChoose={setService} />
        <Portfolio />
        <Testimonials />
        <Packages onChoose={setService} />
        <Process />
        <Faq />
        <Booking service={service} onServiceChange={setService} />
      </main>

      <Footer />
      <FloatingActions showTop={scrollY > 700} />
    </>
  );
}
