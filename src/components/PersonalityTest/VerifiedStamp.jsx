import React, { useEffect } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { Mascot } from '../Mascot/Mascot';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { ShieldCheck, Lock, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const VerifiedStamp = () => {
  const { nextChapter, setMascotEmotion } = useExperience();
  const { playVictory, playSparkle } = useSoundEffects();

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
      <GlassCard glow className="w-full py-10 px-6 md:p-10 flex flex-col items-center relative overflow-hidden">
        <Mascot size="md" className="mb-4" />

        <h3 className="text-xs font-mono text-pink-300 tracking-widest uppercase mb-1">
          Test Results Complete
        </h3>

        <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-4">
          Official Diagnosis ❤️
        </h2>

        {/* Animated 3D Stamp */}
        <motion.div
          initial={{ scale: 2, opacity: 0, rotate: -15 }}
          animate={{ scale: 1, opacity: 1, rotate: -5 }}
          transition={{ type: 'spring', damping: 10, stiffness: 150 }}
          className="p-4 rounded-2xl bg-gradient-to-r from-pink-600/30 via-rose-500/30 to-amber-500/30 border-2 border-dashed border-pink-400 text-pink-300 shadow-glow-pink mb-6"
        >
          <div className="flex items-center justify-center gap-2 text-lg md:text-xl font-mono font-extrabold uppercase tracking-wider text-glow">
            <ShieldCheck className="w-6 h-6 text-amber-300" />
            <span>VERIFIED ADORABLE ❤️</span>
          </div>
          <p className="text-[11px] font-mono text-pink-200/80 mt-1">
            Certified by Official Science & Love OS
          </p>
        </motion.div>

        <p className="text-xs md:text-sm text-pink-100/90 leading-relaxed font-sans mb-8">
          You passed every verification test with flying colors. Now, a locked memory awaits your touch...
        </p>

        <RomanticButton onClick={handleNext} fullWidth size="lg" icon={Lock}>
          Unlock Memory Box 🔒
        </RomanticButton>
      </GlassCard>
    </div>
  );
};
