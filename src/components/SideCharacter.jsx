import React from 'react';
import { motion } from 'framer-motion';

// Floating side character reactions
// Used around the viewport to fill empty space with personality
export const SideCharacter = ({ side = 'left', emotion = 'happy', text = null, animate = true }) => {
  const emojis = {
    happy: '🥰',
    laughing: '😂',
    emotional: '🥹',
    shy: '😳',
    shocked: '🤯',
    celebrate: '🎉',
    love: '❤️',
    sad: '😭',
    curious: '👀',
    hype: '💋'
  };

  const emoji = emojis[emotion] || '❤️';
  const xPos = side === 'left' ? 'left-3 md:left-6' : 'right-3 md:right-6';

  return (
    <motion.div
      className={`fixed ${xPos} top-1/2 -translate-y-1/2 flex flex-col items-center gap-2 z-20 pointer-events-none`}
      initial={{ opacity: 0, x: side === 'left' ? -30 : 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <motion.div
        animate={animate ? { y: [0, -8, 0] } : {}}
        transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
        className="text-3xl md:text-4xl filter drop-shadow-lg"
      >
        {emoji}
      </motion.div>
      {text && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-pink-500/30 backdrop-blur-sm border border-pink-400/30 rounded-xl px-2 py-1 text-[10px] font-semibold text-pink-200 text-center max-w-[70px] leading-tight"
        >
          {text}
        </motion.div>
      )}
    </motion.div>
  );
};

// Reaction engine overlay — shows emoji bursts on triggerReaction()
export const ReactionBurst = ({ type }) => {
  const configs = {
    laugh: { emojis: ['😂', '😂', '😂', '🤣'], color: 'text-amber-300' },
    sad: { emojis: ['😭', '💔', '🥺'], color: 'text-blue-300' },
    love: { emojis: ['❤️', '💕', '🥰', '💗'], color: 'text-pink-400' },
    shock: { emojis: ['🤯', '😱', '👀'], color: 'text-purple-300' },
    celebrate: { emojis: ['🎉', '💋', '❤️', '😍', '✨'], color: 'text-yellow-300' },
    shy: { emojis: ['😳', '🙈', '💕'], color: 'text-pink-300' }
  };
  const cfg = configs[type] || configs.love;
  if (!type) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {cfg.emojis.map((e, i) => (
        <motion.div
          key={i}
          className={`absolute text-2xl md:text-3xl ${cfg.color}`}
          style={{ left: `${15 + Math.random() * 70}%`, top: `${20 + Math.random() * 60}%` }}
          initial={{ opacity: 0, scale: 0, y: 0 }}
          animate={{ opacity: [0, 1, 1, 0], scale: [0, 1.2, 1, 0], y: -80 }}
          transition={{ duration: 1.8, delay: i * 0.15 }}
        >
          {e}
        </motion.div>
      ))}
    </div>
  );
};
