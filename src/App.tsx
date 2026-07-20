import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { JavaExpertise } from './components/JavaExpertise';
import { Projects } from './components/Projects';
import { Internship } from './components/Internship';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[#0F172A] text-[#F8FAFC] antialiased selection:bg-[#EA580C] selection:text-white overflow-x-hidden font-sans">
      {/* Dynamic background overlay pattern */}
      <div className="absolute inset-0 bg-mesh-grid grid-overlay opacity-30 pointer-events-none z-0" />
      
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        
        <main className="flex-grow">
          <Hero />
          <About />
          <Skills />
          <JavaExpertise />
          <Projects />
          <Internship />
          <Education />
          <Certifications />
          <Achievements />
          <Contact />
        </main>
        
        <Footer />
      </div>
    </div>
  );
};

export default App;
