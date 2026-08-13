import React, { useState, useEffect } from 'react';
import { useExperience } from '../context/ExperienceContext';
import { content } from '../data/content';
import { GlassCard } from './ui/GlassCard';
import { RomanticButton } from './ui/RomanticButton';
import { HeartHandshake, ArrowRight, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const MessageCard = () => {
  const { nextStep } = useExperience();
  const [lineIndex, setLineIndex] = useState(0);
  const [revealedLines, setRevealedLines] = useState([]);
  const [isDone, setIsDone] = useState(false);

  const lines = content.messageLines;

  useEffect(() => {
    if (lineIndex >= lines.length) {
      setIsDone(true);
      return;
    }

    const timer = setTimeout(() => {
      setRevealedLines((prev) => [...prev, lines[lineIndex]]);
      setLineIndex((prev) => prev + 1);
    }, 1200);

    return () => clearTimeout(timer);
  }, [lineIndex, lines]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-lg mx-auto">
      <GlassCard glow className="w-full py-8 px-6 md:p-10 relative">
        <Quote className="w-10 h-10 text-pink-500/20 absolute top-4 left-4 pointer-events-none" />

        <div className="flex items-center gap-2 mb-6">
          <HeartHandshake className="w-5 h-5 text-pink-400" />
          <span className="text-xs font-semibold tracking-wider text-pink-300 uppercase">
            A Personal Message For You
          </span>
        </div>

        {/* Line by line text container */}
        <div className="space-y-4 min-h-[220px] text-left font-sans leading-relaxed text-pink-100 text-base md:text-lg">
          {revealedLines.map((line, idx) => (
            <motion.p
              key={idx}
              initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className={idx === 0 ? "font-serif font-bold text-xl md:text-2xl text-pink-300" : ""}
            >
              {line}
            </motion.p>
          ))}

          {!isDone && (
            <div className="flex items-center gap-2 text-pink-400 text-xs italic py-2">
              <span className="w-2 h-2 rounded-full bg-pink-400 animate-ping" />
              <span>writing line {lineIndex + 1}...</span>
            </div>
          )}
        </div>

        {/* CTA Button */}
        <AnimatePresence>
          {isDone && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-8 pt-4 border-t border-pink-500/20"
            >
              <RomanticButton onClick={nextStep} fullWidth size="lg" icon={ArrowRight}>
                Next Memories →
              </RomanticButton>
            </motion.div>
          )}
        </AnimatePresence>
      </GlassCard>
    </div>
  );
};
