import React from 'react';
import { useExperience } from '../context/ExperienceContext';
import { useCountdown } from '../hooks/useCountdown';
import { content } from '../data/content';
import { GlassCard } from './ui/GlassCard';
import { RomanticButton } from './ui/RomanticButton';
import { Heart, Clock, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const RelationshipCounter = () => {
  const { nextStep } = useExperience();
  const { days, hours, minutes, seconds } = useCountdown(content.relationshipStartDate);

  const formattedStartDate = new Date(content.relationshipStartDate).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  const statItems = [
    { label: 'DAYS', value: days, pad: 3 },
    { label: 'HOURS', value: hours, pad: 2 },
    { label: 'MINUTES', value: minutes, pad: 2 },
    { label: 'SECONDS', value: seconds, pad: 2 }
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-xl mx-auto text-center">
      <div className="mb-6">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-semibold border border-pink-500/30">
          <Clock className="w-3.5 h-3.5 text-pink-400" />
          <span>Live Relationship Counter</span>
        </span>
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mt-2">
          Together Since ❤️
        </h2>
        <p className="text-xs md:text-sm font-mono text-pink-300/80 mt-1">
          {formattedStartDate}
        </p>
      </div>

      <GlassCard glow className="w-full py-8 px-6 md:p-10">
        {/* Counter Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4 mb-8">
          {statItems.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              className="p-4 rounded-2xl bg-white/5 border border-pink-500/20 flex flex-col items-center justify-center relative overflow-hidden group shadow-inner"
            >
              <div className="text-3xl md:text-4xl font-mono font-bold text-white text-glow tracking-tight">
                {String(item.value).padStart(item.pad, '0')}
              </div>
              <div className="text-[10px] md:text-xs font-semibold text-pink-300/80 tracking-wider mt-1">
                {item.label}
              </div>
              <Sparkles className="w-3 h-3 text-pink-400/40 absolute top-2 right-2 group-hover:text-pink-300 transition-colors" />
            </motion.div>
          ))}
        </div>

        <p className="text-sm text-pink-100/80 italic font-serif mb-8">
          "Every second with you is my new favorite memory."
        </p>

        {/* CTA Button */}
        <RomanticButton onClick={nextStep} fullWidth size="lg" icon={ArrowRight}>
          Explore Our Universe Gallery ✨
        </RomanticButton>
      </GlassCard>
    </div>
  );
};
