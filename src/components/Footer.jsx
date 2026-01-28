import React from 'react';
import { Crown, Copyright, Heart, Facebook, Instagram, MessageCircle, Linkedin, Phone, Mail, Globe } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Facebook, url: 'https://facebook.com/alexscott', label: 'Facebook' },
    { icon: Instagram, url: 'https://instagram.com/alexscott', label: 'Instagram' },
    { icon: MessageCircle, url: 'https://wa.me/237677300415', label: 'WhatsApp' },
    { icon: Linkedin, url: 'https://linkedin.com/in/alexscott', label: 'LinkedIn' },
  ];

  const navLinks = [
    { name: 'Accueil', href: '#home' },
    { name: 'À propos', href: '#about' },
    { name: 'Expertises', href: '#expertise' },
    { name: 'Réalisations', href: '#projects' },
    { name: 'Processus', href: '#process' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative bg-gray-950 border-t border-indigo-900/30 py-16 md:py-20">
      <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand + Photo de profil */}
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/30 to-blue-500/30 rounded-full blur-xl opacity-50 group-hover:opacity-80 transition-opacity duration-700 animate-pulse-slow" />
                <img
                  src="/images/profile.png"
                  alt="Alex Scott"
                  className="
                    w-12 h-12 rounded-full object-cover border-2 border-indigo-500/50
                    group-hover:border-indigo-400 group-hover:scale-110 group-hover:rotate-3
                    transition-all duration-500 shadow-lg shadow-indigo-900/40
                  "
                />
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white">Alex Scott</h3>
                <p className="text-indigo-400 text-sm font-medium">Excellence Digitale</p>
              </div>
            </div>

            <p className="text-gray-400 leading-relaxed">
              Transformons votre vision digitale en réalité tangible. Spécialiste en communication visuelle et stratégie digitale.
            </p>
          </div>

          {/* Navigation – liens actifs */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Navigation</h4>
            <ul className="space-y-4">
              {navLinks.map(link => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-indigo-400 transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Services</h4>
            <ul className="space-y-4">
              {['Community Management', 'Design Graphique', 'Montage Vidéo', 'Stratégie Digitale', 'Branding'].map(item => (
                <li key={item} className="flex items-center gap-3 text-gray-400">
                  <div className="w-2 h-2 rounded-full bg-indigo-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact – liens actifs */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-indigo-400 mt-1" />
                <a
                  href="tel:+237677300415"
                  className="text-gray-400 hover:text-indigo-400 transition-colors"
                >
                  +237 677 300 415
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-indigo-400 mt-1" />
                <a
                  href="mailto:alex0x0scott@gmail.com"
                  className="text-gray-400 hover:text-indigo-400 transition-colors"
                >
                  alex0x0scott@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Globe className="w-5 h-5 text-indigo-400 mt-1" />
                <span>Yaoundé, Cameroun</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bas de footer */}
        <div className="mt-16 pt-10 border-t border-indigo-900/30 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-500">
          <div className="flex items-center gap-6">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-indigo-400 transition-colors duration-300 transform hover:scale-110"
                aria-label={social.label}
              >
                <social.icon className="w-6 h-6" />
              </a>
            ))}
          </div>

          <div className="text-center md:text-right space-y-2">
            <p className="flex items-center justify-center md:justify-end gap-1.5">
              <Copyright className="w-4 h-4" />
              {currentYear} Alex Scott. Tous droits réservés.
            </p>
            <p className="flex items-center justify-center md:justify-end gap-1.5 text-gray-600">
              <Heart className="w-4 h-4 text-red-500 fill-red-500" />
              Créé avec passion pour l'excellence digitale
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;