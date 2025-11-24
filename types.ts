export enum GameScreen {
  SPLASH,
  MENU,
  GAME,
  SHOP,
  RESCUE,
}

export interface PlayerStats {
  level: number;
  xp: number;
  xpToNextLevel: number;
  stress: number;
  currency: number;
  inventory: {
    adrenalineShots: number;
    hasTalisman: boolean;
  };
  skills: {
    stressResistance: number;
    paranormalDetection: number;
    evasion: number;
  };
}

export enum LoreFragmentType {
  DOCUMENT = 'DOCUMENT',
  AUDIO_LOG = 'AUDIO_LOG',
  ENTITY_EVENT = 'ENTITY_EVENT',
  ENVIRONMENTAL_CUE = 'ENVIRONMENTAL_CUE',
  SYSTEM_ERROR = 'SYSTEM_ERROR'
}

export interface LoreFragment {
  type: LoreFragmentType;
  title: string;
  content: string;
  stress_impact: number;
  xp_gain: number;
  currency_gain: number;
}

export interface InvestigationArea {
  id: string;
  name: string;
  description: string;
}

export interface ShopItem {
    id: string;
    name: string;
    price: number;
    description: string;
    isRare?: boolean;
    isPremium?: boolean;
}