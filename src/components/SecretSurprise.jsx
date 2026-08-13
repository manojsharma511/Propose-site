import React, { useState } from 'react';
import { useExperience } from '../context/ExperienceContext';
import { content } from '../data/content';
import { GlassCard } from './ui/GlassCard';
import { RomanticButton } from './ui/RomanticButton';
import { Heart, Lock, Unlock, Sparkles, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const SecretSurprise = () => {
  const { nextStep, secretUnlocked, setSecretUnlocked } = useExperience();
  const [taps, setTaps] = useState(0);

  const handleTap = () => {
    if (secretUnlocked) return;
    const nextCount = taps + 1;
    setTaps(nextCount);
    if (nextCount >= 5) {
      setSecretUnlocked(true);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-md mx-auto text-center">
      <GlassCard glow className="w-full py-8 px-6 md:p-10 relative overflow-hidden">
        {!secretUnlocked ? (
          <div className="flex flex-col items-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-semibold border border-pink-500/30 mb-4">
              <Lock className="w-3.5 h-3.5 text-pink-400" />
              <span>Hidden Easter Egg</span>
            </div>

            <h2 className="text-2xl font-serif font-bold text-white mb-2">
              One last secret... 🔒
            </h2>

            <p className="text-xs md:text-sm text-pink-200/80 mb-6">
              Tap the glowing heart 5 times to unlock the hidden message!
            </p>

            {/* Tap Counter Heart Button */}
            <motion.button
              onClick={handleTap}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-28 h-28 rounded-full bg-gradient-to-tr from-pink-600 via-rose-500 to-purple-600 p-1 mb-6 shadow-glow-pink flex items-center justify-center relative cursor-pointer"
            >
              <div className="w-full h-full rounded-full bg-slate-950 flex flex-col items-center justify-center border-2 border-white/20">
                <Heart className="w-10 h-10 text-pink-400 fill-pink-500 animate-heartbeat" />
                <span className="text-xs font-mono font-bold text-pink-200 mt-1">
                  {taps} / 5
                </span>
              </div>
            </motion.button>

            {/* Progress indicators */}
            <div className="flex gap-2 mb-6">
              {[1, 2, 3, 4, 5].map((step) => (
                <div
                  key={step}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    taps >= step
                      ? 'bg-pink-500 shadow-glow-pink scale-110'
                      : 'bg-white/10 border border-white/20'
                  }`}
                />
              ))}
            </div>
          </div>
        ) : (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', damping: 15 }}
              className="flex flex-col items-center py-4"
            >
              <div className="w-16 h-16 rounded-full bg-pink-500/20 text-pink-300 flex items-center justify-center mb-4 border border-pink-400/40">
                <Unlock className="w-8 h-8 text-pink-400 animate-bounce" />
              </div>

              <span className="px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-mono mb-3">
                SECRET UNLOCKED ✨
              </span>

              <h3 className="text-2xl font-serif font-bold text-white mb-4 leading-snug">
                "{content.secretMessage}"
              </h3>

              <p className="text-xs text-pink-200/70 mb-8 italic">
                (Yes, always. Every single day.)
              </p>

              <RomanticButton onClick={nextStep} fullWidth size="lg" icon={ArrowRight}>
                Final Chapter ❤️
              </RomanticButton>
            </motion.div>
          </AnimatePresence>
        )}
      </GlassCard>
    </div>
  );
};
