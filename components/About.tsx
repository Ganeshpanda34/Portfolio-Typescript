import React from 'react';
import { SUMMARY } from '../constants';
import AnimatedSection from './AnimatedSection';
import { User } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white dark:bg-slate-900 scroll-mt-20 transition-colors duration-300 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="flex items-center justify-center mb-12">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-600 dark:text-blue-400 mr-4">
              <User size={28} />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">About Me</h2>
          </div>
        </AnimatedSection>
          
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
           {/* Image Column - Reduced Size */}
           <div className="lg:col-span-5 flex justify-center">
              <AnimatedSection delay={0.2}>
                <div className="relative group">
                   <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full blur-lg opacity-30 group-hover:opacity-50 transition duration-500"></div>
                   <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800">
                      <img 
                        src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?fit=crop&w=800&q=80" 
                        alt="Working" 
                        className="w-full h-full object-cover transform group-hover:scale-105 transition duration-700"
                      />
                      <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-transparent transition duration-500"></div>
                   </div>
                </div>
              </AnimatedSection>
           </div>

           {/* Content Column */}
           <div className="lg:col-span-7">
              <AnimatedSection delay={0.4}>
                <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 rounded-2xl p-6 md:p-8 shadow-sm">
                  <div className="space-y-6 text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                    {SUMMARY.map((item, index) => {
                      const Icon = item.icon;
                      return (
                        <div key={index} className="flex items-start group">
                          <div className="flex-shrink-0 mr-4 mt-1">
                            <div className="p-2 bg-white dark:bg-slate-900 rounded-lg shadow-sm text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300">
                               <Icon size={18} />
                            </div>
                          </div>
                          <p className="text-base md:text-lg">{item.text}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </AnimatedSection>
           </div>
        </div>
      </div>
    </section>
  );
};

export default About;