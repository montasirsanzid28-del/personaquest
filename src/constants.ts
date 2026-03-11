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
  Globe,
  Heart,
  Anchor,
  BookOpen,
  Sparkles,
  Flame,
  HandHeart,
  Smile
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
    icon: Search,
    color: 'from-amber-500 to-orange-600',
    accentColor: 'amber',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200&h=200',
  },
  diplomat: {
    id: 'diplomat',
    name: 'The Diplomat',
    tagline: 'Architect of Harmony',
    description: 'You are the bridge between conflicting worlds. Your empathy and mediation skills turn chaos into cooperation and discord into dialogue.',
    strengths: [
      { text: 'Deep empathy', icon: Heart },
      { text: 'Conflict resolution', icon: Users },
      { text: 'Active listening', icon: Eye }
    ],
    weaknesses: [
      { text: 'Conflict avoidance', icon: Shield },
      { text: 'Self-neglect', icon: Heart },
      { text: 'Indecisiveness', icon: Target }
    ],
    careers: ['Mediator', 'HR Director', 'Psychologist', 'International Relations'],
    icon: Users,
    color: 'from-purple-500 to-indigo-600',
    accentColor: 'purple',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200&h=200',
  },
  guardian: {
    id: 'guardian',
    name: 'The Guardian',
    tagline: 'Steward of Stability',
    description: 'You are the bedrock of your community. Your commitment to tradition, safety, and reliability ensures that what is valuable is never lost.',
    strengths: [
      { text: 'Reliability', icon: Anchor },
      { text: 'Practical wisdom', icon: Brain },
      { text: 'Protective instinct', icon: Shield }
    ],
    weaknesses: [
      { text: 'Resistance to change', icon: Rocket },
      { text: 'Rigidity', icon: Target },
      { text: 'Over-protectiveness', icon: Heart }
    ],
    careers: ['Safety Engineer', 'Archivist', 'Project Manager', 'Community Leader'],
    icon: Anchor,
    color: 'from-slate-600 to-slate-800',
    accentColor: 'slate',
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200&h=200',
  },
  sage: {
    id: 'sage',
    name: 'The Sage',
    tagline: 'Seeker of Wisdom',
    description: 'You look beyond the surface to find the deeper meaning of life. Your wisdom and perspective provide a guiding light for those lost in the noise.',
    strengths: [
      { text: 'Philosophical depth', icon: BookOpen },
      { text: 'Global perspective', icon: Globe },
      { text: 'Mentorship', icon: Users }
    ],
    weaknesses: [
      { text: 'Detachment', icon: Eye },
      { text: 'Impracticality', icon: Target },
      { text: 'Slow decision-making', icon: Zap }
    ],
    careers: ['Professor', 'Philosopher', 'Executive Coach', 'Think Tank Researcher'],
    icon: BookOpen,
    color: 'from-cyan-600 to-blue-700',
    accentColor: 'cyan',
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200&h=200',
  },
  innovator: {
    id: 'innovator',
    name: 'The Innovator',
    tagline: 'Disruptor of Norms',
    description: 'You don\'t just follow trends; you create them. Your mind is a laboratory of experimentation, constantly seeking the next breakthrough.',
    strengths: [
      { text: 'Rapid prototyping', icon: Cpu },
      { text: 'Disruptive thinking', icon: Zap },
      { text: 'Future-readiness', icon: Rocket }
    ],
    weaknesses: [
      { text: 'Boredom with routine', icon: Compass },
      { text: 'Risk-taking', icon: Target },
      { text: 'Impatience', icon: Zap }
    ],
    careers: ['Product Innovator', 'R&D Scientist', 'Venture Capitalist', 'Futurist'],
    icon: Zap,
    color: 'from-orange-500 to-red-600',
    accentColor: 'orange',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200',
  },
  maverick: {
    id: 'maverick',
    name: 'The Maverick',
    tagline: 'Rebel with a Cause',
    description: 'Rules are suggestions to you. You thrive on the edge of convention, challenging the status quo and finding brilliance in the unconventional.',
    strengths: [
      { text: 'Non-conformity', icon: Flame },
      { text: 'High risk tolerance', icon: Rocket },
      { text: 'Originality', icon: Lightbulb }
    ],
    weaknesses: [
      { text: 'Defiance', icon: Shield },
      { text: 'Inconsistency', icon: Zap },
      { text: 'Social friction', icon: Users }
    ],
    careers: ['Independent Artist', 'Growth Hacker', 'Extreme Athlete', 'Investigative Journalist'],
    icon: Flame,
    color: 'from-red-600 to-rose-700',
    accentColor: 'red',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200&h=200',
  },
  caretaker: {
    id: 'caretaker',
    name: 'The Caretaker',
    tagline: 'Heart of the Community',
    description: 'Your strength lies in your kindness. You are the one who notices when someone is struggling and the first to offer a helping hand, keeping the social fabric together.',
    strengths: [
      { text: 'Nurturing spirit', icon: HandHeart },
      { text: 'Reliability', icon: Anchor },
      { text: 'Patience', icon: Heart }
    ],
    weaknesses: [
      { text: 'Self-sacrifice', icon: Heart },
      { text: 'Difficulty saying no', icon: Shield },
      { text: 'Over-involvement', icon: Users }
    ],
    careers: ['Nurse', 'Social Worker', 'Teacher', 'Non-profit Director'],
    icon: HandHeart,
    color: 'from-pink-400 to-rose-500',
    accentColor: 'pink',
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200&h=200',
  },
  casual: {
    id: 'casual',
    name: 'The Casual',
    tagline: 'Just Vibing',
    description: 'You aren\'t defined by labels, careers, or grand ambitions. You\'re here for the experience, the snacks, and the simple joy of existing. You\'ve mastered the art of "just being."',
    strengths: [
      { text: 'Low stress', icon: Smile },
      { text: 'Living in the moment', icon: Sparkles },
      { text: 'Radical acceptance', icon: Heart }
    ],
    weaknesses: [
      { text: 'Lack of direction', icon: Compass },
      { text: 'Chronic procrastination', icon: Zap },
      { text: 'Easily distracted', icon: Eye }
    ],
    careers: ['Professional House-Sitter', 'Travel Blogger', 'Taste Tester', 'Vibe Consultant'],
    icon: Smile,
    color: 'from-yellow-400 to-orange-500',
    accentColor: 'yellow',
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
      { text: "Staring at a wall until Monday happens", scores: { explorer: 1, creator: 1, casual: 3 } },
      { text: "Other / I'm not sure", scores: { casual: 2 } },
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
      { text: "Wait until the last possible second to panic", scores: { maverick: 2, explorer: 1, casual: 3 } },
      { text: "Other / I'm not sure", scores: { casual: 2 } },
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
      { text: "Wondering if I left the stove on", scores: { sage: 1, diplomat: 1, casual: 3 } },
      { text: "Other / I'm not sure", scores: { casual: 2 } },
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
      { text: "A coin flip or a magic 8-ball", scores: { maverick: 2, explorer: 1, casual: 3 } },
      { text: "Other / I'm not sure", scores: { casual: 2 } },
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
      { text: "The couch, or wherever the Wi-Fi is strongest", scores: { explorer: 1, innovator: 1, casual: 3 } },
      { text: "Other / I'm not sure", scores: { casual: 2 } },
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
      { text: "I just quit, honestly", scores: { maverick: 3, explorer: 1, casual: 3 } },
      { text: "Other / I'm not sure", scores: { casual: 2 } },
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
      { text: "Other (I'm a professional procrastinator)", scores: { creator: 1, maverick: 1, casual: 3 } },
      { text: "Other / I'm not sure", scores: { casual: 2 } },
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
      { text: "Ask my cat for advice", scores: { sage: 1, creator: 1, casual: 3 } },
      { text: "Other / I'm not sure", scores: { casual: 2 } },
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
      { text: "I'm just here for the free snacks", scores: { explorer: 2, caretaker: 1, casual: 3 } },
      { text: "Other / I'm not sure", scores: { casual: 2 } },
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
      { text: "Three raccoons in a trench coat", scores: { maverick: 3, innovator: 1, casual: 3 } },
      { text: "Other / I'm not sure", scores: { casual: 2 } },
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
      { text: "Other (Error 404: Motivation not found)", scores: { sage: 1, analyst: 1, casual: 3 } },
      { text: "Other / I'm not sure", scores: { casual: 2 } },
    ],
  },
  {
    id: 12,
    text: "How do you handle high-pressure situations?",
    options: [
      { text: "I stay calm and analyze the best path forward", scores: { strategist: 3, analyst: 2 } },
      { text: "I rely on my instincts and act quickly", scores: { explorer: 3, leader: 2 } },
      { text: "I try to keep everyone's spirits up", scores: { creator: 3, diplomat: 2 } },
      { text: "I take command and direct the team", scores: { leader: 3, guardian: 1 } },
      { text: "I hide in the breakroom", scores: { maverick: 1, explorer: 1, casual: 3 } },
      { text: "Other / I'm not sure", scores: { casual: 2 } },
    ],
  },
  {
    id: 13,
    text: "In a conflict between two friends, you usually...",
    options: [
      { text: "Mediate and help them find common ground", scores: { diplomat: 3, sage: 1 } },
      { text: "Stay out of it and remain objective", scores: { analyst: 3, strategist: 1 } },
      { text: "Take a side based on logic and principles", scores: { guardian: 3, leader: 1 } },
      { text: "Try to distract them with something fun", scores: { creator: 3, explorer: 1 } },
      { text: "Other (I'm just vibing, no thoughts)", scores: { sage: 2, explorer: 1, casual: 3 } },
      { text: "Other / I'm not sure", scores: { casual: 2 } },
    ],
  },
  {
    id: 14,
    text: "What is your relationship with tradition?",
    options: [
      { text: "I value it deeply as a source of stability", scores: { guardian: 3, sage: 1 } },
      { text: "I respect it but am always looking to improve it", scores: { strategist: 3, leader: 2 } },
      { text: "I find it restrictive and prefer to forge my own path", scores: { innovator: 3, explorer: 2 } },
      { text: "I enjoy the rituals but don't feel bound by them", scores: { creator: 2, diplomat: 1 } },
      { text: "I'll decide after my third coffee", scores: { maverick: 2, explorer: 1, casual: 3 } },
      { text: "Other / I'm not sure", scores: { casual: 2 } },
    ],
  },
  {
    id: 15,
    text: "When you have free time, you gravitate towards...",
    options: [
      { text: "Deep philosophical or scientific reading", scores: { sage: 3, analyst: 2 } },
      { text: "Experimenting with new technology or gadgets", scores: { innovator: 3, strategist: 1 } },
      { text: "Helping others or volunteering", scores: { diplomat: 3, guardian: 1 } },
      { text: "Physical activity or travel", scores: { explorer: 3, creator: 1 } },
      { text: "Other (Sleeping for 14 hours)", scores: { caretaker: 1, sage: 1, casual: 3 } },
      { text: "Other / I'm not sure", scores: { casual: 2 } },
    ],
  },
  {
    id: 16,
    text: "How do you feel about rapid change?",
    options: [
      { text: "I thrive on it and see it as an opportunity", scores: { innovator: 3, explorer: 2 } },
      { text: "I adapt quickly but prefer a steady pace", scores: { strategist: 2, leader: 1 } },
      { text: "I find it stressful and prefer stability", scores: { guardian: 3, analyst: 1 } },
      { text: "I observe it to understand the deeper patterns", scores: { sage: 3, analyst: 2 } },
      { text: "I just want to go home", scores: { caretaker: 1, guardian: 1, casual: 3 } },
      { text: "Other / I'm not sure", scores: { casual: 2 } },
    ],
  },
  {
    id: 17,
    text: "Your ideal legacy would be...",
    options: [
      { text: "A revolutionary invention or discovery", scores: { innovator: 3, creator: 2 } },
      { text: "A world that is more peaceful and harmonious", scores: { diplomat: 3, sage: 2 } },
      { text: "A strong, stable organization or community", scores: { guardian: 3, leader: 2 } },
      { text: "A body of knowledge or wisdom for others", scores: { sage: 3, analyst: 2 } },
      { text: "A really good meme", scores: { creator: 3, maverick: 2, casual: 3 } },
      { text: "Other / I'm not sure", scores: { casual: 2 } },
    ],
  },
  {
    id: 18,
    text: "When learning something new, you prefer...",
    options: [
      { text: "Understanding the fundamental principles first", scores: { analyst: 3, sage: 2 } },
      { text: "Learning by doing and experimenting", scores: { innovator: 3, explorer: 2 } },
      { text: "Having a clear structure and curriculum", scores: { guardian: 2, strategist: 3 } },
      { text: "Learning through discussion and collaboration", scores: { diplomat: 3, creator: 2 } },
      { text: "Other (I'll wait for the movie)", scores: { explorer: 1, creator: 1, casual: 3 } },
      { text: "Other / I'm not sure", scores: { casual: 2 } },
    ],
  },
  {
    id: 19,
    text: "In a team project, you are the one who...",
    options: [
      { text: "Ensures everyone is heard and happy", scores: { diplomat: 3, creator: 1 } },
      { text: "Keeps the project on track and organized", scores: { guardian: 3, strategist: 2 } },
      { text: "Pushes the boundaries of what's possible", scores: { innovator: 3, explorer: 1 } },
      { text: "Provides the deep expertise and research", scores: { analyst: 3, sage: 2 } },
      { text: "Does the absolute bare minimum", scores: { maverick: 2, explorer: 1, casual: 3 } },
      { text: "Other / I'm not sure", scores: { casual: 2 } },
    ],
  },
  {
    id: 20,
    text: "What motivates you the most?",
    options: [
      { text: "The pursuit of truth and understanding", scores: { analyst: 3, sage: 3 } },
      { text: "Making a positive impact on people's lives", scores: { diplomat: 3, caretaker: 3 } },
      { text: "Building something that lasts", scores: { guardian: 3, strategist: 2 } },
      { text: "The thrill of the new and unknown", scores: { innovator: 3, maverick: 3 } },
      { text: "Other (My lawyer advised me not to say)", scores: { maverick: 2, analyst: 1, casual: 3 } },
      { text: "Other / I'm not sure", scores: { casual: 2 } },
    ],
  },
  {
    id: 21,
    text: "How do you feel about authority?",
    options: [
      { text: "I respect it and find it necessary for order", scores: { guardian: 3, leader: 2 } },
      { text: "I question it and prefer to follow my own rules", scores: { maverick: 3, innovator: 2 } },
      { text: "I work within it to achieve my goals", scores: { strategist: 2, leader: 3 } },
      { text: "I try to humanize it and make it fair", scores: { diplomat: 3, caretaker: 2 } },
      { text: "I am the authority (in my own head)", scores: { leader: 3, maverick: 2, casual: 3 } },
      { text: "Other / I'm not sure", scores: { casual: 2 } },
    ],
  },
  {
    id: 22,
    text: "When someone is in distress, you are the one who...",
    options: [
      { text: "Offers immediate emotional support and comfort", scores: { caretaker: 3, diplomat: 2 } },
      { text: "Analyzes the situation to find a practical solution", scores: { analyst: 2, strategist: 3 } },
      { text: "Stands up to protect them from further harm", scores: { guardian: 3, leader: 2 } },
      { text: "Encourages them to see the bigger picture", scores: { sage: 3, creator: 1 } },
      { text: "Other (I'm the one in distress)", scores: { caretaker: 2, creator: 1, casual: 3 } },
      { text: "Other / I'm not sure", scores: { casual: 2 } },
    ],
  },
  {
    id: 23,
    text: "Your ideal environment is...",
    options: [
      { text: "A high-stakes, fast-paced arena", scores: { explorer: 2, maverick: 3, leader: 2 } },
      { text: "A peaceful, nurturing sanctuary", scores: { caretaker: 3, sage: 2 } },
      { text: "A cutting-edge laboratory of ideas", scores: { innovator: 3, analyst: 2 } },
      { text: "A structured, well-organized institution", scores: { guardian: 3, strategist: 2 } },
      { text: "A place with no pants required", scores: { creator: 2, maverick: 2, casual: 3 } },
      { text: "Other / I'm not sure", scores: { casual: 2 } },
    ],
  },
  {
    id: 24,
    text: "You are most likely to be remembered for...",
    options: [
      { text: "Your unwavering kindness and support", scores: { caretaker: 3, diplomat: 2 } },
      { text: "Your bold defiance of the status quo", scores: { maverick: 3, innovator: 2 } },
      { text: "Your deep wisdom and insight", scores: { sage: 3, analyst: 2 } },
      { text: "Your ability to lead and organize", scores: { leader: 3, strategist: 2 } },
      { text: "Your legendary snack collection", scores: { explorer: 2, caretaker: 1, casual: 3 } },
      { text: "Other / I'm not sure", scores: { casual: 2 } },
    ],
  },
  {
    id: 25,
    text: "When you disagree with a popular opinion, you...",
    options: [
      { text: "Speak out loudly and challenge it", scores: { maverick: 3, leader: 2 } },
      { text: "Keep it to yourself but stay true to your views", scores: { analyst: 2, sage: 2 } },
      { text: "Try to understand why others feel that way", scores: { diplomat: 3, caretaker: 2 } },
      { text: "Look for data to prove your point", scores: { strategist: 3, analyst: 3 } },
      { text: "Other (I'm just here for the ride)", scores: { explorer: 2, sage: 1, casual: 3 } },
      { text: "Other / I'm not sure", scores: { casual: 2 } },
    ],
  },
  {
    id: 26,
    text: "How do you like the developer of this app (Mont)?",
    options: [
      { text: "Yeah he's cool ig", scores: {} },
      { text: "Lol random guy named Mont", scores: {} },
      { text: "I love him", scores: {} },
      { text: "Lol ez noob kid", scores: {} },
      { text: "My best friend", scores: {} },
      { text: "Others", scores: {} },
    ],
  },
];
