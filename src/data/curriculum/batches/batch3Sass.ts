import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch3SassCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('CSS', 'css', [
    {
      id: 'sass-m1-modules-mixins',
      title: 'Module 1: Modern Dart Sass (`@use`, `@forward`), Nesting & `@mixin` Foundations',
      description: 'Understand modern @use namespaces over deprecated @import, safe shallow nesting, @mixin parameters & @content, and compile-time vs CSS variables.',
      topics: [
        {
          id: 'sass-use-modules',
          title: 'Modern `@use` & `@forward` Module System (Replacing `@import`)',
          chapterTitle: 'Chapter 1: Dart Sass Modules',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['Why @import is deprecated in Dart Sass', 'Scoped namespaces (@use "tokens" as t)', 'Barrels via @forward', 'Private _helper members'],
          shortSummary: 'Organize multi-file SCSS architectures cleanly using `@use` namespaces and `@forward` barrel entrypoints instead of legacy deprecated `@import`.',
          whyImportant: 'Legacy `@import` pollutes global scope across files, runs duplicate CSS multiple times cleanly, and is slated for removal in modern Dart Sass!',
          realWorldUse: 'Component library `_index.scss` barrels, shared spacing/color tokens, and conflict-free team stylesheets.',
          explanation: [
            '`@use "tokens" as t;` loads `_tokens.scss` cleanly ONCE and scopes variables under `t.$primary` so identically named `$radius` tokens never clash across files.',
            'Expose multiple token partials cleanly through one `_index.scss` using `@forward "colors"; @forward "spacing";` and mark internal-only variables private with leading underscores (`$-internal-pad`).'
          ],
          howItWorks: 'Unlike `@import`, `@use` evaluates every module strictly once per build and isolates variables/mixins inside explicit namespaces—making compiled CSS lean and predictable.',
          syntax: `// _tokens.scss: $brand: #2563eb;\n// card.scss:\n@use 'tokens' as t;\n.card { border-top: 3px solid t.$brand; }`,
          keyRules: ['Replace ALL `@import` calls cleanly with `@use` and `@forward` in Dart Sass.', 'Prefix private internal helpers `$-name` or `_partial.scss` cleanly so downstream importers stay clean.'],
          commonMistakes: ['Importing a full stylesheet via `@import` across 10 partials multiplies duplicated CSS rules 10x inside production `.css`!', 'Forgetting namespace prefix when accessing `$brand` after `@use "tokens";` (requires `tokens.$brand`!).'],
          terminology: [
            { term: '@use Namespace', definition: 'Modern Sass module loader evaluating files once cleanly behind explicit prefixes (`t.$brand`).' },
            { term: '@forward Barrel', definition: 'Re-exports shared variables/mixins smoothly through `_index.scss` without exposing them directly inside that barrel.' }
          ],
          code: `.card {\n  padding: 16px;\n  border-radius: 12px;\n  border: 1px solid #cbd5e1;\n  border-top: 4px solid #2563eb;\n  background: #ffffff;\n  font-family: system-ui, sans-serif;\n}\n.badge {\n  display: inline-block;\n  margin-top: 8px;\n  padding: 3px 9px;\n  border-radius: 999px;\n  background: #dbeafe;\n  color: #1e40af;\n  font-weight: 700;\n}`,
          expectedOutput: 'Compiles clean brand-accented card & pill badge CSS originating from scoped `@use` token modules.',
          lineByLine: [
            { line: 'border-top: 4px solid #2563eb;', explanation: 'Simulated output compiled from `tokens.$brand` namespace cleanly without CSS duplication.' }
          ],
          exercise: {
            title: 'Modular Token Card Output',
            question: 'Write compiled CSS for `.card` using a crisp `4px solid #0284c7` top accent border and `.badge` in `#e0f2fe`/`#0369a1`.',
            requirements: ['Style `.card` with explicit `#0284c7` top border', 'Style crisp readable `.badge` pill'],
            starterCode: `.card {\n  /* Token-derived card accent */\n}\n.badge {\n  padding: 3px 8px;\n}`,
            hint: 'Add `border-top: 4px solid #0284c7; padding: 14px; border-radius: 10px;` on `.card`.',
            testCases: [{ input: 'use', expectedOutput: 'Brand accented card' }],
            solutionCode: `.card {\n  padding: 14px;\n  border: 1px solid #cbd5e1;\n  border-top: 4px solid #0284c7;\n  border-radius: 10px;\n  background: #ffffff;\n}\n.badge {\n  padding: 3px 8px;\n  border-radius: 999px;\n  background: #e0f2fe;\n  color: #0369a1;\n  font-weight: 700;\n}`,
            solutionExplanation: 'Matches compiled output emitted by `@use "tokens" as t; .card { border-top-color: t.$sky; }`.'
          },
          mcqs: [
            { q: 'Two key bugs solved permanently when migrating `@import "tokens"` -> `@use "tokens"` in Dart Sass?', opts: ['Adds runtime JS', 'Evaluates module ONCE cleanly (stopping duplicated CSS output!) AND avoids global `$variable` name collisions via explicit namespaces!', 'Removes CSS grid', 'Slower compile'], ans: 1, exp: '`@import` is formally deprecated cleanly in modern Sass!' },
            { q: 'With `@use "styles/buttons";` (no `as`), how do you invoke a mixin named `pill` inside that file?', opts: ['`@include pill();`', '`@include buttons.pill();`!', '`@include "buttons.pill";`', '`buttons->pill()`'], ans: 1, exp: 'Default namespace is the final filename segment (`buttons`).' },
            { q: 'Purpose of `@forward "colors"; @forward "spacing";` inside `tokens/_index.scss`?', opts: ['Loops values', 'Builds a clean single barrel entry (`@use "tokens" as t;`) re-exporting sub-modules cleanly!', 'Hides variables', 'Adds comments'], ans: 1, exp: 'Callers never need 10 noisy `@use` lines per component.' },
            { q: 'How do you make a helper `$secret-ratio: 1.5;` private inside a Sass file so `@use` importers CANNOT read it?', opts: ['Comment out', 'Prefix with hyphen or underscore: `$-secret-ratio: 1.5;` or `$_secret-ratio`!', 'Wrap in `{}`', 'Put at bottom'], ans: 1, exp: 'Keep internal helpers cleanly hidden from public barrel exports.' },
            { q: 'How do callers customize a `!default` variable (`$accent: #0d6efd !default;`) inside `@use "theme"` cleanly?', opts: ['Redefine AFTER `@use`', 'Pass `@use "theme" with ($accent: #2563eb);` inline cleanly!', 'Use `!important`', 'Edit `node_modules`'], ans: 1, exp: '`@use ... with (...)` makes library configuration explicit cleanly!' }
          ]
        },
        {
          id: 'sass-mixins',
          title: 'Parameterized `@mixin`, Default Args, `@content` & Media Helpers',
          chapterTitle: 'Chapter 1: Dart Sass Modules',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['Mixins with typed defaults', '@content block injection slots', 'Responsive breakpoint mixins', 'When @mixin beats @extend'],
          shortSummary: 'Bundle reusable CSS rule blocks with parameterized `@mixin`s and `@content` slots cleanly—preferring `@mixin` or CSS custom properties over brittle `@extend`.',
          whyImportant: 'Heavy `@extend` chains create gigantic scrambled selector lists across unrelated files and break completely across `@media` query boundaries—`@mixin` avoids both cleanly!',
          realWorldUse: 'Responsive `@include mq(md) { ... }` blocks, truncated multi-line clamp mixins, and focus halo helpers.',
          explanation: [
            '`@mixin flex-center($gap: 8px) { display: flex; align-items: center; gap: $gap; }` generates crisp parametrized layout rules cleanly.',
            '`@content` lets wrapper mixins like `@mixin respond($bp)` inject arbitrary caller CSS rules right inside `@media (min-width: ...)` queries!'
          ],
          howItWorks: 'At compile time, `@include` expands properties inline cleanly into the target selector—and gzip compresses repeated properties down seamlessly cleanly in HTTP responses.',
          syntax: `@mixin card-frame($pad: 14px, $rad: 12px) {\n  padding: $pad;\n  border-radius: $rad;\n  border: 1px solid #cbd5e1;\n}`,
          keyRules: ['Avoid `@extend` across complex components—use `@mixin` or shared classes cleanly instead.', 'Validate mixin parameters gracefully cleanly with sensible defaults.'],
          commonMistakes: ['Calling `@extend .btn` from inside `@media (min-width: 768px)` throws a Sass compilation crash cleanly!', 'Writing giant 40-line bloated mixins for everything instead of shared CSS classes or CSS vars.'],
          terminology: [
            { term: '@content Slot', definition: 'Placeholder inside a `@mixin` accepting arbitrary caller SCSS blocks cleanly (e.g., `@media` wrappers).' },
            { term: '@extend Trap', definition: 'Sass inheritance directive failing across `@media` scopes and spawning unwieldy compound selectors.' }
          ],
          code: `.card {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 14px;\n  border-radius: 12px;\n  border: 1px solid #cbd5e1;\n  background: #ffffff;\n}\n.badge {\n  padding: 3px 10px;\n  border-radius: 999px;\n  background: #dbeafe;\n  color: #1d4ed8;\n  font-weight: 700;\n}`,
          expectedOutput: 'Renders card + badge using flexbox alignment generated cleanly by a parameterized `@mixin flex-row($gap: 10px)`.',
          lineByLine: [
            { line: 'display: flex; align-items: center; gap: 10px;', explanation: 'Compiled inline cleanly from parameterized `@include flex-row(10px)`.' }
          ],
          exercise: {
            title: 'Mixin Compiled Pill & Flex Card',
            question: 'Write compiled CSS implementing a rounded `.card` (`display: flex; justify-content: space-between; align-items: center; padding: 14px; border-radius: 12px`) and contrasting `.badge`.',
            requirements: ['Align card body and pill badge cleanly with Flexbox + `gap`', 'Style crisp rounded `.badge`'],
            starterCode: `.card {\n  /* @include flex-between(10px) output */\n}\n.badge {\n  padding: 4px 10px;\n}`,
            hint: 'Include `display:flex;justify-content:space-between;align-items:center;gap:10px` cleanly inside `.card`.',
            testCases: [{ input: 'mixin', expectedOutput: 'Flex aligned card and pill' }],
            solutionCode: `.card {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 10px;\n  padding: 14px;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n}\n.badge {\n  padding: 4px 10px;\n  border-radius: 999px;\n  background: #dcfce7;\n  color: #166534;\n  font-weight: 700;\n}`,
            solutionExplanation: 'Emits predictable isolated Flex card CSS cleanly matching parameterized Sass `@mixin`.'
          },
          mcqs: [
            { q: 'Why do modern Sass style guides strongly prefer `@mixin` (or utility classes) over `@extend`?', opts: ['`@extend` removed', '`@extend` explodes giant comma-separated selector lists cleanly across unrelated partials AND crashes across `@media` boundaries!', 'Mixins skip gzip', 'Slower compile'], ans: 1, exp: 'Gzip compresses tiny repeated declarations effortlessly while keeping CSS predictable.' },
            { q: 'Keyword inside a `@mixin` allowing callers to pass whole CSS blocks (`@include mq(md) { .grid { ... } }`)?', opts: ['`@yield`', '`@content`!', '`@slot`', '`@children`'], ans: 1, exp: 'Essential for clean responsive breakpoint and `:focus-visible` wrapper mixins.' },
            { q: 'What happens if you try `@extend .shared-card;` inside `@media (min-width: 768px) { ... }`?', opts: ['Works silently', 'Throws compile error because `.shared-card` defined outside `@media` cannot cleanly be extended inside a media scope!', 'Adds hover', 'Skips padding'], ans: 1, exp: 'Replace with `@include card-styles;` cleanly.' },
            { q: 'Syntax allowing a Sass `@mixin` to accept arbitrary variable number of shadow layers cleanly (`box-shadow($shadows...)`)?', opts: ['`...$args`', 'Trailing ellipsis `$shadows...` (arglist)!', '`*args`', '`[]`'], ans: 1, exp: 'Spreads nicely straight into multi-layer properties.' },
            { q: 'Caution about putting giant 50-line `@mixin` calls inside 30 separate BEM selectors?', opts: ['None', 'Repeatedly expands 50 declarations 30 times into un-gzipped CSS—share static rules cleanly via a single `.card` class instead!', 'Breaks JS', 'Needs CSS variables'], ans: 1, exp: 'Mix static base classes cleanly with dynamic parameterized mixins.' }
          ]
        },
        {
          id: 'sass-vars-vs-css',
          title: 'Sass `$variables` vs CSS Custom Properties (`--var`) & Hybrid Tokens',
          chapterTitle: 'Chapter 1: Dart Sass Modules',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['Compile-time $vars vs live --vars', 'Interpolation #{$sass-var} in CSS vars', 'Theme switching in runtime', 'Zero-rebuild dark mode tokens'],
          shortSummary: 'Use compile-time Sass `$variables` strictly for build-time loops/breakpoints/maps, and compile semantic design tokens straight into runtime CSS `--variables` for instant live dark mode!',
          whyImportant: 'Sass `$brand` gets erased at build time—so `$brand` CANNOT switch when users click a Dark Mode toggle in the browser unless emitted as `--brand`!',
          realWorldUse: 'Light/dark theme switching, per-workspace brand customization, and Tailwind/Bootstrap hybrids.',
          explanation: [
            'Inside CSS `--custom-props`, Sass treats raw expressions literally—write `#{$my-sass-var}` (`--brand: #{t.$blue-600};`) so Sass actually substitutes its value!',
            'Notice Sass functions like `color.scale($blue, $lightness: -10%)` CANNOT take a runtime `var(--blue)` because Sass computes colors at compile time—emit RGB channels (`--brand-rgb: 37, 99, 235;`) or CSS native `color-mix()` instead!'
          ],
          howItWorks: 'Compile-time `$maps` iterate smoothly in `@each` to print crisp `:root` and `[data-theme="dark"]` CSS variables automatically.',
          syntax: `:root {\n  --surface: #{$white};\n  --accent: #{$blue-600};\n}\n.card { background: var(--surface); border-color: var(--accent); }`,
          keyRules: ['Always interpolate Sass variables (`#{$var}`) when assigning CSS `--custom-properties`!', 'Never pass runtime `var(--x)` into build-time `color.mix()` / `math.div()` Sass functions—use native CSS `calc()` / `color-mix()` instead!'],
          commonMistakes: ['Writing `--brand: $blue;` outputs literal invalid string `"$blue"` instead of `#2563eb` (`#{$blue}` fixes it)!', 'Passing `var(--pad)` into `math.div(var(--pad), 2)` crashes Dart Sass cleanly!'],
          terminology: [
            { term: '#{$interpolation}', definition: 'Mandatory Sass `#{$var}` wrapper substituting Sass variables cleanly into CSS custom properties and strings.' },
            { term: 'Hybrid Token Emit', definition: 'Generating runtime CSS `--tokens` at build time from centralized Sass `$maps`.' }
          ],
          code: `:root {\n  --card-bg: #f8fafc;\n  --accent: #2563eb;\n  --ink: #0f172a;\n}\n.card {\n  background: var(--card-bg);\n  color: var(--ink);\n  border: 2px solid var(--accent);\n  border-radius: 12px;\n  padding: 14px;\n}\n.badge {\n  background: var(--accent);\n  color: #ffffff;\n  padding: 3px 9px;\n  border-radius: 999px;\n  font-weight: 700;\n}`,
          expectedOutput: 'Renders themed `.card` and `.badge` consuming emitted runtime CSS custom properties.',
          lineByLine: [
            { line: '--accent: #2563eb;', explanation: 'Runtime CSS variable emitted via `--accent: #{$brand-blue};` allowing dynamic theme flips.' }
          ],
          exercise: {
            title: 'Hybrid CSS Custom Property Card',
            question: 'Define `--surf: #eff6ff` and `--ink: #1e3a8a` inside `:root` and consume them cleanly in `.card` and `.badge`.',
            requirements: ['Declare at least 2 CSS custom properties in `:root`', 'Consume via `var(...)` across `.card` and `.badge`'],
            starterCode: `:root {\n  /* Define runtime theme variables */\n}\n.card {\n  padding: 14px;\n}\n.badge {\n  padding: 3px 8px;\n}`,
            hint: 'Assign `background: var(--surf); color: var(--ink);` on `.card`.',
            testCases: [{ input: 'vars', expectedOutput: 'Hybrid CSS variables card' }],
            solutionCode: `:root {\n  --surf: #eff6ff;\n  --ink: #1e3a8a;\n}\n.card {\n  padding: 14px;\n  background: var(--surf);\n  color: var(--ink);\n  border: 1px solid #bfdbfe;\n  border-radius: 12px;\n}\n.badge {\n  padding: 3px 8px;\n  background: var(--ink);\n  color: #ffffff;\n  border-radius: 999px;\n  font-weight: 700;\n}`,
            solutionExplanation: 'Pairs static build-time token structure cleanly with live runtime theme switching.'
          },
          mcqs: [
            { q: 'Why does `--accent: $primary;` inside Sass output the broken literal CSS `--accent: $primary;` instead of `--accent: #2563eb;`?', opts: ['Bug in Chrome', 'CSS custom property values are treated verbatim by Sass—you MUST wrap Sass vars in interpolation `--accent: #{$primary};`!', 'Needs `@use`', 'Wrong colon'], ans: 1, exp: 'Remember `#{$var}` for every custom property assignment cleanly!' },
            { q: 'Why does calling `color.scale(var(--brand), $lightness: -15%)` fail compilation in Dart Sass?', opts: ['Missing `%`', 'Sass compiles at BUILD TIME without knowing runtime browser `var(--brand)` colors—use native CSS `color-mix(in oklch, var(--brand), black 15%)`!', 'Needs RGB only', 'Disabled function'], ans: 1, exp: 'Runtime `var()` works with native CSS functions (`calc`, `color-mix`, `min/max`).' },
            { q: 'Best choice between Sass `$bp-md: 768px` vs CSS `--bp-md: 768px` inside `@media (min-width: ...)` queries?', opts: ['CSS `--bp-md` works in `@media`', 'Sass `$bp-md`—CSS custom properties do NOT work inside `@media (...)` thresholds!', 'Either identically', 'Use JS'], ans: 1, exp: 'Media-query breakpoints and static build-time math belong cleanly to Sass `$variables`.' },
            { q: 'Big benefit of emitting Sass `$palette` maps into `:root { --color-*: ... }` CSS custom properties?', opts: ['Smaller font', 'Enables instantaneous Dark Mode & user theme switches cleanly in browsers with zero Sass recompiles!', 'Removes classes', 'Avoids nesting'], ans: 1, exp: 'Combines build-time validation cleanly with runtime dynamism.' },
            { q: 'What happens to Sass `$variables` after `sass style.scss out.css` finishes?', opts: ['Stay in browser', 'Completely replaced & erased—browsers only ever execute compiled static CSS!', 'Loaded via JS', 'Converted to attributes'], ans: 1, exp: 'Only `--custom-props` survive at runtime inside the browser.' }
          ]
        },
        {
          id: 'sass-maps-each',
          title: 'Maps, Lists & Loops (`@each`, `@for`) for Clean Design Utility Generation',
          chapterTitle: 'Chapter 1: Dart Sass Modules',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Nested token maps via sass:map', 'Generating badge/status classes with @each', 'Safe map.get($map, $key) checks', 'Avoiding 500x @for utility bloat'],
          shortSummary: 'Store palette shades, spacing scales, and breakpoints inside structured Sass `$maps`, generating strictly needed status classes cleanly via `@each` loops.',
          whyImportant: 'Writing 6 identical `.badge-success`, `.badge-warn`, `.badge-danger` rules manually violates DRY; an `@each $name, $pair in $statuses` loop generates all of them in 5 lines!',
          realWorldUse: 'Generating badge palettes, button variants, and Bootstrap-like spacing utilities.',
          explanation: [
            'Use `@use "sass:map";` + `map.get($palette, "primary")` (and `map.has-key`) rather than legacy global `map-get()`.',
            'Keep `@each` & `@for` loops tight and bounded—generating `.p-0` to `.p-500` blasts hundreds of KB of dead CSS into production!'
          ],
          howItWorks: 'Destructuring tuples inside `@each $role, $tokens in $status-map { ... }` iterates deterministically at build time to print crisp scoped variants.',
          syntax: `@use 'sass:map';\n$badges: ('ok': (#dcfce7, #166534), 'warn': (#fef3c7, #92400e));\n@each $k, $pair in $badges { .badge--#{$k} { ... } }`,
          keyRules: ['Guard missing keys cleanly via `map.has-key()` / `@error` inside helper mixins.', 'Keep `@for` utility loops small and intentional so compiled `.css` stays lean.'],
          commonMistakes: ['Nesting huge `@each` x `@each` breakpoint-color grids generating 800 KB of dead CSS!', 'Calling deprecated global `map-get()` instead of `@use "sass:map"; map.get(...)`.'],
          terminology: [
            { term: '@each Tuple Unpack', definition: 'Iterates cleanly across Sass map key/value pairs (`@each $k, $v in $map`) at compile time.' },
            { term: 'sass:map Module', definition: 'Built-in Dart Sass module offering `map.get`, `map.merge`, `map.deep-merge`, and `map.has-key`.' }
          ],
          code: `.grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 10px;\n}\n.tile {\n  padding: 12px;\n  border-radius: 10px;\n  font-weight: 700;\n  text-align: center;\n  background: #dcfce7;\n  color: #166534;\n  border: 1px solid #86efac;\n}\n.tile:nth-child(2) {\n  background: #fee2e2;\n  color: #991b1b;\n  border-color: #fca5a5;\n}`,
          expectedOutput: 'Renders crisp 2-tile status grid (`ok` emerald vs `danger` rose) matching `@each` map generation.',
          lineByLine: [
            { line: '.tile:nth-child(2)', explanation: 'Displays contrasting variants emitted cleanly via `@each $name, $colors in $statuses`.' }
          ],
          exercise: {
            title: 'Status Map `.grid` Tile Variant Pair',
            question: 'Style `.grid` (2 columns, `gap: 10px`) holding emerald/dark-green `.tile` defaults plus subtle blue `.tile:nth-child(2)` variant override.',
            requirements: ['2-column `.grid` with `gap: 10px`', 'Two distinct high-contrast accessible status tile styles'],
            starterCode: `.grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n}\n.tile {\n  padding: 10px;\n}`,
            hint: 'Give `.tile` `#dcfce7`/`#166534` and `.tile:nth-child(2)` `#dbeafe`/`#1e40af` cleanly.',
            testCases: [{ input: 'map', expectedOutput: '2-tile map variant grid' }],
            solutionCode: `.grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 10px;\n}\n.tile {\n  padding: 12px;\n  border-radius: 10px;\n  background: #dcfce7;\n  color: #166534;\n  font-weight: 700;\n  text-align: center;\n}\n.tile:nth-child(2) {\n  background: #dbeafe;\n  color: #1e40af;\n}`,
            solutionExplanation: 'Mirrors compile-time `@each` token map generation with accessible color pairs.'
          },
          mcqs: [
            { q: 'Modern Dart Sass replacement for deprecated global `map-get($colors, "blue")`?', opts: ['`$colors["blue"]`', '`@use "sass:map";` + `map.get($colors, "blue")`!', '`get($colors, "blue")`', '`lookup()`'], ans: 1, exp: 'Every built-in Sass utility now lives cleanly inside scoped built-in modules (`sass:map`, `sass:color`, `sass:math`, `sass:list`).' },
            { q: 'Useful helper validating nested keys deeply inside multi-tier `$theme` config maps?', opts: ['`map.push()`', '`map.deep-merge($defaults, $overrides)` & `map.get($map, "colors", "brand")` (multi-key lookup)!', '`map.flatten()`', '`list.nth()`'], ans: 1, exp: '`map.get($m, "a", "b")` cleanly walks nested maps in Dart Sass!' },
            { q: 'Performance trap when authoring custom utility-generator `@each $bp in $bps { @each $c in $colors { @for $i from 1 through 20 ... } }`?', opts: ['Runtime lag', 'Combinatorial multiplication creates megabytes of unused CSS selectors unless paired with PurgeCSS/un-prefixed restraint!', 'Skips dark mode', 'Fails HTML'], ans: 1, exp: 'Generate strictly tokens actually needed by your design system.' },
            { q: 'Sass directive throwing a helpful developer build message cleanly if an unknown breakpoint `"giant"` is passed into `@include mq("giant")`?', opts: ['`throw "err"`', '`@error "Unknown breakpoint #{$name}. Expected: sm, md, lg";`!', '`console.error`', '`alert()`'], ans: 1, exp: 'Fails fast cleanly right inside Vite/Dart Sass compile.' },
            { q: 'How does `@each $key, $val in $spacers` interpolate `$key` smoothly into selector `.m-#{$key}`?', opts: ['`.m-$key`', 'Using hash-curly interpolation: `.m-#{$key}`!', '`.m- + $key`', '`.m-{key}`'], ans: 1, exp: 'Mandatory everywhere Sass variables sit inside selector names or URLs.' }
          ]
        },
        {
          id: 'sass-functions-color',
          title: 'Pure `@function` Helpers & Built-In `sass:math` / `sass:color`',
          chapterTitle: 'Chapter 1: Dart Sass Modules',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Custom pure rem(18px) converter', 'sass:math math.div(18, 16)', 'Modern color.scale vs deprecated lighten()', 'Never use / slash for division!'],
          shortSummary: 'Author clean zero-side-effect `@function rem($px)` helpers using `math.div()`, and adopt modern `sass:color` `color.scale` / `color.adjust` instead of deprecated `darken`/`lighten`.',
          whyImportant: 'Using `/` directly for math (`16px / 24px`) is DEPRECATED cleanly in Dart Sass (because CSS uses `/` in `font: 14px/1.5` and `grid-column: 1 / 3`)—use `math.div()`!',
          realWorldUse: 'Pixel-to-rem scale functions, subtle hover shade generators, and responsive aspect calculations.',
          explanation: [
            '`@use "sass:math"; @function rem($px) { @return math.div($px, 16px) * 1rem; }` converts design specs (`20px`) cleanly into scalable `1.25rem` accessible CSS!',
            'Replace uneven `darken($color, 10%)` / `lighten()` (deprecated in Dart Sass 3) cleanly with proportional `color.scale($color, $lightness: -15%)` or runtime CSS `color-mix()`.'
          ],
          howItWorks: 'Dart Sass reserves `@function` strictly for returning computed single CSS values (`@return`), whereas `@mixin` injects full `property: value;` rules.',
          syntax: `@use 'sass:math';\n@function rem($px) {\n  @return math.div($px, 16px) * 1rem;\n}\n.card { padding: rem(20px); }`,
          keyRules: ['Always replace slash division `$a / $b` with `math.div($a, $b)`.', 'Replace deprecated `lighten()`/`darken()` cleanly with `color.scale()` or `color.adjust()`.'],
          commonMistakes: ['Writing `padding: (24px / 2);` produces deprecation warnings and breaks upcoming Dart Sass 3 builds cleanly!', 'Putting CSS `property: value` declarations inside a `@function` instead of `@mixin`.'],
          terminology: [
            { term: 'math.div($a, $b)', definition: 'Explicit Dart Sass division helper distinguishing numeric division from CSS literal slashes (`1 / 3`).' },
            { term: 'color.scale()', definition: 'Proportional color tuner shifting lightness/saturation fluidly without clipping bright tones awkwardly.' }
          ],
          code: `.card {\n  padding: 1.25rem;\n  border-radius: 0.75rem;\n  background: #eff6ff;\n  border: 1px solid #93c5fd;\n  color: #1e3a8a;\n  font: 600 0.875rem / 1.5 system-ui;\n}\n.badge {\n  display: inline-block;\n  margin-top: 0.5rem;\n  padding: 0.25rem 0.625rem;\n  border-radius: 999px;\n  background: #1d4ed8;\n  color: #ffffff;\n}`,
          expectedOutput: 'Renders rem-scaled `.card` and hover-scaled dark blue `.badge` compiled cleanly via `rem()` and `color.scale()`.',
          lineByLine: [
            { line: 'padding: 1.25rem; border-radius: 0.75rem;', explanation: 'Exact CSS output compiled cleanly from `rem(20px)` and `rem(12px)` via `math.div`.' }
          ],
          exercise: {
            title: 'Pure `rem()` Compiled Card Output',
            question: 'Write compiled `rem`-unit CSS styling `.card` (`padding: 1rem; border-radius: 0.75rem; font-size: 0.875rem`) with crisp `.badge`.',
            requirements: ['Use `rem` typography and spacing units throughout', 'Ensure crisp readable `.badge` contrast'],
            starterCode: `.card {\n  /* Compiled rem() spacing */\n}\n.badge {\n  padding: 0.25rem 0.5rem;\n}`,
            hint: 'Convert `16px -> 1rem`, `12px -> 0.75rem`, `14px -> 0.875rem`.',
            testCases: [{ input: 'rem', expectedOutput: 'Rem-scaled CSS card' }],
            solutionCode: `.card {\n  padding: 1rem;\n  border-radius: 0.75rem;\n  font-size: 0.875rem;\n  border: 1px solid #cbd5e1;\n  background: #ffffff;\n}\n.badge {\n  padding: 0.25rem 0.5rem;\n  border-radius: 999px;\n  background: #2563eb;\n  color: #ffffff;\n  font-weight: 700;\n}`,
            solutionExplanation: 'Demonstrates clean accessible `rem` sizing computed at Sass build time.'
          },
          mcqs: [
            { q: 'Why did Dart Sass deprecate bare slash division (`width: 100% / 3;`) in favor of `math.div(100%, 3)`?', opts: ['Math is slow', 'CSS itself now uses `/` everywhere (`font: 14px / 1.5`, `grid-column: 1 / 3`, `rgb(0 0 0 / 50%)`)!', 'Too tiny', 'Breaks nesting'], ans: 1, exp: 'Explicit `math.div()` removes syntax ambiguity completely!' },
            { q: 'Official Dart Sass replacement for deprecated global `darken(#2563eb, 15%)` & `lighten(...)` functions?', opts: ['`tint()`', '`@use "sass:color";` + `color.scale(#2563eb, $lightness: -15%)` (or `color.adjust`)!', '`mix()` alone', 'Inline opacity'], ans: 1, exp: '`color.scale` stays proportional smoothly near black/white extremes cleanly.' },
            { q: 'Sharp distinction between `@function` vs `@mixin` in Sass?', opts: ['Identical keywords', '`@function` returns ONE computed value (`@return`); `@mixin` emits full CSS property declarations or nested selectors!', 'Functions only do colors', 'Mixins cannot take args'], ans: 1, exp: 'Use `@function` inside values (`padding: rem(16px)`) and `@mixin` for multi-line rules (`@include mq(md)`).' },
            { q: 'Automated official CLI tool rewriting legacy `@import` + slash `/` math cleanly across large legacy SCSS folders?', opts: ['`prettier`', '`npx sass-migrator module --migrate-deps` + `division` migrator!', '`npm audit`', '`stylelint`'], ans: 1, exp: 'Saves manual edits across hundreds of `_partials.scss`!' },
            { q: 'Native CSS alternative replacing Sass color darkening cleanly whenever dark/brand tokens live in runtime CSS `--brand` vars?', opts: ['`calc(#fff)`', '`color-mix(in srgb, var(--brand) 85%, black)` (now baseline across all modern browsers)!', '`filter: contrast`', '`rgba()`'], ans: 1, exp: 'Computes live hover/active tints right in the browser dynamically!' }
          ]
        },
        {
          id: 'sass-nesting-architecture-basics',
          title: 'Safe Nesting Limits, Parent `&` Combinators & Native CSS Nesting Parity',
          chapterTitle: 'Chapter 1: Dart Sass Modules',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['Depth limit <= 3 levels cleanly', 'Clean &:hover / &--modifier suffixes', 'Parent reverse .is-dark & syntax', 'How Dart Sass handles native CSS nesting'],
          shortSummary: 'Keep Sass nesting cleanly within 2–3 levels (`<= 3`), use `&` strictly for states and modifiers (`&--active`, `&:focus-visible`), and avoid creating bloated 5-level specificity chains.',
          whyImportant: 'Nesting 5 selectors deep (`.page .sidebar ul li a span`) locks specificity brutally high and breaks whenever HTML markup moves slightly!',
          realWorldUse: 'Clean BEM blocks, modular states (`&:hover`, `&:focus-visible`), and theme overrides.',
          explanation: [
            'Keep nesting flat (`<= 3` levels maximum): nest pseudo-states (`&:focus-visible`) and BEM modifiers (`&--primary`, `&__title`), NEVER full DOM hierarchies!',
            'Notice `&` works on the RIGHT side too (`[data-theme="dark"] & { background: #0f172a; }`) cleanly to alter component themes without creating extra specificity clutter!'
          ],
          howItWorks: 'Prefixing `[data-theme="dark"] &` inside `.card { ... }` compiles strictly `.card` overridden solely under dark containers cleanly.',
          syntax: `.card {\n  background: #fff;\n  [data-theme='dark'] & { background: #0f172a; color: #f8fafc; }\n  &:hover { border-color: #2563eb; }\n}`,
          keyRules: ['Cap nesting depth strictly at 3 levels maximum.', 'Never nest unnecessary DOM chains like `.nav ul li a span`—put direct classes on target elements cleanly!'],
          commonMistakes: ['Over-nesting `.layout .grid .card .header h3` creates fragile 50-point CSS specificity impossible to override safely.', 'Writing `.btn { &__icon { ... } }` inside `.btn` thinking it stays low specificity when `&__icon` is fine, yet `.btn .inner { &__icon }` silently concatenates ugly `.btn .inner__icon`!'],
          terminology: [
            { term: 'Inception Rule (Depth <= 3)', definition: 'Best practice keeping SCSS nesting under 3 levels so compiled selectors stay fast and overridable.' },
            { term: 'Contextual Parent Selector ([data-theme="dark"] &)', definition: 'Placing parent `&` after an ancestor condition inside a component rule cleanly for state overrides.' }
          ],
          code: `.card {\n  padding: 14px;\n  border-radius: 12px;\n  border: 1px solid #cbd5e1;\n  background: #ffffff;\n  transition: border-color 150ms ease;\n}\n.card:hover {\n  border-color: #2563eb;\n}\n.badge {\n  display: inline-block;\n  margin-top: 6px;\n  padding: 3px 8px;\n  border-radius: 999px;\n  background: #eff6ff;\n  color: #1d4ed8;\n  font-weight: 700;\n}`,
          expectedOutput: 'Renders low-specificity crisp `.card` and `.badge` with clean flat `:hover` border accent.',
          lineByLine: [
            { line: '.card:hover { border-color: #2563eb; }', explanation: 'Flat 2-level specificity easily overridable by future utility/state helpers.' }
          ],
          exercise: {
            title: 'Low-Specificity `.card` + Hover Border',
            question: 'Write flat, low-specificity CSS for `.card` (`padding: 14px; border: 1px solid #cbd5e1`) plus `.card:hover` shifting border cleanly to `#2563eb`.',
            requirements: ['Keep selectors single/shallow without nested element chains', 'Include `.card:hover` border highlight'],
            starterCode: `.card {\n  padding: 14px;\n}\n.badge {\n  color: #1d4ed8;\n}`,
            hint: 'Add `.card:hover { border-color: #2563eb; }` beside `.card` base styles.',
            testCases: [{ input: 'nest', expectedOutput: 'Flat low-specificity card' }],
            solutionCode: `.card {\n  padding: 14px;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n}\n.card:hover {\n  border-color: #2563eb;\n}\n.badge {\n  color: #1d4ed8;\n  font-weight: 700;\n}`,
            solutionExplanation: 'Preserves clean maintainable CSS specificity cleanly.'
          },
          mcqs: [
            { q: 'Why do senior CSS engineers reject `.sidebar .nav ul li a span { ... }` nested 6 levels deep inside SCSS?', opts: ['Compiler error', 'Locks brutal brittle specificity that breaks anytime DOM tags refactor and forces future `!important` hacks!', 'Faster load', 'Invalid in Safari'], ans: 1, exp: 'Flat direct classes stay modular and easy to override cleanly.' },
            { q: 'What does putting `&` AFTER a dark-mode attribute (`[data-theme="dark"] &`) inside `.card { ... }` compile cleanly to?', opts: ['Syntax error', '`[data-theme="dark"] .card { ... }` cleanly styling `.card` ONLY inside dark mode themes!', '`.card[data-theme="dark"]`', 'Global dark body'], ans: 1, exp: 'Keeps dark-mode overrides localized right inside `_card.scss` cleanly.' },
            { q: 'Subtle difference between Sass BEM nesting `&--primary` vs native CSS nesting `&`?', opts: ['Identical everywhere', 'Sass concatenates `&--primary` smoothly to `.btn--primary`, whereas native CSS nesting `&` wraps compound selectors (`&:hover`, `&.active`) and cannot splice arbitrary class suffixes like `&--primary`!', 'Native CSS ignores `:hover`', 'Sass drops CSS'], ans: 1, exp: 'Dart Sass continues supporting clean BEM string concatenation cleanly.' },
            { q: 'Safe maximum SCSS nesting rule recommended by teams cleanly across lint configs (`max-nesting-depth`)?', opts: ['No limit', '`2` to `3` levels max (state pseudo-classes + direct modifiers)!', '`8` levels', '`1` strictly forbidden'], ans: 1, exp: 'Keep Stylelint `max-nesting-depth: 3` enabled cleanly in CI.' },
            { q: 'Why watch out for wrapping `.btn` inside `@media (min-width: 768px) { ... }` + sibling mixins carelessly?', opts: ['Breaks Tailwind', 'Verify Dart Sass preserves declaration order cleanly—if mixed nested declarations follow child rules, review Dart Sass mixed-decls warning cleanly!', 'Slows JS', 'Hides fonts'], ans: 1, exp: 'Modern Dart Sass aligns mixed-declaration order cleanly with CSS Nesting spec.' }
          ]
        }
      ]
    },
    {
      id: 'sass-m2-architecture-layers',
      title: 'Module 2: BEM / ITCSS Architecture, `@layer`, Responsive Mixins & Placeholders',
      description: 'Master BEM/ITCSS scalable SCSS structure, CSS @layer integration, breakpoint maps, safe %placeholders vs mixins, and modular themes.',
      topics: [
        {
          id: 'sass-bem-arch',
          title: 'BEM Naming, ITCSS Architecture & Modern CSS `@layer`',
          chapterTitle: 'Chapter 2: Scalable CSS Architecture',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['ITCSS inverted triangle layers', 'BEM block__element--modifier parity', 'Sass modules + CSS @layer integration', 'Predictable cascade ordering'],
          shortSummary: 'Structure large multi-team SCSS codebases seamlessly via ITCSS specificity layers, crisp BEM naming (`.card__title--muted`), and CSS Cascade `@layer`.',
          whyImportant: 'Without structural layering, generic base resets or third-party styles clobber component utilities randomly depending on import order—`@layer` eliminates order anxiety forever!',
          realWorldUse: 'Multi-team enterprise SCSS repos, reusable design systems, and WordPress/Rails CSS cores.',
          explanation: [
            'Organize SCSS files cleanly from broadest-to-most-specific: `settings (tokens) -> tools (mixins) -> generic (reset) -> elements -> objects (layout grids) -> components -> utilities`.',
            'Declare `@layer reset, base, components, utilities;` once cleanly at entry `main.scss` so `@layer utilities` utilities ALWAYS beat `@layer components` regardless of import file order!'
          ],
          howItWorks: 'Notice `settings` and `tools` partials emit ZERO compiled CSS output themselves—making them safe to `@use` cleanly in every component SCSS module!',
          syntax: `// main.scss:\n@layer reset, base, components, utilities;\n@use 'components/card'; // wraps styles inside @layer components`,
          keyRules: ['Keep `settings` & `tools` partials 100% side-effect free (zero CSS emitted when `@use`d).', 'Keep BEM nesting strictly `block -> __element / --modifier`, never `.card__body__title` double elements!'],
          commonMistakes: ['Writing deep `.card__header__icon__svg` BEM names couples styling permanently to nested DOM structure (flatten cleanly to `.card__icon`)!', 'Putting base element styles directly inside `_tokens.scss` causes duplicated CSS bloat across every component `@use`!'],
          terminology: [
            { term: 'ITCSS (Inverted Triangle CSS)', definition: 'Architecture organizing SCSS files cleanly from global zero-CSS tokens -> resets -> elements -> layouts -> components -> overrides.' },
            { term: 'Double-Element BEM Anti-Pattern', definition: 'Chaining `.block__inner__leaf` names instead of clean single-level `.block__leaf` decoupling markup hierarchy.' }
          ],
          code: `.card {\n  padding: 16px;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n  background: #ffffff;\n  font-family: system-ui, sans-serif;\n}\n.badge {\n  display: inline-block;\n  margin-top: 8px;\n  padding: 3px 10px;\n  border-radius: 999px;\n  background: #eff6ff;\n  color: #1d4ed8;\n  font-weight: 700;\n}`,
          expectedOutput: 'Renders low-specificity single-class BEM `.card` and `.badge` cleanly layered.',
          lineByLine: [
            { line: '.card / .badge', explanation: 'Maintains crisp single-class 0-1-0 specificity free of nested DOM fragility.' }
          ],
          exercise: {
            title: 'Zero-Specificity BEM Card & Pill',
            question: 'Write clean single-class CSS for `.card` and `.badge` avoiding any nested descendant selectors (`#id`, `.a .b span`), ready for `@layer components`.',
            requirements: ['Use pure flat single-class selectors cleanly', 'Clear contrast + spacing on `.card` and `.badge`'],
            starterCode: `.card {\n  padding: 14px;\n}\n.badge {\n  display: inline-block;\n}`,
            hint: 'Keep both `.card` and `.badge` flat `0-1-0` specificity cleanly.',
            testCases: [{ input: 'bem', expectedOutput: 'Clean flat BEM card' }],
            solutionCode: `.card {\n  padding: 14px;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n  background: #ffffff;\n}\n.badge {\n  display: inline-block;\n  padding: 3px 9px;\n  border-radius: 999px;\n  background: #dbeafe;\n  color: #1e40af;\n  font-weight: 700;\n}`,
            solutionExplanation: 'Keeps cascade flat and cleanly overridable by `@layer utilities`.'
          },
          mcqs: [
            { q: 'Why MUST `_tokens.scss` and `_mixins.scss` NEVER contain raw CSS rules like `body { margin: 0; }`?', opts: ['Syntax error', 'Component SCSS files `@use` tokens & mixins across dozens of Vite CSS modules—any raw CSS rules inside `_tokens.scss` duplicate repeatedly into client CSS!', 'Fails `@forward`', 'Slows Chrome'], ans: 1, exp: 'Keep token & mixin files strictly compile-time definitions (`0 bytes` output).' },
            { q: 'Clean BEM naming fix for `.modal__header__close-btn__icon`?', opts: ['Keep exact chain', 'Flatten cleanly to `.modal__close-icon` so moving HTML elements inside `.modal` never breaks class naming!', 'Use ID `#close`', 'Inline CSS'], ans: 1, exp: 'Every `__element` belongs directly to its `.block`, never nested elements inside elements.' },
            { q: 'How does CSS `@layer reset, components, utilities;` pair cleanly with Sass `@use` modules?', opts: ['Disables Sass', 'Locks coarse cascade priority cleanly so `.u-mt-0` in `utilities` always wins cleanly over `.card` inside `components` without `!important`!', 'Removes variables', 'Needs JS'], ans: 1, exp: 'Modern CSS Cascade Layers eliminate import-order fragility cleanly.' },
            { q: 'Difference in CSS between `.btn.btn--primary` vs `.btn--primary` standalone?', opts: ['No difference', 'Single `.btn--primary` keeps low `0-1-0` specificity matching `.btn`, whereas `.btn.btn--primary` jumps to `0-2-0` making utility overrides harder!', 'Faster paint', 'Stops hover'], ans: 1, exp: 'Keeping specificity uniform across modifiers keeps overrides clean.' },
            { q: 'Final highest-priority layer at the bottom of an ITCSS triangle (`trumps` / `utilities`) handles?', opts: ['Font resets', 'Explicit single-purpose helper overrides (`.u-visually-hidden`, `.u-hidden`) intentionally taking top layer priority!', 'Brand variables', 'Normalize CSS'], ans: 1, exp: 'Balances global predictability neatly across big CSS teams.' }
          ]
        },
        {
          id: 'sass-responsive-mq-container',
          title: 'Breakpoint Maps, `@include mq($bp)` & Modern `@container` Mixins',
          chapterTitle: 'Chapter 2: Scalable CSS Architecture',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Centralized $breakpoints map', 'Mobile-first min-width @content helper', 'Handling Sass @container queries cleanly', 'Preventing invalid bp typos'],
          shortSummary: 'Wrap responsive breakpoints and container queries cleanly inside parameterized `@include respond(md) { ... }` helpers backed by a single `$breakpoints` map.',
          whyImportant: 'Scattering magic `@media (min-width: 768px)` and `767px` strings across 40 stylesheets causes mismatched grid shifts whenever breakpoints adjust.',
          realWorldUse: 'Consistent multi-column grids, responsive nav collapse thresholds, and reusable sidebar cards.',
          explanation: [
            'Store breakpoints once: `$bps: ("sm": 40rem, "md": 48rem, "lg": 64rem);` (notice `rem`/`em` media queries respect user browser font zoom too!).',
            'Guard typos loudly inside `@mixin mq($key)`: `if not map.has-key($bps, $key) { @error ... }`!'
          ],
          howItWorks: '`@media (min-width: map.get($bps, $key)) { @content; }` unwraps caller rules smoothly while guaranteeing every file hits identical responsive thresholds.',
          syntax: `@mixin mq($bp) {\n  $w: map.get($bps, $bp);\n  @if $w == null { @error 'Unknown breakpoint #{$bp}'; }\n  @media (min-width: #{$w}) { @content; }\n}`,
          keyRules: ['Express breakpoints consistently in `rem`/`em` or tokens from one single `$bps` map.', 'Add `@error` checks inside lookup mixins to catch `"mdd"` typos immediately at compile time.'],
          commonMistakes: ['Writing raw `@media (max-width: 768px)` alongside `(min-width: 768px)` creates a 1px overlap bug AT EXACTLY `768px`!', 'Using hardcoded px media queries across 30 disparate partials.'],
          terminology: [
            { term: '768px Overlap Bug', definition: 'Both `max-width: 768px` AND `min-width: 768px` matching simultaneously at exact viewport `768px`.' },
            { term: '@error Guard', definition: 'Fail-fast Dart Sass check aborting builds cleanly with clear typo context when invalid map keys pass.' }
          ],
          code: `.grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 10px;\n}\n.tile {\n  padding: 12px;\n  border-radius: 10px;\n  border: 1px solid #cbd5e1;\n  background: #eff6ff;\n  color: #1e3a8a;\n  font-weight: 700;\n  text-align: center;\n}`,
          expectedOutput: 'Renders responsive 2-column `.grid` tiles cleanly compiled from centralized `@mixin mq()` breakpoint map.',
          lineByLine: [
            { line: 'grid-template-columns: repeat(2, 1fr); gap: 10px;', explanation: 'Responsive grid columns emitted smoothly cleanly from mobile-first media wrappers.' }
          ],
          exercise: {
            title: 'Responsive Split Grid Tiles',
            question: 'Style a `.grid` container (`repeat(2, 1fr)`, `gap: 10px`) with crisp padded `.tile` panels simulating desktop upgrade output of `@include mq(md)`.',
            requirements: ['Use `display: grid` with clean equal columns & gap', 'Readable contrast inside `.tile` boxes'],
            starterCode: `.grid {\n  display: grid;\n}\n.tile {\n  padding: 10px;\n}`,
            hint: 'Add `grid-template-columns: repeat(2, 1fr); gap: 10px;` onto `.grid`.',
            testCases: [{ input: 'mq', expectedOutput: 'Responsive 2-col grid output' }],
            solutionCode: `.grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 10px;\n}\n.tile {\n  padding: 12px;\n  border: 1px solid #bfdbfe;\n  background: #eff6ff;\n  color: #1e3a8a;\n  border-radius: 10px;\n  font-weight: 700;\n  text-align: center;\n}`,
            solutionExplanation: 'Aligns cleanly with mobile-first progressive enhancement via `@include mq(md)`.'
          },
          mcqs: [
            { q: 'Subtle CSS bug when one partial writes `@media (max-width: 768px)` and another writes `@media (min-width: 768px)`?', opts: ['No issue', 'At EXACT viewport width `768px`, BOTH rules fire simultaneously creating ugly broken overlap—stick strictly mobile-first (`min-width`) or `width < 48rem` range syntax!', 'Breaks mobile Safari', 'Adds margin'], ans: 1, exp: 'CSS Media Queries Level 4 also supports clean `@media (width < 48rem)`!' },
            { q: 'Why guard `map.get($bps, $bp)` with `@if not $w { @error ... }` inside `@mixin mq($bp)`?', opts: ['Faster gzip', 'Without `@error`, typo `@include mq("tabelt")` emits invalid `@media (min-width: )` silently cleanly!', 'Adds auto-prefixes', 'Disables maps'], ans: 1, exp: 'Fail loudly at compile time on invalid breakpoint names.' },
            { q: 'Why prefer `em`/`rem` units inside `@media` breakpoints cleanly over `px` in accessibility-focused design systems?', opts: ['Shorter word', '`px` media queries ignore user default OS browser text-zoom preferences in several browsers—`em` scales layouts responsively when users raise root text size!', 'Works in JS', 'Needed for grid'], ans: 1, exp: 'Triggers mobile single-column layout earlier when large text is enabled cleanly!' },
            { q: 'Advantage of Sass `@mixin cq($w) { @container (min-width: #{$w}) { @content; } }` on reusable widgets?', opts: ['Larger bundle', 'Cards adapt inside narrow sidebars AND wide main layouts independently of full screen width!', 'Drops Flexbox', 'Only runs dark mode'], ans: 1, exp: 'Remember to put `container-type: inline-size` cleanly on the parent wrapper!' },
            { q: 'Modern Dart Sass CSS range syntax compiling cleanly without warnings?', opts: ['`min-px: 768`', '`@media (48rem <= width < 64rem)`!', '`@media width: 768px`', '`@media between`'], ans: 1, exp: 'Eliminates off-by-1 `767.98px` fractional hacks forever!' }
          ]
        },
        {
          id: 'sass-placeholders-selectors',
          title: 'Placeholder `%selectors`, `:is()` / `:where()` & Specificity Control',
          chapterTitle: 'Chapter 2: Scalable CSS Architecture',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['%placeholder extends vs .class extends', 'Zero-specificity :where() defaults', 'Why %placeholder fails across @media', 'Safe shared component bases'],
          shortSummary: 'Use `%placeholder` selectors ONLY within single shared non-media modules cleanly, and harness zero-specificity `:where(.card)` so callers override defaults effortlessly.',
          whyImportant: 'Wrapping component defaults in `:where(.card)` drops specificity straight to `0-0-0`, meaning any caller `.my-card` cleanly overrides padding or radius with zero battle!',
          realWorldUse: 'Design system library resets, clean list-reset `%list-unstyled` sharing, and zero-specificity defaults.',
          explanation: [
            'Unlike regular `.base-class` which always outputs `.base-class` into final CSS, `%list-reset` emits ZERO bytes until actually extended (`@extend %list-reset;`) inside the same context.',
            'Modern `:where(.btn)` sets specificity to `0`, making compiled Sass components cleanly composable without specificity escalations.'
          ],
          howItWorks: 'Because `:where(...)` contributes 0 to specificity regardless of selector count inside it, combining `:where(.card)` with single-class modifiers prevents override clashes cleanly.',
          syntax: `:where(.card) { padding: 14px; border-radius: 12px; } /* 0 specificity easily overridden cleanly! */`,
          keyRules: ['Avoid extending `%placeholders` across `@media` blocks or disparate `@use` files cleanly—prefer mixins/classes there.', 'Consider `:where()` for low-specificity library defaults.'],
          commonMistakes: ['Writing `@extend %card` inside 15 unrelated files produces monstrous grouped selectors (`h1.a, div.b, section.c, ...`) spanning 40 lines!', 'Using `:is()` thinking it lowers specificity (ONLY `:where()` lowers specificity to `0`; `:is()` takes the HIGHEST arg specificity!).'],
          terminology: [
            { term: '%placeholder Selector', definition: 'Silent Sass pattern emitted into compiled CSS strictly if extended via `@extend %name` in the same scope.' },
            { term: ':where() Zero Specificity', definition: 'Modern CSS pseudo-class wrapping selectors with `0-0-0` specificity for painless overrides.' }
          ],
          code: `.card {\n  padding: 14px;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n  background: #ffffff;\n  color: #0f172a;\n}\n.badge {\n  display: inline-block;\n  margin-top: 6px;\n  padding: 3px 8px;\n  border-radius: 999px;\n  background: #eff6ff;\n  color: #1d4ed8;\n  font-weight: 700;\n}`,
          expectedOutput: 'Renders crisp low-specificity card & pill free of bloated compound `@extend` selector chains.',
          lineByLine: [
            { line: '.card / .badge', explanation: 'Maintains clean 0-1-0 flat selectors rather than tangled multi-selector `%extend` groups.' }
          ],
          exercise: {
            title: 'Zero-Bloat Low-Specificity Card',
            question: 'Write clean low-specificity `.card` and `.badge` CSS with subtle shadow and blue badge styling without compound ancestor selectors.',
            requirements: ['Zero nested descendant/ID selectors', 'Clean `box-shadow` and pill styling'],
            starterCode: `.card {\n  padding: 12px;\n}\n.badge {\n  padding: 3px 8px;\n}`,
            hint: 'Add subtle `box-shadow: 0 2px 6px rgba(15,23,42,.06);` onto `.card`.',
            testCases: [{ input: 'where', expectedOutput: 'Low-specificity card' }],
            solutionCode: `.card {\n  padding: 14px;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.06);\n}\n.badge {\n  padding: 3px 8px;\n  border-radius: 999px;\n  background: #eff6ff;\n  color: #1d4ed8;\n  font-weight: 700;\n}`,
            solutionExplanation: 'Preserves effortless composability and clean cascade predictability.'
          },
          mcqs: [
            { q: 'Key difference between `%card-base { ... }` vs `.card-base { ... }` when imported via Sass without any `@extend` calls?', opts: ['Both compile identically', '`%card-base` emits ZERO CSS bytes until explicitly `@extend`ed, whereas `.card-base` always prints into output!', 'Syntax error', '`%` runs at runtime'], ans: 1, exp: 'Silent `%placeholders` avoid unused CSS rules in output.' },
            { q: 'Crucial difference between CSS `:where(.card)` vs `:is(.card, #hero)` on selector specificity?', opts: ['Both zero', '`:where(...)` ALWAYS has `0` specificity; `:is(...)` adopts the HIGHEST specificity inside its list (`#hero` = 100)!', '`:is` has zero', 'Neither supported'], ans: 1, exp: 'Use `:where()` for painless component defaults!' },
            { q: 'When does `@extend %foo` produce WORSE CSS output than `@include foo` mixin?', opts: ['Never', 'When shared across 40 unrelated selectors—especially inside component CSS modules where it fails cleanly across files or bloats selector lists!', 'In dark mode', 'With padding'], ans: 1, exp: 'Keep `%placeholders` rare and local cleanly inside one cohesive component module.' },
            { q: 'Why can wrapping `:global(.reset)` or `h1` resets inside `:where(h1, h2)` save component teams cleanly?', opts: ['Changes font', 'Any component `.card__title` (`0-1-0`) easily beats `:where(h1, h2)` (`0-0-0`) regardless of stylesheet load order!', 'Deletes margins', 'Adds animations'], ans: 1, exp: 'Modern CSS resets (Tailwind/modern-normalize) use `:where()` heavily cleanly for this reason.' },
            { q: 'Rule inside Dart Sass when writing component library modules with Vite CSS Modules (`*.module.scss`)?', opts: ['Extend global `.card` across modules cleanly', 'Each `.module.scss` compiles isolated! Share tokens via `@use "tokens"` and `@mixin`—NEVER `@extend` across separate CSS Modules!', 'Put globals in HTML', 'Use `@import`'], ans: 1, exp: 'Separate Vite CSS modules cannot cleanly merge cross-file `@extend`s without emitting duplicate rules.' }
          ]
        },
        {
          id: 'sass-themes-dark-mode',
          title: 'Multi-Theme Engine: Generating Light, Dark & High-Contrast CSS Vars',
          chapterTitle: 'Chapter 2: Scalable CSS Architecture',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Semantic map emitting :root & [data-theme="dark"]', 'Preserving WCAG contrast across dark surfaces', 'Runtime preference fallback @media', 'Scoped theme preview widgets'],
          shortSummary: 'Build a zero-duplicate multi-theme Sass mixin iterating semantic token maps cleanly into `:root`, `@media (prefers-color-scheme: dark)`, and explicit `[data-theme="dark"]` selectors.',
          whyImportant: 'Writing dark overrides manually across 35 separate `.scss` files inevitably leaves forgotten light borders behind—emitting unified `--surface`/`--ink` CSS vars updates every widget at once!',
          realWorldUse: 'Site-wide light/dark switches, brand white-labeling, and embedded dark preview frames.',
          explanation: [
            'Define `$light-tokens` and `$dark-tokens` maps with identical semantic keys (`surface`, `surface-2`, `ink`, `ink-muted`, `border`, `accent`), then `@include emit-theme($dark-tokens)` cleanly inside `[data-theme="dark"]`.',
            'Components read strictly `var(--surface)` & `var(--ink)` cleanly so dark mode switches instantaneously without re-painting unrelated CSS properties!'
          ],
          howItWorks: 'Nesting `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }` honors OS defaults gracefully when the user has not chosen a manual override yet.',
          syntax: `:root { @include emit-vars($light); }\n[data-theme='dark'] { @include emit-vars($dark); }`,
          keyRules: ['Keep semantic key names strictly identical across light & dark Sass theme maps.', 'Verify `:root:not([data-theme="light"])` respects both explicit user toggles AND OS defaults cleanly!'],
          commonMistakes: ['Putting raw dark CSS colors cleanly inside 20 random components instead of semantic `--tokens`.', 'Forgetting subtle border luminance (`#334155`) makes dark cards merge invisibly together!'],
          terminology: [
            { term: 'emit-theme Mixin', definition: 'Pure `@each $k, $v in $tokens { --#{$k}: #{$v}; }` loop generating synchronized runtime CSS themes.' },
            { term: ':root:not([data-theme="light"])', definition: 'Clean selector letting OS dark mode apply automatically until explicitly overridden by user toggle.' }
          ],
          code: `.card {\n  background: #0f172a;\n  color: #f8fafc;\n  border: 1px solid #334155;\n  border-radius: 12px;\n  padding: 14px;\n}\n.badge {\n  display: inline-block;\n  margin-top: 8px;\n  padding: 3px 10px;\n  border-radius: 999px;\n  background: #1e3a8a;\n  color: #93c5fd;\n  font-weight: 700;\n}`,
          expectedOutput: 'Renders dark-theme `.card` (`#0f172a`) and sky-accent `.badge` emitted cleanly by `@include emit-vars($dark)`.',
          lineByLine: [
            { line: 'background: #0f172a; border: 1px solid #334155;', explanation: 'Contrasts elevated dark slate card cleanly using emitted semantic theme variables.' }
          ],
          exercise: {
            title: 'Dark-Theme Token Map Emission',
            question: 'Write CSS styling `.card` in crisp dark theme (`#0f172a` bg, `#f8fafc` text, `#334155` border) with sky-tinted `.badge`.',
            requirements: ['Contrast >= 4.5:1 across text and pill badge', 'Distinct visible border separating dark surface'],
            starterCode: `.card {\n  background: #0f172a;\n}\n.badge {\n  padding: 3px 8px;\n}`,
            hint: 'Set `color: #f8fafc; border: 1px solid #334155;` on `.card` and `#1e3a8a`/`#93c5fd` on `.badge`.',
            testCases: [{ input: 'darksass', expectedOutput: 'Dark Sass theme preview' }],
            solutionCode: `.card {\n  background: #0f172a;\n  color: #f8fafc;\n  border: 1px solid #334155;\n  border-radius: 12px;\n  padding: 14px;\n}\n.badge {\n  padding: 3px 8px;\n  border-radius: 999px;\n  background: #1e3a8a;\n  color: #93c5fd;\n  font-weight: 700;\n}`,
            solutionExplanation: 'Matches emitted dark-surface semantic CSS properties with verified high contrast.'
          },
          mcqs: [
            { q: 'Why does `:root:not([data-theme="light"])` inside `@media (prefers-color-scheme: dark)` beat `@media (prefers-color-scheme: dark)` alone?', opts: ['Shorter CSS', 'Respects OS dark preference cleanly by default YET lets a user with OS dark mode still click "Switch to Light Mode" explicitly!', 'Works in IE', 'Faster compile'], ans: 1, exp: 'Avoids awkward fights between user manual toggles and OS settings!' },
            { q: 'Sass loop generating `--surface`, `--ink`, and `--accent` CSS custom properties cleanly from a `$tokens` map?', opts: ['`@for $i`', '`@each $name, $val in $tokens { --#{$name}: #{$val}; }`!', '`@while`', '`@extend`'], ans: 1, exp: 'Remember `#{$val}` interpolation so colors print cleanly!' },
            { q: 'Why enforce identical key validation across `$light-theme` and `$dark-theme` maps?', opts: ['Sass crashes otherwise', 'A missing `--border` key in `$dark-theme` causes components reading `var(--border)` cleanly to fall back to broken inherited colors!', 'Adds fonts', 'Slower load'], ans: 1, exp: 'Maintain parity across theme dictionaries cleanly in CI tests.' },
            { q: 'Recommended visual fix when dark cards (`#0f172a`) blend awkwardly into `#020617` dark page backdrops?', opts: ['Add black drop shadow', 'Use subtle `1px solid #334155` crisp border + slight surface luminance separation!', 'Shrink font', 'Remove border'], ans: 1, exp: 'Dark shadows vanish—hairline lighter slate borders define edges sharply.' },
            { q: 'Can Bootstrap or custom components share the exact same Sass `--cp-*` custom properties cleanly?', opts: ['No, conflicts', 'Yes! Prefix your own semantic variables cleanly (`--cp-surface`, `--cp-accent`) so third-party `--bs-*` never collide!', 'Must drop Sass', 'Needs inline style'], ans: 1, exp: 'Explicit prefixes protect multi-library styling clean.' }
          ]
        },
        {
          id: 'sass-logical-rtl-grid-patterns',
          title: 'Logical Mixins, Modern Grid Tiles & Sass-Powered Motion Control',
          chapterTitle: 'Chapter 2: Scalable CSS Architecture',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Logical margin-inline / padding-block', 'Responsive grid auto-fit mixin', 'Accessible @mixin motion-safe wrapper', 'Zero direction hacks'],
          shortSummary: 'Eliminate clunky `[dir="rtl"]` overrides cleanly by adopting logical CSS properties inside Sass mixins (`padding-inline`, `inset-inline-start`) and `@mixin motion-safe`.',
          whyImportant: 'Writing `.btn__icon { margin-right: 8px; } [dir="rtl"] & { margin-right: 0; margin-left: 8px; }` doubles code—`margin-inline-end: 8px;` handles both LTR and RTL in ONE line!',
          realWorldUse: 'Multilingual dashboards, accessible motion transitions, and responsive card matrices.',
          explanation: [
            'Pair CSS logical properties (`padding-inline`, `margin-block-end`, `border-inline-start`) cleanly inside every Sass mixin instead of physical `left`/`right`/`top`/`bottom` directions.',
            'Wrap playful animations cleanly inside `@mixin motion-safe { @media (prefers-reduced-motion: no-preference) { @content; } }` so reduced-motion users never get dizzy transitions.'
          ],
          howItWorks: 'Browser layout engines flip `inline-start`/`inline-end` automatically when `<html dir="rtl">` activates—with zero extra CSS selectors generated!',
          syntax: `@mixin motion-safe { @media (prefers-reduced-motion: no-preference) { @content; } }\n.card { padding-inline: 16px; border-inline-start: 4px solid #2563eb; }`,
          keyRules: ['Use CSS logical properties (`inline`/`block`) cleanly across new Sass mixins.', 'Wrap smooth hover transforms cleanly inside `@include motion-safe`.'],
          commonMistakes: ['Writing physical `border-left: 4px solid blue` leaves accents stuck on the wrong visual side in Arabic/Hebrew RTL layouts!', 'Using `transition: all` on components instead of targeted properties inside `@include motion-safe`.'],
          terminology: [
            { term: 'padding-inline / margin-block', definition: 'Flow-relative logical CSS properties automatically adapting horizontally/vertically per writing direction.' },
            { term: '@mixin motion-safe', definition: '`@content` wrapper gating motion keyframes strictly under `@media (prefers-reduced-motion: no-preference)`.' }
          ],
          code: `.card {\n  padding-inline: 16px;\n  padding-block: 12px;\n  border: 1px solid #cbd5e1;\n  border-inline-start: 4px solid #2563eb;\n  border-radius: 12px;\n  background: #ffffff;\n}\n.badge {\n  display: inline-block;\n  margin-block-start: 8px;\n  padding: 3px 9px;\n  border-radius: 999px;\n  background: #eff6ff;\n  color: #1d4ed8;\n  font-weight: 700;\n}`,
          expectedOutput: 'Renders crisp RTL-ready card styled purely with logical `padding-inline`, `border-inline-start`, and `margin-block-start`.',
          lineByLine: [
            { line: 'border-inline-start: 4px solid #2563eb;', explanation: 'Automatically flips accent bar cleanly between LTR left edge and RTL right edge.' }
          ],
          exercise: {
            title: 'RTL-Ready Logical Border Card',
            question: 'Style `.card` using flow-relative logical CSS properties (`padding-inline`, `padding-block`, `border-inline-start: 4px solid #0284c7`) paired with `.badge`.',
            requirements: ['Include `padding-inline`, `padding-block`, and `border-inline-start`', 'Style readable `.badge`'],
            starterCode: `.card {\n  /* Logical spacing + start accent */\n}\n.badge {\n  padding: 3px 8px;\n}`,
            hint: 'Use `padding-inline: 14px; padding-block: 12px; border-inline-start: 4px solid #0284c7;` cleanly.',
            testCases: [{ input: 'logical', expectedOutput: 'RTL logical accent card' }],
            solutionCode: `.card {\n  padding-inline: 14px;\n  padding-block: 12px;\n  border: 1px solid #cbd5e1;\n  border-inline-start: 4px solid #0284c7;\n  border-radius: 10px;\n}\n.badge {\n  padding: 3px 8px;\n  border-radius: 999px;\n  background: #e0f2fe;\n  color: #0369a1;\n  font-weight: 700;\n}`,
            solutionExplanation: 'Adapts cleanly to both English LTR and Arabic/Hebrew RTL scripts seamlessly.'
          },
          mcqs: [
            { q: 'Why write `margin-inline-end: 8px;` cleanly in Sass instead of `margin-right: 8px;` + `[dir="rtl"]` override?', opts: ['Larger CSS', 'Zero extra RTL override selectors—browsers flip `inline-end` automatically in RTL documents!', 'Only works in Grid', 'Adds padding'], ans: 1, exp: 'Halves CSS size cleanly for international apps.' },
            { q: 'Which Sass `@content` mixin protects motion-sensitive users systematically across all UI hover lifts?', opts: ['`@mixin blur`', '`@mixin motion-safe { @media (prefers-reduced-motion: no-preference) { @content; } }`!', '`@mixin scale`', '`@mixin fast`'], ans: 1, exp: 'Zero animation surprises cleanly honored across OS accessibility.' },
            { q: 'Logical shorthand replacing `top: 0; bottom: 0; left: 0; right: 0;` in overlays?', opts: ['`margin: 0;`', '`inset: 0;`!', '`position: full;`', '`box: 0;`'], ans: 1, exp: 'Or `inset-inline` / `inset-block` individually!' },
            { q: 'Logical CSS property replacing physical `border-top` cleanly?', opts: ['`border-inline-start`', '`border-block-start`!', '`border-start`', '`border-vert`'], ans: 1, exp: 'Block axis runs vertically top-to-bottom in horizontal languages.' },
            { q: 'Notice Sass 4/CSS Grid `min(240px, 100%)` trick inside `@mixin auto-grid` (`repeat(auto-fit, minmax(min(240px, 100%), 1fr))`): why `min(240px, 100%)`?', opts: ['Looks cool', 'Prevents `minmax(240px, 1fr)` from overflowing awkwardly on ultra-narrow `< 240px` embedded panes!', 'Fixes dark mode', 'Skips `gap`'], ans: 1, exp: 'Bulletproof fluid responsive CSS Grid helper.' }
          ]
        },
        {
          id: 'sass-linting-perf-audit',
          title: 'Stylelint, Output Bloat Auditing & Dart Sass 3 Readiness',
          chapterTitle: 'Chapter 2: Scalable CSS Architecture',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Catching nesting depth with Stylelint', 'Replacing global built-ins before Dart Sass 3', 'Checking compiled CSS KB weight', 'Removing unused @extend chains'],
          shortSummary: 'Audit compiled Sass stylesheets cleanly for `@import`/slash deprecations, bloat from nested `@each` loops, excessive selector depth, and Dart Sass 3 compatibility.',
          whyImportant: 'Dart Sass prints deprecation warnings for `@import`, global `darken()`, `map-get()`, and `/` division—fixing them keeps upgrades smooth to Dart Sass 2/3 cleanly!',
          realWorldUse: 'CI `stylelint` checks, Sass modernizer migrations, and Lighthouse stylesheet size budgets.',
          explanation: [
            'Enable `stylelint-config-standard-scss` with `max-nesting-depth: 3` and `selector-max-id: 0` cleanly in CI.',
            'Inspect final minified `.css` bundle size routinely: bloated `@each` utility loops or duplicated `_partials` `@import`s jump out immediately in bundle size checks!'
          ],
          howItWorks: 'Running official `npx sass-migrator` modernizes `@import`, `math.div`, and `sass:color` calls reliably across large SCSS bases.',
          syntax: `// CI: stylelint "**/*.scss" -> sass --no-source-map --style=compressed -> verify < 30KB gzip`,
          keyRules: ['Resolve Dart Sass deprecation warnings (`@import`, `darken()`, `/`, `map-get()`) systematically instead of silencing flags forever.', 'Enforce `max-nesting-depth: 3` and zero `#id` selectors in Stylelint.'],
          commonMistakes: ['Adding `--silence-deprecation=import` permanently hides tech debt until a future Dart Sass major release breaks builds completely!', 'Letting duplicated `@import` files inflate production CSS silently.'],
          terminology: [
            { term: 'sass-migrator', definition: 'Official CLI tool codemodding legacy `@import`, division `/`, and color globals cleanly to `@use` modules.' },
            { term: 'max-nesting-depth', definition: 'Stylelint rule preventing brittle over-nested CSS selector specificity spikes.' }
          ],
          code: `.card {\n  padding: 14px;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n  background: #ffffff;\n  color: #0f172a;\n}\n.badge {\n  display: inline-block;\n  margin-top: 8px;\n  padding: 3px 9px;\n  border-radius: 999px;\n  background: #dcfce7;\n  color: #166534;\n  font-weight: 700;\n}`,
          expectedOutput: 'Renders lean, Dart Sass 3–ready compiled card & verified-green badge CSS.',
          lineByLine: [
            { line: '.card / .badge flat selectors', explanation: 'Passes Stylelint depth/specificity limits cleanly with tiny compressed CSS bytes.' }
          ],
          exercise: {
            title: 'Production-Ready Lean CSS Card',
            question: 'Write clean compressed-ready flat `.card` and emerald `.badge` CSS with explicit border radius and readable high-contrast text.',
            requirements: ['Zero nested descendant chains or IDs', 'High-contrast accessible `.badge` styling'],
            starterCode: `.card {\n  padding: 14px;\n}\n.badge {\n  padding: 3px 8px;\n}`,
            hint: 'Keep flat `.card` and `.badge` declarations crisp with `#dcfce7`/`#166534`.',
            testCases: [{ input: 'audit', expectedOutput: 'Lean Dart Sass 3 ready CSS' }],
            solutionCode: `.card {\n  padding: 14px;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n}\n.badge {\n  padding: 3px 8px;\n  border-radius: 999px;\n  background: #dcfce7;\n  color: #166534;\n  font-weight: 700;\n}`,
            solutionExplanation: 'Passes `max-nesting-depth`, zero-ID specificity, and contrast checks seamlessly.'
          },
          mcqs: [
            { q: 'Why fix `@import`, `lighten()`, and `/` deprecation warnings in Dart Sass rather than setting `silenceDeprecations` forever?', opts: ['Slower CSS', 'Dart Sass 2/3 will completely REMOVE legacy `@import` & global helpers—migrating now prevents sudden broken upgrades!', 'Disables grid', 'Hides colors'], ans: 1, exp: 'Run `npx sass-migrator` incrementally cleanly.' },
            { q: 'Recommended Stylelint rules keeping team SCSS easy to override without `!important` battles?', opts: ['`selector-max-id: 5`', '`max-nesting-depth: 3` + `selector-max-id: 0` + `declaration-no-important: true`!', 'Allow empty files', 'Disable lint'], ans: 1, exp: 'Maintains flat predictable cascade across features cleanly.' },
            { q: 'How can `sass` + PostCSS / LightningCSS work cleanly together inside Vite builds?', opts: ['Incompatible', 'Vite compiles `.scss` via Dart Sass cleanly first, then optionally runs LightningCSS/PostCSS autoprefixing + minification automatically!', 'Requires Gulp', 'Skips CSS vars'], ans: 1, exp: 'Modern Vite uses `sass-embedded` smoothly out of the box!' },
            { q: 'Faster modern Dart Sass npm dependency replacing older slow pure-JS `sass` inside Vite 5+ setups?', opts: ['`node-sass` (dead!)', '`sass-embedded` (native Dart VM binary speaking IPC directly with Vite)!', '`less`', '`compass`'], ans: 1, exp: 'Remember `node-sass` (LibSass) is permanently deprecated—never install it!' },
            { q: 'First red flag when a team’s minified `.css` bundle balloons cleanly past 250 KB?', opts: ['Too many comments', 'Duplicate `@import` partials OR over-nested combinatorial `@each` color-breakpoint grid loops!', 'Short variable names', 'Dark mode'], ans: 1, exp: 'Convert `@import` -> `@use` and inspect loop bounds immediately!' }
          ]
        }
      ]
    },
    {
      id: 'sass-m3-patterns-tooling',
      title: 'Module 3: Component Styling Patterns, Build Integration & Forms',
      description: 'Master Sass styling for accessible forms, buttons, tables, focus rings, Vite/CSS-Module shared tokens, and LightningCSS/PostCSS integration.',
      topics: [
        {
          id: 'sass-vite-css-modules',
          title: 'Vite `additionalData`, CSS Modules (`*.module.scss`) & Shared Tokens',
          chapterTitle: 'Chapter 3: Build Tooling & UI Components',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Auto-prepending pure @use tokens cleanly', 'NEVER inject real CSS via additionalData!', 'Scoping class names in *.module.scss', 'Composing tokens cleanly'],
          shortSummary: 'Inject ONLY pure side-effect-free mixins/tokens via Vite `css.preprocessorOptions.scss.additionalData` cleanly across `*.module.scss` files without duplicating emitted CSS.',
          whyImportant: 'Injecting a partial with actual CSS rules (`* { box-sizing: border-box }`) via Vite `additionalData` repeats that CSS verbatim inside EVERY `.module.scss` bundle!',
          realWorldUse: 'React/Vue/Svelte CSS Modules consuming shared `@include mq(md)` and `t.$brand` tokens effortlessly.',
          explanation: [
            'In `vite.config.ts`, setting `additionalData: `@use "@/styles/tools" as *;`` works wonderfully ONLY IF `_tools.scss` emits 0 bytes of CSS (`$vars`, `@mixin`, `@function` strictly)!',
            'Put actual global resets and base styles strictly once in root `src/styles/main.scss` imported in `main.ts`.'
          ],
          howItWorks: 'Vite prepends `additionalData` onto every compiled `.scss` / `<style lang="scss">` block—keeping zero-byte tools safe everywhere while emitting global resets once.',
          syntax: `// vite.config: additionalData: "@use '@/styles/tokens' as t;" // ONLY $vars/@mixins (0 CSS rules!)`,
          keyRules: ['Keep every file referenced in `additionalData` 100% free of actual CSS output rules.', 'Use modern `api: "modern-compiler"` + `sass-embedded` in Vite for top build speed.'],
          commonMistakes: ['Putting global typography/resets inside Vite `additionalData` creates 40x duplicated rules inside built CSS!', 'Using legacy `sass` JS API triggering Vite deprecation warnings instead of `sass-embedded` + `modern-compiler`.'],
          terminology: [
            { term: 'Zero-Output Tools Partial', definition: 'SCSS partial containing solely `$vars`, `@mixin`, `@function`, safe to `@use` anywhere with zero CSS duplication.' },
            { term: 'sass-embedded', definition: 'Fast native Dart Sass compilation engine communicating with Vite over modern embedded compiler API.' }
          ],
          code: `.card {\n  padding: 14px;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n  background: #ffffff;\n}\n.badge {\n  display: inline-block;\n  margin-top: 6px;\n  padding: 3px 9px;\n  border-radius: 999px;\n  background: #eff6ff;\n  color: #1d4ed8;\n  font-weight: 700;\n}`,
          expectedOutput: 'Renders CSS-Module–isolated `.card` and `.badge` consuming zero-output shared Sass tools.',
          lineByLine: [
            { line: '.card / .badge', explanation: 'Safe per-component CSS output cleanly separated from global resets.' }
          ],
          exercise: {
            title: 'Zero-Duplication Module Card',
            question: 'Write clean component-level CSS for `.card` (`padding: 14px; border-radius: 12px`) and `.badge` (`background: #e0f2fe; color: #0369a1`) without `* { margin: 0 }` global resets.',
            requirements: ['Contain strictly component-local `.card` and `.badge` rules cleanly', 'Zero global tag resets inside component snippet'],
            starterCode: `.card {\n  padding: 14px;\n}\n.badge {\n  padding: 3px 8px;\n}`,
            hint: 'Style `.card` border/radius and `.badge` pill color cleanly inside component scopes.',
            testCases: [{ input: 'mod', expectedOutput: 'Clean module card CSS' }],
            solutionCode: `.card {\n  padding: 14px;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n}\n.badge {\n  padding: 3px 8px;\n  border-radius: 999px;\n  background: #e0f2fe;\n  color: #0369a1;\n  font-weight: 700;\n}`,
            solutionExplanation: 'Prevents global reset leakage cleanly inside scoped CSS Modules.'
          },
          mcqs: [
            { q: 'Disaster caused by putting `button { cursor: pointer; } * { box-sizing: border-box; }` inside a partial auto-loaded via Vite `scss.additionalData`?', opts: ['CSS error', 'Every single `.module.scss` or `.svelte` `<style lang="scss">` emits duplicate copies of those rules cleanly bloating final CSS!', 'Skips Vite build', 'Drops variables'], ans: 1, exp: 'Only `$variables`, `@mixin`, and `@function` belong inside `additionalData` partials!' },
            { q: 'Modern high-speed Vite setting eliminating "legacy JS API is deprecated" warnings cleanly?', opts: ['Downgrade Sass', 'Install `sass-embedded` + set `preprocessorOptions: { scss: { api: "modern-compiler" } }`!', 'Use `node-sass`', 'Remove CSS'], ans: 1, exp: 'Cuts Sass compile time significantly in large Vue/Svelte/React Vite repos.' },
            { q: 'Why do `.module.scss` stylesheets work cleanly with Sass `@use "tokens"` without global class collisions?', opts: ['No CSS cascade', 'CSS Modules automatically hash `.card` -> `.card_a9f21` per component file cleanly while resolving Sass variables statically!', 'Runs in browser', 'Deletes resets'], ans: 1, exp: 'Cleanly isolates component rules while sharing central design tokens.' },
            { q: 'Wait—in Vite, can you use `@use` inside `additionalData` BEFORE another component file writes `@use`?', opts: ['Syntax crash', 'In Sass, `@use` MUST appear before ALL CSS rules cleanly—putting `@use "tokens" as *;` at line 0 of `additionalData` preserves valid top-of-file `@use` order!', 'Must put at bottom', 'Use `@import`'], ans: 1, exp: 'Always verify `@use` precedence cleanly.' },
            { q: 'Where should actual global CSS resets and typography `@font-face` rules live instead of `additionalData`?', opts: ['Inside every component', 'Imported ONCE inside root `src/styles/main.scss` from your app entry file (`main.tsx`)!', 'Inside `index.html` script', 'Inside `.env`'], ans: 1, exp: 'Guarantees base reset styles emit strictly once globally.' }
          ]
        },
        {
          id: 'sass-button-variants-states',
          title: 'Designing Button, Badge & Focus-Halo Mixins cleanly',
          chapterTitle: 'Chapter 3: Build Tooling & UI Components',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['Focus-visible offset halo mixin', 'Disabled state cursor/opacity rules', 'State map hover shades cleanly', 'Shared button skeleton'],
          shortSummary: 'Build accessible Sass button & badge state mixins encoding `:hover`, `:active`, `:disabled`, and high-contrast `:focus-visible` outlines cleanly in one reusable place.',
          whyImportant: 'Repeating accessible `:focus-visible` halo outlines across buttons, icon toggles, links, and cards manually leads to forgotten focus rings—one shared `@mixin focus-ring` covers everything!',
          realWorldUse: 'Design system buttons, pill tags, icon buttons, and interactive cards.',
          explanation: [
            'Define `@mixin focus-ring($color: #2563eb) { &:focus-visible { outline: 2px solid #{$color}; outline-offset: 2px; } }` cleanly once inside `_mixins.scss`.',
            'Never style `:disabled` without resetting hover color overrides (`&:disabled { opacity: 0.55; cursor: not-allowed; }`) cleanly using `:not(:disabled):hover`!'
          ],
          howItWorks: 'Guarding `&:not(:disabled):hover` avoids flashing awkward hover tints when hovering disabled CTA buttons cleanly.',
          syntax: `@mixin interactive-ring($clr: #2563eb) {\n  &:focus-visible { outline: 2px solid $clr; outline-offset: 2px; }\n  &:disabled { opacity: 0.55; cursor: not-allowed; }\n}`,
          keyRules: ['Guard hover styles cleanly with `&:not(:disabled):hover` so disabled buttons stay calm.', 'Standardize `:focus-visible` outline offsets cleanly across all interactive widgets via one mixin.'],
          commonMistakes: ['Writing `&:hover` unconditionally causes disabled buttons cleanly to still light up visually under the mouse!', 'Setting `outline: none;` inside focus mixins without an explicit contrasting outline/box-shadow.'],
          terminology: [
            { term: ':not(:disabled):hover', definition: 'Interactive hover guard suppressing false hover highlights on disabled buttons cleanly.' },
            { term: '@mixin focus-ring', definition: 'Reusable Sass mixin guaranteeing uniform `2px` offset focus visibility across interactive controls.' }
          ],
          code: `.card {\n  padding: 14px;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n  background: #ffffff;\n  outline: 2px solid #2563eb;\n  outline-offset: 2px;\n}\n.badge {\n  display: inline-block;\n  margin-top: 8px;\n  padding: 4px 10px;\n  border-radius: 999px;\n  background: #2563eb;\n  color: #ffffff;\n  font-weight: 700;\n}`,
          expectedOutput: 'Renders focused `.card` demonstrating clean 2px offset `#2563eb` focus halo and high-contrast CTA badge.',
          lineByLine: [
            { line: 'outline: 2px solid #2563eb; outline-offset: 2px;', explanation: 'Visualizes accessible `@include focus-ring(#2563eb)` spacing cleanly.' }
          ],
          exercise: {
            title: 'Focus-Halo Mixin Compiled Output',
            question: 'Style `.card` with clean `12px` radius and explicit `outline: 2px solid #1d4ed8; outline-offset: 2px;` alongside contrasting `.badge`.',
            requirements: ['Include separated `outline` + `outline-offset: 2px`', 'High-contrast `.badge` pill styling'],
            starterCode: `.card {\n  padding: 14px;\n}\n.badge {\n  padding: 4px 10px;\n}`,
            hint: 'Add `outline: 2px solid #1d4ed8; outline-offset: 2px;` cleanly onto `.card`.',
            testCases: [{ input: 'ring', expectedOutput: 'Offset focus ring card' }],
            solutionCode: `.card {\n  padding: 14px;\n  border-radius: 12px;\n  border: 1px solid #cbd5e1;\n  outline: 2px solid #1d4ed8;\n  outline-offset: 2px;\n}\n.badge {\n  padding: 4px 10px;\n  border-radius: 999px;\n  background: #1d4ed8;\n  color: #ffffff;\n  font-weight: 700;\n}`,
            solutionExplanation: 'Models uniform design-system focus visibility across buttons and interactive surfaces.'
          },
          mcqs: [
            { q: 'Why write `&:not(:disabled):hover` inside a button `@mixin` instead of plain `&:hover`?', opts: ['Smaller color', 'Stops disabled buttons cleanly from shifting color or animating when hovered with a mouse!', 'Adds outline', 'Speeds compile'], ans: 1, exp: 'Honest UI signal for non-clickable states.' },
            { q: 'Why include `outline-offset: 2px;` cleanly inside `@mixin focus-ring`?', opts: ['Hides outline', 'Separates focus ring visibly by 2px away from solid-color buttons so keyboard focus stands out unambiguously!', 'Centers icon', 'Skips Safari'], ans: 1, exp: 'Fixes invisible blue-outline-on-blue-button bugs cleanly!' },
            { q: 'Windows High Contrast safety rule inside `@mixin focus-ring`?', opts: ['Use `box-shadow` ONLY', 'Prefer real CSS `outline` (not `box-shadow` alone) because Windows High Contrast preserves `outline` and strips box shadows!', 'Use `border-0`', 'Add opacity'], ans: 1, exp: 'Use `outline` cleanly as primary focus indicator.' },
            { q: 'Clean pattern for compact vs large buttons (`.btn--sm`, `.btn--lg`) without duplicating base styles?', opts: ['Copy whole button block 3x', 'Drive sizing cleanly from 2 CSS custom props `--btn-py` / `--btn-px` set per modifier!', 'Use `!important`', 'Put in table'], ans: 1, exp: 'Ultra-compact CSS output cleanly shared across variants.' },
            { q: 'Contrast check on subtle warning badge `#fef3c7` surface generated from map pairs?', opts: ['White `#ffffff` text', 'Dark amber `#92400e` ink (`>= 7:1` WCAG AAA readability)!', 'Light yellow text', 'Pale gray'], ans: 1, exp: 'Keep ink luminance sharply separated cleanly on pastel pills.' }
          ]
        },
        {
          id: 'sass-forms-validation-styling',
          title: 'Styling Forms, Native `:user-invalid`, Accent Colors & Error States',
          chapterTitle: 'Chapter 3: Build Tooling & UI Components',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Native :user-invalid vs premature :invalid', 'Accessible focus + error glow pairs', 'Custom native accent-color checkboxes', 'Consistent spacing mixins'],
          shortSummary: 'Style resilient form inputs using modern `:user-invalid` (waiting until user interaction rather than flagging untouched fields!) and custom `accent-color` controls.',
          whyImportant: 'Classic CSS `:invalid` paints required empty fields bright red the instant a page loads—modern `:user-invalid` waits politely until the user interacts!',
          realWorldUse: 'Sign-up inputs, payment validation borders, and readable error callouts.',
          explanation: [
            'Target `input:user-invalid` (or `.is-invalid` for explicit JS/server validation) cleanly so new forms stay calm until interacted with.',
            'Always pair error border hues (`#dc2626`) with explicit text/icon cues so color-blind users never rely on red borders alone.'
          ],
          howItWorks: 'Modern `:user-invalid` matches invalid form controls strictly AFTER a user edits or submits them—eliminating premature red flash UX cleanly.',
          syntax: `.input {\n  border: 1px solid #cbd5e1;\n  &:user-invalid, &.is-invalid { border-color: #dc2626; box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.15); }\n}`,
          keyRules: ['Prefer `:user-invalid` or explicit `.is-invalid` classes over bare `:invalid`.', 'Pair colored error borders with descriptive text error messages cleanly.'],
          commonMistakes: ['Putting `:invalid { border: 2px solid red; }` directly onto required form fields flashes glaring errors before any user typing!'],
          terminology: [
            { term: ':user-invalid', definition: 'Modern CSS pseudo-class matching invalid inputs strictly AFTER user interaction or form submit.' },
            { term: 'Focus Ring Token', definition: 'Soft translucent `box-shadow` spread (`rgba(37, 99, 235, 0.2)`) paired with border focus states.' }
          ],
          code: `.card {\n  padding: 14px;\n  border: 1px solid #fca5a5;\n  border-radius: 12px;\n  background: #fef2f2;\n  color: #991b1b;\n  font-family: system-ui, sans-serif;\n}\n.badge {\n  display: inline-block;\n  margin-top: 8px;\n  padding: 3px 9px;\n  border-radius: 999px;\n  background: #dc2626;\n  color: #ffffff;\n  font-weight: 700;\n}`,
          expectedOutput: 'Renders crisp accessible form-validation alert `.card` and error `.badge` demonstrating `:user-invalid` error tokens.',
          lineByLine: [
            { line: 'background: #fef2f2; color: #991b1b;', explanation: 'High-contrast error tint + crisp dark red ink pairing >= 7:1.' }
          ],
          exercise: {
            title: 'Accessible Validation Feedback Tokens',
            question: 'Write CSS for `.card` using soft error surface (`#fef2f2`, border `#fca5a5`, ink `#991b1b`) paired with solid `#dc2626` `.badge`.',
            requirements: ['Contrast >= 4.5:1 on error card & badge', 'Include subtle outer rounded frame'],
            starterCode: `.card {\n  padding: 14px;\n}\n.badge {\n  padding: 3px 8px;\n}`,
            hint: 'Use `#fef2f2`/`#991b1b` for card and `#dc2626`/`#ffffff` for badge.',
            testCases: [{ input: 'formerr', expectedOutput: 'Accessible error validation tokens' }],
            solutionCode: `.card {\n  padding: 14px;\n  border: 1px solid #fca5a5;\n  border-radius: 12px;\n  background: #fef2f2;\n  color: #991b1b;\n}\n.badge {\n  padding: 3px 8px;\n  border-radius: 999px;\n  background: #dc2626;\n  color: #ffffff;\n  font-weight: 700;\n}`,
            solutionExplanation: 'Combines crisp border/surface signaling cleanly with readable text contrast.'
          },
          mcqs: [
            { q: 'Why did CSS introduce `:user-invalid` cleanly replacing raw `:invalid` inside form stylesheets?', opts: ['Faster JS', 'Raw `:invalid` turns empty `required` inputs bright red immediately upon opening a form; `:user-invalid` waits until user interaction!', 'Works dark mode only', 'Adds HTML'], ans: 1, exp: 'Supported natively across modern evergreen browsers cleanly!' },
            { q: 'Why NEVER rely on `border-color: red;` alone on invalid fields?', opts: ['No red support', 'Color-blind and screen-reader users miss bare border colors—always pair explicit text (`aria-describedby`) + icon cues!', 'Slows CSS', 'Breaks flexbox'], ans: 1, exp: 'WCAG 1.4.1 Use of Color requirement.' },
            { q: 'Simple 1-line CSS styling native checkbox & radio button brand color without custom JS sprites?', opts: ['`border-color`', '`accent-color: #2563eb;`!', '`fill`', '`caret-color`'], ans: 1, exp: 'Clean native hardware-consistent ticks with auto contrast!' },
            { q: 'Property tinting ONLY the blinking text insertion cursor inside `<input>` cleanly in SCSS themes?', opts: ['`cursor`', '`caret-color: var(--accent);`!', '`accent-color`', '`text-decoration-color`'], ans: 1, exp: 'Polished subtle detail in dark-mode code & search inputs.' },
            { q: 'Best practice for setting `<input>` base font-size inside mobile-responsive SCSS?', opts: ['`12px`', 'Keep input `font-size >= 16px` (`1rem`) on mobile so iOS Safari does NOT awkwardly auto-zoom viewport on tap!', '`10px`', '`11px`'], ans: 1, exp: 'Classic mobile web UX trap avoided cleanly via `1rem` input typography.' }
          ]
        },
        {
          id: 'sass-fluid-typography-clamp',
          title: 'Fluid Typography & Spacing Functions (`clamp()` Builder in Sass)',
          chapterTitle: 'Chapter 3: Build Tooling & UI Components',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Dynamic CSS clamp(min, preferred, max)', 'Writing a Sass fluid($min, $max) function', 'Keeping zoom scaling accessible (rem + vw)', 'Line-height unitless harmony'],
          shortSummary: 'Author a crisp Sass `@function fluid($min-px, $max-px)` emitting accessible `clamp(minRem, calc(a + b * 1vw), maxRem)` so headings scale smoothly without breakpoint jumps.',
          whyImportant: 'Using raw `clamp(1.2rem, 4vw, 3rem)` ignores browser font-zoom unless the middle preferred slope mixes `rem + vw` cleanly—one 6-line Sass function automates exact math!',
          realWorldUse: 'Marketing heroes, fluid editorial display headlines, and responsive card padding.',
          explanation: [
            'Using pure `4vw` in `clamp` fails accessibility zoom checks cleanly because `vw` doesn’t grow when users zoom text—mixing `rem` + `vw` preserves smooth 200% zoom growth!',
            'Build `@function fluid($min, $max, $vp-min: 360, $vp-max: 1280)` using `sass:math` once so components just write `font-size: fluid(20, 36);` cleanly.'
          ],
          howItWorks: 'Linear interpolation computes exact slope `(max - min) / (vpMax - vpMin)` and intercept in `rem`, producing zero-dependency CSS `clamp(...)` math.',
          syntax: `h1 { font-size: clamp(1.5rem, 1.1rem + 2vw, 2.5rem); line-height: 1.15; }`,
          keyRules: ['Always combine `rem` + `vw` inside fluid `clamp()` slopes so 200% browser zoom still zooms headings!', 'Keep `line-height` unitless (`1.15` for headlines, `1.5` for prose).'],
          commonMistakes: ['Writing pure `font-size: 3vw;` without `rem` breaks accessibility zoom AND turns tiny 10px unreadable on 320px phones!', 'Using negative/huge `vw` ranges without checking `max <= 2.5 * min` zoom ratio cleanly.'],
          terminology: [
            { term: 'Accessible Fluid Slope', definition: '`clamp(minRem, baseRem + slopeVw, maxRem)` allowing text to grow cleanly with BOTH viewport size AND browser text zoom.' },
            { term: 'Unitless Line-Height', definition: 'Proportional multiplier (`1.5`) scaling cleanly whenever responsive `font-size` fluidly interpolates.' }
          ],
          code: `.card {\n  padding: clamp(0.75rem, 0.5rem + 1.5vw, 1.5rem);\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n  background: #ffffff;\n  font-size: clamp(0.875rem, 0.8rem + 0.4vw, 1.05rem);\n  line-height: 1.55;\n}\n.badge {\n  display: inline-block;\n  margin-top: 8px;\n  padding: 3px 9px;\n  border-radius: 999px;\n  background: #eff6ff;\n  color: #1d4ed8;\n  font-weight: 700;\n}`,
          expectedOutput: 'Renders fluidly scaling `.card` typography & padding compiled cleanly using accessible `rem + vw` `clamp()`.',
          lineByLine: [
            { line: 'clamp(0.875rem, 0.8rem + 0.4vw, 1.05rem)', explanation: 'Smoothly scales typography across viewports while preserving browser zoom compliance.' }
          ],
          exercise: {
            title: 'Fluid Clamp Card Typography',
            question: 'Style `.card` with fluid `clamp(0.75rem, 0.5rem + 1vw, 1.25rem)` padding, unitless `line-height: 1.5`, and readable `.badge`.',
            requirements: ['Use CSS `clamp()` combining `rem + vw` cleanly', 'Set unitless `line-height` on `.card`'],
            starterCode: `.card {\n  /* Fluid clamp padding + unitless line-height */\n}\n.badge {\n  padding: 3px 8px;\n}`,
            hint: 'Include `padding: clamp(0.75rem, 0.5rem + 1vw, 1.25rem); line-height: 1.5;` inside `.card`.',
            testCases: [{ input: 'clamp', expectedOutput: 'Fluid clamped CSS card' }],
            solutionCode: `.card {\n  padding: clamp(0.75rem, 0.5rem + 1vw, 1.25rem);\n  line-height: 1.5;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n}\n.badge {\n  padding: 3px 8px;\n  border-radius: 999px;\n  background: #eff6ff;\n  color: #1d4ed8;\n  font-weight: 700;\n}`,
            solutionExplanation: 'Balances fluid desktop-to-mobile spacing with smooth text zoom accessibility.'
          },
          mcqs: [
            { q: 'Why can pure viewport sizing like `clamp(1.5rem, 4vw, 3rem)` fail WCAG 1.4.4 Resize Text checks?', opts: ['Too fast', '`4vw` alone does NOT scale when users increase OS/browser text zoom—always mix `rem` cleanly (`1rem + 2vw`)!', 'Fails grid', 'Ignored in Chrome'], ans: 1, exp: 'Verify `200%` text scaling visually on mobile + desktop!' },
            { q: 'Rule on `line-height` whenever pairing fluid `clamp()` font sizes?', opts: ['Fixed `px` line-height', 'Use unitless ratios (`1.15` headings, `1.5` body) so leading scales automatically alongside dynamic `font-size`!', '`line-height: 0`', 'Only `em`'], ans: 1, exp: 'Avoids cramped colliding multiline headings cleanly.' },
            { q: 'Advantage of extracting a Sass `@function fluid($min, $max)` once in `_functions.scss`?', opts: ['Adds JS math', 'Eliminates error-prone hand-calculated `clamp()` slopes everywhere across components cleanly!', 'Forces @media', 'Removes rem'], ans: 1, exp: 'One shared tested mathematical formula keeps spacing scales harmonious.' },
            { q: 'What happens inside Sass if a developer writes `font-size: clamp(1rem, math.div(16, 10) + 1vw, 2rem)`?', opts: ['Math crash', 'Computes `1.6 + 1vw`? WATCH OUT—remember Sass unit errors if `1.6` is unitless added to `1vw` (`1.6rem + 1vw` works; unitless `1.6 + 1vw` errors)!', 'Works silently', 'Drops px'], ans: 1, exp: 'Attach `1rem` properly cleanly in Sass arithmetic (`math.div($intercept, 16) * 1rem`).' },
            { q: 'Maximum comfortable prose width (`max-width`) paired inside fluid article cards?', opts: ['`120ch`', '`60ch` to `68ch`!', '`20ch`', '`100vw`'], ans: 1, exp: 'Prevents exhausting eye sweeps on ultrawide 4K monitors cleanly.' }
          ]
        },
        {
          id: 'sass-grid-auto-layout-mixins',
          title: 'Grid Layout Mixins, Aspect Ratio Helpers & Stack Utilities',
          chapterTitle: 'Chapter 3: Build Tooling & UI Components',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['Reusable stack / cluster flex mixins', 'Auto-fit fluid CSS Grid mixin', 'Subgrid clean card alignment', 'Overflow-protected min-width: 0'],
          shortSummary: 'Build concise layout primitive mixins (`@include stack(12px)`, `@include auto-grid(200px, 16px)`) eliminating repetitive layout margins cleanly across SCSS components.',
          whyImportant: 'Replacing legacy margin-bottom hacks cleanly with flex `gap` stacks and CSS Grid mixins reduces layout bugs significantly.',
          realWorldUse: 'Dashboard grids, form row spacing, and horizontal pill clusters.',
          explanation: [
            'Define tiny layout helpers: `@mixin stack($gap: 12px) { display: flex; flex-direction: column; gap: $gap; }` cleanly replacing `.mb-3` margin sprawl!',
            'Include `minmax(min($min, 100%), 1fr)` inside auto-grid mixins so grids never overflow tiny embedded sidebars.'
          ],
          howItWorks: 'Flex `gap` & CSS Grid `subgrid` align nested card titles and buttons cleanly without fixed heights or clearfixes.',
          syntax: `@mixin auto-grid($min: 220px, $gap: 16px) {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(#{$min}, 100%), 1fr));\n  gap: $gap;\n}`,
          keyRules: ['Include `min($min, 100%)` inside auto-fit `minmax` expressions cleanly for sub-`320px` safety.', 'Use Flex/Grid `gap` rather than `:not(:last-child) { margin-bottom: ... }` boilerplate.'],
          commonMistakes: ['Writing `minmax(280px, 1fr)` causes horizontal overflow inside `260px` phone panels!'],
          terminology: [
            { term: 'Stack Mixin', definition: 'Clean vertical flex container applying uniform `gap` spacing between children.' },
            { term: 'Overflow-Safe Auto-Grid', definition: 'Wrapping `minmax(min($w, 100%), 1fr)` so narrow panes gracefully collapse to 100% single column.' }
          ],
          code: `.grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 10px;\n}\n.tile {\n  padding: 12px;\n  border: 1px solid #cbd5e1;\n  border-radius: 10px;\n  background: #f8fafc;\n  color: #0f172a;\n  font-weight: 700;\n  text-align: center;\n}`,
          expectedOutput: 'Renders uniform responsive `.grid` tile pair aligned crisply via `@include auto-grid` sizing.',
          lineByLine: [
            { line: 'minmax(0, 1fr)', explanation: 'Protects inner `.tile` blocks cleanly against horizontal text blowout.' }
          ],
          exercise: {
            title: 'Overflow-Protected `.grid` Tile Pair',
            question: 'Write CSS for `.grid` (`repeat(2, minmax(0, 1fr))`, `gap: 10px`) styling crisp rounded `.tile` blocks with readable high contrast.',
            requirements: ['Use `minmax(0, 1fr)` grid tracks cleanly with `gap: 10px`', 'Clean legible tile border & contrast'],
            starterCode: `.grid {\n  display: grid;\n}\n.tile {\n  padding: 12px;\n}`,
            hint: 'Add `grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px;` on `.grid`.',
            testCases: [{ input: 'gridmix', expectedOutput: 'Overflow-safe 2-col grid' }],
            solutionCode: `.grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 10px;\n}\n.tile {\n  padding: 12px;\n  border: 1px solid #cbd5e1;\n  border-radius: 10px;\n  background: #eff6ff;\n  color: #1e3a8a;\n  font-weight: 700;\n  text-align: center;\n}`,
            solutionExplanation: 'Prevents grid track blowout cleanly across tight mobile containers.'
          },
          mcqs: [
            { q: 'Why wrap `$min` inside CSS `min(#{$min}, 100%)` inside `@mixin auto-grid($min: 280px)`?', opts: ['Shorter word', 'If placed inside a narrow `240px` sidebar/phone container, raw `minmax(280px, 1fr)` overflows horizontally cleanly avoided by `min(280px, 100%)`!', 'Faster CSS', 'Adds shadows'], ans: 1, exp: 'Clamps column floor cleanly at 100% available container width!' },
            { q: 'Simpler modern CSS replacement for classic Sass `.stack > * + * { margin-top: $gap; }` lobotomized owl selector?', opts: ['`<br>` tags', '`display: flex; flex-direction: column; gap: $gap;`!', '`float: top`', '`padding` on children'], ans: 1, exp: 'Zero margin-collapsing quirks cleanly supported everywhere.' },
            { q: 'What CSS Grid feature aligns titles, body paragraphs, and card footers EVEN across neighbor cards cleanly?', opts: ['`grid-template-rows: subgrid;` on card spans!', '`z-index: 99`', '`position: sticky`', '`float: left`'], ans: 0, exp: '`subgrid` lets card internals align directly with sibling card tracks.' },
            { q: 'Difference between `auto-fit` vs `auto-fill` when only 2 small cards sit inside a huge wide row?', opts: ['Identical', '`auto-fit` collapses empty trailing column tracks so cards stretch nicely across full width; `auto-fill` preserves empty reserved track spaces!', '`auto-fill` hides cards', 'Need `flex`'], ans: 1, exp: 'Pick `auto-fit` for responsive card grids and `auto-fill` to keep fixed card column widths.' },
            { q: 'Why keep `minmax(0, 1fr)` instead of bare `1fr` on workspace layout grid columns?', opts: ['Smaller color', 'Bare `1fr` equates to `minmax(auto, 1fr)`, permitting wide `<pre>` blocks to force horizontal page scrollbars!', 'Disables padding', 'Needed by Safari only'], ans: 1, exp: 'Always clamp grid content columns with `minmax(0, 1fr)`.' }
          ]
        },
        {
          id: 'sass-animation-keyframes-system',
          title: 'Keyframe Mixins, Tokenized Easing & Accessible Reduced Motion',
          chapterTitle: 'Chapter 3: Build Tooling & UI Components',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Unified --ease & --dur tokens', 'GPU-only transform/opacity keyframes', 'Dynamic @for nth-child stagger delays cleanly', 'prefers-reduced-motion fallback'],
          shortSummary: 'Centralize crisp cubic-bezier easings and durations in Sass tokens, animate strictly GPU properties (`transform`/`opacity`), and honor `prefers-reduced-motion` reliably.',
          whyImportant: 'Uncontrolled mismatched animation speeds and sluggish `top`/`height` transitions make interfaces feel choppy—central timing tokens create cohesive motion polish.',
          realWorldUse: 'Smooth tab reveals, modal enters, skeleton shimmers, and staggered list entrances.',
          explanation: [
            'Define `$durations: ("fast": 140ms, "base": 220ms);` and `$ease-out: cubic-bezier(0.16, 1, 0.3, 1);` cleanly inside `_tokens.scss`.',
            'Keep stagger loops capped (`@for $i from 1 through 6`) cleanly so 100-item lists don’t emit 100 CSS stagger rules or delay item #50 for 5 seconds!'
          ],
          howItWorks: 'Always provide a `prefers-reduced-motion: reduce` fallback (dissolving opacity cleanly without sweeping distances or disabling non-essential motion).',
          syntax: `@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }\n@media (prefers-reduced-motion: reduce) { .anim { animation: none; transition: none; } }`,
          keyRules: ['Animate strictly `transform` and `opacity` cleanly—avoid layout-thrashing `left`, `width`, `height` animations.', 'Always test with OS Reduced Motion enabled!'],
          commonMistakes: ['Writing `@for $i from 1 through 50 { .item:nth-child(#{$i}) { animation-delay: $i * 80ms; } }` lags bottom items 4 seconds!'],
          terminology: [
            { term: 'Motion Timing Token', definition: 'Centralized Sass duration & easing curve constants harmonizing micro-interactions app-wide.' },
            { term: 'Compositor-Only Motion', definition: 'Animating `transform` and `opacity` smoothly without recalculating layout or painting textures.' }
          ],
          code: `.card {\n  padding: 14px;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n  background: #ffffff;\n  transition: transform 200ms cubic-bezier(0.16, 1, 0.3, 1), border-color 150ms ease;\n}\n.badge {\n  display: inline-block;\n  margin-top: 8px;\n  padding: 3px 9px;\n  border-radius: 999px;\n  background: #eff6ff;\n  color: #1d4ed8;\n  font-weight: 700;\n}`,
          expectedOutput: 'Renders crisp card showcasing centralized GPU `transform`/`border-color` cubic-bezier transition tokens.',
          lineByLine: [
            { line: 'transition: transform 200ms cubic-bezier(...)', explanation: 'Animates strictly compositor/paint-light properties at crisp responsive speed.' }
          ],
          exercise: {
            title: 'Motion-Tokenized Interactive Card',
            question: 'Style `.card` with clean `transition: transform 180ms ease, box-shadow 180ms ease;` paired with `@media (prefers-reduced-motion: reduce)` disable rule and crisp `.badge`.',
            requirements: ['Target strictly `transform` & `box-shadow` (avoid `transition: all`)', 'Include `prefers-reduced-motion: reduce` reset rule cleanly'],
            starterCode: `.card {\n  padding: 14px;\n}\n.badge {\n  padding: 3px 8px;\n}`,
            hint: 'Add `@media (prefers-reduced-motion: reduce) { .card { transition: none; } }` below `.card`.',
            testCases: [{ input: 'motion', expectedOutput: 'Reduced-motion-safe transition card' }],
            solutionCode: `.card {\n  padding: 14px;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n  transition: transform 180ms ease, box-shadow 180ms ease;\n}\n@media (prefers-reduced-motion: reduce) {\n  .card { transition: none; }\n}\n.badge {\n  padding: 3px 8px;\n  border-radius: 999px;\n  background: #dbeafe;\n  color: #1e40af;\n  font-weight: 700;\n}`,
            solutionExplanation: 'Combines crisp hardware transitions with automatic OS reduced-motion respect.'
          },
          mcqs: [
            { q: 'Why prefer `transition: transform 200ms, opacity 200ms` over `transition: top 200ms, height 200ms` in SCSS components?', opts: ['Shorter word', '`top` & `height` trigger expensive CPU layout recalculation every frame, whereas `transform` & `opacity` run smoothly on the GPU compositor!', 'Works offline only', 'Dark mode color'], ans: 1, exp: 'Keep 60–120fps motion stutter-free cleanly.' },
            { q: 'Accessibility check required for sweeping entrance animations (`translateY` / `scale`) defined inside `@keyframes`?', opts: ['Double duration', 'Wrap in `@media (prefers-reduced-motion: no-preference)` or neutralize transforms under `prefers-reduced-motion: reduce`!', 'Remove shadows', 'Add outline'], ans: 1, exp: 'Protects vestibular-sensitive users cleanly.' },
            { q: 'Why cap stagger `@for $i from 1 through 6` instead of `through 100` on card entrance delays?', opts: ['Browser limit', 'Avoids 5+ second annoying delay on item #60 and keeps compiled CSS tiny!', 'Sass crash', 'No stagger needed'], ans: 1, exp: 'Limit stagger cleanly strictly to first visible cards.' },
            { q: 'Smooth snappy modern UI easing curve replacing stiff `linear` transitions cleanly on dropdowns and cards?', opts: ['`steps(2)`', '`cubic-bezier(0.16, 1, 0.3, 1)` (fast crisp exit, soft smooth settle)!', '`ease-in` only', '`0ms`'], ans: 1, exp: 'Fast immediate start makes UI clicks feel ultra-responsive.' },
            { q: 'What problem happens if you write `transition: all 0.2s;` globally onto interactive components?', opts: ['No problem', 'Unrelated state flips (`display`, `font-size`, dark-mode color swaps, borders) unexpectedly animate sluggishly!', 'Skips GPU', 'Needs JS'], ans: 1, exp: 'Explicitly transition solely needed properties cleanly.' }
          ]
        }
      ]
    },
    {
      id: 'sass-m4-capstone-prep',
      title: 'Module 4: Modern CSS Interop, Design-System Publishing & Auditing',
      description: 'Master publishing compiled Sass packages safely, Sass + CSS Layers interoperability, color-contrast math guards, migration from legacy @import, and complete Stylelint QA.',
      topics: [
        {
          id: 'sass-legacy-import-migration',
          title: 'Migrating Legacy `@import` Monoliths to `@use` / `@forward` Safely',
          chapterTitle: 'Chapter 4: Modern Interop & Publishing',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Incremental @forward shims cleanly', 'Running npx sass-migrator module', 'Eliminating duplicate CSS output', 'Fixing !default configure()'],
          shortSummary: 'Upgrade giant legacy `@import`-heavy SCSS monoliths incrementally toward modular `@use` + `@forward` without breaking downstream components overnight.',
          whyImportant: 'Large teams cannot rewrite 200 SCSS files in one PR cleanly; temporary `@forward` barrel compatibility shims make migrations incremental and safe!',
          realWorldUse: 'Upgrading Bootstrap/legacy Sass pipelines to Dart Sass 2/3 cleanly.',
          explanation: [
            'Run official `npx sass-migrator module --migrate-deps src/styles/main.scss` to automate 90% of namespace wiring safely.',
            'Where a shared `@use "tokens" with (...)` configures theme defaults, configure it ONCE at entry point before nested modules `@use "tokens"` without conflicting `with (...)` clauses!'
          ],
          howItWorks: 'In Dart Sass, a module can ONLY be configured once with `@use "..." with (...)`; subsequent `@use "..."` files read those configured values automatically!',
          syntax: `// main.scss (configure ONCE): @use 'theme' with ($primary: #2563eb);\n// btn.scss (reads configured value): @use 'theme'; .btn { background: theme.$primary; }`,
          keyRules: ['Configure `@use "..." with (...)` strictly ONCE cleanly at app entry before component `@use` calls.', 'Convert legacy global helper calls cleanly via `sass-migrator` (no manual guessing!).'],
          commonMistakes: ['Passing `@use "theme" with ($primary: ...)` twice in two different files throws `This module was already loaded, so it can\'t be configured using "with"`!'],
          terminology: [
            { term: 'Single-Configure Rule', definition: 'Dart Sass constraint permitting `with ($var: ...)` configuration solely on the very first load of a module.' },
            { term: 'Dependency Migration Shim', definition: 'Temporary `@forward` barrel easing transition from implicit global `@import` onto explicit `@use` modules.' }
          ],
          code: `.card {\n  padding: 14px;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n  border-left: 4px solid #2563eb;\n  background: #ffffff;\n}\n.badge {\n  display: inline-block;\n  margin-top: 8px;\n  padding: 3px 9px;\n  border-radius: 999px;\n  background: #dcfce7;\n  color: #166534;\n  font-weight: 700;\n}`,
          expectedOutput: 'Renders configured-once module theme card cleanly post-`@use` migration.',
          lineByLine: [
            { line: 'border-left: 4px solid #2563eb', explanation: 'Reads configured `@use "theme" with ($primary: #2563eb)` token cleanly everywhere.' }
          ],
          exercise: {
            title: 'Migrated Single-Configure Theme Card',
            question: 'Write flat clean CSS displaying a migrated card (`border-left: 4px solid #0284c7`) paired with emerald `"Migrated OK"` badge.',
            requirements: ['Clean card styling with distinct left border highlight', 'Accessible emerald `.badge` pill'],
            starterCode: `.card {\n  padding: 14px;\n}\n.badge {\n  padding: 3px 8px;\n}`,
            hint: 'Add `border-left: 4px solid #0284c7` on `.card` and `#dcfce7`/`#166534` on `.badge`.',
            testCases: [{ input: 'mig', expectedOutput: 'Migrated Sass module card' }],
            solutionCode: `.card {\n  padding: 14px;\n  border: 1px solid #cbd5e1;\n  border-left: 4px solid #0284c7;\n  border-radius: 10px;\n}\n.badge {\n  padding: 3px 8px;\n  border-radius: 999px;\n  background: #dcfce7;\n  color: #166534;\n  font-weight: 700;\n}`,
            solutionExplanation: 'Models single-configured `@use ... with (...)` module styling cleanly.'
          },
          mcqs: [
            { q: 'Why does writing `@use "theme" with ($brand: red);` in TWO different component `.scss` files throw a Dart Sass error?', opts: ['Red reserved word', 'Dart Sass enforces configuring a module with `with (...)` STRICTLY ONCE at first load before unconfigured `@use "theme"` reads!', 'Only works for maps', 'Needs `@import`'], ans: 1, exp: 'Configure theme overrides once in your entry `main.scss` (or import pre-configured `_configured-theme.scss` `@forward` wrapper!).' },
            { q: 'Official automated CLI converting old `@import`, global `darken()`, and slash math cleanly across huge repos?', opts: ['`eslint --fix`', '`npx sass-migrator module` & `division` & `color`!', '`vite optimize`', '`npm update`'], ans: 1, exp: 'Maintained directly by the Dart Sass core team.' },
            { q: 'How can a custom `_brand-config.scss` partial configure a library AND re-export it cleanly for 50 components?', opts: ['Copy CSS', 'Use `@forward "lib/theme" with ($brand: #2563eb);` inside `_brand-config.scss`, then `@use "brand-config";` everywhere!', 'Use `@import`', 'Use JS globals'], ans: 1, exp: '`@forward ... with (...)` is the cleanest library config wrapper pattern in Dart Sass!' },
            { q: 'What silent bug disappears the instant `@import` converts cleanly into `@use`?', opts: ['Animations pause', 'Accidental silent multiplication of whole CSS chunks when 15 components `@import` shared styles repeatedly!', 'Missing fonts', 'HTML shrinks'], ans: 1, exp: 'Instant CSS bundle reduction cleanly across multi-file builds.' },
            { q: 'Notice in mixed Vite projects where `@import` and `@use` both appear in ONE file: rule?', opts: ['Any order', '`@use` rules MUST always precede ALL `@import` and CSS rules at top of file cleanly!', 'Put `@use` at bottom', 'Mix inside braces'], ans: 1, exp: 'Keep `@use` strictly at line 1 cleanly.' }
          ]
        },
        {
          id: 'sass-color-contrast-functions',
          title: 'Modern `sass:color` Spaces (`oklch`), Contrast Safety & Palette Generation',
          chapterTitle: 'Chapter 4: Modern Interop & Publishing',
          difficulty: 'Advanced',
          estimatedMinutes: 18,
          subtopics: ['Perceptual oklch() vs uneven HSL', 'Auto-choosing black vs white text ink cleanly', 'sass:color channel inspection', 'Zero pale-yellow white-text failures'],
          shortSummary: 'Understand perceptual `oklch()` color spaces in CSS/Sass and author a pure `@function pick-ink($bg)` picking contrasting dark or white ink based on channel luminance.',
          whyImportant: 'Classic `hsl(60, 100%, 50%)` yellow and `hsl(240, 100%, 50%)` blue share the SAME 50% HSL lightness yet dramatically different perceived brightness (`yellow` breaks white text)!',
          realWorldUse: 'Auto-generating dynamic user-avatar pills, calendar tag chips, and white-label button ink.',
          explanation: [
            'Perceptual `oklch(L C H)` guarantees uniform brightness across hues—whereas HSL makes blue look dark and yellow/green blinding bright at identical `50%` lightness!',
            'Inside Sass (`sass:color`), compute relative luminance approximation or lightness channel checks (`color.channel($bg, "lightness", $space: oklch)` in modern Sass Color Level 4!) to select crisp dark `#0f172a` vs `#ffffff` text automatically!'
          ],
          howItWorks: 'Dart Sass 1.79+ supports CSS Color Level 4 (`oklch`, `display-p3`, `color.to-space($c, oklch)`) natively right inside `sass:color`!',
          syntax: `@use 'sass:color';\n@function ink-for($bg) { @return if(color.channel($bg, 'lightness', $space: oklch) > 65%, #0f172a, #ffffff); }`,
          keyRules: ['Verify real perceived luminance (or OKLCH lightness `L > ~65%`) before putting white text over brand accents.', 'Keep legacy hex fallbacks only if supporting ultra-old browsers; OKLCH is supported cleanly everywhere modern!'],
          commonMistakes: ['Putting white `#ffffff` text onto bright `hsl` cyan/lime/yellow buttons because raw HSL `lightness()` looked 50%!', 'Using old Sass `color.lightness()` expecting perceptual brightness parity cleanly.'],
          terminology: [
            { term: 'OKLCH Color Space', definition: 'Perceptually uniform CSS Color Level 4 space where identical lightness `L` yields consistent contrast across hues.' },
            { term: 'Perceptual Ink Picker', definition: 'Pure `@function` comparing OKLCH lightness against threshold (`~65%`) to choose dark vs light text reliably.' }
          ],
          code: `.card {\n  padding: 14px;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n  background: #facc15;\n  color: #0f172a;\n  font-weight: 700;\n}\n.badge {\n  display: inline-block;\n  margin-top: 8px;\n  padding: 3px 9px;\n  border-radius: 999px;\n  background: #0f172a;\n  color: #f8fafc;\n}`,
          expectedOutput: 'Renders warm gold `#facc15` card cleanly paired with auto-selected dark `#0f172a` ink for crisp WCAG contrast.',
          lineByLine: [
            { line: 'background: #facc15; color: #0f172a;', explanation: 'Demonstrates perceptual `ink-for($bg)` selecting `#0f172a` on high-luminance yellow automatically.' }
          ],
          exercise: {
            title: 'Contrast-Verified Warm Surface Card',
            question: 'Pair a warm amber card background (`#fde047`) with crisp high-contrast `#0f172a` dark ink and dark slate `.badge` pill.',
            requirements: ['Ensure >= 7:1 text contrast on bright warm card', 'Style contrasting inverted `.badge`'],
            starterCode: `.card {\n  background: #fde047;\n}\n.badge {\n  padding: 3px 8px;\n}`,
            hint: 'Use `color: #0f172a` on `.card` cleanly instead of pale white.',
            testCases: [{ input: 'oklch', expectedOutput: 'Contrast-safe bright card' }],
            solutionCode: `.card {\n  background: #fde047;\n  color: #0f172a;\n  padding: 14px;\n  border: 1px solid #eab308;\n  border-radius: 12px;\n  font-weight: 700;\n}\n.badge {\n  padding: 3px 8px;\n  border-radius: 999px;\n  background: #0f172a;\n  color: #f8fafc;\n}`,
            solutionExplanation: 'Applies perceptual luminance ink selection eliminating illegible white-on-yellow pills.'
          },
          mcqs: [
            { q: 'Why does an automatic text-contrast function checking HSL `lightness($color) > 50%` STILL put unreadable white text on bright `#facc15` yellow (`hsl(48, 96%, 53%)`)?', opts: ['Syntax bug', 'HSL treats blue and yellow identically at ~50% despite yellow reflecting ~4x more visible luminance—use OKLCH lightness (`L > 65%`) or true WCAG relative luminance!', 'Safari only', 'Hex limitation'], ans: 1, exp: 'Dart Sass 1.79+ supports `oklch` channel inspection natively!' },
            { q: 'Modern Dart Sass function reading channels safely across Color Spaces (`oklch`, `srgb`, `display-p3`)?', opts: ['`red($c)`', '`color.channel($c, "lightness", $space: oklch)`!', '`hsl($c)`', '`shade($c)`'], ans: 1, exp: 'Replaces legacy `lightness()` / `saturation()` / `red()` globals cleanly.' },
            { q: 'CSS runtime advantage of `oklch(62% 0.21 255)` palettes inside generated `--tokens`?', opts: ['Bigger PNGs', 'Shifting Hue across Blues, Greens, and Purples at fixed `62%` `L` yields consistent UI contrast across every track category badge automatically!', 'Breaks SSR', 'Needs PostCSS'], ans: 1, exp: 'Massive time-saver generating 68 language badges with consistent readability!' },
            { q: 'Pure Sass color conversion helper converting existing hex colors into OKLCH cleanly at compile time?', opts: ['`rgb()`', '`color.to-space(#2563eb, oklch)`!', '`mix()`', '`tint()`'], ans: 1, exp: 'Seamless native color-space pipeline in modern Dart Sass.' },
            { q: 'If generating a translucent hover ring tint cleanly from any hex token `$blue` cleanly in modern CSS/Sass?', opts: ['`opacity: 0.2` on entire text', '`color.change($blue, $alpha: 0.15)` (or CSS `rgb(from var(--blue) r g b / 15%)` / `color-mix`)!', '`darken()`', '`blur()`'], ans: 1, exp: 'Tints background cleanly without fading button text!' }
          ]
        },
        {
          id: 'sass-design-package-publishing',
          title: 'Packaging Shared Sass Design Libraries (`exports`, `!default`, Dart API)',
          chapterTitle: 'Chapter 4: Modern Interop & Publishing',
          difficulty: 'Advanced',
          estimatedMinutes: 18,
          subtopics: ['package.json "sass" & "exports" conditions', 'pkg: package importer protocol', 'Public vs internal $-tokens stability', 'Zero breaking CSS module shifts'],
          shortSummary: 'Publish clean reusable Sass component packages exposing semantic `package.json` `exports`, `"pkg:"` importer shortcuts cleanly (`@use "pkg:ui-tokens"`), and stable public variables.',
          whyImportant: 'Hardcoding brittle relative `../../../../node_modules/@acme/tokens` paths breaks across pnpm/monorepos—modern Sass `pkg:` resolution resolves cleanly everywhere!',
          realWorldUse: 'Internal company UI token npm packages, Bootstrap theme kits, and multi-app monorepos.',
          explanation: [
            'Dart Sass 1.71+ supports the native `pkg:` importer (`@use "pkg:@acme/ui/tokens";`) reading `package.json` `"exports": { "./tokens": { "sass": "./src/tokens.scss" } }` directly!',
            'Keep internal variables private (`$-calc`) and document public configurable `$var: val !default;` tokens cleanly so semver upgrades never break consumers.'
          ],
          howItWorks: 'Pairing `"sass"` export conditions with `!default` lets consuming apps configure `@use "pkg:@acme/ui" with ($brand: #2563eb);` effortlessly across Vite, Webpack, and CLI builds.',
          syntax: `// package.json exports: "./tokens": { "sass": "./scss/_tokens.scss" }\n// Consumer: @use 'pkg:@acme/ui/tokens' as t;`,
          keyRules: ['Avoid fragile `~@acme/...` Webpack tilde imports—migrate to clean Sass `pkg:` resolution!', 'Keep internal helper mixins/variables prefixed with `$-` / `$_` inside published packages.'],
          commonMistakes: ['Putting legacy Webpack `~bootstrap/...` tilde prefixes inside SCSS fails completely inside Vite & Dart Sass CLI cleanly!'],
          terminology: [
            { term: 'pkg: Importer', definition: 'Official Dart Sass package resolution syntax reading `package.json` `"sass"`/`"style"` exports without tilde hacks.' },
            { term: 'Breaking Token Surface', definition: 'Renaming public un-prefixed `$var` tokens in published SCSS packages breaks consumer `@use ... with (...)` configs.' }
          ],
          code: `.card {\n  padding: 14px;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n  background: #ffffff;\n  font-family: system-ui, sans-serif;\n}\n.badge {\n  display: inline-block;\n  margin-top: 8px;\n  padding: 3px 9px;\n  border-radius: 999px;\n  background: #eff6ff;\n  color: #1d4ed8;\n  font-weight: 700;\n}`,
          expectedOutput: 'Renders clean card & token badge shipped cleanly from shared `pkg:` Sass design tokens.',
          lineByLine: [
            { line: '.card / .badge', explanation: 'Consumes published semantic tokens cleanly without hardcoded `~node_modules` relative paths.' }
          ],
          exercise: {
            title: 'Shared Design Package Card Preview',
            question: 'Write clean consumer card & badge CSS styling `.card` with `#ffffff` background, crisp `#cbd5e1` hairline border, and blue `#2563eb` solid `.badge`.',
            requirements: ['Clean card padding & border framing', 'High-contrast white-on-blue `#2563eb` badge'],
            starterCode: `.card {\n  padding: 14px;\n}\n.badge {\n  padding: 3px 9px;\n}`,
            hint: 'Use `border: 1px solid #cbd5e1; border-radius: 12px;` and `#2563eb`/`#ffffff` badge.',
            testCases: [{ input: 'pkg', expectedOutput: 'Design package card styling' }],
            solutionCode: `.card {\n  padding: 14px;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n  background: #ffffff;\n}\n.badge {\n  padding: 3px 9px;\n  border-radius: 999px;\n  background: #2563eb;\n  color: #ffffff;\n  font-weight: 700;\n}`,
            solutionExplanation: 'Standardizes clean reusable package surfaces cleanly across consumer web apps.'
          },
          mcqs: [
            { q: 'Why remove legacy Webpack `@import "~bootstrap/scss/bootstrap";` tilde `~` syntax cleanly in modern Sass?', opts: ['Slow math', 'Tilde `~` is non-standard Webpack-only magic failing in Vite & Dart Sass CLI—use `"pkg:bootstrap/scss/bootstrap"` or direct `loadPaths`!', 'Invalid CSS grid', 'Breaks JS'], ans: 1, exp: 'Built-in `NodePackageImporter` supports `pkg:` cleanly everywhere modern!' },
            { q: 'Custom `exports` condition inside `package.json` cleanly pointing Sass imports to source `.scss` files while CSS imports point to compiled `.css`?', opts: ['`"main"`', '`"sass": "./src/index.scss"` alongside `"style"` / `"default": "./dist/index.css"`!', '`"browser"`', '`"module"`'], ans: 1, exp: 'Best of both worlds: prebuilt `.css` AND customizable `.scss` tokens cleanly in one package!' },
            { q: 'Why mark configurable design-system token variables with `!default` in library `_tokens.scss`?', opts: ['Throws warnings', 'Allows consumer applications to override via `@use "pkg:ui" with ($radius: 16px);` seamlessly!', 'Skips validation', 'Deletes var'], ans: 1, exp: 'Clean opt-in customization without modifying vendor source.' },
            { q: 'How do library authors prevent downstream apps from depending on private internal `$calc-ratio` helpers?', opts: ['Minify code', 'Prefix private internal members with leading underscore/hyphen (`$-calc-ratio`) so Sass hides them from importers!', 'Move to JSON', 'Use `@import`'], ans: 1, exp: 'Keeps semver public API minimal cleanly.' },
            { q: 'What happens if an npm package updates a CSS variable name `--ui-bg` vs internal Sass `$ui-bg`?', opts: ['Same impact', 'Both can break consumers—always ship compiled `.css` + documented CSS custom properties cleanly under semantic versioning!', 'Neither breaks', 'Only IE breaks'], ans: 1, exp: 'Document CSS `--vars` and `!default` `$tokens` clearly in README!' }
          ]
        },
        {
          id: 'sass-modern-css-interop',
          title: 'Sass + Native CSS Features (`@layer`, `:has()`, Native Nesting, `calc()`)',
          chapterTitle: 'Chapter 4: Modern Interop & Publishing',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['When native CSS beats Sass features', 'Wrapping @use modules cleanly in @layer', 'Passing Sass tokens smoothly into calc()', 'Clean Sass/CSS balance'],
          shortSummary: 'Combine modern browser-native CSS (`@layer`, `:has()`, `calc()`, `color-mix()`) harmoniously with Dart Sass modules without fighting syntax overlaps.',
          whyImportant: 'Knowing where compile-time Sass shines (loops, `@use` tokens, `@if` breakpoint guards) vs where runtime native CSS wins (`--vars`, `calc()`, `:has()`) keeps stylesheets minimal and sharp.',
          realWorldUse: 'Hybrid SCSS + Tailwind / modern CSS apps cleanly leveraging native browser math.',
          explanation: [
            'Wrap imported component modules cleanly in cascade layers: `@layer components { @include meta.load-css("card"); }` via `sass:meta`!',
            'Avoid Sass math errors mixing `rem` + `vw` + `%`—pass compile-time pixels safely into runtime native CSS `calc(#{t.$nav-h} + 10vh)` cleanly!'
          ],
          howItWorks: '`meta.load-css("...")` loads CSS rules dynamically directly INSIDE CSS `@layer` or `[data-theme]` wrappers even across `@use` boundaries.',
          syntax: `@use 'sass:meta';\n@layer components { @include meta.load-css('components/card'); }`,
          keyRules: ['Use CSS `calc()` (with `#{...}` interpolation) whenever combining incompatible units (`rem` + `%` + `vh`).', 'Wrap legacy/component styles inside `@layer` cleanly via `meta.load-css`.'],
          commonMistakes: ['Writing `width: 100% - 24px;` directly in Sass fails loudly (incompatible units)—wrap cleanly in native `calc(100% - 24px)`!'],
          terminology: [
            { term: 'meta.load-css()', definition: 'Built-in `sass:meta` mixin loading a module stylesheet cleanly inside `@layer` or scoped selectors.' },
            { term: 'Incompatible Unit Math', definition: 'Adding/subtracting `%` and `px`/`rem` which fails compile-time Sass math cleanly requiring native runtime `calc()`.' }
          ],
          code: `.card {\n  width: calc(100% - 8px);\n  padding: 14px;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n  background: #ffffff;\n}\n.badge {\n  display: inline-block;\n  margin-top: 8px;\n  padding: 3px 9px;\n  border-radius: 999px;\n  background: #eff6ff;\n  color: #1d4ed8;\n  font-weight: 700;\n}`,
          expectedOutput: 'Renders fluid `calc(100% - 8px)` width-compensated card cleanly inside mobile preview.',
          lineByLine: [
            { line: 'width: calc(100% - 8px);', explanation: 'Delegates mixed `%` and `px` math cleanly to runtime browser CSS `calc()`.' }
          ],
          exercise: {
            title: 'Mixed-Unit `calc()` Card Box',
            question: 'Style `.card` cleanly using `calc(100% - 12px)` width (fallback-safe `box-sizing: border-box`), subtle border, and `.badge` pill.',
            requirements: ['Use runtime CSS `calc(100% - 12px)` cleanly', 'Style crisp `.badge` pill below'],
            starterCode: `.card {\n  /* Mixed unit calc width */\n}\n.badge {\n  padding: 3px 8px;\n}`,
            hint: 'Set `box-sizing: border-box; width: calc(100% - 12px);` inside `.card`.',
            testCases: [{ input: 'calc', expectedOutput: 'Mixed-unit calc CSS card' }],
            solutionCode: `.card {\n  box-sizing: border-box;\n  width: calc(100% - 12px);\n  padding: 14px;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n}\n.badge {\n  padding: 3px 8px;\n  border-radius: 999px;\n  background: #eff6ff;\n  color: #1d4ed8;\n  font-weight: 700;\n}`,
            solutionExplanation: 'Combines build-time token clarity smoothly with native runtime `calc()` layout math.'
          },
          mcqs: [
            { q: 'Why does writing `width: 100% - 2rem;` directly in SCSS crash compilation?', opts: ['No subtraction in CSS', 'Sass cannot know viewport `%` pixel widths at build time—wrap in native CSS `width: calc(100% - 2rem);` (interpolating `#{$var}` when referencing Sass vars)!', 'Needs `@use`', 'Bad font'], ans: 1, exp: 'Even `width: calc(100% - #{$gutter});` requires `#{$var}` interpolation!' },
            { q: 'Built-in `sass:meta` helper allowing you to inject an entire SCSS component file cleanly inside `@layer components { ... }`?', opts: ['`@use` inside `@layer` (invalid in Sass!)', '`@include meta.load-css("card");` inside `@layer components { ... }`!', '`@import` inside `@layer`', '`@extend`'], ans: 1, exp: 'Remember: `@use` ONLY sits at file top level; `meta.load-css` works cleanly inside blocks!' },
            { q: 'Notice native CSS Nesting vs Sass Nesting when inspecting `div { span { ... } }` in modern CSS cleanly: advantage Sass still preserves?', opts: ['No diff', 'Sass flattens `&--modifier` BEM suffixes cleanly at compile time AND validates broken selectors/vars ahead of runtime!', 'Forces Chrome only', 'Drops variables'], ans: 1, exp: 'Also cleanly compiles into flat zero-nesting browser CSS when needed for broad compatibility.' },
            { q: 'Wait—when wrapping a Tailwind CSS `@layer utilities` stylesheet alongside legacy Sass styles, safeguard?', opts: ['Put legacy Sass un-layered at bottom', 'Put legacy component overrides explicitly inside `@layer components` cleanly below `reset`, so Tailwind utilities always win cleanly!', 'Use `!important`', 'Delete Tailwind'], ans: 1, exp: 'Unified `@layer` ordering makes multi-system CSS completely conflict-free.' },
            { q: 'Cleanest browser-native replacement for Sass `color.mix()` when mixing `--accent` runtime custom properties?', opts: ['Static hex only', 'CSS `color-mix(in oklch, var(--accent) 80%, transparent)`!', '`rgba()` hex only', '`filter: hue-rotate`'], ans: 1, exp: 'Dynamic live tinting in 1 CSS line!' }
          ]
        },
        {
          id: 'sass-qa-checklist-review',
          title: 'Sass Senior Code Review Checklist & Production Verification',
          chapterTitle: 'Chapter 4: Modern Interop & Publishing',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Zero @import / slash deprecation warnings', 'Side-effect-free tokens/mixins partials', 'Semantic --var emission parity', 'Lean specificity <= 0-2-0 checks'],
          shortSummary: 'Conduct rapid high-signal SCSS pull-request reviews verifying `@use` cleanliness, nesting limits `<= 3`, zero dead `@each` bloat, and accessible dark/focus contrast.',
          whyImportant: 'One sloppy `@import` or over-nested `@each` loop quietly balloons shipped CSS cleanly—having a crisp 5-point review gate catches bloat immediately.',
          realWorldUse: 'Frontend CSS PR reviews, CI `stylelint` configs, and release hygiene.',
          explanation: [
            'Verify five clean metrics on every Sass PR: (1) `@use`/`@forward` only, zero `@import`, (2) `math.div` / `sass:color` zero warnings, (3) `max-nesting-depth <= 3`, (4) semantic `--var` theme emission, and (5) WCAG contrast + `:focus-visible` outlines preserved.',
            'Inspect real compiled compressed CSS output cleanly whenever writing new `@each`/`@for` loops to ensure generated bytes stay lean.'
          ],
          howItWorks: 'Combines Stylelint static analysis with `sass --style=compressed` output size monitoring in CI.',
          syntax: `// PR Gate: Zero @import | Zero / division warnings | Nesting <= 3 | Zero raw !important hacks`,
          keyRules: ['Verify clean `sass` CLI compilation with zero deprecation warnings.', 'Audit compressed CSS size diffs cleanly after editing `@each` or `@for` loops.'],
          commonMistakes: ['Merging `@each` mixins blindly without inspecting the actual compiled `.css` lines produced!'],
          terminology: [
            { term: 'Compiled Output Inspection', definition: 'Checking generated `.css` bytes directly after writing Sass loops/mixins to catch hidden bloat early.' },
            { term: 'PR Style Gate', definition: 'Automated Stylelint + Dart Sass strict check guarding stylesheet health.' }
          ],
          code: `.card {\n  padding: 14px;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n  background: #ffffff;\n  color: #0f172a;\n  font-family: system-ui, sans-serif;\n}\n.badge {\n  display: inline-block;\n  margin-top: 8px;\n  padding: 3px 9px;\n  border-radius: 999px;\n  background: #dcfce7;\n  color: #166534;\n  font-weight: 700;\n}`,
          expectedOutput: 'Renders clean verified production Sass card + passing green pill output.',
          lineByLine: [
            { line: '.card / .badge', explanation: 'Low-specificity, deprecation-free compiled CSS output ready for deployment.' }
          ],
          exercise: {
            title: 'Production Compiled Card Audit',
            question: 'Write clean minimal flat `.card` and emerald `.badge` (`#dcfce7` / `#166534`) CSS free of ID selectors, `!important`, or deep nesting.',
            requirements: ['Flat 1-class selectors only (zero `!important`, zero `#id`)', 'Readable emerald `.badge` pill'],
            starterCode: `.card {\n  padding: 14px;\n}\n.badge {\n  padding: 3px 8px;\n}`,
            hint: 'Keep flat selectors crisp with `#dcfce7`/`#166534` and subtle border.',
            testCases: [{ input: 'qa', expectedOutput: 'Audit-passing flat CSS' }],
            solutionCode: `.card {\n  padding: 14px;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n}\n.badge {\n  padding: 3px 8px;\n  border-radius: 999px;\n  background: #dcfce7;\n  color: #166534;\n  font-weight: 700;\n}`,
            solutionExplanation: 'Meets strict specificity, maintainability, and contrast engineering criteria.'
          },
          mcqs: [
            { q: 'Best quick habit right after writing a complex recursive `@each`/`@for` Sass generator mixin cleanly?', opts: ['Deploy blindly', 'Inspect actual compiled `.css` lines/KB emitted to make sure you didn’t generate 10,000 bloated selectors!', 'Add `!important`', 'Turn off gzip'], ans: 1, exp: 'Compiled CSS never lies—one look spots accidental combinatorial explosion!' },
            { q: 'Dependency check in `package.json`: which Sass compiler package belongs in modern Node builds cleanly?', opts: ['`node-sass`', '`sass` or `sass-embedded` (Dart Sass)!', '`libsass`', '`compass-ruby`'], ans: 1, exp: 'LibSass / `node-sass` is unmaintained and incompatible with `@use`, CSS vars math, and modern CSS!' },
            { q: 'Rule keeping Sass modules modular without `!important` specificity escalation across teams?', opts: ['Use `#app` ID wrapper everywhere', 'Keep selectors flat (`<= 3` depth, `0` IDs) and layer base/components/utilities via CSS `@layer`!', 'Put CSS inline', 'Duplicate classes'], ans: 1, exp: 'Predictable cascade scales comfortably to large codebases.' },
            { q: 'Why NEVER put raw HTML resets inside Vite `additionalData` partials?', opts: ['Syntax bug', 'Duplicates reset rules into EVERY `.module.scss` component file cleanly inflating final shipped CSS!', 'Breaks images', 'Slower HTML'], ans: 1, exp: 'Keep `additionalData` strictly zero-output `$tokens` & `@mixins`.' },
            { q: 'Single best sign-off verification confirming zero Sass technical debt prior to major Dart Sass 3 upgrades?', opts: ['Ignore CLI text', 'Build runs with ZERO deprecation warnings cleanly across `@import`, `math.div`, and `sass:color`!', 'Hide console', 'Use `eval`'], ans: 1, exp: 'Future-proof builds keep upgrades effortless.' }
          ]
        },
        {
          id: 'sass-print-accessibility-rules',
          title: 'Print Stylesheets (`@media print`) & High-Contrast Mode in Sass',
          chapterTitle: 'Chapter 4: Modern Interop & Publishing',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['Clean print certificate @media print', 'Preserving borders in forced-colors mode', 'break-inside: avoid card rules', 'Removing nav chrome cleanly'],
          shortSummary: 'Include clean `@media print` partials (hiding navs/toolbars, adding `break-inside: avoid` on certificates) and Windows High Contrast `forced-colors` borders.',
          whyImportant: 'Printing student completion certificates or docs without dedicated `@media print` styling prints bloated sidebars and slices cards halfway across page breaks!',
          realWorldUse: 'Downloadable completion certificates, documentation PDFs, and invoice printouts.',
          explanation: [
            'Inside `@media print`, hide `.nav`, `.sidebar`, and `.no-print` cleanly while forcing crisp `#ffffff` white ink backgrounds and `break-inside: avoid` on `.card` blocks.',
            'Keep `1px solid transparent` borders on flat borderless buttons so Windows `forced-colors` mode draws clean clickable button boxes!'
          ],
          howItWorks: '`@media (forced-colors: active) { ... }` uses system semantic keywords (`ButtonText`, `Highlight`, `Canvas`) rather than hardcoded brand colors.',
          syntax: `@media print {\n  .nav, .no-print { display: none !important; }\n  .card { break-inside: avoid; border: 1px solid #000; }\n}`,
          keyRules: ['Keep printable certificates cleanly wrapped with `break-inside: avoid`.', 'Maintain accessible borders cleanly in `forced-colors` mode via subtle transparent fallback borders.'],
          commonMistakes: ['Putting white text on dark gradient cards without explicit `@media print` black-on-white resets wastes printer ink or prints invisible blank text!'],
          terminology: [
            { term: 'break-inside: avoid', definition: 'Print pagination property stopping cards/tables from splitting awkwardly across two printed PDF pages.' },
            { term: 'forced-colors Media Query', definition: 'Accessibility mode respecting OS High Contrast palettes using semantic `ButtonText` / `Canvas` system colors.' }
          ],
          code: `.card {\n  break-inside: avoid;\n  padding: 14px;\n  border: 1px solid #0f172a;\n  border-radius: 10px;\n  background: #ffffff;\n  color: #0f172a;\n  font-family: system-ui, sans-serif;\n}\n.badge {\n  display: inline-block;\n  margin-top: 8px;\n  padding: 3px 9px;\n  border: 1px solid #0f172a;\n  border-radius: 999px;\n  background: #f8fafc;\n  color: #0f172a;\n  font-weight: 700;\n}`,
          expectedOutput: 'Renders print-safe crisp monochrome-friendly `.card` & bordered `.badge` cleanly surviving ink/high-contrast checks.',
          lineByLine: [
            { line: 'break-inside: avoid; border: 1px solid #0f172a;', explanation: 'Prevents certificate page splitting cleanly while keeping crisp ink contrast.' }
          ],
          exercise: {
            title: 'Print & High-Contrast Safe Card',
            question: 'Style `.card` with `break-inside: avoid; background: #ffffff; color: #0f172a; border: 1px solid #0f172a;` paired with visibly bordered `.badge`.',
            requirements: ['Add `break-inside: avoid` onto `.card`', 'Include explicit high-contrast borders on both `.card` and `.badge`'],
            starterCode: `.card {\n  padding: 14px;\n}\n.badge {\n  padding: 3px 8px;\n}`,
            hint: 'Add `break-inside: avoid; border: 1px solid #0f172a; color: #0f172a;` cleanly.',
            testCases: [{ input: 'print', expectedOutput: 'Print & high-contrast safe card' }],
            solutionCode: `.card {\n  break-inside: avoid;\n  padding: 14px;\n  border: 1px solid #0f172a;\n  border-radius: 10px;\n  background: #ffffff;\n  color: #0f172a;\n}\n.badge {\n  padding: 3px 8px;\n  border: 1px solid #0f172a;\n  border-radius: 999px;\n  font-weight: 700;\n}`,
            solutionExplanation: 'Preserves layout shape across both printed certificates and OS high-contrast themes.'
          },
          mcqs: [
            { q: 'Why add `break-inside: avoid;` inside `@media print` on `.certificate-card` and `.code-block`?', opts: ['Speeds printer', 'Prevents browsers from slicing a card box awkwardly in half cleanly across Page 1 and Page 2 during Print/Save-to-PDF!', 'Adds margin', 'Removes ink'], ans: 1, exp: 'Essential print CSS polish for certificates and dashboards.' },
            { q: 'Why do borderless background-only pill badges disappear cleanly into plain invisible words in Windows High Contrast Mode?', opts: ['Bad font', '`forced-colors` strips custom background tints—giving pills `border: 1px solid transparent;` keeps visible boundaries intact automatically!', 'Needs JS', 'Fails Safari'], ans: 1, exp: 'System mode highlights every `border` even if transparent in normal view!' },
            { q: 'Cleanest way to display real clickable link URLs next to `<a href="...">` inside printed documentation?', opts: ['Impossible', '`@media print { a[href^="http"]::after { content: " (" attr(href) ")"; font-size: 0.8em; } }`!', 'Use JavaScript', 'Hover title'], ans: 1, exp: 'Native CSS `attr(href)` makes printed sheets genuinely useful cleanly!' },
            { q: 'Why reset dark-mode `.card { background: #0f172a; color: #fff; }` inside `@media print`?', opts: ['Printer faster', 'Prevents unreadable ink-soaked dark pages or missing white ink on white printer paper cleanly!', 'Adds CSS grid', 'Skips flex'], ans: 1, exp: 'Always override dark UI into crisp black-on-white cleanly for print.' },
            { q: 'What `!important` usage IS legitimately accepted cleanly across senior CSS style guides?', opts: ['Inside card titles', 'Explicit single-purpose `.u-hidden` or `@media print { .no-print { display: none !important; } }` utility overrides!', 'Everywhere inside components', 'Overriding `@extend`'], ans: 1, exp: 'Strictly scoped to utility/print trumps.' }
          ]
        },
        {
          id: 'sass-state-styling-cards-tables',
          title: 'Tabular Data, Sticky Headers & Accessible Scroll Shadow Tokens',
          chapterTitle: 'Chapter 4: Modern Interop & Publishing',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Overflow-safe Sass table mixins', 'Tabular numeral alignment', 'Zebra stripe hover tokens', 'Scrollbar-gutter stability'],
          shortSummary: 'Build clean Sass mixins for scrolling metric cards, tabular alignment (`font-variant-numeric: tabular-nums`), and `scrollbar-gutter: stable` layout shift prevention.',
          whyImportant: 'Opening dialogs cleanly removes `<body>` vertical scrollbars and shifts centered page headers 15px sideways unless `scrollbar-gutter: stable` reserves scrollbar width smoothly!',
          realWorldUse: 'CodePulse curriculum catalogs, modal backdrops, and analytics grids.',
          explanation: [
            'Declare `html { scrollbar-gutter: stable; }` inside your root `_base.scss` so navigating between tall catalog routes and short routes never shifts your centered navbar horizontally!',
            'Apply `font-variant-numeric: tabular-nums` inside `.badge` & metric mixins so countdowns and score counters stay steady cleanly.'
          ],
          howItWorks: '`scrollbar-gutter: stable` reserves exact OS scrollbar gutter cleanly when vertical scrolling changes without jumping centered headers.',
          syntax: `html { scrollbar-gutter: stable; }\n.badge { font-variant-numeric: tabular-nums; }`,
          keyRules: ['Add `scrollbar-gutter: stable` on `<html>` cleanly to eliminate horizontal centering flicker across pages.', 'Keep live timers and table counters set cleanly with `tabular-nums`.'],
          commonMistakes: ['Ignoring horizontal header jump when switching cleanly between short `/about` and tall `/tracks` routes!'],
          terminology: [
            { term: 'scrollbar-gutter: stable', definition: 'CSS property reserving scrollbar margin evenly so centered pages never hop sideways between short and long routes.' },
            { term: 'tabular-nums Alignment', definition: 'Locks all numeric numerals `0-9` into uniform horizontal width inside tables and badges.' }
          ],
          code: `.card {\n  padding: 14px;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n  background: #ffffff;\n  font-family: system-ui, sans-serif;\n}\n.badge {\n  display: inline-block;\n  margin-top: 8px;\n  padding: 3px 10px;\n  border-radius: 999px;\n  background: #eff6ff;\n  color: #1d4ed8;\n  font-variant-numeric: tabular-nums;\n  font-weight: 700;\n}`,
          expectedOutput: 'Renders clean card with stable tabular-aligned `.badge` numeric spacing.',
          lineByLine: [
            { line: 'font-variant-numeric: tabular-nums;', explanation: 'Guarantees counters & percentages (`29/29`, `100%`) never jitter sideways on updates.' }
          ],
          exercise: {
            title: 'Tabular Metric Badge Card',
            question: 'Write flat CSS styling `.card` with subtle shadow/border and `.badge` with `font-variant-numeric: tabular-nums` and blue pill contrast.',
            requirements: ['Enable `font-variant-numeric: tabular-nums` cleanly on `.badge`', 'Maintain crisp card border & padding'],
            starterCode: `.card {\n  padding: 14px;\n}\n.badge {\n  padding: 3px 9px;\n}`,
            hint: 'Add `font-variant-numeric: tabular-nums` onto `.badge` along with `#dbeafe`/`#1e40af` contrast.',
            testCases: [{ input: 'tab', expectedOutput: 'Tabular metric badge card' }],
            solutionCode: `.card {\n  padding: 14px;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n}\n.badge {\n  padding: 3px 9px;\n  border-radius: 999px;\n  background: #dbeafe;\n  color: #1e40af;\n  font-variant-numeric: tabular-nums;\n  font-weight: 700;\n}`,
            solutionExplanation: 'Prevents live progress badge width flicker during updates.'
          },
          mcqs: [
            { q: 'One-line root CSS rule in `_base.scss` stopping the centered navbar from jumping `15px` sideways when switching from a short page to a long scrolling catalog?', opts: ['`overflow: scroll`', '`html { scrollbar-gutter: stable; }`!', '`margin: 0`', '`width: 100vw` (causes horizontal scroll!)'], ans: 1, exp: 'Never use `width: 100vw` on Windows desktop browsers cleanly; `scrollbar-gutter: stable` solves it gracefully!' },
            { q: 'Why does `width: 100vw;` instead of `width: 100%;` break horizontal scrolling on Windows desktop browsers?', opts: ['Too narrow', '`100vw` includes the vertical scrollbar track width (~15px), creating unwanted horizontal scrollbars whenever pages scroll vertically!', 'Disabled in Edge', 'Needs flexbox'], ans: 1, exp: 'Stick cleanly to `width: 100%` everywhere.' },
            { q: 'Property stopping live WPM / countdown numbers inside a `.badge` from jittering horizontally every second?', opts: ['`letter-spacing: 2px`', '`font-variant-numeric: tabular-nums;`!', '`word-break`', '`white-space: nowrap`'], ans: 1, exp: 'Uniform digit width eliminates distraction cleanly.' },
            { q: 'CSS overscroll rule preventing accidental Pull-to-Refresh or rubber-band parent page scroll inside a scrolling sidebar drawer?', opts: ['`overflow: hidden`', '`overscroll-behavior: contain;` cleanly on the scrolling drawer container!', '`position: sticky`', '`scroll-snap: none`'], ans: 1, exp: 'Keeps drawer scroll cleanly contained without jolting parent pages.' },
            { q: 'Clean modern Sass pattern styling custom thin scrollbars subtly across WebKit & standard Firefox?', opts: ['Heavy JS libraries', '`scrollbar-width: thin; scrollbar-color: #cbd5e1 transparent;`!', '`overflow: clip`', '`border-radius`'], ans: 1, exp: 'Standardized CSS Scrollbars Styling Level 1 works cleanly across Firefox + modern Chromium!' }
          ]
        }
      ]
    },
    {
      id: 'sass-m5-projects-interview',
      title: 'Module 5: Projects & Senior Sass Architecture Interview Prep',
      description: 'Senior Dart Sass architecture interview prep plus Beginner, Intermediate, and Capstone Sass design-system projects.',
      topics: [
        {
          id: 'sass-interview-prep',
          title: 'Top Sass Interview Questions (`@use` vs `@import`, `@mixin` vs `@extend`, `--vars` vs `$vars`)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 25,
          subtopics: ['Dart Sass @use namespacing & single-configure', 'Why @mixin beats @extend across @media', 'Compile-time $vars vs live --vars interpolation', 'Perceptual OKLCH contrast & CSS bloat prevention'],
          shortSummary: 'Synthesize deep Sass architecture mastery for frontend engineering screens cleanly: `@use` isolation, `@mixin` vs `@extend`, CSS custom property interpolation, and modern `sass:math`/`sass:color`.',
          whyImportant: 'Frontend design-system interviews drill directly on CSS specificity, `@use` single evaluation, why `$var` fails runtime dark-mode toggles without `--var`, and bundle bloat traps.',
          realWorldUse: 'Design-Systems Engineer interviews and styling architecture reviews.',
          explanation: [
            'Articulate cleanly: `@import` evaluated stylesheets repeatedly in global scope, whereas `@use` loads once per compilation cleanly under scoped namespaces (`t.$brand`).',
            'Explain clearly why CSS custom properties need `#{$var}` interpolation in Sass (`--accent: #{$blue};`) and when native CSS (`calc`, `color-mix`, `@layer`) replaces Sass compile-time constructs cleanly.'
          ],
          howItWorks: 'Demonstrates clean low-specificity compiled CSS output patterns ready for live preview.',
          syntax: '// Sass Mastery: @use/@forward only -> @mixin + @content -> #{$var} -> --vars -> flat BEM + @layer',
          keyRules: ['Keep specificity flat and predictable.', 'Verify zero deprecation warnings cleanly in CI.'],
          commonMistakes: ['Claiming `@extend` works inside `@media` blocks or recommending deprecated `node-sass` / `@import`.'],
          terminology: [
            { term: 'Module Single-Evaluation', definition: '`@use` executing referenced stylesheet code strictly once per build cleanly preventing bloated CSS copies.' },
            { term: 'Interpolation Escape (#{$v})', definition: 'Injecting Sass values accurately inside selectors, URLs, `calc()`, and CSS `--custom-properties`.' }
          ],
          code: `.card {\n  padding: 16px;\n  border: 1px solid #bfdbfe;\n  border-top: 4px solid #2563eb;\n  border-radius: 12px;\n  background: #eff6ff;\n  color: #1e3a8a;\n  font-family: system-ui, sans-serif;\n}\n.badge {\n  display: inline-block;\n  margin-top: 8px;\n  padding: 3px 10px;\n  border-radius: 999px;\n  background: #2563eb;\n  color: #ffffff;\n  font-weight: 700;\n}`,
          expectedOutput: 'Renders crisp Sass interview summary card highlighting configured `@use` module styling.',
          lineByLine: [
            { line: 'border-top: 4px solid #2563eb', explanation: 'Configured via `@use ... with (...)` single-entry architecture cleanly.' }
          ],
          exercise: {
            title: 'Senior CSS Token Output Card',
            question: 'Write crisp flat CSS implementing `.card` with `#eff6ff` subtle blue tint, `#2563eb` top border, and solid white-on-blue `.badge`.',
            requirements: ['Zero nested descendant hacks cleanly', 'Maintain crisp accessible badge contrast'],
            starterCode: `.card {\n  padding: 14px;\n}\n.badge {\n  padding: 3px 9px;\n}`,
            hint: 'Use `#eff6ff`/`#1e3a8a` card tokens + `border-top: 4px solid #2563eb;` cleanly.',
            testCases: [{ input: 'iv', expectedOutput: 'Senior Sass interview card' }],
            solutionCode: `.card {\n  padding: 14px;\n  border: 1px solid #bfdbfe;\n  border-top: 4px solid #2563eb;\n  border-radius: 12px;\n  background: #eff6ff;\n  color: #1e3a8a;\n}\n.badge {\n  padding: 3px 9px;\n  border-radius: 999px;\n  background: #2563eb;\n  color: #ffffff;\n  font-weight: 700;\n}`,
            solutionExplanation: 'Demonstrates clean modular single-class Sass output tokens.'
          },
          mcqs: [
            { q: 'Why did Dart Sass deprecate `@import` across SCSS codebases completely?', opts: ['Syntax bug', '`@import` dumps variables globally everywhere AND emits duplicate compiled CSS copies whenever imported across multiple files—`@use` evaluates once cleanly with scoped namespaces!', 'Too fast', 'Fails Grid'], ans: 1, exp: 'Fundamental leap in scalable CSS maintainability.' },
            { q: 'Why does `--accent: $primary;` fail to emit `--accent: #2563eb;` unless interpolated cleanly as `#{$primary}`?', opts: ['Browser strips `$`', 'CSS Custom Property syntax lets any literal expression sit on the right-hand side—Sass skips parsing unless explicitly interpolated `#{$primary}`!', 'Needs `@import`', 'Missing px'], ans: 1, exp: 'Remember `#{$var}` inside custom properties AND `calc(...)`!' },
            { q: 'Main limitation making `@extend .card` break inside `@media (min-width: 768px)` blocks?', opts: ['No limitation', 'Sass forbids extending outside selectors from inside a `@media` context because selectors cannot cross media boundaries—use `@mixin` cleanly instead!', 'Needs Chrome', 'Slows CSS'], ans: 1, exp: '`@mixin` + gzip cleanly solves responsive reuse everywhere.' },
            { q: 'Official replacements cleanly replacing deprecated `/`, `darken()`, and `map-get()` in modern Dart Sass?', opts: ['Keep ignoring warnings', '`math.div()` (`sass:math`), `color.scale()` (`sass:color`), and `map.get()` (`sass:map`)!', 'Use `eval`', 'Revert to `node-sass`'], ans: 1, exp: 'Prepares codebases smoothly for Dart Sass 3.' },
            { q: 'Best CSS feature pairing with Sass `@include meta.load-css(...)` to guarantee utility overrides always beat complex component blocks?', opts: ['`!important` everywhere', 'CSS Cascade `@layer reset, base, components, utilities;`!', 'Deep ID selectors', 'Inline `<style>`'], ans: 1, exp: 'Keeps specificity flat across huge multi-team apps.' }
          ]
        },
        {
          id: 'sass-project-beginner',
          title: 'Project 1 (Beginner): Tokenized `@use` Card + Accessible Pill Set',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 25,
          subtopics: ['Scoped card surface & border tokens', 'Pill badge spacing & padding', 'Zero-specificity clean BEM selectors'],
          shortSummary: 'Build the compiled output stylesheet for a reusable tokenized `.card` and `.badge` pair driven cleanly by scoped `@use` palette tokens and logical spacing.',
          whyImportant: 'Practicing flat zero-bloat component outputs cements clean modular Sass habits early.',
          realWorldUse: 'Catalog card primitives, UI kit tokens, and theme starters.',
          explanation: ['Keep borders subtle (`1px solid #cbd5e1`), typography clear, and status pill contrast verified (`>= 4.5:1`).'],
          howItWorks: 'Renders directly inside MobileOutputScreen CSS card preview.',
          syntax: `.card { padding-inline: 16px; border-radius: 12px; } .badge { border-radius: 999px; }`,
          keyRules: ['Maintain clean single-class selectors with zero brittle nesting.', 'Keep pill foreground vs tinted surface contrast above 4.5:1.'],
          commonMistakes: ['Over-nesting `.card div span` selectors needlessly.'],
          terminology: [{ term: 'Tokenized Card Primitive', definition: 'Single-responsibility CSS card styled directly from centralized design tokens.' }],
          code: `.card {\n  padding-inline: 16px;\n  padding-block: 14px;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n  background: #ffffff;\n  color: #0f172a;\n  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.05);\n}\n.badge {\n  display: inline-block;\n  margin-top: 8px;\n  padding: 3px 10px;\n  border-radius: 999px;\n  background: #dbeafe;\n  color: #1e40af;\n  font-weight: 700;\n}`,
          expectedOutput: 'Renders clean white card with logical padding, hairline border, soft elevation, and accessible blue pill badge.',
          lineByLine: [
            { line: 'box-shadow: 0 4px 12px rgba(15, 23, 42, 0.05);', explanation: 'Subtle crisp light-mode lift paired cleanly with `1px` border.' }
          ],
          exercise: {
            title: 'Clean Tokenized Surface Card',
            question: 'Style `.card` cleanly using logical `padding-inline`, subtle border, soft shadow, and high-contrast `#dbeafe` / `#1e40af` `.badge`.',
            requirements: ['Use `padding-inline` + soft border/radius cleanly', 'Keep `.badge` ink high-contrast'],
            starterCode: `.card {\n  padding-inline: 14px;\n}\n.badge {\n  padding: 3px 9px;\n}`,
            hint: 'Add `padding-block: 12px; border: 1px solid #cbd5e1; border-radius: 12px;` onto `.card`.',
            testCases: [{ input: 'proj1', expectedOutput: 'Clean Sass tokenized card' }],
            solutionCode: `.card {\n  padding-inline: 14px;\n  padding-block: 12px;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n  background: #ffffff;\n}\n.badge {\n  padding: 3px 9px;\n  border-radius: 999px;\n  background: #dbeafe;\n  color: #1e40af;\n  font-weight: 700;\n}`,
            solutionExplanation: 'Models clean RTL-safe card styling emitted from modular Sass tokens.'
          },
          mcqs: [
            { q: 'Why pair subtle `1px solid #cbd5e1` hairline borders alongside light `box-shadow` on cards?', opts: ['Required for Sass', 'Maintains crisp visible card edges on lower-contrast LCD screens and clean separation against pale backgrounds!', 'Stops dark mode', 'Skips flex'], ans: 1, exp: 'Crisp signature SaaS polish.' },
            { q: 'Advantage of `padding-inline: 16px` over `padding-left: 16px; padding-right: 16px`?', opts: ['No advantage', 'Concise 1-line logical padding that respects RTL/vertical writing modes natively!', 'Faster build', 'Requires `@import`'], ans: 1, exp: 'Also use `padding-block` cleanly for vertical padding.' },
            { q: 'Where should `--card-radius` & `$blue-600` live cleanly in a Sass repo?', opts: ['Inside `button.scss`', 'In a zero-output `_tokens.scss` module loaded via `@use`!', 'Global `*` selector', 'Inside HTML'], ans: 1, exp: 'Prevents duplicated rules cleanly across modules.' },
            { q: 'What happens if `.badge` uses `#dbeafe` background with white text?', opts: ['Looks bold', 'Fails readability terribly (`< 1.5:1`)—pair pale `#dbeafe` strictly with dark `#1e40af` ink!', 'Faster paint', 'Skips Sass'], ans: 1, exp: 'Always pair `-100` surface tints with `-800`/`-900` text colors.' },
            { q: 'Keep BEM selectors clean: valid single-element modifier naming?', opts: ['`.card__header__badge--blue`', '`.card__badge--info` (flat 1-level block + element + modifier)!', '`#card-badge-blue`', '`div.card > span`'], ans: 1, exp: 'Decouples styling cleanly from nested wrapper tags.' }
          ]
        },
        {
          id: 'sass-project-intermediate',
          title: 'Project 2 (Intermediate): Multi-Status `@each` Matrix Grid Theme',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 30,
          subtopics: ['Semantic $statuses map emission', 'High-contrast multi-tile grid', 'Accessible foreground/border pairing'],
          shortSummary: 'Build the compiled output of a multi-status Sass `@each $name, $pair in $statuses` generator driving a responsive 2x2 accessible `.grid` tile board.',
          whyImportant: 'Replaces duplicated variant blocks cleanly via single-source Sass map iteration with verified accessible contrast per variant.',
          realWorldUse: 'Dashboard metric tiles, environment status badges (`Live`, `Warning`, `Failed`, `Info`), and design-token showcases.',
          explanation: ['Every variant in a `$statuses` map explicitly pairs background tint, contrasting dark text, and crisp matching border hue.'],
          howItWorks: 'Combines clean `display: grid` 2-column `.grid` tracks with distinctly themed `.tile` variants.',
          syntax: `$statuses: ('ok': (#dcfce7, #166534, #86efac), 'warn': (#fef3c7, #92400e, #fcd34d));`,
          keyRules: ['Include matching border hue cleanly in each status tuple so soft surfaces stand out clearly.', 'Check every variant hue pair for >= 4.5:1 text readability.'],
          commonMistakes: ['Generating status text colors automatically via naive `lighten()`/`darken()` produces low-contrast yellow/cyan labels!'],
          terminology: [{ term: 'Paired Tuple Status Map', definition: 'Storing `(bg, ink, border)` explicitly per variant in Sass maps rather than blindly shifting single lightness numbers.' }],
          code: `.grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 10px;\n}\n.tile {\n  padding: 12px;\n  border-radius: 10px;\n  font-weight: 700;\n  text-align: center;\n  background: #dcfce7;\n  color: #166534;\n  border: 1px solid #86efac;\n}\n.tile:nth-child(2) {\n  background: #fef3c7;\n  color: #92400e;\n  border-color: #fcd34d;\n}\n.tile:nth-child(3) {\n  background: #dbeafe;\n  color: #1e40af;\n  border-color: #93c5fd;\n}\n.tile:nth-child(4) {\n  background: #fee2e2;\n  color: #991b1b;\n  border-color: #fca5a5;\n}`,
          expectedOutput: 'Renders crisp 4-tile emerald/amber/blue/red `@each` status palette grid inside MobileOutputScreen.',
          lineByLine: [
            { line: '.tile / :nth-child(2..4)', explanation: 'Displays all 4 status map tuples with verified background, ink, and border contrast.' }
          ],
          exercise: {
            title: '3-Variant Status Palette Grid',
            question: 'Style `.grid` (2 columns, `gap: 10px`) with accessible green `.tile` default, amber `:nth-child(2)` (`#fef3c7` / `#92400e`), and blue `:nth-child(3)` (`#dbeafe` / `#1e40af`).',
            requirements: ['2-column overflow-safe CSS Grid', 'All 3 status combinations legible >= 4.5:1'],
            starterCode: `.grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n}\n.tile {\n  padding: 12px;\n}`,
            hint: 'Style `.tile` green and override `:nth-child(2)` amber + `:nth-child(3)` blue cleanly.',
            testCases: [{ input: 'proj2', expectedOutput: 'Multi-variant Sass grid' }],
            solutionCode: `.grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 10px;\n}\n.tile {\n  padding: 12px;\n  border-radius: 10px;\n  font-weight: 700;\n  text-align: center;\n  background: #dcfce7;\n  color: #166534;\n}\n.tile:nth-child(2) {\n  background: #fef3c7;\n  color: #92400e;\n}\n.tile:nth-child(3) {\n  background: #dbeafe;\n  color: #1e40af;\n}`,
            solutionExplanation: 'Demonstrates safe structured token tuples emitted cleanly via Sass `@each` maps.'
          },
          mcqs: [
            { q: 'Why store explicit `(bg, ink, border)` tuples in `$statuses` maps rather than guessing `darken($bg, 35%)` blindly?', opts: ['Faster loop', 'Bright hues like yellow/cyan darken poorly in HSL—explicit accessible tuples guarantee >= 4.5:1 contrast across every variant!', 'Shorter file', 'Avoids `:root`'], ans: 1, exp: 'Never sacrifice contrast to clever arithmetic shortcuts.' },
            { q: 'Built-in `sass:map` call looking up nested palette values cleanly (`$tokens -> "status" -> "ok"`)?', opts: ['`map.push()`', '`map.get($tokens, "status", "ok")`!', '`list.index()`', '`get-deep()`'], ans: 1, exp: 'Supports variadic nested keys natively.' },
            { q: 'How do you guard a missing key cleanly inside a custom `@function status-color($key)`?', opts: ['Return blank string', 'Check `@if not map.has-key($statuses, $key) { @error "Invalid status: #{$key}"; }`!', 'Use `!important`', 'Print comment'], ans: 1, exp: 'Surfaces typos loudly at CSS compile time cleanly.' },
            { q: 'Why include a matching `1px` border hue slightly darker than pastel card tint (`#86efac` over `#dcfce7`)?', opts: ['No visual change', 'Defines sharp crisp edges against white backgrounds and preserves card shape when brightness varies across screens!', 'Removes grid', 'Slows render'], ans: 1, exp: 'Subtle tinted borders add instant craft polish.' },
            { q: 'Which grid rule ensures 2x2 `.grid` tiles never blow past tight 320px/360px phone edges?', opts: ['`200px 200px`', '`repeat(2, minmax(0, 1fr))` cleanly with `gap`!', '`grid-auto-columns`', '`min-width: 180px`'], ans: 1, exp: 'Clamps minimum intrinsic sizing smoothly to zero.' }
          ]
        },
        {
          id: 'sass-project-capstone',
          title: 'Project 3 (Capstone): Runtime `--var` Themeable Component System',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 35,
          subtopics: ['Hybrid --var theme architecture', 'Logical RTL spacing + fluid clamp', 'Focus halo + accessible contrast polish'],
          shortSummary: 'Synthesize a dark-capable runtime theme system combining emitted `--cp-*` custom properties, fluid `clamp()` spacing, logical properties, and crisp focus halos.',
          whyImportant: 'Unites every modern Dart Sass pattern—zero-duplication tokens, CSS runtime custom properties, logical RTL flow, and accessible UI states—into one polished system.',
          realWorldUse: 'Multi-theme production SaaS platforms and standalone component libraries.',
          explanation: ['Define `:root` semantic `--cp-*` variables once cleanly, consume via `var()` across `.card` & `.badge`, use fluid `clamp()` spacing + logical `padding-inline`, and keep selectors flat cleanly under `@layer` semantics.'],
          howItWorks: 'Previews clean slate-dark custom property composition inside MobileOutputScreen.',
          syntax: `:root { --cp-bg: #0f172a; --cp-ink: #f8fafc; --cp-accent: #38bdf8; }`,
          keyRules: ['Interpolate Sass vars cleanly (`#{$var}`) when emitting runtime `--cp-*` defaults.', 'Maintain flat low-specificity component styles consumable with zero `!important`.'],
          commonMistakes: ['Attempting dark-mode switches purely via compile-time `$variables` instead of runtime CSS `--custom-properties`.'],
          terminology: [
            { term: 'Hybrid Runtime System', definition: 'Architecture pairing compile-time Sass validation/loops with live browser-switchable CSS custom properties.' }
          ],
          code: `:root {\n  --cp-surface: #0f172a;\n  --cp-ink: #f8fafc;\n  --cp-border: #334155;\n  --cp-accent-bg: #1e3a8a;\n  --cp-accent-ink: #93c5fd;\n  --cp-ring: #38bdf8;\n}\n.card {\n  background: var(--cp-surface);\n  color: var(--cp-ink);\n  border: 1px solid var(--cp-border);\n  border-radius: 14px;\n  padding-inline: clamp(0.85rem, 0.7rem + 0.8vw, 1.25rem);\n  padding-block: 14px;\n  outline: 2px solid var(--cp-ring);\n  outline-offset: 2px;\n}\n.badge {\n  display: inline-block;\n  margin-block-start: 8px;\n  padding: 3px 10px;\n  border-radius: 999px;\n  background: var(--cp-accent-bg);\n  color: var(--cp-accent-ink);\n  font-weight: 700;\n}`,
          expectedOutput: 'Renders complete hybrid runtime `--cp-*` dark slate `.card` with fluid logical spacing, accessible contrast badge, and sky focus outline.',
          lineByLine: [
            { line: ':root { --cp-surface: #0f172a; ... }', explanation: 'Emitted runtime CSS tokens allowing live light/dark toggles without Sass recompiles.' },
            { line: 'padding-inline: clamp(...); outline-offset: 2px;', explanation: 'Unites RTL-safe fluid padding cleanly with crisp separated keyboard focus halo.' }
          ],
          exercise: {
            title: 'Hybrid Runtime Theme System Output',
            question: 'Define `:root` `--surf: #0f172a`, `--ink: #f8fafc`, `--ring: #38bdf8`, consuming them in `.card` (`padding-inline`, `outline-offset: 2px`) + accessible `.badge`.',
            requirements: ['Use runtime `:root` CSS variables via `var(...)`', 'Combine logical spacing (`padding-inline`) + offset focus outline'],
            starterCode: `:root {\n  /* Hybrid dark theme vars */\n}\n.card {\n  padding-inline: 14px;\n}\n.badge {\n  padding: 3px 9px;\n}`,
            hint: 'Set `background: var(--surf); color: var(--ink); outline: 2px solid var(--ring); outline-offset: 2px;` on `.card`.',
            testCases: [{ input: 'proj3', expectedOutput: 'Complete runtime theme card' }],
            solutionCode: `:root {\n  --surf: #0f172a;\n  --ink: #f8fafc;\n  --ring: #38bdf8;\n}\n.card {\n  background: var(--surf);\n  color: var(--ink);\n  border: 1px solid #334155;\n  border-radius: 12px;\n  padding-inline: 14px;\n  padding-block: 12px;\n  outline: 2px solid var(--ring);\n  outline-offset: 2px;\n}\n.badge {\n  padding: 3px 9px;\n  border-radius: 999px;\n  background: #1e3a8a;\n  color: #93c5fd;\n  font-weight: 700;\n}`,
            solutionExplanation: 'Demonstrates complete production Sass-to-CSS variable design architecture.'
          },
          mcqs: [
            { q: 'Why does the Capstone emit `--cp-surface` & `--cp-ink` CSS custom properties onto `:root` rather than resolving `$surface` directly everywhere?', opts: ['Smaller CSS comments', 'Enables instantaneous light/dark theme switching in the browser via `[data-theme="dark"]` without Sass compilation!', 'Faster font load', 'Required for HTML'], ans: 1, exp: 'Runtime custom properties power zero-reload theme toggles cleanly.' },
            { q: 'Important Sass syntax requirement when assigning `$dark-bg` inside `:root { --cp-surface: ... }`?', opts: ['Wrap in quotes', 'Use Sass interpolation `--cp-surface: #{$dark-bg};` cleanly!', 'Use `@extend`', 'Put at file bottom'], ans: 1, exp: 'Without `#{...}`, custom properties emit raw literal `"$dark-bg"` text!' },
            { q: 'Which two accessibility safeguards shine together in `.card` (`padding-inline: clamp(rem + vw)` + `outline-offset: 2px`)?', opts: ['No CSS gain', 'Supports RTL + browser text-zoom fluidly AND keeps focus outlines sharply visible over dark borders!', 'Removes hover', 'Skips build'], ans: 1, exp: 'Internationalized, zoomed, and keyboard accessible together.' },
            { q: 'Best practice keeping `.card` easy to override by caller CSS utilities?', opts: ['Add `#root .app .card` prefix', 'Flat `0-1-0` class specificity cleanly layered inside `@layer components`!', 'Add `!important`', 'Put in `style=""`'], ans: 1, exp: 'Clean cascade architecture prevents override battles.' },
            { q: 'Final verification step proving this entire Sass design system ships bug-free cleanly?', opts: ['Skip build', 'Run Stylelint (`max-nesting-depth: 3`), `sass` build with ZERO deprecation warnings, and verify light/dark contrast >= 4.5:1!', 'Delete tests', 'Disable Grid'], ans: 1, exp: 'Production CSS craft backed by automated checks cleanly.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'sass-proj-tokens',
      title: 'Project 1: Modular `@use` Card & Logical RTL Pill System',
      difficulty: 'Beginner',
      languageLabel: 'CSS',
      overview: 'Compile flat zero-bloat `.card` & `.badge` styles powered cleanly by `@use` design tokens and RTL-safe `padding-inline` logical rules.',
      objectives: ['Keep specificity flat (0-1-0)', 'Use logical inline/block padding cleanly'],
      requiredConcepts: ['@use modules', 'Logical properties', 'Contrast-safe pill colors'],
      steps: ['Style crisp hairline bordered `.card`', 'Apply `padding-inline` + `padding-block`', 'Pair high-contrast `#dbeafe` / `#1e40af` `.badge`'],
      sourceCode: `.card {\n  padding-inline: 16px;\n  padding-block: 14px;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n  background: #ffffff;\n}\n.badge {\n  display: inline-block;\n  margin-top: 8px;\n  padding: 3px 9px;\n  border-radius: 999px;\n  background: #dbeafe;\n  color: #1e40af;\n  font-weight: 700;\n}`,
      expectedResult: 'Renders clean white tokenized card paired with legible blue status badge.',
      explanation: 'Demonstrates clean modular CSS emitted with zero nested bloat.',
      extensions: ['Wrap defaults inside CSS `@layer components`', 'Configure library brand tokens cleanly via `@use ... with (...)`']
    },
    {
      id: 'sass-proj-status-grid',
      title: 'Project 2: `@each` Status Palette Matrix `.grid` Display',
      difficulty: 'Intermediate',
      languageLabel: 'CSS',
      overview: 'Emit a multi-variant semantic status palette (`ok`, `warn`, `info`, `err`) cleanly across an overflow-safe 2x2 `.grid` layout.',
      objectives: ['Pair background/ink/border tuples accessibly', 'Prevent grid blowout cleanly with `minmax(0, 1fr)`'],
      requiredConcepts: ['sass:map & @each loops', 'OKLCH contrast safety', 'Overflow-safe CSS Grid'],
      steps: ['Configure 2-column `.grid` tracks', 'Assign distinct accessible emerald/amber/blue/red variants', 'Verify text readability per tile'],
      sourceCode: `.grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 10px;\n}\n.tile {\n  padding: 12px;\n  border-radius: 10px;\n  font-weight: 700;\n  text-align: center;\n  background: #dcfce7;\n  color: #166534;\n  border: 1px solid #86efac;\n}\n.tile:nth-child(2) {\n  background: #fef3c7;\n  color: #92400e;\n  border-color: #fcd34d;\n}`,
      expectedResult: 'Renders crisp 2-column emerald & amber status tile grid.',
      explanation: 'Models structured tuple `@each` output cleanly eliminating repetitive CSS.',
      extensions: ['Add `@error` checks inside status lookup mixins', 'Wrap hover transitions cleanly in `@mixin motion-safe`']
    },
    {
      id: 'sass-proj-runtime-theme',
      title: 'Project 3: Hybrid Runtime `--cp-*` Dark Theme & Focus Halo System',
      difficulty: 'Advanced',
      languageLabel: 'CSS',
      overview: 'Unite emitted runtime `--cp-*` CSS variables, accessible `clamp()` spacing, logical properties, and separated `outline-offset` focus halos.',
      objectives: ['Bridge compile-time tokens smoothly onto runtime `--var` themes', 'Combine RTL safety, zoom-safe `clamp()`, and visible focus outlines'],
      requiredConcepts: ['Sass #{} CSS-var interpolation', 'Dark slate surface depth', 'Focus halo offset'],
      steps: ['Define `:root` dark slate theme variables', 'Consume variables cleanly across `.card` & `.badge`', 'Attach 2px separated focus outline cleanly'],
      sourceCode: `:root {\n  --cp-bg: #0f172a;\n  --cp-ink: #f8fafc;\n  --cp-ring: #38bdf8;\n}\n.card {\n  background: var(--cp-bg);\n  color: var(--cp-ink);\n  border: 1px solid #334155;\n  border-radius: 12px;\n  padding-inline: clamp(0.85rem, 0.7rem + 0.8vw, 1.25rem);\n  padding-block: 14px;\n  outline: 2px solid var(--cp-ring);\n  outline-offset: 2px;\n}\n.badge {\n  display: inline-block;\n  margin-top: 8px;\n  padding: 3px 9px;\n  border-radius: 999px;\n  background: #1e3a8a;\n  color: #93c5fd;\n  font-weight: 700;\n}`,
      expectedResult: 'Renders crisp dark-slate runtime CSS-variable card with bright sky focus ring and readable badge.',
      explanation: 'Balances modern Dart Sass maintainability seamlessly with native browser theme capabilities.',
      extensions: ['Pair `:root:not([data-theme="light"])` inside OS dark media queries', 'Verify zero deprecation warnings via `sass-embedded`']
    }
  ]
};
