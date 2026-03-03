

# Yarn Quiz v2 Update — Use yarns_v2 Verbatim

This update replaces the scoring engine, yarn data, quiz questions, and recommendation mappings per Mitch's Feb 2026 feedback. The uploaded `yarns_v2_1.ts` file is used verbatim as the source of truth.

---

## 1. Replace `src/data/yarns.ts` with `yarns_v2_1.ts`

Copy the uploaded file verbatim. Key differences from current file:

- **New `thicknessPref` field** in `QuizAnswers` interface
- **New `THICKNESS_PREFS` constant** added
- **Restriction tags changed**: `baby` becomes `baby-only`, `socks` becomes `socks-only` (hard restrictions instead of boosts)
- **Prism gets `soft` tag**, Alpaca Tweed loses `premium` tag, Starlette Sparkle gets `variegated` tag, Titan gets `soft` tag
- **Parfait Chunky**: loses `baby` tag, keeps `soft`
- **Premier Spun Colors**: loses `premium` tag
- **Constants updated**: `PRIORITIES` adds "Variegated colors" (replaces "Interesting texture"), `WEAR_USE` removes "Structure", `FIBER_PREFS` removes "Cotton"
- **Scoring engine completely rewritten**:
  - Thickness match = +50 (highest)
  - Acrylic bias = +10 flat
  - Prism gets +25 for Premium (instead of generic premium tag)
  - Variegated tag = +15 bonus
  - Soft+Warmth/Quick combo = +15 for synthetic bulky
  - Fiber filtering (not just scoring) for explicit preference
  - No worsted tiebreaker
  - No fiber inference for "No preference"
  - Timeline only expands preferred weights for "Fast"

---

## 2. Update `src/data/quizQuestions.ts`

**Add new question 4** (Yarn Thickness Preference) — inserted between Technique and Timeline:

```text
id: 'thickness-pref'
question: "What yarn thickness do you prefer?"
subtitle: "This determines the weight of yarn we'll recommend"
displayStyle: 'list'
Options:
  - thin: "Thin — delicate, detailed stitches"
  - medium: "Medium — versatile, most common"
  - thick: "Thick — quick projects, cozy"
  - super-thick: "Super thick — fastest, chunky"
```

**Modify Priorities** (question 5, now question 6):
- Replace `texture` / "Interesting texture (sparkle, tweed)" with `variegated` / "Variegated colors"

**Modify Wear/Use** (question 6, now question 7):
- Remove the "Structure" option entirely

**Modify Fiber Preferences** (question 7, now question 8):
- Remove the "Cotton" (100% cotton) option

Total questions: 7 becomes 8.

---

## 3. Update `src/lib/recommendationEngine.ts`

**QuizAnswers interface** — add `'thickness-pref'?: string`:

```text
export interface QuizAnswers {
  'skill-level'?: string;
  'project-type'?: string;
  'technique'?: string;
  'thickness-pref'?: string;   // NEW
  'timeline'?: string;
  'priorities'?: string[];
  'wear-use'?: string;
  'fiber-preferences'?: string;
}
```

**Add `mapThicknessPref()` function:**

```text
thin -> Thin
medium -> Medium
thick -> Thick
super-thick -> Super Thick
```

**Update `mapPriorities()`:**
- Replace `'texture': 'Interesting texture'` with `'variegated': 'Variegated colors'`

**Update `mapWearUse()`:**
- Remove `'structure': 'Structure'` mapping

**Update `mapFiberPref()`:**
- Remove `'cotton': 'Cotton'` mapping

**Update `generateRecommendations()`:**
- Pass `thicknessPref: mapThicknessPref(answers['thickness-pref'])` in the quizAnswers object

**Update `generateMatchReason()`:**
- Remove "Structure" wear/use reason
- Replace "Interesting texture" priority reason with variegated colors reason
- Add Polyester fiber reason (for Parfait Chunky etc.)
- Reference `thicknessPref` instead of only timeline for weight-based reasons

---

## 4. No changes needed

- `src/pages/Index.tsx` — already dynamic, reads from `quizQuestions` array
- `src/data/kits.ts` — unchanged per brief
- `src/data/patterns.ts` — unchanged per brief
- Quiz UI components — unchanged

---

## Technical Details

| File | Action |
|------|--------|
| `src/data/yarns.ts` | Replace entirely with `yarns_v2_1.ts` content |
| `src/data/quizQuestions.ts` | Insert thickness question, swap texture for variegated, remove structure, remove cotton |
| `src/lib/recommendationEngine.ts` | Add thickness-pref field + mapping, update priority/wear-use/fiber mappings, update match reasons |

