import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', phone: '', project: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent to the Nexora Crew team.");
    setFormState({ name: '', email: '', phone: '', project: '', message: '' });
  };

  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Info Side */}
        <div>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8">
            Let's Build <br />
            <span className="text-neon-blue">Something Great.</span>
          </h2>
          <p className="text-gray-400 text-lg mb-12">
            Have a project in mind? Looking to join our team? 
            Reach out to us and let's start a conversation.
          </p>

          <div className="space-y-8">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mr-6 flex-shrink-0 text-neon-blue">
                <Mail />
              </div>
              <div>
                <h4 className="text-white font-bold text-lg">Email Us</h4>
                <p className="text-gray-400">nexora.crew@gmail.com</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mr-6 flex-shrink-0 text-neon-gold">
                <Phone />
              </div>
              <div>
                <h4 className="text-white font-bold text-lg">Call Us</h4>
                <p className="text-gray-400">+91 95976 46460</p>
              </div>
            </div>

            <div className="flex items-start">
               <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mr-6 flex-shrink-0 text-neon-purple">
                <MapPin />
              </div>
              <div>
                <h4 className="text-white font-bold text-lg">Visit Us</h4>
                <p className="text-gray-400">
                  JJ College of Engineering and Technology,<br />
                  Trichy, Tamil Nadu.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Form Side */}
        <div className="bg-dark-card border border-white/10 p-8 md:p-10 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)]">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Your Name</label>
              <input 
                type="text" 
                required
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-neon-blue focus:ring-1 focus:ring-neon-blue focus:outline-none transition-colors"
                value={formState.name}
                onChange={e => setFormState({...formState, name: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                <input 
                  type="email" 
                  required
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-neon-blue focus:ring-1 focus:ring-neon-blue focus:outline-none transition-colors"
                  value={formState.email}
                  onChange={e => setFormState({...formState, email: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-neon-blue focus:ring-1 focus:ring-neon-blue focus:outline-none transition-colors"
                  value={formState.phone}
                  onChange={e => setFormState({...formState, phone: e.target.value})}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Project Type</label>
              <select 
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-neon-blue focus:ring-1 focus:ring-neon-blue focus:outline-none transition-colors"
                value={formState.project}
                onChange={e => setFormState({...formState, project: e.target.value})}
              >
                <option value="">Select a service...</option>
                <option value="Web Development">Web Development</option>
                <option value="App Development">App Development</option>
                <option value="Branding">Branding & Design</option>
                <option value="SEO">SEO & Marketing</option>
                <option value="Internship">Internship Application</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
              <textarea 
                rows={4}
                required
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-neon-blue focus:ring-1 focus:ring-neon-blue focus:outline-none transition-colors resize-none"
                value={formState.message}
                onChange={e => setFormState({...formState, message: e.target.value})}
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-neon-blue to-blue-600 rounded-xl text-white font-bold text-lg shadow-lg hover:shadow-[0_0_20px_rgba(0,243,255,0.4)] transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center"
            >
              Send Message <Send className="ml-2 w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
