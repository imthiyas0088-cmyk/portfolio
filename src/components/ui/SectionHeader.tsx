import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
  id?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  badge,
  id,
}) => {
  return (
    <div id={id} className="mb-12 text-center md:text-left relative">
      {/* Decorative background glow behind headers */}
      <div className="absolute -left-10 top-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.5 }}
        className="space-y-2"
      >
        {badge && (
          <span className="text-xs font-semibold tracking-widest text-primary uppercase font-space px-3 py-1 rounded-full border border-primary/20 bg-primary/5 inline-block">
            {badge}
          </span>
        )}
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight font-space text-text">
          {title}
        </h2>
        {subtitle && (
          <p className="text-mutedText text-sm md:text-base max-w-2xl">
            {subtitle}
          </p>
        )}
        <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mt-3 mx-auto md:mx-0" />
      </motion.div>
    </div>
  );
};
