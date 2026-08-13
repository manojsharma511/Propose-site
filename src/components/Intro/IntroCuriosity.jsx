import React, { useState, useEffect } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { Eye, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const IntroCuriosity = () => {
  const { nextChapter, setMascotEmotion } = useExperience();
  const { playClick, playSparkle } = useSoundEffects();

  const [stepIndex, setStepIndex] = useState(0);

  const texts = [
    "Wait...",
    "I made something...",
    "for someone...",
    "very special."
  ];

  useEffect(() => {
    setMascotEmotion('curious');
    if (stepIndex < texts.length - 1) {
      const timer = setTimeout(() => {
        setStepIndex((prev) => prev + 1);
      }, 1400);
      return () => clearTimeout(timer);
    }
  }, [stepIndex]);

  const handleProceed = () => {
    playSparkle();
    nextChapter();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-md mx-auto text-center">
      <GlassCard glow className="w-full py-12 px-6 md:p-12 relative overflow-hidden">
        {/* Subtle sparkle header */}
        <div className="flex justify-center mb-6">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-12 h-12 rounded-full bg-pink-500/20 flex items-center justify-center text-pink-400 border border-pink-400/30 shadow-glow-pink"
          >
            <Sparkles className="w-6 h-6" />
          </motion.div>
        </div>

        {/* Text reveals */}
        <div className="min-h-[140px] flex items-center justify-center mb-6">
          <AnimatePresence mode="wait">
            <motion.h2
              key={stepIndex}
              initial={{ opacity: 0, y: 15, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -15, filter: 'blur(6px)' }}
              transition={{ duration: 0.6 }}
              className="text-2xl md:text-3xl font-serif font-bold text-white leading-relaxed text-glow"
            >
              {texts[stepIndex]}
            </motion.h2>
          </AnimatePresence>
        </div>

        {/* Trigger Button */}
        {stepIndex === texts.length - 1 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <RomanticButton onClick={handleProceed} fullWidth size="lg" icon={Eye}>
              Okay... let's see 👀
            </RomanticButton>
          </motion.div>
        )}
      </GlassCard>
    </div>
  );
};
