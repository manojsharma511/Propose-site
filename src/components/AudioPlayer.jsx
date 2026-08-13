import React, { useState } from 'react';
import { useAudio } from '../hooks/useAudio';
import { content } from '../data/content';
import { Music, Play, Pause, Volume2, VolumeX, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const AudioPlayer = () => {
  const {
    isPlaying,
    currentTime,
    duration,
    volume,
    audioError,
    errorMessage,
    toggle,
    setVolume,
    seek
  } = useAudio(content.musicTrack.src);

  const [expanded, setExpanded] = useState(false);

  const formatTime = (secs) => {
    if (isNaN(secs) || secs === 0) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 pointer-events-auto">
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="mb-3 p-4 rounded-2xl glass-panel w-72 border border-pink-500/30 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 overflow-hidden">
                <div className="w-8 h-8 rounded-full bg-pink-500/20 flex items-center justify-center text-pink-400 shrink-0">
                  <Music className="w-4 h-4 animate-bounce" />
                </div>
                <div className="truncate">
                  <p className="text-xs font-semibold text-white truncate">
                    {content.musicTrack.title}
                  </p>
                  <p className="text-[10px] text-pink-300/70 truncate">
                    {content.musicTrack.artist}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setExpanded(false)}
                className="text-xs text-pink-300 hover:text-white px-1.5 py-0.5 rounded bg-white/5"
              >
                ✕
              </button>
            </div>

            {audioError ? (
              <div className="flex items-center gap-2 text-xs text-pink-300 bg-pink-950/40 p-2 rounded-lg border border-pink-500/20 my-2">
                <AlertCircle className="w-4 h-4 text-pink-400 shrink-0" />
                <span className="text-[11px] leading-tight">{errorMessage || "Music track missing"}</span>
              </div>
            ) : (
              <>
                {/* Seek Bar */}
                <div className="space-y-1 my-2">
                  <input
                    type="range"
                    min={0}
                    max={duration || 100}
                    value={currentTime}
                    onChange={(e) => seek(Number(e.target.value))}
                    className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-pink-500"
                  />
                  <div className="flex justify-between text-[10px] text-pink-200/60">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                  </div>
                </div>

                {/* Volume slider */}
                <div className="flex items-center gap-2 mt-2 pt-2 border-t border-white/10">
                  <button
                    onClick={() => setVolume(volume === 0 ? 0.8 : 0)}
                    className="text-pink-300 hover:text-white"
                  >
                    {volume === 0 ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-pink-400"
                  />
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Trigger Button */}
      <motion.button
        onClick={() => {
          if (!expanded) {
            setExpanded(true);
          } else {
            toggle();
          }
        }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className={`flex items-center gap-2 px-4 py-2.5 rounded-full shadow-glow-pink border transition-all duration-300 ${
          isPlaying
            ? 'bg-pink-600/90 text-white border-pink-400 shadow-lg'
            : 'bg-black/60 text-pink-200 border-pink-500/30 backdrop-blur-md hover:bg-black/80'
        }`}
      >
        <span className="relative flex h-3 w-3">
          {isPlaying && (
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75" />
          )}
          <span className={`relative inline-flex rounded-full h-3 w-3 ${isPlaying ? 'bg-pink-300' : 'bg-pink-500/50'}`} />
        </span>

        {isPlaying ? (
          <Pause className="w-4 h-4 text-white" />
        ) : (
          <Play className="w-4 h-4 text-pink-300 fill-pink-300" />
        )}

        <span className="text-xs font-semibold tracking-wide">
          {isPlaying ? 'Our Song' : 'Play Song 🎵'}
        </span>
      </motion.button>
    </div>
  );
};
