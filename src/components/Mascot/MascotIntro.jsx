import React, { useEffect } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { Mascot } from './Mascot';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const MascotIntro = () => {
  const { nextChapter, setMascotEmotion } = useExperience();
  const { playSparkle, playPop } = useSoundEffects();

  useEffect(() => {
    setMascotEmotion('surprised');
    const timer = setTimeout(() => {
      setMascotEmotion('happy');
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const handleNext = () => {
    playSparkle();
    nextChapter();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-md mx-auto text-center">
      <GlassCard glow className="w-full py-8 px-6 md:p-10 flex flex-col items-center">
        <Mascot size="lg" className="mb-4" />

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-semibold border border-pink-400/30 mb-3">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>Interface Reaction</span>
        </div>

        <h2 className="text-2xl font-serif font-bold text-white mb-2">
          "Wait... are we actually doing this?" 👀
        </h2>

        <p className="text-xs md:text-sm text-pink-200/80 mb-6">
          "Okay... let me show you a few special moments."
        </p>

        <RomanticButton onClick={handleNext} fullWidth size="lg" icon={ArrowRight}>
          View Micro-Moments ❤️
        </RomanticButton>
      </GlassCard>
    </div>
  );
};
