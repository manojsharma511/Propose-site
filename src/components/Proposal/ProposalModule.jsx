import React, { useState } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { romanticConfig } from '../../data/config';
import { proposalBeats } from '../../data/proposals';
import { Mascot } from '../Mascot/Mascot';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { PlayfulNoButton } from './PlayfulNoButton';
import { ProposalCounter } from '../ProposalCounter/ProposalCounter';

import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';

// Generic reusable proposal modal for simpler proposal beats
export const SimpleProposal = ({ beat, onYes, onNext }) => {
  const { nextChapter, setMascotEmotion, incrementProposalCount, triggerReaction, setProposalAnswer, setYesEarly } = useExperience();
  const { playHeartbeat, playVictory, playSparkle } = useSoundEffects();
  const [yesClicked, setYesClicked] = useState(false);

  React.useEffect(() => {
    incrementProposalCount();
    setMascotEmotion(beat?.mascotEmotion || 'happy');
    playHeartbeat();
  }, []);

  const handleYes = () => {
    setYesClicked(true);
    triggerReaction('celebrate');
    setProposalAnswer('YES');
    setYesEarly(true);
    playVictory();
    confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 }, colors: ['#FF6596','#FFD700','#FF4F81'] });
    setTimeout(() => nextChapter(), 2200);
  };

  if (yesClicked) {
    return (
      <div className="flex flex-col items-center gap-4 text-center">
        <Mascot size="sm" emotion="excited" />
        <h2 className="text-3xl font-serif font-bold text-white text-glow">YEEEEESSSSSS! 😂❤️</h2>
        <p className="text-sm text-pink-200 italic">"Mujhe laga thoda aur convince karna padega. 😂"</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Mascot size="sm" emotion={beat?.mascotEmotion} className="mb-2" />
      <h3 className="text-sm font-mono text-pink-300">{beat?.title}</h3>
      <h2 className="text-3xl md:text-4xl font-serif font-bold text-white text-glow">{beat?.question}</h2>
      <div className="flex flex-col sm:flex-row gap-3 justify-center items-center pt-2">
        <RomanticButton onClick={handleYes} size="lg" icon={Heart}>
          {romanticConfig.proposal.yesText}
        </RomanticButton>
        <PlayfulNoButton allowDodge={false} />
      </div>
      <RomanticButton onClick={() => { playSparkle(); nextChapter(); }} variant="ghost" fullWidth>
        {beat?.buttonText || 'Aage chalo ❤️'}
      </RomanticButton>
    </div>
  );
};

export const ProposalModule = ({ beatId }) => {
  const beat = proposalBeats.find(b => b.id === beatId) || proposalBeats[0];


  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-lg mx-auto text-center">
      <GlassCard glow className="w-full">
        <div className="mb-4"><ProposalCounter /></div>
        <SimpleProposal beat={beat} />
      </GlassCard>
    </div>
  );
};
