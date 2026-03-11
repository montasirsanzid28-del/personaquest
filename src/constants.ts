import { 
  Brain, 
  Rocket, 
  Compass, 
  Shield, 
  Lightbulb,
  Target,
  Zap,
  Eye,
  Users,
  Search,
  Cpu,
  Globe
} from 'lucide-react';

export interface PersonalityType {
  id: string;
  name: string;
  tagline: string;
  description: string;
  strengths: { text: string; icon: any }[];
  weaknesses: { text: string; icon: any }[];
  careers: string[];
  icon: any;
  color: string;
  accentColor: string;
  avatarUrl: string;
}

export const PERSONALITY_TYPES: Record<string, PersonalityType> = {
  strategist: {
    id: 'strategist',
    name: 'The Strategist',
    tagline: 'Architect of the Future',
    description: 'You possess a rare combination of visionary thinking and practical execution. You don\'t just dream; you build the systems that make dreams a reality.',
    strengths: [
      { text: 'Strategic foresight', icon: Target },
      { text: 'Logical precision', icon: Cpu },
      { text: 'Unwavering focus', icon: Eye }
    ],
    weaknesses: [
      { text: 'Over-analysis', icon: Search },
      { text: 'Social detachment', icon: Users },
      { text: 'Perfectionism', icon: Zap }
    ],
    careers: ['Systems Architect', 'Strategic Planner', 'CTO', 'Investment Banker'],
    icon: Brain,
    color: 'from-indigo-600 to-blue-700',
    accentColor: 'indigo',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200',
  },
  creator: {
    id: 'creator',
    name: 'The Creator',
    tagline: 'Visionary of Expression',
    description: 'The world is your canvas. You see possibilities where others see walls, and your infectious creativity inspires everyone around you.',
    strengths: [
      { text: 'Boundless imagination', icon: Lightbulb },
      { text: 'Emotional intelligence', icon: Users },
      { text: 'Adaptive thinking', icon: Globe }
    ],
    weaknesses: [
      { text: 'Scattered focus', icon: Zap },
      { text: 'Sensitivity to critique', icon: Shield },
      { text: 'Idealism', icon: Eye }
    ],
    careers: ['Creative Director', 'UX Designer', 'Author', 'Film Producer'],
    icon: Lightbulb,
    color: 'from-rose-500 to-pink-600',
    accentColor: 'rose',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200',
  },
  explorer: {
    id: 'explorer',
    name: 'The Explorer',
    tagline: 'Pioneer of the Unknown',
    description: 'You are fueled by curiosity and the thrill of discovery. You are the first to step into the unknown and the last to give up on a challenge.',
    strengths: [
      { text: 'Rapid adaptability', icon: Zap },
      { text: 'Hands-on mastery', icon: Cpu },
      { text: 'Fearless initiative', icon: Rocket }
    ],
    weaknesses: [
      { text: 'Impulsiveness', icon: Target },
      { text: 'Restlessness', icon: Compass },
      { text: 'Risk-blindness', icon: Shield }
    ],
    careers: ['Entrepreneur', 'Field Researcher', 'Pilot', 'Crisis Manager'],
    icon: Compass,
    color: 'from-emerald-500 to-teal-600',
    accentColor: 'emerald',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200',
  },
  leader: {
    id: 'leader',
    name: 'The Leader',
    tagline: 'Commander of Progress',
    description: 'You are a natural force of nature. Your presence commands respect, and your ability to organize and inspire leads teams to victory.',
    strengths: [
      { text: 'Decisive action', icon: Target },
      { text: 'Charismatic influence', icon: Users },
      { text: 'Operational excellence', icon: Shield }
    ],
    weaknesses: [
      { text: 'Authoritarianism', icon: Shield },
      { text: 'Impatience', icon: Zap },
      { text: 'Emotional distance', icon: Eye }
    ],
    careers: ['CEO', 'Operations Director', 'Lead Counsel', 'Political Strategist'],
    icon: Shield,
    color: 'from-blue-600 to-indigo-700',
    accentColor: 'blue',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200',
  },
  analyst: {
    id: 'analyst',
    name: 'The Analyst',
    tagline: 'Guardian of Truth',
    description: 'You seek the underlying logic of the universe. Your objective perspective and deep curiosity make you a master of understanding complex systems.',
    strengths: [
      { text: 'Objective analysis', icon: Search },
      { text: 'Intellectual rigor', icon: Brain },
      { text: 'Pattern recognition', icon: Eye }
    ],
    weaknesses: [
      { text: 'Social reserve', icon: Users },
      { text: 'Second-guessing', icon: Target },
      { text: 'Over-complexity', icon: Cpu }
    ],
    careers: ['Data Scientist', 'Quantum Physicist', 'Economist', 'Security Researcher'],
    icon: Rocket,
    color: 'from-amber-500 to-orange-600',
    accentColor: 'amber',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200&h=200',
  },
};

