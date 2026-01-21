import { Yarn, yarnDatabase, YarnWeight, getYarnUrl } from '@/data/yarnDatabase';
import { SkillLevel } from '@/data/quizQuestions';

export interface QuizAnswers {
  'skill-level'?: string;
  'project-type'?: string;
  'technique'?: string;
  'priorities'?: string[];
  'wear-use'?: string;
  'recipient'?: string;
  'fiber-preferences'?: string;
  'color'?: string;
  'timeline'?: string;
}

interface ScoredYarn {
  yarn: Yarn;
  score: number;
  matchReasons: string[];
}

// Project type to yarn mapping
const projectMapping: Record<string, string[]> = {
  "blanket": ["maximum-value", "starlette", "titan", "baby-value"],
  "baby": ["babys-best", "mellowspun-dk", "lullaby", "baby-value"],
  "sweater": ["mellowspun-dk", "starlette", "aran-irish-tweed", "natural-alpaca-tweed"],
  "hat": ["starlette", "titan", "marvelous-chunky", "aspen"],
  "scarf": ["starlette", "titan", "marvelous-chunky", "aspen"],
  "slippers": ["starlette", "titan", "marvelous-chunky", "silk-merino-sock"],
  "amigurumi": ["twinkle", "mellowspun-dk"],
  "home": ["home", "titan", "starlette"],
  "inspire": ["starlette", "mellowspun-dk", "titan"]
};

// Priority to yarn mapping
const priorityMapping: Record<string, string[]> = {
  "soft": ["mellowspun-dk", "babys-best", "lullaby"],
  "budget": ["maximum-value", "best-value", "baby-value"],
  "quick": ["titan", "marvelous-chunky", "starlette-chunky", "aspen"],
  "easy-care": ["starlette", "mellowspun-dk", "titan"],
  "warmth": ["titan", "marvelous-chunky", "natural-alpaca-tweed"],
  "premium": ["natural-alpaca-tweed", "silk-merino-sock", "aran-irish-tweed"],
  "colors": ["starlette", "mellowspun-dk"],
  "texture": ["starlette-sparkle", "glimmer", "aran-irish-tweed", "natural-alpaca-tweed", "starlette-ragg"]
};

// Recipient to yarn mapping
const recipientMapping: Record<string, string[] | null> = {
  "me": null,
  "baby-child": ["babys-best", "mellowspun-dk", "lullaby", "baby-value"],
  "gift-adult": ["starlette", "mellowspun-dk", "natural-alpaca-tweed"],
  "home": ["home", "starlette", "titan"],
  "charity": ["maximum-value", "best-value", "starlette"]
};

// Timeline adjustments
const timelineAdjustment: Record<string, { preferWeights: YarnWeight[]; boost: string[] }> = {
  "fast": { preferWeights: [5, 6], boost: ["titan", "marvelous-chunky", "starlette-chunky"] },
  "medium": { preferWeights: [3, 4, 5], boost: [] },
  "no-rush": { preferWeights: [1, 2, 3, 4], boost: [] }
};

// Beginner-friendly yarns
const beginnerYarns = ["starlette", "titan", "maximum-value", "baby-value"];

// Technique-based adjustments
const techniqueMapping: Record<string, { boost: string[]; reason: string }> = {
  "knitting": { 
    boost: ["silk-merino-sock", "aran-irish-tweed", "aran-irish-twist"], 
    reason: "great for knitting" 
  },
  "crochet": { 
    boost: ["twinkle", "mellowspun-dk", "starlette"], 
    reason: "crochet-friendly" 
  },
  "both": { 
    boost: [], 
    reason: "" 
  }
};

// Color preference to yarn tags mapping
const colorMapping: Record<string, string[]> = {
  "neutrals": ["starlette", "mellowspun-dk", "living"],
  "brights": ["starlette", "mellowspun-dk"],
  "pastels": ["babys-best", "lullaby", "mellowspun-dk"],
  "variegated": ["prism", "starlette-ragg"],
  "heathered": ["aran-irish-tweed", "natural-alpaca-tweed", "starlette-ragg"],
  "open": [] // no filter
};

