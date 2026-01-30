export type PersonalityType = 'boldExplorer' | 'smoothSipper' | 'cozyClassic' | 'adventurousSpirit';

export interface Answer {
  text: string;
  icon: string;
  personality: PersonalityType;
}

export interface Question {
  question: string;
  answers: Answer[];
}

export interface PersonalityResult {
  name: string;
  tagline: string;
  description: string;
  drink: string;
  drinkDescription: string;
  image: string;
  color: string;
}

export const questions: Question[] = [
  {
    question: "It's Saturday morning. What's your ideal start?",
    answers: [
      { text: "Up early for a sunrise hike", icon: "🌄", personality: "boldExplorer" },
      { text: "Slow morning with a good book", icon: "📖", personality: "smoothSipper" },
      { text: "Cozy breakfast at home", icon: "🥞", personality: "cozyClassic" },
      { text: "Spontaneous road trip!", icon: "🚗", personality: "adventurousSpirit" },
    ],
  },
  {
    question: "Pick your perfect coffee shop soundtrack:",
    answers: [
      { text: "Upbeat indie rock", icon: "🎸", personality: "boldExplorer" },
      { text: "Mellow jazz", icon: "🎷", personality: "smoothSipper" },
      { text: "Acoustic folk", icon: "🎶", personality: "cozyClassic" },
      { text: "World music mix", icon: "🌍", personality: "adventurousSpirit" },
    ],
  },
  {
    question: "You're trying a new coffee shop. What do you order?",
    answers: [
      { text: "The strongest espresso they have", icon: "☕", personality: "boldExplorer" },
      { text: "A perfectly crafted latte", icon: "🥛", personality: "smoothSipper" },
      { text: "My usual - why mess with perfection?", icon: "✨", personality: "cozyClassic" },
      { text: "Whatever the barista recommends", icon: "🎲", personality: "adventurousSpirit" },
    ],
  },
  {
    question: "What draws you to your favorite coffee spot?",
    answers: [
      { text: "Quality beans and expert roasting", icon: "🫘", personality: "boldExplorer" },
      { text: "The perfect atmosphere", icon: "🕯️", personality: "smoothSipper" },
      { text: "They know my name and order", icon: "👋", personality: "cozyClassic" },
      { text: "They're always trying new things", icon: "🧪", personality: "adventurousSpirit" },
    ],
  },
  {
    question: "Pick a coffee companion:",
    answers: [
      { text: "A challenging crossword puzzle", icon: "📝", personality: "boldExplorer" },
      { text: "A journal for reflection", icon: "📓", personality: "smoothSipper" },
      { text: "Catching up with a close friend", icon: "💬", personality: "cozyClassic" },
      { text: "People watching and daydreaming", icon: "🌈", personality: "adventurousSpirit" },
    ],
  },
  {
    question: "Your dream coffee vacation would be:",
    answers: [
      { text: "Ethiopian coffee farm tour", icon: "🌿", personality: "boldExplorer" },
      { text: "Italian espresso bars in Rome", icon: "🇮🇹", personality: "smoothSipper" },
      { text: "A cozy cabin with a French press", icon: "🏔️", personality: "cozyClassic" },
      { text: "Tokyo's experimental coffee scene", icon: "🗼", personality: "adventurousSpirit" },
    ],
  },
];

export const results: Record<PersonalityType, PersonalityResult> = {
  boldExplorer: {
    name: "Bold Explorer",
    tagline: "Life's too short for weak coffee",
    description: "You're not afraid of intensity - in coffee or in life. You appreciate craftsmanship, seek out quality, and aren't satisfied with 'good enough.' You want the full experience, and you want to understand what makes things great.",
    drink: "Ethiopian Single Origin Pour Over",
    drinkDescription: "Complex, fruity, and full of character - just like you. This light roast showcases the bean's origin story.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop",
    color: "#6b4423",
  },
  smoothSipper: {
    name: "Smooth Sipper",
    tagline: "Good things come to those who wait",
    description: "You know that the best moments in life aren't rushed. You appreciate the art of savoring - whether it's a perfectly crafted latte or a quiet afternoon. Quality over quantity, always.",
    drink: "Oat Milk Vanilla Latte",
    drinkDescription: "Silky, balanced, and refined. The vanilla adds just a whisper of sweetness to complement the espresso.",
    image: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&h=300&fit=crop",
    color: "#a67c52",
  },
  cozyClassic: {
    name: "Cozy Classic",
    tagline: "Home is where the coffee is",
    description: "You find comfort in the familiar - and there's nothing wrong with that. The best coffee is the one shared with people you love. You value warmth, connection, and the simple pleasures that make life sweet.",
    drink: "House Blend Drip Coffee",
    drinkDescription: "Reliable, comforting, and always hits the spot. Add cream and sugar if that's your thing - we won't judge.",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&h=300&fit=crop",
    color: "#8b6f4e",
  },
  adventurousSpirit: {
    name: "Adventurous Spirit",
    tagline: "Same old, same old? Never heard of it",
    description: "You live for the unexpected. While others stick to their routine, you're asking 'what's new?' You believe the best discoveries come from saying yes to something different.",
    drink: "Seasonal Mystery Special",
    drinkDescription: "We change it every month - lavender cold brew, cardamom cortado, maple espresso tonic. Whatever's next, you're in.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop",
    color: "#5a7a5a",
  },
};
