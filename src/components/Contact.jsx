import React, { useState } from 'react';
import { 
  MessageCircle, Mail, Facebook, Instagram, Clock, Phone, 
  ArrowRight, Send, User, Briefcase, CalendarDays, Calendar 
} from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    project: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // ton mailto ou API ici
  };

  const contactMethods = [
    { icon: MessageCircle, title: 'WhatsApp', info: '+237 677 300 415', link: 'https://wa.me/237677300415', color: 'bg-green-600/20 text-green-400' },
    { icon: Mail, title: 'Email', info: 'alex0x0scott@gmail.com', link: 'mailto:alex0x0scott@gmail.com', color: 'bg-red-600/20 text-red-400' },
    { icon: Facebook, title: 'Facebook', info: 'Alex Scott', link: 'https://facebook.com', color: 'bg-blue-600/20 text-blue-400' },
    { icon: Instagram, title: 'Instagram', info: '@alexscott', link: 'https://instagram.com', color: 'bg-pink-600/20 text-pink-400' },
  ];

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-gray-950 text-gray-100 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-indigo-950/10 to-gray-950 pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-indigo-900/20 border border-indigo-800/30 backdrop-blur-lg mb-8 shadow-lg shadow-indigo-900/20">
            <Mail className="w-6 h-6 text-indigo-400 animate-pulse" />
            <span className="text-indigo-300 font-semibold text-lg tracking-wide">
              CONTACT
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold bg-gradient-to-r from-indigo-300 via-indigo-400 to-purple-400 bg-clip-text text-transparent mb-8">
            Contactez-moi
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Formulaire */}
          <div className="glass p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 flex items-center gap-3">
              <Send className="w-7 h-7 text-indigo-400" />
              Envoyez-moi un message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative">
                <User className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  name="name"
                  placeholder="Votre nom complet"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full pl-12 pr-4 py-4 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 transition-all"
                />
              </div>

              <div className="relative">
                <Mail className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  placeholder="Votre adresse email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full pl-12 pr-4 py-4 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 transition-all"
                />
              </div>

              <div className="relative">
                <Briefcase className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  name="project"
                  placeholder="Type de projet"
                  value={formData.project}
                  onChange={handleChange}
                  required
                  className="w-full pl-12 pr-4 py-4 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 transition-all"
                />
              </div>

              <div className="relative">
                <MessageCircle className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                <textarea
                  name="message"
                  placeholder="Votre message..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full pl-12 pr-4 py-4 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 px-8 py-5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl shadow-xl shadow-indigo-900/30 hover:shadow-2xl hover:shadow-indigo-700/50 hover:scale-105 transition-all duration-500"
              >
                <Send className="w-6 h-6" />
                Envoyer
              </button>
            </form>
          </div>

          {/* Infos + disponibilité */}
          <div className="space-y-12">
            <div className="glass p-8 md:p-12">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 flex items-center gap-3">
                <Phone className="w-7 h-7 text-indigo-400" />
                Me contacter
              </h3>

              <div className="space-y-6">
                {contactMethods.map((method, index) => (
                  <a
                    key={index}
                    href={method.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-5 p-5 rounded-2xl bg-gray-800/50 border border-gray-700/50 hover:border-indigo-700/50 hover:bg-gray-800/70 transition-all duration-300 group"
                  >
                    <div className={`p-3 rounded-lg ${method.color}`}>
                      <method.icon className="w-7 h-7" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-medium">{method.title}</h4>
                      <p className="text-gray-300">{method.info}</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-indigo-400 transition-colors" />
                  </a>
                ))}
              </div>
            </div>

            <div className="glass p-8 md:p-12">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 flex items-center gap-3">
                <Clock className="w-7 h-7 text-indigo-400" />
                Disponibilité
              </h3>

              <div className="space-y-6">
                {[
                  { icon: CalendarDays, day: 'Lundi - Vendredi', hours: '9h00 - 18h00' },
                  { icon: Calendar, day: 'Samedi', hours: '10h00 - 16h00' },
                  { icon: Phone, day: 'Urgent ?', hours: 'Sur rendez-vous' },
                ].map((slot, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-indigo-900/30 text-indigo-400 flex-shrink-0">
                      <slot.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <strong className="block text-white text-lg">{slot.day}</strong>
                      <p className="text-gray-400">{slot.hours}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;