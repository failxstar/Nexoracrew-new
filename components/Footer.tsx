import React from 'react';
import { Instagram, Linkedin, Mail, MapPin, Phone, Zap } from 'lucide-react';
import { Page } from '../types';

interface FooterProps {
  setPage: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ setPage }) => {
  return (
    <footer className="bg-black/40 border-t border-white/5 backdrop-blur-lg pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div>
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 mr-2 bg-gradient-to-br from-neon-blue to-blue-600 rounded-lg flex items-center justify-center">
                <Zap className="text-white w-4 h-4" />
              </div>
              <span className="text-xl font-display font-bold text-white tracking-wider">
                NEXORA<span className="text-neon-blue">CREW</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Transforming ideas into powerful digital products using modern technology, creativity, and AI. 
              Where Ideas Meet Innovation.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-neon-blue hover:text-black transition-colors duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-neon-blue hover:text-black transition-colors duration-300">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-neon-blue hover:text-black transition-colors duration-300">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-display font-bold mb-6 border-l-4 border-neon-blue pl-3">Quick Links</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><button onClick={() => setPage(Page.HOME)} className="hover:text-neon-blue transition-colors">Home</button></li>
              <li><button onClick={() => setPage(Page.ABOUT)} className="hover:text-neon-blue transition-colors">About Us</button></li>
              <li><button onClick={() => setPage(Page.SERVICES)} className="hover:text-neon-blue transition-colors">Services</button></li>
              <li><button onClick={() => setPage(Page.PROCESS)} className="hover:text-neon-blue transition-colors">Careers & Process</button></li>
              <li><button onClick={() => setPage(Page.CONTACT)} className="hover:text-neon-blue transition-colors">Contact</button></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-display font-bold mb-6 border-l-4 border-neon-gold pl-3">Services</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>Web Development</li>
              <li>AI Solutions</li>
              <li>SEO & Growth</li>
              <li>Branding & Design</li>
              <li>Server Architecture</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-display font-bold mb-6 border-l-4 border-neon-purple pl-3">Contact Info</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-neon-blue mr-3 flex-shrink-0" />
                <span>JJ College of Engineering and Technology, Trichy</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-neon-blue mr-3 flex-shrink-0" />
                <a href="mailto:nexora.crew@gmail.com" className="hover:text-white">nexora.crew@gmail.com</a>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-neon-blue mr-3 flex-shrink-0" />
                <span>+91 95976 46460</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-xs text-gray-500">
          <p>© 2025 Nexora Crew. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
