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
      id: "char-417",
      name: "Lelouch Lamperouge",
      anime: "Code Geass",
      role: "Protagonist / Tactical Genius",
      description: "A brilliant strategist with the power of Geass. Age 17-18. Commands the Black Knights rebellion against Britannia with unparalleled tactical expertise.",
      abilities: ["Geass Power", "Strategic Warfare", "Mecha Piloting", "Persuasion"],
      image: "https://cdn.myanimelist.net/images/characters/8/406163.jpg",
    },
    {
      id: "char-40",
      name: "Monkey D. Luffy",
      anime: "One Piece",
      role: "Pirate Captain",
      description: "Ate the Gomu Gomu no Mi (Hito Hito no Mi, Model: Nika). Age 17-19. Captain of the Straw Hat Pirates seeking the One Piece and freedom above all.",
      abilities: ["Gear 2, 3, 4, 5", "Conqueror's Haki", "Observation Haki", "Armament Haki"],
      image: "https://cdn.myanimelist.net/images/characters/9/310307.jpg",
    },
    {
      id: "char-45627",
      name: "Levi Ackerman",
      anime: "Attack on Titan",
      role: "Captain / Humanity's Strongest",
      description: "Height 160cm. Humanity's most powerful soldier. Ranked Captain of the Survey Corps Special Operations Squad. Master of ODM gear combat.",
      abilities: ["ODM Mastery", "Blade Combat", "Squad Leadership", "Titan Slaying"],
      image: "https://cdn.myanimelist.net/images/characters/2/241413.jpg",
    },
    {
      id: "char-71",
      name: "L Lawliet",
      anime: "Death Note",
      role: "Detective / Genius",
      description: "Born October 31, 1979. Height 179cm. World's greatest detective. Eccentric genius who hunts Kira with unmatched intellect and deduction.",
      abilities: ["Deduction", "Investigation", "Problem Solving", "Strategic Planning"],
      image: "https://cdn.myanimelist.net/images/characters/10/249647.jpg",
    },
    {
      id: "char-62",
      name: "Roronoa Zoro",
      anime: "One Piece",
      role: "Swordsman / Vice-Captain",
      description: "Age 19-21. Height 178-181cm. First mate of Straw Hat Pirates. Master swordsman wielding three blades, dreams of becoming the world's greatest swordsman.",
      abilities: ["Three Sword Style", "Conqueror's Haki", "Armament Haki", "Observation Haki"],
      image: "https://cdn.myanimelist.net/images/characters/3/100534.jpg",
    },
    {
      id: "char-27",
      name: "Killua Zoldyck",
      anime: "Hunter x Hunter",
      role: "Hunter / Assassin",
      description: "Age 12-15. Born July 7th. Member of the elite Zoldyck assassin family. Uses Nen type Transmutation with lightning-based abilities.",
      abilities: ["Nen Transmutation", "Lightning Aura", "Godspeed", "Assassination Techniques"],
      image: "https://cdn.myanimelist.net/images/characters/2/327920.jpg",
    },
    {
      id: "char-80",
      name: "Light Yagami",
      anime: "Death Note",
      role: "Antihero / Kira",
      description: "Born February 28, 1986. Height 179cm. Obtains the Death Note and transforms into Kira, declaring himself god of a new world.",
      abilities: ["Death Note Possession", "Strategic Manipulation", "Deception", "Psychological Warfare"],
      image: "https://cdn.myanimelist.net/images/characters/6/63870.jpg",
    },
    {
      id: "char-35252",
      name: "Rintaro Okabe",
      anime: "Steins;Gate",
      role: "Mad Scientist / Time Traveler",
      description: "Self-proclaimed mad scientist who discovers time travel through microwave modification. Fights to prevent a dystopian future.",
      abilities: ["Time Travel", "Scientific Innovation", "Leadership", "Determination"],
      image: "https://cdn.myanimelist.net/images/characters/3/207633.jpg",
    },
    {
      id: "char-1",
      name: "Goku",
      anime: "Dragon Ball",
      role: "Earth's Savior",
      description: "A pure-hearted Saiyan who constantly breaks his limits. Has saved the universe multiple times. Loves testing his strength.",
      abilities: ["Kamehameha", "Ultra Instinct", "Super Saiyan God", "Instant Transmission"],
      image: "https://cdn.myanimelist.net/images/characters/4/195409.jpg",
    },
    {
      id: "char-2",
      name: "Naruto Uzumaki",
      anime: "Naruto",
      role: "Hokage / Child of Prophecy",
      description: "Nine-Tails Jinchuriki and Child of Prophecy. Rose from being shunned to becoming the greatest hero through determination and his Ninja Way.",
      abilities: ["Rasengan", "Sage Mode", "Baryon Mode", "Shadow Clone Jutsu"],
      image: "https://cdn.myanimelist.net/images/characters/12/286928.jpg",
    },
    {
      id: "char-3",
      name: "Tanjiro Kamado",
      anime: "Demon Slayer",
      role: "Demon Slayer",
      description: "Kind-hearted boy with exceptional sense of smell. Wields Water Breathing and Sun Breathing. Seeks to turn his sister Nezuko back to human.",
      abilities: ["Water Breathing", "Sun Breathing", "Transparent World", "Demon Slaying"],
      image: "https://cdn.myanimelist.net/images/characters/11/323395.jpg",
    },
    {
      id: "char-4",
      name: "Satoru Gojo",
      anime: "Jujutsu Kaisen",
      role: "Strongest Sorcerer",
      description: "Special Grade Jujutsu Sorcerer with Six Eyes and Limitless technique. Widely considered the strongest sorcerer alive.",
      abilities: ["Limitless", "Infinity", "Blue", "Red", "Hollow Purple", "Unlimited Void"],
      image: "https://cdn.myanimelist.net/images/characters/11/327949.jpg",
    },
    {
      id: "char-5",
      name: "Eren Yeager",
      anime: "Attack on Titan",
      role: "Protagonist / Titan Wielder",
      description: "Swore to destroy all Titans. Possesses Attack Titan and Founding Titan. Confronts dark truths about the world.",
      abilities: ["Titan Transformation", "Coordinate", "Hardening", "Future Memories"],
      image: "https://cdn.myanimelist.net/images/characters/16/405513.jpg",
    },
    {
      id: "char-6",
      name: "Edward Elric",
      anime: "Fullmetal Alchemist",
      role: "Fullmetal Alchemist",
      description: "Youngest State Alchemist. Lost arm and leg in failed human transmutation. Searches for Philosopher's Stone to restore his brother's body.",
      abilities: ["Alchemy", "Martial Arts", "Automail Combat", "Strategic Mind"],
      image: "https://cdn.myanimelist.net/images/characters/8/194334.jpg",
    },
    {
      id: "char-7",
      name: "Spike Spiegel",
      anime: "Cowboy Bebop",
      role: "Bounty Hunter",
      description: "Laid-back bounty hunter on spaceship Bebop. Master of Jeet Kune Do. Haunted by his past with Red Dragon Syndicate.",
      abilities: ["Jeet Kune Do", "Marksmanship", "Piloting", "Sleight of Hand"],
      image: "https://cdn.myanimelist.net/images/characters/6/20847.jpg",
    },
  ],
  lore: [
    {
      id: "nen",
      topic: "Nen",
      anime: "Hunter x Hunter",
      description: "Essential technique used to harness and manipulate life energy (Aura). Physical energy from cells combines with spiritual energy from experience. Basis of all supernatural powers.",
    },
    {
      id: "chakra",
      topic: "Chakra",
      anime: "Naruto",
      description: "Life force present in every living being. Molding physical energy from body cells and spiritual energy from experience enables jutsu. Foundation of ninja powers.",
    },
    {
      id: "devil-fruits",
      topic: "Devil Fruits",
      anime: "One Piece",
      description: "Mysterious fruits granting permanent superhuman powers. Trade-off: eater becomes unable to swim. Powers are permanent and unique to each fruit.",
    },
    {
      id: "domain-expansion",
      topic: "Domain Expansion",
      anime: "Jujutsu Kaisen",
      description: "Pinnacle of Jujutsu Sorcery. Constructs separate barrier space where user's innate technique is guaranteed to hit. Requires immense cursed energy.",
    },
    {
      id: "haki",
      topic: "Haki",
      anime: "One Piece",
      description: "Powerful spiritual force present in all living beings. Three types: Conqueror's (rarest), Observation (sensing), Armament (hardening). Can damage Logia users.",
    },
    {
      id: "titan-powers",
      topic: "Titan Powers",
      anime: "Attack on Titan",
      description: "Nine distinct Titan powers granting superhuman abilities. Obtained by inheriting from previous inheritor or consuming a Titan shifter. Each has unique capabilities.",
    },
    {
      id: "geass",
      topic: "Geass",
      anime: "Code Geass",
      description: "Supernatural power granting users extraordinary abilities. Can be compulsion, precognition, or memory alteration. Users must follow strict rules or power grows uncontrollable.",
    },
    {
      id: "breathing-styles",
      topic: "Breathing Styles",
      anime: "Demon Slayer",
      description: "Combat technique combining physical breathing with concentrated energy. Nine core styles: Water, Flame, Wind, Stone, Thunder, Sun, Mist, Love, Sound.",
    },
    {
      id: "jujutsu",
      topic: "Jujutsu",
      anime: "Jujutsu Kaisen",
      description: "Martial arts technique channeling cursed energy to combat curses. Based on cursed techniques, domain expansion, and strategic power usage.",
    },
    {
      id: "alchemy",
      topic: "Alchemy",
      anime: "Fullmetal Alchemist",
      description: "Scientific art of transforming matter by understanding its molecular structure. Follows law of equivalent exchange: equal value in, equal value out.",
    },
  ]
};
