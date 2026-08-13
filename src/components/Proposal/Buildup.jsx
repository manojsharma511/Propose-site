import React, { useState } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { Mascot } from '../Mascot/Mascot';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { Heart, Sparkles, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Buildup = () => {
  const { nextChapter, setMascotEmotion } = useExperience();
  const { playPop, playSparkle } = useSoundEffects();

  const [beat, setBeat] = useState(1);

  const handleNextBeat = () => {
    playPop();
    if (beat < 3) {
      setBeat((prev) => prev + 1);
    } else {
      playSparkle();
      setMascotEmotion('excited');
      nextChapter();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-md mx-auto text-center">
      <GlassCard glow className="w-full py-10 px-6 md:p-12 relative overflow-hidden">
        <Mascot size="sm" className="mb-4" />

        <AnimatePresence mode="wait">
          {beat === 1 && (
            <motion.div key="b1" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}>
              <p className="text-xs font-mono text-pink-300 uppercase tracking-widest mb-2">Beat 01</p>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-6">
                "There's one thing left..."
              </h2>
            </motion.div>
          )}

          {beat === 2 && (
            <motion.div key="b2" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}>
              <p className="text-xs font-mono text-pink-300 uppercase tracking-widest mb-2">Beat 02</p>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-6">
                "Actually... Maybe the most important thing."
              </h2>
            </motion.div>
          )}

          {beat === 3 && (
            <motion.div key="b3" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}>
              <p className="text-xs font-mono text-pink-300 uppercase tracking-widest mb-2">Beat 03</p>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6 text-glow">
                "Here we are."
              </h2>
            </motion.div>
          )}
        </AnimatePresence>

        <RomanticButton onClick={handleNextBeat} fullWidth size="lg" icon={ArrowRight}>
          {beat < 3 ? 'Ready?' : "I'm Ready ❤️"}
        </RomanticButton>
      </GlassCard>
    </div>
  );
};