// Wear & Use mapping (from blog article - Factors 1-3)
const wearUseMapping: Record<string, { yarns: string[]; reason: string }> = {
  "durability": { 
    yarns: ["starlette", "maximum-value", "titan", "anti-pill-worsted"], 
    reason: "durable and long-lasting" 
  },
  "breathability": { 
    yarns: ["home", "mellowspun-dk", "best-value"], 
    reason: "breathable for year-round comfort" 
  },
  "drape": { 
    yarns: ["silk-merino-sock", "mellowspun-dk", "babys-best", "lullaby"], 
    reason: "beautiful drape" 
  },
  "structure": { 
    yarns: ["aran-irish-tweed", "aran-irish-twist", "titan", "home"], 
    reason: "holds its shape beautifully" 
  },
  "comfortable": { 
    yarns: [], 
    reason: "" 
  }
};

// Fiber preference mapping (from blog article - Step 1)
const fiberPreferenceMapping: Record<string, { boost: string[]; filter: string[]; reason: string }> = {
  "natural": { 
    boost: ["natural-alpaca-tweed", "silk-merino-sock", "home", "aran-irish-tweed"], 
    filter: [],
    reason: "made with natural fibers" 
  },
  "synthetic": { 
    boost: ["starlette", "mellowspun-dk", "maximum-value", "titan", "twinkle"], 
    filter: [],
    reason: "easy-care synthetic fiber" 
  },
  "wool-sensitive": { 
    boost: ["starlette", "mellowspun-dk", "maximum-value"], 
    filter: ["wool", "alpaca", "merino"],
    reason: "wool-free" 
  },
  "hypoallergenic": { 
    boost: ["starlette", "mellowspun-dk", "maximum-value", "babys-best"], 
    filter: ["wool", "alpaca"],
    reason: "hypoallergenic" 
  },
  "no-preference": { 
    boost: [], 
    filter: [],
    reason: "" 
  }
};

