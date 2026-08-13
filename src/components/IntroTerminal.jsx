import React, { useState, useEffect } from 'react';
import { useExperience } from '../context/ExperienceContext';
import { content } from '../data/content';
import { GlassCard } from './ui/GlassCard';
import { RomanticButton } from './ui/RomanticButton';
import { Terminal, Heart, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const IntroTerminal = () => {
  const { nextStep } = useExperience();
  const [lineIndex, setLineIndex] = useState(0);
  const [displayedLines, setDisplayedLines] = useState([]);
  const [currentLineText, setCurrentLineText] = useState('');
  const [isCompleted, setIsCompleted] = useState(false);

  const lines = content.terminalLines;

  useEffect(() => {
    if (lineIndex >= lines.length) {
      setIsCompleted(true);
      return;
    }

    const fullLine = lines[lineIndex];
    let charIndex = 0;

    const charInterval = setInterval(() => {
      if (charIndex < fullLine.length) {
        setCurrentLineText(fullLine.substring(0, charIndex + 1));
        charIndex++;
      } else {
        clearInterval(charInterval);
        setTimeout(() => {
          setDisplayedLines((prev) => [...prev, fullLine]);
          setCurrentLineText('');
          setLineIndex((prev) => prev + 1);
        }, 300);
      }
    }, 35);

    return () => clearInterval(charInterval);
  }, [lineIndex, lines]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-xl mx-auto">
      <GlassCard glow className="w-full">
        {/* Terminal Header */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-pink-500/20">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-rose-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="ml-2 text-xs font-mono text-pink-300/60 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-pink-400" />
              love_scanner_v2.0.exe
            </span>
          </div>
          <Heart className="w-4 h-4 text-pink-400 animate-pulse" />
        </div>

        {/* Terminal Screen Output */}
        <div className="font-mono text-xs md:text-sm space-y-2.5 min-h-[220px] max-h-[300px] overflow-y-auto pr-2">
          {displayedLines.map((line, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-start gap-2 text-pink-200/90"
            >
              <span className="text-pink-500 select-none">&gt;</span>
              <span>{line}</span>
            </motion.div>
          ))}

          {!isCompleted && (
            <div className="flex items-start gap-2 text-pink-300 font-semibold">
              <span className="text-pink-500 select-none">&gt;</span>
              <span>{currentLineText}</span>
              <span className="w-2 h-4 bg-pink-400 animate-pulse inline-block" />
            </div>
          )}

          {isCompleted && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', damping: 15 }}
              className="mt-6 p-4 rounded-2xl bg-gradient-to-r from-pink-500/20 via-rose-500/20 to-purple-500/20 border border-pink-400/40 text-center"
            >
              <div className="flex items-center justify-center gap-2 text-pink-300 font-bold text-base md:text-lg mb-1">
                <Sparkles className="w-5 h-5 text-amber-300 animate-spin" />
                <span className="text-glow">Match Identified 100% ❤️</span>
              </div>
              <p className="text-xs text-pink-200/80">Target confirmed: {content.herName}</p>
            </motion.div>
          )}
        </div>

        {/* CTA Button */}
        <AnimatePresence>
          {isCompleted && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-6 pt-4 border-t border-pink-500/20 flex justify-center"
            >
              <RomanticButton
                onClick={nextStep}
                size="lg"
                icon={CheckCircle2}
                fullWidth
              >
                Begin Search Match ❤️
              </RomanticButton>
            </motion.div>
          )}
        </AnimatePresence>
      </GlassCard>
    </div>
  );
};
