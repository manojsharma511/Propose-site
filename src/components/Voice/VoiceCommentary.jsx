import React from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSpeech } from '../../hooks/useSpeech';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { Mascot } from '../Mascot/Mascot';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { Mic, Play, Square, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const VoiceCommentary = () => {
  const { nextChapter, setMascotEmotion } = useExperience();
  const { speak, stop, speaking, voices, selectedVoice, setSelectedVoice } = useSpeech();
  const { playSparkle } = useSoundEffects();

  const voiceScript = "Okay... ek second. Ye thoda zyada romantic ho gaya! But honestly, every single moment spent with you is my favorite part of the day.";

  const handleSpeak = () => {
    setMascotEmotion('happy');
    speak(voiceScript, 1.0, 0.95);
  };

  const handleNext = () => {
    stop();
    playSparkle();
    nextChapter();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-lg mx-auto text-center">
      <GlassCard glow className="w-full py-8 px-6 md:p-10 relative overflow-hidden">
        <Mascot size="sm" className="mb-2" />

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-semibold border border-pink-400/30 mb-3">
          <Mic className="w-3.5 h-3.5 text-pink-400" />
          <span>Voice Commentary Engine</span>
        </div>

        <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-2">
          Turn On The Little Voice 🔊
        </h2>

        <p className="text-xs md:text-sm text-pink-200/80 mb-6 leading-relaxed">
          Tap below to enable the browser TTS voice narrator!
        </p>

        <div className="p-4 rounded-2xl bg-white/5 border border-pink-500/20 mb-6 space-y-4">
          <p className="text-sm font-serif italic text-pink-100">
            "{voiceScript}"
          </p>

          <div className="flex items-center justify-center gap-3">
            {!speaking ? (
              <RomanticButton onClick={handleSpeak} size="md" icon={Play}>
                Play Voice Note 🗣️
              </RomanticButton>
            ) : (
              <button
                onClick={stop}
                className="px-6 py-3 rounded-full bg-rose-600 text-white font-semibold flex items-center gap-2 text-sm shadow-glow-pink animate-pulse"
              >
                <Square className="w-4 h-4" />
                <span>Stop Voice</span>
              </button>
            )}
          </div>
        </div>

        <RomanticButton onClick={handleNext} fullWidth size="lg" icon={ArrowRight}>
          Proceed to Heart Check ❤️
        </RomanticButton>
      </GlassCard>
    </div>
  );
};
