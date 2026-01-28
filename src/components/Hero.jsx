import React from 'react';
import { Award, Handshake, Eye, TrendingUp, LayoutDashboard, Clock } from 'lucide-react';

const Hero = () => {
  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center bg-gray-950 text-gray-100 overflow-hidden pt-20 md:pt-0"
    >
      {/* Fond esthétique */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-indigo-950/15 to-gray-950 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(79,70,229,0.15)_0%,transparent_60%)]" />

      <div className="container mx-auto px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-24 py-20 md:py-32">

          {/* Texte + CTA */}
          <div className="max-w-3xl text-center lg:text-left">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-indigo-900/20 border border-indigo-800/30 backdrop-blur-lg mb-10 shadow-lg shadow-indigo-900/20">
              <Award className="w-6 h-6 text-indigo-400 animate-pulse" />
              <span className="text-indigo-300 font-semibold text-lg tracking-wide">
                BIAKOLO ESSOMBA ALEX
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight mb-8 bg-gradient-to-r from-indigo-200 via-indigo-400 to-purple-400 bg-clip-text text-transparent animate-gradient-shift">
              Community Manager • Graphiste • Monteur vidéo
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-gray-300 leading-relaxed max-w-3xl mx-auto lg:mx-0 mb-12 opacity-90 font-light">
              J'accompagne les marques ambitieuses et entrepreneurs exigeants à construire une image forte, captiver leur audience et transformer leur visibilité digitale en résultats concrets et durables.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
              <a
                href="#contact"
                className="group relative inline-flex items-center gap-3 px-8 py-5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-lg rounded-full shadow-xl shadow-indigo-900/30 hover:shadow-2xl hover:shadow-indigo-700/50 hover:scale-105 transition-all duration-500"
              >
                <Handshake className="w-7 h-7" />
                Travaillons ensemble
              </a>

              <a
                href="#projects"
                className="group inline-flex items-center gap-3 px-8 py-5 border-2 border-indigo-500/50 text-indigo-300 hover:text-white hover:bg-indigo-900/20 font-semibold text-lg rounded-full transition-all duration-500 hover:border-indigo-400 hover:shadow-xl hover:shadow-indigo-500/30 hover:scale-105"
              >
                <Eye className="w-7 h-7" />
                Voir mes réalisations
              </a>
            </div>
          </div>

          {/* Photo + stats */}
          <div className="relative order-1 lg:order-2">
            <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto group animate-fade-in-up animation-delay-400">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/30 via-purple-500/30 to-indigo-500/30 rounded-full blur-3xl opacity-40 group-hover:opacity-80 transition-opacity duration-1000 animate-pulse-slow" />
              <div className="absolute inset-3 rounded-full border-4 border-indigo-500/20 group-hover:border-indigo-400/60 transition-all duration-700" />
              <img
                src="/images/profile.png"
                alt="Alex Scott - Biakolo Essomba"
                className="w-full h-full object-cover rounded-full border-4 border-transparent shadow-2xl shadow-indigo-900/50 transition-all duration-700 group-hover:scale-105 group-hover:rotate-3 group-hover:shadow-indigo-700/60"
              />
            </div>

            <div className="grid grid-cols-3 gap-6 mt-12 md:gap-10">
              {[
                { icon: TrendingUp, value: '+100%', label: 'Engagement' },
                { icon: LayoutDashboard, value: '50+', label: 'Projets' },
                { icon: Clock, value: '100%', label: 'Délais' },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center text-center p-5 rounded-2xl bg-gray-900/40 backdrop-blur-lg border border-gray-800/50 transition-all duration-500 hover:scale-105 hover:border-indigo-700/50 hover:shadow-xl hover:shadow-indigo-900/30"
                >
                  <stat.icon className="w-8 h-8 md:w-10 md:h-10 text-indigo-400 mb-3" />
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.value}</h3>
                  <p className="text-sm md:text-base text-gray-400 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;