export function generateRecommendations(answers: QuizAnswers): {
  primary: Yarn;
  alternates: Yarn[];
  matchReason: string;
} {
  const scoredYarns: ScoredYarn[] = yarnDatabase.map(yarn => ({
    yarn,
    score: 0,
    matchReasons: [],
  }));

  const skillLevel = answers['skill-level'] as SkillLevel;
  const projectType = answers['project-type'];
  const technique = answers['technique'];
  const priorities = answers['priorities'] || [];
  const wearUse = answers['wear-use'];
  const recipient = answers['recipient'];
  const fiberPrefs = answers['fiber-preferences'];
  const timeline = answers['timeline'];
  const colorPref = answers['color'];

  scoredYarns.forEach(scoredYarn => {
    const { yarn } = scoredYarn;
    
    // 1. Skill level scoring - beginners get specific yarns
    if (skillLevel === 'beginner') {
      if (beginnerYarns.includes(yarn.id)) {
        scoredYarn.score += 20;
        scoredYarn.matchReasons.push('beginner-friendly');
      }
    }
    
    // 2. Project type matching (primary driver)
    if (projectType && projectMapping[projectType]) {
      const preferredYarns = projectMapping[projectType];
      const yarnIndex = preferredYarns.indexOf(yarn.id);
      if (yarnIndex === 0) {
        scoredYarn.score += 30;
        scoredYarn.matchReasons.push('ideal for your project');
      } else if (yarnIndex > 0) {
        scoredYarn.score += 20 - (yarnIndex * 3);
        scoredYarn.matchReasons.push('great for this project type');
      }
    }

    // 3. Technique-based scoring
    if (technique && techniqueMapping[technique]) {
      const { boost, reason } = techniqueMapping[technique];
      if (boost.includes(yarn.id)) {
        scoredYarn.score += 10;
        if (reason) {
          scoredYarn.matchReasons.push(reason);
        }
      }
    }

    // 4. Priority matching
    priorities.forEach(priority => {
      if (priorityMapping[priority]?.includes(yarn.id)) {
        scoredYarn.score += 15;
        const reasonMap: Record<string, string> = {
          'soft': 'ultra-soft feel',
          'budget': 'budget-friendly',
          'quick': 'works up fast',
          'easy-care': 'easy care',
          'warmth': 'warm and cozy',
          'premium': 'premium quality',
          'colors': 'great color selection',
          'texture': 'interesting texture'
        };
        scoredYarn.matchReasons.push(reasonMap[priority] || priority);
      }
    });

    // 5. Recipient-specific adjustments
    if (recipient && recipientMapping[recipient]) {
      const preferredYarns = recipientMapping[recipient];
      if (preferredYarns?.includes(yarn.id)) {
        scoredYarn.score += 15;
        if (recipient === 'baby-child') {
          scoredYarn.matchReasons.push('perfect for little ones');
        } else if (recipient === 'charity') {
          scoredYarn.matchReasons.push('great for charity projects');
        }
      }
    }

    // 6. Wear & Use preferences (from blog article)
    if (wearUse && wearUseMapping[wearUse]) {
      const { yarns, reason } = wearUseMapping[wearUse];
      if (yarns.includes(yarn.id)) {
        scoredYarn.score += 15;
        if (reason) {
          scoredYarn.matchReasons.push(reason);
        }
      }
    }

    // 7. Fiber preference scoring (from blog article)
    if (fiberPrefs && fiberPreferenceMapping[fiberPrefs]) {
      const { boost, filter, reason } = fiberPreferenceMapping[fiberPrefs];
      
      // Apply filter (exclude wool/alpaca for sensitive users)
      if (filter.length > 0) {
        const fiberLower = yarn.fiber.toLowerCase();
        const shouldExclude = filter.some(f => fiberLower.includes(f));
        if (shouldExclude) {
          scoredYarn.score -= 100; // Effectively exclude
        } else if (yarn.fiber.toLowerCase().includes('acrylic')) {
          scoredYarn.score += 10;
        }
      }
      
      // Apply boost for preferred fiber types
      if (boost.includes(yarn.id)) {
        scoredYarn.score += 12;
        if (reason) {
          scoredYarn.matchReasons.push(reason);
        }
      }
    }

    // 8. Timeline weight adjustment
    if (timeline && timelineAdjustment[timeline]) {
      const { preferWeights, boost } = timelineAdjustment[timeline];
      if (preferWeights.includes(yarn.weight)) {
        scoredYarn.score += 10;
      }
      if (boost.includes(yarn.id)) {
        scoredYarn.score += 15;
        if (timeline === 'fast') {
          scoredYarn.matchReasons.push('works up quickly');
        }
      }
    }

    // 9. Color preference matching
    if (colorPref && colorMapping[colorPref]?.includes(yarn.id)) {
      scoredYarn.score += 10;
      scoredYarn.matchReasons.push('matches your color style');
    }

    // 10. Flagship bonus
    if (yarn.flagship) {
      scoredYarn.score += 5;
    }
  });

  // Sort by score descending
  scoredYarns.sort((a, b) => b.score - a.score);

  // Get top results
  const primary = scoredYarns[0];
  const alternates = scoredYarns.slice(1, 3).map(s => s.yarn);

  // Generate match reason text
  const matchReason = generateMatchReasonText(primary, answers);

  return {
    primary: primary.yarn,
    alternates,
    matchReason,
  };
}

