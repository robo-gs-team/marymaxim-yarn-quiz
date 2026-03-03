// Mary Maxim Yarn Quiz - YARNS (CA)
// 33 Curated Yarns across 7 weight categories
// Updated per Mitch's feedback (Feb 2026)

export interface Yarn {
  id: string;
  name: string;
  title: string;
  fiber: string;
  fiber_category: string;
  weight: string;
  weight_num: number;
  priority: number;       // 1 = top pick, 2 = strong secondary, 3 = alternative, 4 = niche only
  tags: string[];          // use-case tags for matching logic
  url: string;
  image: string;
  price: number;
}

export const YARNS: Yarn[] = [
  // ============ WEIGHT 1 — SUPERFINE ============
  {
    id: "mary-maxim-twinkle-fingering-weight-baby-yarn-ca",
    name: "Twinkle",
    title: "Mary Maxim Twinkle Baby Yarn",
    fiber: "100% Acrylic",
    fiber_category: "Acrylic",
    weight: "1 Superfine",
    weight_num: 1,
    priority: 1,
    tags: ["baby-only", "soft"],  // RESTRICTED to Baby projects
    url: "https://www.marymaxim.ca/products/mary-maxim-twinkle-fingering-weight-baby-yarn-ca",
    image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/mint01.jpg?v=1736461921",
    price: 3.99
  },
  {
    id: "patons-kroy-sock-yarn-15703-ca",
    name: "Patons Kroy Sock",
    title: "Patons Kroy Sock Yarn",
    fiber: "75% Wool, 25% Nylon",
    fiber_category: "Wool Blend",
    weight: "1 Superfine",
    weight_num: 1,
    priority: 2,
    tags: ["socks-only", "wool"],  // RESTRICTED to Socks projects
    url: "https://www.marymaxim.ca/products/patons-kroy-sock-yarn-15703-ca",
    image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/1725011_ball.jpg?v=1726760461",
    price: 8.99
  },
  {
    id: "premier-fruits-sock-yarn",
    name: "Premier Fruits Sock",
    title: "Premier Fruits Sock Yarn",
    fiber: "100% Acrylic",
    fiber_category: "Acrylic",
    weight: "1 Superfine",
    weight_num: 1,
    priority: 2,
    tags: ["socks-only"],  // RESTRICTED to Socks projects
    url: "https://www.marymaxim.ca/products/premier-fruits-sock-yarn",
    image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/Dragonfruit_ball.jpg?v=1759860138",
    price: 5.99
  },

  // ============ WEIGHT 2 — FINE ============
  {
    id: "mary-maxim-baby-s-best-dk-sportweight-yarn-ca",
    name: "Baby's Best",
    title: "Mary Maxim Baby's Best Yarn",
    fiber: "70% Acrylic, 30% Nylon",
    fiber_category: "Acrylic",
    weight: "2 Fine",
    weight_num: 2,
    priority: 1,
    tags: ["baby-only", "soft"],  // RESTRICTED to Baby projects
    url: "https://www.marymaxim.ca/products/mary-maxim-baby-s-best-dk-sportweight-yarn-ca",
    image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/lisiting-image_01_962623d2-8bf9-45eb-94f6-9bde0cd2fe3a.jpg?v=1760107706",
    price: 3.99
  },

  // ============ WEIGHT 3 — LIGHT / DK ============
  {
    id: "mary-maxim-prism-yarn-ca",
    name: "Prism",
    title: "Mary Maxim Prism Yarn",
    fiber: "100% Acrylic",
    fiber_category: "Acrylic",
    weight: "3 Light/DK",
    weight_num: 3,
    priority: 1,
    tags: ["all", "variegated", "premium", "soft"],  // Added soft per Mitch
    url: "https://www.marymaxim.ca/products/mary-maxim-prism-yarn-ca",
    image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/lakeside01.jpg?v=1722877631",
    price: 7.99
  },
  {
    id: "mary-maxim-mellowspun-dk-yarn",
    name: "Mellowspun DK",
    title: "Mary Maxim Mellowspun DK Yarn",
    fiber: "100% Acrylic",
    fiber_category: "Acrylic",
    weight: "3 Light/DK",
    weight_num: 3,
    priority: 1,
    tags: ["all", "soft"],
    url: "https://www.marymaxim.ca/products/mary-maxim-mellowspun-dk-yarn",
    image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/y51642-rose-ball.jpg?v=1761248523",
    price: 6.99
  },
  {
    id: "premier-everyday-anti-pilling-dk-yarn",
    name: "Premier Anti-Pilling Everyday DK",
    title: "Premier Everyday Anti-Pilling DK Yarn",
    fiber: "100% Anti-Pilling Acrylic",
    fiber_category: "Acrylic",
    weight: "3 Light/DK",
    weight_num: 3,
    priority: 2,
    tags: ["all", "anti-pilling"],
    url: "https://www.marymaxim.ca/products/premier-everyday-anti-pilling-dk-yarn",
    image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/Y68201_ball.jpg?v=1749837068",
    price: 6.99
  },
  {
    id: "bernat-softee-baby-cotton-yarn",
    name: "Bernat Softee Baby Cotton",
    title: "Bernat Softee Baby Cotton Yarn",
    fiber: "60% Cotton, 40% Acrylic",
    fiber_category: "Cotton Blend",
    weight: "3 Light/DK",
    weight_num: 3,
    priority: 3,
    tags: ["baby-only", "cotton", "soft"],  // RESTRICTED to Baby projects
    url: "https://www.marymaxim.ca/products/bernat-softee-baby-cotton-yarn",
    image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/Y6912001_ball.jpg?v=1752587068",
    price: 4.99
  },

  // ============ WEIGHT 4 — WORSTED ============
  {
    id: "mary-maxim-starlette-worsted-weight-yarn-ca",
    name: "Starlette",
    title: "Mary Maxim Starlette Yarn",
    fiber: "100% Acrylic",
    fiber_category: "Acrylic",
    weight: "4 Worsted",
    weight_num: 4,
    priority: 1,
    tags: ["all", "soft", "versatile"],
    url: "https://www.marymaxim.ca/products/mary-maxim-starlette-worsted-weight-yarn-ca",
    image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/denim1.jpg?v=1736461771",
    price: 6.99
  },
  {
    id: "mary-maxim-natural-alpaca-tweed-ca",
    name: "Natural Alpaca Tweed",
    title: "Mary Maxim Natural Alpaca Tweed",
    fiber: "77% Acrylic, 20% Alpaca, 3% Viscose",
    fiber_category: "Alpaca Blend",
    weight: "4 Worsted",
    weight_num: 4,
    priority: 2,
    tags: ["all", "soft", "alpaca", "versatile"],  // Removed "premium" - Prism is now premium pick
    url: "https://www.marymaxim.ca/products/mary-maxim-natural-alpaca-tweed-ca",
    image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/rec_7947.jpg?v=1722871311",
    price: 7.99
  },
  {
    id: "mary-maxim-maximum-value-yarn-ca",
    name: "Maximum Value",
    title: "Mary Maxim Maximum Value Yarn",
    fiber: "100% Acrylic",
    fiber_category: "Acrylic",
    weight: "4 Worsted",
    weight_num: 4,
    priority: 2,
    tags: ["all", "value", "versatile"],
    url: "https://www.marymaxim.ca/products/mary-maxim-maximum-value-yarn-ca",
    image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/y201031-lightDenim-ball.jpg?v=1760983096",
    price: 8.99
  },
  {
    id: "bag-o-day-tonal-hues-yarn",
    name: "Bag-O-Day Tonal Hues",
    title: "Bag-O-Day Tonal Hues Yarn",
    fiber: "100% Acrylic",
    fiber_category: "Acrylic",
    weight: "4 Worsted",
    weight_num: 4,
    priority: 2,
    tags: ["all", "variegated", "anti-pilling"],
    url: "https://www.marymaxim.ca/products/bag-o-day-tonal-hues-yarn",
    image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/YY609Ball_2262.jpg?v=1747837068",
    price: 8.99
  },
  {
    id: "mary-maxim-starlette-sparkle-ca",
    name: "Starlette Sparkle",
    title: "Mary Maxim Starlette Sparkle",
    fiber: "98% Acrylic, 2% Polyester",
    fiber_category: "Acrylic",
    weight: "4 Worsted",
    weight_num: 4,
    priority: 2,
    tags: ["all", "soft", "holiday", "versatile", "variegated"],
    url: "https://www.marymaxim.ca/products/mary-maxim-starlette-sparkle-ca",
    image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/ruby_01.jpg?v=1736461628",
    price: 6.99
  },
  {
    id: "mary-maxim-baby-value-yarn-ca",
    name: "Baby Value",
    title: "Mary Maxim Baby Value Yarn",
    fiber: "100% Acrylic",
    fiber_category: "Acrylic",
    weight: "4 Worsted",
    weight_num: 4,
    priority: 2,
    tags: ["baby-only", "value"],  // RESTRICTED to Baby projects
    url: "https://www.marymaxim.ca/products/mary-maxim-baby-value-yarn-ca",
    image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/y006800-blue.jpg?v=1736431479",
    price: 6.99
  },
  {
    id: "lily-sugar-n-cream-worsted-weight-yarn",
    name: "Lily Sugar'n Cream",
    title: "Lily Sugar'n Cream Yarn",
    fiber: "100% Cotton",
    fiber_category: "Cotton",
    weight: "4 Worsted",
    weight_num: 4,
    priority: 3,
    tags: ["cotton", "home", "dishcloths"],
    url: "https://www.marymaxim.ca/products/lily-sugar-n-cream-worsted-weight-yarn",
    image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/10200101530-2000x2000-ea39662f-2fec-400c-8666-741e90f25b50.jpg?v=1721069007",
    price: 4.99
  },
  {
    id: "premier-home-cotton-blend-yarn-ball-ca",
    name: "Premier Home Cotton",
    title: "Premier Home Cotton Blend Yarn",
    fiber: "85% Cotton, 15% Polyester",
    fiber_category: "Cotton Blend",
    weight: "4 Worsted",
    weight_num: 4,
    priority: 3,
    tags: ["cotton", "home", "dishcloths"],
    url: "https://www.marymaxim.ca/products/premier-home-cotton-blend-yarn-ball-ca",
    image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/products/y015.jpg?v=1615483069",
    price: 3.99
  },
  {
    id: "caron-simply-soft-yarn-ca",
    name: "Caron Simply Soft",
    title: "Caron Simply Soft Yarn",
    fiber: "100% Acrylic",
    fiber_category: "Acrylic",
    weight: "4 Worsted",
    weight_num: 4,
    priority: 3,
    tags: ["all", "soft", "versatile"],
    url: "https://www.marymaxim.ca/products/caron-simply-soft-yarn-ca",
    image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/h970039721-2000x2000-28dc7b78-5699-4a2f-8c42-28fb22e9821e.jpg?v=1722519965",
    price: 7.99
  },
  {
    id: "red-heart-super-saver-worsted-weight-yarn",
    name: "Red Heart Super Saver",
    title: "Red Heart Super Saver Yarn",
    fiber: "100% Acrylic",
    fiber_category: "Acrylic",
    weight: "4 Worsted",
    weight_num: 4,
    priority: 3,
    tags: ["all", "versatile"],
    url: "https://www.marymaxim.ca/products/red-heart-super-saver-worsted-weight-yarn",
    image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/Chery_Red_ball.jpg?v=1738594630",
    price: 7.99
  },
  {
    id: "premier-basix-yarn",
    name: "Premier Basix Worsted",
    title: "Premier Basix Yarn",
    fiber: "100% Anti-Pilling Acrylic",
    fiber_category: "Acrylic",
    weight: "4 Worsted",
    weight_num: 4,
    priority: 3,
    tags: ["all", "anti-pilling", "soft"],
    url: "https://www.marymaxim.ca/products/premier-basix-yarn",
    image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/products/yy440balls.jpg?v=1615583069",
    price: 7.99
  },
  {
    id: "premier-anti-pilling-everyday-worsted-yarn",
    name: "Premier Anti-Pilling Everyday Worsted",
    title: "Premier Anti-Pilling Everyday Worsted Yarn",
    fiber: "100% Anti-Pilling Acrylic",
    fiber_category: "Acrylic",
    weight: "4 Worsted",
    weight_num: 4,
    priority: 3,
    tags: ["all", "anti-pilling", "soft"],
    url: "https://www.marymaxim.ca/products/premier-anti-pilling-everyday-worsted-yarn",
    image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/products/YY369balls.jpg?v=1629983069",
    price: 6.99
  },
  {
    id: "premier-spun-colors-yarn",
    name: "Premier Spun Colors",
    title: "Premier Spun Colors Yarn",
    fiber: "65% Acrylic, 35% Wool",
    fiber_category: "Wool Blend",
    weight: "4 Worsted",
    weight_num: 4,
    priority: 3,
    tags: ["all", "wool"],
    url: "https://www.marymaxim.ca/products/premier-spun-colors-yarn",
    image: "https://www.marymaxim.ca/cdn/shop/files/Spun_Colors_1110-05_Mallard_-_ball.jpg?v=1742409764&width=1980",
    price: 14.99
  },
  {
    id: "bernat-handicrafters-cotton-small-ball-yarn",
    name: "Bernat Handicrafter Cotton",
    title: "Bernat Handicrafter Cotton Small Ball Yarn",
    fiber: "100% Cotton",
    fiber_category: "Cotton",
    weight: "4 Worsted",
    weight_num: 4,
    priority: 3,
    tags: ["cotton", "home", "dishcloths"],
    url: "https://www.marymaxim.ca/products/bernat-handicrafters-cotton-small-ball-yarn",
    image: "https://www.marymaxim.ca/cdn/shop/files/16210101001-2000x2000-0a309a32-f25a-4123-86d0-3c0faab54628.jpg?v=1721137208&width=1980",
    price: 3.99
  },
  {
    id: "new-mary-maxim-best-value-yarn-ca",
    name: "Best Value",
    title: "Mary Maxim Best Value Yarn",
    fiber: "100% Acrylic",
    fiber_category: "Acrylic",
    weight: "4 Worsted",
    weight_num: 4,
    priority: 3,
    tags: ["all", "value"],
    url: "https://www.marymaxim.ca/products/new-mary-maxim-best-value-yarn-ca",
    image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/y665309-richred-ball.jpg?v=1759247654",
    price: 8.99
  },

  // ============ WEIGHT 5 — BULKY ============
  {
    id: "mary-maxim-titan-bulky-yarn-ca",
    name: "Titan",
    title: "Mary Maxim Titan Yarn",
    fiber: "100% Acrylic",
    fiber_category: "Acrylic",
    weight: "5 Bulky",
    weight_num: 5,
    priority: 1,
    tags: ["all", "soft"],  // Added soft for soft+warmth/quick combos
    url: "https://www.marymaxim.ca/products/mary-maxim-titan-bulky-yarn-ca",
    image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/titandarkgrey01.jpg?v=1722869983",
    price: 6.99
  },
  {
    id: "mary-maxim-marvelous-chunky-yarn-ca",
    name: "Marvelous Chunky",
    title: "Mary Maxim Marvelous Chunky Yarn",
    fiber: "100% Acrylic",
    fiber_category: "Acrylic",
    weight: "5 Bulky",
    weight_num: 5,
    priority: 2,
    tags: ["all", "variegated"],
    url: "https://www.marymaxim.ca/products/mary-maxim-marvelous-chunky-yarn-ca",
    image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/waterfront_01.jpg?v=1722879467",
    price: 14.99
  },
  {
    id: "premier-basix-chunky-yarn",
    name: "Premier Basix Chunky",
    title: "Premier Basix Chunky Yarn",
    fiber: "100% Anti-Pilling Acrylic",
    fiber_category: "Acrylic",
    weight: "5 Bulky",
    weight_num: 5,
    priority: 3,
    tags: ["all"],
    url: "https://www.marymaxim.ca/products/premier-basix-chunky-yarn",
    image: "https://www.marymaxim.ca/cdn/shop/files/Teal_ball_b63ab25c-78cd-4b28-a09c-d0d95b0acc2e.jpg?v=1742563255&width=1980",
    price: 8.99
  },
  {
    id: "mary-maxim-home-yarn",
    name: "Home",
    title: "Mary Maxim Home Yarn",
    fiber: "100% Acrylic",
    fiber_category: "Acrylic",
    weight: "5 Bulky",
    weight_num: 5,
    priority: 4,
    tags: ["home-only"],  // RESTRICTED: only recommend for Home project type
    url: "https://www.marymaxim.ca/products/mary-maxim-home-yarn",
    image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/products/YY540ball.jpg?v=1663247103",
    price: 7.99
  },
  {
    id: "premier-colorfusion-chunky-yarn-1",
    name: "Premier Colorfusion Chunky",
    title: "Premier Colorfusion Chunky Yarn",
    fiber: "100% Acrylic",
    fiber_category: "Acrylic",
    weight: "5 Bulky",
    weight_num: 5,
    priority: 4,
    tags: ["all", "variegated"],
    url: "https://www.marymaxim.ca/products/premier-colorfusion-chunky-yarn-1",
    image: "https://www.marymaxim.ca/cdn/shop/products/ColorfusionChunky1174-02AutumnSky-ball.jpg?v=1680711719&width=1980",
    price: 8.99
  },

  // ============ WEIGHT 6 — SUPER BULKY ============
  {
    id: "premier-parfait-chunky-yarn",
    name: "Premier Parfait Chunky",
    title: "Premier Parfait Chunky Yarn",
    fiber: "100% Polyester",
    fiber_category: "Polyester",
    weight: "6 Super Bulky",
    weight_num: 6,
    priority: 1,
    tags: ["all", "soft"],  // Removed "baby" - not baby-restricted, just soft
    url: "https://www.marymaxim.ca/products/premier-parfait-chunky-yarn",
    image: "https://www.marymaxim.ca/cdn/shop/products/ParfaitChunky1150-30Emerald-ball.jpg?v=1680786264&width=1980",
    price: 5.99
  },
  {
    id: "premier-everyday-bulky-yarn",
    name: "Premier Everyday Bulky",
    title: "Premier Everyday Anti-Pilling Bulky Yarn",
    fiber: "100% Acrylic",
    fiber_category: "Acrylic",
    weight: "6 Super Bulky",
    weight_num: 6,
    priority: 2,
    tags: ["all", "soft", "anti-pilling"],
    url: "https://www.marymaxim.ca/products/premier-everyday-bulky-yarn",
    image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/products/EverydayBulky1068-24Rust-ball.jpg?v=1742918732",
    price: 3.97
  },
  {
    id: "premier-parfait-plush-yarn",
    name: "Premier Parfait Plush",
    title: "Premier Parfait Plush Yarn",
    fiber: "100% Polyester",
    fiber_category: "Polyester",
    weight: "6 Super Bulky",
    weight_num: 6,
    priority: 3,
    tags: ["all", "soft"],
    url: "https://www.marymaxim.ca/products/premier-parfait-plush-yarn",
    image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/Y71101_ball.jpg?v=1759859138",
    price: 12.99
  },
  {
    id: "bernat-softee-chunky-yarn-611",
    name: "Bernat Softee Chunky",
    title: "Bernat Softee Chunky Yarn",
    fiber: "100% Acrylic",
    fiber_category: "Acrylic",
    weight: "6 Super Bulky",
    weight_num: 6,
    priority: 4,
    tags: ["all"],
    url: "https://www.marymaxim.ca/products/bernat-softee-chunky-yarn-611",
    image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/True_Grey_ball_db647509-8281-4590-8c9c-19c53db41f2c.jpg?v=1742576306",
    price: 8.99
  },

  // ============ WEIGHT 7 — JUMBO ============
  {
    id: "bernat-blanket-extra-thick-yarn",
    name: "Bernat Blanket Extra Thick",
    title: "Bernat Blanket Extra Thick Yarn",
    fiber: "100% Polyester",
    fiber_category: "Polyester",
    weight: "7 Jumbo",
    weight_num: 7,
    priority: 1,
    tags: ["all", "soft"],
    url: "https://www.marymaxim.ca/products/bernat-blanket-extra-thick-yarn",
    image: "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/Y70662001_ball.jpg?v=1758650932",
    price: 19.99
  },
];


