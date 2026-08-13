import React from 'react';
import { motion } from 'framer-motion';

export const GlassCard = ({ children, className = '', glow = false, ...props }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.97 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`relative glass-card rounded-3xl p-6 md:p-8 border border-white/10 ${
        glow ? 'shadow-glow-pink' : ''
      } ${className}`}
      {...props}
    >
      {/* Top subtle highlight line */}
      <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-pink-400/30 to-transparent pointer-events-none" />
      {children}
    </motion.div>
  );
};
