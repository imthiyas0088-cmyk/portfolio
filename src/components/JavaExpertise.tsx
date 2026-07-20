import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './ui/SectionHeader';
import { Card } from './ui/Card';
import { ShieldAlert, RefreshCw, Cpu, Layers, HardDrive, Key, Code, HelpCircle } from 'lucide-react';

interface ExpertiseItem {
  icon: React.ReactNode;
  title: string;
  concept: string;
  description: string;
}

export const JavaExpertise: React.FC = () => {
  const expertiseItems: ExpertiseItem[] = [
    {
      icon: <Layers className="w-6 h-6 text-primary" />,
      title: 'OOP & Core Design',
      concept: 'Abstraction, Inheritance, Polymorphism, Encapsulation',
      description: 'Designing highly cohesive and loosely coupled object graphs, enforcing data hiding, and leveraging polymorphism for runtime flexibility.',
    },
    {
      icon: <Code className="w-6 h-6 text-primary" />,
      title: 'Collections Framework',
      concept: 'List, Set, Map, Hashing Internals',
      description: 'Understanding the underlying data structures (arrays, linked lists, trees, hash tables), collision resolution in HashMaps, and thread-safe collections.',
    },
    {
      icon: <Cpu className="w-6 h-6 text-primary" />,
      title: 'Multithreading & Concurrency',
      concept: 'Synchronization, Thread Pools, Executors',
      description: 'Implementing asynchronous tasks, preventing deadlock/race-conditions, and utilizing thread pools for resource-efficient execution.',
    },
    {
      icon: <RefreshCw className="w-6 h-6 text-primary" />,
      title: 'Java Streams & Lambdas',
      concept: 'Functional Pipelines, Lazy Evaluation, Map/Filter/Reduce',
      description: 'Writing concise, expressive stream pipelines, exploiting lambda expressions, and utilizing method references for functional programming.',
    },
    {
      icon: <ShieldAlert className="w-6 h-6 text-primary" />,
      title: 'Exception Handling',
      concept: 'Checked/Unchecked, Try-With-Resources',
      description: 'Gracefully recovering from runtime failures, managing resource disposal using auto-closeable interfaces, and throwing clean custom exceptions.',
    },
    {
      icon: <HardDrive className="w-6 h-6 text-primary" />,
      title: 'JDBC & Hibernate ORM',
      concept: 'JPA Entities, Session Factory, Connection Pools',
      description: 'Integrating relational databases with Java, mapping entities, configuring transaction managers, and preventing N+1 queries.',
    },
    {
      icon: <Key className="w-6 h-6 text-primary" />,
      title: 'Spring Boot Basics',
      concept: 'Dependency Injection, IoC Container, Spring AOP',
      description: 'Leveraging inversion of control for component wiring, configuring auto-scans, writing custom filters, and building robust web components.',
    },
    {
      icon: <HelpCircle className="w-6 h-6 text-primary" />,
      title: 'REST API Development',
      concept: 'HTTP Protocols, Status Codes, Request Lifecycles',
      description: 'Exposing secure REST endpoints, mapping JSON bodies, validating user inputs, and returning semantic HTTP response statuses.',
    },
  ];

  return (
    <section id="java-expertise" className="py-20 relative bg-background">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          title="Java & Backend Expertise"
          subtitle="A summary of core concepts and design implementations that I actively practice."
          badge="03. Core Skillset"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {expertiseItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card className="h-full flex flex-col justify-between hover:border-primary/30">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/5 border border-primary/10 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-space font-bold text-lg mb-1">{item.title}</h4>
                    <span className="text-xs text-primary font-mono block mb-2">{item.concept}</span>
                    <p className="text-xs text-mutedText leading-relaxed">{item.description}</p>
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
