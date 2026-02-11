
import React, { useEffect, useRef } from 'react';
import { Particle } from '../types';

const EMOJIS = ['🌹', '🌸', '🌺', '🌷', '✨', '💖', '💝', '❤'];

interface RosePetalsProps {
  burst?: boolean;
}

// Internal extended particle type for physics
interface TurboParticle extends Particle {
  vx: number;
  vy: number;
  friction: number;
  gravity: number;
  spin: number;
}

const RosePetals: React.FC<RosePetalsProps> = ({ burst }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<TurboParticle[]>([]);
  const requestRef = useRef<number>();

  const createParticle = (width: number, height: number, isInitialBurst = false): TurboParticle => {
    const angle = Math.random() * Math.PI * 2;
    // Dramatically increased speed for a high-impact explosion
    const speed = isInitialBurst ? Math.random() * 120 + 80 : Math.random() * 4 + 2;
    
    return {
      id: Math.random(),
      x: isInitialBurst ? width / 2 : Math.random() * width,
      y: isInitialBurst ? height / 2 : height + 50,
      size: Math.random() * 40 + 20,
      rotation: Math.random() * 360,
      vx: isInitialBurst ? Math.cos(angle) * speed : (Math.random() - 0.5) * 4,
      vy: isInitialBurst ? Math.sin(angle) * speed : -speed,
      speedY: 0, 
      speedX: 0, 
      rotationSpeed: 0,
      spin: isInitialBurst ? Math.random() * 60 - 30 : Math.random() * 15 - 7.5,
      // Very low friction for the burst to ensure they cross the screen quickly
      friction: isInitialBurst ? 0.99 : 0.995,
      gravity: isInitialBurst ? 0.6 : 0.01,
      opacity: 1,
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
    };
  };

  const animate = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.clearRect(0, 0, width, height);

    // Continuous floating particles
    if (particles.current.length < 40) {
      particles.current.push(createParticle(width, height, false));
    }

    particles.current.forEach((p, index) => {
      p.vx *= p.friction;
      p.vy *= p.friction;
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.spin;
      
      // Snappy opacity decay for energy
      p.opacity -= 0.015;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.opacity);
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.font = `${p.size}px serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(p.emoji, 0, 0);
      ctx.restore();

      if (p.opacity <= 0 || p.y > height + 400 || p.x < -400 || p.x > width + 400) {
        if (particles.current.length < 50) {
          particles.current[index] = createParticle(width, height, false);
        } else {
          particles.current.splice(index, 1);
        }
      }
    });

    requestRef.current = requestAnimationFrame(() => animate(ctx, width, height));
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    if (burst) {
      particles.current = [];
      // High particle density for maximum visual impact
      for (let i = 0; i < 400; i++) {
        particles.current.push(createParticle(canvas.width, canvas.height, true));
      }
    }

    animate(ctx, canvas.width, canvas.height);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [burst]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50"
    />
  );
};

export default RosePetals;
