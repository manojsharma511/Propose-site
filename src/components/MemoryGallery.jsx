import React, { useState } from 'react';
import { useExperience } from '../context/ExperienceContext';
import { memories } from '../data/memories';
import { GlassCard } from './ui/GlassCard';
import { RomanticButton } from './ui/RomanticButton';
import { LightboxModal } from './LightboxModal';
import { Heart, Sparkles, Mail, Image as ImageIcon } from 'lucide-react';
import { motion } from 'framer-motion';

export const MemoryGallery = () => {
  const { nextStep } = useExperience();
  const [selectedId, setSelectedId] = useState(null);
  const [imgErrors, setImgErrors] = useState({});

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-4xl mx-auto text-center">
      <div className="mb-6">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-semibold border border-pink-500/30">
          <Sparkles className="w-3.5 h-3.5 text-pink-400" />
          <span>Interactive Photo Album</span>
        </span>
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mt-2">
          Our Little Universe ❤️
        </h2>
        <p className="text-xs md:text-sm text-pink-200/70">Tap any memory to view full size</p>
      </div>

      <GlassCard glow className="w-full py-8 px-4 md:p-8">
        {/* Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          {memories.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              onClick={() => setSelectedId(item.id)}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group cursor-pointer rounded-2xl overflow-hidden glass-card border border-white/10 relative h-48 md:h-52 flex flex-col justify-end p-4 shadow-lg"
            >
              {!imgErrors[item.id] ? (
                <img
                  src={item.image}
                  alt={item.title}
                  onError={() => setImgErrors((prev) => ({ ...prev, [item.id]: true }))}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              ) : (
                <div className={`absolute inset-0 bg-gradient-to-br ${item.accentColor} flex flex-col items-center justify-center p-4 text-pink-200`}>
                  <ImageIcon className="w-10 h-10 text-pink-400/80 mb-2" />
                  <span className="text-xs font-serif font-bold text-white text-center">{item.title}</span>
                </div>
              )}

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent pointer-events-none" />

              {/* Memory info overlay */}
              <div className="relative z-10 text-left">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-pink-500/30 text-pink-200 border border-pink-400/30">
                  {item.date}
                </span>
                <h4 className="text-sm font-serif font-bold text-white mt-1 group-hover:text-pink-300 transition-colors">
                  {item.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <RomanticButton onClick={nextStep} fullWidth size="lg" icon={Mail}>
          Open Love Letter 💌
        </RomanticButton>
      </GlassCard>

      {/* Lightbox Modal */}
      <LightboxModal
        selectedId={selectedId}
        onClose={() => setSelectedId(null)}
        onSelect={(id) => setSelectedId(id)}
      />
    </div>
  );
};
