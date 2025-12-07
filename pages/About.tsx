import React from 'react';
import { Award, Calendar, CheckCircle, Building } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Intro */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
          Who We <span className="text-neon-blue">Are</span>
        </h2>
        <p className="max-w-3xl mx-auto text-gray-400 text-lg leading-relaxed">
          Nexora Crew is an <span className="text-neon-gold font-semibold">MSME-registered</span> student startup from 
          JJ College of Engineering & Technology, Trichy. We don't just write code; we transform raw ideas into 
          powerful digital products using modern technology, creative design, and Artificial Intelligence.
        </p>
      </div>

      {/* Stats / Milestones */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
        {[
          { label: 'Founded', value: '25 Sep 2025', icon: <Calendar className="text-neon-blue" /> },
          { label: 'Incubation Access', value: 'Nov 2025', icon: <Building className="text-neon-gold" /> },
          { label: 'Projects Done', value: 'Major 2+', icon: <CheckCircle className="text-green-400" /> },
          { label: 'Interns', value: '30+', icon: <Award className="text-neon-purple" /> },
        ].map((stat, idx) => (
          <div key={idx} className="bg-dark-card border border-white/10 p-6 rounded-xl flex items-center space-x-4 hover:bg-white/5 transition-colors">
            <div className="p-3 bg-white/5 rounded-lg">
              {stat.icon}
            </div>
            <div>
              <p className="text-gray-400 text-sm">{stat.label}</p>
              <p className="text-white font-bold text-lg">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-8 rounded-3xl border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-neon-blue/10 rounded-full blur-3xl"></div>
          <h3 className="text-2xl font-display font-bold text-white mb-4 flex items-center">
            <span className="w-2 h-8 bg-neon-blue mr-4 rounded-full"></span>
            Our Mission
          </h3>
          <p className="text-gray-400 leading-relaxed">
            To empower businesses and individuals with cutting-edge digital solutions that are accessible, scalable, 
            and futuristic. We aim to bridge the gap between academic learning and real-world industry standards 
            through hands-on innovation.
          </p>
        </div>
        <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-8 rounded-3xl border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-neon-gold/10 rounded-full blur-3xl"></div>
          <h3 className="text-2xl font-display font-bold text-white mb-4 flex items-center">
            <span className="w-2 h-8 bg-neon-gold mr-4 rounded-full"></span>
            Our Vision
          </h3>
          <p className="text-gray-400 leading-relaxed">
            To become a global leader in student-driven innovation, setting new benchmarks in AI automation, 
            web technologies, and creative branding, while fostering a community of next-gen tech leaders.
          </p>
        </div>
      </div>

      {/* Certificates */}
      <div className="mb-10">
        <h3 className="text-2xl font-display font-bold text-white mb-8 border-b border-white/10 pb-4">Certifications & Recognitions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "MSME Registered", desc: "Govt. Recognized Startup" },
            { title: "Incubation Approved", desc: "JJ College Incubation Centre" },
            { title: "OpenLearn Certified", desc: "The Open University" },
          ].map((cert, idx) => (
            <div key={idx} className="group relative h-40 bg-dark-card rounded-xl border border-white/10 overflow-hidden flex flex-col items-center justify-center text-center p-4 hover:border-neon-gold/50 transition-all">
              <div className="absolute inset-0 bg-gradient-to-t from-neon-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <Award className="w-10 h-10 text-neon-gold mb-3" />
              <h4 className="text-white font-bold text-lg z-10">{cert.title}</h4>
              <p className="text-gray-500 text-sm z-10">{cert.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
