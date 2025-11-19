import React from 'react';
import { SOCIAL_LINKS, CONTACT_INFO } from '../constants';
import AnimatedSection from './AnimatedSection';
import { Send } from 'lucide-react';

const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("This is a demo form. Functionality would be connected to a backend.");
  };

  return (
    <footer id="contact" className="bg-slate-900 dark:bg-black text-slate-300 py-20 scroll-mt-20 transition-colors duration-300 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          {/* Info Section */}
          <AnimatedSection>
            <h2 className="text-4xl font-bold text-white mb-6">Let's Work Together</h2>
            <p className="text-slate-400 mb-8 text-lg leading-relaxed">
              I am currently available for new opportunities. Whether you have a question, a project idea, or just want to say hi, feel free to reach out!
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
               {SOCIAL_LINKS.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.label !== 'Email' && link.label !== 'Phone' ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="flex items-center p-4 bg-slate-800/50 hover:bg-blue-600/20 border border-slate-700 hover:border-blue-500 rounded-lg transition-all duration-300 group"
                  >
                    <div className="p-2 bg-slate-800 rounded-md group-hover:bg-blue-600 transition-colors text-blue-400 group-hover:text-white mr-4">
                         <Icon size={20} />
                    </div>
                    <div>
                        <span className="block text-xs text-slate-500 uppercase tracking-wider font-bold">{link.label}</span>
                        <span className="text-sm text-slate-200 group-hover:text-white font-medium truncate block max-w-[150px]">{link.text}</span>
                    </div>
                  </a>
                );
              })}
            </div>
          </AnimatedSection>

          {/* Form Section */}
          <AnimatedSection delay={0.2}>
            <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700">
              <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-400 mb-2">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    required
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-slate-500 transition-all"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    required
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-slate-500 transition-all"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-400 mb-2">Message</label>
                  <textarea 
                    id="message" 
                    rows={4}
                    required
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-slate-500 transition-all resize-none"
                    placeholder="Tell me about your project..."
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full flex items-center justify-center px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-all transform hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-600/30"
                >
                  Send Message <Send size={18} className="ml-2" />
                </button>
              </form>
            </div>
          </AnimatedSection>
        </div>
          
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p className="mb-4 md:mb-0">
             &copy; {new Date().getFullYear()} {CONTACT_INFO.name}. All rights reserved.
          </p>
          <p>
             Designed & Built with React, Tailwind & Framer Motion.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Contact;