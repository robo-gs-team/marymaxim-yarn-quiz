export type SkillLevel = 'beginner' | 'intermediate' | 'experienced';

export interface QuizOption {
  id: string;
  label: string;
  description?: string;
  icon?: string;
  effect?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  subtitle?: string;
  multiSelect?: boolean;
  maxSelections?: number;
  options: QuizOption[];
  skipForBeginners?: boolean;
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'skill-level',
    question: "How would you describe your crafting experience?",
    subtitle: "This helps us tailor our recommendations to you",
    options: [
      {
        id: 'beginner',
        label: "I'm just getting started",
        description: "New to knitting or crochet, learning the basics",
        icon: '🌱',
      },
      {
        id: 'intermediate',
        label: "I've completed a few projects",
        description: "Comfortable with basic stitches, ready for more",
        icon: '🧶',
      },
      {
        id: 'experienced',
        label: "I'm experienced",
        description: "Confident with complex patterns and techniques",
        icon: '⭐',
      },
    ],
  },
  {
    id: 'project-type',
    question: "What are you planning to make?",
    subtitle: "Select the project closest to what you have in mind",
    options: [
      { id: 'blanket', label: "Blanket or afghan", icon: '🛋️' },
      { id: 'scarf', label: "Scarf, cowl, or shawl", icon: '🧣' },
      { id: 'hat', label: "Hat, mittens, or headband", icon: '🧢' },
      { id: 'sweater', label: "Sweater or cardigan", icon: '👕' },
      { id: 'baby', label: "Baby items", description: "Blankets, booties, clothing", icon: '👶' },
      { id: 'home', label: "Home décor", description: "Pillows, baskets, dishcloths", icon: '🏠' },
      { id: 'amigurumi', label: "Amigurumi or toys", icon: '🧸' },
      { id: 'slippers', label: "Slippers or socks", icon: '🧦' },
      { id: 'inspire', label: "I'm not sure yet — inspire me!", icon: '✨' },
    ],
  },
  {
    id: 'technique',
    question: "How will you be making it?",
    subtitle: "Select your craft of choice",
    options: [
      { id: 'knitting', label: "Knitting", icon: '🪡' },
      { id: 'crochet', label: "Crochet", icon: '🧶' },
      { id: 'both', label: "I do both / haven't decided", icon: '✨' },
    ],
  },
  {
    id: 'priorities',
    question: "What's most important for this project?",
    subtitle: "Pick up to 2 priorities",
    multiSelect: true,
    maxSelections: 2,
    options: [
      { id: 'soft', label: "Super soft against skin", icon: '☁️' },
      { id: 'easy-care', label: "Easy care (machine wash & dry)", icon: '🧺' },
      { id: 'warmth', label: "Warmth and coziness", icon: '🔥' },
      { id: 'budget', label: "Budget-friendly", icon: '💰' },
      { id: 'quick', label: "Quick to finish", icon: '⚡' },
      { id: 'premium', label: "Premium or luxury feel", icon: '✨' },
      { id: 'eco', label: "Eco-friendly or natural fibers", icon: '🌿' },
    ],
  },
  {
    id: 'recipient',
    question: "Who will use the finished item?",
    options: [
      { id: 'me', label: "Me", icon: '🙋' },
      { id: 'baby-child', label: "A baby or young child", icon: '👶' },
      { id: 'gift-adult', label: "A gift for an adult", icon: '🎁' },
      { id: 'home', label: "My home", icon: '🏠' },
      { id: 'charity', label: "Charity / donation", icon: '❤️' },
    ],
  },
  {
    id: 'sensitivities',
    question: "Any fiber sensitivities to consider?",
    subtitle: "We'll filter out yarns that might cause irritation",
    skipForBeginners: true,
    options: [
      { id: 'none', label: "None that I know of", icon: '✅' },
      { id: 'wool-sensitive', label: "Sensitive to wool / animal fibers", icon: '🐑' },
      { id: 'hypoallergenic', label: "Prefer hypoallergenic options", icon: '💚' },
      { id: 'safe', label: "Not sure — keep it safe", icon: '🛡️' },
    ],
  },
  {
    id: 'color',
    question: "What kind of colors are you drawn to?",
    subtitle: "We'll show you yarns in your preferred palette",
    options: [
      { id: 'neutrals', label: "Solid neutrals", description: "White, cream, grey, black, brown", icon: '⚪' },
      { id: 'brights', label: "Solid brights or jewel tones", icon: '💎' },
      { id: 'pastels', label: "Soft pastels", icon: '🌸' },
      { id: 'variegated', label: "Variegated / self-striping", description: "Multiple colors in one skein", icon: '🌈' },
      { id: 'heathered', label: "Heathered or tweed look", icon: '🍂' },
      { id: 'open', label: "I'm open to anything!", icon: '✨' },
    ],
  },
  {
    id: 'timeline',
    question: "How quickly do you want to finish?",
    options: [
      { id: 'fast', label: "Fast — I want a weekend project", icon: '🚀' },
      { id: 'medium', label: "Medium — a few weeks is fine", icon: '📅' },
      { id: 'no-rush', label: "No rush — I'll work on it over time", icon: '🐢' },
    ],
  },
];

export function getQuestionsForPath(skillLevel: SkillLevel): QuizQuestion[] {
  if (skillLevel === 'beginner') {
    return quizQuestions.filter(q => !q.skipForBeginners);
  }
  return quizQuestions;
}
