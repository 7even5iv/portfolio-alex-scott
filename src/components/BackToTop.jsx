import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

const BackToTop = () => {
  const [visible, setVisible] = useState(false);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setVisible(window.scrollY > 600);
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const handleClick = () => {
    setClicked(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Reset l'animation après 600ms
    setTimeout(() => setClicked(false), 600);
  };

  return (
    <button
      onClick={handleClick}
      aria-label="Retour en haut de la page"
      className={`
        fixed bottom-6 right-6 lg:bottom-8 lg:right-8 z-[9999]
        p-4 rounded-full
        bg-gradient-to-br from-blue-600/90 to-indigo-600/90
        text-white backdrop-blur-sm
        shadow-[0_8px_32px_rgba(59,130,246,0.35),inset_0_1px_0_rgba(255,255,255,0.1)]
        transition-all duration-500 ease-out
        hover:scale-110 hover:shadow-[0_0_40px_rgba(59,130,246,0.6),0_20px_60px_rgba(59,130,246,0.4)]
        active:scale-95
        focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-gray-950
        ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20 pointer-events-none'}
        ${clicked ? 'animate-ripple' : ''}
      `}
    >
      {/* Icône avec rotation + bounce au clic */}
      <ArrowUp 
        className={`
          w-6 h-6 transition-transform duration-500
          ${clicked ? 'rotate-180 scale-125' : 'rotate-0 scale-100'}
        `}
      />

      {/* Glow pulsé permanent */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400/20 to-indigo-400/20 blur-xl animate-pulse-slow opacity-70 pointer-events-none" />

      {/* Effet ripple au clic */}
      <div className={`
        absolute inset-0 rounded-full bg-white/20 scale-0 origin-center pointer-events-none
        ${clicked ? 'animate-ripple' : ''}
      `} />
    </button>
  );
};

export default BackToTop;