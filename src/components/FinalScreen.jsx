import React from 'react';
import { useExperience } from '../context/ExperienceContext';
import { content } from '../data/content';
import { GlassCard } from './ui/GlassCard';
import { RomanticButton } from './ui/RomanticButton';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const FinalScreen = () => {
  const { resetExperience } = useExperience();

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-md mx-auto text-center">
      <GlassCard glow className="w-full py-12 px-6 md:p-12 relative overflow-hidden">
        {/* Pulsing heart logo */}
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="w-20 h-20 rounded-full bg-gradient-to-tr from-pink-600 to-rose-400 p-1 mx-auto mb-6 shadow-glow-lg"
        >
          <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center border border-white/20">
            <Heart className="w-10 h-10 text-pink-400 fill-pink-500" />
          </div>
        </motion.div>

        {/* Quotes */}
        <div className="space-y-3 mb-8">
          <p className="text-sm font-serif italic text-pink-200/80">
            "{content.finalQuoteStart}"
          </p>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white leading-tight text-glow">
            {content.finalQuoteEnd}
          </h2>

          <div className="pt-2 text-lg font-serif font-semibold text-pink-300">
            {content.herName} <span className="text-pink-500">×</span> {content.myName}
          </div>
        </div>

        {/* Forever Loading Indicator */}
        <div className="p-4 rounded-2xl bg-white/5 border border-pink-500/20 flex items-center justify-center gap-3 mb-8">
          <Sparkles className="w-4 h-4 text-pink-400 animate-spin" />
          <span className="text-xs font-mono text-pink-300 tracking-wider">
            Forever loading infinite love...
          </span>
        </div>

        {/* Replay Button */}
        <RomanticButton
          onClick={resetExperience}
          fullWidth
          size="lg"
          icon={RotateCcw}
        >
          Replay Our Story 🔄
        </RomanticButton>
      </GlassCard>
    </div>
  );
};
