import React, { useEffect, useRef, useState } from 'react';

interface Particle {
  angle: number;
  radius: number;
  speed: number;
  size: number;
  color: string;
  opacity: number;
  driftX: number;
  driftY: number;
  radialSpeed: number;
}

const COSMIC_COLORS = [
  '#2D1B4E', // Deep purple
  '#7B2D7F', // Nebula magenta
  '#1A4D5C', // Stellar teal
  '#D4AF37', // Supernova gold
  '#6B3FA0', // Aurora violet
];

export const NebulaCharacter: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const particleCount = 750;

    // Set canvas dimensions
    const resizeCanvas = () => {
      canvas.width = 700;
      canvas.height = 700;
    };
    resizeCanvas();

    // Initialize swirling particles
    particles = Array.from({ length: particleCount }).map(() => {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 220 + 40; // Swirling radius
      const speed = (Math.random() * 0.005 + 0.002) * (Math.random() > 0.5 ? 1 : -0.7);
      const size = Math.random() * 2.8 + 0.5;
      const color = COSMIC_COLORS[Math.floor(Math.random() * COSMIC_COLORS.length)];
      return {
        angle,
        radius,
        speed,
        size,
        color,
        opacity: Math.random() * 0.7 + 0.2,
        driftX: Math.random() * 10 - 5,
        driftY: Math.random() * 10 - 5,
        radialSpeed: Math.random() * 0.02 - 0.01,
      };
    });

    let time = 0;

    // Ambient loop
    const render = () => {
      time += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Smooth mouse tracking (lerp)
      const currentMouseX = mouse.x + (mouse.targetX - mouse.x) * 0.05;
      const currentMouseY = mouse.y + (mouse.targetY - mouse.y) * 0.05;
      setMouse((prev) => ({ ...prev, x: currentMouseX, y: currentMouseY }));

      // Shift core slightly to create "eyes turning to cursor" effect
      const centerX = canvas.width / 2 + (currentMouseX * 0.08);
      const centerY = canvas.height / 2 + (currentMouseY * 0.08);

      // 1. Draw warm gold center glowing core (sentient aura)
      const corePulse = Math.sin(time * 0.02) * 8 + 48; // Pulses in sync with breath
      const coreGrad = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, corePulse);
      coreGrad.addColorStop(0, 'rgba(212, 175, 55, 0.45)');
      coreGrad.addColorStop(0.3, 'rgba(123, 45, 127, 0.25)');
      coreGrad.addColorStop(0.7, 'rgba(45, 27, 78, 0.08)');
      coreGrad.addColorStop(1, 'rgba(10, 14, 39, 0)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(centerX, centerY, corePulse, 0, Math.PI * 2);
      ctx.fill();

      // 2. Swirling Nebula Dust Arms (Background glow sweeps)
      ctx.globalCompositeOperation = 'screen';
      
      // Breathing scale multiplier
      const breath = Math.sin(time * 0.012) * 15 + 1.0;

      // Render particle matrix
      particles.forEach((p) => {
        p.angle += p.speed;
        
        // Organic breathing radius adjustment
        const currentRadius = (p.radius + Math.sin(time * 0.008 + p.radius) * 8) * breath;
        
        // Add coordinates
        const x = centerX + Math.cos(p.angle) * currentRadius + Math.sin(time * 0.01 + p.radius) * p.driftX;
        const y = centerY + Math.sin(p.angle) * currentRadius + Math.cos(time * 0.01 + p.radius) * p.driftY;

        // Draw particle dot
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        
        // Soft glowing particle boundaries
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity * (0.85 + Math.sin(time * 0.05 + p.radius) * 0.15);
        ctx.fill();
      });

      ctx.globalAlpha = 1.0;
      ctx.globalCompositeOperation = 'source-over';
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // Mouse movement listener
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      setMouse((prev) => ({ ...prev, targetX: x, targetY: y }));
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, [mouse.x, mouse.y]);

  return (
    <div ref={containerRef} className="relative w-[340px] h-[340px] md:w-[700px] md:h-[700px] flex items-center justify-center select-none cursor-pointer">
      {/* 3D-like reactive canvas */}
      <canvas
        ref={canvasRef}
        className="w-full h-full border border-transparent select-none drop-shadow-[0_0_50px_rgba(123,45,127,0.15)] animate-drift"
      />
    </div>
  );
};
export default NebulaCharacter;
