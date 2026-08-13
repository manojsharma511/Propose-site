import React, { useState, useEffect } from 'react';
import { useExperience } from '../context/ExperienceContext';
import { useSoundEffects } from '../hooks/useSoundEffects';
import { RomanticButton } from './ui/RomanticButton';
import { Mascot } from './Mascot/Mascot';
import { ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const lines = [
  "Ab thoda ruko.",
  "Jokes baad mein.",
  "Comedy baad mein.",
  "Ek baar dil ki baat karte hain.",
];

export const SeriousTransition = () => {
  const { nextChapter, setMascotEmotion } = useExperience();
  const { playPop, playSparkle } = useSoundEffects();
  const [idx, setIdx] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    setMascotEmotion('dramatic');
    if (idx < lines.length - 1) {
      const t = setTimeout(() => { setIdx(i => i + 1); playPop(); }, 1100);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => setDone(true), 1100);
      return () => clearTimeout(t);
    }
  }, [idx]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-md mx-auto text-center">
      <div className="space-y-6">
        <AnimatePresence mode="wait">
          <motion.p
            key={idx}
            initial={{ opacity: 0, y: 15, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0)' }}
            exit={{ opacity: 0, y: -15 }}
            className="text-2xl md:text-3xl font-serif font-bold text-white"
          >
            {lines[idx]}
          </motion.p>
        </AnimatePresence>

        {done && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <Mascot size="sm" emotion="dramatic" />
            <RomanticButton onClick={() => { playSparkle(); nextChapter(); }} size="lg" fullWidth icon={ArrowRight}>
              Sunne ke liye taiyaar hoon ❤️
            </RomanticButton>
          </motion.div>
        )}
      </div>
    </div>
  );
};
