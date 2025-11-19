import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const Hero: React.FC = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const words = ["Front-End Web Developer", "Prompt Engineer", "Python Developer", "Vibe Coder"];

  useEffect(() => {
    const handleType = () => {
      const i = loopNum % words.length;
      const fullText = words[i];

      setText(isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1));

      setTypingSpeed(isDeleting ? 50 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed, words]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 pb-12 overflow-hidden bg-gradient-to-b from-blue-50 to-slate-50 dark:from-slate-950 dark:to-slate-900 transition-colors duration-300 scroll-mt-20">
      
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
         <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-blue-200/30 dark:bg-blue-500/10 blur-3xl"></div>
         <div className="absolute top-[40%] -left-[10%] w-[40%] h-[40%] rounded-full bg-indigo-200/30 dark:bg-indigo-500/10 blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-medium text-sm tracking-wide border border-blue-200 dark:border-blue-800">
                Available for Hire
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-6">
                Hi, I'm <span className="text-blue-600 dark:text-blue-500">{CONTACT_INFO.name.split(' ')[0]}</span>
              </h1>
              
              <div className="h-16 md:h-20">
                <p className="text-xl md:text-3xl text-slate-600 dark:text-slate-300 mb-8 font-semibold">
                  I am a <span className="text-blue-500 dark:text-blue-400 border-r-4 border-blue-500 pr-2 animate-pulse">{text}</span>
                </p>
              </div>
              
              <p className="text-base md:text-lg text-slate-500 dark:text-slate-400 mb-10 max-w-xl mx-auto lg:mx-0">
                Transforming ideas into scalable, efficient, and innovative web experiences through code and AI integration.
              </p>
              
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <a 
                  href="#projects" 
                  className="inline-flex items-center justify-center px-8 py-3.5 border border-transparent text-base font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 transition-all shadow-lg hover:shadow-blue-500/30 hover:-translate-y-1"
                >
                  View Projects <ArrowRight className="ml-2 h-5 w-5" />
                </a>
                <a 
                  href={CONTACT_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-3.5 border border-slate-300 dark:border-slate-700 text-base font-medium rounded-lg text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-blue-600 dark:hover:text-blue-400 transition-all shadow-sm hover:-translate-y-1"
                >
                  <Github className="mr-2 h-5 w-5" /> GitHub
                </a>
              </div>
            </motion.div>
          </div>

          {/* Image Content */}
          <div className="flex-1 order-1 lg:order-2 flex justify-center lg:justify-end">
             <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 0.8 }}
              className="relative"
             >
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-[2rem] rotate-6 blur opacity-20 dark:opacity-40 scale-105"></div>
                <div className="w-72 h-72 md:w-96 md:h-96 relative rounded-[2rem] overflow-hidden border-4 border-white dark:border-slate-800 shadow-2xl">
                  {/* Placeholder for Profile Image - Using a professional generic placeholder since real image not available */}
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=800&q=80" 
                    alt={CONTACT_INFO.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
             </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;