// ============ QUIZ OPTIONS ============

export const SKILL_LEVELS = ['Beginner', 'Easy', 'Intermediate'] as const;

export const PROJECT_TYPES = [
  'Blanket',
  'Scarf/Shawl',
  'Accessories',    // hat, mittens, headband
  'Sweater',
  'Baby',
  'Home',           // pillows, baskets, dishcloths, kitchen
  'Toys',           // amigurumi
  'Socks/Slippers',
  'Other'
] as const;

export const CRAFT_TYPES = ['Knit', 'Crochet'] as const;

// NEW: Thickness preference (HIGHEST weight for yarn selection)
export const THICKNESS_PREFS = [
  'Thin',        // weights 1-2
  'Medium',      // weights 3-4
  'Thick',       // weights 5-6
  'Super Thick'  // weights 6-7
] as const;

export const TIMELINES = ['Fast', 'Medium', 'Slow'] as const;

// UPDATED: Added "Variegated colors" option
export const PRIORITIES = [
  'Super soft against skin',
  'Easy care (machine wash & dry)',
  'Warmth and coziness',
  'Budget-friendly',
  'Quick to finish',
  'Lots of color choices',
  'Variegated colors',        // NEW
  'Premium or luxury feel'
] as const;

// UPDATED: Removed "Structure" option
export const WEAR_USE = [
  'Durability',      // heavy use, frequent washing
  'Breathability',   // warmer weather, layering
  'Nice drape',      // soft and flowy
  'Not sure'
] as const;

