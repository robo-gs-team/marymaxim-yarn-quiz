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
        image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/M95449.jpg?v=1705343441"
      },
      { 
        id: 'scarf', 
        label: "Scarf, cowl, or shawl",
        image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/95844a.jpg?v=1765219919"
      },
      { 
        id: 'hat', 
        label: "Hat, mittens, or headband",
        image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/94158a.jpg?v=1764878992"
      },
      { 
        id: 'sweater', 
        label: "Sweater or cardigan",
        image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/94174a.jpg?v=1764967730"
      },
      { 
        id: 'baby', 
        label: "Baby items",
        description: "Blankets, booties, clothing",
        image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/95716.jpg?v=1727115047"
      },
      { 
        id: 'home', 
        label: "Home décor",
        description: "Pillows, baskets, dishcloths",
        image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/2020-09.jpg?v=1764613496"
      },
      { 
        id: 'amigurumi', 
        label: "Amigurumi or toys",
        image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/94190_both.jpg?v=1764782407"
      },
      { 
        id: 'slippers', 
        label: "Slippers or socks",
        image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/201801k-3.jpg?v=1762865188"
      },
      { 
        id: 'inspire', 
        label: "I'm not sure yet",
        description: "Inspire me!",
        image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/94212.jpg?v=1767024657"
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
        image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/m96083rev.jpg?v=1763581653"
      },
      { 
        id: 'crochet', 
        label: "Crochet",
        image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/products/95084.jpg?v=1679665389"
      },
      { 
        id: 'both', 
        label: "I'm not sure yet",
        description: "Show me options for either craft",
        image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/M95904.jpg?v=1752238511"
      },
    ],
  },
  // Question 4: Yarn Thickness Preference (NEW)
  {
    id: 'thickness-pref',
    question: "What yarn thickness do you prefer?",
    subtitle: "This determines the weight of yarn we'll recommend",
    displayStyle: 'list',
    options: [
      { id: 'thin', label: "Thin — delicate, detailed stitches" },
      { id: 'medium', label: "Medium — versatile, most common" },
      { id: 'thick', label: "Thick — quick projects, cozy" },
      { id: 'super-thick', label: "Super thick — fastest, chunky" },
      { id: 'not-sure', label: "I'm not sure", description: "We'll recommend the most versatile option" },
    ],
  },
  // Question 5: Timeline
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
      { id: 'variegated', label: "Variegated colors" },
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
