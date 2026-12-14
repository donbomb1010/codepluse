import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch3Css3Course: FullCourseReplacement = {
  modules: buildRichCourseModules('CSS', 'css', [
    {
      id: 'css-m1-foundations',
      title: 'Module 1: Selectors, Cascade, Specificity & The Box Model',
      description: 'CSS syntax, specificity/cascade layers (@layer), colors & modern units, Box Model border-box, margin collapse, borders & shadows.',
      topics: [
        {
          id: 'css-syntax-selectors',
          title: 'CSS Syntax, Combinators, Attribute Selectors & :is()/:where()',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          subtopics: ['Type, class, attribute selectors ([data-state="open"])', 'Combinators (descendant, >, +, ~)', 'Grouping with :is() vs 0-specificity :where()', 'Zero-ID selector discipline'],
          shortSummary: 'Target DOM elements precisely using classes, attribute hooks (`[data-*]`), sibling combinators (`+` / `>`), and modern zero-specificity `:where()` groupings.',
          whyImportant: 'Writing `.nav ul li a span` creates brittle selector chains coupled tightly to HTML nesting—shallow classes + `:where()` stay maintainable!',
          realWorldUse: 'Design system component variants, active tab states (`[aria-selected="true"]`), and reset stylesheets.',
          explanation: [
            '**Combinators**: `A > B` matches direct children only; `A + B` matches the immediately following sibling; `A ~ B` matches any later sibling.',
            '**:is(h1, h2, h3)** adopts the *highest* specificity in its list, whereas **:where(h1, h2, h3)** keeps **0 specificity**, making base resets effortlessly overridable!'
          ],
          howItWorks: 'Browsers match CSS selectors **right-to-left** from the subject key selector backward up the DOM tree.',
          syntax: '.card > p + p { margin-top: 8px; }\n:where(h1, h2) { margin: 0; }',
          keyRules: ['Keep selectors shallow (1–2 classes) rather than long descendant chains.', 'Use `:where(...)` in base resets so utilities override cleanly with zero specificity fights.', 'Style JS state cleanly via `[data-state="open"]` / `[aria-expanded="true"]`.'],
          commonMistakes: ['Writing overly nested `.page .sidebar div ul li a` selectors that break when wrapping HTML moves.', 'Confusing `A + B` (adjacent sibling) with `A > B` (direct child).'],
          terminology: [{ term: ':where()', definition: 'Functional pseudo-class grouping selectors with zero added specificity `(0, 0, 0)`.' }],
          code: '.card {\n  background: #ffffff;\n  border: 1px solid #bae6fd;\n  border-radius: 14px;\n  padding: 16px;\n  margin: 16px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.card > div + .badge {\n  background: #0284c7;\n  color: #ffffff;\n  padding: 5px 12px;\n  border-radius: 999px;\n  font-size: 12px;\n}',
          expectedOutput: 'Combinator-styled card and badge rendered',
          lineByLine: [
            { line: '.card > div + .badge', explanation: 'Targets `.badge` directly following `div` inside `.card`.' }
          ],
          exercise: {
            title: 'Card Badge Sibling Styling',
            question: 'Style `.card` with `#ffffff` background + `14px` padding and `.card > div + .badge` with `#0369a1` background and `#ffffff` color.',
            requirements: ['Use child > and adjacent sibling + combinators'],
            starterCode: '.card { background: #ffffff; padding: 14px; display: flex; justify-content: space-between; }\n/* Add .card > div + .badge rule */\n',
            hint: '.card > div + .badge { background: #0369a1; color: #ffffff; padding: 4px 10px; border-radius: 999px; }',
            testCases: [{ input: '(none)', expectedOutput: 'Sibling badge CSS rendered' }],
            solutionCode: '.card { background: #ffffff; padding: 14px; display: flex; justify-content: space-between; }\n.card > div + .badge { background: #0369a1; color: #ffffff; padding: 4px 10px; border-radius: 999px; }',
            solutionExplanation: 'Combines direct-child `>` and adjacent sibling `+` cleanly.'
          },
          mcqs: [
            { q: 'What specificity does `:where(#hero, .card, p)` contribute?', opts: ['(1,0,0) from `#hero`', '`(0, 0, 0)`—`:where()` ALWAYS evaluates to zero specificity regardless of arguments!', '(0,1,0)', '(0,0,1)'], ans: 1, exp: 'Unlike `:is()` which takes the highest argument specificity, `:where()` stays 0.' },
            { q: 'Which direction do browser engines evaluate CSS selectors like `.nav > ul li a`?', opts: ['Left to right', 'Right-to-left (`a` first, then ancestor checks)', 'Alphabetical', 'Random'], ans: 1, exp: 'Avoid universal trailing `*` keys inside deep descendant selectors.' },
            { q: 'What does `h2 + p` select?', opts: ['Every `<p>` inside `<h2>`', 'Only the `<p>` element that IMMEDIATELY follows `<h2>` as its next sibling', 'All `<p>` anywhere after `<h2>`', 'Parent `<h2>`'], ans: 1, exp: '`+` is adjacent sibling (`~` matches all subsequent siblings).' },
            { q: 'Why style active tab panels with `[aria-selected="true"]` instead of adding redundant `.is-selected` classes?', opts: ['Saves 1KB JS', 'Single source of truth tying visual styling directly to real accessible ARIA state!', 'Faster repaint', 'Only works React'], ans: 1, exp: 'Guarantees visual state and screen-reader state can never drift out of sync.' },
            { q: 'Why does `:is(.btn, #broken)` raise specificity even when matching `.btn`?', opts: ['CSS bug', '`:is()` adopts the specificity of its MOST specific selector in the list (`#broken`)', 'Applies to `:where` too', 'Zeroes specificity'], ans: 1, exp: 'Keep `:is()` selector arguments at uniform weight.' }
          ]
        },
        {
          id: 'css-specificity-cascade',
          title: 'Cascade Order, Specificity Scoring & `@layer` Architecture',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Specificity tuple (ID, Class/Attr/Pseudo, Element)', 'Inline style= vs !important traps', '@layer base, components, utilities cascade control', 'Source order tie-breaker'],
          shortSummary: 'Resolve CSS rule collisions predictably using specificity tuples `(ID, Class, Type)`, avoid `!important` wars completely, and control framework overrides with `@layer`.',
          whyImportant: 'Understanding `(ID, Class, Element)` and `@layer` eliminates the #1 CSS headache: styles mysteriously ignored until developers spam `!important` everywhere!',
          realWorldUse: 'Tailwind v4 `@layer`, component libraries overriding resets, and design system governance.',
          explanation: [
            '**Specificity Score `(A, B, C)`**: `A` = `#id` selectors, `B` = `.class`, `[attr]`, `:pseudo-class`, `C` = `div`, `::pseudo-element`. Remember `0, 1, 0` (1 class) ALWAYS beats `0, 0, 99` (99 tag names)!',
            '**`@layer`** (Baseline across all modern browsers): layers listed earlier (`@layer base, utilities;`) lose cleanly to later layers (`utilities`) EVEN IF `base` has higher selector specificity! Never fight `!important` wars.'
          ],
          howItWorks: 'Cascade resolves Origin -> `@layer` order -> Specificity -> Source Order (`!important` reverses layer order!).',
          syntax: '@layer base, components, utilities;\n@layer components { .badge { background: #0284c7; } }',
          keyRules: ['Avoid `#id` selectors in CSS (stay at `(0, 1, 0)` classes).', 'Never solve CSS conflicts by adding `!important`—lower colliding specificity or organize `@layer`s!', 'Notice inside `@layer`, unlayered CSS ALWAYS beats layered CSS cleanly.'],
          commonMistakes: ['Writing `.btn.btn-primary.active !important` creating escalation spirals.', 'Assuming CSS *HTML class string order* (`class="b a"`) decides winner—ONLY *stylesheet source order* matters!'],
          terminology: [{ term: '@layer', definition: 'Cascade Layers rule establishing explicit priority buckets independent of inner selector specificity.' }],
          code: '@layer base, components;\n@layer base { .card .badge { background: #ef4444; color: #fff; padding: 6px 12px; border-radius: 999px; } }\n@layer components { .badge { background: #0284c7; } }\n.card { background: #fff; padding: 16px; margin: 16px; border: 1px solid #bae6fd; border-radius: 12px; display: flex; justify-content: space-between; align-items: center; }',
          expectedOutput: 'Blue @layer components badge beats red @layer base rule',
          lineByLine: [
            { line: '@layer base, components;', explanation: '`components` beats `base` even though `.card .badge` has higher (0,2,0) specificity than `.badge` (0,1,0)!' }
          ],
          exercise: {
            title: 'Cascade Layer Priority Fix',
            question: 'Declare `@layer base, theme;`, put `.badge { background: #94a3b8; }` inside `@layer base`, and `.badge { background: #059669; color: #fff; }` inside `@layer theme` cleanly.',
            requirements: ['Declare layer order @layer base, theme; before blocks'],
            starterCode: '/* Order layers base, theme so emerald wins */\n',
            hint: '@layer base, theme;\n@layer base { .badge { background: #94a3b8; } }\n@layer theme { .badge { background: #059669; color: #fff; padding: 4px 10px; border-radius: 999px; } }',
            testCases: [{ input: '(none)', expectedOutput: 'Cascade layer CSS rendered' }],
            solutionCode: '@layer base, theme;\n@layer base { .badge { background: #94a3b8; } }\n@layer theme { .badge { background: #059669; color: #fff; padding: 4px 10px; border-radius: 999px; } }',
            solutionExplanation: 'Later declared `@layer theme` cleanly overrides earlier `@layer base`.'
          },
          mcqs: [
            { q: 'Which wins between `<div class="b a">` in HTML when CSS defines `.a { color: red; }` AFTER `.b { color: blue; }`?', opts: ['Blue (`b` comes first in HTML)', 'Red (`.a` appears LATER in CSS stylesheet order; HTML `class="..."` order is irrelevant!)', 'Purple blend', 'Error'], ans: 1, exp: 'Stylesheet declaration order breaks ties, never HTML attribute string order.' },
            { q: 'Compare specificity `(0, 1, 0)` vs `(0, 0, 12)`: which wins?', opts: ['`(0, 0, 12)`', '`(0, 1, 0)`—1 single `.class` ALWAYS beats any number of tag selectors (`0, 0, 12`)!', 'Tie', 'Depends on OS'], ans: 1, exp: 'Specificity columns never overflow or carry between ID, Class, and Type.' },
            { q: 'Inside `@layer base, utilities;`, `.card #title` sits in `base` while `.text-sky` sits in `utilities`. Which applies?', opts: ['`base` wins (#id beats class)', '`utilities` wins because declared layer order takes precedence BEFORE inner specificity!', 'Throws error', 'Alphabetical'], ans: 1, exp: '`@layer` order resolves cleanly before specificity comparison.' },
            { q: 'Where does UNLAYERED top-level CSS rank relative to `@layer theme { ... }`?', opts: ['Unlayered loses', 'Unlayered normal CSS ALWAYS beats normal styles inside `@layer`!', 'Equal priority', 'Needs important'], ans: 1, exp: 'Great for progressive migration onto legacy stylesheets.' },
            { q: 'How many `#id` columns equal one `style="color: red"` inline style attribute?', opts: ['1 ID', 'Inline `style=""` beats EVERY stylesheet selector (`1,0,0,0` column) unless overridden by `!important`!', '2 classes', 'Equal to `:is()`'], ans: 1, exp: 'Keep styling in stylesheets rather than inline `style=""` whenever possible.' }
          ]
        },
        {
          id: 'css-box-model',
          title: 'The Box Model, `box-sizing: border-box` & Margin Collapse',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['content + padding + border + margin', 'Global border-box reset', 'Vertical margin collapse behavior (and why Flex/Grid stops it!)', 'outline vs border (outline takes 0 layout space!)'],
          shortSummary: 'Prevent broken overflowing widths with universal **`box-sizing: border-box`**, understand vertical margin collapse rules, and draw zero-shift focus highlights with `outline`.',
          whyImportant: 'Default `content-box` adds padding + border ON TOP of `width: 100%`, causing immediate horizontal scrollbars on mobile cards!',
          realWorldUse: 'Every modern CSS reset (`*, *::before, *::after { box-sizing: border-box; }`) and zero-jump hover borders.',
          explanation: [
            '**`box-sizing: border-box`** locks `width` and `height` cleanly to *border + padding + content* combined—so `width: 100%; padding: 16px; border: 2px;` NEVER overflows `100%`!',
            '**Margin Collapse**: adjacent vertical `margin-bottom: 16px` and `margin-top: 24px` in normal block flow collapse to `24px` (`max`, not `40px`!). Inside Flexbox or CSS Grid containers (`gap`!), margins NEVER collapse!'
          ],
          howItWorks: '`outline` paints outside the border box without altering Box Model geometry (zero layout shift on hover/focus!).',
          syntax: '*, *::before, *::after { box-sizing: border-box; }\n.card { width: 100%; padding: 16px; border: 2px solid #0284c7; }',
          keyRules: ['Include `*, *::before, *::after { box-sizing: border-box; }` in every CSS stylesheet.', 'Prefer `gap` on Flex/Grid parents instead of child margins to avoid margin collapse and stray edge margins.', 'Use `outline` (not `border` additions) for dynamic focus/hover rings to avoid 1px layout jitter!'],
          commonMistakes: ['Setting `width: 100%; padding: 20px;` under default `content-box`, overflowing containers by 40px!', 'Adding `border: 2px solid blue` only on `:focus` instead of reserving transparent border or using `outline`.'],
          terminology: [{ term: 'border-box', definition: 'Box sizing model including padding and border within the declared `width` and `height`.' }],
          code: '*, *::before, *::after { box-sizing: border-box; }\n.card {\n  width: calc(100% - 32px);\n  margin: 16px;\n  padding: 16px;\n  background: #ffffff;\n  border: 2px solid #38bdf8;\n  border-radius: 14px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.badge { background: #0284c7; color: #fff; padding: 5px 12px; border-radius: 999px; font-size: 12px; }',
          expectedOutput: 'Border-box sized card without horizontal overflow',
          lineByLine: [
            { line: 'box-sizing: border-box;', explanation: 'Keeps padding + 2px border contained cleanly inside calculated width.' }
          ],
          exercise: {
            title: 'Zero-Overflow Border-Box Card',
            question: 'Apply `*, *::before, *::after { box-sizing: border-box; }` and style `.card` with `width: 100%; padding: 16px; border: 2px solid #0284c7; background: #fff;`.',
            requirements: ['Include global border-box reset and bordered 100% card'],
            starterCode: '/* Add border-box reset and .card width:100% rules */\n',
            hint: '*, *::before, *::after { box-sizing: border-box; }\n.card { width: 100%; padding: 16px; border: 2px solid #0284c7; background: #fff; display: flex; justify-content: space-between; }',
            testCases: [{ input: '(none)', expectedOutput: 'Border-box card rendered cleanly' }],
            solutionCode: '*, *::before, *::after { box-sizing: border-box; }\n.card { width: 100%; padding: 16px; border: 2px solid #0284c7; background: #fff; display: flex; justify-content: space-between; }',
            solutionExplanation: 'Prevents `100% + padding + border` horizontal overflow.'
          },
          mcqs: [
            { q: 'Under default `box-sizing: content-box`, what total width does `width: 200px; padding: 15px; border: 5px solid;` render at?', opts: ['200px', '`240px` (`200 + 30 padding + 10 border`)', '220px', '160px'], ans: 1, exp: '`border-box` keeps the total rendered border box strictly `200px`.' },
            { q: 'When `<p style="margin-bottom: 20px">` sits directly above `<p style="margin-top: 30px">` in normal block flow, how large is the gap between them?', opts: ['50px', '`30px` (vertical block margins collapse to the larger margin!)', '20px', '10px'], ans: 1, exp: 'Adjacent vertical block margins collapse unless separated by padding/border/Flex/Grid.' },
            { q: 'Why does changing `border-width: 1px -> 2px` on `:hover` cause buttons to jump 2px whereas `outline` does not?', opts: ['Font reflows', '`border` modifies layout Box Model size; `outline` paints over surrounding space without taking layout geometry!', 'Browser cache', 'Opacity'], ans: 1, exp: 'Prefer `outline` or `box-shadow` for focus/hover borders without shifts.' },
            { q: 'Do margins collapse inside `display: flex` or `display: grid` containers?', opts: ['Yes vertically', 'No—Flex and Grid establish new formatting contexts where child margins never collapse!', 'Only horizontally', 'Only in Safari'], ans: 1, exp: 'Use clean `gap` inside Flex and Grid layouts.' },
            { q: 'Does `margin: auto` center vertically in normal `display: block` flow?', opts: ['Yes both axes', 'No, only horizontal centering (`margin-inline: auto`)—vertical centering requires Flex/Grid!', 'Only inline', 'Throws error'], ans: 1, exp: 'Vertical auto margins resolve to `0` in standard block layout (yet work cleanly inside Flex/Grid items!).' }
          ]
        },
        {
          id: 'css-units-colors-typography',
          title: 'Modern Units (`rem`, `dvh`, `ch`), Fluid `clamp()` & Colors (`oklch`)',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['rem vs em compounding traps', 'clamp(min, preferred, max) fluid typography', '100dvh mobile URL-bar fix over 100vh', 'Modern rgb(0 0 0 / 0.5) & oklch()'],
          shortSummary: 'Use `rem` (honoring browser font zoom!), prevent mobile URL-bar cutoff with `100dvh`, measure readable text width cleanly in `ch` (`max-width: 65ch`), and write fluid `clamp()` sizing with zero media queries.',
          whyImportant: 'Using `px` for body text ignores accessibility font preferences, while `100vh` gets clipped behind iOS Safari\'s bottom address bar!',
          realWorldUse: 'Accessible design systems (`rem` spacing/type), full-screen mobile sheets (`min-height: 100dvh`), and fluid headings (`clamp(1.25rem, 3vw, 2rem)`).',
          explanation: [
            '**`rem` vs `em`**: `1rem` always references root `<html>` font size cleanly (default `16px`), whereas `em` compounds inside nested elements (`1.2em` inside `1.2em` = `1.44x`!)—use `rem` for font sizes and spacing, `em` for button padding scaling with text!',
            '**`100dvh` (`svh`/`dvh`)**: mobile browsers change visible viewport height dynamically as address bars slide; `100dvh` tracks dynamic viewport height without bottom CTA clipping!'
          ],
          howItWorks: '`clamp(min, ideal, max)` picks `ideal` fluidly while clamping strictly between minimum mobile and maximum desktop bounds.',
          syntax: 'h1 { font-size: clamp(1.125rem, 2.5vw + 0.5rem, 1.75rem); }\n.sheet { min-height: 100dvh; }',
          keyRules: ['Set font sizes cleanly in `rem` (never `px`, which overrides browser font-size accessibility settings!).', 'Pair `vw` inside `clamp()` with a `rem` component (`1rem + 1vw`), NEVER pure `vw` alone (or Ctrl++ browser zoom stops resizing text—WCAG failure!!).', 'Keep prose readability optimal via `max-width: 65ch`.'],
          commonMistakes: ['Writing `font-size: 3vw` directly without `rem` inside `clamp()` (breaks browser text zoom!).', 'Setting `height: 100vh` on mobile login pages (clips buttons behind mobile Safari bottom bar!).'],
          terminology: [{ term: 'dvh (Dynamic Viewport Height)', definition: 'Viewport height unit dynamically adapting as mobile browser toolbars expand or collapse.' }],
          code: '.card {\n  margin: 16px;\n  padding: 1.1rem;\n  background: rgb(240 249 255 / 0.95);\n  border: 1px solid #7dd3fc;\n  border-radius: 14px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.badge { background: #0284c7; color: #fff; font-size: 0.75rem; padding: 0.35em 0.85em; border-radius: 999px; }',
          expectedOutput: 'Modern rem/em and space-separated rgb() card rendered',
          lineByLine: [
            { line: 'rgb(240 249 255 / 0.95)', explanation: 'Modern Color Level 4 space syntax with clean `/` alpha.' },
            { line: 'padding: 0.35em 0.85em;', explanation: 'Pill padding scales naturally relative to badge `font-size: 0.75rem`!' }
          ],
          exercise: {
            title: 'Fluid Card Typography & Pill Sizing',
            question: 'Style `.card` with `padding: 1rem; border-radius: 12px; background: #fff;` and `.badge` with `font-size: 0.8rem; padding: 0.3em 0.8em; background: #0369a1; color: #fff;`.',
            requirements: ['Use rem for card/font and em for pill padding'],
            starterCode: '.card { display: flex; justify-content: space-between; align-items: center; }\n/* Add rem card + em badge rules */\n',
            hint: '.card { display: flex; justify-content: space-between; align-items: center; padding: 1rem; border-radius: 12px; background: #fff; }\n.badge { font-size: 0.8rem; padding: 0.3em 0.8em; background: #0369a1; color: #fff; border-radius: 999px; }',
            testCases: [{ input: '(none)', expectedOutput: 'Relative rem/em units rendered' }],
            solutionCode: '.card { display: flex; justify-content: space-between; align-items: center; padding: 1rem; border-radius: 12px; background: #fff; }\n.badge { font-size: 0.8rem; padding: 0.3em 0.8em; background: #0369a1; color: #fff; border-radius: 999px; }',
            solutionExplanation: 'Separates global `rem` spacing cleanly from proportional `em` button/badge padding.'
          },
          mcqs: [
            { q: 'Why does `font-size: 3vw` alone fail WCAG accessibility zoom audits?', opts: ['Blurry text', 'Pure viewport `vw` ignores Ctrl+Plus browser font scaling—always blend `rem` inside `clamp(1rem, 1vw + 0.75rem, 1.5rem)`!', 'Not mobile safe', 'Slow repaint'], ans: 1, exp: 'Including `rem` ensures text still zooms 200% properly.' },
            { q: 'Why set `html { font-size: 16px }`? Or even better, leave root at 100% (`1rem = browser default`) instead of `62.5%`?', opts: ['No diff', 'Changing root `html { font-size: 62.5% }` shrinks third-party widgets/user-agent defaults unexpectedly unless everything overrides `rem`; keeping 100% (`16px` default) respects user OS accessibility sizes cleanly!', 'Chrome ignores %', 'Saves CSS'], ans: 1, exp: 'Keep root font-size respectful of user browser settings (`1rem`).' },
            { q: 'What problem does `min-height: 100dvh` solve on iOS/Android mobile browsers vs `100vh`?', opts: ['Horizontal scroll', '`100vh` uses large toolbar-hidden height causing bottom cut-off; `100dvh` tracks dynamic visible screen height!', 'Font zoom', 'Dark mode'], ans: 1, exp: '`svh`/`dvh` fix classic mobile 100vh overflow bugs.' },
            { q: 'When does nested `em` cause unexpected runaway font growth?', opts: ['Flat elements', 'Setting `ul { font-size: 0.9em }` or `1.2em` on nested lists compounds exponentially per level (`1.2^3`)—use `rem` for font sizes!', 'Inside Flexbox', 'On SVG'], ans: 1, exp: '`rem` always reads root `<html>` avoiding nested compounding.' },
            { q: 'What line-length CSS width gives optimal reading ergonomics (~60–70 characters per line)?', opts: ['`max-width: 100vw`', '`max-width: 65ch`', '`max-width: 10rem`', '`width: 400px`'], ans: 1, exp: '`ch` measures glyph `0` width nicely across fonts.' }
          ]
        },
        {
          id: 'css-logical-properties-overflow',
          title: 'Logical Properties (`margin-inline`, `inset`), Overflow & `text-wrap: balance`',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          subtopics: ['margin-inline / padding-block RTL readiness', 'overflow: clip vs overflow: hidden (preserves position: sticky!!)', 'text-wrap: balance & min-width: 0 Flex truncation', 'scrollbar-gutter: stable layout stability'],
          shortSummary: 'Write RTL-ready stylesheets with logical properties (`margin-inline`, `padding-block`), keep `position: sticky` working using **`overflow: clip`**, and balance headings with `text-wrap: balance`.',
          whyImportant: 'Putting `overflow: hidden` on a parent wrapper silently breaks every `position: sticky` navbar inside it (`overflow: clip` clips visually without creating a scroll container!!).',
          realWorldUse: 'Multilingual Arabic/Hebrew RTL apps, sticky table headers inside rounded cards, and tidy balanced hero headlines.',
          explanation: [
            '**Logical Properties**: `padding-inline` = left/right in horizontal scripts; `padding-block` = top/bottom; `inset-inline-start` = left (LTR) or right (RTL)! Also `margin-inline: auto` centers cleanly.',
            '**`overflow: clip`** clips overflowing background shapes/corners cleanly **without** creating a scroll container—meaning `position: sticky` descendants STILL stick properly!'
          ],
          howItWorks: 'Mapping physical `left/right` -> logical `inline-start/end` flips UI spacing automatically under `dir="rtl"`.',
          syntax: '.card { padding-block: 14px; padding-inline: 18px; overflow: clip; }\nh1 { text-wrap: balance; }',
          keyRules: ['Use `overflow: clip` when rounding card corners around sticky headers instead of `overflow: hidden`.', 'Use `margin-inline` / `padding-block` / `inset` for clean shorthand and RTL alignment.', 'Add `scrollbar-gutter: stable` on scroll areas so appearing scrollbars don’t shift layout horizontally.'],
          commonMistakes: ['Putting `overflow: hidden` on `<main>` or page wrappers, breaking `position: sticky` headers site-wide!', 'Writing `white-space: nowrap; overflow: hidden;` inside Flex items without `min-width: 0` (ellipsis breaks!).'],
          terminology: [{ term: 'overflow: clip', definition: 'Clips painted content cleanly at box edge WITHOUT forming a scroll container or disabling `position: sticky`.' }],
          code: '.card {\n  margin: 16px;\n  padding-block: 14px;\n  padding-inline: 16px;\n  background: #ffffff;\n  border: 1px solid #bae6fd;\n  border-radius: 14px;\n  overflow: clip;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.badge { background: #0369a1; color: #fff; padding-block: 4px; padding-inline: 10px; border-radius: 999px; font-size: 12px; }',
          expectedOutput: 'Logical properties and overflow: clip card rendered',
          lineByLine: [
            { line: 'padding-block: 14px; padding-inline: 16px;', explanation: 'Logical shorthand replaces 4 physical properties cleanly.' },
            { line: 'overflow: clip;', explanation: 'Clips child corners without breaking descendant `sticky` elements.' }
          ],
          exercise: {
            title: 'Logical Padding & Overflow-Clip Card',
            question: 'Style `.card` cleanly using `padding-block: 12px; padding-inline: 16px; overflow: clip; border-radius: 12px; background: #fff;`.',
            requirements: ['Use padding-block, padding-inline, and overflow: clip'],
            starterCode: '.card { display: flex; justify-content: space-between; }\n/* Add logical padding and overflow: clip */\n',
            hint: '.card { display: flex; justify-content: space-between; padding-block: 12px; padding-inline: 16px; overflow: clip; border-radius: 12px; background: #fff; }',
            testCases: [{ input: '(none)', expectedOutput: 'Logical card rendered' }],
            solutionCode: '.card { display: flex; justify-content: space-between; padding-block: 12px; padding-inline: 16px; overflow: clip; border-radius: 12px; background: #fff; }',
            solutionExplanation: 'Uses clean logical axis spacing and non-scrolling `clip` overflow.'
          },
          mcqs: [
            { q: 'Why does `position: sticky` stop sticking when an ancestor sets `overflow: hidden` (and what modern value fixes it)?', opts: ['Z-index reset', '`overflow: hidden` creates a scroll container trapping `sticky`; switch to `overflow: clip`!', 'Needs height', 'Only vertical fails'], ans: 1, exp: '`overflow: clip` masks visually without scrolling semantics.' },
            { q: 'What physical edges does `padding-inline: 20px` apply to in English (`dir="ltr"`)?', opts: ['Top & bottom', 'Left & right (`inline` text axis)', 'Top only', 'All 4 sides'], ans: 1, exp: '`inline` aligns with text flow; `block` aligns with vertical stack.' },
            { q: 'What shorthand replaces `top: 0; right: 0; bottom: 0; left: 0;` cleanly in modern CSS?', opts: ['`margin: 0`', '`inset: 0;`', '`bounds: 0;`', '`anchor: all;`'], ans: 1, exp: '`inset: 0;` positions all 4 logical edges identically cleanly.' },
            { q: 'What does `text-wrap: balance` improve on multi-line hero headings?', opts: ['Auto hyphens', 'Equalizes line lengths visually across wrapped lines so the last word doesn’t dangle alone ("orphan")!', 'Shrinks font', 'Forces nowrap'], ans: 1, exp: 'Best for short headings (~<= 6 lines); use `text-wrap: pretty` on body copy.' },
            { q: 'Why add `scrollbar-gutter: stable;` onto modal/scroll containers?', opts: ['Hides scrollbar', 'Reserves scrollbar gutter upfront so layout doesn’t jump ~15px sideways when content grows/opens!', 'Changes thumb color', 'Smooth scroll'], ans: 1, exp: 'Stops horizontal layout jitter on modals and long lists.' }
          ]
        },
        {
          id: 'css-backgrounds-shadows-borders',
          title: 'Gradients, Layered `box-shadow`, Aspect Ratio & `object-fit`',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          subtopics: ['linear-gradient() crisp accents', 'Layered subtle shadows (border + soft shadow)', 'aspect-ratio: 16 / 9 responsive boxes', 'object-fit: cover + object-position'],
          shortSummary: 'Build crisp SaaS elevation using 1px subtle borders + soft layered shadows, enforce image ratios cleanly with `aspect-ratio`, and crop avatars with `object-fit: cover`.',
          whyImportant: 'Setting fixed width + height on `<img>` without `object-fit: cover` squishes user portraits and breaks product thumbnails!',
          realWorldUse: 'UI elevation tokens, avatar crops, hero gradients, and 16:9 video preview containers.',
          explanation: [
            '**`aspect-ratio: 16 / 9`** scales width/height cleanly without the legacy `padding-top: 56.25%` hack; pair images with **`object-fit: cover`** (never distort aspect!).',
            'Crisp UI cards combine a subtle `1px solid rgb(15 23 42 / 0.08)` border with dual soft shadows (`0 1px 2px` ambient + `0 8px 20px` elevation) rather than heavy murky black blur.'
          ],
          howItWorks: '`object-fit: cover` scales media to fill container proportions cleanly, cropping edges instead of stretching.',
          syntax: '.thumb { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }',
          keyRules: ['Always apply `object-fit: cover` when giving `<img>` fixed dimensions or circular `border-radius: 50%`.', 'Use subtle multi-layer alpha shadows (`rgb(2 132 199 / 0.12)`) rather than heavy opacity `0.5` drop shadows.', 'Prefer `aspect-ratio` over padding-top percentage hacks.'],
          commonMistakes: ['Setting `width: 48px; height: 48px; border-radius: 50%;` on rectangular avatar photos without `object-fit: cover` (squishes faces!).', 'Nesting expensive `filter: blur()` + huge `box-shadow` inside animating scroll lists without GPU restraint.'],
          terminology: [{ term: 'object-fit: cover', definition: 'Scales replaced media (`<img>`/`<video>`) cleanly to fill box dimensions without distortion.' }],
          code: '.card {\n  margin: 16px;\n  padding: 16px;\n  background: linear-gradient(135deg, #ffffff 0%, #f0f9ff 100%);\n  border: 1px solid #bae6fd;\n  border-radius: 16px;\n  box-shadow: 0 2px 6px rgb(2 132 199 / 0.08), 0 12px 24px rgb(15 23 42 / 0.05);\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.badge { background: linear-gradient(90deg, #0284c7, #2563eb); color: #fff; padding: 5px 12px; border-radius: 999px; font-size: 12px; font-weight: 700; }',
          expectedOutput: 'Gradient and layered shadow card rendered',
          lineByLine: [
            { line: 'box-shadow: 0 2px 6px ..., 0 12px 24px ...;', explanation: 'Combines crisp close contact shadow with soft elevation.' }
          ],
          exercise: {
            title: 'Elevated Gradient SaaS Card',
            question: 'Style `.card` with `background: linear-gradient(135deg, #fff, #eff6ff); border: 1px solid #bfdbfe; border-radius: 14px; box-shadow: 0 6px 18px rgb(15 23 42 / 0.08);`.',
            requirements: ['Use linear-gradient and layered rgba/rgb border/shadow'],
            starterCode: '.card { padding: 16px; display: flex; justify-content: space-between; }\n/* Add gradient + shadow */\n',
            hint: '.card { padding: 16px; display: flex; justify-content: space-between; background: linear-gradient(135deg, #fff, #eff6ff); border: 1px solid #bfdbfe; border-radius: 14px; box-shadow: 0 6px 18px rgb(15 23 42 / 0.08); }',
            testCases: [{ input: '(none)', expectedOutput: 'Elevated gradient card rendered' }],
            solutionCode: '.card { padding: 16px; display: flex; justify-content: space-between; background: linear-gradient(135deg, #fff, #eff6ff); border: 1px solid #bfdbfe; border-radius: 14px; box-shadow: 0 6px 18px rgb(15 23 42 / 0.08); }',
            solutionExplanation: 'Produces crisp light elevation without harsh borders.'
          },
          mcqs: [
            { q: 'Which CSS property stops an oval-squished avatar photo inside `width: 56px; height: 56px; border-radius: 50%;`?', opts: ['`background-size: cover` (doesn’t work on `<img>`!)', '`object-fit: cover;`', '`overflow: clip`', '`aspect-ratio: 1` alone'], ans: 1, exp: '`object-fit` applies to `<img>` and `<video>`; `background-size` applies to CSS backgrounds.' },
            { q: 'Modern CSS property replacing the old `padding-bottom: 56.25%` 16:9 wrapper trick?', opts: ['`ratio: 16/9`', '`aspect-ratio: 16 / 9;`', '`flex-ratio: 16`', '`proportion: wide`'], ans: 1, exp: '`aspect-ratio` computes height from width cleanly.' },
            { q: 'What happens if BOTH `box-shadow` and transparent PNG edges need shadows? Which CSS property follows non-rectangular alpha transparency cleanly?', opts: ['`box-shadow`', '`filter: drop-shadow(...)`', '`text-shadow`', '`outline`'], ans: 1, exp: '`box-shadow` always outlines the rectangular box; `filter: drop-shadow` hugs SVG/PNG cutouts!' },
            { q: 'Why put multiple comma-separated shadows in `box-shadow`?', opts: ['Browser fallback', 'Combines tight contact shadow + soft diffused ambient shadow for realistic elevation', 'Dark mode only', 'Forces GPU'], ans: 1, exp: 'Layered soft shadows look cleaner than one heavy blur.' },
            { q: 'How do you preserve natural crop focus on a tall portrait head when using `object-fit: cover`?', opts: ['`margin-top`', '`object-position: top center;`', '`vertical-align: top`', '`align-items: start`'], ans: 1, exp: '`object-position` controls crop anchor instead of slicing heads off.' }
          ]
        }
      ]
    },
    {
      id: 'css-m2-layout',
      title: 'Module 2: Positioning, Flexbox & CSS Grid Mastery',
      description: 'Positioning & stacking contexts, Flexbox alignment/shrink rules, CSS Grid auto-fit/subgrid, and Container Queries.',
      topics: [
        {
          id: 'css-positioning-zindex',
          title: 'Positioning (`relative`, `absolute`, `sticky`, `fixed`) & Stacking Contexts',
          chapterTitle: 'Chapter 2: Layout Systems',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['relative anchor + absolute badge overlay', 'fixed vs sticky positioning traps', 'What silently creates a new Stacking Context (`transform`, `opacity < 1`, `isolation: isolate`)!', 'z-index has zero effect on position: static!'],
          shortSummary: 'Anchor overlays cleanly with `relative` + `absolute`, isolate child `z-index` values safely via **`isolation: isolate`**, and debug `z-index` bugs caused by accidental `transform`/`opacity` stacking contexts.',
          whyImportant: 'Top CSS debugging mystery: `z-index: 99999` failing to appear above a sibling because its parent has `opacity: 0.99` or `transform: translateY(0)` trapping a lower stacking context!',
          realWorldUse: 'Corner notification dots, sticky section headers, and isolated card overlays (`isolation: isolate`).',
          explanation: [
            '**Stacking Context Trap**: ANY element with `position` + `z-index` (not auto), **`transform`**, **`opacity < 1`**, **`filter`**, or **`isolation: isolate`** traps all child `z-index` layers cleanly inside itself!',
            'Remember **`z-index` does NOTHING on default `position: static`** elements (only positioned elements, Flex children, or Grid children obey `z-index`!).'
          ],
          howItWorks: '`isolation: isolate` creates an explicit stacking context cleanly without hacks like `transform: translateZ(0)`.',
          syntax: '.card { position: relative; isolation: isolate; }\n.badge { position: relative; z-index: 1; }',
          keyRules: ['Use `isolation: isolate` on cards so internal badges/overlays never escape or fight external dropdowns!', 'Remember `transform`/`filter` on an ancestor turns `position: fixed` descendants relative to THAT ancestor instead of the viewport!!', 'Check `overflow: clip` (NOT `hidden`) around `position: sticky`.'],
          commonMistakes: ['Putting `z-index: 50` on a `position: static` div (ignored completely!).', 'Setting `transform: translateX(0)` on a modal wrapper and breaking `position: fixed` full-screen children inside it!'],
          terminology: [{ term: 'Stacking Context', definition: 'Isolated 3D z-ordering boundary whose descendant `z-index` values only compete locally against siblings.' }],
          code: '.card {\n  position: relative;\n  isolation: isolate;\n  margin: 16px;\n  padding: 16px;\n  background: #ffffff;\n  border: 1px solid #bae6fd;\n  border-radius: 14px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.badge { background: #0284c7; color: #fff; padding: 5px 12px; border-radius: 999px; font-size: 12px; position: relative; z-index: 2; }',
          expectedOutput: 'Isolated stacking context card rendered',
          lineByLine: [
            { line: 'isolation: isolate;', explanation: 'Creates clean z-index sandbox for card overlays with zero side effects.' }
          ],
          exercise: {
            title: 'Anchored Card Stacking Context',
            question: 'Style `.card` with `position: relative; isolation: isolate; background: #fff; padding: 16px;` and `.badge` with `position: sticky; top: 8px; background: #0369a1; color: #fff;`.',
            requirements: ['Use relative + isolation: isolate and sticky top positioning'],
            starterCode: '/* Style .card isolated and .badge sticky */\n',
            hint: '.card { position: relative; isolation: isolate; background: #fff; padding: 16px; display: flex; justify-content: space-between; }\n.badge { position: sticky; top: 8px; background: #0369a1; color: #fff; padding: 4px 10px; border-radius: 999px; }',
            testCases: [{ input: '(none)', expectedOutput: 'Positioning and isolation rendered' }],
            solutionCode: '.card { position: relative; isolation: isolate; background: #fff; padding: 16px; display: flex; justify-content: space-between; }\n.badge { position: sticky; top: 8px; background: #0369a1; color: #fff; padding: 4px 10px; border-radius: 999px; }',
            solutionExplanation: 'Uses `isolation: isolate` cleanly alongside thresholded `position: sticky`.'
          },
          mcqs: [
            { q: 'Why does `position: fixed; inset: 0;` inside a drawer sometimes align only to its parent card instead of the whole browser viewport?', opts: ['Missing height', 'An ancestor has `transform`, `filter`, or `perspective` set—which becomes the containing block for `fixed`!', 'Needs static', 'Safari only'], ans: 1, exp: 'Never put `transform` on ancestors wrapping `position: fixed` portals/overlays.' },
            { q: 'What CSS property creates a new Stacking Context cleanly without visual side effects or z-index magic?', opts: ['`z-index: 0` on static', '`isolation: isolate;`', '`display: inline;`', '`overflow: visible;`'], ans: 1, exp: '`isolation: isolate` is designed explicitly for safe stacking containment.' },
            { q: 'On which elements is `z-index: 10` completely ignored?', opts: ['Flex items', '`position: static` elements that are NOT Flex/Grid items', 'Grid items', '`position: sticky`'], ans: 1, exp: 'Normal flow static boxes do not participate in `z-index`.' },
            { q: 'Why can `position: sticky` fail silently even with `position: sticky; z-index: 10;`?', opts: ['Needs fixed', 'Forgot an inset threshold like **`top: 0;`** (or an ancestor set `overflow: hidden`)!', 'Needs float', 'Too tall'], ans: 1, exp: '`sticky` remains inert unless `top`/`bottom`/`left`/`right` is specified.' },
            { q: 'If Parent A has `z-index: 1` and its Child A1 has `z-index: 9999`, does Child A1 appear above Parent B (`z-index: 2`)?', opts: ['Yes (9999 > 2)', 'No! Child A1 is trapped inside Parent A’s stacking context (`1 < 2`), so Parent B wins!', 'Equal', 'Only in Grid'], ans: 1, exp: 'Children cannot climb out of their parent’s stacking context.' }
          ]
        },
        {
          id: 'css-flexbox',
          title: 'Flexbox 1D Layout, Wrapping, `flex: 1` & `min-width: 0`',
          chapterTitle: 'Chapter 2: Layout Systems',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Main vs cross axis (`justify-content`, `align-items`)', 'flex: 1 (`1 1 0%`) vs flex: auto', 'The Flex min-width: 0 truncation fix!', 'gap property replacing child margins'],
          shortSummary: 'Build rock-solid 1D rows/columns with Flexbox `gap`, `justify-content`/`align-items`, equal-column `flex: 1`, and **`min-width: 0`** so long text never stretches Flex containers.',
          whyImportant: 'Default flex items have `min-width: auto`, meaning long unbroken strings (`https://very-long-url...`) shatter mobile layouts unless `min-width: 0` is applied!',
          realWorldUse: 'Mobile headers, centered icon badges, tag chips (`flex-wrap: wrap`), and truncated list rows.',
          explanation: [
            '**`flex: 1`** expands to `flex-grow: 1; flex-shrink: 1; flex-basis: 0%;` distributing space equally regardless of text length (`flex: auto` adds extra room proportionally onto content width).',
            '**`min-width: 0` Trick**: Flex children refuse to shrink smaller than their longest unbreakable word/child (`min-width: auto`!)—add `min-width: 0` on text columns alongside `overflow: hidden; text-overflow: ellipsis;`!'
          ],
          howItWorks: '`flex-direction` rotates which axis `justify-content` (main) vs `align-items` (cross) controls.',
          syntax: '.card { display: flex; justify-content: space-between; align-items: center; gap: 12px; }\n.text-col { flex: 1; min-width: 0; }',
          keyRules: ['Add `min-width: 0` on shrinking Flex items holding truncated text or nested horizontal elements.', 'Always space Flex children via parent `gap`, never `:not(:last-child)` margins.', 'Remember `flex-direction: column` swaps `justify-content` to vertical and `align-items` to horizontal!'],
          commonMistakes: ['Wondering why `text-overflow: ellipsis` fails inside a Flex child (missing `min-width: 0` on the Flex item!).', 'Using `align-items: center` on a `flex-direction: column` expecting vertical centering (`justify-content: center` centers main vertical axis!).'],
          terminology: [{ term: 'min-width: 0 (Flex Fix)', definition: 'Overrides Flex items\' default `min-width: auto` floor so children can shrink cleanly below content width.' }],
          code: '.card {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n  padding: 16px;\n  margin: 16px;\n  background: #ffffff;\n  border: 1px solid #bae6fd;\n  border-radius: 14px;\n}\n.badge {\n  flex-shrink: 0;\n  background: #0284c7;\n  color: #ffffff;\n  padding: 5px 12px;\n  border-radius: 999px;\n  font-size: 12px;\n  font-weight: 700;\n}',
          expectedOutput: 'Responsive Flexbox mobile card rendered',
          lineByLine: [
            { line: 'flex-shrink: 0;', explanation: 'Protects the pill badge from squishing when adjacent title wraps.' }
          ],
          exercise: {
            title: 'Flexbox Header Row with Gap',
            question: 'Style `.card` with `display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px; background: #fff;` and `.badge { flex-shrink: 0; background: #0369a1; color: #fff; }`.',
            requirements: ['Use Flexbox alignment, gap, and flex-shrink: 0 on badge'],
            starterCode: '/* Flexbox .card + non-shrinking .badge */\n',
            hint: '.card { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px; background: #fff; }\n.badge { flex-shrink: 0; background: #0369a1; color: #fff; padding: 4px 10px; border-radius: 999px; }',
            testCases: [{ input: '(none)', expectedOutput: 'Flexbox layout rendered' }],
            solutionCode: '.card { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px; background: #fff; }\n.badge { flex-shrink: 0; background: #0369a1; color: #fff; padding: 4px 10px; border-radius: 999px; }',
            solutionExplanation: 'Uses clean Flexbox gap spacing and guards badge width with `flex-shrink: 0`.'
          },
          mcqs: [
            { q: 'Why does `white-space: nowrap; overflow: hidden; text-overflow: ellipsis;` STILL overflow a Flex child horizontally?', opts: ['Broken browser', 'Flex children default to `min-width: auto` (refusing to shrink below text content); add **`min-width: 0`** on the Flex child!', 'Needs block', 'Wrong flex-grow'], ans: 1, exp: 'Exact same `minmax(0, 1fr)` fix applies in CSS Grid!' },
            { q: 'How do you prevent a small status badge or icon button inside a tight Flex header from squishing onto two lines?', opts: ['`flex-grow: 1`', '`flex-shrink: 0;`', '`width: 100%`', '`overflow: clip`'], ans: 1, exp: 'Locks intrinsic pill/icon size while sibling text shrinks.' },
            { q: 'Inside `.col { display: flex; flex-direction: column; height: 200px; }`, which property centers items VERTICALLY?', opts: ['`align-items: center`', '`justify-content: center;` (main axis becomes vertical under `column`!)', '`vertical-align`', '`place-items`'], ans: 1, exp: 'Main axis follows `flex-direction`.' },
            { q: 'Difference between `flex: 1` (`1 1 0%`) and `flex: auto` (`1 1 auto`)?', opts: ['Identical', '`flex: 1` ignores initial content sizes giving strictly equal widths; `flex: auto` distributes spare space *on top of* content widths', 'Disables shrink', 'Forces wrap'], ans: 1, exp: 'Use `flex: 1` for equal-width tabs/cards.' },
            { q: 'Why use `gap: 12px` on wrapped Flex chip lists (`flex-wrap: wrap`) instead of `margin-right`?', opts: ['Smaller file', '`gap` never leaks trailing space onto wrapped line edges cleanly!', 'Required for IE', 'Faster paint'], ans: 1, exp: 'Native gaps apply strictly between items.' }
          ]
        },
        {
          id: 'css-grid-prod',
          title: 'CSS Grid 2D Layout, `fr` Tracks, `auto-fit` & `minmax(0, 1fr)`',
          chapterTitle: 'Chapter 2: Layout Systems',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['grid-template-columns with fr units', 'Responsive cards without media queries (repeat(auto-fit, minmax(min(100%, 150px), 1fr)))', 'minmax(0, 1fr) Grid blowout fix vs bare 1fr!', 'place-items & subgrid alignment'],
          shortSummary: 'Build adaptive multi-column grids with **zero media queries** using `repeat(auto-fit, minmax(min(100%, 150px), 1fr))` and prevent Grid column blowout via `minmax(0, 1fr)`.',
          whyImportant: 'Writing `grid-template-columns: repeat(2, 1fr)` actually expands to `minmax(auto, 1fr)`, letting wide code blocks blow past container bounds unless written `minmax(0, 1fr)`!',
          realWorldUse: 'KPI metric tile grids, catalog card walls, Holy Grail page shells, and aligned form layouts.',
          explanation: [
            '**`1fr` Blowout Bug**: `1fr` defaults to `minmax(auto, 1fr)`! Long `<pre>` or tables stretch columns wider than 50% unless constrained cleanly with `minmax(0, 1fr)`.',
            '**Zero-Media-Query Responsive Grid**: `grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 1fr));` drops cleanly to 1 column on narrow phones without overflowing `100%`!'
          ],
          howItWorks: 'CSS Grid solves 2D row + column tracks simultaneously; pair `auto-fit` to collapse empty tracks or `auto-fill` to hold ghost track widths.',
          syntax: '.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 1fr));\n  gap: 12px;\n}',
          keyRules: ['Use `minmax(0, 1fr)` (not bare `1fr`) whenever columns hold `<pre>`, `<code>`, or wide tables.', 'Wrap responsive fixed minimums cleanly in `min(100%, 240px)` so 200px phones never horizontal-scroll!', 'Choose Flexbox for 1D flow/bars and Grid for explicit 2D alignment.'],
          commonMistakes: ['Writing `minmax(300px, 1fr)` when viewport shrinks to `280px` (causes horizontal scrollbar without `min(100%, 300px)`!).', 'Using bare `1fr` on main sidebar layouts with code blocks (column expands off-screen!).'],
          terminology: [{ term: 'auto-fit vs auto-fill', definition: '`auto-fit` collapses empty phantom columns expanding filled items; `auto-fill` preserves empty column tracks.' }],
          code: '.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 1fr));\n  gap: 12px;\n  padding: 16px;\n}\n.tile {\n  background: #ffffff;\n  border: 1px solid #bae6fd;\n  border-radius: 12px;\n  padding: 14px;\n  font-weight: 700;\n  font-size: 13px;\n  color: #0369a1;\n  box-shadow: 0 2px 6px rgb(15 23 42 / 0.04);\n}',
          expectedOutput: 'Responsive CSS Grid metrics layout rendered',
          lineByLine: [
            { line: 'repeat(auto-fit, minmax(min(100%, 140px), 1fr))', explanation: 'Automatically renders 2 columns at 375px and cleanly drops to 1 column below 300px.' }
          ],
          exercise: {
            title: '2-Column Mobile KPI Grid',
            question: 'Style `.grid` with `display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; padding: 14px;` and `.tile` with `background: #fff; padding: 12px; border-radius: 10px;`.',
            requirements: ['Use CSS Grid with minmax(0, 1fr) and gap'],
            starterCode: '/* Style .grid and .tile */\n',
            hint: '.grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; padding: 14px; }\n.tile { background: #fff; padding: 12px; border-radius: 10px; border: 1px solid #cbd5e1; font-weight: 700; }',
            testCases: [{ input: '(none)', expectedOutput: '2-column Grid rendered' }],
            solutionCode: '.grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; padding: 14px; }\n.tile { background: #fff; padding: 12px; border-radius: 10px; border: 1px solid #cbd5e1; font-weight: 700; }',
            solutionExplanation: 'Safe 2-column grid guarded against blowout by `minmax(0, 1fr)`.'
          },
          mcqs: [
            { q: 'Why does `.grid { grid-template-columns: 240px 1fr; }` sometimes blow out horizontally past 100% when the right column holds a wide `<pre>` code block?', opts: ['Needs overflow only', 'Bare `1fr` implies `minmax(auto, 1fr)` (expanding above min content)—use `minmax(0, 1fr)` instead!', 'Grid bug', 'Needs float'], ans: 1, exp: '`minmax(0, 1fr)` lets grid track shrink down to 0 so `overflow-x: auto` inside `<pre>` works!' },
            { q: 'Why wrap `250px` as `minmax(min(100%, 250px), 1fr)` inside `repeat(auto-fit, ...)`?', opts: ['Faster', 'If screen width is `< 250px` (narrow widget/phone), `min(100%, 250px)` clamps track to `100%` avoiding horizontal scroll!', 'Centers tiles', 'Disables gap'], ans: 1, exp: 'Bulletproof responsive card columns with zero breakpoints.' },
            { q: 'With 2 short items inside a wide grid row, how does `auto-fit` behave differently from `auto-fill`?', opts: ['Identical', '`auto-fit` collapses empty trailing columns to 0 so the 2 items stretch to fill the row; `auto-fill` leaves empty column slots!', 'Reverses order', 'Adds margins'], ans: 1, exp: 'Choose `auto-fill` when fixed card proportions must match across incomplete final rows.' },
            { q: 'What shorthand centers a single child both vertically and horizontally inside a Grid container?', opts: ['`margin: 0`', '`display: grid; place-items: center;`', '`text-align: center`', '`float: center`'], ans: 1, exp: '`place-items` combines `align-items` + `justify-items` cleanly.' },
            { q: 'What problem does CSS `subgrid` (`grid-template-rows: subgrid`) solve for card grids?', opts: ['Auto margins', 'Aligns sibling cards\' internal headers, descriptions, and footer buttons across columns cleanly!', 'Replaces Flexbox', 'Adds transitions'], ans: 1, exp: 'Cards share parent grid track rows instead of misaligning buttons on shorter descriptions.' }
          ]
        },
        {
          id: 'css-alignment-place',
          title: 'Modern Alignment (`place-items`, `place-content`, `:has()` Parent Styling)',
          chapterTitle: 'Chapter 2: Layout Systems',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['place-items vs place-content difference', 'align-self overrides on single children', 'Parent styling with modern CSS :has()!', 'Sticky footer layout in 3 lines of CSS Grid'],
          shortSummary: 'Master Box Alignment (`place-items`, `place-content`, `align-self`), build a 3-line CSS Grid sticky footer, and style parent containers conditionally using CSS **`:has()`**.',
          whyImportant: '`:has()` removes hundreds of lines of JavaScript DOM toggling (`card:has(.badge)` or `form:has(:invalid)`), while knowing `place-content` vs `place-items` stops confusing centering bugs!',
          realWorldUse: 'Highlight cards containing featured badges, full-height sticky footers, and live validation banners.',
          explanation: [
            '**`:has()`** ("parent selector"): `.card:has(.badge) { border-color: #0284c7; }` styles a card *only* if it contains a `.badge`! Supported across all evergreen browsers cleanly.',
            '**Sticky Footer Shell**: `min-height: 100dvh; display: grid; grid-template-rows: auto 1fr auto;` keeps `<header>` tight, `<main>` filling spare room, and `<footer>` pinned cleanly at bottom without overlaps!'
          ],
          howItWorks: '`place-items` aligns items inside each cell; `place-content` distributes the entire grid/flex tracks within spare container room.',
          syntax: '.card:has(.badge) { border-color: #0284c7; }\n.shell { min-height: 100dvh; display: grid; grid-template-rows: auto 1fr auto; }',
          keyRules: ['Avoid expensive universal `:has(*)` at root `body:has(...)`—scope `:has()` directly to specific `.card:has(.badge)` containers!', 'Use `grid-template-rows: auto 1fr auto` for sticky footers.', 'Check `place-items: center` vs `place-content: center` on wrapped multi-line containers.'],
          commonMistakes: ['Writing `body:has(:hover)` slowing style recalculations across huge DOM trees.', 'Using `justify-items` in Flexbox (remember `justify-items` is ignored in Flexbox—use `margin-inline: auto` or `justify-content`!).'],
          terminology: [{ term: ':has() pseudo-class', definition: 'Relational CSS selector styling a parent element based on matching descendants or siblings.' }],
          code: '.card {\n  margin: 16px;\n  padding: 16px;\n  background: #ffffff;\n  border: 2px solid #cbd5e1;\n  border-radius: 14px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.card:has(.badge) { border-color: #0284c7; background: #f0f9ff; }\n.badge { background: #0284c7; color: #fff; padding: 5px 12px; border-radius: 999px; font-size: 12px; font-weight: 700; }',
          expectedOutput: 'CSS :has() parent highlight card rendered',
          lineByLine: [
            { line: '.card:has(.badge) { border-color: #0284c7; }', explanation: 'Turns card border sky-blue automatically solely when `.badge` child exists!' }
          ],
          exercise: {
            title: 'Conditional Parent Border via `:has()`',
            question: 'Style `.card` with `border: 2px solid #cbd5e1;` and `.card:has(.badge) { border-color: #059669; }` cleanly.',
            requirements: ['Use :has(.badge) relational selector on .card'],
            starterCode: '.card { margin: 16px; padding: 14px; background: #fff; display: flex; justify-content: space-between; }\n/* Add default border and .card:has(.badge) rule */\n',
            hint: '.card { margin: 16px; padding: 14px; background: #fff; display: flex; justify-content: space-between; border: 2px solid #cbd5e1; }\n.card:has(.badge) { border-color: #059669; }\n.badge { background: #059669; color: #fff; padding: 4px 10px; border-radius: 999px; }',
            testCases: [{ input: '(none)', expectedOutput: ':has() parent border rendered' }],
            solutionCode: '.card { margin: 16px; padding: 14px; background: #fff; display: flex; justify-content: space-between; border: 2px solid #cbd5e1; }\n.card:has(.badge) { border-color: #059669; }\n.badge { background: #059669; color: #fff; padding: 4px 10px; border-radius: 999px; }',
            solutionExplanation: 'Highlights parent card cleanly with zero JavaScript class toggling.'
          },
          mcqs: [
            { q: 'Why does `justify-items: center` work cleanly on `display: grid` yet get IGNORED inside `display: flex`?', opts: ['Browser bug', 'Flexbox uses `justify-content` along the entire main axis (`justify-items` applies to Grid/Block boxes, not Flex)', 'Needs wrap', 'Safari only'], ans: 1, exp: 'Use `justify-content` or `margin-inline: auto` on Flex main axis.' },
            { q: 'What three Grid track rows keep `<footer>` pinned cleanly to the bottom even on short pages?', opts: ['`1fr auto 1fr`', '`grid-template-rows: auto 1fr auto;` on a `min-height: 100dvh` Grid shell', '`100px 100% 100px`', '`repeat(3, 1fr)`'], ans: 1, exp: 'Middle `<main>` (`1fr`) absorbs remaining height automatically.' },
            { q: 'What specificity does `.card:has(.badge)` carry?', opts: ['(0, 1, 0)', '`(0, 2, 0)`—like `:is()`, `:has()` adds its inner selector specificity cleanly!', '(0, 0, 0)', '(1, 0, 0)'], ans: 1, exp: 'Inner argument specificity combines cleanly onto `:has()`.' },
            { q: 'Why avoid overly broad `html:has(.modal-open *)` in massive web apps?', opts: ['Syntax error', 'Top-level descendant `:has()` forces browsers to re-check broad subtrees on minor DOM mutations—scope `:has()` narrowly!', 'Breaks fixed', 'Drops CSS vars'], ans: 1, exp: 'Keep `:has()` scoped to concrete container components.' },
            { q: 'How can `form:has(:user-invalid) button[type="submit"]` help UX cleanly?', opts: ['Submits anyway', 'Dims/styles the submit area purely via CSS whenever any form input enters `:user-invalid` state!', 'Disables clicks permanently', 'Encrypts form'], ans: 1, exp: 'Relational form feedback with minimal script.' }
          ]
        },
        {
          id: 'css-responsive-container-queries',
          title: 'Media Queries, `@container` Queries & Mobile-First Breakpoints',
          chapterTitle: 'Chapter 2: Layout Systems',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Mobile-first min-width vs desktop-first max-width', 'Modern range syntax @media (width >= 640px)', '@container (inline-size > 300px) component responsiveness', 'hover: hover touch-device safety!'],
          shortSummary: 'Write clean mobile-first styles (`@media (width >= 640px)`), make reusable components adapt to parent *slot width* with **`@container`**, and guard hover effects via `@media (hover: hover)`.',
          whyImportant: 'A card placed in a 300px sidebar STILL fails if styled strictly via `@media (width >= 1024px)` viewport width—`@container` solves component portability forever!',
          realWorldUse: 'Sidebar-vs-main adaptive product cards, touch-friendly `@media (hover: hover)` menus, and responsive breakpoints.',
          explanation: [
            '**`@container` Queries**: mark a parent wrapper `container-type: inline-size;`, then let cards inside switch cleanly between stacked column (narrow sidebar) and side-by-side row (wide main grid) based on parent width!',
            '**Sticky Touch Hover Fix**: wrapping hover animations in `@media (hover: hover)` prevents phones from getting visually stuck in fake hover state after tapping a card!'
          ],
          howItWorks: '`container-type: inline-size` establishes inline containment so child queries never trigger circular height loops.',
          syntax: '.wrap { container-type: inline-size; }\n@container (width >= 300px) { .card { flex-direction: row; } }',
          keyRules: ['Put `container-type: inline-size` on a wrapper AROUND the component you want to style (`@container` cannot query the element it styles directly!).', 'Never use `container-type: size` unless height is explicitly fixed (otherwise height collapses to `0`!).', 'Guard mouse-only hover reveals inside `@media (hover: hover)`.'],
          commonMistakes: ['Putting `container-type: inline-size` on `.card` itself and writing `@container` rules targeting `.card` (a container can ONLY query ancestors, never itself!).', 'Using `container-type: size` on height-auto wrappers (collapses wrapper height to 0px!).'],
          terminology: [{ term: 'container-type: inline-size', definition: 'Creates a container query context measuring inline width while preserving natural auto height.' }],
          code: '.card {\n  container-type: inline-size;\n  margin: 16px;\n  padding: 16px;\n  background: #ffffff;\n  border: 1px solid #7dd3fc;\n  border-radius: 14px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n@media (hover: hover) {\n  .card:hover { border-color: #0284c7; }\n}\n.badge { background: #0284c7; color: #fff; padding: 5px 12px; border-radius: 999px; font-size: 12px; }',
          expectedOutput: 'Container-aware & touch-safe hover card rendered',
          lineByLine: [
            { line: '@media (hover: hover)', explanation: 'Ensures hover highlights apply cleanly on pointer devices without sticky mobile taps.' }
          ],
          exercise: {
            title: 'Container Query Wrapper & Touch-Safe Hover',
            question: 'Define `.wrap { container-type: inline-size; }` and `@container (width >= 260px) { .card { flex-direction: row; } }` cleanly alongside `.card` styles.',
            requirements: ['Use container-type: inline-size and @container (width >= 260px)'],
            starterCode: '.card { background: #fff; padding: 14px; display: flex; flex-direction: column; justify-content: space-between; }\n/* Add .wrap container-type and @container rule */\n',
            hint: '.wrap { container-type: inline-size; }\n.card { background: #fff; padding: 14px; display: flex; flex-direction: column; justify-content: space-between; }\n@container (width >= 260px) { .card { flex-direction: row; align-items: center; } }',
            testCases: [{ input: '(none)', expectedOutput: 'Container query rule rendered' }],
            solutionCode: '.wrap { container-type: inline-size; }\n.card { background: #fff; padding: 14px; display: flex; flex-direction: column; justify-content: space-between; }\n@container (width >= 260px) { .card { flex-direction: row; align-items: center; } }',
            solutionExplanation: 'Queries parent `.wrap` width cleanly while preserving auto block height.'
          },
          mcqs: [
            { q: 'Why does `container-type: size` unexpectedly collapse an auto-height container div to `0px`?', opts: ['Invalid value', '`size` isolates BOTH width AND height sizing from children—use `container-type: inline-size` for auto-height responsive layouts!', 'Safari bug', 'Needs Flexbox'], ans: 1, exp: '`inline-size` measures width cleanly while sizing height naturally from children.' },
            { q: 'Can `.card { container-type: inline-size; }` apply `@container (width > 300px) { .card { ... } }` to ITSELF?', opts: ['Yes cleanly', 'No—`@container` only styles *descendants* inside the container element, not the container itself!', 'Only in Grid', 'Throws syntax error'], ans: 1, exp: 'Query an outer wrapper around `.card` instead.' },
            { q: 'Why wrap `.btn:hover` inside `@media (hover: hover)`?', opts: ['Faster CSS', 'Prevents hover states from getting "stuck" on touch screens after a user taps', 'Enables focus', 'Adds transition'], ans: 1, exp: 'Avoids sticky touch hover artifacts cleanly.' },
            { q: 'What is modern CSS Media Queries Level 4 range syntax equivalent to `@media (min-width: 768px)`?', opts: ['`@media (width => 768px)`', '`@media (width >= 768px)`', '`@media (min: 768px)`', '`@media (w >= 768px)`'], ans: 1, exp: 'Clean intuitive mathematical comparisons (`width >= 768px`).' },
            { q: 'Why prefer mobile-first (`min-width`) base styles rather than desktop overrides (`max-width`)?', opts: ['Smaller binary', 'Mobile devices receive clean base styles directly without parsing and undoing complex multi-column desktop rules first!', 'Works without viewport', 'Required by Grid'], ans: 1, exp: 'Progressive layering minimizes override complexity.' }
          ]
        },
        {
          id: 'css-subgrid-scrollsnap',
          title: 'Multi-Card Alignment, Scroll Snap (`scroll-snap-type`) & Containment',
          chapterTitle: 'Chapter 2: Layout Systems',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          subtopics: ['Horizontal carousels with scroll-snap-type: x mandatory', 'scroll-margin-top for sticky navbar anchor offsets!', 'overscroll-behavior: contain stopping background scroll leak', 'accent-color native form branding'],
          shortSummary: 'Build buttery-smooth swipe carousels (`scroll-snap-type`), prevent sticky headers from covering `#anchor` targets with **`scroll-margin-top`**, and stop modal scroll bleed via `overscroll-behavior: contain`.',
          whyImportant: 'Adding `scroll-margin-top: 72px` on `[id]` headings is a 1-line fix for anchored links hiding behind sticky navbars!',
          realWorldUse: 'Documentation anchor navigation, mobile horizontal card carousels, and nested side-drawer scrolling.',
          explanation: [
            '**`scroll-margin-top: 72px`**: ensures clicking `<a href="#section-2">` leaves 72px headroom cleanly below fixed/sticky site headers!',
            '**`overscroll-behavior: contain`**: inside a scrollable drawer/dropdown, hitting the bottom stops scrolling cleanly instead of scrolling the main `<body>` behind it ("scroll chaining").'
          ],
          howItWorks: '`scroll-snap-type` snaps momentum scrolling directly to child `scroll-snap-align` edges smoothly on hardware compositor threads.',
          syntax: '[id] { scroll-margin-top: 72px; }\n.drawer { overscroll-behavior: contain; }',
          keyRules: ['Use `scroll-margin-top` on anchored headings under sticky headers.', 'Add `overscroll-behavior: contain` onto scrollable modals and sidebars.', 'Brand checkboxes, radios, and range sliders cleanly in 1 line with `accent-color: #0284c7;`!'],
          commonMistakes: ['Writing fragile JS `window.scrollTo(y - 72)` anchor offset listeners instead of pure CSS `scroll-margin-top`!', 'Letting inner chat/drawer scroll bleed onto the outer document page.'],
          terminology: [{ term: 'Scroll Chaining', definition: 'Unwanted propagation of scrolling from an inner container edge outward onto the main page body.' }],
          code: '.grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 10px;\n  padding: 16px;\n  overscroll-behavior: contain;\n}\n.tile {\n  background: #ffffff;\n  border: 1px solid #bae6fd;\n  border-radius: 12px;\n  padding: 14px;\n  font-weight: 700;\n  font-size: 13px;\n  color: #0f172a;\n  scroll-margin-top: 64px;\n}',
          expectedOutput: 'Scroll-hygiene tile grid rendered',
          lineByLine: [
            { line: 'overscroll-behavior: contain;', explanation: 'Prevents outer page scroll chaining cleanly.' },
            { line: 'scroll-margin-top: 64px;', explanation: 'Adds 64px breathing room above targeted anchors.' }
          ],
          exercise: {
            title: 'Anchored Grid & Overscroll Containment',
            question: 'Style `.grid` with `display: grid; grid-template-columns: 1fr 1fr; gap: 10px; overscroll-behavior: contain;` and `.tile` with `scroll-margin-top: 72px; background: #fff; padding: 12px;`.',
            requirements: ['Use overscroll-behavior: contain and scroll-margin-top'],
            starterCode: '/* Add .grid + .tile rules */\n',
            hint: '.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; overscroll-behavior: contain; }\n.tile { scroll-margin-top: 72px; background: #fff; padding: 12px; border-radius: 10px; }',
            testCases: [{ input: '(none)', expectedOutput: 'Overscroll containment CSS rendered' }],
            solutionCode: '.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; overscroll-behavior: contain; }\n.tile { scroll-margin-top: 72px; background: #fff; padding: 12px; border-radius: 10px; }',
            solutionExplanation: 'Prevents scroll bleed and clears sticky header overlap on anchor jumps.'
          },
          mcqs: [
            { q: 'One-line CSS fix preventing `#headings` from landing hidden directly behind a 64px sticky top navbar?', opts: ['`padding-top: 64px` on `h2` (adds huge visible gap!)', '`scroll-margin-top: 72px;`', '`margin-top: -64px`', '`position: sticky`'], ans: 1, exp: '`scroll-margin-top` offsets scroll targets ONLY without distorting normal visual spacing!' },
            { q: 'Which property prevents scrolling inside a modal drawer from scrolling the outer `<body>` page once reaching the drawer end?', opts: ['`overflow: clip`', '`overscroll-behavior: contain;`', '`touch-action: none` (blocks drawer scroll too!)', '`position: fixed`'], ans: 1, exp: 'Contains momentum scroll neatly within the nested container.' },
            { q: 'What 1-line CSS property themes native checkboxes, radios, and `<progress>` bars cleanly to match your brand color?', opts: ['`theme-color`', '`accent-color: #0284c7;`', '`color-scheme`', '`tint-color`'], ans: 1, exp: 'Styles native form controls cleanly while preserving full accessibility.' },
            { q: 'What pair creates native CSS snap-to-card mobile horizontal carousels?', opts: ['`flex-snap`', 'Parent `scroll-snap-type: x mandatory` + child `scroll-snap-align: start`', '`grid-snap`', '`transform: snap`'], ans: 1, exp: 'Hardware compositor snap scrolling with zero JS listeners.' },
            { q: 'Which CSS property tells browsers whether native scrollbars/inputs should paint light vs dark system UI?', opts: ['`theme`', '`color-scheme: light dark;`', '`prefers-color-scheme` (media query, not property)', '`invert`'], ans: 1, exp: '`color-scheme` styles scrollbars, form widgets, and canvas backgrounds cleanly.' }
          ]
        }
      ]
    },
    {
      id: 'css-m3-variables-animations',
      title: 'Module 3: Custom Properties, Pseudo-Elements & GPU Animations',
      description: 'CSS custom properties (--tokens) & dark mode, pseudo-classes/elements, transitions, transforms, keyframes, and prefers-reduced-motion.',
      topics: [
        {
          id: 'css-vars-animations',
          title: 'CSS Custom Properties (`--tokens`), `light-dark()` & GPU Transitions',
          chapterTitle: 'Chapter 3: Design Tokens & Motion',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: [':root design tokens & var(--token, fallback)', '[data-theme="dark"] + color-scheme theming', 'Only animate transform & opacity (60/120fps compositor!)', '@keyframes & prefers-reduced-motion accessibility'],
          shortSummary: 'Theme entire apps with CSS `--custom-properties` (no duplicate class overrides!), animate purely via GPU `transform` + `opacity`, and honor `prefers-reduced-motion`.',
          whyImportant: 'Animating `width`, `height`, `top`, or `margin` forces expensive CPU reflow every frame (`16ms` drops!)—`transform` and `opacity` run strictly on the GPU compositor!',
          realWorldUse: 'Light/Dark theme tokens, crisp button press micro-interactions, and accessible skeleton shimmer loops.',
          explanation: [
            '**CSS Custom Properties (`--brand: #0284c7;`)** cascade live in the browser DOM (unlike build-time Sass `$vars`!), letting a single `[data-theme="dark"] { --bg: #0f172a; }` switch every component instantaneously!',
            '**Motion Performance & Accessibility**: stick to `transform` and `opacity` in `@keyframes`/`transition`, and suppress/simplify large motion inside `@media (prefers-reduced-motion: reduce)`.'
          ],
          howItWorks: 'Composite-only animations (`transform`, `opacity`, `clip-path`) skip Layout and Paint pipeline stages.',
          syntax: ':root { --brand: #0284c7; }\n@media (prefers-reduced-motion: reduce) { * { animation-duration: 0.01ms !important; } }',
          keyRules: ['Animate `transform` and `opacity` instead of `top`/`left`/`width`/`height`.', 'Provide sensible `var(--brand, #0284c7)` fallbacks when exposing library variables.', 'Respect `@media (prefers-reduced-motion: reduce)` on continuous animations.'],
          commonMistakes: ['Writing `transition: all 0.3s;` (animates unintended properties AND hits layout on resize!). Always list exact properties (`transition: transform 0.2s, opacity 0.2s;`).', 'Forgetting `--custom-prop` names are **case-sensitive** (`--Accent` != `--accent`)!'],
          terminology: [{ term: 'Compositor-Only Property', definition: 'CSS property (`transform`, `opacity`) animated cleanly on GPU without triggering CPU Layout or Paint.' }],
          code: ':root {\n  --surface: #ffffff;\n  --brand: #0284c7;\n  --ring: #bae6fd;\n}\n@keyframes pulseRing {\n  0%, 100% { transform: scale(1); opacity: 1; }\n  50% { transform: scale(1.04); opacity: 0.9; }\n}\n.card {\n  margin: 16px;\n  padding: 16px;\n  background: var(--surface);\n  border: 1px solid var(--ring);\n  border-radius: 14px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.badge {\n  background: var(--brand);\n  color: #fff;\n  padding: 5px 12px;\n  border-radius: 999px;\n  font-size: 12px;\n  animation: pulseRing 2.2s ease-in-out infinite;\n}',
          expectedOutput: 'Tokenized GPU-animated card rendered',
          lineByLine: [
            { line: 'var(--surface), var(--brand)', explanation: 'Reads live cascading theme tokens defined on `:root`.' },
            { line: 'transform: scale(1.04); opacity: 0.9;', explanation: 'Runs strictly on GPU compositor at zero layout cost.' }
          ],
          exercise: {
            title: 'Tokenized Transition Button/Badge',
            question: 'Define `:root { --accent: #0369a1; }` and style `.badge` using `var(--accent)`, `transition: transform 0.2s ease;`, and `.badge:hover { transform: translateY(-2px); }`.',
            requirements: ['Use CSS custom property and GPU transform transition'],
            starterCode: ':root { --accent: #0369a1; }\n/* Style .badge with var(--accent) + transform transition */\n',
            hint: ':root { --accent: #0369a1; }\n.badge { background: var(--accent); color: #fff; padding: 6px 12px; border-radius: 999px; transition: transform 0.2s ease; }\n.badge:hover { transform: translateY(-2px); }',
            testCases: [{ input: '(none)', expectedOutput: 'Tokenized transition rendered' }],
            solutionCode: ':root { --accent: #0369a1; }\n.card { margin: 16px; padding: 14px; background: #fff; display: flex; justify-content: space-between; }\n.badge { background: var(--accent); color: #fff; padding: 6px 12px; border-radius: 999px; transition: transform 0.2s ease; }\n.badge:hover { transform: translateY(-2px); }',
            solutionExplanation: 'Uses GPU-accelerated `translateY` hover lift tied to a `:root` design token.'
          },
          mcqs: [
            { q: 'Why avoid `transition: all 0.2s;` in production CSS?', opts: ['Ignored by Safari', 'Accidentally transitions unintended properties (like theme colors on initial hydration or resizing!), causing jank—specify exact properties like `transform, opacity`!', 'Deprecated syntax', 'Blocks dark mode'], ans: 1, exp: 'Explicit transition lists prevent unwanted visual glitches.' },
            { q: 'Which pair runs exclusively on the GPU compositor without triggering Layout or Paint reflow?', opts: ['`width` & `margin-left`', '`transform` & `opacity`', '`top` & `left`', '`padding` & `border`'], ans: 1, exp: 'Keep hover lifts/slides in `transform` and fades in `opacity`.' },
            { q: 'Are CSS custom property names like `--bgColor` vs `--bgcolor` case-sensitive?', opts: ['Case-insensitive like properties', 'Strictly CASE-SENSITIVE (`--bgColor != --bgcolor`)!', 'Only in `:root`', 'Lowercased at parse'], ans: 1, exp: 'Keep all custom tokens uniform lowercase kebab-case (`--bg-color`).' },
            { q: 'What invalid CSS trap occurs in `.btn { margin: var(--space)px; }` (`--space: 8`)?', opts: ['Works cleanly as `8px`', 'CSS CANNOT concatenate bare unitless `--space` with `px`! Write `--space: 8px` OR `calc(var(--space) * 1px)`!', 'Turns into rem', 'Zeroes margin'], ans: 1, exp: 'Token values carry units (`8px`) or scale via `calc(...)`.' },
            { q: 'Which media query respects vestibular motion-sensitivity OS settings cleanly?', opts: ['`@media (no-animation)`', '`@media (prefers-reduced-motion: reduce)`', '`@media (pointer: coarse)`', '`@media (accessibility)`'], ans: 1, exp: 'Replace continuous bounce/parallax with instant/subtle opacity fades.' }
          ]
        },
        {
          id: 'css-pseudo-classes-elements',
          title: 'Pseudo-Classes (`:focus-visible`, `:nth-child`) & Pseudo-Elements (`::before`/`::after`)',
          chapterTitle: 'Chapter 3: Design Tokens & Motion',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          subtopics: [':focus-visible vs :focus (keyboard rings without mouse clutter!)', '::before / ::after content: "" decorative indicators', ':nth-child(odd / even) vs :nth-of-type', ':focus-within highlighting cards on active child input'],
          shortSummary: 'Show crisp focus outlines ONLY to keyboard navigators via **`:focus-visible`**, highlight parent groups on active inputs with `:focus-within`, and keep decorative badges purely in `::before`/`::after`.',
          whyImportant: 'Writing `button:focus { outline: none; }` without `:focus-visible` locks keyboard-only and screen-reader users completely out of seeing where focus sits!',
          realWorldUse: 'Keyboard-only focus rings, striped table rows (`:nth-child(even)`), status dots via `::before`, and form field highlight wrappers (`:focus-within`).',
          explanation: [
            '**:focus-visible** triggers focus outlines ONLY when browsers detect keyboard Tab/focus traversal (hiding ugly blue boxes on simple mouse clicks cleanly without violating WCAG!).',
            '**::before / ::after** REQUIRE the **`content` property** (e.g. `content: "";`) to render at all—and note screen readers may read non-empty text inside `content: "★"` unless suppressed (`content: "★" / ""` modern alt-text syntax!).'
          ],
          howItWorks: 'Single colon `:` represents element *state*; double colon `::` represents injected virtual sub-elements (`::before`, `::placeholder`).',
          syntax: '.btn:focus-visible { outline: 2px solid #0284c7; outline-offset: 2px; }\n.badge::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: #4ade80; }',
          keyRules: ['NEVER write `outline: none` globally—use `:focus-visible` instead!', 'Always include `content: ""` on `::before`/`::after` (empty `""` for shapes).', 'Use `:focus-within` to highlight search bars/cards when an inner `<input>` receives focus.'],
          commonMistakes: ['Forgetting `content: "";` inside `::before` and wondering why nothing renders.', 'Using `*:focus { outline: none; }` failing accessibility compliance immediately!'],
          terminology: [{ term: ':focus-visible', definition: 'Pseudo-class activating visible focus indicators primarily for keyboard navigation rather than pointer taps.' }],
          code: '.card {\n  margin: 16px;\n  padding: 16px;\n  background: #ffffff;\n  border: 1px solid #bae6fd;\n  border-radius: 14px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  background: #0f172a;\n  color: #ffffff;\n  padding: 5px 12px;\n  border-radius: 999px;\n  font-size: 12px;\n}\n.badge::before {\n  content: "";\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: #4ade80;\n}',
          expectedOutput: 'Live status dot ::before badge rendered',
          lineByLine: [
            { line: '.badge::before { content: ""; ... }', explanation: 'Injects green live dot purely via CSS without cluttering HTML DOM.' }
          ],
          exercise: {
            title: 'Live Dot Badge + Focus-Visible Ring',
            question: 'Style `.badge::before` with `content: ""; width: 6px; height: 6px; border-radius: 50%; background: #22c55e;` and `.badge:focus-visible { outline: 2px solid #0284c7; outline-offset: 2px; }`.',
            requirements: ['Include content: "" on ::before and :focus-visible outline'],
            starterCode: '.badge { display: inline-flex; align-items: center; gap: 6px; background: #0f172a; color: #fff; padding: 5px 12px; border-radius: 999px; }\n/* Add ::before and :focus-visible rules */\n',
            hint: '.badge::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: #22c55e; }\n.badge:focus-visible { outline: 2px solid #0284c7; outline-offset: 2px; }',
            testCases: [{ input: '(none)', expectedOutput: 'Pseudo-element dot & focus ring rendered' }],
            solutionCode: '.badge { display: inline-flex; align-items: center; gap: 6px; background: #0f172a; color: #fff; padding: 5px 12px; border-radius: 999px; }\n.badge::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: #22c55e; }\n.badge:focus-visible { outline: 2px solid #0284c7; outline-offset: 2px; }',
            solutionExplanation: 'Keeps HTML semantic while injecting decorative dot and accessible focus ring cleanly.'
          },
          mcqs: [
            { q: 'Why must `.icon::before` ALWAYS specify `content: ""` even when drawing a pure colored square?', opts: ['Sets text color', 'Without the `content` property set (even empty string `""`), browsers do not generate the `::before` box at all!', 'Adds border', 'Forces flex'], ans: 1, exp: 'Default `content: normal` evaluates to `none` on `::before`/`::after`.' },
            { q: 'Which selector gives keyboard Tab users clear outlines while suppressing outlines on ordinary mouse clicks?', opts: ['`:focus`', '`:focus-visible`', '`:active`', '`:hover`'], ans: 1, exp: 'Best of both visual polish and WCAG 2.4.7 keyboard visibility.' },
            { q: 'Difference between `:nth-child(2)` and `:nth-of-type(2)` inside `<div><h1>Hi</h1><p>One</p><p>Two</p></div>`?', opts: ['Both target `<p>Two</p>`', '`p:nth-child(2)` matches `<p>One</p>` (2nd child overall); `p:nth-of-type(2)` matches `<p>Two</p>` (2nd `<p>`)!', 'Syntax error', 'Both match h1'], ans: 1, exp: '`nth-child` counts ALL siblings; `nth-of-type` counts matching tag elements only.' },
            { q: 'How can a search wrapper turn blue cleanly whenever its inner `<input>` is focused, with zero JS?', opts: ['`:focus` on wrapper', '`.search-box:focus-within { border-color: #0284c7; }`', '`::focus`', '`:active`'], ans: 1, exp: '`:focus-within` matches if the element OR any descendant holds focus.' },
            { q: 'Wait: why don\'t `::before` and `::after` work on `<img>` or `<input>` elements?', opts: ['Only CSS3 missing', 'Replaced/void elements (`<img>`, `<input>`, `<br>`) have NO internal DOM child formatting box for pseudo-elements!', 'Deprecated', 'Low z-index'], ans: 1, exp: 'Attach decorative `::before` overlays onto a parent wrapper around `<img>`/`<input>` instead.' }
          ]
        },
        {
          id: 'css-transforms-3d-clip',
          title: '2D/3D Transforms, Transform-Origin & Keyframe Easings',
          chapterTitle: 'Chapter 3: Design Tokens & Motion',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          subtopics: ['Order matters: translate() rotate() scale() composition!', 'Individual CSS transform properties (translate / rotate / scale)', 'transform-origin anchor points', 'cubic-bezier & steps() easing'],
          shortSummary: 'Compose smooth CSS `transform` animations (`translate`, `rotate`, `scale`), use standalone `scale`/`translate` properties to override cleanly without overwriting others, and pick crisp `cubic-bezier` curves.',
          whyImportant: 'Writing `transform: rotate(45deg)` on `:hover` WIPES OUT an existing `transform: translateX(-50%)` centering rule unless individual `translate`/`rotate`/`scale` properties are used!',
          realWorldUse: 'Centered tooltips (`translate: -50% 0`) that lift on hover (`scale: 1.04`) cleanly without losing centering!',
          explanation: [
            '**Standalone `translate`, `rotate`, `scale`**: modern CSS splits these cleanly out of the monolithic `transform` string so `.pill { translate: -50% 0; }` + `.pill:hover { scale: 1.05; }` composes cleanly instead of wiping `translate`!',
            'Inside chained `transform: A B`, **right-to-left order matters**: `translateX(50px) rotate(45deg)` moves horizontally cleanly, whereas `rotate(45deg) translateX(50px)` moves diagonally along the rotated axis!'
          ],
          howItWorks: 'Individual `translate`/`rotate`/`scale` compose in fixed deterministic order cleanly ahead of chained `transform`.',
          syntax: '.pill { translate: -50% 0; transition: scale 0.2s; }\n.pill:hover { scale: 1.05; }',
          keyRules: ['Use standalone `translate`, `rotate`, `scale` properties to prevent hover rules from clobbering centering transforms!', 'Set `transform-origin` cleanly when rotating menus/arrows.', 'Note `@starting-style` enables CSS entry transitions directly from `display: none` in modern browsers!'],
          commonMistakes: ['Overwriting `transform: translateX(-50%)` with `:hover { transform: scale(1.05); }` so the element teleports sideways on hover!', 'Applying huge `scale(2)` causing blurry text unless scaled natively or using clean transforms.'],
          terminology: [{ term: 'Individual Transform Properties', definition: 'Standalone `translate`, `rotate`, `scale` CSS properties composing independently without overwriting each other.' }],
          code: '.card {\n  margin: 16px;\n  padding: 16px;\n  background: #ffffff;\n  border: 1px solid #bae6fd;\n  border-radius: 14px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.badge {\n  background: #0284c7;\n  color: #fff;\n  padding: 5px 12px;\n  border-radius: 999px;\n  font-size: 12px;\n  transition: scale 0.2s cubic-bezier(0.22, 1, 0.36, 1);\n}\n.badge:hover { scale: 1.08; }',
          expectedOutput: 'Standalone scale transform card rendered',
          lineByLine: [
            { line: 'transition: scale 0.2s ...; .badge:hover { scale: 1.08; }', explanation: 'Scales cleanly independently of any `translate` positioning.' }
          ],
          exercise: {
            title: 'Independent Scale & Rotate Micro-Interaction',
            question: 'Style `.badge` with `transition: scale 0.2s, rotate 0.2s;` and `.badge:hover { scale: 1.06; rotate: 2deg; }` cleanly.',
            requirements: ['Use standalone scale and rotate properties'],
            starterCode: '.badge { background: #0369a1; color: #fff; padding: 5px 12px; border-radius: 999px; }\n/* Add individual scale + rotate hover transition */\n',
            hint: '.badge { background: #0369a1; color: #fff; padding: 5px 12px; border-radius: 999px; transition: scale 0.2s, rotate 0.2s; }\n.badge:hover { scale: 1.06; rotate: 2deg; }',
            testCases: [{ input: '(none)', expectedOutput: 'Independent transform hover rendered' }],
            solutionCode: '.badge { background: #0369a1; color: #fff; padding: 5px 12px; border-radius: 999px; transition: scale 0.2s, rotate 0.2s; }\n.badge:hover { scale: 1.06; rotate: 2deg; }',
            solutionExplanation: 'Standalone transform properties combine smoothly without erasing `translate`.'
          },
          mcqs: [
            { q: 'Why does `:hover { scale: 1.05; }` beat `:hover { transform: scale(1.05); }` on an element centered with `translate: -50% 0`?', opts: ['Shorter', 'Standalone `scale` does NOT overwrite `translate`, whereas `transform: scale(...)` wipes `transform: translateX(-50%)`!', 'Uses CPU', 'Works IE11'], ans: 1, exp: 'Independent `translate`, `rotate`, and `scale` stack safely cleanly.' },
            { q: 'Does `transform: translateX(40px) rotate(90deg)` land in the same position as `rotate(90deg) translateX(40px)`?', opts: ['Yes identical', 'No—matrix multiplication applies transformations sequentially so `rotate` first redirects the subsequent `translateX`!', 'Both spin in place', 'Ignores order'], ans: 1, exp: 'Chained transform order shifts coordinate axes.' },
            { q: 'What anchors a rotating chevron icon or unfolding dropdown card to its top edge instead of center?', opts: ['`margin-top: 0`', '`transform-origin: top center;`', '`vertical-align: top`', '`inset-block-start`'], ans: 1, exp: '`transform-origin` defaults to `50% 50%` (center).' },
            { q: 'Which easing creates discrete stepped frame animations (e.g. sprite sheets or blinking cursors)?', opts: ['`ease-in-out`', '`steps(1, end)` / `steps(N)`', '`linear`', '`cubic-bezier`'], ans: 1, exp: '`steps()` jumps cleanly between keyframes without interpolating blurry mid-states.' },
            { q: 'Which modern CSS at-rule lets elements transition smoothly straight out of `display: none` (`@starting-style`)?', opts: ['`@keyframes` only', '`@starting-style` paired with `transition-behavior: allow-discrete`', '`@layer`', '`@initial`'], ans: 1, exp: 'Enables clean native `<dialog>` and `[popover]` open transitions.' }
          ]
        },
        {
          id: 'css-dark-mode-theming',
          title: 'Dark Mode Architecture (`prefers-color-scheme`, Tokens & Contrast)',
          chapterTitle: 'Chapter 3: Design Tokens & Motion',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['System @media (prefers-color-scheme: dark) + explicit toggle', 'Semantic tokens (--surface-1, --ink-1) vs raw palette tokens', 'CSS light-dark(lightVal, darkVal) function', 'Avoiding pitch #000/#fff eye glare in dark themes'],
          shortSummary: 'Architect maintainable Light/Dark modes cleanly using two-tier semantic custom properties (`--bg`, `--text`), `color-scheme: light dark`, and modern `light-dark()`.',
          whyImportant: 'Hardcoding hex colors inside components makes adding Dark Mode require overriding hundreds of selectors—one layer of semantic tokens flips everything instantaneously!',
          realWorldUse: 'Multi-theme design systems, system-synced SaaS UIs, and accessible WCAG contrast in both modes.',
          explanation: [
            '**Two-Tier Tokens**: separate raw palette (`--sky-500: #0ea5e9`) from semantic role tokens (`--bg-card: #ffffff`, `--text-main: #0f172a`) overridden once under `[data-theme="dark"]` or `@media (prefers-color-scheme: dark)`.',
            '**`color-scheme: light dark`** paired with modern **`light-dark(#ffffff, #0f172a)`** resolves light/dark token pairs cleanly in one line!'
          ],
          howItWorks: 'Changing one `data-theme="dark"` attribute on `<html>` invalidates inherited `--var` values once cleanly.',
          syntax: ':root { color-scheme: light dark; --card-bg: #fff; --card-fg: #0f172a; }\n[data-theme="dark"] { --card-bg: #0f172a; --card-fg: #f8fafc; }',
          keyRules: ['Name tokens by *role* (`--surface-card`, `--text-muted`), never by color (`--color-white`)!', 'In dark mode, raise elevated modal backgrounds slightly lighter (`#1e293b` over `#0f172a`) because shadows disappear on dark surfaces!', 'Ensure text contrast stays >= 4.5:1 in BOTH light and dark themes.'],
          commonMistakes: ['Naming tokens `--white: #0f172a` in dark mode (super confusing!).', 'Applying pure `#000000` background with `#FFFFFF` blinding text instead of soft `#0f172a` / `#f1f5f9` slate.'],
          terminology: [{ term: 'Semantic Design Token', definition: 'Purpose-named CSS variable (`--surface-card`, `--text-primary`) decoupling component rules from theme values.' }],
          code: ':root {\n  color-scheme: light dark;\n  --bg: #ffffff;\n  --fg: #0f172a;\n  --pill: #0284c7;\n}\n@media (prefers-color-scheme: dark) {\n  :root { --bg: #0f172a; --fg: #f1f5f9; --pill: #38bdf8; }\n}\n.card {\n  margin: 16px;\n  padding: 16px;\n  background: var(--bg);\n  color: var(--fg);\n  border: 1px solid #94a3b8;\n  border-radius: 14px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.badge { background: var(--pill); color: #0f172a; padding: 5px 12px; border-radius: 999px; font-size: 12px; font-weight: 700; }',
          expectedOutput: 'System-aware Dark/Light tokenized card rendered',
          lineByLine: [
            { line: '--bg / --fg / --pill', explanation: 'Flips theme automatically in `@media (prefers-color-scheme: dark)` with zero component overrides.' }
          ],
          exercise: {
            title: 'Semantic Dark Mode Card Tokens',
            question: 'Create `:root { --card: #fff; --ink: #0f172a; }` and `@media (prefers-color-scheme: dark) { :root { --card: #0f172a; --ink: #f8fafc; } }` driving `.card { background: var(--card); color: var(--ink); }`.',
            requirements: ['Use semantic tokens overridden in prefers-color-scheme: dark'],
            starterCode: '/* Define semantic :root tokens + dark override + .card */\n',
            hint: ':root { --card: #fff; --ink: #0f172a; }\n@media (prefers-color-scheme: dark) { :root { --card: #0f172a; --ink: #f8fafc; } }\n.card { background: var(--card); color: var(--ink); padding: 16px; display: flex; justify-content: space-between; }',
            testCases: [{ input: '(none)', expectedOutput: 'Dark mode CSS rendered' }],
            solutionCode: ':root { --card: #fff; --ink: #0f172a; }\n@media (prefers-color-scheme: dark) { :root { --card: #0f172a; --ink: #f8fafc; } }\n.card { background: var(--card); color: var(--ink); padding: 16px; display: flex; justify-content: space-between; }',
            solutionExplanation: 'Clean two-mode token swap with zero duplicated component rules.'
          },
          mcqs: [
            { q: 'Why name CSS variables `--surface-elevated` and `--text-muted` rather than `--white` and `--gray`?', opts: ['Shorter', 'Role-based names remain accurate when Dark Mode turns `--surface-elevated` dark slate instead of white!', 'Faster var()', 'Required by Sass'], ans: 1, exp: 'Semantic tokens map role -> mode palette cleanly.' },
            { q: 'Why do subtle shadows virtually vanish in Dark Mode dashboards—how do good UIs convey card depth on dark surfaces?', opts: ['Neon borders', 'Use lighter slate surfaces (`#1e293b` card over `#0f172a` page) + subtle `1px solid rgb(255 255 255 / 0.08)` top/edge borders!', 'Heavy black shadows', 'Opacity 0.5'], ans: 1, exp: 'Surface lightness stepping communicates elevation clearly on dark backgrounds.' },
            { q: 'What pair must stay in sync if a user overrides system Dark Mode manually with a navbar Sun/Moon button?', opts: ['SVG only', 'Update semantic tokens via `:root[data-theme="dark"]` AND update `color-scheme: dark` so native inputs/scrollbars match!', 'Inline styles', 'Media print'], ans: 1, exp: 'Avoids bright white native scrollbars in a toggled dark UI.' },
            { q: 'What modern CSS function lets you write `--bg: light-dark(#ffffff, #0f172a);` directly on `:root`?', opts: ['`theme()`', '`light-dark()` (requires `color-scheme: light dark` active)', '`if()`', '`toggle()`'], ans: 1, exp: '`light-dark()` picks values automatically per element `color-scheme`!' },
            { q: 'How do you prevent Dark Mode white flash on initial page load before React mounts?', opts: ['`useEffect` hook', 'Small synchronous blocking inline `<script>` in `<head>` setting `document.documentElement.dataset.theme` from `localStorage` immediately!', 'Lazy chunk', 'Async defer'], ans: 1, exp: 'Applies `data-theme` cleanly before first paint.' }
          ]
        },
        {
          id: 'css-filters-backdrop-clip',
          title: 'Glassmorphism (`backdrop-filter`), `clip-path` & Blend Modes',
          chapterTitle: 'Chapter 3: Design Tokens & Motion',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          subtopics: ['backdrop-filter: blur() translucent headers', 'High-contrast fallback when backdrop-filter disabled', 'clip-path shapes (GPU-friendly!)', 'mix-blend-mode & pointer-events: none'],
          shortSummary: 'Build crisp frosted-glass sticky toolbars with `backdrop-filter: blur(10px)` + translucent fills, shape hero wedges with `clip-path`, and ensure transparent overlays pass clicks cleanly with `pointer-events: none`.',
          whyImportant: 'Pure `backdrop-filter: blur()` over low-alpha backgrounds becomes unreadable text unless paired with sufficient translucent surface fill (`rgb(255 255 255 / 0.82)`)!',
          realWorldUse: 'iOS-style translucent sticky navbars, gradient card masks, and non-blocking shimmer overlays (`pointer-events: none`).',
          explanation: [
            '**Frosted Glass Rule**: always combine `backdrop-filter: blur(12px)` with an ~80% translucent background (`rgb(255 255 255 / 0.85)`) so scrolling dark text behind the navbar stays crisp and readable!',
            '**`pointer-events: none`**: decorative badges/gradients floating above clickable cards MUST set `pointer-events: none` so clicks pass cleanly straight to underlying buttons!'
          ],
          howItWorks: '`backdrop-filter` samples painted pixels behind the element (creating a new stacking context cleanly!).',
          syntax: '.navbar { background: rgb(255 255 255 / 0.84); backdrop-filter: blur(12px); }',
          keyRules: ['Keep translucent navbar opacity >= 0.80 behind blurred text for WCAG readability.', 'Add `pointer-events: none` on decorative overlay pseudo-elements/gradients.', 'Avoid applying `backdrop-filter` on dozens of scrolling tiles simultaneously (heavy GPU cost!).'],
          commonMistakes: ['Putting `opacity: 0.2` background under `backdrop-filter: blur()` so white navbar text disappears over scrolled photos!', 'Forgetting `pointer-events: none` on a decorative gradient shimmer blocking clicks completely!'],
          terminology: [{ term: 'backdrop-filter', definition: 'Applies graphical filters (`blur`, `saturate`) to pixels rendered *behind* a translucent element.' }],
          code: '.card {\n  margin: 16px;\n  padding: 16px;\n  background: rgb(255 255 255 / 0.85);\n  backdrop-filter: blur(10px);\n  border: 1px solid #bae6fd;\n  border-radius: 14px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.badge { background: #0284c7; color: #fff; padding: 5px 12px; border-radius: 999px; font-size: 12px; }',
          expectedOutput: 'Translucent blurred frosted card rendered',
          lineByLine: [
            { line: 'background: rgb(255 255 255 / 0.85); backdrop-filter: blur(10px);', explanation: 'Combines frosted blur with readable surface opacity.' }
          ],
          exercise: {
            title: 'Frosted Sticky Header Style',
            question: 'Style `.card` cleanly with `background: rgb(255 255 255 / 0.86); backdrop-filter: blur(12px); border: 1px solid #e2e8f0;` cleanly.',
            requirements: ['Pair translucent rgb(... / 0.86) with backdrop-filter: blur(12px)'],
            starterCode: '.card { margin: 16px; padding: 14px; display: flex; justify-content: space-between; }\n/* Add frosted glass background and blur */\n',
            hint: '.card { margin: 16px; padding: 14px; display: flex; justify-content: space-between; background: rgb(255 255 255 / 0.86); backdrop-filter: blur(12px); border: 1px solid #e2e8f0; border-radius: 12px; }',
            testCases: [{ input: '(none)', expectedOutput: 'Frosted header rendered' }],
            solutionCode: '.card { margin: 16px; padding: 14px; display: flex; justify-content: space-between; background: rgb(255 255 255 / 0.86); backdrop-filter: blur(12px); border: 1px solid #e2e8f0; border-radius: 12px; }',
            solutionExplanation: 'Maintains readable contrast over scrolled elements cleanly.'
          },
          mcqs: [
            { q: 'Why does a decorative translucent overlay `<div class="glow">` sitting on top of a button break clicks unless fixed?', opts: ['Z-index missing', 'Default `pointer-events: auto` intercepts mouse/touch events—add **`pointer-events: none`**!', 'Needs `display: none`', 'Overflow clip'], ans: 1, exp: '`pointer-events: none` lets clicks fall cleanly through to underlying buttons.' },
            { q: 'Why pair `backdrop-filter: blur(12px)` with ~85% opaque `rgb(255 255 255 / 0.85)` rather than `0.15`?', opts: ['Blur turns off', 'Low alpha lets high-contrast dark images/text show directly behind header links, failing WCAG readability!', 'Saves GPU', 'Required syntax'], ans: 1, exp: 'Readable glassmorphism needs solid-enough translucent tint.' },
            { q: 'What happens to GPU scroll FPS if 40 list cards each use `backdrop-filter: blur(20px)` on mid-tier phones?', opts: ['No effect', 'Multiple off-screen backdrop blur passes saturate mobile GPU fill-rate badly—reserve blur for 1 sticky navbar/sheet!', 'Improves cache', 'Disables touch'], ans: 1, exp: 'Reserve `backdrop-filter` sparingly for floating surfaces.' },
            { q: 'Does `clip-path: polygon(...)` trigger CPU Layout reflow when transitioned smoothly?', opts: ['Yes heavy reflow', 'No—`clip-path` is Paint/Compositor geometry preserving exact original layout box', 'Zeroes width', 'Hides siblings'], ans: 1, exp: 'Great for clean reveal wipes without shifting neighboring elements.' },
            { q: 'What subtle accessibility rule helps users with `@media (prefers-reduced-transparency: reduce)`?', opts: ['Hide borders', 'Fall back cleanly to solid opaque background surfaces!', 'Remove blur only', 'Turn black'], ans: 1, exp: 'Improves legibility for users needing solid non-translucent UI.' }
          ]
        },
        {
          id: 'css-architecture-nesting',
          title: 'Native CSS Nesting, BEM Conventions & Maintainable Stylesheets',
          chapterTitle: 'Chapter 3: Design Tokens & Motion',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          subtopics: ['Native CSS Nesting (`&`, `&:hover`) without Sass!', 'BEM `.block__element--modifier` flat specificity', 'Single-responsibility CSS modules/files', 'Avoiding deep selector chains (> 3 levels)'],
          shortSummary: 'Organize scalable stylesheets using modern native CSS nesting (`&`), flat low-specificity BEM or CSS Modules conventions, and shallow selector discipline.',
          whyImportant: 'Flat `.card__badge--active` (`0,1,0`) selectors mean teammates never have to fight nested `#main .sidebar ul li a` overrides years later!',
          realWorldUse: 'Design system CSS libraries, Vite native CSS Modules, and PostCSS-free modern web apps.',
          explanation: [
            '**Native CSS Nesting** now ships natively across Chrome, Firefox, and Safari cleanly (`&:hover`, `& .badge`, `@media` nested right inside `.card { ... }`!).',
            'Keep nesting shallow (`<= 2–3` levels) for hover/state pseudo-classes and media queries—not mirroring deeply nested HTML tags!'
          ],
          howItWorks: 'Nested `&` resolves directly onto its outer enclosing selector cleanly at parse time.',
          syntax: '.card {\n  border: 1px solid #bae6fd;\n  &:hover { border-color: #0284c7; }\n}',
          keyRules: ['Keep selector nesting <= 3 levels deep cleanly.', 'Use nesting primarily for `:hover`, `:focus-visible`, `::before`, and nested `@media` / `@container` rules.', 'Remember BEM (`block__elem--mod`) keeps every rule uniformly at `(0, 1, 0)` specificity!'],
          commonMistakes: ['Nesting `.page { .grid { .card { .header { span { ... } } } } }` creating bloated high-specificity brittle rules.', 'Leaving bare relative nested tag selectors unnecessarily deep.'],
          terminology: [{ term: 'BEM', definition: 'Block__Element--Modifier naming methodology keeping CSS selectors flat and modular.' }],
          code: '.card {\n  margin: 16px;\n  padding: 16px;\n  background: #ffffff;\n  border: 1px solid #bae6fd;\n  border-radius: 14px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  & .badge {\n    background: #0284c7;\n    color: #fff;\n    padding: 5px 12px;\n    border-radius: 999px;\n    font-size: 12px;\n    &:hover { background: #0369a1; }\n  }\n}',
          expectedOutput: 'Native CSS nesting card rendered',
          lineByLine: [
            { line: '& .badge { ... &:hover { ... } }', explanation: 'Native browser CSS nesting with zero preprocessor build step!' }
          ],
          exercise: {
            title: 'Native Nested Hover Badge',
            question: 'Write a `.card` block containing a nested `&:hover { border-color: #0284c7; }` and `& .badge { background: #0369a1; color: #fff; }` cleanly.',
            requirements: ['Use native CSS & nesting syntax cleanly'],
            starterCode: '.card {\n  background: #fff; padding: 14px; border: 1px solid #cbd5e1; display: flex; justify-content: space-between;\n  /* Add nested &:hover and & .badge */\n}\n',
            hint: '.card {\n  background: #fff; padding: 14px; border: 1px solid #cbd5e1; display: flex; justify-content: space-between;\n  &:hover { border-color: #0284c7; }\n  & .badge { background: #0369a1; color: #fff; padding: 4px 10px; border-radius: 999px; }\n}',
            testCases: [{ input: '(none)', expectedOutput: 'Nested CSS card rendered' }],
            solutionCode: '.card {\n  background: #fff; padding: 14px; border: 1px solid #cbd5e1; display: flex; justify-content: space-between;\n  &:hover { border-color: #0284c7; }\n  & .badge { background: #0369a1; color: #fff; padding: 4px 10px; border-radius: 999px; }\n}',
            solutionExplanation: 'Clean shallow native CSS nesting with zero preprocessor dependency.'
          },
          mcqs: [
            { q: 'Why does BEM naming (`.card__title--compact`) keep stylesheets easier to override than `.card > header > div > h3`?', opts: ['Smaller class names', 'Flat single-class `.card__title--compact` stays at `(0, 1, 0)` specificity with zero HTML coupling!', 'Skips cascade', 'Faster font load'], ans: 1, exp: 'Every component class stays uniformly flat and predictable.' },
            { q: 'Does modern browser CSS require Sass or Less just to write `&:hover` inside `.btn { ... }`?', opts: ['Yes always', 'No—Native CSS Nesting ships natively across Chrome, Firefox, and Safari!', 'Only in Grid', 'Only inside `@layer`'], ans: 1, exp: 'Native nesting eliminates simple Sass dependencies cleanly.' },
            { q: 'Best practice for maximum selector nesting depth inside CSS/SCSS?', opts: ['8 levels matching DOM', 'Keep nesting <= 2–3 levels (`state` / `pseudo` / `@media`), never mirroring full HTML trees!', '10 levels', 'No classes'], ans: 1, exp: 'Shallow CSS decouples structure from presentation cleanly.' },
            { q: 'What problem does CSS Modules (`Card.module.css`) eliminate automatically in React/Vite apps?', opts: ['Units', 'Global class name collisions across pages by hashing `.card` -> `.card_a8x2f` at build time!', 'Specificity', 'Media queries'], ans: 1, exp: 'Scoped class names isolate component styles cleanly.' },
            { q: 'How does modern CSS nesting handle nested `@media (width >= 640px) { ... }` right inside `.card`?', opts: ['Invalid syntax', 'Applies directly to `.card` keeping component styles colocated in one block!', 'Moves to root only', 'Needs Sass'], ans: 1, exp: 'Colocates responsive variants right with base component rules.' }
          ]
        }
      ]
    },
    {
      id: 'css-m4-modern-architecture',
      title: 'Module 4: Modern CSS Craft, Scroll, Print & Performance',
      description: 'CSS sub-engines, performance (content-visibility/contain), form styling, accessible typography, print/dark styles, and clean CSS audits.',
      topics: [
        {
          id: 'css-performance-rendering',
          title: 'CSS Performance (`content-visibility: auto`, Layout vs Paint & Reflow)',
          chapterTitle: 'Chapter 4: Craft & Performance',
          difficulty: 'Advanced',
          estimatedMinutes: 6,
          subtopics: ['Browser render pipeline: Style -> Layout -> Paint -> Composite', 'content-visibility: auto speeding long pages', 'Avoiding layout thrashing & expensive CSS selectors', 'will-change restraint rules'],
          shortSummary: 'Boost huge page renders cleanly using **`content-visibility: auto`**, eliminate Layout-triggering hover shifts, and reserve `will-change` strictly for active short transitions.',
          whyImportant: 'Adding `will-change: transform` onto 500 static cards wastes gigabytes of GPU texture VRAM and crashes mobile Safari tabs!',
          realWorldUse: '10,000-line docs pages (`content-visibility: auto`), smooth 120fps drawer animations, and Core Web Vitals optimization.',
          explanation: [
            '**`content-visibility: auto`** + `contain-intrinsic-size: auto 400px` lets browsers skip Layout + Paint completely for off-screen sections while keeping Ctrl+F search working!',
            '**`will-change` Caution**: applying `will-change` globally burns GPU layer memory—add it only dynamically during hover/active interaction or reserve for 1-2 persistently animated elements!'
          ],
          howItWorks: 'Skipping Layout & Paint for below-the-fold chunks cuts initial rendering work cleanly.',
          syntax: '.heavy-section {\n  content-visibility: auto;\n  contain-intrinsic-size: auto 320px;\n}',
          keyRules: ['Always pair `content-visibility: auto` with `contain-intrinsic-size` so scrollbars don’t jump!', 'Never put `* { will-change: transform; }` or overuse `will-change` on static items.', 'Prefer `transform` / `opacity` over animating `width`/`height`/`left`/`margin`.'],
          commonMistakes: ['Putting `will-change: transform` on every `.card` in a list (exhausts mobile GPU memory!).', 'Using `content-visibility: auto` without `contain-intrinsic-size` causing jittery scrollbar thumb heights.'],
          terminology: [{ term: 'content-visibility: auto', definition: 'CSS containment property deferring layout and painting of off-screen sections cleanly until scrolled near.' }],
          code: '.card {\n  content-visibility: auto;\n  contain-intrinsic-size: auto 90px;\n  margin: 16px;\n  padding: 16px;\n  background: #ffffff;\n  border: 1px solid #bae6fd;\n  border-radius: 14px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.badge { background: #0284c7; color: #fff; padding: 5px 12px; border-radius: 999px; font-size: 12px; }',
          expectedOutput: 'Containment-optimized card rendered',
          lineByLine: [
            { line: 'content-visibility: auto; contain-intrinsic-size: auto 90px;', explanation: 'Skips off-screen rendering cost while preserving smooth estimated scrollbar geometry.' }
          ],
          exercise: {
            title: 'Off-Screen Section Containment',
            question: 'Style `.card` with `content-visibility: auto; contain-intrinsic-size: auto 100px; background: #fff; padding: 14px;` cleanly.',
            requirements: ['Include content-visibility: auto paired with contain-intrinsic-size'],
            starterCode: '.card { display: flex; justify-content: space-between; }\n/* Add content-visibility optimization */\n',
            hint: '.card { display: flex; justify-content: space-between; content-visibility: auto; contain-intrinsic-size: auto 100px; background: #fff; padding: 14px; }',
            testCases: [{ input: '(none)', expectedOutput: 'Content visibility CSS rendered' }],
            solutionCode: '.card { display: flex; justify-content: space-between; content-visibility: auto; contain-intrinsic-size: auto 100px; background: #fff; padding: 14px; }',
            solutionExplanation: 'Defers layout/paint of off-screen cards while keeping scrollbar size stable.'
          },
          mcqs: [
            { q: 'Why MUST `contain-intrinsic-size: auto 300px` accompany `content-visibility: auto` on long page sections?', opts: ['Syntax rule', 'Gives browsers a placeholder height (`auto 300px`, remembering real height after visit!) so the scrollbar doesn’t shrink/jump wildly!', 'Enables Flexbox', 'Fixes fonts'], ans: 1, exp: '`auto <len>` remembers true rendered size once scrolled past too!' },
            { q: 'What bug hits web apps that sprinkle `will-change: transform` onto hundreds of static cards?', opts: ['Text blurs', 'Forces hundreds of dedicated GPU backing texture layers, exhausting mobile VRAM and degrading FPS!', 'Breaks clicks', 'Clears z-index'], ans: 1, exp: 'Use `will-change` strictly as a last-resort surgical hint.' },
            { q: 'Order of browser critical rendering stages from CSS parse to screen pixels?', opts: ['Paint -> Layout -> Style', 'Style -> Layout -> Paint -> Composite', 'Composite -> Layout -> Paint', 'Layout -> Style -> Paint'], ans: 1, exp: 'Compositor-only ops (`transform`, `opacity`) skip Layout and Paint!' },
            { q: 'Which CSS animation change triggers expensive Layout reflow on EVERY animation frame?', opts: ['`opacity: 0 -> 1`', '`height: 0px -> 200px` (`width`/`margin`/`top`)', '`transform: translateY(-4px)`', '`color` (Paint only)'], ans: 1, exp: 'Animate accordion opens cleanly via `grid-template-rows: 0fr -> 1fr` or `transform`!' },
            { q: 'Wait—modern CSS trick to smoothly animate height from `0` to `auto` without hardcoding `max-height: 999px`?', opts: ['`height: auto` transition everywhere already', '`grid-template-rows: 0fr` -> `1fr` (or `interpolate-size: allow-keywords` / `calc-size(auto)`)!', '`display: flex` transition', 'Impossible'], ans: 1, exp: 'CSS Grid `0fr -> 1fr` animates dynamic height cleanly without timing glitches of `max-height: 9999px`!' }
          ]
        },
        {
          id: 'css-accessibility-forms',
          title: 'Accessible CSS: `sr-only`, Focus Contrast, Forced Colors & Touch Targets',
          chapterTitle: 'Chapter 4: Craft & Performance',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['.sr-only screen-reader-only pattern cleanly without display: none!', 'Minimum 44x44px touch targets via padding', '@media (forced-colors: active) Windows High Contrast support', 'Avoid color-only status indicators'],
          shortSummary: 'Build visually clean yet accessible controls using `.sr-only` patterns, generous >= 44px mobile tap targets, and `transparent` borders preserving Windows High Contrast (`forced-colors`) outlines.',
          whyImportant: 'Replacing borders strictly with background colors makes buttons invisible completely in Windows High Contrast Mode unless a `1px solid transparent` border is kept!',
          realWorldUse: 'Compliant icon buttons, mobile tap controls, and accessible error state CSS.',
          explanation: [
            'Never hide screen-reader labels with `display: none` or `visibility: hidden` (hides from screen readers TOO!)—use `.sr-only` (`clip-path: inset(50%); position: absolute; width: 1px; height: 1px; overflow: hidden;`).',
            'Keeping a `1px solid transparent` border on ghost buttons renders invisible normally yet turns cleanly crisp in Windows High Contrast (`forced-colors: active`)!'
          ],
          howItWorks: 'High Contrast OS modes strip decorative `background-color`/`box-shadow` cleanly while honoring `border` outlines.',
          syntax: '.ghost-btn { border: 1px solid transparent; min-height: 44px; padding-inline: 16px; }',
          keyRules: ['Keep minimum tap targets `44px x 44px` (`24px+` WCAG 2.2 AA minimum; 44px mobile comfort).', 'Use `.sr-only`—never `display: none`—for screen-reader-only text.', 'Keep `1px solid transparent` border on borderless colored cards/buttons cleanly.'],
          commonMistakes: ['Putting `display: none` on `"Skip to content"` or icon label spans (breaks screen readers completely!).', 'Building tiny `16x16px` mobile icon buttons without padded hit areas (`min-height: 44px; min-width: 44px`).'],
          terminology: [{ term: 'forced-colors: active', definition: 'Media query active in Windows High Contrast / Forced Colors modes where user OS palette overrides backgrounds and shadows.' }],
          code: '.card {\n  margin: 16px;\n  padding: 16px;\n  background: #ffffff;\n  border: 2px solid #0284c7;\n  border-radius: 14px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.badge {\n  min-height: 36px;\n  display: inline-flex;\n  align-items: center;\n  background: #0369a1;\n  color: #ffffff;\n  border: 1px solid transparent;\n  padding: 6px 14px;\n  border-radius: 999px;\n  font-size: 12px;\n  font-weight: 700;\n}',
          expectedOutput: 'High-contrast accessible badge and card rendered',
          lineByLine: [
            { line: 'border: 1px solid transparent;', explanation: 'Invisible in standard UI while rendering crisp outlines cleanly in Forced Colors mode.' }
          ],
          exercise: {
            title: 'Forced-Colors & Tap-Ready Control',
            question: 'Style `.badge` with `min-height: 44px; display: inline-flex; align-items: center; padding-inline: 16px; border: 1px solid transparent; background: #0369a1; color: #fff;` cleanly.',
            requirements: ['Use min-height: 44px and border: 1px solid transparent'],
            starterCode: '/* Accessible 44px tap badge */\n',
            hint: '.badge { min-height: 44px; display: inline-flex; align-items: center; padding-inline: 16px; border: 1px solid transparent; background: #0369a1; color: #fff; border-radius: 999px; }',
            testCases: [{ input: '(none)', expectedOutput: 'Accessible tap target badge rendered' }],
            solutionCode: '.badge { min-height: 44px; display: inline-flex; align-items: center; padding-inline: 16px; border: 1px solid transparent; background: #0369a1; color: #fff; border-radius: 999px; }',
            solutionExplanation: 'Ensures generous mobile tap height alongside High Contrast edge visibility.'
          },
          mcqs: [
            { q: 'Why add `border: 1px solid transparent` onto borderless solid-background buttons?', opts: ['Adds 2px spacing only', 'Windows Forced Colors / High Contrast strips background fills, so `transparent` border turns visible crisp white/black edge!', 'Fixes hover', 'Needed by Grid'], ans: 1, exp: 'Preserves visible button boundaries automatically in High Contrast.' },
            { q: 'Why does `.sr-only { display: none; }` FAIL completely for screen-reader-only labels?', opts: ['Flashes on load', '`display: none` removes the node from the Accessibility Tree too, making it silent to screen readers!', 'Uses RAM', 'Slows CSS'], ans: 1, exp: 'Use visual 1px clipping + `clip-path: inset(50%)` instead.' },
            { q: 'Recommended comfortable mobile touch-target minimum size?', opts: ['`16px x 16px`', '`44px x 44px` (padded clickable hit area)', '`8px x 8px`', '`100px x 100px`'], ans: 1, exp: 'Matches Apple/WCAG AAA ergonomic finger target sizing.' },
            { q: 'What happens to `:focus-visible` ring if `border-radius: 999px` surrounds a button?', opts: ['Square corners', 'Modern browsers wrap `outline` smoothly along `border-radius` (add `outline-offset: 2px;` cleanly!)', 'Hides outline', 'Rotates outline'], ans: 1, exp: '`outline-offset: 2px` creates breathable separation.' },
            { q: 'What happens if `body { font-size: 16px }` uses `px` vs leaving root `%` / `1rem` untouched?', opts: ['Always smaller', 'Ignoring `px` on root `html` (`1rem`) respects users whose OS/browser default font size is set to `20px` or `24px`!', 'Breaks Flexbox', 'Same result'], ans: 1, exp: 'Always respect root user-configured default font scale.' }
          ]
        },
        {
          id: 'css-math-clamp-calc',
          title: 'CSS Math (`calc()`, `min()`, `max()`, `clamp()`) & Viewport Fluidity',
          chapterTitle: 'Chapter 4: Craft & Performance',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          subtopics: ['Mixed-unit calc(100% - 32px) syntax rules', 'Space around + and - mandatory in calc()!', 'min()/max() concise responsive sizing', 'Full-bleed breakout inside centered column (100vw trap fix!)'],
          shortSummary: 'Compute dynamic widths cleanly with `calc()`, `min()`, and `max()`, remember **mandatory whitespace around `+` / `-`**, and avoid `width: 100vw` horizontal scrollbar traps!',
          whyImportant: 'Writing `calc(100%-32px)` without spaces fails silently (treated as a single invalid unit!), and `width: 100vw` overflows Windows scrollbars by ~17px!',
          realWorldUse: 'Fluid padded cards (`width: min(100% - 2rem, 600px)`), full-bleed banners, and sticky header height math.',
          explanation: [
            '**`min(100% - 2rem, 600px)`**: replaces `width: 100%; max-width: 600px; margin-inline: auto;` AND adds 1rem mobile side padding cleanly in ONE line!',
            '**`calc()` Whitespace Rule**: `calc(100% - 16px)` REQUIRES spaces around `-` and `+` (`100%-16px` is invalid CSS!)!'
          ],
          howItWorks: 'Browser CSS math evaluates dynamically whenever viewport or container percentages change.',
          syntax: '.container {\n  width: min(100% - 2rem, 420px);\n  margin-inline: auto;\n}',
          keyRules: ['ALWAYS put spaces on both sides of `+` and `-` inside `calc()`!', 'Never use `width: 100vw` for full-width blocks (`width: 100%` avoids scrollbar overflow!).', 'Combine `min(100% - 2rem, 68ch)` for one-line centered responsive layouts.'],
          commonMistakes: ['Writing `calc(100%-16px)` (no spaces -> entire CSS property discarded silently!).', 'Writing `width: 100vw` on desktop Windows/Linux causing permanent horizontal scrollbars because `100vw` includes scrollbar width!'],
          terminology: [{ term: '100vw Scrollbar Bug', definition: 'Horizontal overflow caused because `100vw` counts OS scrollbar pixels (`~15-17px`) unlike `width: 100%`.' }],
          code: '.card {\n  width: min(100% - 32px, 340px);\n  margin-inline: auto;\n  margin-block: 16px;\n  padding: 16px;\n  background: #ffffff;\n  border: 1px solid #7dd3fc;\n  border-radius: 14px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.badge { background: #0284c7; color: #fff; padding: 5px 12px; border-radius: 999px; font-size: 12px; }',
          expectedOutput: 'One-line responsive min() centered card rendered',
          lineByLine: [
            { line: 'width: min(100% - 32px, 340px);', explanation: 'Caps at 340px on large viewports while maintaining 16px side breathing room on narrow mobile!' }
          ],
          exercise: {
            title: 'One-Line Fluid Centered Card',
            question: 'Style `.card` using `width: min(100% - 2rem, 360px); margin-inline: auto; padding: 14px; background: #fff;`.',
            requirements: ['Use min() with spaces around minus and margin-inline: auto'],
            starterCode: '.card { display: flex; justify-content: space-between; }\n/* Add min() responsive width + margin-inline: auto */\n',
            hint: '.card { display: flex; justify-content: space-between; width: min(100% - 2rem, 360px); margin-inline: auto; padding: 14px; background: #fff; }',
            testCases: [{ input: '(none)', expectedOutput: 'Fluid min() centered card rendered' }],
            solutionCode: '.card { display: flex; justify-content: space-between; width: min(100% - 2rem, 360px); margin-inline: auto; padding: 14px; background: #fff; }',
            solutionExplanation: 'Clean single-line responsive container formula.'
          },
          mcqs: [
            { q: 'Why does `width: calc(100%-24px);` silently get ignored by browsers?', opts: ['Cannot mix `%` and `px`', 'CSS `calc()` strictly requires whitespace around `+` and `-` operators (`100% - 24px`)!', 'Needs quotes', 'Deprecated'], ans: 1, exp: 'Missing spaces makes parser treat `100%-24px` as an invalid token.' },
            { q: 'Why does `width: 100vw` on a banner frequently trigger horizontal scrollbars on Windows/Linux?', opts: ['Font width', '`100vw` includes classic vertical scrollbar width (~17px), making it wider than `100%` of document viewport!', 'Padding bug', 'Box sizing'], ans: 1, exp: 'Use `width: 100%` cleanly instead.' },
            { q: 'What does `width: min(100% - 2rem, 600px); margin-inline: auto;` replace concisely?', opts: ['Flexbox', '`width: calc(100% - 2rem); max-width: 600px; margin-left: auto; margin-right: auto;`', 'Grid', 'Fixed px'], ans: 1, exp: 'Modern `min()` accepts math directly without nesting `calc(...)`!' },
            { q: 'Wait—inside `min(...)`, `max(...)`, and `clamp(...)`, do you need to wrap `+`/`-` inside `calc()`?', opts: ['Yes required', 'No! Math functions `min()`, `max()`, `clamp()` evaluate `+ - * /` directly inside their parentheses cleanly!', 'Only for `rem`', 'Only `*`'], ans: 1, exp: '`min(100% - 2rem, 500px)` works cleanly natively.' },
            { q: 'Why prefer `clamp(1.2rem, 2.5vw + 0.5rem, 2rem)` over step-wise `@media` font changes?', opts: ['Smaller DOM', 'Scales smoothly across every screen pixel width with zero awkward jumps at breakpoints', 'Skips layout', 'Disables zoom'], ans: 1, exp: 'Continuous fluid typography.' }
          ]
        },
        {
          id: 'css-scrollbars-printing-reset',
          title: 'Modern CSS Resets, Scroll Styling, Print Rules & Clean Craft',
          chapterTitle: 'Chapter 4: Craft & Performance',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          subtopics: ['Lean modern CSS reset (img display:block, inherit fonts on buttons/inputs!)', '@media print readable invoices & docs', 'Zero global reset * { margin: 0 } pitfalls', 'Consistent spacing scales & clean architecture'],
          shortSummary: 'Write a lean 20-line modern CSS reset (fixing inherited button/input fonts and `img { display: block; max-width: 100%; }`), support crisp `@media print` receipts, and avoid brittle `* { margin: 0; }`.',
          whyImportant: 'Form `<button>` and `<input>` elements do NOT inherit `body { font-family }` by default—leaving ugly system Arial/Times inside your clean app unless explicitly inherited in your reset!',
          realWorldUse: 'Clean starter stylesheets (`styles/reset.css`), printable invoices (`@media print`), and typography uniformity.',
          explanation: [
            '**Essential Modern Reset**: (1) `box-sizing: border-box`, (2) `img, svg, video { display: block; max-width: 100%; }`, (3) `input, button, textarea, select { font: inherit; }` (so buttons/inputs automatically match your typography!).',
            'Put `nav, .no-print { display: none; }` + clean black-on-white typography inside `@media print` for instant printable invoices!'
          ],
          howItWorks: 'Targeted element resets fix browser quirks cleanly without wiping useful heading/list defaults needlessly.',
          syntax: 'img, svg { display: block; max-width: 100%; }\nbutton, input, select, textarea { font: inherit; }',
          keyRules: ['ALWAYS include `input, button, textarea, select { font: inherit; }` in your base reset!', 'Set `img, picture, svg { display: block; max-width: 100%; }` to kill the 4px inline descender gap beneath images!', 'Avoid `* { margin: 0; padding: 0; }` globally; reset semantic tags intentionally (`h1, h2, p { margin: 0; }`).'],
          commonMistakes: ['Seeing 4px unexplained gap underneath card banner images (because `<img>` defaults to `display: inline` baseline text alignment!).', 'Forgetting `button { font: inherit; }` so buttons render default tiny system font instead of page font!'],
          terminology: [{ term: 'font: inherit Reset', definition: 'Rule copying body font-family, size, weight, and line-height onto `<button>`, `<input>`, and `<select>` controls.' }],
          code: 'button, input, textarea, select { font: inherit; }\n.card {\n  margin: 16px;\n  padding: 16px;\n  background: #ffffff;\n  border: 1px solid #bae6fd;\n  border-radius: 14px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.badge { background: #0284c7; color: #fff; padding: 5px 12px; border-radius: 999px; font-size: 12px; }',
          expectedOutput: 'Modern CSS reset card rendered',
          lineByLine: [
            { line: 'button, input, textarea, select { font: inherit; }', explanation: 'Makes form UI widgets inherit document typography seamlessly.' }
          ],
          exercise: {
            title: 'Clean Modern Reset Snippet',
            question: 'Write `*, *::before, *::after { box-sizing: border-box; }`, `img, svg { display: block; max-width: 100%; }`, and `button, input { font: inherit; }` cleanly.',
            requirements: ['Include border-box, block max-width media, and font: inherit form reset'],
            starterCode: '/* Modern lean 3-rule CSS reset */\n',
            hint: '*, *::before, *::after { box-sizing: border-box; }\nimg, svg { display: block; max-width: 100%; }\nbutton, input { font: inherit; }',
            testCases: [{ input: '(none)', expectedOutput: 'Clean CSS reset verified' }],
            solutionCode: '*, *::before, *::after { box-sizing: border-box; }\nimg, svg { display: block; max-width: 100%; }\nbutton, input { font: inherit; }',
            solutionExplanation: 'Eliminates sizing overflow, inline image gaps, and unstyled form fonts cleanly.'
          },
          mcqs: [
            { q: 'Why do `<img>` elements inside cards leave an annoying ~4px blank gap underneath them until `display: block` is added?', opts: ['Border padding', 'Images default to `display: inline` sitting on the text baseline reserving space below for descending letters like `g`, `y`!', 'Browser cache', 'Needs Flexbox'], ans: 1, exp: '`display: block` eliminates the inline descender gap cleanly.' },
            { q: 'Why does setting `body { font-family: Inter, sans-serif; }` STILL leave `<button>` and `<input>` rendering system Arial/Segoe UI?', opts: ['Specificity', 'Browsers’ user-agent stylesheets force system form styles rather than inheriting `font` unless `button, input, select, textarea { font: inherit; }` is added!', 'Missing font-weight', 'HTML bug'], ans: 1, exp: '`font: inherit` unifies interactive control typography immediately.' },
            { q: 'Why prefer `@media print` over generating heavy screenshots for invoices?', opts: ['Requires JS', 'Crisp vector PDF output cleanly hides navbars/ads (`display: none`) and breaks pages cleanly (`break-inside: avoid`)!', 'Works offline only', 'Faster animations'], ans: 1, exp: 'Keep `break-inside: avoid` on invoice line rows cleanly.' },
            { q: 'How do you preserve table/card headers or backgrounds nicely when users print via Chrome?', opts: ['No way', '`print-color-adjust: exact;` (alongside dark text fallback)', '`filter: invert(1)`', '`!important`'], ans: 1, exp: 'Overrides default browser ink-saving background strip on branded headers.' },
            { q: 'Why avoid blanket `* { margin: 0; padding: 0; }` on unlayered stylesheets?', opts: ['Slows parse 10x', 'Strips built-in spacing from `<dialog>`, `<ul>`, `<ol>`, and native controls indiscriminately rather than scoped elements cleanly', 'Breaks Grid', 'Invalid CSS'], ans: 1, exp: 'Scope element resets intentionally or layer with `@layer reset`.' }
          ]
        },
        {
          id: 'css-scroll-driven-modern',
          title: 'Modern CSS Ergonomics (`scrollbar-gutter`, `:empty`, `accent-color` & Forms)',
          chapterTitle: 'Chapter 4: Craft & Performance',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          subtopics: ['accent-color for rapid brand theme parity', 'caret-color cursor styling', ':empty hiding zero-item banners cleanly', 'user-select: none strictly for tiny drag handles (never body copy!)'],
          shortSummary: 'Polish interactive CSS details cleanly with `accent-color`, `caret-color`, `:empty` container collapse, and cautious `user-select` usage.',
          whyImportant: 'Global `user-select: none` stops users from copying error messages or code snippets—apply it only on interactive drag chips!',
          realWorldUse: 'Branded form inputs, clean auto-hiding alert wrappers (`:empty { display: none; }`), and drag-drop UI handles.',
          explanation: [
            '**:empty** hides empty wrapper alerts (`<div class="alert"></div>`) automatically without conditional JS markup—note even whitespace/newlines between tags disqualifies `:empty` (avoid extra whitespace inside empty alerts!).',
            'Keep text selectable (`user-select: text`) everywhere across articles and dashboards!'
          ],
          howItWorks: '`:empty` checks whether an element contains zero child elements and zero non-comment text nodes.',
          syntax: '.alert:empty { display: none; }\ninput { accent-color: #0284c7; caret-color: #0284c7; }',
          keyRules: ['Never apply `user-select: none` on `body` or main copy.', 'Remember whitespace/newlines break `:empty` (render truly empty elements `<div class="alert"></div>`).', 'Style native form focus/accents cleanly with `accent-color` and `caret-color`.'],
          commonMistakes: ['Formatting `<div class="banner">\n</div>` expecting `:empty` to match (whitespace text node invalidates `:empty`!).', 'Putting `user-select: none` on `body`, infuriating users trying to copy IDs or orders!'],
          terminology: [{ term: ':empty pseudo-class', definition: 'Matches elements with literally zero child nodes or text (including whitespace).' }],
          code: 'input { accent-color: #0284c7; caret-color: #0284c7; }\n.card {\n  margin: 16px;\n  padding: 16px;\n  background: #ffffff;\n  border: 1px solid #bae6fd;\n  border-radius: 14px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.badge { background: #0284c7; color: #fff; padding: 5px 12px; border-radius: 999px; font-size: 12px; }',
          expectedOutput: 'Modern CSS accent/form polish card rendered',
          lineByLine: [
            { line: 'accent-color: #0284c7; caret-color: #0284c7;', explanation: 'Themes checkboxes, radios, range bars, and cursor caret cleanly.' }
          ],
          exercise: {
            title: 'Auto-Hiding Empty Alert & Brand Caret',
            question: 'Write `.alert:empty { display: none; }` alongside `input, progress { accent-color: #0369a1; }` cleanly.',
            requirements: ['Include :empty hiding and accent-color branding'],
            starterCode: '/* Style .alert:empty and input accent-color */\n',
            hint: '.alert:empty { display: none; }\ninput, progress { accent-color: #0369a1; }',
            testCases: [{ input: '(none)', expectedOutput: 'Empty alert & accent CSS verified' }],
            solutionCode: '.alert:empty { display: none; }\ninput, progress { accent-color: #0369a1; }',
            solutionExplanation: 'Uses native `:empty` collapse and automatic `accent-color` control branding.'
          },
          mcqs: [
            { q: 'Why does `<div class="toast">  </div>` (containing 2 spaces) FAIL to match `.toast:empty`?', opts: ['Missing id', 'Any text node—including spaces or newlines—disqualifies `:empty`!', 'Only works `<span>`', 'Needs JS'], ans: 1, exp: 'Render `<div class="toast"></div>` tightly without internal whitespace.' },
            { q: 'Why avoid global `body { user-select: none; }`?', opts: ['Slows CSS', 'Prevents users from selecting and copying error IDs, addresses, or documentation snippets!', 'Breaks links', 'Disables touch scroll'], ans: 1, exp: 'Restrict `user-select: none` solely to drag/canvas handles.' },
            { q: 'What CSS property colors the blinking text insertion cursor inside `<input>` and `<textarea>`?', opts: ['`accent-color`', '`caret-color`', '`cursor`', '`outline-color`'], ans: 1, exp: '`caret-color` sets insertion caret color cleanly.' },
            { q: 'Which property colors native `<input type="checkbox">` ticks cleanly?', opts: ['`fill`', '`accent-color`', '`color`', '`border-color`'], ans: 1, exp: '`accent-color` adapts checkmarks automatically for contrast too!' },
            { q: 'What CSS property lets smooth anchor scrolling honor OS motion preferences safely?', opts: ['`scroll-behavior: smooth` everywhere unconditionally', 'Wrap `html { scroll-behavior: smooth; }` inside `@media (prefers-reduced-motion: no-preference)`!', 'Use JS `setInterval`', '`overflow: scroll`'], ans: 1, exp: 'Prevents dizzy long-distance scrolling for motion-sensitive users.' }
          ]
        },
        {
          id: 'css-typography-fonts',
          title: 'Web Typography: `font-display`, Line Measure & Variable Fonts',
          chapterTitle: 'Chapter 4: Modern CSS Engineering',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Readable 60ch measure', 'Fluid line-height & tabular-nums', 'font-display: swap vs optional', 'Variable axis interpolation'],
          shortSummary: 'Craft readable editorial typography using unitless `line-height`, `ch` measure caps, `tabular-nums`, and zero-FOIT `@font-face` loading.',
          whyImportant: 'Unstyled fallback flash (FOIT), shifting dashboard digits, and 120-character wide lines severely degrade reading speed and CLS.',
          realWorldUse: 'Financial pricing cards, article prose, code editors, and multi-language dashboards.',
          explanation: [
            'Always set unitless `line-height: 1.5` so nested headings/children recompute line spacing proportionally rather than inheriting raw pixels.',
            'Apply `font-variant-numeric: tabular-nums` to timers, prices, and table columns so digits share identical width and stop jittering on updates.'
          ],
          howItWorks: '`max-width: 65ch` limits paragraphs to ~65 zeros width—keeping eye sweeps fast and ergonomic without awkward horizontal jumps.',
          syntax: `.card { font-size: 0.95rem; line-height: 1.55; max-width: 65ch; }\n.badge { font-variant-numeric: tabular-nums; }`,
          keyRules: ['Always use unitless `line-height` values on base body styles.', 'Add `font-display: swap` inside custom `@font-face` rules so text renders immediately.'],
          commonMistakes: ['Setting `line-height: 24px` causes `40px` headings to vertically collide.', 'Omitting `tabular-nums` makes live counters bounce horizontally every second.'],
          terminology: [
            { term: 'ch unit', definition: 'Width of the `0` glyph in the active font—ideal for limiting readable prose line length.' },
            { term: 'tabular-nums', definition: 'OpenType feature forcing every numeric digit `0-9` into uniform fixed width.' }
          ],
          code: `.card { max-width: 60ch; line-height: 1.55; padding: 16px; border: 1px solid #cbd5e1; border-radius: 12px; font-family: system-ui, sans-serif; color: #0f172a; }\n.badge { font-variant-numeric: tabular-nums; background: #eff6ff; color: #1d4ed8; padding: 4px 10px; border-radius: 999px; font-weight: 700; }`,
          expectedOutput: 'Renders the card with ergonomic 60ch typography and aligned tabular badge numerals.',
          lineByLine: [
            { line: 'max-width: 60ch; line-height: 1.55;', explanation: 'Enforces ergonomic measure and scalable proportional leading.' },
            { line: 'font-variant-numeric: tabular-nums;', explanation: 'Locks numeral advance width cleanly inside badges.' }
          ],
          exercise: {
            title: 'Readable Prose Card with Tabular Badge',
            question: 'Style `.card` with `max-width: 60ch` and unitless `line-height: 1.5`, plus `.badge` with `font-variant-numeric: tabular-nums`.',
            requirements: ['Set unitless `line-height` and `ch` `max-width` on `.card`', 'Enable `tabular-nums` on `.badge`'],
            starterCode: `.card {\n  /* Add readable typography */\n}\n.badge {\n  /* Add tabular numbers */\n}`,
            hint: 'Use `line-height: 1.5; max-width: 60ch;` on `.card`.',
            testCases: [{ input: 'type', expectedOutput: 'Ergonomic typography' }],
            solutionCode: `.card { max-width: 60ch; line-height: 1.5; padding: 14px; border: 1px solid #e2e8f0; border-radius: 10px; }\n.badge { font-variant-numeric: tabular-nums; font-weight: 700; color: #0284c7; }`,
            solutionExplanation: 'Maintains readable paragraph line length and stable counter badge alignment.'
          },
          mcqs: [
            { q: 'Why prefer unitless `line-height: 1.5` over `line-height: 1.5em` or `24px`?', opts: ['Smaller CSS byte', 'Children inherit the raw `1.5` multiplier rather than a frozen parent pixel computation—so large headings still get 1.5x room!', 'Faster font parse', 'Works on SVG only'], ans: 1, exp: 'Inherited `1.5em` passes computed parent pixels downward rigidly.' },
            { q: 'What problem does `font-variant-numeric: tabular-nums;` fix immediately in dashboards and countdowns?', opts: ['Missing commas', 'Proportional digits like `1` vs `8` shifting column alignment and jittering horizontally every tick!', 'Dark contrast', 'Overflow clip'], ans: 1, exp: 'Makes all digits share uniform horizontal advance width cleanly.' },
            { q: 'Which `@font-face` descriptor avoids blank invisible text (FOIT) while a custom font downloads?', opts: ['`font-stretch: swap`', '`font-display: swap;`', '`font-preload: true`', '`visibility: visible`'], ans: 1, exp: 'Draws fallback text immediately and swaps once ready.' },
            { q: 'What does `max-width: 65ch` measure accurately across fonts?', opts: ['65 viewport width %', 'Roughly 65 average glyphs (`0` widths), preserving ideal reading line length cleanly!', '65 pixels', '65 characters stripped'], ans: 1, exp: 'Scales line measure directly with active font size.' },
            { q: 'Biggest Core Web Vitals win from loading 1 Variable Font file instead of 6 static weight files?', opts: ['Removes `<head>`', '1 HTTP request + matching weight metrics with zero weight-mismatch layout shifts!', 'Disables ligatures', 'Hides serif'], ans: 1, exp: 'Continuous weight/width axes live inside one single compact `.woff2` asset.' }
          ]
        },
        {
          id: 'css-responsive-images-media',
          title: 'Media Sizing: `object-fit`, `aspect-ratio` & `mix-blend-mode`',
          chapterTitle: 'Chapter 4: Modern CSS Engineering',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['aspect-ratio CLS reservation', 'object-fit cover vs contain', 'object-position focal point', 'Crisp card media containers'],
          shortSummary: 'Lock responsive media boxes cleanly with `aspect-ratio`, `object-fit`, and `max-inline-size: 100%` to eliminate distortion and Cumulative Layout Shift.',
          whyImportant: 'Unbounded images blow out mobile grids and jump content downward while downloading unless box ratios are declared in CSS.',
          realWorldUse: 'Product thumbnails, video embeds, avatar frames, and responsive card headers.',
          explanation: [
            '`aspect-ratio: 16 / 9` reserves exact vertical frame height even before images finish decoding, keeping CLS at zero.',
            '`object-fit: cover` fills rounded containers smoothly without stretching pixels, paired with `object-position: center top` for portraits.'
          ],
          howItWorks: 'The CSS box sizing algorithm computes missing height dynamically from available `width` multiplied by `aspect-ratio` cleanly prior to painting.',
          syntax: `.card { aspect-ratio: 16 / 9; overflow: hidden; border-radius: 14px; }\n.tile { object-fit: cover; width: 100%; height: 100%; }`,
          keyRules: ['Always cap images cleanly with `max-width: 100%; display: block;` in base resets.', 'Combine `aspect-ratio` + `object-fit: cover` rather than squishing mismatched photo dimensions.'],
          commonMistakes: ['Setting fixed `height: 200px` AND `width: 100%` WITHOUT `object-fit: cover` stretches faces distortedly!', 'Forgetting `display: block` leaves a mysterious 4px baseline gap below images.'],
          terminology: [
            { term: 'aspect-ratio', definition: 'Declares desired `width / height` box proportion so layout height reserves before download finishes.' },
            { term: 'object-fit: cover', definition: 'Scales replaced media cleanly to fill container without distortion, cropping excess edges.' }
          ],
          code: `.grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }\n.tile { aspect-ratio: 4 / 3; background: linear-gradient(135deg, #2563eb, #06b6d4); color: #fff; border-radius: 12px; display: grid; place-items: center; font: 700 13px system-ui; }`,
          expectedOutput: 'Renders uniform 4:3 locked gradient grid tiles cleanly inside mobile preview.',
          lineByLine: [
            { line: 'aspect-ratio: 4 / 3;', explanation: 'Locks each responsive grid tile cleanly to 4:3 proportions.' },
            { line: 'display: grid; place-items: center;', explanation: 'Centers tile overlay text symmetrically.' }
          ],
          exercise: {
            title: 'Aspect-Locked Responsive Card Frame',
            question: 'Style `.card` with `aspect-ratio: 16 / 9`, rounded `14px` corners, and crisp inner spacing.',
            requirements: ['Set `aspect-ratio: 16 / 9` on `.card`', 'Style `.badge` pill cleanly'],
            starterCode: `.card {\n  /* Lock 16:9 ratio */\n}\n.badge {\n  display: inline-block;\n}`,
            hint: 'Add `aspect-ratio: 16 / 9; border-radius: 14px; padding: 14px;` inside `.card`.',
            testCases: [{ input: 'media', expectedOutput: 'Aspect-locked card' }],
            solutionCode: `.card { aspect-ratio: 16 / 9; border-radius: 14px; padding: 14px; background: #f8fafc; border: 1px solid #cbd5e1; }\n.badge { display: inline-block; padding: 3px 9px; border-radius: 999px; background: #dcfce7; color: #166534; font-weight: 700; }`,
            solutionExplanation: 'Locks responsive ratio cleanly prior to content/media painting.'
          },
          mcqs: [
            { q: 'Why does `<img src="hero.jpg" style="width:100%; height:240px">` distort faces cleanly fixed by `object-fit: cover`?', opts: ['Low DPI', 'Stretching both width & height forces non-uniform scaling unless `object-fit: cover` preserves aspect ratio and crops edges!', 'Missing PNG', 'Overflow hidden'], ans: 1, exp: '`object-fit: cover` maintains natural aspect ratio cleanly.' },
            { q: 'Which CSS property stops layout jumps above-the-fold by declaring media proportions purely in CSS?', opts: ['`min-height`', '`aspect-ratio: 16 / 9`', '`z-index: 1`', '`will-change`'], ans: 1, exp: 'Browser reserves exact frame height instantly during initial layout.' },
            { q: 'Why do base CSS resets declare `img { display: block; max-width: 100%; }`?', opts: ['Center align', '`display: block` removes the inline descender gap below images, and `max-width: 100%` stops container overflow!', 'Loads WebP', 'Skips alt'], ans: 1, exp: 'Eliminates two classic layout headaches globally.' },
            { q: 'Difference between `object-fit: contain` vs `cover`?', opts: ['Identical', '`contain` fits the ENTIRE image inside the box (letterboxing if mismatched); `cover` fills the box completely by cropping edges!', 'Contain zooms', 'Cover adds shadow'], ans: 1, exp: 'Use `contain` for product logos/charts and `cover` for photos/banners.' },
            { q: 'Which companion property ensures a cropped portrait `object-fit: cover` keeps faces near the top visible instead of slicing heads off?', opts: ['`align-self: top`', '`object-position: center 20%;` (or `top`)', '`text-align: top`', '`clip-path`'], ans: 1, exp: '`object-position` pins the focal coordinate cleanly inside the crop box.' }
          ]
        }
      ]
    },
    {
      id: 'css-m5-projects-interview',
      title: 'Module 5: Projects & Frontend CSS Interview Prep',
      description: 'Senior CSS architecture interview prep plus Beginner, Intermediate, and Capstone CSS3 projects.',
      topics: [
        {
          id: 'css-interview-prep',
          title: 'Top CSS3 Interview Questions (Box Model, Specificity/@layer, Flex/Grid, Stacking)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['Box-sizing border-box & margin collapse', 'Stacking context triggers (transform/opacity/isolation)', 'Flex min-width: 0 & Grid minmax(0, 1fr)', 'Compositor transforms vs Layout reflows'],
          shortSummary: 'Master practical CSS interview questions: why `z-index: 9999` gets trapped, fixing `1fr` Grid overflow with `minmax(0, 1fr)`, `@layer` overrides, and Layout vs Composite properties.',
          whyImportant: 'Explaining browser rendering internals (`Layout -> Paint -> Composite` + Stacking Contexts) sets senior frontend candidates apart cleanly.',
          realWorldUse: 'Frontend architecture interviews, UI bugs triage, and Lighthouse CLS/INP speedups.',
          explanation: [
            'Top CSS debugging concepts: (1) Stacking Context traps (`transform`, `opacity < 1`, `isolation: isolate`), (2) Grid `1fr` blowout -> `minmax(0, 1fr)` / Flex -> `min-width: 0`, (3) `overflow: clip` preserving `position: sticky`, and (4) `@layer` winning before selector specificity!'
          ],
          howItWorks: 'Combining browser Layout/Composite awareness with modern baseline CSS features yields lean, resilient UIs.',
          syntax: '/* Interview core: border-box + minmax(0, 1fr) + isolation: isolate + transform/opacity */',
          keyRules: ['Know exact stacking-context creators (`transform`, `filter`, `opacity < 1`, `isolation: isolate`).', 'Explain `1fr` (`minmax(auto, 1fr)`) vs `minmax(0, 1fr)`.', 'Know `overflow: hidden` breaking `sticky` vs `overflow: clip`.'],
          commonMistakes: ['Claiming `#id` inside `@layer base` beats `.class` in later `@layer utilities`.', 'Forgetting `min-width: 0` when ellipsis truncates inside Flexbox.'],
          terminology: [{ term: 'CSS Grid Blowout', definition: 'Unwanted horizontal expansion of `1fr` tracks containing wide unbreakable children until fixed via `minmax(0, 1fr)`.' }],
          code: '*, *::before, *::after { box-sizing: border-box; }\n.card {\n  isolation: isolate;\n  margin: 16px;\n  padding: 16px;\n  background: #ffffff;\n  border: 1px solid #7dd3fc;\n  border-radius: 14px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.badge { background: #0284c7; color: #fff; padding: 5px 12px; border-radius: 999px; font-size: 12px; transition: transform 0.2s; }\n.badge:hover { transform: translateY(-2px); }',
          expectedOutput: 'CSS Interview architecture card rendered',
          lineByLine: [
            { line: 'box-sizing: border-box; isolation: isolate; transform:', explanation: 'Demonstrates 3 top interview fundamentals in one crisp component.' }
          ],
          exercise: {
            title: 'Production Hardened Card Container',
            question: 'Write a card layout enforcing `box-sizing: border-box;`, `isolation: isolate;`, `overflow: clip;`, and `grid-template-columns: repeat(2, minmax(0, 1fr));` on `.grid` cleanly.',
            requirements: ['Include border-box, isolation: isolate, overflow: clip, and minmax(0, 1fr)'],
            starterCode: '/* Harden .grid + .tile against overflow and z-index leaks */\n',
            hint: '*, *::before, *::after { box-sizing: border-box; }\n.grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; padding: 14px; }\n.tile { isolation: isolate; overflow: clip; background: #fff; padding: 12px; border-radius: 12px; }',
            testCases: [{ input: '(none)', expectedOutput: 'Hardened CSS Grid rendered' }],
            solutionCode: '*, *::before, *::after { box-sizing: border-box; }\n.grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; padding: 14px; }\n.tile { isolation: isolate; overflow: clip; background: #fff; padding: 12px; border-radius: 12px; }',
            solutionExplanation: 'Prevents blowout, stacking leaks, and sticky traps simultaneously.'
          },
          mcqs: [
            { q: 'Why does `.tile { isolation: isolate; }` help component libraries?', opts: ['Adds GPU blur', 'Creates clean local stacking context so internal overlays don’t escape or tangle with external navbars/popovers!', 'Disables margin', 'Makes border-box'], ans: 1, exp: 'Stacking containment with zero visual side effects.' },
            { q: 'Which two properties let you shrink truncated text cleanly inside Flex vs Grid columns?', opts: ['`float` / `clear`', 'Flex item `min-width: 0;` and Grid track `minmax(0, 1fr)`!', '`width: 0`', '`z-index: 1`'], ans: 1, exp: 'Overrides default `auto` minimum content sizes.' },
            { q: 'Why did `position: sticky; top: 0` stop sticking after adding `overflow-x: hidden` on `<body>`?', opts: ['Browser glitch', 'Setting `overflow` to `hidden` turns the ancestor into a scroll container; use **`overflow-x: clip`** instead!', 'Needs fixed', 'Wrong z-index'], ans: 1, exp: '`clip` cuts overflow safely without creating a scroll container.' },
            { q: 'Which property triggers expensive **Layout + Paint + Composite** when transitioned on hover?', opts: ['`opacity`', '`padding-left: 16px -> 24px`', '`transform: translateX(8px)`', '`color` (Paint + Composite)'], ans: 1, exp: 'Prefer `transform: translateX(8px)` cleanly!' },
            { q: 'In `@layer base, overrides;`, why does `@layer overrides { .btn { color: green; } }` beat `@layer base { #nav .btn.primary { color: red; } }`?', opts: ['Green comes second alphabetically', 'Cascade `@layer` precedence runs BEFORE selector specificity checks!', 'ID is zeroed', 'Inline override'], ans: 1, exp: 'Declared layer ordering cleanly dominates specificity.' }
          ]
        },
        {
          id: 'css-project-beginner',
          title: 'Project 1 (Beginner): Tokenized Responsive Mobile Card Component',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: [':root design tokens & border-box reset', 'Flexbox space-between header & non-shrinking pill', 'Layered crisp border + subtle shadow', 'Touch-safe hover lift (`@media (hover: hover)`)'],
          shortSummary: 'Build a reusable, crisp SaaS mobile card combining `:root` variables, `border-box`, Flexbox header spacing, layered border shadow, and touch-safe GPU `transform` hover.',
          whyImportant: 'Teaches production card craftsmanship without relying on bloated frameworks.',
          realWorldUse: 'Dashboard summary cards, profile rows, and pricing item headers.',
          explanation: [
            'Combines `:root` palette tokens, global `border-box`, Flexbox `justify-content: space-between; align-items: center; gap: 12px;`, non-shrinking `.badge`, and `@media (hover: hover)` GPU hover lift.'
          ],
          howItWorks: 'Renders natively on the Mobile Screen frame (`375px` and `330px`) without clipping.',
          syntax: '.card { display: flex; justify-content: space-between; align-items: center; }',
          keyRules: ['Include `border-box` reset.', 'Protect `.badge` with `flex-shrink: 0`.', 'Wrap pointer-only hover animations in `@media (hover: hover)`.'],
          commonMistakes: ['Omitting `flex-shrink: 0` so status badge wraps onto multiple cramped lines.', 'Animating heavy box-shadow blur instead of `transform`.'],
          terminology: [{ term: 'Card Component Tokens', definition: 'Scoped `--card-*` custom properties controlling surface, radius, border, and elevation uniformly.' }],
          code: '*, *::before, *::after { box-sizing: border-box; }\n:root { --surface: #ffffff; --border: #bae6fd; --accent: #0284c7; }\n.card {\n  width: min(100% - 32px, 340px);\n  margin: 16px auto;\n  padding: 16px;\n  background: var(--surface);\n  border: 1px solid var(--border);\n  border-radius: 16px;\n  box-shadow: 0 4px 14px rgb(2 132 199 / 0.08);\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n  transition: transform 0.2s ease;\n}\n@media (hover: hover) { .card:hover { transform: translateY(-2px); } }\n.badge { flex-shrink: 0; background: var(--accent); color: #fff; padding: 5px 12px; border-radius: 999px; font-size: 12px; font-weight: 700; }',
          expectedOutput: 'Tokenized Flexbox mobile card rendered',
          lineByLine: [
            { line: 'width: min(100% - 32px, 340px); margin: 16px auto;', explanation: 'Fluid centered width cleanly responsive across 330px/375px viewports.' }
          ],
          exercise: {
            title: 'Production Card Theme',
            question: 'Style `.card` with `width: min(100% - 32px, 340px); margin: 16px auto; padding: 16px; border-radius: 14px; background: #fff;` and `.badge` with `flex-shrink: 0; background: #0284c7; color: #fff;`.',
            requirements: ['Use min() width centering, border-radius, and flex-shrink: 0'],
            starterCode: '/* Complete card + badge styles */\n',
            hint: '.card { width: min(100% - 32px, 340px); margin: 16px auto; padding: 16px; border-radius: 14px; background: #fff; border: 1px solid #bae6fd; display: flex; justify-content: space-between; align-items: center; }\n.badge { flex-shrink: 0; background: #0284c7; color: #fff; padding: 5px 12px; border-radius: 999px; }',
            testCases: [{ input: '(none)', expectedOutput: 'Mobile card project rendered' }],
            solutionCode: '.card { width: min(100% - 32px, 340px); margin: 16px auto; padding: 16px; border-radius: 14px; background: #fff; border: 1px solid #bae6fd; display: flex; justify-content: space-between; align-items: center; }\n.badge { flex-shrink: 0; background: #0284c7; color: #fff; padding: 5px 12px; border-radius: 999px; }',
            solutionExplanation: 'Clean mobile-safe Flexbox card with fluid margins.'
          },
          mcqs: [
            { q: 'Why combine `margin: 16px auto` with `width: min(100% - 32px, 340px)`?', opts: ['Needs JS', 'Keeps exact 16px side breathing room cleanly below 372px while capping cleanly at 340px wider!', 'Creates Flexbox', 'Hides overflow'], ans: 1, exp: 'Zero media queries required.' },
            { q: 'What preserves `.badge` proportions cleanly if the left title spans 4 words?', opts: ['`flex: 1`', '`flex-shrink: 0` on `.badge`', '`position: fixed`', '`display: block`'], ans: 1, exp: 'Prevents squishing the badge.' },
            { q: 'Why wrap `.card:hover { transform: translateY(-2px); }` inside `@media (hover: hover)`?', opts: ['Enables GPU', 'Stops touch devices from locking cards visually lifted after a single tap!', 'Fixes border', 'Works IE8'], ans: 1, exp: 'Touch-safe pointer interaction.' },
            { q: 'Why include `border: 1px solid var(--border)` alongside `box-shadow`?', opts: ['Adds 2px margin', 'Keeps card edge sharp in Forced Colors / Dark Mode even when shadows blend away', 'Faster font', 'Disables clip'], ans: 1, exp: 'Sharp edge definition across themes.' },
            { q: 'Which CSS property ensures `padding: 16px` doesn’t expand total width beyond `min(...)`?', opts: ['`overflow: hidden`', '`box-sizing: border-box;`', '`flex-grow: 0`', '`margin: 0`'], ans: 1, exp: 'Essential Box Model hygiene.' }
          ]
        },
        {
          id: 'css-project-intermediate',
          title: 'Project 2 (Intermediate): Zero-Breakpoint Responsive KPI Tile Grid',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['CSS Grid repeat(auto-fit, minmax(min(100%, 140px), 1fr))', 'Blowout-safe tiles with logical padding', '::before accent strip & hover focus-visible rings', 'Smooth mobile-safe transitions'],
          shortSummary: 'Create a responsive KPI tile dashboard grid using `auto-fit` + `minmax(min(100%, 140px), 1fr)`, accent `::before` indicator bars, and crisp accessible focus states.',
          whyImportant: 'Adapts cleanly from 1-column tiny screens to 2x2 phone grids to 4-column desktop rows with zero media queries!',
          realWorldUse: 'Telemetry overview tiles, analytics stats rows, and portfolio skill blocks.',
          explanation: [
            'Combines Grid `repeat(auto-fit, minmax(min(100%, 140px), 1fr))`, `gap: 12px`, `isolation: isolate`, `.tile::before` top accent border, and `:focus-visible` outline rings.'
          ],
          howItWorks: 'Grid tracks pack naturally into optimal column counts across viewport widths.',
          syntax: '.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 1fr)); gap: 12px; }',
          keyRules: ['Use `min(100%, 140px)` to prevent tiny-screen overflow.', 'Style decorative top stripes cleanly with `.tile::before` or `border-top` without extra HTML tags.', 'Keep `outline-offset: 2px` on `:focus-visible`.'],
          commonMistakes: ['Omitting `min(100%, ...)` inside `minmax()`, overflowing widths < 140px.', 'Putting fixed `height: 80px` on text tiles causing multi-line clipping (`min-height` scales safely!).'],
          terminology: [{ term: 'Intrinsic Grid Responsiveness', definition: 'Layout column sizing determined cleanly by available container width and minimum track constraints instead of static breakpoints.' }],
          code: '*, *::before, *::after { box-sizing: border-box; }\n.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 1fr));\n  gap: 12px;\n  padding: 16px;\n}\n.tile {\n  position: relative;\n  overflow: clip;\n  background: #ffffff;\n  border: 1px solid #bae6fd;\n  border-top: 3px solid #0284c7;\n  border-radius: 12px;\n  padding: 14px;\n  font-size: 13px;\n  font-weight: 700;\n  color: #0f172a;\n  box-shadow: 0 2px 8px rgb(15 23 42 / 0.04);\n}',
          expectedOutput: 'Zero-breakpoint responsive KPI grid rendered',
          lineByLine: [
            { line: 'grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 1fr));', explanation: 'Computes 2 columns at 375px smoothly.' },
            { line: 'border-top: 3px solid #0284c7;', explanation: 'Adds crisp accent strip cleanly on top edge.' }
          ],
          exercise: {
            title: 'Auto-Fit Metric Tiles',
            question: 'Style `.grid` with `display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 1fr)); gap: 12px; padding: 14px;` and `.tile` with `border-top: 3px solid #0369a1; background: #fff; padding: 12px; border-radius: 10px;`.',
            requirements: ['Use auto-fit + minmax(min(100%, 140px), 1fr) and border-top accent'],
            starterCode: '/* Complete responsive .grid and .tile */\n',
            hint: '.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 1fr)); gap: 12px; padding: 14px; }\n.tile { border-top: 3px solid #0369a1; background: #fff; padding: 12px; border-radius: 10px; border-inline: 1px solid #cbd5e1; border-bottom: 1px solid #cbd5e1; }',
            testCases: [{ input: '(none)', expectedOutput: 'Auto-fit KPI Grid rendered' }],
            solutionCode: '.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 1fr)); gap: 12px; padding: 14px; }\n.tile { border-top: 3px solid #0369a1; background: #fff; padding: 12px; border-radius: 10px; border-inline: 1px solid #cbd5e1; border-bottom: 1px solid #cbd5e1; }',
            solutionExplanation: 'Fluid zero-media-query grid with crisp top accent borders.'
          },
          mcqs: [
            { q: 'Why write `min-height: 84px` instead of `height: 84px` on responsive text metric tiles?', opts: ['Faster', 'Allows tiles to expand vertically cleanly if text scales to 200% or wraps onto two lines!', 'Centers text', 'Skips padding'], ans: 1, exp: 'Fixed `height` slices enlarged accessibility text!' },
            { q: 'How many `.tile` columns fit inside a `375px` screen when padding is `16px` (`343px` inner) and `minmax(min(100%, 140px), 1fr)` with `gap: 12px`?', opts: ['1', '`2` (`140 + 12 + 140 = 292 <= 343`)!', '3 (`140*3 + 24 = 444 > 343`)', '4'], ans: 1, exp: 'Fits cleanly as a 2x2 grid on phones!' },
            { q: 'What happens to `.tile` widths if ONLY 1 tile exists in `.grid` under `auto-fit` vs `auto-fill`?', opts: ['Same size', '`auto-fit` stretches that 1 tile across the entire row; `auto-fill` keeps it at 1 column fraction leaving space on right!', 'Disappears', 'Wraps'], ans: 1, exp: 'Choose intentionally based on desired single-item alignment.' },
            { q: 'How does `overflow: clip` keep `.tile { border-radius: 12px; }` crisp if an inner bar extends to the edge?', opts: ['Adds scrollbar', 'Clips edge paint cleanly to the `12px` radius without creating a scroll container', 'Zeroes width', 'Hides text'], ans: 1, exp: 'Clean edge masking.' },
            { q: 'Which order sets border-top thickness cleanly overriding a shorthand `border: 1px solid`?', opts: ['`border-top` FIRST then `border`', '`border: 1px solid #cbd5e1;` FIRST, then `border-top: 3px solid #0284c7;` AFTER!', 'Alphabetical', 'Needs `!important`'], ans: 1, exp: '`border:` resets all 4 sides—put overrides right after shorthand!' }
          ]
        },
        {
          id: 'css-project-capstone',
          title: 'Project 3 (Capstone): Complete `@layer` + Dark-Mode + Container-Query UI System',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 10,
          subtopics: ['@layer reset, tokens, components cascade order', 'Dark/Light prefers-color-scheme semantic tokens', 'Native CSS nesting + GPU ::before status animation', 'Reduced-motion & forced-colors guardrails'],
          shortSummary: 'Synthesize modern CSS architecture cleanly into a layered micro design system: `@layer reset, tokens, components`, semantic dark/light tokens, native nesting, animated GPU status indicator, and accessibility fallbacks.',
          whyImportant: 'Demonstrates clean, maintainable CSS systems ready for large multi-team web apps with zero specificity wars.',
          realWorldUse: 'Company design system CSS foundations, Tailwind/PostCSS-free modern frontends, and accessible SaaS themes.',
          explanation: [
            'Combines `@layer reset, tokens, components;` priority ordering, `:root` semantic Light/Dark tokens, native nested `.card` + `.badge::before` live pulse, `isolation: isolate`, and `@media (prefers-reduced-motion: reduce)`.'
          ],
          howItWorks: 'Layers separate reset rules cleanly from tokenized component styles so every override remains flat and predictable.',
          syntax: '@layer reset, tokens, components;\n@layer components { .card { ... } }',
          keyRules: ['Keep `@layer` order declared upfront at line 1 of the entry stylesheet.', 'Respect `prefers-reduced-motion` and `forced-colors` (`1px solid transparent`).', 'Keep all animations compositor-only (`transform`, `opacity`).'],
          commonMistakes: ['Adding unlayered resets *after* `@layer` blocks (unlayered rules unintentionally override `@layer` rules!).', 'Hardcoding hex colors inside `.card` instead of referencing semantic `var(--*)` tokens.'],
          terminology: [{ term: 'Layered CSS Design System', definition: 'Cascade architecture isolating resets, tokens, and components inside explicit `@layer` precedence tiers.' }],
          code: '@layer reset, tokens, components;\n@layer reset { *, *::before, *::after { box-sizing: border-box; } }\n@layer tokens {\n  :root { --bg: #ffffff; --ink: #0f172a; --muted: #bae6fd; --brand: #0284c7; }\n  @media (prefers-color-scheme: dark) {\n    :root { --bg: #0f172a; --ink: #f8fafc; --muted: #1e293b; --brand: #38bdf8; }\n  }\n}\n@layer components {\n  @keyframes beacon { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.25); opacity: 0.7; } }\n  .card {\n    isolation: isolate; width: min(100% - 32px, 340px); margin: 16px auto; padding: 16px;\n    background: var(--bg); color: var(--ink); border: 1px solid var(--muted); border-radius: 16px;\n    display: flex; justify-content: space-between; align-items: center; gap: 12px;\n  }\n  .badge {\n    display: inline-flex; align-items: center; gap: 6px; flex-shrink: 0;\n    background: var(--brand); color: #0f172a; border: 1px solid transparent;\n    padding: 5px 12px; border-radius: 999px; font-size: 12px; font-weight: 700;\n    &::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: #22c55e; animation: beacon 1.8s infinite; }\n  }\n  @media (prefers-reduced-motion: reduce) { .badge::before { animation: none; } }\n}',
          expectedOutput: 'Complete Layered Dark-Mode CSS Architecture rendered',
          lineByLine: [
            { line: '@layer reset, tokens, components;', explanation: 'Guarantees deterministic cascade priority across the entire system.' },
            { line: '&::before { ... animation: beacon ... } + @media (prefers-reduced-motion)', explanation: 'GPU-only live status beacon with accessibility motion fallback.' }
          ],
          exercise: {
            title: 'Layered Tokenized Component Core',
            question: 'Create `@layer reset, components;` setting `border-box` in `reset`, and inside `@layer components` define `.card` using `--brand` token + `@media (prefers-reduced-motion: reduce)` safeguard.',
            requirements: ['Use @layer order, semantic CSS variable, and prefers-reduced-motion rule'],
            starterCode: '@layer reset, components;\n/* Implement reset and components layers cleanly */\n',
            hint: '@layer reset, components;\n@layer reset { *, *::before, *::after { box-sizing: border-box; } }\n@layer components { :root { --brand: #0284c7; } .card { margin: 16px; padding: 16px; background: #fff; border: 1px solid var(--brand); display: flex; justify-content: space-between; } @media (prefers-reduced-motion: reduce) { * { animation: none; } } }',
            testCases: [{ input: '(none)', expectedOutput: 'Layered design system CSS rendered' }],
            solutionCode: '@layer reset, components;\n@layer reset { *, *::before, *::after { box-sizing: border-box; } }\n@layer components { :root { --brand: #0284c7; } .card { margin: 16px; padding: 16px; background: #fff; border: 1px solid var(--brand); display: flex; justify-content: space-between; } @media (prefers-reduced-motion: reduce) { * { animation: none; } } }',
            solutionExplanation: 'Produces predictable layered overrides with accessibility motion safety.'
          },
          mcqs: [
            { q: 'Why declare `@layer reset, tokens, components;` at line 1 BEFORE writing `@layer` blocks?', opts: ['Required parser check', 'Locks exact ascending cascade priority upfront regardless of which CSS file loads in any order later!', 'Enables variables', 'Makes CSS faster'], ans: 1, exp: 'Single line locks module ordering globally.' },
            { q: 'What happens if a teammate adds an unlayered `div { border: none; }` AFTER your `@layer components { .card { border: 1px solid ...; } }`?', opts: ['`components` wins', 'Unlayered normal CSS ALWAYS overrides layered rules (`div { border: none }` wins!!)—keep everything in `@layer`!', 'Throws error', 'Ignored'], ans: 1, exp: 'Consistent layering avoids accidental unlayered overrides.' },
            { q: 'Why disable `.badge::before { animation: none; }` inside `@media (prefers-reduced-motion: reduce)`?', opts: ['Saves battery', 'Protects users with motion sensitivity cleanly without removing static status UI', 'Faster paint', 'Breaks opacity'], ans: 1, exp: 'Honors OS accessibility preferences seamlessly.' },
            { q: 'Why use `isolation: isolate` alongside `:root` design tokens inside `.card`?', opts: ['Enables nesting', 'Prevents child `z-index` layering conflicts while cleanly inheriting semantic tokens', 'Disables dark mode', 'Forces flexbox'], ans: 1, exp: 'Cleanly encapsulates both visual tokens and stacking layers.' },
            { q: 'Notice `&::before` nested directly inside `.badge`: which CSS features did the capstone combine cleanly without Sass?', opts: ['Mixin + Extend', 'Cascade `@layer`, CSS Variables, Native CSS Nesting (`&::before`), Logical/Min sizing, and Media Queries!', 'Sass partials', 'BEM mixins'], ans: 1, exp: 'Modern native CSS matches classic preprocessors with zero compile overhead.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'css-proj-card',
      title: 'Tokenized Mobile Card Component',
      difficulty: 'Beginner',
      overview: 'Build a reusable, touch-safe mobile card using `:root` tokens, `border-box`, `min()` fluid width, Flexbox spacing, and `transform` hover lift.',
      objectives: ['Prevent overflow via `border-box` and `flex-shrink: 0`', 'Isolate pointer hover inside `@media (hover: hover)`'],
      requiredConcepts: [':root variables', 'box-sizing: border-box', 'Flexbox gap', 'GPU transform'],
      steps: ['Declare semantic `:root` surface tokens.', 'Apply `width: min(100% - 32px, 340px); margin: 16px auto;`.', 'Style non-shrinking badge and `@media (hover: hover)` lift.'],
      sourceCode: '*, *::before, *::after { box-sizing: border-box; }\n:root { --bg: #fff; --brand: #0284c7; }\n.card { width: min(100% - 32px, 340px); margin: 16px auto; padding: 16px; background: var(--bg); border: 1px solid #bae6fd; border-radius: 14px; display: flex; justify-content: space-between; align-items: center; }\n.badge { flex-shrink: 0; background: var(--brand); color: #fff; padding: 5px 12px; border-radius: 999px; font-size: 12px; }',
      expectedResult: 'Tokenized Flexbox mobile card rendered',
      explanation: 'Zero-overflow responsive card pattern rendered live in the 375px phone viewport.',
      extensions: ['Add `@media (prefers-color-scheme: dark)` surface/text swap.', 'Add `:focus-visible` outline offset cleanly.'],
      languageLabel: 'CSS'
    },
    {
      id: 'css-proj-grid',
      title: 'Zero-Breakpoint Responsive KPI Grid',
      difficulty: 'Intermediate',
      overview: 'Build an intrinsic responsive CSS Grid dashboard tiling cleanly across 330px–desktop viewports without media query breakpoints.',
      objectives: ['Use `repeat(auto-fit, minmax(min(100%, 140px), 1fr))`', 'Avoid `1fr` Grid blowout cleanly'],
      requiredConcepts: ['CSS Grid', 'auto-fit', 'min(100%, ...)', 'overflow: clip'],
      steps: ['Create `.grid` track template with `gap: 12px`.', 'Add `border-top` accent stripe onto `.tile`.', 'Verify 2-column mobile wrap and crisp shadows.'],
      sourceCode: '.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 1fr)); gap: 12px; padding: 16px; }\n.tile { background: #fff; border: 1px solid #bae6fd; border-top: 3px solid #0284c7; border-radius: 12px; padding: 14px; font-weight: 700; font-size: 13px; }',
      expectedResult: 'Auto-fit KPI Grid rendered',
      explanation: 'Adapts cleanly across widths with zero breakpoints or overflow.',
      extensions: ['Pair with `@container` internal tile wrapping.', 'Add `grid-template-rows: subgrid` across aligned tiles.'],
      languageLabel: 'CSS'
    },
    {
      id: 'css-proj-system',
      title: '@layer + Dark Mode Design System',
      difficulty: 'Advanced',
      overview: 'Architect a layered CSS design system uniting `@layer reset, tokens, components`, Dark Mode tokens, native `&` nesting, and `prefers-reduced-motion` safety.',
      objectives: ['Control cascade cleanly without `!important`', 'Respect Dark Mode, High Contrast, and Reduced Motion preferences'],
      requiredConcepts: ['@layer', 'Semantic tokens', 'Native CSS nesting', 'prefers-reduced-motion'],
      steps: ['Declare `@layer reset, tokens, components;` at top.', 'Define Light/Dark `:root` role tokens.', 'Build nested `.card` / `.badge::before` beacon with motion guard.'],
      sourceCode: '@layer reset, tokens, components;\n@layer reset { *, *::before, *::after { box-sizing: border-box; } }\n@layer tokens { :root { --bg: #fff; --brand: #0284c7; } }\n@layer components { .card { margin: 16px; padding: 16px; background: var(--bg); border: 1px solid #bae6fd; border-radius: 14px; display: flex; justify-content: space-between; align-items: center; & .badge { background: var(--brand); color: #fff; padding: 5px 12px; border-radius: 999px; font-size: 12px; } } }',
      expectedResult: 'Layered Design System CSS rendered',
      explanation: 'Modern native CSS architecture cleanly separating resets, tokens, and nested components.',
      extensions: ['Add `light-dark()` color pairs with `color-scheme: light dark`.', 'Add `content-visibility: auto` on large catalog containers.'],
      languageLabel: 'CSS'
    }
  ]
};
