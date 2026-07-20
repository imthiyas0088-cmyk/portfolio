import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './ui/SectionHeader';
import { Card } from './ui/Card';
import { Calendar, MapPin, CheckCircle2 } from 'lucide-react';

export const Internship: React.FC = () => {
  const responsibilities = [
    'Assisted in developing and maintaining Java applications using core OOP principles.',
    'Gained hands-on experience with Java Collections API, File I/O interfaces, and Exception frameworks.',
    'Developed modular CRUD databases using MySQL and native JDBC driver queries.',
    'Wrote structured, optimized SQL scripts (joins, aggregates, conditional inserts).',
    'Participated in application debugging sessions, unit testing, and performance profiling.'
  ];

  return (
    <section id="internship" className="py-20 relative bg-background">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          title="Work Experience"
          subtitle="My professional work experience, detailing internship projects and core accomplishments."
          badge="05. Experience"
        />

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="hover:border-primary/30 relative" hoverEffect={false}>
              {/* Top Accent line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-secondary" />

              <div className="space-y-6 pt-2">
                {/* Meta details */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
                  <div>
                    <h3 className="text-xl font-bold font-space text-white">Java Developer Intern</h3>
                    <span className="text-primary font-space font-medium text-sm">GB Tech Corp</span>
                  </div>
                  
                  <div className="space-y-1.5 sm:text-right text-xs text-mutedText">
                    <div className="flex items-center sm:justify-end gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-primary" />
                      <span>Jun 2025 - Aug 2025</span>
                    </div>
                    <div className="flex items-center sm:justify-end gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-primary" />
                      <span>Chennai, Tamil Nadu</span>
                    </div>
                  </div>
                </div>

                {/* Focus text */}
                <p className="text-sm text-mutedText leading-relaxed">
                  During my internship, I worked closely with senior software engineers, implementing clean code standards and optimizing relational query schemas.
                </p>

                {/* Job Duties list */}
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-white font-space">Key Contributions & Learnings:</h4>
                  <div className="space-y-3">
                    {responsibilities.map((resp, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm text-mutedText leading-relaxed">{resp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