export interface Question {
  id: number;
  text: string;
  options: {
    text: string;
    scores: Record<string, number>;
  }[];
}

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "How do you typically spend your ideal weekend?",
    options: [
      { text: "Planning my next big project or learning a new skill", scores: { strategist: 3, analyst: 2 } },
      { text: "Exploring a new place or trying an extreme sport", scores: { explorer: 3, creator: 1 } },
      { text: "Hosting a gathering or meeting new people", scores: { leader: 2, creator: 3 } },
      { text: "Quietly reading or reflecting on deep topics", scores: { analyst: 3, strategist: 1 } },
    ],
  },
  {
    id: 2,
    text: "When starting a new task, you prefer to...",
    options: [
      { text: "Create a detailed roadmap first", scores: { strategist: 3, leader: 2 } },
      { text: "Dive right in and figure it out as I go", scores: { explorer: 3, creator: 2 } },
      { text: "Brainstorm wild, creative possibilities", scores: { creator: 3, analyst: 1 } },
      { text: "Organize the team and delegate roles", scores: { leader: 3, strategist: 1 } },
    ],
  },
  {
    id: 3,
    text: "In a group discussion, you are most likely to be the one...",
    options: [
      { text: "Listening carefully and analyzing every point", scores: { analyst: 3, strategist: 2 } },
      { text: "Leading the conversation and making decisions", scores: { leader: 3, explorer: 1 } },
      { text: "Cracking jokes and keeping the energy high", scores: { creator: 3, explorer: 2 } },
      { text: "Providing practical, common-sense solutions", scores: { explorer: 3, leader: 1 } },
    ],
  },
  {
    id: 4,
    text: "You make important life decisions based on...",
    options: [
      { text: "Cold, hard logic and data", scores: { strategist: 3, analyst: 3 } },
      { text: "My gut feeling and intuition", scores: { creator: 3, explorer: 1 } },
      { text: "What is most efficient for my goals", scores: { leader: 3, strategist: 2 } },
      { text: "How it aligns with my personal values", scores: { creator: 2, analyst: 1 } },
    ],
  },
  {
    id: 5,
    text: "Your workspace is usually...",
    options: [
      { text: "Meticulously organized and minimalist", scores: { strategist: 3, leader: 2 } },
      { text: "A creative mess of inspiration", scores: { creator: 3, analyst: 1 } },
      { text: "Filled with practical tools and gadgets", scores: { explorer: 3, analyst: 2 } },
      { text: "Functional, but I'm rarely there anyway", scores: { explorer: 2, leader: 1 } },
    ],
  },
  {
    id: 6,
    text: "When you hear a new, radical idea, you feel...",
    options: [
      { text: "Skeptical until I see the evidence", scores: { analyst: 3, strategist: 2 } },
      { text: "Excited by the possibilities it opens up", scores: { creator: 3, analyst: 2 } },
      { text: "Wondering how it can be practically applied", scores: { explorer: 3, leader: 2 } },
      { text: "Thinking about how to scale it into a business", scores: { leader: 3, strategist: 2 } },
    ],
  },
  {
    id: 7,
    text: "You prefer working...",
    options: [
      { text: "In total solitude to maintain focus", scores: { strategist: 3, analyst: 3 } },
      { text: "In a dynamic, collaborative team", scores: { creator: 3, leader: 2 } },
      { text: "Out in the field, doing hands-on work", scores: { explorer: 3, leader: 1 } },
      { text: "Managing others to ensure the job gets done", scores: { leader: 3, strategist: 1 } },
    ],
  },
  {
    id: 8,
    text: "When facing a complex problem, your first instinct is to...",
    options: [
      { text: "Break it down into smaller, logical parts", scores: { strategist: 3, analyst: 2 } },
      { text: "Look for an unconventional, creative solution", scores: { creator: 3, analyst: 1 } },
      { text: "Take immediate action and iterate", scores: { explorer: 3, leader: 2 } },
      { text: "Consult experts and gather all available data", scores: { analyst: 3, leader: 1 } },
    ],
  },
  {
    id: 9,
    text: "What do you value most in a person?",
    options: [
      { text: "Intellectual depth and honesty", scores: { analyst: 3, strategist: 2 } },
      { text: "Authenticity and creative spark", scores: { creator: 3, explorer: 1 } },
      { text: "Reliability and practical skills", scores: { explorer: 3, leader: 2 } },
      { text: "Ambition and leadership qualities", scores: { leader: 3, strategist: 2 } },
    ],
  },
  {
    id: 10,
    text: "Your friends would most likely describe you as...",
    options: [
      { text: "The 'Brain' who always has a plan", scores: { strategist: 3, analyst: 2 } },
      { text: "The 'Free Spirit' who follows their heart", scores: { creator: 3, explorer: 2 } },
      { text: "The 'Doer' who gets things moving", scores: { explorer: 3, leader: 2 } },
      { text: "The 'Boss' who takes charge", scores: { leader: 3, strategist: 1 } },
    ],
  },
  {
    id: 11,
    text: "You are more interested in...",
    options: [
      { text: "Abstract theories and future concepts", scores: { analyst: 3, creator: 2 } },
      { text: "Concrete facts and current reality", scores: { explorer: 3, leader: 2 } },
      { text: "Strategic systems and long-term goals", scores: { strategist: 3, leader: 2 } },
      { text: "Human emotions and social dynamics", scores: { creator: 3, analyst: 1 } },
    ],
  },
  {
    id: 12,
    text: "How do you handle high-pressure situations?",
    options: [
      { text: "I stay calm and analyze the best path forward", scores: { strategist: 3, analyst: 2 } },
      { text: "I rely on my instincts and act quickly", scores: { explorer: 3, leader: 2 } },
      { text: "I try to keep everyone's spirits up", scores: { creator: 3, explorer: 1 } },
      { text: "I take command and direct the team", scores: { leader: 3, strategist: 1 } },
    ],
  },
];
