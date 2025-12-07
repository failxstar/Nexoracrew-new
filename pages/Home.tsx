import React from 'react';
import { ArrowRight, Box, Zap, Layers, ChevronRight, Code, Cpu, Globe, ShieldCheck, Star } from 'lucide-react';
import { Page } from '../types';

interface HomeProps {
  setPage: (page: Page) => void;
}

const Home: React.FC<HomeProps> = ({ setPage }) => {
  const collaborators = [
    { name: "SECURIX", type: "Cyber Security" },
    { name: "UMMATI", type: "Tech & Branding" },
    { name: "JJ INCUBATION", type: "Infrastructure" },
    { name: "CYBER DEPT", type: "Academic Partner" }
  ];

  const testimonials = [
    {
      text: "Nexora Crew built a fully functional digital canteen portal with modern UI. Excellent work.",
      author: "Principal",
      role: "JJ College of Engineering"
    },
    {
      text: "A strong team with dedication and talent. We truly appreciate their passion.",
      author: "Team Securix",
      role: "Security Partner"
    },
    {
      text: "The Nexora team delivered a secure and user-friendly payslip system ahead of time.",
      author: "HOD",
      role: "Cybersecurity Dept"
    }
  ];

  return (
    <div className="relative w-full overflow-hidden">
      
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Cinematic Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-brand-black"></div>
          <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-brand-blue/20 rounded-full blur-[120px] animate-pulse-slow"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-brand-purple/20 rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-blue/5 rounded-full blur-[80px] animate-spin-slow opacity-30"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full border border-brand-gold/20 bg-brand-gold/5 text-brand-gold text-xs font-bold uppercase tracking-widest mb-8 animate-float backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-brand-gold mr-3 animate-pulse"></span>
            MSME Registered Student Startup
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-9xl font-display font-black text-white mb-6 tracking-tighter leading-[0.9]">
            WHERE IDEAS <br />
            MEET <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue via-white to-brand-purple">INNOVATION.</span>
          </h1>

          <p className="max-w-3xl mx-auto text-gray-400 mb-10 text-xl md:text-2xl font-light leading-relaxed">
            AI-powered, design-driven, student-built digital solutions for the next generation.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <button 
              onClick={() => setPage(Page.CONTACT)}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-brand-blue text-white font-bold text-lg hover:bg-brand-purple hover:shadow-[0_0_40px_rgba(111,59,255,0.4)] transition-all duration-300 flex items-center justify-center"
            >
              Start a Project <ArrowRight className="ml-2 w-5 h-5" />
            </button>
            <button 
              onClick={() => setPage(Page.PROJECTS)}
              className="w-full sm:w-auto px-8 py-4 rounded-full border border-white/10 bg-white/5 text-white font-bold text-lg hover:bg-white/10 hover:border-white/30 backdrop-blur-md transition-all duration-300"
            >
              See Our Work
            </button>
          </div>

          {/* 3D Abstract Representation */}
          <div className="mt-20 flex justify-center space-x-8 md:space-x-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
             <div className="flex flex-col items-center gap-2">
               <Code className="w-8 h-8 text-brand-blue" />
               <span className="text-xs font-bold tracking-widest">DEV</span>
             </div>
             <div className="flex flex-col items-center gap-2">
               <Cpu className="w-8 h-8 text-brand-purple" />
               <span className="text-xs font-bold tracking-widest">AI</span>
             </div>
             <div className="flex flex-col items-center gap-2">
               <Layers className="w-8 h-8 text-brand-gold" />
               <span className="text-xs font-bold tracking-widest">DESIGN</span>
             </div>
          </div>
        </div>
      </section>

      {/* COLLABORATORS */}
      <section className="py-10 border-y border-white/5 bg-brand-black/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-gray-500 text-xs font-bold tracking-[0.2em] mb-8 uppercase">Trusted Partners & Collaborators</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {collaborators.map((collab, i) => (
              <div key={i} className="group flex items-center space-x-3 cursor-pointer">
                <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-colors duration-300 text-gray-400">
                   <ShieldCheck size={20} />
                </div>
                <div>
                  <h4 className="text-lg font-display font-bold text-gray-300 group-hover:text-white transition-colors">{collab.name}</h4>
                  <p className="text-[10px] text-gray-500 uppercase tracking-wider">{collab.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECH STACK GRID */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16 md:text-center">
             <h2 className="text-3xl md:text-5xl font-display font-black text-white mb-4">POWERFUL <span className="text-brand-blue">STACK</span></h2>
             <p className="text-gray-400">We use the latest enterprise-grade technologies.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Development", tools: "React, Node.js, Firebase", color: "bg-brand-blue" },
              { title: "Design", tools: "Figma, Adobe, Spline", color: "bg-brand-purple" },
              { title: "AI & ML", tools: "Gemini, OpenAI, Python", color: "bg-brand-gold" },
              { title: "Marketing", tools: "Analytics, SEO Suite", color: "bg-white" },
            ].map((stack, i) => (
              <div key={i} className="glass-panel p-8 rounded-3xl relative overflow-hidden group">
                <div className={`absolute top-0 left-0 w-full h-1 ${stack.color} opacity-50 group-hover:opacity-100 transition-opacity`}></div>
                <h3 className="text-xl font-bold text-white mb-2">{stack.title}</h3>
                <p className="text-sm text-gray-400 group-hover:text-gray-200 transition-colors">{stack.tools}</p>
                <div className={`absolute -bottom-10 -right-10 w-32 h-32 ${stack.color} opacity-5 blur-2xl group-hover:opacity-20 transition-all`}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-32 bg-brand-dark relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-blue/50 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-display font-black text-white mb-4">CLIENT <span className="text-brand-purple">STORIES</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="glass-panel p-8 rounded-[2rem] relative group hover:-translate-y-2 transition-transform duration-500">
                <div className="absolute -top-6 left-8 w-12 h-12 bg-brand-black border border-brand-gold/30 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(233,179,15,0.2)]">
                  <Star className="w-6 h-6 text-brand-gold fill-brand-gold" />
                </div>
                <div className="mt-6 mb-6">
                  <p className="text-gray-300 leading-relaxed text-lg">"{t.text}"</p>
                </div>
                <div className="border-t border-white/5 pt-6">
                  <h4 className="font-bold text-white">{t.author}</h4>
                  <p className="text-sm text-brand-blue font-medium">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMMUNITY TEASER */}
      <section className="py-20">
         <div className="max-w-5xl mx-auto bg-gradient-to-r from-brand-blue to-brand-purple rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-display font-black text-white mb-6">JOIN THE FUTURE.</h2>
              <p className="text-white/80 text-xl mb-10 max-w-2xl mx-auto">Be part of the Nexora community. Access AI tools, workshops, and events.</p>
              <button 
                onClick={() => setPage(Page.COMMUNITY)}
                className="px-10 py-4 bg-white text-brand-blue font-bold rounded-full text-lg hover:scale-105 transition-transform shadow-2xl"
              >
                Explore Community
              </button>
            </div>
         </div>
      </section>

    </div>
  );
};

export default Home;