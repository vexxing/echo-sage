import { ANIME_DB, Character, Lore } from "./anime-data";

export interface AIResponse {
  text: string;
  relatedData?: Character | Lore | any;
  mood: "neutral" | "excited" | "serious" | "mysterious" | "snarky";
}

const GREETINGS = [
  "Greetings, traveler. The archives are open.",
  "You seek knowledge? I have lived a thousand lifetimes in these scrolls.",
  "Speak. The multiverse is vast, but my memory is absolute.",
  "Back again? Do try to ask something challenging this time.",
  "I was just analyzing the curvature of the Grand Line. What do you need?",
];

const FALLBACKS = [
  "My archives are silent on this matter. Perhaps it is forbidden knowledge.",
  "I cannot find that in the sacred texts. Are you sure you exist in this timeline?",
  "Interesting... I have no record of that. A glitch in the Matrix, perhaps?",
  "That knowledge is beyond my current clearance level. Or maybe I just forgot.",
];

async function searchJikan(query: string): Promise<any | null> {
  try {
    const response = await fetch(`https://api.jikan.moe/v4/characters?q=${encodeURIComponent(query)}&limit=1`);
    const data = await response.json();
    if (data.data && data.data.length > 0) {
      return data.data[0];
    }
  } catch (e) {
    console.error("Jikan API Error", e);
  }
  return null;
}

export async function querySage(input: string): Promise<AIResponse> {
  const lowerInput = input.toLowerCase();

  // Greetings
  if (lowerInput.match(/^(hi|hello|hey|greetings)/)) {
    return {
      text: GREETINGS[Math.floor(Math.random() * GREETINGS.length)],
      mood: "neutral",
    };
  }

  // 1. Search Local DB (Instant)
  const characterMatch = ANIME_DB.characters.find(c => 
    lowerInput.includes(c.name.toLowerCase()) || 
    lowerInput.includes(c.name.split(' ')[0].toLowerCase()) ||
    (c.role && lowerInput.includes(c.role.toLowerCase()))
  );

  if (characterMatch) {
    if (lowerInput.includes("ability") || lowerInput.includes("skill") || lowerInput.includes("power")) {
      return {
        text: `Ah, ${characterMatch.name}. Their prowess is legendary. They wield ${characterMatch.abilities.join(", ")}. A force to be reckoned with.`,
        relatedData: characterMatch,
        mood: "excited",
      };
    }
    
    if (lowerInput.includes("who is")) {
       return {
        text: `${characterMatch.name} from the realm of ${characterMatch.anime}. ${characterMatch.description}`,
        relatedData: characterMatch,
        mood: "serious",
      };
    }

    return {
      text: `I know of ${characterMatch.name}. ${characterMatch.description} Their signature abilities include ${characterMatch.abilities[0]}.`,
      relatedData: characterMatch,
      mood: "neutral",
    };
  }

  // 2. Search Lore (Local)
  const loreMatch = ANIME_DB.lore.find(l => 
    lowerInput.includes(l.topic.toLowerCase())
  );

  if (loreMatch) {
    return {
      text: `The concept of ${loreMatch.topic} originating from ${loreMatch.anime}. ${loreMatch.description}`,
      relatedData: loreMatch,
      mood: "mysterious",
    };
  }

  // 3. Fallback to Jikan API (Public Source)
  // Extract potential character name? Just search the whole query.
  const onlineData = await searchJikan(input);
  if (onlineData) {
    return {
      text: `Ah, I see a glimpse of ${onlineData.name} in the outer realms. ${onlineData.about ? onlineData.about.slice(0, 200) + "..." : "A mysterious figure indeed."}`,
      relatedData: {
        name: onlineData.name,
        image: onlineData.images?.jpg?.image_url,
        anime: "Unknown Origin",
        role: "Detected Entity",
        description: onlineData.about || "Data corruption detected...",
        abilities: ["Unknown"]
      },
      mood: "serious"
    };
  }

  // Easter Eggs
  if (lowerInput.includes("power level")) {
    return {
      text: "It's over 9000!!! obviously.",
      mood: "excited",
    };
  }
  
  if (lowerInput.includes("one piece")) {
     return {
      text: "The One Piece... does it exist? Whitebeard says it does. I say, the journey is what matters.",
      mood: "mysterious",
    };
  }

  return {
    text: FALLBACKS[Math.floor(Math.random() * FALLBACKS.length)],
    mood: "snarky",
  };
}
