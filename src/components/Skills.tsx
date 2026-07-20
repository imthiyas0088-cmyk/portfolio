import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './ui/SectionHeader';
import { Card } from './ui/Card';
import { FaJava, FaJs, FaDatabase, FaGitAlt } from 'react-icons/fa';
import { SiSpringboot, SiPostman, SiDocker, SiJunit5 } from 'react-icons/si';

interface SkillItem {
  name: string;
  level: number; // percentage
  icon: React.ReactNode;
}

interface SkillCategory {
  title: string;
  skills: SkillItem[];
}

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'languages' | 'frameworks' | 'tools'>('all');

  const categories: Record<'languages' | 'frameworks' | 'tools', SkillCategory> = {
    languages: {
      title: 'Languages',
      skills: [
        { name: 'Java', level: 90, icon: <FaJava className="text-[#EA580C] w-6 h-6" /> },
        { name: 'SQL', level: 85, icon: <FaDatabase className="text-[#EA580C] w-6 h-6" /> },
        { name: 'JavaScript (Basics)', level: 60, icon: <FaJs className="text-[#EA580C] w-6 h-6" /> },
      ],
    },
    frameworks: {
      title: 'Frameworks & Libraries',
      skills: [
        { name: 'Spring Boot', level: 80, icon: <SiSpringboot className="text-[#EA580C] w-6 h-6" /> },
        { name: 'Spring MVC', level: 75, icon: <SiSpringboot className="text-[#EA580C] w-6 h-6" /> },
        { name: 'Hibernate / JPA', level: 80, icon: <FaDatabase className="text-[#EA580C] w-6 h-6" /> },
      ],
    },
    tools: {
      title: 'Tools & Technologies',
      skills: [
        { name: 'Git & GitHub', level: 80, icon: <FaGitAlt className="text-[#EA580C] w-6 h-6" /> },
        { name: 'Postman', level: 85, icon: <SiPostman className="text-[#EA580C] w-6 h-6" /> },
        { name: 'JUnit', level: 70, icon: <SiJunit5 className="text-[#EA580C] w-6 h-6" /> },
        { name: 'Docker (Basics)', level: 50, icon: <SiDocker className="text-[#EA580C] w-6 h-6" /> },
      ],
    },
  };

  const getFilteredSkills = () => {
    if (activeTab === 'all') {
      return [
        ...categories.languages.skills,
        ...categories.frameworks.skills,
        ...categories.tools.skills,
      ];
    }
    return categories[activeTab].skills;
  };

  return (
    <section id="skills" className="py-20 relative bg-[#0F172A]/90">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          title="Technical Skills"
          subtitle="My expertise across programming languages, backend frameworks, and engineering tools."
          badge="02. Stack"
        />

        {/* Tab Filters */}
        <div className="flex justify-center gap-4 mb-12">
          {(['all', 'languages', 'frameworks', 'tools'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold capitalize transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/10'
                  : 'bg-[#1E293B] text-mutedText hover:text-text border border-white/5 hover:border-white/10'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {getFilteredSkills().map((skill) => (
            <motion.div
              layout
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="hover:border-primary/20 hover:shadow-[0_0_20px_rgba(234,88,12,0.05)]">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#0F172A] flex items-center justify-center border border-white/5">
                      {skill.icon}
                    </div>
                    <div>
                      <h4 className="text-white font-space font-bold">{skill.name}</h4>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-semibold text-mutedText">
                      <span>Proficiency</span>
                      <span className="text-primary">{skill.level}%</span>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="w-full h-2 bg-[#0F172A] rounded-full overflow-hidden border border-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                      />
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
