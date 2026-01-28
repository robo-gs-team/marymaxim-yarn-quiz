

## Overview

The current quiz has **two root problems** and you've chosen clear approaches for each. Here's what's happening and the fix:

---

## Problem 1: Broken Product Links (404 errors)

### What Happened
The database file (`src/data/yarnQuizDatabase.ts`) has yarn entries with `handle` values that don't match the actual product URLs on marymaxim.com. Many handles in the file you uploaded (`tmp/lovable_yarn_quiz_db.json`) were actually **kit handles** (like `makers-meow-bag`) rather than yarn product handles (like `mary-maxim-titan-bulky-yarn`).

I manually fixed Titan's handle to `mary-maxim-titan-bulky-yarn`, but several other yarns still have issues:

| Yarn | Current Handle | Issue |
|------|----------------|-------|
| Marvelous Chunky | `mary-maxim-marvelous-chunky-yarn-ca` | `-ca` suffix (Canada) |
| Aspen | `mary-maxim-aspen-ca` | `-ca` suffix |
| Natural Alpaca Tweed | `mary-maxim-natural-alpaca-tweed-ca` | `-ca` suffix |
| Baby Blankie | `mary-maxim-baby-blankie-yarn-ca` | `-ca` suffix |
| Woodlands | `mary-maxim-woodlands-yarn-ca` | `-ca` suffix |
| Prism | `mary-maxim-prism-yarn-ca` | `-ca` suffix |
| Sugar Baby Stripes | `mary-maxim-sugar-baby-stripes-yarn-ca` | `-ca` suffix |
| Twisted | `mary-maxim-twisted-yarn-sassy` | Color-specific suffix |
| Ultra Mellowspun | `mary-maxim-ultra-mellowspun-yarn-13748` | SKU suffix |
| Anti-Pill Stripes | `mary-maxim-anti-pill-stripes` | Missing `-yarn` suffix |

### The Fix
Based on your preference for **Auto .com/.ca**, we'll:
1. Update `getProductUrl()` to detect `-ca` handles and route to `marymaxim.ca` instead of `marymaxim.com`
2. Verify each handle against the live site using an automatic link checker (see below)
3. Fix any remaining broken handles

---

## Problem 2: Why You Keep Getting Titan

### Current Scoring Logic
The recommendation engine scores yarns like this:

```
Weight match:     +25 points
Fiber match:      +20 points (or -50 if wrong fiber)
Beginner bonus:   +15 points (for acrylic)
Priority boosts:  +10 points each
Wear/use match:   +10-15 points
Recipient match:  +15 points
Color count:      +5 points (if 5+ colors)
Has image:        +3 points
```

### Why Titan Wins Often
Titan is a Weight 5 (Bulky) Acrylic yarn. It scores high when you select:
- **Blanket or Home project** (prefers weights 4, 5, 6)
- **Quick timeline** (prefers weights 5, 6)
- **Beginner skill** (+15 for acrylic)
- **Durability priority** (+12 for acrylic)
- **Easy care priority** (+10 for acrylic)
- **Budget priority** (+10 for acrylic)
- **Warmth priority** (+10 for bulky weights)

Since most common paths favor bulky acrylic, Titan often wins. There are also limited Weight 5 alternatives in the database (Titan, Home, Marvelous Chunky, Purely Soft, Twisted, Aspen), so Titan gets matched frequently.

---

## Problem 3: Kits/Patterns Not Matching the Yarn

You selected **Strict matching**, meaning only kits/patterns that explicitly use the recommended yarn should appear. Currently, the engine uses a scoring system that can show items using different yarns if they match the project type.

### The Fix
Change the kit/pattern matching to **hard-filter** by `yarn_range` first, then sort by score. If fewer than 6 items match, we'll show fewer items rather than unrelated ones.

---

## Implementation Plan

### Phase 1: Fix Link Generation

**File: `src/data/yarnQuizDatabase.ts`**

Update the `getProductUrl` function to auto-detect `.ca` handles:

```typescript
export function getProductUrl(handle: string): string {
  // Auto-detect Canada-specific handles
  if (handle.endsWith('-ca') || handle.includes('-ca-') || handle.includes('-yarn-ca')) {
    return `https://www.marymaxim.ca/products/${handle}`;
  }
  return `https://www.marymaxim.com/products/${handle}`;
}
```

### Phase 2: Build Automatic Link Checker

Create a new admin page accessible at `/link-audit` that:
1. Iterates through all `YARN_RANGES`, `KITS`, and `PATTERNS`
2. Uses Firecrawl to check if each product URL returns a valid page
3. Displays a table showing: Product Name, Handle, URL, Status (OK/404/Error)
4. Allows exporting broken links as a list

**New files:**
- `src/pages/LinkAudit.tsx` - The audit page UI
- `src/lib/api/firecrawl.ts` - Firecrawl API wrapper
- `supabase/functions/firecrawl-scrape/index.ts` - Edge function for scraping

This requires enabling the **Firecrawl connector** in project settings.

### Phase 3: Fix Kit/Pattern Matching (Strict Mode)

**File: `src/lib/recommendationEngine.ts`**

Change `getMatchingKits()` and `getMatchingPatterns()` to:
1. First, filter to only items where `yarn_range` matches the recommended yarn's `name`
2. Then apply the existing scoring for technique, skill level, project type
3. Return up to 6 items (may be fewer if not enough strict matches)

```typescript
function getMatchingKits(answers: QuizAnswers, yarnName?: string): Kit[] {
  // Strict filter: only kits that use this specific yarn
  let results = yarnName 
    ? KITS.filter(kit => kit.yarn_range?.toLowerCase() === yarnName.toLowerCase())
    : [...KITS];
  
  // Then score and sort within filtered results
  const scoredKits = results.map(kit => {
    let score = 0;
    // ... existing scoring logic for technique, skill, project type
    return { kit, score };
  });
  
  scoredKits.sort((a, b) => b.score - a.score);
  return scoredKits.slice(0, 6).map(s => s.kit);
}
```

### Phase 4: Verify All Yarn Handles

Using the link checker, audit all 35 yarn handles and fix any that 404. Expected fixes:
- Remove `-ca` suffix where the US version exists
- Add proper `-yarn` suffix where missing
- Replace color-specific suffixes with generic handles

---

## Current Database Structure Summary

| Type | Count | Key Fields |
|------|-------|------------|
| **YARN_RANGES** | 35 | id, name, fiber_category, weight_num, handle, price |
| **KITS** | 847 | title, skill_level, craft_type, project_type, yarn_range, handle |
| **PATTERNS** | 5,561 | title, skill_level, craft_type, project_type, yarn_range, handle |

**Matching Flow:**
1. Quiz answers score all 35 yarns based on weight, fiber, skill, priorities
2. Top yarn becomes primary recommendation
3. Kits/patterns filtered to those using that yarn, then scored by technique/skill/project

---

## Files to Create/Modify

| File | Action |
|------|--------|
| `src/data/yarnQuizDatabase.ts` | Update `getProductUrl()`, fix known broken handles |
| `src/lib/recommendationEngine.ts` | Change to strict yarn filtering for kits/patterns |
| `src/pages/LinkAudit.tsx` | New admin page for link validation |
| `src/lib/api/firecrawl.ts` | New Firecrawl API wrapper |
| `supabase/functions/firecrawl-scrape/index.ts` | New edge function |
| `src/App.tsx` | Add route for `/link-audit` |

