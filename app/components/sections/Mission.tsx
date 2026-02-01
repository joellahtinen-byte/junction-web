'use client';

import { motion } from 'framer-motion';
import { Rocket, Target, Lightbulb, Globe } from 'lucide-react';
import SectionContainer from '../ui/SectionContainer';
import Card from '../ui/Card';

export default function Mission() {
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

  return (
    <SectionContainer id="about" className="bg-zinc-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 grid-background opacity-30" />

      <div className="relative z-10">
        {/* Mission Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {missions.map((mission, index) => {
            const Icon = mission.icon;
            return (
              <Card key={mission.title} glow className="group">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  {/* Icon with glow effect */}
                  <div className="relative w-14 h-14 mb-6">
                    <div className="absolute inset-0 bg-blue-500/20 rounded-xl blur-xl group-hover:bg-blue-500/40 transition-all duration-300" />
                    <div className="relative w-full h-full bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">
                    {mission.title}
                  </h3>
                  <p className="text-zinc-400 leading-relaxed">
                    {mission.description}
                  </p>
                </motion.div>
              </Card>
            );
          })}
        </div>

        {/* Stats Banner */}
        <motion.div
          className="mt-20 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-cyan-600/10 border border-zinc-800 rounded-3xl p-8 md:p-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">
                10+
              </div>
              <div className="text-zinc-400">Years of Excellence</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">
                50+
              </div>
              <div className="text-zinc-400">Countries Reached</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">
                $10M+
              </div>
              <div className="text-zinc-400">In Prizes Awarded</div>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionContainer>
  );
}
