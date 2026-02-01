'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import Image from 'next/image';

// Event Data Structure
const upcomingEvents = [
  {
    id: 1,
    name: 'Junction 2026',
    date: 'Nov 13-15, 2026',
    location: 'Helsinki, Finland',
    coordinates: { top: 41, left: 54 },
  },
  {
    id: 2,
    name: 'OneGov Series Hack',
    date: 'Feb 5-6, 2025',
    location: 'The Hague, Netherlands',
    coordinates: { top: 38, left: 50 },
  },
  {
    id: 3,
    name: 'Supercell AI Hack',
    date: 'Feb 7-8, 2025',
    location: 'San Francisco, USA',
    coordinates: { top: 48, left: 18 },
  },
  {
    id: 4,
    name: 'Supercell AI Hack',
    date: 'Feb 7-8, 2025',
    location: 'Tokyo, Japan',
    coordinates: { top: 56, left: 79 },
  },
];

export default function EventMap() {
  const [hoveredEvent, setHoveredEvent] = useState<number | null>(null);
  const [showMobileList, setShowMobileList] = useState(false);

  return (
    <section className="w-full px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-[#000000]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 flex flex-col items-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">
            Global Events
          </h2>
          <p className="text-xl text-white">
            Join Junction hackathons happening around the world
          </p>
        </motion.div>

        {/* Desktop: Interactive Map */}
        <motion.div
          className="hidden md:block relative w-full rounded-2xl overflow-hidden bg-zinc-900/50 border border-zinc-800"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Map Image - Replace with your converted image */}
          <div className="relative w-full" style={{ aspectRatio: '16/9' }}>
            {/*
              IMPORTANT: Convert your PDF to PNG/JPG first
              Use: https://cloudconvert.com/pdf-to-png
              Then replace the src below with your image path
            */}
            <Image
              src="/map-bg.png" // Change this to your converted image
              alt="World Map"
              fill
              className="object-cover opacity-40"
              priority
            />

            {/* Event Pins */}
            {upcomingEvents.map((event) => (
              <div
                key={event.id}
                className="absolute"
                style={{
                  top: `${event.coordinates.top}%`,
                  left: `${event.coordinates.left}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                onMouseEnter={() => setHoveredEvent(event.id)}
                onMouseLeave={() => setHoveredEvent(null)}
              >
                {/* Pin with Pulse Animation - Smaller */}
                <div className="relative">
                  {/* Pulsing Ring */}
                  <span className="absolute inset-0 flex">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: '#55d186' }}></span>
                  </span>

                  {/* Main Pin - Smaller & Green */}
                  <button
                    className="relative inline-flex h-3 w-3 rounded-full shadow-md hover:scale-150 transition-transform duration-300 cursor-pointer"
                    style={{ backgroundColor: '#55d186' }}
                    aria-label={`View ${event.name}`}
                  >
                    <span className="absolute inset-0 rounded-full bg-white opacity-30"></span>
                  </button>
                </div>

                {/* Hover Tooltip */}
                <AnimatePresence>
                  {hoveredEvent === event.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.9 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-1/2 -translate-x-1/2 bottom-full mb-4 z-10 pointer-events-none"
                      style={{ minWidth: '240px' }}
                    >
                      {/* Glass Card */}
                      <div className="bg-zinc-900/90 backdrop-blur-lg border border-zinc-700 rounded-xl p-4 shadow-2xl">
                        <div className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#55d186' }}>
                            <MapPin className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-bold text-white mb-1">
                              {event.name}
                            </h3>
                            <div className="flex items-center gap-2 text-sm text-zinc-400 mb-1">
                              <Calendar className="w-3 h-3" />
                              <span>{event.date}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-zinc-400">
                              <MapPin className="w-3 h-3" />
                              <span>{event.location}</span>
                            </div>
                          </div>
                        </div>

                        {/* Arrow pointing to pin */}
                        <div className="absolute left-1/2 -translate-x-1/2 top-full">
                          <div className="w-3 h-3 bg-zinc-900/90 border-l border-b border-zinc-700 rotate-45 -mt-1.5"></div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Mobile: List View */}
        <div className="md:hidden space-y-4">
          {upcomingEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#55d186' }}>
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-white text-lg mb-2">
                    {event.name}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-zinc-400 mb-1">
                    <Calendar className="w-4 h-4" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-zinc-400">
                    <MapPin className="w-4 h-4" />
                    <span>{event.location}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
