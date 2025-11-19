import { LucideIcon } from 'lucide-react';
import { IconType } from 'react-icons';

export interface Project {
  title: string;
  description: string;
  tech: string[];
  achievements: string[];
  image: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  gpa?: string;
}

export interface SkillItem {
  name: string;
  icon: IconType | LucideIcon;
  color?: string;
}

export interface SkillCategory {
  category: string;
  items: SkillItem[];
  icon: LucideIcon;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: LucideIcon;
  text: string;
}

export interface SummaryItem {
  text: string;
  icon: LucideIcon;
}