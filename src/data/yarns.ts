// Mary Maxim Yarn Quiz - YARNS
// 24 Active Mary Maxim Yarns

export interface Yarn {
  id: string;
  name: string;
  title: string;
  fiber: string | null;
  fiber_category: string;
  weight: string | null;
  weight_num: number | null;
  url: string;
  image: string | null;
  price: number | null;
}

export const YARNS: Yarn[] = [
  {
    "id": "mary-maxim-living-yarn",
    "name": "Living",
    "title": "Mary Maxim Living Yarn",
    "fiber": "100% Acrylic",
    "fiber_category": "Acrylic",
    "weight": "4 Medium Worsted",
    "weight_num": 4,
    "url": "https://www.marymaxim.ca/products/mary-maxim-living-yarn",
    "image": "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/y684702-spa-ball.jpg?v=1756214230",
    "price": 6.99
  },
  {
    "id": "mary-maxim-anti-pilling-worsted-yarn",
    "name": "Anti-Pill Worsted",
    "title": "Mary Maxim Anti-Pilling Worsted Yarn",
    "fiber": "100% Acrylic",
    "fiber_category": "Acrylic",
    "weight": "4 Medium Worsted",
    "weight_num": 4,
    "url": "https://www.marymaxim.ca/products/mary-maxim-anti-pilling-worsted-yarn",
    "image": "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/YY647ball_1218.jpg?v=1749825782",
    "price": 8.99
  },
  {
    "id": "mary-maxim-lullaby-yarn",
    "name": "Lullaby",
    "title": "Mary Maxim Lullaby Yarn",
    "fiber": "100% Acrylic",
    "fiber_category": "Acrylic",
    "weight": "3 Light",
    "weight_num": 3,
    "url": "https://www.marymaxim.ca/products/mary-maxim-lullaby-yarn",
    "image": "https://cdn.shopify.com/s/files/1/0459/0826/3071/products/YY564ball_735.jpg?v=1667479729",
    "price": 4.99
  },
  {
    "id": "mary-maxim-sunrise-yarn",
    "name": "Sunrise",
    "title": "Mary Maxim Sunrise Yarn*",
    "fiber": "100% Acrylic",
    "fiber_category": "Acrylic",
    "weight": "3 Light",
    "weight_num": 3,
    "url": "https://www.marymaxim.ca/products/mary-maxim-sunrise-yarn",
    "image": "https://cdn.shopify.com/s/files/1/0459/0826/3071/products/YY541ball_0937.jpg?v=1663251402",
    "price": 2.97
  },
  {
    "id": "mary-maxim-glimmer-yarn",
    "name": "Glimmer",
    "title": "Mary Maxim Glimmer Yarn",
    "fiber": "97% acrylic 3% other",
    "fiber_category": "Acrylic",
    "weight": "4 Medium Worsted",
    "weight_num": 4,
    "url": "https://www.marymaxim.ca/products/mary-maxim-glimmer-yarn",
    "image": "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/Y567ball_651rev.jpg?v=1746721052",
    "price": 4.99
  },
  {
    "id": "mary-maxim-home-yarn",
    "name": "Home",
    "title": "Mary Maxim Home Yarn",
    "fiber": null,
    "fiber_category": "Acrylic",
    "weight": "5 Bulky",
    "weight_num": 5,
    "url": "https://www.marymaxim.ca/products/mary-maxim-home-yarn",
    "image": "https://cdn.shopify.com/s/files/1/0459/0826/3071/products/YY540ball.jpg?v=1663247103",
    "price": 7.99
  },
  {
    "id": "mary-maxim-mellowspun-dk-yarn",
    "name": "Mellowspun DK",
    "title": "Mary Maxim Mellowspun DK Yarn",
    "fiber": "100% Acrylic",
    "fiber_category": "Acrylic",
    "weight": "3 Light",
    "weight_num": 3,
    "url": "https://www.marymaxim.ca/products/mary-maxim-mellowspun-dk-yarn",
    "image": "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/y51642-rose-ball.jpg?v=1761248523",
    "price": 6.99
  },
  {
    "id": "mary-maxim-festive-feet-sock-yarn",
    "name": "Festive Feet",
    "title": "Mary Maxim Festive Feet Sock Yarn",
    "fiber": "73% superwash wool 25% polyamide 2% polyester",
    "fiber_category": "Wool Blend",
    "weight": "1 Super Fine",
    "weight_num": 1,
    "url": "https://www.marymaxim.ca/products/mary-maxim-festive-feet-sock-yarn",
    "image": "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/YY490ball.jpg?v=1767206854",
    "price": 9.99
  },
  {
    "id": "mary-maxim-northern-heathers-yarn",
    "name": "Northern Heathers",
    "title": "Mary Maxim Northern Heathers Yarn*",
    "fiber": "100% Acrylic.",
    "fiber_category": "Acrylic",
    "weight": "3 Light",
    "weight_num": 3,
    "url": "https://www.marymaxim.ca/products/mary-maxim-northern-heathers-yarn",
    "image": "https://cdn.shopify.com/s/files/1/0459/0826/3071/products/yy461ball.jpg?v=1621431913",
    "price": 2.97
  },
  {
    "id": "mary-maxim-maximum-value-yarn-ca",
    "name": "Maximum Value",
    "title": "Mary Maxim Maximum Value Yarn",
    "fiber": "100% Acrylic",
    "fiber_category": "Acrylic",
    "weight": "4 Medium Worsted",
    "weight_num": 4,
    "url": "https://www.marymaxim.ca/products/mary-maxim-maximum-value-yarn-ca",
    "image": "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/y201031-lightDenim-ball.jpg?v=1760983096",
    "price": 8.99
  },
  {
    "id": "mary-maxim-marvelous-chunky-yarn-ca",
    "name": "Marvelous Chunky",
    "title": "Mary Maxim Marvelous Chunky Yarn",
    "fiber": "100% Acrylic",
    "fiber_category": "Acrylic",
    "weight": "5 Bulky",
    "weight_num": 5,
    "url": "https://www.marymaxim.ca/products/mary-maxim-marvelous-chunky-yarn-ca",
    "image": "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/waterfront_01.jpg?v=1722879467",
    "price": 14.99
  },
  {
    "id": "mary-maxim-aspen-yarn",
    "name": "Aspen",
    "title": "Mary Maxim Aspen*",
    "fiber": "100% Acrylic",
    "fiber_category": "Acrylic",
    "weight": "5 Bulky",
    "weight_num": 5,
    "url": "https://www.marymaxim.ca/products/mary-maxim-aspen-yarn",
    "image": "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/Y136_ballrev.jpg?v=1744207004",
    "price": 6.99
  },
  {
    "id": "mary-maxim-starlette-sparkle-ca",
    "name": "Starlette Sparkle",
    "title": "Mary Maxim Starlette Sparkle",
    "fiber": "98% acrylic 2% polyester",
    "fiber_category": "Acrylic",
    "weight": "4 Medium Worsted",
    "weight_num": 4,
    "url": "https://www.marymaxim.ca/products/mary-maxim-starlette-sparkle-ca",
    "image": "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/ruby_01.jpg?v=1736461628",
    "price": 6.99
  },
  {
    "id": "mary-maxim-natural-alpaca-tweed-ca",
    "name": "Natural Alpaca Tweed",
    "title": "Mary Maxim Natural Alpaca Tweed",
    "fiber": "77% acrylic 20% alpaca 3% viscose",
    "fiber_category": "Alpaca Blend",
    "weight": "4 Medium Worsted",
    "weight_num": 4,
    "url": "https://www.marymaxim.ca/products/mary-maxim-natural-alpaca-tweed-ca",
    "image": "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/rec_7947.jpg?v=1722871311",
    "price": 7.99
  },
  {
    "id": "new-mary-maxim-best-value-yarn-ca",
    "name": "Best Value",
    "title": "Mary Maxim Best Value Yarn",
    "fiber": "100% Acrylic",
    "fiber_category": "Acrylic",
    "weight": "4 Medium Worsted",
    "weight_num": 4,
    "url": "https://www.marymaxim.ca/products/new-mary-maxim-best-value-yarn-ca",
    "image": "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/y665309-richred-ball.jpg?v=1759247654",
    "price": 8.99
  },
  {
    "id": "mary-maxim-baby-value-yarn-ca",
    "name": "Baby Value",
    "title": "Mary Maxim Baby Value Yarn",
    "fiber": "100% Acrylic",
    "fiber_category": "Acrylic",
    "weight": "4 Medium Worsted",
    "weight_num": 4,
    "url": "https://www.marymaxim.ca/products/mary-maxim-baby-value-yarn-ca",
    "image": "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/y006800-blue.jpg?v=1736431479",
    "price": 6.99
  },
  {
    "id": "mary-maxim-prism-yarn-ca",
    "name": "Prism",
    "title": "Mary Maxim Prism Yarn",
    "fiber": "100% Acrylic",
    "fiber_category": "Acrylic",
    "weight": "3 Light",
    "weight_num": 3,
    "url": "https://www.marymaxim.ca/products/mary-maxim-prism-yarn-ca",
    "image": "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/lakeside01.jpg?v=1722877631",
    "price": 7.99
  },
  {
    "id": "mary-maxim-starlette-ragg-yarn-ca",
    "name": "Starlette Ragg",
    "title": "Mary Maxim Starlette Ragg Yarn",
    "fiber": "100% Acrylic",
    "fiber_category": "Acrylic",
    "weight": "4 Medium Worsted",
    "weight_num": 4,
    "url": "https://www.marymaxim.ca/products/mary-maxim-starlette-ragg-yarn-ca",
    "image": "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/denim_01.jpg?v=1722872035",
    "price": 5.99
  },
  {
    "id": "mary-maxim-baby-s-best-dk-sportweight-yarn-ca",
    "name": "Baby's Best",
    "title": "Mary Maxim Baby's Best Yarn",
    "fiber": "70% Acrylic 30% Nylon",
    "fiber_category": "Acrylic",
    "weight": "2 Fine",
    "weight_num": 2,
    "url": "https://www.marymaxim.ca/products/mary-maxim-baby-s-best-dk-sportweight-yarn-ca",
    "image": "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/lisiting-image_01_962623d2-8bf9-45eb-94f6-9bde0cd2fe3a.jpg?v=1760107706",
    "price": 3.99
  },
  {
    "id": "mary-maxim-twinkle-fingering-weight-baby-yarn-ca",
    "name": "Twinkle",
    "title": "Mary Maxim Twinkle Baby Yarn",
    "fiber": "100% Acrylic",
    "fiber_category": "Acrylic",
    "weight": "1 Super Fine",
    "weight_num": 1,
    "url": "https://www.marymaxim.ca/products/mary-maxim-twinkle-fingering-weight-baby-yarn-ca",
    "image": "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/mint01.jpg?v=1736461921",
    "price": 3.99
  },
  {
    "id": "mary-maxim-titan-bulky-yarn-ca",
    "name": "Titan",
    "title": "Mary Maxim Titan Yarn",
    "fiber": "100% Acrylic",
    "fiber_category": "Acrylic",
    "weight": "5 Bulky",
    "weight_num": 5,
    "url": "https://www.marymaxim.ca/products/mary-maxim-titan-bulky-yarn-ca",
    "image": "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/titandarkgrey01.jpg?v=1722869983",
    "price": 6.99
  },
  {
    "id": "mary-maxim-aran-irish-tweed-yarn",
    "name": "Aran Irish Tweed",
    "title": "Mary Maxim Aran Irish Tweed Yarn",
    "fiber": "98% Acrylic 2% Viscose",
    "fiber_category": "Acrylic",
    "weight": "4 Medium Worsted",
    "weight_num": 4,
    "url": "https://www.marymaxim.ca/products/mary-maxim-aran-irish-tweed-yarn",
    "image": "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/Ball_Tweed-01.jpg?v=1707164839",
    "price": 6.99
  },
  {
    "id": "mary-maxim-aran-irish-twist-worsted-weight-yarn-ca",
    "name": "Aran Irish Twist",
    "title": "Mary Maxim Aran Irish Twist Yarn",
    "fiber": "100% Acrylic",
    "fiber_category": "Acrylic",
    "weight": "4 Medium Worsted",
    "weight_num": 4,
    "url": "https://www.marymaxim.ca/products/mary-maxim-aran-irish-twist-worsted-weight-yarn-ca",
    "image": "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/Ball_Twist-01.jpg?v=1707164879",
    "price": 6.99
  },
  {
    "id": "mary-maxim-starlette-worsted-weight-yarn-ca",
    "name": "Starlette",
    "title": "Mary Maxim Starlette Yarn",
    "fiber": "100% Acrylic.",
    "fiber_category": "Acrylic",
    "weight": "4 Medium Worsted",
    "weight_num": 4,
    "url": "https://www.marymaxim.ca/products/mary-maxim-starlette-worsted-weight-yarn-ca",
    "image": "https://cdn.shopify.com/s/files/1/0459/0826/3071/files/denim1.jpg?v=1736461771",
    "price": 6.99
  }
];

