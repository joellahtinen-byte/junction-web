'use client';

import { motion } from 'framer-motion';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

export default function UpcomingEvents() {
  const featuredEvent = {
    name: 'Junction x ASA Space Hackathon',
    tagline: 'The future of spacetech.',
    date: 'March 13–15, 2026',
    location: 'Espoo, Finland',
    url: 'https://hackjunction.app',
  };

  const upcomingEvents = [
    {
      name: 'Aalto Defence Hackathon vol 2',
      date: 'May 15–17, 2026',
      location: 'Helsinki, Finland',
      url: 'https://hackjunction.app',
    },
    {
      name: 'Quantum Technology Hackathon',
      date: 'June 5–7, 2026',
      location: 'Espoo, Finland',
      url: 'https://hackjunction.app',
    },
  ];

  return (
    <section className="w-full py-32 pb-20 bg-black">
      <div className="w-full px-6 flex flex-col items-center">
        {/* Next Events Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-32"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-[0.2em] text-white text-center">
            NEXT EVENTS
          </h2>
        </motion.div>

        {/* Card Container - Perfect Widths */}
        <div className="w-full max-w-6xl mx-auto flex flex-col gap-12 mt-8">
          {/* Featured Event - Space Hackathon */}
          <motion.a
            href={featuredEvent.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full group"
          >
            <div
              className="relative overflow-hidden rounded-2xl p-8 md:p-10 border border-[#1b9170]/50 bg-zinc-900/50 backdrop-blur-lg hover:border-[#1b9170] transition-all duration-500"
              style={{
                boxShadow: '0 0 50px -12px rgba(27, 145, 112, 0.3)',
              }}
            >
              {/* Teal glow indicator */}
              <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-[#1b9170] to-[#1b9170]/20" />

              <div className="relative flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8 text-left">
                {/* Icon/Badge */}
                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-[#1b9170]/20 flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-[#1b9170]" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="text-xs font-semibold tracking-wider uppercase text-[#1b9170] mb-2">
                    Featured Event
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                    {featuredEvent.name}
                  </h3>
                  <p className="text-base text-zinc-400 mb-4">
                    {featuredEvent.tagline}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 text-sm text-zinc-300">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#1b9170]" />
                      <span>{featuredEvent.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#1b9170]" />
                      <span>{featuredEvent.location}</span>
                    </div>
                  </div>
                </div>

                {/* Button */}
                <div className="flex-shrink-0">
                  <Button
                    className="h-11 px-6 bg-[#1b9170] hover:bg-[#1b9170]/90 text-white rounded-full shadow-md shadow-[#1b9170]/20 transition-all font-semibold group-hover:translate-x-1"
                  >
                    Apply
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </motion.a>

          {/* Upcoming Events Grid - Perfect Symmetry */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
            {upcomingEvents.map((event, index) => (
              <motion.a
                key={event.name}
                href={event.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-xl p-10 border border-white/10 bg-zinc-950 hover:border-[#1b9170]/50 transition-all duration-300 h-auto min-h-0 flex flex-col items-start gap-4 text-left">
                  <h4 className="text-xl font-bold text-white group-hover:text-[#1b9170] transition-colors">
                    {event.name}
                  </h4>
                  <div className="space-y-2 text-sm text-zinc-400">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
