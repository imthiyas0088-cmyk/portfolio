import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Coffee, Terminal, ChevronRight, Send, Sparkles } from 'lucide-react';
import { Button } from './ui/Button';

const roles = ['Java Developer', 'Backend Developer', 'Spring Boot Enthusiast', 'Problem Solver', 'Open to Work'];

export const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [terminalLineIndex, setTerminalLineIndex] = useState(0);
  
  const terminalLines = [
    { text: 'javac ImthiyasPortfolio.java', type: 'cmd' },
    { text: 'java ImthiyasPortfolio', type: 'cmd' },
    { text: '☕ Initializing Imthiyas.A Development Environment...', type: 'output' },
    { text: '✔ Core Java: Loading OOP and Collections Framework...', type: 'output' },
    { text: '✔ Frameworks: Initializing Spring Boot & Hibernate/JPA...', type: 'output' },
    { text: '✔ Database: Establishing MySQL JDBC Connection...', type: 'output' },
    { text: '🚀 System Status: Immediate Availability | Willing to Relocate', type: 'success' },
  ];

  // Typing effect for roles
  useEffect(() => {
    let timer: number;
    const fullText = roles[roleIndex];
    
    if (isDeleting) {
      timer = window.setTimeout(() => {
        setCurrentText(prev => prev.slice(0, -1));
      }, 50);
    } else {
      timer = window.setTimeout(() => {
        setCurrentText(prev => fullText.slice(0, prev.length + 1));
      }, 100);
    }

    if (!isDeleting && currentText === fullText) {
      timer = window.setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex]);

  // Terminal line scroll emulation
  useEffect(() => {
    if (terminalLineIndex < terminalLines.length) {
      const line = terminalLines[terminalLineIndex];
      const delay = line.type === 'cmd' ? 2000 : 1200;
      const timer = setTimeout(() => {
        setTerminalLineIndex(prev => prev + 1);
      }, delay);
      return () => clearTimeout(timer);
    } else {
      const resetTimer = setTimeout(() => {
        setTerminalLineIndex(0);
      }, 5000);
      return () => clearTimeout(resetTimer);
    }
  }, [terminalLineIndex]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen pt-28 pb-16 flex items-center bg-mesh-grid grid-overlay relative overflow-hidden">
      {/* Visual background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-72 h-72 bg-secondary/5 rounded-full blur-[80px] pointer-events-none" />

      {/* Floating Visual Items */}
      <motion.div
        animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-24 right-[10%] text-primary/10 hidden md:block"
      >
        <Coffee size={120} />
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        {/* Bio Text */}
        <div className="lg:col-span-7 text-center lg:text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-wider font-space"
          >
            <Sparkles className="w-3.5 h-3.5" /> Open To Work • Java Developer
          </motion.div>

          <div className="space-y-3">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold font-space tracking-tight text-white leading-tight"
            >
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">Imthiyas A</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl sm:text-2xl font-space font-medium text-text h-10"
            >
              I am a <span className="text-primary font-bold">{currentText}</span>
              <span className="animate-pulse text-primary">|</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-mutedText text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans"
          >
            Enthusiastic Computer Science graduate with strong fundamentals in Core Java, OOP concepts, SQL, and Spring Boot. Passionate about engineering high-performance backend systems and APIs.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
          >
            <Button variant="glow" size="lg" className="w-full sm:w-auto gap-2" onClick={() => scrollToSection('contact')}>
              <Send className="w-4 h-4" /> Hire Me
            </Button>
            
            <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2" onClick={() => scrollToSection('projects')}>
              View Projects <ChevronRight className="w-4 h-4" />
            </Button>
          </motion.div>
        </div>

        {/* Animated Terminal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-5 w-full max-w-lg mx-auto"
        >
          <div className="w-full rounded-xl overflow-hidden border border-white/10 bg-[#1E293B]/70 backdrop-blur-xl code-editor-shadow">
            {/* Terminal Window Header */}
            <div className="bg-[#0F172A] px-4 py-3 flex items-center justify-between border-b border-white/5">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-primary" />
                <span className="text-xs font-mono font-medium text-mutedText">Developer Console</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500/80 block" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80 block" />
                <span className="w-3 h-3 rounded-full bg-green-500/80 block" />
              </div>
            </div>

            {/* Terminal Terminal Log Console */}
            <div className="p-5 font-mono text-xs space-y-3 min-h-[250px] bg-[#0F172A]/50">
              {terminalLines.slice(0, terminalLineIndex).map((line, index) => (
                <div key={index} className="leading-relaxed">
                  {line.type === 'cmd' ? (
                    <div className="flex items-center gap-1">
                      <span className="text-[#38BDF8]">imthiyas@portfolio:~$</span>
                      <span className="text-[#F8FAFC]">{line.text}</span>
                    </div>
                  ) : line.type === 'success' ? (
                    <div className="text-green-400 font-medium pl-2">{line.text}</div>
                  ) : (
                    <div className="text-[#94A3B8] pl-2">{line.text}</div>
                  )}
                </div>
              ))}
              {terminalLineIndex < terminalLines.length && (
                <div className="flex items-center gap-1">
                  <span className="text-[#38BDF8]">imthiyas@portfolio:~$</span>
                  <span className="w-2 h-4 bg-primary animate-pulse" />
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
