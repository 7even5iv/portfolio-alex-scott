import React from 'react';
import { Rocket, Wrench, CheckCircle2, Sparkles, Target, Brush, Video, LineChart, Users } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="relative py-20 md:py-32 bg-gray-950 text-gray-100 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-indigo-950/10 to-gray-950 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-indigo-900/20 border border-indigo-800/30 backdrop-blur-lg mb-6 shadow-lg shadow-indigo-900/20">
            <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
            <span className="text-indigo-300 font-semibold text-base md:text-lg tracking-wide">
              QUI JE SUIS
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-indigo-300 via-indigo-400 to-purple-400 bg-clip-text text-transparent mb-6">
            À propos de moi
          </h2>
        </div>

        <div className="glass p-6 sm:p-8 md:p-10 lg:p-12 max-w-4xl mx-auto overflow-hidden">
          <div className="space-y-6 md:space-y-8 text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed">
            <p className="break-words hyphens-auto">
              <Rocket className="inline w-6 h-6 text-indigo-400 mr-2 align-middle" />
              Spécialisé en <strong className="text-indigo-300">community management</strong>, <strong className="text-indigo-300">design graphique</strong> et <strong className="text-indigo-300">montage vidéo</strong>, je conçois des stratégies de contenu complètes, alliant esthétique, cohérence et performance.
            </p>

            <p className="break-words hyphens-auto">
              <Wrench className="inline w-6 h-6 text-purple-400 mr-2 align-middle" />
              Ma maîtrise des outils professionnels comme <strong className="text-purple-300">Adobe Photoshop</strong>, <strong className="text-purple-300">Illustrator</strong> et <strong className="text-purple-300">After Effects</strong> me permet de produire des visuels et vidéos à fort impact.
            </p>

            <p className="break-words hyphens-auto">
              <CheckCircle2 className="inline w-6 h-6 text-indigo-400 mr-2 align-middle" />
              Chaque projet est abordé avec <strong className="text-indigo-300">rigueur</strong>, <strong className="text-indigo-300">créativité</strong> et <strong className="text-indigo-300">sens du détail</strong> pour offrir une communication professionnelle et orientée résultats.
            </p>
          </div>

          {/* Tags compétences – version mobile-friendly */}
          <div className="mt-10 pt-8 border-t border-indigo-900/30 flex flex-wrap gap-3 justify-center">
            {[
              { icon: Target, label: 'Stratégie' },
              { icon: Brush, label: 'Design' },
              { icon: Video, label: 'Vidéo' },
              { icon: LineChart, label: 'Analyse' },
              { icon: Users, label: 'Community' },
            ].map((skill, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-900/20 border border-indigo-800/30 rounded-full text-indigo-300 font-medium text-sm md:text-base transition-all duration-300 hover:bg-indigo-800/30 hover:scale-105 hover:shadow-lg hover:shadow-indigo-900/30 max-w-full overflow-hidden"
              >
                <skill.icon className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" />
                <span className="truncate">{skill.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;