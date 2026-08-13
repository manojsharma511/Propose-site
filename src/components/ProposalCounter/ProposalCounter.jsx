import React from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { Heart, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const ProposalCounter = () => {
  const { proposalCount, proposalAnswer } = useExperience();

  const getStatusText = () => {
    if (proposalAnswer === 'YES') return 'Still trying. ∞ 😂❤️';
    if (proposalCount >= 8) return 'Manoj is not giving up. 😂';
    if (proposalCount >= 5) return 'Still trying. 😂❤️';
    return '';
  };

  const status = getStatusText();

  return (
    <div className="inline-flex flex-col items-center gap-1">
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-pink-500/20 border border-pink-400/30 text-pink-300 text-xs font-mono font-bold">
        <Heart className="w-3 h-3 text-pink-400 fill-pink-500 animate-pulse" />
        <span>PROPOSAL ATTEMPTS:</span>
        <span className="text-white text-sm font-extrabold">
          {proposalAnswer === 'YES' ? '∞' : String(proposalCount).padStart(2, '0')}
        </span>
        <Sparkles className="w-3 h-3 text-amber-300" />
      </div>
      {status && (
        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="text-[10px] font-mono text-pink-300/70"
        >
          {status}
        </motion.p>
      )}
    </div>
  );
};
