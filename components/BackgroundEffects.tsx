import React, { useMemo } from 'react';

// A simple tea leaf shape SVG
const TeaLeafIcon: React.FC<{ className?: string, style?: React.CSSProperties }> = ({ className, style }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} style={style}>
    <path d="M12.0002 2.99996C12.0002 2.99996 17.5002 9.49996 17.5002 14.5C17.5002 17.5376 15.0378 20 12.0002 20C8.96264 20 6.5002 17.5376 6.5002 14.5C6.5002 9.49996 12.0002 2.99996 12.0002 2.99996Z" />
    <path d="M12 3V20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="opacity-50"/>
  </svg>
);

export const BackgroundEffects: React.FC = () => {
  // Memoize leaf configuration to prevent re-renders causing jumps
  const leaves = useMemo(() => {
    return [...Array(12)].map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 20}s`, // Stagger start times
      duration: ['animate-leaf-fall-slow', 'animate-leaf-fall-medium', 'animate-leaf-fall-fast'][Math.floor(Math.random() * 3)],
      sway: ['animate-leaf-sway-slow', 'animate-leaf-sway-medium'][Math.floor(Math.random() * 2)],
      size: Math.random() * 12 + 18, // Slightly larger size
      opacity: Math.random() * 0.3 + 0.2, // Increased opacity
      rotation: Math.random() * 360,
    }));
  }, []);

  const steamPuffs = useMemo(() => {
    return [...Array(5)].map((_, i) => ({
      id: i,
      left: `${20 + Math.random() * 60}%`, // Concentrated somewhat in the middle
      delay: `${Math.random() * 5}s`,
      size: 40 + Math.random() * 40,
    }));
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Static Atmospheric Blobs */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-jasmine-500 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2 opacity-5"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-fire-500 rounded-full blur-3xl transform translate-x-1/2 translate-y-1/2 opacity-5"></div>
      
      {/* Falling Tea Leaves */}
      {leaves.map((leaf) => (
        <div
          key={leaf.id}
          className={`absolute -top-10 ${leaf.duration}`}
          style={{
            left: leaf.left,
            animationDelay: leaf.delay,
          }}
        >
          {/* Nested container for sway animation to combine with fall animation */}
          <div className={leaf.sway}>
             <TeaLeafIcon 
                className="text-jasmine-700"
                style={{
                    width: leaf.size,
                    height: leaf.size,
                    opacity: leaf.opacity,
                    transform: `rotate(${leaf.rotation}deg)`
                }}
             />
          </div>
        </div>
      ))}

      {/* Rising Steam/Mist at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-40 flex justify-center items-end opacity-20">
         {steamPuffs.map((puff) => (
             <div 
                key={puff.id}
                className="absolute bg-white rounded-full blur-2xl animate-mist-slow"
                style={{
                    left: puff.left,
                    width: puff.size,
                    height: puff.size,
                    animationDelay: puff.delay,
                    bottom: -30
                }}
             />
         ))}
      </div>
    </div>
  );
};