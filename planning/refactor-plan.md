# Duplication and Reuse Improvement Plan

## Problem

The app has several repeated presentation patterns and route/state patterns, but reuse is uneven. A small set of shared components and typed data helpers should reduce template repetition, remove dead or placeholder code, and make new study and nutrition topics easier to add.

## Proposed approach

1. Add a reusable expandable content component.
   - Extract repeated `v-expansion-panels` / `v-expansion-panel` markup used by digestion, diabetes, carbohydrates, and nutritional assessment.
   - Accept a typed list of `{ title, component? | content? }` items and render a consistent title/text layout.
   - Preserve the existing slot or component-based content model so complex sections can continue to use Vue components.

2. Consolidate repeated card groups.
   - Add reusable card primitives for titled description cards and section/card grids.
   - Prefer the existing `AppCard` for nested content cards and introduce a general `ContentCardGrid` only if it removes meaningful repeated code in digestive tract, digestive enzymes, and macronutrient screens.
   - Use a study/tool set card component for flashcard and quiz listings, with configurable route, subtitle, action, and variant.

3. Normalize study-tool navigation and state.
   - Replace manual `navigate(link)` plus `navigateTo(...)` functions with route objects or direct `to` bindings.
   - Extract shared previous/next/boundary behavior from the flashcard and quiz detail pages where it remains readable.
   - Keep flashcard flip state local and quiz answer state local; share only truly reusable mechanics.

4. Centralize typed study content registries.
   - Replace switch-based `getFlashcards` and `getQuestions` dispatch with typed lookup maps.
   - Export stable content types and registry helpers, with an explicit empty/unknown-set result.
   - Ensure route parameter validation remains at the page boundary.

5. Clean directly coupled duplication and dead code.
   - Remove or replace the placeholder implementation in `basic-table.vue`; either build a real typed table or remove it if unused.
   - Remove commented-out data-table implementations and unused placeholder `style` blocks only in files touched by the reuse work.
   - Fill or remove empty flashcard entries and TODOs only when the content is already known; do not invent study content.

6. Improve navigation reuse.
   - Convert repeated dashboard/metabolism/study-card data into shared data types and reusable link-card components.
   - Keep layout-specific styling at the page or component boundary rather than duplicating card markup.

## Validation

- Run focused lint/type/build checks for modified Vue and TypeScript files.
- Run the existing full lint and build scripts when the scoped changes are complete.
- Verify representative routes for digestion, diabetes, flashcards, quizzes, dashboard, and navigation.

## Implementation

4. Create a registry object whose keys are the study-set IDs and whose values are typed arrays. satisfies checks each value while preserving the literal keys, so TypeScript can derive a union of valid IDs:

<!-- eslint-skip -->

```js
const flashcardSets = {
  protein,
  lipids,
  digestion,
  "the-cell": theCell,
  diabetes,
} satisfies Record<string, Flashcard[]>;

export type FlashcardSetId = keyof typeof flashcardSets;

function isFlashcardSetId(id: string): id is FlashcardSetId {
  return Object.hasOwn(flashcardSets, id);
}

export function getFlashcards(id: string): Flashcard[] | undefined {
  return isFlashcardSetId(id) ? flashcardSets[id] : undefined;
}
```

The quiz registry would follow the same pattern. Since route params are still plain strings, the guard checks them at runtime; the detail pages then handle undefined explicitly rather than assuming a set exists. I’ve scoped the plan to this change in plan.md.
