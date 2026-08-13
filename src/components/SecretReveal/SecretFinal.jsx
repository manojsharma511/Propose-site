import React, { useState } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { romanticConfig } from '../../data/config';
import { Mascot } from '../Mascot/Mascot';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { RotateCcw, Key } from 'lucide-react';
import { motion } from 'framer-motion';

export const SecretFinal = () => {
  const { resetExperience, setMascotEmotion, secretTaps, setSecretTaps } = useExperience();
  const { playPop, playSparkle } = useSoundEffects();
  const [secretMsg, setSecretMsg] = useState(null);

  const cfg = romanticConfig.secretSurprise;

  const handleSecretTap = () => {
    const next = secretTaps + 1;
    setSecretTaps(next);
    playPop();
    if (next === 1) setSecretMsg("Tumne ye bhi dhoond liya? 👀");
    else if (next === 2) setSecretMsg("Accha...");
    else if (next === cfg.tapsRequired) {
      setSecretMsg(cfg.message);
      setMascotEmotion('excited');
    }
  };

  const handleReplay = () => { playSparkle(); resetExperience(); };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-md mx-auto text-center">
      <GlassCard glow className="w-full py-12 px-6 md:p-12">
        <Mascot size="md" emotion="laughing" className="mb-4" />

        <div className="space-y-2 mb-6">
          <p className="text-sm font-serif italic text-pink-200">"Kuch stories likhi jaati hain..."</p>
          <p className="text-sm font-serif italic text-pink-200">"Kuch stories jee jaati hain..."</p>
          <h2 className="text-2xl font-serif font-bold text-white">
            "Aur kuch... <span className="text-pink-400">code ki jaati hain. 😂❤️</span>"
          </h2>
        </div>

        <div className="p-4 rounded-2xl bg-white/5 border border-pink-500/20 text-sm font-mono text-pink-200 mb-6">
          "Made with love, thoda pagalpan, aur bahut saara code. 😂"
        </div>

        <div className="text-2xl font-serif font-extrabold text-pink-300 text-glow mb-2">
          ❤️ THE BEGINNING
        </div>
        <p className="text-xs text-pink-200/60 mb-6">Ending nahi... ye shuruaat hai.</p>

        {/* Secret Easter Egg */}
        <motion.button
          onClick={handleSecretTap}
          whileTap={{ scale: 0.85 }}
          className="w-8 h-8 rounded-full bg-pink-500/20 border border-pink-400/30 text-sm flex items-center justify-center mx-auto mb-4 cursor-pointer"
        >
          ❤️
        </motion.button>
        {secretMsg && (
          <motion.p
            initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
            className="text-sm font-serif italic text-pink-300 mb-4"
          >
            "{secretMsg}"
          </motion.p>
        )}

        <RomanticButton onClick={handleReplay} fullWidth size="lg" icon={RotateCcw}>
          Ek baar aur? 😏❤️
        </RomanticButton>
      </GlassCard>
    </div>
  );
};
