import React, { useState, useEffect } from 'react';
import { useExperience } from '../context/ExperienceContext';
import { content } from '../data/content';
import { GlassCard } from './ui/GlassCard';
import { RomanticButton } from './ui/RomanticButton';
import { Heart, Search, Sparkles, UserCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export const SearchAnimation = () => {
  const { nextStep } = useExperience();
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  const steps = [0, 17, 34, 58, 76, 91, 100];

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < steps.length) {
        setProgress(steps[index]);
        index++;
      } else {
        clearInterval(interval);
        setIsDone(true);
      }
    }, 450);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-lg mx-auto text-center">
      <GlassCard glow className="w-full flex flex-col items-center py-8 px-6 md:p-10">
        {/* Animated Search Glow Icon */}
        <div className="relative mb-6">
          <div className="w-24 h-24 rounded-full bg-pink-500/10 border border-pink-500/30 flex items-center justify-center relative">
            {/* Spinning gradient ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
              className="absolute inset-0 rounded-full border-2 border-transparent border-t-pink-500 border-r-rose-400"
            />
            {isDone ? (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200 }}
              >
                <UserCheck className="w-10 h-10 text-pink-400" />
              </motion.div>
            ) : (
              <Search className="w-10 h-10 text-pink-300 animate-pulse" />
            )}
          </div>
          <Heart className="w-5 h-5 text-pink-400 absolute -top-1 -right-1 animate-bounce" />
        </div>

        {/* Dynamic Titles */}
        <h2 className="text-xl md:text-2xl font-serif font-bold text-white mb-2">
          {isDone ? "FOUND HER ❤️" : "Searching for the most special person..."}
        </h2>
        <p className="text-xs md:text-sm text-pink-200/70 mb-6">
          {isDone
            ? `Query finished. 1 match returned for: ${content.herName}`
            : "Scanning global network for unmatched kindness..."}
        </p>

        {/* Progress Bar Container */}
        <div className="w-full space-y-2 mb-6">
          <div className="flex justify-between text-xs font-mono text-pink-300">
            <span>{isDone ? "STATUS: COMPLETE" : "SCANNING..."}</span>
            <span>{progress}%</span>
          </div>
          <div className="h-3 w-full bg-black/40 rounded-full p-0.5 border border-pink-500/20 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-pink-600 via-rose-400 to-pink-300 rounded-full shadow-glow-pink"
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut', duration: 0.3 }}
            />
          </div>
        </div>

        {/* Result Match Box */}
        {isDone && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full p-4 rounded-2xl bg-white/5 border border-pink-400/30 flex items-center justify-between mb-6"
          >
            <div className="flex items-center gap-3 text-left">
              <div className="w-10 h-10 rounded-full bg-pink-500/20 flex items-center justify-center text-pink-300">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-pink-300/80">Result: 1 Found</p>
                <p className="text-sm font-semibold text-white">{content.herName}</p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-pink-500/30 text-pink-200 text-xs font-mono border border-pink-400/40">
              100% Match
            </span>
          </motion.div>
        )}

        {/* Action Button */}
        {isDone && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full"
          >
            <RomanticButton onClick={nextStep} fullWidth size="lg" icon={Heart}>
              Reveal Match Details ❤️
            </RomanticButton>
          </motion.div>
        )}
      </GlassCard>
    </div>
  );
};
