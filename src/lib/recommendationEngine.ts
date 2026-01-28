import { Yarn, YARNS } from '@/data/yarns';
import { 
  Kit, 
  Pattern, 
  KITS, 
  PATTERNS 
} from '@/data/yarnQuizDatabase';
import { SkillLevel } from '@/data/quizQuestions';

// Helper to get product URL
export function getProductUrl(item: { url?: string; url_us?: string; url_ca?: string; handle?: string }): string {
  // New yarn format uses 'url' directly
  if (item.url) return item.url;
  // Kits/patterns still use url_us/url_ca
  if (item.url_us) return item.url_us;
  if (item.url_ca) return item.url_ca;
  // Fallback to handle-based URL
  return `https://www.marymaxim.com/products/${item.handle || ''}`;
}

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

// Map quiz project types to database project types
const projectTypeMapping: Record<string, string[]> = {
  "blanket": ["Blanket"],
  "baby": ["Baby"],
  "sweater": ["Sweater"],
  "hat": ["Hat"],
  "scarf": ["Scarf", "Shawl"],
  "slippers": ["Socks"],
  "amigurumi": ["Toy"],
  "home": ["Home Decor"],
  "inspire": ["Other", "Holiday"]
};

// Map quiz skill levels to database skill levels (more inclusive for results)
const skillLevelMapping: Record<string, string[]> = {
  "beginner": ["Beginner", "Easy"],
  "intermediate": ["Beginner", "Easy", "Intermediate"],
  "experienced": ["Beginner", "Easy", "Intermediate"]
};

// Map quiz technique to database craft type
const techniqueMapping: Record<string, string[]> = {
  "knitting": ["Knit", "Both"],
  "crochet": ["Crochet", "Both"],
  "both": ["Knit", "Crochet", "Both"]
};

// Project type to yarn weight mapping
const projectWeightMapping: Record<string, number[]> = {
  "blanket": [4, 5, 6],
  "baby": [2, 3, 4],
  "sweater": [3, 4],
  "hat": [4, 5],
  "scarf": [4, 5],
  "slippers": [4, 5],
  "amigurumi": [3, 4],
  "home": [4, 5],
  "inspire": [4]
};

// Fiber category mapping for quiz answers
const fiberCategoryMapping: Record<string, string[]> = {
  "natural": ["Wool Blend", "Cotton Blend", "Alpaca Blend"],
  "synthetic": ["Acrylic"],
  "wool-sensitive": ["Acrylic", "Cotton Blend"],
  "hypoallergenic": ["Acrylic"],
  "no-preference": ["Acrylic", "Wool Blend", "Cotton Blend", "Alpaca Blend"]
};

// Priority to fiber/weight boosting
const priorityBoosts: Record<string, { fiberCategories?: string[]; weights?: number[] }> = {
  "soft": { fiberCategories: ["Acrylic", "Alpaca Blend"] },
  "budget": { fiberCategories: ["Acrylic"] },
  "quick": { weights: [5, 6] },
  "easy-care": { fiberCategories: ["Acrylic"] },
  "warmth": { fiberCategories: ["Wool Blend", "Alpaca Blend"], weights: [5, 6] },
  "premium": { fiberCategories: ["Alpaca Blend", "Wool Blend"] },
  "colors": {},
  "texture": {}
};

// Timeline weight adjustments
const timelineWeightMapping: Record<string, number[]> = {
  "fast": [5, 6],
  "medium": [3, 4, 5],
  "no-rush": [1, 2, 3, 4]
};

