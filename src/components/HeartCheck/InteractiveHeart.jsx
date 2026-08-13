import React, { useState, useEffect } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { Mascot } from '../Mascot/Mascot';
import { Heart, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const InteractiveHeart = () => {
  const { nextChapter, setMascotEmotion } = useExperience();
  const { playHeartbeat, playSparkle } = useSoundEffects();
  const [taps, setTaps] = useState(0);
  const [glow, setGlow] = useState(1);
  const [hearts, setHearts] = useState([]);

  useEffect(() => { setMascotEmotion('happy'); }, []);

  const handleTap = () => {
    const newTaps = taps + 1;
    setTaps(newTaps);
    playHeartbeat();
    setGlow(g => Math.min(g + 0.3, 3));
    // Spawn floating heart
    const id = Date.now();
    setHearts(h => [...h, { id, x: Math.random() * 60 - 30 }]);
    setTimeout(() => setHearts(h => h.filter(x => x.id !== id)), 1200);
    if (newTaps === 1) setMascotEmotion('surprised');
    if (newTaps === 3) setMascotEmotion('excited');
    if (newTaps >= 5) setMascotEmotion('laughing');
  };

  const getComment = () => {
    if (taps === 0) return "Is dil ko ek baar touch karo...";
    if (taps < 3) return "Ek baar aur 🥹";
    if (taps < 6) return "Okay... dil ko achha lag raha hai 😂❤️";
    return "Okay... I think you like this. 😂❤️";
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-md mx-auto text-center">
      <GlassCard glow className="w-full py-10">
        <Mascot size="sm" className="mb-4" />

        <p className="text-sm text-pink-200/80 mb-8">{getComment()}</p>

        {/* Interactive Heart */}
        <div className="relative flex justify-center mb-8">
          {hearts.map(h => (
            <motion.div
              key={h.id}
              className="absolute text-xl text-pink-400 pointer-events-none"
              initial={{ opacity: 1, y: 0, x: h.x }}
              animate={{ opacity: 0, y: -70, scale: 1.5 }}
              transition={{ duration: 1.1, ease: 'easeOut' }}
            >
              ❤️
            </motion.div>
          ))}

          <motion.button
            onClick={handleTap}
            whileTap={{ scale: 0.88 }}
            animate={{ scale: [1, 1 + glow * 0.05, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 + 0.2 * (taps || 1), ease: 'easeInOut' }}
            className="w-32 h-32 rounded-full bg-gradient-to-tr from-pink-600 to-rose-400 flex items-center justify-center shadow-glow-lg cursor-pointer select-none"
            style={{ filter: `drop-shadow(0 0 ${Math.min(glow * 20, 50)}px rgba(255, 79, 129, 0.8))` }}
          >
            <Heart className="w-16 h-16 text-white fill-white" />
          </motion.button>
        </div>

        {taps > 0 && (
          <p className="text-xs font-mono text-pink-300 mb-6">
            {taps} {taps === 1 ? 'tap' : 'taps'} ❤️
          </p>
        )}

        {taps >= 3 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <RomanticButton onClick={() => { playSparkle(); nextChapter(); }} fullWidth size="lg" icon={ArrowRight}>
              Aage chalo ❤️
            </RomanticButton>
          </motion.div>
        )}
      </GlassCard>
    </div>
  );
};
