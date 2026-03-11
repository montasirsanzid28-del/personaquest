/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  RotateCcw, 
  Share2, 
  Moon, 
  Sun, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  Trophy,
  Layout,
  Info,
  Github,
  Twitter,
  Linkedin,
  ExternalLink,
  Loader2,
  AlertCircle,
  Brain
} from 'lucide-react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  ResponsiveContainer 
} from 'recharts';
import { PERSONALITY_TYPES, QUESTIONS, PersonalityType } from './constants';

// --- Types ---
type AppState = 'welcome' | 'quiz' | 'calculating' | 'result';
type View = 'app' | 'methodology' | 'careers' | 'pricing';

export default function App() {
  const [view, setView] = useState<View>('app');
  const [state, setState] = useState<AppState>('welcome');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const initialScores = useMemo(() => {
    const s: Record<string, number> = {};
    Object.keys(PERSONALITY_TYPES).forEach(key => {
      s[key] = 0;
    });
    return s;
  }, []);

  const [scores, setScores] = useState<Record<string, number>>(initialScores);
  const [scoreHistory, setScoreHistory] = useState<Record<string, number>[]>([]);
  const [result, setResult] = useState<PersonalityType | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [history, setHistory] = useState<PersonalityType[]>([]);
  const [devAnswer, setDevAnswer] = useState<number | null>(null);

  // --- Effects ---
  useEffect(() => {
    const savedMode = localStorage.getItem('personaQuest_theme');
    if (savedMode === 'dark') setIsDarkMode(true);
    
    const savedHistory = localStorage.getItem('personaQuest_history');
    if (savedHistory) {
      try {
        const ids = JSON.parse(savedHistory);
        if (Array.isArray(ids)) {
          const loadedHistory = ids
            .map(id => PERSONALITY_TYPES[id])
            .filter(Boolean);
          setHistory(loadedHistory);
        }
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('personaQuest_theme', isDarkMode ? 'dark' : 'light');
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // --- Handlers ---
  const startQuiz = () => {
    setState('quiz');
    setCurrentQuestionIndex(0);
    setScores(initialScores);
    setScoreHistory([]);
  };

  const handleAnswer = (answerScores: Record<string, number>, optionIndex: number) => {
    const isDevQuestion = QUESTIONS[currentQuestionIndex].id === 26;
    
    if (isDevQuestion) {
      setDevAnswer(optionIndex);
    }

    setScoreHistory(prev => [...prev, { ...scores }]);
    const newScores = { ...scores };
    Object.entries(answerScores).forEach(([type, score]) => {
      newScores[type] = (newScores[type] || 0) + score;
    });
    setScores(newScores);

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setState('calculating');
      setTimeout(() => calculateResult(newScores), 2000);
    }
  };

  const goBack = () => {
    if (state === 'result') {
      setState('quiz');
      setDevAnswer(null);
      return;
    }
    
    if (currentQuestionIndex > 0 && scoreHistory.length > 0) {
      const previousScores = scoreHistory[scoreHistory.length - 1];
      setScores(previousScores);
      setScoreHistory(prev => prev.slice(0, -1));
      
      // If we are going back from the dev question (last question)
      if (QUESTIONS[currentQuestionIndex].id === 26) {
        setDevAnswer(null);
      }
      
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const calculateResult = (finalScores: Record<string, number>) => {
    let maxScore = -1;
    let winnerId = 'analyst';

    Object.entries(finalScores).forEach(([id, score]) => {
      if (score > maxScore) {
        maxScore = score;
        winnerId = id;
      }
    });

    const winner = PERSONALITY_TYPES[winnerId];
    setResult(winner);
    setState('result');

    const newHistoryIds = [winnerId, ...history.map(h => h.id)].slice(0, 5);
    // Filter out duplicates if needed, but the user asked for history
    const uniqueHistoryIds = Array.from(new Set(newHistoryIds));
    
    // We still want to keep the history state as PersonalityType[] for the UI
    // but we load it from IDs
    const newHistory = uniqueHistoryIds.map(id => PERSONALITY_TYPES[id]);
    setHistory(newHistory);
    localStorage.setItem('personaQuest_history', JSON.stringify(uniqueHistoryIds));
  };

  const resetApp = () => {
    setView('app');
    setState('welcome');
    setResult(null);
    setDevAnswer(null);
  };

  const shareResult = () => {
    if (!result) return;
    const text = `I just took the PersonaQuest test and I'm "${result.name}"! Discover your type too!`;
    if (navigator.share) {
      navigator.share({
        title: 'PersonaQuest Results',
        text: text,
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(`${text} ${window.location.href}`);
      alert('Link copied to clipboard!');
    }
  };

  // --- Data for Chart ---
  const chartData = useMemo(() => {
    return Object.entries(scores).map(([key, value]) => ({
      subject: PERSONALITY_TYPES[key].name.split(' ')[1],
      A: value,
      fullMark: 15,
    }));
  }, [scores]);

  // --- Sub-components ---
  const MethodologyView = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto py-12"
    >
      <h2 className="text-5xl font-black mb-8 tracking-tight">Our <span className="text-indigo-600">Methodology</span></h2>
      <div className="prose prose-lg dark:prose-invert max-w-none">
        <p className="text-xl text-gray-500 dark:text-gray-400 mb-12">
          PersonaQuest is built on the foundation of modern psychometric research, combining established psychological frameworks with advanced data analysis.
        </p>
        
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="p-8 rounded-3xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
            <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center mb-6">
              <Brain className="text-white w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold mb-4">The Five Pillars</h3>
            <p className="text-gray-500 dark:text-gray-400">
              Our assessment evaluates individuals across five core dimensions: Strategy, Creativity, Exploration, Leadership, and Analysis.
            </p>
          </div>
          <div className="p-8 rounded-3xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
            <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center mb-6">
              <Trophy className="text-white w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Validated Results</h3>
            <p className="text-gray-500 dark:text-gray-400">
              Every profile is cross-referenced with thousands of data points to ensure accuracy and relevance in professional contexts.
            </p>
          </div>
        </div>

        <h3 className="text-3xl font-bold mb-6">How it works</h3>
        <div className="space-y-8">
          {[
            { step: '01', title: 'Behavioral Analysis', desc: 'We analyze your responses to situational challenges rather than simple self-reporting.' },
            { step: '02', title: 'Trait Mapping', desc: 'Your scores are mapped to a multi-dimensional space to identify your dominant archetype.' },
            { step: '03', title: 'Career Alignment', desc: 'We match your profile with industries and roles where your traits are most likely to lead to success.' }
          ].map((item, i) => (
            <div key={i} className="flex gap-6">
              <span className="text-4xl font-black text-indigo-100 dark:text-indigo-900/30">{item.step}</span>
              <div>
                <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                <p className="text-gray-500 dark:text-gray-400">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );

  const CareersView = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto py-12"
    >
      <h2 className="text-5xl font-black mb-8 tracking-tight">Join the <span className="text-indigo-600">Team</span></h2>
      <p className="text-xl text-gray-500 dark:text-gray-400 mb-12">
        We're building the future of human potential. Join us in our mission to help everyone find their perfect path.
      </p>

      <div className="space-y-6">
        {[
          { role: 'Senior Psychometrician', team: 'Research', location: 'Remote' },
          { role: 'Full Stack Engineer', team: 'Product', location: 'London / Remote' },
          { role: 'Data Scientist (AI/ML)', team: 'Engineering', location: 'San Francisco' },
          { role: 'UX Designer', team: 'Design', location: 'Remote' }
        ].map((job, i) => (
          <div key={i} className="p-8 rounded-3xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 flex justify-between items-center group cursor-pointer">
            <div>
              <h3 className="text-xl font-bold mb-1 text-indigo-600 dark:text-indigo-400">{job.role}</h3>
              <p className="text-sm text-gray-400">{job.team} • {job.location}</p>
            </div>
            <ArrowRight className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          </div>
        ))}
      </div>

      <div className="mt-16 p-12 rounded-[40px] bg-indigo-600 text-white text-center">
        <h3 className="text-3xl font-bold mb-4">Don't see a fit?</h3>
        <p className="text-indigo-100 mb-8">We're always looking for exceptional talent. Send us an open application.</p>
        <button className="px-8 py-4 bg-white text-indigo-600 rounded-2xl font-bold hover:bg-indigo-50 transition-colors">
          Contact Recruitment
        </button>
      </div>
    </motion.div>
  );

  const PricingView = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto py-12"
    >
      <div className="text-center mb-16">
        <h2 className="text-5xl font-black mb-6 tracking-tight">Simple, Transparent <span className="text-indigo-600">Pricing</span></h2>
        <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
          Start for free, upgrade when you need deeper insights for your team or organization.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {[
          { name: 'Personal', price: '$0', desc: 'For individuals exploring their path.', features: ['Basic Assessment', 'Personality Archetype', '3 Career Matches', 'Shareable Link'] },
          { name: 'Pro', price: '$29', desc: 'Deep dive into your psychological profile.', features: ['Full Psychometric Report', 'Detailed Trait Analysis', '20+ Career Matches', 'Growth Roadmap', 'Priority Support'], popular: true },
          { name: 'Enterprise', price: 'Custom', desc: 'For teams and organizations.', features: ['Team Dynamics Mapping', 'Recruitment Integration', 'Custom Benchmarking', 'Dedicated Account Manager', 'SLA & Security'] }
        ].map((plan, i) => (
          <div key={i} className={`p-10 rounded-[40px] border flex flex-col ${plan.popular ? 'bg-gray-900 text-white border-indigo-500 shadow-2xl scale-105 z-10' : 'bg-white dark:bg-gray-950 border-gray-100 dark:border-gray-800'}`}>
            {plan.popular && <span className="bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full w-fit mb-6">Most Popular</span>}
            <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-4xl font-black">{plan.price}</span>
              {plan.price !== 'Custom' && <span className="text-gray-400 text-sm">/one-time</span>}
            </div>
            <p className={`text-sm mb-8 ${plan.popular ? 'text-gray-400' : 'text-gray-500'}`}>{plan.desc}</p>
            <ul className="space-y-4 mb-10 flex-grow">
              {plan.features.map((f, j) => (
                <li key={j} className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className={`w-4 h-4 ${plan.popular ? 'text-indigo-400' : 'text-indigo-600'}`} />
                  {f}
                </li>
              ))}
            </ul>
            <button className={`w-full py-4 rounded-2xl font-bold transition-all ${plan.popular ? 'bg-indigo-600 hover:bg-indigo-700 text-white' : 'bg-gray-100 dark:bg-gray-900 hover:bg-gray-200 dark:hover:bg-gray-800'}`}>
              {plan.price === 'Custom' ? 'Contact Sales' : 'Get Started'}
            </button>
          </div>
        ))}
      </div>
    </motion.div>
  );

  const Navbar = () => (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={resetApp}>
          <div className="w-9 h-9 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:rotate-12 transition-transform">
            <Sparkles className="text-white w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight">PersonaQuest</span>
            <span className="text-[10px] text-gray-400 font-medium -mt-1">Created by Mont</span>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-500 dark:text-gray-400">
            <button onClick={() => setView('methodology')} className={`hover:text-indigo-600 transition-colors ${view === 'methodology' ? 'text-indigo-600' : ''}`}>Methodology</button>
            <button onClick={() => setView('careers')} className={`hover:text-indigo-600 transition-colors ${view === 'careers' ? 'text-indigo-600' : ''}`}>Careers</button>
            <button onClick={() => setView('pricing')} className={`hover:text-indigo-600 transition-colors ${view === 'pricing' ? 'text-indigo-600' : ''}`}>Pricing</button>
          </div>
          <div className="h-6 w-[1px] bg-gray-200 dark:bg-gray-800 hidden md:block" />
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-gray-600" />}
          </button>
        </div>
      </div>
    </nav>
  );

  const Footer = () => (
    <footer className="bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-3 mb-6 cursor-pointer" onClick={resetApp}>
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Sparkles className="text-white w-4 h-4" />
            </div>
            <span className="text-lg font-bold">PersonaQuest</span>
          </div>
          <p className="text-gray-500 dark:text-gray-400 max-w-sm mb-8">
            Empowering individuals to understand their unique psychological blueprint through data-driven insights and modern assessment tools.
          </p>
          <div className="flex gap-4">
            <button className="p-2 rounded-full border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
              <Twitter className="w-4 h-4" />
            </button>
            <button className="p-2 rounded-full border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
              <Linkedin className="w-4 h-4" />
            </button>
            <button className="p-2 rounded-full border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
              <Github className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div>
          <h4 className="font-bold mb-6">Product</h4>
          <ul className="space-y-4 text-sm text-gray-500 dark:text-gray-400">
            <li><button onClick={() => setView('app')} className="hover:text-indigo-600">Assessment</button></li>
            <li><button onClick={() => setView('methodology')} className="hover:text-indigo-600">Methodology</button></li>
            <li><button onClick={() => setView('pricing')} className="hover:text-indigo-600">Pricing</button></li>
            <li><button onClick={() => setView('careers')} className="hover:text-indigo-600">Careers</button></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6">Legal</h4>
          <ul className="space-y-4 text-sm text-gray-500 dark:text-gray-400">
            <li><a href="#" className="hover:text-indigo-600">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-indigo-600">Terms of Service</a></li>
            <li><a href="#" className="hover:text-indigo-600">Cookie Policy</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-gray-100 dark:border-gray-900 text-center text-sm text-gray-400 flex flex-col md:flex-row justify-center items-center gap-2">
        <span>&copy; {new Date().getFullYear()} PersonaQuest Inc. Created by Mont.</span>
        <span className="hidden md:inline text-gray-300 dark:text-gray-800">|</span>
        <div className="flex items-center gap-1.5 font-semibold text-indigo-600 dark:text-indigo-400">
          <Sparkles className="w-4 h-4" />
          <span>Powered by GEMINI</span>
        </div>
      </div>
    </footer>
  );

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${isDarkMode ? 'bg-gray-950 text-white' : 'bg-white text-gray-900'}`}>
      <Navbar />

      <main className="flex-grow pt-32 pb-20 px-6 max-w-7xl mx-auto w-full">
        <AnimatePresence mode="wait">
          {view === 'methodology' && <MethodologyView key="methodology" />}
          {view === 'careers' && <CareersView key="careers" />}
          {view === 'pricing' && <PricingView key="pricing" />}
          
          {view === 'app' && (
            <motion.div 
              key="app"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <AnimatePresence mode="wait">
                {state === 'welcome' && (
                  <motion.div 
                    key="welcome"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="grid lg:grid-cols-2 gap-16 items-center relative"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-3 mb-6">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase tracking-widest border border-indigo-100 dark:border-indigo-800">
                          <Sparkles className="w-3 h-3" />
                          <span>v2.0 Now Live</span>
                        </div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest border border-blue-100 dark:border-blue-800">
                          <Sparkles className="w-3 h-3" />
                          <span>Powered by GEMINI</span>
                        </div>
                      </div>
                      <h2 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-[0.9]">
                        Decode Your <br />
                        <span className="text-indigo-600">Identity.</span>
                      </h2>
                      <p className="text-xl text-gray-500 dark:text-gray-400 mb-10 max-w-lg leading-relaxed">
                        Be the first one to use PersonaQuest to discover your professional strengths and personal growth opportunities.
                      </p>
                      
                      <div className="flex flex-col sm:flex-row gap-4">
                        <button 
                          onClick={startQuiz}
                          className="px-10 py-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-lg shadow-2xl shadow-indigo-500/30 transition-all hover:-translate-y-1 flex items-center justify-center gap-2"
                        >
                          Start Free Assessment
                          <ChevronRight className="w-5 h-5" />
                        </button>
                        {history.length > 0 ? (
                          <button 
                            onClick={() => {
                              const element = document.getElementById('recent-results');
                              element?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="px-10 py-5 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-2xl font-bold text-lg border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all flex items-center justify-center gap-2"
                          >
                            <RotateCcw className="w-5 h-5" />
                            View History
                          </button>
                        ) : (
                          <button 
                            onClick={() => setView('pricing')}
                            className="px-10 py-5 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-2xl font-bold text-lg border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all flex items-center justify-center gap-2"
                          >
                            View Pricing
                          </button>
                        )}
                      </div>

                      <div id="recent-results" className="mt-12 flex flex-col gap-6 scroll-mt-24">
                        {history.length > 0 && (
                          <div className="space-y-4">
                            <h4 className="text-sm font-black uppercase tracking-widest text-gray-500 dark:text-gray-400 flex items-center gap-2">
                              <RotateCcw className="w-4 h-4" />
                              Recent Results
                            </h4>
                            <div className="flex flex-wrap gap-3">
                              {history.map((h, i) => (
                                <motion.button
                                  key={i}
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                  onClick={() => {
                                    setResult(h);
                                    setState('result');
                                  }}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: i * 0.1 }}
                                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors group"
                                >
                                  <div className={`w-6 h-6 rounded-lg bg-gradient-to-br ${h.color} flex items-center justify-center shadow-sm`}>
                                    <h.icon className="text-white w-3 h-3" />
                                  </div>
                                  <span className="text-sm font-bold text-gray-700 dark:text-gray-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                    {h.name}
                                  </span>
                                </motion.button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="relative hidden lg:block">
                      <div className="absolute inset-0 bg-indigo-500/20 blur-[100px] rounded-full" />
                      <div className="relative grid grid-cols-2 gap-4">
                        {Object.values(PERSONALITY_TYPES).slice(0, 10).map((type, i) => (
                          <motion.div
                            key={type.id}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className="p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-xl"
                          >
                            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${type.color} flex items-center justify-center mb-4 shadow-lg`}>
                              <type.icon className="text-white w-6 h-6" />
                            </div>
                            <h4 className="font-bold mb-1">{type.name}</h4>
                            <p className="text-xs text-gray-400">{type.tagline}</p>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {state === 'quiz' && (
                  <motion.div 
                    key="quiz"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="max-w-3xl mx-auto"
                  >
                    <div className="mb-12">
                      <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-4">
                          {currentQuestionIndex > 0 && (
                            <button 
                              onClick={goBack}
                              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all font-bold text-xs group"
                              title="Go Back"
                            >
                              <RotateCcw className="w-3.5 h-3.5 group-hover:-rotate-45 transition-transform" />
                              Go Back
                            </button>
                          )}
                          <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Step {currentQuestionIndex + 1} of {QUESTIONS.length}</span>
                        </div>
                        <div className="flex gap-1">
                          {QUESTIONS.map((_, i) => (
                            <div 
                              key={i} 
                              className={`h-1.5 rounded-full transition-all duration-300 ${i === currentQuestionIndex ? 'w-8 bg-indigo-600' : i < currentQuestionIndex ? 'w-4 bg-indigo-200 dark:bg-indigo-900' : 'w-4 bg-gray-100 dark:bg-gray-800'}`} 
                            />
                          ))}
                        </div>
                      </div>
                      <h3 className="text-3xl md:text-4xl font-bold leading-tight">{QUESTIONS[currentQuestionIndex].text}</h3>
                    </div>

                    <div className="grid gap-4">
                      {QUESTIONS[currentQuestionIndex].options.map((option, idx) => (
                        <motion.button
                          key={idx}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleAnswer(option.scores, idx)}
                          className="group flex items-center justify-between p-8 rounded-3xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm transition-all text-left"
                        >
                          <span className="text-xl font-semibold text-indigo-600 dark:text-indigo-400">
                            {option.text}
                          </span>
                          <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center transition-all">
                            <ChevronRight className="w-5 h-5" />
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {state === 'calculating' && (
                  <motion.div 
                    key="calculating"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-20"
                  >
                    <div className="relative w-32 h-32 mx-auto mb-10">
                      <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 border-4 border-indigo-600 border-t-transparent rounded-full"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Brain className="w-12 h-12 text-indigo-600" />
                      </div>
                    </div>
                    <h3 className="text-3xl font-bold mb-4">Analyzing Your Responses</h3>
                    <p className="text-gray-500 dark:text-gray-400">Our neural engine is mapping your traits to our personality database...</p>
                    
                    <div className="mt-12 max-w-sm mx-auto space-y-4">
                      {['Processing cognitive patterns...', 'Evaluating social dynamics...', 'Finalizing identity profile...'].map((text, i) => (
                        <motion.div 
                          key={i}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.5 }}
                          className="flex items-center gap-3 text-sm text-gray-400"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                          {text}
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {state === 'result' && result && (
                  <motion.div 
                    key="result"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-12"
                  >
                    {/* Result Hero */}
                    <div className="grid lg:grid-cols-3 gap-12 items-center">
                      <div className="lg:col-span-2">
                        <div className="flex items-center gap-4 mb-6">
                          <div className={`px-4 py-1 rounded-full bg-gradient-to-r ${result.color} text-white text-xs font-bold uppercase tracking-widest shadow-lg shadow-indigo-500/20`}>
                            Assessment Complete
                          </div>
                          <span className="text-gray-400 text-sm font-medium">ID: PQ-{Math.floor(Math.random() * 10000)}</span>
                        </div>
                        <h2 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter leading-none">
                          {result.name}
                        </h2>
                        <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mb-8 italic">
                          "{result.tagline}"
                        </p>
                        <p className="text-xl text-gray-500 dark:text-gray-400 leading-relaxed max-w-2xl">
                          {result.description}
                        </p>

                        {/* Developer Commentary */}
                        {devAnswer !== null && (
                          <motion.div 
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 }}
                            className="mt-8 p-6 rounded-3xl bg-indigo-50 dark:bg-indigo-900/40 border border-indigo-200 dark:border-indigo-700 relative"
                          >
                            <div className="absolute -top-3 -left-3 w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg">
                              <Sparkles className="text-white w-4 h-4" />
                            </div>
                            <h5 className="text-sm font-black uppercase tracking-widest text-indigo-700 dark:text-indigo-300 mb-2">Message from Mont</h5>
                            <p className="text-lg font-bold text-gray-900 dark:text-white">
                              {devAnswer === 0 && "i know i am cool"}
                              {devAnswer === 1 && "random person taking my test keep crying son"}
                              {devAnswer === 2 && "i love u too all love"}
                              {devAnswer === 3 && "ez ez ez i am pro kid lol"}
                              {devAnswer === 4 && "hey i know i know ez i am the best friend ever"}
                              {devAnswer === 5 && "hey son respond already son"}
                            </p>
                          </motion.div>
                        )}
                      </div>
                      
                      <div className="relative aspect-square glass rounded-[40px] p-8 flex flex-col items-center justify-center shadow-2xl">
                        <div className="absolute inset-0 flex items-center justify-center opacity-10">
                          <result.icon className="w-64 h-64" />
                        </div>
                        <div className="relative w-full h-full">
                          <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                              <PolarGrid stroke="#e2e8f0" />
                              <PolarAngleAxis dataKey="subject" tick={{ fill: isDarkMode ? '#94a3b8' : '#64748b', fontSize: 12, fontWeight: 600 }} />
                              <Radar
                                name="You"
                                dataKey="A"
                                stroke="#4f46e5"
                                fill="#4f46e5"
                                fillOpacity={0.6}
                              />
                            </RadarChart>
                          </ResponsiveContainer>
                        </div>
                        <p className="mt-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Trait Distribution</p>
                      </div>
                    </div>

                    {/* Traits Grid */}
                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="p-10 rounded-[40px] bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800">
                        <h4 className="text-2xl font-bold mb-8 flex items-center gap-3">
                          <CheckCircle2 className="text-indigo-600 w-6 h-6" />
                          Core Strengths
                        </h4>
                        <div className="grid gap-6">
                          {result.strengths.map((s, i) => (
                            <div key={i} className="flex items-start gap-4">
                              <div className="w-10 h-10 rounded-xl bg-white dark:bg-gray-800 flex items-center justify-center shadow-sm">
                                <s.icon className="w-5 h-5 text-indigo-600" />
                              </div>
                              <div>
                                <p className="font-bold text-lg">{s.text}</p>
                                <p className="text-sm text-gray-500">Essential trait for your profile.</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-10 rounded-[40px] bg-rose-50 dark:bg-rose-900/20 border border-rose-100 dark:border-rose-800">
                        <h4 className="text-2xl font-bold mb-8 flex items-center gap-3">
                          <AlertCircle className="text-rose-600 w-6 h-6" />
                          Growth Areas
                        </h4>
                        <div className="grid gap-6">
                          {result.weaknesses.map((w, i) => (
                            <div key={i} className="flex items-start gap-4">
                              <div className="w-10 h-10 rounded-xl bg-white dark:bg-gray-800 flex items-center justify-center shadow-sm">
                                <w.icon className="w-5 h-5 text-rose-600" />
                              </div>
                              <div>
                                <p className="font-bold text-lg">{w.text}</p>
                                <p className="text-sm text-gray-500">Opportunities for development.</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Career & Share */}
                    <div className="grid lg:grid-cols-3 gap-8">
                      <div className="lg:col-span-2 p-10 rounded-[40px] bg-gray-900 text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/20 blur-[80px] rounded-full" />
                        <h4 className="text-2xl font-bold mb-8 flex items-center gap-3 relative z-10">
                          <Layout className="w-6 h-6" />
                          Career Trajectories
                        </h4>
                        <div className="grid sm:grid-cols-2 gap-4 relative z-10">
                          {result.careers.map((c, i) => (
                            <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/10 flex justify-between items-center group cursor-pointer">
                              <span className="font-medium text-indigo-400">{c}</span>
                              <ExternalLink className="w-4 h-4 text-indigo-400" />
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-10 rounded-[40px] bg-indigo-600 text-white flex flex-col items-center justify-center text-center shadow-xl shadow-indigo-500/30">
                        <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mb-6">
                          <Share2 className="w-8 h-8" />
                        </div>
                        <h4 className="text-2xl font-bold mb-4">Share Your Result</h4>
                        <p className="text-indigo-100 mb-8 text-sm">Let your network know about your unique personality profile.</p>
                        <button 
                          onClick={shareResult}
                          className="w-full py-4 bg-white text-indigo-600 rounded-2xl font-bold hover:bg-indigo-50 transition-colors"
                        >
                          Share Now
                        </button>
                      </div>
                    </div>

                    <div className="flex justify-center items-center gap-8 pt-12">
                      <button 
                        onClick={goBack}
                        className="flex items-center gap-2 text-gray-400 hover:text-indigo-600 transition-colors font-bold uppercase tracking-widest text-sm"
                      >
                        <RotateCcw className="w-4 h-4" />
                        Go Back
                      </button>
                      <button 
                        onClick={resetApp}
                        className="flex items-center gap-2 text-gray-400 hover:text-indigo-600 transition-colors font-bold uppercase tracking-widest text-sm"
                      >
                        <Brain className="w-4 h-4" />
                        Retake Assessment
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
