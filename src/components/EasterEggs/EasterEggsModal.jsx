import React, { useState } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { easterEggs } from '../../data/easterEggs';
import { Mascot } from '../Mascot/Mascot';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { Sparkles, Star, Heart, Lock, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const EasterEggsModal = () => {
  const { nextChapter, setMascotEmotion } = useExperience();
  const { playPop, playSparkle, playVictory } = useSoundEffects();

  const [activeEgg, setActiveEgg] = useState(null);

  const triggerEgg = (key, msg) => {
    setActiveEgg(msg);
    playPop();
    setMascotEmotion('surprised');
  };

  const handleNext = () => {
    playSparkle();
    nextChapter();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-md mx-auto text-center">
      <GlassCard glow className="w-full py-8 px-6 md:p-10 relative overflow-hidden">
        <Mascot size="sm" className="mb-2" />

        <h2 className="text-2xl font-serif font-bold text-white mb-2">
          Hidden Easter Eggs 🕵️‍♂️
        </h2>

        <p className="text-xs text-pink-200/80 mb-6">
          Tap any secret node below to unlock hidden messages!
        </p>

        {/* Interactive Nodes */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => triggerEgg('logo', easterEggs.logo7Taps)}
            className="p-3 rounded-2xl bg-white/5 border border-pink-500/20 text-xs font-mono text-pink-200 flex items-center justify-center gap-2"
          >
            <span>7-Tap Logo</span>
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => triggerEgg('star', easterEggs.tinyStarClick)}
            className="p-3 rounded-2xl bg-white/5 border border-pink-500/20 text-xs font-mono text-pink-200 flex items-center justify-center gap-2"
          >
            <span>Tiny Star</span>
            <Star className="w-3.5 h-3.5 text-pink-400 fill-pink-400" />
          </motion.button>
        </div>

        {/* Message Reveal */}
        {activeEgg && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-2xl bg-pink-500/20 border border-pink-400/30 text-xs text-pink-200 font-mono mb-6"
          >
            "{activeEgg}"
          </motion.div>
        )}

        <RomanticButton onClick={handleNext} fullWidth size="lg" icon={ArrowRight}>
          Final Chapter ❤️
        </RomanticButton>
      </GlassCard>
    </div>
  );
};
