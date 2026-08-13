import React, { useState, useEffect, useRef } from 'react';
import { useExperience } from '../../context/ExperienceContext';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import { Mascot } from '../Mascot/Mascot';
import { GlassCard } from '../ui/GlassCard';
import { RomanticButton } from '../ui/RomanticButton';
import { Radio, ArrowRight, Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Time-synced lyrics for "Hauhai Aaj Pehi Baar"
// Format: { time: seconds_from_start, text: "lyric line" }
const LYRICS = [
  { time: 0,   text: "Hua hai aaj pehli baar" },
  { time: 3,   text: "Jo aise muskuraya hun" },
  { time: 6,   text: "Tumhe dekha toh jaana ye" },
  { time: 9,   text: "Ke kyun duniya mein aaya hun" },
  { time: 12,  text: "Ye jaan lekar ke ja meri" },
  { time: 15,  text: "Tumhein jeene main aaya hoon" },
  { time: 18,  text: "Main tumse ishq karne ki" },
  { time: 21,  text: "Ijazat rabb se laya hoon" },
];

const formatTime = (secs) => {
  if (!secs || isNaN(secs)) return '0:00';
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
};

export const LoveRadio = () => {
  const { nextChapter } = useExperience();
  const { playSparkle } = useSoundEffects();

  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.85);
  const [muted, setMuted] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [activeLyricIdx, setActiveLyricIdx] = useState(0);
  const lyricsRef = useRef(null);
  const activeLineRef = useRef(null);

  // ── Audio Setup ──────────────────────────────────────────────────────────────
  useEffect(() => {
    const audio = new Audio('/music/hauhai_aaj_pehi_baar.mp3');
    audioRef.current = audio;
    audio.volume = volume;
    audio.loop = true;

    audio.addEventListener('loadedmetadata', () => setDuration(audio.duration));
    audio.addEventListener('timeupdate', () => setCurrentTime(audio.currentTime));
    audio.addEventListener('error', () => setAudioError(true));

    return () => {
      audio.pause();
    };
  }, []);

  // ── Volume / Mute sync ──────────────────────────────────────────────────────
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = muted ? 0 : volume;
    }
  }, [volume, muted]);

  // ── Active lyric tracking ───────────────────────────────────────────────────
  useEffect(() => {
    let idx = 0;
    for (let i = LYRICS.length - 1; i >= 0; i--) {
      if (currentTime >= LYRICS[i].time) { idx = i; break; }
    }
    setActiveLyricIdx(idx);
  }, [currentTime]);

  // ── Scroll active lyric into view ───────────────────────────────────────────
  useEffect(() => {
    if (activeLineRef.current && lyricsRef.current) {
      activeLineRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [activeLyricIdx]);

  const togglePlay = async () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setPlaying(true);
      } catch {
        setAudioError(true);
      }
    }
  };

  const seek = (e) => {
    const val = Number(e.target.value);
    if (audioRef.current) audioRef.current.currentTime = val;
    setCurrentTime(val);
  };

  const progress = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] w-full px-4 max-w-lg mx-auto text-center">
      <GlassCard glow className="w-full">
        <Mascot size="sm" emotion="happy" className="mb-4" />

        {/* Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-bold border border-pink-400/30 mb-3">
          <Radio className="w-3.5 h-3.5 text-pink-400" />
          Love Radio 🎵
        </div>

        <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-1">
          Hauhai Aaj Pehi Baar
        </h2>
        <p className="text-xs text-pink-200/70 mb-5 italic">"Apna gaana... ❤️"</p>

        {/* ── Visualizer ────────────────────────────────────────────────── */}
        <div className="flex items-end justify-center gap-1 h-10 mb-5">
          {[40, 70, 30, 90, 55, 80, 45, 100, 60, 35, 75, 50].map((h, i) => (
            <motion.div
              key={i}
              animate={playing ? { height: [`${h * 0.3}%`, `${h}%`, `${h * 0.3}%`] } : { height: '15%' }}
              transition={{ repeat: Infinity, duration: 0.7 + i * 0.07, ease: 'easeInOut' }}
              className="w-1.5 bg-gradient-to-t from-pink-600 to-rose-300 rounded-full"
            />
          ))}
        </div>

        {/* ── Player Controls ────────────────────────────────────────────── */}
        <div className="p-4 rounded-2xl bg-white/5 border border-pink-500/20 mb-5">
          {/* Seek bar */}
          <div className="mb-3">
            <input
              type="range"
              min={0}
              max={duration || 100}
              value={currentTime}
              onChange={seek}
              className="w-full h-1.5 rounded-lg appearance-none cursor-pointer accent-pink-500 bg-white/20"
            />
            <div className="flex justify-between text-[10px] text-pink-200/60 mt-1">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Play / Volume row */}
          <div className="flex items-center gap-3 justify-center">
            <button
              onClick={() => setMuted(m => !m)}
              className="text-pink-300 hover:text-white transition-colors"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <input
              type="range" min={0} max={1} step={0.05} value={volume}
              onChange={e => setVolume(Number(e.target.value))}
              className="w-24 h-1 rounded-lg appearance-none cursor-pointer accent-pink-400 bg-white/20"
            />

            <motion.button
              onClick={togglePlay}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className={`ml-2 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all ${
                playing
                  ? 'bg-gradient-to-br from-pink-500 to-rose-500 shadow-glow-pink'
                  : 'bg-white/10 border border-pink-400/40'
              }`}
            >
              {playing
                ? <Pause className="w-5 h-5 text-white fill-white" />
                : <Play className="w-5 h-5 text-pink-300 fill-pink-300" />
              }
            </motion.button>
          </div>

          {audioError && (
            <p className="text-xs text-rose-300/80 mt-2 italic">Gaana load nahi hua... but story toh chalti rahegi ❤️</p>
          )}
        </div>

        {/* ── Lyrics Panel ───────────────────────────────────────────────── */}
        <div
          ref={lyricsRef}
          className="h-36 overflow-y-auto rounded-xl bg-black/30 border border-pink-500/15 px-4 py-3 mb-5 space-y-2 scroll-smooth"
          style={{ scrollbarWidth: 'none' }}
        >
          {LYRICS.map((lyric, i) => (
            <motion.p
              key={i}
              ref={i === activeLyricIdx ? activeLineRef : null}
              animate={i === activeLyricIdx
                ? { scale: 1.08, opacity: 1, color: '#FF6596' }
                : { scale: 1, opacity: 0.35, color: '#f9a8d4' }
              }
              transition={{ duration: 0.4 }}
              className="text-sm font-serif leading-relaxed cursor-pointer select-none"
              onClick={() => {
                if (audioRef.current) {
                  audioRef.current.currentTime = lyric.time;
                  setCurrentTime(lyric.time);
                }
              }}
            >
              {lyric.text}
            </motion.p>
          ))}
        </div>

        <RomanticButton
          onClick={() => { playSparkle(); nextChapter(); }}
          fullWidth
          size="lg"
          icon={ArrowRight}
        >
          Ek aur cheez baaki hai... 💭
        </RomanticButton>
      </GlassCard>
    </div>
  );
};
