import React, { useState } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { funnyMoments } from '../../data/funnyMoments';
import { Mascot } from '../Mascot/Mascot';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { Smile, Eye, ArrowRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const FunnyMoments = () => {
  const { nextChapter, setMascotEmotion } = useExperience();
  const { playPop, playSparkle } = useSoundEffects();

  const [revealedEvidence, setRevealedEvidence] = useState({});

  const toggleEvidence = (id) => {
    playPop();
    setMascotEmotion('laughing');
    setRevealedEvidence((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleNext = () => {
    playSparkle();
    nextChapter();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-xl mx-auto text-center">
      <div className="mb-6 flex items-center justify-center gap-3">
        <Mascot size="sm" />
        <div className="text-left">
          <span className="text-[10px] font-mono text-pink-300 font-bold uppercase tracking-wider">
            UNFILTERED VAULT 😂
          </span>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-white">
            Funny & Embarrassing Moments
          </h2>
        </div>
      </div>

      <GlassCard glow className="w-full py-8 px-5 md:p-8">
        <div className="space-y-4 mb-8 text-left">
          {funnyMoments.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="p-4 rounded-2xl bg-white/5 border border-pink-500/20 space-y-2 relative overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full bg-pink-500/20 text-pink-300 text-[10px] font-mono font-bold border border-pink-500/30">
                  {item.badge}
                </span>
                <button
                  onClick={() => toggleEvidence(item.id)}
                  className="text-xs text-pink-300 hover:text-white flex items-center gap-1 font-mono bg-white/5 px-2 py-1 rounded-lg border border-pink-500/20"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{revealedEvidence[item.id] ? "Hide Evidence" : "Show Evidence"}</span>
                </button>
              </div>

              <h4 className="text-base font-serif font-bold text-white">
                {item.title}
              </h4>

              <p className="text-xs text-pink-200/80">
                Setup: {item.setup}
              </p>
              <p className="text-xs text-pink-300 font-semibold italic">
                Punchline: {item.punchline}
              </p>

              {revealedEvidence[item.id] && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="pt-2 border-t border-white/10 text-xs font-mono text-amber-300 flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.evidence}</span>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        <RomanticButton onClick={handleNext} fullWidth size="lg" icon={ArrowRight}>
          Proceed to Heart Check ❤️
        </RomanticButton>
      </GlassCard>
    </div>
  );
};
