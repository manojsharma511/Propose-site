import React, { useState, useEffect } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { Mascot } from '../Mascot/Mascot';
import { Search, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CHECKS = [
  "Smile check...",
  "Vibe check...",
  "Heart check...",
  "Cuteness check...",
  "Drama check... 😂",
];

export const SearchScene = () => {
  const { nextChapter, setMascotEmotion } = useExperience();
  const { playPop, playVictory, playSparkle } = useSoundEffects();
  const [progress, setProgress] = useState(0);
  const [checkIdx, setCheckIdx] = useState(0);
  const [phase, setPhase] = useState('searching'); // searching | hmm | found

  useEffect(() => {
    setMascotEmotion('curious');
    let p = 0;
    let c = 0;
    const iv = setInterval(() => {
      p += 20;
      if (p <= 100) {
        setProgress(p);
        setCheckIdx(c);
        playPop();
        c++;
      } else {
        clearInterval(iv);
        setPhase('hmm');
        setTimeout(() => {
          setPhase('found');
          setMascotEmotion('excited');
          playVictory();
        }, 1200);
      }
    }, 500);
    return () => clearInterval(iv);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-lg mx-auto text-center">
      <GlassCard glow className="w-full">
        <div className="flex flex-col items-center">
          <div className="relative w-20 h-20 mb-5">
            <div className="w-full h-full rounded-full bg-pink-500/10 border border-pink-400/30 flex items-center justify-center">
              <Search className={`w-9 h-9 text-pink-400 ${phase === 'searching' ? 'animate-pulse' : ''}`} />
            </div>
            {phase === 'found' && (
              <motion.div
                initial={{ scale: 0 }} animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center text-white text-xs font-bold"
              >✓</motion.div>
            )}
          </div>

          <AnimatePresence mode="wait">
            {phase === 'searching' && (
              <motion.div key="searching" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2 w-full">
                <h2 className="text-2xl font-serif font-bold text-white">Special person search...</h2>
                <p className="text-xs font-mono text-pink-300">{CHECKS[checkIdx] || 'Processing...'}</p>
                <div className="w-full h-2 bg-black/40 rounded-full p-0.5 mt-3 border border-pink-500/20">
                  <motion.div
                    className="h-full bg-gradient-to-r from-pink-600 to-rose-400 rounded-full"
                    animate={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-xs text-pink-300/60 font-mono">{progress}%</p>
              </motion.div>
            )}
            {phase === 'hmm' && (
              <motion.div key="hmm" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-2">
                <h2 className="text-2xl font-serif font-bold text-white">Hmm...</h2>
                <p className="text-sm text-pink-200/80">Result mil gaya.</p>
              </motion.div>
            )}
            {phase === 'found' && (
              <motion.div key="found" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="space-y-4 w-full">
                <div className="text-5xl font-serif font-extrabold text-white text-glow">100% Special ❤️</div>
                <p className="text-sm font-serif italic text-pink-200">Ab Manoj ke paas ek hi kaam bacha hai...</p>
                <div className="text-3xl font-bold text-pink-300 font-mono">PROPOSE. 😂</div>
                <Mascot size="sm" />
                <RomanticButton onClick={() => { playSparkle(); nextChapter(); }} fullWidth size="lg">
                  Aage chalo ❤️
                </RomanticButton>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </GlassCard>
    </div>
  );
};
