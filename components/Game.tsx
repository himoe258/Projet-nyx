import React, { useState, useCallback, useEffect } from 'react';
import type { PlayerStats, LoreFragment, InvestigationArea } from '../types';
import { LoreFragmentType, GameScreen } from '../types';
import { INVESTIGATION_AREAS } from '../constants';
import { generateLoreFragment } from '../services/geminiService';
import HUD from './HUD';
import Jumpscare from './Jumpscare';
import { DocumentIcon, AudioIcon, GhostIcon, AlertTriangleIcon, CctvIcon, SyringeIcon } from './icons';

interface GameProps {
  stats: PlayerStats;
  setStats: React.Dispatch<React.SetStateAction<PlayerStats>>;
  setScreen: (screen: GameScreen) => void;
  showLevelUp: () => void;
}

const LoreTypeIcon = ({ type }: { type: LoreFragmentType }) => {
  const commonClass = "w-8 h-8 mr-4 flex-shrink-0";
  switch (type) {
    case LoreFragmentType.DOCUMENT:
      return <DocumentIcon className={`${commonClass} text-yellow-200`} />;
    case LoreFragmentType.AUDIO_LOG:
      return <AudioIcon className={`${commonClass} text-cyan-300`} />;
    case LoreFragmentType.ENTITY_EVENT:
      return <GhostIcon className={`${commonClass} text-red-500`} />;
    case LoreFragmentType.ENVIRONMENTAL_CUE:
      return <CctvIcon className={`${commonClass} text-gray-400`} />;
    case LoreFragmentType.SYSTEM_ERROR:
      return <AlertTriangleIcon className={`${commonClass} text-orange-500`} />;
    default:
      return null;
  }
};