// ============ QUIZ OPTIONS ============

export const SKILL_LEVELS = ['Beginner', 'Easy', 'Intermediate'] as const;

export const PROJECT_TYPES = [
  'Blanket',
  'Scarf/Shawl', 
  'Accessories',  // hat, mittens, headband
  'Sweater',
  'Baby',
  'Home',         // pillows, baskets, dishcloths
  'Toys',         // amigurumi
  'Socks/Slippers',
  'Other'
] as const;

export const CRAFT_TYPES = ['Knit', 'Crochet'] as const;

export const TIMELINES = ['Fast', 'Medium', 'Slow'] as const;

export const PRIORITIES = [
  'Super soft against skin',
  'Easy care (machine wash & dry)',
  'Warmth and coziness',
  'Budget-friendly',
  'Quick to finish',
  'Lots of color choices',
  'Interesting texture',
  'Premium or luxury feel'
] as const;

export const WEAR_USE = [
  'Durability',      // heavy use, frequent washing
  'Breathability',   // warmer weather, layering
  'Nice drape',      // soft and flowy
  'Structure',       // holds shape
  'Not sure'
] as const;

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
  timeline: string;
  priorities: string[];  // up to 2
  wearUse: string;
  fiberPref: string;
}

/**
 * Get recommended yarns based on all 7 quiz answers
 */
