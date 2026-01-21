export type YarnWeight = 1 | 2 | 3 | 4 | 5 | 6;

export interface Yarn {
  id: string;
  name: string;
  weight: YarnWeight;
  weightName: string;
  fiber: string;
  yardage: number;
  colorCount?: number;
  care: string;
  tags: string[];
  bestFor: string[];
  handle: string;
  flagship?: boolean;
}

export const yarnDatabase: Yarn[] = [
  // WEIGHT 1 - Super Fine
  {
    id: "twinkle",
    name: "Mary Maxim Twinkle",
    weight: 1,
    weightName: "Super Fine",
    fiber: "100% Acrylic",
    yardage: 200,
    care: "Machine wash/dry",
    tags: ["amigurumi", "detailed", "soft"],
    bestFor: ["amigurumi", "toys", "delicate"],
    handle: "mary-maxim-twinkle-yarn"
  },
  {
    id: "silk-merino-sock",
    name: "Mary Maxim Silk Merino Sock",
    weight: 1,
    weightName: "Super Fine",
    fiber: "65% Merino, 25% Nylon, 10% Silk",
    yardage: 400,
    care: "Hand wash",
    tags: ["luxury", "socks", "shawls"],
    bestFor: ["socks", "shawls", "experienced"],
    handle: "mary-maxim-silk-merino-sock-yarn"
  },

  // WEIGHT 2 - Fine
  {
    id: "babys-best",
    name: "Mary Maxim Baby's Best",
    weight: 2,
    weightName: "Fine",
    fiber: "70% Acrylic, 30% Nylon",
    yardage: 171,
    care: "Machine wash/dry",
    tags: ["baby", "soft", "gentle"],
    bestFor: ["baby", "soft-wearables", "layettes"],
    handle: "mary-maxim-babys-best-yarn"
  },

  // WEIGHT 3 - DK
  {
    id: "mellowspun-dk",
    name: "Mary Maxim Mellowspun DK",
    weight: 3,
    weightName: "DK",
    fiber: "100% Acrylic",
    yardage: 290,
    colorCount: 42,
    care: "Machine wash/dry",
    tags: ["soft", "versatile", "colors", "amigurumi"],
    bestFor: ["amigurumi", "baby", "garments", "soft"],
    handle: "mary-maxim-mellowspun-dk-yarn"
  },
  {
    id: "best-value",
    name: "Mary Maxim Best Value",
    weight: 3,
    weightName: "DK",
    fiber: "100% Acrylic",
    yardage: 342,
    care: "Machine wash/dry",
    tags: ["budget", "value", "charity"],
    bestFor: ["budget", "large-projects", "charity"],
    handle: "mary-maxim-best-value-yarn"
  },
  {
    id: "prism",
    name: "Mary Maxim Prism",
    weight: 3,
    weightName: "DK",
    fiber: "100% Acrylic",
    yardage: 290,
    care: "Hand wash, flat dry",
    tags: ["variegated", "colorwork", "multicolor"],
    bestFor: ["colorwork", "variegated"],
    handle: "mary-maxim-prism-yarn"
  },
  {
    id: "lullaby",
    name: "Mary Maxim Lullaby",
    weight: 3,
    weightName: "DK",
    fiber: "100% Acrylic",
    yardage: 236,
    care: "Machine wash/dry",
    tags: ["baby", "soft", "pastel"],
    bestFor: ["baby", "blankets", "soft"],
    handle: "mary-maxim-lullaby-yarn"
  },

  // WEIGHT 4 - Worsted (largest selection)
  {
    id: "starlette",
    name: "Mary Maxim Starlette",
    weight: 4,
    weightName: "Worsted",
    fiber: "100% Acrylic",
    yardage: 180,
    colorCount: 39,
    care: "Machine wash/dry",
    tags: ["versatile", "colors", "beginner", "popular"],
    bestFor: ["blankets", "garments", "accessories", "beginner", "colors"],
    handle: "mary-maxim-starlette-yarn",
    flagship: true
  },
  {
    id: "maximum-value",
    name: "Mary Maxim Maximum Value",
    weight: 4,
    weightName: "Worsted",
    fiber: "100% Acrylic",
    yardage: 474,
    care: "Machine wash/dry",
    tags: ["budget", "value", "large-projects"],
    bestFor: ["budget", "blankets", "charity", "beginner"],
    handle: "mary-maxim-maximum-value-yarn"
  },
  {
    id: "baby-value",
    name: "Mary Maxim Baby Value",
    weight: 4,
    weightName: "Worsted",
    fiber: "100% Acrylic",
    yardage: 342,
    care: "Machine wash/dry",
    tags: ["baby", "budget", "soft"],
    bestFor: ["baby", "budget", "blankets"],
    handle: "mary-maxim-baby-value-yarn"
  },
  {
    id: "aran-irish-tweed",
    name: "Mary Maxim Aran Irish Tweed",
    weight: 4,
    weightName: "Worsted",
    fiber: "100% Acrylic",
    yardage: 205,
    care: "Machine wash/dry",
    tags: ["texture", "cables", "traditional"],
    bestFor: ["garments", "cables", "texture"],
    handle: "mary-maxim-aran-irish-tweed-yarn"
  },
  {
    id: "natural-alpaca-tweed",
    name: "Mary Maxim Natural Alpaca Tweed",
    weight: 4,
    weightName: "Worsted",
    fiber: "77% Acrylic, 20% Alpaca, 3% Viscose",
    yardage: 262,
    care: "Machine wash/dry",
    tags: ["premium", "texture", "rustic", "alpaca"],
    bestFor: ["garments", "texture", "premium"],
    handle: "mary-maxim-natural-alpaca-tweed-yarn"
  },
  {
    id: "starlette-sparkle",
    name: "Mary Maxim Starlette Sparkle",
    weight: 4,
    weightName: "Worsted",
    fiber: "98% Acrylic, 2% Polyester",
    yardage: 180,
    care: "Machine wash/dry",
    tags: ["sparkle", "holiday", "festive", "texture"],
    bestFor: ["holiday", "gifts", "texture"],
    handle: "mary-maxim-starlette-sparkle-yarn"
  },
  {
    id: "starlette-ragg",
    name: "Mary Maxim Starlette Ragg",
    weight: 4,
    weightName: "Worsted",
    fiber: "100% Acrylic",
    yardage: 180,
    care: "Machine wash/dry",
    tags: ["heathered", "rustic", "texture"],
    bestFor: ["blankets", "texture", "rustic"],
    handle: "mary-maxim-starlette-ragg-yarn"
  },
  {
    id: "glimmer",
    name: "Mary Maxim Glimmer",
    weight: 4,
    weightName: "Worsted",
    fiber: "97% Acrylic, 3% Other",
    yardage: 180,
    care: "Machine wash/dry",
    tags: ["sparkle", "subtle", "special"],
    bestFor: ["gifts", "special-occasion", "texture"],
    handle: "mary-maxim-glimmer-yarn"
  },
  {
    id: "aran-irish-twist",
    name: "Mary Maxim Aran Irish Twist",
    weight: 4,
    weightName: "Worsted",
    fiber: "100% Acrylic",
    yardage: 180,
    care: "Machine wash/dry",
    tags: ["cables", "traditional", "texture"],
    bestFor: ["garments", "cables", "traditional"],
    handle: "mary-maxim-aran-irish-twist-yarn"
  },
  {
    id: "living",
    name: "Mary Maxim Living",
    weight: 4,
    weightName: "Worsted",
    fiber: "100% Acrylic",
    yardage: 199,
    care: "Machine wash/dry",
    tags: ["everyday", "versatile"],
    bestFor: ["blankets", "everyday"],
    handle: "mary-maxim-living-yarn"
  },
  {
    id: "anti-pill-worsted",
    name: "Mary Maxim Anti-Pill Worsted",
    weight: 4,
    weightName: "Worsted",
    fiber: "100% Acrylic",
    yardage: 320,
    care: "Machine wash/dry",
    tags: ["durable", "anti-pill", "practical"],
    bestFor: ["high-use", "wearables", "practical"],
    handle: "mary-maxim-anti-pilling-worsted-yarn"
  },

  // WEIGHT 5 - Bulky
  {
    id: "titan",
    name: "Mary Maxim Titan",
    weight: 5,
    weightName: "Bulky",
    fiber: "100% Acrylic",
    yardage: 80,
    care: "Machine wash/dry",
    tags: ["quick", "chunky", "beginner"],
    bestFor: ["quick", "blankets", "beginner", "accessories"],
    handle: "mary-maxim-titan-yarn"
  },
  {
    id: "home",
    name: "Mary Maxim Home",
    weight: 5,
    weightName: "Bulky",
    fiber: "68% Cotton, 32% Polyamide",
    yardage: 100,
    care: "Machine wash/dry",
    tags: ["home-decor", "cotton", "baskets"],
    bestFor: ["home-decor", "baskets", "placemats"],
    handle: "mary-maxim-home-yarn"
  },
  {
    id: "marvelous-chunky",
    name: "Mary Maxim Marvelous Chunky",
    weight: 5,
    weightName: "Bulky",
    fiber: "100% Acrylic",
    yardage: 130,
    care: "Machine wash/dry",
    tags: ["quick", "chunky", "cozy"],
    bestFor: ["quick", "accessories", "garments"],
    handle: "mary-maxim-marvelous-chunky-yarn"
  },
  {
    id: "aspen",
    name: "Mary Maxim Aspen",
    weight: 5,
    weightName: "Bulky",
    fiber: "Acrylic Blend",
    yardage: 130,
    care: "Machine wash/dry",
    tags: ["cozy", "quick"],
    bestFor: ["accessories", "quick", "gifts"],
    handle: "mary-maxim-aspen-yarn"
  },

  // WEIGHT 6 - Super Bulky
  {
    id: "starlette-chunky",
    name: "Mary Maxim Starlette Chunky",
    weight: 6,
    weightName: "Super Bulky",
    fiber: "100% Acrylic",
    yardage: 100,
    care: "Machine wash/dry",
    tags: ["super-quick", "chunky"],
    bestFor: ["super-quick", "blankets"],
    handle: "mary-maxim-starlette-chunky-yarn"
  }
];

export function getYarnById(id: string): Yarn | undefined {
  return yarnDatabase.find(yarn => yarn.id === id);
}

export function getYarnUrl(yarn: Yarn): string {
  return `https://www.marymaxim.com/products/${yarn.handle}`;
}