// UPDATED: Removed "Cotton" option — only Cotton Blend remains
export const FIBER_PREFS = [
  'Acrylic',
  'Wool Blend',
  'Cotton Blend',
  'Alpaca Blend',
  'No preference'
] as const;


// ============ YARN RECOMMENDATION LOGIC ============

export interface QuizAnswers {
  skillLevel: string;
  projectType: string;
  craftType: string;
  thicknessPref: string;    // NEW: highest-weighted question
  timeline: string;
  priorities: string[];     // up to 2
  fiberPref: string;
}

/**
 * Get recommended yarns based on quiz answers.
 *
 * WEIGHTING RULES (Feb 2026 - per Mitch):
 * 
 * FOR YARN SELECTION:
 *   - Thickness preference: HIGHEST weight (primary driver of yarn weight)
 *   - Fiber preference: HIGH weight
 *   - Priorities: MEDIUM weight, always bias toward Acrylic
 *   - Timeline: LOW weight (only "Fast" has slight impact toward bulky)
 *   - Project type: NO weight EXCEPT Baby/Home/Toys/Socks (these RESTRICT yarns)
 *   - Project type: NO weight EXCEPT Baby/Home/Toys/Socks (these RESTRICT yarns)
 *   - Skill level: NO weight on yarn
 *   - Craft type: NO weight on yarn
 * 
 * RESTRICTIONS:
 *   - Baby yarns (baby-only tag) → ONLY appear if project = Baby
 *   - Sock yarns (socks-only tag) → ONLY appear if project = Socks/Slippers
 *   - Home yarn (home-only tag) → ONLY appear if project = Home
 */
