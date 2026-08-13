import React, { useEffect, useState } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { romanticConfig } from '../../data/config';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { Mascot } from '../Mascot/Mascot';
import { Heart, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const useCountUp = (startDate) => {
  const [time, setTime] = useState(null);
  useEffect(() => {
    if (!startDate) return;
    const update = () => {
      const diff = Date.now() - new Date(startDate).getTime();
      const s = Math.floor(diff / 1000);
      setTime({
        days: Math.floor(s / 86400),
        hours: Math.floor((s % 86400) / 3600),
        minutes: Math.floor((s % 3600) / 60),
        seconds: s % 60
      });
    };
    update();
    const iv = setInterval(update, 1000);
    return () => clearInterval(iv);
  }, [startDate]);
  return time;
};

export const RelationshipCounter = () => {
  const { nextChapter } = useExperience();
  const { playSparkle } = useSoundEffects();
  const rel = romanticConfig.relationship;
  const time = useCountUp(rel.startDate);

  const pad = n => String(n).padStart(2, '0');

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-lg mx-auto text-center">
      <GlassCard glow className="w-full py-10 px-6 md:p-10">
        <Mascot size="sm" emotion="happy" className="mb-4" />

        <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-2">
          {rel.title || "Humari Story"} ❤️
        </h2>

        {time ? (
          <div className="space-y-6">
            <p className="text-sm font-serif italic text-pink-200">Humari story ko...</p>
            <div className="grid grid-cols-4 gap-2">
              {[
                { label: 'DAYS', value: time.days },
                { label: 'HOURS', value: pad(time.hours) },
                { label: 'MINUTES', value: pad(time.minutes) },
                { label: 'SECONDS', value: pad(time.seconds) }
              ].map(({ label, value }) => (
                <div key={label} className="flex flex-col items-center p-3 rounded-2xl bg-white/5 border border-pink-500/20">
                  <motion.span
                    key={value}
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-2xl md:text-3xl font-extrabold text-white font-mono"
                  >
                    {value}
                  </motion.span>
                  <span className="text-[9px] font-mono text-pink-300 mt-1">{label}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-3 py-4">
            <div className="text-4xl font-serif font-extrabold text-pink-300 text-glow">Aaj Se. ❤️</div>
            <p className="text-sm text-pink-200 italic">"Humari story yahin se start hoti hai."</p>
          </div>
        )}

        <div className="mt-8">
          <RomanticButton onClick={() => { playSparkle(); nextChapter(); }} fullWidth size="lg" icon={ArrowRight}>
            Chitthi padhi? 💌
          </RomanticButton>
        </div>
      </GlassCard>
    </div>
  );
};
