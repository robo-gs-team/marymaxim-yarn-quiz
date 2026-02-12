import { Yarn, getRecommendedYarns, QuizAnswers as YarnQuizAnswers } from '@/data/yarns';
import { Kit, getMatchingKits } from '@/data/kits';
import { Pattern, getMatchingPatterns } from '@/data/patterns';

// Re-export types for use in other components
export type { Kit } from '@/data/kits';
export type { Pattern } from '@/data/patterns';
export type { Yarn } from '@/data/yarns';

// Quiz answers interface (matches the question IDs)
export interface QuizAnswers {
  'skill-level'?: string;
  'project-type'?: string;
  'technique'?: string;
  'thickness-pref'?: string;
  'timeline'?: string;
  'priorities'?: string[];
  'wear-use'?: string;
  'fiber-preferences'?: string;
}

// ============ ANSWER MAPPING FUNCTIONS ============

function mapSkillLevel(answer?: string): string {
  const map: Record<string, string> = {
    'beginner': 'Beginner',
    'intermediate': 'Easy',      // "I've completed a few projects"
    'experienced': 'Intermediate'
  };
  return map[answer || ''] || 'Beginner';
}

function mapProjectType(answer?: string): string {
  const map: Record<string, string> = {
    'blanket': 'Blanket',
    'scarf': 'Scarf/Shawl',
    'hat': 'Accessories',
    'sweater': 'Sweater',
    'baby': 'Baby',
    'home': 'Home',
    'amigurumi': 'Toys',
    'slippers': 'Socks/Slippers',
    'inspire': 'Other'
  };
  return map[answer || ''] || 'Other';
}

function mapCraftType(answer?: string): string {
  if (answer === 'knitting') return 'Knit';
  if (answer === 'crochet') return 'Crochet';
  return 'Both'; // "both" option or no answer
}

function mapThicknessPref(answer?: string): string {
  const map: Record<string, string> = {
    'thin': 'Thin',
    'medium': 'Medium',
    'thick': 'Thick',
    'super-thick': 'Super Thick',
  };
  return map[answer || ''] || 'Medium';
}

function mapTimeline(answer?: string): string {
  const map: Record<string, string> = {
    'fast': 'Fast',
    'medium': 'Medium',
    'no-rush': 'Slow'
  };
  return map[answer || ''] || 'Medium';
}

function mapWearUse(answer?: string): string {
  const map: Record<string, string> = {
    'durability': 'Durability',
    'breathability': 'Breathability',
    'drape': 'Nice drape',
    'comfortable': 'Not sure'
  };
  return map[answer || ''] || 'Not sure';
}

function mapFiberPref(answer?: string): string {
  const map: Record<string, string> = {
    'acrylic': 'Acrylic',
    'wool-blend': 'Wool Blend',
    'cotton-blend': 'Cotton Blend',
    'alpaca-blend': 'Alpaca Blend',
    'no-preference': 'No preference'
  };
  return map[answer || ''] || 'No preference';
}

function mapPriorities(answers?: string[]): string[] {
  if (!answers || answers.length === 0) return [];
  
  const map: Record<string, string> = {
    'soft': 'Super soft against skin',
    'easy-care': 'Easy care (machine wash & dry)',
    'warmth': 'Warmth and coziness',
    'budget': 'Budget-friendly',
    'quick': 'Quick to finish',
    'colors': 'Lots of color choices',
    'variegated': 'Variegated colors',
    'premium': 'Premium or luxury feel'
  };
  
  return answers.map(a => map[a] || a);
}

// ============ MATCH REASON GENERATOR ============

