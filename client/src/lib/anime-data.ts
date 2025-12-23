export interface Character {
  id: string;
  name: string;
  anime: string;
  role: string;
  description: string;
  abilities: string[];
  image?: string;
}

export interface Lore {
  id: string;
  topic: string;
  anime: string;
  description: string;
}

export const ANIME_DB: { characters: Character[]; lore: Lore[] } = {
  characters: [
    {
      id: "naruto-uzumaki",
      name: "Naruto Uzumaki",
      anime: "Naruto",
      role: "Protagonist / 7th Hokage",
      description: "The Nine-Tails Jinchuriki and the Child of Prophecy. Initially shunned by his village, he rose to become its greatest hero through sheer determination and his Ninja Way.",
      abilities: ["Rasengan", "Shadow Clone Jutsu", "Sage Mode", "Baryon Mode", "Talk no Jutsu"],
    },
    {
      id: "luffy",
      name: "Monkey D. Luffy",
      anime: "One Piece",
      role: "Captain of Straw Hat Pirates",
      description: "A rubber man who ate the Gomu Gomu no Mi (Hito Hito no Mi, Model: Nika). He aims to find the One Piece and become the King of the Pirates. He values freedom above all else.",
      abilities: ["Gear 2, 3, 4", "Gear 5 (Nika)", "Conqueror's Haki", "Observation Haki", "Armament Haki"],
    },
    {
      id: "gojo",
      name: "Satoru Gojo",
      anime: "Jujutsu Kaisen",
      role: "Strongest Sorcerer",
      description: "A special grade jujutsu sorcerer and a teacher at Tokyo Jujutsu High. Possessor of the Six Eyes and the Limitless technique, he is widely considered the strongest sorcerer alive.",
      abilities: ["Limitless", "Infinity", "Blue", "Red", "Hollow Purple", "Unlimited Void"],
    },
    {
      id: "tanjiro",
      name: "Tanjiro Kamado",
      anime: "Demon Slayer",
      role: "Demon Slayer",
      description: "A kind-hearted boy who becomes a demon slayer to turn his sister Nezuko back into a human. He has an exceptional sense of smell and a forehead of steel.",
      abilities: ["Water Breathing", "Sun Breathing (Hinokami Kagura)", "Transparent World"],
    },
     {
      id: "goku",
      name: "Son Goku",
      anime: "Dragon Ball",
      role: "Earth's Defender",
      description: "A Saiyan raised on Earth who constantly strives to break his limits. He has saved the universe multiple times and loves a good fight (and food).",
      abilities: ["Kamehameha", "Spirit Bomb", "Instant Transmission", "Super Saiyan 1-3", "Super Saiyan God/Blue", "Ultra Instinct"],
    },
    {
      id: "eren",
      name: "Eren Yeager",
      anime: "Attack on Titan",
      role: "The Usurper",
      description: "A boy who swore to destroy all Titans, only to discover the dark truth of the world. Possessor of the Attack Titan and the Founding Titan.",
      abilities: ["Titan Transformation", "Coordinate", "Future Memories", "Hardening"],
    },
    {
      id: "spike",
      name: "Spike Spiegel",
      anime: "Cowboy Bebop",
      role: "Bounty Hunter",
      description: "A laid-back, chain-smoking bounty hunter on the spaceship Bebop. He is a master of Jeet Kune Do and is haunted by his past with the Red Dragon Syndicate.",
      abilities: ["Jeet Kune Do", "Marksmanship", "Piloting", "Sleight of Hand"],
    },
    {
      id: "edward",
      name: "Edward Elric",
      anime: "Fullmetal Alchemist",
      role: "Fullmetal Alchemist",
      description: "The youngest State Alchemist in history. He lost his right arm and left leg in a failed human transmutation attempt and now searches for the Philosopher's Stone to restore his brother's body.",
      abilities: ["Alchemy without Transmutation Circle", "Martial Arts", "Automail Combat"],
    }
  ],
  lore: [
    {
      id: "nen",
      topic: "Nen",
      anime: "Hunter x Hunter",
      description: "A technique that allows a living being to use and manipulate their own life energy (known as Aura). It is the basis of all supernatural powers in the HxH universe.",
    },
    {
      id: "chakra",
      topic: "Chakra",
      anime: "Naruto",
      description: "Essential to even the most basic technique, it is the molding of the physical energy present in every body cell and the spiritual energy gained from exercise and experience.",
    },
    {
      id: "devil-fruits",
      topic: "Devil Fruits",
      anime: "One Piece",
      description: "Mysterious, distinctive fruits found throughout the world that grant the eater a permanent superhuman power and an equally permanent inability to swim.",
    },
    {
      id: "domain-expansion",
      topic: "Domain Expansion",
      anime: "Jujutsu Kaisen",
      description: "The pinnacle of Jujutsu Sorcery. It constructs a barrier that creates a separate space within which the user's innate technique is guaranteed to hit.",
    }
  ]
};
