import React, { useState, useEffect } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { RomanticButton } from '../ui/RomanticButton';
import { motion, AnimatePresence } from 'framer-motion';

export const SecretIntro = () => {
  const { nextChapter, setMascotEmotion } = useExperience();
  const { playPop, playSparkle } = useSoundEffects();
  const [lineIdx, setLineIdx] = useState(0);

  const lines = [
    "Ek second...",
    "Tumhare liye kuch banaya hai.",
    "Thoda weird hai...",
    "Thoda filmy hai...",
    "Aur thoda zyada romantic bhi. 😂❤️",
    { big: true, text: "But trust me..." },
    { big: true, cta: true, text: "Worth it hai. ❤️" }
  ];

  useEffect(() => {
    setMascotEmotion('curious');
    if (lineIdx < lines.length - 1) {
      const t = setTimeout(() => {
        setLineIdx(l => l + 1);
        playPop();
      }, lineIdx === 0 ? 2200 : 2800); // ← was 1200ms, now 2800ms — readable
      return () => clearTimeout(t);
    }
  }, [lineIdx]);

  const currentLine = lines[lineIdx];
  const isLast = lineIdx === lines.length - 1;

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] w-full text-center px-6">
      {/* Floating hearts background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-400/20 text-4xl select-none"
            style={{ left: `${10 + i * 11}%`, top: `${15 + (i % 3) * 25}%` }}
            animate={{ y: [0, -20, 0], opacity: [0.2, 0.5, 0.2] }}
            transition={{ repeat: Infinity, duration: 3 + i * 0.4, delay: i * 0.3 }}
          >
            ❤️
          </motion.div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={lineIdx}
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
          transition={{ duration: 0.7 }}
          className="max-w-md mx-auto"
        >
          {typeof currentLine === 'string' ? (
            <p className="text-xl md:text-2xl text-pink-100 font-serif leading-relaxed">
              {currentLine}
            </p>
          ) : currentLine.cta ? (
            <div className="flex flex-col items-center gap-8">
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-white text-glow">
                {currentLine.text}
              </h1>
              <RomanticButton
                onClick={() => { playSparkle(); nextChapter(); }}
                size="lg"
                fullWidth
              >
                Chalo dekho 👀❤️
              </RomanticButton>
            </div>
          ) : (
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white text-glow">
              {currentLine.text}
            </h2>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
