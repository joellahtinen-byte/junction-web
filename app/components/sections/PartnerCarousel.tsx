'use client';

import Image from 'next/image';

// Partner Logo Data
const partnerLogos = [
  { name: 'Aalto', src: '/Aalto_logo.png', url: 'https://www.aalto.fi/en' },
  { name: 'Figma', src: '/figma_logo.png', url: 'https://www.figma.com' },
  { name: 'Google Cloud', src: '/Googlecloud_logo.png', url: 'https://cloud.google.com' },
  { name: 'Linear', src: '/Linear-Logo.png', url: 'https://linear.app' },
  { name: 'n8n', src: '/n8n_logo.png', url: 'https://n8n.io' },
  { name: 'OpenAI', src: '/openai_logo.png', url: 'https://openai.com' },
  { name: 'Rotomate', src: '/rotomate_logo.png', url: 'https://rotomate.ai' },
  { name: 'Sensofusion', src: '/Sensofusion_logo.png', url: 'https://sensofusion.com' },
  { name: 'Snap', src: '/snap_logo.png', url: 'https://www.snap.com' },
  { name: 'Suomen Pankki', src: '/suomenpankki_logo.png', url: 'https://www.suomenpankki.fi/en/' },
  { name: 'Supercell', src: '/Supercell_logo.png', url: 'https://supercell.com' },
  { name: 'WithSecure', src: '/Withsecure_logo.png', url: 'https://www.withsecure.com' },
  { name: 'Wolt', src: '/Wolt_logo.png', url: 'https://wolt.com' },
];

export default function PartnerCarousel() {
  return (
    <section className="w-full py-16 md:py-24 bg-black overflow-hidden">
      {/* Infinite Scroll Container */}
      <div className="relative">
        {/* Left Gradient Fade */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />

        {/* Right Gradient Fade */}
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

        {/* Scrolling Track - Wrapper that animates */}
        <div
          className="flex"
          style={{
            animation: 'scroll 30s linear infinite',
          }}
        >
          {/* First Set of Logos */}
          <div className="flex">
            {partnerLogos.map((logo, index) => (
              <div
                key={`first-${index}`}
                className="flex items-center justify-center mx-8 flex-shrink-0"
                style={{ width: '200px' }}
              >
                <a
                  href={logo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Image
                    src={logo.src}
                    alt={logo.name}
                    width={200}
                    height={80}
                    className="h-16 w-auto object-contain opacity-70 hover:opacity-100 transition-all duration-300"
                    priority={index < 5}
                  />
                </a>
              </div>
            ))}
          </div>

          {/* Duplicate Set for Seamless Loop */}
          <div className="flex" aria-hidden="true">
            {partnerLogos.map((logo, index) => (
              <div
                key={`second-${index}`}
                className="flex items-center justify-center mx-8 flex-shrink-0"
                style={{ width: '200px' }}
              >
                <a
                  href={logo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Image
                    src={logo.src}
                    alt={logo.name}
                    width={200}
                    height={80}
                    className="h-16 w-auto object-contain opacity-70 hover:opacity-100 transition-all duration-300"
                  />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
