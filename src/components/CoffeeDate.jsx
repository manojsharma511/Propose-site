import React, { useState } from 'react';
import { useExperience } from '../context/ExperienceContext';
import { GlassCard } from './ui/GlassCard';
import { RomanticButton } from './ui/RomanticButton';
import { Coffee, Heart, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const CoffeeDate = () => {
  const { nextStep } = useExperience();
  const [clicked, setClicked] = useState(false);
  const [hearts, setHearts] = useState([]);

  const handleChoice = () => {
    setClicked(true);
    // Create popping hearts effect
    const newHearts = Array.from({ length: 8 }).map((_, i) => ({
      id: i,
      x: (Math.random() - 0.5) * 160,
      y: (Math.random() - 0.5) * 160,
      scale: Math.random() * 0.8 + 0.6
    }));
    setHearts(newHearts);

    setTimeout(() => {
      nextStep();
    }, 1200);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-md mx-auto text-center">
      <GlassCard glow className="w-full py-10 px-6 relative overflow-hidden">
        {/* Floating Coffee Icon Container */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
          className="relative inline-block mb-6"
        >
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-amber-600/30 to-pink-500/30 border border-amber-400/40 flex items-center justify-center shadow-glow-pink">
            <Coffee className="w-12 h-12 text-amber-300 animate-pulse" />
          </div>
          <Sparkles className="w-6 h-6 text-pink-400 absolute -top-1 -right-1 animate-spin" />
        </motion.div>

        {/* Popping Hearts Overlay */}
        <AnimatePresence>
          {hearts.map((h) => (
            <motion.div
              key={h.id}
              initial={{ opacity: 1, scale: 0, x: 0, y: 0 }}
              animate={{ opacity: 0, scale: h.scale, x: h.x, y: h.y }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-pink-400 pointer-events-none"
            >
              <Heart className="w-8 h-8 fill-pink-500" />
            </motion.div>
          ))}
        </AnimatePresence>

        <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-2">
          Coffee Date? ☕❤️
        </h2>

        <p className="text-sm md:text-base text-pink-200/80 mb-8 leading-relaxed">
          I'd love to take you out for your favorite coffee and spend an unforgettable afternoon together.
        </p>

        {/* Playful Dual Yes Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center">
          <RomanticButton
            onClick={handleChoice}
            disabled={clicked}
            fullWidth
            size="lg"
            icon={Coffee}
          >
            YES ☕❤️
          </RomanticButton>

          <RomanticButton
            onClick={handleChoice}
            disabled={clicked}
            variant="secondary"
            fullWidth
            size="lg"
            icon={Heart}
          >
            OF COURSE ❤️
          </RomanticButton>
        </div>

        {clicked && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 text-sm font-semibold text-pink-300"
          >
            It's a date! Can't wait ☕✨
          </motion.p>
        )}
      </GlassCard>
    </div>
  );
};