function generateMatchReasonText(scoredYarn: ScoredYarn, answers: QuizAnswers): string {
  const { yarn, matchReasons } = scoredYarn;
  const projectType = answers['project-type'];
  const skillLevel = answers['skill-level'];
  const recipient = answers['recipient'];
  const timeline = answers['timeline'];
  const technique = answers['technique'];
  const wearUse = answers['wear-use'];
  const fiberPrefs = answers['fiber-preferences'];

  const projectNames: Record<string, string> = {
    'blanket': 'blanket',
    'scarf': 'scarf or shawl',
    'hat': 'hat',
    'sweater': 'sweater',
    'baby': 'baby project',
    'home': 'home décor project',
    'amigurumi': 'amigurumi',
    'slippers': 'slippers or socks',
    'inspire': 'project',
  };

  const projectName = projectType ? projectNames[projectType] || 'project' : 'project';

  // Build personalized reason based on strongest matches
  if (skillLevel === 'beginner' && beginnerYarns.includes(yarn.id)) {
    return `${yarn.name} is perfect for beginners! With ${yarn.yardage} yards per skein and ${yarn.care.toLowerCase()}, it's forgiving and easy to work with while you build your skills.`;
  }

  if (recipient === 'baby-child') {
    return `For your little one, ${yarn.name} is the perfect choice. Made from ${yarn.fiber}, it's ${yarn.care.toLowerCase()} — essential for baby items!`;
  }

  // New: Fiber education from blog article
  if (fiberPrefs === 'natural' && matchReasons.includes('made with natural fibers')) {
    const fiberType = yarn.fiber.toLowerCase().includes('alpaca') ? 'alpaca' : 
                     yarn.fiber.toLowerCase().includes('wool') ? 'wool' : 
                     yarn.fiber.toLowerCase().includes('cotton') ? 'cotton' : 'natural fiber';
    return `${yarn.name} features ${fiberType} — known for exceptional warmth, breathability, and a premium hand-feel. Perfect for your ${projectName}!`;
  }

  if (fiberPrefs === 'synthetic' && matchReasons.includes('easy-care synthetic fiber')) {
    return `${yarn.name} is 100% acrylic, making it durable, affordable, and machine washable. Great for practical ${projectName}s that need easy care!`;
  }

  // New: Wear & use education from blog article
  if (wearUse === 'durability' && matchReasons.includes('durable and long-lasting')) {
    return `${yarn.name} is built to last! Its sturdy construction means your ${projectName} will hold up beautifully to wear and washing.`;
  }

  if (wearUse === 'breathability' && matchReasons.includes('breathable for year-round comfort')) {
    return `${yarn.name} offers excellent breathability, making your ${projectName} comfortable in warmer weather or as a layering piece.`;
  }

  if (wearUse === 'drape' && matchReasons.includes('beautiful drape')) {
    return `${yarn.name} has a lovely drape that flows beautifully — perfect for creating a ${projectName} with elegant movement.`;
  }

  if (matchReasons.includes('budget-friendly')) {
    return `Get the most yarn for your money with ${yarn.name}. With ${yarn.yardage} yards per skein, you'll have plenty for your ${projectName} without breaking the bank.`;
  }

  if (timeline === 'fast' || matchReasons.includes('works up quickly')) {
    return `Want fast results? ${yarn.name} in ${yarn.weightName} weight will help you finish your ${projectName} in no time. The chunky weight means fewer stitches and faster progress!`;
  }

  if (matchReasons.includes('hypoallergenic') || matchReasons.includes('wool-free')) {
    return `We've matched you with ${yarn.name}, a ${yarn.fiber} option that's gentle on sensitive skin. ${yarn.care} makes it practical too.`;
  }

  if (technique === 'crochet' && yarn.id === 'twinkle') {
    return `Perfect for crochet! ${yarn.name} is ideal for amigurumi and detailed work. Its fine weight gives you excellent stitch definition.`;
  }

  if (technique === 'knitting' && yarn.id === 'silk-merino-sock') {
    return `A knitter's dream! ${yarn.name} with its silk-merino blend is perfect for luxurious socks and shawls. The 400-yard skein goes a long way!`;
  }

  // Default match reason
  const topReasons = matchReasons.slice(0, 2).join(' and ');
  return `Based on your answers, ${yarn.name} is perfect for your ${projectName}. It's ${topReasons || 'versatile and easy to work with'}, with ${yarn.yardage} yards per skein.`;
}

// Re-export for convenience
export { getYarnUrl };
