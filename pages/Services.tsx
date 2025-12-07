import React from 'react';
import { Smartphone, Rocket, PenTool, Bot, Server, Printer, Wifi, ArrowUpRight } from 'lucide-react';
import { Service } from '../types';

const Services: React.FC = () => {
  const services: Service[] = [
    {
      title: "Web & Mobile Dev",
      description: "High-performance digital products built with React, Flutter, and Cloud Native tech.",
      icon: "web"
    },
    {
      title: "SEO & Growth",
      description: "Data-driven strategies to dominate search results and drive organic traffic.",
      icon: "seo"
    },
    {
      title: "Branding & Identity",
      description: "Immersive visual design, logos, and brand guidelines that tell your story.",
      icon: "design"
    },
    {
      title: "AI Automation",
      description: "Custom chatbots, workflow automation, and AI integration for business efficiency.",
      icon: "ai"
    },
    {
      title: "Cloud & Hosting",
      description: "Secure, scalable hosting solutions and 24/7 technical maintenance.",
      icon: "host"
    },
    {
      title: "Corporate Printing",
      description: "Premium business cards, brochures, and promotional materials.",
      icon: "print"
    },
    {
      title: "Network Infrastructure",
      description: "Enterprise server setup, LAN configuration, and cybersecurity hardening.",
      icon: "network"
    },
  ];

  const getIcon = (name: string) => {
    switch(name) {
      case 'web': return <Smartphone className="w-6 h-6" />;
      case 'seo': return <Rocket className="w-6 h-6" />;
      case 'design': return <PenTool className="w-6 h-6" />;
      case 'ai': return <Bot className="w-6 h-6" />;
      case 'host': return <Server className="w-6 h-6" />;
      case 'print': return <Printer className="w-6 h-6" />;
      case 'network': return <Wifi className="w-6 h-6" />;
      default: return <Smartphone className="w-6 h-6" />;
    }
  };

  return (
    <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-6xl font-display font-black text-white mb-6">
          OUR <span className="text-brand-blue">EXPERTISE</span>
        </h2>
        <p className="text-gray-400 text-lg">End-to-end digital solutions for the modern enterprise.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <div 
            key={index}
            className="glass-panel p-8 rounded-3xl group hover:bg-brand-blue hover:border-brand-blue transition-all duration-500 relative overflow-hidden"
          >
            <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-brand-blue mb-6 group-hover:bg-white group-hover:text-brand-blue transition-colors">
              {getIcon(service.icon)}
            </div>
            
            <h3 className="text-2xl font-display font-bold text-white mb-3 group-hover:text-white">{service.title}</h3>
            <p className="text-gray-400 leading-relaxed group-hover:text-white/80 transition-colors">{service.description}</p>
            
            <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity text-white">
              <ArrowUpRight />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;