export function getRecommendedYarns(answers: QuizAnswers): Yarn[] {
  let results = [...YARNS];
  
  // === FIBER PREFERENCE (explicit choice takes priority) ===
  if (answers.fiberPref && answers.fiberPref !== 'No preference') {
    const filtered = results.filter(y => y.fiber_category === answers.fiberPref);
    if (filtered.length > 0) results = filtered;
  } else {
    // === INFER FIBER FROM PRIORITIES & WEAR/USE ===
    const inferredFibers: string[] = [];
    
    // Priorities -> fiber hints
    if (answers.priorities.includes('Super soft against skin')) {
      inferredFibers.push('Acrylic', 'Alpaca Blend');
    }
    if (answers.priorities.includes('Easy care (machine wash & dry)')) {
      inferredFibers.push('Acrylic');
    }
    if (answers.priorities.includes('Warmth and coziness')) {
      inferredFibers.push('Wool Blend', 'Alpaca Blend');
    }
    if (answers.priorities.includes('Budget-friendly')) {
      inferredFibers.push('Acrylic');
    }
    if (answers.priorities.includes('Premium or luxury feel')) {
      inferredFibers.push('Wool Blend', 'Alpaca Blend');
    }
    
    // Wear & Use -> fiber hints
    if (answers.wearUse === 'Durability') {
      inferredFibers.push('Acrylic');
    }
    if (answers.wearUse === 'Breathability') {
      inferredFibers.push('Cotton Blend');
    }
    
    // Apply inferred fiber filter if we have hints
    if (inferredFibers.length > 0) {
      const uniqueFibers = [...new Set(inferredFibers)];
      const filtered = results.filter(y => uniqueFibers.includes(y.fiber_category));
      if (filtered.length > 0) results = filtered;
    }
  }
  
  // === TIMELINE -> WEIGHT PREFERENCE ===
  let preferredWeights: number[];
  if (answers.timeline === 'Fast' || answers.priorities.includes('Quick to finish')) {
    preferredWeights = [5, 6];  // Bulky, Super Bulky
  } else if (answers.timeline === 'Slow') {
    preferredWeights = [1, 2, 3];  // Fine weights
  } else {
    preferredWeights = [4];  // Medium/Worsted (default)
  }
  
  // === WEAR/USE -> WEIGHT ADJUSTMENTS ===
  if (answers.wearUse === 'Nice drape') {
    // Lighter weights drape better
    preferredWeights = [2, 3, 4];
  }
  if (answers.wearUse === 'Structure') {
    // Heavier weights hold shape
    preferredWeights = [4, 5];
  }
  
  // === SCORE & SORT ===
  const scored = results.map(yarn => {
    let score = 0;
    
    // Weight match
    if (preferredWeights.includes(yarn.weight_num || 0)) {
      score += 10;
    }
    
    // Budget priority -> lower price = higher score
    if (answers.priorities.includes('Budget-friendly') && yarn.price) {
      score += Math.max(0, 15 - yarn.price);  // cheaper = more points
    }
    
    return { yarn, score };
  });
  
  scored.sort((a, b) => b.score - a.score);
  
  return scored.slice(0, 5).map(s => s.yarn);
}
