import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch3BootstrapCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('HTML', 'html', [
    {
      id: 'bs-m1-grid-layout',
      title: 'Module 1: 12-Column Grid System, Breakpoints, Gutters & Cards',
      description: 'Master Bootstrap containers, row/col 12-column math, responsive breakpoints, g-* gutters, Flex utilities, and equal-height h-100 cards.',
      topics: [
        {
          id: 'bs-grid-cards',
          title: '12-Column Grid, `.row`, `.col-*`, `.card` & Equal-Height Layouts',
          chapterTitle: 'Chapter 1: Bootstrap Grid & Cards',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['container -> row -> col strict hierarchy', '12-column col-6 / col-md-4 sizing', 'Equal height h-100 cards', 'mt-auto pinned card footers'],
          shortSummary: 'Enforce strict `.container > .row > .col-*` nesting for horizontal padding alignment and apply `.card.h-100` with `mt-auto` buttons for level multi-card rows.',
          whyImportant: 'Placing content directly inside `.row` without `.col-*` (or nesting `.row` without `.col`) breaks negative margins and creates horizontal scrollbar overflow!',
          realWorldUse: 'Dashboard summary cards, product listings, and multi-column feature grids.',
          explanation: [
            'In Bootstrap 5, `.row` applies negative horizontal margins (`-0.75rem`) offset cleanly by inner `.col-*` gutters—NEVER put text or padding directly as direct children of `.row` without `.col-*`!',
            'Place `.h-100` onto `.card` inside `.row` (which is already `display: flex`) so sibling cards stretch to identical height while `.mt-auto` aligns footer buttons cleanly.'
          ],
          howItWorks: 'Flexbox grid columns divide into 12 logical tracks (`col-6` = 50%, `col-4` = 33.3%) wrapping cleanly when sums exceed 12.',
          syntax: `<div class="container"><div class="row g-3"><div class="col-6"><div class="card h-100">...</div></div></div></div>`,
          keyRules: ['Only `.col*` elements belong as direct children inside a `.row`.', 'Use `.h-100` on `.card` inside `.row` + `.mt-auto` on footer CTAs.'],
          commonMistakes: ['Putting `<div class="row">` straight inside `<body>` without a `.container` wrapper triggers 24px unwanted horizontal scrollbar!', 'Skipping `.h-100` leaves adjacent cards ragged uneven heights.'],
          terminology: [
            { term: 'Gutter Offset Pair', definition: 'Paired `.row` negative horizontal margins cancelled cleanly by positive `.col-*` padding.' },
            { term: 'Card h-100', definition: 'Stretches Bootstrap `.card` to fill 100% of its parent flex column height cleanly.' }
          ],
          code: `<style>.bs-cont{padding:12px;font-family:system-ui}.bs-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}.bs-card{display:flex;flex-direction:column;border:1px solid #dee2e6;border-radius:10px;background:#fff;padding:12px}.bs-btn{margin-top:auto;padding:6px;border-radius:6px;background:#0d6efd;color:#fff;text-align:center;font-weight:600;font-size:12px}</style>\n<div class="bs-cont container">\n  <div class="bs-row row g-2">\n    <div class="bs-card card h-100"><strong style="font-size:13px">col-6 Card A</strong><p style="font-size:11px;color:#495057">Short text.</p><div class="bs-btn">Open</div></div>\n    <div class="bs-card card h-100"><strong style="font-size:13px">col-6 Card B</strong><p style="font-size:11px;color:#495057">Longer card text aligned via h-100.</p><div class="bs-btn">Open</div></div>\n  </div>\n</div>`,
          expectedOutput: 'Renders paired equal-height `.col-6` Bootstrap cards cleanly inside mobile preview.',
          lineByLine: [
            { line: '.bs-row row g-2', explanation: 'Creates balanced 2-column `.col-6` tracks with uniform gutter gaps.' },
            { line: '.bs-card card h-100 + .bs-btn', explanation: 'Aligns card heights and pins bottom action buttons level.' }
          ],
          exercise: {
            title: '2-Column Equal-Height `.card` Row',
            question: 'Create a `.container > .row` holding two `.card` columns with bottom-pinned Bootstrap primary blue buttons (`#0d6efd`).',
            requirements: ['Include equal-height card columns with `gap`', 'Use `#0d6efd` primary CTA buttons aligned cleanly at bottom'],
            starterCode: `<div class="container">\n  <div class="row">\n    <!-- 2 .card items -->\n  </div>\n</div>`,
            hint: 'Make each `.card` `display:flex;flex-direction:column` and button `margin-top:auto;background:#0d6efd`.',
            testCases: [{ input: 'cards', expectedOutput: 'Aligned 2-card Bootstrap grid' }],
            solutionCode: `<style>.row{display:grid;grid-template-columns:1fr 1fr;gap:8px;font:12px system-ui}.card{display:flex;flex-direction:column;padding:10px;border:1px solid #dee2e6;border-radius:8px}.btn{margin-top:auto;padding:6px;background:#0d6efd;color:#fff;border:0;border-radius:6px;font-weight:600}</style>\n<div class="container"><div class="row"><div class="card"><strong>Track 1</strong><p>Fast</p><button class="btn">Start</button></div><div class="card"><strong>Track 2</strong><p>Full course with labs</p><button class="btn">Start</button></div></div></div>`,
            solutionExplanation: 'Applies exact Bootstrap `.h-100` + `.mt-auto` uniform card alignment.'
          },
          mcqs: [
            { q: 'Why does `<div class="row"><p>Hello</p></div>` WITHOUT `.container` or `.col` create horizontal scrollbars on `<body>`?', opts: ['CSS bug', '`.row` applies negative horizontal margins (`-0.75rem`) that extend outside `<body>` unless wrapped in `.container` padding!', 'Needs Bootstrap 3', 'Fonts overflow'], ans: 1, exp: 'Always pair `.container` (or `.container-fluid`) -> `.row` -> `.col*` cleanly.' },
            { q: 'How do you make two neighboring `.card` columns in a `.row` match height with level footer buttons?', opts: ['Fixed `height: 220px`', 'Add `.h-100` on each `.card` and `.mt-auto` on bottom buttons (inside `.card-body.d-flex.flex-column`)!', 'Add `<br>` lines', 'Use `<table>`'], ans: 1, exp: 'Zero clipping on responsive text wrapping cleanly.' },
            { q: 'With `<div class="col-6 col-md-4 col-lg-3">`, how many columns appear side-by-side on desktop (`lg: >= 992px`)?', opts: ['2 columns', '4 columns (`12 / 3 = 4`)!', '3 columns', '6 columns'], ans: 1, exp: '`col-6` = 2-up mobile, `col-md-4` = 3-up tablet, `col-lg-3` = 4-up desktop.' },
            { q: 'Difference between `.container` vs `.container-fluid` vs `.container-lg`?', opts: ['Identical', '`.container` steps fixed `max-width` per breakpoint; `.container-fluid` stays 100% wide always; `.container-lg` stays 100% wide on mobile/tablet cleanly before capping at `lg`!', 'No CSS change', 'Disables grid'], ans: 1, exp: '`.container-lg` is ideal for full-width mobile dashboards.' },
            { q: 'Why omit `.card-deck` cleanly in Bootstrap 5?', opts: ['Syntax error', 'Bootstrap 5 replaced `.card-deck` with native CSS Grid `.row-cols-1.row-cols-md-3.g-4` + `.h-100`!', 'Requires JS', 'Hides borders'], ans: 1, exp: 'Cleaner grid alignment and equal gutters with zero duplicate classes.' }
          ]
        },
        {
          id: 'bs-breakpoints-gutters',
          title: 'Breakpoints, `.row-cols-*`, Gutters (`g-*`, `gx-*`, `gy-*`) & Display Utilities',
          chapterTitle: 'Chapter 1: Bootstrap Grid & Cards',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['row-cols-1 row-cols-md-3', 'Independent gx-* / gy-* spacing', 'Zero overflow g-0 option', 'Responsive d-none d-lg-block'],
          shortSummary: 'Control column counts cleanly from parent `.row-cols-*`, tune vertical vs horizontal gutters with `gx-*`/`gy-*`, and toggle responsive chrome cleanly with `d-*`.',
          whyImportant: 'Adding `row-cols-2 g-3` eliminates repeating `col-6` on 24 child cards and gives automatic consistent spacing vertically AND horizontally.',
          realWorldUse: 'Photo galleries, catalog filter grids, and responsive hide/show headers.',
          explanation: [
            'Place `.row-cols-1.row-cols-sm-2.row-cols-lg-4.g-3` directly on `.row`, wrapping every child inside simple `<div class="col">` elements.',
            'Use `.gy-4.gx-2` when vertical spacing between stacked mobile cards needs more breathing room than narrow horizontal gaps.'
          ],
          howItWorks: 'Bootstrap gutter utilities update scoped CSS variables `--bs-gutter-x` and `--bs-gutter-y` directly on `.row`, inherited cleanly by `.col` children.',
          syntax: `<div class="row row-cols-2 row-cols-md-4 gx-2 gy-3">\n  <div class="col">Tile 1</div>\n</div>`,
          keyRules: ['Keep gutters consistent via `g-*` / `gx-*` / `gy-*` on `.row` instead of adding manual padding onto `.col` directly.', 'Show/hide responsively via `d-none d-md-block` cleanly.'],
          commonMistakes: ['Putting margin utilities (`m-3`) directly onto `.col-6` pushes width to `50% + 2rem`, causing the second column to wrap unexpectedly onto a new line!', 'Using `g-5` without `.container` padding can clip at narrow 360px edges (`overflow-hidden` wrapper helps).'],
          terminology: [
            { term: 'row-cols-*', definition: 'Parent `.row` grid helper setting automatic equal column count per row across breakpoints.' },
            { term: '--bs-gutter-x / y', definition: 'Bootstrap CSS variables adjusting horizontal and vertical column gaps symmetrically.' }
          ],
          code: `<style>.gbox{padding:10px;font-family:system-ui}.rgrid{display:grid;grid-template-columns:1fr 1fr;column-gap:8px;row-gap:14px}.tl{padding:10px;border:1px solid #cbd5e1;border-radius:8px;background:#f8fafc;text-align:center;font-weight:700;font-size:12px}</style>\n<div class="gbox">\n  <div class="rgrid row-cols-2 gx-2 gy-3">\n    <div class="tl">gx-2 / gy-3 #1</div><div class="tl">gx-2 / gy-3 #2</div>\n    <div class="tl">gx-2 / gy-3 #3</div><div class="tl">gx-2 / gy-3 #4</div>\n  </div>\n</div>`,
          expectedOutput: 'Renders 2x2 `.row-cols-2` tile layout demonstrating tight horizontal `gx-2` beside generous vertical `gy-3`.',
          lineByLine: [
            { line: 'column-gap:8px;row-gap:14px', explanation: 'Models independent `gx-2` vs `gy-3` Bootstrap gutters cleanly.' }
          ],
          exercise: {
            title: '2x2 Asymmetric Gutter Tile Matrix',
            question: 'Lay out 4 `.col` tiles in a 2-column grid with `column-gap: 6px` (`gx`) and `row-gap: 14px` (`gy`).',
            requirements: ['2-column grid holding 4 clear tiles', 'Asymmetric horizontal vs vertical gutter spacing'],
            starterCode: `<div class="row">\n  <div>1</div><div>2</div><div>3</div><div>4</div>\n</div>`,
            hint: 'Use `grid-template-columns:1fr 1fr;column-gap:6px;row-gap:14px`.',
            testCases: [{ input: 'gutters', expectedOutput: 'Asymmetric 2x2 gutter grid' }],
            solutionCode: `<style>.rw{display:grid;grid-template-columns:1fr 1fr;column-gap:6px;row-gap:14px;font:700 12px system-ui}.cl{padding:10px;background:#eff6ff;color:#1e40af;border:1px solid #bfdbfe;border-radius:8px;text-align:center}</style>\n<div class="rw"><div class="cl">A</div><div class="cl">B</div><div class="cl">C</div><div class="cl">D</div></div>`,
            solutionExplanation: 'Separates horizontal vs vertical gutter density cleanly just like `gx-*` and `gy-*`.'
          },
          mcqs: [
            { q: 'Why does adding `me-2` (margin-end) directly onto `<div class="col-6 me-2">` force the second `.col-6` onto the next line?', opts: ['Bootstrap disabled `me`', '`50% + 50% + 0.5rem > 100%`! Use `.row.g-2` gutter gaps cleanly rather than outer column margins!', 'Syntax bug', 'Wrong font'], ans: 1, exp: 'Gutters live inside `.col` padding or CSS Grid `gap`, keeping 50%/50% intact.' },
            { q: 'Cleaner Bootstrap 5 parent class setting "3 equal columns on desktop, 1 column on mobile" without typing `col-12 col-md-4` on 12 items?', opts: ['`cols-auto`', '`row-cols-1 row-cols-md-3` on `.row` + `<div class="col">` children!', '`flex-3`', '`grid-3`'], ans: 1, exp: 'Saves massive repetitive markup on uniform grids.' },
            { q: 'Six standard Bootstrap 5 responsive breakpoint tiers from smallest to largest?', opts: ['`xs, s, m, l`', '`xs (base <576), sm (576), md (768), lg (992), xl (1200), xxl (1400)`!', '`sm, md, lg` only', '`tiny, small, big`'], ans: 1, exp: 'Note `md` in Bootstrap is `768px`, `lg` is `992px`.' },
            { q: 'How do you display an icon button ONLY on mobile (`< 768px`) and hide it completely from tablet upward?', opts: ['`d-none d-md-block`', '`d-md-none` (`display: block` base -> `none` at `>= 768px`)!', '`invisible`', '`hidden-md`'], ans: 1, exp: '`d-none d-md-block` is inverse (hidden mobile, visible `md+`).' },
            { q: 'What gutter utility removes column spacing completely (`padding: 0`) for full-bleed photo splits?', opts: ['`gap-none`', '`g-0`!', '`m-0`', '`p-0`'], ans: 1, exp: 'Zeros both `--bs-gutter-x` and `--bs-gutter-y` together.' }
          ]
        },
        {
          id: 'bs-flex-alignment-spacing',
          title: 'Flex Utilities, Ordering (`order-*`), Gap (`gap-*`) & Margins (`ms-auto`)',
          chapterTitle: 'Chapter 1: Bootstrap Grid & Cards',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['d-flex justify-content-between align-items-center', 'Logical spacing ms-auto / pe-3', 'Responsive order-md-1 swaps', 'd-grid + gap-2 full buttons'],
          shortSummary: 'Align toolbars effortlessly with `d-flex align-items-center justify-content-between`, push trailing items right with `ms-auto`, and stack full-width mobile buttons with `d-grid gap-2`.',
          whyImportant: 'Classic `float-right` / `ml-auto` hacks break in RTL and Bootstrap 5—logical `ms-auto` + `d-grid gap-2` keep UI clean and responsive everywhere.',
          realWorldUse: 'Modal footers, action toolbars, hero image/copy swaps (`order-lg-2`), and vertical button stacks.',
          explanation: [
            'Bootstrap 5 migrated from `ml-*`/`pr-*` to RTL-safe logical utilities: `ms-*` (`start`), `me-*` (`end`), `ps-*`, `pe-*` (`ms-auto` pushes nav items cleanly to end).',
            'Use `<div class="d-grid gap-2 d-md-flex justify-content-md-end">` for buttons that fill `100%` width stacked cleanly on phones and sit right-aligned on desktop!'
          ],
          howItWorks: '`order-1` / `order-md-2` rearranges visual Grid/Flex columns cleanly at breakpoints—remember screen readers follow DOM source order, so keep primary text logical first!',
          syntax: `<div class="d-grid gap-2 d-md-flex justify-content-md-end">\n  <button class="btn btn-outline-secondary">Cancel</button>\n  <button class="btn btn-primary">Save</button>\n</div>`,
          keyRules: ['Keep logical reading DOM order accurate when toggling `order-*` classes.', 'Use `d-grid gap-2` cleanly instead of deprecated Bootstrap 4 `.btn-block`.'],
          commonMistakes: ['Writing old Bootstrap 4 `ml-auto` / `mr-3` / `btn-block` classes in Bootstrap 5 (they emit ZERO styles!).', 'Using `order-*` wildly without checking keyboard Tab navigation order!'],
          terminology: [
            { term: 'ms-auto (Logical Auto Margin)', definition: 'Bootstrap 5 replacement for `ml-auto` pushing trailing flex items to the inline end.' },
            { term: 'd-grid.gap-2', definition: 'Bootstrap 5 pattern creating full-width cleanly spaced stacked buttons replacing deprecated `.btn-block`.' }
          ],
          code: `<style>.tb{display:flex;align-items:center;gap:8px;padding:10px 12px;border:1px solid #dee2e6;border-radius:10px;font-family:system-ui}.tbrand{font-weight:800;color:#0f172a}.endbtn{margin-left:auto;padding:5px 10px;border-radius:6px;background:#0d6efd;color:#fff;font-size:12px;font-weight:600}</style>\n<div class="tb d-flex align-items-center">\n  <span class="tbrand">CodePulse</span><span style="font-size:12px;color:#6c757d">v5.3</span>\n  <span class="endbtn ms-auto">Docs</span>\n</div>`,
          expectedOutput: 'Renders crisp horizontal toolbar pushing Docs CTA neatly to the end via `ms-auto`.',
          lineByLine: [
            { line: 'endbtn ms-auto', explanation: 'Pushes trailing action cleanly away from leading brand items inside Flex row.' }
          ],
          exercise: {
            title: 'Stacked Mobile CTA Cluster (`d-grid`)',
            question: 'Create a vertical button stack (`display: grid; gap: 8px`) inside a bordered footer card holding secondary Cancel and primary Confirm buttons.',
            requirements: ['Full-width crisp button rows via `display: grid; gap: 8px`', 'Clear contrast between secondary and `#0d6efd` primary CTA'],
            starterCode: `<div>\n  <button>Cancel</button>\n  <button>Confirm</button>\n</div>`,
            hint: 'Wrap in `display:grid;gap:8px` with distinct `#6c757d` outline vs `#0d6efd` solid buttons.',
            testCases: [{ input: 'dgrid', expectedOutput: 'Stacked full-width CTA group' }],
            solutionCode: `<style>.stk{display:grid;gap:8px;padding:10px;border:1px solid #dee2e6;border-radius:10px;font:600 13px system-ui}.b1{padding:8px;border-radius:6px;border:1px solid #6c757d;background:#fff;color:#495057}.b2{padding:8px;border-radius:6px;border:0;background:#0d6efd;color:#fff}</style>\n<div class="stk"><button class="b2">Confirm Save</button><button class="b1">Cancel</button></div>`,
            solutionExplanation: 'Matches Bootstrap 5 `.d-grid.gap-2` replacing deprecated `.btn-block`.'
          },
          mcqs: [
            { q: 'Why did `ml-auto` and `.btn-block` stop working completely after upgrading Bootstrap 4 -> Bootstrap 5?', opts: ['Disabled JS', 'Bootstrap 5 renamed directional `ml`/`pr` to RTL-safe `ms-auto`/`pe-*` and replaced `.btn-block` with `.d-grid.gap-2`!', 'Removed Flexbox', 'Browser quirk'], ans: 1, exp: 'Also replaced `data-toggle` -> `data-bs-toggle` cleanly.' },
            { q: 'Accessibility rule before flipping columns visually with `order-md-1` / `order-md-2`?', opts: ['No limits', 'Verify keyboard Tab focus and screen-reader reading flow still follow sensible DOM source order!', 'Disable Tab key', 'Hide on mobile'], ans: 1, exp: 'CSS `order` changes visual paint only, NOT DOM Tab traversal.' },
            { q: 'Which Bootstrap spacing utility gives uniform horizontal + vertical padding of `1rem` (`16px`)?', opts: ['`p-1`', '`p-3` (`1rem` in Bootstrap’s `0..5` `$spacer` scale)!', '`p-4`', '`p-2`'], ans: 1, exp: 'Careful! Tailwind `p-4` is `1rem`, whereas Bootstrap `p-3` is `1rem` and `p-4` is `1.5rem`!' },
            { q: 'Clean utility spacing vertical stack items (`vstack gap-2` vs margin hacks)?', opts: ['`m-1` on all', '`vstack gap-2` (or `hstack gap-2`) helpers cleanly built into Bootstrap 5.1+!', '`float-start`', '`clear-both`'], ans: 1, exp: 'Crisp flex stack shorthands cleanly eliminating margin collapse bugs.' },
            { q: 'How do you center an inline button block horizontally cleanly (`margin-inline: auto`)?', opts: ['`text-center` on button itself', '`d-block mx-auto` on block element (or `justify-content-center` on flex parent)!', '`align-self` alone', '`float-center`'], ans: 1, exp: 'Flex/grid centering stays cleaner across responsive breakpoints.' }
          ]
        },
        {
          id: 'bs-forms-validation',
          title: 'Bootstrap Forms, Floating Labels, Input Groups & `.was-validated`',
          chapterTitle: 'Chapter 1: Bootstrap Grid & Cards',
          difficulty: 'Beginner',
          estimatedMinutes: 20,
          subtopics: ['form-control + form-label spacing', 'form-floating smooth labels', 'input-group addons & icons', 'Server .is-invalid vs client .was-validated'],
          shortSummary: 'Build crisp accessible forms using `.form-label` + `.form-control`, `.form-floating` labels, and honest `.is-invalid` / `.invalid-feedback` validation messages.',
          whyImportant: 'Nesting `.form-control` directly inside `.input-group` WITHOUT keeping `.invalid-feedback` inside the `.input-group` hides validation messages unless `.has-validation` is added!',
          realWorldUse: 'Checkout billing forms, user onboarding, and admin search/filter bars.',
          explanation: [
            'Use `.is-invalid` + `.invalid-feedback` directly on server-validated/React-controlled inputs rather than blanket `.was-validated` (which turns EVERY untouched valid input bright green awkwardly!).',
            'Add `.has-validation` onto `.input-group.has-validation` whenever inputs with prefix/suffix addons (`$`, `@`) display `.invalid-feedback` underneath cleanly!'
          ],
          howItWorks: 'Bootstrap hides `.invalid-feedback` (`display: none`) until a preceding `.form-control.is-invalid` sibling triggers CSS `~ .invalid-feedback { display: block; }`.',
          syntax: `<div class="input-group has-validation">\n  <span class="input-group-text">@</span>\n  <input class="form-control is-invalid" />\n  <div class="invalid-feedback">Handle taken.</div>\n</div>`,
          keyRules: ['Always pair `.form-label` (`for`) cleanly with `<input id>` even when styling `.form-floating`.', 'Include `.has-validation` on `.input-group` parents holding `.invalid-feedback` to preserve right rounded corners.'],
          commonMistakes: ['Omitting `.has-validation` makes `.input-group` right borders turn square/broken when `.invalid-feedback` sits inside!', 'Applying `.was-validated` blindly on load turns unfilled optional fields green immediately.'],
          terminology: [
            { term: '.has-validation', definition: 'Input-group modifier ensuring rounded right borders remain intact cleanly above `.invalid-feedback` messages.' },
            { term: '.is-invalid + .invalid-feedback', definition: 'Explicit validation state pair avoiding blanket green highlights on unrelated fields.' }
          ],
          code: `<style>.fb{padding:12px;border:1px solid #dee2e6;border-radius:10px;font-family:system-ui}.lbl{display:block;font-size:12px;font-weight:600;margin-bottom:4px}.ig{display:flex}.igt{padding:7px 10px;background:#e9ecef;border:1px solid #ced4da;border-right:0;border-radius:6px 0 0 6px;font-size:12px}.fc{flex:1;padding:7px 10px;border:1px solid #dc3545;border-radius:0 6px 6px 0;font-size:12px;outline:0}.inv{color:#dc3545;font-size:11px;margin-top:4px;font-weight:600}</style>\n<div class="fb">\n  <label class="lbl" for="u">Username</label>\n  <div class="ig has-validation"><span class="igt">@</span><input id="u" class="fc is-invalid" value="ab" readonly /></div>\n  <div class="inv invalid-feedback">Must be at least 3 characters.</div>\n</div>`,
          expectedOutput: 'Renders `.input-group.has-validation` row showing clear red `.is-invalid` feedback underneath.',
          lineByLine: [
            { line: 'ig has-validation + fc is-invalid', explanation: 'Models Bootstrap `.input-group.has-validation` + explicit invalid message cleanly.' }
          ],
          exercise: {
            title: 'Explicit `.is-invalid` Validation Field',
            question: 'Render a labeled email `<input>` styled with a crisp red `#dc3545` error border paired with an explicit `#dc3545` `.invalid-feedback` helper line below.',
            requirements: ['Connect `<label for>` to `<input id>`', 'Show clear invalid border and visible error message'],
            starterCode: `<div>\n  <label for="em">Email</label>\n  <input id="em" value="bad-email" />\n</div>`,
            hint: 'Give input `border:1px solid #dc3545` and add red helper div underneath.',
            testCases: [{ input: 'val', expectedOutput: 'Invalid feedback field' }],
            solutionCode: `<style>.bx{padding:10px;border:1px solid #dee2e6;border-radius:10px;font:12px system-ui}.ip{width:100%;box-sizing:border-box;padding:7px;border:1px solid #dc3545;border-radius:6px}.er{color:#dc3545;margin-top:4px;font-weight:600}</style>\n<div class="bx"><label for="em" style="font-weight:600">Email</label><input id="em" class="ip" value="bad-email" readonly /><div class="er">Enter a valid email address.</div></div>`,
            solutionExplanation: 'Prevents premature green fields while giving crisp inline feedback clearly.'
          },
          mcqs: [
            { q: 'Why add `.has-validation` onto `<div class="input-group has-validation">` when including `.invalid-feedback`?', opts: ['Adds JS check', 'Bootstrap `.input-group` loses right-side rounded borders cleanly unless `.has-validation` adjusts border-radius around hidden feedback siblings!', 'Centers input', 'Translates errors'], ans: 1, exp: 'Tiny class keeping input-group corners smooth when errors show/hide.' },
            { q: 'Difference between `.was-validated` vs explicit `.is-invalid` / `.is-valid` classes?', opts: ['Identical', '`.was-validated` styles ALL controls cleanly via browser HTML5 constraint checks; `.is-invalid` lets JS/backend flag exact failing fields individually!', 'Only CSS color', 'Skips labels'], ans: 1, exp: 'Never turn optional blank fields green prematurely with `.was-validated` unnecessarily.' },
            { q: 'Important requirement for Bootstrap `.form-floating > input + label` floating animations to work cleanly?', opts: ['Put `<label>` BEFORE `<input>`', 'Put `<input placeholder="x">` FIRST and `<label>` AFTER, AND ALWAYS include a `placeholder` attribute cleanly!', 'Omit `id`', 'Use `div` instead'], ans: 1, exp: 'CSS `:placeholder-shown` drives `.form-floating` without JavaScript!' },
            { q: 'Class turning `<input type="checkbox">` into a sleek sliding iOS/web toggle switch cleanly in Bootstrap?', opts: ['`form-check-slider`', '`form-switch` alongside `.form-check` (`role="switch"`)!', '`toggle-btn`', '`bs-switch`'], ans: 1, exp: 'Pair with `role="switch"` for screen-reader state parity cleanly!' },
            { q: 'Why wrap radio toggle pill buttons with `.btn-check` (`autocomplete="off"`) + `<label class="btn btn-outline-primary">`?', opts: ['Shorter word', 'Preserves real keyboard/screen-reader radio form semantics while rendering sleek pill button UI cleanly!', 'Fails validation', 'Blocks CSS'], ans: 1, exp: 'Zero-JS segmented control buttons.' }
          ]
        },
        {
          id: 'bs-navbar-offcanvas',
          title: 'Navbars, Mobile Offcanvas Drawers, Tabs & Accordion Markup',
          chapterTitle: 'Chapter 1: Bootstrap Grid & Cards',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['navbar-expand-lg responsive collapse', 'Modern Offcanvas sliding menus', 'nav-pills / nav-tabs ARIA wiring', 'accordion-collapse clean nesting'],
          shortSummary: 'Build responsive `.navbar-expand-lg` headers upgrading smoothly into mobile `.offcanvas` slide-overs, plus accessible `.nav-pills` and `.accordion` blocks.',
          whyImportant: 'Classic dropdown `.collapse` navbars jump content clumsily down on small screens—`.offcanvas-lg` renders crisp horizontal desktop links AND smooth slide-in mobile drawers automatically!',
          realWorldUse: 'Multi-track docs sidebars, mobile top navs, and FAQ accordions.',
          explanation: [
            'Use `.offcanvas-lg.offcanvas-end` inside `<nav class="navbar navbar-expand-lg">` so identical `<ul class="navbar-nav">` markup works as inline desktop links AND a mobile slide drawer!',
            'Include `data-bs-parent="#myAccordion"` on `.accordion-collapse` when opening one FAQ item should automatically collapse siblings cleanly.'
          ],
          howItWorks: 'Bootstrap Data API attributes (`data-bs-toggle="offcanvas"`, `data-bs-target="#mobileNav"`, `aria-controls="mobileNav"`) wire keyboard Esc, focus trapping, and backdrop clicks automatically.',
          syntax: `<nav class="navbar navbar-expand-lg bg-body-tertiary">\n  <button class="navbar-toggler" data-bs-toggle="offcanvas" data-bs-target="#navDrawer" aria-label="Toggle navigation"></button>\n</nav>`,
          keyRules: ['Always give icon-only `.navbar-toggler` buttons accessible text or `aria-label="Toggle navigation"`.', 'Never omit `aria-current="page"` on `.nav-link.active` items.'],
          commonMistakes: ['Duplicate IDs across multiple `#navbarNav` copies breaks collapse/offcanvas toggle targets completely!', 'Omitting `data-bs-theme` awareness leaves dark headers with unreadable black `.navbar-toggler-icon` lines unless `.navbar-dark` or CSS theme vars adjust!'],
          terminology: [
            { term: 'Responsive Offcanvas (.offcanvas-lg)', definition: 'Drawer acting inline on large viewports cleanly and sliding over canvas on narrower mobile breakpoints.' },
            { term: 'Data API (data-bs-*)', definition: 'Declarative HTML attributes binding Bootstrap Collapse, Modal, and Offcanvas behaviors cleanly without custom glue JS.' }
          ],
          code: `<style>.nv{display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border:1px solid #dee2e6;border-radius:10px;background:#f8f9fa;font-family:system-ui}.links{display:flex;gap:10px;font-size:12px}.act{color:#0d6efd;font-weight:700}.lk{color:#495057}</style>\n<nav class="nv navbar bg-body-tertiary" aria-label="Main nav">\n  <strong style="font-size:13px">CodePulse</strong>\n  <div class="links"><span class="act" aria-current="page">Tracks</span><span class="lk">Roadmaps</span><span class="lk">FAQ</span></div>\n</nav>`,
          expectedOutput: 'Renders crisp navbar with active blue `aria-current="page"` link contrast.',
          lineByLine: [
            { line: 'aria-current="page"', explanation: 'Communicates active navigation link clearly to assistive users alongside blue color.' }
          ],
          exercise: {
            title: 'Accessible Navbar + Pill Navigation Strip',
            question: 'Render a semantic `<nav aria-label="Course">` bar with brand label and two `.nav-link` items marking the active link cleanly with `aria-current="page"`.',
            requirements: ['Use `<nav aria-label="...">`', 'Mark active link cleanly with `aria-current="page"`'],
            starterCode: `<nav>\n  <strong>Brand</strong>\n  <a>Home</a>\n  <a>Tracks</a>\n</nav>`,
            hint: 'Highlight active item with `#0d6efd` color + pill tint and `aria-current="page"`.',
            testCases: [{ input: 'nav', expectedOutput: 'Accessible navbar strip' }],
            solutionCode: `<style>.nb{display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border:1px solid #dee2e6;border-radius:10px;font:12px system-ui;background:#f8f9fa}.ap{background:#0d6efd;color:#fff;padding:4px 10px;border-radius:6px;font-weight:700;text-decoration:none}</style>\n<nav class="nb" aria-label="Course"><strong>CodePulse</strong><div style="display:flex;gap:10px;align-items:center"><a class="ap" href="#tracks" aria-current="page">Tracks</a><a href="#quiz" style="color:#495057;text-decoration:none">Quiz</a></div></nav>`,
            solutionExplanation: 'Pairs clear semantic `<nav>` landmarks with unmistakable active link styling.'
          },
          mcqs: [
            { q: 'Advantage of `<div class="offcanvas-lg offcanvas-end">` inside a Bootstrap navbar over classic `.navbar-collapse`?', opts: ['Smaller JS', 'Inline horizontal nav bar on desktop (`>= 992px`) that smoothly becomes a slide-over offcanvas drawer on mobile!', 'Removes hamburger icon', 'Caches routes'], ans: 1, exp: 'Sleek mobile navigation with zero duplicate HTML.' },
            { q: 'Why did Bootstrap 5 replace `data-toggle="collapse"` with `data-bs-toggle="collapse"`?', opts: ['Faster CSS', 'Explicit `bs-` namespace avoids attribute collisions with third-party JavaScript plugins!', 'SEO rank', 'Shorter DOM'], ans: 1, exp: 'Applies consistently across all JS components (`data-bs-dismiss`, `data-bs-target`).' },
            { q: 'In a Bootstrap `.accordion`, what keeps Item #1 open when clicking Item #2 rather than auto-closing?', opts: ['`data-bs-toggle="always"`', 'Simply OMIT `data-bs-parent="#accordionId"` from `.accordion-collapse`!', 'Remove `.show`', 'Set `tabindex`'], ans: 1, exp: 'Adding `data-bs-parent` enables single-open accordion mode; omitting permits multi-open.' },
            { q: 'Important attribute whenever building interactive `.nav-tabs` / `.nav-pills` without custom JS?', opts: ['`aria-hidden`', '`data-bs-toggle="tab"` (or `"pill"`) + `data-bs-target="#paneId"` paired with `role="tablist"` / `role="tab"`!', '`data-active`', '`tabindex="5"`'], ans: 1, exp: 'Activates built-in ARIA keyboard Arrow navigation + pane swapping cleanly!' },
            { q: 'Why add `.sticky-top` cleanly onto `<nav>` INSTEAD of `.fixed-top` when possible?', opts: ['Better font', '`.fixed-top` pulls `<nav>` out of flow hiding page top content underneath unless extra top padding is added; `.sticky-top` stays in normal flow!', 'No z-index', 'Works offline'], ans: 1, exp: 'Eliminates covered page headings seamlessly.' }
          ]
        },
        {
          id: 'bs-utilities-theme',
          title: 'Bootstrap 5.3 CSS Variables, `data-bs-theme="dark"` & Semantic Utilities',
          chapterTitle: 'Chapter 1: Bootstrap Grid & Cards',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Built-in data-bs-theme="dark" modes', 'bg-body-tertiary & text-body-secondary', 'Subtle tinted alerts bg-primary-subtle', 'Runtime CSS var theming'],
          shortSummary: 'Switch any component or the entire document cleanly between light and dark mode via Bootstrap 5.3 `data-bs-theme` + adaptive `*-body` & `*-subtle` utilities.',
          whyImportant: 'Hardcoding `bg-light text-dark` breaks completely in Dark Mode—using semantic `bg-body-tertiary text-body` adapts automatically with zero duplicate overrides!',
          realWorldUse: 'Site-wide dark mode toggles, embedded dark preview panels inside light docs, and soft semantic status banners.',
          explanation: [
            'In Bootstrap 5.3+, toggling `document.documentElement.setAttribute("data-bs-theme", "dark")` swaps `--bs-body-bg`, `--bs-border-color`, inputs, cards, modals, and tables automatically!',
            'Replace rigid `bg-white text-dark` classes with semantic adaptive tokens (`bg-body`, `bg-body-tertiary`, `text-body-secondary`, `bg-primary-subtle text-primary-emphasis`).'
          ],
          howItWorks: '`[data-bs-theme="dark"]` rebinds scoped CSS custom properties cleanly even on a single nested `<div class="card" data-bs-theme="dark">` widget!',
          syntax: `<html lang="en" data-bs-theme="dark">\n  <div class="p-3 rounded-3 bg-body-tertiary border text-body">Adaptive Dark Card</div>\n</html>`,
          keyRules: ['Use `bg-body-tertiary` / `text-body-secondary` instead of `bg-light` / `text-muted` on theme-aware apps.', 'Use `-subtle` + `-emphasis` (`bg-success-subtle text-success-emphasis`) for WCAG-safe status pills across light AND dark themes!'],
          commonMistakes: ['Writing `bg-white text-dark` blocks `data-bs-theme="dark"` cleanly—text turns black on dark cards or stays glaring white!', 'Using old `text-muted` deprecated in favor of `text-body-secondary`.'],
          terminology: [
            { term: 'data-bs-theme', definition: 'Bootstrap 5.3 color-mode attribute toggling scoped light/dark CSS variables on root or subtrees.' },
            { term: '-subtle / -emphasis', definition: 'Paired adaptive Bootstrap 5.3 token classes guaranteeing high contrast across both light & dark modes.' }
          ],
          code: `<style>.bsth{background:#212529;color:#dee2e6;border:1px solid #495057;border-radius:10px;padding:12px;font-family:system-ui}.sub{background:#051b11;color:#75b798;border:1px solid #0f5132;padding:5px 9px;border-radius:6px;margin-top:8px;font-size:12px;font-weight:600}</style>\n<div class="bsth" data-bs-theme="dark">\n  <strong>data-bs-theme="dark" Surface</strong>\n  <div class="sub">bg-success-subtle + text-success-emphasis</div>\n</div>`,
          expectedOutput: 'Renders adaptive Bootstrap 5.3 dark card (`#212529`) paired with readable green-subtle banner.',
          lineByLine: [
            { line: 'background:#212529;color:#dee2e6', explanation: 'Models Bootstrap `--bs-body-bg` / `--bs-body-color` dark theme tokens.' },
            { line: 'bg-success-subtle + text-success-emphasis', explanation: 'Guarantees dark-mode accessible green contrast automatically.' }
          ],
          exercise: {
            title: 'Adaptive `data-bs-theme="dark"` Alert Card',
            question: 'Create a `#212529` dark Bootstrap-themed container showing a clear primary subtle pill (`#031633` background, `#6ea8fe` text).',
            requirements: ['Match Bootstrap 5.3 dark body `#212529` / `#dee2e6` clarity', 'Include primary-subtle status banner inside'],
            starterCode: `<div data-bs-theme="dark">\n  <!-- Adaptive alert banner -->\n</div>`,
            hint: 'Use dark slate `#212529` wrapper with `#031633`/`#6ea8fe` pill banner.',
            testCases: [{ input: 'theme', expectedOutput: 'Bootstrap 5.3 dark theme card' }],
            solutionCode: `<style>.dk{background:#212529;color:#dee2e6;border:1px solid #495057;padding:12px;border-radius:10px;font:12px system-ui}.ps{margin-top:6px;background:#031633;color:#6ea8fe;border:1px solid #084298;padding:6px 10px;border-radius:6px;font-weight:600}</style>\n<div class="dk" data-bs-theme="dark"><strong>Theme Switcher Ready</strong><div class="ps">Primary Subtle Token Active</div></div>`,
            solutionExplanation: 'Uses authentic Bootstrap 5.3 dark surface and `-subtle`/`-emphasis` contrast pairings.'
          },
          mcqs: [
            { q: 'Why does Bootstrap 5.3 encourage `bg-body-tertiary text-body` instead of `bg-light text-dark`?', opts: ['Smaller spelling', '`bg-light text-dark` stays hardcoded light when `data-bs-theme="dark"` activates, whereas `*-body` adapts cleanly to any theme!', 'Faster load', 'Removes CSS'], ans: 1, exp: 'Enables effortless site-wide OR per-widget dark theming cleanly.' },
            { q: 'Can you apply `data-bs-theme="dark"` onto JUST ONE single sidebar `<div class="card">` inside a light page?', opts: ['No, `<html>` only', 'Yes! Because theme overrides scope cleanly under `[data-bs-theme="dark"]` selectors!', 'Needs JS reload', 'Throws CSS error'], ans: 1, exp: 'Useful for mixed dark preview frames or sidebars cleanly.' },
            { q: 'Safe accessible Bootstrap 5.3 pill pairing adapting seamlessly in BOTH light and dark modes?', opts: ['`bg-primary text-dark`', '`badge bg-primary-subtle text-primary-emphasis border border-primary-subtle`!', '`bg-warning text-white`', '`text-muted`'], ans: 1, exp: 'Official accessible soft-tinted pill formula.' },
            { q: 'Which utility replaces deprecated `.text-muted` cleanly in Bootstrap 5.3+?', opts: ['`.text-gray`', '`.text-body-secondary`!', '`.text-faint`', '`.text-opacity-25`'], ans: 1, exp: 'Automatically maintains WCAG contrast in light and dark themes alike.' },
            { q: 'How do Bootstrap utilities expose CSS vars for quick custom hover tweaks cleanly without compiling Sass?', opts: ['Inline `<script>`', 'Override scoped token vars directly like `style="--bs-btn-border-radius: 999px;"`!', 'Not possible', 'Edit dist minified file'], ans: 1, exp: 'Nearly every Bootstrap 5.3 component exposes `--bs-*` local CSS custom properties.' }
          ]
        }
      ]
    },
    {
      id: 'bs-m2-components-sass',
      title: 'Module 2: Modals, Tooltips, Tables, Sass Customization & Lean Bundles',
      description: 'Master Modals/Toasts focus rules, Dropdown positioning, responsive Tables, Sass @use variable overrides, and tree-shaking unused Bootstrap JS/CSS.',
      topics: [
        {
          id: 'bs-modals-sass',
          title: 'Modals, Focus Rules, Toasts & Sass Variable Overrides (`$primary`)',
          chapterTitle: 'Chapter 2: Components & Sass',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Customizing $primary before Bootstrap Sass import', 'Never place .modal inside transform/fixed parents', 'Init Tooltips/Toasts explicitly in JS', 'Modal focus trap & restore'],
          shortSummary: 'Override `$primary` cleanly via Sass BEFORE importing Bootstrap partials, keep `.modal` top-level near `<body>`, and initialize opt-in Toasts/Tooltips properly.',
          whyImportant: 'Overriding `$primary: #2563eb;` AFTER `@import "bootstrap/scss/bootstrap"` does nothing because `!default` variables already compiled!',
          realWorldUse: 'Custom branded Bootstrap SaaS dashboards, confirmation dialogs, and toast notifications.',
          explanation: [
            'Place `.modal` directly as a child of `<body>` (never inside `.card`, `.table-responsive`, or CSS `transform` parents which trap its fixed backdrop behind content!).',
            'Tooltips and Toasts are OPT-IN for performance (`new bootstrap.Tooltip(el)` / `bootstrap.Toast.getOrCreateInstance(el).show()`).'
          ],
          howItWorks: 'Import order cleanly: `1) functions -> 2) YOUR $primary overrides -> 3) variables & mixins -> 4) maps/utilities/components`—slashing unused Bootstrap modules cuts CSS bloat in half!',
          syntax: `// scss order:\n@import "bootstrap/scss/functions";\n$primary: #2563eb;\n@import "bootstrap/scss/variables";`,
          keyRules: ['Place custom `$primary` / `$border-radius` variable overrides strictly ABOVE `@import "bootstrap/scss/variables"`.', 'Keep `.modal` markup outside `overflow-hidden`, `sticky`, or `transform` containers.'],
          commonMistakes: ['Putting `$primary: ...` AFTER importing full `bootstrap.scss`—changes zero buttons cleanly!', 'Nesting `<div class="modal">` inside a CSS-animated component breaks backdrop layering completely!'],
          terminology: [
            { term: 'Opt-In JS Plugins', definition: 'Tooltips, Popovers, and Toasts requiring explicit JS initialization rather than auto-scanning every DOM element.' },
            { term: 'Sass !default Cascade', definition: 'Bootstrap variables flagged `!default` so earlier developer assignments take priority when imported first.' }
          ],
          code: `<style>.bsm{background:#e9ecef;padding:12px;border-radius:10px;font-family:system-ui}.mdbox{background:#fff;border-radius:10px;border:1px solid #dee2e6;padding:12px;box-shadow:0 8px 24px rgba(0,0,0,.12)}.mh{display:flex;justify-content:space-between;border-bottom:1px solid #dee2e6;padding-bottom:6px;margin-bottom:8px;font-weight:700}.mf{display:flex;justify-content:flex-end;gap:6px;margin-top:8px}.bsec{padding:5px 10px;border-radius:6px;border:1px solid #6c757d;background:#fff;font-size:12px}.bpri{padding:5px 10px;border-radius:6px;border:0;background:#2563eb;color:#fff;font-size:12px;font-weight:600}</style>\n<div class="bsm">\n  <div class="mdbox" role="dialog" aria-label="Brand Dialog">\n    <div class="mh"><span>Custom $primary Modal</span><span>&times;</span></div>\n    <div style="font-size:12px;color:#495057">Custom #2563eb compiled cleanly via Sass !default!</div>\n    <div class="mf"><button class="bsec">Close</button><button class="bpri">Confirm</button></div>\n  </div>\n</div>`,
          expectedOutput: 'Renders custom-branded `#2563eb` Bootstrap dialog box inside backdrop scrim.',
          lineByLine: [
            { line: '.bpri background:#2563eb', explanation: 'Reflects `$primary: #2563eb` overridden cleanly ahead of Bootstrap Sass variables.' }
          ],
          exercise: {
            title: 'Custom Branded `.modal` Card Frame',
            question: 'Construct a `.modal-content` card holding header (`border-bottom`), concise body paragraph, and footer buttons using custom `$primary` `#1d4ed8`.',
            requirements: ['Include distinct header, body, and right-aligned footer buttons', 'Use custom `#1d4ed8` primary CTA color'],
            starterCode: `<div class="modal-dialog">\n  <div class="modal-content">Confirm</div>\n</div>`,
            hint: 'Wrap `.modal-header`, `.modal-body`, `.modal-footer` cleanly with `#1d4ed8` button.',
            testCases: [{ input: 'modal', expectedOutput: 'Custom branded Bootstrap modal' }],
            solutionCode: `<style>.mc{border:1px solid #dee2e6;border-radius:10px;background:#fff;font:12px system-ui}.mh{padding:8px 12px;border-bottom:1px solid #dee2e6;font-weight:700}.mb{padding:10px 12px;color:#495057}.mf{padding:8px 12px;border-top:1px solid #dee2e6;display:flex;justify-content:flex-end;gap:6px}</style>\n<div class="mc" role="dialog"><div class="mh">Confirm Update</div><div class="mb">Sass $primary applied across buttons & focus.</div><div class="mf"><button style="padding:5px 10px;border:1px solid #6c757d;background:#fff;border-radius:6px">Cancel</button><button style="padding:5px 10px;background:#1d4ed8;color:#fff;border:0;border-radius:6px;font-weight:600">Save</button></div></div>`,
            solutionExplanation: 'Applies standard Bootstrap 3-part modal anatomy with branded Sass accent.'
          },
          mcqs: [
            { q: 'Why does changing `$primary: #2563eb;` AFTER `@import "bootstrap/scss/bootstrap";` leave every button default `#0d6efd`?', opts: ['CSS cache', 'Bootstrap marks variables `!default`—redefining AFTER variables load is ignored; override BEFORE `@import "bootstrap/scss/variables"`!', 'Needs JS', 'Wrong color hex'], ans: 1, exp: 'Correct Sass partial order drives custom themes without CSS overrides.' },
            { q: 'Visual trap when placing `<div class="modal fade">` directly inside a `.card` with CSS `transform` or `sticky-top`?', opts: ['CSS compiles slow', 'A transformed/sticky ancestor traps `position: fixed` cleanly INSIDE the card frame behind backdrop overlays—always mount `.modal` right under `<body>`!', 'Breaks form text', 'Resizes buttons'], ans: 1, exp: 'Keep modals cleanly outside layout/transform wrappers.' },
            { q: 'Why do Bootstrap `data-bs-toggle="tooltip"` attributes NOT show popups automatically with zero JavaScript?', opts: ['Disabled in HTML', 'For performance, Tooltips and Popovers are OPT-IN via `new bootstrap.Tooltip(el)`!', 'CSS missing', 'Requires jQuery'], ans: 1, exp: 'Remember Bootstrap 5 dropped jQuery completely for pure ES Modules!' },
            { q: 'Safe Bootstrap 5 rule preventing `disabled` button tooltips from disappearing forever?', opts: ['Ignore disabled buttons', 'Wrap a disabled `<button>` inside `<span class="d-inline-block" tabindex="0" data-bs-toggle="tooltip">` so keyboard/mouse still hover the span!', 'Enable pointer-events', 'Remove text'], ans: 1, exp: 'Native `disabled` buttons stop emitting mouse events cleanly in browsers.' },
            { q: 'Clean way to shrink Bootstrap bundle size drastically when you only use Grid, Buttons, Forms, Cards, and Modals?', opts: ['Edit CSS manually', 'Import solely needed Sass partials + individual ESM plugins (`import Modal from "bootstrap/js/dist/modal"`)!', 'Download jQuery', 'Skip dark mode'], ans: 1, exp: 'Treeshaking unused Accordion/Carousel/Scrollspy cuts JS & CSS significantly.' }
          ]
        },
        {
          id: 'bs-tables-badges-alerts',
          title: 'Responsive Tables (`.table-responsive`), Accessible Alerts & Pill Badges',
          chapterTitle: 'Chapter 2: Components & Sass',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['table-responsive mobile wrap', 'table-hover / table-striped cleanly', 'alert-dismissible + role="alert"', 'Positioned notification dot badges'],
          shortSummary: 'Build readable striped tables cleanly wrapped in `.table-responsive`, accessible `.alert` banners, and corner notification pill badges.',
          whyImportant: 'Bare `<table>` elements break 360px phones silently unless wrapped in `.table-responsive`—and close icons inside alerts require `.btn-close` + `aria-label="Close"`.',
          realWorldUse: 'Admin user tables, notification trays, and dismissible status banners.',
          explanation: [
            'Wrap data tables in `<div class="table-responsive"><table class="table table-hover align-middle">...</table></div>` (`align-middle` aligns avatars, status badges, and buttons smoothly vertically!).',
            'Keep dismissible alerts accessible cleanly with `role="alert"` and `<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>`.'
          ],
          howItWorks: 'Corner notification counters use `.position-relative` on the button with `.position-absolute.top-0.start-100.translate-middle.badge.rounded-pill.bg-danger` + `<span class="visually-hidden">unread messages</span>`.',
          syntax: `<button class="btn btn-primary position-relative">Inbox<span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">9+<span class="visually-hidden">unread</span></span></button>`,
          keyRules: ['Always wrap wide tables in `.table-responsive` for mobile safety.', 'Include `.visually-hidden` context inside bare numeric badge indicators (`"9+ unread"`).'],
          commonMistakes: ['Putting numeric `9+` inside notification pills without `.visually-hidden` screen-reader meaning!', 'Forgetting `aria-label="Close"` on `.btn-close`.'],
          terminology: [
            { term: '.visually-hidden', definition: 'Bootstrap 5 accessible utility (renamed from `.sr-only`) speaking context solely to screen readers.' },
            { term: '.table-responsive', definition: 'Scrollable horizontal wrapper preventing tables from pushing mobile viewports wider cleanly.' }
          ],
          code: `<style>.trw{overflow-x:auto;border:1px solid #dee2e6;border-radius:10px;font-family:system-ui}.btbl{width:100%;border-collapse:collapse;font-size:12px}.btbl th{background:#f8f9fa;text-align:left;padding:7px 10px;border-bottom:2px solid #dee2e6}.btbl td{padding:7px 10px;border-bottom:1px solid #e9ecef}.bd{display:inline-block;padding:2px 8px;border-radius:999px;font-weight:700;font-size:11px;background:#d1e7dd;color:#0f5132}</style>\n<div class="trw table-responsive">\n  <table class="btbl table align-middle"><thead><tr><th>Module</th><th>Status</th></tr></thead><tbody><tr><td>Grid</td><td><span class="bd">Passed</span></td></tr></tbody></table>\n</div>`,
          expectedOutput: 'Renders clean vertically middle-aligned Bootstrap table row inside responsive border box.',
          lineByLine: [
            { line: 'trw table-responsive + align-middle', explanation: 'Prevents narrow-screen overflow while vertically centering status badges cleanly.' }
          ],
          exercise: {
            title: 'Dismissible Alert & Status Pill Row',
            question: 'Create an accessible `role="alert"` banner paired with a numeric pill badge holding a `.visually-hidden` screen-reader caption inside.',
            requirements: ['Use `role="alert"` on notice banner', 'Include readable text status + close button `aria-label="Close"`'],
            starterCode: `<div role="alert">\n  Saved! <button type="button" aria-label="Close">x</button>\n</div>`,
            hint: 'Style light green `#d1e7dd` alert with `#0f5132` text and clean right-aligned close button.',
            testCases: [{ input: 'alert', expectedOutput: 'Accessible dismissible alert' }],
            solutionCode: `<style>.al{display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-radius:8px;background:#d1e7dd;color:#0f5132;border:1px solid #a3cfbb;font:600 12px system-ui}.cb{background:transparent;border:0;color:#0f5132;font-weight:800;font-size:15px}</style>\n<div class="al" role="alert"><span>Changes saved to database cleanly.</span><button type="button" class="cb" aria-label="Close">&times;</button></div>`,
            solutionExplanation: 'Pairs accessible green contrast, explicit `role="alert"`, and labeled `.btn-close` trigger.'
          },
          mcqs: [
            { q: 'Bootstrap 5 renamed Bootstrap 4’s `.sr-only` accessibility text class to?', opts: ['`.hidden-text`', '`.visually-hidden`!', '`.a11y-only`', '`.d-sr`'], ans: 1, exp: 'Pair `.visually-hidden-focusable` on skip-to-content links!' },
            { q: 'Why wrap `.table` rows holding checkboxes, thumbnails, and badges cleanly with `.align-middle`?', opts: ['Sorts rows', 'Table cells default to `vertical-align: top`—`.align-middle` aligns avatars, badges, and buttons neatly horizontally!', 'Removes borders', 'Adds hover'], ans: 1, exp: 'Instant tidy visual polish on admin CRUD tables.' },
            { q: 'Why include `<span class="visually-hidden">unread alerts</span>` right inside a `<span>9+</span>` corner badge?', opts: ['Adds CSS padding', 'Blind users hearing simply "Inbox button 9+" lack clarity—hidden text speaks "Inbox 9+ unread alerts" cleanly!', 'Stops overflow', 'Required for `rounded-pill`'], ans: 1, exp: 'Standard Bootstrap docs accessibility pattern.' },
            { q: 'Class allowing horizontal table scrolling ONLY below `768px` (`md`) breakpoints cleanly?', opts: ['`.table-mobile`', '`.table-responsive-md`!', '`.table-scroll`', '`.overflow-sm`'], ans: 1, exp: 'Also available across `-sm`, `-md`, `-lg`, `-xl`, `-xxl`.' },
            { q: 'Required accessibility attribute on `<button type="button" class="btn-close">` inside alerts/modals?', opts: ['`alt="Close"`', '`aria-label="Close"`!', '`title` only', '`role="alert"`'], ans: 1, exp: '`.btn-close` renders a pure CSS SVG background icon with zero visible inner text.' }
          ]
        },
        {
          id: 'bs-dropdowns-popovers-collapse',
          title: 'Dropdowns (`.dropdown-menu`), Tooltips/Popovers, List Groups & Carousels',
          chapterTitle: 'Chapter 2: Components & Sass',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Popper positioning in dropdowns', 'dropdown-menu-end right alignment', 'Accessible list-group-item-action buttons', 'Disable auto-cycling noisy carousels'],
          shortSummary: 'Wire accessible `.dropdown-menu-end` user menus, clickable `.list-group-item-action` rows, and calm user-controlled components without auto-advancing headaches.',
          whyImportant: 'Left-aligned dropdown menus inside right-corner profile buttons clip cleanly off the right edge unless marked `.dropdown-menu-end`—and auto-playing carousels frustrate readers!',
          realWorldUse: 'Profile avatar dropdowns, interactive mobile lists, and step walkthroughs.',
          explanation: [
            'Attach `.dropdown-menu-end` on top-right profile menus so the dropdown extends cleanly leftward inside viewport bounds.',
            'Prefer native `<button type="button" class="list-group-item list-group-item-action">` rows over clickable divs and stop unnecessary auto-sliding (`data-bs-ride="false"`).'
          ],
          howItWorks: 'Bootstrap delegates dynamic viewport collision flipping inside dropdowns cleanly to Popper.js (omit Popper solely when keeping non-dropdown CSS-only builds).',
          syntax: `<div class="dropdown">\n  <button class="btn btn-secondary dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">Profile</button>\n  <ul class="dropdown-menu dropdown-menu-end"><li><a class="dropdown-item" href="#">Settings</a></li></ul>\n</div>`,
          keyRules: ['Use `.dropdown-menu-end` on menus anchored near the right edge.', 'Do not use clickable non-semantic `<div>` elements inside `.list-group-item-action`—use `<button>` or `<a href>`.'],
          commonMistakes: ['Putting dropdown toggles inside `.table-responsive` causes menus to clip inside scrollable table boxes (use `data-bs-boundary="viewport"` / fixed Popper strategy)!', 'Auto-rotating `.carousel` text rapidly hurts reading comprehension & WCAG 2.2.2 Pause/Stop!'],
          terminology: [
            { term: '.dropdown-menu-end', definition: 'Right-edges a dropdown popup cleanly inside its parent button so top-right header menus never clip offscreen.' },
            { term: '.list-group-item-action', definition: 'Interactive hover/focus/active styling specifically for `<button>` and `<a>` rows inside `.list-group`.' }
          ],
          code: `<style>.dmwrap{position:relative;font-family:system-ui}.tbtn{padding:6px 12px;border-radius:8px;border:1px solid #dee2e6;background:#fff;font-weight:600;font-size:12px}.menu{margin-top:6px;width:160px;background:#fff;border:1px solid #dee2e6;border-radius:8px;padding:4px 0;box-shadow:0 8px 18px rgba(0,0,0,.08);list-style:none}.item{padding:6px 12px;font-size:12px;color:#212529}.acti{background:#0d6efd;color:#fff;font-weight:600}</style>\n<div class="dmwrap">\n  <button class="tbtn" aria-expanded="true">Account &#9662;</button>\n  <ul class="menu"><li class="item acti">Dashboard</li><li class="item">Certificates</li><li class="item" style="color:#dc3545">Logout</li></ul>\n</div>`,
          expectedOutput: 'Renders clean dropdown trigger paired with active blue highlight item and danger logout action.',
          lineByLine: [
            { line: '.menu box-shadow + .acti', explanation: 'Models elevated `.dropdown-menu` items cleanly highlighting active state.' }
          ],
          exercise: {
            title: 'Actionable List Group Menu',
            question: 'Create a rounded bordered `.list-group` containing 3 button rows highlighting the active item cleanly with `#0d6efd` blue.',
            requirements: ['Use interactive `<button type="button">` rows', 'Highlight active option with clear contrast'],
            starterCode: `<div class="list-group">\n  <button type="button">Overview</button>\n</div>`,
            hint: 'Add shared border/padding across buttons and highlight first item `#0d6efd`/`#fff`.',
            testCases: [{ input: 'listgroup', expectedOutput: 'Interactive list group card' }],
            solutionCode: `<style>.lg{border:1px solid #dee2e6;border-radius:10px;overflow:hidden;font:12px system-ui;display:grid}.li{text-align:left;padding:8px 12px;border:0;border-bottom:1px solid #e9ecef;background:#fff;color:#212529}.li:last-child{border-bottom:0}.ac{background:#0d6efd;color:#fff;font-weight:700}</style>\n<div class="lg"><button type="button" class="li ac" aria-current="true">1. Overview</button><button type="button" class="li">2. Grid Layout</button><button type="button" class="li">3. Theme Tokens</button></div>`,
            solutionExplanation: 'Uses semantic keyboard-accessible `<button>` list-group items cleanly.'
          },
          mcqs: [
            { q: 'Why does clicking a Bootstrap dropdown inside `.table-responsive` get cut off vertically inside the table container?', opts: ['CSS color', '`.table-responsive` has `overflow-x: auto`, clipping child absolute menus—set Popper boundary (`data-bs-popper-config=\'{"strategy":"fixed"}\'`) cleanly!', 'Missing button', 'Needs Bootstrap 4'], ans: 1, exp: 'Fixed strategy breaks menus free from table scroll containers!' },
            { q: 'Class fixing a top-right header profile dropdown menu that overflows past the right edge of the browser window?', opts: ['`.dropdown-menu-right`', '`.dropdown-menu-end`!', '`.float-end`', '`.text-end`'], ans: 1, exp: 'Also adapts cleanly to RTL languages!' },
            { q: 'Why disable continuous auto-sliding (`data-bs-ride="carousel"`) on text/testimonial carousels by default?', opts: ['Uses RAM', 'WCAG 2.2.2 requires Pause/Stop controls cleanly and users miss reading slides jumping mid-sentence!', 'Breaks CSS', 'Fails Safari'], ans: 1, exp: 'Prefer static grids or explicit user-driven Next/Prev slides cleanly.' },
            { q: 'Dependency required ONLY when using Bootstrap Dropdowns, Tooltips, or Popovers (zero other components need it)?', opts: ['jQuery', '`@popperjs/core` (included automatically in `bootstrap.bundle.min.js`)!', 'Lodash', 'React'], ans: 1, exp: 'Use `bootstrap.min.js` only if omitting Popper-powered widgets.' },
            { q: 'Which native element works properly with `.list-group-item-action` for interactive side-nav rows?', opts: ['`<div>`', '`<a>` or `<button type="button">`!', '`<span>`', '`<li>` without button'], ans: 1, exp: 'Delivers built-in keyboard focus & click parity.' }
          ]
        },
        {
          id: 'bs-helpers-ratios-cards',
          title: 'Helpers: `.ratio-16x9`, `.stretched-link`, `.text-truncate` & Shadows',
          chapterTitle: 'Chapter 2: Components & Sass',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['Responsive video embeds via .ratio', 'Whole-card clickable .stretched-link', 'Focus stacking on nested card buttons', 'Subtle .shadow-sm borders'],
          shortSummary: 'Embed zero-CLS responsive videos with `.ratio.ratio-16x9`, make entire `.card` surfaces clickable safely with `.stretched-link`, and elevate secondary buttons cleanly with `z-2`.',
          whyImportant: 'Forgetting `position-relative` on a `.card` containing `.stretched-link` stretches the link across the ENTIRE browser page instead of just that card!',
          realWorldUse: 'Clickable track catalog cards, documentation video frames, and truncated table excerpts.',
          explanation: [
            '`.card` already defaults to `position: relative` in Bootstrap—whereas a plain `<div>` wrapper MUST add `.position-relative` explicitly so `.stretched-link` stops at card borders!',
            'If a card holds BOTH a card `.stretched-link` AND an interactive Bookmark `<button>` inside, give the Bookmark button `position-relative z-2` so clicking Bookmark does not trigger navigation!'
          ],
          howItWorks: '`.stretched-link::after` expands an absolute pseudo-layer across the nearest containing block (`position: relative`), turning whole cards clickable while leaving text selectable.',
          syntax: `<div class="card">\n  <div class="card-body"><a href="/tracks/bs" class="stretched-link">Bootstrap</a><button class="btn position-relative z-2">Save</button></div>\n</div>`,
          keyRules: ['Verify `position-relative` bounds every `.stretched-link` parent.', 'Elevate nested card action buttons above `.stretched-link` with `.position-relative.z-2`.'],
          commonMistakes: ['Putting `.stretched-link` inside a CSS `transform` or missing `.position-relative` causes one card’s click area to hijack the entire viewport!', 'Omit `overflow: hidden` when rounding video corners without `.overflow-hidden.rounded`.'],
          terminology: [
            { term: '.stretched-link', definition: 'Bootstrap helper expanding a link’s hit target smoothly to its nearest `position: relative` card boundary.' },
            { term: '.ratio-16x9', definition: 'Responsive aspect-ratio container keeping video iframes cleanly scaled without layout shifts.' }
          ],
          code: `<style>.scard{position:relative;border:1px solid #dee2e6;border-radius:10px;padding:12px;font-family:system-ui;background:#fff}.rat{aspect-ratio:16/9;background:linear-gradient(135deg,#0d6efd,#0dcaf0);border-radius:8px;color:#fff;display:grid;place-items:center;font-weight:700;font-size:12px;margin-bottom:8px}.toprow{display:flex;justify-content:space-between;align-items:center}.save{position:relative;z-index:2;padding:3px 8px;border:1px solid #0d6efd;border-radius:6px;background:#fff;color:#0d6efd;font-size:11px;font-weight:700}</style>\n<div class="scard">\n  <div class="rat ratio-16x9">16:9 Ratio Box</div>\n  <div class="toprow"><strong>Track Card (.stretched-link)</strong><button class="save z-2">Save</button></div>\n</div>`,
          expectedOutput: 'Renders 16:9 aspect video frame above clickable card title and elevated Save action button.',
          lineByLine: [
            { line: '.save { position:relative; z-index:2 }', explanation: 'Sits above `.stretched-link::after` so secondary bookmark clicks work independently.' }
          ],
          exercise: {
            title: 'Ratio Media Frame + Nested Action Card',
            question: 'Create a `.position-relative` card containing a `16 / 9` aspect ratio box at top and an elevated `z-index: 2` action button below.',
            requirements: ['Include `aspect-ratio: 16 / 9` rounded container', 'Keep button elevated above stretched layer cleanly'],
            starterCode: `<div class="card">\n  <div>16:9 Video</div>\n  <button>Bookmark</button>\n</div>`,
            hint: 'Add `position:relative` on `.card`, `aspect-ratio:16/9` on video placeholder, and `position:relative;z-index:2` on button.',
            testCases: [{ input: 'ratio', expectedOutput: 'Aspect ratio and elevated button card' }],
            solutionCode: `<style>.c{position:relative;border:1px solid #dee2e6;border-radius:10px;padding:10px;font:12px system-ui}.v{aspect-ratio:16/9;background:#0d6efd;color:#fff;border-radius:8px;display:grid;place-items:center;font-weight:700;margin-bottom:8px}.bk{position:relative;z-index:2;padding:4px 10px;border:1px solid #0d6efd;border-radius:6px;background:#fff;color:#0d6efd;font-weight:700}</style>\n<div class="c"><div class="v">16:9 Embed</div><div style="display:flex;justify-content:space-between;align-items:center"><strong>Lesson Media</strong><button class="bk">Save</button></div></div>`,
            solutionExplanation: 'Prevents stretched-link click swallowing on inner card action triggers.'
          },
          mcqs: [
            { q: 'Why does clicking `<a class="stretched-link">` inside a custom `<div>` hijack clicks across the ENTIRE page sometimes?', opts: ['CSS color', 'The parent `<div>` lacked `position-relative` (unlike `.card` which sets it by default), so `.stretched-link` expanded up to `<body>`!', 'Too much padding', 'Missing JS'], ans: 1, exp: 'Verify `.position-relative` sits explicitly on the target card wrapper.' },
            { q: 'A `.card` has `<a class="stretched-link">` AND `<button class="btn">Bookmark</button>`. Clicking Bookmark opens the link instead—fix?', opts: ['Delete `.stretched-link`', 'Add `.position-relative.z-2` cleanly onto the `<button>` so it sits clickable ABOVE `::after`!', 'Add margin', 'Use `<a>` inside `<a>`'], ans: 1, exp: 'Elevates interactive secondary buttons cleanly while keeping whole card navigation intact.' },
            { q: 'Modern CSS property behind Bootstrap `.ratio.ratio-16x9` helpers cleanly eliminating padding-bottom iframe hacks?', opts: ['`clip-path`', 'Native CSS `aspect-ratio` (`--bs-aspect-ratio`)!', '`object-fit`', '`flex-grow`'], ans: 1, exp: 'Zero layout shift for YouTube/Vimeo/video frames.' },
            { q: 'Important note about `.stretched-link` and screen-reader link announcements?', opts: ['No effect', 'Ensure ONLY a concise link label (`"Open DSA Track"`) carries `.stretched-link`—NEVER wrap a 10-paragraph `<a href>` around giant cards!', 'Adds ARIA', 'Hides badge'], ans: 1, exp: 'Keeps link navigation concise while giving big clickable card mouse targets!' },
            { q: 'Bootstrap helper class turning `<span>Very long course title...</span>` cleanly onto 1 truncated ellipsis line?', opts: ['`.truncate`', '`.text-truncate` (`display: inline-block` or `.d-block` / `.mw-100`)!', '`.text-nowrap` alone', '`.overflow-hidden` alone'], ans: 1, exp: 'Combines `overflow: hidden`, `text-overflow: ellipsis`, and `white-space: nowrap` cleanly.' }
          ]
        },
        {
          id: 'bs-spa-framework-interop',
          title: 'Using Bootstrap Safely with React / Vue / Angular (Zero JS Collisions)',
          chapterTitle: 'Chapter 2: Components & Sass',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Never mix bootstrap.bundle DOM mutations with React state', 'Using React-Bootstrap / ng-bootstrap or native CSS-only', 'Explicit Modal lifecycle cleanup', 'Dynamic imports'],
          shortSummary: 'Avoid Virtual DOM vs Bootstrap DOM fights by choosing either React/Vue-native wrappers (`react-bootstrap`), CSS-only Bootstrap classes + React state, or controlled `.dispose()` refs.',
          whyImportant: 'Letting `bootstrap.bundle.min.js` mutate `class="show"` AND remove DOM elements dynamically while React tries reconciling the same modal triggers hydration/DOM errors!',
          realWorldUse: 'Migrating enterprise React/Angular apps using Bootstrap stylesheets safely without jQuery/DOM clashes.',
          explanation: [
            'Bootstrap JS (`Modal`, `Collapse`) mutates CSS classes and injects `.modal-backdrop` directly onto `document.body` outside React/Vue’s control.',
            'Either: (1) use CSS-only Bootstrap styling controlled cleanly by React/Vue state + native `<dialog>`, (2) mount controlled instances cleanly via `useEffect` + `.dispose()`, or (3) use framework wrappers (`react-bootstrap`, `ng-bootstrap`).'
          ],
          howItWorks: 'Disposing `const modal = Modal.getOrCreateInstance(ref.current); return () => modal.dispose();` prevents orphaned modal backdrops when routes switch fast!',
          syntax: `// Safe CSS-only rule: render Bootstrap classes via React state (no raw data-bs-toggle touching managed DOM!)`,
          keyRules: ['Do NOT let `data-bs-toggle` mutate elements whose `open`/`active` classes React/Vue renders conditionally.', 'Call `instance.dispose()` cleanly in unmount cleanups if using imperative Bootstrap JS classes.'],
          commonMistakes: ['Navigating away while an imperative Bootstrap Modal stays open leaves a frozen dark `.modal-backdrop` blocking clicks forever on the new route!', 'Loading full `bootstrap.bundle.js` alongside React when simple native state toggles handle tabs/modals cleanly.'],
          terminology: [
            { term: 'Orphaned Backdrop Bug', definition: 'Stuck full-screen `.modal-backdrop` left on `<body>` when SPA routes change without calling `modal.hide()` / `dispose()`.' },
            { term: 'CSS-Only Bootstrap', definition: 'Importing strictly Bootstrap CSS/utilities while driving interactive state declaratively in React/Vue/Angular.' }
          ],
          code: `<style>.safe{padding:12px;border:1px solid #dee2e6;border-radius:10px;font:12px/1.5 system-ui}.pill{display:inline-block;padding:2px 8px;border-radius:999px;background:#cfe2ff;color:#084298;font-weight:700;font-size:11px}</style>\n<div class="safe">\n  <span class="pill">CSS-Only + React/Vue State</span>\n  <div style="margin-top:6px">Drive <code>.show</code> &amp; ARIA cleanly in framework state—zero orphaned backdrops!</div>\n</div>`,
          expectedOutput: 'Renders guidance badge explaining conflict-free framework integration with Bootstrap CSS.',
          lineByLine: [
            { line: 'Zero orphaned backdrops', explanation: 'Prevents route transitions from leaving stuck dark overlays over active pages.' }
          ],
          exercise: {
            title: 'Framework-Safe Bootstrap Wrapper Notice',
            question: 'Display an info alert box highlighting `"Use .dispose() on unmount or pure CSS + Framework State"` cleanly.',
            requirements: ['Use accessible `#cfe2ff` info surface with `#084298` ink', 'Display clear concise remediation note'],
            starterCode: `<div role="status">\n  <!-- Safe cleanup tip -->\n</div>`,
            hint: 'Wrap readable copy cleanly inside a Bootstrap info-subtle styled alert.',
            testCases: [{ input: 'interop', expectedOutput: 'Framework-safe Bootstrap alert' }],
            solutionCode: `<style>.inf{padding:10px 12px;background:#cfe2ff;color:#084298;border:1px solid #9ec5fe;border-radius:8px;font:600 12px system-ui}</style>\n<div class="inf" role="status">Always pair Bootstrap CSS with framework state (or call <code>.dispose()</code> on unmount).</div>`,
            solutionExplanation: 'Prevents VDOM/DOM race bugs and orphaned backdrops in SPA routers.'
          },
          mcqs: [
            { q: 'Why does mixing `data-bs-toggle="collapse"` DOM mutations directly inside a React `useState` panel cause bugs?', opts: ['CSS disappears', 'Bootstrap JS mutates `.show` / heights in real DOM behind React’s back, causing reconciler state drift!', 'Fails CORS', 'Adds cookies'], ans: 1, exp: 'Either let React render `.show` declaratively OR isolate via `useEffect` + `.dispose()`.' },
            { q: 'Classic bug when a Bootstrap JS Modal opens inside an SPA page and the user presses Browser Back mid-dialog?', opts: ['CSS reloads', 'Modal DOM vanishes on route switch while `document.body` still retains `.modal-open` (frozen scroll!) and dark `.modal-backdrop`!', 'Auto saves form', 'Focus resets nicely'], ans: 1, exp: 'Dispose/hide inside cleanup OR render native `<dialog>` / framework-managed portals cleanly.' },
            { q: 'Leanest way to use Bootstrap visual styling in React/Vue/Angular apps without loading Bootstrap imperative JS at all?', opts: ['Use jQuery', 'Import strictly `bootstrap/dist/css/bootstrap.min.css` and control tabs, accordions, and modals natively via framework state!', 'Fork Bootstrap', 'Disable CSS'], ans: 1, exp: 'Smaller bundle, zero DOM mutation conflicts, cleaner tests!' },
            { q: 'Wait—does Bootstrap 5 REQUIRE jQuery anymore?', opts: ['Yes v3.6 required', 'No! Bootstrap 5 completely removed jQuery in favor of pure ES Modules!', 'Only for Modals', 'Only in IE'], ans: 1, exp: 'Pure modern vanilla JS cleanly decoupled from jQuery.' },
            { q: 'Popular accessible wrapper packages built specifically for Bootstrap + React or Bootstrap + Angular?', opts: ['`tailwind-merge`', '`react-bootstrap` and `ng-bootstrap`!', '`bootstrap-jquery`', '`sass-loader`'], ans: 1, exp: 'Re-implement Bootstrap JS semantics natively inside React/Angular lifecycle rules.' }
          ]
        },
        {
          id: 'bs-rtl-accessibility-audit',
          title: 'RTL Support (`bootstrap.rtl.css`), Contrast Audits & Accessibility Parity',
          chapterTitle: 'Chapter 2: Components & Sass',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Built-in RTL stylesheet generation', 'Replacing directional mr-/text-right', 'Check Bootstrap btn-warning contrast!', 'Keyboard Escape & focus outlines'],
          shortSummary: 'Ship globally resilient Bootstrap pages with `bootstrap.rtl.min.css`, check Bootstrap `.btn-warning` / `.bg-info` contrast quirks honestly, and preserve keyboard focus.',
          whyImportant: 'Default Bootstrap `.btn-warning` uses dark text on bright yellow—putting `.text-white` manually on `.bg-warning` or `.badge.bg-info` fails WCAG readability completely!',
          realWorldUse: 'Multilingual enterprise portals, Arabic/Hebrew RTL apps, and accessibility audits.',
          explanation: [
            'Bootstrap ships full compiled `bootstrap.rtl.min.css` powered by RTLCSS + logical class names (`ms-`, `pe-`, `text-start`, `float-end`)—simply set `<html lang="ar" dir="rtl">` + swap stylesheet!',
            'Always watch out for Bootstrap `.text-bg-*` utility helpers (`text-bg-warning`, `text-bg-primary`) added in Bootstrap 5.2+: they automatically assign contrasting black OR white ink safely per color!'
          ],
          howItWorks: '`.text-bg-warning` injects `background-color: #ffc107; color: #000;` cleanly instead of risky white-on-yellow unreadable contrast.',
          syntax: `<span class="badge text-bg-warning">Starter Track</span>\n<span class="badge text-bg-primary">Complete</span>`,
          keyRules: ['Use `.text-bg-*` (`text-bg-warning`, `text-bg-info`) for automatic high-contrast foreground text.', 'Keep `dir="rtl"` HTML paired strictly with `bootstrap.rtl.min.css` (and logical `ms-`/`pe-` classes).'],
          commonMistakes: ['Writing `<span class="badge bg-warning text-white">` creates barely readable white-on-yellow text!', 'Using old directional `text-left` / `pl-4` instead of `text-start` / `ps-4`.'],
          terminology: [
            { term: '.text-bg-* Helpers', definition: 'Bootstrap 5.2+ color utilities coupling surface hue cleanly with guaranteed contrasting text color.' },
            { term: 'bootstrap.rtl.min.css', definition: 'RTLCSS-compiled stylesheet automatically mirroring gutters, carousels, and borders for RTL documents.' }
          ],
          code: `<style>.ct{display:flex;gap:8px;padding:12px;border:1px solid #dee2e6;border-radius:10px;font:700 12px system-ui}.warn{background:#ffc107;color:#000;padding:4px 10px;border-radius:999px}.pri{background:#0d6efd;color:#fff;padding:4px 10px;border-radius:999px}</style>\n<div class="ct">\n  <span class="warn text-bg-warning">Starter (Dark Ink!)</span>\n  <span class="pri text-bg-primary">Complete (White Ink)</span>\n</div>`,
          expectedOutput: 'Renders contrast-verified Bootstrap `.text-bg-warning` (black ink) alongside `.text-bg-primary` (white ink).',
          lineByLine: [
            { line: 'background:#ffc107;color:#000', explanation: 'Enforces readable dark ink automatically on bright yellow just like `.text-bg-warning`.' }
          ],
          exercise: {
            title: 'Accessible `.text-bg-*` Badge Pair',
            question: 'Create two pill badges (`text-bg-info` dark ink on `#0dcaf0`, `text-bg-danger` white ink on `#dc3545`) ensuring >= 4.5:1 readability.',
            requirements: ['Match dark `#000` ink on cyan/yellow and `#fff` ink on red/blue', 'Format tidy pill cluster'],
            starterCode: `<div>\n  <span>Info</span>\n  <span>Error</span>\n</div>`,
            hint: 'Use `#0dcaf0`/`#000` and `#dc3545`/`#fff` rounded pill tokens.',
            testCases: [{ input: 'badges', expectedOutput: 'Contrast-safe badge pair' }],
            solutionCode: `<style>.row{display:flex;gap:8px;font:700 12px system-ui}.bi{background:#0dcaf0;color:#000;padding:4px 10px;border-radius:999px}.bd{background:#dc3545;color:#fff;padding:4px 10px;border-radius:999px}</style>\n<div class="row"><span class="bi">Info Tip</span><span class="bd">Action Failed</span></div>`,
            solutionExplanation: 'Prevents illegible white-on-cyan/yellow text contrast failures.'
          },
          mcqs: [
            { q: 'Why did Bootstrap 5.2 introduce `.text-bg-warning` & `.text-bg-info` replacing separate `.bg-warning` badges?', opts: ['Shorter word', 'Automatically pairs yellow/cyan surfaces with DARK black foreground ink instead of illegible white text!', 'Adds shadows', 'Skips Sass'], ans: 1, exp: 'Prevents #1 contrast bug in Bootstrap UIs!' },
            { q: 'Essential pair required cleanly when flipping a Bootstrap site cleanly to Arabic (`dir="rtl"`)?', opts: ['No change needed', 'Load `bootstrap.rtl.min.css` AND replace any lingering `ml-`/`text-left` classes with logical `ms-`/`text-start`!', 'Add `transform: scaleX(-1)`', 'Disable flex'], ans: 1, exp: 'Automatically mirrors padding, carets, and offcanvas edges.' },
            { q: 'Accessibility check for Bootstrap `.btn-outline-info` over pure white `#ffffff` card backgrounds?', opts: ['Always passes', 'Pale `#0dcaf0` cyan text on white falls below 4.5:1 contrast—use `.text-info-emphasis` or `.btn-primary` for text contrast!', 'Needs bold', 'Only mobile issue'], ans: 1, exp: 'Verify actual contrast on outlined pale cyan/warning variants.' },
            { q: 'How does Bootstrap keep `.btn:focus-visible` keyboard outlines accessible cleanly without turning off rings?', opts: ['Sets `outline: 0` blindly', 'Applies `--bs-btn-focus-box-shadow` crisp focus halos strictly around keyboard/programmatic focus!', 'Adds underline', 'Needs JS'], ans: 1, exp: 'Preserve `--bs-focus-ring-color` cleanly inside Sass themes.' },
            { q: 'When styling disabled `<a class="btn btn-primary disabled">` anchor links, mandatory companion ARIA attribute?', opts: ['`disabled` attribute (`<a>` ignores it!)', '`aria-disabled="true"` (plus `tabindex="-1"` cleanly if removed from navigation flow)!', '`readonly`', '`hidden`'], ans: 1, exp: 'HTML `disabled` works ONLY on `<button>`, `<input>`, `<fieldset>`—never `<a>`!' }
          ]
        }
      ]
    },
    {
      id: 'bs-m3-patterns-customization',
      title: 'Module 3: Dashboard Patterns, Sass Maps, Icons & Responsive Tuning',
      description: 'Master Bootstrap admin dashboard shells, Sass $theme-colors customization, Utilities API extensions, Pagination/Breadcrumbs, Spinners, and Bootstrap Icons.',
      topics: [
        {
          id: 'bs-sass-utilities-api',
          title: 'Sass Customization: Extending `$theme-colors` & Utilities API',
          chapterTitle: 'Chapter 3: Advanced Customization',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Adding brand hues into $theme-colors', 'map-merge($theme-colors, ...)', 'Custom utility classes via $utilities', 'Automatic -subtle/-emphasis generation'],
          shortSummary: 'Extend `$theme-colors` via Sass `map-merge` BEFORE `bootstrap/scss/maps` so brand tokens automatically generate `.btn-*`, `.badge`, `.alert`, and `-subtle` classes everywhere.',
          whyImportant: 'Knowing exact Bootstrap 5.3 Sass partial ordering (`functions -> variables -> map-merge($theme-colors) -> maps -> mixins -> utilities`) unlocks full framework-wide custom themes cleanly!',
          realWorldUse: 'Multi-brand admin suites, corporate design systems, and CodePulse custom blue/violet palette builds.',
          explanation: [
            'To add `"indigo": #4f46e5` into Bootstrap cleanly, import `functions` -> `variables` -> update `$theme-colors: map-merge($theme-colors, ("indigo": #4f46e5));` -> import `maps`, `mixins`, `utilities`!',
            'Bootstrap’s `$utilities` API map also lets you toggle `responsive: true` on `.w-25`/`.rounded` or strip bloated unused utilities cleanly.'
          ],
          howItWorks: 'Passing custom hues BEFORE `maps.scss` ensures Bootstrap automatically computes dark shades, subtle backgrounds, and hover states across all components cleanly.',
          syntax: `// After variables, BEFORE maps:\n$theme-colors: map-merge($theme-colors, ("pulse": #2563eb));`,
          keyRules: ['Execute `map-merge($theme-colors, ...)` AFTER `variables.scss` and strictly BEFORE `maps.scss`!', 'Remove unused utilities via `map-remove` or `false` inside `$utilities` when slimming production CSS.'],
          commonMistakes: ['Putting `map-merge($theme-colors, ...)` AFTER importing `maps.scss` generates ZERO `.bg-pulse-subtle` or `.btn-pulse` hover tints cleanly!'],
          terminology: [
            { term: '$theme-colors Map', definition: 'Core Sass map generating `.btn-*`, `.bg-*`, `.alert-*`, and subtle shades uniformly.' },
            { term: 'Utilities API ($utilities)', definition: 'Declarative Sass configuration dictionary controlling all generated Bootstrap atomic helper classes.' }
          ],
          code: `<style>.mapcard{padding:12px;border:1px solid #c7d2fe;background:#eef2ff;color:#312e81;border-radius:10px;font:12px/1.5 system-ui}.btnind{margin-top:8px;padding:6px 12px;border:0;border-radius:6px;background:#4f46e5;color:#fff;font-weight:700}</style>\n<div class="mapcard">\n  <strong>Custom $theme-colors: ("pulse": #4f46e5)</strong><br/>\n  Auto-generated <code>.bg-pulse-subtle</code> + hover states cleanly!\n  <div><button class="btnind">.btn-pulse</button></div>\n</div>`,
          expectedOutput: 'Renders custom indigo subtle card & matching primary CTA compiled via `$theme-colors` `map-merge`.',
          lineByLine: [
            { line: '.btnind #4f46e5 over #eef2ff', explanation: 'Models custom `$theme-colors` button + `-subtle` surface auto-generation.' }
          ],
          exercise: {
            title: 'Custom Brand Theme Token Card',
            question: 'Style a custom teal-themed subtle alert card (`#f0fdfa` background, `#115e59` ink) paired with `#0d9488` primary button.',
            requirements: ['High contrast matching dark teal text on light teal tint', 'Consistent custom button color'],
            starterCode: `<div>\n  <span>Custom $theme-colors Token</span>\n  <button>Apply</button>\n</div>`,
            hint: 'Use `#f0fdfa`/`#115e59` subtle box and `#0d9488`/`#fff` button.',
            testCases: [{ input: 'sasstheme', expectedOutput: 'Custom Bootstrap brand palette' }],
            solutionCode: `<style>.tc{padding:12px;background:#f0fdfa;color:#115e59;border:1px solid #99f6e4;border-radius:10px;font:12px system-ui}.tb{margin-top:8px;padding:6px 12px;background:#0d9488;color:#fff;border:0;border-radius:6px;font-weight:700}</style>\n<div class="tc"><strong>Custom "teal" Palette Token</strong><div><button class="tb">.btn-teal CTA</button></div></div>`,
            solutionExplanation: 'Reflects consistent subtle background + bold solid CTA generated by Bootstrap theme maps.'
          },
          mcqs: [
            { q: 'Exact place in Sass partial imports to merge a new custom `"brand": #2563eb` entry into `$theme-colors` in Bootstrap 5.3?', opts: ['At the very bottom', 'AFTER `variables.scss` and strictly BEFORE `maps.scss`!', 'Inside HTML', 'Above `functions.scss`'], ans: 1, exp: '`maps.scss` derives subtle/emphasis/border maps directly from `$theme-colors`!' },
            { q: 'How do you make Bootstrap’s `.w-50` or `.rounded` utilities generate responsive `.w-md-50` breakpoint variants via Sass?', opts: ['Write 50 CSS classes manually', 'Merge `"width": map-merge(map-get($utilities, "width"), (responsive: true))` before `utilities/api`!', 'Requires Tailwind', 'Invalid in BS5'], ans: 1, exp: 'Utilities API turns any utility responsive in 1 Sass flag.' },
            { q: 'In Bootstrap 5.3, why is importing `maps.scss` separately now required in custom modular Sass builds?', opts: ['Bug', 'Split cleanly from `variables.scss` so `$theme-colors` edits run cleanly BEFORE theme maps compute!', 'Faster font load', 'Enables JS'], ans: 1, exp: 'Solves long-standing Bootstrap 4 variable customization friction cleanly.' },
            { q: 'How do you turn OFF smooth scroll or `.rounded` shadows globally across all components in Sass cleanly?', opts: ['Delete CSS lines manually', 'Set `$enable-rounded: false; $enable-smooth-scroll: false;` above `variables.scss`!', 'Add `!important`', 'Edit JS'], ans: 1, exp: 'Global Sass boolean feature flags cleanly govern entire theme feel.' },
            { q: 'Sass directive preventing unused color rules from bloating CSS if you remove `"info"` / `"light"` cleanly?', opts: ['`map-remove($theme-colors, "light")` (after `variables.scss`, before `maps.scss`)!', '`delete`', '`display: none`', '`trim()`'], ans: 1, exp: 'Prunes unneeded utility permutations cleanly at compile time.' }
          ]
        },
        {
          id: 'bs-breadcrumbs-pagination-progress',
          title: 'Breadcrumbs, Pagination, Progressbars & Skeleton `.placeholder`s',
          chapterTitle: 'Chapter 3: Advanced Customization',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['Semantic breadcrumb aria-label + active item', 'Clean pagination sizing', 'Stacked / striped progressbars', 'Bootstrap placeholder-glow skeletons'],
          shortSummary: 'Build accessible breadcrumbs, crisp `.pagination` links, animated `.progress` completion bars, and native `.placeholder-glow` loading skeletons.',
          whyImportant: 'Bootstrap ships zero-dependency `.placeholder-glow` + `.placeholder col-7` classes right in core CSS—eliminating custom skeleton keyframes completely!',
          realWorldUse: 'Catalog pagination, breadcrumb track navigation, and loading skeletons.',
          explanation: [
            'Wrap breadcrumbs cleanly in `<nav aria-label="breadcrumb"><ol class="breadcrumb"><li class="breadcrumb-item"><a href="/">Home</a></li><li class="breadcrumb-item active" aria-current="page">Bootstrap</li></ol></nav>`.',
            'Use `.placeholder-glow` + `.placeholder.col-6` cleanly matching card line widths while waiting on async fetches!'
          ],
          howItWorks: 'Updating `.breadcrumb` divider cleanly takes one inline CSS variable `--bs-breadcrumb-divider: ">";` with zero Sass recompilation.',
          syntax: `<p class="placeholder-glow"><span class="placeholder col-7 rounded"></span></p>`,
          keyRules: ['Wrap `<ol class="breadcrumb">` inside `<nav aria-label="breadcrumb">` and mark active crumb `aria-current="page"`.', 'Match `aria-valuenow` cleanly on `.progress` + `.progress-bar`.'],
          commonMistakes: ['Putting `aria-valuenow` solely visually on `<div style="width: 60%">` without `role="progressbar"` (in v5.2+ put ARIA attrs on `.progress` wrapper cleanly!).', 'Wrapping breadcrumbs inside `<ul>` or plain `<div>` instead of ordered `<ol>` list.'],
          terminology: [
            { term: '.placeholder-glow', definition: 'Built-in Bootstrap skeleton shimmer animation applied seamlessly to grid `.col-*` bars.' },
            { term: 'Breadcrumb Landmark', definition: '`<nav aria-label="breadcrumb">` + `<ol>` list marking navigation depth with `aria-current="page"`.' }
          ],
          code: `<style>.bc{font:12px system-ui;padding:10px 12px;border:1px solid #dee2e6;border-radius:10px}.olist{display:flex;gap:6px;list-style:none;padding:0;margin:0 0 10px;color:#6c757d}.lk{color:#0d6efd;text-decoration:none}.skbar{height:10px;border-radius:6px;background:#ced4da;margin-bottom:6px}</style>\n<div class="bc">\n  <nav aria-label="breadcrumb"><ol class="olist"><li><a class="lk" href="#">Tracks</a></li><li>/</li><li style="color:#212529;font-weight:700" aria-current="page">Bootstrap</li></ol></nav>\n  <div class="skbar" style="width:58%"></div><div class="skbar" style="width:82%;background:#e9ecef"></div>\n</div>`,
          expectedOutput: 'Renders accessible breadcrumb trail paired cleanly above `.placeholder` skeleton bars.',
          lineByLine: [
            { line: 'nav aria-label="breadcrumb" -> ol', explanation: 'Follows exact WAI-ARIA ordered breadcrumb specification.' }
          ],
          exercise: {
            title: 'Accessible Breadcrumb + Pagination Footer',
            question: 'Create a semantic `<nav aria-label="breadcrumb">` holding an ordered `<ol>` path (`Home / Web / Bootstrap`) with bold active leaf.',
            requirements: ['Use `<nav aria-label="breadcrumb">` and `<ol>`', 'Mark final active item with `aria-current="page"`'],
            starterCode: `<nav>\n  <ol><li>Home</li><li>Bootstrap</li></ol>\n</nav>`,
            hint: 'Add `display:flex;gap:6px;list-style:none` and highlight the final `<li>` with bold ink.',
            testCases: [{ input: 'bc', expectedOutput: 'Accessible breadcrumb path' }],
            solutionCode: `<style>.ol{display:flex;gap:6px;list-style:none;padding:8px 12px;margin:0;border:1px solid #dee2e6;border-radius:8px;font:12px system-ui}</style>\n<nav aria-label="breadcrumb"><ol class="ol"><li><a href="#" style="color:#0d6efd">Home</a></li><li>/</li><li style="font-weight:700" aria-current="page">Bootstrap</li></ol></nav>`,
            solutionExplanation: 'Pairs clear hierarchy separators with accessible navigation landmarks cleanly.'
          },
          mcqs: [
            { q: 'Built-in Bootstrap 5 class family rendering shimmering card skeleton placeholders cleanly without external libs?', opts: ['`.skeleton-wave`', '`.placeholder-glow` (wrapping `<span class="placeholder col-6">`)!', '`.shimmer-box`', '`.loading-bar`'], ans: 1, exp: 'Uses standard `.col-*` grid widths seamlessly.' },
            { q: 'In Bootstrap 5.3 `.progress` bars, which element holds `role="progressbar" aria-valuenow="75"` cleanly per docs?', opts: ['Put on `<body>`', 'Outer `.progress` wrapper (`<div class="progress" role="progressbar" aria-valuenow="75">`), NOT just inner width child!', 'Inside `<span>`', 'Not needed'], ans: 1, exp: 'Allows `.progress-bar` inner fill to shrink/expand smoothly around accessible track!' },
            { q: 'Cleanest Bootstrap CSS variable overriding breadcrumb `/` separator to `>` without Sass edits?', opts: ['JavaScript DOM replace', '`style="--bs-breadcrumb-divider: \'>\';"` right on `<nav>`!', 'Edit `bootstrap.min.css`', 'Put `>` in every `<li>`'], ans: 1, exp: 'Also supports SVG data-URIs seamlessly.' },
            { q: 'Why wrap `<ol class="breadcrumb">` inside `<nav aria-label="breadcrumb">` rather than a generic `<div>`?', opts: ['Smaller CSS', 'Gives screen readers a named Breadcrumb landmark and semantic ordered depth!', 'Adds blue links', 'Centers nav'], ans: 1, exp: 'Matches WAI-ARIA Authoring Practices exactly.' },
            { q: 'Pagination accessibility attributes inside `<nav aria-label="Track pages"><ul class="pagination">` on current active page `<li>`?', opts: ['`aria-selected="true"`', '`.active` + `aria-current="page"` cleanly on the current `<li class="page-item active" aria-current="page">`!', '`disabled`', '`hidden`'], ans: 1, exp: 'Clearly tells blind users which page number is currently active.' }
          ]
        },
        {
          id: 'bs-dashboard-grid-patterns',
          title: 'Admin Dashboard Shells: Fixed Sidebar + Scrollable Workspace',
          chapterTitle: 'Chapter 3: Advanced Customization',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Offcanvas-md responsive admin rail', 'min-vh-100 full-screen flex layout', 'Sticky top bar z-1020 layering', 'Mobile-safe overflow wrapping'],
          shortSummary: 'Build full-height Bootstrap dashboards pairing a persistent `.offcanvas-lg` left sidebar with a scrolling main column inside `.container-fluid`.',
          whyImportant: 'Mixing `.fixed-top` navbars and `.vh-100` sidebars without accounting for header height pushes dashboard buttons off bottom viewports unless wrapped cleanly in Flex columns!',
          realWorldUse: 'Admin analytics studios, CRM sidebars, and internal operations dashboards.',
          explanation: [
            'Combine a sticky `.sticky-top` top bar above a `.row` housing an `.offcanvas-lg` navigation rail (`col-lg-3 col-xl-2`) and fluid main workspace (`col-lg-9 col-xl-10`).',
            'Use `.min-vh-100.d-flex.flex-column` on root shells with `.mt-auto` pushing footers cleanly down to bottom even on sparse pages!'
          ],
          howItWorks: 'Desktop renders the sidebar seamlessly inline via `.offcanvas-lg` grid tracks while phones reveal a crisp clean drawer button.',
          syntax: `<div class="min-vh-100 d-flex flex-column"><header class="sticky-top">...</header><main class="flex-grow-1">...</main></div>`,
          keyRules: ['Keep root wrappers cleanly `.min-vh-100.d-flex.flex-column` so short pages never float footers mid-screen.', 'Use Bootstrap `z-*` scale (`z-3`) cleanly over custom huge z-indices.'],
          commonMistakes: ['Putting `overflow-hidden` cleanly over sticky nav containers breaks `.sticky-top` behavior!'],
          terminology: [
            { term: 'Sticky Footer Flex', definition: 'Root `.min-vh-100.d-flex.flex-column` + `.flex-grow-1` main container pinning footers naturally to screen bottom.' },
            { term: 'Responsive Rail', definition: '`.offcanvas-lg` navigation acting as fixed desktop column and slide-over mobile drawer.' }
          ],
          code: `<style>.bsapp{border:1px solid #dee2e6;border-radius:12px;overflow:hidden;font:12px system-ui}.top{padding:8px 12px;background:#f8f9fa;border-bottom:1px solid #dee2e6;font-weight:800;display:flex;justify-content:space-between}.body{display:grid;grid-template-columns:82px 1fr}.rail{background:#fff;border-right:1px solid #dee2e6;padding:8px;color:#495057;font-weight:600}.cnt{padding:10px}</style>\n<div class="bsapp">\n  <header class="top"><span>Admin Studio</span><span style="color:#0d6efd">Menu</span></header>\n  <div class="body"><aside class="rail">Overview<br/>Users<br/>Logs</aside><main class="cnt"><strong>Main Metrics</strong><div style="color:#6c757d;font-size:11px;margin-top:4px">Responsive shell inside container-fluid</div></main></div>\n</div>`,
          expectedOutput: 'Renders cohesive Bootstrap dashboard header + sidebar rail + content panel.',
          lineByLine: [
            { line: 'grid-template-columns:82px 1fr', explanation: 'Simulates desktop inline `.offcanvas-lg` grid rail paired with fluid workspace.' }
          ],
          exercise: {
            title: 'Sticky-Footer & Sidebar Dashboard Shell',
            question: 'Construct a full-shell `.container` card holding a top header bar, split sidebar/main content middle, and crisp bottom footer row.',
            requirements: ['Header + 2-column center + clean footer row', 'Legible border dividers separating regions'],
            starterCode: `<div>\n  <header>Header</header>\n  <div>Body</div>\n  <footer>Footer</footer>\n</div>`,
            hint: 'Nest a 2-column `.body` between bordered top `<header>` and bottom `<footer>`.',
            testCases: [{ input: 'shell', expectedOutput: 'Bootstrap 3-region admin shell' }],
            solutionCode: `<style>.sh{border:1px solid #dee2e6;border-radius:10px;overflow:hidden;font:12px system-ui}.hd,.ft{padding:7px 10px;background:#f8f9fa;font-weight:700}.hd{border-bottom:1px solid #dee2e6}.ft{border-top:1px solid #dee2e6;color:#6c757d;font-weight:500}.bd{display:grid;grid-template-columns:76px 1fr}.as{padding:8px;border-right:1px solid #dee2e6}.mn{padding:8px}</style>\n<div class="sh"><header class="hd">Admin</header><div class="bd"><aside class="as">Nav</aside><main class="mn">Workspace</main></div><footer class="ft">Footer anchored cleanly</footer></div>`,
            solutionExplanation: 'Separates persistent admin navigation, workspace content, and footer cleanly.'
          },
          mcqs: [
            { q: 'Two Bootstrap utility classes pinning a `<footer>` cleanly to the bottom of short empty pages WITHOUT overlapping long pages?', opts: ['`fixed-bottom`', 'Put `d-flex flex-column min-vh-100` on wrapper + `flex-grow-1` on `<main>` (or `mt-auto` on `<footer>`)!', '`sticky-bottom`', '`position-absolute bottom-0`'], ans: 1, exp: '`fixed-bottom` overlaps tall page content awkwardly; Flexbox stays natural!' },
            { q: 'Why does `.offcanvas-lg` beat maintaining separate desktop `<aside>` + mobile `<nav>` trees?', opts: ['Uses Tailwind', 'Single semantic HTML tree acts inline at `>= 992px` and automatically converts to an accessible modal drawer under `992px`!', 'Deletes CSS', 'Needs React'], ans: 1, exp: 'Zero duplicate link lists or out-of-sync menus.' },
            { q: 'Note Bootstrap’s built-in `z-index` convention inside `sticky-top` vs `.modal` vs `.toast`?', opts: ['All equal `1`', '`sticky-top` (`1020`) < `offcanvas` (`1045`) < `modal` (`1055`) < `toast`/`tooltip` (`1080–1090`)!', 'Random', 'Modals sit below nav'], ans: 1, exp: 'Well-calibrated layering avoids toast/modal collisions cleanly.' },
            { q: 'What bug appears if a page applies `.sticky-top` to a sub-toolbar AFTER an unclosed `.overflow-hidden` ancestor?', opts: ['Text turns blue', 'Sticky stops working because `overflow: hidden` traps sticky scroll context!', 'Disables click', 'Hides header'], ans: 1, exp: 'Keep outer page ancestors free of `overflow: hidden` cleanly.' },
            { q: 'Cleanest grid ratio for a wide data console + compact filter panel in Bootstrap?', opts: ['`col-1` / `col-11`', '`col-lg-3` (25% sidebar) + `col-lg-9` (75% workspace)!', '`col-6` / `col-6`', '`col-12` both'], ans: 1, exp: 'Spacious workspace room without squishing filters.' }
          ]
        },
        {
          id: 'bs-icons-media-spinners',
          title: 'Bootstrap Icons (`currentColor`), Accessible Spinners & Focus Helpers',
          chapterTitle: 'Chapter 3: Advanced Customization',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['Inline SVG Bootstrap Icons vs font icon pitfalls', 'Accessible spinner-border inside loading buttons', 'focus-ring utility in BS 5.3+', 'vr vertical dividers'],
          shortSummary: 'Pair inline crisp Bootstrap SVG Icons (`fill="currentColor"`), accessible loading `.spinner-border` buttons, and modern `.focus-ring` helpers.',
          whyImportant: 'Using `.spinner-border` on a saving button without `<span class="visually-hidden">Loading...</span>` leaves blind users hearing silence during waits.',
          realWorldUse: 'Async save buttons, clean icon-text gaps, vertical toolbar `.vr` hairlines, and form focus tuning.',
          explanation: [
            'Inline SVG icons inheriting `fill="currentColor"` load zero extra font files, render sharp on 4K displays, and adapt seamlessly across `data-bs-theme="dark"`.',
            'Use Bootstrap 5.3 `.focus-ring` + `--bs-focus-ring-color` cleanly on custom keyboard-accessible elements.'
          ],
          howItWorks: '`<div class="vr"></div>` injects a clean `1px` currentColor vertical separator inside Flex toolbars without empty borders.',
          syntax: `<button class="btn btn-primary" disabled><span class="spinner-border spinner-border-sm" aria-hidden="true"></span> <span role="status">Saving...</span></button>`,
          keyRules: ['Include `aria-hidden="true"` on visual `.spinner-border` icons when visible/sr-only status text explains loading.', 'Prefer inline `<svg>` Bootstrap Icons for crisp themeable rendering without blocking icon webfonts.'],
          commonMistakes: ['Putting `aria-hidden` around BOTH spinner AND visible text leaves button unannounced!', 'Loading entire 1,800-icon font stylesheet when only 12 inline SVG icons are used.'],
          terminology: [
            { term: '.vr (Vertical Rule)', definition: 'Built-in Bootstrap helper creating clean `1px` flex-aligned vertical dividers inside toolbars.' },
            { term: '.focus-ring', definition: 'Bootstrap 5.3 helper removing default outline cleanly while painting customizable `--bs-focus-ring-color` glow.' }
          ],
          code: `<style>.spinbox{display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border-radius:8px;background:#0d6efd;color:#fff;font:600 13px system-ui;opacity:.85}.dot{width:14px;height:14px;border:2px solid rgba(255,255,255,.4);border-top-color:#fff;border-radius:999px}</style>\n<button class="spinbox" disabled>\n  <span class="dot" aria-hidden="true"></span>\n  <span role="status">Saving Draft...</span>\n</button>`,
          expectedOutput: 'Renders accessible loading CTA button showing crisp spinner border beside status text.',
          lineByLine: [
            { line: 'aria-hidden="true" on .dot + role="status"', explanation: 'Communicates "Saving Draft..." cleanly without announcing spinner icon clutter.' }
          ],
          exercise: {
            title: 'Accessible Loading Submit CTA & Icon Row',
            question: 'Create a disabled loading `<button disabled>` showing a clean circular spinner indicator (`aria-hidden="true"`) beside visible `"Submitting..."` label.',
            requirements: ['Disable button cleanly during in-flight state', 'Pair hidden visual spinner with accessible status text'],
            starterCode: `<button disabled>\n  Submitting...\n</button>`,
            hint: 'Add inline flex layout with circular border dot (`aria-hidden="true"`) and visible label.',
            testCases: [{ input: 'spinner', expectedOutput: 'Accessible loading CTA button' }],
            solutionCode: `<style>.ld{display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border-radius:8px;border:0;background:#0d6efd;color:#fff;opacity:.8;font:600 12px system-ui}.sp{width:12px;height:12px;border:2px solid rgba(255,255,255,.35);border-top-color:#fff;border-radius:999px}</style>\n<button class="ld" disabled><span class="sp" aria-hidden="true"></span><span role="status">Submitting...</span></button>`,
            solutionExplanation: 'Prevents duplicate submits cleanly while informing assistive screen readers.'
          },
          mcqs: [
            { q: 'Why prefer inline SVG Bootstrap Icons (`fill="currentColor"`) over loading the full `@import "bootstrap-icons.css"` icon font for 10 icons?', opts: ['Larger CSS', 'Zero network icon-font blocking request, instant crisp vector paint, and automatic inheritance of `text-primary` / dark-mode CSS `color`!', 'Works offline only', 'Smaller SVG paths'], ans: 1, exp: 'Saves ~100 KB font download on mobile devices.' },
            { q: 'In `<button disabled><span class="spinner-border spinner-border-sm" aria-hidden="true"></span> Saving...</button>`, why put `aria-hidden="true"` on the spinner?', opts: ['Hides visual animation', 'Pure CSS border animation carries no spoken information—visible/sr-only text communicates status clearly!', 'Speeds paint', 'Disables click'], ans: 1, exp: 'Also add `<span class="visually-hidden">Loading...</span>` if icon-only spinner has no visible label!' },
            { q: 'One-word Bootstrap helper adding clean vertical hairlines inside a Flexbox toolbar without manual `border-end` margin math?', opts: ['`<div class="divider">`', '`<div class="vr"></div>`!', '`<hr vertical>`', '`<span class="line">`'], ans: 1, exp: 'Matches `<hr>` styling vertically cleanly inside Flex containers.' },
            { q: 'Bootstrap 5.3 helper overriding keyboard outline box-shadow color cleanly (`--bs-focus-ring-color`)?', opts: ['`.outline-none`', '`.focus-ring` (optionally `.focus-ring-primary`, `.focus-ring-danger`)!', '`.ring-0`', '`.no-focus`'], ans: 1, exp: 'Consistent high-visibility focus polish across buttons, cards, and custom checkboxes.' },
            { q: 'What happens if you use `<span class="badge bg-info">` with default `font-size` without considering dark mode or white text?', opts: ['Works always', 'Default cyan needs black text (`text-bg-info`), otherwise contrast fails badly!', 'Turns invisible', 'Sorts list'], ans: 1, exp: 'Stick cleanly to `.text-bg-*` utilities.' }
          ]
        },
        {
          id: 'bs-performance-bundle-audit',
          title: 'Bootstrap Production Auditing, CSS Tree-Shaking & Modern Parity',
          chapterTitle: 'Chapter 3: Advanced Customization',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Customizing Sass imports cleanly', 'Modular ESM JS imports', 'Eliminating legacy BS3/BS4 classes', 'Mobile 360px zero-overflow audit'],
          shortSummary: 'Trim unused Bootstrap Sass modules and JS plugins in production builds, purge legacy Bootstrap 4 class names (`ml-auto`, `badge-pill`), and audit responsive viewports cleanly.',
          whyImportant: 'Shipping the full prebuilt CDN `bootstrap.min.css` + unused JS when using only 20% of components wastes mobile bandwidth needlessly.',
          realWorldUse: 'Fast Lighthouse scores on Bootstrap production sites and legacy BS4-to-BS5 cleanups.',
          explanation: [
            'Audit markup cleanly for lingering Bootstrap 4 relics (`ml-*`, `mr-*`, `pl-*`, `pr-*`, `data-toggle`, `form-group`, `badge-primary`, `close`) which render silently unstyled in Bootstrap 5!',
            'Import individual JS modules (`import { Modal, Dropdown } from "bootstrap"`) and targeted Sass components so Rollup/Vite drops unused Scrollspy/Carousel code cleanly.'
          ],
          howItWorks: 'Keeping strictly `.container` -> `.row` -> `.col-*` hierarchy and `.table-responsive` wrappers stops 95% of mobile overflow defects cleanly.',
          syntax: `// Purge BS4 -> BS5: ml->ms | mr->me | badge-pill->rounded-pill | form-group->mb-3 | data-toggle->data-bs-toggle`,
          keyRules: ['Verify zero BS4-only deprecated classes linger after upgrades.', 'Import only needed Sass partials & JS plugins in bundled production apps.'],
          commonMistakes: ['Writing `class="ml-3 form-group btn-block"` in Bootstrap 5 silently renders completely unstyled layout spacing!', 'Putting `.container` -> `.col` WITHOUT `.row` breaks column padding alignment cleanly.'],
          terminology: [
            { term: 'BS4 -> BS5 Class Audit', definition: 'Checking upgraded templates for removed v4 classes (`ml-*`, `form-group`, `badge-*`, `btn-block`, `sr-only`).' },
            { term: 'Modular Partial Imports', definition: 'Selecting exact Bootstrap Sass components rather than importing unused Carousels/Scrollspy everywhere.' }
          ],
          code: `<style>.aud{padding:12px;border:1px solid #dee2e6;border-radius:10px;font:12px/1.6 system-ui}.rowline{display:flex;justify-content:space-between;border-bottom:1px solid #f1f3f5;padding:4px 0}.rowline:last-child{border-bottom:0}.ok{color:#0f5132;font-weight:700}</style>\n<div class="aud">\n  <div class="rowline"><span>BS4 <code>ml-auto</code></span><span class="ok">&rarr; ms-auto</span></div>\n  <div class="rowline"><span>BS4 <code>btn-block</code></span><span class="ok">&rarr; d-grid gap-2</span></div>\n  <div class="rowline"><span>BS4 <code>sr-only</code></span><span class="ok">&rarr; visually-hidden</span></div>\n</div>`,
          expectedOutput: 'Renders clean Bootstrap 4 -> 5.3 migration cheat table.',
          lineByLine: [
            { line: 'ms-auto / d-grid gap-2 / visually-hidden', explanation: 'Documents top silent BS4 class pitfalls caught during audits.' }
          ],
          exercise: {
            title: 'BS5 Clean Migration Verification Box',
            question: 'Display a neat comparison table mapping two deprecated Bootstrap 4 classes (`data-toggle`, `badge-pill`) to their valid Bootstrap 5 replacements (`data-bs-toggle`, `rounded-pill`).',
            requirements: ['Use semantic `<table>` with clear headers', 'Highlight verified Bootstrap 5 replacements cleanly'],
            starterCode: `<table>\n  <!-- BS4 vs BS5 mapping -->\n</table>`,
            hint: 'Add clean table headers (`Old BS4`, `Modern BS5`) and green replacement cells.',
            testCases: [{ input: 'audit5', expectedOutput: 'BS4 to BS5 audit table' }],
            solutionCode: `<style>.tb{width:100%;border-collapse:collapse;font:12px system-ui;border:1px solid #dee2e6}.tb th,.tb td{padding:7px 10px;border-bottom:1px solid #e9ecef;text-align:left}.tb th{background:#f8f9fa}</style>\n<table class="tb"><thead><tr><th>Old BS4</th><th>Modern BS5</th></tr></thead><tbody><tr><td><code>data-toggle</code></td><td style="color:#0f5132;font-weight:700">data-bs-toggle</td></tr><tr><td><code>badge-pill</code></td><td style="color:#0f5132;font-weight:700">rounded-pill</td></tr></tbody></table>`,
            solutionExplanation: 'Prevents silent unstyled classes cleanly during Bootstrap upgrades.'
          },
          mcqs: [
            { q: 'Why did `<button class="btn btn-primary btn-block">` and `<div class="form-group">` render broken unstyled spacing in Bootstrap 5?', opts: ['Need Popper.js', 'Both `.btn-block` and `.form-group` were REMOVED in Bootstrap 5 cleanly in favor of `.d-grid.gap-2` and `.mb-3`!', 'Blocked CORS', 'CSS disabled'], ans: 1, exp: 'Utility spacing replaced legacy form-group wrappers completely!' },
            { q: 'Modular JavaScript import avoiding bundling Carousel, Scrollspy, and Collapse when a project ONLY needs Modals?', opts: ['Load jQuery', '`import Modal from "bootstrap/js/dist/modal";`!', 'CDN bundle only', 'Disable tree-shaking'], ans: 1, exp: 'Bundlers drop every unused Bootstrap JS plugin automatically!' },
            { q: 'Official Bootstrap replacement for `<span class="badge badge-primary badge-pill">` in Bootstrap 5?', opts: ['`tag-primary`', '`badge text-bg-primary rounded-pill`!', '`pill-blue`', '`bg-pill`'], ans: 1, exp: 'Clean utility composition paired with high-contrast ink.' },
            { q: 'Rule for `.container`, `.row`, `.col` nesting preventing mystery `24px` horizontal scrollbar glitches on phones?', opts: ['Put `m-4` on `.row`', 'Wrap `.row` cleanly inside `.container` (or `.container-fluid`) and place content strictly inside `.col-*`!', 'Never use `.col`', 'Add `position: fixed`'], ans: 1, exp: 'Balances exact negative/positive gutter padding math.' },
            { q: 'What removes Bootstrap’s Sass runtime CSS overhead when combining Bootstrap with PurgeCSS / Vite?', opts: ['No pruning possible', 'Tailor Sass component imports first (dropping Accordion/Carousel) and configure PurgeCSS safelisting dynamic `.show`/`.collapsing` classes cleanly!', 'Inline `style`', 'Disable variables'], ans: 1, exp: 'CRITICAL: always safelist runtime-toggled classes (`.show`, `.fade`, `.collapsing`, `.modal-backdrop`) if running CSS purgers!' }
          ]
        }
      ]
    },
    {
      id: 'bs-m4-architecture-reliability',
      title: 'Module 4: Architecture, Theme Tuning, Accessibility & Migration Mastery',
      description: 'Dive deep into Bootstrap CSS variable overrides, responsive offcanvas patterns, ARIA keyboard guarantees, zero-CLS embeds, and Sass build pipelines.',
      topics: [
        {
          id: 'bs-css-variables-runtime',
          title: 'Runtime CSS Custom Properties (`--bs-*`) & Scoped Component Overrides',
          chapterTitle: 'Chapter 4: Deep Systems & Reliability',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Component-scoped --bs-btn-* variables', 'Avoiding !important specificity wars', 'Dynamic brand theming without Sass rebuild', 'Custom CSS var tokens'],
          shortSummary: 'Skin individual Bootstrap navbars, cards, and buttons at runtime via local `--bs-*` CSS variables rather than writing brittle `!important` specificity overrides.',
          whyImportant: 'Writing `.my-btn.btn-primary { background: #4f46e5 !important; }` breaks hover/active/disabled states cleanly, whereas overriding `--bs-btn-bg` updates everything uniformly!',
          realWorldUse: 'Multi-tenant white-label portals, live theme customizers, and clean component styling without full Sass compiles.',
          explanation: [
            'In Bootstrap 5.3+, components consume clean scoped CSS vars like `--bs-card-border-radius`, `--bs-btn-bg`, `--bs-btn-hover-bg`, and `--bs-navbar-color`.',
            'Setting scoped custom classes `.btn-brand { --bs-btn-bg: #2563eb; --bs-btn-hover-bg: #1d4ed8; --bs-btn-color: #fff; }` integrates seamlessly with sizing `.btn-sm` and disabled states!'
          ],
          howItWorks: 'Scoped CSS variables compute directly inside native `.btn` rules without altering selector specificity weights or clobbering `.disabled`.',
          syntax: `.btn-brand { --bs-btn-bg: #2563eb; --bs-btn-hover-bg: #1d4ed8; --bs-btn-color: #fff; --bs-btn-hover-color: #fff; }`,
          keyRules: ['Use `--bs-*` CSS variables on custom variant classes instead of brittle `!important` style hacks.', 'Remember to set hover/active/border `--bs-btn-*` pairs together cleanly.'],
          commonMistakes: ['Overriding only `background-color` on `.btn-primary` leaves jarring Bootstrap default blue on `:hover`, `:focus`, and `:active`!', 'Putting `--bs-body-bg` inside a nested div without realizing inner utilities read scoped vars too cleanly.'],
          terminology: [
            { term: '--bs-btn-* API', definition: 'Component-local CSS variables controlling background, hover, border, and ink cleanly across `.btn` states.' },
            { term: 'Zero-!important Override', definition: 'Customizing Bootstrap styles cleanly via `--bs-*` vars instead of escalating specificity wars.' }
          ],
          code: `<style>.brand-btn{--bs-btn-bg:#2563eb;--bs-btn-border:#1d4ed8;--bs-btn-color:#fff;background:var(--bs-btn-bg);border:1px solid var(--bs-btn-border);color:var(--bs-btn-color);padding:8px 14px;border-radius:8px;font:700 13px system-ui}.cardvar{--bs-card-radius:14px;border:1px solid #cbd5e1;border-radius:var(--bs-card-radius);padding:12px;font-family:system-ui}</style>\n<div class="cardvar">\n  <div style="font-size:12px;color:#475569;margin-bottom:8px">Custom Radius & Button Styled Cleanly via --bs-* Vars</div>\n  <button class="brand-btn">.btn-brand Token Button</button>\n</div>`,
          expectedOutput: 'Renders custom `--bs-card-radius` container and `.btn-brand` `--bs-*` styled CTA cleanly.',
          lineByLine: [
            { line: '--bs-btn-bg:#2563eb', explanation: 'Customizes component look without fighting hover/active CSS specificity.' }
          ],
          exercise: {
            title: 'Scoped `--bs-btn` Variable Variant',
            question: 'Create a `.btn-custom` button using CSS custom properties `--btn-bg: #0f766e` and `--btn-ink: #ffffff` with clean rounded spacing.',
            requirements: ['Consume custom variables (`var(--btn-bg)`, `var(--btn-ink)`) cleanly', 'Maintain crisp accessible contrast'],
            starterCode: `<style>\n  /* .btn-custom vars */\n</style>\n<button class="btn-custom">Brand CTA</button>`,
            hint: 'Declare `--btn-bg: #0f766e; --btn-ink: #ffffff;` directly on `.btn-custom`.',
            testCases: [{ input: 'bsvar', expectedOutput: 'Scoped CSS variable button' }],
            solutionCode: `<style>.btn-custom{--btn-bg:#0f766e;--btn-ink:#ffffff;background:var(--btn-bg);color:var(--btn-ink);border:0;padding:8px 14px;border-radius:8px;font:700 13px system-ui}</style>\n<button class="btn-custom">Brand Variable CTA</button>`,
            solutionExplanation: 'Demonstrates clean zero-`!important` component skinning using CSS custom properties.'
          },
          mcqs: [
            { q: 'Why does `.my-btn { background-color: teal !important; }` feel sloppy in Bootstrap 5.3 compared to overriding `--bs-btn-bg`?', opts: ['No hover support', 'Raw `background-color !important` freezes flat color on `:hover`/`:active`/`:disabled`, whereas overriding `--bs-btn-*` vars integrates every state cleanly!', 'Fails Safari', 'Breaks grid'], ans: 1, exp: 'Custom variant classes inheriting `.btn` + `--bs-btn-*` stay 100% ergonomic.' },
            { q: 'Which Bootstrap 5.3 root attribute flips all scoped `--bs-*` theme variables globally without switching stylesheets?', opts: ['`class="dark"` alone', '`data-bs-theme="dark"` on `<html>` (or individual subtrees)!', '`theme-mode="night"`', '`dark-css`'], ans: 1, exp: 'Native multi-mode support right out of the box.' },
            { q: 'If overriding `.card` border-radius on ONE feature section cleanly via CSS variables, set which var?', opts: ['`--radius-md`', '`--bs-card-border-radius: 1.25rem;`!', '`--bs-box-round`', '`--card-curve`'], ans: 1, exp: 'Every Bootstrap component exposes scoped `--bs-<comp>-*` variables.' },
            { q: 'Advantage of CSS variables (`--bs-*`) over Sass variables (`$primary`)?', opts: ['Smaller color palette', 'CSS variables update dynamically AT RUNTIME (user theme sliders, brand pickers, dark toggles) without re-running Sass compilation!', 'Faster build only', 'Required for HTML'], ans: 1, exp: 'Combine Sass build-time pruning with CSS-variable runtime flexibility.' },
            { q: 'Wait—when using `<div class="bg-primary bg-opacity-25">`, which CSS mechanism powers opacity modulation in Bootstrap 5?', opts: ['Hardcoded 100 classes', 'Internal `--bs-bg-opacity: 0.25;` CSS custom property consumed cleanly inside `rgba(var(--bs-primary-rgb), var(--bs-bg-opacity))`!', 'PNG overlay', 'Opacity filter'], ans: 1, exp: 'Separate `-rgb` numeric tuples enable live opacity composition.' }
          ]
        },
        {
          id: 'bs-forms-accessibility-advanced',
          title: 'Input Masking, Checkboxes/Radios, Range Sliders & Screen Reader Forms',
          chapterTitle: 'Chapter 4: Deep Systems & Reliability',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Grouping checks in <fieldset><legend>', 'aria-describedby help text wiring', 'Inline .form-check-inline spacing', 'Accessible range labels'],
          shortSummary: 'Group Bootstrap `.form-check` radios cleanly inside semantic `<fieldset><legend>`, link `.form-text` guidance via `aria-describedby`, and maintain accessible form spacing.',
          whyImportant: 'Multiple `<input type="radio">` options rendered loose without `<fieldset><legend>` lose their shared prompt question ("Choose Experience Level:") for screen-reader users!',
          realWorldUse: 'Multi-choice quizzes, checkout shipping method pickers, and billing toggles.',
          explanation: [
            'Wrap radio/checkbox groups cleanly inside `<fieldset><legend class="fs-6 fw-semibold">Plan Tier</legend>...</fieldset>` so screen readers speak the group question cleanly.',
            'Connect `.form-text` helper captions directly via `aria-describedby="pwHelp"` cleanly alongside explicit `<label for>` associations.'
          ],
          howItWorks: '`<legend>` acts as the accessible group label automatically read cleanly when focus enters the first radio option inside `<fieldset>`.',
          syntax: `<fieldset><legend class="fs-6 fw-bold">Plan</legend><div class="form-check">...</div></fieldset>`,
          keyRules: ['Wrap radio & checkbox sets cleanly inside `<fieldset><legend>`.', 'Wire `.form-text` hints cleanly via `aria-describedby`.'],
          commonMistakes: ['Putting shared group prompt inside `<p>Select Plan:</p>` outside `<fieldset>`—screen readers only read `"Starter radio button"` without context!'],
          terminology: [
            { term: 'Fieldset & Legend', definition: 'Semantic HTML pair providing shared question context to screen readers navigating grouped radio/checkbox options.' },
            { term: '.form-text + aria-describedby', definition: 'Linking helper instructions cleanly so assistive tech reads password/format rules on field focus.' }
          ],
          code: `<style>.fs{border:1px solid #dee2e6;border-radius:10px;padding:10px 12px;font:12px system-ui;margin:0}.lgnd{font-weight:700;padding:0 6px;color:#0f172a;font-size:12px}.opt{display:flex;align-items:center;gap:6px;margin-top:5px}</style>\n<fieldset class="fs">\n  <legend class="lgnd">Difficulty Level</legend>\n  <label class="opt"><input type="radio" name="lvl" checked /> Beginner</label>\n  <label class="opt"><input type="radio" name="lvl" /> Advanced</label>\n</fieldset>`,
          expectedOutput: 'Renders semantic `<fieldset><legend>` radio group with clean Bootstrap spacing.',
          lineByLine: [
            { line: '<fieldset><legend>Difficulty Level</legend>', explanation: 'Announces "Difficulty Level" group prompt automatically across every radio input.' }
          ],
          exercise: {
            title: 'Accessible Radio Group Fieldset',
            question: 'Create a `<fieldset>` with visible `<legend>Track Mode</legend>` containing two labeled `<input type="radio" name="mode">` options cleanly.',
            requirements: ['Use `<fieldset>` + `<legend>` cleanly', 'Bind `<label>` to each radio control'],
            starterCode: `<fieldset>\n  <legend>Track Mode</legend>\n  <!-- 2 radio labels -->\n</fieldset>`,
            hint: 'Wrap `<input type="radio" name="mode" /> Label` inside clean `<label>` rows.',
            testCases: [{ input: 'fieldset', expectedOutput: 'Semantic radio group' }],
            solutionCode: `<style>.f{border:1px solid #dee2e6;border-radius:8px;padding:10px;font:12px system-ui}.l{display:flex;align-items:center;gap:6px;margin-top:4px}</style>\n<fieldset class="f"><legend style="font-weight:700">Track Mode</legend><label class="l"><input type="radio" name="mode" checked /> Guided</label><label class="l"><input type="radio" name="mode" /> Sandbox</label></fieldset>`,
            solutionExplanation: 'Ensures both mouse users and assistive tech receive shared radio question context.'
          },
          mcqs: [
            { q: 'Why wrap radio button groups (`Beginner` / `Pro`) inside `<fieldset><legend>` rather than a plain `<div><p>`?', opts: ['Adds blue glow', 'Screen readers announce `<legend>` context automatically when focusing the radio options inside!', 'Enables `checked`', 'Prevents CSS reset'], ans: 1, exp: 'Standard WCAG 1.3.1 grouping rule for radios & checkboxes.' },
            { q: 'Correct way to connect `<div id="pwHelp" class="form-text">Min 8 chars</div>` to `<input type="password">`?', opts: ['Nothing needed', 'Add `aria-describedby="pwHelp"` directly onto the `<input>`!', 'Use `title`', 'Put inside `<label>`'], ans: 1, exp: 'Speaks helper rule right after the field label.' },
            { q: 'How do Bootstrap checkboxes/radios align nicely horizontal on one row?', opts: ['`<br>` removal', 'Add `.form-check-inline` onto each `.form-check` wrapper!', '`.row` on input', '`.text-inline`'], ans: 1, exp: 'Spacing and inline alignment handled seamlessly.' },
            { q: 'Bootstrap 5 class styling custom `<input type="range">` sliders cross-browser cleanly?', opts: ['`.form-slider`', '`.form-range`!', '`.input-range`', '`.bs-range`'], ans: 1, exp: 'Uniform clean thumb & track styling across Chrome, Firefox, and Safari.' },
            { q: 'Why wrap multiple related inputs inside `.input-group` sparingly—never stuffing entire multi-row forms inside one giant `.input-group`?', opts: ['No grid', '`.input-group` treats horizontal siblings as one merged single control—keep it cleanly to 1 input + icon/button addon!', 'Disables form submit', 'Slower JS'], ans: 1, exp: 'Keeps mobile wrapping and validation messages readable.' }
          ]
        },
        {
          id: 'bs-grid-complex-nesting',
          title: 'Complex Responsive Grids, Offsets, Reordering & Container Wrapping',
          chapterTitle: 'Chapter 4: Deep Systems & Reliability',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Nested .row inside .col-* cleanly', 'Auto-sizing col-auto vs flex-grow', 'Offset centering offset-md-2', 'Responsive gutter scaling g-2 g-lg-4'],
          shortSummary: 'Master nested Bootstrap grids cleanly (`col > row > col`), auto-width `.col-auto` tracks, centered `.offset-md-*` columns, and breakpoint-scaled gutters (`g-2 g-lg-4`).',
          whyImportant: 'Nesting a `.row` inside another `.row` directly without an intermediate `.col-*` destroys horizontal padding alignment across nested components!',
          realWorldUse: 'Multi-tier magazine layouts, centered form pages (`col-lg-6 mx-auto`), and filter + grid splits.',
          explanation: [
            'Clean centering shortcut: skip manual offset math (`col-md-6 offset-md-3`) whenever `.col-md-6.mx-auto` inside `.row.justify-content-center` centers cleanly!',
            'Scale gutters dynamically (`row g-2 g-lg-4`) so mobile keeps generous horizontal room while big desktops enjoy airy gaps!'
          ],
          howItWorks: 'Putting `.row` strictly inside a `.col-*` cancels out nested horizontal padding neatly so nested inner edges align flush with outer cards.',
          syntax: `<div class="row justify-content-center"><div class="col-12 col-md-8 col-lg-6">Centered Card</div></div>`,
          keyRules: ['Nest `.row` strictly inside a `.col-*`, NEVER directly inside another `.row`!', 'Scale gutters softly with viewport size (`g-2 g-lg-4`) for phone ergonomics.'],
          commonMistakes: ['Mixing `.col-12 .col-md-8 .offset-md-2` when `<div class="row justify-content-center"><div class="col-12 col-md-8">` is cleaner & less error-prone!'],
          terminology: [
            { term: 'justify-content-center .row', definition: 'Flexbox column centering avoiding brittle asymmetric `offset-*` math across breakpoints.' },
            { term: 'Responsive Gutter Scaling', definition: 'Using `g-2 g-md-3 g-xl-4` so tight phones keep precious card space while desktops breathe.' }
          ],
          code: `<style>.og{padding:10px;border:1px solid #dee2e6;border-radius:10px;font:12px system-ui}.ctr{max-width:210px;margin:0 auto;background:#eff6ff;border:1px solid #bfdbfe;color:#1e40af;padding:10px;border-radius:8px;text-align:center;font-weight:700}</style>\n<div class="og">\n  <div class="ctr">Centered col-8 Grid Box (justify-content-center)</div>\n</div>`,
          expectedOutput: 'Renders crisp centered sub-column card inside padded parent container.',
          lineByLine: [
            { line: 'max-width:210px;margin:0 auto', explanation: 'Models centered responsive `col-md-8` column inside `justify-content-center` row.' }
          ],
          exercise: {
            title: 'Centered Login Form Column Box',
            question: 'Center a narrow `max-width: 240px` form card cleanly inside an outer padded container using `margin: 0 auto` (or Flexbox `justify-content: center`).',
            requirements: ['Center inner card cleanly inside outer container', 'Include clean title & sample input field'],
            starterCode: `<div class="container">\n  <div>Login Box</div>\n</div>`,
            hint: 'Wrap box with `margin: 0 auto; max-width: 240px` inside outer container.',
            testCases: [{ input: 'centercol', expectedOutput: 'Centered form card column' }],
            solutionCode: `<style>.ct{padding:12px;background:#f8f9fa;border-radius:10px;font:12px system-ui}.bx{max-width:240px;margin:0 auto;background:#fff;border:1px solid #dee2e6;border-radius:8px;padding:10px;text-align:center}</style>\n<div class="ct"><div class="bx"><strong>Sign In</strong><div style="margin-top:6px;padding:5px;border:1px solid #ced4da;border-radius:6px;color:#6c757d">user@codepulse.dev</div></div></div>`,
            solutionExplanation: 'Creates balanced centered form columns cleanly on wide screens while expanding nicely on mobile.'
          },
          mcqs: [
            { q: 'Rule whenever nesting a second Bootstrap `.row` INSIDE an outer grid column?', opts: ['Put `.row` straight in `.row`', 'Always wrap child `.row` INSIDE a parent `.col-*` (`row -> col -> row -> col`) so gutters align cleanly!', 'Only use `.container` inside', 'Set `g-0` always'], ans: 1, exp: 'Parent `.col` padding balances nested `.row` negative margins symmetrically!' },
            { q: 'Cleaner modern Bootstrap way to center a 6-column login card horizontally rather than `offset-md-3`?', opts: ['Add dummy empty `.col-3`', '`<div class="row justify-content-center"><div class="col-12 col-md-6">...`!', '`float-center`', '`text-center` on outer'], ans: 1, exp: 'Adapts cleanly across all breakpoints (`col-md-8 col-lg-5`) with zero broken offsets!' },
            { q: 'What width does `<div class="col-auto">` compute in a Bootstrap `.row`?', opts: ['Equal split of remaining width', 'Shrinks tightly strictly around its natural inner content width (great for icons/buttons beside `.col` fluid text)!', 'Always 1/12', '100% wide'], ans: 1, exp: 'Pair `.col-auto` + `.col` effortlessly for clean flexible split rows.' },
            { q: 'Benefit of `row g-2 g-lg-4` on a mobile-first catalog grid?', opts: ['No effect', 'Tighter `8px` gutters keep precious card width on 360px phones while expanding comfortably to `24px` gaps on desktops!', 'Breaks IE', 'Faster paint'], ans: 1, exp: 'Responsive spacing scales with available canvas size.' },
            { q: 'If two columns total `col-8` + `col-6` = `14 > 12` inside one `.row`, what happens automatically in Bootstrap?', opts: ['Horizontal overflow crash', 'Because `.row` uses `flex-wrap: wrap`, `.col-6` cleanly wraps down onto a fresh second line!', 'Shrinks both to 50%', 'Throws console error'], ans: 1, exp: 'Safe wrap fallback when exceeding 12 column units.' }
          ]
        },
        {
          id: 'bs-scrollspy-spinners-toasts-ux',
          title: 'Scrollspy Docs, Live-Region Toasts & Reducing Layout Shift',
          chapterTitle: 'Chapter 4: Deep Systems & Reliability',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Scrollspy rootMargin docs sync', 'Toast aria-live + container stack', 'Zero-CLS navbar/image height sizing', 'Clean toast close delay rules'],
          shortSummary: 'Build accessible stacked `.toast-container` notifications cleanly with `aria-live="polite"`, sync documentation headings smoothly with Scrollspy, and avoid layout jumps.',
          whyImportant: 'Toasts lacking `role="status"`/`aria-live="polite"` vanish silently for blind users—and dismissing actionable Undo toasts too quickly violates WCAG timing rules.',
          realWorldUse: 'Save confirmation banners, interactive course documentation TOCs, and workspace feedback trays.',
          explanation: [
            'Wrap stacked corner alerts inside `<div class="toast-container position-fixed bottom-0 end-0 p-3">` with `role="status" aria-live="polite" aria-atomic="true"` on the toast!',
            'If a toast contains an interactive `"Undo"` button, set `data-bs-autohide="false"` cleanly so keyboard users have ample time to reach and press Undo!'
          ],
          howItWorks: 'Bootstrap 5 Scrollspy internally runs native `IntersectionObserver` cleanly instead of laggy continuous `window.scroll` polling!',
          syntax: `<div class="toast" role="status" aria-live="polite" aria-atomic="true" data-bs-autohide="false">...</div>`,
          keyRules: ['Set `data-bs-autohide="false"` on toasts holding action buttons.', 'Specify `aria-live="polite"` for confirmations and reserve `role="alert"` (`assertive`) strictly for urgent errors.'],
          commonMistakes: ['Multiple fixed toasts stacked on top of exact same `bottom-0 end-0` coordinate unless grouped inside `.toast-container`!', 'Omit explicit `tabindex="0"` / root container sizing on Scrollspy sections.'],
          terminology: [
            { term: '.toast-container', definition: 'Stacking wrapper cleanly spacing multiple corner Bootstrap `.toast` alerts vertically.' },
            { term: 'IntersectionObserver Scrollspy', definition: 'Bootstrap 5 Scrollspy engine highlighting active TOC anchors passively without scroll listener lag.' }
          ],
          code: `<style>.tray{padding:10px;background:#f8f9fa;border:1px solid #dee2e6;border-radius:10px;font:12px system-ui}.tst{background:#fff;border:1px solid #dee2e6;border-radius:8px;box-shadow:0 6px 16px rgba(0,0,0,.08);overflow:hidden}.th{display:flex;justify-content:space-between;padding:6px 10px;border-bottom:1px solid #f1f3f5;font-weight:700}.tb{padding:8px 10px;color:#212529}</style>\n<div class="tray">\n  <div class="tst" role="status" aria-live="polite" aria-atomic="true">\n    <div class="th"><span>CodePulse</span><span style="color:#6c757d">just now</span></div>\n    <div class="tb">Notes synced cleanly (aria-live="polite").</div>\n  </div>\n</div>`,
          expectedOutput: 'Renders structured Bootstrap `.toast` header & polite live-region body preview.',
          lineByLine: [
            { line: 'role="status" aria-live="polite" aria-atomic="true"', explanation: 'Guarantees spoken notification without stealing user focus cleanly.' }
          ],
          exercise: {
            title: 'Polite Actionable Toast Card',
            question: 'Create an accessible `role="status"` toast card displaying `"Bookmark Removed"` alongside an explicit `"Undo"` button inside.',
            requirements: ['Use `role="status"` + `aria-live="polite"`', 'Include interactive Undo action button cleanly'],
            starterCode: `<div role="status">\n  <span>Removed</span>\n  <button>Undo</button>\n</div>`,
            hint: 'Add `aria-live="polite" aria-atomic="true"`, clean header, and bordered Undo button.',
            testCases: [{ input: 'toast', expectedOutput: 'Polite actionable toast' }],
            solutionCode: `<style>.ts{border:1px solid #dee2e6;border-radius:8px;padding:10px;background:#fff;font:12px system-ui;display:flex;justify-content:space-between;align-items:center}.un{padding:4px 10px;border:1px solid #0d6efd;border-radius:6px;background:#fff;color:#0d6efd;font-weight:700}</style>\n<div class="ts" role="status" aria-live="polite" aria-atomic="true"><span>Bookmark Removed</span><button type="button" class="un">Undo</button></div>`,
            solutionExplanation: 'Preserves accessible speech timing and keyboard-reachable recovery actions.'
          },
          mcqs: [
            { q: 'Why wrap stacked floating corner Toasts inside `<div class="toast-container">`?', opts: ['Adds dark mode', 'Stacks multiple consecutive `.toast` cards neatly with clean gaps instead of overlapping identically on one corner pixel!', 'Requires jQuery', 'Disables clicks'], ans: 1, exp: 'Cleanly stacks notifications vertically out-of-the-box.' },
            { q: 'Important setting on a `.toast` containing an interactive `"Undo Delete"` button cleanly?', opts: ['Set delay to 500ms', 'Set `data-bs-autohide="false"` so slow/keyboard users do not lose the button mid-navigation!', 'Set `opacity-50`', 'Use `role="none"`'], ans: 1, exp: 'Honors WCAG 2.2.1 Timing Adjustable.' },
            { q: 'Bootstrap 5 performance upgrade behind Scrollspy navigation sync compared to BS4?', opts: ['Runs 60fps interval', 'Switched cleanly to native passive `IntersectionObserver`!', 'Disables smooth scroll', 'Server-side checks'], ans: 1, exp: 'Eliminates continuous scroll-listener CPU churn on long documentation pages.' },
            { q: 'Why use `role="status" aria-live="polite"` instead of `role="alert"` on routine confirmation Toasts ("Settings saved")?', opts: ['Smaller font', '`polite` waits smoothly for current screen-reader sentence to finish rather than aggressively interrupting users mid-word!', 'Works offline only', 'Adds green border'], ans: 1, exp: 'Reserve assertive `role="alert"` strictly for critical errors.' },
            { q: 'Which Bootstrap helper class prevents `<img class="img-fluid">` inside `.card-img-top` from overflowing horizontally?', opts: ['`w-1000`', '`.img-fluid` (`max-width: 100%; height: auto;`)!', '`.img-block` alone', '`.float-none`'], ans: 1, exp: 'Add explicit HTML `width`/`height` alongside `.img-fluid` for zero CLS.' }
          ]
        },
        {
          id: 'bs-production-qa-checklist',
          title: 'Bootstrap Production Security, CSP, Accessibility & Responsive Checklist',
          chapterTitle: 'Chapter 4: Deep Systems & Reliability',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['CSP SVG data-URI navbar fix!', 'SRI integrity hashes on CDNs', 'Color contrast across subtle/dark', 'Zero horizontal mobile scroll'],
          shortSummary: 'Catch sneaky Bootstrap production traps—including Content Security Policy blocking Bootstrap’s inline `data:image/svg+xml` navbar/checkbox SVGs unless configured cleanly!',
          whyImportant: 'Enabling a strict CSP `img-src \'self\';` in production suddenly makes EVERY Bootstrap `.form-check-input` tick, accordion chevron, and `.navbar-toggler-icon` disappear invisibly!',
          realWorldUse: 'Production security hardening, SRI CDN integrity verification, and WCAG sign-off audits.',
          explanation: [
            'Bootstrap encodes `.form-check` ticks, `<select>` arrows, `.accordion-button` chevrons, and `.navbar-toggler-icon` natively via `background-image: url("data:image/svg+xml,...")`—so strict CSP policies must either allow `img-src \'self\' data:` or override those vars with hosted `.svg` icons!',
            'When using CDN `<script src="...">` / `<link>`, always include exact `integrity="sha384-..." crossorigin="anonymous"` Subresource Integrity (SRI) attributes.'
          ],
          howItWorks: 'Bundle Bootstrap cleanly inside Vite/Webpack locally when possible so zero external CDN availability or latency risks touch your users!',
          syntax: `<!-- CSP note: allow data: in img-src OR override --bs-accordion-btn-icon cleanly with /icons/chevron.svg -->`,
          keyRules: ['Bundle Bootstrap via npm/Vite rather than external CDNs (or include exact SRI `integrity` hashes).', 'Verify strict CSP `img-src` compatibility so `data:image/svg+xml` icons never silently vanish in prod!'],
          commonMistakes: ['Deploying strict `img-src \'self\'` CSP without checking Bootstrap checkboxes & navbar toggles—making them completely invisible!', 'Omitting `integrity="..."` when linking public JSDelivr CDNs.'],
          terminology: [
            { term: 'Data-URI SVG CSP Trap', definition: 'Strict `img-src \'self\'` Content Security Policy silently blocking Bootstrap CSS `url("data:image/svg+xml...")` icons.' },
            { term: 'SRI (Subresource Integrity)', definition: 'Cryptographic SHA-384 verification ensuring external CDN files were never tampered with.' }
          ],
          code: `<style>.sec{padding:12px;border:1px solid #dee2e6;border-radius:10px;font:12px/1.5 system-ui}.ok{color:#0f5132;font-weight:700}.warn{color:#664d03;background:#fff3cd;padding:4px 8px;border-radius:6px;margin-top:6px}</style>\n<div class="sec">\n  <div class="ok">&#10003; Self-hosted Vite bundle (or CDN + SRI hash)</div>\n  <div class="warn">CSP Check: Verify navbar-toggler / form-check data:image/svg+xml icons render!</div>\n</div>`,
          expectedOutput: 'Renders production Bootstrap security & CSP compatibility reminder card.',
          lineByLine: [
            { line: 'Verify navbar-toggler / form-check data:image/svg+xml', explanation: 'Highlights #1 silent production failure when strict CSP locks down `img-src`.' }
          ],
          exercise: {
            title: 'Production Security & CSP Summary Card',
            question: 'Display a neat 2-item production sign-off notice showing `"SRI / Local Bundle OK"` and `"CSP SVG Check Passed"` cleanly.',
            requirements: ['Format clean bordered card', 'Use high-contrast accessible ink cleanly'],
            starterCode: `<div>\n  <div>SRI / Local Bundle OK</div>\n</div>`,
            hint: 'Wrap two crisp status rows inside a subtle bordered alert/card box.',
            testCases: [{ input: 'csp', expectedOutput: 'Bootstrap CSP & SRI check card' }],
            solutionCode: `<style>.bx{padding:10px 12px;border:1px solid #a3cfbb;background:#d1e7dd;color:#0f5132;border-radius:8px;font:700 12px system-ui;display:grid;gap:4px}</style>\n<div class="bx"><div>&#10003; Self-Hosted Bundle / SRI Verified</div><div>&#10003; CSP Icons &amp; Checkbox Ticks Tested</div></div>`,
            solutionExplanation: 'Verifies core production reliability traps on deployed Bootstrap applications.'
          },
          mcqs: [
            { q: 'Why can enabling strict CSP `img-src \'self\';` in production suddenly make Bootstrap checkboxes, accordion arrows, and hamburger toggles vanish invisibly?', opts: ['Missing font', 'Bootstrap embeds those icons via CSS `url("data:image/svg+xml,...")`—blocked cleanly by `img-src \'self\'` unless `data:` or hosted SVG overrides are configured!', 'JS crash', 'Wrong grid'], ans: 1, exp: 'Test production CSP policies locally on checkboxes, selects, and navbars before launch!' },
            { q: 'Security attribute REQUIRED anytime a production app loads Bootstrap CSS/JS from a public CDN?', opts: ['`defer`', '`integrity="sha384-..." crossorigin="anonymous"` (SRI)!', '`async`', '`title`'], ans: 1, exp: 'Blocks compromised CDN payload tampering cleanly in browsers.' },
            { q: 'Best practice eliminating CDN outage and external latency risk cleanly in Vite/Next/Webpack apps?', opts: ['Copy CDN HTML blindly', 'Install `bootstrap` via npm and bundle cleanly as self-hosted hashed static CSS/JS!', 'Inline `<style>`', 'Load twice'], ans: 1, exp: 'Zero third-party DNS lookup + enables Sass pruning.' },
            { q: 'Why check `<div class="modal">` in DevTools DOM when testing React/Bootstrap apps across routes?', opts: ['Check font size', 'Ensure route changes call `.hide()` / `.dispose()` so stale `.modal-backdrop` never freezes scroll on the next page!', 'Count lines', 'Clear `localStorage`'], ans: 1, exp: 'Prevents frozen unclickable SPA screens cleanly.' },
            { q: 'Cleanest fix if `.btn-outline-warning` label text looks pale/unreadable on crisp white `#ffffff` surfaces?', opts: ['Add underline', 'Avoid faint yellow text on white—use solid `.btn-warning` (dark ink on gold) or `.text-warning-emphasis`!', 'Make uppercase', 'Decrease padding'], ans: 1, exp: 'Ensures >= 4.5:1 WCAG AA readability cleanly.' }
          ]
        },
        {
          id: 'bs-accordions-tabs-js',
          title: 'Interactive Accordions, Tabs & Collapse Accessibility Wiring',
          chapterTitle: 'Chapter 4: Deep Systems & Reliability',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['accordion-button aria-expanded sync', 'nav-tabs keyboard Arrow support', 'Preventing duplicate #id collapse bugs', 'data-bs-parent group coordination'],
          shortSummary: 'Wire accessible `.accordion` and `.nav-tabs` markup with unique panel IDs, `aria-controls`, and proper keyboard Arrow parity.',
          whyImportant: 'Copy-pasting an accordion template with identical `id="collapseOne"` across dynamic loop items causes clicking Card #3 to open Card #1 unexpectedly!',
          realWorldUse: 'FAQ sections, syllabus modules, and multi-tab editor workspaces.',
          explanation: [
            'Always interpolate unique record IDs cleanly (`id="collapse-${mod.id}"`, `data-bs-target="#collapse-${mod.id}"`, `aria-controls="collapse-${mod.id}"`) inside `.accordion` loops!',
            'Bootstrap native Tab JS automatically implements roving `tabindex` + `ArrowLeft`/`ArrowRight` keyboard navigation when given `role="tablist"` & `role="tab"`!'
          ],
          howItWorks: 'Clicking an `.accordion-button` updates height transition + `aria-expanded` seamlessly while optional `data-bs-parent` closes sibling items cleanly.',
          syntax: `<button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#m1" aria-expanded="true" aria-controls="m1">Module 1</button>`,
          keyRules: ['Generate strictly unique panel `id` attributes inside dynamic accordion/tab loops.', 'Always wire `aria-controls` + `aria-expanded` cleanly on custom toggles.'],
          commonMistakes: ['Duplicate static `id="collapseOne"` inside `forEach` / `.map()` loops breaks click targets cleanly!'],
          terminology: [
            { term: 'Loop-Unique Target ID', definition: 'Scoped DOM identifier (`#mod-${id}`) ensuring `data-bs-target` & `aria-controls` open exact panels.' },
            { term: 'Tablist Roving Keyboard', definition: 'Built-in Bootstrap Tab plugin Arrow-key navigation between `role="tab"` buttons.' }
          ],
          code: `<style>.acc{border:1px solid #dee2e6;border-radius:10px;overflow:hidden;font:12px system-ui}.hd{padding:9px 12px;background:#cfe2ff;color:#084298;font-weight:700;display:flex;justify-content:space-between}.bd{padding:10px 12px;background:#fff;color:#212529;border-top:1px solid #dee2e6}</style>\n<div class="acc">\n  <div class="hd" aria-expanded="true"><span>Module 1: Unique ID #mod-1</span><span>&#9652;</span></div>\n  <div class="bd">Active expanded accordion body cleanly wired via aria-controls!</div>\n</div>`,
          expectedOutput: 'Renders crisp active Bootstrap `.accordion` header & body panel with clean open contrast.',
          lineByLine: [
            { line: 'background:#cfe2ff;color:#084298', explanation: 'Mirrors Bootstrap active `.accordion-button:not(.collapsed)` blue highlight cleanly.' }
          ],
          exercise: {
            title: 'Accessible `.accordion` Item Panel',
            question: 'Create an accordion item card holding an interactive `<button type="button" aria-expanded="true" aria-controls="panel-1">` header and matching `<div id="panel-1">` body.',
            requirements: ['Wire `aria-expanded` + `aria-controls` directly to `id="panel-1"`', 'Highlight open header clearly'],
            starterCode: `<div class="accordion">\n  <button type="button">Header</button>\n  <div>Body</div>\n</div>`,
            hint: 'Add `aria-expanded="true" aria-controls="panel-1"` on button and `id="panel-1"` on panel.',
            testCases: [{ input: 'acc', expectedOutput: 'Accessible accordion card' }],
            solutionCode: `<style>.ac{border:1px solid #dee2e6;border-radius:8px;overflow:hidden;font:12px system-ui}.bt{width:100%;text-align:left;padding:8px 12px;border:0;background:#cfe2ff;color:#084298;font-weight:700}.pn{padding:8px 12px;border-top:1px solid #dee2e6}</style>\n<div class="ac"><button type="button" class="bt" aria-expanded="true" aria-controls="panel-1">Module Syllabus</button><div id="panel-1" class="pn">Expanded content panel cleanly synced.</div></div>`,
            solutionExplanation: 'Preserves keyboard toggle semantics and accurate screen-reader expanded state.'
          },
          mcqs: [
            { q: 'Why does clicking Accordion Item #4 accidentally open Item #1 when beginners `.map()` Bootstrap accordion markup?', opts: ['CSS error', 'Hardcoded duplicate `id="collapseOne"` on every looped item causes `data-bs-target="#collapseOne"` to match the FIRST DOM node!', 'Wrong color', 'Needs Popper'], ans: 1, exp: 'Interpolate unique entity IDs (`id="mod-${id}"`) cleanly per iteration.' },
            { q: 'What keyboard shortcut does Bootstrap’s `.nav-tabs` JS implement automatically once `role="tablist"` & `role="tab"` are set?', opts: ['Tab across all items', 'Roving `ArrowLeft`/`ArrowRight` + `Home`/`End` navigation cleanly!', 'Escape closes', 'Space deletes'], ans: 1, exp: 'Full ARIA tab keyboard compliance out-of-the-box.' },
            { q: 'Class applied automatically onto `.accordion-button` ONLY while its target `.collapse` panel is closed?', opts: ['`.hidden`', '`.collapsed` (reverses chevron rotation smoothly via CSS)!', '`.closed`', '`.inactive`'], ans: 1, exp: 'Note initial closed HTML accordions should include `.collapsed` on the `<button>`.' },
            { q: 'Why avoid animating `.collapse` on tables (`<tr>`) directly?', opts: ['Too fast', 'Browser table rows do not clip height transitions cleanly—wrap inner cell `<div>`s or swap visibility directly!', 'Fails dark mode', 'Skips focus'], ans: 1, exp: 'Classic CSS height-animation quirk avoided on wrapper divs.' },
            { q: 'Wait—when building custom collapses cleanly in React/Vue without Bootstrap JS, which HTML native element replaces JS collapse completely?', opts: ['`<section>`', '`<details><summary>...</summary>...</details>`!', '`<fieldset>`', '`<blockquote>`'], ans: 1, exp: 'Built-in zero-JS accessibility in every browser.' }
          ]
        },
        {
          id: 'bs-buttons-groups-sizing',
          title: 'Button Groups, Responsive Toolbars, Split Dropdowns & Outlines',
          chapterTitle: 'Chapter 4: Deep Systems & Reliability',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['btn-group role="group" aria-label', 'Vertical btn-group-vertical on mobile', 'Segmented radio pill toggles', 'Crisp outline contrast'],
          shortSummary: 'Group related toolbar controls cleanly inside `<div class="btn-group" role="group" aria-label="...">`, switching stacked vs segmented cleanly across viewports.',
          whyImportant: 'Raw ungrouped button clusters look cluttered—`.btn-group` merges adjacent inner radii cleanly while preserving distinct keyboard focus rings (`z-index` boost on `:focus`).',
          realWorldUse: 'View switches (`Grid` / `List`), pagination controls, and code editor toolbars (`Run` / `Reset`).',
          explanation: [
            'Always label button groups cleanly: `<div class="btn-group" role="group" aria-label="View mode">`.',
            'When rendering toggle switches (`Grid` vs `List`), pair `<input type="radio" class="btn-check">` + `<label class="btn btn-outline-primary">` cleanly for native keyboard radio parity!'
          ],
          howItWorks: 'Bootstrap boosts `.btn:focus` / `.btn:hover` `z-index` inside `.btn-group` cleanly so shared inner 1px borders highlight crisply on all 4 sides!',
          syntax: `<div class="btn-group" role="group" aria-label="Editor actions">\n  <button type="button" class="btn btn-primary">Run</button>\n  <button type="button" class="btn btn-outline-secondary">Reset</button>\n</div>`,
          keyRules: ['Give every `.btn-group` a descriptive `aria-label` alongside `role="group"`.', 'Check outline button contrast cleanly against dark and light surfaces (`btn-outline-secondary` on dark needs `btn-outline-light`!).'],
          commonMistakes: ['Putting `.btn-group` holding 6 wide text buttons on 360px screens causes horizontal clipping cleanly fixed by `.flex-wrap` or `.btn-group-vertical`!', 'Using `<div class="btn">` without `<button>` or keyboard parity.'],
          terminology: [
            { term: '.btn-group', definition: 'Merged segmented button cluster collapsing interior border-radii cleanly.' },
            { term: '.btn-check Segmented Radio', definition: 'Hidden accessible `<input type="radio">` paired cleanly with toggle `.btn` label styling.' }
          ],
          code: `<style>.grp{display:inline-flex;border-radius:8px;overflow:hidden;border:1px solid #0d6efd;font:700 12px system-ui}.gb1{padding:6px 12px;border:0;background:#0d6efd;color:#fff}.gb2{padding:6px 12px;border:0;background:#fff;color:#0d6efd}</style>\n<div class="grp" role="group" aria-label="View toggle">\n  <button type="button" class="gb1" aria-pressed="true">Grid</button>\n  <button type="button" class="gb2" aria-pressed="false">List</button>\n</div>`,
          expectedOutput: 'Renders segmented Bootstrap `.btn-group` view toggle with active blue fill and clean white outline pair.',
          lineByLine: [
            { line: 'role="group" aria-label="View toggle"', explanation: 'Groups related toggle buttons cleanly for assistive screen readers.' }
          ],
          exercise: {
            title: 'Segmented Grid / List `.btn-group` Toggle',
            question: 'Create a merged `role="group"` button cluster holding two crisp `<button type="button">` toggles (`Preview` active `#0d6efd`, `Code` outline white).',
            requirements: ['Use `role="group"` + `aria-label`', 'Visual active vs outline contrast cleanly merged'],
            starterCode: `<div role="group">\n  <button type="button">Preview</button>\n  <button type="button">Code</button>\n</div>`,
            hint: 'Wrap in `display:inline-flex;border:1px solid #0d6efd;border-radius:8px;overflow:hidden`.',
            testCases: [{ input: 'btngrp', expectedOutput: 'Segmented toggle button group' }],
            solutionCode: `<style>.gp{display:inline-flex;border:1px solid #0d6efd;border-radius:8px;overflow:hidden;font:700 12px system-ui}.a{padding:6px 12px;border:0;background:#0d6efd;color:#fff}.b{padding:6px 12px;border:0;background:#fff;color:#0d6efd}</style>\n<div class="gp" role="group" aria-label="Mode"><button type="button" class="a" aria-pressed="true">Preview</button><button type="button" class="b" aria-pressed="false">Code</button></div>`,
            solutionExplanation: 'Provides clear active segmented feedback cleanly inside compact mobile toolbars.'
          },
          mcqs: [
            { q: 'Why does Bootstrap’s `.btn-group .btn:focus` dynamically bump `z-index` cleanly?', opts: ['Slow animation', 'Keeps the 4-sided focus halo visibly crisp cleanly on top instead of clipping underneath the neighboring button!', 'Adds gradient', 'Needed for forms'], ans: 1, exp: 'Tiny polish keeping adjacent borders sharp cleanly!' },
            { q: 'Required ARIA attributes on `<div class="btn-group">` wrapping related filter buttons?', opts: ['`role="navigation"`', '`role="group"` + `aria-label="Filter controls"`!', '`aria-hidden`', '`tabindex="0"`'], ans: 1, exp: 'Identifies grouped toolbar controls cleanly to screen readers.' },
            { q: 'Mobile fix when 4 wide buttons inside `.btn-group` overflow horizontally past a `360px` phone?', opts: ['Shrink font to 7px', 'Use `.btn-toolbar.flex-wrap.gap-2` or responsive `.btn-group-vertical` cleanly!', 'Use `overflow: hidden`', 'Remove labels'], ans: 1, exp: 'Never slice off right-hand toolbar buttons cleanly on narrow screens.' },
            { q: 'Accessible toggle state attribute on `<button type="button">` inside a button toolbar (e.g. Bold/Filter active)?', opts: ['`checked`', '`aria-pressed="true"` (matching `.active` class)!', '`disabled`', '`selected`'], ans: 1, exp: 'Signals toggle button pressed state cleanly.' },
            { q: 'Bootstrap size modifier classes shrinking or enlarging buttons consistently across `.btn-group`?', opts: ['`.btn-tiny` / `.btn-big`', '`.btn-group-sm` and `.btn-group-lg` directly on the group container!', '`.scale-sm`', '`.fs-1`'], ans: 1, exp: 'Uniformly sizes all inner child buttons in 1 class.' }
          ]
        },
        {
          id: 'bs-typography-overflow-truncate',
          title: 'Typography Helpers (`lh-*`, `fs-*`), `text-break` & Overflow Fixes',
          chapterTitle: 'Chapter 4: Deep Systems & Reliability',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['fs-1..fs-6 decoupled from h1..h6', 'text-break stopping long URL overflow', 'lh-base / lh-sm readable line-height', 'font-monospace numeric tabular parity'],
          shortSummary: 'Decouple visual font scale (`fs-4`) from semantic heading hierarchy (`<h2>`), prevent long unbroken URLs/hashes from blowing mobile grids via `.text-break`, and set clean `lh-*` leading.',
          whyImportant: 'Using `<h4>` just to get smaller text breaks document heading accessibility (`h1 -> h4` skip)—`.h4` or `.fs-4` styles semantic `<h2>` headings cleanly without breaking outlines!',
          realWorldUse: 'Long token hashes, verification IDs, responsive mobile cards, and accessible article hierarchies.',
          explanation: [
            'Never skip heading levels for visual size! Keep logical `<h1> -> <h2> -> <h3>` in HTML and style size purely with Bootstrap `.h5` or `.fs-5` utilities.',
            'Add `.text-break` (`word-wrap: break-word`) cleanly onto containers printing API keys, verification URLs, or commit SHAs so narrow phones never scroll horizontally!'
          ],
          howItWorks: 'Responsive Font Sizes (`RFS`) baked automatically into Bootstrap CSS shrink large `.display-*` / `.fs-1` headlines fluidly down cleanly on mobile viewports without custom media queries!',
          syntax: `<h2 class="fs-5 fw-bold lh-sm">Heading</h2>\n<code class="text-break">https://codepulse.dev/verify/91f48b2a9d...</code>`,
          keyRules: ['Match semantic `<h1..h6>` to document hierarchy; use `.fs-*` / `.h1..h6` classes for visual font size.', 'Wrap arbitrary unbroken URLs/hashes in `.text-break` on mobile layouts.'],
          commonMistakes: ['Dropping from `<h1>` straight to `<h5>` visually inside cards ruins screen-reader document outlines!', 'Rendering raw 64-char certificate hashes inside flex cards without `.text-break` blows out `360px` screens!'],
          terminology: [
            { term: 'Bootstrap RFS', definition: 'Responsive Font Size compiler scaling display & large heading fonts fluidly down across smaller viewports automatically.' },
            { term: '.text-break', definition: 'Forces long unbroken tokens (`https://...`, hex strings) to wrap cleanly inside narrow mobile widths.' }
          ],
          code: `<style>.tc{padding:12px;border:1px solid #dee2e6;border-radius:10px;font-family:system-ui}.hd{margin:0 0 6px;font-size:15px;font-weight:700;line-height:1.3}.hash{font-family:monospace;font-size:11px;background:#f8f9fa;padding:6px 8px;border-radius:6px;overflow-wrap:anywhere;color:#0f172a}</style>\n<div class="tc">\n  <h2 class="hd fs-5">Certificate ID (.text-break)</h2>\n  <div class="hash text-break">https://codepulse.dev/cert/verify_a91d8e4472c83f10a941d0f3</div>\n</div>`,
          expectedOutput: 'Renders crisp `<h2>` styled at `.fs-5` scale with safely word-wrapped verification URL.',
          lineByLine: [
            { line: 'overflow-wrap:anywhere', explanation: 'Models `.text-break` preventing long continuous URLs from pushing mobile card frames wider.' }
          ],
          exercise: {
            title: 'Word-Wrapped Certificate Verification Box',
            question: 'Format a semantic `<h2 style="font-size: 15px">` heading above a monospace code block displaying a long continuous token wrapped cleanly with `word-break: break-word` / `overflow-wrap: anywhere`.',
            requirements: ['Use `<h2>` (not skipped `<h5>`) with explicit readable font scale', 'Prevent unbroken string horizontal overflow cleanly'],
            starterCode: `<div>\n  <h2>Verify ID</h2>\n  <code>cp_live_00112233445566778899aabbccddeeff</code>\n</div>`,
            hint: 'Put `overflow-wrap:anywhere;display:block` onto the monospace token box cleanly.',
            testCases: [{ input: 'wrap', expectedOutput: 'Wrapped certificate token card' }],
            solutionCode: `<style>.bx{padding:12px;border:1px solid #dee2e6;border-radius:10px;font:12px system-ui}.tk{display:block;margin-top:6px;padding:6px;background:#f8f9fa;border-radius:6px;font-family:monospace;overflow-wrap:anywhere}</style>\n<div class="bx"><h2 style="margin:0;font-size:15px">Verify Token</h2><code class="tk">cp_live_00112233445566778899aabbccddeeff99887766</code></div>`,
            solutionExplanation: 'Decouples visual size from semantic headings and blocks horizontal overflow on long IDs cleanly.'
          },
          mcqs: [
            { q: 'Cleanest fix when a card design visually needs `16px` subheadings directly beneath an `<h1>` hero?', opts: ['Use `<h5>` in HTML', 'Write semantic `<h2>` in HTML paired with visual class `class="fs-5 fw-bold"` (or `.h5`)!', 'Use `<p>` always', 'Use `<b>`'], ans: 1, exp: 'Preserves clean `h1 -> h2 -> h3` assistive heading navigation while hitting exact visual design!' },
            { q: 'Which Bootstrap helper class stops a long 60-character verification URL or hash from breaking `360px` mobile screens horizontally?', opts: ['`.text-nowrap`', '`.text-break`!', '`.text-truncate`', '`.text-wrap` alone'], ans: 1, exp: 'Breaks un-spaced tokens gracefully onto new lines cleanly.' },
            { q: 'Built-in Bootstrap engine automatically scaling `.display-1` and `.fs-1` font sizes smoothly across phones vs 4K monitors?', opts: ['Tailwind JIT', '`RFS` (Responsive Font Sizes compiled directly into Bootstrap CSS)!', 'Popper.js', 'jQuery'], ans: 1, exp: 'Reduces manual heading media queries across breakpoints.' },
            { q: 'Line-height utility giving compact multi-line titles (`1.25`) vs airy readable lesson prose (`1.5` / `2.0`)?', opts: ['`.lh-compact`', '`.lh-sm` (`1.25`) and `.lh-base` (`1.5`) / `.lh-lg` (`2`)!', '`.line-2`', '`.gap-2`'], ans: 1, exp: 'Unitless built-in Bootstrap leading utilities.' },
            { q: 'Why does `.text-truncate` NOT truncate inside a Flex child (`d-flex > span.text-truncate`) until you add `.min-w-0` (`style="min-width:0"`)?', opts: ['Wrong font', 'Flex items default `min-width: auto`, overriding max width shrink—`.min-w-0` allows truncation cleanly!', 'Needs `.d-inline`', 'Skips ellipsis'], ans: 1, exp: 'Identical Flexbox CSS rule across Bootstrap and Tailwind alike!' }
          ]
        }
      ]
    },
    {
      id: 'bs-m5-projects-interview',
      title: 'Module 5: Projects & Senior Bootstrap Architecture Interview Prep',
      description: 'Bootstrap 5.3 architecture interview prep plus Beginner, Intermediate, and Capstone Bootstrap responsive UI projects.',
      topics: [
        {
          id: 'bs-interview-prep',
          title: 'Top Bootstrap 5.3 Interview Questions (Grid Gutters, Sass Maps, `data-bs-theme`, JS Interop)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 25,
          subtopics: ['container-row-col padding math', 'Sass !default & map-merge order', 'BS4 -> BS5 breaking shifts', 'V5.3 CSS variable theming & CSP'],
          shortSummary: 'Synthesize Bootstrap 5.3 engineering mastery: negative gutter math, Sass `!default` customization order, `.text-bg-*` contrast safety, and SPA modal cleanup.',
          whyImportant: 'Knowing WHY `.row` needs `.container`, WHY `$primary` goes BEFORE `variables.scss`, and HOW `--bs-*` skips `!important` separates pros from copy-pasters.',
          realWorldUse: 'Frontend UI framework interviews and enterprise portal redesigns.',
          explanation: [
            'Explain cleanly how `.row` negative margins align outer `.col` edges flush with `.container` padding, and how `g-*` overrides `--bs-gutter-x/y` uniformly.',
            'Contrast Bootstrap component-centric UI patterns against Tailwind utility-first composition cleanly without dogma.'
          ],
          howItWorks: 'Covers layout invariants, theming pipeline (`functions -> variables -> maps`), and framework-safe DOM hygiene cleanly.',
          syntax: `// BS5 Mastery: container>row>col | Override $vars BEFORE variables | data-bs-theme="dark" | text-bg-* contrast`,
          keyRules: ['Never omit `.col-*` directly under `.row`.', 'Never use jQuery or raw Bootstrap DOM mutations over React-managed state.'],
          commonMistakes: ['Assuming Bootstrap still needs jQuery or hardcoding `bg-white text-dark` in dark-mode sites.'],
          terminology: [
            { term: 'Gutter Symmetry', definition: 'Negative `.row` margins + positive `.col` half-gutters keeping outer edges cleanly aligned.' },
            { term: 'Zero-jQuery ESM', definition: 'Modern Bootstrap 5 vanilla JavaScript architecture supporting modular tree-shaking.' }
          ],
          code: `<style>.ivb{padding:12px;border:1px solid #dee2e6;border-radius:12px;font:12px/1.6 system-ui;background:#fff}.tag{display:inline-block;padding:2px 8px;border-radius:999px;background:#0d6efd;color:#fff;font-weight:700;font-size:10px;margin-bottom:6px}</style>\n<div class="ivb">\n  <span class="tag">BS 5.3 Architecture</span>\n  <div><strong>Order:</strong> functions &rarr; custom $primary &rarr; variables &rarr; maps &rarr; components</div>\n</div>`,
          expectedOutput: 'Renders clean interview synthesis card summarizing exact Bootstrap 5.3 Sass import & gutter order.',
          lineByLine: [
            { line: 'functions -> custom $primary -> variables -> maps', explanation: 'Canonical order unlocking full `!default` override & `$theme-colors` map generation.' }
          ],
          exercise: {
            title: 'Sass Override Pipeline Summary Card',
            question: 'Render a crisp card listing the exact 4-step Bootstrap Sass build order (`1. functions`, `2. custom $vars`, `3. variables`, `4. maps & utilities`).',
            requirements: ['Use semantic ordered list `<ol>` inside styled card', 'Clear readable text hierarchy'],
            starterCode: `<div>\n  <ol><li>functions</li></ol>\n</div>`,
            hint: 'Put the 4 exact Sass import layers inside a clean bordered `<ol>`.',
            testCases: [{ input: 'iv', expectedOutput: 'Ordered Bootstrap Sass card' }],
            solutionCode: `<style>.cd{padding:10px 14px;border:1px solid #dee2e6;border-radius:10px;font:12px system-ui}.ol{margin:6px 0 0;padding-left:18px}</style>\n<div class="cd"><strong>Sass Override Order</strong><ol class="ol"><li>functions</li><li>Custom $primary overrides</li><li>variables</li><li>maps &amp; components</li></ol></div>`,
            solutionExplanation: 'Reinforces core Bootstrap Sass compilation precedence.'
          },
          mcqs: [
            { q: 'Why does nesting `.row` directly inside `.row` without an intermediate `.col-*` break grid padding?', opts: ['No CSS grid', 'Child `.row` applies `-0.75rem` negative horizontal margin again without a parent `.col` positive `+0.75rem` offset!', 'Fails JS', 'Hides cards'], ans: 1, exp: 'Maintain strict `container -> row -> col -> row -> col` alternation.' },
            { q: 'Customizing `$primary` cleanly via Sass: place `$primary: #2563eb;` strictly WHERE?', opts: ['After `bootstrap.scss`', 'Before `@import "bootstrap/scss/variables"` (after `functions.scss` if helpers used)!', 'Inside CSS `:root`', 'Inside `package.json`'], ans: 1, exp: 'Sass `!default` yields priority to earlier declarations cleanly.' },
            { q: 'Three key breaking upgrades shifting from Bootstrap 4 -> Bootstrap 5?', opts: ['Added jQuery + CoffeeScript', 'Removed jQuery, added `data-bs-*` namespaces + RTL logical `ms-`/`pe-` replacing `ml-`/`pr-` + CSS var theming!', 'Removed Grid', 'Drop buttons'], ans: 1, exp: 'Massive modernization cleaning up legacy tech debt.' },
            { q: 'What happens if `<input class="is-invalid">` sits inside `.input-group` WITHOUT `.has-validation`?', opts: ['Throws syntax error', 'Input right border corners lose rounding abruptly when `.invalid-feedback` stays adjacent!', 'Locks typing', 'Auto-submits'], ans: 1, exp: '`.has-validation` fixes input-group border radii seamlessly.' },
            { q: 'Cleanest way to make a whole Bootstrap `.card` clickable EXCEPT its inner Bookmark button?', opts: ['Nested `<a>` inside `<a>`', 'Add `.stretched-link` on the main `<a href>` and `.position-relative.z-2` on the Bookmark button!', 'Use `onclick` on `div`', 'Hide title'], ans: 1, exp: 'Accessible semantic clickable cards without nesting links.' }
          ]
        },
        {
          id: 'bs-project-beginner',
          title: 'Project 1 (Beginner): Equal-Height Feature `.row-cols-2` Card Grid',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 25,
          subtopics: ['.row-cols-2 grid layout', '.card.h-100 uniform card height', '.text-bg-* safe contrast badges'],
          shortSummary: 'Build a responsive 2-column `.card.h-100` track matrix pairing `.text-bg-primary` / `.text-bg-warning` safe pills with bottom-pinned CTAs.',
          whyImportant: 'Mastery of Bootstrap’s card grid, contrast pills, and flex footer alignment covers 70% of standard Bootstrap marketing & catalog views.',
          realWorldUse: 'Product listings, track cards, and dashboard summary blocks.',
          explanation: ['Render balanced two-card columns using equal card height flexing and WCAG-verified foreground/background color pairs.'],
          howItWorks: 'Combines grid gutters, safe badge contrast, and aligned CTAs inside MobileOutputScreen.',
          syntax: `<div class="row row-cols-2 g-2"><div class="col"><div class="card h-100">...</div></div></div>`,
          keyRules: ['Keep black ink cleanly on warning/info pills (`.text-bg-warning`).', 'Pin CTAs smoothly via `.mt-auto`.'],
          commonMistakes: ['Putting white text on `.bg-warning` or leaving buttons uneven heights across columns.'],
          terminology: [{ term: 'Level CTA Card Row', definition: 'Card column cluster combining `.h-100` + `.mt-auto` so bottom buttons align flat.' }],
          code: `<style>.gr{display:grid;grid-template-columns:1fr 1fr;gap:8px;font:12px system-ui}.cd{display:flex;flex-direction:column;padding:10px;border:1px solid #dee2e6;border-radius:10px;background:#fff}.w{align-self:flex-start;background:#ffc107;color:#000;padding:2px 8px;border-radius:999px;font-weight:700;font-size:10px}.p{align-self:flex-start;background:#0d6efd;color:#fff;padding:2px 8px;border-radius:999px;font-weight:700;font-size:10px}.btn{margin-top:auto;padding:6px;background:#0d6efd;color:#fff;border:0;border-radius:6px;font-weight:600}</style>\n<div class="gr"><div class="cd"><span class="w">Starter</span><strong style="margin:6px 0 4px">Bootstrap</strong><p style="margin:0 0 8px;color:#495057;font-size:11px">Grid &amp; utils</p><button class="btn">Start</button></div><div class="cd"><span class="p">Complete</span><strong style="margin:6px 0 4px">Sass UI</strong><p style="margin:0 0 8px;color:#495057;font-size:11px">Full theme tokens and 3 projects</p><button class="btn">Continue</button></div></div>`,
          expectedOutput: 'Renders balanced 2-column `.card` row with contrast-safe badges and aligned CTA buttons.',
          lineByLine: [
            { line: '.w (#ffc107 / #000) vs .p (#0d6efd / #fff)', explanation: 'Enforces `.text-bg-warning` vs `.text-bg-primary` WCAG contrast.' }
          ],
          exercise: {
            title: '2-Card Bootstrap Feature Grid',
            question: 'Create two equal-height `.card` columns inside a `.row` grid, using a yellow/dark badge on Card 1, blue/white badge on Card 2, and bottom-aligned buttons.',
            requirements: ['Contrast-safe pill badges', 'Level bottom action buttons cleanly'],
            starterCode: `<div class="row">\n  <div class="card">Card 1</div>\n  <div class="card">Card 2</div>\n</div>`,
            hint: 'Use 2-column CSS Grid + `display:flex;flex-direction:column` + `margin-top:auto` on buttons.',
            testCases: [{ input: 'proj1', expectedOutput: 'Balanced Bootstrap card grid' }],
            solutionCode: `<style>.rw{display:grid;grid-template-columns:1fr 1fr;gap:8px;font:12px system-ui}.cd{display:flex;flex-direction:column;padding:10px;border:1px solid #dee2e6;border-radius:8px}.b{margin-top:auto;padding:6px;background:#0d6efd;color:#fff;border:0;border-radius:6px;font-weight:600}</style>\n<div class="rw"><div class="cd"><span style="background:#ffc107;color:#000;padding:2px 6px;border-radius:999px;font-size:10px;font-weight:700;align-self:start">Starter</span><strong>Core</strong><button class="b">Open</button></div><div class="cd"><span style="background:#0d6efd;color:#fff;padding:2px 6px;border-radius:999px;font-size:10px;font-weight:700;align-self:start">Pro</span><strong>Full Sass Path</strong><button class="b">Open</button></div></div>`,
            solutionExplanation: 'Aligns cards cleanly while enforcing accessible color contrast.'
          },
          mcqs: [
            { q: 'Why does `<span class="badge text-bg-warning">` pass WCAG readability cleanly whereas `bg-warning text-white` fails?', opts: ['CSS border', '`.text-bg-warning` sets black ink (`#000`) over bright yellow `#ffc107`, achieving strong contrast!', 'Bigger text', 'Shadow helps'], ans: 1, exp: 'Dark text on warm yellow/cyan surfaces keeps readability crisp.' },
            { q: 'Which utility keeps card buttons flat along the bottom baseline across uneven paragraph lengths?', opts: ['`mb-0` alone', '`mt-auto` inside `.card-body.d-flex.flex-column` + `.h-100` on `.card`!', '`align-bottom`', '`position-fixed`'], ans: 1, exp: 'Flexible height adaptation without truncation.' },
            { q: 'Class placed on `<div class="row">` setting 2 equal columns cleanly on mobile and 3 on desktop?', opts: ['`cols-2-3`', '`row-cols-2 row-cols-md-3 g-3`!', '`grid-cols-2`', '`flex-3`'], ans: 1, exp: 'Parent column sizing reduces markup repetition.' },
            { q: 'Why enclose `.row` inside `.container` or `.container-fluid` cleanly?', opts: ['Adds dark mode', 'Offsetting `.container` horizontal padding cancels `.row`’s `-0.75rem` negative margins cleanly!', 'Required for fonts', 'Adds borders'], ans: 1, exp: 'Prevents page-wide horizontal overflow bars cleanly.' },
            { q: 'Utility aligning icon + text badge cleanly on one single centered horizontal baseline inside `.card-header`?', opts: ['`text-center`', '`d-flex align-items-center justify-content-between`!', '`float-end`', '`d-inline`'], ans: 1, exp: 'Replaces legacy float hacks with clean Flex symmetry.' }
          ]
        },
        {
          id: 'bs-project-intermediate',
          title: 'Project 2 (Intermediate): Dark-Mode `.input-group.has-validation` Checkout Form',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 30,
          subtopics: ['data-bs-theme="dark" adaptive form', '.input-group.has-validation', 'Semantic <fieldset><legend> options'],
          shortSummary: 'Build a `data-bs-theme="dark"` dark-surface checkout panel pairing `.input-group.has-validation` error feedback with an accessible `<fieldset>` tier selector.',
          whyImportant: 'Validates both Bootstrap 5.3 dark theme contrast AND delicate `.input-group` border-radius validation wiring cleanly.',
          realWorldUse: 'Dark-theme SaaS billing screens, developer token forms, and account settings.',
          explanation: ['Apply `#212529` dark surface, crisp `#495057` input borders, explicit red `#ea868f` dark-safe error hints, and `<fieldset><legend>` billing cadence selector.'],
          howItWorks: 'Maintains readable form hierarchy cleanly under dark mode tokens.',
          syntax: `<div data-bs-theme="dark"><div class="input-group has-validation">...</div></div>`,
          keyRules: ['Verify error message text on dark backgrounds hits >= 4.5:1 (`#ea868f`, not dark crimson `#991b1b`!).', 'Include `.has-validation` on validated input groups cleanly.'],
          commonMistakes: ['Putting dark red `#b91c1c` error text straight onto `#212529` black surfaces (nearly invisible!).'],
          terminology: [{ term: 'Dark-Safe Validation Ink', definition: 'Lighter rose/coral (`#ea868f`) readable cleanly over `#212529` dark cards.' }],
          code: `<style>.df{background:#212529;color:#dee2e6;padding:12px;border-radius:12px;border:1px solid #495057;font:12px system-ui}.ig{display:flex;margin-top:4px}.ad{background:#343a40;border:1px solid #495057;border-right:0;padding:6px 9px;border-radius:6px 0 0 6px}.in{flex:1;background:#2b3035;color:#fff;border:1px solid #ea868f;padding:6px 9px;border-radius:0 6px 6px 0}.err{color:#ea868f;font-size:11px;margin-top:4px;font-weight:600}</style>\n<div class="df" data-bs-theme="dark">\n  <strong>Checkout Handle</strong>\n  <div class="ig has-validation"><span class="ad">@</span><input class="in" value="a" readonly /></div>\n  <div class="err">Handle needs >= 3 characters.</div>\n</div>`,
          expectedOutput: 'Renders dark Bootstrap 5.3 `.input-group.has-validation` form field with high-contrast coral validation hint.',
          lineByLine: [
            { line: 'color:#ea868f over #212529', explanation: 'Matches Bootstrap `--bs-form-invalid-color` dark-mode readable error ink.' }
          ],
          exercise: {
            title: 'Dark-Mode Invalid Field & Fieldset Card',
            question: 'Build a `#212529` dark form card with a bright `#ea868f` invalid border input + helper message AND a semantic `<fieldset><legend>` billing toggle.',
            requirements: ['Use readable `#dee2e6` text and `#ea868f` error text on `#212529` surface', 'Include semantic `<fieldset><legend>`'],
            starterCode: `<div data-bs-theme="dark">\n  <input value="bad" />\n  <fieldset><legend>Billing</legend></fieldset>\n</div>`,
            hint: 'Keep background `#212529`, input bg `#2b3035`, and error ink `#ea868f`.',
            testCases: [{ input: 'proj2', expectedOutput: 'Dark Bootstrap validation card' }],
            solutionCode: `<style>.dc{background:#212529;color:#dee2e6;padding:12px;border-radius:10px;border:1px solid #495057;font:12px system-ui}.ip{width:100%;box-sizing:border-box;background:#2b3035;color:#fff;border:1px solid #ea868f;padding:6px;border-radius:6px;margin-top:4px}.er{color:#ea868f;font-size:11px;margin:4px 0 8px}.fs{border:1px solid #495057;border-radius:6px;padding:6px 10px}</style>\n<div class="dc" data-bs-theme="dark"><label>Domain Slug</label><input class="ip" value="ab" readonly /><div class="er">Too short cleanly.</div><fieldset class="fs"><legend style="font-weight:700;padding:0 4px">Plan</legend><label><input type="radio" name="p" checked /> Monthly</label></fieldset></div>`,
            solutionExplanation: 'Ensures both clean dark contrast AND semantic radio/input-group validation ergonomics.'
          },
          mcqs: [
            { q: 'Why does Bootstrap 5.3 shift `.invalid-feedback` color from dark `#dc3545` in light mode to soft coral `#ea868f` inside `data-bs-theme="dark"`?', opts: ['Looks cool', 'Dark `#dc3545` fails WCAG contrast against dark `#212529` surfaces—brighter `#ea868f` stays cleanly readable!', 'CSS mistake', 'Slower load'], ans: 1, exp: 'Dark mode requires lighter semantic text tokens across errors and links.' },
            { q: 'What happens inside `.input-group` if you place `.invalid-feedback` WITHOUT `.has-validation` on the parent wrapper?', opts: ['Deletes icon', 'Input border radii turn un-rounded / awkward when toggling `.is-invalid`!', 'Blocks submit', 'Clears text'], ans: 1, exp: '`.has-validation` keeps addon + input borders flush.' },
            { q: 'Best practice for radio buttons (`Monthly` / `Annual`) cleanly inside Bootstrap forms?', opts: ['Put inside `<table>`', 'Wrap inside `<fieldset><legend>` + `.form-check`!', 'Inline `<span>`', 'Disable `<label>`'], ans: 1, exp: 'Connects question label automatically for assistive technology.' },
            { q: 'Why prefer `.is-invalid` over blanket `.was-validated` on multi-step SaaS forms?', opts: ['No CSS diff', '`.was-validated` highlights untouched valid inputs green prematurely; explicit `.is-invalid` highlights only genuinely faulty fields!', 'Loads faster', 'Skips labels'], ans: 1, exp: 'Cleaner enterprise form ergonomics.' },
            { q: 'Which class ensures `.form-control` inside a dark card adapts automatically without writing custom CSS overrides?', opts: ['`bg-light`', 'Bootstrap 5.3 `data-bs-theme="dark"` ancestor attribute (reads `--bs-body-bg` dynamically)!', '`bg-black`', '`text-dark`'], ans: 1, exp: 'Unified input/select/checkbox dark palette automatically.' }
          ]
        },
        {
          id: 'bs-project-capstone',
          title: 'Project 3 (Capstone): Complete Bootstrap 5.3 Admin Shell + Responsive Table + Status Banner',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 35,
          subtopics: ['Breadcrumb + sticky navbar', 'Responsive table-responsive grid', 'Accessible subtle status & progress bar'],
          shortSummary: 'Assemble a full production Bootstrap 5.3 console combining a top navbar, accessible `<nav aria-label="breadcrumb">`, `.table-responsive.align-middle` table, and `.progress` bar.',
          whyImportant: 'Tests multi-component visual balance, mobile horizontal table containment, semantic ARIA attributes, and high contrast across one full admin UI.',
          realWorldUse: 'Production internal SaaS consoles, LMS dashboards, and developer analytics portals.',
          explanation: ['Connect sticky header, semantic breadcrumb navigation, vertically aligned `.table-responsive` table, and accessible completion progressbar cleanly into one crisp frame.'],
          howItWorks: 'Maintains zero horizontal scroll on 360px mobile screens while organizing rich dashboard density.',
          syntax: `<!-- Navbar + Breadcrumb + .table-responsive.align-middle + .progress[role="progressbar"] -->`,
          keyRules: ['Always wrap `<table>` inside `.table-responsive` on mobile.', 'Keep status pills high-contrast (`.text-bg-*` or `-subtle`/`-emphasis`) cleanly aligned via `.align-middle`.'],
          commonMistakes: ['Allowing un-wrapped tables to blow 360px mobile layouts wider or missing breadcrumb `aria-current="page"`.'],
          terminology: [{ term: 'Admin Console Shell', definition: 'Cohesive layout integrating navbar, breadcrumb depth, tabular CRUD view, and status feedback.' }],
          code: `<style>.bsap{border:1px solid #dee2e6;border-radius:12px;overflow:hidden;font:12px system-ui;background:#fff}.hd{padding:8px 12px;background:#f8f9fa;border-bottom:1px solid #dee2e6;display:flex;justify-content:space-between;align-items:center}.bd{padding:10px}.bc{display:flex;gap:5px;list-style:none;padding:0;margin:0 0 8px;font-size:11px;color:#6c757d}.tw{overflow-x:auto;border:1px solid #dee2e6;border-radius:8px}.tb{width:100%;border-collapse:collapse;font-size:11px}.tb th{background:#f8f9fa;text-align:left;padding:6px 8px;border-bottom:1px solid #dee2e6}.tb td{padding:6px 8px;border-bottom:1px solid #f1f3f5}.ok{background:#d1e7dd;color:#0f5132;padding:2px 7px;border-radius:999px;font-weight:700}.pr{height:7px;background:#e9ecef;border-radius:999px;overflow:hidden;margin-top:8px}.fl{height:100%;width:90%;background:#0d6efd}</style>\n<div class="bsap">\n  <header class="hd"><strong>CodePulse Admin</strong><span style="background:#cfe2ff;color:#084298;padding:2px 8px;border-radius:999px;font-size:10px;font-weight:700">v5.3</span></header>\n  <div class="bd">\n    <nav aria-label="breadcrumb"><ol class="bc"><li>Web</li><li>/</li><li style="color:#212529;font-weight:700" aria-current="page">Bootstrap</li></ol></nav>\n    <div class="tw table-responsive"><table class="tb align-middle"><thead><tr><th>Component</th><th>State</th></tr></thead><tbody><tr><td>Dashboard Table</td><td><span class="ok">Ready</span></td></tr></tbody></table></div>\n    <div class="pr" role="progressbar" aria-valuenow="90" aria-valuemin="0" aria-valuemax="100"><div class="fl"></div></div>\n  </div>\n</div>`,
          expectedOutput: 'Renders complete mobile-resilient Bootstrap 5.3 admin header, breadcrumb, table, and progressbar shell.',
          lineByLine: [
            { line: '.tw table-responsive -> .tb align-middle', explanation: 'Protects narrow screens from overflow while keeping table cells vertically balanced.' },
            { line: '.pr[role="progressbar"]', explanation: 'Displays 90% course/deploy readiness cleanly with full ARIA semantics.' }
          ],
          exercise: {
            title: 'Full Bootstrap Admin Card + Table + Progressbar',
            question: 'Combine a top header row, bordered `.table-responsive` table with one `.ok` subtle green status badge row, and a filled `role="progressbar"` meter below.',
            requirements: ['Contain table cleanly inside horizontal wrapper', 'Include accessible `role="progressbar"` fill track'],
            starterCode: `<div class="card">\n  <header>Admin</header>\n  <table><tr><td>Sync</td><td>Done</td></tr></table>\n</div>`,
            hint: 'Wrap `<table>` cleanly in `.overflow-x-auto` border box and add a `.progress` bar track underneath.',
            testCases: [{ input: 'proj3', expectedOutput: 'Complete Bootstrap admin card' }],
            solutionCode: `<style>.bx{border:1px solid #dee2e6;border-radius:10px;overflow:hidden;font:12px system-ui}.hd{padding:8px 10px;background:#f8f9fa;border-bottom:1px solid #dee2e6;font-weight:700}.tw{margin:10px;overflow-x:auto;border:1px solid #dee2e6;border-radius:8px}.tb{width:100%;border-collapse:collapse;font-size:11px}.tb td{padding:6px 8px}.pr{margin:0 10px 10px;height:7px;background:#e9ecef;border-radius:999px;overflow:hidden}.fl{height:100%;width:80%;background:#0d6efd}</style>\n<div class="bx"><header class="hd">Console Status</header><div class="tw"><table class="tb"><tbody><tr><td>Build Pipeline</td><td align="right"><span style="background:#d1e7dd;color:#0f5132;padding:2px 7px;border-radius:999px;font-weight:700">Active</span></td></tr></tbody></table></div><div class="pr" role="progressbar" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100"><div class="fl"></div></div></div>`,
            solutionExplanation: 'Brings together structured Bootstrap table wrapping, contrast tokens, and ARIA progress feedback.'
          },
          mcqs: [
            { q: 'Why combine `.table-responsive` wrapper WITH `.align-middle` inside admin CRUD consoles?', opts: ['Changes font', 'Prevents 360px phone horizontal overflow AND centers badges/buttons cleanly vertically inside table rows!', 'Runs faster JS', 'Removes headers'], ans: 1, exp: 'Two tiny classes transforming cramped tables into clean responsive UI.' },
            { q: 'Essential CSP header detail verified before deploying your Bootstrap 5.3 admin panel with strict security rules?', opts: ['Disable HTTPS', 'Verify `img-src` allows Bootstrap’s CSS `data:image/svg+xml` checkboxes/toggles (or supply local SVG var overrides)!', 'Turn off SRI', 'Use `eval`'], ans: 1, exp: 'Prevents invisible hamburger toggles and invisible checkboxes in prod!' },
            { q: 'Why place `role="progressbar" aria-valuenow="90"` directly on the outer `.progress` element in Bootstrap 5.3?', opts: ['Larger border', 'Follows updated BS 5.3 spec so screen readers track container progress accurately cleanly around `.progress-bar`!', 'Adds stripes', 'Clears margin'], ans: 1, exp: 'Clean container-based progressbar semantics.' },
            { q: 'Best practice for wiring interactive `.modal` / `.toast` components inside an existing React/Vue SPA using Bootstrap CSS?', opts: ['Mix raw `data-bs-toggle` directly on React JSX', 'Control `.show` classes declaratively via React/Vue state (or manage `.dispose()` explicitly in `useEffect`)!', 'Add jQuery', 'Reload route'], ans: 1, exp: 'Eliminates stuck `.modal-backdrop` overlays during fast route hops.' },
            { q: 'Quickest way to switch this entire Capstone dashboard smoothly into Dark Mode in Bootstrap 5.3?', opts: ['Rewrite 100 Sass files', 'Toggle `data-bs-theme="dark"` on root `<html>` while pairing semantic `.bg-body-tertiary` + `.text-bg-*` utilities!', 'Invert images', 'Disable CSS'], ans: 1, exp: 'Instant crisp dark-mode transition across tables, headers, and forms.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'bs-proj-grid-cards',
      title: 'Project 1: Equal-Height `.row-cols-2` Catalog & Contrast Badges',
      difficulty: 'Beginner',
      languageLabel: 'HTML',
      overview: 'Create balanced 2-column `.card.h-100` track cards pairing `.text-bg-*` safe contrast badges with bottom-pinned CTAs.',
      objectives: ['Align uneven card copy cleanly', 'Apply contrast-safe dark-on-warning pill badges'],
      requiredConcepts: ['.row-cols-* grid', '.card.h-100 + .mt-auto', '.text-bg-* safety'],
      steps: ['Define equal 2-column grid', 'Configure vertical flex column per card', 'Pin CTA button to bottom row'],
      sourceCode: `<style>.rw{display:grid;grid-template-columns:1fr 1fr;gap:8px;font:12px system-ui}.cd{display:flex;flex-direction:column;padding:10px;border:1px solid #dee2e6;border-radius:10px}.b{margin-top:auto;padding:6px;background:#0d6efd;color:#fff;border:0;border-radius:6px;font-weight:600}</style>\n<div class="rw"><div class="cd"><span style="background:#ffc107;color:#000;padding:2px 7px;border-radius:999px;font-size:10px;font-weight:700;align-self:start">Starter</span><strong>Bootstrap</strong><button class="b">Open</button></div><div class="cd"><span style="background:#0d6efd;color:#fff;padding:2px 7px;border-radius:999px;font-size:10px;font-weight:700;align-self:start">Pro</span><strong>Full Grid &amp; Sass Track</strong><button class="b">Open</button></div></div>`,
      expectedResult: 'Renders uniform-height card grid with aligned CTAs and readable pills.',
      explanation: 'Eliminates choppy vertical card height mismatches across responsive tiers.',
      extensions: ['Upgrade columns dynamically across `row-cols-1 row-cols-md-2 row-cols-lg-3`', 'Add `.stretched-link` with elevated bookmark button']
    },
    {
      id: 'bs-proj-dark-validation',
      title: 'Project 2: Dark-Mode `.input-group.has-validation` Checkout Panel',
      difficulty: 'Intermediate',
      languageLabel: 'HTML',
      overview: 'Style a dark `data-bs-theme="dark"` billing widget uniting `.input-group.has-validation`, readable `#ea868f` errors, and semantic `<fieldset><legend>`.',
      objectives: ['Keep dark-theme errors high-contrast cleanly', 'Group radio controls accessibly'],
      requiredConcepts: ['data-bs-theme="dark"', '.input-group.has-validation', 'Fieldset & Legend'],
      steps: ['Build `#212529` dark surface frame', 'Preserve border corners around error feedback', 'Add semantic radio cadence options'],
      sourceCode: `<style>.df{background:#212529;color:#dee2e6;padding:12px;border:1px solid #495057;border-radius:10px;font:12px system-ui}.ig{display:flex;margin-top:4px}.ad{background:#343a40;border:1px solid #495057;border-right:0;padding:6px 8px;border-radius:6px 0 0 6px}.in{flex:1;background:#2b3035;color:#fff;border:1px solid #ea868f;padding:6px 8px;border-radius:0 6px 6px 0}.er{color:#ea868f;font-size:11px;margin-top:4px}</style>\n<div class="df" data-bs-theme="dark"><strong>Billing Handle</strong><div class="ig has-validation"><span class="ad">@</span><input class="in" value="ab" readonly /></div><div class="er">Minimum 3 characters required.</div></div>`,
      expectedResult: 'Renders accessible dark validation UI inside mobile preview.',
      explanation: 'Maintains readable error messaging and crisp borders across light/dark themes.',
      extensions: ['Bind `.form-floating` labels neatly', 'Customize primary accent via `--bs-btn-*` CSS variables']
    },
    {
      id: 'bs-proj-admin-console',
      title: 'Project 3: Complete Responsive Bootstrap Admin Dashboard Shell',
      difficulty: 'Advanced',
      languageLabel: 'HTML',
      overview: 'Combine navbar header, `<nav aria-label="breadcrumb">`, `.table-responsive.align-middle` CRUD table, and `role="progressbar"` status meter.',
      objectives: ['Prevent mobile horizontal overflow on tables', 'Keep ARIA breadcrumbs & progress semantics accurate'],
      requiredConcepts: ['.table-responsive + .align-middle', 'Breadcrumb navigation', 'ARIA Progressbar'],
      steps: ['Build top brand navigation bar', 'Include semantic `<ol>` breadcrumb', 'Contain table inside responsive overflow wrapper above progressbar'],
      sourceCode: `<style>.ap{border:1px solid #dee2e6;border-radius:12px;overflow:hidden;font:12px system-ui}.hd{padding:8px 12px;background:#f8f9fa;border-bottom:1px solid #dee2e6;font-weight:800;display:flex;justify-content:space-between}.tw{margin:10px;overflow-x:auto;border:1px solid #dee2e6;border-radius:8px}.tb{width:100%;border-collapse:collapse;font-size:11px}.tb td{padding:6px 8px}.pr{margin:0 10px 10px;height:7px;background:#e9ecef;border-radius:999px;overflow:hidden}.fl{height:100%;width:88%;background:#0d6efd}</style>\n<div class="ap"><header class="hd"><span>Admin Studio</span><span style="color:#0d6efd">Ready</span></header><div class="tw"><table class="tb"><tbody><tr><td>Bootstrap 5.3</td><td align="right"><span style="background:#d1e7dd;color:#0f5132;padding:2px 7px;border-radius:999px;font-weight:700">Live</span></td></tr></tbody></table></div><div class="pr" role="progressbar" aria-valuenow="88" aria-valuemin="0" aria-valuemax="100"><div class="fl"></div></div></div>`,
      expectedResult: 'Renders crisp compact Bootstrap admin card inside mobile output frame.',
      explanation: 'Integrates clean navbar hierarchy, mobile-safe tables, and accessible completion indicators.',
      extensions: ['Wrap `.offcanvas-lg` responsive sidebar beside main workspace', 'Add subtle `.placeholder-glow` loading skeletons']
    }
  ]
};
