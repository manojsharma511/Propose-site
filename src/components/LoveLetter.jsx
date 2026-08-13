import React, { useState } from 'react';
import { useExperience } from '../context/ExperienceContext';
import { useSoundEffects } from '../hooks/useSoundEffects';
import { romanticConfig } from '../data/config';
import { GlassCard } from './ui/GlassCard';
import { RomanticButton } from './ui/RomanticButton';
import { Mascot } from './Mascot/Mascot';
import { ArrowRight } from 'lucide-react';

import { motion } from 'framer-motion';

export const LoveLetter = () => {
  const { nextChapter, setMascotEmotion } = useExperience();
  const { playPop, playSparkle } = useSoundEffects();
  const [opened, setOpened] = useState(false);
  const [lineIdx, setLineIdx] = useState(0);
  const letter = romanticConfig.loveLetter;

  const handleOpen = () => {
    setOpened(true);
    playPop();
    setMascotEmotion('emotional');
    const iv = setInterval(() => {
      setLineIdx(i => {
        if (i < letter.lines.length) return i + 1;
        clearInterval(iv);
        return i;
      });
    }, 700);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-md mx-auto text-center">
      <GlassCard glow className="w-full py-10 px-6 md:p-10">
        {!opened ? (
          <div className="flex flex-col items-center gap-6">
            <motion.div
              animate={{ y: [0, -10, 0], rotate: [0, 3, -3, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              className="text-7xl"
            >
              💌
            </motion.div>
            <h2 className="text-2xl font-serif font-bold text-white">Ek last cheez...</h2>
            <p className="text-sm text-pink-200/80 italic">Ek chhotti si chitthi bachi hai.</p>
            <RomanticButton onClick={handleOpen} fullWidth size="lg">
              Kholo ❤️
            </RomanticButton>
          </div>
        ) : (
          <div className="text-left space-y-4">
            <p className="text-sm font-serif font-bold text-pink-300">{letter.salutation}</p>
            <div className="space-y-2">
              {letter.lines.slice(0, lineIdx).map((line, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`font-serif text-sm ${line.length < 15 ? 'text-pink-300 text-base font-semibold' : 'text-pink-100 italic'}`}
                >
                  {line}
                </motion.p>
              ))}
            </div>

            {lineIdx >= letter.lines.length && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4 pt-4 border-t border-pink-500/20">
                <p className="text-xs font-serif text-pink-300">{letter.closing}</p>
                <p className="text-sm font-bold font-serif text-white">{letter.signature}</p>
                <Mascot size="sm" emotion="shy" className="mx-auto" />
                <RomanticButton onClick={() => { playSparkle(); nextChapter(); }} fullWidth icon={ArrowRight}>
                  Ek aur surprise hai 👀
                </RomanticButton>
              </motion.div>
            )}
          </div>
        )}
      </GlassCard>
    </div>
  );
};
