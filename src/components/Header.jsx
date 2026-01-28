import React, { useState, useEffect } from 'react';
import { Menu, X, Crown, Home, User, Star, Briefcase, Cog, Handshake } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'Accueil', href: '#home', icon: Home },
    { name: 'À propos', href: '#about', icon: User },
    { name: 'Expertises', href: '#expertise', icon: Star },
    { name: 'Réalisations', href: '#projects', icon: Briefcase },
    { name: 'Processus', href: '#process', icon: Cog },
    { name: 'Contact', href: '#contact', icon: Handshake, primary: true },
  ];

  return (
    <>
      <header className={`
        fixed top-0 inset-x-0 z-50 transition-all duration-700 ease-out
        ${isScrolled 
          ? 'bg-gray-950/90 backdrop-blur-2xl border-b border-indigo-900/40 shadow-2xl' 
          : 'bg-transparent border-b border-transparent'}
      `}>
        <div className="container mx-auto px-5 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo + Photo profil */}
            <a href="#home" className="flex items-center gap-4 group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/30 to-blue-500/30 rounded-full blur-xl opacity-50 group-hover:opacity-80 transition-opacity duration-700 animate-pulse-slow" />
                <img
                  src="/images/profile.png" // mets ta photo ici
                  alt="Alex Scott"
                  className="
                    w-10 h-10 lg:w-12 lg:h-12 rounded-full object-cover border-2 border-indigo-500/50
                    group-hover:border-indigo-400 group-hover:scale-110 group-hover:rotate-6
                    transition-all duration-500 shadow-lg shadow-indigo-900/40
                  "
                />
              </div>
              <span className="text-xl lg:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white to-indigo-200 bg-clip-text text-transparent">
                Alex Scott
              </span>
            </a>

            {/* Navigation desktop */}
            <nav className="hidden lg:flex items-center gap-10">
              {links.map(link => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`
                    relative font-medium text-gray-300 hover:text-white transition-all duration-400
                    ${link.primary 
                      ? 'px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-full shadow-lg hover:shadow-indigo-700/50 hover:-translate-y-1' 
                      : 'after:content-[""] after:absolute after:bottom-[-8px] after:left-0 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-indigo-400 after:to-blue-500 hover:after:w-full after:transition-all'}
                  `}
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Hamburger */}
            <button
              className="lg:hidden p-2.5 rounded-full bg-gray-800/50 hover:bg-gray-700/70 transition-all"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Fermer" : "Menu"}
            >
              {isMenuOpen ? (
                <X className="w-7 h-7 text-indigo-300 transition-transform duration-500 rotate-180" />
              ) : (
                <Menu className="w-7 h-7 text-indigo-300 transition-transform duration-500" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Menu mobile premium */}
      <div className={`
        fixed inset-0 z-40 bg-gradient-to-b from-gray-950/95 to-black/95 backdrop-blur-2xl lg:hidden transition-all duration-700 ease-out
        ${isMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full'}
      `}>
        <div className="flex flex-col h-full pt-24 px-6">
          <nav className="flex flex-col gap-8 text-2xl font-semibold">
            {links.map(link => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`
                  flex items-center gap-5 py-6 px-8 rounded-2xl transition-all duration-400
                  ${link.primary 
                    ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-2xl' 
                    : 'text-gray-300 hover:text-white hover:bg-indigo-900/40 hover:translate-x-4'}
                `}
              >
                <link.icon className="w-7 h-7" />
                {link.name}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
};

export default Header;