import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SoundProvider } from './context/SoundContext';
import { ExperienceProvider } from './context/ExperienceContext';
import { RomanticExperience } from './pages/RomanticExperience';

export default function App() {
  return (
    <SoundProvider>
      <ExperienceProvider>
        <RomanticExperience />
        <Analytics />
      </ExperienceProvider>
    </SoundProvider>
  );
}
