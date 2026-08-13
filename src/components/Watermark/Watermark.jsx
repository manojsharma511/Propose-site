import React from 'react';
import { romanticConfig } from '../../data/config';

export const Watermark = () => {
  const creator = romanticConfig.creator;
  if (!creator.enabled) return null;

  return (
    <div className="fixed bottom-1 right-2 z-30 pointer-events-none select-none text-[10px] font-mono text-pink-300/40 text-right leading-tight tracking-tight">
      <p>{creator.watermarkText}</p>
      <p>{creator.watermarkSubtext}</p>
    </div>
  );
};
