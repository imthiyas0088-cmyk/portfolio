import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeader } from './ui/SectionHeader';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Github, Cpu, Database, Eye } from 'lucide-react';

interface Project {
  title: string;
  category: string;
  tagline: string;
  techStack: string[];
  problem: string;
  solution: string;
  features: string[];
  learningOutcomes: string;
  github: string;
  icon: React.ReactNode;
}

export const Projects: React.FC = () => {
  const [selectedProjectIndex, setSelectedProjectIndex] = useState<number>(0);
  const [activeDetailTab, setActiveDetailTab] = useState<'problem-solution' | 'features' | 'outcomes'>('problem-solution');

  const projects: Project[] = [
    {
      title: 'Smart Server Room Security',
      category: 'IoT & Microcontrollers',
      tagline: 'Physical access control and environmental safety alert architecture.',
      techStack: ['MicroPython', 'RFID Module', 'GSM/SMTP Alerts', 'Sensors (Temp/Humidity)', 'RTC', 'Postman'],
      problem: 'Server rooms house critical infrastructure, yet remain vulnerable to unauthorized physical access and unmonitored environmental fluctuations that could trigger physical hardware collapse.',
      solution: 'Created an automated protection node that locks/unlocks doors using RFID credentials while logging real-time temperature. Instantly alerts admins via GSM SMS/SMTP Email if thresholds are violated.',
      features: [
        'Secure RFID authentication layer to block non-verified physical access.',
        'Continuous temperature and humidity polling with automated threshold shutdowns.',
        'Configured SMTP mail alerts and GSM cellular SMS relays for critical status pushes.',
        'Built-in LCD status displays and RTC (Real-Time Clock) synchronization for logs.',
        'Utilized Postman to test and document sensor API relays before deployment.'
      ],
      learningOutcomes: 'Learned hardware-software integration, low-level scheduling in MicroPython, event-driven warning protocols, and system QA API validation.',
      github: 'https://github.com/imthiyas0088-cmyk',
      icon: <Cpu className="w-8 h-8 text-primary" />
    },
    {
      title: 'Employee Database CRUD System',
      category: 'Backend & Databases',
      tagline: 'Secure JDBC operations with advanced query optimizations.',
      techStack: ['Java Core', 'OOP Concepts', 'JDBC Drivers', 'MySQL Relational Database', 'Collections Framework'],
      problem: 'Administrative directories lack secure, transaction-safe portals to process employee records, resulting in corrupted datasets and heavy database resource lockups.',
      solution: 'Developed a robust Java CRUD server containing optimized SQL scripts and parameterized statements. Encapsulated domain structures utilizing the Data Access Object (DAO) pattern.',
      features: [
        'Transaction safety bounds (commit & rollback) preventing corrupt queries.',
        'High-speed batch statement processing to reduce database round-trips.',
        'Polished parameterized inputs to prevent SQL Injection vulnerabilities.',
        'Integrated Collections framework sorting algorithms for record lookup.',
        'Automated database connection release handlers to prevent resource leaks.'
      ],
      learningOutcomes: 'Mastered the DAO design pattern, JDBC driver lifecycles, custom resource cleanup, SQL injection prevention, and database transaction scopes.',
      github: 'https://github.com/imthiyas0088-cmyk',
      icon: <Database className="w-8 h-8 text-primary" />
    },
    {
      title: 'Java Full-Stack Dashboard',
      category: 'Full-Stack Web Dev',
      tagline: 'Dynamic dashboard with session filters and JDBC persistence.',
      techStack: ['Java', 'HTML5 & CSS3', 'JavaScript', 'MySQL', 'Maven Dependency Tool'],
      problem: 'Aspiring organizations struggle to bridge old command-line database scripts with responsive web portals, hindering non-technical user access.',
      solution: 'Engineered a full-stack dashboard utilizing standard Java server controllers to pull, parse, and serve MySQL tables to a responsive HTML layout.',
      features: [
        'Responsive layout showcasing tables and metrics dashboards.',
        'Stateful user validation using active Java session tracking.',
        'Sanitized forms to prevent Cross-Site Scripting (XSS).',
        'Maven-managed builder script for dependency deployment.',
        'Interactive dynamic components using vanilla JavaScript.'
      ],
      learningOutcomes: 'Gained familiarity with web application architecture, HTTP query cycles, request mapping rules, session caching, and project dependency modularization.',
      github: 'https://github.com/imthiyas0088-cmyk',
      icon: <Eye className="w-8 h-8 text-primary" />
    }
  ];

  return (
    <section id="projects" className="py-20 relative bg-[#0F172A]/90">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          title="Featured Projects"
          subtitle="A selection of academic and standalone backend integrations built to solve real engineering needs."
          badge="04. Projects"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Project Selection Tabs (Left Sidebar) */}
          <div className="lg:col-span-4 space-y-4">
            {projects.map((project, index) => (
              <div
                key={index}
                onClick={() => {
                  setSelectedProjectIndex(index);
                  setActiveDetailTab('problem-solution');
                }}
                className={`p-5 rounded-xl border transition-all duration-300 cursor-pointer ${
                  selectedProjectIndex === index
                    ? 'bg-gradient-to-br from-primary/10 to-secondary/5 border-primary/40 shadow-lg shadow-primary/5'
                    : 'bg-[#1E293B] border-white/5 hover:border-white/10 hover:bg-[#253248]'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center border ${
                    selectedProjectIndex === index
                      ? 'bg-primary/20 border-primary/30'
                      : 'bg-[#0F172A] border-white/5'
                  }`}>
                    {project.icon}
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold text-primary uppercase font-space tracking-wider">{project.category}</span>
                    <h4 className="text-white font-space font-bold text-base leading-tight mt-0.5">{project.title}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Project Details Panel (Right Area) */}
          <div className="lg:col-span-8">
            <Card className="hover:border-primary/20 min-h-[480px] flex flex-col justify-between" hoverEffect={false}>
              <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5">
                  <div>
                    <span className="text-xs font-semibold text-primary uppercase font-space tracking-widest">
                      {projects[selectedProjectIndex].category}
                    </span>
                    <h3 className="text-2xl font-bold font-space text-white mt-1">
                      {projects[selectedProjectIndex].title}
                    </h3>
                    <p className="text-mutedText text-sm mt-1">
                      {projects[selectedProjectIndex].tagline}
                    </p>
                  </div>
                  
                  <a
                    href={projects[selectedProjectIndex].github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="secondary" size="sm" className="gap-2 shrink-0">
                      <Github className="w-4 h-4" /> Code Repository
                    </Button>
                  </a>
                </div>

                {/* Tech Stack Badges */}
                <div className="flex flex-wrap gap-2">
                  {projects[selectedProjectIndex].techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs font-medium bg-[#0F172A] text-text border border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Detail Tabs */}
                <div className="flex border-b border-white/5">
                  {(
                    [
                      { id: 'problem-solution', label: 'Problem & Solution' },
                      { id: 'features', label: 'Key Features' },
                      { id: 'outcomes', label: 'Learning Outcomes' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveDetailTab(tab.id)}
                      className={`px-4 py-2 text-xs font-bold font-space border-b-2 transition-colors ${
                        activeDetailTab === tab.id
                          ? 'border-primary text-primary'
                          : 'border-transparent text-mutedText hover:text-text'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Tab Content */}
                <div className="min-h-[180px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeDetailTab + selectedProjectIndex}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.2 }}
                      className="text-sm text-mutedText leading-relaxed space-y-4"
                    >
                      {activeDetailTab === 'problem-solution' && (
                        <div className="space-y-3">
                          <div>
                            <strong className="text-white block mb-1">Problem Statement:</strong>
                            <p>{projects[selectedProjectIndex].problem}</p>
                          </div>
                          <div className="pt-2">
                            <strong className="text-primary block mb-1">Proposed Solution:</strong>
                            <p>{projects[selectedProjectIndex].solution}</p>
                          </div>
                        </div>
                      )}

                      {activeDetailTab === 'features' && (
                        <ul className="list-disc pl-5 space-y-2">
                          {projects[selectedProjectIndex].features.map((feature, i) => (
                            <li key={i}>{feature}</li>
                          ))}
                        </ul>
                      )}

                      {activeDetailTab === 'outcomes' && (
                        <div>
                          <strong className="text-white block mb-1">Engineering Takeaways:</strong>
                          <p>{projects[selectedProjectIndex].learningOutcomes}</p>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
