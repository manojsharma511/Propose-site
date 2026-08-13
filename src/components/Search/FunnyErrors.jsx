import React, { useState } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { AlertCircle, RefreshCw, Heart, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const FunnyErrors = () => {
  const { nextChapter, setMascotEmotion } = useExperience();
  const { playPop, playSparkle, playHeartbeat } = useSoundEffects();

  const [restarted, setRestarted] = useState(false);

  const handleRestart = () => {
    playHeartbeat();
    playSparkle();
    setRestarted(true);
    setMascotEmotion('excited');
    setTimeout(() => {
      nextChapter();
    }, 1200);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-lg mx-auto text-center">
      <GlassCard glow className="w-full py-8 px-6 md:p-8 relative overflow-hidden">
        {/* Error Header */}
        <div className="w-16 h-16 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto mb-4 border border-rose-500/30">
          <AlertCircle className="w-8 h-8 animate-bounce" />
        </div>

        <h2 className="text-xl md:text-2xl font-mono font-bold text-rose-300 mb-2">
          CRITICAL ERROR 404
        </h2>

        <p className="text-sm font-mono text-pink-200/80 mb-6">
          Heart.exe is no longer responding.
        </p>

        {/* Warning checklist */}
        <div className="p-4 rounded-2xl bg-white/5 border border-pink-500/20 text-left font-mono text-xs text-pink-200 space-y-2 mb-6">
          <p className="text-amber-300 font-bold">WARNING SYMPTOMS DETECTED:</p>
          <ul className="space-y-1 pl-4 list-disc text-pink-100/90">
            <li>Excessive random smiling</li>
            <li>Checking phone every 2 minutes</li>
            <li>Missing them unnecessarily</li>
            <li>Severe butterflies in stomach</li>
          </ul>
        </div>

        {/* Action Button */}
        {!restarted ? (
          <RomanticButton
            onClick={handleRestart}
            fullWidth
            size="lg"
            icon={RefreshCw}
          >
            Restart Heart ❤️
          </RomanticButton>
        ) : (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center justify-center gap-2 text-pink-300 font-bold text-base"
          >
            <Sparkles className="w-5 h-5 text-amber-300 animate-spin" />
            <span>Heart.exe Rebooted Successfully! ❤️</span>
          </motion.div>
        )}
      </GlassCard>
    </div>
  );
};
