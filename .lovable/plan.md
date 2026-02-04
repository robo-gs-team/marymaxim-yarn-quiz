

## Overview

This update implements Mitch's product feedback with 4 major changes: a new 33-yarn database, priority-based scoring for yarn recommendations, and updated kit/pattern matching that considers the recommended yarn.

**Important:** The yarn recommendation logic has many interacting rules. **Copy the `yarns_2.ts` file verbatim** rather than reimplementing from this plan.

---

## What's Changing

| Area | Before | After |
|------|--------|-------|
| **Yarns** | 24 Mary Maxim yarns | 33 yarns (MM + non-MM brands), weights 1-7 |
| **Yarn Selection** | Simple fiber/weight filtering | Priority-based scoring (P1-P4 ranks + bonuses) |
| **Kit Matching** | `(craftType, skillLevel, projectType)` | `(projectType, recommendedYarn, craftType, skillLevel)` |
| **Pattern Matching** | `(craftType, skillLevel, projectType)` | `(projectType, recommendedYarn, craftType, skillLevel)` |
| **Fiber Options** | Cotton Blend only | Cotton AND Cotton Blend (separate options) |

---

## New Yarn Database Highlights

**Weight categories expanded to 1-7:**
- Weight 6 (Super Bulky): 4 yarns
- Weight 7 (Jumbo): Bernat Blanket Extra Thick

**New fields on each yarn:**
- `priority` (1-4): Mitch's ranking. 1 = top pick, 4 = niche only
- `tags[]`: Use-case markers like "baby", "socks", "home-only", "soft", "premium", "anti-pilling", "variegated", "value", "cotton"

**Brands added:** Patons, Premier, Bernat, Caron, Red Heart, Lily

**Special restriction:** "Home" yarn (priority 4, tagged `home-only`) is NEVER shown unless the user selected "Home" as their project type

---

## Yarn Recommendation Scoring (CRITICAL DETAILS)

### Timeline → Weight Mapping

| Timeline | Preferred Weights |
|----------|-------------------|
| Fast (or "Quick to finish" priority) | 5, 6, 7 |
| Medium | 3, 4 |
| Slow | 1, 2, 3, 4 ← includes worsted for large projects |

### Wear/Use Overrides on Weight

| Wear/Use Selection | Overrides to Weights |
|--------------------|----------------------|
| Nice drape | 2, 3, 4 |
| Structure | 4, 5 |

### Scoring Formula

```text
Score = Weight match                    (+30)
      + Priority rank                   (P1=+20, P2=+14, P3=+8, P4=+2)
      + Project-type bonuses            (+15 for baby/socks/home tags)
      + Priority bonuses                (+5-10 for soft/premium/budget/texture)
      + Wear/use bonuses                (+8-10 for breathability/durability)
      + Worsted tiebreaker              (+3) ← when both DK(3) and Worsted(4) in range
```

### Worsted Tiebreaker (Critical)

When both DK (weight 3) and Worsted (weight 4) are in the preferred weights, Worsted gets **+3 bonus points**. This ensures Starlette (worsted, P1) beats Mellowspun DK (DK, P1) in generic scenarios per Mitch's note that Starlette is "#1 option for most cases."

### Fiber Inference (When "No preference" selected)

| User Selection | Inferred Fibers |
|----------------|-----------------|
| "Super soft against skin" priority | Acrylic, Alpaca Blend, Polyester |
| "Easy care (machine wash & dry)" priority | Acrylic, Polyester |
| "Warmth and coziness" priority | Wool Blend, Alpaca Blend, Acrylic |
| "Budget-friendly" priority | Acrylic |
| "Premium or luxury feel" priority | Wool Blend, Alpaca Blend |
| "Durability" wear/use | Acrylic |
| "Breathability" wear/use | Cotton, Cotton Blend |

### Project-Type Boosts

