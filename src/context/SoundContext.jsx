import React, { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const SoundContext = createContext(null);

export const SoundProvider = ({ children }) => {
  const [soundFxEnabled, setSoundFxEnabled] = useLocalStorage('romantic_sound_fx', true);
  const [musicEnabled, setMusicEnabled] = useLocalStorage('romantic_music', true);
  const [voiceEnabled, setVoiceEnabled] = useLocalStorage('romantic_voice', true);

  const toggleSoundFx = () => setSoundFxEnabled((prev) => !prev);
  const toggleMusic = () => setMusicEnabled((prev) => !prev);
  const toggleVoice = () => setVoiceEnabled((prev) => !prev);

  return (
    <SoundContext.Provider
      value={{
        soundFxEnabled,
        musicEnabled,
        voiceEnabled,
        toggleSoundFx,
        toggleMusic,
        toggleVoice
      }}
    >
      {children}
    </SoundContext.Provider>
  );
};

export const useSound = () => {
  const context = useContext(SoundContext);
  if (!context) {
    throw new Error('useSound must be used within a SoundProvider');
  }
  return context;
};
