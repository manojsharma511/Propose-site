import React, { useState } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { Mascot } from '../Mascot/Mascot';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { HelpCircle, Heart, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const AreYouSure = () => {
  const { nextChapter, setMascotEmotion } = useExperience();
  const { playPop, playSparkle } = useSoundEffects();

  const [teaseState, setTeaseState] = useState(false);

  const handleMaybeLater = () => {
    playPop();
    setTeaseState(true);
    setMascotEmotion('curious');
  };

  const handleProceed = () => {
    playSparkle();
    setMascotEmotion('happy');
    nextChapter();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-md mx-auto text-center">
      <GlassCard glow className="w-full py-10 px-6 md:p-10 relative overflow-hidden">
        <Mascot size="sm" className="mb-4" />

        <AnimatePresence mode="wait">
          {!teaseState ? (
            <motion.div
              key="are-you-sure"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center"
            >
              <h2 className="text-2xl font-serif font-bold text-white mb-2">
                Are you sure you want to continue? 👀
              </h2>

              <p className="text-xs text-pink-200/80 mb-6">
                Things are about to get real.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 w-full">
                <RomanticButton onClick={handleProceed} fullWidth size="lg" icon={Heart}>
                  Yes ❤️
                </RomanticButton>

                <RomanticButton
                  onClick={handleMaybeLater}
                  variant="secondary"
                  fullWidth
                  size="lg"
                  icon={HelpCircle}
                >
                  Maybe later
                </RomanticButton>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="tease-response"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center py-4"
            >
              <h3 className="text-xl font-serif font-bold text-white mb-2">
                Okay... take your time. 😌
              </h3>

              <p className="text-sm font-serif italic text-pink-300 mb-6">
                "Just kidding! We're not turning back now!"
              </p>

              <RomanticButton onClick={handleProceed} fullWidth size="lg" icon={Sparkles}>
                Continue To Question ❤️
              </RomanticButton>
            </motion.div>
          )}
        </AnimatePresence>
      </GlassCard>
    </div>
  );
};