| Project Type | Boosted Yarns (+15) |
|--------------|---------------------|
| Baby | Yarns tagged "baby" (Twinkle, Baby's Best, Baby Value, Parfait Chunky, Bernat Softee Baby Cotton) |
| Socks/Slippers | Yarns tagged "socks" (Patons Kroy, Premier Fruits) |
| Home | Yarns tagged "home", "home-only", "cotton", or "dishcloths" |

### Priority-Based Bonuses

| Priority Selection | Bonus |
|--------------------|-------|
| "Super soft against skin" + yarn has "soft" tag | +8 |
| "Budget-friendly" | +15 minus yarn price (cheaper = more points) |
| "Premium or luxury feel" + yarn has "premium" tag | +10 |
| "Interesting texture" + yarn has "variegated" tag | +8 |
| "Easy care" + Acrylic or Polyester fiber | +5 |

### Wear/Use Bonuses

| Wear/Use Selection | Bonus |
|--------------------|-------|
| "Breathability" + cotton tag or Cotton/Cotton Blend fiber | +10 |
| "Durability" + "anti-pilling" tag | +8 |

---

## Kit Matching Logic

### New Function Signature

```typescript
// Before
getMatchingKits(craftType, skillLevel, projectType)

// After
getMatchingKits(projectType, recommendedYarn, craftType, skillLevel)
```

### Matching Priority Order

1. **Project type** — strict filter (most important)
2. **Yarn range** — exact match to recommended yarn's name (+20 pts)
3. **Yarn weight** — same weight as recommended yarn (+10 pts)
4. **Craft type** — match or "Both" (+5 pts)
5. **Skill level** — at or below user's level (+3 pts)

### Fallback Behavior

Results are tiered: yarn range matches first, then weight matches, then any project-type match. If there are only 2 kits in "Starlette" sweaters, the remaining slots fill with other worsted-weight sweater kits.

---

## Pattern Matching Logic

### New Function Signature

```typescript
// Before
getMatchingPatterns(craftType, skillLevel, projectType)

// After
getMatchingPatterns(projectType, recommendedYarn, craftType, skillLevel)
```

### Matching Priority Order

1. **Project type** — strict filter (most important)
2. **Yarn weight** — primary criterion (+15 pts) — many patterns lack yarn range
3. **Yarn range** — bonus when available (+10 pts)
4. **Craft type** — match or "Both" (+5 pts)
5. **Skill level** — at or below user's level (+3 pts)

### Handling null yarn ranges

Patterns with `yarn_range: null` get **+5 baseline score** (weight-agnostic) so they're not excluded but rank below weight-matched patterns.

---

## YARN_RANGE_WEIGHT_MAP (Critical)

This lookup table must include **all 33 current yarns AND 23 legacy/removed ranges** still referenced by existing kit/pattern data. Without the legacy entries, weight-based matching silently fails for those products.

**Current yarns (33):**
Twinkle, Patons Kroy Sock, Premier Fruits Sock, Baby's Best, Prism, Mellowspun DK, Premier Anti-Pilling Everyday DK, Bernat Softee Baby Cotton, Starlette, Natural Alpaca Tweed, Maximum Value, Bag-O-Day Tonal Hues, Starlette Sparkle, Baby Value, Lily Sugar'n Cream, Premier Home Cotton, Caron Simply Soft, Red Heart Super Saver, Premier Basix Worsted, Premier Anti-Pilling Everyday Worsted, Premier Spun Colors, Bernat Handicrafter Cotton, Best Value, Titan, Marvelous Chunky, Premier Basix Chunky, Home, Premier Colorfusion Chunky, Premier Parfait Chunky, Premier Everyday Bulky, Premier Parfait Plush, Bernat Softee Chunky, Bernat Blanket Extra Thick

**Legacy ranges (23):**
Anti-Pill Worsted, Anti-Pilling Worsted, Living, Lullaby, Sunrise, Glimmer, Northern Heathers, Aspen, Festive Feet, Starlette Ragg, Starlette Chunky, Aran Irish Tweed, Aran Irish Twist, Woodlands, Sugar Baby Stripes, Baby Blankie, Bon Bon Classic, Caron Simply Soft Party, Lily Sugar'N Cream (case variant), Merino Sock, Silk Merino Sock, Patons Canadiana_The New Generation, Perfectly Paired Duo

**Copy the full `YARN_RANGE_WEIGHT_MAP` from `yarns_2.ts` verbatim.**

---

## File Changes

| File | Action | Details |
|------|--------|---------|
| `src/data/yarns.ts` | **Replace entirely** | Copy `yarns_2.ts` verbatim (33 yarns + scoring logic + weight map) |
| `src/data/kits.ts` | **Update function** | Replace `getMatchingKits()` with `kits_matching.ts` version, add imports |
| `src/data/patterns.ts` | **Update function** | Replace `getMatchingPatterns()` with `patterns_matching.ts` version, add imports |
| `src/data/quizQuestions.ts` | **Add Cotton option** | Add "Cotton" option (NOT Polyester) |
| `src/lib/recommendationEngine.ts` | **Update calls** | Pass `recommendedYarn` to kit/pattern functions, add Cotton mapping |

---

## Technical Details

### Quiz Question Update (Fiber Preferences)

Add "Cotton" as a separate option between Wool Blend and Cotton Blend:

```typescript
{ 
  id: 'cotton', 
  label: "Cotton", 
  description: "100% cotton, ideal for home and dishcloths" 
},
```

**Do NOT add Polyester** — Mitch explicitly excluded it as a selectable fiber. Polyester yarns (Premier Parfait Chunky, Parfait Plush, Bernat Blanket Extra Thick) surface through timeline/tag matching only.

### Recommendation Engine Update

```typescript
// Get yarns first
const recommendedYarns = getRecommendedYarns(quizAnswers);
const primary = recommendedYarns[0];

// Pass primary yarn to kits/patterns (NEW SIGNATURES)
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
```

### Fiber Mapping Update

```typescript
function mapFiberPref(answer?: string): string {
  const map: Record<string, string> = {
    'acrylic': 'Acrylic',
    'wool-blend': 'Wool Blend',
    'cotton': 'Cotton',           // NEW
    'cotton-blend': 'Cotton Blend',
    'alpaca-blend': 'Alpaca Blend',
    'no-preference': 'No preference',
  };
  return map[answer || ''] || 'No preference';
}
```

---

## Expected Behavior After Update

1. **33 yarns available** across 7 weight categories
2. **Priority-based ranking** ensures Mitch's top picks surface first
3. **Worsted tiebreaker** ensures Starlette beats Mellowspun in generic scenarios
4. **Slow timeline includes worsted** (weights 1-4) for large projects
5. **Wear/use overrides weight** (drape → 2-4, structure → 4-5)
6. **Project-type restrictions work** — "Home" yarn only for Home projects
7. **Baby/Socks/Home projects** boost relevant specialty yarns
8. **Fiber inference** works when "No preference" is selected
9. **Kits match by yarn range first**, then weight, ensuring relevant kits
10. **Patterns match by weight first** (since many lack yarn range data)
11. **Legacy yarn ranges** in weight map ensure old kits/patterns still match
12. **Cotton fiber option** matches both pure Cotton and Cotton Blend yarns
13. **No Polyester option** — those yarns surface via timeline/tags only

