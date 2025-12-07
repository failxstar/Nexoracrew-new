import React from 'react';
import { CheckCircle, Download, Users, Target, Zap, AlertTriangle, HelpCircle, ExternalLink, ArrowRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Page } from '../types';

interface ProcessProps {
  setPage: (page: Page) => void;
}

const Process: React.FC<ProcessProps> = ({ setPage }) => {
  const workflowSteps = [
    "Inquiry", "Analysis", "Proposal", "Team Alloc", 
    "Development", "Review", "Feedback", "Delivery"
  ];

  const internshipStats = [
    { name: 'Designers', applied: 16, selected: 12 },
    { name: 'Developers', applied: 18, selected: 6 },
    { name: 'Writers', applied: 5, selected: 3 },
  ];

  const faqs = [
    { q: "How long is the internship?", a: "3 to 6 months, project-dependent." },
    { q: "Is it paid?", a: "Performance-based stipends for commercial projects." },
    { q: "Remote allowed?", a: "Yes, hybrid model supported." },
    { q: "Certification?", a: "Yes, verified by MSME startup." }
  ];

  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-32">
      
      {/* Workflow Section - Horizontal Timeline */}
      <section>
        <div className="text-center mb-20">
          <h2 className="text-4xl font-display font-black text-white mb-4">AGILE <span className="text-brand-blue">WORKFLOW</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A streamlined, transparent process designed for speed and quality.
          </p>
        </div>

        <div className="relative overflow-x-auto pb-12 hide-scrollbar">
          <div className="min-w-[800px] flex justify-between items-center relative px-10">
            {/* Line */}
            <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -translate-y-1/2 z-0"></div>
            <div className="absolute top-1/2 left-0 w-1/2 h-1 bg-gradient-to-r from-brand-blue to-brand-purple -translate-y-1/2 z-0"></div>

            {workflowSteps.map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center group">
                <div className={`w-6 h-6 rounded-full border-4 ${i < 5 ? 'border-brand-blue bg-brand-black' : 'border-gray-700 bg-brand-black'} mb-4 group-hover:scale-125 transition-transform duration-300`}></div>
                <div className="glass-panel px-4 py-2 rounded-lg text-sm font-bold text-gray-300 group-hover:text-white group-hover:border-brand-blue/50 transition-all">
                  {step}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-4 mt-8">
           <button className="glass-panel px-6 py-3 rounded-full flex items-center text-white hover:bg-brand-blue hover:border-brand-blue transition-colors">
             <Download size={16} className="mr-2" /> Download Process PDF
           </button>
        </div>
      </section>

      {/* SWOT Analysis - Infographic Grid */}
      <section className="glass-panel rounded-[3rem] p-10 md:p-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-blue/10 rounded-full blur-[100px]"></div>
        <div className="text-center mb-16 relative z-10">
          <h2 className="text-3xl font-display font-black text-white">STRATEGIC <span className="text-brand-gold">ANALYSIS</span></h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
          {/* Strengths */}
          <div className="p-8 bg-brand-black/50 rounded-3xl border-l-4 border-green-500 hover:bg-white/5 transition-colors">
             <h3 className="text-xl font-bold text-white mb-4 flex items-center"><Target className="mr-3 text-green-500"/> Strengths</h3>
             <ul className="space-y-2 text-gray-400">
               <li>• Agile, student-led expert team</li>
               <li>• Cost-effective enterprise solutions</li>
               <li>• Strong Incubation support</li>
             </ul>
          </div>

          {/* Weaknesses */}
          <div className="p-8 bg-brand-black/50 rounded-3xl border-l-4 border-red-500 hover:bg-white/5 transition-colors">
             <h3 className="text-xl font-bold text-white mb-4 flex items-center"><AlertTriangle className="mr-3 text-red-500"/> Weaknesses</h3>
             <ul className="space-y-2 text-gray-400">
               <li>• Limited initial capital (Bootstrapped)</li>
               <li>• Balancing academics with delivery</li>
             </ul>
          </div>

          {/* Opportunities */}
          <div className="p-8 bg-brand-black/50 rounded-3xl border-l-4 border-blue-500 hover:bg-white/5 transition-colors">
             <h3 className="text-xl font-bold text-white mb-4 flex items-center"><Zap className="mr-3 text-blue-500"/> Opportunities</h3>
             <ul className="space-y-2 text-gray-400">
               <li>• Expanding AI & IoT markets</li>
               <li>• Partnerships with TANSIM & DPIIT</li>
             </ul>
          </div>

          {/* Threats */}
          <div className="p-8 bg-brand-black/50 rounded-3xl border-l-4 border-yellow-500 hover:bg-white/5 transition-colors">
             <h3 className="text-xl font-bold text-white mb-4 flex items-center"><Users className="mr-3 text-yellow-500"/> Threats</h3>
             <ul className="space-y-2 text-gray-400">
               <li>• High market saturation</li>
               <li>• Rapid tech obsolescence</li>
             </ul>
          </div>
        </div>
      </section>

      {/* Internship Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-display font-black text-white mb-6">CAREERS @ <span className="text-brand-purple">NEXORA</span></h2>
            <p className="text-gray-400 text-lg mb-8">
              We don't just offer internships; we offer a launchpad for your career. Work on live projects, handle real clients, and ship code that matters.
            </p>
            <div className="space-y-4 mb-10">
              {["Real-world experience", "Mentorship from Seniors", "Official Certification", "Networking Opportunities"].map((item, i) => (
                <div key={i} className="flex items-center text-gray-300">
                  <CheckCircle className="text-brand-green w-5 h-5 mr-3 text-brand-blue" /> {item}
                </div>
              ))}
            </div>
            <button 
               onClick={() => setPage(Page.CONTACT)}
               className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-brand-gold transition-colors shadow-xl"
            >
              Apply Now
            </button>
          </div>

          <div className="space-y-8">
            {/* Chart */}
            <div className="glass-panel p-6 rounded-2xl h-64">
               <p className="text-sm font-bold text-gray-400 mb-4">Selection Ratio (2025)</p>
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={internshipStats}>
                    <XAxis dataKey="name" stroke="#4B5563" tick={{fill: '#9CA3AF', fontSize: 12}} />
                    <Bar dataKey="applied" fill="#374151" radius={[4,4,0,0]} />
                    <Bar dataKey="selected" fill="#6F3BFF" radius={[4,4,0,0]} />
                  </BarChart>
               </ResponsiveContainer>
            </div>
            
            {/* FAQs */}
            <div className="space-y-3">
               {faqs.map((f, i) => (
                 <div key={i} className="glass-panel p-4 rounded-xl">
                    <p className="text-white font-bold text-sm">{f.q}</p>
                    <p className="text-gray-500 text-xs mt-1">{f.a}</p>
                 </div>
               ))}
            </div>
          </div>
      </section>
    </div>
  );
};

export default Process;