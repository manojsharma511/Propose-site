import React, { useState } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { memories } from '../../data/memories';
import { Mascot } from '../Mascot/Mascot';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { Lock, Unlock, Key, Sparkles, ArrowRight, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const MemoryUnlock = () => {
  const { nextChapter, setMascotEmotion } = useExperience();
  const { playUnlock, playPop, playSparkle } = useSoundEffects();

  const [taps, setTaps] = useState(0);
  const [unlocked, setUnlocked] = useState(false);

  const memory = memories[0] || {
    title: "First Unforgettable Moment",
    date: "Memory 01",
    location: "Our Favorite Spot",
    description: "The moment that quietly changed everything and brought us here."
  };

  const handleLockTap = () => {
    if (unlocked) return;
    const nextCount = taps + 1;
    setTaps(nextCount);
    playPop();
    if (nextCount >= 3) {
      setUnlocked(true);
      playUnlock();
      setMascotEmotion('excited');
    }
  };

  const handleNext = () => {
    playSparkle();
    nextChapter();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-md mx-auto text-center">
      <GlassCard glow className="w-full py-8 px-6 md:p-10 relative overflow-hidden">
        <Mascot size="sm" className="mb-4" />

        {!unlocked ? (
          <div className="flex flex-col items-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-semibold border border-pink-400/30 mb-4">
              <Key className="w-3.5 h-3.5 text-pink-400" />
              <span>Locked Vault #01</span>
            </div>

            <h2 className="text-2xl font-serif font-bold text-white mb-2">
              There's something hidden here...
            </h2>

            <p className="text-xs text-pink-200/80 mb-6">
              Tap the lock 3 times to break the magic seal!
            </p>

            {/* Interactive Lock Button */}
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={handleLockTap}
              className="w-24 h-24 rounded-full bg-gradient-to-tr from-pink-600 to-rose-400 p-1 mb-6 shadow-glow-pink flex items-center justify-center cursor-pointer"
            >
              <div className="w-full h-full rounded-full bg-slate-950 flex flex-col items-center justify-center border-2 border-white/20">
                <Lock className="w-8 h-8 text-pink-400 animate-pulse" />
                <span className="text-[10px] font-mono text-pink-300 mt-1">{taps} / 3</span>
              </div>
            </motion.button>
          </div>
        ) : (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center"
            >
              <div className="w-12 h-12 rounded-full bg-pink-500/20 text-pink-300 flex items-center justify-center mb-3">
                <Unlock className="w-6 h-6 text-pink-400" />
              </div>

              <span className="px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 font-mono text-xs mb-2">
                MEMORY UNLOCKED ❤️
              </span>

              <h3 className="text-xl font-serif font-bold text-white mb-1">
                {memory.title}
              </h3>

              <div className="flex items-center gap-1 text-xs text-pink-300/80 mb-4">
                <MapPin className="w-3.5 h-3.5 text-pink-400" />
                <span>{memory.location}</span>
              </div>

              <p className="text-xs md:text-sm text-pink-100/90 leading-relaxed font-sans mb-6 italic">
                "{memory.description}"
              </p>

              <RomanticButton onClick={handleNext} fullWidth size="lg" icon={ArrowRight}>
                Play Heart Catch Game 🎮
              </RomanticButton>
            </motion.div>
          </AnimatePresence>
        )}
      </GlassCard>
    </div>
  );
};
