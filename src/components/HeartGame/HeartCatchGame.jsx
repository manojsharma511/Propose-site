import React, { useState } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { Mascot } from '../Mascot/Mascot';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { Heart, Sparkles, ArrowRight, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const HeartCatchGame = () => {
  const { nextChapter, setMascotEmotion } = useExperience();
  const { playPop, playVictory, playSparkle } = useSoundEffects();

  const [caught, setCaught] = useState(0);
  const totalToCatch = 2;

  const handleCatch = () => {
    const nextVal = caught + 1;
    setCaught(nextVal);
    playPop();
    if (nextVal >= totalToCatch) {
      playVictory();
      setMascotEmotion('excited');
    } else {
      setMascotEmotion('happy');
    }
  };

  const handleNext = () => {
    playSparkle();
    nextChapter();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-md mx-auto text-center">
      <GlassCard glow className="w-full py-8 px-6 md:p-10 relative overflow-hidden">
        <Mascot size="sm" className="mb-2" />

        <h2 className="text-xl md:text-2xl font-serif font-bold text-white mb-1">
          Heart Catch Mini-Game 🎮
        </h2>

        <p className="text-xs text-pink-200/80 mb-6">
          {caught < totalToCatch
            ? `Catch ${totalToCatch - caught} floating heart(s) to continue!`
            : "You caught both hearts! Perfect match! ❤️"}
        </p>

        {/* Play Area */}
        <div className="w-full h-52 rounded-2xl bg-black/40 border border-pink-500/20 relative overflow-hidden mb-6 flex items-center justify-center">
          {caught < totalToCatch ? (
            <motion.button
              key={caught}
              initial={{ scale: 0 }}
              animate={{
                scale: 1,
                x: [0, 80, -80, 0],
                y: [0, -60, 40, 0]
              }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              onClick={handleCatch}
              className="p-3 rounded-full bg-pink-500 text-white shadow-glow-pink border border-white/30 cursor-pointer absolute"
            >
              <Heart className="w-8 h-8 fill-white animate-pulse" />
            </motion.button>
          ) : (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="flex flex-col items-center text-pink-300"
            >
              <Trophy className="w-12 h-12 text-amber-300 animate-bounce mb-2" />
              <span className="text-sm font-bold text-white font-serif">Hearts Captured!</span>
            </motion.div>
          )}
        </div>

        {/* Action Button */}
        {caught >= totalToCatch && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <RomanticButton onClick={handleNext} fullWidth size="lg" icon={ArrowRight}>
              Continue to Voice Experience 🎙️
            </RomanticButton>
          </motion.div>
        )}
      </GlassCard>
    </div>
  );
};
