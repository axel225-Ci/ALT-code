import React from 'react';
import { motion } from 'motion/react';

interface AnimatedHeroCharactersProps {
  text: string;
  baseDelay?: number;
  charStagger?: number;
  highlightPeriod?: boolean;
  hoverColor?: string;
  className?: string;
}

const letterVariants = {
  hidden: {
    opacity: 0,
    y: '70%',
    rotateX: -35,
    filter: 'blur(3px)',
  },
  visible: (custom: { delay: number }) => ({
    opacity: 1,
    y: '0%',
    rotateX: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.7,
      delay: custom.delay,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export const AnimatedHeroCharacters: React.FC<AnimatedHeroCharactersProps> = ({
  text,
  baseDelay = 0.1,
  charStagger = 0.02,
  highlightPeriod = false,
  hoverColor,
  className = '',
}) => {
  const words = text.split(' ');
  let charCounter = 0;

  return (
    <span className={`inline-flex flex-wrap items-baseline gap-x-[0.26em] ${className}`}>
      {words.map((word, wordIdx) => {
        const isLastWord = wordIdx === words.length - 1;
        const chars = word.split('');

        return (
          <span
            key={`word-${wordIdx}-${word}`}
            className="inline-flex whitespace-nowrap overflow-visible leading-[0.88]"
          >
            {chars.map((char, charIdx) => {
              const currentCharIndex = charCounter++;
              const charDelay = baseDelay + currentCharIndex * charStagger;
              const isPeriod = char === '.' && isLastWord && charIdx === chars.length - 1;

              if (isPeriod && highlightPeriod) {
                return (
                  <motion.span
                    key={`char-${wordIdx}-${charIdx}-${char}`}
                    className="inline-block text-[#0066ff] will-change-transform select-none cursor-pointer"
                    custom={{ delay: charDelay }}
                    variants={letterVariants}
                    initial="hidden"
                    animate="visible"
                    whileHover={{
                      scale: 1.5,
                      y: -6,
                      transition: { type: 'spring', stiffness: 500, damping: 14 },
                    }}
                  >
                    {char}
                  </motion.span>
                );
              }

              return (
                <motion.span
                  key={`char-${wordIdx}-${charIdx}-${char}`}
                  className={`inline-block will-change-transform select-none transition-colors duration-200 cursor-default ${
                    hoverColor ? `hover:${hoverColor}` : 'hover:text-[#0066ff]'
                  }`}
                  custom={{ delay: charDelay }}
                  variants={letterVariants}
                  initial="hidden"
                  animate="visible"
                  whileHover={{
                    y: -9,
                    scale: 1.08,
                    transition: { type: 'spring', stiffness: 450, damping: 12 },
                  }}
                >
                  {char}
                </motion.span>
              );
            })}
          </span>
        );
      })}
    </span>
  );
};
