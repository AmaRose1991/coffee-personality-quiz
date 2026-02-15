export type PersonalityType =
  | "Bold Adventurer"
  | "Sweet Enthusiast"
  | "Night Owl"
  | "Indulgent Treat";

export interface Personality {
  name: PersonalityType;
  coffee: string;
  tagline: string;
  icon: string;
  description: string;
  image: string;
}

export interface AnswerOption {
  text: string;
  icon: string;
  personality: PersonalityType;
}

export interface Question {
  question: string;
  answers: AnswerOption[];
}

export const personalities: Record<PersonalityType, Personality> = {
  "Bold Adventurer": {
    name: "Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "You live for intensity",
    icon: "\u{1F525}",
    description:
      "You charge into life headfirst and your coffee needs to keep up. No cream, no sugar, no hesitation -- just pure, bold energy in a cup.",
    image: "/images/bold-adventurer.jpg",
  },
  "Sweet Enthusiast": {
    name: "Sweet Enthusiast",
    coffee: "Caramel Latte",
    tagline: "Life's too short for bitter",
    icon: "\u{1F49B}",
    description:
      "You see the sweetness in everything and your coffee is no exception. Warm, comforting, and always a little indulgent -- just like you.",
    image: "/images/sweet-enthusiast.jpg",
  },
  "Night Owl": {
    name: "Night Owl",
    coffee: "Red Eye (coffee + espresso shot)",
    tagline: "Sleep is optional",
    icon: "\u{1F319}",
    description:
      "Your best ideas come after midnight and your coffee knows it. Double the caffeine, double the mystery -- you thrive when the world goes quiet.",
    image: "/images/night-owl.jpg",
  },
  "Indulgent Treat": {
    name: "Indulgent Treat",
    coffee: "Mocha with Whip",
    tagline: "Coffee is dessert",
    icon: "\u{1F370}",
    description:
      "Why choose between coffee and dessert when you can have both? You believe every moment should be savored, and your cup reflects that philosophy.",
    image: "/images/indulgent-treat.jpg",
  },
};

export const questions: Question[] = [
  {
    question: "Pick a fictional squad to join:",
    answers: [
      {
        text: "The Avengers -- go big or go home",
        icon: "\u{1F4A5}",
        personality: "Bold Adventurer",
      },
      {
        text: "The Weasley family -- warm chaos and love",
        icon: "\u{1F9E1}",
        personality: "Sweet Enthusiast",
      },
      {
        text: "Gotham's night crew -- darkness is your friend",
        icon: "\u{1F987}",
        personality: "Night Owl",
      },
      {
        text: "Willy Wonka's factory -- give me ALL the treats",
        icon: "\u{1F36B}",
        personality: "Indulgent Treat",
      },
    ],
  },
  {
    question: "Your ideal Netflix binge?",
    answers: [
      {
        text: "Action thriller that keeps you on edge",
        icon: "\u{1F3AC}",
        personality: "Bold Adventurer",
      },
      {
        text: "Feel-good rom-com marathon",
        icon: "\u{1F970}",
        personality: "Sweet Enthusiast",
      },
      {
        text: "True crime docuseries at 2am",
        icon: "\u{1F575}\uFE0F",
        personality: "Night Owl",
      },
      {
        text: "Baking competition with dramatic reveals",
        icon: "\u{1F382}",
        personality: "Indulgent Treat",
      },
    ],
  },
  {
    question: "Pick a superpower:",
    answers: [
      {
        text: "Super strength -- unstoppable force",
        icon: "\u{1F4AA}",
        personality: "Bold Adventurer",
      },
      {
        text: "Mind reading -- know how everyone feels",
        icon: "\u{1F52E}",
        personality: "Sweet Enthusiast",
      },
      {
        text: "Invisibility -- move through the shadows",
        icon: "\u{1F47B}",
        personality: "Night Owl",
      },
      {
        text: "Time travel -- relive the best moments",
        icon: "\u{231B}",
        personality: "Indulgent Treat",
      },
    ],
  },
  {
    question: "Which Hogwarts house?",
    answers: [
      {
        text: "Gryffindor -- courage and daring",
        icon: "\u{1F981}",
        personality: "Bold Adventurer",
      },
      {
        text: "Hufflepuff -- loyal and kind-hearted",
        icon: "\u{1F33B}",
        personality: "Sweet Enthusiast",
      },
      {
        text: "Slytherin -- ambitious and cunning",
        icon: "\u{1F40D}",
        personality: "Night Owl",
      },
      {
        text: "Ravenclaw -- but only for the common room vibes",
        icon: "\u{1F985}",
        personality: "Indulgent Treat",
      },
    ],
  },
  {
    question: "Pick a vacation movie style:",
    answers: [
      {
        text: "Indiana Jones -- adventure and danger",
        icon: "\u{1FA93}",
        personality: "Bold Adventurer",
      },
      {
        text: "Mamma Mia -- sunshine and singing",
        icon: "\u{2600}\uFE0F",
        personality: "Sweet Enthusiast",
      },
      {
        text: "Ocean's Eleven -- late nights and schemes",
        icon: "\u{1F3B0}",
        personality: "Night Owl",
      },
      {
        text: "Chocolat -- a small town full of treats",
        icon: "\u{1F36C}",
        personality: "Indulgent Treat",
      },
    ],
  },
  {
    question: "Your go-to karaoke song energy?",
    answers: [
      {
        text: '"Eye of the Tiger" -- pump up the crowd',
        icon: "\u{1F3A4}",
        personality: "Bold Adventurer",
      },
      {
        text: '"Dancing Queen" -- pure joy',
        icon: "\u{1F483}",
        personality: "Sweet Enthusiast",
      },
      {
        text: '"Bohemian Rhapsody" -- dramatic and intense',
        icon: "\u{1F3B8}",
        personality: "Night Owl",
      },
      {
        text: '"Sugar Sugar" -- sweet and fun',
        icon: "\u{1F36D}",
        personality: "Indulgent Treat",
      },
    ],
  },
];
