import React, { Suspense, lazy } from 'react';
import { useExperience } from '../context/ExperienceContext';
import { AudioPlayer } from '../components/AudioPlayer';
import { Watermark } from '../components/Watermark/Watermark';
import { Mascot } from '../components/Mascot/Mascot';
import { SideCharacter, ReactionBurst } from '../components/SideCharacter';
import { AnimatePresence, motion } from 'framer-motion';

// Lazy load all chapters for fast startup
const SecretIntro = lazy(() => import('../components/Intro/SecretIntro').then(m => ({ default: m.SecretIntro })));
const LoveTerminal = lazy(() => import('../components/LoveTerminal/LoveTerminal').then(m => ({ default: m.LoveTerminal })));
const SearchScene = lazy(() => import('../components/Search/SearchScene').then(m => ({ default: m.SearchScene })));
const ProposalBeat = lazy(() => import('../components/Proposal/ProposalBeat').then(m => ({ default: m.ProposalBeat })));
const FunnyScenes = lazy(() => import('../components/FunnyScenes/FunnyScenes').then(m => ({ default: m.FunnyScenes })));
const MicroCards = lazy(() => import('../components/RomanticMoments/MicroCards').then(m => ({ default: m.MicroCards })));
const ProposalJokes = lazy(() => import('../components/Proposal/ProposalJokes').then(m => ({ default: m.ProposalJokes })));
const SeriousTransition = lazy(() => import('../components/SeriousTransition').then(m => ({ default: m.SeriousTransition })));
const MemoryUniverse = lazy(() => import('../components/MemoryUniverse/MemoryUniverse').then(m => ({ default: m.MemoryUniverse })));
const LoveRadio = lazy(() => import('../components/MusicPlayer/LoveRadio').then(m => ({ default: m.LoveRadio })));
const GrandProposal = lazy(() => import('../components/Proposal/GrandProposal').then(m => ({ default: m.GrandProposal })));
const CelebrationScreen = lazy(() => import('../components/Celebration/CelebrationScreen').then(m => ({ default: m.CelebrationScreen })));
const RelationshipCounter = lazy(() => import('../components/RelationshipCounter/RelationshipCounter').then(m => ({ default: m.RelationshipCounter })));
const LoveLetter = lazy(() => import('../components/LoveLetter').then(m => ({ default: m.LoveLetter })));
const SecretFinal = lazy(() => import('../components/SecretReveal/SecretFinal').then(m => ({ default: m.SecretFinal })));
const InteractiveHeart = lazy(() => import('../components/HeartCheck/InteractiveHeart').then(m => ({ default: m.InteractiveHeart })));
const MadeBy = lazy(() => import('../components/MadeBy/MadeBy').then(m => ({ default: m.MadeBy })));

// Chapter configuration — maps chapter index to component + side character settings
const CHAPTERS = [
  // 0: Cold open
  { component: () => <SecretIntro />, left: null, right: null, bg: 'dark' },
  // 1: Terminal (npm run love)
  { component: () => <LoveTerminal />, left: 'curious', right: null, bg: 'dark' },
  // 2: Search / 100% match
  { component: () => <SearchScene />, left: 'curious', right: 'hype', bg: 'dark' },
  // 3: Proposal #1 - Too Early
  { component: () => <ProposalBeat beatId={1} />, left: 'shocked', right: 'laughing', bg: 'dark' },
  // 4: Funny Scenes
  { component: () => <FunnyScenes />, left: 'laughing', right: 'laughing', bg: 'dark' },
  // 5: Proposal #2 - Match Found
  { component: () => <ProposalBeat beatId={2} />, left: 'happy', right: 'hype', bg: 'dark' },
  // 6: Micro Cards
  { component: () => <MicroCards />, left: 'happy', right: 'love', bg: 'dark' },
  // 7: Proposal #3 - Coding
  { component: () => <ProposalBeat beatId={3} />, left: 'laughing', right: 'shocked', bg: 'dark' },
  // 8: Proposal #4 - Notification
  { component: () => <ProposalBeat beatId={4} />, left: 'curious', right: 'hype', bg: 'dark' },
  // 9: Proposal #5 - Envelope
  { component: () => <ProposalBeat beatId={5} />, left: 'emotional', right: 'love', bg: 'dark' },
  // 10: Proposal #6 - Mascot Flower
  { component: () => <ProposalBeat beatId={6} />, left: 'shy', right: 'laughing', bg: 'dark' },
  // 11: Proposal #7 - Voice Note
  { component: () => <ProposalBeat beatId={7} />, left: 'emotional', right: 'love', bg: 'dark' },
  // 12: Interactive Heart
  { component: () => <InteractiveHeart />, left: 'happy', right: 'love', bg: 'dark' },
  // 13: Proposal #8 - Heart Pulse
  { component: () => <ProposalBeat beatId={8} />, left: 'happy', right: 'hype', bg: 'dark' },
  // 14: Running Joke proposals 9 — "Last proposal / FINAL_FINAL_v2"
  { component: () => <ProposalJokes />, left: 'laughing', right: 'laughing', bg: 'dark' },
  // 15: Serious Transition
  { component: () => <SeriousTransition />, left: null, right: null, bg: 'darker' },
  // 16: Proposal #10 - Real love message
  { component: () => <ProposalBeat beatId={10} />, left: 'emotional', right: 'love', bg: 'dark' },
  // 17: Memory Universe Constellation
  { component: () => <MemoryUniverse />, left: 'happy', right: 'love', bg: 'dark' },
  // 18: Love Radio
  { component: () => <LoveRadio />, left: 'happy', right: 'love', bg: 'dark' },
  // 19-20: (skip direct access – 19 is part of grand proposal build up)
  // 19: [placeholder – merged into GrandProposal build up]
  { component: () => <GrandProposal />, left: null, right: null, bg: 'darker' },
  // 20: Grand Final Proposal (same as above — chapters 19+20 merged)
  { component: () => <GrandProposal />, left: null, right: null, bg: 'darker' },
  // 21: Celebration
  { component: () => <CelebrationScreen />, left: 'celebrate', right: 'celebrate', bg: 'dark' },
  // 22: Relationship Counter
  { component: () => <RelationshipCounter />, left: 'happy', right: 'love', bg: 'dark' },
  // 23: Love Letter
  { component: () => <LoveLetter />, left: 'emotional', right: 'love', bg: 'dark' },
  // 24: Secret Final
  { component: () => <SecretFinal />, left: 'laughing', right: 'love', bg: 'dark' },
  // 25: Made By — Creator Profile
  { component: () => <MadeBy />, left: 'happy', right: 'love', bg: 'dark' },
];

