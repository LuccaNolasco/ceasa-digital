import React from 'react';
import { motion } from 'framer-motion';

interface LeafProps {
  delay: number;
  duration: number;
  x: number;
  size: number;
  rotation: number;
  opacity: number;
}

const Leaf: React.FC<LeafProps> = ({ delay, duration, x, size, rotation, opacity }) => {
  return (
    <motion.div
      className="absolute pointer-events-none"
      initial={{ 
        y: -100, 
        x: x,
        rotate: rotation,
        opacity: 0
      }}
      animate={{ 
        y: window.innerHeight + 100, 
        x: x + (Math.random() - 0.5) * 200,
        rotate: rotation + 360,
        opacity: [0, opacity, opacity, 0]
      }}
      transition={{
        duration: duration,
        delay: delay,
        repeat: Infinity,
        ease: "linear"
      }}
      style={{
        left: `${x}%`,
        zIndex: 0
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Folha estilizada */}
        <path
          d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22L6.66 19.7C7.14 19.87 7.64 20 8 20C19 20 22 3 22 3C21 5 14 5.25 9 6.25C4 7.25 2 11.5 2 15.5C2 15.5 2 20.5 3.5 20.5C5 20.5 5.5 19 5.5 17C5.5 15 7 14 8.5 15C10 16 11 17 17 8Z"
          fill="currentColor"
        />
      </svg>
    </motion.div>
  );
};

const FloatingLeaves: React.FC = () => {
  // Gerar folhas com propriedades aleatórias
  const leaves = Array.from({ length: 35 }, (_, i) => ({
    id: i,
    delay: Math.random() * 15, // Delay entre 0-15 segundos
    duration: 12 + Math.random() * 18, // Duração entre 12-30 segundos
    x: -10 + Math.random() * 120, // Posição X entre -10% e 110% (mais espalhado)
    size: 12 + Math.random() * 28, // Tamanho entre 12-40px
    rotation: Math.random() * 360, // Rotação inicial aleatória
    opacity: 0.08 + Math.random() * 0.25 // Opacidade entre 0.08-0.33
  }));

  const leafColors = [
    'text-orange-400',
    'text-yellow-500', 
    'text-amber-400',
    'text-orange-500',
    'text-red-400',
    'text-yellow-600',
    'text-amber-500',
    'text-orange-600',
    'text-green-600',
    'text-emerald-600'
  ];

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
      {leaves.map((leaf, index) => (
        <div key={leaf.id} className={leafColors[index % leafColors.length]}>
          <Leaf
            delay={leaf.delay}
            duration={leaf.duration}
            x={leaf.x}
            size={leaf.size}
            rotation={leaf.rotation}
            opacity={leaf.opacity}
          />
        </div>
      ))}
      
      {/* Adicionar mais folhas para um efeito mais denso */}
      {Array.from({ length: 30 }, (_, i) => {
        const leaf = {
          delay: 3 + Math.random() * 12,
          duration: 10 + Math.random() * 15,
          x: -15 + Math.random() * 130, // Distribuição mais espalhada
          size: 8 + Math.random() * 24,
          rotation: Math.random() * 360,
          opacity: 0.03 + Math.random() * 0.15
        };
        
        return (
          <div key={`extra-${i}`} className={leafColors[i % leafColors.length]}>
            <Leaf
              delay={leaf.delay}
              duration={leaf.duration}
              x={leaf.x}
              size={leaf.size}
              rotation={leaf.rotation}
              opacity={leaf.opacity}
            />
          </div>
        );
      })}

      {/* Terceira camada - folhas bem sutis para ambiente mais natural */}
      {Array.from({ length: 25 }, (_, i) => {
        const leaf = {
          delay: Math.random() * 20,
          duration: 8 + Math.random() * 12,
          x: -20 + Math.random() * 140, // Distribuição ainda mais espalhada
          size: 6 + Math.random() * 16,
          rotation: Math.random() * 360,
          opacity: 0.02 + Math.random() * 0.08
        };
        
        return (
          <div key={`subtle-${i}`} className={leafColors[i % leafColors.length]}>
            <Leaf
              delay={leaf.delay}
              duration={leaf.duration}
              x={leaf.x}
              size={leaf.size}
              rotation={leaf.rotation}
              opacity={leaf.opacity}
            />
          </div>
        );
      })}
    </div>
  );
};

export default FloatingLeaves;
