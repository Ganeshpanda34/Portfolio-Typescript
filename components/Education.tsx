import React from 'react';
import { EDUCATION, CERTIFICATIONS } from '../constants';
import AnimatedSection from './AnimatedSection';
import { GraduationCap, Award, Calendar, Star } from 'lucide-react';

const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 bg-white dark:bg-slate-900 scroll-mt-20 transition-colors duration-300 relative overflow-hidden">
      {/* Decorative BG */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-50 dark:bg-blue-900/10 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-indigo-50 dark:bg-indigo-900/10 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Education Column */}
          <div>
            <AnimatedSection className="mb-10 flex items-center">
               <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl text-blue-600 dark:text-blue-400 mr-4">
                  <GraduationCap size={28} />
               </div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Education</h2>
            </AnimatedSection>
            
            <div className="space-y-8">
              {EDUCATION.map((edu, index) => (
                <AnimatedSection key={index} delay={index * 0.1}>
                  <div className="relative pl-8 border-l-2 border-blue-200 dark:border-slate-700 space-y-2 group">
                    <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-blue-600 dark:bg-blue-500 ring-4 ring-white dark:ring-slate-900 transition-all group-hover:scale-125"></div>
                    
                    <div className="bg-slate-50 dark:bg-slate-800/60 p-6 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md hover:border-blue-200 dark:hover:border-blue-800 transition-all">
                      <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300">
                          <Calendar size={12} className="mr-1" /> {edu.year}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {edu.degree}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-300 font-medium mb-3">{edu.institution}</p>
                      {edu.gpa && (
                        <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                          <Star size={14} className="text-yellow-500 mr-1 fill-yellow-500" />
                          <span className="font-semibold text-slate-700 dark:text-slate-200">GPA: {edu.gpa}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div>
             <AnimatedSection className="mb-10 flex items-center">
               <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl text-yellow-600 dark:text-yellow-400 mr-4">
                  <Award size={28} />
               </div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Certifications</h2>
            </AnimatedSection>

             <div className="space-y-6">
              {CERTIFICATIONS.map((cert, index) => (
                 <AnimatedSection key={index} delay={0.2 + (index * 0.1)}>
                    <div className="bg-gradient-to-r from-white to-slate-50 dark:from-slate-800 dark:to-slate-800/50 p-6 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-lg dark:hover:shadow-blue-900/10 hover:-translate-y-1 transition-all flex items-start group">
                      <div className="flex-shrink-0 mr-5">
                        <div className="w-12 h-12 rounded-full bg-yellow-50 dark:bg-yellow-900/20 flex items-center justify-center text-yellow-600 dark:text-yellow-400 group-hover:scale-110 transition-transform shadow-inner">
                          <Award size={24} />
                        </div>
                      </div>
                      <div>
                         <h4 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">AI Integration Specialist</h4>
                        <p className="text-slate-600 dark:text-slate-300 text-base leading-snug">{cert}</p>
                      </div>
                    </div>
                 </AnimatedSection>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Education;