const Game = ({ stats, setStats, showLevelUp, setScreen }: GameProps) => {
  const [log, setLog] = useState<LoreFragment[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeJumpscare, setActiveJumpscare] = useState(false);
  const [currentArea, setCurrentArea] = useState<InvestigationArea | null>(null);
  const [evacTimer, setEvacTimer] = useState<number | null>(null);

  useEffect(() => {
    if (stats.stress >= 100 && evacTimer === null) {
      setEvacTimer(30);
    }
  }, [stats.stress, evacTimer]);

  useEffect(() => {
    if (evacTimer === null || evacTimer <= 0) return;

    const interval = setInterval(() => {
      setEvacTimer(prev => {
        if (prev !== null && prev > 1) {
          return prev - 1;
        } else {
          clearInterval(interval);
          setScreen(GameScreen.RESCUE);
          return 0;
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [evacTimer, setScreen]);
  
  const useAdrenalineShot = () => {
    if (stats.inventory.adrenalineShots > 0) {
        setStats(prev => ({
            ...prev,
            stress: Math.max(0, prev.stress - 50),
            inventory: {
                ...prev.inventory,
                adrenalineShots: prev.inventory.adrenalineShots - 1
            }
        }))
    }
  };

  const handleInvestigation = useCallback(async (area: InvestigationArea) => {
    if (isLoading || stats.stress >= 100) return;
    
    setIsLoading(true);
    setCurrentArea(area);

    const fragment = await generateLoreFragment(area.name, log, stats);

    if (fragment) {
      setStats(prevStats => {
        let stressImpact = fragment.stress_impact;
        // Talisman effect: 15% chance to nullify stress
        if (prevStats.inventory.hasTalisman && stressImpact > 0 && Math.random() < 0.15) {
            fragment.content += " ... Mais une étrange chaleur émanant de votre talisman semble repousser la peur.";
            stressImpact = 0;
        }

        const newStress = Math.min(100, prevStats.stress + stressImpact - (prevStats.skills.stressResistance * 0.5));
        const newXp = prevStats.xp + fragment.xp_gain;
        const newCurrency = prevStats.currency + fragment.currency_gain;

        if (newStress >= 95 && prevStats.stress < 95) {
          setActiveJumpscare(true);
        }
        
        let newLevel = prevStats.level;
        let xpForNext = prevStats.xpToNextLevel;
        let finalXp = newXp;

        if (newXp >= prevStats.xpToNextLevel) {
          newLevel += 1;
          finalXp = newXp - prevStats.xpToNextLevel;
          xpForNext = Math.floor(prevStats.xpToNextLevel * 1.5);
          setTimeout(showLevelUp, 1500);
        }

        return {
          ...prevStats,
          stress: newStress,
          xp: finalXp,
          xpToNextLevel: xpForNext,
          level: newLevel,
          currency: newCurrency,
        };
      });

      setLog(prevLog => [fragment, ...prevLog].slice(0, 20));
    }
    
    setIsLoading(false);
    setCurrentArea(null);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoading, stats, log, setStats, showLevelUp]);

  const stressEffectClass = stats.stress > 70 ? 'blur-sm grayscale' : stats.stress > 50 ? 'grayscale-[50%]' : '';

  return (
    <div className={`w-full h-screen bg-black text-white transition-all duration-1000 ${stressEffectClass}`}>
      {activeJumpscare && <Jumpscare onFinish={() => setActiveJumpscare(false)} />}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-20"></div>
      
      <main className="container mx-auto p-4 md:p-8 relative z-10 h-full flex flex-col md:flex-row gap-8 pb-32">
        {/* Left Panel: Investigation Areas */}
        <div className="md:w-1/3 flex-shrink-0 bg-black/30 backdrop-blur-sm border border-gray-800 p-4 rounded-lg flex flex-col">
          <h2 className="text-2xl font-bold text-red-500 border-b-2 border-red-700 pb-2 mb-4">SITES D'INVESTIGATION</h2>
          <div className="space-y-3 flex-1">
            {INVESTIGATION_AREAS.map(area => (
              <button
                key={area.id}
                onClick={() => handleInvestigation(area)}
                disabled={isLoading || stats.stress >= 100}
                className="w-full text-left p-4 bg-gray-900/50 border border-gray-700 rounded-md hover:bg-red-900/50 hover:border-red-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <h3 className="text-lg font-bold flex items-center">
                    {currentArea?.id === area.id && isLoading && <div className="w-4 h-4 border-2 border-dashed border-white rounded-full animate-spin mr-3"></div>}
                    {area.name}
                </h3>
                <p className="text-sm text-gray-400">{area.description}</p>
              </button>
            ))}
             {stats.stress >= 100 && (
                <div className="p-4 bg-red-900/80 border border-red-500 rounded-md text-center mt-3">
                    <h3 className="text-xl font-bold text-white glitch">PANNE SYSTÈME</h3>
                    <p className="text-red-200">NIVEAUX DE STRESS CRITIQUES. ÉVACUATION IMMÉDIATE.</p>
                    {evacTimer !== null && (
                      <p className="text-2xl font-bold text-white mt-2 animate-pulse">
                          Arrivée des secours dans : {evacTimer}s
                      </p>
                    )}
                </div>
             )}
          </div>
           {/* Consumables */}
           <div className="mt-4 pt-4 border-t border-gray-700">
             <h3 className="text-lg font-bold text-cyan-400 mb-2">CONSOMMABLES</h3>
             <button
                onClick={useAdrenalineShot}
                disabled={stats.inventory.adrenalineShots <= 0 || isLoading || stats.stress === 0}
                className="w-full flex items-center justify-between p-3 bg-cyan-900/50 border border-cyan-700 rounded-md hover:bg-cyan-800/50 hover:border-cyan-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
             >
                <div className="flex items-center">
                    <SyringeIcon className="w-6 h-6 mr-3 text-cyan-300"/>
                    <div>
                        <p className="font-bold">Injection d'Adrénaline</p>
                        <p className="text-xs text-gray-400">Réduit le stress de 50 points.</p>
                    </div>
                </div>
                <span className="text-xl font-bold bg-gray-800 px-3 py-1 rounded-md">{stats.inventory.adrenalineShots}</span>
             </button>
           </div>
        </div>

        {/* Right Panel: Log */}
        <div className="md:w-2/3 flex-1 flex flex-col bg-black/30 backdrop-blur-sm border border-gray-800 p-4 rounded-lg">
           <h2 className="text-2xl font-bold text-cyan-400 border-b-2 border-cyan-600 pb-2 mb-4">JOURNAL DE L'ENQUÊTEUR</h2>
           <div className="flex-1 overflow-y-auto pr-2 space-y-4">
            {log.length === 0 && !isLoading && (
                <div className="text-center text-gray-500 h-full flex flex-col justify-center items-center">
                    <CctvIcon className="w-16 h-16 mb-4"/>
                    <p>L'air est lourd de silence.</p>
                    <p>Commencez votre enquête en sélectionnant un site.</p>
                </div>
            )}
            {isLoading && log.length === 0 && (
                 <div className="text-center text-gray-400 h-full flex flex-col justify-center items-center">
                    <div className="w-8 h-8 border-4 border-dashed border-white rounded-full animate-spin mb-4"></div>
                    <p>Recherche de signatures paranormales dans {currentArea?.name}...</p>
                 </div>
            )}
            {log.map((entry, index) => (
                <div key={index} className={`bg-gray-900/50 border-l-4 p-4 rounded-r-lg ${entry.type === LoreFragmentType.ENTITY_EVENT ? 'border-red-500 animate-pulse' : 'border-gray-600'}`}>
                    <div className="flex items-start">
                        <LoreTypeIcon type={entry.type} />
                        <div>
                            <h3 className="font-bold text-lg text-white">{entry.title}</h3>
                            <p className="font-special-elite text-gray-300 leading-relaxed">{entry.content}</p>
                            <div className="text-xs text-gray-500 mt-2 flex gap-4">
                                <span>Stress : <span className="font-bold text-red-400">+{entry.stress_impact}</span></span>
                                <span>XP : <span className="font-bold text-purple-400">+{entry.xp_gain}</span></span>
                                <span>EC : <span className="font-bold text-green-400">+{entry.currency_gain}</span></span>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
           </div>
        </div>
      </main>
      
      <HUD stats={stats} />
    </div>
  );
};

export default Game;