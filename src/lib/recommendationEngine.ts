import { Yarn, yarnDatabase, YarnWeight } from '@/data/yarnDatabase';
import { SkillLevel } from '@/data/quizQuestions';

export interface QuizAnswers {
  'skill-level'?: string;
  'project-type'?: string;
  'technique'?: string;
  'priorities'?: string[];
  'recipient'?: string;
  'sensitivities'?: string;
  'color'?: string;
  'timeline'?: string;
}

interface ScoredYarn {
  yarn: Yarn;
  score: number;
  matchReasons: string[];
}

// Weight recommendations by project type
const projectWeightMap: Record<string, YarnWeight[]> = {
  'blanket': ['bulky', 'super-bulky', 'worsted'],
  'scarf': ['dk', 'worsted', 'bulky'],
  'hat': ['worsted', 'dk', 'bulky'],
  'sweater': ['dk', 'worsted'],
  'baby': ['dk', 'sport', 'light'],
  'home': ['worsted', 'bulky'],
  'amigurumi': ['dk', 'worsted'],
  'slippers': ['bulky', 'worsted', 'dk'],
  'inspire': ['worsted', 'dk', 'bulky'],
};

// Timeline adjustments
const timelineWeightAdjust: Record<string, YarnWeight[]> = {
  'fast': ['bulky', 'super-bulky'],
  'medium': ['worsted', 'dk', 'bulky'],
  'no-rush': ['dk', 'sport', 'worsted', 'light'],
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
  const priorities = answers['priorities'] || [];
  const recipient = answers['recipient'];
  const sensitivities = answers['sensitivities'];
  const timeline = answers['timeline'];

  scoredYarns.forEach(scoredYarn => {
    const { yarn } = scoredYarn;
    
    // 1. Skill level scoring
    if (skillLevel === 'beginner' && yarn.isBeginnnerFriendly) {
      scoredYarn.score += 15;
      scoredYarn.matchReasons.push('beginner-friendly');
    }
    
    // 2. Project type - weight matching (primary driver)
    if (projectType && projectWeightMap[projectType]) {
      const preferredWeights = projectWeightMap[projectType];
      const weightIndex = preferredWeights.indexOf(yarn.weight);
      if (weightIndex === 0) {
        scoredYarn.score += 25;
        scoredYarn.matchReasons.push('ideal weight for project');
      } else if (weightIndex > 0) {
        scoredYarn.score += 15 - (weightIndex * 3);
        scoredYarn.matchReasons.push('suitable weight');
      }
    }

    // 3. Priority matching
    if (priorities.includes('soft') && yarn.isSoft) {
      scoredYarn.score += 20;
      scoredYarn.matchReasons.push('ultra-soft feel');
    }
    if (priorities.includes('easy-care') && yarn.isMachineWashable) {
      scoredYarn.score += 20;
      scoredYarn.matchReasons.push('easy care');
    }
    if (priorities.includes('warmth') && yarn.isWarm) {
      scoredYarn.score += 20;
      scoredYarn.matchReasons.push('warm and cozy');
    }
    if (priorities.includes('budget') && yarn.isBudgetFriendly) {
      scoredYarn.score += 20;
      scoredYarn.matchReasons.push('budget-friendly');
    }
    if (priorities.includes('quick') && yarn.isQuickProject) {
      scoredYarn.score += 20;
      scoredYarn.matchReasons.push('quick to finish');
    }
    if (priorities.includes('premium') && yarn.isPremium) {
      scoredYarn.score += 20;
      scoredYarn.matchReasons.push('premium quality');
    }
    if (priorities.includes('eco') && yarn.isEcoFriendly) {
      scoredYarn.score += 20;
      scoredYarn.matchReasons.push('eco-friendly');
    }

    // 4. Recipient-specific adjustments
    if (recipient === 'baby-child') {
      if (yarn.isMachineWashable) {
        scoredYarn.score += 15;
        scoredYarn.matchReasons.push('machine washable for baby');
      }
      if (yarn.isSoft) {
        scoredYarn.score += 10;
      }
    }
    if (recipient === 'charity' && yarn.isBudgetFriendly) {
      scoredYarn.score += 15;
      scoredYarn.matchReasons.push('great for charity projects');
    }

    // 5. Sensitivity filtering (negative scoring for excluded fibers)
    if (sensitivities === 'wool-sensitive' || sensitivities === 'hypoallergenic' || sensitivities === 'safe') {
      if (yarn.fiber.toLowerCase().includes('wool') || yarn.fiber.toLowerCase().includes('alpaca')) {
        scoredYarn.score -= 100; // Effectively exclude
      }
      if (yarn.isHypoallergenic) {
        scoredYarn.score += 15;
        scoredYarn.matchReasons.push('hypoallergenic');
      }
    }

    // 6. Timeline weight adjustment
    if (timeline && timelineWeightAdjust[timeline]) {
      const preferredWeights = timelineWeightAdjust[timeline];
      if (preferredWeights.includes(yarn.weight)) {
        scoredYarn.score += 10;
        if (timeline === 'fast') {
          scoredYarn.matchReasons.push('works up quickly');
        }
      }
    }

    // 7. Bonus for Mary Maxim exclusives
    if (yarn.isExclusive) {
      scoredYarn.score += 5;
    }

    // 8. Bonus for high ratings
    if (yarn.rating >= 4.8) {
      scoredYarn.score += 5;
      scoredYarn.matchReasons.push('highly rated');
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

  const projectNames: Record<string, string> = {
    'blanket': 'blanket',
    'scarf': 'scarf',
    'hat': 'hat',
    'sweater': 'sweater',
    'baby': 'baby project',
    'home': 'home décor project',
    'amigurumi': 'amigurumi',
    'slippers': 'slippers',
    'inspire': 'project',
  };

  const projectName = projectType ? projectNames[projectType] || 'project' : 'project';

  // Build personalized reason
  if (skillLevel === 'beginner' && yarn.isBeginnnerFriendly) {
    return `Starting your first project? ${yarn.name} is beginner-friendly with excellent stitch definition so you can see your work clearly. It's forgiving, affordable, and machine washable—perfect for learning!`;
  }

  if (recipient === 'baby-child') {
    return `For your little one, ${yarn.name} is the perfect choice. It's certified soft, completely machine washable (because babies are messy!), and comes in the sweetest colors.`;
  }

  if (matchReasons.includes('budget-friendly')) {
    return `Get the most yarn for your money with ${yarn.name}. At $${yarn.price.toFixed(2)} for ${yarn.yardage}, you'll have plenty for your ${projectName} without breaking the bank.`;
  }

  if (matchReasons.includes('works up quickly') || matchReasons.includes('quick to finish')) {
    return `Want fast results? ${yarn.name} in ${yarn.weightLabel} will help you finish your ${projectName} in no time. The chunky weight means fewer stitches and faster progress!`;
  }

  if (matchReasons.includes('hypoallergenic')) {
    return `We've matched you with ${yarn.name}, a hypoallergenic option that's gentle on sensitive skin. No wool, no worries—just soft, cozy comfort.`;
  }

  // Default match reason
  const topReasons = matchReasons.slice(0, 2).join(' and ');
  return `Based on your answers, ${yarn.name} is perfect for your ${projectName}. It's ${topReasons || 'versatile and high-quality'}, with ${yarn.colorCount} beautiful colors to choose from.`;
}
