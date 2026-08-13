import React from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { ProposalCounter } from '../ProposalCounter/ProposalCounter';
import { Mascot } from '../Mascot/Mascot';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { Heart, Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const RealLoveMessage = () => {
  const { nextChapter, setMascotEmotion } = useExperience();
  const { playSparkle, playHeartbeat } = useSoundEffects();

  const handleNext = () => {
    playHeartbeat();
    playSparkle();
    nextChapter();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-lg mx-auto text-center">
      <GlassCard glow className="w-full py-8 px-6 md:p-10 relative overflow-hidden">
        <div className="mb-4">
          <ProposalCounter />
        </div>

        <Mascot size="sm" emotion="dramatic" className="mb-4" />

        <div className="space-y-3 font-serif text-sm md:text-base text-pink-100 italic mb-6 leading-relaxed">
          <p>"Life mein kuch log randomly milte hain..."</p>
          <p>"Phir pata nahi kab... woh random person..."</p>
          <p className="text-white font-bold not-italic text-lg">"favorite person ban jaata hai."</p>
          <p>"Bas... main us story ko aage likhna chahta hoon."</p>
        </div>

        <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-6 text-glow">
          Will you be mine? ❤️
        </h2>

        <RomanticButton onClick={handleNext} fullWidth size="lg" icon={ArrowRight}>
          Explore Constellation Memories ✨
        </RomanticButton>
      </GlassCard>
    </div>
  );
};