export function getRecommendedYarns(answers: QuizAnswers): Yarn[] {
  let pool = [...YARNS];

  // ──────────────────────────────────────────────
  // 1. PROJECT-TYPE RESTRICTIONS (hard filters)
  // ──────────────────────────────────────────────
  
  // Baby yarns: ONLY for Baby projects
  if (answers.projectType !== 'Baby') {
    pool = pool.filter(y => !y.tags.includes('baby-only'));
  }
  
  // Sock yarns: ONLY for Socks/Slippers projects
  if (answers.projectType !== 'Socks/Slippers') {
    pool = pool.filter(y => !y.tags.includes('socks-only'));
  }
  
  // Home yarn: ONLY for Home projects
  if (answers.projectType !== 'Home') {
    pool = pool.filter(y => !y.tags.includes('home-only'));
  }

  // ──────────────────────────────────────────────
  // 2. DETERMINE PREFERRED WEIGHTS FROM THICKNESS
  // ──────────────────────────────────────────────
  let preferredWeights: number[];

  switch (answers.thicknessPref) {
    case 'Thin':
      preferredWeights = [1, 2];
      break;
    case 'Medium':
      preferredWeights = [3, 4];
      break;
    case 'Thick':
      preferredWeights = [5, 6];
      break;
    case 'Super Thick':
      preferredWeights = [6, 7];
      break;
    default:
      preferredWeights = [3, 4];  // default to medium
  }

  // Timeline: LOW impact — only "Fast" nudges toward heavier weights
  if (answers.timeline === 'Fast' && !['Thick', 'Super Thick'].includes(answers.thicknessPref)) {
    // If they didn't already pick thick but want fast, slightly expand to include bulkier
    preferredWeights = [...new Set([...preferredWeights, 5, 6])];
  }

  // ──────────────────────────────────────────────
  // 3. FIBER FILTERING (HIGH impact)
  // ──────────────────────────────────────────────
  if (answers.fiberPref && answers.fiberPref !== 'No preference') {
    // Cotton Blend selection should also include 100% Cotton yarns (and vice versa)
    let filtered: Yarn[];
    if (answers.fiberPref === 'Cotton Blend' || answers.fiberPref === 'Cotton') {
      filtered = pool.filter(y => y.fiber_category === 'Cotton' || y.fiber_category === 'Cotton Blend');
    } else {
      filtered = pool.filter(y => y.fiber_category === answers.fiberPref);
    }
    if (filtered.length > 0) pool = filtered;
  }
  
  // Always bias toward Acrylic when no preference or when pool is mixed
  // (Acrylic yarns get a scoring bonus below)

  // ──────────────────────────────────────────────
  // 4. SCORE & SORT
  // ──────────────────────────────────────────────
  const scored = pool.map(yarn => {
    let score = 0;

    // --- Thickness/Weight match (HIGHEST impact) ---
    if (preferredWeights.includes(yarn.weight_num)) {
      score += 50;
    }

    // --- Mitch's priority ranking (P1-P4) ---
    // P1 = +20, P2 = +14, P3 = +8, P4 = +2
    score += Math.max(0, (5 - yarn.priority) * 6 + 2);

    // --- Acrylic bias (always prefer acrylic as safe default) ---
    if (yarn.fiber_category === 'Acrylic') {
      score += 10;
    }

    // --- Priority-based bonuses (MEDIUM impact) ---
    
    // Premium/luxury → Prism FIRST (not Alpaca Tweed)
    if (answers.priorities.includes('Premium or luxury feel')) {
      if (yarn.name === 'Prism') {
        score += 25;  // Strong boost for Prism specifically
      } else if (yarn.tags.includes('premium') || yarn.fiber_category === 'Alpaca Blend') {
        score += 8;
      }
    }

    // Variegated colors → Prism, Bag-O-Day, Marvelous Chunky, Starlette Sparkle
    if (answers.priorities.includes('Variegated colors') && yarn.tags.includes('variegated')) {
      score += 15;
    }

    // Soft handling with combinations
    if (answers.priorities.includes('Super soft against skin')) {
      if (yarn.tags.includes('soft')) {
        score += 10;
      }
      // Soft + Warmth OR Soft + Quick → synthetic bulky (Titan, Parfait Chunky)
      // Note: Parfait Chunky is Polyester, so include both Acrylic and Polyester
      if (
        (answers.priorities.includes('Warmth and coziness') || answers.priorities.includes('Quick to finish')) &&
        (yarn.fiber_category === 'Acrylic' || yarn.fiber_category === 'Polyester') &&
        yarn.weight_num >= 5
      ) {
        score += 15;  // Extra boost for synthetic bulky when soft+warmth or soft+quick
      }
    }

    // Budget-friendly
    if (answers.priorities.includes('Budget-friendly') && yarn.price) {
      score += Math.max(0, 12 - yarn.price);  // cheaper = more points
    }

    // Easy care
    if (answers.priorities.includes('Easy care (machine wash & dry)')) {
      if (yarn.fiber_category === 'Acrylic' || yarn.fiber_category === 'Polyester') {
        score += 5;
      }
    }

    // Warmth (without soft)
    if (answers.priorities.includes('Warmth and coziness') && !answers.priorities.includes('Super soft against skin')) {
      if (yarn.fiber_category === 'Wool Blend' || yarn.fiber_category === 'Alpaca Blend') {
        score += 5;
      }
    }

    // --- Project-type bonuses (only for matching restricted projects) ---
    // These projects already restricted the pool, now boost matching yarns
    if (answers.projectType === 'Baby' && yarn.tags.includes('baby-only')) {
      score += 25;
    }
    if (answers.projectType === 'Socks/Slippers' && yarn.tags.includes('socks-only')) {
      score += 10;
    }
    if (answers.projectType === 'Home') {
      if (yarn.tags.includes('home-only') || yarn.tags.includes('home') || yarn.tags.includes('dishcloths')) {
        score += 25;
      }
      if (yarn.fiber_category === 'Cotton' || yarn.fiber_category === 'Cotton Blend') {
        score += 25;
      }
    }
    if (answers.projectType === 'Toys') {
      // Amigurumi: cotton works well for structure (high impact per Mitch)
      if (yarn.fiber_category === 'Cotton' || yarn.fiber_category === 'Cotton Blend') {
        score += 25;
      }
    }

    return { yarn, score };
  });

  scored.sort((a, b) => b.score - a.score);

  return scored.slice(0, 5).map(s => s.yarn);
}


