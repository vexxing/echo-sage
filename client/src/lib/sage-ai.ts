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

// Query Classification
type QueryType = "greeting" | "character" | "anime" | "manga" | "lore" | "ability" | "comparison" | "unknown";

function classifyQuery(input: string): QueryType {
  const lower = input.toLowerCase();

  // Greeting detection
  if (lower.match(/^(hi|hello|hey|greetings|what's\s?up|yo)/)) {
    return "greeting";
  }

  // Ability/Power detection
  if (lower.match(/\b(ability|power|skill|technique|move|jutsu|breathi ng|style|form|transformation)\b/i)) {
    return "ability";
  }

  // Comparison detection
  if (lower.match(/\b(vs|versus|who.*stronger|who.*win|fight.*who)\b/i)) {
    return "comparison";
  }

  // Anime series detection
  if (lower.match(/\b(anime|series|show|episode|season|arc)\b/i) || 
      lower.match(/\b(bleach|naruto|gintama|godzilla|jujutsu|kaisen|fruits\s?basket|clannad)\b/i)) {
    return "anime";
  }

  // Manga detection
  if (lower.match(/\b(manga|chapter|issue|comic)\b/i)) {
    return "manga";
  }

  // Lore/Concept detection
  if (lower.match(/\b(what\s?is|explain|define|concept|system|power\s?system|world|universe)\b/i) ||
      lower.match(/\b(nen|chakra|devil\s?fruit|domain\s?expansion|haki|geass|breathing|alchemy)\b/i)) {
    return "lore";
  }

  // Character detection (who, tell me about, etc.)
  if (lower.match(/\b(who\s?is|who\s?are|tell.*about|character|protagonist|hero|villain)\b/i)) {
    return "character";
  }

  // Default to character for name-like queries
  return "character";
}

// Jikan API (MAL Wrapper)
async function searchJikan(query: string): Promise<any | null> {
  try {
    const response = await fetch(`https://api.jikan.moe/v4/characters?q=${encodeURIComponent(query)}&limit=1`);
    const data = await response.json();
    if (data.data && data.data.length > 0) {
      return {
        ...data.data[0],
        source: "Jikan",
        type: "character",
      };
    }
  } catch (e) {
    console.error("Jikan API Error", e);
  }
  return null;
}

// AniList API (GraphQL)
async function searchAniList(query: string): Promise<any | null> {
  try {
    const graphqlQuery = `
      query {
        Character(search: "${query.replace(/"/g, '\\"')}", sort: FAVOURITES_DESC) {
          id
          name {
            full
            native
          }
          image {
            large
          }
          description
          media(first: 3) {
            edges {
              node {
                title {
                  english
                  romaji
                }
              }
            }
          }
        }
      }
    `;

    const response = await fetch("https://graphql.anilist.co", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: graphqlQuery,
      }),
    });

    const data = await response.json();
    if (data.data?.Character) {
      return {
        ...data.data.Character,
        source: "AniList",
        type: "character",
      };
    }
  } catch (e) {
    console.error("AniList API Error", e);
  }
  return null;
}

// Search anime titles and info
async function searchAnimeInfo(query: string): Promise<any | null> {
  try {
    const response = await fetch(`https://api.jikan.moe/v4/anime?query=${encodeURIComponent(query)}&limit=1`);
    const data = await response.json();
    if (data.data && data.data.length > 0) {
      const anime = data.data[0];
      return {
        title: anime.title,
        englishTitle: anime.title_english,
        synopsis: anime.synopsis,
        image: anime.images?.jpg?.large_image_url,
        aired: anime.aired?.string,
        episodes: anime.episodes,
        score: anime.score,
        genres: anime.genres?.map((g: any) => g.name) || [],
        source: "Jikan",
        type: "anime",
      };
    }
  } catch (e) {
    console.error("Anime search error", e);
  }
  return null;
}

