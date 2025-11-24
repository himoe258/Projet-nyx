import React, { useState, useCallback, useEffect, useRef } from 'react';
import { GameScreen, type PlayerStats, type ShopItem } from './types';
import { INITIAL_PLAYER_STATS } from './constants';
import SplashScreen from './components/SplashScreen';
import Game from './components/Game';
import Shop from './components/Shop';
import LevelUp from './components/LevelUp';
import RescueScreen from './components/RescueScreen';
import { SaveIcon, VolumeOffIcon, VolumeUpIcon } from './components/icons';

const SAVE_KEY = 'projetNyxSaveData';

const MainMenu = ({ onContinue, onNewGame, onShop, onSave, isSaveFound, isMuted, onToggleMute }: { 
  onContinue: () => void;
  onNewGame: () => void;
  onShop: () => void; 
  onSave: () => void;
  isSaveFound: boolean;
  isMuted: boolean;
  onToggleMute: () => void;
}) => (
  <div className="w-full h-screen flex flex-col items-center justify-center bg-black">
    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/contaminated.png')] opacity-10"></div>
    <div className="absolute top-4 right-4 flex gap-4 z-20">
      <button onClick={onSave} className="p-2 text-gray-400 hover:text-white transition-colors" aria-label="Sauvegarder la progression">
          <SaveIcon className="w-8 h-8"/>
      </button>
       <button onClick={onToggleMute} className="p-2 text-gray-400 hover:text-white transition-colors" aria-label="Couper le son">
          {isMuted ? <VolumeOffIcon className="w-8 h-8"/> : <VolumeUpIcon className="w-8 h-8"/>}
      </button>
    </div>
    <div className="text-center relative z-10 p-4">
      <h1 className="text-6xl md:text-8xl font-bold text-white mb-2">
        PROJET <span className="text-red-600 glitch-2">NYX</span>
      </h1>
      <p className="text-gray-400 mb-12">Votre santé mentale est une ressource. Dépensez-la judicieusement.</p>
      <div className="space-y-4 flex flex-col items-center w-80">
        {isSaveFound && (
          <button 
            onClick={onContinue} 
            className="w-full px-12 py-3 text-2xl font-bold text-white bg-red-700/80 border-2 border-red-600 rounded-sm hover:bg-red-600 hover:shadow-lg hover:shadow-red-500/20 transition-all transform hover:scale-105"
          >
            CONTINUER L'ENQUÊTE
          </button>
        )}
        <button 
          onClick={onNewGame} 
          className="w-full px-10 py-2 text-xl font-bold text-white border-2 border-gray-600 rounded-sm hover:bg-gray-700/50 hover:border-gray-500 transition-all"
        >
          {isSaveFound ? 'NOUVELLE ENQUÊTE (Réinitialiser)' : 'DÉMARRER L\'ENQUÊTE'}
        </button>
        <button 
          onClick={onShop} 
          className="w-full px-10 py-2 text-xl font-bold text-cyan-300 border-2 border-cyan-700/80 rounded-sm hover:bg-cyan-600/20 hover:border-cyan-500 transition-all"
        >
          Accès au Vendeur
        </button>
      </div>
    </div>
  </div>
);

