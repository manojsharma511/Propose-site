import React, { useState } from 'react';
import { useExperience } from '../context/ExperienceContext';
import { memories } from '../data/memories';
import { GlassCard } from './ui/GlassCard';
import { RomanticButton } from './ui/RomanticButton';
import { MapPin, Calendar, ChevronRight, ChevronLeft, Heart, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const MemorySwipe = () => {
  const { nextStep } = useExperience();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imgErrors, setImgErrors] = useState({});

  const currentMemory = memories[currentIndex];
  const isLastMemory = currentIndex === memories.length - 1;

  const handleNext = () => {
    if (isLastMemory) {
      nextStep();
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-lg mx-auto text-center">
      <div className="mb-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-semibold border border-pink-500/30">
          <Heart className="w-3.5 h-3.5 fill-pink-400" />
          <span>Do You Remember This?</span>
        </span>
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mt-2">
          One of my favorite memories ❤️
        </h2>
      </div>

      {/* Memory Card Container */}
      <GlassCard glow className="w-full py-6 px-5 md:p-8 relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentMemory.id}
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -50, scale: 0.95 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="flex flex-col items-center"
          >
            {/* Image Container */}
            <div className="w-full h-56 md:h-64 rounded-2xl overflow-hidden relative mb-5 border border-white/10 group shadow-lg">
              {!imgErrors[currentMemory.id] ? (
                <img
                  src={currentMemory.image}
                  alt={currentMemory.title}
                  onError={() => setImgErrors((prev) => ({ ...prev, [currentMemory.id]: true }))}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className={`w-full h-full bg-gradient-to-br ${currentMemory.accentColor} flex flex-col items-center justify-center p-6 text-pink-200 border border-pink-500/20`}>
                  <ImageIcon className="w-12 h-12 text-pink-400 mb-2 opacity-80" />
                  <span className="text-sm font-serif font-bold text-white mb-1">{currentMemory.title}</span>
                  <span className="text-xs text-pink-300/80">{currentMemory.location}</span>
                </div>
              )}
              
              {/* Badge overlay */}
              <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-xs font-mono text-pink-300">
                {currentMemory.date}
              </div>
            </div>

            {/* Title & Metadata */}
            <h3 className="text-xl font-serif font-bold text-white mb-2">
              {currentMemory.title}
            </h3>

            <div className="flex items-center justify-center gap-4 text-xs text-pink-300/80 mb-3">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-pink-400" />
                {currentMemory.location}
              </span>
            </div>

            {/* Description */}
            <p className="text-sm text-pink-100/90 leading-relaxed mb-6 font-sans">
              "{currentMemory.description}"
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Dots & Nav Bar */}
        <div className="flex items-center justify-between pt-4 border-t border-pink-500/20 w-full">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className={`p-2.5 rounded-full border border-pink-500/30 text-pink-300 transition-all ${
              currentIndex === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:bg-white/10 active:scale-95'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Dots Indicator */}
          <div className="flex items-center gap-1.5">
            {memories.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === currentIndex ? 'w-6 bg-pink-500 shadow-glow-pink' : 'w-2 bg-white/20'
                }`}
              />
            ))}
          </div>

          <RomanticButton
            onClick={handleNext}
            size="sm"
            icon={ChevronRight}
          >
            {isLastMemory ? 'Coffee Date? ☕' : 'Next'}
          </RomanticButton>
        </div>
      </GlassCard>
    </div>
  );
};
