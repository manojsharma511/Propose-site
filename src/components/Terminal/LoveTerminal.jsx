import React, { useState, useEffect } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { Terminal, AlertTriangle, CheckCircle2, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const LoveTerminal = () => {
  const { nextChapter, setMascotEmotion } = useExperience();
  const { playClick, playSparkle, playPop } = useSoundEffects();

  const [lines, setLines] = useState([]);
  const [isDone, setIsDone] = useState(false);

  const logs = [
    "Initializing Love.exe...",
    "Searching database for target person...",
    "Checking memories... [████████░░ 82%]",
    "Analyzing smile frequency... [█████████░ 94%]",
    "Confidence score: 100%..."
  ];

  useEffect(() => {
    setMascotEmotion('curious');
    let idx = 0;
    const interval = setInterval(() => {
      if (idx < logs.length) {
        setLines((prev) => [...prev, logs[idx]]);
        playPop();
        idx++;
      } else {
        clearInterval(interval);
        setIsDone(true);
        setMascotEmotion('laughing');
      }
    }, 600);

    return () => clearInterval(interval);
  }, []);

  const handleChoice = (type) => {
    playSparkle();
    if (type === 'funny') {
      setMascotEmotion('surprised');
    } else {
      setMascotEmotion('happy');
    }
    nextChapter();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-lg mx-auto">
      <GlassCard glow className="w-full py-8 px-6 md:p-8">
        {/* Terminal Header */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-pink-500/20">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-rose-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="ml-2 text-xs font-mono text-pink-300/70 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-pink-400" />
              love_os_kernel.sys
            </span>
          </div>
          <Heart className="w-4 h-4 text-pink-400 animate-pulse" />
        </div>

        {/* Output lines */}
        <div className="font-mono text-xs md:text-sm space-y-2 min-h-[160px] text-left">
          {lines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-pink-200/90 flex items-center gap-2"
            >
              <span className="text-pink-500">&gt;</span>
              <span>{line}</span>
            </motion.div>
          ))}
        </div>

        {/* System Message Alert */}
        <AnimatePresence>
          {isDone && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-6 p-4 rounded-2xl bg-gradient-to-r from-pink-500/20 to-rose-500/20 border border-pink-400/40 text-center"
            >
              <div className="flex items-center justify-center gap-2 text-pink-300 font-bold text-sm md:text-base mb-1">
                <AlertTriangle className="w-4 h-4 text-amber-300 animate-bounce" />
                <span>SYSTEM MESSAGE:</span>
              </div>
              <p className="text-xs md:text-sm text-white font-mono font-semibold">
                "Subject appears to be dangerously adorable."
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dual Response Buttons */}
        {isDone && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-6 flex flex-col sm:flex-row gap-3"
          >
            <RomanticButton
              onClick={() => handleChoice('obviously')}
              fullWidth
              size="md"
              icon={CheckCircle2}
            >
              Obviously ❤️
            </RomanticButton>

            <RomanticButton
              onClick={() => handleChoice('funny')}
              variant="secondary"
              fullWidth
              size="md"
            >
              Wait, what? 😂
            </RomanticButton>
          </motion.div>
        )}
      </GlassCard>
    </div>
  );
};
