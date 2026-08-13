import { useState, useEffect, useRef } from 'react';
import { useSound } from '../context/SoundContext';

export const useSpeech = () => {
  const { voiceEnabled } = useSound();
  const [speaking, setSpeaking] = useState(false);
  const [voices, setVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState(null);
  const synthRef = useRef(null);

  useEffect(() => {
    if ('speechSynthesis' in window) {
      synthRef.current = window.speechSynthesis;
      
      const updateVoices = () => {
        const available = synthRef.current.getVoices();
        setVoices(available);
        if (available.length > 0 && !selectedVoice) {
          const englishVoice = available.find(v => v.lang.startsWith('en') && (v.name.includes('Natural') || v.name.includes('Samantha') || v.name.includes('Google') || v.name.includes('Karen'))) || available[0];
          setSelectedVoice(englishVoice);
        }
      };

      updateVoices();
      if (synthRef.current.onvoiceschanged !== undefined) {
        synthRef.current.onvoiceschanged = updateVoices;
      }
    }
  }, []);

  const speak = (text, pitch = 1.0, rate = 0.95) => {
    if (!voiceEnabled || !synthRef.current || !text) return;
    try {
      synthRef.current.cancel(); // Stop current speech
      const utterance = new SpeechSynthesisUtterance(text);
      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }
      utterance.pitch = pitch;
      utterance.rate = rate;

      utterance.onstart = () => setSpeaking(true);
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => setSpeaking(false);

      synthRef.current.speak(utterance);
    } catch (e) {
      console.warn("TTS Speech failed:", e);
      setSpeaking(false);
    }
  };

  const stop = () => {
    if (synthRef.current) {
      synthRef.current.cancel();
      setSpeaking(false);
    }
  };

  return {
    speak,
    stop,
    speaking,
    voices,
    selectedVoice,
    setSelectedVoice
  };
};
