import React from 'react';
import { motion } from 'framer-motion';

export const RomanticButton = ({
  children,
  onClick,
  variant = 'primary', // 'primary' | 'secondary' | 'outline' | 'ghost'
  size = 'md', // 'sm' | 'md' | 'lg'
  icon: Icon,
  className = '',
  disabled = false,
  fullWidth = false,
  type = 'button',
  ...props
}) => {
  const baseStyles = 'relative inline-flex items-center justify-center font-medium transition-all duration-300 rounded-full select-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-pink-500/50 min-h-[44px] min-w-[44px]';

  const variants = {
    primary: 'glass-button text-white font-semibold text-shadow shadow-glow-pink',
    secondary: 'bg-white/10 hover:bg-white/20 text-pink-200 border border-pink-400/30 backdrop-blur-md',
    outline: 'bg-transparent text-pink-300 hover:text-white border border-pink-500/50 hover:border-pink-400 hover:bg-pink-500/10',
    ghost: 'bg-transparent text-pink-300 hover:text-white hover:bg-white/5'
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm gap-2',
    md: 'px-6 py-3 text-base gap-2.5',
    lg: 'px-8 py-4 text-lg gap-3 font-semibold'
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.03 }}
      whileTap={{ scale: disabled ? 1 : 0.96 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      } ${className}`}
      {...props}
    >
      {Icon && <Icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />}
      <span>{children}</span>
    </motion.button>
  );
};
