import React, { useState, useEffect, useRef } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { romanticConfig } from '../../data/config';
import { Mascot } from '../Mascot/Mascot';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { PlayfulNoButton } from './PlayfulNoButton';
import { ProposalCounter } from '../ProposalCounter/ProposalCounter';
import { Heart, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export const GrandProposal = () => {
  const { nextChapter, setMascotEmotion, setProposalAnswer, triggerReaction, noClickCount, handleNoClick, yesEarly } = useExperience();
  const { playHeartbeat, playVictory } = useSoundEffects();
  const [beatIdx, setBeatIdx] = useState(0);
  const [maybeShown, setMaybeShown] = useState(false);
  const [launched, setLaunched] = useState(false);

  const beats = [
    "Ek baar aur...",
    "Is baar koi joke nahi.",
    "Koi animation nahi.",
    "Bas dil ki baat.",
    "Main tumhe choose karta hoon.",
    "Aaj bhi. Kal bhi.",
    "Aur har baar."
  ];

  useEffect(() => {
    setMascotEmotion('dramatic');
    if (beatIdx < beats.length - 1 && !launched) {
      const t = setTimeout(() => setBeatIdx(i => i + 1), beatIdx === 0 ? 1800 : 2200);
      return () => clearTimeout(t);
    }
    if (beatIdx === beats.length - 1) setLaunched(true);
  }, [beatIdx]);

  const handleYes = () => {
    triggerReaction('celebrate');
    setProposalAnswer('YES');
    setMascotEmotion('excited');
    playVictory();
    // Big celebratory confetti
    const end = Date.now() + 3000;
    const frame = () => {
      confetti({ particleCount: 4, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#FF6596','#FFD700','#FF4F81','#fff'] });
      confetti({ particleCount: 4, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#FF6596','#FFD700','#FF4F81','#fff'] });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
    setTimeout(() => nextChapter(), 3500);
  };

  const handleMaybe = () => {
    setMaybeShown(true);
    setMascotEmotion('shy');
    triggerReaction('sad');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-lg mx-auto text-center">
      <GlassCard glow className="w-full py-10 md:py-14 px-6 md:px-10">
        <div className="mb-4"><ProposalCounter /></div>

        <AnimatePresence mode="wait">
          {!launched ? (
            <motion.div key="buildup" className="space-y-3 min-h-[100px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={beatIdx}
                  initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -12 }}
                  className="text-lg md:text-xl font-serif italic text-pink-100"
                >
                  {beats[beatIdx]}
                </motion.p>
              </AnimatePresence>
            </motion.div>
          ) : !maybeShown ? (
            <motion.div key="proposal" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
              <motion.div
                animate={{ scale: [1, 1.12, 1] }}
                transition={{ repeat: Infinity, duration: 1.8 }}
                className="w-24 h-24 rounded-full bg-gradient-to-tr from-pink-600 to-rose-400 flex items-center justify-center mx-auto shadow-glow-lg"
              >
                <Heart className="w-12 h-12 text-white fill-white" />
              </motion.div>

              <h1 className="text-4xl md:text-5xl font-serif font-bold text-white text-glow leading-tight">
                {romanticConfig.proposal.question}
              </h1>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <motion.button
                  onClick={handleYes}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-4 rounded-full bg-gradient-to-r from-pink-600 to-rose-500 text-white text-xl font-bold shadow-glow-pink flex items-center gap-2"
                >
                  <Heart className="w-5 h-5 fill-white" />
                  {romanticConfig.proposal.yesText}
                </motion.button>
                <PlayfulNoButton onNoClick={handleMaybe} allowDodge={true} />
              </div>
            </motion.div>
          ) : (
            <motion.div key="maybe" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <Mascot size="sm" emotion="shy" />
              <h3 className="text-2xl font-serif font-bold text-white">Theek hai... ❤️</h3>
              <p className="text-sm text-pink-200/80 italic">"Main wait kar sakta hoon. Mascot bhi. Bas ek baat... humari story abhi khatam nahi hui. 😂"</p>
              <RomanticButton onClick={() => setMaybeShown(false)} fullWidth icon={RefreshCw}>
                Phir se poochun? ❤️
              </RomanticButton>
            </motion.div>
          )}
        </AnimatePresence>
      </GlassCard>
    </div>
  );
};
