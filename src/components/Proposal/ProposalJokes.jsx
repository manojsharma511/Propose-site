import React, { useState } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { Mascot } from '../Mascot/Mascot';
import { ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const JOKES = [
  "Last proposal.",
  "Okay... REAL last proposal!",
  "FINAL_FINAL_v2 😂",
  "FINAL_FINAL_REAL_v3 😂",
  "Ab pakka last. Sach mein. Promise. 😂"
];

export const ProposalJokes = () => {
  const { nextChapter, setMascotEmotion } = useExperience();
  const { playPop, playSparkle } = useSoundEffects();
  const [jIdx, setJIdx] = useState(0);

  const handleNext = () => {
    playPop();
    if (jIdx < JOKES.length - 1) {
      setJIdx(i => i + 1);
      setMascotEmotion('laughing');
    } else {
      playSparkle();
      nextChapter();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-md mx-auto text-center">
      <GlassCard glow className="w-full py-10">
        <Mascot size="sm" emotion="laughing" className="mb-4" />

        <div className="min-h-[90px] flex items-center justify-center mb-8">
          <AnimatePresence mode="wait">
            <motion.h2
              key={jIdx}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="text-xl md:text-2xl font-mono font-bold text-white text-glow"
            >
              "{JOKES[jIdx]}"
            </motion.h2>
          </AnimatePresence>
        </div>

        <RomanticButton onClick={handleNext} fullWidth size="lg" icon={ArrowRight}>
          {jIdx < JOKES.length - 1 ? 'Aur ek baar 😂' : 'Ab thoda serious 💭'}
        </RomanticButton>
      </GlassCard>
    </div>
  );
};
