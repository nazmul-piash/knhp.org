import React, { useEffect, useState } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code2,
  Server,
  Globe,
  Cpu,
  ArrowRight,
  MessageSquare,
  Send,
  X,
  Bot,
  Loader2,
  Layers
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GoogleGenAI } from '@google/genai';
import knhpPhoto from './assets/img/knhp.jpg';
import { PORTFOLIO_DATA } from './portfolioData';
import ArchivePage from './ArchivePage';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: 'easeOut' }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

// Robust environment key detection across Vite dev & production bundles
const getGeminiKey = (): string => {
  if (typeof process !== 'undefined' && process.env) {
    if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY;
    if (process.env.API_KEY) return process.env.API_KEY;
  }
  try {
    const metaEnv = (import.meta as any).env;
    if (metaEnv) {
      if (metaEnv.VITE_GEMINI_API_KEY) return metaEnv.VITE_GEMINI_API_KEY;
      if (metaEnv.GEMINI_API_KEY) return metaEnv.GEMINI_API_KEY;
    }
  } catch {
    // environment not found
  }
  return '';
};

function NeuralChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    {
      role: 'ai',
      text: "Neural Link established. I am Piash's architectural assistant. Ask me anything about his systems, backend engineering, or deployed apps!"
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    const activeApiKey = getGeminiKey();
    if (!activeApiKey) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'ai',
          text: 'Neural Link Offline: GEMINI_API_KEY is not detected. In Netlify, ensure GEMINI_API_KEY or VITE_GEMINI_API_KEY is defined in Site Configuration > Environment Variables, and trigger a fresh redeploy.'
        }
      ]);
      setIsLoading(false);
      return;
    }

    try {
      const ai = new GoogleGenAI({ apiKey: activeApiKey });
      const model = 'gemini-2.5-flash';

      const flagshipContext = PORTFOLIO_DATA.flagshipProjects
        .map(
          (p) =>
            `[Flagship] ${p.title}: ${p.description} Stack: ${p.stack.join(', ')}. URL: ${p.url}`
        )
        .join('\n');

      const archiveContext = PORTFOLIO_DATA.deployedApps
        .map(
          (a) =>
            `[Archive ${a.index}] ${a.title} (${a.category} - ${a.context}): ${a.description} URL: ${a.url}`
        )
        .join('\n');

      const systemInstruction = `
        You are the "Neural Assistant" for ${PORTFOLIO_DATA.identity.name} (alias ${PORTFOLIO_DATA.identity.alias}), a ${PORTFOLIO_DATA.identity.designation} based in ${PORTFOLIO_DATA.identity.location}.
        Your tone is professional, technical, concise, and helpful.

        Identity & Context:
        - Name: ${PORTFOLIO_DATA.identity.name} (${PORTFOLIO_DATA.identity.alias})
        - Designation: ${PORTFOLIO_DATA.identity.designation}
        - Location: ${PORTFOLIO_DATA.identity.location}
        - Bio: ${PORTFOLIO_DATA.identity.bio}
        - Tech Stack: ${PORTFOLIO_DATA.ecosystem
          .map((e) => `${e.category}: ${e.skills.join(', ')}`)
          .join('; ')}
        - Selected Flagship Work:
${flagshipContext}
        - Extended Archive (11 Netlify Deployed Applications):
${archiveContext}
        - Contact: Email: ${PORTFOLIO_DATA.contact.email}, LinkedIn: ${PORTFOLIO_DATA.contact.linkedin}, GitHub: ${PORTFOLIO_DATA.contact.github}

        Guidelines:
        - Answer questions accurately about any of his flagship work or his 11 Netlify deployed apps (ARAG Advisor Portal, Ur-Hub, DeutschMaster, Help Studio, Knowledge Studio AI, Remity, Redo Pro, Redo Hub, Bar Tapas Sabor de la Casa, Kazi Garden, Lota-Pata Plant Shop).
        - If asked about things outside his professional profile, steer politely back to his engineering work or offer his email for direct contact.
        - Keep responses concise and high-impact.
      `;

      const response = await ai.models.generateContent({
        model,
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: `System Context:\n${systemInstruction}\n\nVisitor Question: ${userMessage}`
              }
            ]
          }
        ]
      });

      const aiText =
        response.text ||
        'Handshake received, but neural buffer returned empty. Please retry.';
      setMessages((prev) => [...prev, { role: 'ai', text: aiText }]);
    } catch (error: any) {
      console.error('Neural Link Error:', error);
      setMessages((prev) => [
        ...prev,
        {
          role: 'ai',
          text: `Neural Link Notice: Unable to complete handshake (${
            error?.message || 'Connection timeout'
          }). Check your API key settings or network connection.`
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="absolute bottom-20 right-0 w-[350px] md:w-[400px] h-[500px] glass-card rounded-[2rem] flex flex-col overflow-hidden border border-cyan-500/30 shadow-[0_0_50px_rgba(34,211,238,0.15)]"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/10 bg-cyan-500/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                  <Bot size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-bold tracking-tight">Neural Interface</h3>
                  <p className="text-[10px] text-cyan-500/60 font-mono uppercase tracking-widest">
                    Architectural Assistant
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close Neural Assistant"
                className="p-2 hover:bg-white/5 rounded-full transition-colors cursor-pointer"
              >
                <X size={18} className="text-zinc-500" />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar"
            >
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${
                    msg.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-cyan-500 text-black font-medium rounded-tr-none'
                        : 'glass-panel border-white/5 text-zinc-300 rounded-tl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="glass-panel border-white/5 p-4 rounded-2xl rounded-tl-none">
                    <Loader2 size={16} className="animate-spin text-cyan-500" />
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/10 bg-black/20">
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Inquire about architecture..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-4 pr-12 text-sm focus:outline-none focus:border-cyan-500/50 transition-colors placeholder:text-zinc-600"
                />
                <button
                  type="button"
                  onClick={handleSendMessage}
                  disabled={isLoading || !input.trim()}
                  aria-label="Send message"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-cyan-500 hover:text-cyan-400 disabled:opacity-50 transition-colors cursor-pointer"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger Button */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Close assistant' : 'Open Neural Assistant'}
        className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 cursor-pointer ${
          isOpen ? 'bg-zinc-800 rotate-90' : 'bg-cyan-500 text-black'
        }`}
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </motion.button>
    </div>
  );
}

const getInitialView = (): 'home' | 'archive' => {
  if (typeof window === 'undefined') return 'home';
  if (
    window.location.pathname === '/archive' ||
    window.location.hash === '#archive'
  ) {
    return 'archive';
  }
  return 'home';
};

export default function App() {
  const [activeView, setActiveView] = useState<'home' | 'archive'>(getInitialView);

  useEffect(() => {
    const handlePopState = () => {
      setActiveView(getInitialView());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const openArchivePage = () => {
    setActiveView('archive');
    if (window.location.pathname !== '/archive') {
      window.history.pushState({ view: 'archive' }, '', '/archive');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHome = (targetSection?: string) => {
    const wasArchive = activeView === 'archive';
    setActiveView('home');
    if (window.location.pathname !== '/') {
      window.history.pushState({ view: 'home' }, '', '/');
    }

    if (targetSection) {
      const delay = wasArchive ? 80 : 0;
      setTimeout(() => {
        const el = document.getElementById(targetSection);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, delay);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-cyan-500/30 overflow-x-hidden">
      {/* Background Effects */}
      <div className="bg-mesh" />
      <div className="bg-grid" />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#050505]/70 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => navigateHome()}
            className="text-xl font-bold tracking-tighter whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-md"
          >
            KAZI<span className="text-cyan-500">.</span>
          </button>

          <div className="flex items-center gap-6 sm:gap-8 text-sm font-medium text-zinc-400">
            <button
              type="button"
              onClick={() => navigateHome('about')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => navigateHome('work')}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'home' ? 'hover:text-white' : 'hover:text-white'
              }`}
            >
              Work
            </button>
            <button
              type="button"
              onClick={openArchivePage}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'archive'
                  ? 'text-cyan-400 underline underline-offset-8 decoration-cyan-400'
                  : 'hover:text-white'
              }`}
            >
              Archive
            </button>
            <button
              type="button"
              onClick={() => navigateHome('contact')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Contact
            </button>
          </div>
        </div>
      </nav>

      {activeView === 'archive' ? (
        <ArchivePage onBackHome={navigateHome} />
      ) : (
        <>
          {/* Hero Section */}
          <section id="about" className="pt-48 pb-32 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <motion.div
                initial="initial"
                animate="animate"
                variants={staggerContainer}
                className="space-y-10"
              >
                <motion.div
                  variants={fadeInUp}
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-bold tracking-[0.2em] uppercase"
                >
                  Available for new projects
                </motion.div>

                <motion.h1
                  variants={fadeInUp}
                  className="text-7xl md:text-9xl font-bold tracking-tight leading-[0.9]"
                >
                  Lead Backend <br />
                  <span className="text-zinc-600 italic">Architect.</span>
                </motion.h1>

                <motion.p
                  variants={fadeInUp}
                  className="text-xl md:text-2xl text-zinc-400 max-w-xl leading-relaxed font-light"
                >
                  I'm {PORTFOLIO_DATA.identity.name}, specializing in{' '}
                  <span className="text-white font-normal">
                    high-performance systems
                  </span>{' '}
                  and scalable cloud infrastructure.
                </motion.p>

                <motion.div variants={fadeInUp} className="flex flex-wrap gap-6 pt-4">
                  <a
                    href="#contact"
                    className="px-10 py-4 bg-white text-black font-bold rounded-full hover:bg-cyan-500 hover:scale-105 transition-all duration-300 flex items-center gap-2 group"
                  >
                    Let's Talk{' '}
                    <ArrowRight
                      size={18}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </a>
                  <div className="flex items-center gap-4">
                    <a
                      href={PORTFOLIO_DATA.contact.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub Profile"
                      className="p-4 rounded-full glass-panel hover:bg-white/10 transition-colors"
                    >
                      <Github size={22} />
                    </a>
                    <a
                      href={PORTFOLIO_DATA.contact.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn Profile"
                      className="p-4 rounded-full glass-panel hover:bg-white/10 transition-colors"
                    >
                      <Linkedin size={22} />
                    </a>
                  </div>
                </motion.div>
              </motion.div>

              {/* Personal Image with Glossy Effects */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="relative group"
              >
                <div className="absolute -inset-4 bg-cyan-500/10 blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                <div className="image-container glass-panel p-3 aspect-[4/5] md:aspect-square max-w-md mx-auto">
                  <img
                    src={knhpPhoto || '/assets/img/knhp.jpg'}
                    className="w-full h-full object-cover rounded-[1.5rem] grayscale hover:grayscale-0 transition-all duration-1000 brightness-90 hover:brightness-100"
                    alt={PORTFOLIO_DATA.identity.name}
                    onError={(e) => {
                      if (
                        e.currentTarget.src !==
                        window.location.origin + '/assets/img/knhp.jpg'
                      ) {
                        e.currentTarget.src = '/assets/img/knhp.jpg';
                      }
                    }}
                  />
                  {/* Glossy Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 via-transparent to-white/5 pointer-events-none" />
                </div>

                {/* Floating Badge */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -bottom-6 -right-6 glass-panel px-8 py-6 rounded-3xl hidden md:block"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                      <Cpu size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                        Expertise
                      </p>
                      <p className="text-sm font-bold">Cloud Infra</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </section>

          {/* Expertise Section */}
          <section className="py-32 px-6">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    icon: Server,
                    title: 'Backend Systems',
                    desc: 'High-concurrency architectures with Go and Node.js.',
                    color: 'text-cyan-400'
                  },
                  {
                    icon: Cpu,
                    title: 'Infrastructure',
                    desc: 'Self-healing cloud systems and IAC orchestration.',
                    color: 'text-purple-400'
                  },
                  {
                    icon: Globe,
                    title: 'Global Scale',
                    desc: 'Distributed systems optimized for global throughput.',
                    color: 'text-emerald-400'
                  }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-card p-10 rounded-[2.5rem]"
                  >
                    <div
                      className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 ${item.color}`}
                    >
                      <item.icon size={28} />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                    <p className="text-zinc-400 leading-relaxed font-light">
                      {item.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Tech Ecosystem Section */}
          <section className="py-32 px-6 bg-[#080808]/50">
            <div className="max-w-7xl mx-auto">
              <div className="mb-20">
                <p className="text-cyan-500 font-bold tracking-[0.3em] uppercase text-[10px] mb-4">
                  Stack
                </p>
                <h2 className="text-5xl md:text-7xl font-bold tracking-tight">
                  Tech Ecosystem.
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {PORTFOLIO_DATA.ecosystem.map((group, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-panel p-8 rounded-[2rem] flex flex-col gap-8"
                  >
                    <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-[0.2em]">
                      {group.category}
                    </h4>
                    <div className="flex flex-wrap gap-3">
                      {group.skills.map((skill, si) => (
                        <span
                          key={si}
                          className="px-4 py-2 rounded-xl bg-white/5 border border-white/5 text-sm font-medium hover:bg-cyan-500/10 hover:border-cyan-500/30 hover:text-cyan-400 transition-all cursor-default"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Selected Work Section (Focused Flagships + Dedicated Archive Gateway) */}
          <section id="work" className="py-32 px-6">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                <div>
                  <p className="text-cyan-500 font-bold tracking-[0.3em] uppercase text-[10px] mb-4">
                    Portfolio
                  </p>
                  <h2 className="text-5xl md:text-7xl font-bold tracking-tight">
                    Selected Work.
                  </h2>
                </div>
                <p className="text-zinc-500 max-w-xs text-left md:text-right">
                  A curated highlight of flagship systems built for scale.
                </p>
              </div>

              {/* Clean 2-Card Flagship Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {PORTFOLIO_DATA.flagshipProjects.map((project, i) => (
                  <motion.a
                    key={project.id || i}
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="group glass-card p-12 rounded-[3rem] flex flex-col justify-between min-h-[400px]"
                  >
                    <div>
                      <div className="flex justify-between items-start mb-10">
                        <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-zinc-500 group-hover:text-cyan-400 transition-colors">
                          <Code2 size={32} />
                        </div>
                        <div className="p-3 rounded-full glass-panel opacity-0 group-hover:opacity-100 transition-opacity">
                          <ExternalLink size={20} />
                        </div>
                      </div>
                      <h3 className="text-3xl font-bold mb-6 group-hover:text-cyan-400 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-zinc-400 text-lg leading-relaxed font-light mb-10">
                        {project.description}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {project.stack.map((s, si) => (
                        <span
                          key={si}
                          className="px-5 py-2 rounded-full glass-panel text-[10px] font-bold tracking-widest uppercase text-zinc-500"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </motion.a>
                ))}
              </div>

              {/* Dedicated Gateway to the Extended Netlify Archive Page */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-12 glass-panel rounded-[2.25rem] p-8 md:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 border border-white/10 hover:border-cyan-500/30 transition-colors"
              >
                <div className="flex items-start gap-5 max-w-2xl">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">
                    <Layers size={22} />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400 mb-2">
                      <span className="text-cyan-400 font-medium">
                        Extended Deployments
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {PORTFOLIO_DATA.deployedApps.length} Live Netlify Apps
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      Explore the Full Application Archive
                    </h3>
                    <p className="text-sm text-zinc-400 font-light leading-relaxed">
                      Browse advisor portals, German relocation & A1/A2 tools, BDT remittance calculators, AI knowledge studios, and hospitality builds on a dedicated directory page.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={openArchivePage}
                  className="px-8 py-4 rounded-full bg-white text-black text-sm font-bold hover:bg-cyan-400 transition-all duration-300 inline-flex items-center justify-center gap-2.5 shrink-0 cursor-pointer group"
                >
                  <span>View All {PORTFOLIO_DATA.deployedApps.length} Projects</span>
                  <ArrowRight
                    size={16}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>
              </motion.div>
            </div>
          </section>

          {/* Testimonials Section */}
          <section className="py-32 px-6">
            <div className="max-w-7xl mx-auto">
              <div className="mb-20">
                <p className="text-cyan-500 font-bold tracking-[0.3em] uppercase text-[10px] mb-4">
                  Feedback
                </p>
                <h2 className="text-5xl md:text-7xl font-bold tracking-tight">
                  Testimonials.
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {PORTFOLIO_DATA.testimonials.map((testimonial, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-card p-12 rounded-[3rem] relative group"
                  >
                    <div className="flex flex-col md:flex-row gap-8 items-start">
                      <div className="w-24 h-24 rounded-2xl overflow-hidden glass-panel shrink-0 flex items-center justify-center bg-cyan-500/10 text-cyan-400 font-bold text-xl">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                        <span aria-hidden="true" className="select-none">
                          {testimonial.name
                            .split(' ')
                            .map((part) => part[0])
                            .slice(0, 2)
                            .join('')}
                        </span>
                      </div>
                      <div className="space-y-6">
                        <div className="relative">
                          <span className="text-6xl text-cyan-500/20 absolute -top-8 -left-4 font-serif">
                            "
                          </span>
                          <p className="text-zinc-400 text-lg leading-relaxed font-light italic relative z-10">
                            {testimonial.content}
                          </p>
                        </div>
                        <div>
                          <h4 className="text-xl font-bold text-white">
                            {testimonial.name}
                          </h4>
                          <p className="text-cyan-500 text-xs font-bold tracking-widest uppercase mt-1">
                            {testimonial.role}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" className="py-48 px-6 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="max-w-7xl mx-auto text-center relative z-10">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
              >
                <h2 className="text-6xl md:text-9xl font-bold tracking-tighter mb-12">
                  Let's build <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 italic">
                    something great.
                  </span>
                </h2>
                <p className="text-zinc-400 text-xl md:text-2xl mb-16 max-w-2xl mx-auto font-light leading-relaxed">
                  I'm currently open to new opportunities and technical collaborations.
                </p>
                <a
                  href={`mailto:${PORTFOLIO_DATA.contact.email}`}
                  className="group inline-flex items-center gap-6 text-2xl sm:text-3xl md:text-5xl font-bold hover:text-cyan-400 transition-all duration-500"
                >
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-full glass-panel flex items-center justify-center group-hover:bg-cyan-500 group-hover:text-black transition-all shrink-0">
                    <Mail size={32} />
                  </div>
                  <span className="border-b-2 border-white/10 group-hover:border-cyan-500/50 pb-2 break-all">
                    {PORTFOLIO_DATA.contact.email}
                  </span>
                </a>
              </motion.div>
            </div>
          </section>
        </>
      )}

      {/* Footer */}
      <footer className="py-16 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10 text-zinc-500 text-xs font-bold tracking-widest uppercase">
          <p>© 2025 {PORTFOLIO_DATA.identity.name}. All rights reserved.</p>
          <div className="flex items-center gap-10">
            <button
              type="button"
              onClick={openArchivePage}
              className="hover:text-white transition-colors uppercase cursor-pointer"
            >
              Archive
            </button>
            <a
              href={PORTFOLIO_DATA.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href={PORTFOLIO_DATA.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>

      {/* Neural Chat Interface */}
      <NeuralChat />
    </div>
  );
}
