import React from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { romanticConfig } from '../../data/config';
import { GlassCard } from '../ui/GlassCard';
import { Code, Phone, User, Heart, X, Sparkles, Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const CreatorPanel = () => {
  const { showCreatorPanel, setShowCreatorPanel } = useExperience();
  const creator = romanticConfig.creator;

  if (!creator.enabled) return null;

  return (
    <>
      {/* Floating Trigger Button 👨‍💻 */}
      <motion.button
        onClick={() => setShowCreatorPanel(true)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-4 left-4 z-40 px-3.5 py-2 rounded-full bg-black/60 backdrop-blur-md border border-pink-500/30 text-pink-200 hover:text-white text-xs font-semibold flex items-center gap-2 shadow-lg transition-all"
        title="Who made this?"
      >
        <span className="text-sm">👨‍💻</span>
        <span className="hidden xs:inline">Who made this?</span>
      </motion.button>

      {/* Side Drawer Modal */}
      <AnimatePresence>
        {showCreatorPanel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowCreatorPanel(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex justify-end p-4 md:p-6"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md h-full glass-card rounded-3xl p-6 md:p-8 flex flex-col justify-between overflow-y-auto border border-pink-500/30 shadow-2xl relative"
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-pink-500/20">
                <div className="flex items-center gap-2 text-pink-300 font-mono text-xs font-semibold">
                  <Terminal className="w-4 h-4 text-pink-400" />
                  <span>Behind The Scenes</span>
                </div>
                <button
                  onClick={() => setShowCreatorPanel(false)}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Creator Profile */}
              <div className="my-6 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-pink-600 to-rose-400 p-0.5 shadow-glow-pink">
                    <div className="w-full h-full rounded-[14px] bg-slate-950 flex items-center justify-center text-2xl">
                      👨‍💻
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-serif font-bold text-white">
                      {creator.name}
                    </h3>
                    <p className="text-xs font-mono text-pink-400 flex items-center gap-1 mt-0.5">
                      <Code className="w-3.5 h-3.5" />
                      {creator.role}
                    </p>
                  </div>
                </div>

                {/* Contact Card */}
                <div className="p-4 rounded-2xl bg-white/5 border border-pink-500/20 space-y-2 font-mono text-xs text-pink-200">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-pink-400" />
                    <span>Phone: {creator.phone}</span>
                  </div>
                </div>

                {/* Developer Note */}
                <div className="p-4 rounded-2xl bg-gradient-to-br from-pink-500/10 to-purple-500/10 border border-pink-400/30 relative">
                  <Sparkles className="w-4 h-4 text-amber-300 absolute top-3 right-3" />
                  <p className="text-xs font-mono text-pink-300 font-semibold mb-1">Developer's Note:</p>
                  <p className="text-xs text-pink-100/90 leading-relaxed font-sans italic">
                    "{creator.devNote}"
                  </p>
                </div>

                {/* Floating Code Backdrop snippet */}
                <div className="p-3 rounded-xl bg-slate-950 font-mono text-[10px] text-pink-400/70 border border-pink-500/20 overflow-x-auto">
                  <code>
                    {`const love = new Experience({\n  developer: "${creator.name}",\n  passion: "100%",\n  bugs: 0\n});`}
                  </code>
                </div>
              </div>

              {/* Footer */}
              <div className="pt-4 border-t border-pink-500/20 text-center text-xs text-pink-300/60 font-mono flex items-center justify-center gap-1">
                <span>Made with</span>
                <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500" />
                <span>& code.</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
