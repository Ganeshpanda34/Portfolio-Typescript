import { Code, Layout, Database, Brain, Wrench, Terminal, Linkedin, Mail, Github, Phone, MapPin, Globe, Trophy, Sparkles, MessageSquare, Rocket, Target } from 'lucide-react';
import { Project, EducationItem, SkillCategory, SocialLink, SummaryItem } from './types';
import { FaHtml5, FaCss3Alt, FaJs, FaPython, FaReact, FaBootstrap, FaGitAlt, FaGithub } from 'react-icons/fa';
import { SiTailwindcss, SiFlask, SiStreamlit, SiOracle, SiOpenai, SiGoogle, SiNetlify, SiRender } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

export const CONTACT_INFO = {
  name: "Ganesh Prasad Panda",
  title: "Front-End Web Developer & Prompt Engineer",
  location: "Bhadrak, Odisha",
  phone: "+91 8249873663",
  email: "roy862452@gmail.com",
  github: "https://github.com/GaneshPanda34",
  linkedin: "https://linkedin.com/in/dev-roy-81319a378",
  website: "https://ganesh-panda.netlify.app",
};

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "Email", href: `mailto:${CONTACT_INFO.email}`, icon: Mail, text: CONTACT_INFO.email },
  { label: "LinkedIn", href: CONTACT_INFO.linkedin, icon: Linkedin, text: "LinkedIn Profile" },
  { label: "GitHub", href: CONTACT_INFO.github, icon: Github, text: "GitHub Profile" },
  { label: "Portfolio", href: CONTACT_INFO.website, icon: Globe, text: "Live Portfolio" },
  { label: "Phone", href: `tel:${CONTACT_INFO.phone}`, icon: Phone, text: CONTACT_INFO.phone },
];

export const SUMMARY: SummaryItem[] = [
  { 
    text: "Results-driven Front-End Web Developer with hands-on experience building responsive web applications.",
    icon: Target
  },
  {
    text: "Strong background in HTML5, CSS3, JavaScript, Bootstrap5, Tailwind CSS and React, familiar with Python-based frameworks (Flask, Streamlit) for AI integrations.",
    icon: Code
  },
  {
    text: "Most projects are self-implemented through Vibe Coding, demonstrating creativity, problem-solving, and ownership.",
    icon: Sparkles
  },
  {
    text: "Skilled Prompt Engineer — able to craft concise prompts enhancing AI-powered features and user interactions.",
    icon: MessageSquare
  },
  {
    text: "Eager to join a collaborative team to build scalable, efficient, and innovative web experiences.",
    icon: Rocket
  }
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "B.Sc. in Information Technology & Management",
    institution: "Bhadrak Autonomous College",
    year: "2025",
    gpa: "8.01"
  },
  {
    degree: "Higher Secondary (Science)",
    institution: "Charampa Mahavidyalaya College",
    year: "2022",
    gpa: "60%"
  },
  {
    degree: "Matriculation",
    institution: "Carmel School",
    year: "2020",
    gpa: "77%"
  }
];

