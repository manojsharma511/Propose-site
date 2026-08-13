import React from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { romanticConfig } from '../../data/config';
import { Mascot } from '../Mascot/Mascot';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { RotateCcw, Heart, Sparkles, Camera } from 'lucide-react';
import { motion } from 'framer-motion';

export const FinalCard = () => {
  const { resetExperience } = useExperience();

  const receiverName = romanticConfig.receiver.name || "[HER_NAME]";
  const senderName = romanticConfig.sender.name || "[MY_NAME]";

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-md mx-auto text-center">
      <GlassCard glow className="w-full py-12 px-6 md:p-12 relative overflow-hidden">
        <Mascot size="md" className="mb-4" />

        <div className="space-y-3 mb-8">
          <p className="text-sm font-serif italic text-pink-200/80">
            "Some love stories start with a simple hello."
          </p>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white leading-tight text-glow">
            Ours starts right here, right now. ❤️
          </h2>

          <div className="pt-2 text-lg font-serif font-semibold text-pink-300">
            {receiverName} <span className="text-pink-500">×</span> {senderName}
          </div>
        </div>

        {/* Forever Loading Indicator */}
        <div className="p-4 rounded-2xl bg-white/5 border border-pink-500/20 flex items-center justify-center gap-3 mb-8">
          <Sparkles className="w-4 h-4 text-pink-400 animate-spin" />
          <span className="text-xs font-mono text-pink-300 tracking-wider">
            Forever loading infinite love...
          </span>
        </div>

        {/* Replay Button */}
        <RomanticButton
          onClick={resetExperience}
          fullWidth
          size="lg"
          icon={RotateCcw}
        >
          Experience It Again 🔄
        </RomanticButton>
      </GlassCard>
    </div>
  );
};
