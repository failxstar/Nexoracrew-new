import React from 'react';
import { TeamMember } from '../types';

const Team: React.FC = () => {
  const team: TeamMember[] = [
    { name: "Tharsan S", role: "CEO & Founder", category: "Leadership", image: "https://picsum.photos/300/300?random=1" },
    { name: "Sharugesh", role: "Chief Technical Lead", category: "Development", image: "https://picsum.photos/300/300?random=2" },
    { name: "Surendar", role: "Technical Lead", category: "Development", image: "https://picsum.photos/300/300?random=3" },
    { name: "Hemadharshini", role: "Technical Lead", category: "Development", image: "https://picsum.photos/300/300?random=4" },
    { name: "Shiva", role: "Technical Lead", category: "Development", image: "https://picsum.photos/300/300?random=5" },
    { name: "Dharshini", role: "Design Lead", category: "Design", image: "https://picsum.photos/300/300?random=6" },
    { name: "Keerthiga", role: "Design Lead", category: "Design", image: "https://picsum.photos/300/300?random=7" },
    { name: "Durga Devi", role: "Content Lead", category: "Content", image: "https://picsum.photos/300/300?random=8" },
    { name: "Ananthi", role: "Content Lead", category: "Content", image: "https://picsum.photos/300/300?random=9" },
    { name: "Sahana", role: "SEO Lead", category: "SEO", image: "https://picsum.photos/300/300?random=10" },
  ];

  const categories = ["Leadership", "Development", "Design", "Content", "SEO"];

  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
          Meet the <span className="text-neon-purple">Crew</span>
        </h2>
        <p className="text-gray-400">The brilliant minds behind Nexora.</p>
      </div>

      {categories.map((cat) => {
        const members = team.filter(m => m.category === cat);
        if (members.length === 0) return null;

        return (
          <div key={cat} className="mb-16">
            <h3 className="text-xl font-bold text-neon-blue mb-8 border-l-4 border-neon-blue pl-3 uppercase tracking-widest">
              {cat} Team
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {members.map((member, idx) => (
                <div key={idx} className="group relative">
                  <div className="relative overflow-hidden rounded-2xl aspect-square mb-4 border border-white/10 group-hover:border-neon-purple/50 transition-all">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                      <p className="text-neon-purple text-sm font-bold">Nexora Crew</p>
                    </div>
                  </div>
                  <h4 className="text-xl font-bold text-white">{member.name}</h4>
                  <p className="text-gray-500 text-sm">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Team;
