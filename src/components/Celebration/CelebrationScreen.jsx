import React, { useEffect } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { ProposalCounter } from '../ProposalCounter/ProposalCounter';
import { Mascot } from '../Mascot/Mascot';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { Sparkles, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';

export const CelebrationScreen = () => {
  const { nextChapter, setMascotEmotion, proposalCount, yesEarly } = useExperience();
  const { playVictory, playSparkle } = useSoundEffects();

  useEffect(() => {
    setMascotEmotion('excited');
    playVictory();
    const end = Date.now() + 4000;
    const frame = () => {
      confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#FF6596','#FFD700','#FF4F81','#fff','#FFD1DC'] });
      confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#FF6596','#FFD700','#FF4F81','#fff','#FFD1DC'] });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  }, []);

  const title = yesEarly ? "YEEEEESSSSSS ❤️" : "FINALLY!!!! 😂❤️";
  const msg = yesEarly
    ? "Mujhe laga thoda aur convince karna padega. 😂"
    : `Worth the wait. ❤️\nProposal attempts: ∞`;

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-lg mx-auto text-center">
      <GlassCard glow className="w-full py-10">
        <div className="mb-4"><ProposalCounter /></div>
        <Mascot size="lg" emotion="excited" className="mb-4" />

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-bold border border-pink-400/30 mb-4">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>MANOJ OFFICIALLY JEET GAYA! 😂</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-serif font-bold text-white text-glow mb-4">{title}</h1>

        <div className="p-4 bg-white/5 border border-pink-500/20 rounded-2xl text-sm font-serif text-pink-100 mb-6 space-y-2 whitespace-pre-line">
          {msg}
        </div>

        {/* Heart rain */}
        <div className="flex justify-center gap-2 text-2xl mb-6 flex-wrap">
          {['❤️','💋','🥰','😍','💕','🎉','✨'].map((e, i) => (
            <motion.span
              key={i}
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 1.2 + i * 0.1, delay: i * 0.15 }}
            >
              {e}
            </motion.span>
          ))}
        </div>

        <RomanticButton onClick={() => { playSparkle(); nextChapter(); }} fullWidth size="lg" icon={ArrowRight}>
          Humari Story Dekhni Hai ❤️
        </RomanticButton>
      </GlassCard>
    </div>
  );
};
