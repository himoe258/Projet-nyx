
import React from 'react';
import type { PlayerStats } from '../types';
import { SKILL_DESCRIPTIONS, SKILL_NAMES } from '../constants';

interface LevelUpProps {
  onClose: () => void;
  stats: PlayerStats;
  onSkillUpgrade: (skill: keyof PlayerStats['skills']) => void;
}

const LevelUp = ({ onClose, stats, onSkillUpgrade }: LevelUpProps) => {
    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <div className="w-full max-w-lg bg-gray-900 border-2 border-purple-500 rounded-lg shadow-lg shadow-purple-500/20 text-center p-8">
                <h2 className="text-4xl font-bold text-purple-400 mb-2 glitch">NIVEAU SUPÉRIEUR !</h2>
                <p className="text-xl text-white mb-6">Vous avez atteint le Niveau <span className="font-bold">{stats.level}</span>.</p>
                <p className="text-gray-300 mb-6">Votre résilience augmente. Sélectionnez un attribut à améliorer.</p>
                
                <div className="space-y-4">
                    {(Object.keys(stats.skills) as Array<keyof PlayerStats['skills']>).map(skillKey => (
                        <button 
                            key={skillKey} 
                            onClick={() => {
                                onSkillUpgrade(skillKey);
                                onClose();
                            }}
                            className="w-full text-left p-4 bg-gray-800 border border-gray-700 rounded-md hover:bg-purple-900/50 hover:border-purple-600 transition-all duration-200"
                        >
                            <h3 className="text-lg font-bold text-white">{SKILL_NAMES[skillKey]}</h3>
                            <p className="text-sm text-gray-400 mb-2">{SKILL_DESCRIPTIONS[skillKey]}</p>
                            <div className="flex items-center gap-2">
                                <span className="text-gray-500">Actuel : Niv. {stats.skills[skillKey]}</span>
                                <span className="text-green-400 font-bold">→ Niv. {stats.skills[skillKey] + 1}</span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LevelUp;