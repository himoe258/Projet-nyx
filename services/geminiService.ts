import { GoogleGenAI, Type } from "@google/genai";
import type { LoreFragment, PlayerStats } from '../types';
import { LoreFragmentType } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    type: { 
      type: Type.STRING, 
      enum: Object.values(LoreFragmentType),
      description: "Le type d'événement ou de découverte."
    },
    title: { 
      type: Type.STRING,
      description: "Un titre court et glaçant pour la découverte. Ex: 'Entrée de journal #47b', 'Lumière vacillante', 'Cri lointain'."
    },
    content: { 
      type: Type.STRING,
      description: "Une description détaillée et atmosphérique de ce que l'enquêteur trouve ou expérimente. Doit être rédigé dans un style d'horreur psychologique. Max 150 mots."
    },
    stress_impact: { 
      type: Type.INTEGER,
      description: "Un nombre de 0 à 25 représentant le niveau de stress causé par cet événement. 0 pour neutre, 25 pour terrifiant."
    },
    xp_gain: {
      type: Type.INTEGER,
      description: "Un nombre de 5 à 50 représentant les points d'expérience gagnés."
    },
    currency_gain: {
      type: Type.INTEGER,
      description: "Un nombre de 0 à 20 représentant les ecto-crédits trouvés."
    }
  },
  required: ['type', 'title', 'content', 'stress_impact', 'xp_gain', 'currency_gain']
};

export const generateLoreFragment = async (
  areaName: string,
  previousEvents: LoreFragment[],
  playerStats: PlayerStats
): Promise<LoreFragment | null> => {
  try {
    const history = previousEvents.map(e => `Précédemment trouvé : ${e.title} - ${e.content}`).join('\n');
    const playerInventory = `Le joueur possède ${playerStats.inventory.adrenalineShots} injections d'adrénaline. ${playerStats.inventory.hasTalisman ? 'Il possède également un étrange talisman ancien.' : ''}`;
    
    const prompt = `
      Vous êtes le maître du jeu IA pour un jeu d'horreur psychologique terrifiant.
      Le joueur est un enquêteur paranormal dans un centre de recherche abandonné nommé "Nyx".
      Il explore actuellement la zone "${areaName}".
      Son statut actuel est : Niveau ${playerStats.level}, Stress ${playerStats.stress}/100.
      Inventaire : ${playerInventory}
      En fonction du lieu et du statut du joueur, générez un fragment narratif unique et effrayant.
      Le ton doit être oppressant, subtil et psychologiquement dérangeant, en évitant les clichés.
      Les découvertes précédentes sont :
      ${history.slice(-1000)}

      Générez une nouvelle découverte. Rendez-la cohérente avec les trouvailles précédentes mais introduisez un nouvel élément de mystère.
      Si le stress du joueur est élevé, envisagez un événement plus direct ou surprenant.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 1,
        topP: 0.95,
      },
    });

    const jsonText = response.text.trim();
    if (!jsonText) {
      console.error("Gemini API returned an empty response.");
      return null;
    }

    const parsed = JSON.parse(jsonText);
    
    // Validate the type field against the enum
    if (!Object.values(LoreFragmentType).includes(parsed.type as LoreFragmentType)) {
        console.warn(`Gemini returned an invalid type: ${parsed.type}. Defaulting to ENVIRONMENTAL_CUE.`);
        parsed.type = LoreFragmentType.ENVIRONMENTAL_CUE;
    }

    return parsed as LoreFragment;

  } catch (error) {
    console.error("Error generating lore fragment:", error);
    // Return a fallback "system error" fragment
    return {
      type: LoreFragmentType.SYSTEM_ERROR,
      title: "Signal Corrompu",
      content: "Votre enregistreur PVE émet une salve de parasites stridents. Un instant, vous avez cru entendre une voix, mais maintenant... il n'y a que le silence. Le système semble instable.",
      stress_impact: 5,
      xp_gain: 5,
      currency_gain: 0
    };
  }
};