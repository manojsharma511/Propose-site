import React, { createContext, useContext, useState, useCallback } from 'react';

const ExperienceContext = createContext(null);

// Chapter map for the story
// 0  = Intro (Ek Second...)
// 1  = LOVE.EXE Terminal
// 2  = Search Scene
// 3  = Proposal #1 (Too Early) + Funny Glitch
// 4  = Funny Scenes (Good Night, 5 Mins, I'm Fine, Food)
// 5  = Proposal #2 (Match Found 100%)
// 6  = Mascot Micro-Cards (romantic moments)
// 7  = Proposal #3 (Coding Git Deploy)
// 8  = Proposal #4 (Notification)
// 9  = Proposal #5 (Envelope)
// 10 = Proposal #6 (Mascot Flower)
// 11 = Proposal #7 (Voice Note)
// 12 = Interactive Heart
// 13 = Proposal #8 (Heart Pulse)
// 14 = Running Joke Proposals (Last/Final/FINAL_FINAL)
// 15 = Serious Transition (Ab thoda serious)
// 16 = Proposal #10 (Real Love Message)
// 17 = Constellation Memory Universe
// 18 = Love Radio
// 19 = Grand Final Proposal Build-Up
// 20 = GRAND FINAL PROPOSAL
// 21 = YES Celebration
// 22 = Relationship Counter
// 23 = Love Letter
// 24 = Secret Final & Replay
// 25 = Made By — Creator Profile
export const TOTAL_CHAPTERS = 26;

export const ExperienceProvider = ({ children }) => {
  const [currentChapter, setCurrentChapter] = useState(0);
  const [proposalCount, setProposalCount] = useState(0);
  const [proposalAnswer, setProposalAnswer] = useState(null); // 'YES' | null
  const [noClickCount, setNoClickCount] = useState(0);
  const [yesEarly, setYesEarly] = useState(false); // YES clicked before grand proposal
  const [mascotEmotion, setMascotEmotion] = useState('happy');
  const [showCreatorPanel, setShowCreatorPanel] = useState(false);
  const [secretTaps, setSecretTaps] = useState(0);
  const [reactionType, setReactionType] = useState(null); // 'laugh' | 'sad' | 'love' | 'shock' | 'celebrate'

  const incrementProposalCount = useCallback(() => {
    setProposalCount(prev => prev + 1);
  }, []);

  const handleNoClick = useCallback(() => {
    setNoClickCount(prev => prev + 1);
  }, []);

  const triggerReaction = useCallback((type) => {
    setReactionType(type);
    setTimeout(() => setReactionType(null), 3000);
  }, []);

  const nextChapter = useCallback(() => {
    setCurrentChapter(prev => Math.min(prev + 1, TOTAL_CHAPTERS - 1));
  }, []);

  const goToChapter = useCallback((idx) => {
    if (idx >= 0 && idx < TOTAL_CHAPTERS) setCurrentChapter(idx);
  }, []);

  const resetExperience = useCallback(() => {
    setCurrentChapter(0);
    setProposalCount(0);
    setProposalAnswer(null);
    setNoClickCount(0);
    setYesEarly(false);
    setMascotEmotion('happy');
    setSecretTaps(0);
    setReactionType(null);
  }, []);

  return (
    <ExperienceContext.Provider value={{
      currentChapter, totalChapters: TOTAL_CHAPTERS,
      proposalCount, setProposalCount, incrementProposalCount,
      proposalAnswer, setProposalAnswer,
      noClickCount, handleNoClick,
      yesEarly, setYesEarly,
      mascotEmotion, setMascotEmotion,
      showCreatorPanel, setShowCreatorPanel,
      secretTaps, setSecretTaps,
      reactionType, triggerReaction,
      nextChapter, goToChapter, resetExperience
    }}>
      {children}
    </ExperienceContext.Provider>
  );
};

export const useExperience = () => {
  const ctx = useContext(ExperienceContext);
  if (!ctx) throw new Error('useExperience must be used inside ExperienceProvider');
  return ctx;
};
