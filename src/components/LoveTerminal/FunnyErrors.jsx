import React from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { Mascot } from '../Mascot/Mascot';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { AlertTriangle, RefreshCw, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export const FunnyErrors = () => {
  const { nextChapter, setMascotEmotion } = useExperience();
  const { playPop, playSparkle, playHeartbeat } = useSoundEffects();

  const handleRecover = () => {
    playHeartbeat();
    playSparkle();
    setMascotEmotion('laughing');
    nextChapter();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-lg mx-auto text-center">
      <GlassCard glow className="w-full py-8 px-6 md:p-8 relative overflow-hidden">
        <Mascot size="sm" className="mb-4" />

        <div className="w-14 h-14 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto mb-4 border border-rose-500/30">
          <AlertTriangle className="w-7 h-7 animate-bounce" />
        </div>

        <h2 className="text-lg md:text-xl font-mono font-bold text-rose-300 mb-2">
          SYSTEM INTERRUPTION
        </h2>

        <div className="p-4 rounded-2xl bg-white/5 border border-pink-500/20 font-mono text-xs text-left space-y-2 text-pink-200 mb-6">
          <p className="text-amber-300 font-bold">WARNING:</p>
          <p>Heart temperature is increasing rapidly.</p>
          <p className="text-rose-400 font-bold">ERROR 404:</p>
          <p>Normal emotions not found.</p>
          <p className="text-pink-300 font-bold">CRITICAL:</p>
          <p>Smile detected.</p>
          <div className="pt-2 border-t border-white/10 text-white font-bold text-center">
            "SYSTEM RESPONSE: Honestly... we're doomed. 😂"
          </div>
        </div>

        <RomanticButton onClick={handleRecover} fullWidth size="lg" icon={RefreshCw}>
          Recover Emotions ❤️
        </RomanticButton>
      </GlassCard>
    </div>
  );
};
