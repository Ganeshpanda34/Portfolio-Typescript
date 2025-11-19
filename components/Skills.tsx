import React from 'react';
import { SKILLS } from '../constants';
import AnimatedSection from './AnimatedSection';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-slate-50 dark:bg-slate-950 scroll-mt-20 transition-colors duration-300 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Technical Proficiency</h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl mx-auto">Tools, languages, and technologies I use to build robust products.</p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SKILLS.map((skillSet, index) => {
            const CategoryIcon = skillSet.icon;
            return (
              <AnimatedSection key={skillSet.category} delay={index * 0.05} className="h-full">
                <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-xl dark:hover:shadow-blue-900/20 transition-all duration-300 h-full group flex flex-col">
                  <div className="flex items-center mb-6 pb-4 border-b border-slate-100 dark:border-slate-800">
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600 dark:text-blue-400 mr-4 group-hover:scale-110 transition-transform">
                      <CategoryIcon size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">{skillSet.category}</h3>
                  </div>
                  
                  <div className="flex flex-wrap gap-3">
                    {skillSet.items.map((skill) => {
                      const SkillIcon = skill.icon;
                      return (
                        <div 
                          key={skill.name} 
                          className="flex items-center px-3 py-2 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-slate-700 hover:border-blue-200 dark:hover:border-blue-600 transition-all duration-200 group/item cursor-default"
                        >
                          <span className={`mr-2 text-slate-500 dark:text-slate-400 group-hover/item:text-[${skill.color || 'currentColor'}] transition-colors`}>
                            <SkillIcon size={18} style={{ color: skill.color }} />
                          </span>
                          <span className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover/item:text-slate-900 dark:group-hover/item:text-white">
                            {skill.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;