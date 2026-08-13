import React, { useState, useEffect } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { Mascot } from '../Mascot/Mascot';
import { Terminal, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export const LoveTerminal = () => {
  const { nextChapter, setMascotEmotion } = useExperience();
  const { playPop, playSparkle, playVictory } = useSoundEffects();
  const [lines, setLines] = useState([]);
  const [phase, setPhase] = useState('loading'); // loading | error | recover | done
  const [showBtn, setShowBtn] = useState(false);

  const loadingLines = [
    "$ npm run love",
    "Memories load ho rahi hain... ✓",
    "Thodi si feelings load ho rahi hain... ✓",
    "Courage load ho raha hai...",
  ];

  useEffect(() => {
    setMascotEmotion('curious');
    let idx = 0;
    let active = true; // StrictMode guard
    const timers = [];
    const iv = setInterval(() => {
      if (!active) return;
      if (idx < loadingLines.length) {
        const captured = loadingLines[idx];
        setLines(l => [...l, captured]);
        playPop();
        idx++;
      } else {
        clearInterval(iv);
        timers.push(setTimeout(() => {
          if (!active) return;
          setPhase('error');
          setLines(l => [...l, '', 'ERROR 😭', 'Courage not found.']);
        }, 600));
        timers.push(setTimeout(() => {
          if (!active) return;
          setPhase('recover');
          setLines(l => [...l, '', 'Ruko... courage dhoond rahe hain...']);
        }, 2200));
        timers.push(setTimeout(() => {
          if (!active) return;
          setPhase('done');
          setLines(l => [...l, 'Courage found ❤️', '', 'Chalo Manoj... ab bhaagna mat. 😂']);
          playVictory();
          setMascotEmotion('happy');
          setShowBtn(true);
        }, 3600));
      }
    }, 420);
    return () => {
      active = false;
      clearInterval(iv);
      timers.forEach(t => clearTimeout(t));
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-lg mx-auto">
      <GlassCard glow className="w-full">
        {/* Terminal Header */}
        <div className="flex items-center gap-2 pb-4 mb-4 border-b border-white/10">
          <div className="w-3 h-3 rounded-full bg-rose-500" />
          <div className="w-3 h-3 rounded-full bg-amber-500" />
          <div className="w-3 h-3 rounded-full bg-emerald-500" />
          <div className="flex items-center gap-1.5 ml-3 text-xs font-mono text-pink-300/70">
            <Terminal className="w-3.5 h-3.5" />
            <span>love.exe — terminal</span>
          </div>
        </div>

        {/* Terminal Lines */}
        <div className="font-mono text-xs md:text-sm space-y-1 min-h-[180px]">
          {lines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              className={
                !line                          ? 'text-pink-200/30' :    // empty spacer rows
                line.startsWith('ERROR')       ? 'text-rose-400 font-bold text-sm' :
                line.startsWith('Chalo')       ? 'text-white font-bold mt-2' :
                (line.includes('❤️') || line.includes('found')) ? 'text-emerald-400 font-bold' :
                line.startsWith('$')           ? 'text-pink-300 font-bold' :
                'text-pink-200/80'
              }
            >
              {line || '\u00A0'}
            </motion.div>
          ))}
          {!showBtn && (
            <motion.span animate={{ opacity: [1, 0, 1] }} transition={{ repeat: Infinity, duration: 0.8 }} className="text-pink-400 font-mono">█</motion.span>
          )}
        </div>

        {showBtn && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-6">
            <div className="flex justify-center mb-4"><Mascot size="sm" /></div>
            <RomanticButton onClick={() => { playSparkle(); nextChapter(); }} fullWidth size="lg">
              LOVE.EXE Launch karo ❤️
            </RomanticButton>
          </motion.div>
        )}
      </GlassCard>
    </div>
  );
};
