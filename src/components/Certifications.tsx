import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './ui/SectionHeader';
import { Card } from './ui/Card';
import { Award, ShieldCheck, CheckCircle } from 'lucide-react';

interface Certification {
  name: string;
  provider: string;
  badge: React.ReactNode;
  topics: string[];
}

export const Certifications: React.FC = () => {
  const certifications: Certification[] = [
    {
      name: 'Java Full Stack Development Certification',
      provider: 'GB Tech Corp, Chennai',
      badge: <ShieldCheck className="w-8 h-8 text-primary" />,
      topics: ['Core Java (OOP, Exception Handling)', 'J2EE Web Servlets', 'Spring Boot Integration', 'Hibernate / JPA Persistence', 'MySQL Relational Queries'],
    },
    {
      name: 'HTML, CSS & JavaScript Web Development',
      provider: 'Academic / Technical Institute',
      badge: <Award className="w-8 h-8 text-primary" />,
      topics: ['Responsive UI Layouts (Grid/Flexbox)', 'DOM Manipulation Scripts', 'CSS Styling and Pseudo-selectors', 'Modern ES6+ Syntax Rules'],
    },
    {
      name: 'SQL and Database Management Certification',
      provider: 'Academic / Technical Institute',
      badge: <CheckCircle className="w-8 h-8 text-primary" />,
      topics: ['Relational Database Models', 'Table Normalization Principles', 'Writing Nested SQL Queries', 'Index Configurations', 'Database Transactions'],
    },
  ];

  return (
    <section id="certifications" className="py-20 relative bg-background">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          title="Certifications"
          subtitle="Professional credentials and validation representing my backend and web development capabilities."
          badge="07. Credentials"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full flex flex-col justify-between hover:border-primary/20">
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/5 border border-primary/10 flex items-center justify-center">
                    {cert.badge}
                  </div>
                  
                  <div>
                    <span className="text-xs font-semibold text-primary font-mono block">
                      {cert.provider}
                    </span>
                    <h3 className="text-lg font-bold font-space text-white mt-1 leading-snug">
                      {cert.name}
                    </h3>
                  </div>

                  <div className="pt-2 border-t border-white/5 space-y-2">
                    <span className="text-xs font-bold text-mutedText block">Topics Covered:</span>
                    <ul className="space-y-1.5">
                      {cert.topics.map((topic) => (
                        <li key={topic} className="text-xs text-mutedText flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary block shrink-0" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
