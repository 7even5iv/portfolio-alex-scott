import React from 'react';
import { 
  ShoppingBag, Layers, Paintbrush, Video, MessageSquare,
  IdCard, Newspaper, Hash, Trophy, Cog, Clock, Globe, UserRoundCheck,
  CheckCircle, Briefcase, Medal 
} from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      icon: ShoppingBag,
      title: 'LMA Glams',
      description: 'Community management & montage vidéo',
      tasks: [
        { icon: Paintbrush, text: 'Création de contenus visuels' },
        { icon: Video, text: 'Montage de vidéos promotionnelles' },
        { icon: MessageSquare, text: 'Animation et gestion de la communauté' },
      ],
      accent: 'indigo-600',
    },
    {
      icon: Layers,
      title: 'Projets graphiques & digitaux',
      description: 'Design divers',
      tasks: [
        { icon: IdCard, text: 'Identités visuelles' },
        { icon: Newspaper, text: 'Flyers et supports promotionnels' },
        { icon: Hash, text: 'Contenus réseaux sociaux' },
      ],
      accent: 'indigo-500',
    },
  ];

  const whyChoose = [
    { icon: Trophy, text: 'Positionnement premium orienté résultats' },
    { icon: Cog, text: 'Maîtrise complète du contenu : stratégie, design et vidéo' },
    { icon: Clock, text: 'Respect strict des délais' },
    { icon: Globe, text: 'Compréhension du marché africain' },
    { icon: UserRoundCheck, text: 'Accompagnement professionnel et personnalisé' },
  ];

  return (
    <section id="projects" className="relative py-24 md:py-32 bg-gray-950 text-gray-100 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-indigo-950/10 to-gray-950 pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-indigo-900/20 border border-indigo-800/30 backdrop-blur-lg mb-8 shadow-lg shadow-indigo-900/20">
            <Briefcase className="w-6 h-6 text-indigo-400 animate-pulse" />
            <span className="text-indigo-300 font-semibold text-lg tracking-wide">
              RÉALISATIONS
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold bg-gradient-to-r from-indigo-300 via-indigo-400 to-purple-400 bg-clip-text text-transparent mb-8">
            Mes réalisations
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className="glass group p-8 md:p-10 transition-all duration-700 hover:shadow-2xl hover:shadow-indigo-900/40 hover:scale-[1.02]"
            >
              <div className="flex items-center gap-5 mb-8">
                <div className={`p-4 rounded-xl bg-${project.accent}/30 text-white group-hover:bg-${project.accent}/50 transition-colors`}>
                  <project.icon className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-base md:text-lg">{project.description}</p>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {project.tasks.map((task, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300">
                    <task.icon className="w-5 h-5 text-indigo-400" />
                    <span className="text-base">{task.text}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-2 text-green-400 text-sm md:text-base font-medium">
                <CheckCircle className="w-5 h-5" />
                Projet terminé
              </div>
            </div>
          ))}
        </div>

        {/* Pourquoi me choisir ? */}
        <div className="glass mt-16 md:mt-20 p-8 md:p-12">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-indigo-900/20 border border-indigo-800/30 backdrop-blur-lg mb-8 shadow-lg shadow-indigo-900/20">
              <Medal className="w-6 h-6 text-indigo-400 animate-pulse" />
              <span className="text-indigo-300 font-semibold text-lg tracking-wide">
                POURQUOI MOI ?
              </span>
            </div>

            <h3 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Pourquoi me choisir ?
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChoose.map((reason, index) => (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-gray-900/40 backdrop-blur-lg border border-gray-800/50 transition-all duration-500 hover:bg-gray-800/60 hover:border-indigo-700/50 hover:scale-[1.02] hover:shadow-xl hover:shadow-indigo-900/30"
              >
                <div className="p-3 rounded-lg bg-indigo-900/30 mb-4 group-hover:bg-indigo-800/40 transition-colors">
                  <reason.icon className="w-6 h-6 text-indigo-400" />
                </div>
                <p className="text-gray-200 text-base md:text-lg font-medium leading-relaxed">
                  {reason.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;