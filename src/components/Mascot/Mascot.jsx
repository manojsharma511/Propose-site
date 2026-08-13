import React from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { motion } from 'framer-motion';

// 9 emotional expressions for the heart mascot
const EXPRESSIONS = {
  happy: {
    eyes: [[36, 40, 3.5, 3.5], [64, 40, 3.5, 3.5]],
    mouth: "M 40 58 Q 50 68 60 58",
    blush: false, eyebrows: false, closed: false
  },
  curious: {
    eyes: [[36, 40, 3.5, 3.5], [64, 38, 3.5, 3.5]],
    mouth: "M 42 60 Q 50 66 58 60",
    blush: false, eyebrows: true, closed: false
  },
  laughing: {
    eyes: [[36, 42, 0, 0], [64, 42, 0, 0]],
    eyesClosed: true,
    mouth: "M 38 56 Q 50 72 62 56 Z",
    fill: '#1A0C1E', blush: true, eyebrows: false
  },
  surprised: {
    eyes: [[36, 37, 4.5, 4.5], [64, 37, 4.5, 4.5]],
    mouth: "M 46 60 A 4 5 0 1 0 54 60 A 4 5 0 1 0 46 60",
    blush: false, eyebrows: true, closed: false
  },
  excited: {
    starEyes: true,
    mouth: "M 36 56 Q 50 74 64 56 Z",
    fill: '#1A0C1E', blush: true, eyebrows: true
  },
  shy: {
    eyes: [[36, 42, 3.5, 3.5], [64, 42, 3.5, 3.5]],
    mouth: "M 44 60 Q 50 64 56 60",
    blush: true, eyebrows: false, closed: false
  },
  confident: {
    sunglasses: true,
    mouth: "M 40 60 Q 50 68 60 60",
    blush: false
  },
  dramatic: {
    eyes: [[36, 38, 3.5, 3.5], [64, 38, 3.5, 3.5]],
    mouth: "M 42 64 Q 50 58 58 64",
    tear: true, eyebrows: true, blush: false
  },
  embarrassed: {
    eyes: [[36, 44, 3.5, 3.5], [64, 44, 3.5, 3.5]],
    mouth: "M 42 62 Q 50 58 58 62",
    blush: true, eyebrows: true, closed: false
  }
};

const SIZE_MAP = { sm: 'w-12 h-12', md: 'w-20 h-20 md:w-24 md:h-24', lg: 'w-28 h-28 md:w-36 md:h-36' };

export const Mascot = ({ size = 'md', emotion: propEmotion = null, className = '' }) => {
  const { mascotEmotion } = useExperience();
  const emotion = propEmotion || mascotEmotion || 'happy';
  const exp = EXPRESSIONS[emotion] || EXPRESSIONS.happy;

  const bounceAnim = ['excited', 'happy', 'laughing'].includes(emotion)
    ? { y: [0, -10, 0] }
    : emotion === 'shy'
    ? { rotate: [0, -5, 5, 0] }
    : {};

  return (
    <motion.div
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      animate={bounceAnim}
      transition={{ repeat: Infinity, duration: emotion === 'excited' ? 0.6 : 2.5, ease: 'easeInOut' }}
      className={`relative inline-block select-none cursor-pointer ${SIZE_MAP[size]} ${className}`}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_6px_16px_rgba(255,79,129,0.5)]">
        <defs>
          <linearGradient id="hg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF6596" />
            <stop offset="50%" stopColor="#FF4F81" />
            <stop offset="100%" stopColor="#D62B5E" />
          </linearGradient>
        </defs>
        {/* Heart body */}
        <path d="M50 88 C20 65 5 45 5 28 C5 12 18 5 32 5 C41 5 47 10 50 16 C53 10 59 5 68 5 C82 5 95 12 95 28 C95 45 80 65 50 88Z" fill="url(#hg)" />
        {/* Highlight */}
        <ellipse cx="35" cy="24" rx="10" ry="7" fill="white" opacity="0.15" transform="rotate(-30 35 24)" />

        {/* Blush cheeks */}
        {exp.blush && <>
          <ellipse cx="26" cy="54" rx="8" ry="5" fill="#FF8FA8" opacity="0.7" />
          <ellipse cx="74" cy="54" rx="8" ry="5" fill="#FF8FA8" opacity="0.7" />
        </>}

        {/* Eyes */}
        {exp.sunglasses ? (
          <g fill="#1A0C1E">
            <rect x="24" y="33" width="22" height="14" rx="5" />
            <rect x="54" y="33" width="22" height="14" rx="5" />
            <line x1="46" y1="39" x2="54" y2="39" stroke="#1A0C1E" strokeWidth="3" />
          </g>
        ) : exp.eyesClosed ? (
          <g stroke="#1A0C1E" strokeWidth="3" strokeLinecap="round" fill="none">
            <path d="M30 42 Q37 36 44 42" />
            <path d="M56 42 Q63 36 70 42" />
          </g>
        ) : exp.starEyes ? (
          <>
            <text x="35" y="46" fontSize="13" textAnchor="middle" fill="#FFD700">★</text>
            <text x="65" y="46" fontSize="13" textAnchor="middle" fill="#FFD700">★</text>
          </>
        ) : (
          (exp.eyes || []).map(([cx, cy, rx, ry], i) => (
            <g key={i}>
              <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#1A0C1E" />
              <circle cx={cx - 1.5} cy={cy - 1.5} r="1.2" fill="white" />
            </g>
          ))
        )}

        {/* Tear */}
        {exp.tear && <ellipse cx="72" cy="52" rx="2" ry="4" fill="#38BDF8" opacity="0.85" />}

        {/* Eyebrows */}
        {exp.eyebrows && (
          <g stroke="#1A0C1E" strokeWidth="2.5" strokeLinecap="round">
            <line x1="29" y1="31" x2="42" y2="29" />
            <line x1="71" y1="31" x2="58" y2="29" />
          </g>
        )}

        {/* Mouth */}
        {exp.mouth && (
          <path
            d={exp.mouth}
            fill={exp.fill || 'none'}
            stroke="#1A0C1E"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
    </motion.div>
  );
};