export function generateRecommendations(answers: QuizAnswers): {
  primary: Yarn;
  alternates: Yarn[];
  matchingKits: Kit[];
  matchingPatterns: Pattern[];
  matchReason: string;
} {
  const scoredYarns: ScoredYarn[] = YARNS.map(yarn => ({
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

  // Get preferred weights based on project type and timeline
  let preferredWeights: number[] = projectType ? (projectWeightMapping[projectType] || [4]) : [4];
  if (timeline && timelineWeightMapping[timeline]) {
    preferredWeights = preferredWeights.filter(w => timelineWeightMapping[timeline].includes(w));
    if (preferredWeights.length === 0) {
      preferredWeights = timelineWeightMapping[timeline];
    }
  }

  // Get preferred fiber categories
  let preferredFibers: string[] = fiberPrefs 
    ? (fiberCategoryMapping[fiberPrefs] || fiberCategoryMapping["no-preference"])
    : fiberCategoryMapping["no-preference"];

  scoredYarns.forEach(scoredYarn => {
    const { yarn } = scoredYarn;
    
    // 1. Weight matching (primary driver)
    if (yarn.weight_num && preferredWeights.includes(yarn.weight_num)) {
      scoredYarn.score += 25;
      scoredYarn.matchReasons.push('ideal weight for your project');
    }
    
    // 2. Fiber category matching
    if (preferredFibers.includes(yarn.fiber_category)) {
      scoredYarn.score += 20;
      scoredYarn.matchReasons.push(`${yarn.fiber_category.toLowerCase()} fiber`);
    } else {
      scoredYarn.score -= 50; // Strong penalty for non-matching fiber preference
    }

    // 3. Skill level scoring - beginners get easy-care acrylics
    if (skillLevel === 'beginner') {
      if (yarn.fiber_category === 'Acrylic') {
        scoredYarn.score += 15;
        scoredYarn.matchReasons.push('beginner-friendly');
      }
    }

    // 4. Priority-based scoring
    priorities.forEach(priority => {
      const boost = priorityBoosts[priority];
      if (boost) {
        if (boost.fiberCategories?.includes(yarn.fiber_category)) {
          scoredYarn.score += 10;
        }
        if (boost.weights && yarn.weight_num && boost.weights.includes(yarn.weight_num)) {
          scoredYarn.score += 10;
        }
      }
    });

    // 5. Wear & use preferences
    if (wearUse === 'durability' && yarn.fiber_category === 'Acrylic') {
      scoredYarn.score += 12;
      scoredYarn.matchReasons.push('durable and long-lasting');
    }
    if (wearUse === 'breathability' && yarn.fiber_category === 'Cotton Blend') {
      scoredYarn.score += 15;
      scoredYarn.matchReasons.push('breathable for comfort');
    }
    if (wearUse === 'drape' && yarn.weight_num && yarn.weight_num <= 3) {
      scoredYarn.score += 10;
      scoredYarn.matchReasons.push('beautiful drape');
    }
    if (wearUse === 'structure' && yarn.weight_num && yarn.weight_num >= 4) {
      scoredYarn.score += 10;
      scoredYarn.matchReasons.push('holds its shape');
    }

    // 6. Recipient-specific
    if (recipient === 'baby-child') {
      if (yarn.fiber_category === 'Acrylic' && yarn.weight_num && yarn.weight_num <= 4) {
        scoredYarn.score += 15;
        scoredYarn.matchReasons.push('perfect for little ones');
      }
    }

    // 7. Has image (bonus for display)
    if (yarn.image) {
      scoredYarn.score += 3;
    }
  });

  // Sort by score descending
  scoredYarns.sort((a, b) => b.score - a.score);

  // Get top results
  const primary = scoredYarns[0];
  const alternates = scoredYarns.slice(1, 3).map(s => s.yarn);

  // Get matching kits and patterns
  const matchingKits = getMatchingKits(answers, primary.yarn.name);
  const matchingPatterns = getMatchingPatterns(answers, primary.yarn.name);

  // Generate match reason text
  const matchReason = generateMatchReasonText(primary, answers);

  return {
    primary: primary.yarn,
    alternates,
    matchingKits,
    matchingPatterns,
    matchReason,
  };
}

function getMatchingKits(answers: QuizAnswers, yarnName?: string): Kit[] {
  // STRICT MODE: First filter to only kits that use the recommended yarn
  let results = yarnName 
    ? KITS.filter(kit => kit.yarn_range?.toLowerCase() === yarnName.toLowerCase())
    : [...KITS];
  
  const technique = answers['technique'];
  const skillLevel = answers['skill-level'];
  const projectType = answers['project-type'];
  
  // Score within the filtered results
  const scoredKits = results.map(kit => {
    let score = 0;
    
    // Technique match (high priority)
    if (technique && techniqueMapping[technique]) {
      if (techniqueMapping[technique].includes(kit.craft_type)) {
        score += 30;
      }
    }
    
    // Skill level match
    if (skillLevel && skillLevelMapping[skillLevel]) {
      if (skillLevelMapping[skillLevel].includes(kit.skill_level)) {
        score += 20;
      }
    }
    
    // Project type match (highest priority)
    if (projectType && projectTypeMapping[projectType]) {
      const dbProjectTypes = projectTypeMapping[projectType];
      if (dbProjectTypes.includes(kit.project_type)) {
        score += 40;
      }
    }
    
    // Has image bonus
    if (kit.image) {
      score += 5;
    }
    
    return { kit, score };
  });
  
  // Sort by score and return up to 6 (may be fewer if not enough strict matches)
  scoredKits.sort((a, b) => b.score - a.score);
  return scoredKits.slice(0, 6).map(s => s.kit);
}

function getMatchingPatterns(answers: QuizAnswers, yarnName?: string): Pattern[] {
  // STRICT MODE: First filter to only patterns that use the recommended yarn
  let results = yarnName 
    ? PATTERNS.filter(pattern => pattern.yarn_range?.toLowerCase() === yarnName.toLowerCase())
    : [...PATTERNS];
  
  const technique = answers['technique'];
  const skillLevel = answers['skill-level'];
  const projectType = answers['project-type'];
  
  // Score within the filtered results
  const scoredPatterns = results.map(pattern => {
    let score = 0;
    
    // Technique match (high priority)
    if (technique && techniqueMapping[technique]) {
      if (techniqueMapping[technique].includes(pattern.craft_type)) {
        score += 30;
      }
    }
    
    // Skill level match
    if (skillLevel && skillLevelMapping[skillLevel]) {
      if (skillLevelMapping[skillLevel].includes(pattern.skill_level)) {
        score += 20;
      }
    }
    
    // Project type match (highest priority)
    if (projectType && projectTypeMapping[projectType]) {
      const dbProjectTypes = projectTypeMapping[projectType];
      if (dbProjectTypes.includes(pattern.project_type)) {
        score += 40;
      }
    }
    
    // Has image bonus
    if (pattern.image) {
      score += 5;
    }
    
    return { pattern, score };
  });
  
  // Sort by score and return up to 6 (may be fewer if not enough strict matches)
  scoredPatterns.sort((a, b) => b.score - a.score);
  return scoredPatterns.slice(0, 6).map(s => s.pattern);
}

function generateMatchReasonText(scoredYarn: ScoredYarn, answers: QuizAnswers): string {
  const { yarn, matchReasons } = scoredYarn;
  const projectType = answers['project-type'];
  const skillLevel = answers['skill-level'];
  const recipient = answers['recipient'];
  const timeline = answers['timeline'];
  const fiberPrefs = answers['fiber-preferences'];
  const wearUse = answers['wear-use'];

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
  const yarnFullName = yarn.title || `Mary Maxim ${yarn.name}`;

  // Build personalized reason based on strongest matches
  if (skillLevel === 'beginner' && yarn.fiber_category === 'Acrylic') {
    return `${yarnFullName} is perfect for beginners! This ${yarn.fiber_category.toLowerCase()} yarn is forgiving, easy to work with, and machine washable while you build your skills.`;
  }

  if (recipient === 'baby-child') {
    return `For your little one, ${yarnFullName} is the perfect choice. Made from ${yarn.fiber || yarn.fiber_category}, it's soft and easy to care for — essential for baby items!`;
  }

  if (fiberPrefs === 'natural' && ['Wool Blend', 'Alpaca Blend', 'Cotton Blend'].includes(yarn.fiber_category)) {
    const fiberType = yarn.fiber_category.toLowerCase().replace(' blend', '');
    return `${yarnFullName} features ${fiberType} — known for exceptional warmth, breathability, and a premium hand-feel. Perfect for your ${projectName}!`;
  }

  if (fiberPrefs === 'synthetic' && yarn.fiber_category === 'Acrylic') {
    return `${yarnFullName} is made from acrylic, making it durable, affordable, and machine washable. Great for practical ${projectName}s that need easy care!`;
  }

  if (wearUse === 'durability' && matchReasons.includes('durable and long-lasting')) {
    return `${yarnFullName} is built to last! Its sturdy construction means your ${projectName} will hold up beautifully to wear and washing.`;
  }

  if (wearUse === 'breathability' && yarn.fiber_category === 'Cotton Blend') {
    return `${yarnFullName} offers excellent breathability with its cotton blend, making your ${projectName} comfortable in warmer weather.`;
  }

  if (timeline === 'fast' && yarn.weight_num && yarn.weight_num >= 5) {
    return `Want fast results? ${yarnFullName} in ${yarn.weight || 'bulky'} weight will help you finish your ${projectName} in no time!`;
  }

  // Default match reason
  const topReasons = matchReasons.slice(0, 2).join(' and ');
  return `Based on your answers, ${yarnFullName} is perfect for your ${projectName}. It's ${topReasons || 'versatile and easy to work with'}.`;
}

// Re-export types for convenience
export type { Yarn, Kit, Pattern };
