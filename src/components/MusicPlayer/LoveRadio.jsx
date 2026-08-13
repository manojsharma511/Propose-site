import React, { useState, useEffect } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { romanticConfig } from '../../data/config';
import { Mascot } from '../Mascot/Mascot';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { Radio, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const LoveRadio = () => {
  const { nextChapter } = useExperience();
  const { playSparkle } = useSoundEffects();
  const [playing, setPlaying] = useState(true);

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-lg mx-auto text-center">
      <GlassCard glow className="w-full">
        <Mascot size="sm" emotion="happy" className="mb-4" />

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-bold border border-pink-400/30 mb-3">
          <Radio className="w-3.5 h-3.5 text-pink-400" />
          Love Radio 🎵
        </div>

        <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-2">
          Humara Gaana
        </h2>
        <p className="text-xs text-pink-200/70 mb-6 italic">"Kuch songs yaad rehte hain... 😌"</p>

        {/* Animated visualizer */}
        <div className="p-6 rounded-2xl bg-white/5 border border-pink-500/20 mb-6">
          <div className="flex items-end justify-center gap-1.5 h-14 mb-4">
            {[40,70,30,90,55,80,45,100,60,35,75,50].map((h, i) => (
              <motion.div
                key={i}
                animate={playing ? { height: [`${h*0.3}%`, `${h}%`, `${h*0.3}%`] } : { height: '10%' }}
                transition={{ repeat: Infinity, duration: 0.8 + i * 0.07, ease: 'easeInOut' }}
                className="w-2 bg-gradient-to-t from-pink-600 to-rose-300 rounded-full"
              />
            ))}
          </div>
          <p className="text-sm font-semibold text-white font-mono">{romanticConfig.audio.musicTitle}</p>
          <p className="text-xs text-pink-300/70 font-mono">{romanticConfig.audio.musicArtist}</p>
        </div>

        <RomanticButton onClick={() => { playSparkle(); nextChapter(); }} fullWidth size="lg" icon={ArrowRight}>
          Ek aur cheez baaki hai... 💭
        </RomanticButton>
      </GlassCard>
    </div>
  );
};
