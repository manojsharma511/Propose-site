import React, { useEffect } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { Mascot } from '../Mascot/Mascot';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { Heart, Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const SeriousTransition = () => {
  const { nextChapter, setMascotEmotion } = useExperience();
  const { playSparkle, playPop } = useSoundEffects();

  useEffect(() => {
    setMascotEmotion('curious');
    playPop();
  }, []);

  const handleNext = () => {
    playSparkle();
    nextChapter();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-md mx-auto text-center">
      <GlassCard glow className="w-full py-10 px-6 md:p-12 relative overflow-hidden">
        <Mascot size="sm" emotion="curious" className="mb-4" />

        <p className="text-xs font-mono text-pink-300 uppercase tracking-widest mb-2">
          Transition
        </p>

        <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-4">
          "Okay... Ab thoda serious."
        </h2>

        <p className="text-sm font-serif italic text-pink-200/80 mb-8 leading-relaxed">
          "Jokes aside... There's something I actually mean."
        </p>

        <RomanticButton onClick={handleNext} fullWidth size="lg" icon={ArrowRight}>
          Listen Carefully ❤️
        </RomanticButton>
      </GlassCard>
    </div>
  );
};
