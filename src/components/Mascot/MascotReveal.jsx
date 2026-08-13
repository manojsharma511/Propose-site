import React, { useEffect } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { romanticConfig } from '../../data/config';
import { Mascot } from './Mascot';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { Sparkles, Heart, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const MascotReveal = () => {
  const { nextChapter, setMascotEmotion } = useExperience();
  const { playSparkle, playVictory } = useSoundEffects();

  useEffect(() => {
    setMascotEmotion('excited');
    playVictory();
  }, []);

  const handleNext = () => {
    playSparkle();
    nextChapter();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-md mx-auto text-center">
      <GlassCard glow className="w-full py-8 px-6 md:p-10 flex flex-col items-center">
        {/* Animated Mascot Character */}
        <div className="mb-4">
          <Mascot size="lg" />
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-semibold border border-pink-400/30 mb-3">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>Match Identified: 100%</span>
        </div>

        <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-2">
          FOUND HER! ❤️
        </h2>

        <p className="text-sm text-pink-200/80 mb-6">
          Meet {romanticConfig.receiver.name || "someone special"} — officially certified as dangerously adorable.
        </p>

        <RomanticButton onClick={handleNext} fullWidth size="lg" icon={ArrowRight}>
          Analyze Personality ✨
        </RomanticButton>
      </GlassCard>
    </div>
  );
};
