import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './ui/SectionHeader';
import { Card } from './ui/Card';
import { GraduationCap, Award, BookOpen } from 'lucide-react';

interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  metricLabel: string;
  metricValue: string;
  coursework: string[];
}

export const Education: React.FC = () => {
  const educationList: EducationItem[] = [
    {
      degree: 'B.Sc. in Computer Science',
      institution: 'Sathyabama University, Chennai',
      period: '2022 - 2026',
      metricLabel: 'CGPA',
      metricValue: '8.0 / 10',
      coursework: ['Data Structures & Algorithms', 'Object-Oriented Programming (Java)', 'Relational Database Management Systems', 'Software Engineering Principles', 'Operating Systems'],
    },
    {
      degree: 'Higher Secondary Certificate (12th Grade)',
      institution: 'Sri Shankara Vidyasharam, Chennai',
      period: '2020 - 2022',
      metricLabel: 'Percentage',
      metricValue: '70%',
      coursework: ['Mathematics', 'Computer Science (Core Principles)', 'Physics', 'Chemistry'],
    },
  ];

  return (
    <section id="education" className="py-20 relative bg-[#0F172A]/90">
      <div className="absolute top-0 left-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          title="Education"
          subtitle="My academic history, focusing on core concepts and coursework in computer science."
          badge="06. Academics"
        />

        <div className="max-w-4xl mx-auto relative pl-6 border-l border-white/5 space-y-12">
          {educationList.map((edu, index) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              {/* Timeline marker node */}
              <div className="absolute -left-[35px] top-1 w-6 h-6 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white border-4 border-[#0F172A]">
                <GraduationCap className="w-3 h-3" />
              </div>

              <Card className="hover:border-primary/20" hoverEffect={true}>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* Info Column */}
                  <div className="md:col-span-8 space-y-4">
                    <div>
                      <span className="text-xs font-semibold text-primary font-mono block">
                        {edu.period}
                      </span>
                      <h3 className="text-lg font-bold font-space text-white mt-1">
                        {edu.degree}
                      </h3>
                      <p className="text-sm font-medium text-mutedText">{edu.institution}</p>
                    </div>

                    <div className="space-y-2">
                      <span className="text-xs font-semibold text-white font-space flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-primary" /> Key Coursework:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {edu.coursework.map((course) => (
                          <span
                            key={course}
                            className="px-2 py-0.5 rounded text-xs bg-[#0F172A] border border-white/5 text-mutedText"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Metrics Column */}
                  <div className="md:col-span-4 flex flex-col items-center justify-center bg-primary/5 rounded-lg border border-primary/10 p-5 text-center">
                    <Award className="w-8 h-8 text-primary mb-2" />
                    <span className="text-xs text-mutedText font-semibold uppercase tracking-wider">
                      {edu.metricLabel}
                    </span>
                    <span className="text-2xl font-black text-white font-space mt-1">
                      {edu.metricValue}
                    </span>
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
