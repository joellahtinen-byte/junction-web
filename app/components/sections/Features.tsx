'use client';

import { motion } from 'framer-motion';
import { Code2, Users2, Trophy, Briefcase } from 'lucide-react';
import SectionContainer from '../ui/SectionContainer';
import Card from '../ui/Card';

export default function Features() {
  const features = [
    {
      icon: Code2,
      title: 'World-Class Hackathons',
      description: 'Experience intense 48-hour innovation marathons with cutting-edge challenges, mentorship, and resources.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Users2,
      title: 'Thriving Community',
      description: 'Connect with 50,000+ developers, designers, and innovators from around the globe.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Trophy,
      title: 'Amazing Prizes',
      description: 'Compete for substantial prizes, internship opportunities, and exclusive partnership deals.',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: Briefcase,
      title: 'Career Opportunities',
      description: 'Get discovered by leading tech companies and startups looking for top talent.',
      color: 'from-green-500 to-emerald-500',
    },
  ];

  return (
    <SectionContainer id="events" className="relative">
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900/50 to-zinc-950" />

      <div className="relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            className="inline-block text-purple-500 font-semibold text-sm tracking-wider uppercase mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            What We Offer
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-white">Everything You Need to</span>{' '}
            <span className="text-gradient">Succeed</span>
          </h2>
          <p className="text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed">
            From beginner-friendly workshops to advanced hackathons, we provide
            the perfect environment for growth and innovation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card glow className="h-full group hover:scale-105 transition-transform duration-300">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} p-2.5 mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-full h-full text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionContainer>
  );
}
