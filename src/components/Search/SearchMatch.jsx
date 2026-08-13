import React, { useState, useEffect } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { romanticConfig } from '../../data/config';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { Search, Sparkles, Heart, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const SearchMatch = () => {
  const { nextChapter, setMascotEmotion } = useExperience();
  const { playPop, playVictory, playSparkle } = useSoundEffects();

  const [progress, setProgress] = useState(0);
  const [subtextIndex, setSubtextIndex] = useState(0);
  const [isDone, setIsDone] = useState(false);

  const subtexts = [
    "Checking smiles...",
    "Checking memories...",
    "Checking butterflies...",
    "Checking heart rate...",
    "This is taking longer than expected...",
    "Reason: Too much cuteness 😂"
  ];

  useEffect(() => {
    setMascotEmotion('curious');
    let p = 0;
    const interval = setInterval(() => {
      p += 17;
      if (p <= 100) {
        setProgress(p);
        setSubtextIndex((prev) => Math.min(prev + 1, subtexts.length - 1));
        playPop();
      } else {
        clearInterval(interval);
        setIsDone(true);
        playVictory();
        setMascotEmotion('excited');
      }
    }, 450);

    return () => clearInterval(interval);
  }, []);

  const handleNext = () => {
    playSparkle();
    nextChapter();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-lg mx-auto text-center">
      <GlassCard glow className="w-full py-8 px-6 md:p-10 flex flex-col items-center">
        <div className="relative mb-6">
          <div className="w-20 h-20 rounded-full bg-pink-500/10 border border-pink-500/30 flex items-center justify-center relative">
            <Search className="w-8 h-8 text-pink-400 animate-pulse" />
          </div>
          <Heart className="w-4 h-4 text-pink-400 absolute -top-1 -right-1 animate-bounce" />
        </div>

        <h2 className="text-xl md:text-2xl font-serif font-bold text-white mb-2">
          {isDone ? "MATCH FOUND ❤️" : "Searching..."}
        </h2>

        <p className="text-xs font-mono text-pink-300 mb-6">
          {isDone ? "Yep. This is the one." : subtexts[subtextIndex]}
        </p>

        {/* Progress bar */}
        <div className="w-full space-y-2 mb-6">
          <div className="flex justify-between text-xs font-mono text-pink-300">
            <span>{isDone ? "STATUS: 100% MATCH" : "SCANNING..."}</span>
            <span>{progress}%</span>
          </div>
          <div className="h-2.5 w-full bg-black/40 rounded-full p-0.5 border border-pink-500/20 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-pink-600 via-rose-400 to-pink-300 rounded-full shadow-glow-pink"
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {isDone && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="w-full">
            <RomanticButton onClick={handleNext} fullWidth size="lg" icon={ArrowRight}>
              Continue to Story ❤️
            </RomanticButton>
          </motion.div>
        )}
      </GlassCard>
    </div>
  );
};
