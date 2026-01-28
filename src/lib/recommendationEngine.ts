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
  return answer === 'knitting' ? 'Knit' : 'Crochet';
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
    'structure': 'Structure',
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
    'texture': 'Interesting texture',
    'premium': 'Premium or luxury feel'
  };
  
  return answers.map(a => map[a] || a);
}

// ============ MATCH REASON GENERATOR ============

function generateMatchReason(yarn: Yarn, answers: YarnQuizAnswers): string {
  const reasons: string[] = [];
  
  // Fiber-based reasons
  if (yarn.fiber_category === 'Acrylic') {
    if (answers.priorities.includes('Easy care (machine wash & dry)')) {
      reasons.push("It's machine washable and easy to care for");
    }
    if (answers.priorities.includes('Budget-friendly')) {
      reasons.push("It's budget-friendly without sacrificing quality");
    }
    if (answers.wearUse === 'Durability') {
      reasons.push("It's durable and can handle heavy use");
    }
  }
  
  if (yarn.fiber_category === 'Wool Blend' || yarn.fiber_category === 'Alpaca Blend') {
    if (answers.priorities.includes('Warmth and coziness')) {
      reasons.push("It's wonderfully warm and cozy");
    }
    if (answers.priorities.includes('Premium or luxury feel')) {
      reasons.push("It has a luxurious, premium feel");
    }
  }
  
  if (yarn.fiber_category === 'Cotton Blend') {
    if (answers.wearUse === 'Breathability') {
      reasons.push("It's breathable and perfect for warmer weather");
    }
  }
  
  // Weight-based reasons
  if (answers.timeline === 'Fast' && (yarn.weight_num === 5 || yarn.weight_num === 6)) {
    reasons.push("The bulky weight means you'll finish faster");
  }
  
  if (answers.wearUse === 'Nice drape' && yarn.weight_num && yarn.weight_num <= 4) {
    reasons.push("It has a beautiful drape");
  }
  
  if (answers.wearUse === 'Structure' && yarn.weight_num && yarn.weight_num >= 4) {
    reasons.push("It holds its shape well");
  }
  
  // Default reason if none matched
  if (reasons.length === 0) {
    reasons.push(`${yarn.fiber_category} is a great choice for your project`);
  }
  
  // Combine reasons
  if (reasons.length === 1) {
    return reasons[0] + ".";
  }
  return reasons.slice(0, 2).join(", and ") + ".";
}

// ============ MAIN RECOMMENDATION FUNCTION ============

export function generateRecommendations(answers: QuizAnswers) {
  // Convert quiz answers to the format expected by data functions
  const quizAnswers: YarnQuizAnswers = {
    skillLevel: mapSkillLevel(answers['skill-level']),
    projectType: mapProjectType(answers['project-type']),
    craftType: mapCraftType(answers['technique']),
    timeline: mapTimeline(answers['timeline']),
    priorities: mapPriorities(answers['priorities']),
    wearUse: mapWearUse(answers['wear-use']),
    fiberPref: mapFiberPref(answers['fiber-preferences']),
  };

  // Get recommended yarns (top 5, take first as primary)
  const recommendedYarns = getRecommendedYarns(quizAnswers);
  const primary = recommendedYarns[0];
  const alternates = recommendedYarns.slice(1, 3);

  // Get matching kits & patterns using quiz criteria
  const matchingKits = getMatchingKits(
    quizAnswers.craftType,
    quizAnswers.skillLevel,
    quizAnswers.projectType
  );
  
  const matchingPatterns = getMatchingPatterns(
    quizAnswers.craftType,
    quizAnswers.skillLevel,
    quizAnswers.projectType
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
