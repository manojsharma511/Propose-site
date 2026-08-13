import React, { useState, useRef, useEffect } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { motion, useSpring, useTransform } from 'framer-motion';

const DODGE_TEXTS = [
  "Arre rukooo 😂",
  "Itni aasani se nahi. 😌",
  "Nice try. 😂",
  "NO button bhi sharma gaya. 😂",
  "Bas karo yaar 😂❤️"
];

const DODGE_ANIMATIONS = [
  { x: 80, y: 0 },
  { x: -80, y: 0 },
  { x: 0, y: -80 },
  { x: 60, y: 60 },
  { x: -60, y: -60 }
];

export const PlayfulNoButton = ({ onNoClick, disabled = false, allowDodge = false }) => {
  const { noClickCount, handleNoClick, triggerReaction } = useExperience();
  const { playPop } = useSoundEffects();
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [dodgeText, setDodgeText] = useState('');
  const [showDodgeText, setShowDodgeText] = useState(false);
  const btnRef = useRef(null);
  const dodgeCount = useRef(0);

  // After 3 NO clicks, enable dodge behavior
  const shouldDodge = allowDodge && noClickCount >= 3;

  const handleClick = () => {
    handleNoClick();
    playPop();
    triggerReaction('sad');

    if (shouldDodge) {
      // Dodge!
      const idx = dodgeCount.current % DODGE_ANIMATIONS.length;
      const txtIdx = dodgeCount.current % DODGE_TEXTS.length;
      setPosition(DODGE_ANIMATIONS[idx]);
      setDodgeText(DODGE_TEXTS[txtIdx]);
      setShowDodgeText(true);
      dodgeCount.current++;
      setTimeout(() => setShowDodgeText(false), 1800);
    } else {
      if (onNoClick) onNoClick();
    }
  };

  // Desktop: detect cursor proximity and pre-dodge when cursor gets close
  useEffect(() => {
    if (!shouldDodge || !btnRef.current) return;
    const handleMouseMove = (e) => {
      const btn = btnRef.current;
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 60) {
        const idx = dodgeCount.current % DODGE_ANIMATIONS.length;
        setPosition(DODGE_ANIMATIONS[idx]);
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [shouldDodge]);

  return (
    <div className="relative inline-block">
      <motion.button
        ref={btnRef}
        animate={{ x: position.x, y: position.y }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        onClick={handleClick}
        disabled={disabled}
        className="relative px-6 py-3 rounded-full border border-white/20 bg-white/5 text-pink-200 text-sm font-semibold transition-all hover:bg-white/10 active:scale-95 backdrop-blur-sm"
        whileTap={{ scale: shouldDodge ? 1 : 0.95 }}
      >
        {noClickCount >= 3 ? "NO 😭" : "NO 😭"}
      </motion.button>

      {showDodgeText && (
        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.8 }}
          animate={{ opacity: 1, y: -35, scale: 1 }}
          exit={{ opacity: 0 }}
          className="absolute left-1/2 -translate-x-1/2 -top-2 bg-pink-500/90 text-white text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap shadow-glow-pink pointer-events-none z-50"
        >
          {dodgeText}
        </motion.div>
      )}
    </div>
  );
};
