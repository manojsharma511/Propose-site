import React, { useState } from 'react';
import { useExperience } from '../context/ExperienceContext';
import { content } from '../data/content';
import { GlassCard } from './ui/GlassCard';
import { RomanticButton } from './ui/RomanticButton';
import { Heart, Sparkles, HelpCircle, RefreshCw, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Proposal = () => {
  const { nextStep, setProposalAnswer, setShowCelebration } = useExperience();
  const [maybeState, setMaybeState] = useState(false);
  const [thinkNote, setThinkNote] = useState(false);

  const handleYes = () => {
    setProposalAnswer('YES');
    setShowCelebration(true);
    nextStep();
  };

  const handleMaybe = () => {
    setMaybeState(true);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-lg mx-auto text-center">
      <GlassCard glow className="w-full py-10 px-6 md:p-12 relative overflow-hidden">
        <AnimatePresence mode="wait">
          {!maybeState ? (
            <motion.div
              key="main-proposal"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center"
            >
              {/* Crown / Heart Floating Icon */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
                className="w-24 h-24 rounded-full bg-gradient-to-tr from-pink-600 to-rose-400 p-1 mb-6 shadow-glow-lg"
              >
                <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center border-2 border-white/20">
                  <Heart className="w-12 h-12 text-pink-400 fill-pink-500 animate-heartbeat" />
                </div>
              </motion.div>

              <span className="text-xs font-mono text-pink-300 tracking-wider uppercase mb-2">
                {content.proposalTitle}
              </span>

              {/* Large Proposal Question Typography */}
              <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-8 leading-tight text-glow">
                {content.proposalQuestion}
              </h1>

              {/* Interactive Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center">
                <RomanticButton
                  onClick={handleYes}
                  size="lg"
                  fullWidth
                  icon={Heart}
                  className="text-lg md:text-xl py-4 font-bold"
                >
                  {content.proposalYesBtn}
                </RomanticButton>

                <RomanticButton
                  onClick={handleMaybe}
                  variant="secondary"
                  size="lg"
                  fullWidth
                  icon={HelpCircle}
                  className="py-4"
                >
                  {content.proposalMaybeBtn}
                </RomanticButton>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="maybe-response"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col items-center"
            >
              <div className="w-16 h-16 rounded-full bg-pink-500/20 text-pink-300 flex items-center justify-center mb-4">
                <Sparkles className="w-8 h-8 text-pink-400" />
              </div>

              <h3 className="text-2xl font-serif font-bold text-white mb-2">
                {content.maybeResponse.title}
              </h3>

              <p className="text-sm text-pink-200/80 mb-6 leading-relaxed">
                {content.maybeResponse.subtitle}
              </p>

              {thinkNote && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-4 rounded-2xl bg-white/5 border border-pink-400/30 text-xs text-pink-200 mb-6"
                >
                  "No rush at all. Love isn't about rushing — it's about finding that person who feels like home."
                </motion.div>
              )}

              <div className="flex flex-col sm:flex-row items-center gap-3 w-full">
                <RomanticButton
                  onClick={() => setThinkNote(true)}
                  variant="secondary"
                  fullWidth
                  icon={MessageCircle}
                >
                  {content.maybeResponse.thinkBtn}
                </RomanticButton>

                <RomanticButton
                  onClick={() => {
                    setMaybeState(false);
                    setThinkNote(false);
                  }}
                  fullWidth
                  icon={RefreshCw}
                >
                  {content.maybeResponse.retryBtn}
                </RomanticButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </GlassCard>
    </div>
  );
};
