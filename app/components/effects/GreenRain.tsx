'use client';

import { useEffect, useRef, ReactNode } from 'react';

interface GreenRainProps {
  children?: ReactNode;
  className?: string;
}

interface Drop {
  x: number;
  y: number;
  speed: number;
  length: number;
  opacity: number;
}

export default function GreenRain({ children, className = '' }: GreenRainProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Create rain drops
    const drops: Drop[] = [];
    const dropCount = 40; // Sparse, elegant rain

    for (let i = 0; i < dropCount; i++) {
      drops.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        speed: 1 + Math.random() * 2, // Slower speed (1-3)
        length: 10 + Math.random() * 20,
        opacity: 0.2 + Math.random() * 0.3,
      });
    }

    const tealColor = '#1b9170';

    // Animation loop
    const draw = () => {
      // Fade effect for trails
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw subtle bottom glow
      const gradient = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height,
        0,
        canvas.width / 2,
        canvas.height,
        canvas.width / 3
      );
      gradient.addColorStop(0, 'rgba(27, 145, 112, 0.1)');
      gradient.addColorStop(1, 'rgba(27, 145, 112, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, canvas.height - 100, canvas.width, 100);

      // Draw rain drops
      drops.forEach((drop) => {
        // Draw drop as a vertical line
        ctx.strokeStyle = tealColor + Math.floor(drop.opacity * 255).toString(16).padStart(2, '0');
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x, drop.y + drop.length);
        ctx.stroke();

        // Move drop down
        drop.y += drop.speed;

        // Reset drop when it reaches bottom
        if (drop.y > canvas.height) {
          drop.y = -drop.length;
          drop.x = Math.random() * canvas.width;
        }
      });

      requestAnimationFrame(draw);
    };

    // Start animation
    const animationId = requestAnimationFrame(draw);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <section className={`relative min-h-[50vh] overflow-hidden bg-black ${className}`}>
      {/* Canvas Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ zIndex: 0 }}
      />

      {/* Subtle gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0, 0, 0, 0.6) 100%)',
          zIndex: 1,
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </section>
  );
}
