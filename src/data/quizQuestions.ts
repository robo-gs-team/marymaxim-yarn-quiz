export type SkillLevel = 'beginner' | 'intermediate' | 'experienced';

export interface QuizOption {
  id: string;
  label: string;
  description?: string;
  image?: string;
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
      },
      {
        id: 'intermediate',
        label: "I've completed a few projects",
        description: "Comfortable with basic stitches, ready for more",
      },
      {
        id: 'experienced',
        label: "I'm experienced",
        description: "Confident with complex patterns and techniques",
      },
    ],
  },
  {
    id: 'project-type',
    question: "What are you planning to make?",
    subtitle: "Select the project closest to what you have in mind",
    options: [
      { id: 'blanket', label: "Blanket or afghan" },
      { id: 'scarf', label: "Scarf, cowl, or shawl" },
      { id: 'hat', label: "Hat, mittens, or headband" },
      { id: 'sweater', label: "Sweater or cardigan" },
      { id: 'baby', label: "Baby items", description: "Blankets, booties, clothing" },
      { id: 'home', label: "Home décor", description: "Pillows, baskets, dishcloths" },
      { id: 'amigurumi', label: "Amigurumi or toys" },
      { id: 'slippers', label: "Slippers or socks" },
      { id: 'inspire', label: "I'm not sure yet — inspire me!" },
    ],
  },
  {
    id: 'technique',
    question: "How will you be making it?",
    subtitle: "Select your craft of choice",
    options: [
      { id: 'knitting', label: "Knitting" },
      { id: 'crochet', label: "Crochet" },
      { id: 'both', label: "I do both / haven't decided" },
    ],
  },
  {
    id: 'priorities',
    question: "What's most important for this project?",
    subtitle: "Pick up to 2 priorities",
    multiSelect: true,
    maxSelections: 2,
    options: [
      { id: 'soft', label: "Super soft against skin" },
      { id: 'easy-care', label: "Easy care (machine wash & dry)" },
      { id: 'warmth', label: "Warmth and coziness" },
      { id: 'budget', label: "Budget-friendly" },
      { id: 'quick', label: "Quick to finish" },
      { id: 'premium', label: "Premium or luxury feel" },
      { id: 'eco', label: "Eco-friendly or natural fibers" },
    ],
  },
  {
    id: 'recipient',
    question: "Who will use the finished item?",
    options: [
      { id: 'me', label: "Me" },
      { id: 'baby-child', label: "A baby or young child" },
      { id: 'gift-adult', label: "A gift for an adult" },
      { id: 'home', label: "My home" },
      { id: 'charity', label: "Charity / donation" },
    ],
  },
  {
    id: 'sensitivities',
    question: "Any fiber sensitivities to consider?",
    subtitle: "We'll filter out yarns that might cause irritation",
    skipForBeginners: true,
    options: [
      { id: 'none', label: "None that I know of" },
      { id: 'wool-sensitive', label: "Sensitive to wool / animal fibers" },
      { id: 'hypoallergenic', label: "Prefer hypoallergenic options" },
      { id: 'safe', label: "Not sure — keep it safe" },
    ],
  },
  {
    id: 'color',
    question: "What kind of colors are you drawn to?",
    subtitle: "We'll show you yarns in your preferred palette",
    options: [
      { id: 'neutrals', label: "Solid neutrals", description: "White, cream, grey, black, brown" },
      { id: 'brights', label: "Solid brights or jewel tones" },
      { id: 'pastels', label: "Soft pastels" },
      { id: 'variegated', label: "Variegated / self-striping", description: "Multiple colors in one skein" },
      { id: 'heathered', label: "Heathered or tweed look" },
      { id: 'open', label: "I'm open to anything!" },
    ],
  },
  {
    id: 'timeline',
    question: "How quickly do you want to finish?",
    options: [
      { id: 'fast', label: "Fast — I want a weekend project" },
      { id: 'medium', label: "Medium — a few weeks is fine" },
      { id: 'no-rush', label: "No rush — I'll work on it over time" },
    ],
  },
];

export function getQuestionsForPath(skillLevel: SkillLevel): QuizQuestion[] {
  if (skillLevel === 'beginner') {
    return quizQuestions.filter(q => !q.skipForBeginners);
  }
  return quizQuestions;
}