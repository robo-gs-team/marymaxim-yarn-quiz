

## Overview

This plan replaces the current complex recommendation engine with a clean, modular system using your uploaded files. The new files already contain all the matching logic, making the implementation straightforward.

---

## New Quiz Flow (7 Questions)

| # | Question | Options | Used For |
|---|----------|---------|----------|
| 1 | Experience | Beginner / Easy / Intermediate | Filters kits & patterns by `skill_level` |
| 2 | Project Type | Blanket, Scarf/Shawl, Accessories, Sweater, Baby, Home, Toys, Socks/Slippers, Other | Filters kits & patterns by `project_type` |
| 3 | Technique | Knit / Crochet | Filters kits & patterns by `craft_type` |
| 4 | Timeline | Fast / Medium / Slow | Yarn weight (Fast→5-6, Medium→4, Slow→1-3) |
| 5 | Priorities | Pick up to 2: Soft, Easy care, Warmth, Budget, Quick, Colors, Texture, Premium | Influences yarn fiber & weight |
| 6 | Wear & Use | Durability, Breathability, Drape, Structure, Not sure | Influences yarn fiber & weight |
| 7 | Fiber Pref | Acrylic, Wool Blend, Cotton Blend, Alpaca Blend, No preference | Filters yarn `fiber_category` |

---

## How Priorities & Wear/Use Affect Yarn Selection

| Selection | Pushes Toward |
|-----------|--------------|
| Soft, Easy care, Budget, Durability | Acrylic |
| Warmth, Premium | Wool Blend / Alpaca Blend |
| Breathability | Cotton Blend |
| Quick to finish | Bulky weights (5-6) |
| Nice drape | Lighter weights (2-4) |
| Structure | Heavier weights (4-5) |

---

## What the Uploaded Files Provide

The uploaded files already contain all the matching logic:

**`yarns_1.ts`** (454 lines)
- 24 yarns with CDN images and `.ca` URLs
- Quiz option constants: `SKILL_LEVELS`, `PROJECT_TYPES`, `CRAFT_TYPES`, `TIMELINES`, `PRIORITIES`, `WEAR_USE`, `FIBER_PREFS`
- `QuizAnswers` interface
- `getRecommendedYarns()` function that handles all fiber/weight scoring logic

**`kits-2.ts`** (9,374 lines)
- 847 kits with images and URLs
- `getMatchingKits(craftType, skillLevel, projectType)` function with fallback logic

**`patterns_1.ts`** (61,228 lines)
- 5,561 patterns with images and URLs
- `getMatchingPatterns(craftType, skillLevel, projectType)` function with fallback logic

---

## Implementation Plan

### Phase 1: Replace Data Files

| File | Action | Source |
|------|--------|--------|
| `src/data/yarns.ts` | **Replace** | Copy from `yarns_1.ts` (24 yarns + quiz options + `getRecommendedYarns()`) |
| `src/data/kits.ts` | **Create** | Copy from `kits-2.ts` (847 kits + `getMatchingKits()`) |
| `src/data/patterns.ts` | **Create** | Copy from `patterns_1.ts` (5,561 patterns + `getMatchingPatterns()`) |
| `src/data/yarnQuizDatabase.ts` | **Delete** | No longer needed |

### Phase 2: Simplify Quiz Questions

**File: `src/data/quizQuestions.ts`**

Update to 7 questions, removing "Colors" and "Who it's for":

1. **Experience** (`skill-level`)
   - "I'm just getting started" → `Beginner`
   - "I've completed a few projects" → `Easy`
   - "I'm experienced" → `Intermediate`

2. **What are you making?** (`project-type`) - keep existing images
   - Map to: Blanket, Scarf/Shawl, Accessories, Sweater, Baby, Home, Toys, Socks/Slippers, Other

3. **Knit or Crochet** (`technique`)
   - Knit / Crochet

4. **Timeline** (`timeline`)
   - Fast / Medium / Slow

5. **Priorities** (`priorities`) - pick up to 2
   - Soft, Easy care, Warmth, Budget, Quick, Colors, Texture, Premium

6. **Wear & Use** (`wear-use`)
   - Durability, Breathability, Drape, Structure, Not sure

7. **Fiber Preference** (`fiber-preferences`)
   - Acrylic, Wool Blend, Cotton Blend, Alpaca Blend, No preference

**Remove:**
- Color question (was #8)
- Recipient/Who it's for question (was #7)
- `skipForBeginners` logic (all users see same 7 questions)
- `getQuestionsForPath()` function

### Phase 3: Simplify Recommendation Engine

**File: `src/lib/recommendationEngine.ts`**

Rewrite to use the functions from the new data files:

```typescript
import { Yarn, getRecommendedYarns, QuizAnswers } from '@/data/yarns';
import { Kit, getMatchingKits } from '@/data/kits';
import { Pattern, getMatchingPatterns } from '@/data/patterns';

export function generateRecommendations(answers: QuizAnswers) {
  // Convert quiz answers to the format expected by data functions
  const quizAnswers = {
    skillLevel: mapSkillLevel(answers['skill-level']),
    projectType: mapProjectType(answers['project-type']),
    craftType: mapCraftType(answers['technique']),
    timeline: mapTimeline(answers['timeline']),
    priorities: answers['priorities'] || [],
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
```

### Phase 4: Update Quiz UI Components

**File: `src/pages/Index.tsx`**
- Remove `getQuestionsForPath` import and usage
- Use static `quizQuestions` array (all 7 questions)
- Update answer key mappings

**File: `src/components/quiz/QuizResults.tsx`**
- Update imports to use new data file locations

**File: `src/components/quiz/PrimaryYarnCard.tsx`**
- No changes needed (already uses `yarn.url` from Yarn interface)

---

## File Changes Summary

| File | Action |
|------|--------|
| `src/data/yarns.ts` | Replace with uploaded file |
| `src/data/kits.ts` | Create from uploaded file |
| `src/data/patterns.ts` | Create from uploaded file |
| `src/data/yarnQuizDatabase.ts` | Delete |
| `src/data/quizQuestions.ts` | Simplify to 7 questions |
| `src/lib/recommendationEngine.ts` | Rewrite to use new data functions |
| `src/pages/Index.tsx` | Simplify (remove dynamic question logic) |
| `src/components/quiz/QuizResults.tsx` | Update imports |

---

## Technical Details

### Answer Mapping Functions

The quiz UI uses kebab-case IDs (e.g., `skill-level`), but the data functions use camelCase (e.g., `skillLevel`). The recommendation engine will include mapping functions:

```typescript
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
```

### Matching Logic (Already in Uploaded Files)

**Kits & Patterns** (`getMatchingKits()`, `getMatchingPatterns()`):
1. Hard filter: `craft_type` matches (or "Both")
2. Hard filter: `skill_level` ≤ user's level (Beginner < Easy < Intermediate)
3. Hard filter: `project_type` matches (unless "Other" selected)
4. Fallback: If no matches, relax project_type filter
5. Return first 6 results

**Yarns** (`getRecommendedYarns()`):
1. Filter by explicit fiber preference if set
2. Otherwise, infer fiber from priorities & wear/use selections
3. Sort by weight preference based on timeline
4. Apply budget scoring
5. Return top 5 yarns

---

## Expected Behavior After Implementation

1. **Quiz is 7 questions** - streamlined but complete
2. **Yarn recommendations are smart** - considers fiber, weight, priorities, and wear/use
3. **Kits & patterns always match** - filtered by craft type, skill level, and project type
4. **Fallback prevents empty results** - relaxes project type filter when needed
5. **All links work** - using `.ca` URLs from uploaded data

