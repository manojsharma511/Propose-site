import React, { useState } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { Mascot } from '../Mascot/Mascot';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { Heart, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CARDS = [
  "Woh pehli baat... jo kisi wajah se yaad rehti hai.",
  "Woh hassi... bina kisi reason ke bhi.",
  "Woh baat khatam hi nahi hoti thi...",
  "Woh silence bhi uncomfortable nahi tha."
];

export const MicroCards = () => {
  const { nextChapter, setMascotEmotion } = useExperience();
  const { playPop, playSparkle } = useSoundEffects();
  const [cardIdx, setCardIdx] = useState(0);

  const handleNext = () => {
    playPop();
    if (cardIdx < CARDS.length - 1) {
      setCardIdx(i => i + 1);
      setMascotEmotion('happy');
    } else {
      playSparkle();
      nextChapter();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-md mx-auto text-center">
      <GlassCard glow className="w-full py-10">
        <Mascot size="sm" emotion="happy" className="mb-4" />
        <p className="text-[10px] font-mono text-pink-300 uppercase tracking-widest mb-2">
          Moment {cardIdx + 1} / {CARDS.length}
        </p>

        <div className="min-h-[100px] flex items-center justify-center mb-8">
          <AnimatePresence mode="wait">
            <motion.h3
              key={cardIdx}
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="text-xl md:text-2xl font-serif font-bold text-white text-glow leading-relaxed"
            >
              "{CARDS[cardIdx]}"
            </motion.h3>
          </AnimatePresence>
        </div>

        <RomanticButton onClick={handleNext} fullWidth size="lg" icon={ChevronRight}>
          {cardIdx < CARDS.length - 1 ? 'Aur ek...' : 'Aage chalo ❤️'}
        </RomanticButton>
      </GlassCard>
    </div>
  );
};
