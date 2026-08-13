import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { useExperience } from '../context/ExperienceContext';
import { content } from '../data/content';
import { GlassCard } from './ui/GlassCard';
import { RomanticButton } from './ui/RomanticButton';
import { Heart, Sparkles, Trophy, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const Celebration = () => {
  const { nextStep } = useExperience();

  useEffect(() => {
    // Launch Canvas Confetti bursts
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      colors: ['#FF4F81', '#FF8FA8', '#FFD1DC', '#FFD700', '#FFFFFF']
    };

    function fire(particleRatio, opts) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio)
      });
    }

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
    });
    fire(0.2, {
      spread: 60,
    });
    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 45,
    });

    // Secondary burst after 1.5s
    const timer = setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 160,
        origin: { y: 0.6 }
      });
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-lg mx-auto text-center">
      <GlassCard glow className="w-full py-10 px-6 md:p-12 relative overflow-hidden">
        {/* Animated Celebration Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.2, 1] }}
          transition={{ type: 'spring', damping: 10, stiffness: 100 }}
          className="w-28 h-28 rounded-full bg-gradient-to-tr from-pink-600 via-rose-400 to-amber-300 p-1 mx-auto mb-6 shadow-glow-lg"
        >
          <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center border-2 border-white/30">
            <Trophy className="w-14 h-14 text-amber-300 animate-bounce" />
          </div>
        </motion.div>

        {/* Titles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-3 mb-8"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-semibold border border-pink-400/30">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>It's Official!</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-serif font-extrabold text-white text-glow">
            {content.yesResponse.title}
          </h1>

          <p className="text-xl md:text-2xl font-serif font-bold text-pink-300">
            {content.yesResponse.subtitle}
          </p>

          <p className="text-sm text-pink-100/80 leading-relaxed font-sans max-w-sm mx-auto">
            {content.yesResponse.welcometext}
          </p>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <RomanticButton onClick={nextStep} fullWidth size="lg" icon={ArrowRight}>
            Enter Our Story Dashboard ❤️
          </RomanticButton>
        </motion.div>
      </GlassCard>
    </div>
  );
};
