import React from 'react';
import { ExternalLink, Layers } from 'lucide-react';
import { Project } from '../types';

const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      title: "JJ Canteen Portal",
      category: "Web App",
      tech: ["React", "Node", "MongoDB"],
      description: "Reduced queue times by 40% with a seamless digital ordering experience.",
      image: "https://picsum.photos/800/600?grayscale"
    },
    {
      title: "Payslip System",
      category: "Enterprise",
      tech: ["Secure Auth", "Firebase"],
      description: "Automated PDF generation and secure distribution for 500+ faculty members.",
      image: "https://picsum.photos/800/601?grayscale"
    },
    {
      title: "TechFest 2025",
      category: "Branding",
      tech: ["Adobe Suite", "3D"],
      description: "Complete visual identity including motion graphics and print assets.",
      image: "https://picsum.photos/800/602?grayscale"
    }
  ];

  return (
    <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-20">
        <div>
          <h2 className="text-4xl md:text-6xl font-display font-black text-white mb-4">
            FEATURED <span className="text-brand-gold">WORK</span>
          </h2>
          <p className="text-gray-400">A selection of our recent deployments.</p>
        </div>
        <div className="hidden md:block pb-2">
           <span className="text-sm font-bold text-brand-blue flex items-center">VIEW GITHUB <ExternalLink size={14} className="ml-2"/></span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <div key={idx} className="group relative h-[500px] rounded-[2rem] overflow-hidden cursor-pointer">
            <img 
              src={project.image} 
              alt={project.title} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90"></div>
            
            <div className="absolute bottom-0 left-0 w-full p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <span className="px-3 py-1 bg-brand-blue text-white text-[10px] font-bold uppercase tracking-widest rounded-full mb-4 inline-block">
                {project.category}
              </span>
              <h3 className="text-3xl font-display font-bold text-white mb-2">{project.title}</h3>
              <p className="text-gray-400 text-sm mb-6 line-clamp-2 group-hover:text-white transition-colors">{project.description}</p>
              
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                {project.tech.map((t, i) => (
                  <span key={i} className="text-[10px] border border-white/20 text-white px-2 py-1 rounded hover:bg-white hover:text-black transition-colors">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;