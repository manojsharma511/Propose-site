import React, { useState } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { quizQuestions } from '../../data/quiz';
import { Mascot } from '../Mascot/Mascot';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { HelpCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const PersonalityTest = () => {
  const { nextChapter, setMascotEmotion } = useExperience();
  const { playPop, playSparkle, playVictory } = useSoundEffects();

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);

  const question = quizQuestions[currentIdx];

  const handleSelect = (idx) => {
    setSelectedOption(idx);
    playPop();
    setMascotEmotion('laughing');
  };

  const handleNextQuestion = () => {
    playSparkle();
    setSelectedOption(null);
    if (currentIdx < quizQuestions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setMascotEmotion('curious');
    } else {
      playVictory();
      nextChapter();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-lg mx-auto text-center">
      <GlassCard glow className="w-full py-8 px-6 md:p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="text-left">
            <span className="text-[10px] font-mono text-pink-400 font-bold tracking-widest uppercase">
              QUESTION {currentIdx + 1} OF {quizQuestions.length}
            </span>
            <h3 className="text-lg md:text-xl font-serif font-bold text-white">
              Personality Verification
            </h3>
          </div>
          <Mascot size="sm" />
        </div>

        {/* Question Text */}
        <div className="p-4 rounded-2xl bg-white/5 border border-pink-500/20 mb-6 text-left">
          <p className="text-sm md:text-base font-semibold text-pink-100">
            "{question.question}"
          </p>
        </div>

        {/* Options */}
        <div className="space-y-3 mb-6 text-left">
          {question.options.map((opt, i) => {
            const isSelected = selectedOption === i;
            return (
              <motion.button
                key={i}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSelect(i)}
                className={`w-full p-3.5 rounded-2xl border text-left text-xs md:text-sm font-medium transition-all flex items-center justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-pink-600/90 border-pink-400 text-white shadow-glow-pink'
                    : 'bg-white/5 hover:bg-white/10 border-white/10 text-pink-200'
                }`}
              >
                <span>{opt}</span>
                {isSelected && <CheckCircle2 className="w-4 h-4 text-white shrink-0" />}
              </motion.button>
            );
          })}
        </div>

        {/* Reaction box after selection */}
        {selectedOption !== null && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3 rounded-xl bg-pink-500/20 border border-pink-400/30 text-xs font-semibold text-pink-300 mb-6"
          >
            "{question.reaction}"
          </motion.div>
        )}

        {/* Next Button */}
        {selectedOption !== null && (
          <RomanticButton onClick={handleNextQuestion} fullWidth size="lg" icon={ArrowRight}>
            {currentIdx < quizQuestions.length - 1 ? 'Next Question →' : 'See Test Results ✨'}
          </RomanticButton>
        )}
      </GlassCard>
    </div>
  );
};
