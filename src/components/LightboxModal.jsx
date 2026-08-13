import React, { useEffect } from 'react';
import { memories } from '../data/memories';
import { X, ChevronLeft, ChevronRight, MapPin, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const LightboxModal = ({ selectedId, onClose, onSelect }) => {
  if (selectedId === null) return null;

  const currentIndex = memories.findIndex((m) => m.id === selectedId);
  const memory = memories[currentIndex] || memories[0];

  const handleNext = (e) => {
    e.stopPropagation();
    const nextIdx = (currentIndex + 1) % memories.length;
    onSelect(memories[nextIdx].id);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    const prevIdx = (currentIndex - 1 + memories.length) % memories.length;
    onSelect(memories[prevIdx].id);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext(e);
      if (e.key === 'ArrowLeft') handlePrev(e);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 md:p-8"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Previous Button */}
        <button
          onClick={handlePrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Next Button */}
        <button
          onClick={handleNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Main Lightbox Content Card */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="max-w-3xl w-full glass-card rounded-3xl overflow-hidden border border-white/20 flex flex-col md:flex-row shadow-2xl max-h-[85vh]"
        >
          {/* Image Side */}
          <div className="md:w-3/5 h-64 md:h-auto bg-black/60 relative flex items-center justify-center overflow-hidden">
            <img
              src={memory.image}
              alt={memory.title}
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
              className="w-full h-full object-cover"
            />
            <div className="hidden w-full h-full bg-gradient-to-br from-pink-900/80 to-purple-950 flex-col items-center justify-center p-6 text-pink-300">
              <ImageIcon className="w-16 h-16 mb-2 text-pink-400 opacity-75" />
              <span className="font-serif font-bold text-white text-lg">{memory.title}</span>
            </div>
          </div>

          {/* Details Side */}
          <div className="md:w-2/5 p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
            <div>
              <span className="px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 font-mono text-xs font-semibold border border-pink-400/30">
                {memory.date}
              </span>

              <h3 className="text-2xl font-serif font-bold text-white mt-3 mb-2">
                {memory.title}
              </h3>

              <div className="flex items-center gap-1.5 text-xs text-pink-300/80 mb-4">
                <MapPin className="w-3.5 h-3.5 text-pink-400" />
                <span>{memory.location}</span>
              </div>

              <p className="text-sm text-pink-100/90 leading-relaxed font-sans">
                "{memory.description}"
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-pink-500/20 text-xs text-pink-300/60 font-mono">
              Memory {currentIndex + 1} of {memories.length}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
