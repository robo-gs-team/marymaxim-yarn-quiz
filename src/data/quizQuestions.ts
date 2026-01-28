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

export interface QuizOption {
  id: string;
  label: string;
  description?: string;
  image?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  subtitle?: string;
  multiSelect?: boolean;
  maxSelections?: number;
  options: QuizOption[];
  displayStyle?: 'list' | 'grid';
}

export const quizQuestions: QuizQuestion[] = [
  // Question 1: Experience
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
  // Question 2: Project Type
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
  // Question 3: Technique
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
        label: "I'm not sure yet",
        description: "Show me options for either craft"
      },
    ],
  },
  // Question 4: Timeline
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
  // Question 5: Priorities (pick up to 2)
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
  // Question 6: Wear & Use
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
  // Question 7: Fiber Preference
  {
    id: 'fiber-preferences',
    question: "Do you have any fiber preferences?",
    subtitle: "We'll match you with the right materials",
    displayStyle: 'list',
    options: [
      { 
        id: 'acrylic', 
        label: "Acrylic", 
        description: "Easy care, durable, budget-friendly" 
      },
      { 
        id: 'wool-blend', 
        label: "Wool Blend", 
        description: "Warm, natural, premium feel" 
      },
      { 
        id: 'cotton-blend', 
        label: "Cotton Blend", 
        description: "Breathable, great for warm weather" 
      },
      { 
        id: 'alpaca-blend', 
        label: "Alpaca Blend", 
        description: "Luxuriously soft and warm" 
      },
      { 
        id: 'no-preference', 
        label: "No preference — surprise me!" 
      },
    ],
  },
];