const App = () => {
  const [screen, setScreen] = useState<GameScreen>(GameScreen.SPLASH);
  const [stats, setStats] = useState<PlayerStats>(INITIAL_PLAYER_STATS);
  const [isShopVisible, setIsShopVisible] = useState(false);
  const [isLevelUpVisible, setIsLevelUpVisible] = useState(false);
  const [isSaveFound, setIsSaveFound] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const playAudio = useCallback(() => {
    if (audioRef.current && audioRef.current.paused) {
        audioRef.current.play().catch(e => console.error("Audio play failed", e));
    }
  }, []);

  useEffect(() => {
    const audioElement = document.getElementById('bg-music') as HTMLAudioElement;
    if (audioElement) {
        audioRef.current = audioElement;
        audioRef.current.muted = isMuted;
    }

    const savedData = localStorage.getItem(SAVE_KEY);
    if (savedData) {
      setStats(JSON.parse(savedData));
      setIsSaveFound(true);
    }
  }, [isMuted]);
  
  const handleSaveGame = useCallback(() => {
    localStorage.setItem(SAVE_KEY, JSON.stringify(stats));
    setIsSaveFound(true);
    // Optional: show a small confirmation message
  }, [stats]);
  
  const handleToggleMute = () => {
    setIsMuted(prev => {
        const newMuted = !prev;
        if(audioRef.current) audioRef.current.muted = newMuted;
        return newMuted;
    });
    playAudio();
  };

  const handleLevelUp = useCallback(() => {
    setIsLevelUpVisible(true);
  }, []);

  const handleSkillUpgrade = (skill: keyof PlayerStats['skills']) => {
    setStats(prev => ({
      ...prev,
      skills: {
        ...prev.skills,
        [skill]: prev.skills[skill] + 1
      }
    }));
  };
  
  const handleReturnToMenu = () => {
    handleSaveGame();
    setIsLevelUpVisible(false);
    setIsShopVisible(false);
    setScreen(GameScreen.MENU);
  };

  const handleStartGame = (isNew: boolean) => {
    playAudio();
    if(isNew) {
      localStorage.removeItem(SAVE_KEY);
      setStats(INITIAL_PLAYER_STATS);
      setIsSaveFound(false);
    } else {
      setStats(prev => ({...prev, stress: 0}));
    }
    setScreen(GameScreen.GAME);
  };
  
  const handlePurchase = (item: ShopItem) => {
    if (stats.currency < item.price) return;

    let newStats = { ...stats, currency: stats.currency - item.price };

    switch(item.id) {
        case 'adrenaline':
            newStats.inventory.adrenalineShots += 1;
            break;
        case 'talisman':
            newStats.inventory.hasTalisman = true;
            break;
        case 'skill_stress':
            newStats.skills.stressResistance += 1;
            break;
        case 'skill_detection':
            newStats.skills.paranormalDetection += 1;
            break;
        case 'skill_evasion':
            newStats.skills.evasion += 1;
            break;
        default:
            return; // Don't charge for unknown items or cosmetics
    }
    setStats(newStats);
  };

  const renderScreen = () => {
    switch (screen) {
      case GameScreen.SPLASH:
        return <SplashScreen onFinished={() => { setScreen(GameScreen.MENU); playAudio(); }} />;
      case GameScreen.MENU:
        return <MainMenu 
          onContinue={() => handleStartGame(false)} 
          onNewGame={() => handleStartGame(true)}
          onShop={() => setIsShopVisible(true)}
          onSave={handleSaveGame}
          isSaveFound={isSaveFound}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
        />;
      case GameScreen.GAME:
        return <Game stats={stats} setStats={setStats} setScreen={setScreen} showLevelUp={handleLevelUp} />;
      case GameScreen.RESCUE:
        return <RescueScreen stats={stats} onReturnToMenu={handleReturnToMenu} />;
      default:
        return <MainMenu onContinue={() => handleStartGame(false)} onNewGame={() => handleStartGame(true)} onShop={() => setIsShopVisible(true)} onSave={handleSaveGame} isSaveFound={isSaveFound} isMuted={isMuted} onToggleMute={handleToggleMute}/>;
    }
  };

  return (
    <div className="bg-black w-full h-full" onClick={playAudio}>
      {renderScreen()}
      {isShopVisible && <Shop onClose={() => setIsShopVisible(false)} currency={stats.currency} onPurchase={handlePurchase} />}
      {isLevelUpVisible && <LevelUp onClose={() => setIsLevelUpVisible(false)} stats={stats} onSkillUpgrade={handleSkillUpgrade} />}
    </div>
  );
};

export default App;