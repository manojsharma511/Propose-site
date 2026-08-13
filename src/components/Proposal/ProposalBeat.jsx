import React, { useState, useEffect } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { proposalBeats } from '../../data/proposals';
import { romanticConfig } from '../../data/config';
import { Mascot } from '../Mascot/Mascot';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { PlayfulNoButton } from './PlayfulNoButton';
import { ProposalCounter } from '../ProposalCounter/ProposalCounter';
import { Heart, Terminal, Mail, Bell, Code } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export const ProposalBeat = ({ beatId }) => {
  const { nextChapter, setMascotEmotion, incrementProposalCount, setProposalAnswer, setYesEarly, triggerReaction } = useExperience();
  const { playHeartbeat, playSparkle, playVictory } = useSoundEffects();
  const [phase, setPhase] = useState('pre'); // pre | question | reaction
  const [noClicked, setNoClicked] = useState(false);

  const beat = proposalBeats.find(b => b.id === beatId);

  useEffect(() => {
    if (!beat) return;
    incrementProposalCount();
    setMascotEmotion(beat.mascotEmotion || 'happy');
    playHeartbeat();
    const t = setTimeout(() => setPhase('question'), beat.style === 'too_early' ? 400 : 100);
    return () => clearTimeout(t);
  }, [beatId]);

  const handleYes = () => {
    triggerReaction('celebrate');
    playVictory();
    // Trigger small confetti burst
    confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 }, colors: ['#FF6596', '#FFD700', '#FF4F81'] });
    setProposalAnswer('YES');
    setYesEarly(true);
    setPhase('reaction');
    // After celebrating, continue story
    setTimeout(() => nextChapter(), 2500);
  };

  const handleEarlyYesContinue = () => {
    playSparkle();
    nextChapter();
  };

  const handleNoClick = () => {
    setNoClicked(true);
    triggerReaction('sad');
    setTimeout(() => setNoClicked(false), 2000);
  };

  if (!beat) return null;

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-lg mx-auto text-center">
      <GlassCard glow className="w-full">
        <div className="mb-4"><ProposalCounter /></div>
        <Mascot size="md" emotion={beat.mascotEmotion} className="mb-4" />
        <p className="text-xs font-mono text-pink-300 uppercase tracking-widest mb-2">{beat.title}</p>

        <AnimatePresence mode="wait">
          {phase === 'question' && (
            <motion.div key="q" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} className="space-y-4">
              {/* Beat-specific pre-content */}
              {beat.codeLines && (
                <div className="p-3 bg-slate-950 rounded-xl font-mono text-xs text-left border border-pink-500/20 mb-2">
                  {beat.codeLines.map((l, i) => (
                    <div key={i} className={l.startsWith('✓') ? 'text-emerald-400' : l.startsWith('git') ? 'text-pink-300' : 'text-pink-200/60'}>{l || '\u00A0'}</div>
                  ))}
                </div>
              )}
              {beat.notification && (
                <div className="flex items-center gap-2 p-3 bg-white/10 rounded-2xl border border-pink-400/30 text-sm text-pink-100">
                  <Bell className="w-4 h-4 text-pink-400 flex-shrink-0" />
                  <span>{beat.notification}</span>
                </div>
              )}
              {beat.envelopeLines && (
                <div className="p-3 bg-white/5 border border-pink-500/20 rounded-xl text-sm font-serif italic text-pink-100 text-left space-y-1">
                  <div className="text-2xl mb-1">💌</div>
                  {beat.envelopeLines.map((l, i) => <p key={i}>{l}</p>)}
                </div>
              )}
              {beat.mascotDialogue && (
                <p className="text-sm font-serif italic text-pink-200">Mascot: "{beat.mascotDialogue}"</p>
              )}
              {beat.lines && (
                <div className="space-y-1 font-serif italic text-pink-100 text-sm">
                  {beat.lines.map((l, i) => <p key={i}>{l}</p>)}
                  {beat.closing && <p className="text-white font-bold not-italic mt-2">{beat.closing}</p>}
                </div>
              )}
              {beat.pre2 && <p className="text-sm font-serif italic text-pink-200">{beat.pre2}</p>}

              {/* THE QUESTION */}
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-white text-glow">{beat.question}</h2>

              {/* Glitch reaction for attempt #1 */}
              {beat.glitchReaction && (
                <div className="p-3 bg-rose-500/20 border border-rose-400/30 rounded-xl text-xs font-mono text-rose-300">
                  {beat.glitchText}<br />
                  <span className="text-pink-200">{beat.followupText}</span>
                </div>
              )}

              {/* YES + NO Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 justify-center items-center pt-2">
                <RomanticButton onClick={handleYes} size="lg" icon={Heart} className="text-lg font-bold">
                  {romanticConfig.proposal.yesText}
                </RomanticButton>
                <PlayfulNoButton onNoClick={handleNoClick} allowDodge={false} />
              </div>

              <RomanticButton onClick={() => { playSparkle(); nextChapter(); }} variant="ghost" fullWidth>
                {beat.buttonText || 'Aage chalo ❤️'}
              </RomanticButton>
            </motion.div>
          )}

          {phase === 'reaction' && (
            <motion.div key="r" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="space-y-4">
              <div className="text-4xl font-serif font-extrabold text-white text-glow">YEEEEESSSSSS! 😂❤️</div>
              <Mascot size="sm" emotion="excited" />
              <p className="text-sm font-mono text-pink-300">"Mujhe laga thoda aur convince karna padega. 😂"</p>
              <p className="text-xs text-pink-200/70 italic">"Par ab jab YES mil hi gaya... thoda aur romance toh banta hai ❤️"</p>
            </motion.div>
          )}
        </AnimatePresence>
      </GlassCard>
    </div>
  );
};
