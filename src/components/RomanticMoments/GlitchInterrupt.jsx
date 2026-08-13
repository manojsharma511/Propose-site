import React, { useEffect } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { Mascot } from '../Mascot/Mascot';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { AlertCircle, Smile, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const GlitchInterrupt = () => {
  const { nextChapter, setMascotEmotion } = useExperience();
  const { playPop, playSparkle } = useSoundEffects();

  useEffect(() => {
    setMascotEmotion('laughing');
    playPop();
  }, []);

  const handleNext = () => {
    playSparkle();
    nextChapter();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-md mx-auto text-center">
      <GlassCard glow className="w-full py-8 px-6 md:p-10 relative overflow-hidden border-rose-500/40">
        <Mascot size="md" className="mb-4" />

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-mono font-bold mb-3 border border-rose-500/30">
          <AlertCircle className="w-3.5 h-3.5" />
          <span>SYSTEM OVERLOAD</span>
        </div>

        <h2 className="text-xl md:text-2xl font-mono font-bold text-white mb-2">
          WAIT. Too much romance detected. 😂
        </h2>

        <p className="text-sm font-serif italic text-pink-300 mb-6">
          "Thoda comedy bhi zaroori hai... Okay, ab asli content!"
        </p>

        <RomanticButton onClick={handleNext} fullWidth size="lg" icon={Smile}>
          Proceed to Comedy 😂
        </RomanticButton>
      </GlassCard>
    </div>
  );
};