// ============ YARN RANGE → WEIGHT LOOKUP ============
// Maps yarn range names (as they appear in kits/patterns) to weight numbers.
// Includes both current 33 yarns AND legacy/removed ranges still referenced by kits & patterns.

export const YARN_RANGE_WEIGHT_MAP: Record<string, number> = {
  // Current yarns
  "Twinkle":                          1,
  "Patons Kroy Sock":                 1,
  "Premier Fruits Sock":              1,
  "Baby's Best":                      2,
  "Prism":                            3,
  "Mellowspun DK":                    3,
  "Premier Anti-Pilling Everyday DK": 3,
  "Bernat Softee Baby Cotton":        3,
  "Starlette":                        4,
  "Natural Alpaca Tweed":             4,
  "Maximum Value":                    4,
  "Bag-O-Day Tonal Hues":            4,
  "Starlette Sparkle":                4,
  "Baby Value":                       4,
  "Lily Sugar'n Cream":               4,
  "Premier Home Cotton":              4,
  "Caron Simply Soft":                4,
  "Red Heart Super Saver":            4,
  "Premier Basix Worsted":            4,
  "Premier Anti-Pilling Everyday Worsted": 4,
  "Premier Spun Colors":              4,
  "Bernat Handicrafter Cotton":       4,
  "Best Value":                       4,
  "Titan":                            5,
  "Marvelous Chunky":                 5,
  "Premier Basix Chunky":             5,
  "Home":                             5,
  "Premier Colorfusion Chunky":       5,
  "Premier Parfait Chunky":           6,
  "Premier Everyday Bulky":           6,
  "Premier Parfait Plush":            6,
  "Bernat Softee Chunky":             6,
  "Bernat Blanket Extra Thick":       7,
  // Legacy/removed Mary Maxim yarn ranges still referenced by existing kits & patterns
  "Anti-Pill Worsted":                4,
  "Anti-Pilling Worsted":             4,
  "Living":                           4,
  "Lullaby":                          3,
  "Sunrise":                          3,
  "Glimmer":                          4,
  "Northern Heathers":                3,
  "Aspen":                            5,
  "Festive Feet":                     1,
  "Starlette Ragg":                   4,
  "Starlette Chunky":                 5,
  "Aran Irish Tweed":                 4,
  "Aran Irish Twist":                 4,
  "Woodlands":                        4,
  "Sugar Baby Stripes":               3,
  "Baby Blankie":                     3,
  // Non-MM legacy ranges still referenced by patterns
  "Bon Bon Classic":                  4,
  "Caron Simply Soft Party":          4,
  "Lily Sugar'N Cream":               4,  // case variant of Lily Sugar'n Cream
  "Merino Sock":                      1,
  "Silk Merino Sock":                 1,
  "Patons Canadiana_The New Generation": 4,
  "Perfectly Paired Duo":             1,
};
