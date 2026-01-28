import React, { useState, useEffect } from 'react';
import ParticlesBackground from './components/ParticlesBackground';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Expertise from './components/Expertise';
import Projects from './components/Projects';
import Process from './components/Process';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

function App() {
  // État pour le menu mobile (c'est ici que ça manquait !)
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Optionnel : fermer le menu mobile quand on resize vers desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) { // lg breakpoint Tailwind
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="relative min-h-screen bg-gray-950 text-gray-100 overflow-x-hidden">
      <ParticlesBackground />

      {/* Passe les props au Header pour qu'il gère le menu */}
      <Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      <main className="relative z-10 pt-20 md:pt-24 lg:pt-28">
        <Hero />
        <About />
        <Expertise />
        <Projects />
        <Process />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;