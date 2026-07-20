import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './ui/SectionHeader';
import { Card } from './ui/Card';
import { Award, Code2, ExternalLink, Github, Linkedin, Terminal } from 'lucide-react';

interface Achievement {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const Achievements: React.FC = () => {
  const achievements: Achievement[] = [
    {
      title: 'Java Full Stack Development Internship',
      description: 'Successfully completed intensive practical training at GB Tech Corp, creating web controllers and relational schemas.',
      icon: <Award className="w-6 h-6 text-primary" />,
    },
    {
      title: 'Full-Stack Academic Systems',
      description: 'Engineered web apps utilizing Java, HTML, CSS, JavaScript, and MySQL databases for real-time CRUD handling.',
      icon: <Terminal className="w-6 h-6 text-primary" />,
    },
    {
      title: 'MicroPython IoT Integration',
      description: 'Successfully integrated low-level RFID access controls and real-time environmental alerts using sensor networks.',
      icon: <Code2 className="w-6 h-6 text-primary" />,
    },
  ];

  const profiles = [
    {
      name: 'GitHub Repository',
      username: 'imthiyas0088-cmyk',
      url: 'https://github.com/imthiyas0088-cmyk',
      icon: <Github className="w-6 h-6" />,
      colorClass: 'hover:border-[#F8FAFC]/30 hover:shadow-white/5',
    },
    {
      name: 'LinkedIn Profile',
      username: 'Imthiyas A',
      url: 'https://www.linkedin.com/in/imthiyas-a-251067368',
      icon: <Linkedin className="w-6 h-6" />,
      colorClass: 'hover:border-[#0077B5]/30 hover:shadow-[#0077B5]/5',
    },
  ];

  return (
    <section id="achievements" className="py-20 relative bg-[#0F172A]/90">
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Achievements Area */}
          <div className="lg:col-span-7">
            <SectionHeader
              title="Achievements"
              subtitle="Key accomplishments in internships, backend applications, and coursework."
              badge="08. Highlights"
            />
            
            <div className="space-y-6">
              {achievements.map((ach, index) => (
                <motion.div
                  key={ach.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Card className="hover:border-primary/20 flex gap-4 items-start" hoverEffect={true}>
                    <div className="w-12 h-12 rounded-lg bg-primary/5 border border-primary/10 flex items-center justify-center shrink-0">
                      {ach.icon}
                    </div>
                    <div>
                      <h4 className="text-white font-space font-bold text-base">{ach.title}</h4>
                      <p className="text-sm text-mutedText leading-relaxed mt-1">{ach.description}</p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Social Profiles Area */}
          <div className="lg:col-span-5">
            <SectionHeader
              title="Developer Profiles"
              subtitle="Connect with me or view my active code contributions directly."
              badge="09. Links"
            />

            <div className="space-y-4">
              {profiles.map((profile, index) => (
                <motion.div
                  key={profile.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Card className={`hover:border-primary/30 flex items-center justify-between transition-all ${profile.colorClass}`} hoverEffect={true}>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-background border border-white/5 flex items-center justify-center text-primary">
                          {profile.icon}
                        </div>
                        <div>
                          <h4 className="text-white font-space font-bold text-sm leading-none">{profile.name}</h4>
                          <span className="text-xs text-mutedText mt-1.5 block font-mono">{profile.username}</span>
                        </div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-mutedText hover:text-primary transition-colors" />
                    </Card>
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