function generateMatchReason(yarn: Yarn, answers: YarnQuizAnswers): string {
  const reasons: string[] = [];
  const projectType = answers.projectType;
  const timeline = answers.timeline;
  
  // Project-specific reasons
  const projectReasons: Record<string, string> = {
    'Blanket': `perfect for cozy blankets with its ${yarn.weight || 'versatile weight'}`,
    'Scarf/Shawl': `creates beautiful scarves with excellent stitch definition`,
    'Accessories': `ideal for accessories that need to hold their shape`,
    'Sweater': `provides the right drape and comfort for wearable garments`,
    'Baby': `gentle enough for baby-soft projects with easy care`,
    'Home': `durable and easy to clean for home décor that lasts`,
    'Toys': `holds stuffing well and creates defined shapes for amigurumi`,
    'Socks/Slippers': `provides warmth and durability for cozy footwear`,
  };
  
  if (projectType && projectReasons[projectType]) {
    reasons.push(projectReasons[projectType]);
  }
  
  // Thickness-based reasons
  if (answers.thicknessPref === 'Thin' && yarn.weight_num && yarn.weight_num <= 2) {
    reasons.push("its finer weight creates beautiful, detailed stitches");
  } else if (answers.thicknessPref === 'Thick' && yarn.weight_num && yarn.weight_num >= 5) {
    reasons.push("its bulky weight means you'll see quick progress");
  } else if (answers.thicknessPref === 'Super Thick' && yarn.weight_num && yarn.weight_num >= 6) {
    reasons.push("its super chunky weight works up incredibly fast");
  } else if (timeline === 'Fast' && yarn.weight_num && yarn.weight_num >= 5) {
    reasons.push("its bulky weight means you'll see quick progress");
  }
  
  // Fiber-based reasons (tailored to priorities)
  if (yarn.fiber_category === 'Acrylic') {
    if (answers.priorities.includes('Easy care (machine wash & dry)')) {
      reasons.push("it's completely machine washable for worry-free care");
    } else if (answers.priorities.includes('Budget-friendly')) {
      reasons.push("it offers excellent value without compromising quality");
    } else if (answers.wearUse === 'Durability') {
      reasons.push("it's built to last through heavy use and washing");
    } else {
      reasons.push("it's practical, durable, and easy to work with");
    }
  } else if (yarn.fiber_category === 'Wool Blend') {
    if (answers.priorities.includes('Warmth and coziness')) {
      reasons.push("the wool blend provides natural warmth and insulation");
    } else if (answers.priorities.includes('Premium or luxury feel')) {
      reasons.push("the natural fibers give it a premium hand feel");
    } else {
      reasons.push("the wool blend offers warmth with easy-care convenience");
    }
  } else if (yarn.fiber_category === 'Alpaca Blend') {
    reasons.push("alpaca is incredibly soft and warmer than wool");
  } else if (yarn.fiber_category === 'Cotton Blend') {
    if (answers.wearUse === 'Breathability') {
      reasons.push("cotton is naturally breathable for year-round comfort");
    } else {
      reasons.push("cotton blend is crisp, cool, and perfect for warm-weather wear");
    }
  } else if (yarn.fiber_category === 'Polyester') {
    if (answers.priorities.includes('Super soft against skin')) {
      reasons.push("its polyester construction is incredibly plush and soft");
    } else {
      reasons.push("it's lightweight, easy care, and wonderfully soft");
    }
  }
  
  // Wear/Use specific additions
  if (answers.wearUse === 'Nice drape' && yarn.weight_num && yarn.weight_num <= 4) {
    reasons.push("it drapes beautifully for a flowing finish");
  }
  
  // Priority-specific additions
  if (answers.priorities.includes('Super soft against skin')) {
    reasons.push("it's specially crafted for next-to-skin softness");
  }
  if (answers.priorities.includes('Lots of color choices')) {
    reasons.push("it comes in a wide range of beautiful colors");
  }
  if (answers.priorities.includes('Variegated colors')) {
    reasons.push("it features beautiful variegated color transitions");
  }
  
  // Build the final sentence
  if (reasons.length === 0) {
    return `${yarn.name} is a versatile choice that works beautifully for your project.`;
  }
  
  // Take the most relevant 2-3 reasons
  const selectedReasons = reasons.slice(0, 3);
  
  if (selectedReasons.length === 1) {
    return `We picked ${yarn.name} because ${selectedReasons[0]}.`;
  }
  
  const lastReason = selectedReasons.pop();
  return `We picked ${yarn.name} because ${selectedReasons.join(', ')}, and ${lastReason}.`;
}

// ============ MAIN RECOMMENDATION FUNCTION ============

export function generateRecommendations(answers: QuizAnswers) {
  // Convert quiz answers to the format expected by data functions
  const quizAnswers: YarnQuizAnswers = {
    skillLevel: mapSkillLevel(answers['skill-level']),
    projectType: mapProjectType(answers['project-type']),
    craftType: mapCraftType(answers['technique']),
    thicknessPref: mapThicknessPref(answers['thickness-pref']),
    timeline: mapTimeline(answers['timeline']),
    priorities: mapPriorities(answers['priorities']),
    wearUse: mapWearUse(answers['wear-use']),
    fiberPref: mapFiberPref(answers['fiber-preferences']),
  };

  // Get recommended yarns (top 5, take first as primary)
  const recommendedYarns = getRecommendedYarns(quizAnswers);
  const primary = recommendedYarns[0];
  const alternates = recommendedYarns.slice(1, 3);

  // Get matching kits & patterns using quiz criteria + recommended yarn
  const matchingKits = getMatchingKits(
    quizAnswers.projectType,
    primary,
    quizAnswers.craftType,
    quizAnswers.skillLevel
  );
  
  const matchingPatterns = getMatchingPatterns(
    quizAnswers.projectType,
    primary,
    quizAnswers.craftType,
    quizAnswers.skillLevel
  );

  // Generate match reason
  const matchReason = generateMatchReason(primary, quizAnswers);

  return {
    primary,
    alternates,
    matchingKits,
    matchingPatterns,
    matchReason,
  };
}
