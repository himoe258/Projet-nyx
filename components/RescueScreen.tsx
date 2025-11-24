import React from 'react';
import type { PlayerStats } from '../types';
import { INITIAL_PLAYER_STATS } from '../constants';

interface RescueScreenProps {
  onReturnToMenu: () => void;
  stats: PlayerStats;
}

const RescueScreen = ({ onReturnToMenu, stats }: RescueScreenProps) => {
  return (
    <div className="w-full h-screen flex flex-col items-center justify-center bg-black text-white p-4 animate-fadeIn">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeIn { animation: fadeIn 2s ease-in-out; }
      `}</style>
      <div className="text-center max-w-2xl">
        <h1 className="text-5xl font-bold text-cyan-400 mb-4">ÉVACUATION RÉUSSIE</h1>
        <p className="text-lg text-gray-300 mb-8">
          Les équipes de secours vous ont récupéré. Votre état mental s'est stabilisé, mais les échos de Nyx persistent.
          Votre enquête est terminée... pour l'instant.
        </p>
        <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-6 mb-8 w-full">
            <h2 className="text-2xl text-white mb-4 border-b border-gray-600 pb-2">Résumé de la mission</h2>
            <ul className="text-left space-y-2 text-lg">
                <li>Niveau final : <span className="font-bold text-purple-400">{stats.level}</span></li>
                <li>Crédits totaux : <span className="font-bold text-green-400">{stats.currency} EC</span></li>
                <li>XP finale : <span className="font-bold text-purple-400">{stats.xp} / {stats.xpToNextLevel}</span></li>
            </ul>
        </div>
        <button 
          onClick={onReturnToMenu} 
          className="px-12 py-3 text-2xl font-bold text-white bg-red-700/80 border-2 border-red-600 rounded-sm hover:bg-red-600 transition-all transform hover:scale-105"
        >
          RETOUR AU MENU PRINCIPAL
        </button>
      </div>
    </div>
  );
};

export default RescueScreen;
