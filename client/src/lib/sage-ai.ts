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

// Jikan API (MAL Wrapper)
async function searchJikan(query: string): Promise<any | null> {
  try {
    const response = await fetch(`https://api.jikan.moe/v4/characters?q=${encodeURIComponent(query)}&limit=1`);
    const data = await response.json();
    if (data.data && data.data.length > 0) {
      return {
        ...data.data[0],
        source: "Jikan",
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

  // 3. Multi-API Search (Parallel requests)
  const [jikanChar, anilistChar, animeInfo, mangaInfo] = await Promise.all([
    searchJikan(input),
    searchAniList(input),
    searchAnimeInfo(input),
    searchManga(input),
  ]);

  // Prefer AniList over Jikan for character data
  const charData = anilistChar || jikanChar;

  if (charData) {
    const charName = charData.name?.full || charData.name || "Unknown";
    const charDesc = charData.description || "A figure shrouded in mystery.";
    const sanitizedDesc = charDesc.replace(/<[^>]*>/g, "").slice(0, 200);
    
    return {
      text: `Ah, I sense the presence of ${charName} across the dimensional rifts. ${sanitizedDesc}`,
      relatedData: {
        name: charName,
        image: charData.image?.large || charData.images?.jpg?.image_url,
        description: sanitizedDesc,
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
      text: `The chronicles of ${animeInfo.title} echo through time. ${animeInfo.synopsis?.slice(0, 150)}... A tale of ${animeInfo.genres?.slice(0, 2).join(" and ")}.`,
      relatedData: {
        title: animeInfo.title,
        image: animeInfo.image,
        anime: animeInfo.title,
        description: animeInfo.synopsis?.slice(0, 150),
        role: `${animeInfo.episodes || "?"} Episodes • Score: ${animeInfo.score}/10`,
        abilities: animeInfo.genres || [],
      },
      mood: "excited",
    };
  }

  if (mangaInfo) {
    return {
      text: `The manga scrolls reveal: ${mangaInfo.title}. ${mangaInfo.synopsis?.slice(0, 150)}... A ${mangaInfo.genres?.join(", ")} masterpiece.`,
      relatedData: {
        title: mangaInfo.title,
        image: mangaInfo.image,
        anime: mangaInfo.title,
        description: mangaInfo.synopsis?.slice(0, 150),
        role: `${mangaInfo.chapters || "?"} Chapters • Status: ${mangaInfo.status}`,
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
