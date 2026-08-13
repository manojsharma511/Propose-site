import React from 'react';
import { SoundProvider } from './context/SoundContext';
import { ExperienceProvider } from './context/ExperienceContext';
import { RomanticExperience } from './pages/RomanticExperience';

export default function App() {
  return (
    <SoundProvider>
      <ExperienceProvider>
        <RomanticExperience />
      </ExperienceProvider>
    </SoundProvider>
  );
}
