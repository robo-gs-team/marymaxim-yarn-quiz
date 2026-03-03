

# Plan: Mitch's Mar 2026 Feedback — 4 Fixes

## Changes Summary

### 1. Home + Cotton boost (`src/data/yarns.ts`)
Currently Home yarns get only +10. Change to +25 for `home-only`, `home`, or `dishcloths` tags. Also add +25 for Cotton/Cotton Blend fiber when projectType is Home. This ensures Lily Sugar'n Cream, Bernat Handicrafter, and Premier Home Cotton all surface as recommendations.

**Lines ~740-744**: Change Home score from +10 to +25, add cotton boost:
```
if (answers.projectType === 'Home') {
  if (yarn.tags.includes('home-only') || yarn.tags.includes('home') || yarn.tags.includes('dishcloths')) {
    score += 25;
  }
  if (yarn.fiber_category === 'Cotton' || yarn.fiber_category === 'Cotton Blend') {
    score += 25;
  }
}
```

### 2. Add Polyester to fiber options

**`src/data/quizQuestions.ts`** — Add Polyester option after Acrylic in question 8 (fiber-preferences):
```
{ id: 'polyester', label: "Polyester", description: "Soft, easy care, great for blankets" }
```

**`src/lib/recommendationEngine.ts`** — Add `'polyester': 'Polyester'` to `mapFiberPref()`.

### 3. Remove Wear/Use question

**`src/data/quizQuestions.ts`** — Delete the entire `wear-use` question object. Quiz goes from 8 → 7 questions.

**`src/lib/recommendationEngine.ts`**:
- Remove `'wear-use'` from `QuizAnswers` interface
- Remove `mapWearUse()` function
- Remove `wearUse` from the `quizAnswers` object in `generateRecommendations()`
- Remove wear/use references in `generateMatchReason()` (drape reason, durability/breathability checks)

**`src/data/yarns.ts`**:
- Remove `wearUse` from `QuizAnswers` interface
- Remove wear/use scoring logic (breathability +5, durability +3) at lines ~723-730
- Remove `wearUse` references in match reason generator

### 4. Add "I'm not sure" to Priorities

**`src/data/quizQuestions.ts`** — Add as last option in priorities question:
```
{ id: 'not-sure', label: "I'm not sure", description: "We'll focus on your other preferences" }
```

**`src/lib/recommendationEngine.ts`** — In `mapPriorities()`, filter out `'not-sure'` so it maps to an empty array (no priority bonuses applied). When "I'm not sure" is selected, all priority bonus logic is naturally skipped since the mapped priorities list won't contain any scoring keywords.

### Files Changed

| File | Changes |
|------|---------|
| `src/data/yarns.ts` | Home+Cotton boost to +25, remove `wearUse` from interface and scoring |
| `src/data/quizQuestions.ts` | Add Polyester fiber option, remove wear-use question, add "I'm not sure" to priorities |
| `src/lib/recommendationEngine.ts` | Add polyester mapping, remove wear-use interface/mapping/logic, handle "not-sure" priority |

