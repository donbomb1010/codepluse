import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch3TailwindCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('HTML', 'html', [
    {
      id: 'tw-m1-foundations',
      title: 'Module 1: Utility-First Foundations, Spacing, Typography & Cards',
      description: 'Understand utility composition, spacing/typography scale, border/ring depth, responsive mobile-first breakpoints, and clean card grids.',
      topics: [
        {
          id: 'tw-spacing-typography',
          title: 'Utility-First Model, 4px Spacing Scale & Fluid Typography',
          chapterTitle: 'Chapter 1: Tailwind Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['4px unit multiplier (p-4 = 1rem)', 'Readable tracking/leading tokens', 'Color opacity slash bg-blue-600/10', 'Zero dead CSS overrides'],
          shortSummary: 'Compose consistent layouts from constrained 4px (`0.25rem`) spacing steps and semantic color/leading classes without naming hundreds of one-off BEM classes.',
          whyImportant: 'Arbitrary pixel heights and ad-hoc margins ruin visual rhythm; Tailwind constrains spacing and font steps so cards align cohesively by default.',
          realWorldUse: 'Marketing cards, stats banners, navigation bars, and design-system spacing parity.',
          explanation: [
            'Each spacing step represents `0.25rem` (`4px` at 16px root): `p-4` equals `16px`, `gap-3` equals `12px`, and `space-y-2` spaces vertical siblings cleanly.',
            'Pair crisp typography scales (`text-sm leading-relaxed text-slate-600`) with color alpha modifiers (`bg-blue-600/10 text-blue-700`) without writing custom hexrgba lines.'
          ],
          howItWorks: 'Tailwind JIT scans template files cleanly and generates ONLY the static utility CSS classes actually written in your markup.',
          syntax: `<div class="p-4 rounded-xl bg-white border border-slate-200">\n  <h3 class="text-base font-bold text-slate-900 leading-snug">Title</h3>\n</div>`,
          keyRules: ['Stick to the design scale (`p-4`, `gap-3`)—avoid spamming arbitrary `[13px]` brackets everywhere.', 'Never construct dynamic class fragments like `` `bg-${color}-500` ``—write full class names cleanly!'],
          commonMistakes: ['Writing dynamic interpolated `` `text-${size}` `` hides classes from Tailwind build scanner and ships zero CSS in prod!', 'Using raw `px` heights on text containers instead of padding + `leading-*`.'],
          terminology: [
            { term: 'Constrained Design Scale', definition: 'Pre-defined spacing (`0.25rem` steps), radius, and typography tokens preventing visual drift.' },
            { term: 'Tailwind JIT Scanner', definition: 'Build-time static string extractor compiling solely utilities explicitly referenced in templates.' }
          ],
          code: `<style>.tw-card{padding:16px;border-radius:12px;border:1px solid #cbd5e1;background:#fff;font-family:system-ui}.tw-eyebrow{font-size:11px;font-weight:700;letter-spacing:.06em;color:#2563eb;text-transform:uppercase}.tw-title{margin:4px 0;font-size:16px;font-weight:700;color:#0f172a}.tw-copy{margin:0;font-size:13px;line-height:1.5;color:#475569}</style>\n<article class="tw-card p-4 rounded-xl bg-white border">\n  <span class="tw-eyebrow text-xs font-bold">Utility Scale</span>\n  <h3 class="tw-title text-base font-bold">Aligned Spacing Rhythm</h3>\n  <p class="tw-copy text-sm leading-relaxed">Consistent 4px scale steps keep typography balanced cleanly.</p>\n</article>`,
          expectedOutput: 'Renders crisp card illustrating 16px (`p-4`) padding and hierarchy tokens.',
          lineByLine: [
            { line: 'class="... p-4 rounded-xl"', explanation: 'Applies 1rem (`16px`) padding and `12px` card rounding consistently.' },
            { line: 'text-sm leading-relaxed', explanation: 'Sets readable body size with `1.625` line height.' }
          ],
          exercise: {
            title: 'Balanced Utility Metric Card',
            question: 'Create an editorial summary `<article class="p-4 rounded-xl">` with concise eyebrow `<span>`, `<h2>`, and `<p>` body.',
            requirements: ['Use utility spacing and typography classes', 'Maintain clear visual contrast'],
            starterCode: `<article class="p-4">\n  <!-- Add utility hierarchy -->\n</article>`,
            hint: 'Include styled classes for eyebrow label, bold heading, and muted paragraph copy.',
            testCases: [{ input: 'card', expectedOutput: 'Styled spacing card' }],
            solutionCode: `<style>.card{padding:16px;border:1px solid #cbd5e1;border-radius:12px;font-family:system-ui}.lbl{font-size:11px;font-weight:700;color:#0284c7;text-transform:uppercase}.hd{margin:4px 0;font-size:16px;font-weight:700;color:#0f172a}</style>\n<article class="card p-4 rounded-xl">\n  <span class="lbl text-xs font-bold">Weekly Goal</span>\n  <h2 class="hd text-base font-bold">Tailwind Tokens</h2>\n</article>`,
            solutionExplanation: 'Demonstrates clean multi-tier typographic scale inside constrained card padding.'
          },
          mcqs: [
            { q: 'Why does `<div :class="`bg-${theme}-500`">` break completely in Tailwind production builds?', opts: ['CSS forbids hyphens', 'Tailwind scans source files statically for complete class strings and CANNOT evaluate runtime JS template interpolation!', 'Browser strips colors', 'Slow JS'], ans: 1, exp: 'Map cleanly via full objects: `{ blue: "bg-blue-500", emerald: "bg-emerald-500" }[theme]`!' },
            { q: 'Exact pixel size of `p-4` when root `html` font-size is default `16px`?', opts: ['`4px`', '`16px` (`4 * 0.25rem = 1rem`)!', '`24px`', '`40px`'], ans: 1, exp: 'Each numeric spacing tick adds `0.25rem` (`4px`).' },
            { q: 'What does Tailwind color opacity slash `bg-blue-600/15` produce cleanly?', opts: ['Divides border', '15% translucent blue background tint ideal for subtle status pills and badges!', 'Blur filter', 'Gradient'], ans: 1, exp: 'Clean native `rgb(... / 0.15)` or `oklch` opacity support without extra CSS vars.' },
            { q: 'Why use `size-10` in modern Tailwind v3.4+ over `w-10 h-10`?', opts: ['Adds radius', 'Single shorthand class setting BOTH `width: 2.5rem` and `height: 2.5rem` identically cleanly!', 'Adds display flex', 'Forces round'], ans: 1, exp: 'Shorter, clearer syntax for square avatars and icon buttons.' },
            { q: 'Recommended habit when a component repeats `p-6 rounded-2xl border shadow-sm` across 15 files?', opts: ['Copy CSS everywhere', 'Extract a reusable `<Card>` UI component rather than overusing `@apply` in CSS files!', 'Use inline `<style>`', 'Repeat manually'], ans: 1, exp: 'Component reuse preserves zero CSS bloat and single-source markup consistency.' }
          ]
        },
        {
          id: 'tw-cards-grid',
          title: 'Flexbox & Responsive Grid Card Layouts (`grid-cols-*`, `gap-*`)',
          chapterTitle: 'Chapter 1: Tailwind Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['Flex center & justify-between', 'Responsive grid-cols-1 md:grid-cols-3', 'gap-x vs gap-y clean gutters', 'truncate vs line-clamp-2'],
          shortSummary: 'Build responsive card grids (`grid grid-cols-2 gap-3`), balanced navigation rows (`flex items-center justify-between`), and clean text clamping (`line-clamp-2`).',
          whyImportant: 'Replacing float/margin hacks with `grid` + `gap-*` keeps uneven card rows aligned cleanly across mobile and desktop viewports.',
          realWorldUse: 'Catalog track grids, pricing tables, and compact navbar toolbars.',
          explanation: [
            'Combine `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4` for clean responsive card matrices with zero media-query boilerplate.',
            'Add `min-w-0` onto flex children holding `truncate` (`overflow-hidden text-ellipsis whitespace-nowrap`) so long titles shrink smoothly instead of blowing past card widths!'
          ],
          howItWorks: 'Flex/grid items default to `min-width: auto`, preventing single-line truncation unless `min-w-0` overrides minimum intrinsic sizing cleanly.',
          syntax: `<div class="flex items-center justify-between gap-2 min-w-0">\n  <span class="truncate font-semibold">Track Title</span>\n  <span class="shrink-0 text-xs">29</span>\n</div>`,
          keyRules: ['Add `min-w-0` on truncated flex children and `shrink-0` on icon/badge siblings.', 'Use `gap-*` cleanly instead of right/bottom margin hacks on grid children.'],
          commonMistakes: ['Putting `truncate` on a `flex-1` span without `min-w-0` causes overflowing text past screen edges!', 'Squeezing small pill badges awkwardly by forgetting `shrink-0`.'],
          terminology: [
            { term: 'min-w-0 Flex Fix', definition: 'Allows flex/grid tracks holding `truncate` text to shrink below content width without overflowing.' },
            { term: 'shrink-0', definition: 'Prevents icons and pill counters from squishing when adjacent titles grow long.' }
          ],
          code: `<style>.g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;font-family:system-ui}.bx{padding:12px;border-radius:10px;border:1px solid #cbd5e1;background:#f8fafc}.row{display:flex;align-items:center;justify-content:space-between;gap:6px}.t{font:700 13px system-ui;color:#0f172a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}.pill{flex-shrink:0;font:700 11px system-ui;padding:2px 8px;border-radius:999px;background:#dbeafe;color:#1d4ed8}</style>\n<div class="g2 grid grid-cols-2 gap-2.5">\n  <div class="bx"><div class="row"><span class="t truncate min-w-0">React Architecture</span><span class="pill shrink-0">29</span></div></div>\n  <div class="bx"><div class="row"><span class="t truncate min-w-0">Tailwind CSS Mastery</span><span class="pill shrink-0">29</span></div></div>\n</div>`,
          expectedOutput: 'Renders crisp 2-column responsive tile grid with un-squished count badges.',
          lineByLine: [
            { line: 'minmax(0,1fr) / min-w-0', explanation: 'Enables clean ellipsis truncation without blowing container widths.' },
            { line: 'shrink-0', explanation: 'Protects numeric pill badges from squishing next to long track titles.' }
          ],
          exercise: {
            title: '2-Column Track Header Tile Grid',
            question: 'Build a 2-column CSS grid card pair showing a truncated title `<span>` beside a non-shrinking `<span class="badge">` pill.',
            requirements: ['Use 2-column grid with `gap`', 'Keep badge crisp (`flex-shrink: 0`) alongside text'],
            starterCode: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">\n  <!-- Add 2 tiles -->\n</div>`,
            hint: 'Put `display:flex;justify-content:space-between;align-items:center` inside each grid card.',
            testCases: [{ input: 'grid', expectedOutput: 'Aligned 2-column grid tiles' }],
            solutionCode: `<style>.grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;font-family:system-ui}.card2{padding:10px;border:1px solid #cbd5e1;border-radius:10px;display:flex;justify-content:space-between;align-items:center}.bdg{flex-shrink:0;background:#eff6ff;color:#1d4ed8;padding:2px 8px;border-radius:999px;font:700 11px system-ui}</style>\n<div class="grid2"><div class="card2"><span>HTML5</span><span class="bdg">29</span></div><div class="card2"><span>CSS3</span><span class="bdg">29</span></div></div>`,
            solutionExplanation: 'Combines equal-track CSS grid sizing cleanly with non-squishing Flex pill badges.'
          },
          mcqs: [
            { q: 'Why does `class="truncate"` inside a Flex row STILL push wider than the mobile screen unless paired with another utility?', opts: ['Wrong font', 'Flex children default to `min-width: auto`—add `min-w-0` so ellipsis truncation can actually shrink!', 'Needs `display: block` on body', 'Missing bold'], ans: 1, exp: 'Every Tailwind developer hits the `min-w-0` flex truncation fix!' },
            { q: 'Which class prevents a 24px SVG icon or badge pill from getting squished flat next to a long flex-1 title?', opts: ['`grow-0`', '`shrink-0`!', '`min-w-full`', '`overflow-hidden`'], ans: 1, exp: '`shrink-0` (`flex-shrink: 0`) locks badge/icon dimensions intact.' },
            { q: 'Advantage of `grid-cols-[repeat(auto-fit,minmax(220px,1fr))]` over fixed `grid-cols-3`?', opts: ['Slower CSS', 'Cards wrap smoothly across ANY screen size cleanly without explicit breakpoint classes!', 'Fixed heights', 'Hides overflow'], ans: 1, exp: 'Fluid responsive grids work cleanly in sidebars too.' },
            { q: 'Difference between `line-clamp-2` vs `truncate`?', opts: ['Identical', '`truncate` cuts at ONE single line; `line-clamp-2` wraps cleanly up to 2 lines before trailing `...`!', '`line-clamp-2` deletes text', 'Only works in Safari'], ans: 1, exp: 'Great for keeping catalog card descriptions uniform height cleanly!' },
            { q: 'Why prefer `divide-y divide-slate-200` over manually putting `border-b last:border-b-0` on every `<li>` row?', opts: ['Smaller color', 'Applies clean hairlines strictly BETWEEN child siblings cleanly with zero trailing bottom line!', 'Adds shadow', 'Skips padding'], ans: 1, exp: 'Built-in sibling combinator `> * + *` syntax.' }
          ]
        },
        {
          id: 'tw-mobile-first',
          title: 'Mobile-First Responsive Prefixes (`sm:`, `md:`, `lg:`, `@container`)',
          chapterTitle: 'Chapter 1: Tailwind Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['Unprefixed = 0px mobile base!', 'Min-width cascade sm/md/lg/xl', 'Hiding vs stacking patterns', 'Tailwind container queries @md:'],
          shortSummary: 'Write unprefixed classes strictly for 360px mobile screens first, layering `sm:` (`640px`), `md:` (`768px`), and `lg:` (`1024px`) enhancements cleanly upward.',
          whyImportant: 'Writing `sm:flex` thinking "small mobile screens only" actually skips 360px phones completely (`sm:` targets `>= 640px`!).',
          realWorldUse: 'Responsive sidebars, stacked-to-split code playgrounds, and multi-column footers.',
          explanation: [
            'Tailwind breakpoints apply `min-width` upward: unprefixed `flex-col` applies on ALL screens from `0px`, then `md:flex-row` upgrades layout cleanly at `768px+`.',
            'Use container queries (`@container` parent + `@md:grid-cols-2` child) when reusable cards live inside narrow sidebars AND wide main columns!'
          ],
          howItWorks: 'Writing `block sm:hidden` or `hidden md:flex` controls mobile drawer toggles cleanly without duplicate HTML bloat.',
          syntax: `<section class="@container"><div class="flex flex-col md:flex-row @lg:gap-8">...</div></section>`,
          keyRules: ['Style mobile stacked layout unprefixed FIRST—layer `md:` / `lg:` upward cleanly.', 'Reach for `@container` queries (`@md:`) on reusable widgets placed inside resizable/narrow panes.'],
          commonMistakes: ['Putting `sm:p-4` thinking `sm:` means "apply ONLY on phones" (phones under `640px` receive `0` padding cleanly!!).', 'Overriding unprefixed `flex` awkwardly with `sm:block` when cleaner order exists.'],
          terminology: [
            { term: 'Unprefixed Base Class', definition: 'Styles applied across every viewport from `0px` upward, forming the true mobile design layer.' },
            { term: '@container Query', definition: 'Class adapting child styles cleanly to parent wrapper width (`@md:flex-row`) rather than full viewport width.' }
          ],
          code: `<style>.stack{display:flex;flex-direction:column;gap:8px;font-family:system-ui}.pane{padding:10px;border-radius:8px;border:1px solid #cbd5e1;background:#f8fafc;font-size:13px}.pill{background:#eff6ff;color:#1d4ed8;font-weight:700}</style>\n<div class="stack flex flex-col md:flex-row gap-2">\n  <div class="pane pill">Mobile Stack Row 1 (Base 0px+)</div>\n  <div class="pane">Mobile Stack Row 2 -> Splits at md:768px+</div>\n</div>`,
          expectedOutput: 'Renders clean vertically stacked responsive mobile panels matching unprefixed base defaults.',
          lineByLine: [
            { line: 'flex-col md:flex-row', explanation: 'Stacks cleanly at 360px mobile while splitting side-by-side at 768px+ tablet/desktop.' }
          ],
          exercise: {
            title: 'Mobile-First Responsive Header Strip',
            question: 'Create a responsive container stacking controls vertically by default cleanly (`flex-direction: column; gap: 8px`) with crisp visual spacing.',
            requirements: ['Unprefixed vertical mobile base layout', 'At least 2 crisp child pill buttons/blocks'],
            starterCode: `<header style="display:flex">\n  <!-- mobile base stack -->\n</header>`,
            hint: 'Set `flex-direction:column;gap:8px` cleanly on container.',
            testCases: [{ input: 'mobile', expectedOutput: 'Mobile-first base layout' }],
            solutionCode: `<style>.hdr{display:flex;flex-direction:column;gap:8px;padding:10px;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui}.btn{padding:8px 12px;border-radius:8px;background:#2563eb;color:#fff;font-weight:600;text-align:center}</style>\n<header class="hdr flex flex-col md:flex-row"><div class="btn">CodePulse</div><div style="color:#475569;font-size:13px">68 Tracks Ready</div></header>`,
            solutionExplanation: 'Ensures zero horizontal overflow on 360px viewports cleanly by default.'
          },
          mcqs: [
            { q: 'Classic Tailwind beginner bug: writing `<div class="sm:p-4 sm:grid">` on mobile (`375px` iPhone). What happens?', opts: ['Applies 16px padding on iPhone', 'Phones `375px` get ZERO padding and ZERO grid because `sm:` starts at `>= 640px`!', 'Throws CSS crash', 'Hides element'], ans: 1, exp: 'Put default mobile spacing (`p-4 grid`) UNPREFIXED!' },
            { q: 'Best utility combination to hide desktop sidebar completely on mobile (`< 1024px`) while showing from laptops upward?', opts: ['`lg:hidden`', '`hidden lg:block` (or `hidden lg:flex`)!', '`block sm:hidden`', '`invisible`'], ans: 1, exp: 'Hidden at base `0px`, displayed at `lg: 1024px+`.' },
            { q: 'Difference between `hidden` vs `invisible` vs `sr-only` in Tailwind?', opts: ['All identical', '`hidden` (`display: none`) hides everywhere including screen readers; `invisible` leaves blank box space; `sr-only` keeps readable ONLY to assistive tech!', '`sr-only` hides from TTS', '`invisible` deletes DOM'], ans: 1, exp: 'Choose intentionally per accessibility need.' },
            { q: 'Why pick container queries (`@container` + `@md:grid-cols-2`) inside a reusable `<TrackCard>` over viewport `md:grid-cols-2`?', opts: ['Smaller file', 'A card inside a `300px` wide split sidebar stays stacked cleanly EVEN on a 1920px desktop monitor!', 'Faster JS', 'Works offline'], ans: 1, exp: 'Sizes relative to parent widget container, not outer screen.' },
            { q: 'Exact pixel default threshold of `md:` in standard Tailwind CSS?', opts: ['`480px`', '`768px`!', '`900px`', '`1200px`'], ans: 1, exp: 'Standard breakpoints: `sm: 640`, `md: 768`, `lg: 1024`, `xl: 1280`, `2xl: 1536`.' }
          ]
        },
        {
          id: 'tw-dark-variants',
          title: 'Dark Mode (`dark:`), Hover/Focus States & Accessible `focus-visible:`',
          chapterTitle: 'Chapter 1: Tailwind Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['class vs OS prefers-color-scheme dark:', 'focus-visible:ring-2 parity', 'group-hover & peer state drivers', 'aria-expanded: variants cleanly'],
          shortSummary: 'Build crisp dual-theme components (`bg-white dark:bg-slate-900`), unmistakable keyboard focus rings (`focus-visible:ring-2`), and JS-free interactive `group`/`peer` states.',
          whyImportant: 'Using `focus:outline-none` without adding `focus-visible:ring-2` destroys keyboard accessibility—Tailwind makes focus rings crisp in two utilities.',
          realWorldUse: 'Dark-mode toggles, interactive sidebar items, floating label inputs (`peer-focus`), and FAQ accordions (`group-open`).',
          explanation: [
            'Prefix interactive rings with `focus-visible:` instead of bare `focus:` so keyboard Tab users get a bright crisp halo while mouse clicks stay clean.',
            'Native `peer` and `group` variants style sibling labels cleanly when checkboxes toggle (`peer-checked:bg-blue-600`) or parent cards hover (`group-hover:translate-x-0.5`) with zero JS!'
          ],
          howItWorks: 'Tailwind v4 replaces old `darkMode: "class"` in JS config with clean `@custom-variant dark (&:where(.dark, .dark *));` directly in CSS.',
          syntax: `<button class="bg-white dark:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">Run</button>`,
          keyRules: ['Never remove `outline` without supplying a high-contrast `focus-visible:ring-*` replacement.', 'Pair every light surface color (`bg-white text-slate-900`) explicitly with accessible `dark:` contrast pairs (`dark:bg-slate-900 dark:text-slate-100`).'],
          commonMistakes: ['Writing `outline-none` alone leaves keyboard Tab focus completely invisible!', 'Placing `peer` AFTER the dependent element (CSS sibling `~` matches elements ONLY cleanly following the `.peer`!).'],
          terminology: [
            { term: 'focus-visible:', definition: 'Variant displaying crisp ring feedback solely on keyboard Tab navigation or assistive focus.' },
            { term: 'peer / group', definition: 'Tailwind parent (`group-*`) and preceding-sibling (`peer-*`) state selectors without extra JS state.' }
          ],
          code: `<style>.darkbox{padding:14px;border-radius:12px;background:#0f172a;color:#f8fafc;border:1px solid #334155;font-family:system-ui}.ringbtn{margin-top:8px;padding:6px 12px;border-radius:8px;background:#2563eb;color:#fff;border:0;font-weight:700;outline:2px solid #93c5fd;outline-offset:2px}</style>\n<div class="darkbox bg-slate-900 text-slate-50">\n  <div style="font-weight:700">Dark Variant Card</div>\n  <button class="ringbtn focus-visible:ring-2">Focus Ring Parity</button>\n</div>`,
          expectedOutput: 'Renders dark slate surface preview with bright accessible focus-visible halo.',
          lineByLine: [
            { line: 'outline:2px solid #93c5fd;outline-offset:2px', explanation: 'Models crisp `focus-visible:ring-2 focus-visible:ring-offset-2` parity.' }
          ],
          exercise: {
            title: 'Accessible Dark-Mode Action Card',
            question: 'Create a dark card container (`#0f172a` background, `#f8fafc` text) holding a button with explicit visible focus halo/outline.',
            requirements: ['Contrast >= 4.5:1 text on dark background', 'Visible keyboard focus styling cleanly shown'],
            starterCode: `<div style="padding:12px">\n  <button type="button">Toggle Theme</button>\n</div>`,
            hint: 'Apply `#0f172a` background on wrapper card and bright `#38bdf8` outline on button.',
            testCases: [{ input: 'dark', expectedOutput: 'Dark mode focus card' }],
            solutionCode: `<style>.dk{background:#0f172a;color:#f8fafc;padding:12px;border-radius:10px;font-family:system-ui}.bt{background:#1e293b;color:#f8fafc;padding:6px 12px;border-radius:8px;border:1px solid #38bdf8}</style>\n<div class="dk"><button class="bt" type="button">Dark Surface Ready</button></div>`,
            solutionExplanation: 'Preserves readable text contrast and visible focus boundaries across themes.'
          },
          mcqs: [
            { q: 'Why does `<input class="peer" />` BEFORE `<span class="peer-invalid:block">Error</span>` work, while putting `peer` AFTER fails?', opts: ['Needs JavaScript', 'CSS general sibling combinator (`~`) ONLY selects siblings that come AFTER the `.peer` element in DOM order!', 'Safari limitation', 'Wrong specificity'], ans: 1, exp: 'Place `.peer` earlier than elements using `peer-*` variants!' },
            { q: 'Better keyboard UX than `focus:ring-2` alone when clicking buttons with a mouse?', opts: ['`active:ring-0`', '`focus-visible:ring-2` (shows focus ring crisply for keyboard Tab navigation without lingering on mouse clicks)!', '`outline-none`', '`hover:ring-2`'], ans: 1, exp: 'Never leave bare `outline-none` without `focus-visible:ring-*`.' },
            { q: 'How does Tailwind let you customize dark mode toggle in v4 cleanly via HTML `.dark` class?', opts: ['Needs Webpack config', '`@custom-variant dark (&:where(.dark, .dark *));` inside main CSS!', 'Only OS mode exists', 'Edit `node_modules`'], ans: 1, exp: 'Supports manual user theme toggles cleanly persisted to `localStorage`.' },
            { q: 'Tailwind variant automatically reading `<details open>` state without React JS state?', opts: ['`hover:`', '`open:` paired with `group-open:`!', '`focus:`', '`peer-open`'], ans: 1, exp: 'Rotates chevron arrows purely in CSS when native `<details>` expands!' },
            { q: 'Clean modern variant targeting state directly from ARIA attributes cleanly without extra `.active` classes?', opts: ['`data-open:`', '`aria-expanded:rotate-180` / `aria-selected:bg-blue-50`!', '`css-aria:`', '`role-btn:`'], ans: 1, exp: 'Single-source accessible state styling straight from real ARIA attributes.' }
          ]
        },
        {
          id: 'tw-forms-badges',
          title: 'Form Controls, Focus Rings, Status Badges & Micro-States',
          chapterTitle: 'Chapter 1: Tailwind Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['Clean form spacing & invalid states', 'Status pill contrast rules', 'Disabled cursor & opacity pairs', 'Accent-color native checkboxes'],
          shortSummary: 'Style accessible inputs, checkboxes (`accent-blue-600`), disabled submit controls (`disabled:opacity-50 disabled:pointer-events-none`), and readable status pills.',
          whyImportant: 'Styling disabled buttons with opacity alone leaves `hover:` colors active unless paired with `disabled:pointer-events-none` cleanly.',
          realWorldUse: 'Settings pages, quiz option cards, search bars, and login screens.',
          explanation: [
            'Combine `accent-blue-600 size-4` on native checkboxes/radios cleanly instead of fragile div hacks.',
            'Guard disabled buttons clearly with `disabled:opacity-50 disabled:cursor-not-allowed` so hover highlights do not mislead users.'
          ],
          howItWorks: 'Grouping `ring-1 ring-inset` creates razor-sharp 1px hairlines inside inputs without shifting element outer box widths on focus.',
          syntax: `<input class="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />`,
          keyRules: ['Add `disabled:opacity-50 disabled:cursor-not-allowed` to disabled form controls.', 'Use `ring-1 ring-inset` cleanly on translucent status badges for dark/light contrast edges.'],
          commonMistakes: ['Tiny light-yellow badges with white text (`bg-amber-200 text-white`) failing contrast completely!', 'Omitting explicit heights/padding on mobile tap targets (`min-h-11`).'],
          terminology: [
            { term: 'ring-inset', definition: 'Draws focus or pill border shadow neatly inside element bounds without altering box layout width.' },
            { term: 'accent-color', definition: 'Tailwind utility `accent-*` skinning native checkboxes, radios, and progress bars cleanly.' }
          ],
          code: `<style>.f{display:grid;gap:8px;font-family:system-ui;padding:12px;border:1px solid #cbd5e1;border-radius:12px}.inp{padding:8px 10px;border:1px solid #2563eb;border-radius:8px;box-shadow:0 0 0 3px rgba(37,99,235,.18);outline:0}.bwrap{display:flex;gap:6px}.bdg{font-size:11px;font-weight:700;padding:2px 8px;border-radius:999px;background:#dcfce7;color:#166534;box-shadow:inset 0 0 0 1px rgba(22,101,52,.2)}</style>\n<div class="f">\n  <label style="font-size:12px;font-weight:700">Email Input</label>\n  <input class="inp" value="dev@codepulse.dev" readonly />\n  <div class="bwrap"><span class="bdg">Verified PASS</span></div>\n</div>`,
          expectedOutput: 'Renders focused input ring glow cleanly paired with high-contrast inset green badge.',
          lineByLine: [
            { line: 'box-shadow:inset 0 0 0 1px', explanation: 'Models Tailwind `ring-1 ring-inset` hairline sharpening soft pill edges.' }
          ],
          exercise: {
            title: 'Contrast-Safe Form & Pill Cluster',
            question: 'Render a small bordered form row containing a text `<input>` and two crisp status badges (`Starter` and `Complete`) with inset outlines.',
            requirements: ['Ensure dark legible text over tinted pills (>= 4.5:1)', 'Connect `<label for>` cleanly to `<input>`'],
            starterCode: `<div style="display:grid;gap:6px">\n  <!-- Label + Input + Status Pills -->\n</div>`,
            hint: 'Pair `#dcfce7` / `#166534` and `#dbeafe` / `#1e40af` badge pairs cleanly.',
            testCases: [{ input: 'form', expectedOutput: 'Form field and crisp badges' }],
            solutionCode: `<style>.box{display:grid;gap:8px;padding:10px;border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui}.p1{background:#dbeafe;color:#1e40af;padding:2px 8px;border-radius:999px;font:700 11px system-ui}.p2{background:#dcfce7;color:#166534;padding:2px 8px;border-radius:999px;font:700 11px system-ui}</style>\n<div class="box"><label for="trk">Track</label><input id="trk" value="Tailwind" style="padding:6px;border:1px solid #cbd5e1;border-radius:6px" /><div><span class="p1">Starter</span> <span class="p2">Complete</span></div></div>`,
            solutionExplanation: 'Ensures accessible form focus styling and crisp contrast badges.'
          },
          mcqs: [
            { q: 'Why does Tailwind use `box-shadow` for `ring-2` instead of CSS `border-2` on hover/focus rings?', opts: ['Different font', '`border-2` changes box dimensions cleanly causing layout shift jitter; `ring-2` draws zero-shift glow cleanly!', 'Only works dark mode', 'Skips Safari'], ans: 1, exp: 'Zero UI jump on focus/hover state transitions!' },
            { q: 'Essential companion utility with `disabled:opacity-50` on `<button>` elements?', opts: ['`disabled:italic`', '`disabled:pointer-events-none` (or `disabled:cursor-not-allowed`) suppressing misleading `hover:` effects!', '`disabled:hidden`', '`disabled:uppercase`'], ans: 1, exp: 'Makes non-interactive state unmistakably clear.' },
            { q: 'How do you style native `<input type="checkbox">` color cleanly in Tailwind without rebuilding custom SVGs?', opts: ['`bg-blue-600`', '`accent-blue-600`!', '`text-blue-600`', '`border-blue-600`'], ans: 1, exp: '`accent-*` tints native browser ticks with automatic contrast handling.' },
            { q: 'Official Tailwind plugin giving cross-browser clean reset styles to `<select>`, `<input type="checkbox">`, and `<textarea>`?', opts: ['`@tailwindcss/typography`', '`@tailwindcss/forms`!', '`@tailwindcss/aspect`', '`postcss-nested`'], ans: 1, exp: 'Turns raw inputs crisp and easily styleable with plain utilities.' },
            { q: 'Badge color pairing rule to pass WCAG AA readability on soft pastel pill backgrounds (`bg-amber-100`)?', opts: ['`text-amber-300`', 'Pair `-100` tints strictly with `-800` or `-900` foreground ink (`text-amber-900`)!', '`text-white`', '`opacity-50`'], ans: 1, exp: '100-shade pastel + 800-shade text reliably exceeds 7:1 contrast!' }
          ]
        },
        {
          id: 'tw-sizing-positioning-layers',
          title: 'Sticky Headers, `z-index` Layering, `inset-*` & Backdrop Blur',
          chapterTitle: 'Chapter 1: Tailwind Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['sticky top-0 z-30 glass header', 'inset-0 modal overlays', 'backdrop-blur-md transparency', 'Overflow & isolation stacking'],
          shortSummary: 'Build frosted sticky headers (`sticky top-0 z-30 bg-white/80 backdrop-blur-md`), full-screen overlays (`fixed inset-0`), and clean `isolate` stacking contexts.',
          whyImportant: 'Writing `sticky top-0` fails whenever ANY ancestor element uses `overflow-hidden`—Tailwind `overflow-x-clip` preserves sticky behavior seamlessly!',
          realWorldUse: 'CodePulse sticky top nav, modal scrims, and floating toast drawers.',
          explanation: [
            'Combine `sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200/70` for crisp modern glassmorphic sticky headers.',
            'Trap unexpected `z-index` overlaps inside cards using `isolate` (`isolation: isolate`) instead of escalating numbers to `z-[99999]`.'
          ],
          howItWorks: '`inset-0` replaces `top-0 right-0 bottom-0 left-0` cleanly for backdrop overlays (`fixed inset-0 bg-slate-950/50 backdrop-blur-sm`).',
          syntax: `<header class="sticky top-0 z-30 bg-white/80 backdrop-blur-md">...</header>`,
          keyRules: ['Avoid `overflow-hidden` on wrappers holding `sticky` children—use `overflow-x-clip` if horizontal clipping is required.', 'Use disciplined small `z-10 / z-20 / z-30 / z-40 / z-50` scales with `isolate`.'],
          commonMistakes: ['Putting `overflow-hidden` on `<main>` silently breaks `sticky top-0` sidebar navigation inside!', 'Competing `z-9999` hacks fighting modals and tooltips across features.'],
          terminology: [
            { term: 'overflow-x-clip', definition: 'Clips horizontal bleed cleanly WITHOUT creating a scroll container, keeping `position: sticky` working!' },
            { term: 'isolate', definition: 'Creates a localized stacking context bounding internal `z-10` layers cleanly inside a component.' }
          ],
          code: `<style>.wrap{border:1px solid #cbd5e1;border-radius:12px;overflow:hidden;font-family:system-ui}.hdr{position:sticky;top:0;background:rgba(255,255,255,.85);backdrop-filter:blur(8px);padding:10px 14px;border-bottom:1px solid #e2e8f0;font-weight:700;display:flex;justify-content:space-between}.body{padding:12px;font-size:13px;color:#475569}</style>\n<div class="wrap">\n  <div class="hdr"><span>CodePulse Nav</span><span style="color:#2563eb">z-30 Sticky</span></div>\n  <div class="body">Backdrop glass header over isolated content cleanly.</div>\n</div>`,
          expectedOutput: 'Renders crisp frosted sticky header preview cleanly framed over content.',
          lineByLine: [
            { line: 'rgba(255,255,255,.85);backdrop-filter:blur(8px)', explanation: 'Models `bg-white/85 backdrop-blur-md` translucent header feel cleanly.' }
          ],
          exercise: {
            title: 'Glass Sticky Header & Backdrop Overlay Card',
            question: 'Style a translucent top bar (`rgba(248,250,252,.85)` + `border-bottom`) positioned neatly above a body card.',
            requirements: ['Use translucent surface + subtle hairline bottom border', 'Display aligned brand title and action badge'],
            starterCode: `<div>\n  <header>Brand</header>\n  <main>Content</main>\n</div>`,
            hint: 'Give header `display:flex;justify-content:space-between;background:rgba(248,250,252,.85);border-bottom:1px solid #e2e8f0`.',
            testCases: [{ input: 'sticky', expectedOutput: 'Translucent header card' }],
            solutionCode: `<style>.box{border:1px solid #cbd5e1;border-radius:10px;font-family:system-ui}.h{display:flex;justify-content:space-between;padding:8px 12px;background:rgba(248,250,252,.85);border-bottom:1px solid #e2e8f0;font-weight:700}</style>\n<div class="box"><header class="h"><span>CodePulse</span><span style="color:#2563eb">Tracks</span></header><main style="padding:10px;font-size:13px">Sticky glass layout</main></div>`,
            solutionExplanation: 'Establishes clean sticky top bar separation without heavy solid shadows.'
          },
          mcqs: [
            { q: 'Why did `<aside class="sticky top-20">` stop sticking when scrolled inside `<div class="flex overflow-hidden">`?', opts: ['Needs `z-50`', 'ANY `overflow: hidden` / `auto` / `scroll` ancestor turns into a scroll container, breaking viewport sticky—swap to `overflow-x-clip`!', 'Missing height', 'CSS conflict'], ans: 1, exp: '`overflow-x-clip` clips horizontal overflow safely while preserving `sticky`!' },
            { q: 'Shorthand replacing `top-0 right-0 bottom-0 left-0` for full-screen `<Modal>` backdrops?', opts: ['`fill-screen`', '`inset-0` (e.g. `fixed inset-0`)!', '`full-box`', '`span-all`'], ans: 1, exp: 'Logical shorthand (`inset-x-0`, `inset-y-4`, `inset-0`).' },
            { q: 'Why add `isolate` onto self-contained `<Card class="relative isolate">` components using internal `z-10` ribbons?', opts: ['Disables hover', 'Confines internal `z-10` layers strictly inside that card so they never float accidentally ABOVE page dropdowns or navbars!', 'Adds border', 'Faster CSS'], ans: 1, exp: 'Prevents `z-index` leaks cleanly without massive z-numbers.' },
            { q: 'Important opacity rule for `backdrop-blur-md` to actually look glassy on `<header class="sticky top-0 backdrop-blur-md">`?', opts: ['Set `bg-white` solid', 'Pair `backdrop-blur-*` with semi-transparent background like `bg-white/80`—solid opaque `bg-white` hides all blur underneath!', 'Needs JS', 'Set `opacity-0`'], ans: 1, exp: 'Translucent background opacity lets blurred content shine through!' },
            { q: 'Why define disciplined team `z-index` tiers (`z-10` card badges, `z-30` sticky nav, `z-40` drawer, `z-50` modals/toasts)?', opts: ['Required by Tailwind', 'Avoids `z-[999999]` arms races across components!', 'Faster paint', 'Saves bytes'], ans: 1, exp: 'Consistent layering hierarchy keeps overlays bug-free.' }
          ]
        }
      ]
    },
    {
      id: 'tw-m2-v4-architecture-patterns',
      title: 'Module 2: Tailwind CSS v4, `@theme` Tokens, Arbitraries & Reusability',
      description: 'Master Tailwind v4 CSS-first `@theme` tokens, `@utility`, `@layer`, CVA component variants, tailwind-merge conflict resolution, and @tailwindcss/typography.',
      topics: [
        {
          id: 'tw-v4-css',
          title: 'Tailwind v4 CSS-First (`@import "tailwindcss"`, `@theme`, `@utility`)',
          chapterTitle: 'Chapter 2: Modern v4 & Design Tokens',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Deleting tailwind.config.js', '@theme design tokens -> utilities', '@custom-variant dark mode', 'Oxide Rust blazing builds'],
          shortSummary: 'Configure design tokens directly in CSS via Tailwind v4 `@theme` blocks so custom colors/fonts auto-generate both native utilities AND runtime CSS custom properties (`--color-brand`).',
          whyImportant: 'Tailwind v4 ditches JS configuration files and ships a zero-config Rust Oxide engine that compiles stylesheets drastically faster while exposing every token as native CSS variables!',
          realWorldUse: 'Unified SaaS brand themes, runtime CSS custom property charts, and crisp v4 Vite builds.',
          explanation: [
            'Write `@import "tailwindcss";` + `@theme { --color-pulse: #2563eb; --font-display: "Plus Jakarta Sans", sans-serif; }` in `app.css`—automatically unlocking `bg-pulse`, `text-pulse/20`, `font-display`, AND runtime `var(--color-pulse)` cleanly!',
            'Register custom atomic helpers using `@utility container-grid { ... }` so they work seamlessly with responsive `md:` and `hover:` prefixes!'
          ],
          howItWorks: 'Every variable inside `@theme` automatically compiles into clean `:root` CSS custom properties AND maps cleanly into Tailwind v4’s utility generator.',
          syntax: `@import "tailwindcss";\n@theme {\n  --color-brand: #2563eb;\n  --radius-card: 1rem;\n}`,
          keyRules: ['Use CSS `@theme` namespaces (`--color-*`, `--font-*`, `--spacing-*`, `--radius-*`) so Tailwind knows which utilities to generate.', 'Use `@utility` cleanly for custom helpers needing `hover:`/`md:` modifiers rather than bare CSS classes.'],
          commonMistakes: ['Defining arbitrary CSS vars inside `:root` instead of `@theme` when expecting Tailwind utilities like `bg-brand` to exist!', 'Trying legacy v3 `@tailwind base; @tailwind utilities;` directives in v4 CSS files.'],
          terminology: [
            { term: '@theme Block', definition: 'Tailwind v4 CSS directive defining brand tokens that auto-generate utilities and runtime CSS custom properties.' },
            { term: '@utility', definition: 'Tailwind v4 directive declaring custom atomic classes compatible with `hover:`, `dark:`, and responsive prefixes.' }
          ],
          code: `<style>:root{--color-pulse:#2563eb;--radius-card:14px}.v4card{padding:16px;border-radius:var(--radius-card);border:1px solid #bfdbfe;background:#eff6ff;color:#1e3a8a;font-family:system-ui}.v4btn{margin-top:8px;padding:7px 14px;border-radius:8px;border:0;background:var(--color-pulse);color:#fff;font-weight:700}</style>\n<div class="v4card">\n  <div style="font-weight:700">Tailwind v4 @theme Token</div>\n  <div style="font-size:12px">Compiles --color-pulse to both bg-pulse & var(--color-pulse)</div>\n  <button class="v4btn">Primary Token CTA</button>\n</div>`,
          expectedOutput: 'Renders brand-blue `--color-pulse` card & CTA compiled directly from v4 theme variables.',
          lineByLine: [
            { line: '--color-pulse:#2563eb', explanation: 'Mirrors v4 `@theme` exposing live CSS variable alongside `bg-pulse` utilities cleanly.' }
          ],
          exercise: {
            title: 'v4 `@theme` CSS Token Demo Card',
            question: 'Declare `:root { --brand: #0284c7; --rad: 12px; }` CSS variables and consume both via `var(--brand)` and `var(--rad)` in a crisp preview card.',
            requirements: ['Define `--brand` and `--rad` custom properties', 'Consume both inside visible card styling'],
            starterCode: `<style>\n  /* Define variables and .box */\n</style>\n<div class="box">Token Box</div>`,
            hint: 'Set `background: var(--brand); color: #fff; border-radius: var(--rad); padding: 14px;`.',
            testCases: [{ input: 'v4', expectedOutput: 'CSS-first token preview' }],
            solutionCode: `<style>:root{--brand:#0284c7;--rad:12px}.box{background:var(--brand);color:#fff;border-radius:var(--rad);padding:14px;font:700 14px system-ui}</style>\n<div class="box">v4 CSS-First Brand Token</div>`,
            solutionExplanation: 'Demonstrates unified CSS-native custom properties driving utility-consistent styling.'
          },
          mcqs: [
            { q: 'Why declare `--color-accent: #2563eb;` inside Tailwind v4 `@theme { ... }` rather than standard `:root { ... }`?', opts: ['Smaller color', 'Variables inside `@theme` automatically generate `bg-accent`, `text-accent`, `border-accent` utilities AND output `:root` variables!', 'Only works in IE', 'Disables dark mode'], ans: 1, exp: '`:root` creates variables only; `@theme` creates BOTH utilities + variables.' },
            { q: 'Three `@tailwind base; @tailwind components; @tailwind utilities;` lines in v3 become ONE line in v4:', opts: ['`@use "tailwind";`', '`@import "tailwindcss";`!', '`@require "tw";`', '`@theme all;`'], ans: 1, exp: 'Paired with `@tailwindcss/vite` or PostCSS with zero config JS needed.' },
            { q: 'Wait—how does Tailwind v4 make arbitrary spacing classes like `grid-cols-17` or `p-13` work out-of-the-box?', opts: ['Hardcoded 1000 values', 'v4 generates spacing/grid steps dynamically from base `--spacing: 0.25rem` (`p-13` = `3.25rem`) automatically!', 'Fails silently', 'Needs JS plugin'], ans: 1, exp: 'No more maintaining giant spacing config maps!' },
            { q: 'How do you make a custom `.no-scrollbar` CSS class support `md:no-scrollbar` and `hover:` variants in v4?', opts: ['Put in `@layer base`', 'Declare `@utility no-scrollbar { ... }`!', 'Use `!important`', 'Put in HTML'], ans: 1, exp: '`@utility` hooks directly into Tailwind’s modifier engine cleanly.' },
            { q: 'Important breaking change in Tailwind v4 regarding default button `cursor` and input placeholder contrast?', opts: ['Bigger font', 'Buttons keep `cursor: default` (not `pointer`) per browser spec unless `cursor-pointer` is added cleanly!', 'No borders', 'White background'], ans: 1, exp: 'Check button classes or add a tiny base rule if your UI expects pointer cursors on buttons.' }
          ]
        },
        {
          id: 'tw-variants-cva-merge',
          title: 'Design System Components: `tailwind-merge`, `clsx` & `cva`',
          chapterTitle: 'Chapter 2: Modern v4 & Design Tokens',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Why class="p-4 p-8" can lose unexpectedly', 'Resolving conflicting classes with twMerge', 'Structured variants via cva()', 'Safe cn(...inputs) helper'],
          shortSummary: 'Build bulletproof UI primitives (`<Button variant="primary" className="px-6" />`) using the standard `cn()` (`clsx` + `tailwind-merge`) and `cva` variant pattern.',
          whyImportant: 'Plain string concatenation `className={`p-4 ${props.className}`}` fails silently when `p-4` appears LATER in Tailwind’s stylesheet order than `p-2`, making caller overrides fail!',
          realWorldUse: 'shadcn/ui primitives, CodePulse design buttons/cards, and multi-variant component libraries.',
          explanation: [
            'Tailwind’s CSS cascade depends strictly on CSS stylesheet declaration order, NOT the string order inside `class="p-2 p-8"`!',
            '`twMerge(clsx(base, className))` (`cn()`) parses conflicting Tailwind groups (`p-4` vs `p-8`, `bg-blue-600` vs `bg-red-600`) and strips overridden classes cleanly!'
          ],
          howItWorks: '`cva` (Class Variance Authority) maps `{ variant, size, disabled }` combinations deterministically before `cn()` resolves final caller overrides.',
          syntax: `export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }\n// Usage: <Button className={cn(buttonVariants({ variant }), className)} />`,
          keyRules: ['Wrap reusable UI `className` props cleanly with `cn(...)` (`twMerge(clsx(...))`).', 'Define variant matrices explicitly using `cva` rather than nested ternaries.'],
          commonMistakes: ['Writing `className={`bg-blue-600 ${className}`}` hoping caller `bg-red-600` always wins—in CSS cascade, `bg-blue-600` might appear lower in the generated stylesheet!', 'Passing partial class fragments to `cva` instead of complete utility names.'],
          terminology: [
            { term: 'twMerge', definition: 'Utility-aware deduplicator stripping conflicting Tailwind classes cleanly so caller overrides always win.' },
            { term: 'cva (Class Variance Authority)', definition: 'Typed declarative schema mapping component props (`variant`, `size`) cleanly onto Tailwind utility sets.' }
          ],
          code: `<style>.btn{padding:8px 14px;border-radius:8px;font:700 13px system-ui;border:0}.pri{background:#2563eb;color:#fff}.danger{background:#dc2626;color:#fff}</style>\n<div style="display:flex;gap:8px;font-family:system-ui">\n  <button class="btn pri">cva: primary</button>\n  <button class="btn danger">twMerge override: danger</button>\n</div>`,
          expectedOutput: 'Renders primary CTA alongside cleanly overridden destructive variant button.',
          lineByLine: [
            { line: 'twMerge override: danger', explanation: 'Shows single resolved `bg-red-600` winning predictably over default blue.' }
          ],
          exercise: {
            title: 'Variant Override Button Row',
            question: 'Create two buttons using a shared `.btn` base styling class plus distinct `.primary` (`#2563eb`) and `.ghost` (`#f1f5f9` / `#0f172a`) override classes.',
            requirements: ['Share base sizing/radius in `.btn`', 'Provide crisp primary and secondary contrast'],
            starterCode: `<div style="display:flex;gap:8px">\n  <button class="btn">Primary</button>\n  <button class="btn">Ghost</button>\n</div>`,
            hint: 'Add distinct `.primary` and `.ghost` background/color rules below `.btn`.',
            testCases: [{ input: 'cva', expectedOutput: 'Primary and ghost button variants' }],
            solutionCode: `<style>.btn{padding:8px 14px;border-radius:8px;font:700 13px system-ui;border:1px solid transparent}.pri{background:#2563eb;color:#fff}.gho{background:#f1f5f9;color:#0f172a;border-color:#cbd5e1}</style>\n<div style="display:flex;gap:8px"><button class="btn pri">Primary</button><button class="btn gho">Ghost</button></div>`,
            solutionExplanation: 'Models structured base + variant composition analogous to `cva` + `cn()`.'
          },
          mcqs: [
            { q: 'Why can `<div class="bg-blue-600 bg-red-600">` STILL render BLUE in raw Tailwind without `tailwind-merge`?', opts: ['Bug in Chrome', 'CSS cascade depends strictly on stylesheets’ generated rule ORDER, NOT order inside HTML `class="..."` strings!', 'Blue is heavier', 'Red is skipped'], ans: 1, exp: '`twMerge` strips `bg-blue-600` cleanly whenever `bg-red-600` overrides it.' },
            { q: 'Two packages typically combined inside the standard 3-line `cn(...)` helper?', opts: ['`lodash` + `sass`', '`clsx` (conditional classes cleanly) + `tailwind-merge` (conflict deduplication)!', '`jquery` + `postcss`', '`cva` + `zod`'], ans: 1, exp: 'Industry standard across modern Tailwind + React/Vue design systems.' },
            { q: 'Should `tailwind-merge` (`twMerge`) strip non-Tailwind custom class names like `my-custom-hook-class`?', opts: ['Yes deletes them', 'No—`twMerge` keeps unknown non-conflicting classes intact while deduplicating only recognized conflicting utility groups!', 'Throws error', 'Reorders DOM'], ans: 1, exp: 'Safe with custom animations or JS selector hooks.' },
            { q: 'What problem does `cva()` solve on `<Button size="sm" variant="outline">` components?', opts: ['Compiles SCSS', 'Replaces messy nested string ternaries with clean structured `variants` + `defaultVariants` + TypeScript `VariantProps`!', 'Runs Vite', 'Adds ARIA'], ans: 1, exp: 'Generates exact TypeScript prop unions automatically from variant config.' },
            { q: 'Rule when using custom `@theme` tokens (`--color-pulse`) alongside `tailwind-merge`?', opts: ['Never works', 'Ensure `extendTailwindMerge` configures custom font/color groups cleanly if token names collide ambiguously (e.g. `text-brand` vs `text-lg`)!', 'Delete `twMerge`', 'Always inline'], ans: 1, exp: 'Prevents `text-title` font-size classes from stripping `text-brand` colors!' }
          ]
        },
        {
          id: 'tw-typography-prose-plugins',
          title: 'Rich Article Styling (`prose`), Custom Scrollbars & Official Plugins',
          chapterTitle: 'Chapter 2: Modern v4 & Design Tokens',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Why Tailwind Preflight strips h1/ul', '@tailwindcss/typography prose', 'prose-invert dark mode articles', 'Customizing prose-a / prose-code'],
          shortSummary: 'Restore clean typographic rhythm, lists, tables, and code blocks across CMS/Markdown lessons effortlessly using `@tailwindcss/typography` `prose`.',
          whyImportant: 'Tailwind’s Preflight resets `<h1>`, `<ul>`, and `<blockquote>` cleanly to unstyled defaults—meaning raw Markdown/CMS HTML renders unformatted unless wrapped in `.prose`!',
          realWorldUse: 'Lesson theory tabs, blog posts, changelogs, and rendered documentation.',
          explanation: [
            'Wrap Markdown/CMS output cleanly in `<article class="prose prose-slate dark:prose-invert max-w-none">` to restore spacing, lists, headings, and syntax-ready `<code>` pills automatically.',
            'Control readable measure with `prose` default `65ch` limit (or widen dashboard sections explicitly with `max-w-none`).'
          ],
          howItWorks: 'Scoped `not-prose` lets custom interactive React/HTML widgets embedded inside Markdown escape typography styling overrides cleanly.',
          syntax: `<article class="prose prose-slate dark:prose-invert lg:prose-lg">\n  <div class="not-prose"><InteractiveCard /></div>\n</article>`,
          keyRules: ['Wrap interactive custom embeds inside `.prose` with `not-prose` cleanly so link/heading resets do not collide.', 'Remember `dark:prose-invert` when rendering Markdown in dark mode!'],
          commonMistakes: ['Rendering raw Markdown inside Tailwind without `prose`, leaving `<h1>` indistinguishable from `<p>`!', 'Putting custom card links inside `.prose` and wondering why `.prose a` underlines override button styling (missing `not-prose`!).'],
          terminology: [
            { term: 'Preflight Reset', definition: 'Tailwind base CSS resetting headings/lists/margins so utility UI starts completely consistent cross-browser.' },
            { term: 'not-prose Escape', definition: 'Utility shielding custom interactive embeds cleanly inside a `.prose` article block.' }
          ],
          code: `<style>.prose{max-width:60ch;font:14px/1.65 system-ui;color:#334155;padding:12px;border:1px solid #cbd5e1;border-radius:12px}.prose h2{margin:0 0 6px;font-size:17px;color:#0f172a}.prose code{background:#f1f5f9;padding:2px 5px;border-radius:4px;font-family:monospace;color:#be123c}.prose ul{margin:6px 0 0;padding-left:18px}</style>\n<article class="prose prose-slate">\n  <h2>Lesson Markdown</h2>\n  <p>Inline <code>prose</code> styling restores readable lists:</p>\n  <ul><li>Clean hierarchy</li><li>Zero Preflight shock</li></ul>\n</article>`,
          expectedOutput: 'Renders crisp Markdown-like heading, code pill, and bullet list cleanly inside 60ch container.',
          lineByLine: [
            { line: '.prose h2 / .prose code / .prose ul', explanation: 'Models `@tailwindcss/typography` styling raw semantic HTML inside rich articles.' }
          ],
          exercise: {
            title: 'Rich Article `.prose` Wrapper Card',
            question: 'Format an editorial `<article>` with styled `<h2>` heading, readable `line-height: 1.6`, and clean bulleted `<ul>` list inside.',
            requirements: ['Style heading, paragraph, and `<ul>` bullets visibly inside `<article>`', 'Maintain legible width/line-height'],
            starterCode: `<article>\n  <h2>Syllabus</h2>\n  <ul><li>Foundations</li><li>Layouts</li></ul>\n</article>`,
            hint: 'Add CSS styling for `.art h2`, `.art p`, and `.art ul` with left padding.',
            testCases: [{ input: 'prose', expectedOutput: 'Formatted article content' }],
            solutionCode: `<style>.art{font:14px/1.6 system-ui;color:#334155;padding:12px;border:1px solid #e2e8f0;border-radius:10px}.art h2{margin:0 0 6px;font-size:16px;color:#0f172a}.art ul{margin:4px 0 0;padding-left:18px}</style>\n<article class="art"><h2>Syllabus</h2><ul><li>Foundations</li><li>Layouts</li></ul></article>`,
            solutionExplanation: 'Demonstrates restored semantic hierarchy on raw CMS/Markdown HTML markup.'
          },
          mcqs: [
            { q: 'Why do raw `<h1>` and `<ul>` inside Markdown/CMS HTML appear completely flat and bulletless in Tailwind by default?', opts: ['Broken HTML', 'Tailwind Preflight normalizes heading sizes and list markers down so UI builds start cleanly—use `.prose` for articles!', 'CSS syntax bug', 'Disabled fonts'], ans: 1, exp: '`@tailwindcss/typography` `.prose` targets editorial article containers selectively.' },
            { q: 'What utility class stops `.prose` link/paragraph styles from breaking an embedded interactive widget inside an article?', opts: ['`ignore-css`', '`not-prose` on that widget wrapper!', '`reset-all`', '`no-style`'], ans: 1, exp: 'Cleanly isolates interactive embeds inside Markdown blogs.' },
            { q: 'Companion utility adjusting `.prose` typography contrast automatically when Dark Mode turns on?', opts: ['`prose-dark`', '`dark:prose-invert`!', '`dark:bg-black`', '`invert`'], ans: 1, exp: 'Flips all prose ink tokens cleanly for dark mode readability.' },
            { q: 'Why does `.prose` cap paragraph width automatically around `65ch` unless `max-w-none` is added?', opts: ['Bug in CSS', 'Research shows 55–70 characters per line maximizes reading speed and reduces eye fatigue!', 'Fits 320px screens only', 'Saves DOM'], ans: 1, exp: 'Override cleanly with `max-w-none` only when fitting wide layout columns.' },
            { q: 'How can you customize `.prose a` link color inline in Tailwind without writing extra CSS files?', opts: ['JS DOM mutation', 'Element modifiers: `class="prose prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline"`!', 'Edit `node_modules`', 'Inline styles'], ans: 1, exp: 'Tailwind typography element modifiers are ultra clean and scannable.' }
          ]
        },
        {
          id: 'tw-gradients-shadows-motion',
          title: 'Gradients, Elevation Shadows, `transition-*` & Reduced Motion',
          chapterTitle: 'Chapter 2: Modern v4 & Design Tokens',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['bg-linear-to-r (v4) gradient syntax', 'Soft layered shadow + border depth', 'GPU transition-transform duration-200', 'motion-reduce:transition-none'],
          shortSummary: 'Design crisp light-mode depth using hairline borders + soft shadows, hardware-accelerated hover lifts, and accessible `motion-reduce:` modifiers.',
          whyImportant: 'Heavy blurred drop shadows look muddy and `transition-all` animates layout widths sloppily; animating solely `transform`/`opacity` + `motion-reduce:` feels silky and respectful.',
          realWorldUse: 'Hover-lift catalog cards, hero gradient accents, skeleton pulses, and smooth drawers.',
          explanation: [
            'Combine a crisp `1px` border (`border-slate-200/80`) with subtle `shadow-sm hover:shadow-md` and `transition-transform duration-200 hover:-translate-y-0.5`—avoiding sloppy `transition-all`!',
            'Prefix playful animations (`animate-bounce`, transitions) with `motion-reduce:transition-none motion-reduce:animate-none` (or `motion-safe:`) to respect OS accessibility.'
          ],
          howItWorks: 'GPU composited `transform` (`-translate-y-0.5`) and `opacity` animate smoothly at 60-120fps without triggering browser layout recalculation.',
          syntax: `<div class="border border-slate-200 shadow-sm hover:-translate-y-0.5 transition-[transform,box-shadow] motion-reduce:transition-none">...</div>`,
          keyRules: ['Avoid `transition-all`—animate specific GPU properties (`transition-transform`, `transition-colors`, `transition-opacity`).', 'Guard animated hovers/pulses cleanly with `motion-safe:` / `motion-reduce:`.'],
          commonMistakes: ['Putting `animate-bounce` permanently on CTA buttons distracts readers and hurts accessibility (`prefers-reduced-motion`).', 'Using heavy `shadow-2xl` everywhere makes interfaces feel muddy instead of sharp.'],
          terminology: [
            { term: 'motion-safe: / motion-reduce:', definition: 'Tailwind modifiers linking CSS animations directly to `@media (prefers-reduced-motion)` OS settings.' },
            { term: 'transition-colors / transform', definition: 'Targeted property transitions avoiding sluggish global `transition-all` repaints.' }
          ],
          code: `<style>.gcard{padding:14px;border-radius:14px;background:linear-gradient(135deg,#2563eb,#06b6d4);color:#fff;font-family:system-ui;box-shadow:0 8px 20px -6px rgba(37,99,235,.35)}.sub{font-size:12px;opacity:.9;margin-top:4px}</style>\n<div class="gcard">\n  <div style="font-weight:800;font-size:15px">Gradient Hero Surface</div>\n  <div class="sub">GPU shadow tint + crisp gradient tokens cleanly layered.</div>\n</div>`,
          expectedOutput: 'Renders blue-to-cyan gradient hero card with subtle blue shadow depth.',
          lineByLine: [
            { line: 'box-shadow:0 8px 20px -6px rgba(37,99,235,.35)', explanation: 'Models `shadow-lg shadow-blue-600/25` tinted elevation cleanly.' }
          ],
          exercise: {
            title: 'Gradient Accent Pill Banner',
            question: 'Create a rounded horizontal gradient banner (`linear-gradient(90deg, #1d4ed8, #0284c7)`) with crisp white bold title text.',
            requirements: ['Use high-contrast white text over dark/saturated gradient', 'Add subtle rounded border radius & padding'],
            starterCode: `<div style="padding:12px">\n  Hero Promo Banner\n</div>`,
            hint: 'Set `background: linear-gradient(90deg, #1d4ed8, #0284c7); color: #fff; border-radius: 12px;`.',
            testCases: [{ input: 'grad', expectedOutput: 'Gradient CTA banner' }],
            solutionCode: `<style>.ban{padding:12px 16px;border-radius:12px;background:linear-gradient(90deg,#1d4ed8,#0284c7);color:#fff;font:700 14px system-ui}</style>\n<div class="ban">Master 68 Tracks on CodePulse</div>`,
            solutionExplanation: 'Produces crisp light/blue hero gradient accent cleanly.'
          },
          mcqs: [
            { q: 'Why prefer `transition-colors duration-150` or `transition-transform` over Tailwind `transition-all`?', opts: ['Shorter word', '`transition-all` unintentionally animates layout/margin/visibility switches causing janky slow transitions and accidental layout lag!', 'Needs JS', 'More colors'], ans: 1, exp: 'Target exact interactive visual properties cleanly.' },
            { q: 'Accessible Tailwind modifier applying hover lift ONLY when the user OS allows motion?', opts: ['`reduce-motion:`', '`motion-safe:hover:-translate-y-0.5`!', '`no-anim:`', '`smooth:`'], ans: 1, exp: 'Honors vestibular comfort preferences cleanly in 1 prefix.' },
            { q: 'Tailwind v4 gradient class upgrade replacing v3 `bg-gradient-to-r`?', opts: ['`gradient-x`', '`bg-linear-to-r` (plus `bg-radial`, `bg-conic`)!', '`grad-r`', '`fill-linear`'], ans: 1, exp: 'v4 also supports clean angles like `bg-linear-45`!' },
            { q: 'Modern UI polish trick replacing heavy black `shadow-2xl` muddiness on white cards?', opts: ['Double font size', 'Combine crisp `1px` `border-slate-200/80` with subtle `shadow-sm` (and soft colored hover shadow `hover:shadow-blue-500/10`)!', 'Remove padding', 'Use `outline-4`'], ans: 1, exp: 'Crisp borders define edges cleanly in both light and dark modes.' },
            { q: 'What utility gives skeleton placeholder cards a subtle shimmering fade safely?', opts: ['`animate-bounce`', '`animate-pulse` (paired with `motion-reduce:animate-none`)!', '`animate-spin`', '`animate-ping`'], ans: 1, exp: 'Reserve `animate-spin` strictly for tiny loading spinner icons.' }
          ]
        },
        {
          id: 'tw-arbitrary-custom-selectors',
          title: 'Arbitrary Values (`[...]`), `has-[...]:` & Complex Child Selectors',
          chapterTitle: 'Chapter 2: Modern v4 & Design Tokens',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['When [] escape hatches belong cleanly', 'Parent-aware has-[:checked]:', 'Targeting children with *:p-2', 'Escaping spaces via underscores _'],
          shortSummary: 'Use Tailwind’s modern relational `has-[...]` selector and direct-child `*:` modifier cleanly for complex parent states, keeping `[...]` arbitrary overrides rare and intentional.',
          whyImportant: 'Styling a card border when an inner `<input type="checkbox">` is checked used to require React state—now `has-[:checked]:border-blue-600` does it purely in CSS!',
          realWorldUse: 'Radio/plan selection cards (`has-[:checked]`), responsive child list styling (`*:px-3`), and one-off SVG sizing.',
          explanation: [
            'Tailwind `has-[input:checked]:bg-blue-50 has-[input:checked]:border-blue-600` highlights selectable plan cards directly when their inner radio/checkbox checks!',
            'Use `*:` (`*:text-sm`) to style direct children uniformly, and remember to replace spaces inside `[...]` arbitrary values with underscores (`grid-cols-[1fr_2fr]`)!'
          ],
          howItWorks: 'Native CSS `:has()` evaluates child matches upward at native browser C++ speed without extra JS state re-renders.',
          syntax: `<label class="border border-slate-200 has-[:checked]:border-blue-600 has-[:checked]:bg-blue-50 p-3 rounded-xl">...</label>`,
          keyRules: ['Prefer theme tokens first; reach for `[...]` only for genuinely bespoke geometry (like exact grids `grid-cols-[260px_1fr]`).', 'Write spaces inside arbitrary brackets as underscores `_`.'],
          commonMistakes: ['Putting spaces inside `[1px solid red]` breaks class token splitting completely (`border-[1px_solid_red]`)!', 'Abusing `[#1e293b]` arbitrary hexes 50 times instead of adding semantic `@theme` tokens (`bg-surface`).'],
          terminology: [
            { term: 'has-[...]: Variant', definition: 'Tailwind wrapper around native CSS `:has()`, letting parents style cleanly based on child state.' },
            { term: 'Arbitrary Value [...]', definition: 'Square-bracket escape hatch (`grid-cols-[240px_1fr]`) compiling bespoke one-off values.' }
          ],
          code: `<style>.plan{display:flex;justify-content:space-between;align-items:center;padding:12px;border-radius:12px;border:2px solid #2563eb;background:#eff6ff;font-family:system-ui}.lbl{font-weight:700;color:#0f172a}.tag{font-size:12px;font-weight:700;color:#1d4ed8}</style>\n<div class="plan has-[:checked]:border-blue-600">\n  <span class="lbl">Pro Workspace (Checked Card)</span>\n  <span class="tag">:has(:checked)</span>\n</div>`,
          expectedOutput: 'Renders highlighted selected option card styling cleanly driven by `:has(:checked)`.',
          lineByLine: [
            { line: 'has-[:checked]:border-blue-600', explanation: 'Updates parent card frame cleanly when child radio/checkbox is checked.' }
          ],
          exercise: {
            title: 'Selected Option Card Frame',
            question: 'Create an interactive-looking option card `.opt` using a crisp `2px solid #2563eb` border and tinted `#eff6ff` surface paired with a bold label.',
            requirements: ['Show clearly highlighted selected card frame', 'Include label text and checked cue'],
            starterCode: `<div style="padding:10px">\n  Starter Plan\n</div>`,
            hint: 'Add `border: 2px solid #2563eb; background: #eff6ff; border-radius: 10px;`.',
            testCases: [{ input: 'has', expectedOutput: 'Selected option card' }],
            solutionCode: `<style>.opt{display:flex;justify-content:space-between;padding:12px;border:2px solid #2563eb;background:#eff6ff;border-radius:10px;font:700 13px system-ui;color:#0f172a}</style>\n<div class="opt"><span>Pro Plan</span><span style="color:#1d4ed8">Selected</span></div>`,
            solutionExplanation: 'Visualizes clean active border/tint cue powered natively by CSS `:has(:checked)`.'
          },
          mcqs: [
            { q: 'Why does `class="grid-cols-[260px 1fr]"` fail to compile a two-column split layout?', opts: ['No grid support', 'Spaces separate HTML class tokens—always write underscores inside Tailwind arbitrary brackets: `grid-cols-[260px_1fr]`!', 'Needs flexbox', 'Missing semicolon'], ans: 1, exp: 'Tailwind automatically turns `_` back into spaces in CSS output.' },
            { q: 'Modern Tailwind variant highlighting a parent `<label>` card cleanly ONLY when its nested radio/checkbox is checked?', opts: ['`group-checked:`', '`has-[:checked]:border-blue-600`!', '`peer-checked:`', '`focus-within:`'], ans: 1, exp: '`peer` only styles following siblings; `:has()` styles parents cleanly!' },
            { q: 'How do you apply `px-3 py-1` cleanly onto EVERY direct child element inside a `<nav>` bar in one class?', opts: ['`child:px-3`', '`*:px-3 *:py-1`!', '`all-px-3`', '`deep:px-3`'], ans: 1, exp: 'Generates `.nav > *` direct-child utilities cleanly.' },
            { q: 'Why avoid copying `text-[#3b82f6]` arbitrary hex codes across 40 components?', opts: ['Broken hex syntax', 'Scatters magic numbers that cannot easily retheme—define a named `@theme` token instead!', 'Slower HTML', 'Blocks SSR'], ans: 1, exp: 'Reserve brackets strictly for rare unique geometry or SVG hacks.' },
            { q: 'Tailwind syntax for injecting a literal CSS attribute selector or arbitrary variant like `[&>svg]:size-4`?', opts: ['Not supported', 'Bracket arbitrary variants (`[&>svg]:size-4`, `supports-[backdrop-filter]:bg-white/80`)!', 'Use inline styles', 'Edit PostCSS'], ans: 1, exp: '`supports-[...]:` enables clean progressive enhancement inline!' }
          ]
        },
        {
          id: 'tw-performance-audit-hygiene',
          title: 'Bundle Hygiene, Content Scanning & Avoiding `@apply` Bloat',
          chapterTitle: 'Chapter 2: Modern v4 & Design Tokens',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Keep utility strings statically scannable', 'Why overusing @apply duplicates CSS', 'Prettier tailwind class sorting', 'Tiny CSS production bundles'],
          shortSummary: 'Keep production Tailwind CSS bundles under ~15 KB gzipped by avoiding heavy `@apply` duplication, sorting classes consistently via Prettier, and keeping class names static.',
          whyImportant: 'Using `@apply` across 30 custom CSS classes defeats utility reuse and inflates CSS files; dynamic partial strings fail JIT extraction completely!',
          realWorldUse: 'Fast SaaS Lighthouse scores, consistent PR diffs via `prettier-plugin-tailwindcss`, and clean monorepos.',
          explanation: [
            'Tailwind’s entire superpower is reusing the same tiny `.p-4` CSS rule across 500 elements—repeating `@apply p-4 flex ...` in custom classes emits duplicate CSS for every class.',
            'Enable `prettier-plugin-tailwindcss` so class order stays automatically canonical (`layout -> spacing -> typography -> colors`) across every team commit.'
          ],
          howItWorks: 'Deduplicating utilities via React/Vue components instead of `@apply` keeps production `.css` output flat even as apps grow to 100+ routes!',
          syntax: `// Good: <Badge className="..." /> component\n// Avoid: .card-a { @apply p-4 rounded-xl ... } .card-b { @apply p-4 rounded-xl ... }`,
          keyRules: ['Extract reusable UI into components—reserve `@apply` strictly for unavoidable third-party CMS/shadow DOM selectors.', 'Sort utility classes uniformly with `prettier-plugin-tailwindcss`.'],
          commonMistakes: ['Writing 50 `@apply` rules duplicating identical properties cleanly avoided by components.', 'Putting `node_modules` carelessly into scan paths (slowing builds).'],
          terminology: [
            { term: 'Zero-Growth CSS Ceiling', definition: 'Property of atomic utilities where CSS bundle size plateaus cleanly even as page count doubles.' },
            { term: '@apply Sprawl', definition: 'Anti-pattern recreating large custom CSS stylesheets using `@apply`, losing atomic deduplication.' }
          ],
          code: `<style>.audit{padding:12px;border-radius:10px;border:1px solid #cbd5e1;font:13px/1.5 system-ui;color:#0f172a}.good{color:#166534;font-weight:700}</style>\n<div class="audit">\n  <div class="good">Production CSS Audit: ~11 KB gzipped</div>\n  <div>Zero @apply bloat • Static full class names</div>\n</div>`,
          expectedOutput: 'Renders clean Tailwind production bundle & static scanning checklist card.',
          lineByLine: [
            { line: 'Zero @apply bloat • Static full class names', explanation: 'Summarizes exact habits keeping Tailwind CSS ultra-tiny in production.' }
          ],
          exercise: {
            title: 'Production Audit Summary Card',
            question: 'Create a 2-row verification summary card displaying `"CSS Size: ~12 KB"` and `"Scanner: Static Classes Verified"` in crisp accessible typography.',
            requirements: ['Use high-contrast clean row layout', 'Display both verification items clearly'],
            starterCode: `<div>\n  <!-- Audit summary rows -->\n</div>`,
            hint: 'Wrap two `<div>` rows inside a bordered rounded card.',
            testCases: [{ input: 'audit', expectedOutput: 'Bundle audit checklist card' }],
            solutionCode: `<style>.ac{padding:12px;border:1px solid #cbd5e1;border-radius:10px;font:600 13px system-ui;color:#0f172a;display:grid;gap:6px}.ok{color:#166534}</style>\n<div class="ac"><div class="ok">&#10003; CSS Size: ~12 KB gzipped</div><div class="ok">&#10003; Scanner: Static Classes Verified</div></div>`,
            solutionExplanation: 'Reflects clean static utility discipline and tiny CSS footprint.'
          },
          mcqs: [
            { q: 'Why do the creators of Tailwind explicitly recommend component extraction (`<Btn />`) instead of heavy `@apply` usage?', opts: ['No reason', 'Reusing `@apply` inside dozens of `.btn-a`, `.card-b` classes copies the underlying CSS declarations repeatedly and bloats CSS files!', 'Breaks mobile view', 'Slows HTML'], ans: 1, exp: 'Save `@apply` strictly for overriding third-party widget CSS cleanly.' },
            { q: 'Official Prettier plugin that sorts Tailwind class lists deterministically (`flex p-4 text-sm bg-white`) across PRs?', opts: ['`eslint-tw`', '`prettier-plugin-tailwindcss`!', '`stylelint`', '`postcss-sort`'], ans: 1, exp: 'Prevents noisy class-order merge conflicts cleanly.' },
            { q: 'If a third-party UI package inside `node_modules/@acme/ui` uses Tailwind classes in Tailwind v4, how do you include its classes in CSS output?', opts: ['Copy files manually', 'Add `@source "../node_modules/@acme/ui";` directly in your CSS entry file!', 'Edit `package.json`', 'Enable JIT false'], ans: 1, exp: 'v4 `@source` cleanly tells Oxide exactly where external component packages live.' },
            { q: 'What happens to unused Tailwind color palettes (`bg-rose-950`, `bg-lime-100`) when compiling for production?', opts: ['Shipped anyway', 'Zero bytes emitted—Tailwind compiles ONLY classes actually discovered in scanned source paths!', 'Loaded via JS', 'Throws warning'], ans: 1, exp: 'Typical massive sites ship ~8–18 KB total CSS gzipped!' },
            { q: 'Best practice for animating SVG or complex custom icons without writing 100 inline bracket properties?', opts: ['Global `*`', 'Combine clean semantic SVG `currentColor` + `size-5` Tailwind size utilities!', 'Use PNGs', 'Inline PNG base64'], ans: 1, exp: 'Crisp theming & scaling in 2 utility classes.' }
          ]
        }
      ]
    },
    {
      id: 'tw-m3-layouts-components',
      title: 'Module 3: Complex Layouts, Navigation Shells, Data Tables & Modals',
      description: 'Craft real UI shells: responsive sidebars, sticky headers, readable tables, accessible modals, dropdowns, and empty/skeleton loaders.',
      topics: [
        {
          id: 'tw-sidebar-dashboard-shell',
          title: 'Multi-Column App Shells: Fixed Sidebar + Scrollable Workspace',
          chapterTitle: 'Chapter 3: Production UI Layouts',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['lg:grid-cols-[260px_1fr]', 'min-h-dvh mobile height fix', 'Independent pane overflow scroll', 'Mobile slide-over drawer'],
          shortSummary: 'Build full-height SaaS app shells (`min-h-dvh`, `grid-cols-[260px_1fr]`) with responsive sidebars cleanly adapting to 360px viewports.',
          whyImportant: 'Classic `h-screen` (`100vh`) clips beneath iOS Safari’s address bar—modern `h-dvh` / `min-h-dvh` eliminates bottom UI cutoffs on mobile!',
          realWorldUse: 'CodePulse lesson workspace, GitHub repo browser, and Linear dashboards.',
          explanation: [
            'Use `min-h-dvh` (`100dvh`) rather than `100vh` so mobile browser chrome never hides bottom sticky actions or editors!',
            'Build collapsible desktop sidebars via CSS Grid `grid-cols-1 lg:grid-cols-[260px_1fr]` with `min-w-0` on the main column so wide `<pre>` code blocks scroll locally inside without widening the page.'
          ],
          howItWorks: '`min-w-0` prevents grid track blowout when `<pre><code>` blocks contain long unbroken syntax lines inside `1fr` tracks.',
          syntax: `<div class="min-h-dvh grid grid-cols-1 lg:grid-cols-[260px_1fr]">\n  <aside class="hidden lg:block border-r border-slate-200 p-4">...</aside>\n  <main class="min-w-0 p-4">...</main>\n</div>`,
          keyRules: ['Always put `min-w-0` on `1fr` CSS Grid main panes holding `<pre>` code or tables!', 'Prefer `min-h-dvh` / `h-dvh` over `h-screen` (`100vh`) on mobile shells.'],
          commonMistakes: ['Missing `min-w-0` on `<main class="flex-1">` lets long `<pre>` blocks blow horizontal scroll past `100vw`!', 'Using `100vh` clipping footers behind mobile Safari toolbars.'],
          terminology: [
            { term: 'min-h-dvh', definition: 'Dynamic viewport height utility tracking true visible mobile height regardless of URL toolbar collapse.' },
            { term: 'Grid Track Blowout', definition: 'Wide `<pre>` or table widening a `1fr` column horizontally unless clamped with `min-w-0`.' }
          ],
          code: `<style>.shell{display:grid;grid-template-columns:86px minmax(0,1fr);border:1px solid #cbd5e1;border-radius:12px;overflow:hidden;font-family:system-ui}.side{background:#f8fafc;border-right:1px solid #e2e8f0;padding:10px;font:700 11px system-ui;color:#475569}.main{padding:12px;min-width:0;font-size:13px;color:#0f172a}</style>\n<div class="shell">\n  <aside class="side">Modules<br/>1. Intro<br/>2. Grid</aside>\n  <main class="main min-w-0"><strong>Workspace Pane</strong><div style="font-size:12px;color:#64748b">min-w-0 shields wide code cleanly!</div></main>\n</div>`,
          expectedOutput: 'Renders responsive split sidebar + protected workspace layout inside phone screen.',
          lineByLine: [
            { line: 'minmax(0,1fr) + min-width:0', explanation: 'Clamps code/table overflow cleanly inside the workspace pane without breaking viewport width.' }
          ],
          exercise: {
            title: 'Overflow-Safe Split Workspace Frame',
            question: 'Construct a 2-pane split container with narrow left nav (`border-right`) and right content panel enforcing `min-width: 0`.',
            requirements: ['Enforce `minmax(0, 1fr)` / `min-width: 0` cleanly', 'Separate sidebar subtly from workspace'],
            starterCode: `<div style="display:grid;grid-template-columns:80px 1fr">\n  <aside>Nav</aside>\n  <main>Content</main>\n</div>`,
            hint: 'Swap `1fr` -> `minmax(0, 1fr)` and put `min-width: 0` on `<main>`.',
            testCases: [{ input: 'shell', expectedOutput: 'Split workspace shell' }],
            solutionCode: `<style>.sh{display:grid;grid-template-columns:88px minmax(0,1fr);border:1px solid #cbd5e1;border-radius:10px;font:13px system-ui}.sd{background:#f8fafc;border-right:1px solid #e2e8f0;padding:8px;font-weight:700}.mn{padding:8px;min-width:0}</style>\n<div class="sh"><aside class="sd">Sidebar</aside><main class="mn">Safe Workspace</main></div>`,
            solutionExplanation: 'Prevents code/tables inside main pane from forcing unwanted horizontal page scrollbars.'
          },
          mcqs: [
            { q: 'Why does `<main class="flex-1">` containing a wide `overflow-x-auto` `<pre>` code block STILL stretch the entire window wider on mobile?', opts: ['Missing `flex-col`', 'By CSS spec `1fr` and `flex-1` default minimum width is `min-content`—add `min-w-0` on `<main>` so inner `overflow-x-auto` can scroll locally!', 'Chrome bug', 'Wrong font'], ans: 1, exp: '`min-w-0` is essential on workspace main panes!' },
            { q: 'Best Tailwind viewport height class preventing mobile iOS/Android URL address bars from cutting off bottom action buttons?', opts: ['`h-screen` (`100vh`)', '`min-h-dvh` (`100dvh`)!', '`h-full`', '`min-h-96`'], ans: 1, exp: 'Dynamic viewport units resize cleanly as browser bars slide away.' },
            { q: 'Clean way to split a `260px` desktop sidebar beside fluid workspace without arbitrary math?', opts: ['`flex-50`', '`grid-cols-1 lg:grid-cols-[260px_1fr]`!', '`w-1/4 w-3/4`', '`table`'], ans: 1, exp: 'Crisp single-line Tailwind responsive grid.' },
            { q: 'How do you keep the sidebar independently scrollable from main content cleanly?', opts: ['`fixed` floats', 'Lock shell to `h-dvh overflow-hidden` and put `overflow-y-auto` on BOTH `<aside>` and `<main>`!', 'Use iframes', 'Hide scrollbars'], ans: 1, exp: 'IDE-grade independent pane scrolling cleanly!' },
            { q: 'When clicking nav links on a 360px mobile drawer sidebar, what UX polish prevents traps?', opts: ['Leave drawer covering screen', 'Close mobile drawer automatically on route navigation and restore focus!', 'Disable scroll forever', 'Hide close button'], ans: 1, exp: 'Smooth mobile exploration parity.' }
          ]
        },
        {
          id: 'tw-responsive-tables-lists',
          title: 'Responsive Data Tables, Zebra Rows & Card Fallback Views',
          chapterTitle: 'Chapter 3: Production UI Layouts',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['overflow-x-auto horizontal wrap', 'tabular-nums numeric columns', 'sticky table headers', 'Card stack transformation on mobile'],
          shortSummary: 'Build readable data tables with crisp `tabular-nums`, sticky headers, subtle `hover:bg-slate-50` rows, and mobile-safe horizontal wrapping.',
          whyImportant: 'Raw wide `<table>` tags break 360px mobile layouts completely unless wrapped cleanly inside an `overflow-x-auto rounded-xl border` shell or stacked card pattern.',
          realWorldUse: 'Leaderboard tables, billing invoices, test case matrices, and coverage reports.',
          explanation: [
            'Wrap `<table>` inside `<div class="overflow-x-auto rounded-xl border border-slate-200">`, set `whitespace-nowrap` on narrow cell badges, and align numeric columns right (`text-right tabular-nums`).',
            'On tiny screens, either scroll cleanly inside the bordered wrapper OR render stacked `<article>` cards (`md:hidden` + `hidden md:block`).'
          ],
          howItWorks: '`tabular-nums` locks column digits vertically straight down without horizontal stagger.',
          syntax: `<div class="overflow-x-auto rounded-xl border border-slate-200"><table class="w-full text-left text-sm">...</table></div>`,
          keyRules: ['Wrap wide tables inside `overflow-x-auto` containers with explicit border/radius.', 'Right-align numeric columns with `text-right tabular-nums`.'],
          commonMistakes: ['Putting `rounded-xl overflow-hidden` directly onto `<table>` without a wrapper `<div>` (breaks Safari/Chrome border radii and scrolling!).', 'Left-aligning numbers cleanly makes column digits hard to scan visually.'],
          terminology: [
            { term: 'Table Scroll Wrapper', definition: 'Outer `overflow-x-auto rounded-xl border` div isolating horizontal table overflow safely on 360px screens.' },
            { term: 'text-right tabular-nums', definition: 'Right-aligned uniform-width numbers enabling instant vertical visual comparison.' }
          ],
          code: `<style>.twrap{overflow-x:auto;border:1px solid #cbd5e1;border-radius:12px;font-family:system-ui}.tbl{width:100%;border-collapse:collapse;font-size:12px}.tbl th{background:#f8fafc;text-align:left;padding:8px 10px;color:#475569;border-bottom:1px solid #e2e8f0}.tbl td{padding:8px 10px;border-bottom:1px solid #f1f5f9}.num{text-align:right;font-variant-numeric:tabular-nums;font-weight:700}</style>\n<div class="twrap">\n  <table class="tbl"><thead><tr><th>Track</th><th class="num">Topics</th></tr></thead><tbody><tr><td>Tailwind</td><td class="num">29</td></tr><tr><td>Bootstrap</td><td class="num">29</td></tr></tbody></table>\n</div>`,
          expectedOutput: 'Renders rounded bordered responsive table with tabular right-aligned topic counts.',
          lineByLine: [
            { line: 'text-align:right;font-variant-numeric:tabular-nums', explanation: 'Aligns numeric counts crisply straight down.' }
          ],
          exercise: {
            title: 'Tabular Score Leaderboard Table',
            question: 'Create a bordered `<table>` with `<thead>` and two `<tr>` score rows using right-aligned `tabular-nums` for points.',
            requirements: ['Use semantic `<thead>` and `<tbody>`', 'Right-align point values neatly with `tabular-nums`'],
            starterCode: `<div style="border:1px solid #cbd5e1;border-radius:10px">\n  <table><!-- Add rows --></table>\n</div>`,
            hint: 'Align header & score cells consistently with `text-align:right`.',
            testCases: [{ input: 'table', expectedOutput: 'Crisp leaderboard table' }],
            solutionCode: `<style>.w{border:1px solid #cbd5e1;border-radius:10px;overflow-x:auto;font:12px system-ui}.t{width:100%;border-collapse:collapse}.t th,.t td{padding:7px 10px;border-bottom:1px solid #f1f5f9}.r{text-align:right;font-variant-numeric:tabular-nums;font-weight:700}</style>\n<div class="w"><table class="t"><thead><tr><th align="left">User</th><th class="r">XP</th></tr></thead><tbody><tr><td>Ada</td><td class="r">1420</td></tr><tr><td>Linus</td><td class="r">1180</td></tr></tbody></table></div>`,
            solutionExplanation: 'Maintains readable hierarchy, rounded framing, and aligned tabular metrics cleanly.'
          },
          mcqs: [
            { q: 'Why wrap `<table class="w-full">` inside an outer `<div class="overflow-x-auto rounded-xl border">` instead of styling rounded borders directly on `<table>`?', opts: ['Faster CSS', '`<table>` elements ignore `overflow-x-auto` scrolling and clip collapsed borders inconsistently cross-browser!', 'Fixes SQL', 'Disables JS'], ans: 1, exp: 'Outer scroll wrapper gives clean corners AND mobile horizontal table scrolling!' },
            { q: 'Which class prevents wrapped header badges or dates from breaking awkwardly across 2 lines inside narrow table cells?', opts: ['`break-all`', '`whitespace-nowrap`!', '`truncate`', '`leading-none`'], ans: 1, exp: 'Locks compact tags cleanly onto single lines inside scrolling tables.' },
            { q: 'Correct visual alignment for currency/count columns in financial or metric tables?', opts: ['Center align', 'Right-aligned (`text-right tabular-nums`) so digits align by place value cleanly!', 'Justify', 'Left align'], ans: 1, exp: 'Standard typographic convention for numeric data.' },
            { q: 'Tailwind utility striping alternating even table rows cleanly (`bg-slate-50`)?', opts: ['`hover:bg-slate-50`', '`even:bg-slate-50` (or `odd:bg-slate-50`) on `<tr>`!', '`first:bg-slate-50`', '`divide-y`'], ans: 1, exp: 'Clean zero-JS zebra striping per row.' },
            { q: 'How do you keep a long scrolling table’s `<thead>` header visible while scrolling body rows inside a fixed-height box?', opts: ['`fixed top-0`', '`sticky top-0 bg-slate-50 z-10` on `<thead>` or `<th>` cells!', '`absolute`', '`overflow-hidden`'], ans: 1, exp: 'Give sticky `<th>` solid background so scrolling text never bleeds behind!' }
          ]
        },
        {
          id: 'tw-modals-drawers-popovers',
          title: 'Modals, Command Palettes (`Cmd+K`), Toasts & Native `<dialog>`',
          chapterTitle: 'Chapter 3: Production UI Layouts',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['max-w-lg rounded-2xl modal card', '::backdrop blur with backdrop: utility', 'Safe mobile modal padding p-4', 'Stacked bottom-right toast tray'],
          shortSummary: 'Style polished modal dialogs (`backdrop:bg-slate-950/60 backdrop:backdrop-blur-xs`), keyboard command palettes, and unobtrusive toast banners cleanly.',
          whyImportant: 'Full-width edge-touching modals on 360px screens look cramped—wrapping backdrops in `p-4` and setting `max-h-[85dvh] overflow-y-auto` fixes every screen size!',
          realWorldUse: 'Cmd+K search modals, delete confirmations, and lesson completion celebration banners.',
          explanation: [
            'Tailwind’s `backdrop:` variant styles native `<dialog>::backdrop` smoothly without extra wrapper `<div>` overlays (`backdrop:bg-slate-950/50 backdrop:backdrop-blur-sm`)!',
            'Constrain dialog panel height to `max-h-[85dvh] overflow-y-auto` so tall confirmation forms scroll cleanly inside tiny phone screens.'
          ],
          howItWorks: 'Centering via `fixed inset-0 z-50 flex items-center justify-center p-4` guarantees `16px` safe viewport margin around cards even on 360px phones.',
          syntax: `<dialog class="m-auto w-full max-w-md rounded-2xl border p-6 shadow-xl backdrop:bg-slate-950/50">...</dialog>`,
          keyRules: ['Always cap modal heights cleanly (`max-h-[85dvh] overflow-y-auto`) and keep `p-4` viewport margins.', 'Use `backdrop:` directly on native `<dialog>` elements!'],
          commonMistakes: ['Omitting `p-4` lets modals crash flush against 360px mobile viewport walls.', 'Putting `overflow-hidden` on fixed-height modals clips bottom submit buttons cleanly on small phones!'],
          terminology: [
            { term: 'backdrop: Variant', definition: 'Tailwind modifier targeting native `<dialog>::backdrop` scrim layers cleanly.' },
            { term: 'max-h-[85dvh]', definition: 'Caps tall modal frames safely inside visible phone viewports with vertical scrolling.' }
          ],
          code: `<style>.scrim{background:#e2e8f0;padding:12px;border-radius:12px;font-family:system-ui}.dlg{background:#fff;border:1px solid #cbd5e1;border-radius:14px;padding:14px;box-shadow:0 20px 25px -5px rgba(15,23,42,.15)}.acts{display:flex;justify-content:flex-end;gap:8px;margin-top:10px}.b1{padding:6px 12px;border-radius:8px;border:1px solid #cbd5e1;background:#fff}.b2{padding:6px 12px;border-radius:8px;border:0;background:#2563eb;color:#fff;font-weight:700}</style>\n<div class="scrim">\n  <div class="dlg" role="dialog" aria-label="Search Command">\n    <strong style="font-size:14px">Search Catalog (Cmd+K)</strong>\n    <div class="acts"><button class="b1">Cancel</button><button class="b2">Open</button></div>\n  </div>\n</div>`,
          expectedOutput: 'Renders elevated dialog modal framed inside padded soft backdrop scrim.',
          lineByLine: [
            { line: '.scrim padding:12px + .dlg border-radius:14px', explanation: 'Models crisp `p-4` modal margins cleanly over blurred backdrop.' }
          ],
          exercise: {
            title: 'Elevated Dialog Confirmation Card',
            question: 'Build a centered `role="dialog"` panel inside a dimmed wrapper holding a clear title and right-aligned Cancel / Confirm actions.',
            requirements: ['Use padded outer scrim and crisp white dialog surface', 'Right-align action buttons cleanly'],
            starterCode: `<div style="background:#cbd5e1;padding:12px">\n  <div role="dialog">Confirm Action</div>\n</div>`,
            hint: 'Apply white surface, rounded corners, shadow, and `display:flex;justify-content:flex-end;gap:8px` on actions.',
            testCases: [{ input: 'modal', expectedOutput: 'Elevated confirmation dialog' }],
            solutionCode: `<style>.bg{background:#cbd5e1;padding:12px;border-radius:12px;font:13px system-ui}.md{background:#fff;padding:12px;border-radius:12px;box-shadow:0 12px 24px rgba(15,23,42,.15)}.rw{display:flex;justify-content:flex-end;gap:8px;margin-top:10px}</style>\n<div class="bg"><div class="md" role="dialog"><strong>Publish Lesson?</strong><div class="rw"><button style="padding:5px 10px">Cancel</button><button style="padding:5px 10px;background:#2563eb;color:#fff;border:0;border-radius:6px">Publish</button></div></div></div>`,
            solutionExplanation: 'Maintains readable hierarchy, outer margin clearance, and intuitive button alignment.'
          },
          mcqs: [
            { q: 'Official Tailwind prefix styling the dimmed blur behind a native HTML `<dialog>` element?', opts: ['`overlay:`', '`backdrop:` (e.g. `backdrop:bg-slate-900/50 backdrop:backdrop-blur-xs`)!', '`scrim:`', '`before:`'], ans: 1, exp: 'Targets native top-layer `::backdrop` pseudo-element cleanly.' },
            { q: 'Why add `max-h-[85dvh] overflow-y-auto` onto modal dialog boxes cleanly?', opts: ['Shrinks font', 'Prevents tall forms from overflowing cleanly off the bottom of short mobile screens where submit buttons become unreachable!', 'Adds border', 'Fast CSS'], ans: 1, exp: 'Keeps close and submit buttons scrollable & reachable everywhere.' },
            { q: 'Why add `pointer-events-none` on a fixed full-width Toast container wrapper and `pointer-events-auto` on individual toast cards?', opts: ['Hides toasts', 'Clicks outside the corner toast pass cleanly through the empty screen overlay instead of blocking buttons behind!', 'Adds animation', 'Fixes contrast'], ans: 1, exp: 'Classic UI overlay fix preventing invisible blocking wrappers!' },
            { q: 'Why add `p-4` on the outer modal centering overlay?', opts: ['Changes backdrop color', 'Ensures modal edges stay 16px inside 360px mobile screens cleanly instead of hugging edges!', 'Fixes z-index', 'Faster JS'], ans: 1, exp: 'Framing margin boosts polish drastically on small phones.' },
            { q: 'Wait—when opening a native `<dialog>` via `.showModal()`, do you need `z-50` or `fixed` on `<dialog>`?', opts: ['Yes `z-[9999]`', 'No—`.showModal()` puts `<dialog>` into the browser’s native Top Layer cleanly above all z-index stacks!', 'Only on Safari', 'Needs `inset-0` always'], ans: 1, exp: 'Just center cleanly with `m-auto`!' }
          ]
        },
        {
          id: 'tw-empty-skeleton-states',
          title: 'Skeleton Loaders, Empty States & Accessible Progress Bars',
          chapterTitle: 'Chapter 3: Production UI Layouts',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['Dimension-matched animate-pulse bars', 'Accessible progressbar markup', 'Centered empty states + primary CTA', 'Zero layout-jump swap'],
          shortSummary: 'Design calm skeleton placeholders (`animate-pulse`), honest progress bars (`w-[42%]`), and helpful empty-filter cards with one clear Reset CTA.',
          whyImportant: 'Raw blank white loading states look broken—matched skeletons + clear "No tracks match" empty cards transform perceived platform polish.',
          realWorldUse: 'Catalog search resets, dashboard loading skeletons, and track completion progress.',
          explanation: [
            'Match skeleton bar heights (`h-4 w-2/3 rounded bg-slate-200`) to real title/subtitle lines so swapped real cards produce zero vertical layout jump.',
            'Include clean empty-state icon + honest explanation + single primary recovery button ("Reset Filters") rather than terse `"0 items"` strings.'
          ],
          howItWorks: 'Setting smooth `transition-[width] duration-300` on inner `<div class="h-2 rounded-full bg-blue-600">` turns static bars into slick animated course progress indicators.',
          syntax: `<div class="h-2 w-full rounded-full bg-slate-200 overflow-hidden"><div class="h-full bg-blue-600 transition-[width] duration-300" style="width: 65%"></div></div>`,
          keyRules: ['Match skeleton geometry closely to actual final cards cleanly.', 'Pair visual progress bars with `role="progressbar" aria-valuenow="65" aria-valuemin="0" aria-valuemax="100"`.'],
          commonMistakes: ['Putting empty blank whitespace or giant spinning wheels on routine card loads.', 'Using fixed `animate-pulse` on critical error states instead of calm static surfaces.'],
          terminology: [
            { term: 'Zero-CLS Skeleton', definition: 'Placeholder whose exact height/spacing matches loaded card geometry so content swap causes no jump.' },
            { term: 'Recovery Empty State', definition: 'Helpful zero-result card explaining why list is empty plus a primary CTA (`Reset Filters`).' }
          ],
          code: `<style>.sk{padding:14px;border:1px solid #cbd5e1;border-radius:12px;font-family:system-ui}.bar{height:10px;border-radius:999px;background:#e2e8f0;margin-bottom:8px}.prg{height:8px;border-radius:999px;background:#e2e8f0;overflow:hidden}.fill{height:100%;width:68%;background:#2563eb;border-radius:999px}</style>\n<div class="sk">\n  <div class="bar" style="width:55%;background:#cbd5e1"></div>\n  <div class="bar" style="width:85%"></div>\n  <div style="font:700 12px system-ui;color:#1e40af;margin:10px 0 4px">Course Progress: 68%</div>\n  <div class="prg" role="progressbar" aria-valuenow="68" aria-valuemin="0" aria-valuemax="100"><div class="fill"></div></div>\n</div>`,
          expectedOutput: 'Renders skeleton text bars alongside crisp accessible 68% blue progress track.',
          lineByLine: [
            { line: 'role="progressbar" aria-valuenow="68"', explanation: 'Communicates visual fill percentage identically to assistive technology.' }
          ],
          exercise: {
            title: 'Track Progress & Skeleton Card',
            question: 'Render an accessible `role="progressbar"` bar at `50%` fill inside a rounded track container with visible `50% Complete` text.',
            requirements: ['Include `role="progressbar"` + `aria-valuenow="50"`', 'Show clean 50% visual blue bar fill'],
            starterCode: `<div>\n  <!-- Progress bar 50% -->\n</div>`,
            hint: 'Nest a `width:50%;height:100%;background:#2563eb` bar inside a light `#e2e8f0` track.',
            testCases: [{ input: 'prog', expectedOutput: '50% Progress bar card' }],
            solutionCode: `<style>.tr{height:10px;background:#e2e8f0;border-radius:999px;overflow:hidden}.fl{height:100%;width:50%;background:#2563eb}</style>\n<div style="font:700 13px system-ui;padding:10px;border:1px solid #cbd5e1;border-radius:10px"><div style="margin-bottom:6px">50% Complete</div><div class="tr" role="progressbar" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100"><div class="fl"></div></div></div>`,
            solutionExplanation: 'Pairs smooth percentage width fill cleanly with semantic ARIA progress metadata.'
          },
          mcqs: [
            { q: 'Why avoid animating `animate-pulse` when users turn on OS Reduced Motion?', opts: ['Too bright', 'Prefix `motion-safe:animate-pulse` (or `motion-reduce:animate-none`) respects sensitive users cleanly!', 'Breaks layout', 'Disables clicks'], ans: 1, exp: 'Small prefix keeps skeleton loaders universally comfortable.' },
            { q: 'ARIA attributes making a styled Tailwind `<div>` progress bar genuinely accessible?', opts: ['`role="status"` alone', '`role="progressbar"` + `aria-valuenow` + `aria-valuemin="0"` + `aria-valuemax="100"` (plus `aria-label`)!', '`tabindex="0"`', '`alt`'], ans: 1, exp: 'Provides exact numeric progress to screen readers.' },
            { q: 'How do you animate progress bar fills smoothly in Tailwind whenever `percent` state increments cleanly?', opts: ['`transition-all`', '`transition-[width] duration-300 ease-out`!', '`animate-spin`', '`animate-bounce`'], ans: 1, exp: 'Interpolates strictly the width change cleanly.' },
            { q: 'Why MUST skeleton placeholders use similar aspect/line heights (`h-5` + `h-4`) as real loaded cards?', opts: ['CSS requirement', 'Prevents jolting vertical layout shift (`CLS`) right when API data finishes hydrating!', 'Uses less RAM', 'Faster server'], ans: 1, exp: 'Keeps page elements anchored steadily across state swaps.' },
            { q: 'Best practice inside an empty catalog search filter card (`filtered.length === 0`)?', opts: ['Blank white div', 'Concise icon + `"No matching tracks"` message + clear `"Reset Filters"` action button!', 'Alert popup', 'Redirect home'], ans: 1, exp: 'Gives users immediate zero-friction recovery.' }
          ]
        },
        {
          id: 'tw-responsive-hero-pricing',
          title: 'Production Patterns: Hero Splits, Feature Grids & Pricing Tiers',
          chapterTitle: 'Chapter 3: Production UI Layouts',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Asymmetric hero grids lg:grid-cols-12', 'Highlighted Featured Tier scale/ring', 'Balanced CTA buttons + micro-stats', 'Consistent card heights via h-full flex-col'],
          shortSummary: 'Align uneven card descriptions evenly across pricing/feature rows using `h-full flex flex-col` + `mt-auto` bottom-pinned action buttons.',
          whyImportant: 'When Card A has a 3-line description and Card B has 1 line, action buttons sit at uneven heights unless pushed downward uniformly with `flex-1` / `mt-auto`!',
          realWorldUse: 'Course catalogs, SaaS pricing pages, and homepage hero grids.',
          explanation: [
            'Place `flex flex-col h-full` on grid cards and put `mt-auto` on card footer buttons so every CTA aligns cleanly on a horizontal baseline across columns!',
            'Balance hero splits cleanly via `grid lg:grid-cols-12 gap-8 items-center` (`lg:col-span-7` copy + `lg:col-span-5` live interactive editor).'
          ],
          howItWorks: '`mt-auto` inside a `flex-col` card consumes all leftover vertical space cleanly between body copy and bottom action row.',
          syntax: `<div class="grid md:grid-cols-2 gap-4"><article class="flex flex-col h-full p-5 rounded-2xl border"><p>Short</p><button class="mt-auto">Start</button></article></div>`,
          keyRules: ['Add `flex flex-col h-full` + `mt-auto` footer on uniform card grids.', 'Use `lg:grid-cols-12` asymmetrically (`col-span-7` / `col-span-5`) for polished editorial hero splits.'],
          commonMistakes: ['Hardcoding fixed `h-64` on grid cards overflows cleanly when multi-language copy wraps onto extra lines!'],
          terminology: [
            { term: 'mt-auto Flex Pinning', definition: 'Pushes card CTA buttons cleanly down to the bottom edge across uneven text lengths.' },
            { term: 'Asymmetric Grid Split', definition: '12-column grid proportions (`7 + 5`) balancing readable hero copy beside visual previews.' }
          ],
          code: `<style>.prgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px;font-family:system-ui}.pcard{display:flex;flex-direction:column;padding:12px;border:1px solid #cbd5e1;border-radius:12px;background:#fff}.cta{margin-top:auto;padding:7px;border-radius:8px;background:#2563eb;color:#fff;text-align:center;font-weight:700;font-size:12px}</style>\n<div class="prgrid">\n  <div class="pcard"><strong>Starter</strong><p style="font-size:12px;color:#475569;margin:4px 0 10px">Short desc.</p><div class="cta">Start</div></div>\n  <div class="pcard" style="border:2px solid #2563eb"><strong>Pro Track</strong><p style="font-size:12px;color:#475569;margin:4px 0 10px">Multi-line full syllabus plus 3 projects & quiz prep.</p><div class="cta">Continue</div></div>\n</div>`,
          expectedOutput: 'Renders two side-by-side cards with evenly bottom-aligned CTA buttons despite unequal text height.',
          lineByLine: [
            { line: 'display:flex;flex-direction:column + margin-top:auto', explanation: 'Pins both Start and Continue CTAs straight across the exact same bottom row.' }
          ],
          exercise: {
            title: 'Bottom-Aligned Equal-Height Cards',
            question: 'Create 2 side-by-side flex-col cards in a grid with different paragraph lengths whose bottom `<button>`s align horizontally via `margin-top: auto`.',
            requirements: ['Use `display: grid` + `flex-direction: column` per card', 'Pin footer buttons uniformly with `margin-top: auto`'],
            starterCode: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">\n  <div><p>Line 1</p><button>Go</button></div>\n  <div><p>Line 1 wrapping longer copy</p><button>Go</button></div>\n</div>`,
            hint: 'Give each card `display:flex;flex-direction:column` and each button `margin-top:auto`.',
            testCases: [{ input: 'align', expectedOutput: 'Uniform bottom CTA alignment' }],
            solutionCode: `<style>.g{display:grid;grid-template-columns:1fr 1fr;gap:8px;font:12px system-ui}.c{display:flex;flex-direction:column;padding:10px;border:1px solid #cbd5e1;border-radius:10px}.b{margin-top:auto;padding:6px;background:#2563eb;color:#fff;border:0;border-radius:6px}</style>\n<div class="g"><div class="c"><p>Short line</p><button class="b">Go</button></div><div class="c"><p>Much longer descriptive summary spanning lines</p><button class="b">Go</button></div></div>`,
            solutionExplanation: 'Solves uneven card footer stagger cleanly without fragile fixed pixel heights.'
          },
          mcqs: [
            { q: 'Cleanest Tailwind fix when Card #1’s "Start" button floats higher than Card #2’s "Start" button because Card #2 has 2 extra lines of description?', opts: ['Set `h-48` fixed everywhere', 'Put `flex flex-col h-full` on cards cleanly and `mt-auto` on the button/footer container!', 'Truncate Card 2', 'Use table rows'], ans: 1, exp: 'Expands cleanly for longer copy without ever clipping text!' },
            { q: 'Why put `items-stretch` (default) on a CSS Grid row paired with `h-full` on child card components?', opts: ['Adds margins', 'Forces every card inside each grid row to stretch to the tallest sibling’s height so `mt-auto` aligns evenly!', 'Shrinks cards', 'Hides borders'], ans: 1, exp: 'Ensures equal card card frames even with uneven copy.' },
            { q: 'Highlight technique making a Featured card pop cleanly without noisy neon rainbow gradients?', opts: ['Flashing border', 'Subtle `ring-2 ring-blue-600 shadow-md` paired with a clean top `"Popular"` pill!', 'Tiny text', 'Dark black box'], ans: 1, exp: 'Tasteful emphasis fitting CodePulse’s crisp light/blue aesthetic.' },
            { q: 'How does `lg:grid-cols-12` help build balanced Hero sections?', opts: ['Forces 12 boxes', 'Lets copy take `lg:col-span-7` and interactive editor take `lg:col-span-5` on asymmetric grids cleanly!', 'Only works for tables', 'Stops wrap'], ans: 1, exp: 'Classic editorial 7/5 or 6/6 landing balance.' },
            { q: 'Rule when wrapping hero numbers/stats (`68`, `100%`) beside badges?', opts: ['`italic`', 'Set `tabular-nums tracking-tight font-extrabold` cleanly for razor-sharp SaaS typography!', '`underline`', '`lowercase`'], ans: 1, exp: 'Tight negative tracking on heavy display numerals elevates typography polish instantly.' }
          ]
        },
        {
          id: 'tw-print-rtl-logical',
          title: 'Logical CSS Properties (`ms-`, `pe-`), Print Styles & Scroll Snapping',
          chapterTitle: 'Chapter 3: Production UI Layouts',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Logical padding ps-4 / me-2', 'snap-x snap-mandatory carousels', 'print:hidden nav cleanup', 'scroll-mt-20 anchor offset'],
          shortSummary: 'Write globally ready RTL-safe spacing with logical Tailwind utilities (`ms-auto`, `ps-4`), fix fixed-header anchor jumps with `scroll-mt-20`, and build smooth `snap-x` mobile carousels.',
          whyImportant: 'Clicking a `#quiz` anchor link underneath a sticky 64px navbar hides the heading behind the header unless `scroll-mt-20` offsets it automatically!',
          realWorldUse: 'Docs table-of-contents anchors, certificate `print:` styles, and horizontal mobile category strips.',
          explanation: [
            'Replace directional `ml-2`/`pr-4` with logical `ms-2` (`margin-inline-start`) and `pe-4` (`padding-inline-end`) so Arabic/Hebrew RTL flips automatically without duplicate overrides!',
            'Add `scroll-mt-24` onto anchored section headings (`<h2 id="...">`) so sticky headers never cover linked titles.'
          ],
          howItWorks: 'Horizontal `flex overflow-x-auto snap-x snap-mandatory gap-3` tracks snap neatly card-by-card on mobile touch swipes with zero JavaScript carousel libraries.',
          syntax: `<h2 id="syllabus" class="scroll-mt-24">Syllabus</h2>\n<button class="ms-auto print:hidden">Copy Link</button>`,
          keyRules: ['Add `scroll-mt-20` on section headings targeted by `#anchor` links beneath sticky headers.', 'Use logical `ms-`/`ps-`/`text-start` over `ml-`/`pl-`/`text-left` in modern apps.'],
          commonMistakes: ['Writing `pl-10` for left icons breaks RTL layouts when flipped.', 'Forgetting `print:hidden` leaves useless hamburger nav menus cluttering printed certificates!'],
          terminology: [
            { term: 'scroll-mt-*', definition: 'Scroll margin top reserving vertical clearance so anchored targets clear fixed/sticky headers.' },
            { term: 'Logical Spacing (ms-/ps-)', definition: 'Inline-start/end utilities adapting spacing cleanly between LTR and RTL scripts.' }
          ],
          code: `<style>.strip{display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px;font-family:system-ui}.chip{flex-shrink:0;scroll-snap-align:start;padding:7px 14px;border-radius:999px;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-weight:700;font-size:12px}</style>\n<div class="strip">\n  <span class="chip">All 68</span><span class="chip">Web</span><span class="chip">DSA</span><span class="chip">Mobile</span>\n</div>`,
          expectedOutput: 'Renders horizontal touch-snapping category pill strip cleanly inside phone viewport.',
          lineByLine: [
            { line: 'scroll-snap-type:x mandatory + scroll-snap-align:start', explanation: 'Models `snap-x snap-mandatory` mobile category chip swipe behavior.' }
          ],
          exercise: {
            title: 'CSS Scroll-Snap Category Strip',
            question: 'Create a horizontal `flex` row of 3 pill chips using `overflow-x: auto` and `scroll-snap-type: x mandatory` (`flex-shrink: 0` on each chip).',
            requirements: ['Use `overflow-x: auto` and `scroll-snap-type: x mandatory`', 'Prevent chip squishing with `flex-shrink: 0`'],
            starterCode: `<div style="display:flex;gap:6px">\n  <span>HTML</span><span>CSS</span><span>JS</span>\n</div>`,
            hint: 'Put `overflow-x:auto;scroll-snap-type:x mandatory` on wrapper and `flex-shrink:0;scroll-snap-align:start` on pills.',
            testCases: [{ input: 'snap', expectedOutput: 'Horizontal snap chip rail' }],
            solutionCode: `<style>.rail{display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;font:700 12px system-ui}.it{flex-shrink:0;scroll-snap-align:start;padding:6px 12px;border-radius:999px;background:#f1f5f9;border:1px solid #cbd5e1}</style>\n<div class="rail"><span class="it">HTML</span><span class="it">CSS</span><span class="it">React</span></div>`,
            solutionExplanation: 'Creates smooth native-feel touch swipe carousels with zero external carousel JS.'
          },
          mcqs: [
            { q: 'Which single Tailwind class stops sticky navbars from covering `<h2 id="quiz">` when users click `#quiz` links?', opts: ['`mt-20`', '`scroll-mt-20` (`scroll-margin-top`)!', '`pt-20`', '`sticky`'], ans: 1, exp: 'Adds breathing room strictly when browser scrolls to anchor targets—leaving normal layout flow unchanged!' },
            { q: 'Logical Tailwind replacement for `ml-3` and `pl-8` that flips smoothly in Arabic/Hebrew RTL layouts?', opts: ['`mx-3`', '`ms-3` (`margin-inline-start`) and `ps-8` (`padding-inline-start`)!', '`mr-3`', '`gap-3`'], ans: 1, exp: 'Logical inline properties adapt text/padding sides automatically.' },
            { q: 'Utility hiding navbars, sidebars, and Edit buttons automatically when printing a CodePulse Certificate to PDF?', opts: ['`hidden`', '`print:hidden`!', '`opacity-0`', '`screen-only`'], ans: 1, exp: 'Makes crisp clean PDF prints directly from browser Print!' },
            { q: 'Two utilities creating a zero-JS smooth swiping mobile card carousel?', opts: ['`flex-wrap`', '`overflow-x-auto snap-x snap-mandatory` on container + `snap-start shrink-0` on cards!', '`animate-slide`', '`overflow-hidden`'], ans: 1, exp: 'Native hardware-accelerated touch physics everywhere.' },
            { q: 'Tailwind `text-wrap` utility ensuring 2-word hero headlines never leave a lonely orphan word on line 2?', opts: ['`truncate`', '`text-balance`!', '`whitespace-nowrap`', '`break-words`'], ans: 1, exp: 'Balances multi-line headline word widths automatically (`text-wrap: balance`).' }
          ]
        }
      ]
    },
    {
      id: 'tw-m4-engineering-systems',
      title: 'Module 4: Engineering Systems, Multi-Brand Tokens, Accessibility & Testing',
      description: 'Master multi-theme token swaps, visual contrast audits, migration from custom CSS, RTL engineering, animation tuning, and strict Tailwind code reviews.',
      topics: [
        {
          id: 'tw-design-token-architecture',
          title: 'Semantic vs Primitive Token Layering (`--bg-surface`, `--accent-primary`)',
          chapterTitle: 'Chapter 4: Design Systems & Audits',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['Primitive palette vs Semantic role tokens', 'Swapping dark/brand themes in 1 layer', 'Never hardcode bg-white dark:bg-slate-900 100x', 'Unified design language'],
          shortSummary: 'Map Tailwind color primitives cleanly onto semantic role tokens (`bg-surface`, `text-muted`, `border-subtle`) so dark mode and brand themes flip in one CSS block rather than 500 `dark:` prefixes.',
          whyImportant: 'Repeating `bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800` on every single card across 80 files duplicates theme choices and causes visual drift.',
          realWorldUse: 'Multi-theme SaaS apps, white-label UI kits, and unified CodePulse light/dark surfaces.',
          explanation: [
            'Define raw color scales cleanly once, then declare semantic `@theme` / CSS variable aliases (`--color-surface: #ffffff`, overridden inside `.dark { --color-surface: #0f172a; }`).',
            'Components simply use `bg-surface text-ink border-subtle`—automatically respecting light and dark mode everywhere!'
          ],
          howItWorks: 'Layered semantic tokens separate "what a color IS (`blue-600`)" from "what UI role it plays (`accent-primary`, `danger-fg`)".',
          syntax: `/* .dark { --color-surface: #0f172a; --color-ink: #f8fafc; } */\n<div class="bg-surface text-ink border border-subtle">...</div>`,
          keyRules: ['Name tokens by semantic UI role (`surface`, `ink`, `accent`), not raw hues (`dark-blue`).', 'Override semantic tokens inside `.dark`, keeping JSX clutter minimal.'],
          commonMistakes: ['Naming a semantic token `--color-white` and flipping it to black in dark mode (confusing!).', 'Repeating long 6-class `dark:` chains on identical card surfaces everywhere.'],
          terminology: [
            { term: 'Semantic Role Token', definition: 'Design token named after component function (`bg-surface`, `text-muted`) switching values cleanly per theme.' },
            { term: 'Two-Tier Token Architecture', definition: 'Layer 1 primitive palette + Layer 2 semantic role aliases consumed directly by UI components.' }
          ],
          code: `<style>:root{--surface:#ffffff;--ink:#0f172a;--muted:#475569;--bdr:#cbd5e1}.sem{background:var(--surface);color:var(--ink);border:1px solid var(--bdr);border-radius:12px;padding:12px;font-family:system-ui}.sem p{margin:4px 0 0;color:var(--muted);font-size:12px}</style>\n<div class="sem"><strong>Semantic Token Card</strong><p>Switch :root vs .dark without editing JSX classes.</p></div>`,
          expectedOutput: 'Renders semantic surface/ink/muted card styled purely from role variables.',
          lineByLine: [
            { line: '--surface / --ink / --muted', explanation: 'Decouples components cleanly from explicit light/dark hex choices.' }
          ],
          exercise: {
            title: 'Semantic Role Variable Card',
            question: 'Create a card styled exclusively with 3 semantic CSS variables (`--surf`, `--ink`, `--accent`) on `:root`.',
            requirements: ['Declare `--surf`, `--ink`, `--accent` on `:root`', 'Render crisp badge or button using `var(--accent)`'],
            starterCode: `<style>\n  /* :root semantic tokens */\n</style>\n<div class="box">Semantic Card</div>`,
            hint: 'Set `--surf:#f8fafc;--ink:#0f172a;--accent:#2563eb` cleanly.',
            testCases: [{ input: 'tokens', expectedOutput: 'Semantic token card' }],
            solutionCode: `<style>:root{--surf:#f8fafc;--ink:#0f172a;--accent:#2563eb}.box{background:var(--surf);color:var(--ink);padding:12px;border:1px solid #cbd5e1;border-radius:10px;font:13px system-ui}.pill{display:inline-block;margin-top:6px;background:var(--accent);color:#fff;padding:3px 9px;border-radius:999px;font-weight:700}</style>\n<div class="box"><div>Theme Surface</div><span class="pill">Semantic Accent</span></div>`,
            solutionExplanation: 'Centralizes color roles cleanly so theme flips require zero JSX changes.'
          },
          mcqs: [
            { q: 'Why does naming a semantic variable `--color-white: #0f172a;` inside `.dark` confuse engineers vs `--color-surface`?', opts: ['CSS error', 'Role names (`surface`, `ink`, `border-subtle`) remain truthful across ALL light/dark/high-contrast themes!', 'Slower Tailwind', 'Stops `@theme`'], ans: 1, exp: 'Separate visual role names cleanly from raw color names.' },
            { q: 'Architectural benefit of semantic tokens like `bg-surface text-ink` over repeating `bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-50` 200 times?', opts: ['Zero benefits', 'Keeps HTML concise and lets you re-tune dark surface lightness globally from ONE CSS file!', 'Skips Vite', 'Disables responsive'], ans: 1, exp: 'Single-source theme maintenance at scale.' },
            { q: 'In Tailwind v4 `@theme inline`, why add `inline` when wrapping runtime CSS variables (`--color-bg: var(--surface)`)?', opts: ['Required for JS', 'Tells Tailwind `@theme` how to resolve/reference runtime CSS theme switches without flattening static hexes unexpectedly!', 'Adds animation', 'Skips scan'], ans: 1, exp: 'Cleanly bridges `@theme` utility generation with runtime `.dark` CSS var overrides.' },
            { q: 'What ratio of semantic surfaces vs accents keeps enterprise SaaS dashboards looking calm and trustworthy?', opts: ['80% bright gradients', '~90% neutral surfaces/borders + ~10% deliberate crisp primary blue accents & status pills!', 'Rainbow borders', 'Pure `#000` black only'], ans: 1, exp: 'Restraint makes real CTAs and PASS/FAIL states pop unmistakably.' },
            { q: 'How do you enforce semantic token usage cleanly across PRs?', opts: ['Ignore code review', 'ESLint/stylelint rules or custom `no-arbitrary-hex` check paired with documented UI tokens!', 'Manual screenshots', 'Rename files'], ans: 1, exp: 'Prevents rogue hex color drift cleanly.' }
          ]
        },
        {
          id: 'tw-accessibility-contrast-check',
          title: 'Accessible Contrast, Focus Offset, `forced-colors` & Zoom Reflow',
          chapterTitle: 'Chapter 4: Design Systems & Audits',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['WCAG text contrast pairs in Tailwind', 'focus-visible:outline-2 contrast', 'forced-colors:outline Windows HC mode', 'Zoom reflow without overflow'],
          shortSummary: 'Audit Tailwind color pairings cleanly for 4.5:1 text contrast, preserve borders in Windows High Contrast (`forced-colors:`), and keep interactive buttons tactile.',
          whyImportant: '`text-slate-400` on `bg-white` fails WCAG 4.5:1 contrast (~2.5:1!)—bumping secondary captions cleanly to `text-slate-600` fixes readability instantaneously!',
          realWorldUse: 'Accessible card subtitles, focus halos on dark/blue buttons, and OS high-contrast mode.',
          explanation: [
            'Check Tailwind gray pairings rigorously: use `text-slate-600` (`~5.7:1`) or `text-slate-700` on white for body/metadata text—never `text-slate-400` (`~2.5:1`) for readable text!',
            'In Windows High Contrast / `forced-colors`, solid shadows and faint backgrounds disappear—keeping subtle borders (`border border-transparent forced-colors:border-[ButtonText]`) keeps buttons visible cleanly.'
          ],
          howItWorks: 'Using `focus-visible:ring-offset-2` creates a crisp 2px halo gap separating blue rings cleanly from blue buttons (`bg-blue-600`).',
          syntax: `<button class="bg-blue-600 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">Run</button>`,
          keyRules: ['Use `slate-600+` on white (and `slate-300+` on `slate-900`) for readable small text.', 'Add `outline-offset-2` so blue focus outlines stand clearly apart from blue button fills.'],
          commonMistakes: ['Putting `text-gray-400` small `11px` captions everywhere fails WCAG contrast cleanly!', 'Setting dark blue `focus:ring-blue-600` without `offset-2` directly onto a solid `bg-blue-600` button (the ring becomes invisible!).'],
          terminology: [
            { term: 'outline-offset-2', definition: 'Draws focus ring 2px outside button edges so focus states stay unmistakable on matching-color CTAs.' },
            { term: 'text-slate-600 Floor', definition: 'Minimum safe Tailwind gray shade cleanly passing WCAG 4.5:1 contrast over `#ffffff` white.' }
          ],
          code: `<style>.a11y{padding:12px;border:1px solid #cbd5e1;border-radius:12px;font-family:system-ui;background:#fff}.good{color:#475569;font-size:12px;margin-bottom:8px}.btn{padding:7px 14px;border-radius:8px;border:0;background:#2563eb;color:#fff;font-weight:700;outline:2px solid #2563eb;outline-offset:2px}</style>\n<div class="a11y">\n  <div class="good">slate-600 (#475569) passes 7:1 contrast cleanly!</div>\n  <button class="btn">Offset Focus Halo</button>\n</div>`,
          expectedOutput: 'Renders contrast-safe caption paired with crisp 2px offset focus outline around blue CTA.',
          lineByLine: [
            { line: 'color:#475569', explanation: 'Matches Tailwind `text-slate-600` exceeding WCAG 4.5:1 small-text contrast cleanly.' },
            { line: 'outline:2px solid #2563eb;outline-offset:2px', explanation: 'Creates distinct visible gap around solid primary button.' }
          ],
          exercise: {
            title: 'Contrast-Safe Secondary Text & Halo Button',
            question: 'Create a card with accessible secondary copy (`#475569` on `#ffffff`) and a blue button with an explicit `2px` separated focus outline.',
            requirements: ['Use high-contrast `#475569` secondary ink on `#ffffff`', 'Include separated `outline-offset: 2px` focus border'],
            starterCode: `<div>\n  <p>Accessible subtext</p>\n  <button type="button">Submit</button>\n</div>`,
            hint: 'Set `color:#475569` on `<p>` and `outline:2px solid #1d4ed8;outline-offset:2px` on `<button>`.',
            testCases: [{ input: 'contrast', expectedOutput: 'High contrast card and button' }],
            solutionCode: `<style>.c{background:#fff;padding:12px;border:1px solid #cbd5e1;border-radius:10px;font:13px system-ui}.p{margin:0 0 8px;color:#475569}.b{background:#2563eb;color:#fff;border:0;padding:7px 12px;border-radius:8px;outline:2px solid #2563eb;outline-offset:2px;font-weight:700}</style>\n<div class="c"><p class="p">High-contrast caption</p><button class="b" type="button">Verified Focus</button></div>`,
            solutionExplanation: 'Solves faint gray text contrast bugs and invisible same-color focus rings.'
          },
          mcqs: [
            { q: 'Why does `<p class="text-xs text-slate-400">` on white `bg-white` fail accessibility contrast audits?', opts: ['Font too bold', '`slate-400` on white sits near `2.5:1`, far below WCAG AA’s `4.5:1` requirement—upgrade to `text-slate-600` (`7:1`)!', 'CSS ignores `xs`', 'Needs `italic`'], ans: 1, exp: 'Keep `slate-400` strictly for purely decorative icons or dark backgrounds!' },
            { q: 'Why add `focus-visible:outline-offset-2` onto a solid `bg-blue-600` primary CTA using a blue focus outline?', opts: ['Shrinks button', 'Separates the focus ring cleanly by 2px so users clearly see focus even when ring and fill share hues!', 'Adds animation', 'Skips hover'], ans: 1, exp: 'Or use `ring-offset-white` (`ring-offset-slate-900` in dark mode).' },
            { q: 'Which Tailwind variant protects borderless ghostly buttons cleanly inside Windows Forced Colors (High Contrast) mode?', opts: ['`dark:`', '`forced-colors:border forced-colors:border-[ButtonText]`!', '`print:`', '`contrast-more:`'], ans: 1, exp: 'Makes transparent-border ghost buttons clearly bounded.' },
            { q: 'Minimum interactive tap target sizing classes ensuring comfortable mobile clicks cleanly (`WCAG 2.5.8`)?', opts: ['`size-4`', '`min-h-11 min-w-11` (`44px x 44px` ideal; `size-6` `24px` minimum)!', '`p-0.5`', '`text-xs`'], ans: 1, exp: 'Prevents fat-finger mis-taps on small icon buttons.' },
            { q: 'Why avoid `user-select-none` (`select-none`) on body text and error panels cleanly?', opts: ['Slows CSS', 'Prevents users from highlighting error logs, code snippets, or emails to copy!', 'Breaks Tab key', 'Hides buttons'], ans: 1, exp: 'Reserve `select-none` strictly for interactive drag handles or UI tabs.' }
          ]
        },
        {
          id: 'tw-interactive-states-patterns',
          title: 'Complex State Variants (`aria-*`, `data-*`, Nested Groups & Accordion)',
          chapterTitle: 'Chapter 4: Design Systems & Audits',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Single-source data-state=open:', 'Named nested group/item patterns', 'Native <details> open: styling', 'Zero redundant CSS class toggles'],
          shortSummary: 'Drive CSS animations and state transitions cleanly straight from semantic `aria-expanded` or `data-state="open"` attributes plus named nested `group/card` scopes.',
          whyImportant: 'Maintaining BOTH `aria-expanded="true"` AND a separate `"bg-blue-50 active"` class manually drifts out of sync—`aria-expanded:bg-blue-50` binds them cleanly from one source!',
          realWorldUse: 'Nested menu rows (`group/nav` vs `group/item`), Radix `data-[state=open]:`, and accordions.',
          explanation: [
            'Use Tailwind `data-[state=open]:animate-in` and `aria-expanded:bg-slate-100` so accessibility attributes directly control styling.',
            'When nesting a clickable `<Card class="group/card">` holding an inner hover button `<Button class="group/btn">`, name groups explicitly (`group-hover/card:underline` vs `group-hover/btn:translate-x-0.5`) so hover effects never collide!'
          ],
          howItWorks: 'Named groups compile scoped `.group\\/card:hover .group-hover\\/card\\:underline` selectors isolating outer cards cleanly from inner buttons.',
          syntax: `<a class="group/card"><span class="group-hover/card:text-blue-600">Title</span><button class="group/btn"><i class="group-hover/btn:translate-x-1" /></button></a>`,
          keyRules: ['Name nested `group/<name>` wrappers explicitly whenever groups nest inside groups.', 'Style accordion/tab active states directly via `aria-selected:` or `aria-expanded:`.'],
          commonMistakes: ['Nesting two unnamed `.group` parents causes inner `group-hover:` elements to respond to the wrong wrapper!', 'Adding custom `.is-open` CSS flags alongside `aria-expanded="true"` cleanly replaced by `aria-expanded:`.'],
          terminology: [
            { term: 'Named Group (group/name)', definition: 'Scoped Tailwind `group` identifier allowing clean multi-level nested hover/focus interactions.' },
            { term: 'aria-* Variant', definition: 'First-class variant (`aria-selected:font-bold`) uniting accessibility state and visual styling.' }
          ],
          code: `<style>.acc{border:1px solid #cbd5e1;border-radius:10px;padding:10px;font-family:system-ui}.acc summary{font-weight:700;cursor:pointer;color:#0f172a}.acc[open]{background:#eff6ff;border-color:#93c5fd}.acc p{margin:6px 0 0;font-size:12px;color:#334155}</style>\n<details class="acc open:bg-blue-50" open>\n  <summary>How does open: work?</summary>\n  <p>Native &lt;details open&gt; drives blue border + tint purely via CSS!</p>\n</details>`,
          expectedOutput: 'Renders natively expanded details accordion highlighted cleanly via `open:` state.',
          lineByLine: [
            { line: '.acc[open]', explanation: 'Mirrors Tailwind `open:bg-blue-50` coloring expanded disclosures cleanly without React state!' }
          ],
          exercise: {
            title: 'Zero-JS Native Accordion Card',
            question: 'Create an initially `open` `<details>` disclosure styled with border/radius and contrasting expanded header + body copy.',
            requirements: ['Use native semantic `<details open>` + `<summary>`', 'Style `[open]` accent cleanly via CSS'],
            starterCode: `<details open>\n  <summary>Question</summary>\n  <p>Answer</p>\n</details>`,
            hint: 'Add `details[open]` background `#eff6ff` and clean border.',
            testCases: [{ input: 'accordion', expectedOutput: 'Expanded native details card' }],
            solutionCode: `<style>.dt{border:1px solid #cbd5e1;border-radius:10px;padding:10px;font:13px system-ui}.dt[open]{background:#eff6ff;border-color:#2563eb}.dt summary{font-weight:700;cursor:pointer}</style>\n<details class="dt" open><summary>Zero-JS Accordion</summary><p style="margin:6px 0 0;color:#334155">Driven cleanly by HTML open state.</p></details>`,
            solutionExplanation: 'Combines keyboard/screen-reader native disclosure parity cleanly with Tailwind `open:` variants.'
          },
          mcqs: [
            { q: 'Why name nested interactive Tailwind groups (`group/row` + `group/btn`)?', opts: ['Faster CSS', 'Keeps inner `group-hover/btn:` styles cleanly independent from outer `group-hover/row:` hover triggers!', 'Shortens HTML', 'Stops Tab key'], ans: 1, exp: 'Prevents outer card hover from firing inner icon animations unintentionally!' },
            { q: 'Advantage of `<button aria-selected="true" class="aria-selected:bg-blue-600 aria-selected:text-white">`?', opts: ['Skips HTML', 'Guarantees visual active state AND accessible ARIA state stay cleanly synchronized from ONE attribute!', 'Runs SSR only', 'Creates JS vars'], ans: 1, exp: 'Impossible for styling and assistive state to drift.' },
            { q: 'Tailwind syntax for styling Radix/UI primitives setting `data-state="open"`?', opts: ['`state-open:`', '`data-[state=open]:opacity-100` (or `data-open:` shorthand in v4 when simple)!', '`attr-open:`', '`aria-data:`'], ans: 1, exp: 'Bracket attribute matching supports exact equality smoothly.' },
            { q: 'Why does `<details class="group"> ... <svg class="group-open:rotate-90">` work cleanly with zero React `useState`?', opts: ['Uses MutationObserver', 'Native HTML `<details>` automatically toggles the DOM `open` attribute cleanly on click/Enter/Space!', 'Needs PostCSS', 'Disabled on Safari'], ans: 1, exp: 'Progressive enhancement at its finest.' },
            { q: 'What helper CSS rule turns nested `aria-disabled="true"` controls visually subdued reliably?', opts: ['`disabled:` alone (works ONLY on real HTML `disabled` attr!)', '`aria-disabled:opacity-50 aria-disabled:pointer-events-none`!', '`read-only:`', '`hidden:`'], ans: 1, exp: 'Crucial difference between `disabled` vs `aria-disabled` focusable buttons!' }
          ]
        },
        {
          id: 'tw-migration-custom-css',
          title: 'Migrating Legacy CSS/Bootstrap to Tailwind Coexistently (Preflight / Prefix)',
          chapterTitle: 'Chapter 4: Design Systems & Audits',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Incremental feature-by-feature adoption', 'v4 prefix(tw) collision safety', 'Disabling Preflight safely if needed', 'Zero big-bang CSS rewrites'],
          shortSummary: 'Adopt Tailwind cleanly inside legacy Bootstrap/SCSS apps without blowing up existing pages by scoping prefixes (`@import "tailwindcss" prefix(tw);`) during transition.',
          whyImportant: 'Turning raw Tailwind Preflight on inside an existing Bootstrap or Material legacy app resets `h1`, `img`, and `.btn` margins unexpectedly everywhere!',
          realWorldUse: 'Incremental codebase modernization, Chrome extensions, and embedded third-party widgets.',
          explanation: [
            'During mixed legacy coexistence, use Tailwind v4 prefixing (`@import "tailwindcss" prefix(tw);` generating `tw:flex tw:p-4`) or omit global preflight (`@import "tailwindcss/utilities";`) until legacy stylesheets retire cleanly.',
            'Migrate component by component while deleting legacy SCSS partials permanently as each module finishes.'
          ],
          howItWorks: 'Prefix isolation cleanly avoids `.container`, `.hidden`, or `.card` class collisions between Tailwind and Bootstrap 5 / legacy CSS!',
          syntax: `/* Tailwind v4 collision-free legacy migration mode: */\n@import "tailwindcss" prefix(tw); /* -> use tw:p-4, tw:flex, md:tw:grid */`,
          keyRules: ['Avoid importing BOTH conflicting `.container` utilities cleanly without prefixing or `@layer` ordering during transitions.', 'Test critical existing pages immediately after enabling Tailwind Preflight.'],
          commonMistakes: ['Installing full Tailwind straight over Bootstrap 5 without noticing `.collapse` / `.container` / Preflight resets colliding!', 'Keeping two full CSS frameworks permanently instead of retiring legacy CSS cleanly module by module.'],
          terminology: [
            { term: 'prefix(tw)', definition: 'Tailwind v4 CSS import modifier scoping all utilities (`tw:p-4`) to prevent legacy class collisions.' },
            { term: 'Layer Coexistence', definition: 'Wrapping legacy CSS cleanly inside `@layer` or isolating Preflight during incremental migrations.' }
          ],
          code: `<style>.mig{padding:12px;border:1px solid #cbd5e1;border-radius:10px;font:13px/1.5 system-ui}.badge{display:inline-block;background:#eff6ff;color:#1d4ed8;padding:2px 8px;border-radius:999px;font:700 11px monospace}</style>\n<div class="mig">\n  <strong>Legacy Coexistence Mode</strong><br/>\n  <span class="badge">tw:flex tw:p-4</span> avoids colliding with legacy <code>.container</code>!\n</div>`,
          expectedOutput: 'Renders migration card documenting collision-safe `tw:` prefixed utilities.',
          lineByLine: [
            { line: 'tw:flex tw:p-4', explanation: 'Prevents collision with legacy CSS `.container` / `.visible` rules.' }
          ],
          exercise: {
            title: 'Prefixed Utility Migration Card',
            question: 'Display a neat migration status box with a highlighted code pill showing `prefix(tw)` safety notes.',
            requirements: ['Include readable heading and monospace token badge', 'Preserve high contrast'],
            starterCode: `<div>\n  <span>Migration Safe</span>\n</div>`,
            hint: 'Wrap heading and `<code>tw:flex</code>` monospace pill inside bordered box.',
            testCases: [{ input: 'mig', expectedOutput: 'Prefixed migration card' }],
            solutionCode: `<style>.bx{padding:10px;border:1px solid #cbd5e1;border-radius:10px;font:13px system-ui}.cd{background:#eff6ff;color:#1d4ed8;padding:2px 7px;border-radius:6px;font-family:monospace;font-weight:700}</style>\n<div class="bx"><strong>Safe Migration:</strong> <code class="cd">prefix(tw)</code> stops clashes.</div>`,
            solutionExplanation: 'Demonstrates safe coexistence cleanly during multi-sprint CSS upgrades.'
          },
          mcqs: [
            { q: 'Cleanest way in Tailwind v4 to add Tailwind utilities to a legacy Bootstrap app WITHOUT `.container` or `.hidden` class collisions?', opts: ['Rename Bootstrap source', '`@import "tailwindcss" prefix(tw);` yielding `tw:flex`, `md:tw:grid`!', 'Inline style tags', 'Disable CSS grid'], ans: 1, exp: 'Namespaces Tailwind utilities cleanly during gradual migration.' },
            { q: 'What breaks suddenly across un-migrated legacy pages if you turn global Tailwind Preflight on carelessly?', opts: ['JS stops running', 'Unstyled legacy `<h1>`, `<h2>`, `<ul>`, and `<img>` elements lose default browser margins and turn inline/reset!', 'Router breaks', 'Cookies clear'], ans: 1, exp: 'Test un-migrated routes cleanly or import only utilities initially.' },
            { q: 'Why do Tailwind utilities lose if imported BEFORE un-layered legacy `styles.css` containing `button { background: gray; }`?', opts: ['No reason', 'By CSS Cascade Layers, un-layered rules override `@layer utilities`! Wrap legacy stylesheets inside `@layer components` or import cleanly first!', 'CSS bug', 'Fonts block it'], ans: 1, exp: 'Tailwind v4 lives cleanly inside `@layer utilities` (`@layer theme, base, components, utilities;`).' },
            { q: 'When embedding a React/Tailwind widget inside a third-party customer site (e.g. Intercom-like chat bubble), key CSS safety rule?', opts: ['No CSS needed', 'Mount inside Shadow DOM (or prefix cleanly) so your utilities and host site CSS never interfere!', 'Reset `body` globally', 'Use `!important` everywhere'], ans: 1, exp: 'Encapsulation prevents host-page contamination cleanly.' },
            { q: 'Final step once every component in a repository finishes migrating from legacy SCSS to Tailwind?', opts: ['Leave old SCSS forever', 'Delete orphaned legacy stylesheets cleanly, remove prefixing, and re-enable unified Tailwind base!', 'Copy CSS back', 'Ignore audit'], ans: 1, exp: 'Eliminates dead legacy weight cleanly.' }
          ]
        },
        {
          id: 'tw-responsive-typography-grid-audit',
          title: 'Tailwind Production Checklist & Anti-Pattern Audit',
          chapterTitle: 'Chapter 4: Design Systems & Audits',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Static strings only check', '360px mobile stack audit', 'focus-visible ring check', 'cn() override & contrast check'],
          shortSummary: 'Audit every Tailwind screen across the 5 pillars: static class scanning, unprefixed mobile-first classes, WCAG contrast, `focus-visible` rings, and `cn()` overrides.',
          whyImportant: 'A structured pre-PR visual/code checklist catches truncated mobile text, invisible light-gray labels, and dropped dynamic class names before users see them.',
          realWorldUse: 'Frontend code reviews, PR design QA, and responsive polish sprints.',
          explanation: [
            'Verify at `360px` width that `min-w-0`, `overflow-x-auto` table wrappers, and `p-4` modal margins prevent any horizontal overflow or edge clamping.',
            'Confirm every icon button carries `aria-label` + crisp `focus-visible:ring-2` and every status pill hits >= 4.5:1 readability.'
          ],
          howItWorks: 'Consistent adherence across all 5 audit axes keeps Tailwind interfaces uniform cleanly across dozens of screens.',
          syntax: `// Audit: Static Strings -> Mobile-First Base -> 4.5:1 Contrast -> focus-visible Ring -> cn() Components`,
          keyRules: ['Verify `360px` mobile width with zero horizontal overflow (`documentElement.scrollWidth <= innerWidth`).', 'Use full static Tailwind class tokens in conditional maps cleanly.'],
          commonMistakes: ['Shipping `sm:`-only mobile padding, `text-slate-400` readable captions, or raw `outline-none`.'],
          terminology: [
            { term: 'Zero-Overflow Audit', definition: 'Ensuring mobile layouts down to `320px/360px` maintain `scrollWidth <= clientWidth` cleanly.' },
            { term: 'Prettier Tailwind Sort', definition: 'Automated formatting locking utility class ordering deterministically across diffs.' }
          ],
          code: `<style>.chk{padding:12px;border:1px solid #cbd5e1;border-radius:12px;font:12px/1.6 system-ui;color:#0f172a;display:grid;gap:4px}.row{color:#166534;font-weight:700}</style>\n<div class="chk">\n  <div class="row">&#10003; 360px Overflow Free (min-w-0)</div>\n  <div class="row">&#10003; Static Scanner & cn() Dedupe</div>\n  <div class="row">&#10003; focus-visible & WCAG Contrast</div>\n</div>`,
          expectedOutput: 'Renders crisp 3-item Tailwind production verification card.',
          lineByLine: [
            { line: '&#10003; 360px Overflow Free', explanation: 'Verifies primary mobile and accessibility Tailwind guardrails.' }
          ],
          exercise: {
            title: 'Pre-Ship UI Audit Card',
            question: 'Render a crisp bordered summary card listing two passed checks (`Contrast >= 4.5:1` and `Mobile 360px Ready`) in accessible green ink.',
            requirements: ['Use accessible `#166534` green ink on light/white surface', 'Format tidy spaced rows'],
            starterCode: `<div>\n  <div>Contrast >= 4.5:1</div>\n</div>`,
            hint: 'Wrap rows in bordered rounded container with `#166534` bold check text.',
            testCases: [{ input: 'qa', expectedOutput: 'UI QA summary card' }],
            solutionCode: `<style>.qa{padding:10px;border:1px solid #cbd5e1;border-radius:10px;font:700 12px system-ui;color:#166534;display:grid;gap:5px}</style>\n<div class="qa"><div>&#10003; Contrast >= 4.5:1</div><div>&#10003; Mobile 360px Ready</div></div>`,
            solutionExplanation: 'Reinforces consistent visual QA habits cleanly.'
          },
          mcqs: [
            { q: 'Fastest fix when two `<div>`s side by side overflow horizontally on 360px mobile because `truncate` isn’t truncating?', opts: ['Hide text', 'Wrap parent flex row cleanly AND add `min-w-0` onto the flex-1 text element!', 'Shrink font to 6px', 'Disable scroll'], ans: 1, exp: 'Fixes 90% of mobile flex overflow regressions.' },
            { q: 'Quick verification check proving dynamic theme variants (`{ blue: "bg-blue-600", red: "bg-red-600" }[type]`) will ship cleanly?', opts: ['Looks good locally', 'Every full class string appears verbatim in source code so Tailwind JIT includes both in production builds!', 'Only works with `inline`', 'Skips dark mode'], ans: 1, exp: 'Never piece class strings together dynamically at runtime.' },
            { q: 'Why NEVER ship `<button class="outline-none">` alone?', opts: ['Looks bold', 'Completely hides keyboard focus outlines for screen-reader and keyboard navigators—always add `focus-visible:ring-2`!', 'Slows paint', 'Breaks hover'], ans: 1, exp: 'Accessibility non-negotiable.' },
            { q: 'Best utility preventing large code blocks inside `<main class="flex-1">` from stretching past mobile bounds?', opts: ['`overflow-visible`', 'Add `min-w-0` on `<main>` + `overflow-x-auto` on `<pre>`!', '`max-w-99`', '`sticky`'], ans: 1, exp: 'Localizes horizontal code scrolling cleanly inside the editor.' },
            { q: 'Recommended way to standardize Tailwind class order across a team repo cleanly?', opts: ['Manual memos', 'Enable `prettier-plugin-tailwindcss` on format/CI!', 'Sort by word length', 'CSS alphabetize'], ans: 1, exp: 'Eliminates chaotic class diffs forever.' }
          ]
        },
        {
          id: 'tw-transforms-3d-clip',
          title: '3D Hover Polish, `scale-*`, `rotate-*` & Subpixel Compositing',
          chapterTitle: 'Chapter 4: Design Systems & Audits',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['GPU hover -translate-y-0.5 scale', 'Icon chevron rotate-180 transitions', 'Avoiding blurry subpixel text transforms', 'Transform-origin control'],
          shortSummary: 'Build crisp UI micro-interactions—rotating accordion chevrons (`rotate-180`), tactile button press (`active:scale-[0.98]`), and sharp GPU transforms.',
          whyImportant: 'Unconstrained large CSS scale transforms on text cards blur crisp typography on non-Retina displays; keeping hover lifts subtle avoids blur and layout jank.',
          realWorldUse: 'Chevron disclosures, active tactile clicks, and subtle card elevation.',
          explanation: [
            'Combine `transition-transform duration-150 active:scale-[0.98]` on primary buttons for subtle physical click confirmation without heavy scaling blurs.',
            'Rotate SVG accordion icons cleanly (`group-open:rotate-180 transition-transform duration-200`) with `origin-center`.'
          ],
          howItWorks: 'GPU transforms composite cleanly independently of layout—always pair with `motion-reduce:transform-none` cleanly.',
          syntax: `<button class="transition-transform duration-150 active:scale-[0.98] motion-reduce:transform-none">Run Code</button>`,
          keyRules: ['Keep active press scales tight (`0.98`, never dramatic `0.85`).', 'Honor `motion-reduce:transition-none` cleanly on animated icons and lifts.'],
          commonMistakes: ['Putting `hover:scale-110` on dense text cards makes paragraph text blur noticeably while hovering!'],
          terminology: [
            { term: 'Tactile Active Scale', definition: 'Subtle `active:scale-[0.98]` press feedback mimicking real mechanical button travel.' },
            { term: 'Compositor Transform', definition: 'GPU-only rotation/translation avoiding expensive DOM text reflow.' }
          ],
          code: `<style>.tf{padding:12px;border:1px solid #cbd5e1;border-radius:12px;display:flex;justify-content:space-between;align-items:center;font:700 13px system-ui}.chv{display:inline-block;transform:rotate(180deg);color:#2563eb}</style>\n<div class="tf"><span>Rotated Open Chevron (group-open:rotate-180)</span><span class="chv">&#9662;</span></div>`,
          expectedOutput: 'Renders accordion header row displaying cleanly rotated active state chevron.',
          lineByLine: [
            { line: 'transform:rotate(180deg)', explanation: 'Matches `group-open:rotate-180` smooth SVG arrow indicator.' }
          ],
          exercise: {
            title: 'Tactile Chevron & Button Strip',
            question: 'Create an interactive accordion header box displaying label text beside a flipped chevron icon (`transform: rotate(180deg)`).',
            requirements: ['Visibly rotated disclosure chevron cleanly styled in `#2563eb`', 'Balanced left/right Flex alignment'],
            starterCode: `<div style="display:flex;justify-content:space-between">\n  <span>Module 1</span><span>&#9662;</span>\n</div>`,
            hint: 'Add `transform:rotate(180deg)` onto the chevron span inside a crisp rounded row.',
            testCases: [{ input: 'chev', expectedOutput: 'Rotated chevron row' }],
            solutionCode: `<style>.rw{display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border:1px solid #cbd5e1;border-radius:10px;font:700 13px system-ui}.ic{display:inline-block;transform:rotate(180deg);color:#2563eb}</style>\n<div class="rw"><span>Module 1 Details</span><span class="ic">&#9662;</span></div>`,
            solutionExplanation: 'Uses GPU transform rotation cleanly instead of swapping separate arrow icon SVGs.'
          },
          mcqs: [
            { q: 'Why does `active:scale-[0.98]` feel far better and sharper on primary CTA buttons than `hover:scale-110` on entire dense text cards?', opts: ['Smaller size', 'Upscaling entire paragraph text cards causes blurry subpixel rasterization cleanly avoided by tight `0.98` button press feedback!', 'Skips GPU', 'CSS requirement'], ans: 1, exp: 'Reserve card hover feedback cleanly for subtle `-translate-y-0.5` + shadow/border tint.' },
            { q: 'Utility rotating an accordion arrow chevron `180deg` ONLY when its parent `<details>` is expanded?', opts: ['`hover:rotate-180`', '`group-open:rotate-180` (with `<details class="group">` and `transition-transform`)!', '`open:hidden`', '`peer-open`'], ans: 1, exp: 'Zero React state needed cleanly on `<details>`!' },
            { q: 'Companion Tailwind class disabling tactile scale/rotation transitions cleanly for reduced-motion preferences?', opts: ['`no-scale`', '`motion-reduce:transition-none motion-reduce:transform-none`!', '`pause-anim`', '`opacity-50`'], ans: 1, exp: 'Respects accessibility preferences universally.' },
            { q: 'Tailwind utility moving pivot anchor point away from default element center (`origin-center`) to top edge cleanly for dropdown menus?', opts: ['`pivot-top`', '`origin-top` (or `origin-top-right` for profile menus)!', '`anchor-top`', '`top-0`'], ans: 1, exp: 'Makes popover scale entrances appear directly out of the clicked button!' },
            { q: 'Why does Tailwind v4 compose `rotate-45`, `scale-95`, and `-translate-y-1` cleanly without needing a giant multi-value `transform` wrapper?', opts: ['JS helper', 'Compiles onto CSS independent transform properties (`rotate`, `scale`, `translate`), allowing clean orthogonal overrides!', 'Uses inline `style`', 'Deprecated CSS'], ans: 1, exp: 'Even `twMerge` merges them independently without accidental resets!' }
          ]
        },
        {
          id: 'tw-divide-space-lists',
          title: 'Clean List Dividers (`divide-y`), Space Between (`space-y-*`) & Rings',
          chapterTitle: 'Chapter 4: Design Systems & Audits',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['divide-y hairline separators cleanly', 'flex-col gap-* vs space-y-* tradeoffs', 'ring-2 vs border width shift', 'First/last list edge polish'],
          shortSummary: 'Choose `flex-col gap-*` cleanly over `space-y-*` for robust wrapped grids, reserve `divide-y` for crisp hairline row lists, and keep border radius uniform.',
          whyImportant: '`space-y-3` breaks awkwardly with `hidden` elements or wrapped flex rows because it relies on `> :not(:first-child)` margins—`flex-col gap-3` has zero hidden-item bugs!',
          realWorldUse: 'Settings lists, notification trays, and nested card stacks.',
          explanation: [
            'Prefer `flex flex-col gap-3` cleanly over `space-y-3` whenever items toggle visibility conditionally or wrap.',
            'Reserve `divide-y divide-slate-200` strictly for visible uniform list rows (`<ul><li>...</li></ul>`) where crisp internal hairlines separate rows without outer bottom clutter.'
          ],
          howItWorks: '`divide-y` injects `> :not(:last-child)` bottom/top hairlines automatically so the very last list row keeps clean outer container rounding.',
          syntax: `<ul class="rounded-xl border border-slate-200 divide-y divide-slate-200">\n  <li class="p-3">Row 1</li>\n  <li class="p-3">Row 2</li>\n</ul>`,
          keyRules: ['Prefer `flex-col gap-*` cleanly over `space-y-*` on modern flex stacks.', 'Use `divide-y` strictly on tidy uniform bordered list panels.'],
          commonMistakes: ['Putting `space-x-4` on a wrapping horizontal tag bar (`flex-wrap`) leaves uneven left margins on wrapped line 2! Use `gap-4`!!'],
          terminology: [
            { term: 'Wrapping space-x Bug', definition: 'Left-margin gap left dangling on wrapped row 2+ when using `space-x-*` instead of native Flex `gap-*`.' },
            { term: 'divide-y Hairline', definition: 'Internal border utility painting crisp lines strictly between visible child rows.' }
          ],
          code: `<style>.ul{margin:0;padding:0;list-style:none;border:1px solid #cbd5e1;border-radius:12px;overflow:hidden;font:13px system-ui}.li{padding:10px 12px;border-bottom:1px solid #e2e8f0;background:#fff;display:flex;justify-content:space-between}.li:last-child{border-bottom:0}</style>\n<ul class="ul divide-y">\n  <li class="li"><span>use gap-* for flex-wrap</span><strong style="color:#166534">Safe</strong></li>\n  <li class="li"><span>use divide-y for row lists</span><strong style="color:#1d4ed8">Clean</strong></li>\n</ul>`,
          expectedOutput: 'Renders bordered 2-row list demonstrating clean internal `divide-y` hairline separation.',
          lineByLine: [
            { line: '.li:last-child { border-bottom: 0 }', explanation: 'Models `divide-y` preventing duplicate double bottom borders inside card frames.' }
          ],
          exercise: {
            title: 'Hairline Divided Settings List',
            question: 'Create a rounded bordered `<ul>` containing 3 `<li>` setting rows separated cleanly internally without any trailing bottom hairline.',
            requirements: ['Use semantic `<ul>` + `<li>` structure', 'Suppress trailing border cleanly on final item'],
            starterCode: `<ul>\n  <li>Profile</li>\n  <li>Theme</li>\n  <li>Export</li>\n</ul>`,
            hint: 'Put `border-bottom: 1px solid #e2e8f0` on `li` and `border-bottom: 0` on `li:last-child`.',
            testCases: [{ input: 'divide', expectedOutput: 'Hairline divided list' }],
            solutionCode: `<style>.ls{margin:0;padding:0;list-style:none;border:1px solid #cbd5e1;border-radius:10px;overflow:hidden;font:12px system-ui}.rw{padding:9px 12px;border-bottom:1px solid #e2e8f0}.rw:last-child{border-bottom:0}</style>\n<ul class="ls"><li class="rw">Profile Settings</li><li class="rw">Dark Theme Toggle</li><li class="rw">Keyboard Shortcuts</li></ul>`,
            solutionExplanation: 'Replicates crisp `divide-y` panel borders cleanly without outer border clash.'
          },
          mcqs: [
            { q: 'Why does `<div class="flex flex-wrap space-x-2">` look broken as soon as tags wrap onto line 2?', opts: ['Missing `flex-1`', '`space-x-2` puts left margin on every child except #1, misaligning the first tag on wrapped line 2—always use `gap-2`!', 'Wrong colors', 'Disabled overflow'], ans: 1, exp: 'CSS `gap` works cleanly across wraps, RTL, and hidden nodes!' },
            { q: 'Advantage of `<ul class="rounded-xl border divide-y">` over putting `border-b` manually on every `<li>`?', opts: ['Smaller color', '`divide-y` skips the final trailing border cleanly automatically so bottom border thickness stays crisp `1px` instead of `2px`!', 'Adds scroll', 'Fixes JS'], ans: 1, exp: 'Notice `overflow-hidden` cleanly clips hovered row backgrounds to match `rounded-xl` corners!' },
            { q: 'When styling interactive `divide-y` list rows with `hover:bg-slate-50`, why add `overflow-hidden` on the parent `<ul>`?', opts: ['Drops borders', 'Keeps square row hover backgrounds from poking past parent `rounded-xl` outer corners!', 'Hides text', 'Skips flex'], ans: 1, exp: 'Classic rounded-card corner polish.' },
            { q: 'Cleaner modern replacement for `space-y-4` when children inside can have `hidden` (`display: none`) toggles?', opts: ['Use `<br>`', '`flex flex-col gap-4` (Flex `gap` collapses smoothly around `display: none` items cleanly)!', 'Add padding everywhere', 'Use table'], ans: 1, exp: 'Always pick `gap-*` over `space-*` inside Flex/Grid layouts.' },
            { q: 'Wait—in Tailwind v4 what subtle upgrade happened to `divide-*` and `space-*` under the hood?', opts: ['Deleted them', 'Migrated to clean modern `:not(:last-child)` margin-end selectors supporting native CSS performance cleanly!', 'Need JS', 'Disabled dark mode'], ans: 1, exp: 'Faster matching and predictable cascade.' }
          ]
        }
      ]
    },
    {
      id: 'tw-m5-projects-interview',
      title: 'Module 5: Projects & Senior Tailwind UI Interview Prep',
      description: 'Tailwind architecture interview prep plus Beginner, Intermediate, and Capstone responsive Tailwind UI projects.',
      topics: [
        {
          id: 'tw-interview-prep',
          title: 'Top Tailwind CSS Interview Questions (JIT Scanning, `twMerge`, v4 `@theme`, Cascade)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 25,
          subtopics: ['How static JIT scanning works', 'Why CSS stylesheet order beats class order', 'Tailwind v4 @theme & Oxide', 'When components beat @apply'],
          shortSummary: 'Synthesize deep Tailwind CSS internals cleanly: static extraction traps, cascade conflicts solved by `twMerge`, v4 `@theme`, and component composition.',
          whyImportant: 'Frontend UI interviews probe directly why `bg-${c}-500` fails, how `cn()` prevents random cascade bugs, and why `@apply` shouldn’t replace components.',
          realWorldUse: 'Frontend Design-System Engineer interviews and UI architecture reviews.',
          explanation: [
            'Explain clearly why Tailwind generates CSS at build time strictly from static string patterns rather than running JavaScript in the browser.',
            'Contrast CSS cascade order vs HTML attribute order (`class="p-2 p-8"`) cleanly to explain why `tailwind-merge` exists.'
          ],
          howItWorks: 'Combines atomic CSS deduplication (~12 KB ceiling) cleanly with design-token constraints and interactive ARIA/focus variants.',
          syntax: `// Interview Rule: Full static strings -> Mobile-first base -> cn(twMerge(clsx)) -> v4 @theme semantic roles`,
          keyRules: ['Keep class names statically extractable—never concatenate dynamic utility fragments.', 'Pair semantic `@theme` tokens with component abstraction over heavy `@apply` sheets.'],
          commonMistakes: ['Claiming Tailwind ships hundreds of KB of unused utilities or applies styles strictly in left-to-right HTML class string order!'],
          terminology: [
            { term: 'Cascade Precedence Trap', definition: 'Misconception that classes listed later inside `class="..."` win over earlier ones regardless of compiled CSS order.' },
            { term: 'Atomic Ceiling', definition: 'Sub-linear CSS file growth because new UI pages reuse the same compiled utility classes.' }
          ],
          code: `<style>.iv{padding:14px;border:1px solid #cbd5e1;border-radius:12px;font:13px/1.5 system-ui;color:#0f172a}.pill{display:inline-block;background:#eff6ff;color:#1d4ed8;padding:2px 8px;border-radius:999px;font-weight:700;font-size:11px;margin-bottom:6px}</style>\n<div class="iv">\n  <span class="pill">Interview Golden Rule</span>\n  <div>Static Strings + <code>cn()</code> + Mobile-First Base + <code>focus-visible:ring-2</code></div>\n</div>`,
          expectedOutput: 'Renders clean interview synthesis card summarizing core Tailwind mechanics.',
          lineByLine: [
            { line: 'Static Strings + cn() + Mobile-First Base', explanation: 'Captures top architectural invariants checked in frontend UI reviews.' }
          ],
          exercise: {
            title: 'Design Token Summary Card',
            question: 'Render a crisp blue-accented interview note card highlighting `"cn() = clsx + twMerge"` clearly.',
            requirements: ['Include pill badge and clear legible explanation text', 'High visual contrast cleanly styled'],
            starterCode: `<div>\n  <span>cn() = clsx + twMerge</span>\n</div>`,
            hint: 'Put styled pill + short clear rule inside a clean bordered container.',
            testCases: [{ input: 'iv', expectedOutput: 'Tailwind interview card' }],
            solutionCode: `<style>.c{padding:12px;border:1px solid #bfdbfe;background:#eff6ff;border-radius:12px;font:13px system-ui;color:#1e3a8a}.b{font-weight:800}</style>\n<div class="c"><span class="b">cn() = clsx + twMerge</span><div style="margin-top:4px;font-size:12px">Resolves utility cascade conflicts reliably in design systems.</div></div>`,
            solutionExplanation: 'Distills exact purpose of `cn()` in reusable Tailwind UI primitives.'
          },
          mcqs: [
            { q: 'Why does `<button class="p-2 p-6">` NOT guarantee `p-6` overrides `p-2` in plain CSS?', opts: ['Tailwind ignores `p-6`', 'Browser specificity ties cleanly, so whichever class rule appeared LOWER in the compiled CSS file wins—NOT string order in HTML!', 'React reorders attributes', 'Needs `!important`'], ans: 1, exp: 'That is literally why `tailwind-merge` exists cleanly inside `cn()`!' },
            { q: 'Why does dynamic `text-${color}-600` vanish in Vercel production builds even if it worked once?', opts: ['Vercel deletes CSS', 'Tailwind build scanner performs pure static text matching and never runs template literals—write full mapping objects!', 'Firefox drops it', 'Needs Tailwind v2'], ans: 1, exp: 'Map finite prop choices straight to complete utility strings.' },
            { q: 'How does Tailwind v4 `@theme { --color-brand: ...; }` remove need for `tailwind.config.js`?', opts: ['Writes JS behind scenes', 'Reads tokens directly in CSS cleanly, generating BOTH utility classes AND runtime CSS variables simultaneously!', 'Disables colors', 'Skips mobile'], ans: 1, exp: 'Fast CSS-first authoring powered by Rust Oxide.' },
            { q: 'What breaks keyboard accessibility if a dev writes `class="outline-none"` across custom inputs/buttons cleanly?', opts: ['Disabled typing', 'Users tabbing via keyboard have zero visual cue where focus sits—replace with `focus-visible:ring-2`!', 'Slower CSS', 'Clears input'], ans: 1, exp: 'Preserve distinct high-contrast focus halos everywhere.' },
            { q: 'Essential 1-class fix on a CSS Grid `1fr` or Flex `flex-1` main pane when wide `<pre>` code stretches page horizontally?', opts: ['`p-0`', '`min-w-0` cleanly allowing internal `overflow-x-auto` to scroll inside!', '`h-screen`', '`block`'], ans: 1, exp: 'Prevents intrinsic minimum width blowout cleanly.' }
          ]
        },
        {
          id: 'tw-project-beginner',
          title: 'Project 1 (Beginner): SaaS Track Feature Card Grid',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 25,
          subtopics: ['Balanced spacing scale', 'Equal-height flex-col mt-auto cards', 'Contrast-safe status pills'],
          shortSummary: 'Build a responsive SaaS catalog card pair featuring inset status badges, crisp spacing rhythm, and bottom-pinned CTA links.',
          whyImportant: 'Catalog track cards form the core first impression of modern learning platforms cleanly across mobile & desktop.',
          realWorldUse: 'Course grids, feature comparison cards, and SaaS pricing tiles.',
          explanation: ['Pair equal-height `flex-col` layout cleanly with high-contrast inset pill tags and sharp borders.'],
          howItWorks: 'Renders responsive card frames inside MobileOutputScreen smoothly.',
          syntax: `<article class="flex flex-col rounded-2xl border p-4">...</article>`,
          keyRules: ['Keep badge text high-contrast (`-800` ink on `-100` tint).', 'Pin card CTA cleanly at bottom with `mt-auto`.'],
          commonMistakes: ['Low-contrast pale pills or jagged misaligned CTA buttons across sibling columns.'],
          terminology: [{ term: 'Track Grid Card', definition: 'Structured summary card balancing category badge, title, concise meta, and bottom CTA.' }],
          code: `<style>.pg{display:grid;grid-template-columns:1fr 1fr;gap:10px;font-family:system-ui}.cd{display:flex;flex-direction:column;padding:12px;border:1px solid #cbd5e1;border-radius:12px;background:#fff}.tag{align-self:flex-start;font:700 10px system-ui;padding:2px 8px;border-radius:999px;background:#dbeafe;color:#1e40af}.cta{margin-top:auto;padding:6px;border-radius:8px;background:#2563eb;color:#fff;text-align:center;font:700 12px system-ui}</style>\n<div class="pg">\n  <article class="cd"><span class="tag">Web</span><h3 style="margin:6px 0 4px;font-size:14px">Tailwind</h3><p style="margin:0 0 10px;font-size:11px;color:#475569">29 topics</p><div class="cta">Start</div></article>\n  <article class="cd"><span class="tag" style="background:#dcfce7;color:#166534">Complete</span><h3 style="margin:6px 0 4px;font-size:14px">HTML5</h3><p style="margin:0 0 10px;font-size:11px;color:#475569">Full course with 3 real projects</p><div class="cta">Continue</div></article>\n</div>`,
          expectedOutput: 'Renders crisp 2-column CodePulse-style track grid with aligned Start/Continue buttons.',
          lineByLine: [
            { line: 'display:flex;flex-direction:column + margin-top:auto', explanation: 'Pins both Start and Continue CTAs smoothly at bottom edge.' }
          ],
          exercise: {
            title: '2-Card Responsive Track Row',
            question: 'Construct a 2-column `.grid` holding 2 track cards with readable status pills (`#dbeafe`/`#1e40af`) and aligned bottom buttons.',
            requirements: ['Use `display: grid` 2-column layout with `gap`', 'Keep bottom buttons evenly aligned via `flex-col` + `mt-auto`'],
            starterCode: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">\n  <!-- 2 track cards -->\n</div>`,
            hint: 'Add `display:flex;flex-direction:column` per card and `margin-top:auto` on the button.',
            testCases: [{ input: 'proj1', expectedOutput: 'Responsive track card pair' }],
            solutionCode: `<style>.g{display:grid;grid-template-columns:1fr 1fr;gap:8px;font:12px system-ui}.c{display:flex;flex-direction:column;padding:10px;border:1px solid #cbd5e1;border-radius:10px}.b{margin-top:auto;padding:6px;background:#2563eb;color:#fff;border:0;border-radius:6px;font-weight:700}</style>\n<div class="g"><div class="c"><span style="color:#1e40af;font-weight:700">WEB</span><strong>Tailwind</strong><button class="b">Open</button></div><div class="c"><span style="color:#166534;font-weight:700">CORE</span><strong>HTML5 Master Path</strong><button class="b">Open</button></div></div>`,
            solutionExplanation: 'Produces crisp balanced catalog grid cards ready for real multi-card layouts.'
          },
          mcqs: [
            { q: 'Why give the category pill `self-start` (or `inline-block`) inside a `flex-col` card?', opts: ['Larger font', 'Stops flex `items-stretch` default from stretching tiny badge pills cleanly across the full card width!', 'Adds hover', 'Changes border'], ans: 1, exp: 'Keeps compact pill width hugging its short text neatly.' },
            { q: 'Which contrast pairing stays accessible for small `"29 topics"` card captions on white?', opts: ['`text-slate-300`', '`text-slate-600` (`#475569`)!', '`text-white`', '`text-blue-200`'], ans: 1, exp: 'Comfortably exceeds 4.5:1 WCAG AA readability.' },
            { q: 'Why NEVER hardcode fixed height `h-[210px]` on catalog cards?', opts: ['Slower CSS', 'Long translated titles/descriptions clip or overlap bottom CTAs—use `flex-col h-full` + `mt-auto` cleanly instead!', 'Needs React', 'Skips gap'], ans: 1, exp: 'Maintains consistent heights dynamically.' },
            { q: 'Utility capping 3-line track summaries cleanly to 2 uniform lines?', opts: ['`truncate`', '`line-clamp-2`!', '`leading-none`', '`overflow-hidden` alone'], ans: 1, exp: 'Adds tidy ellipsis cleanly after line 2.' },
            { q: 'Clean hover micro-interaction elevating catalog cards subtly?', opts: ['`hover:scale-125`', '`hover:-translate-y-0.5 hover:shadow-md transition-all duration-150` (with `motion-reduce:hover:translate-y-0`)!', '`hover:rotate-6`', '`hover:hidden`'], ans: 1, exp: 'Crisp, fast, non-distracting tactile feedback.' }
          ]
        },
        {
          id: 'tw-project-intermediate',
          title: 'Project 2 (Intermediate): Dark-Mode Toggle Pricing & Check Card Matrix',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 30,
          subtopics: ['Semantic dark palette tokens', 'has-[:checked] interactive plan cards', 'Accessible focus rings'],
          shortSummary: 'Assemble a crisp dark-surface tier matrix styling selected option state borders, high-contrast emerald checkmarks, and accessible focus rings.',
          whyImportant: 'Combines dark surface contrast calibration cleanly with relational CSS selection styling.',
          realWorldUse: 'SaaS plan selectors, checkout add-ons, and dark-mode settings panels.',
          explanation: ['Ensure dark surface card `#0f172a` pairs cleanly with subtle border `#334155`, bright readable `#f8fafc` ink, and electric `#38bdf8`/`#2563eb` highlights.'],
          howItWorks: 'Renders cohesive dark-mode UI card styling crisp tokens and clear selection cues.',
          syntax: `<div class="bg-slate-900 text-slate-50 border border-slate-700 has-[:checked]:border-blue-500">...</div>`,
          keyRules: ['Avoid pure `#000` + `#fff` extremes when slate tokens (`#0f172a` / `#f8fafc`) give softer modern legibility.', 'Highlight selected plans cleanly with 2px border + subtle background tint.'],
          commonMistakes: ['Putting pale dark borders (`border-slate-800`) inside `#0f172a` cards that vanish completely unless boosted to `#334155` cleanly!'],
          terminology: [{ term: 'Slate Dark Hierarchy', definition: 'Tiered charcoal surfaces (`#020617` base, `#0f172a` card, `#1e293b` elevated) creating effortless depth in dark mode.' }],
          code: `<style>.dm{background:#020617;padding:12px;border-radius:12px;font-family:system-ui}.tcard{background:#0f172a;color:#f8fafc;padding:12px;border-radius:10px;border:2px solid #38bdf8}.chk{color:#4ade80;font-size:12px;margin-top:6px;font-weight:600}</style>\n<div class="dm">\n  <div class="tcard">\n    <div style="display:flex;justify-content:space-between;align-items:center"><strong>Pro Tier Selected</strong><span style="background:#1e3a8a;color:#93c5fd;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:700">Active</span></div>\n    <div class="chk">&#10003; All 68 Interactive Tracks & Certificates</div>\n  </div>\n</div>`,
          expectedOutput: 'Renders slate dark pricing card highlighted with sky-blue selection ring and emerald checkmark.',
          lineByLine: [
            { line: 'background:#0f172a; border:2px solid #38bdf8', explanation: 'Separates card cleanly over deep `#020617` canvas with bright selected emphasis.' }
          ],
          exercise: {
            title: 'Dark Surface Selected Option Frame',
            question: 'Create a `#0f172a` card with bright `#f8fafc` title, subtle `#38bdf8` border, and green `#4ade80` checklist line.',
            requirements: ['Use layered dark slate background (`#0f172a`)', 'Include high-contrast green check cue and crisp border'],
            starterCode: `<div style="background:#0f172a;padding:12px">\n  <!-- Tier title + check -->\n</div>`,
            hint: 'Add `color:#f8fafc;border:2px solid #38bdf8;border-radius:10px`.',
            testCases: [{ input: 'darkcard', expectedOutput: 'Dark tier card' }],
            solutionCode: `<style>.dc{background:#0f172a;color:#f8fafc;padding:12px;border:2px solid #38bdf8;border-radius:10px;font:13px system-ui}.ok{color:#4ade80;margin-top:6px;font-weight:600}</style>\n<div class="dc"><strong>Developer Plan</strong><div class="ok">&#10003; Cloud Sync & Unlimited Labs</div></div>`,
            solutionExplanation: 'Demonstrates layered dark-mode contrast discipline with crisp electric blue selection cues.'
          },
          mcqs: [
            { q: 'Why layer `#020617` (`slate-950`) outer canvas behind `#0f172a` (`slate-900`) cards and `#334155` (`slate-700`) borders in dark mode?', opts: ['Uses fewer colors', 'Shadows disappear against pitch black—subtle surface elevation steps + `1px` borders maintain visual hierarchy!', 'Required by CSS', 'Faster build'], ans: 1, exp: 'Key visual polish trick separating pro dark themes from muddy black blobs.' },
            { q: 'Why boost `dark:border-slate-700` rather than dark `slate-800` dividers inside `#0f172a` dark cards?', opts: ['Smaller size', 'Soft `slate-800` becomes nearly invisible on `slate-900`; `slate-700` gives crisp clear card boundaries!', 'Needs JS', 'Fails Safari'], ans: 1, exp: 'Crisp hairline definition keeps structured grids clear cleanly.' },
            { q: 'How can Tailwind toggle BOTH `.dark` UI classes AND smooth OS preference defaults cleanly?', opts: ['Ignore OS', 'Check `localStorage` first cleanly, falling back to `window.matchMedia("(prefers-color-scheme: dark)")` before React/Vue mounts!', 'Reload CSS', 'Use inline color only'], ans: 1, exp: 'Eliminates blinding white-flash FOIT on dark mode page reloads!' },
            { q: 'Bright neon `bg-blue-600` buttons on dark mode vs subtle glow—why still keep `text-white` >= 4.5:1?', opts: ['No reason', 'Accessibility text contrast laws apply equally inside dark themes (`#2563eb` + `#ffffff` = ~5.1:1)!', 'Changes font', 'Disables clicks'], ans: 1, exp: 'Never wash out CTA text with pale sky-blue fills under white text (`bg-sky-400 text-white` fails contrast!).' },
            { q: 'Clean Tailwind utility turning `<svg>` decorative icons emerald in dark mode without repeating hexes?', opts: ['`bg-emerald-400`', '`text-emerald-600 dark:text-emerald-400` paired with SVG `currentColor`!', '`stroke-none`', '`fill-black`'], ans: 1, exp: 'Brighter `-400` shades pop crisply on dark slate while `-600` shades pass contrast on white!' }
          ]
        },
        {
          id: 'tw-project-capstone',
          title: 'Project 3 (Capstone): Sticky Header + Workspace Split + Status Table Shell',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 35,
          subtopics: ['Glassmorphic sticky navbar', 'Overflow-protected grid split', 'Tabular metrics table + progress bar'],
          shortSummary: 'Synthesize a complete CodePulse-grade responsive workspace shell unifying a translucent sticky navbar, `min-w-0` protected split view, and accessible tabular progress metrics.',
          whyImportant: 'Brings every production Tailwind CSS skill—layering, overflow safety, typography, progressbars, and semantic contrast—together cleanly in one realistic dashboard UI.',
          realWorldUse: 'Full learning IDE workspace, analytics portal, or SaaS admin console.',
          explanation: ['Combine frozen glass top bar, bounded `min-w-0` workspace grid, semantic colors, and crisp progress table into one tight mobile-safe shell.'],
          howItWorks: 'Renders cohesive multi-component UI cleanly within the 360px phone preview frame.',
          syntax: `<!-- Sticky Glass Bar + min-w-0 Grid Split + Accessible Progressbar Table -->`,
          keyRules: ['Keep top-level horizontal scroll at zero on 360px widths via `min-w-0` and table scroll wrappers.', 'Pair progress bars with accessible `role="progressbar"` semantics and clean tabular metrics.'],
          commonMistakes: ['Putting `overflow-hidden` carelessly above sticky headers or allowing wide tables to expand past phone edges.'],
          terminology: [{ term: 'Production Workspace Shell', definition: 'Integrated sticky header + protected grid + scrollable metric card stack functioning seamlessly across all viewports.' }],
          code: `<style>.app{border:1px solid #cbd5e1;border-radius:14px;overflow:hidden;font-family:system-ui;background:#f8fafc}.nav{background:rgba(255,255,255,.9);border-bottom:1px solid #e2e8f0;padding:8px 12px;display:flex;justify-content:space-between;align-items:center}.gridapp{display:grid;grid-template-columns:82px minmax(0,1fr)}.as{background:#fff;border-right:1px solid #e2e8f0;padding:8px;font:700 11px system-ui;color:#475569}.mn{padding:10px;min-width:0}.card{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:10px}.prg{height:7px;background:#e2e8f0;border-radius:999px;overflow:hidden;margin-top:6px}.bar{height:100%;width:82%;background:#2563eb}</style>\n<div class="app">\n  <header class="nav"><strong style="font-size:13px;color:#0f172a">CodePulse</strong><span style="background:#dbeafe;color:#1e40af;padding:2px 8px;border-radius:999px;font:700 10px system-ui">82% Path</span></header>\n  <div class="gridapp">\n    <aside class="as">Modules<br/>1. Core<br/>2. Layout<br/>3. v4</aside>\n    <main class="mn"><div class="card"><strong style="font-size:12px">Tailwind Mastery</strong><div class="prg" role="progressbar" aria-valuenow="82" aria-valuemin="0" aria-valuemax="100"><div class="bar"></div></div></div></main>\n  </div>\n</div>`,
          expectedOutput: 'Renders complete mini CodePulse workspace UI inside mobile screen with sticky navbar, sidebar, and progress bar.',
          lineByLine: [
            { line: 'grid-template-columns:82px minmax(0,1fr)', explanation: 'Protects workspace main pane cleanly against narrow mobile overflow.' },
            { line: 'role="progressbar" aria-valuenow="82"', explanation: 'Syncs visual completion bar directly with accessible ARIA state.' }
          ],
          exercise: {
            title: 'Mini Dashboard Header + Split + Progress Card',
            question: 'Combine a top header bar, `minmax(0, 1fr)` split workspace, and a white metric card holding a `role="progressbar"` fill bar cleanly inside one shell.',
            requirements: ['Header + 2-pane split grid (`min-width: 0` on main pane)', 'Visible progress bar with `role="progressbar"`'],
            starterCode: `<div style="border:1px solid #cbd5e1;border-radius:12px">\n  <header>CodePulse</header>\n  <div style="display:grid;grid-template-columns:80px minmax(0,1fr)">\n    <aside>Nav</aside>\n    <main>Progress</main>\n  </div>\n</div>`,
            hint: 'Style header cleanly, add `#fff` card inside `<main>`, and include filled bar div.',
            testCases: [{ input: 'capstone', expectedOutput: 'Complete Tailwind dashboard shell' }],
            solutionCode: `<style>.sh{border:1px solid #cbd5e1;border-radius:12px;overflow:hidden;font:12px system-ui;background:#f8fafc}.hd{padding:8px 12px;background:#fff;border-bottom:1px solid #e2e8f0;font-weight:800;display:flex;justify-content:space-between}.gr{display:grid;grid-template-columns:76px minmax(0,1fr)}.nv{padding:8px;border-right:1px solid #e2e8f0;font-weight:700;color:#475569}.mn{padding:10px;min-width:0}.trk{height:7px;background:#e2e8f0;border-radius:999px;overflow:hidden;margin-top:6px}.fl{height:100%;width:75%;background:#2563eb}</style>\n<div class="sh"><header class="hd"><span>CodePulse</span><span style="color:#2563eb">75%</span></header><div class="gr"><aside class="nv">Nav<br/>UI</aside><main class="mn"><div style="background:#fff;padding:8px;border-radius:8px;border:1px solid #e2e8f0"><strong>Track Ready</strong><div class="trk" role="progressbar" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100"><div class="fl"></div></div></div></main></div></div>`,
            solutionExplanation: 'Integrates clean responsive split shell, semantic contrast, and accessible progress indicators.'
          },
          mcqs: [
            { q: 'Which two utilities ensure your Capstone split workspace NEVER breaks mobile horizontal scroll even with long code lines?', opts: ['`overflow-scroll` on html', '`minmax(0, 1fr)` / `min-w-0` on main + `overflow-x-auto` directly on code `<pre>` wrappers!', '`fixed` nav only', '`text-xs`'], ans: 1, exp: 'Isolates wide code scrolling locally inside `<main>`.' },
            { q: 'Why avoid putting `overflow-hidden` on the top shell wrapper if the navbar inside uses `sticky top-0`?', opts: ['Removes border', 'Creates a scroll boundary cancelling viewport `sticky` positioning—use `overflow-x-clip` instead!', 'Slows JS', 'Hides buttons'], ans: 1, exp: 'Preserves smooth sticky navs reliably.' },
            { q: 'Best practice for building the primary CTA button component shared across this whole Tailwind app?', opts: ['Repeat 12 utilities in 60 files', 'Wrap `cva` variants + `cn()` (`twMerge(clsx(...))`) inside ONE clean `<Button />` primitive!', 'Global `@apply` CSS', 'Inline `<style>`'], ans: 1, exp: 'Clean overrides, single source of truth, crisp TypeScript props.' },
            { q: 'What height class ensures the dashboard fills mobile screens evenly without cropping beneath Safari’s URL bar?', opts: ['`h-screen`', '`min-h-dvh`!', '`h-96`', '`min-h-full`'], ans: 1, exp: 'Adapts cleanly to dynamic mobile browser chrome.' },
            { q: 'Final visual check before calling a Tailwind dashboard production-ready?', opts: ['Desktop 1440px only', 'Test 360px/768px/desktop, light & dark contrast >= 4.5:1, keyboard `focus-visible` rings, and empty/loading states!', 'Check Safari icon only', 'Inspect comments'], ans: 1, exp: 'Guarantees true cross-device engineering quality.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'tw-proj-cards',
      title: 'Project 1: SaaS Track Feature Grid & Contrast Badges',
      difficulty: 'Beginner',
      languageLabel: 'HTML',
      overview: 'Build a responsive equal-height catalog card grid pairing WCAG-safe tinted status badges with `mt-auto` aligned CTAs.',
      objectives: ['Pin unequal-height card footers cleanly', 'Style high-contrast semantic pill tags'],
      requiredConcepts: ['Flex-col + mt-auto', 'Constrained 4px scale', 'Accessible contrast shades'],
      steps: ['Create 2-column grid wrapper', 'Use flex-direction column inside cards', 'Align bottom CTA uniformly'],
      sourceCode: `<style>.g{display:grid;grid-template-columns:1fr 1fr;gap:10px;font:12px system-ui}.c{display:flex;flex-direction:column;padding:12px;border:1px solid #cbd5e1;border-radius:12px;background:#fff}.b{margin-top:auto;padding:7px;background:#2563eb;color:#fff;border:0;border-radius:8px;font-weight:700}</style>\n<div class="g"><div class="c"><strong>Tailwind</strong><p style="color:#475569">Utility scale</p><button class="b">Start</button></div><div class="c"><strong>CSS Grid</strong><p style="color:#475569">Full layout track with multi-line copy.</p><button class="b">Start</button></div></div>`,
      expectedResult: 'Renders balanced 2-column feature grid with level bottom CTA buttons.',
      explanation: 'Demonstrates clean bottom alignment without brittle fixed heights.',
      extensions: ['Upgrade to `@container` responsive breakpoints', 'Add `motion-safe:` subtle hover lift']
    },
    {
      id: 'tw-proj-dark-plans',
      title: 'Project 2: Dark-Mode Slate Tier Selector with Selection Border',
      difficulty: 'Intermediate',
      languageLabel: 'HTML',
      overview: 'Style dark-slate tier surfaces cleanly balancing background elevation tiers, crisp borders, and luminous selection rings.',
      objectives: ['Layer slate-950/900/700 contrast boundaries properly', 'Emphasize active selections crisply'],
      requiredConcepts: ['Dark surface depth', 'has-[:checked] highlight', 'WCAG dark contrast'],
      steps: ['Frame dark canvas wrapper', 'Apply 2px sky-blue highlight border', 'Pair check items with accessible emerald tones'],
      sourceCode: `<style>.dm{background:#020617;padding:12px;border-radius:12px;font:13px system-ui}.tc{background:#0f172a;color:#f8fafc;padding:12px;border:2px solid #38bdf8;border-radius:10px}</style>\n<div class="dm"><div class="tc"><strong>Pro Access Tier</strong><div style="color:#4ade80;margin-top:4px">&#10003; 68 Full Curriculum Tracks</div></div></div>`,
      expectedResult: 'Renders crisp slate dark plan card cleanly inside mobile frame.',
      explanation: 'Eliminates muddy dark-mode cards via disciplined surface luminance steps.',
      extensions: ['Support runtime `.dark` CSS custom property flips', 'Wire focus-visible outline-offset rings']
    },
    {
      id: 'tw-proj-workspace-shell',
      title: 'Project 3: Translucent Header + Split Grid + Progressbar Shell',
      difficulty: 'Advanced',
      languageLabel: 'HTML',
      overview: 'Unify a translucent header bar, overflow-clamped `minmax(0,1fr)` split layout, and accessible completion `role="progressbar"` track inside one mobile-resilient shell.',
      objectives: ['Prevent grid track horizontal blowout cleanly', 'Wire visual bars cleanly with ARIA progress attributes'],
      requiredConcepts: ['Grid minmax(0, 1fr) + min-w-0', 'Glass header & isolation', 'ARIA progressbar semantics'],
      steps: ['Build top header frame', 'Wire narrow sidebar beside `min-width: 0` main area', 'Mount semantic progress card cleanly'],
      sourceCode: `<style>.ap{border:1px solid #cbd5e1;border-radius:12px;overflow:hidden;font:12px system-ui}.hd{background:#fff;border-bottom:1px solid #e2e8f0;padding:8px 12px;font-weight:800;display:flex;justify-content:space-between}.gr{display:grid;grid-template-columns:76px minmax(0,1fr)}.nv{background:#f8fafc;border-right:1px solid #e2e8f0;padding:8px;font-weight:700}.mn{padding:10px;min-width:0}.trk{height:7px;background:#e2e8f0;border-radius:999px;overflow:hidden;margin-top:6px}.fl{height:100%;width:85%;background:#2563eb}</style>\n<div class="ap"><header class="hd"><span>CodePulse</span><span style="color:#2563eb">85%</span></header><div class="gr"><aside class="nv">Web<br/>UI</aside><main class="mn"><strong>Dashboard</strong><div class="trk" role="progressbar" aria-valuenow="85" aria-valuemin="0" aria-valuemax="100"><div class="fl"></div></div></main></div></div>`,
      expectedResult: 'Renders compact multi-pane dashboard workspace cleanly within mobile bounds.',
      explanation: 'Combines modern layout safety, contrast tokens, and accessible controls seamlessly.',
      extensions: ['Adopt Tailwind v4 `@theme` CSS variable overrides', 'Add horizontal `snap-x` mobile filter chips']
    }
  ]
};
