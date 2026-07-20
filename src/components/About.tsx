import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './ui/SectionHeader';
import { Card } from './ui/Card';
import { User, MapPin, Calendar, CheckCircle2, GraduationCap, Languages } from 'lucide-react';

export const About: React.FC = () => {
  const profileDetails = [
    { icon: <MapPin className="text-primary w-5 h-5" />, label: 'Location', value: 'Chennai, Tamil Nadu, India' },
    { icon: <GraduationCap className="text-primary w-5 h-5" />, label: 'Education', value: 'B.Sc in Computer Science' },
    { icon: <Calendar className="text-primary w-5 h-5" />, label: 'Availability', value: 'Immediate' },
    { icon: <Languages className="text-primary w-5 h-5" />, label: 'Languages', value: 'English, Tamil, Hindi' },
  ];

  const highlights = [
    'Strong OOP & Core Java architecture principles',
    'Experience building REST APIs with Spring Boot',
    'Practical JDBC, Hibernate/JPA integration',
    'Willing to Relocate to any developer hub',
    'Skilled in relational SQL databases (MySQL)',
    'Data Structures & Algorithms problem solving'
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden bg-background">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          title="About Me"
          subtitle="Get to know my professional focus, qualifications, and learning objectives."
          badge="01. Profile"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Main Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div className="space-y-6">
              <h3 className="text-2xl font-bold font-space text-white">
                Aspiring Java Developer & Backend Architect
              </h3>
              
              <p className="text-mutedText leading-relaxed">
                I am an enthusiastic Computer Science graduate with strong fundamentals in Core Java, OOP concepts, and the Spring framework. Experienced in building backend applications and REST APIs through academic and personal projects.
              </p>
              
              <p className="text-mutedText leading-relaxed">
                Backed by consistent practice in data structures and algorithms, I am looking for a Java Developer role to build scalable, enterprise-grade applications. I thrive in collaborative workspaces and am committed to writing clean, maintainable, and optimized code.
              </p>

              <div className="pt-4">
                <h4 className="text-white font-space font-semibold mb-3">Key Focus Areas</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {highlights.map((highlight, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm text-mutedText">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Quick Stats Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex"
          >
            <Card className="w-full flex flex-col justify-between" hoverEffect={false}>
              <div className="space-y-6">
                <div className="flex items-center gap-3 pb-4 border-b border-white/5">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <User className="text-primary w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-space font-bold">Imthiyas A</h4>
                    <span className="text-xs text-mutedText">Java Backend Engineer</span>
                  </div>
                </div>

                <div className="space-y-4">
                  {profileDetails.map((detail, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="mt-0.5 shrink-0">{detail.icon}</div>
                      <div>
                        <span className="text-xs text-mutedText block">{detail.label}</span>
                        <span className="text-sm font-medium text-text">{detail.value}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 p-4 rounded-lg bg-primary/5 border border-primary/10 text-center">
                <span className="text-xs font-semibold text-primary block mb-1">Career Goal</span>
                <p className="text-xs text-mutedText leading-relaxed">
                  "To build enterprise-grade architectures that handle massive requests and scale seamlessly using Java ecosystem components."
                </p>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
