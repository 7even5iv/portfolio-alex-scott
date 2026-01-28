import React from 'react';
import { Search, Target, Paintbrush, CheckCircle, LineChart, Cog } from 'lucide-react';

const Process = () => {
  const steps = [
    { icon: Search, number: '1', title: 'Analyse approfondie', description: 'Étude complète de votre marque, objectifs et audience pour définir la stratégie optimale' },
    { icon: Target, number: '2', title: 'Stratégie digitale', description: 'Création d’un plan d’action personnalisé aligné sur vos objectifs business' },
    { icon: Paintbrush, number: '3', title: 'Création & Production', description: 'Développement des contenus visuels et vidéos selon les meilleurs standards' },
    { icon: CheckCircle, number: '4', title: 'Validation & Diffusion', description: 'Revue conjointe et déploiement stratégique sur vos canaux digitaux' },
    { icon: LineChart, number: '5', title: 'Optimisation continue', description: 'Suivi des performances et ajustements pour maximiser le retour sur investissement' },
  ];

  return (
    <section id="process" className="relative py-24 md:py-32 bg-gray-950 text-gray-100 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-indigo-950/10 to-gray-950 pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-8 max-w-6xl relative z-10">
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-indigo-900/20 border border-indigo-800/30 backdrop-blur-lg mb-8 shadow-lg shadow-indigo-900/20">
            <Cog className="w-6 h-6 text-indigo-400 animate-pulse" />
            <span className="text-indigo-300 font-semibold text-lg tracking-wide">
              PROCESSUS
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold bg-gradient-to-r from-indigo-300 via-indigo-400 to-purple-400 bg-clip-text text-transparent mb-8">
            Processus de collaboration
          </h2>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-indigo-600/30 via-indigo-500/20 to-transparent transform -translate-x-1/2" />

          <div className="space-y-12 md:space-y-16">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={index}
                  className={`relative flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-12 ${isEven ? 'md:justify-start' : 'md:justify-end md:flex-row-reverse'}`}
                >
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-indigo-900/40 backdrop-blur-sm border-2 border-indigo-600/50 flex items-center justify-center text-2xl md:text-3xl font-bold text-indigo-300 shadow-lg shadow-indigo-900/30 transition-all duration-300 group-hover:scale-110 group-hover:border-indigo-400/70">
                      {step.number}
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <step.icon className="w-7 h-7 md:w-9 md:h-9 text-indigo-400 opacity-80" />
                    </div>
                  </div>

                  <div className="w-full md:w-5/12 p-6 md:p-8 rounded-2xl glass transition-all duration-500 group hover:scale-[1.03] hover:shadow-xl hover:shadow-indigo-900/20 hover:border-indigo-800/50">
                    <h3 className="text-xl md:text-2xl font-semibold text-white mb-3">{step.title}</h3>
                    <p className="text-gray-300 text-base md:text-lg leading-relaxed">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;