const SIDE_CHAR_TEXTS = {
  laughing: '😂 Haha',
  love: '❤️ Awww',
  hype: '💋 YES!',
  shocked: '🤯 Wait...',
  emotional: '🥹 Omg',
  happy: '😊 Cute!',
  celebrate: '🎉 YESSS!',
  curious: '👀',
  shy: '😳 Aww'
};

const ChapterLoader = () => (
  <div className="flex items-center justify-center min-h-[50vh]">
    <div className="flex items-center gap-3 text-pink-300 font-mono text-sm">
      <div className="w-2 h-2 rounded-full bg-pink-400 animate-bounce" />
      <div className="w-2 h-2 rounded-full bg-pink-400 animate-bounce delay-100" />
      <div className="w-2 h-2 rounded-full bg-pink-400 animate-bounce delay-200" />
    </div>
  </div>
);

export const RomanticExperience = () => {
  const { currentChapter, reactionType, totalChapters } = useExperience();

  const chapter = CHAPTERS[Math.min(currentChapter, CHAPTERS.length - 1)];
  const isDarker = chapter?.bg === 'darker';

  return (
    <div className={`relative min-h-screen w-full transition-all duration-1000 ${isDarker ? 'bg-black' : 'bg-[#0d0510]'}`}>
      {/* Ambient gradient orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-pink-600/8 blur-[100px]" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-rose-700/8 blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-pink-800/5 blur-[120px]" />
      </div>

      {/* Side Characters */}
      {chapter?.left && (
        <SideCharacter
          key={`left-${currentChapter}`}
          side="left"
          emotion={chapter.left}
          text={SIDE_CHAR_TEXTS[chapter.left]}
        />
      )}
      {chapter?.right && (
        <SideCharacter
          key={`right-${currentChapter}`}
          side="right"
          emotion={chapter.right}
          text={SIDE_CHAR_TEXTS[chapter.right]}
        />
      )}

      {/* Reaction Burst Overlay */}
      <ReactionBurst type={reactionType} />

      {/* Chapter Progress indicator (subtle dots) */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-30 flex gap-1.5 pointer-events-none">
        {Array.from({ length: Math.min(totalChapters, 25) }).map((_, i) => (
          <div
            key={i}
            className={`rounded-full transition-all duration-500 ${
              i === currentChapter
                ? 'w-4 h-1.5 bg-pink-500 shadow-glow-pink'
                : i < currentChapter
                ? 'w-1.5 h-1.5 bg-pink-400/50'
                : 'w-1.5 h-1.5 bg-white/10'
            }`}
          />
        ))}
      </div>

      {/* Main chapter */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentChapter}
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -30, filter: 'blur(8px)' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 min-h-screen flex flex-col justify-center px-4 py-12"
        >
          <Suspense fallback={<ChapterLoader />}>
            {chapter?.component()}
          </Suspense>
        </motion.div>
      </AnimatePresence>

      {/* Background Music Player */}
      <AudioPlayer />
      <Watermark />
    </div>
  );
};