// Search manga
async function searchManga(query: string): Promise<any | null> {
  try {
    const response = await fetch(`https://api.jikan.moe/v4/manga?query=${encodeURIComponent(query)}&limit=1`);
    const data = await response.json();
    if (data.data && data.data.length > 0) {
      const manga = data.data[0];
      return {
        title: manga.title,
        synopsis: manga.synopsis,
        image: manga.images?.jpg?.large_image_url,
        chapters: manga.chapters,
        status: manga.status,
        genres: manga.genres?.map((g: any) => g.name) || [],
        source: "Jikan",
        type: "manga",
      };
    }
  } catch (e) {
    console.error("Manga search error", e);
  }
  return null;
}

export async function querySage(input: string): Promise<AIResponse> {
  const queryType = classifyQuery(input);
  const lowerInput = input.toLowerCase();

  // ============================================
  // GREETING
  // ============================================
  if (queryType === "greeting") {
    return {
      text: GREETINGS[Math.floor(Math.random() * GREETINGS.length)],
      mood: "neutral",
    };
  }

  // ============================================
  // CHARACTER QUERY
  // ============================================
  if (queryType === "character") {
    // Check local database first
    const localChar = ANIME_DB.characters.find(c => 
      lowerInput.includes(c.name.toLowerCase()) || 
      lowerInput.includes(c.name.split(' ')[0].toLowerCase())
    );

    if (localChar) {
      return {
        text: `${localChar.name} of ${localChar.anime}. ${localChar.description} Known for wielding ${localChar.abilities.slice(0, 2).join(" and ")}.`,
        relatedData: localChar,
        mood: "serious",
      };
    }

    // Search APIs if not found locally
    const [jikanChar, anilistChar] = await Promise.all([
      searchJikan(input),
      searchAniList(input),
    ]);

    const charData = anilistChar || jikanChar;
    if (charData) {
      const charName = charData.name?.full || charData.name || "Unknown";
      const charDesc = charData.description || "A figure shrouded in mystery.";
      const sanitized = charDesc.replace(/<[^>]*>/g, "").slice(0, 200);
      
      return {
        text: `I sense ${charName} echoing across dimensions. ${sanitized}`,
        relatedData: {
          name: charName,
          image: charData.image?.large || charData.images?.jpg?.image_url,
          description: sanitized,
          source: charData.source,
          anime: charData.media?.edges?.[0]?.node?.title?.english || "Multiple Realms",
          role: "Detected Entity",
          abilities: ["Unknown"],
        },
        mood: "mysterious",
      };
    }
  }

  // ============================================
  // LORE / CONCEPT QUERY
  // ============================================
  if (queryType === "lore") {
    // Check local lore database
    const localLore = ANIME_DB.lore.find(l => 
      lowerInput.includes(l.topic.toLowerCase())
    );

    if (localLore) {
      return {
        text: `${localLore.topic}... a concept from ${localLore.anime}. ${localLore.description}`,
        relatedData: localLore,
        mood: "mysterious",
      };
    }

    // If not found, search for it as a character (sometimes lore is person-related)
    const charData = await searchJikan(input);
    if (charData) {
      return {
        text: `The knowledge you seek is embodied in ${charData.name}. Their story reveals the lore you inquire about.`,
        relatedData: charData,
        mood: "mysterious",
      };
    }
  }

  // ============================================
  // ABILITY / POWER QUERY
  // ============================================
  if (queryType === "ability") {
    // Search in local character abilities
    const charWithAbility = ANIME_DB.characters.find(c =>
      c.abilities.some(a => lowerInput.includes(a.toLowerCase())) ||
      lowerInput.split(' ').some(word => c.abilities.some(a => a.toLowerCase().includes(word.toLowerCase())))
    );

    if (charWithAbility) {
      return {
        text: `That technique belongs to ${charWithAbility.name} from ${charWithAbility.anime}! ${charWithAbility.description} Their ability to execute ${charWithAbility.abilities[0]} is legendary.`,
        relatedData: charWithAbility,
        mood: "excited",
      };
    }

    // Search for character who might have this ability
    const charData = await searchJikan(input);
    if (charData) {
      return {
        text: `${charData.name} possesses the power you inquire about. ${(charData.about || "").substring(0, 150)}`,
        relatedData: charData,
        mood: "excited",
      };
    }
  }

  // ============================================
  // ANIME SERIES QUERY
  // ============================================
  if (queryType === "anime") {
    const animeData = await searchAnimeInfo(input);
    if (animeData) {
      return {
        text: `The chronicles of ${animeData.title} echo through time. ${animeData.synopsis?.slice(0, 150)}... A tale of ${animeData.genres?.slice(0, 2).join(" and ")}.`,
        relatedData: {
          title: animeData.title,
          image: animeData.image,
          anime: animeData.title,
          description: animeData.synopsis?.slice(0, 150),
          role: `${animeData.episodes || "?"} Episodes • Score: ${animeData.score}/10`,
          abilities: animeData.genres || [],
        },
        mood: "excited",
      };
    }
  }

  // ============================================
  // MANGA QUERY
  // ============================================
  if (queryType === "manga") {
    const mangaData = await searchManga(input);
    if (mangaData) {
      return {
        text: `The manga scrolls reveal: ${mangaData.title}. ${mangaData.synopsis?.slice(0, 150)}... A ${mangaData.genres?.join(", ")} masterpiece.`,
        relatedData: {
          title: mangaData.title,
          image: mangaData.image,
          anime: mangaData.title,
          description: mangaData.synopsis?.slice(0, 150),
          role: `${mangaData.chapters || "?"} Chapters • Status: ${mangaData.status}`,
          abilities: mangaData.genres || [],
        },
        mood: "mysterious",
      };
    }
  }

  // ============================================
  // FALLBACK: Try all APIs
  // ============================================
  const [jikanChar, anilistChar, animeInfo, mangaInfo] = await Promise.all([
    searchJikan(input),
    searchAniList(input),
    searchAnimeInfo(input),
    searchManga(input),
  ]);

  const charData = anilistChar || jikanChar;
  if (charData) {
    const charName = charData.name?.full || charData.name || "Unknown";
    const charDesc = charData.description || "A figure shrouded in mystery.";
    const sanitized = charDesc.replace(/<[^>]*>/g, "").slice(0, 200);
    
    return {
      text: `I sense ${charName} across dimensions. ${sanitized}`,
      relatedData: {
        name: charName,
        image: charData.image?.large || charData.images?.jpg?.image_url,
        description: sanitized,
        source: charData.source,
        anime: charData.media?.edges?.[0]?.node?.title?.english || "Multiple Realms",
        role: "Detected Entity",
        abilities: ["Unknown"],
      },
      mood: "serious",
    };
  }

  if (animeInfo) {
    return {
      text: `The chronicles of ${animeInfo.title} echo through time. ${animeInfo.synopsis?.slice(0, 150)}...`,
      relatedData: {
        title: animeInfo.title,
        image: animeInfo.image,
        anime: animeInfo.title,
        description: animeInfo.synopsis?.slice(0, 150),
        role: `${animeInfo.episodes || "?"} Episodes`,
        abilities: animeInfo.genres || [],
      },
      mood: "excited",
    };
  }

  if (mangaInfo) {
    return {
      text: `The manga scrolls reveal: ${mangaInfo.title}. ${mangaInfo.synopsis?.slice(0, 150)}...`,
      relatedData: {
        title: mangaInfo.title,
        image: mangaInfo.image,
        anime: mangaInfo.title,
        description: mangaInfo.synopsis?.slice(0, 150),
        role: `${mangaInfo.chapters || "?"} Chapters`,
        abilities: mangaInfo.genres || [],
      },
      mood: "mysterious",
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
