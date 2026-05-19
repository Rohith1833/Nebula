import React, { useEffect, useState } from 'react';

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

export const StarField: React.FC = () => {
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    // Generate organic star coords
    const count = 120;
    const generated: Star[] = Array.from({ length: count }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      duration: Math.random() * 4 + 3, // seconds to twinkle
      delay: Math.random() * 5,
    }));
    setStars(generated);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0 bg-[#0A0E27]">
      {/* Deep space base radial dark gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0E27] via-[#100B26] to-[#0A0E27]" />
      
      {/* Twinkling Star Entities */}
      {stars.map((star) => (
        <span
          key={star.id}
          className="absolute rounded-full bg-slate-100 animate-twinkle"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDuration: `${star.duration}s`,
            animationDelay: `${star.delay}s`,
            boxShadow: star.size > 1.5 ? '0 0 6px rgba(255, 255, 255, 0.4)' : 'none',
          }}
        />
      ))}
    </div>
  );
};
export default StarField;
