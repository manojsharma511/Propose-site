import React, { useState } from 'react';
import { useExperience } from '../context/ExperienceContext';
import { content } from '../data/content';
import { GlassCard } from './ui/GlassCard';
import { RomanticButton } from './ui/RomanticButton';
import { Heart, Sparkles, UserCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export const ProfileCard = () => {
  const { nextStep } = useExperience();
  const [imageError, setImageError] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-md mx-auto text-center">
      <GlassCard glow className="w-full py-8 px-6 md:p-8 flex flex-col items-center">
        {/* Top Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/20 border border-pink-400/30 text-pink-300 text-xs font-semibold mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Profile Match Verified</span>
        </div>

        {/* Profile Avatar Frame */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="relative w-44 h-44 md:w-48 md:h-48 rounded-full p-1.5 bg-gradient-to-tr from-pink-500 via-rose-400 to-purple-500 shadow-glow-pink mb-6 group cursor-pointer"
        >
          <div className="w-full h-full rounded-full overflow-hidden bg-black/60 relative flex items-center justify-center border-2 border-white/20">
            {!imageError ? (
              <img
                src={content.profilePhoto}
                alt={content.herName}
                onError={() => setImageError(true)}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            ) : (
              // Styled SVG fallback avatar
              <div className="w-full h-full bg-gradient-to-br from-pink-900/60 to-purple-900/80 flex flex-col items-center justify-center text-pink-300 p-4">
                <UserCheck className="w-16 h-16 text-pink-400 mb-1" />
                <span className="text-sm font-serif font-semibold text-white">{content.herName}</span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Floating Heart Icon */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="absolute bottom-1 right-1 w-10 h-10 rounded-full bg-pink-600 text-white flex items-center justify-center shadow-lg border-2 border-white/20"
          >
            <Heart className="w-5 h-5 fill-white" />
          </motion.div>
        </motion.div>

        {/* Caption & Taglines */}
        <h3 className="text-xl md:text-2xl font-serif font-bold text-white mb-2">
          {content.profileTagline}
        </h3>

        <p className="text-base font-serif italic text-pink-300 mb-6">
          "{content.profileCaption}"
        </p>

        {/* CTA Button */}
        <RomanticButton onClick={nextStep} fullWidth size="lg" icon={Heart}>
          Continue to Personal Message ❤️
        </RomanticButton>
      </GlassCard>
    </div>
  );
};
