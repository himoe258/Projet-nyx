import type { PlayerStats, InvestigationArea, ShopItem } from './types';

export const INITIAL_PLAYER_STATS: PlayerStats = {
  level: 1,
  xp: 0,
  xpToNextLevel: 100,
  stress: 0,
  currency: 50,
  inventory: {
    adrenalineShots: 0,
    hasTalisman: false,
  },
  skills: {
    stressResistance: 1,
    paranormalDetection: 1,
    evasion: 1,
  },
};

export const INVESTIGATION_AREAS: InvestigationArea[] = [
  { id: 'med_bay', name: 'Baie Médicale', description: 'Stérile et froid. L\'odeur d\'antiseptique persiste encore.' },
  { id: 'containment', name: 'Cellule de Confinement #3', description: 'Lourde porte en acier, légèrement entrebâillée. De profondes rayures marquent l\'intérieur.' },
  { id: 'security', name: 'Bureau de la Sécurité', description: 'Une rangée de moniteurs, tous affichant de la statique. L\'un d\'eux vacille.' },
  { id: 'cryo_lab', name: 'Laboratoire de Cryogénie', description: 'Des capsules brisées bordent les murs, le givre recouvrant tout.' },
  { id: 'server_room', name: 'Noyau Serveur Principal', description: 'Un bourdonnement troublant émane des rangées de machines silencieuses.' },
];

export const SKILL_DESCRIPTIONS: Record<keyof PlayerStats['skills'], string> = {
  stressResistance: 'Réduit le stress gagné lors d\'événements troublants.',
  paranormalDetection: 'Augmente la chance de trouver des fragments d\'histoire précieux et des anomalies plus rares.',
  evasion: 'Réduit légèrement l\'impact négatif des rencontres directes avec des entités.',
};

export const SKILL_NAMES: Record<keyof PlayerStats['skills'], string> = {
  stressResistance: 'Résistance au Stress',
  paranormalDetection: 'Détection Paranormale',
  evasion: 'Évasion',
};


export const SHOP_ITEMS: ShopItem[] = [
    { id: 'adrenaline', name: 'Injection d\'Adrénaline', price: 150, description: 'Réduit instantanément le stress de 50 points. Consommable.' },
    { id: 'skill_stress', name: 'Stabilisateur de Santé Mentale', price: 400, description: 'Augmente en permanence la compétence Résistance au Stress de 1 niveau.' },
    { id: 'skill_detection', name: 'Modulateur EMF', price: 350, description: 'Augmente en permanence la compétence Détection Paranormale de 1 niveau.' },
    { id: 'skill_evasion', name: 'Bottes A-Grav', price: 300, description: 'Augmente en permanence la compétence Évasion de 1 niveau.' },
    { id: 'talisman', name: 'Talisman Ancien', price: 1000, description: 'Un artefact rare qui offre une petite chance d\'annuler complètement un événement de stress.', isRare: true },
    { id: 'cosmetic', name: 'Pack cosmétique Enquêteur', price: 0, description: 'Combinaison exclusive pour les supporters. (Nécessite un passe Robux)', isPremium: true }
];