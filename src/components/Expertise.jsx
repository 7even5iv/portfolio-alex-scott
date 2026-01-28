import React from 'react';
import { 
  Users, Palette, Video, Settings, Target, Calendar, MessageSquare, LineChart,
  Brush, Newspaper, Hash, Image as ImageIcon, Film, Smartphone, PlayCircle, 
  Spline, Wrench, Star 
} from 'lucide-react';

const Expertise = () => {
  const expertises = [
    {
      icon: Users,
      title: 'Community Management stratégique',
      items: [
        { icon: Settings, text: 'Gestion de pages Facebook & Instagram' },
        { icon: Target, text: 'Stratégie de contenu orientée engagement et conversion' },
        { icon: Calendar, text: 'Calendrier éditorial structuré' },
        { icon: MessageSquare, text: 'Animation et modération de communauté' },
        { icon: LineChart, text: 'Analyse des performances et optimisation continue' },
      ],
      objective: 'Positionner votre marque comme une référence crédible et visible.',
    },
    {
      icon: Palette,
      title: 'Graphisme & Identité visuelle',
      items: [
        { icon: Brush, text: 'Création d’identités visuelles cohérentes' },
        { icon: Newspaper, text: 'Flyers, affiches et supports promotionnels' },
        { icon: Hash, text: 'Visuels premium pour réseaux sociaux' },
        { icon: ImageIcon, text: 'Bannières, couvertures et branding digital' },
      ],
      tools: ['Photoshop', 'Illustrator'],
      objective: 'Renforcer votre image de marque avec des visuels élégants et impactants.',
    },
    {
      icon: Video,
      title: 'Montage vidéo & Motion design',
      items: [
        { icon: Film, text: 'Montage vidéo pour réseaux sociaux' },
        { icon: Smartphone, text: 'Reels, stories et formats courts engageants' },
        { icon: PlayCircle, text: 'Vidéos promotionnelles et institutionnelles' },
        { icon: Spline, text: 'Animations graphiques et habillage visuel' },
      ],
      tools: ['After Effects'],
      objective: 'Capter l’attention, raconter une histoire et maximiser la portée de vos contenus.',
    },
  ];

  return (
    <section id="expertise" className="relative py-24 md:py-32 bg-gray-950 text-gray-100 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-indigo-950/10 to-gray-950 pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-indigo-900/20 border border-indigo-800/30 backdrop-blur-lg mb-8 shadow-lg shadow-indigo-900/20">
            <Star className="w-6 h-6 text-indigo-400 animate-pulse" />
            <span className="text-indigo-300 font-semibold text-lg tracking-wide">
              EXPERTISES
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold bg-gradient-to-r from-indigo-300 via-indigo-400 to-purple-400 bg-clip-text text-transparent mb-8">
            Mes expertises
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {expertises.map((exp, index) => (
            <div
              key={index}
              className="glass group p-8 md:p-10 transition-all duration-700 hover:shadow-2xl hover:shadow-indigo-900/40 hover:scale-[1.02]"
            >
              <div className="flex items-center gap-5 mb-8">
                <div className="p-4 rounded-xl bg-indigo-900/30 text-indigo-300 group-hover:bg-indigo-800/40 transition-colors">
                  <exp.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                  {exp.title}
                </h3>
              </div>

              <ul className="space-y-4 mb-8">
                {exp.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300">
                    <item.icon className="w-5 h-5 text-indigo-400" />
                    <span className="text-base">{item.text}</span>
                  </li>
                ))}
              </ul>

              {exp.tools && (
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-4 text-indigo-400 font-medium">
                    <Wrench className="w-5 h-5" />
                    Outils maîtrisés :
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {exp.tools.map((tool, i) => (
                      <div
                        key={i}
                        className="px-4 py-2 rounded-lg bg-indigo-900/20 border border-indigo-800/30 text-indigo-200 text-sm font-medium"
                      >
                        {tool}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-start gap-4 pt-6 border-t border-indigo-900/30">
                <Target className="w-6 h-6 text-indigo-400 flex-shrink-0 mt-1" />
                <div>
                  <strong className="block text-white mb-2 text-lg">Objectif :</strong>
                  <p className="text-gray-300">{exp.objective}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;