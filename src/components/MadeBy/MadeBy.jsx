import React from 'react';
import { romanticConfig } from '../../data/config';
import { useExperience } from '../../context/ExperienceContext';
import { Mascot } from '../Mascot/Mascot';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { RefreshCw, Heart, Code } from 'lucide-react';
import { motion } from 'framer-motion';

export const MadeBy = () => {
  const { resetExperience } = useExperience();
  const sender = romanticConfig.sender;
  const creator = romanticConfig.creator;

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-lg mx-auto text-center">
      <GlassCard glow className="w-full py-10 md:py-14 px-6 md:px-10">
        <div className="mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-bold border border-pink-400/30 mb-4">
            <Code className="w-3.5 h-3.5 text-pink-400" />
            Made with ❤️ by
          </div>

          <Mascot size="lg" emotion="happy" className="mb-4" />

          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-pink-600 to-rose-400 flex items-center justify-center mx-auto shadow-glow-lg mb-4 text-white text-2xl font-bold">
            {sender.fullName.split(' ').map(n => n[0]).join('')}
          </div>

          <h1 className="text-3xl md:text-4xl font-serif font-bold text-white text-glow mb-1">
            {sender.fullName}
          </h1>
          <p className="text-sm text-pink-300 font-semibold mb-3">{sender.profession}</p>
          <p className="text-xs text-pink-200/70 italic mb-6 leading-relaxed px-2">
            "{sender.bio}"
          </p>
        </div>

        <div className="space-y-3 mb-6">
          <div className="p-4 bg-white/5 border border-pink-500/20 rounded-2xl text-left">
            <p className="text-xs font-mono text-pink-300 uppercase tracking-widest mb-2">Tumhare liye</p>
            <p className="text-sm font-serif text-pink-100 leading-relaxed italic">
              "{creator.devNote}"
            </p>
          </div>

          <div className="flex items-center justify-center gap-4 text-xs text-pink-200/60">
            <span className="flex items-center gap-1">
              <Heart className="w-3.5 h-3.5 text-pink-400" />
              {sender.phone}
            </span>
          </div>
        </div>

        <RomanticButton onClick={() => resetExperience()} fullWidth size="lg" icon={RefreshCw}>
          Phir se shuru karein? ❤️
        </RomanticButton>
      </GlassCard>
    </div>
  );
};
