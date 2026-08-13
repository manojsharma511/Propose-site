import React from 'react';
import { useExperience } from '../context/ExperienceContext';
import { GlassCard } from './ui/GlassCard';
import { RomanticButton } from './ui/RomanticButton';
import { Heart, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const SpecialQuestion = () => {
  const { nextStep } = useExperience();

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-md mx-auto text-center">
      <GlassCard glow className="w-full py-12 px-6 md:p-12 relative overflow-hidden">
        {/* Animated glowing heart */}
        <motion.div
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="w-20 h-20 rounded-full bg-pink-500/20 border border-pink-400/40 flex items-center justify-center mx-auto mb-6 shadow-glow-pink"
        >
          <Heart className="w-10 h-10 text-pink-400 fill-pink-500/40" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-3 mb-8"
        >
          <p className="text-sm font-mono text-pink-300 tracking-widest uppercase">
            Okay...
          </p>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-white leading-snug">
            One last question.
          </h2>
          <p className="text-base text-pink-200/80 font-serif italic">
            Are you ready for what comes next?
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <RomanticButton onClick={nextStep} fullWidth size="lg" icon={Sparkles}>
            I'm Ready ❤️
          </RomanticButton>
        </motion.div>
      </GlassCard>
    </div>
  );
};
