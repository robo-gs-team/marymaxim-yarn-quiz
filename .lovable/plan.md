# Yarn Quiz Implementation Plan

## ✅ Status: Completed

Implementation completed on 2026-01-28.

---

## Quiz Flow (7 Questions)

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

## Data Files

| File | Content |
|------|---------|
| `src/data/yarns.ts` | 24 yarns + `getRecommendedYarns()` function |
| `src/data/kits.ts` | 847 kits + `getMatchingKits()` function |
| `src/data/patterns.ts` | 5,561 patterns + `getMatchingPatterns()` function |

---

## Matching Logic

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