export const SKILLS: SkillCategory[] = [
  {
    category: "Languages",
    items: [
      { name: "HTML5", icon: FaHtml5, color: "#e34f26" },
      { name: "CSS3", icon: FaCss3Alt, color: "#1572b6" },
      { name: "JavaScript", icon: FaJs, color: "#f7df1e" },
      { name: "Python", icon: FaPython, color: "#3776ab" }
    ],
    icon: Code
  },
  {
    category: "Frameworks & Libs",
    items: [
      { name: "React", icon: FaReact, color: "#61dafb" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06b6d4" },
      { name: "Bootstrap5", icon: FaBootstrap, color: "#7952b3" },
      { name: "Flask", icon: SiFlask, color: "#000000" },
      { name: "Streamlit", icon: SiStreamlit, color: "#ff4b4b" }
    ],
    icon: Layout
  },
  {
    category: "Databases",
    items: [
      { name: "Oracle (SQL Plus)", icon: SiOracle, color: "#f80000" }
    ],
    icon: Database
  },
  {
    category: "AI/ML Tools",
    items: [
      { name: "Claude 4", icon: Brain, color: "#d97757" },
      { name: "DeepSeek", icon: Brain, color: "#4169e1" }, 
      { name: "Gemini API", icon: SiGoogle, color: "#4285f4" },
      { name: "GPT-5", icon: SiOpenai, color: "#00a67e" },
      { name: "KIMI AI", icon: Sparkles, color: "#9333ea" }
    ],
    icon: Brain
  },
  {
    category: "Tools & Platforms",
    items: [
      { name: "Git", icon: FaGitAlt, color: "#f05032" },
      { name: "GitHub", icon: FaGithub, color: "#181717" },
      { name: "Google AI Studio", icon: SiGoogle, color: "#4285f4" },
      { name: "Netlify", icon: SiNetlify, color: "#00c7b7" },
      { name: "Render", icon: SiRender, color: "#46e3b7" },
      { name: "VS Code", icon: VscVscode, color: "#007acc" }
    ],
    icon: Wrench
  },
  {
    category: "Soft Skills",
    items: [
      { name: "Problem-Solving", icon: Wrench, color: "#f59e0b" },
      { name: "Debugging", icon: Terminal, color: "#ef4444" },
      { name: "Agile Collaboration", icon: Rocket, color: "#10b981" },
      { name: "Attention to Detail", icon: Target, color: "#6366f1" },
      { name: "Quick Learner", icon: Sparkles, color: "#8b5cf6" }
    ],
    icon: Terminal
  }
];

export const PROJECTS: Project[] = [
  {
    title: "GANESH AIR Draw",
    description: "Computer Vision Drawing App. A gesture-controlled drawing application using MediaPipe for hand-tracking.",
    tech: ["Python", "OpenCV", "MediaPipe", "NumPy"],
    achievements: [
      "Built gesture-controlled drawing using MediaPipe for hand-tracking.",
      "Enabled PNG export for user-generated drawings.",
      "Achieved 95% usability feedback from test users."
    ],
    image: "https://images.unsplash.com/photo-1633265486064-086b219458ec?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "ToDo List App",
    description: "Task Management System developed as a fully responsive web app enabling efficient task management.",
    tech: ["React", "Vite", "Tailwind CSS", "WebGL"],
    achievements: [
      "Implemented complete CRUD operations with optimized state handling.",
      "Integrated WebGL for enhanced visual interactions.",
      "Achieved 100% mobile compatibility and fast performance."
    ],
    image: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Smart Calculator",
    description: "Full-stack calculator web application leveraging Flask for backend computations.",
    tech: ["Flask", "Python", "HTML/CSS", "Render"],
    achievements: [
      "Engineered and deployed full-stack calculator leveraging Flask.",
      "Demonstrated knowledge of WSGI servers and platform-based deployment.",
      "Deployed successfully via Render ensuring 100% mobile compatibility."
    ],
    image: "https://images.unsplash.com/photo-1587145820266-a5951ee1f620?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Portfolio Website",
    description: "Modern portfolio website using React-based workflow for improved scalability.",
    tech: ["React", "Framer Motion", "AOS", "Vite", "Netlify"],
    achievements: [
      "Integrated Framer Motion for fluid UI transitions.",
      "Achieved faster load performance via Vite’s optimized bundling.",
      "Ensured 100% mobile compatibility & deployed via Netlify."
    ],
    image: "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Python Path",
    description: "Interactive Python Learning Platform to teach Python from beginner to advanced levels.",
    tech: ["Streamlit", "Python", "Streamlit Cloud"],
    achievements: [
      "Built a fully interactive platform with structured lessons.",
      "Added hands-on coding segments and integrated quizzes.",
      "Deployed via Streamlit Cloud with 100% mobile compatibility."
    ],
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?q=80&w=800&auto=format&fit=crop"
  }
];

export const CERTIFICATIONS = [
  "BE10x – AI Workshop: Web Development and Python Full-Stack Development using AI."
];