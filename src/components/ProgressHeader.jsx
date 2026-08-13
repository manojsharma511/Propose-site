import React from 'react';
import { useExperience } from '../context/ExperienceContext';
import { Sparkles, RotateCcw } from 'lucide-react';

export const ProgressHeader = () => {
  const { currentChapter, totalChapters, resetExperience } = useExperience();

  const activeStep = currentChapter + 1;
  const progressPercent = Math.round((activeStep / totalChapters) * 100);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 py-3 md:px-8 md:py-4 pointer-events-none">
      <div className="max-w-4xl mx-auto flex items-center justify-between pointer-events-auto">
        {/* Brand & Chapter Info */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-pink-500/20 text-xs font-medium text-pink-200">
          <Sparkles className="w-3.5 h-3.5 text-pink-400 animate-pulse" />
          <span>Chapter</span>
          <span className="text-pink-400 font-mono">
            {String(activeStep).padStart(2, '0')} / {String(totalChapters).padStart(2, '0')}
          </span>
        </div>

        {/* Minimal Progress Bar */}
        <div className="hidden sm:flex items-center gap-1.5 max-w-[200px] w-full mx-4">
          <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-pink-500 to-rose-400 transition-all duration-500 ease-out rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Restart Button */}
        {currentChapter > 0 && (
          <button
            onClick={resetExperience}
            title="Start Over"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-pink-200 hover:text-white border border-white/10 text-xs transition-colors duration-200 backdrop-blur-md"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">Restart</span>
          </button>
        )}
      </div>
    </header>
  );
};
