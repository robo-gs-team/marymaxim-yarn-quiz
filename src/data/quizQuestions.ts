// Import project images
import blanketImg from '@/assets/projects/blanket.jpg';
import scarfImg from '@/assets/projects/scarf.jpg';
import hatImg from '@/assets/projects/hat.jpg';
import sweaterImg from '@/assets/projects/sweater.jpg';
import babyImg from '@/assets/projects/baby.jpg';
import homeImg from '@/assets/projects/home.jpg';
import amigurumiImg from '@/assets/projects/amigurumi.jpg';
import slippersImg from '@/assets/projects/slippers.jpg';
import inspireImg from '@/assets/projects/inspire.jpg';
import knittingImg from '@/assets/projects/knitting.jpg';
import crochetImg from '@/assets/projects/crochet.jpg';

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
  // Question 1: Skill Level (determines question path)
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
  // Question 2: Project Type (primary driver)
  {
    id: 'project-type',
    question: "What are you planning to make?",
    subtitle: "Select the project closest to what you have in mind",
    displayStyle: 'grid',
    options: [
      { 
        id: 'blanket', 
        label: "Blanket or afghan",
        image: blanketImg
      },
      { 
        id: 'scarf', 
        label: "Scarf, cowl, or shawl",
        image: scarfImg
      },
      { 
        id: 'hat', 
        label: "Hat, mittens, or headband",
        image: hatImg
      },
      { 
        id: 'sweater', 
        label: "Sweater or cardigan",
        image: sweaterImg
      },
      { 
        id: 'baby', 
        label: "Baby items",
        description: "Blankets, booties, clothing",
        image: babyImg
      },
      { 
        id: 'home', 
        label: "Home décor",
        description: "Pillows, baskets, dishcloths",
        image: homeImg
      },
      { 
        id: 'amigurumi', 
        label: "Amigurumi or toys",
        image: amigurumiImg
      },
      { 
        id: 'slippers', 
        label: "Slippers or socks",
        image: slippersImg
      },
      { 
        id: 'inspire', 
        label: "I'm not sure yet",
        description: "Inspire me!",
        image: inspireImg
      },
    ],
  },
  // Question 3: Technique (will be used for yarn filtering)
  {
    id: 'technique',
    question: "How will you be making it?",
    subtitle: "Select your craft of choice",
    displayStyle: 'grid',
    options: [
      { 
        id: 'knitting', 
        label: "Knitting",
        image: knittingImg
      },
      { 
        id: 'crochet', 
        label: "Crochet",
        image: crochetImg
      },
      { 
        id: 'both', 
        label: "I do both",
        description: "Haven't decided yet",
        image: inspireImg
      },
    ],
  },
  // Question 4: Timeline (moved earlier - affects weight recommendations significantly)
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
  // Question 5: Priorities (updated options)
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
      { id: 'colors', label: "Lots of color choices" },
      { id: 'texture', label: "Interesting texture (sparkle, tweed)" },
      { id: 'premium', label: "Premium or luxury feel" },
    ],
  },
  // Question 6: Wear & Use (NEW - from blog article)
  {
    id: 'wear-use',
    question: "What matters most for how this will be worn or used?",
    subtitle: "This helps us match the right fiber properties",
    displayStyle: 'list',
    options: [
      { 
        id: 'durability', 
        label: "Durability", 
        description: "Will get heavy use or frequent washing" 
      },
      { 
        id: 'breathability', 
        label: "Breathability", 
        description: "For warmer weather or layering" 
      },
      { 
        id: 'drape', 
        label: "Nice drape", 
        description: "Soft and flowy, not stiff" 
      },
      { 
        id: 'structure', 
        label: "Structure", 
        description: "Holds its shape well" 
      },
      { 
        id: 'comfortable', 
        label: "Not sure — just comfortable!" 
      },
    ],
  },
  // Question 7: Recipient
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
  // Question 8: Color Preference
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
  // Question 9: Fiber Preferences (enhanced from sensitivities)
  {
    id: 'fiber-preferences',
    question: "Do you have any fiber preferences or sensitivities?",
    subtitle: "We'll match you with the right materials",
    skipForBeginners: true,
    displayStyle: 'list',
    options: [
      { 
        id: 'natural', 
        label: "I prefer natural fibers", 
        description: "Wool, alpaca, cotton, silk" 
      },
      { 
        id: 'synthetic', 
        label: "I prefer easy-care synthetics", 
        description: "Acrylic — durable and machine washable" 
      },
      { 
        id: 'wool-sensitive', 
        label: "I'm sensitive to wool", 
        description: "Avoid animal fibers" 
      },
      { 
        id: 'hypoallergenic', 
        label: "I need hypoallergenic options" 
      },
      { 
        id: 'no-preference', 
        label: "No preference — surprise me!" 
      },
    ],
  },
];

export function getQuestionsForPath(skillLevel: SkillLevel): QuizQuestion[] {
  if (skillLevel === 'beginner') {
    return quizQuestions.filter(q => !q.skipForBeginners);
  }
  return quizQuestions;
}
