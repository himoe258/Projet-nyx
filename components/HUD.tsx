
import React from 'react';
import type { PlayerStats } from '../types';
import { BrainIcon, XpIcon, CurrencyIcon } from './icons';

interface HUDProps {
  stats: PlayerStats;
}

const HUD = ({ stats }: HUDProps) => {
  const stressPercentage = (stats.stress / 100) * 100;
  const xpPercentage = (stats.xp / stats.xpToNextLevel) * 100;

  const getStressColor = () => {
    if (stressPercentage < 40) return 'bg-cyan-400';
    if (stressPercentage < 75) return 'bg-yellow-400';
    return 'bg-red-600';
  };
  
  const stressColor = getStressColor();

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black/50 backdrop-blur-sm p-4 border-t border-gray-800 z-30">
      <div className="container mx-auto flex justify-between items-center gap-4 md:gap-8">
        {/* Stress Meter */}
        <div className="flex-1 flex items-center gap-3">
          <BrainIcon className={`w-6 h-6 flex-shrink-0 ${stressPercentage > 75 ? 'text-red-500 animate-pulse' : 'text-cyan-400'}`} />
          <div className="w-full bg-gray-700/50 rounded-full h-4 border border-gray-600">
            <div
              className={`h-full rounded-full transition-all duration-500 ${stressColor} ${stressPercentage > 75 ? 'animate-pulse' : ''}`}
              style={{ width: `${stressPercentage}%` }}
            ></div>
          </div>
          <span className="text-lg font-bold w-16 text-right">{Math.round(stressPercentage)}%</span>
        </div>

        {/* XP and Level */}
        <div className="flex-1 hidden md:flex items-center gap-3">
          <span className="text-lg font-bold">NIV. {stats.level}</span>
          <div className="w-full bg-gray-700/50 rounded-full h-2">
            <div
              className="bg-purple-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${xpPercentage}%` }}
            ></div>
          </div>
           <XpIcon className="w-5 h-5 text-purple-400" />
        </div>
        
        {/* Currency */}
        <div className="flex items-center gap-2">
          <CurrencyIcon className="w-6 h-6 text-green-400" />
          <span className="text-lg font-bold">{stats.currency}</span>
        </div>
      </div>
    </div>
  );
};

export default HUD;