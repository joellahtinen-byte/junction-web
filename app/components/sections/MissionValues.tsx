'use client';

import { motion } from 'framer-motion';
import { Rocket, Target, Lightbulb, Globe } from 'lucide-react';

export default function MissionValues() {
  const missions = [
    {
      icon: Rocket,
      title: 'Innovation First',
      description: 'We create spaces where groundbreaking ideas transform into reality through cutting-edge technology and creative problem-solving.',
    },
    {
      icon: Target,
      title: 'Empowering Creators',
      description: 'Providing the tools, resources, and community support needed for developers and designers to build the future they envision.',
    },
    {
      icon: Lightbulb,
      title: 'Knowledge Sharing',
      description: 'Fostering a culture of learning and collaboration where expertise and experiences are shared across the global tech community.',
    },
    {
      icon: Globe,
      title: 'Global Impact',
      description: 'Building an international ecosystem that connects talent, ideas, and opportunities to solve real-world challenges at scale.',
    },
  ];

  const stats = [
    { value: '10+', label: 'Years of Excellence' },
    { value: '50+', label: 'Countries Reached' },
    { value: '$10M+', label: 'In Prizes Awarded' },
  ];

  return (
    <section className="w-full py-64 bg-zinc-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 grid-background opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Mission Cards Grid - 2x2 on desktop, 1 col on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32">
          {missions.map((mission, index) => {
            const Icon = mission.icon;
            return (
              <motion.div
                key={mission.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="group relative"
              >
                {/* Liquid Glass Card */}
                <div
                  className="relative overflow-hidden rounded-2xl p-16 border border-white/10 bg-[#1b9170]/5 backdrop-blur-xl backdrop-saturate-150 hover:bg-[#1b9170]/10 transition-all duration-500"
                  style={{
                    boxShadow: 'inset 0 0 40px rgba(27, 145, 112, 0.15)',
                  }}
                >
                  {/* Glossy Highlight Overlay */}
                  <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

                  {/* Icon Circle with Teal Glow */}
                  <div className="relative mb-8">
                    <div className="w-16 h-16 rounded-full bg-[#1b9170]/20 flex items-center justify-center group-hover:bg-[#1b9170]/30 transition-colors duration-300">
                      <Icon className="w-8 h-8" style={{ color: '#1b9170' }} />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-white mb-6">
                    {mission.title}
                  </h3>
                  <p className="text-zinc-300 leading-relaxed">
                    {mission.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Stats Row - Completely Detached, Way Down the Page */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-2xl p-16 md:p-20 border border-white/10 bg-[#1b9170]/5 backdrop-blur-xl backdrop-saturate-150 mt-64"
          style={{
            boxShadow: 'inset 0 0 40px rgba(27, 145, 112, 0.15)',
          }}
        >
          {/* Glossy Highlight */}
          <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row justify-center items-center gap-24 text-center">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <div
                  className="text-5xl md:text-6xl font-bold mb-3"
                  style={{ color: '#1b9170' }}
                >
                  {stat.value}
                </div>
                <div className="text-zinc-400 text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
