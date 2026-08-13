import React, { useState } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { funnyScenes } from '../../data/scenes';
import { Mascot } from '../Mascot/Mascot';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { Clock, MessageSquare, Utensils, Heart, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ChatBubble = ({ msg, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: -15 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: delay * 0.001 }}
    className="self-end bg-pink-500/30 border border-pink-400/30 rounded-2xl rounded-br-sm px-4 py-2 text-sm text-pink-100 max-w-[80%] shadow"
  >
    {msg}
  </motion.div>
);

const SceneGoodNight = ({ scene }) => {
  const [shown, setShown] = useState(1);
  const msgs = scene.messages;
  React.useEffect(() => {
    if (shown < msgs.length) {
      const t = setTimeout(() => setShown(s => s + 1), msgs[shown]?.delay || 900);
      return () => clearTimeout(t);
    }
  }, [shown]);
  return (
    <div className="flex flex-col gap-2 max-h-40 overflow-hidden">
      {msgs.slice(0, shown).map((m, i) => <ChatBubble key={i} msg={m.text} delay={0} />)}
    </div>
  );
};

const SceneClock = ({ scene }) => (
  <div className="flex flex-col items-center gap-2">
    <Clock className="w-10 h-10 text-amber-300 animate-spin" />
    <div className="flex gap-2 flex-wrap justify-center">
      {scene.times.map((t, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.4 }}
          className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-200 font-mono text-sm"
        >
          {t}
        </motion.span>
      ))}
    </div>
  </div>
);

const SceneStare = ({ scene }) => {
  const [phase, setPhase] = useState(0);
  React.useEffect(() => {
    const t = setTimeout(() => setPhase(1), 1400);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="space-y-3 text-center">
      <p className="text-2xl font-bold text-white font-serif">"{scene.mainText}"</p>
      {phase > 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm italic text-pink-300">
          "{scene.followUp}"
        </motion.div>
      )}
    </div>
  );
};

const SceneFood = ({ scene }) => {
  const [eaten, setEaten] = useState(false);
  React.useEffect(() => { const t = setTimeout(() => setEaten(true), 2000); return () => clearTimeout(t); }, []);
  return (
    <div className="space-y-3 text-center">
      <p className="text-lg font-serif text-white">"{scene.mainText}"</p>
      <div className="text-4xl relative">
        <motion.span animate={eaten ? { opacity: 0, scale: 0 } : { opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>🍟</motion.span>
      </div>
      {eaten && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-pink-300 italic">...aaur kahan gaya? 👀</motion.p>}
    </div>
  );
};

export const FunnyScenes = ({ onComplete }) => {
  const { nextChapter, setMascotEmotion, triggerReaction } = useExperience();
  const { playPop, playSparkle } = useSoundEffects();
  const [idx, setIdx] = useState(0);

  const scene = funnyScenes[idx];

  const handleNext = () => {
    playPop();
    triggerReaction('laugh');
    if (idx < funnyScenes.length - 1) {
      setIdx(i => i + 1);
      setMascotEmotion('laughing');
    } else {
      playSparkle();
      nextChapter();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-lg mx-auto text-center">
      <GlassCard glow className="w-full">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="text-left">
            <p className="text-[10px] font-mono text-pink-300 uppercase tracking-widest">
              SCENE {idx + 1} / {funnyScenes.length}
            </p>
            <h3 className="text-xl font-serif font-bold text-white">{scene.title}</h3>
            <p className="text-xs text-pink-200/70">{scene.subtitle}</p>
          </div>
          <Mascot size="sm" emotion="laughing" />
        </div>

        {/* Scene content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="min-h-[140px] flex flex-col justify-center bg-white/5 border border-pink-500/20 rounded-2xl p-4 mb-4"
          >
            {scene.type === 'chat' && <SceneGoodNight scene={scene} />}
            {scene.type === 'clock' && <SceneClock scene={scene} />}
            {scene.type === 'stare' && <SceneStare scene={scene} />}
            {scene.type === 'food' && <SceneFood scene={scene} />}
          </motion.div>
        </AnimatePresence>

        {/* Mascot comment */}
        <div className="p-3 rounded-xl bg-pink-500/20 border border-pink-400/30 text-xs font-semibold text-pink-200 mb-4">
          "{scene.mascotLine}"
        </div>

        <RomanticButton onClick={handleNext} fullWidth size="lg" icon={ChevronRight}>
          {idx < funnyScenes.length - 1 ? 'Next scene →' : 'Aage chalte hain 😂'}
        </RomanticButton>
      </GlassCard>
    </div>
  );
};
