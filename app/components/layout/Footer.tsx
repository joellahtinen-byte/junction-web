'use client';

import { motion } from 'framer-motion';
import { Github, Twitter, Linkedin, Instagram } from 'lucide-react';
import Image from 'next/image';

export default function Footer() {
  const socialLinks = [
    { icon: Twitter, href: 'https://twitter.com/hackjunction', label: 'Twitter' },
    { icon: Github, href: 'https://github.com/hackjunction', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/company/junction', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://instagram.com/hackjunction', label: 'Instagram' },
  ];

  const footerLinks = {
    Product: ['Events', 'Hackathons', 'Workshops', 'Memberships'],
    Company: ['About', 'Team', 'Careers', 'Contact'],
    Resources: ['Blog', 'Documentation', 'Help Center', 'Privacy Policy'],
  };

  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Image
                src="/junctionLogo_emblem_white.svg"
                alt="Junction"
                width={40}
                height={40}
                className="w-10 h-10"
              />
              <span className="text-2xl font-bold text-gradient">JUNCTION</span>
            </div>
            <p className="text-zinc-400 mb-6 max-w-sm">
              Creating an ecosystem that pushes the boundaries of technology.
              Empowering creators to build the future.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 hover:text-zinc-100 hover:bg-blue-600 transition-colors"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={social.label}
                  >
                    <Icon size={18} />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-zinc-100 mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-zinc-400 hover:text-zinc-100 transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-500 text-sm">
            &copy; {new Date().getFullYear()} Junction. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-zinc-500 hover:text-zinc-300 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-zinc-500 hover:text-zinc-300 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-zinc-500 hover:text-zinc-300 transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
