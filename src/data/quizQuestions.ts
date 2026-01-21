export type SkillLevel = 'beginner' | 'intermediate' | 'experienced';

export interface QuizOption {
  id: string;
  label: string;
  description?: string;
  image?: string;
  colorSwatches?: string[]; // For color options - array of hex colors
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
  displayStyle?: 'list' | 'grid' | 'color-swatches';
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'skill-level',
    question: "How would you describe your crafting experience?",
    subtitle: "This helps us tailor our recommendations to you",
    displayStyle: 'list',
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
    displayStyle: 'grid',
    options: [
      { 
        id: 'blanket', 
        label: "Blanket or afghan",
        image: "https://www.marymaxim.com/cdn/shop/files/49766web2.jpg?v=1714482497&width=460"
      },
      { 
        id: 'scarf', 
        label: "Scarf, cowl, or shawl",
        image: "https://www.marymaxim.com/cdn/shop/files/1536web2.jpg?v=1690555286&width=460"
      },
      { 
        id: 'hat', 
        label: "Hat, mittens, or headband",
        image: "https://www.marymaxim.com/cdn/shop/files/1527web2.jpg?v=1689081188&width=460"
      },
      { 
        id: 'sweater', 
        label: "Sweater or cardigan",
        image: "https://www.marymaxim.com/cdn/shop/files/GU519402web2.jpg?v=1723652212&width=460"
      },
      { 
        id: 'baby', 
        label: "Baby items",
        description: "Blankets, booties, clothing",
        image: "https://www.marymaxim.com/cdn/shop/files/42527web2.jpg?v=1724336428&width=460"
      },
      { 
        id: 'home', 
        label: "Home décor",
        description: "Pillows, baskets, dishcloths",
        image: "https://www.marymaxim.com/cdn/shop/files/GU519391web2.jpg?v=1722863509&width=460"
      },
      { 
        id: 'amigurumi', 
        label: "Amigurumi or toys",
        image: "https://www.marymaxim.com/cdn/shop/products/4916S.jpg?v=1681234149&width=460"
      },
      { 
        id: 'slippers', 
        label: "Slippers or socks",
        image: "https://www.marymaxim.com/cdn/shop/files/1517web2.jpg?v=1688045645&width=460"
      },
      { 
        id: 'inspire', 
        label: "I'm not sure yet",
        description: "Inspire me!",
        image: "https://www.marymaxim.com/cdn/shop/files/Y51624.jpg?v=1746621853&width=460"
      },
    ],
  },
  {
    id: 'technique',
    question: "How will you be making it?",
    subtitle: "Select your craft of choice",
    displayStyle: 'grid',
    options: [
      { 
        id: 'knitting', 
        label: "Knitting",
        image: "https://www.marymaxim.com/cdn/shop/files/GU519402web2.jpg?v=1723652212&width=460"
      },
      { 
        id: 'crochet', 
        label: "Crochet",
        image: "https://www.marymaxim.com/cdn/shop/files/49766web2.jpg?v=1714482497&width=460"
      },
      { 
        id: 'both', 
        label: "I do both",
        description: "Haven't decided yet",
        image: "https://www.marymaxim.com/cdn/shop/files/Y51624.jpg?v=1746621853&width=460"
      },
    ],
  },
  {
    id: 'priorities',
    question: "What's most important for this project?",
    subtitle: "Pick up to 2 priorities",
    multiSelect: true,
    maxSelections: 2,
    displayStyle: 'list',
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
    displayStyle: 'list',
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
    displayStyle: 'list',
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
    displayStyle: 'color-swatches',
    options: [
      { 
        id: 'neutrals', 
        label: "Solid neutrals", 
        description: "White, cream, grey, black, brown",
        colorSwatches: ['#FFFFFF', '#F5F5DC', '#808080', '#2C2C2C', '#8B4513']
      },
      { 
        id: 'brights', 
        label: "Brights & jewel tones",
        colorSwatches: ['#DC143C', '#FF6B00', '#FFD700', '#228B22', '#4169E1', '#9400D3']
      },
      { 
        id: 'pastels', 
        label: "Soft pastels",
        colorSwatches: ['#FFB6C1', '#FFDAB9', '#FFFACD', '#98FB98', '#ADD8E6', '#E6E6FA']
      },
      { 
        id: 'variegated', 
        label: "Variegated / self-striping",
        description: "Multiple colors in one skein",
        colorSwatches: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD']
      },
      { 
        id: 'heathered', 
        label: "Heathered or tweed",
        colorSwatches: ['#8B7355', '#6B8E23', '#708090', '#BC8F8F', '#A0522D']
      },
      { 
        id: 'open', 
        label: "I'm open to anything!",
        colorSwatches: ['#FF6B6B', '#FFD93D', '#6BCB77', '#4D96FF', '#9B59B6', '#E74C3C']
      },
    ],
  },
  {
    id: 'timeline',
    question: "How quickly do you want to finish?",
    displayStyle: 'list',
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