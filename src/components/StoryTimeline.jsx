import React from 'react';
import { useExperience } from '../context/ExperienceContext';
import { timelineEvents } from '../data/timeline';
import { GlassCard } from './ui/GlassCard';
import { RomanticButton } from './ui/RomanticButton';
import { Sparkles, Heart, Coffee, Crown, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const iconMap = {
  Sparkles: Sparkles,
  Coffee: Coffee,
  Heart: Heart,
  Crown: Crown
};

export const StoryTimeline = () => {
  const { nextStep } = useExperience();

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-xl mx-auto text-center">
      <div className="mb-6">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-semibold border border-pink-500/30">
          <Heart className="w-3.5 h-3.5 fill-pink-400" />
          <span>Our Journey Together</span>
        </span>
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mt-2">
          Us ❤️
        </h2>
        <p className="text-sm text-pink-200/70">A timeline of moments that brought us here</p>
      </div>

      <GlassCard glow className="w-full py-8 px-5 md:p-8">
        <div className="relative pl-6 md:pl-8 text-left space-y-8 border-l-2 border-pink-500/30 ml-2 md:ml-4">
          {timelineEvents.map((item, index) => {
            const IconComponent = iconMap[item.icon] || Heart;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 + 0.1, duration: 0.5 }}
                className="relative group"
              >
                {/* Timeline node icon */}
                <div className="absolute -left-[35px] md:-left-[43px] top-0 w-8 h-8 md:w-9 md:h-9 rounded-full bg-slate-900 border-2 border-pink-500 text-pink-400 flex items-center justify-center shadow-glow-pink group-hover:scale-110 transition-transform">
                  <IconComponent className="w-4 h-4" />
                </div>

                {/* Timeline Header Badge */}
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full bg-pink-500/20 text-pink-300 font-mono text-xs font-semibold border border-pink-500/30">
                    {item.tag}
                  </span>
                  <span className="text-xs text-pink-300/60 font-mono">{item.date}</span>
                </div>

                {/* Title & Description */}
                <h3 className="text-lg md:text-xl font-serif font-bold text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-xs md:text-sm text-pink-100/80 leading-relaxed font-sans">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="mt-10 pt-6 border-t border-pink-500/20">
          <RomanticButton onClick={nextStep} fullWidth size="lg" icon={ArrowRight}>
            Continue Our Story ❤️
          </RomanticButton>
        </div>
      </GlassCard>
    </div>
  );
};
