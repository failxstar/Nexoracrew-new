import React from 'react';
import { BookOpen, Cpu, Calendar, ArrowUpRight } from 'lucide-react';

const Community: React.FC = () => {
  const articles = [
    { title: "The Rise of AI in Web Dev", date: "Oct 12, 2025", category: "Tech" },
    { title: "30 Days of AI: Recap", date: "Nov 01, 2025", category: "Series" },
    { title: "Startup Culture in College", date: "Dec 05, 2025", category: "Growth" }
  ];

  const tools = [
    { name: "Nexora AI Bot", desc: "Our custom support agent built on Gemini." },
    { name: "Resume Builder", desc: "AI-powered resume formatting tool (Coming Soon)." },
    { name: "SEO Analyzer", desc: "Internal tool for project ranking checks." }
  ];

  return (
    <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h2 className="text-5xl md:text-7xl font-display font-black text-white mb-6">
          NEXORA <span className="text-brand-blue">HUB</span>
        </h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          A space for students, developers, and creators to learn, share, and grow together.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Articles */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center mb-6">
            <BookOpen className="text-brand-gold mr-3" />
            <h3 className="text-2xl font-display font-bold text-white">Latest Articles</h3>
          </div>
          {articles.map((article, i) => (
            <div key={i} className="glass-panel p-6 rounded-2xl flex items-center justify-between group cursor-pointer hover:border-brand-blue/50 transition-all">
              <div>
                <span className="text-xs font-bold text-brand-blue uppercase tracking-wider mb-2 block">{article.category}</span>
                <h4 className="text-xl font-bold text-white group-hover:text-brand-blue transition-colors">{article.title}</h4>
                <p className="text-sm text-gray-500 mt-2">{article.date}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                <ArrowUpRight size={20} />
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar */}
        <div className="space-y-12">
          {/* AI Tools */}
          <div>
             <div className="flex items-center mb-6">
              <Cpu className="text-brand-purple mr-3" />
              <h3 className="text-2xl font-display font-bold text-white">Free AI Tools</h3>
            </div>
            <div className="space-y-4">
              {tools.map((tool, i) => (
                <div key={i} className="glass-panel p-5 rounded-xl border-l-4 border-brand-purple">
                  <h4 className="font-bold text-white">{tool.name}</h4>
                  <p className="text-sm text-gray-400 mt-1">{tool.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Events */}
          <div>
             <div className="flex items-center mb-6">
              <Calendar className="text-brand-blue mr-3" />
              <h3 className="text-2xl font-display font-bold text-white">Upcoming Events</h3>
            </div>
            <div className="glass-panel p-6 rounded-xl text-center">
              <p className="text-brand-gold font-bold text-lg">Nexora Launch Event</p>
              <p className="text-gray-400 text-sm mb-4">Dec 20, 2025 • JJ College Auditorium</p>
              <button className="w-full py-2 rounded-lg bg-white/10 hover:bg-brand-blue text-white text-sm font-bold transition-colors">Register Now</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Community;