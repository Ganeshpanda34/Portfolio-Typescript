import React from 'react';
import { PROJECTS } from '../constants';
import AnimatedSection from './AnimatedSection';
import { ExternalLink, Github, Layers, Box } from 'lucide-react';
import { FaPython, FaReact, FaHtml5, FaCss3Alt } from 'react-icons/fa';
import { 
  SiOpencv, 
  SiNumpy, 
  SiVite, 
  SiTailwindcss, 
  SiFlask, 
  SiRender, 
  SiFramer, 
  SiNetlify, 
  SiStreamlit,
  SiWebgl,
  SiGoogle
} from 'react-icons/si';

const Projects: React.FC = () => {

  const getTechIcon = (techName: string) => {
    const name = techName.toLowerCase();
    const size = 22;

    if (name.includes('python')) return <FaPython size={size} className="text-[#3776ab]" />;
    if (name.includes('opencv')) return <SiOpencv size={size} className="text-[#5C3EE8]" />;
    if (name.includes('numpy')) return <SiNumpy size={size} className="text-[#013243] dark:text-[#4d77cf]" />;
    if (name.includes('react')) return <FaReact size={size} className="text-[#61dafb]" />;
    if (name.includes('vite')) return <SiVite size={size} className="text-[#646cff]" />;
    if (name.includes('tailwind')) return <SiTailwindcss size={size} className="text-[#06b6d4]" />;
    if (name.includes('flask')) return <SiFlask size={size} className="text-black dark:text-white" />;
    if (name.includes('html')) return <div className="flex gap-1"><FaHtml5 size={size} className="text-[#e34f26]" /><FaCss3Alt size={size} className="text-[#1572b6]" /></div>;
    if (name.includes('css')) return <FaCss3Alt size={size} className="text-[#1572b6]" />;
    if (name.includes('render')) return <SiRender size={size} className="text-[#46e3b7]" />;
    if (name.includes('netlify')) return <SiNetlify size={size} className="text-[#00c7b7]" />;
    if (name.includes('framer')) return <SiFramer size={size} className="text-black dark:text-white" />;
    if (name.includes('streamlit')) return <SiStreamlit size={size} className="text-[#ff4b4b]" />;
    if (name.includes('webgl')) return <SiWebgl size={size} className="text-[#990000]" />;
    if (name.includes('mediapipe')) return <SiGoogle size={size} className="text-[#4285f4]" />;
    
    // Fallbacks
    if (name.includes('aos')) return <Layers size={size} className="text-indigo-500" />;
    
    return <Box size={size} className="text-slate-400" />;
  };

  return (
    <section id="projects" className="py-24 bg-slate-50 dark:bg-slate-950 scroll-mt-20 transition-colors duration-300 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Featured Projects</h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl mx-auto">A selection of projects transforming ideas into digital reality.</p>
        </AnimatedSection>

        <div className="flex flex-col gap-16">
          {PROJECTS.map((project, index) => (
            <AnimatedSection key={project.title} delay={index * 0.1}>
              <div className="group relative bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600 shadow-lg hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 flex flex-col lg:flex-row h-full">
                
                {/* Image Section */}
                <div className="lg:w-5/12 relative overflow-hidden min-h-[280px] lg:min-h-full">
                   <div className="absolute inset-0 bg-slate-900/10 dark:bg-slate-900/30 group-hover:bg-transparent transition-colors z-10 pointer-events-none"></div>
                   <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                   />
                </div>

                {/* Content Section */}
                <div className="lg:w-7/12 p-8 flex flex-col justify-between">
                  
                  <div>
                    <div className="flex flex-col gap-3 mb-6">
                      <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Divider */}
                    <div className="h-px bg-slate-100 dark:bg-slate-800 w-full mb-6"></div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      
                      {/* Achievements Column */}
                      <div>
                        <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Key Highlights
                        </h4>
                        <ul className="space-y-3">
                          {project.achievements.map((ach, i) => (
                            <li key={i} className="flex items-start text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                              <span className="mr-2.5 mt-1.5 text-green-500 dark:text-green-400 text-[10px]">●</span>
                              <span>{ach}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tech & Actions Column */}
                      <div className="flex flex-col h-full">
                        <div className="mb-6">
                           <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Technologies
                          </h4>
                          <div className="flex flex-wrap gap-3">
                            {project.tech.map((t) => (
                              <div key={t} className="relative group/icon cursor-help">
                                <div className="p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-500 hover:bg-white dark:hover:bg-slate-700 transition-all shadow-sm">
                                  {getTechIcon(t)}
                                </div>
                                {/* Tooltip */}
                                <span className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 text-xs font-medium text-white bg-slate-800 dark:bg-slate-700 rounded-md opacity-0 group-hover/icon:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none z-20 shadow-lg translate-y-1 group-hover/icon:translate-y-0">
                                  {t}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Buttons - Pushed to bottom */}
                  <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 gap-4">
                    <a href={project.title === 'Portfolio Website' ? 'https://github.com/GaneshPanda34' : '#'} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-300 dark:hover:border-slate-600 transition-all shadow-sm hover:shadow-md">
                      <Github size={18} className="mr-2" /> View Code
                    </a>
                    <a href="#" className="flex items-center justify-center px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold transition-all shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-600/30 hover:-translate-y-0.5">
                      <ExternalLink size={18} className="mr-2" /> Live Demo
                    </a>
                  </div>

                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;