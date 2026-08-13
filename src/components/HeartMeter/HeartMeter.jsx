import React, { useEffect } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { Mascot } from '../Mascot/Mascot';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { Sparkles, ArrowRight, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export const HeartMeter = () => {
  const { nextChapter, setMascotEmotion } = useExperience();
  const { playSparkle, playPop } = useSoundEffects();

  useEffect(() => {
    setMascotEmotion('curious');
  }, []);

  const stats = [
    { label: 'Cute Level', val: '98%', color: 'from-pink-500 to-rose-400', width: '98%' },
    { label: 'Drama Level', val: '87%', color: 'from-amber-500 to-pink-500', width: '87%' },
    { label: 'Funny Level', val: '94%', color: 'from-purple-500 to-pink-400', width: '94%' },
    { label: 'Stubbornness', val: '76%', color: 'from-rose-500 to-amber-400', width: '76%' },
    { label: 'Loveable Level', val: '999%', color: 'from-pink-400 via-rose-500 to-amber-300', width: '100%' }
  ];

  const handleNext = () => {
    playSparkle();
    setMascotEmotion('laughing');
    nextChapter();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-lg mx-auto text-center">
      <GlassCard glow className="w-full py-8 px-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="text-left">
            <span className="text-[10px] font-mono text-pink-300 uppercase tracking-widest">
              SYSTEM ANALYSIS
            </span>
            <h2 className="text-xl md:text-2xl font-serif font-bold text-white">
              Personality Breakdown
            </h2>
          </div>
          <Mascot size="sm" />
        </div>

        {/* Progress Bars */}
        <div className="space-y-3.5 mb-8 text-left font-mono">
          {stats.map((st, i) => (
            <motion.div
              key={st.label}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.15 }}
              className="space-y-1"
            >
              <div className="flex justify-between text-xs font-semibold text-pink-200">
                <span>{st.label}</span>
                <span className="text-pink-400">{st.val}</span>
              </div>
              <div className="h-2.5 w-full bg-black/40 rounded-full p-0.5 border border-pink-500/20 overflow-hidden">
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: st.width }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className={`h-full bg-gradient-to-r ${st.color} rounded-full shadow-glow-pink`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Scientific Conclusion */}
        <div className="p-3 rounded-xl bg-white/5 border border-pink-500/20 text-xs text-pink-200 font-serif italic mb-6">
          "Scientific conclusion: Dangerously compatible and 100% adorable."
        </div>

        <RomanticButton onClick={handleNext} fullWidth size="lg" icon={ArrowRight}>
          Take The Funny Test 😂
        </RomanticButton>
      </GlassCard>
    </div>
  );
};
