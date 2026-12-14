import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch3AccessibilityCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('HTML', 'html', [
    {
      id: 'a11y-m1-foundations',
      title: 'Module 1: WCAG Principles, Semantic First & Contrast',
      description: 'WCAG POUR model, First Rule of ARIA, color contrast ratios, scalable typography, and non-color indicators.',
      topics: [
        {
          id: 'a11y-aria',
          title: 'Semantic First Rule, WCAG POUR Principles & Live Regions (`aria-live`)',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          subtopics: ['POUR: Perceivable, Operable, Understandable, Robust', 'First Rule of ARIA: use native HTML first!', '4.5:1 normal text contrast', 'aria-live="polite" vs "assertive"'],
          shortSummary: 'Apply the First Rule of ARIA—prefer native `<button>`, `<nav>`, `<dialog>` over custom `role=` hacks—meet 4.5:1 text contrast, and announce async updates cleanly via `aria-live="polite"`.',
          whyImportant: 'Replacing a native `<button>` with `<div role="button">` silently breaks keyboard `Enter`/`Space` handling and form submission until rebuilt manually in JS!',
          realWorldUse: 'Compliant SaaS, banking, healthcare, and public-sector web applications.',
          explanation: [
            '**First Rule of ARIA**: If a native HTML element (`<button>`, `<a href>`, `<select>`, `<dialog>`) already exposes the behavior and semantics you need, ALWAYS use it instead of bolting `role="..."` onto a `<div>`!',
            '**`aria-live="polite"`**: waits for screen reader speech pause before reading toast/search-count updates aloud without interrupting user typing.'
          ],
          howItWorks: 'Browser maps semantic DOM tags automatically onto Accessibility Tree roles, names, and states.',
          syntax: '<button type="button">Save Progress</button>\n<p role="status" aria-live="polite">Saved cleanly.</p>',
          keyRules: ['Native `<button>`/`<a>`/`<label>` ALWAYS beats `<div role="...">`.', 'Normal text contrast must stay >= 4.5:1 (3:1 for large text `>= 24px` or bold `>= 18.66px`).', 'Reserve `aria-live="assertive"` strictly for urgent blocking errors, never routine saves!'],
          commonMistakes: ['Writing `<div onclick="...">Save</div>` (unfocusable by keyboard Tab!).', 'Mounting a brand-new `role="status"` node simultaneously with text (pre-mount live container first, then update text!).'],
          terminology: [{ term: 'First Rule of ARIA', definition: 'Never use ARIA (`role`/`aria-*`) when a native HTML element provides the semantics and keyboard behavior out of the box.' }],
          code: '<main style="font-family:system-ui;padding:18px;">\n  <button type="button" style="background:#0369a1;color:#ffffff;border:0;padding:10px 16px;border-radius:8px;font-weight:700;">Save Progress</button>\n  <p role="status" aria-live="polite" style="font-size:13px;color:#0f172a;margin-top:12px;">Contrast &gt; 4.5:1 verified cleanly.</p>\n</main>',
          expectedOutput: 'Accessible WCAG AA UI rendered in Mobile Screen',
          lineByLine: [
            { line: '<button type="button">', explanation: 'Native focus, Enter/Space activation, and button role.' },
            { line: 'role="status" aria-live="polite"', explanation: 'Announces updates gracefully without interrupting speech.' }
          ],
          exercise: {
            title: 'Accessible Native Action & Live Region',
            question: 'Create `<main>` containing a native `<button type="button">Publish</button>` and `<p role="status" aria-live="polite">Draft saved</p>`.',
            requirements: ['Use native button and polite live region inside <main>'],
            starterCode: '<main style="padding:16px;">\n  <!-- Add button and live status -->\n</main>',
            hint: '<main><button type="button">Publish</button><p role="status" aria-live="polite">Draft saved</p></main>',
            testCases: [{ input: '(none)', expectedOutput: 'Accessible live status rendered' }],
            solutionCode: '<main style="padding:16px;"><button type="button">Publish</button><p role="status" aria-live="polite">Draft saved</p></main>',
            solutionExplanation: 'Uses native interactive semantics and polite screen-reader feedback.'
          },
          mcqs: [
            { q: 'What is the First Rule of ARIA?', opts: ['Always add `role` to every tag', 'Always use native semantic HTML (`<button>`, `<nav>`, `<dialog>`) whenever possible instead of custom ARIA `<div>`s!', 'Hide labels cleanly', 'Prefer `tabindex=1`'], ans: 1, exp: 'Native elements include built-in keyboard mechanics automatically.' },
            { q: 'Minimum WCAG AA contrast ratio for normal body text (`< 18pt`)?', opts: ['3:1', '`4.5:1`', '2.5:1', '7:1 (that is AAA)'], ans: 1, exp: 'Large text >= 18pt (or 14pt bold) requires 3:1; normal text requires 4.5:1.' },
            { q: 'When should `aria-live="assertive"` be used vs `"polite"`?', opts: ['Every toast', 'Strictly critical urgent errors (session expiring/network drop), NOT routine confirmations!', 'Never', 'Search counts'], ans: 1, exp: '`assertive` immediately interrupts whatever the user is currently hearing.' },
            { q: 'Why does `<div role="button">Next</div>` STILL fail keyboard accessibility by itself?', opts: ['Wrong color', 'Browser adds neither Tab focus (`tabindex="0"`) nor `Enter`/`Space` key activation on `<div>` automatically!', 'Hidden from screen readers', 'Needs alt'], ans: 1, exp: 'Native `<button>` includes focus, Enter, Space, and disabled natively.' },
            { q: 'Why pre-render `<div role="status"></div>` empty on page load before updating text via JS?', opts: ['Saves layout', 'Assistive tech tracks text changes inside ALREADY mounted live regions far more reliably than newly inserted containers', 'Faster CSS', 'Validates HTML'], ans: 1, exp: 'Keep one mounted live-region container per status slot.' }
          ]
        },
        {
          id: 'a11y-contrast-type',
          title: 'WCAG AA/AAA Color Contrast, Non-Color Cues & Text Resize (200%)',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          subtopics: ['Normal (4.5:1) vs Large (3:1) & UI graphics contrast (3:1!)', 'Never convey state/errors solely via red/green color!', 'Supporting 200% zoom & text spacing without overlap', 'Readable placeholder contrast traps'],
          shortSummary: 'Maintain >= 4.5:1 text contrast and >= 3:1 contrast on icons/input borders, pair color states with icons or text, and let pages zoom to 200% without clipping.',
          whyImportant: 'Color-blind users (~8% of men) cannot distinguish red vs green border-only validation unless paired with text/icon cues, while light `#94a3b8` gray placeholders fail 4.5:1 contrast!',
          realWorldUse: 'Error banners, status chips, form input borders (`#64748b` over `#ffffff` >= 4.5:1!), and badge icons.',
          explanation: [
            '**WCAG 1.4.11 Non-Text Contrast**: interactive input borders (`1px solid`), icons, focus rings, and chart slices MUST have >= **3:1** contrast against adjacent background colors!',
            '**WCAG 1.4.1 Use of Color**: NEVER use color alone (`red border` vs `green dot`) to indicate invalid inputs or required fields—pair color with icon/text (`Error: Password too short`).'
          ],
          howItWorks: 'Relative luminance ratios compare foreground and background sRGB channels deterministically.',
          syntax: 'border: 1px solid #64748b; /* > 4.5:1 vs white! */',
          keyRules: ['Keep body text >= 4.5:1 and icons/input borders >= 3:1.', 'Never disable pinch-to-zoom (`user-scalable=no` / `maximum-scale=1`!).', 'Pair color indicators with visible words, patterns, or icons (`✓ Passed` / `✕ Failed`).'],
          commonMistakes: ['Putting `maximum-scale=1.0, user-scalable=no` in viewport meta (locks low-vision users out of zooming!).', 'Using faint light-gray `1px solid #e2e8f0` borders alone for untagged interactive inputs (< 1.5:1 contrast!).'],
          terminology: [{ term: 'Non-Text Contrast (3:1)', definition: 'WCAG 2.1 requirement that interactive UI borders, focus rings, and icons contrast at least 3:1 against surroundings.' }],
          code: '<main style="padding:16px;font-family:system-ui;">\n  <div style="border:2px solid #0369a1;border-radius:10px;padding:12px;background:#ffffff;color:#0f172a;">\n    <strong style="color:#0369a1;font-size:14px;">&#10003; Contrast &amp; Icon Paired</strong>\n    <p style="margin:4px 0 0;font-size:13px;color:#334155;">Slate text #334155 on white reaches ~10:1 contrast.</p>\n  </div>\n</main>',
          expectedOutput: 'High contrast icon-paired card rendered',
          lineByLine: [
            { line: '&#10003; Contrast &amp; Icon Paired', explanation: 'Uses text/icon alongside sky-blue color so status works cleanly in grayscale.' }
          ],
          exercise: {
            title: 'Color-Blind-Safe Error Alert',
            question: 'Create an error `<div role="alert" style="border:2px solid #b91c1c;background:#fef2f2;color:#7f1d1d;padding:10px;">Error: Email is required</div>` combining icon/prefix + dark contrast.',
            requirements: ['Include explicit text prefix ("Error:") and dark readable foreground color'],
            starterCode: '<main style="padding:16px;">\n  <!-- Add high-contrast role="alert" error box -->\n</main>',
            hint: '<div role="alert" style="border:2px solid #b91c1c;background:#fef2f2;color:#7f1d1d;padding:10px;border-radius:8px;">Error: Email is required</div>',
            testCases: [{ input: '(none)', expectedOutput: 'High contrast alert rendered' }],
            solutionCode: '<main style="padding:16px;"><div role="alert" style="border:2px solid #b91c1c;background:#fef2f2;color:#7f1d1d;padding:10px;border-radius:8px;">Error: Email is required</div></main>',
            solutionExplanation: 'Combines high-contrast `#7f1d1d` text, border boundary, and explicit `"Error:"` text.'
          },
          mcqs: [
            { q: 'Why MUST `<meta name="viewport">` NEVER include `user-scalable=no` or `maximum-scale=1`?', opts: ['Breaks Flexbox', 'Blocks mobile pinch-zoom for low-vision users, failing WCAG 1.4.4 immediately!', 'Slows paint', 'Disables touch'], ans: 1, exp: 'Keep `width=device-width, initial-scale=1.0` zoomable cleanly.' },
            { q: 'What contrast ratio does WCAG 2.1 require for an active text input\'s border or checkbox edge against its surrounding card?', opts: ['1.5:1', '`3:1` (Non-text UI component contrast)', '7:1', '4.5:1 only for text'], ans: 1, exp: 'Faint `#e2e8f0` input borders vanish on cheaper LCD monitors.' },
            { q: 'Why is turning an input border red alone (`border-color: red`) without error text/icon non-compliant?', opts: ['CSS slow', 'Color-blind or screen-reader users cannot perceive color-only error state (WCAG 1.4.1)!', 'Fails HTTPS', 'Hides label'], ans: 1, exp: 'Always include clear error prose linked via `aria-describedby`!' },
            { q: 'Why shouldn’t fixed pixel `height: 44px` + `overflow: hidden` wrap cards holding paragraph text?', opts: ['Needs flex', 'When users increase font size cleanly to 200% or adjust text spacing, clipped text gets cut off invisibly!', 'Drops shadows', 'Slows scroll'], ans: 1, exp: 'Prefer `min-height` so containers grow smoothly cleanly.' },
            { q: 'Under WCAG, why avoid light gray placeholder text `#cbd5e1` on white `#ffffff`?', opts: ['Font size', 'Placeholders acting as hints/labels must ALSO maintain >= 4.5:1 contrast (`#64748b` or darker `#475569`!)', 'Mobile bug', 'Browser ignores color'], ans: 1, exp: 'Readable muted slate `#475569` / `#64748b` stays legible cleanly.' }
          ]
        },
        {
          id: 'a11y-landmarks-headings',
          title: 'Landmarks, Sequential Heading Outlines & Skip Navigation Links',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          subtopics: ['Skip-to-content target with tabindex="-1"', 'Unique descriptive landmark labels (aria-label/aria-labelledby)', 'Logical h1 -> h2 -> h3 outline', 'One <main>, clean <header>/<nav>/<footer>'],
          shortSummary: 'Provide keyboard skip links (`<a href="#main">`), clean landmark boundaries (`header`, `nav`, `main`, `footer`), and unbroken `h1 -> h2 -> h3` heading trees.',
          whyImportant: 'Keyboard users tabbing into pages with 25 navbar links waste dozens of keypresses on every route unless a visible-on-focus Skip Link jumps straight to `<main>`!',
          realWorldUse: 'Every multi-page portal, docs hub, and government/enterprise web application.',
          explanation: [
            '**Skip Link**: place `<a href="#main-content" class="skip-link">Skip to main content</a>` as the VERY FIRST focusable element inside `<body>`, reveal cleanly on `:focus-visible`, and add `tabindex="-1"` onto `<main id="main-content">` so focus actually moves!',
            '**Unique Landmark Labels**: `nav` + `section[aria-labelledby]` distinguish multiple regions in screen reader navigation trees.'
          ],
          howItWorks: 'Screen readers build two navigation indexes automatically: **Landmarks** and **Headings (`1..6`)**.',
          syntax: '<a href="#main-content">Skip to content</a>\n<main id="main-content" tabindex="-1"><h1>Page</h1></main>',
          keyRules: ['Place the Skip Link first in DOM focus order (`top` of `<body>`).', 'Give `<main id="main-content">` `tabindex="-1"` cleanly.', 'Distinguish multiple `<nav>` or `<aside>` regions with `aria-label`.'],
          commonMistakes: ['Hiding the skip link with `display: none` (keyboard users can NEVER focus it!). Visually hide off-screen until `:focus`!', 'Skipping `<h2>` directly from `<h1>` to `<h4>`.'],
          terminology: [{ term: 'Skip Navigation Link', definition: 'Visually-hidden-until-focused first link jumping keyboard focus straight past repetitive headers into `<main>`.' }],
          code: '<div style="font-family:system-ui;padding:12px;">\n  <a href="#main-content" style="display:inline-block;margin-bottom:8px;padding:6px 10px;background:#0369a1;color:#fff;border-radius:6px;font-size:12px;text-decoration:none;">Skip to main content</a>\n  <main id="main-content" tabindex="-1" style="padding:12px;border:1px solid #bae6fd;border-radius:10px;background:#fff;">\n    <h1 style="margin:0 0 4px;font-size:16px;">Documentation</h1>\n    <h2 style="margin:0;font-size:13px;color:#0284c7;">Quick Start</h2>\n  </main>\n</div>',
          expectedOutput: 'Skip link and landmark outline rendered',
          lineByLine: [
            { line: '<main id="main-content" tabindex="-1">', explanation: 'Accepts programmatic focus cleanly without inserting `<main>` into manual Tab loops.' }
          ],
          exercise: {
            title: 'Skip Link & Sequential Landmark Tree',
            question: 'Wire `<header><a href="#main">Skip to main</a></header><main id="main" tabindex="-1"><h1>Dashboard</h1><h2>Metrics</h2></main>`.',
            requirements: ['Link href="#main" to <main id="main" tabindex="-1"> with h1 -> h2 headings'],
            starterCode: '<div>\n  <!-- Wire skip link and landmark headings -->\n</div>',
            hint: '<header><a href="#main">Skip to main</a></header><main id="main" tabindex="-1"><h1>Dashboard</h1><h2>Metrics</h2></main>',
            testCases: [{ input: '(none)', expectedOutput: 'Skip link & headings rendered' }],
            solutionCode: '<header><a href="#main">Skip to main</a></header><main id="main" tabindex="-1"><h1>Dashboard</h1><h2>Metrics</h2></main>',
            solutionExplanation: 'Allows immediate keyboard bypass past repeated navigation links.'
          },
          mcqs: [
            { q: 'Why MUST a visually-hidden Skip Link NOT use `display: none` before focus?', opts: ['Slows parse', '`display: none` removes the link from Tab order completely so keyboard users can NEVER reveal it!', 'CSS warning', 'Breaks mobile'], ans: 1, exp: 'Use off-screen `.sr-only` clipping until `.skip-link:focus` snaps it cleanly into top-left view.' },
            { q: 'Why add `tabindex="-1"` onto `<main id="main-content">`?', opts: ['Puts main in Tab', 'Allows hash/JS `.focus()` to move keyboard focus cursor straight inside `<main>` consistently across browsers!', 'Hides text', 'Makes inert'], ans: 1, exp: 'Non-interactive elements need `-1` to hold programmatic focus cleanly.' },
            { q: 'How do screen-reader users differentiate header `<nav>` from footer `<nav>`?', opts: ['By CSS class', 'Using explicit `aria-label="Primary"` vs `aria-label="Footer"` (or `aria-labelledby`)', 'By order only', 'Different `id`'], ans: 1, exp: 'Named landmarks read cleanly in Rotor menus.' },
            { q: 'Is omitting `"navigation"` inside `aria-label="Primary navigation"` recommended cleanly?', opts: ['Write `"Primary navigation"`', 'Prefer **`aria-label="Primary"`**—screen readers automatically announce `"navigation"` role ("Primary navigation"), avoiding double `"Primary navigation navigation"`!', 'Use `nav-1`', 'Leave blank'], ans: 1, exp: 'Never repeat the element’s own role word inside its `aria-label`!' },
            { q: 'Which WCAG heading order is cleanest inside `<main>`?', opts: ['`h1 -> h3 -> h2`', '`h1 -> h2 -> h3` cleanly sequential without skipping ranks', '`h2` first only', '`h4` styled bold'], ans: 1, exp: 'Maintain clean unbroken outline steps.' }
          ]
        },
        {
          id: 'a11y-accessible-names',
          title: 'Accessible Name Calculation, `aria-label` vs `aria-labelledby` & Icons',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          subtopics: ['Accessible Name priority (`aria-labelledby` > `aria-label` > visible text > `title`)', 'Matching visible label in Accessible Name (WCAG 2.5.3 Label in Name!)', 'Hiding decorative icons with aria-hidden="true"', 'Avoiding vague duplicate "Edit" buttons in lists'],
          shortSummary: 'Compute crisp accessible names cleanly (`aria-labelledby` preferred over `aria-label` when visible text exists!), match visible button text (`Label in Name`), and hide redundant icons with `aria-hidden="true"`.',
          whyImportant: 'Voice-control users saying `"Click Save"` FAIL completely if you wrote `<button aria-label="Persist record">Save</button>`—Accessible Name MUST contain `"Save"`!',
          realWorldUse: 'Icon close buttons (`aria-label="Close modal"`), repeated table `"Edit Ada"` labels (`aria-labelledby`), and icon+text CTAs.',
          explanation: [
            '**Priority Order**: `aria-labelledby` overrides everything (even `aria-label` and inner text!), followed by `aria-label`, then native `<label>` / visible text content, then `alt`, then `title` (weakest!).',
            '**WCAG 2.5.3 Label in Name**: when a button shows visible text `"Submit"`, never override it with conflicting `aria-label="Send form"`—start the accessible name with `"Submit"` (`aria-label="Submit invoice #42"`)!'
          ],
          howItWorks: 'Assistive tools and Dragon Voice Control read the computed Accessible Name property (`AccName`) exclusively.',
          syntax: '<button type="button" aria-label="Delete invoice 104"><svg aria-hidden="true">...</svg></button>',
          keyRules: ['Keep visible button text inside `aria-label` when extending (`"Edit"` -> `"Edit Ada Lovelace"`).', 'NEVER rely on hover `title="..."` tooltips for critical labels (broken on touch & keyboard!).', 'Use `aria-labelledby="heading-id"` cleanly so localized visible text never drifts out of sync!'],
          commonMistakes: ['Writing `<button aria-label="Dismiss">Close</button>` (breaks Voice Control `"Click Close"`!).', 'Putting identical `"Edit"` / `"Delete"` buttons across 20 rows with zero row-context (`aria-labelledby="btn-1 row-name-1"` gives `"Edit Ada"`!).'],
          terminology: [{ term: 'Label in Name (WCAG 2.5.3)', definition: 'Rule requiring an interactive control\'s programmatic Accessible Name to contain its visible text label.' }],
          code: '<main style="padding:16px;font-family:system-ui;display:flex;gap:10px;align-items:center;">\n  <h2 id="row-1" style="margin:0;font-size:15px;">Alice</h2>\n  <button id="edit-1" type="button" aria-labelledby="edit-1 row-1" style="background:#0284c7;color:#fff;border:0;padding:8px 12px;border-radius:8px;font-weight:700;">Edit</button>\n</main>',
          expectedOutput: 'Context-labeled row Edit button rendered',
          lineByLine: [
            { line: 'id="edit-1" aria-labelledby="edit-1 row-1"', explanation: 'References BOTH button text ("Edit") AND sibling heading ("Alice") -> announces "Edit Alice"!' }
          ],
          exercise: {
            title: 'Self-Referencing Row Action Button',
            question: 'Create `<span id="u1">Orders</span>` and `<button id="del1" type="button" aria-labelledby="del1 u1">Delete</button>` so screen readers read `"Delete Orders"`.',
            requirements: ['Use id + aria-labelledby combining button and item text'],
            starterCode: '<main style="padding:16px;">\n  <!-- Add span and aria-labelledby button -->\n</main>',
            hint: '<span id="u1">Orders</span><button id="del1" type="button" aria-labelledby="del1 u1">Delete</button>',
            testCases: [{ input: '(none)', expectedOutput: 'Contextual aria-labelledby button rendered' }],
            solutionCode: '<main style="padding:16px;"><span id="u1">Orders</span> <button id="del1" type="button" aria-labelledby="del1 u1">Delete</button></main>',
            solutionExplanation: 'Announces unique row context cleanly while honoring Label-in-Name.'
          },
          mcqs: [
            { q: 'Why does `<button aria-label="Exit dialog">Close</button>` break Voice Control ("Click Close") users?', opts: ['Font issue', 'Violates WCAG 2.5.3 Label in Name: `aria-label` overwrote visible `"Close"`, removing `"Close"` from its Accessible Name!', 'CSS bug', 'Focus lost'], ans: 1, exp: 'Start `aria-label` with visible text (`"Close settings dialog"`) or use `aria-labelledby`.' },
            { q: 'What does `aria-labelledby="btn1 item1"` output when `<button id="btn1">Remove</button>` sits next to `<h3 id="item1">SSH Key</h3>`?', opts: ['`"SSH Key"` only', '`"Remove SSH Key"` (concatenates referenced IDs in listed order!)', 'Syntax error', '`"Remove"` only'], ans: 1, exp: 'Self-referencing + item-ID pattern solves generic table row buttons cleanly!' },
            { q: 'Why prefer `aria-labelledby` over duplicating text in `aria-label` whenever visible text already exists?', opts: ['Smaller JS', 'Browser auto-translates and updates visible DOM text cleanly without stale duplicate `aria-label` translations!', 'Ignores focus', 'Adds tooltip'], ans: 1, exp: 'Avoids untranslated `aria-label` attributes.' },
            { q: 'Which gives an icon-only `<button>` containing an `<svg>` an accessible name?', opts: ['`<svg title="Close">` alone', '`aria-label="Close"` on `<button>` + `aria-hidden="true"` on the `<svg>`', '`placeholder="Close"`', '`role="button"` on `svg`'], ans: 1, exp: 'Keeps label cleanly on the interactive button itself.' },
            { q: 'Which has the HIGHEST precedence in Browser Accessible Name Calculation?', opts: ['Visible inner text', '`aria-labelledby`', '`aria-label`', '`title` attribute'], ans: 1, exp: 'Priority: `aria-labelledby` > `aria-label` > native label/text > `title`.' }
          ]
        },
        {
          id: 'a11y-links-images-media',
          title: 'Accessible Images, Descriptive Links, Media Captions & Transcripts',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          subtopics: ['Functional vs informative vs decorative alt text', 'Complex chart summaries via aria-describedby', 'Video captions (<track>) + audio transcripts', 'Descriptive link text clarity'],
          shortSummary: 'Write functional `alt` descriptions for linked images (`"Home"` for linked logo), decorative `alt=""` on redundant icons, long descriptions for charts, and captions/transcripts on media.',
          whyImportant: 'When an `<img>` is the ONLY content inside `<a href="/">`, its `alt` text becomes the entire spoken link name (`alt="Home"` vs broken `alt=""` silent link!).',
          realWorldUse: 'Linked brand logos, chart summaries, tutorial videos, and podcast pages.',
          explanation: [
            '**Functional Linked Image**: `<a href="/"><img src="logo.svg" alt="CodePulse Home" /></a>` — NEVER use empty `alt=""` inside a link with no other text, because screen readers announce an empty unlabelled `"link"`!',
            '**Complex Data Charts**: provide brief summary in `alt` AND detailed table/prose summary linked via `aria-describedby` or sibling `<details>`!'
          ],
          howItWorks: 'Alt text context changes dynamically based on *function* (decorative vs informative vs interactive link target).',
          syntax: '<a href="/"><img src="logo.png" alt="CodePulse Home" width="32" height="32" /></a>',
          keyRules: ['Functional image inside textless `<a>`/`<button>` MUST carry action/destination `alt` (`"Search"`, `"Home"`).', 'Decorative image alongside matching visible text MUST use `alt=""` to prevent stutter ("Cart Cart link").', 'Provide captions (`<track kind="captions">`) for video AND full text transcripts for audio-only media.'],
          commonMistakes: ['Putting `alt=""` on the sole logo image inside `<a href="/">` (creates an invisible silent link!).', 'Writing `alt="logo.png"` or `alt="graphic"`.'],
          terminology: [{ term: 'Functional Image', definition: 'Image acting as an interactive button or link target whose `alt` must describe its destination or action.' }],
          code: '<main style="padding:16px;font-family:system-ui;font-size:13px;">\n  <p style="margin:0 0 8px;">Link rule: <strong>destination in text</strong>:</p>\n  <a href="#pricing" style="color:#0369a1;font-weight:700;">Compare Pro &amp; Team Pricing Plans</a>\n</main>',
          expectedOutput: 'Descriptive accessible link rendered',
          lineByLine: [
            { line: 'Compare Pro & Team Pricing Plans', explanation: 'Readable standalone inside Screen Reader Links list without surrounding context.' }
          ],
          exercise: {
            title: 'Accessible Chart Summary Pattern',
            question: 'Create `<figure><div role="img" aria-label="Q2 traffic up 24%">[Chart]</div><figcaption id="c1">Monthly active learners grew 24%.</figcaption></figure>` cleanly.',
            requirements: ['Use role="img", aria-label, figure, and figcaption'],
            starterCode: '<main style="padding:16px;">\n  <!-- Add accessible chart figure -->\n</main>',
            hint: '<figure><div role="img" aria-label="Q2 traffic up 24%">[Chart]</div><figcaption>Monthly active learners grew 24%.</figcaption></figure>',
            testCases: [{ input: '(none)', expectedOutput: 'Chart figure rendered' }],
            solutionCode: '<main style="padding:16px;"><figure><div role="img" aria-label="Q2 traffic up 24%">[Chart]</div><figcaption>Monthly active learners grew 24%.</figcaption></figure></main>',
            solutionExplanation: 'Exposes visual chart takeaway clearly as an accessible image + caption.'
          },
          mcqs: [
            { q: 'What MUST `alt` describe when a brand logo image is the ONLY element inside `<a href="/">`?', opts: ['`alt=""` decorative', 'The link destination/function (e.g. `alt="CodePulse Home"`), NEVER empty `""`!', '`alt="blue square"`', 'Omit `alt`'], ans: 1, exp: 'Textless links need their image `alt` to name the destination cleanly.' },
            { q: 'If a button ALREADY contains text `"Download"`, what `alt` or attribute goes on an adjacent floppy/arrow icon?', opts: ['`alt="Download icon"`', '`alt=""` (on `<img>`) or `aria-hidden="true"` (on `<svg>`) so screen readers don’t stutter `"Download icon Download"`!', '`title="arrow"`', '`role="button"`'], ans: 1, exp: 'Hide redundant icons next to matching button text.' },
            { q: 'Why do audio-only podcasts STILL fail accessibility if only automated WebVTT captions exist without transcripts?', opts: ['No screen support', 'Deaf-blind braille display users and quick skimmers rely on plain text transcripts alongside audio!', 'Caps unsupported', 'Too large'], ans: 1, exp: 'Provide full text transcripts for pre-recorded audio.' },
            { q: 'Best practice for `"Learn more"` links repeated under 6 blog cards?', opts: ['Same text 6 times', 'Either descriptive link text (`"Read CSS Grid guide"`) or `aria-labelledby` linking card heading!', '`title` tooltip', 'Hide 5 links'], ans: 1, exp: 'Distinguishes every link inside out-of-context link menus.' },
            { q: 'Does CSS `background-image: url(...)` get read by screen readers?', opts: ['Yes filename', 'No—decorative background images have zero semantics; never convey critical info exclusively via CSS background images!', 'Only with alt attr', 'Only in Safari'], ans: 1, exp: 'Real content graphics belong in `<img>` / `<svg>` with accessible descriptions.' }
          ]
        },
        {
          id: 'a11y-mobile-tap-viewport',
          title: 'Mobile Accessibility: Zoom, Orientation, Tap Targets & Pointer Cancellation',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          subtopics: ['WCAG 2.2 Target Size Minimum (24x24px AA / 44x44px comfortable)', 'Orientation freedom (never lock portrait/landscape!)', 'Pointer cancellation (trigger on click/up, never down!)', 'Respecting prefers-contrast & dark schemes'],
          shortSummary: 'Build accessible mobile touch controls with `>= 44px` comfortable hit areas, unrestricted pinch zoom & rotation, and click/pointerup activation so accidental touches can cancel cleanly.',
          whyImportant: 'Firing actions on `onMouseDown`/`touchstart` traps users with tremors who accidentally touch the wrong button and try sliding their finger off before lifting!',
          realWorldUse: 'Mobile banking confirmation buttons, hamburger drawers, and responsive icon bars.',
          explanation: [
            '**WCAG 2.5.2 Pointer Cancellation**: always trigger actions on `click` / `pointerup` (never `mousedown` / `pointerdown`), letting users slide their finger off a button to abort accidental taps!',
            '**WCAG 2.2 Target Size**: keep interactive targets separated cleanly and >= 24x24px minimum (44x44px comfortable standard).'
          ],
          howItWorks: 'Standard DOM `click` fires strictly on completed press-and-release inside the target.',
          syntax: '/* Comfortable mobile touch area */\nbutton, a.pill { min-width: 44px; min-height: 44px; display: inline-flex; align-items: center; justify-content: center; }',
          keyRules: ['Fire actions on `click` (`pointerup`), NEVER `mousedown`/`touchstart`!', 'Never lock screen rotation (`portrait`/`landscape` CSS locks break mounted tablet users!).', 'Keep at least 24x24px minimum (44x44px preferred) clickable areas around tight icon buttons.'],
          commonMistakes: ['Wiring `onPointerDown` to delete items "for faster response" (prevents aborting mistaps!).', 'Packing 18px tiny adjacent icon buttons with zero spacing.'],
          terminology: [{ term: 'Pointer Cancellation (2.5.2)', definition: 'Executing click actions only upon pointer release (`click`) so sliding away cancels accidental taps.' }],
          code: '<main style="padding:16px;font-family:system-ui;display:flex;gap:12px;">\n  <button type="button" style="min-width:44px;min-height:44px;padding:0 16px;border-radius:10px;border:0;background:#0284c7;color:#fff;font-weight:700;">44px Tap</button>\n  <button type="button" style="min-width:44px;min-height:44px;padding:0 16px;border-radius:10px;border:1px solid #475569;background:#fff;color:#0f172a;font-weight:700;">Safe Action</button>\n</main>',
          expectedOutput: 'Comfortable 44px accessible tap targets rendered',
          lineByLine: [
            { line: 'min-width:44px;min-height:44px;', explanation: 'Meets ergonomic mobile touch targets and WCAG 2.2 target sizing cleanly.' }
          ],
          exercise: {
            title: 'Accessible Mobile Action Bar',
            question: 'Create two `<button type="button">` buttons styled with `min-width: 44px; min-height: 44px;` and `gap: 12px` separating them cleanly.',
            requirements: ['Use >= 44px min dimensions and safe separation'],
            starterCode: '<nav aria-label="Actions" style="padding:16px;display:flex;gap:12px;">\n  <!-- Add two 44x44+ buttons -->\n</nav>',
            hint: '<nav aria-label="Actions" style="padding:16px;display:flex;gap:12px;"><button type="button" style="min-width:44px;min-height:44px;">Back</button><button type="button" style="min-width:44px;min-height:44px;">Next</button></nav>',
            testCases: [{ input: '(none)', expectedOutput: 'Mobile tap bar rendered' }],
            solutionCode: '<nav aria-label="Actions" style="padding:16px;display:flex;gap:12px;"><button type="button" style="min-width:44px;min-height:44px;">Back</button><button type="button" style="min-width:44px;min-height:44px;">Next</button></nav>',
            solutionExplanation: 'Prevents fat-finger mis-taps via generous size and spacing.'
          },
          mcqs: [
            { q: 'Why does firing destructive or nav actions on `onMouseDown` / `onTouchStart` violate WCAG 2.5.2?', opts: ['Incompatible with React', 'Prevents users from sliding their finger/cursor off the button before lifting to cancel an accidental tap!', 'Slows paint', 'Blocks keyboard'], ans: 1, exp: 'Use `onClick` so abort-by-drag-away remains possible cleanly.' },
            { q: 'Minimum interactive target size introduced cleanly in WCAG 2.2 Level AA?', opts: ['12px', '`24px x 24px` CSS pixels (with `44px` AAA / mobile touch comfort target)', '64px', 'None'], ans: 1, exp: 'Ensures adjacent small pagination/icon controls aren’t dangerously cramped.' },
            { q: 'Why NEVER block orientation (`@media (orientation: landscape) { body::after { content: "Rotate phone" } }`)?', opts: ['CSS error', 'Wheelchair-mounted tablets often cannot physically rotate, locking users permanently out of the app!', 'Battery drain', 'Breaks SSR'], ans: 1, exp: 'WCAG 1.3.4 requires supporting both portrait and landscape orientations cleanly.' },
            { q: 'What CSS property eliminates the legacy 300ms double-tap delay cleanly without breaking pinch zoom?', opts: ['`user-scalable=no`', '`touch-action: manipulation;`', '`pointer-events: none`', '`zoom: 1`'], ans: 1, exp: 'Fast click responsiveness with full zoom retained!' },
            { q: 'Under WCAG 2.2 `Dragging Movements` (2.5.7), what must a drag-to-reorder Kanban or map slider ALSO provide?', opts: ['Faster drag', 'A single-pointer alternative (up/down buttons or clickable slider marks) requiring NO drag gesture!', 'Touchstart only', 'Keyboard lock'], ans: 1, exp: 'Users with motor impairments may be unable to hold-and-drag accurately.' }
          ]
        }
      ]
    },
    {
      id: 'a11y-m2-keyboard-focus-forms',
      title: 'Module 2: Keyboard Navigation, Focus Management & Accessible Forms',
      description: 'Logical Tab order, :focus-visible, focus trapping in dialogs, roving tabindex, and error/hint form binding.',
      topics: [
        {
          id: 'a11y-keyboard-focus',
          title: 'Keyboard Operability, Logical Focus Order & Visible Focus Rings',
          chapterTitle: 'Chapter 2: Keyboard & Forms',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Tab / Shift+Tab / Enter / Space / Esc / Arrow conventions', 'Never reorder cards visually via CSS order/flex-reverse against Tab!', ':focus-visible high-contrast outline + outline-offset', 'WCAG 2.2 Focus Not Obscured by sticky headers!'],
          shortSummary: 'Keep DOM order matching visual reading order cleanly (avoid mismatched `flex-direction: row-reverse`), style unclipped `:focus-visible` outlines, and avoid sticky bars obscuring focused elements (`scroll-padding-top`).',
          whyImportant: 'Visual CSS `order: -1` reorders cards visually while `Tab` STILL jumps in underlying DOM order—making keyboard focus leap erratically across the screen!',
          realWorldUse: 'Navbars, sticky headers with `scroll-padding-top`, and accessible interactive dashboards.',
          explanation: [
            '**DOM Order == Visual Order**: keyboard focus ALWAYS walks DOM source order! Never use Flexbox `row-reverse` or CSS Grid `order` purely for visual layout rearranging of interactive links/buttons.',
            '**WCAG 2.2 Focus Not Obscured**: set **`scroll-padding-top: 80px`** on `html` so tabbing backward (`Shift+Tab`) cleanly scrolls focused buttons into clear view BELOW sticky headers!'
          ],
          howItWorks: '`outline` renders around focused controls while `scroll-padding-top` reserves sticky header margin during keyboard auto-scroll.',
          syntax: 'html { scroll-padding-top: 80px; }\n:focus-visible { outline: 3px solid #0284c7; outline-offset: 2px; }',
          keyRules: ['Keep DOM sequence aligned with visual Left-to-Right / Top-to-Bottom flow.', 'Add `scroll-padding-top` matching sticky navbar height so Tab focus never hides behind fixed headers.', 'Ensure every mouse-hover action (menus/tooltips) also works purely via keyboard!'],
          commonMistakes: ['Putting `outline: none` without `:focus-visible` replacement.', 'Hiding a Delete button visually until `:hover` without also revealing on `:focus-within` (keyboard users never see it!).'],
          terminology: [{ term: 'Focus Not Obscured (2.4.11)', definition: 'WCAG 2.2 requirement ensuring sticky headers/banners never cover the currently keyboard-focused element.' }],
          code: '<main style="padding:16px;font-family:system-ui;">\n  <style>.kbtn:focus-visible{outline:3px solid #0284c7;outline-offset:2px;}</style>\n  <button class="kbtn" type="button" style="background:#0f172a;color:#fff;padding:10px 14px;border:0;border-radius:8px;font-weight:700;">Tab Focus Me</button>\n</main>',
          expectedOutput: 'Keyboard-focused visible outline UI rendered',
          lineByLine: [
            { line: '.kbtn:focus-visible{outline:3px solid #0284c7;outline-offset:2px;}', explanation: 'Draws bold high-contrast keyboard focus ring without layout shifts.' }
          ],
          exercise: {
            title: 'Keyboard Reveal & Sticky Focus Clear CSS',
            question: 'Write an accessible card where `.actions` stays visible on BOTH `:hover` AND `:focus-within`, plus `html { scroll-padding-top: 72px; }` cleanly.',
            requirements: ['Reveal hidden action bar on both :hover and :focus-within with sticky scroll-padding-top'],
            starterCode: '<style>\n  /* Add scroll-padding-top and .row:hover / .row:focus-within reveal */\n</style>\n<div class="row" style="padding:14px;"><button type="button">Open</button></div>',
            hint: '<style>html{scroll-padding-top:72px;} .actions{opacity:0;} .row:hover .actions, .row:focus-within .actions{opacity:1;}</style>',
            testCases: [{ input: '(none)', expectedOutput: 'Keyboard reveal UI rendered' }],
            solutionCode: '<style>html{scroll-padding-top:72px;} .actions{opacity:0;} .row:hover .actions, .row:focus-within .actions{opacity:1;}</style><div class="row" style="padding:14px;"><button class="actions" type="button">Open</button></div>',
            solutionExplanation: 'Prevents sticky headers from covering focused elements and keeps hover actions Tab-reachable.'
          },
          mcqs: [
            { q: 'Why does `html { scroll-padding-top: 80px; }` help keyboard Tab/Shift+Tab navigation?', opts: ['Margins paragraphs', 'Stops browsers from scrolling newly keyboard-focused controls directly underneath an 80px sticky top navbar (WCAG 2.2)!', 'Fixes Safari flex', 'Hides scrollbars'], ans: 1, exp: '`scroll-padding-top` gives automatic breathing margin during focus scrolling.' },
            { q: 'What keyboard hazard comes from CSS `flex-direction: row-reverse` or `order: -1` on navigation bars?', opts: ['No issue', 'Visual screen order swaps while Tab keyboard navigation STILL moves in raw HTML DOM order, disorienting users!', 'Breaks screen readers only', 'Slows paint'], ans: 1, exp: 'Change actual HTML order rather than visually shuffling interactive controls via CSS.' },
            { q: 'If row hover shows an `"Archive"` icon button via `.row:hover .btn { opacity: 1 }`, why do keyboard users fail?', opts: ['Hover unsupported', 'Keyboard `Tab` does NOT trigger CSS `:hover`—always pair `.row:hover .btn, .row:focus-within .btn`!', 'Opacity 0 hides from Tab', 'Both B and C'], ans: 1, exp: '`:focus-within` makes hover-revealed buttons visible during keyboard traversal cleanly (never use `display: none` or `visibility: hidden` on focusable targets!).' },
            { q: 'What happens if a background modal backdrop overlays `<button>` without `inert` or focus trapping?', opts: ['Browser blocks Tab', 'Keyboard Tab walks behind the modal backdrop onto invisible disabled background links!', 'Focuses URL bar', 'Reloads modal'], ans: 1, exp: 'Always trap focus cleanly (`<dialog>.showModal()` + `inert`).' },
            { q: 'Which two keys activate native `<button>` vs native `<a href>`?', opts: ['Only Enter on both', '`<button>`: **Enter AND Space**; `<a href>`: **Enter** (`Space` scrolls page on links!)', 'Space only', 'Tab only'], ans: 1, exp: 'Custom clickable widgets acting like buttons MUST handle BOTH `Enter` and `Space`.' }
          ]
        },
        {
          id: 'a11y-forms-errors-validation',
          title: 'Accessible Forms: `aria-describedby`, `aria-invalid`, Error Summaries & Required Fields',
          chapterTitle: 'Chapter 2: Keyboard & Forms',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Binding hint + error text cleanly via aria-describedby', 'aria-invalid="true" dynamic error signal', 'Error Summary box at top focusing first invalid field on submit!', 'Required asterisks aria-hidden="true" cleanly'],
          shortSummary: 'Wire form hints and inline validation messages cleanly via `aria-describedby` + `aria-invalid="true"`, move focus cleanly to a top Error Summary on invalid submit, and hide `*` noise safely.',
          whyImportant: 'Blind users filling out 10 inputs won\'t notice red helper errors underneath an input unless bound via `aria-describedby` and announced on submit!',
          realWorldUse: 'Multi-field registration/checkout validation following GOV.UK / W3C form error standards.',
          explanation: [
            '**`aria-describedby="pwd-hint pwd-err"`** accepts space-separated IDs so a screen reader reads: *"Password, edit text — Must be 12+ chars — Error: Too short!"*.',
            'When a user clicks `*` to visually mark required fields, screen readers may announce `"star"`: either say `"(required)"` in text or mark `<span aria-hidden="true">*</span>` paired with native `required` / `aria-required="true"`!'
          ],
          howItWorks: 'Setting `aria-invalid="true"` notifies assistive tech state immediately without rewriting `<label>`.',
          syntax: '<input id="pw" type="password" aria-invalid="true" aria-describedby="pw-err" />',
          keyRules: ['Bind inline error text directly to inputs with `aria-describedby="field-err"`.', 'On form submit failure, focus an accessible Error Summary (`role="alert"` / `tabindex="-1"`) listing links directly to each broken field.', 'Avoid placeholder-only fields; always keep permanent visible `<label for>`.'],
          commonMistakes: ['Putting error `<span>` right after input WITHOUT `aria-describedby` (invisible while input holds focus!).', 'Leaving `aria-invalid="true"` permanently set before user submits/interacts.'],
          terminology: [{ term: 'aria-describedby', definition: 'Links supplementary hints or validation error IDs to a focused control.' }],
          code: '<main style="padding:16px;font-family:system-ui;font-size:13px;">\n  <label for="pw" style="display:block;font-weight:700;margin-bottom:4px;">Password <span aria-hidden="true" style="color:#b91c1c;">*</span></label>\n  <input id="pw" type="password" required aria-invalid="true" aria-describedby="pw-err" style="width:100%;box-sizing:border-box;padding:8px;border:2px solid #b91c1c;border-radius:8px;" />\n  <p id="pw-err" style="margin:6px 0 0;color:#b91c1c;font-weight:600;font-size:12px;">Error: Enter at least 12 characters.</p>\n</main>',
          expectedOutput: 'Accessible inline error form field rendered',
          lineByLine: [
            { line: 'aria-invalid="true" aria-describedby="pw-err"', explanation: 'Reads explicit error directly alongside Password label on focus.' }
          ],
          exercise: {
            title: 'Bound Error Field with Hint',
            question: 'Create an email `<label for="em">Email</label>`, `<input id="em" type="email" aria-invalid="true" aria-describedby="em-err" />`, and `<p id="em-err">Error: Valid email required</p>`.',
            requirements: ['Bind label for/id, aria-invalid="true", and aria-describedby="em-err"'],
            starterCode: '<main style="padding:16px;">\n  <!-- Wire accessible error input -->\n</main>',
            hint: '<label for="em">Email</label><input id="em" type="email" aria-invalid="true" aria-describedby="em-err" /><p id="em-err">Error: Valid email required</p>',
            testCases: [{ input: '(none)', expectedOutput: 'Accessible error field rendered' }],
            solutionCode: '<main style="padding:16px;"><label for="em">Email</label><input id="em" type="email" aria-invalid="true" aria-describedby="em-err" /><p id="em-err">Error: Valid email required</p></main>',
            solutionExplanation: 'Surfaces validation details immediately when field receives focus.'
          },
          mcqs: [
            { q: 'Which ARIA attribute connects an inline error `<p id="err-zip">` right underneath an `<input id="zip">` so screen readers announce it automatically?', opts: ['`aria-labelledby` (replaces label name!)', '`aria-describedby="err-zip"`', '`aria-controls`', '`data-error`'], ans: 1, exp: '`aria-describedby` appends error/hint guidance *after* the label.' },
            { q: 'Wait—can `aria-describedby` accept BOTH a hint ID AND an error ID at once (`aria-describedby="hint-1 err-1"`)?', opts: ['No, last overwrites', 'Yes—space-separated ID list announces both in order cleanly!', 'Comma-separated only', 'Throws warning'], ans: 1, exp: 'Supports multi-ID references cleanly!' },
            { q: 'Why mark visual asterisks `<span aria-hidden="true">*</span>` on required labels paired with `required`?', opts: ['Hides required visually', 'Avoids noisy `"star"` speech alongside native `"required"` announcement!', 'Saves DOM', 'Changes color'], ans: 1, exp: 'Screen readers announce `"required"` automatically from the `required` attribute.' },
            { q: 'Where should keyboard focus move when clicking Submit fails validation on 3 fields in a long form?', opts: ['Stay on button silently', 'Move focus to a top Error Summary (`tabindex="-1"`) containing anchor links straight to each failing input ID!', 'Alert() popup', 'Scroll to top without focus'], ans: 1, exp: 'Lets keyboard/screen-reader users jump directly to errors cleanly.' },
            { q: 'Why wait until blur/submit before flipping `aria-invalid="true"` on a fresh empty form?', opts: ['Saves CPU', 'Immediately marking pristine inputs `aria-invalid="true"` shouts `"invalid"` at screen-reader users before they type!', 'Required by HTML', 'Hides hint'], ans: 1, exp: 'Report validation errors only after interaction or submit.' }
          ]
        },
        {
          id: 'a11y-aria-controls',
          title: 'ARIA States & Widgets: `aria-expanded`, `aria-controls`, Accordions & Tabs',
          chapterTitle: 'Chapter 2: Keyboard & Forms',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['aria-expanded="true|false" toggles', 'aria-controls linking panel ID', 'Tabs pattern (`tablist`, `tab`, `tabpanel`, `aria-selected`)', 'Roving tabindex vs active-descendant'],
          shortSummary: 'Model stateful custom disclosures (`aria-expanded`), accessible Tab strips (`role="tablist"`, `role="tab"`, `aria-selected`, `role="tabpanel"`), and arrow-key roving `tabindex`.',
          whyImportant: 'Custom accordion buttons or React Tabs without `aria-expanded` / `aria-selected` leave blind users guessing whether panels opened or which tab is currently selected!',
          realWorldUse: 'Dropdown menus, mega-navigation bars, settings Tabs, and multi-panel dashboards.',
          explanation: [
            '**Toggles & Accordions**: ALWAYS put `aria-expanded="false"` / `"true"` directly on the `<button>` that triggers collapse/expand (never on the panel `<div>`!) alongside `aria-controls="panel-id"`.',
            '**WAI-ARIA Tabs & Roving Tabindex**: in a 4-tab bar, only the *selected* tab (`aria-selected="true"`) gets `tabindex="0"`, while inactive tabs get `tabindex="-1"` and switch cleanly via `Left`/`Right` Arrow keys (so hitting `Tab` jumps cleanly OUT of the tablist straight into `<div role="tabpanel">`)!'
          ],
          howItWorks: 'Screen readers expose `expanded`/`collapsed` and `selected` states automatically from ARIA boolean properties.',
          syntax: '<button type="button" aria-expanded="true" aria-controls="panel-1">Filter</button>\n<div id="panel-1">...</div>',
          keyRules: ['Place `aria-expanded` on the trigger `<button>`, NEVER on the target `<div>` panel.', 'In Tablists, keep strictly ONE active tab with `tabindex="0"` and support Left/Right Arrow switching.', 'Never hide inactive panels with empty text only—apply `hidden` attribute so screen readers skip collapsed tabs cleanly!'],
          commonMistakes: ['Putting `aria-expanded="true"` onto the menu `<ul>` instead of the `<button>` opening it!', 'Forgetting Arrow navigation inside `role="tablist"` or leaving all tabs in `Tab` sequence needlessly.'],
          terminology: [{ term: 'Roving Tabindex', definition: 'Keyboard pattern setting `tabindex="0"` strictly on the active composite widget item and `-1` on siblings navigated via Arrow keys.' }],
          code: '<main style="padding:16px;font-family:system-ui;font-size:13px;">\n  <div role="tablist" aria-label="Settings" style="display:flex;gap:8px;margin-bottom:10px;">\n    <button type="button" role="tab" id="t1" aria-selected="true" aria-controls="p1" tabindex="0" style="background:#0284c7;color:#fff;border:0;padding:8px 12px;border-radius:8px;font-weight:700;">Profile</button>\n    <button type="button" role="tab" id="t2" aria-selected="false" aria-controls="p2" tabindex="-1" style="background:#e2e8f0;color:#0f172a;border:0;padding:8px 12px;border-radius:8px;">Billing</button>\n  </div>\n  <div id="p1" role="tabpanel" aria-labelledby="t1" style="padding:12px;border:1px solid #bae6fd;border-radius:10px;">Active Profile Panel</div>\n</main>',
          expectedOutput: 'Accessible WAI-ARIA Tablist rendered',
          lineByLine: [
            { line: 'role="tablist" -> role="tab" -> aria-selected="true" tabindex="0"', explanation: 'Implements standard ARIA tablist + roving tabindex contract.' },
            { line: 'role="tabpanel" aria-labelledby="t1"', explanation: 'Links panel back cleanly to controlling tab label.' }
          ],
          exercise: {
            title: 'Accessible Dropdown Toggle & Panel',
            question: 'Create `<button type="button" aria-expanded="false" aria-controls="menu-1">Account</button>` and `<div id="menu-1" hidden><a href="#prof">Profile</a></div>`.',
            requirements: ['Bind trigger button aria-expanded and aria-controls to hidden panel id'],
            starterCode: '<main style="padding:16px;">\n  <!-- Add aria-expanded toggle button and hidden panel -->\n</main>',
            hint: '<button type="button" aria-expanded="false" aria-controls="menu-1">Account</button><div id="menu-1" hidden><a href="#prof">Profile</a></div>',
            testCases: [{ input: '(none)', expectedOutput: 'Dropdown toggle UI rendered' }],
            solutionCode: '<main style="padding:16px;"><button type="button" aria-expanded="false" aria-controls="menu-1">Account</button><div id="menu-1" hidden><a href="#prof">Profile</a></div></main>',
            solutionExplanation: 'Announces toggle state clearly and hides inactive drawer links via `hidden`.'
          },
          mcqs: [
            { q: 'On which element MUST `aria-expanded="false"` live for a collapsible accordion or dropdown menu?', opts: ['On the collapsible `<div>` panel', 'On the triggering `<button>` control itself!', 'On parent `<div>`', 'On `<body>`'], ans: 1, exp: 'Users hear `"Account, button, collapsed"` directly while focused on the trigger!' },
            { q: 'In a WAI-ARIA `role="tablist"` with 5 tabs, why use roving tabindex (`tabindex="0"` on active tab, `-1` on others + Left/Right Arrows)?', opts: ['Faster CSS', 'Lets `Tab` jump cleanly in 1 step past the whole tablist straight into `<div role="tabpanel">`!', 'Required by Flexbox', 'Blocks mouse click'], ans: 1, exp: 'Composite widgets act as a single Tab stop using Arrow keys internally.' },
            { q: 'Wait—when toggling an icon button like `"Mute"` or `"Bookmark"`, which attribute communicates pressed state instead of `aria-expanded`?', opts: ['`aria-selected`', '`aria-pressed="true"` / `"false"` (leaving label `"Mute"` static instead of changing both label AND state!)', '`aria-checked`', '`aria-live`'], ans: 1, exp: 'Don’t change `"Mute"` to `"Unmute"` AND set `aria-pressed="true"` together ("Mute toggle button pressed" -> double negation!).' },
            { q: 'Why attach `hidden` (or `display: none`) to inactive `<div role="tabpanel" hidden>` panels?', opts: ['Colors blue', 'Removes inactive tabs cleanly from visual layout AND screen-reader reading order', 'Saves network', 'Enables animation'], ans: 1, exp: 'Without `hidden`, screen readers wander straight through collapsed panels.' },
            { q: 'Why NEVER put `role="menu"` / `role="menuitem"` onto regular website `<nav>` navigation dropdowns?', opts: ['Doesn\'t style', '`role="menu"` implies OS desktop application menu shortcuts (arrows/no Tab between items), breaking normal link navigation expectations!', 'Banned in Chrome', 'Disables href'], ans: 1, exp: 'Standard website `<nav>` dropdowns are disclosure buttons + lists of `<a href>` links!' }
          ]
        },
        {
          id: 'a11y-dialogs-focus-trap',
          title: 'Accessible Modals, Drawers, Focus Trapping & Focus Return',
          chapterTitle: 'Chapter 2: Keyboard & Forms',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Focus enters modal on open', 'Focus trapped cleanly inside open modal (`inert` / `<dialog>.showModal()`)', 'Escape closes cleanly without trapping forever', 'Focus returns directly to the trigger button on close!'],
          shortSummary: 'Build frustration-free accessible modals: move focus inside upon opening, isolate background content (`<dialog>.showModal()` or `inert`), close on `Escape`, and **restore focus to the opening button** cleanly upon close!',
          whyImportant: 'Closing a modal cleanly often forgets focus restoration—dropping keyboard users all the way back to the very top of `<body>`!',
          realWorldUse: 'Confirmation sheets, mobile filter drawers, lightbox modals, and command palettes.',
          explanation: [
            '**Four Modal Commandments**: (1) Label modal via `aria-labelledby="modal-title"`, (2) Move focus inside on open (`<dialog>.showModal()` handles automatically!), (3) Isolate outer page with Top Layer / `inert`, (4) Close cleanly on `Escape` AND **return focus straight back to `triggerBtn.focus()`**!',
            'Note on `<dialog>` vs React/custom modal portals: `<dialog>.showModal()` handles all 4 natively in browsers automatically!'
          ],
          howItWorks: 'Storing `previousFocus = document.activeElement` before opening guarantees clean restoration when triggered by close or Escape.',
          syntax: '<dialog aria-labelledby="dlg-title">\n  <h2 id="dlg-title">Delete Track?</h2>\n  <button type="button">Cancel</button>\n</dialog>',
          keyRules: ['Always restore keyboard focus back to the trigger button upon modal close (`<dialog>.showModal()` handles natively!).', 'Include explicit visible Close `<button type="button" aria-label="Close dialog">` inside modals alongside `Escape`.', 'Mark `<main inert>` when sliding custom non-`<dialog>` mobile drawers open.'],
          commonMistakes: ['Destroying a custom modal from DOM without calling `.focus()` back on the trigger button (focus vanishes to `<body>`!).', 'Setting `autofocus` onto destructive `"Delete permanently"` buttons instead of neutral `"Cancel"` or dialog heading!'],
          terminology: [{ term: 'Focus Restoration', definition: 'Returning keyboard focus cleanly back to the element that launched a modal/drawer after dismissal.' }],
          code: '<main style="padding:16px;font-family:system-ui;">\n  <section role="dialog" aria-modal="true" aria-labelledby="m-title" style="border:2px solid #0284c7;border-radius:14px;padding:14px;background:#fff;box-shadow:0 12px 24px rgb(15 23 42 / 0.12);">\n    <h2 id="m-title" style="margin:0 0 6px;font-size:15px;">Confirm Action</h2>\n    <p style="margin:0 0 12px;font-size:12px;color:#475569;">Esc closes cleanly and returns focus to opener.</p>\n    <button type="button" style="background:#e2e8f0;border:0;padding:8px 12px;border-radius:8px;font-weight:700;">Cancel</button>\n  </section>\n</main>',
          expectedOutput: 'Accessible dialog markup rendered',
          lineByLine: [
            { line: 'role="dialog" aria-modal="true" aria-labelledby="m-title"', explanation: 'Identifies modal dialog container cleanly by visible heading ID.' }
          ],
          exercise: {
            title: 'Accessible Modal Dialog Container',
            question: 'Create `<div role="dialog" aria-modal="true" aria-labelledby="dlg-h"><h2 id="dlg-h">Session Timeout</h2><button type="button">Stay Signed In</button></div>` cleanly.',
            requirements: ['Include role="dialog", aria-modal="true", aria-labelledby matching h2 id, and native button'],
            starterCode: '<main style="padding:16px;">\n  <!-- Add accessible modal structure -->\n</main>',
            hint: '<div role="dialog" aria-modal="true" aria-labelledby="dlg-h"><h2 id="dlg-h">Session Timeout</h2><button type="button">Stay Signed In</button></div>',
            testCases: [{ input: '(none)', expectedOutput: 'Accessible modal markup rendered' }],
            solutionCode: '<main style="padding:16px;"><div role="dialog" aria-modal="true" aria-labelledby="dlg-h"><h2 id="dlg-h">Session Timeout</h2><button type="button">Stay Signed In</button></div></main>',
            solutionExplanation: 'Standard WAI-ARIA modal labeling and native close trigger.'
          },
          mcqs: [
            { q: 'What disorienting UX bug hits keyboard users when closing an accessible modal without restoring focus?', opts: ['Modal reopens', 'Focus gets lost/reset onto `<body>`, forcing users to Tab from the top of the entire page again!', 'Scrolls footer', 'Throws JS error'], ans: 1, exp: 'Restore focus cleanly to `openerButton` (handled automatically by native `<dialog>.showModal()`!).' },
            { q: 'Why add `aria-modal="true"` on custom `role="dialog"` elements (note `<dialog>.showModal()` adds it implicitly)?', opts: ['Dims background', 'Tells assistive screen readers to restrict virtual cursor navigation solely inside the dialog rather than reading background DOM', 'Enables Esc', 'Adds z-index'], ans: 1, exp: 'Still pair with `inert` on background `<main>` for real DOM pointer/keyboard blocking!' },
            { q: 'Which element should receive initial focus when opening a destructive `"Delete Account?"` confirmation modal?', opts: ['`"Confirm Delete Forever"` red button', 'Safer `"Cancel"` button or the dialog container/heading (`tabindex="-1"`), preventing accidental Enter keypress wipes!', '`<footer>`', 'Search input'], ans: 1, exp: 'Guard destructive actions from hasty accidental Enter activation.' },
            { q: 'Which HTML element gives Top Layer, `Escape`, `::backdrop`, background `inert`, and focus return with zero custom JS trap?', opts: ['`<section modal>`', '`<dialog>` launched via `.showModal()`', '`<div>` with `z-index: 9999`', '`popover` alone'], ans: 1, exp: 'Always reach for native `<dialog>.showModal()` first.' },
            { q: 'Why include a visible `<button aria-label="Close">×</button>` inside modals alongside `Escape`?', opts: ['Only Safari', 'Touch-screen and voice-control users don\'t have an Escape key easily available—provide BOTH mouse/touch Close button and Escape!', 'Needed for focus trap', 'Styling'], ans: 1, exp: 'Multimodal dismissal supports touch, keyboard, and voice users equally.' }
          ]
        },
        {
          id: 'a11y-dynamic-spa-routes',
          title: 'SPA Route Announcements, Focus Reset & Accessible Notifications',
          chapterTitle: 'Chapter 2: Keyboard & Forms',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          subtopics: ['SPA route transitions stay silent unless title + focus update!', 'Updating document.title per client route', 'Moving focus to <main> or route <h1> cleanly on navigation', 'Non-blocking toast notifications without auto-dismiss traps'],
          shortSummary: 'Fix the #1 React/Vue SPA accessibility gap: update **`document.title`**, move focus cleanly onto the new route `<h1>` or `<main tabindex="-1">`, and avoid auto-vanishing error toasts (`<= 5s`).',
          whyImportant: 'Clicking a link in a Single-Page App changes DOM silently without reloading the browser—blind users hear NOTHING unless you announce route changes and move focus!',
          realWorldUse: 'React Router / Next.js App Router accessible navigation and toast systems.',
          explanation: [
            '**SPA Navigation Fix**: on every route navigation, (1) update `document.title = "Orders | CodePulse"`, (2) move keyboard focus cleanly to the new `<h1>` (`tabindex="-1"`) OR announce `"Navigated to Orders"` inside a polite live region!',
            '**Toast Timing (WCAG 2.2.1 Timing Adjustable)**: never auto-dismiss toasts containing critical links or error details in 3 seconds—give users plenty of time or persistent dismiss controls.'
          ],
          howItWorks: 'Mimicking full browser document load notifications restores lost SPA navigation feedback.',
          syntax: 'document.title = "Orders - CodePulse";\nheadingRef.current?.focus();',
          keyRules: ['Update `document.title` uniquely on every SPA page navigation.', 'Focus the new `<h1 tabindex="-1">` or update a route-announcer `aria-live="polite"` region.', 'Never auto-hide actionable or error toasts too quickly.'],
          commonMistakes: ['Leaving `document.title` static `"React App"` across all 20 routes!', 'Keeping focus stranded inside the header link or collapsed sidebar after navigating pages!'],
          terminology: [{ term: 'SPA Route Announcer', definition: 'Polite live region and/or focus transfer pattern signaling client-side page changes to screen readers.' }],
          code: '<main tabindex="-1" style="padding:16px;font-family:system-ui;">\n  <h1 tabindex="-1" style="margin:0 0 6px;font-size:16px;color:#0f172a;">Orders (SPA Route Focus Target)</h1>\n  <p role="status" aria-live="polite" style="margin:0;font-size:12px;color:#0369a1;">Document title updated &amp; focus placed at route heading.</p>\n</main>',
          expectedOutput: 'SPA route focus pattern rendered',
          lineByLine: [
            { line: '<h1 tabindex="-1">', explanation: 'Accepts `h1.focus()` after route switch without polluting manual Tab order.' }
          ],
          exercise: {
            title: 'SPA Route Focus Heading & Live Banner',
            question: 'Create `<main tabindex="-1"><h1 tabindex="-1">Billing</h1><p role="status" aria-live="polite">Loaded Billing page</p></main>` cleanly.',
            requirements: ['Use tabindex="-1" focus target and polite live banner'],
            starterCode: '<div>\n  <!-- Add focusable main/h1 + polite announcer -->\n</div>',
            hint: '<main tabindex="-1"><h1 tabindex="-1">Billing</h1><p role="status" aria-live="polite">Loaded Billing page</p></main>',
            testCases: [{ input: '(none)', expectedOutput: 'SPA route target rendered' }],
            solutionCode: '<main tabindex="-1" style="padding:16px;"><h1 tabindex="-1">Billing</h1><p role="status" aria-live="polite">Loaded Billing page</p></main>',
            solutionExplanation: 'Standard SPA route transition pattern combining focus transfer and live confirmation.'
          },
          mcqs: [
            { q: 'Why do blind users feel lost clicking `<Link>` transitions in React/Vue Single-Page Apps unless handled explicitly?', opts: ['Too fast', 'No full browser reload occurs, so screen readers receive zero default announcement and focus often stays stranded in the old nav bar!', 'CSS hides H1', 'ARIA disabled'], ans: 1, exp: 'Update `document.title` AND announce/focus new heading or `<main tabindex="-1">`!' },
            { q: 'Why update `document.title` dynamically on every SPA client route?', opts: ['Bookmarks only', '`document.title` is the very first thing screen readers announce on page focus/switches AND distinguishes open browser tabs!', 'Faster CSS', 'SEO only'], ans: 1, exp: 'Required by WCAG 2.4.2 Page Titled.' },
            { q: 'Why does an actionable toast `"Undo Delete"` that auto-hides after 3 seconds violate WCAG 2.2.1?', opts: ['Color contrast', 'Motor-impaired and screen-reader users often cannot locate and click transient 3-second action buttons before vanishing!', 'Invalid ARIA', 'Missing icon'], ans: 1, exp: 'Allow pausing/dismissing important actionable messages.' },
            { q: 'Does `<h1 tabindex="-1">` add `<h1>` to normal `Tab` cycling?', opts: ['Yes, confusing users', 'No! `-1` makes it programmatically focusable (`h1.focus()`) ONLY while keeping it out of Tab stops!', 'Focuses automatically on CSS', 'Disables voice'], ans: 1, exp: 'Negative `tabindex="-1"` = script-focusable only.' },
            { q: 'Wait—when routing transitions re-mount the entire app, where should a `role="status"` route announcer sit?', opts: ['Inside unmounting child page', 'Mounted persistently *above* the dynamic `<Routes>` outlet so it isn’t destroyed mid-announcement!', 'Inside `<footer>`', 'On `<h1>`'], ans: 1, exp: 'Live regions must stay mounted while updating their text.' }
          ]
        }
      ]
    },
    {
      id: 'a11y-m3-patterns-media-motion',
      title: 'Module 3: Complex Patterns, Tables, Media & Cognitive/Motion UX',
      description: 'Accessible cards & menus, sortable data tables, animations & reduced motion, cognitive clarity, and custom checkboxes/switches.',
      topics: [
        {
          id: 'a11y-switches-toggles-controls',
          title: 'Accessible Switches (`role="switch"`), Toggle Buttons & Checkboxes',
          chapterTitle: 'Chapter 3: Patterns & Media',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          subtopics: ['role="switch" with aria-checked="true|false"', 'aria-pressed="true|false" toggle buttons (Favorite, Mute)', 'Native <input type="checkbox"> vs custom SVG wrapper', 'Keeping labels static when toggling state!'],
          shortSummary: 'Distinguish toggle switches (`role="switch"` + `aria-checked`), stateful press buttons (`aria-pressed`), and checkboxes clearly—and never flip BOTH the visible label text AND pressed state at once!',
          whyImportant: 'Changing `"Mute"` -> `"Unmute"` while simultaneously setting `aria-pressed="true"` confuses screen readers (`"Unmute, toggle button, pressed"`)!',
          realWorldUse: 'Dark mode switches (`role="switch"`), audio mute/like buttons (`aria-pressed`), and settings preferences.',
          explanation: [
            '**`role="switch"`**: announces `"on"` / `"off"` cleanly using `aria-checked="true" | "false"` (perfect for Settings toggles like `"Dark Mode"`!). Activate with BOTH `Enter` and `Space` when implemented on `<button type="button" role="switch">`.',
            '**Toggle Buttons (`aria-pressed`)**: keep the visible text constant (`"Bookmark"` or `"Mute"`), and let `aria-pressed="true" | "false"` tell assistive software whether it\'s active!'
          ],
          howItWorks: 'Putting `role="switch"` on a native `<button type="button">` inherits Tab focus + Enter/Space keys automatically.',
          syntax: '<button type="button" role="switch" aria-checked="true">Dark Mode</button>',
          keyRules: ['Keep visible label constant on `aria-pressed` and `role="switch"` controls.', 'Apply `role="switch"` onto `<button type="button">` (or native `<input type="checkbox" role="switch">`) so Enter/Space work natively.', 'Show clear visual ON/OFF pill track contrast (>= 3:1!).'],
          commonMistakes: ['Flipping text `"Play" -> "Pause"` AND toggling `aria-pressed="true"` together (double inversion!).', 'Building switches from `<div role="switch">` without keyboard Enter/Space handling.'],
          terminology: [{ term: 'role="switch"', definition: 'ARIA checkbox specialization exposing explicit `"on"` / `"off"` switch semantics via `aria-checked`.' }],
          code: '<main style="padding:16px;font-family:system-ui;display:flex;flex-direction:column;gap:10px;">\n  <button type="button" role="switch" aria-checked="true" style="display:inline-flex;align-items:center;gap:10px;padding:8px 12px;border-radius:10px;border:1px solid #0284c7;background:#f0f9ff;color:#0f172a;font-weight:700;">\n    Notifications <span aria-hidden="true" style="background:#0284c7;color:#fff;padding:2px 8px;border-radius:999px;font-size:11px;">ON</span>\n  </button>\n</main>',
          expectedOutput: 'Accessible role="switch" toggle rendered',
          lineByLine: [
            { line: 'role="switch" aria-checked="true"', explanation: 'Exposes unambiguous On/Off semantics directly on native `<button>`.' }
          ],
          exercise: {
            title: 'Accessible Bookmark & Switch Pair',
            question: 'Create `<button type="button" role="switch" aria-checked="false">Email Alerts</button>` and `<button type="button" aria-pressed="true">Bookmark</button>` cleanly.',
            requirements: ['Use native button with role="switch" + aria-checked and toggle with aria-pressed'],
            starterCode: '<main style="padding:16px;display:flex;gap:10px;">\n  <!-- Add accessible switch and pressed button -->\n</main>',
            hint: '<button type="button" role="switch" aria-checked="false">Email Alerts</button><button type="button" aria-pressed="true">Bookmark</button>',
            testCases: [{ input: '(none)', expectedOutput: 'Switch and pressed buttons rendered' }],
            solutionCode: '<main style="padding:16px;display:flex;gap:10px;"><button type="button" role="switch" aria-checked="false">Email Alerts</button><button type="button" aria-pressed="true">Bookmark</button></main>',
            solutionExplanation: 'Uses native buttons with exact boolean ARIA state attributes.'
          },
          mcqs: [
            { q: 'What ARIA attribute tracks whether `<button role="switch">` is on or off?', opts: ['`aria-pressed`', '`aria-checked="true" | "false"`', '`aria-selected`', '`aria-expanded`'], ans: 1, exp: '`role="switch"` always uses `aria-checked` (mapped to `"on"`/`"off"`).' },
            { q: 'Why avoid changing `"Mute"` to `"Unmute"` when setting `aria-pressed="true"` on a mute button?', opts: ['CSS breaks', 'Double-inversion: screen readers announce `"Unmute, toggle button, pressed"`, leaving users unsure if audio IS muted!', 'Fails Safari', 'Disables Enter'], ans: 1, exp: 'Either keep `"Mute"` + `aria-pressed` OR swap `"Mute"` <-> `"Unmute"` cleanly WITHOUT `aria-pressed`!' },
            { q: 'Why build custom switches with `<button type="button" role="switch">` instead of `<div role="switch">`?', opts: ['Rounder corners', 'Native `<button>` provides `Tab` focus and `Enter`/`Space` handling with zero boilerplate!', 'Skips contrast', 'Validates forms'], ans: 1, exp: 'Native elements prevent keyboard omission bugs.' },
            { q: 'Which check applies to an icon toggle thumb circle inside an ON/OFF switch track?', opts: ['1:1 ok', 'Ensure switch border/knob contrast >= **3:1** so low-vision users distinguish ON vs OFF track state cleanly!', 'Needs 7:1', 'Text only'], ans: 1, exp: 'WCAG 1.4.11 covers UI control state indicators.' },
            { q: 'Should `<button role="switch">` submit a surrounding `<form>` when toggled?', opts: ['Yes always', 'No! Always pass **`type="button"`** so toggling doesn’t accidentally submit the form!', 'Only in React', 'Type checkbox only'], ans: 1, exp: 'Default `<button>` type inside `<form>` is `"submit"`!' }
          ]
        },
        {
          id: 'a11y-motion-audit',
          title: 'Motion Sensitivity (`prefers-reduced-motion`), Pause Controls & Audits',
          chapterTitle: 'Chapter 3: Patterns & Media',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          subtopics: ['WCAG 2.2.2 Pause/Stop/Hide on auto-moving UI > 5s', 'Honoring @media (prefers-reduced-motion: reduce)', 'Avoiding flashing content (> 3 flashes/sec seizure hazard!)', 'Automated axe-core / Lighthouse vs manual keyboard audits'],
          shortSummary: 'Honor `@media (prefers-reduced-motion: reduce)`, provide Pause controls for auto-advancing carousels lasting > 5s, avoid rapid flashing, and pair `axe-core` automated scans with manual Tab + screen-reader testing.',
          whyImportant: 'Automated tools catch ONLY ~30–40% of real accessibility bugs (like trapped modal focus, broken Tab order, or non-keyboard custom divs)—manual keyboard audits are irreplaceable!',
          realWorldUse: 'CI accessibility gates (`axe-playwright`), carousel Pause buttons, and motion-safe design tokens.',
          explanation: [
            '**Reduced Motion Is NOT No Feedback**: replace huge spatial slides, parallax, and bouncing icons with gentle opacity fades inside `@media (prefers-reduced-motion: reduce)`—keep subtle loading spinners or explicit state changes understandable!',
            '**Automated vs Manual Testing**: `axe` catches missing contrast/labels/IDs fast, while tabbing through your entire page with mouse unplugged proves real keyboard usability.'
          ],
          howItWorks: 'Media queries read OS Accessibility "Reduce Motion" toggles transparently without requiring site settings.',
          syntax: '@media (prefers-reduced-motion: reduce) {\n  .slide-panel { transition: opacity 0.15s linear; transform: none; }\n}',
          keyRules: ['Provide a visible Pause/Stop toggle for any auto-rotating banner lasting > 5 seconds (WCAG 2.2.2).', 'Never flash brightness/colors > 3 times per second (seizure risk, WCAG 2.3.1).', 'Always combine automated (`axe`/Lighthouse) checks with real Tab/Shift+Tab/Enter/Esc keyboard walkthroughs!'],
          commonMistakes: ['Assuming `"100 Lighthouse Accessibility"` guarantees your web app works cleanly for blind/keyboard users (Lighthouse cannot test full dynamic keyboard flow!).', 'Removing focus transitions or loading indicators completely under `prefers-reduced-motion`.'],
          terminology: [{ term: 'Pause, Stop, Hide (2.2.2)', definition: 'WCAG rule requiring user pause controls for moving, blinking, scrolling, or auto-updating content lasting over 5 seconds.' }],
          code: '<main style="padding:16px;font-family:system-ui;">\n  <style>@media (prefers-reduced-motion: reduce){ .anim { animation: none !important; transition: opacity 0.15s ease !important; } }</style>\n  <div class="anim" style="padding:12px;border:1px solid #bae6fd;border-radius:10px;background:#f0f9ff;font-size:13px;color:#0369a1;font-weight:700;">Motion-safe opacity fallback active</div>\n</main>',
          expectedOutput: 'Reduced-motion accessible UI rendered',
          lineByLine: [
            { line: '@media (prefers-reduced-motion: reduce)', explanation: 'Strips spatial bounce while retaining quick subtle opacity state change.' }
          ],
          exercise: {
            title: 'Auto-Ticker with Pause Control',
            question: 'Wrap a ticker banner `<section aria-label="Announcements"><button type="button" aria-pressed="false">Pause ticker</button><p>Release v3 live</p></section>` with reduced-motion guard.',
            requirements: ['Provide Pause button cleanly alongside banner content'],
            starterCode: '<main style="padding:16px;">\n  <!-- Add accessible ticker with Pause control -->\n</main>',
            hint: '<section aria-label="Announcements"><button type="button" aria-pressed="false">Pause ticker</button><p>Release v3 live</p></section>',
            testCases: [{ input: '(none)', expectedOutput: 'Pause-controlled banner rendered' }],
            solutionCode: '<main style="padding:16px;"><section aria-label="Announcements"><button type="button" aria-pressed="false">Pause ticker</button><p>Release v3 live</p></section></main>',
            solutionExplanation: 'Satisfies WCAG 2.2.2 user control for auto-updating/moving notices.'
          },
          mcqs: [
            { q: 'Roughly what share of real accessibility barriers do automated linters (`axe`, Lighthouse) detect on average?', opts: ['100% fully', 'Around 30–40% (syntax/contrast/missing labels)—you MUST also test Tab keyboard flow & screen readers manually!', '5%', '95%'], ans: 1, exp: 'Semantic accuracy, logical Tab order, and dynamic focus restoration need human audits.' },
            { q: 'Under WCAG 2.2.2, what MUST an auto-scrolling hero carousel that runs > 5 seconds provide?', opts: ['Speed limit only', 'A keyboard-accessible **Pause / Stop** control (and better yet, don’t auto-rotate unprompted!)', 'Higher contrast', 'Alt text'], ans: 1, exp: 'Distracting motion impairs reading and cognitive focus unless pausable.' },
            { q: 'What threshold triggers WCAG 2.3.1 Three Flashes photosensitive seizure danger?', opts: ['Slow pulse 0.5/s', 'More than **3 flashes in any 1-second period**', '1 fade', 'Dark toggle'], ans: 1, exp: 'Strictly avoid rapid strobing flashes anywhere.' },
            { q: 'What does `prefers-reduced-motion: reduce` mean to designers?', opts: ['Delete every loader and transition', 'Replace dizzying slides/zooms/parallax with calm short `opacity` crossfades while keeping clear feedback!', 'Turn site grayscale', 'Mute audio'], ans: 1, exp: 'Reduced motion != zero feedback.' },
            { q: 'Quickest zero-tool 2-minute accessibility smoke test any developer can run on every PR?', opts: ['Check console', 'Unplug mouse and navigate the entire screen flow purely with **`Tab`**, **`Shift+Tab`**, **`Enter`**, **`Space`**, and **`Esc`**!', 'Zoom to 50%', 'Clear cookies'], ans: 1, exp: 'Catches focus traps, unfocusable divs, missing focus rings, and modal leaks immediately!' }
          ]
        },
        {
          id: 'a11y-tables-sortable-grid',
          title: 'Accessible Sortable Tables (`aria-sort`), Empty States & Data Displays',
          chapterTitle: 'Chapter 3: Patterns & Media',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          subtopics: ['aria-sort="ascending | descending | none" on clickable <th scope>', 'Interactive <button> inside <th> (never onclick directly on <th>!)', 'Clear Empty-State & Loading messages via role="status"', 'Overflow mobile scroll region tabindex="0"'],
          shortSummary: 'Put clickable sort buttons *inside* `<th scope="col">` (exposing `aria-sort="ascending"` cleanly), label empty/loading table states accessibly, and make wide scroll wrappers keyboard-scrollable (`tabindex="0" role="region"`).',
          whyImportant: 'Attaching `onclick` directly onto a bare `<th>Price</th>` skips keyboard Tab navigation completely unless a real `<button type="button">` wraps `"Price"`!',
          realWorldUse: 'Admin dashboards, order tables, leaderboard sorting, and responsive data grids.',
          explanation: [
            '**Sortable Column Pattern**: `<th scope="col" aria-sort="ascending"><button type="button">Price &#9650;</button></th>` — note `aria-sort` belongs on the `<th>`, while `<button>` receives click/Tab focus cleanly!',
            'Notice when a wide table container sets `overflow-x: auto` on narrow screens, adding `tabindex="0" role="region" aria-label="Orders table"` lets keyboard-only users scroll the table horizontally with Left/Right Arrows!'
          ],
          howItWorks: 'Screen readers announce column sort direction directly from `<th>` `aria-sort` state upon entering the cell or pressing the button.',
          syntax: '<th scope="col" aria-sort="ascending"><button type="button">Latency</button></th>',
          keyRules: ['Place `<button>` INSIDE `<th scope="col">`, and keep `aria-sort` on the `<th>`!', 'Keep at most ONE `aria-sort="ascending|descending"` active at a time unless multi-sort is explicitly supported.', 'Make wide horizontally scrollable table wrappers `tabindex="0"` + `role="region"`.'],
          commonMistakes: ['Putting `aria-sort="ascending"` on `<button>` instead of `<th>`!', 'Adding `onClick` directly onto `<th>` without a focusable inner `<button>`.'],
          terminology: [{ term: 'aria-sort', definition: 'Table header attribute (`ascending`, `descending`, `other`, `none`) indicating current sort order.' }],
          code: '<main style="padding:16px;font-family:system-ui;">\n  <div role="region" aria-label="Services" tabindex="0" style="overflow-x:auto;">\n    <table style="width:100%;border-collapse:collapse;font-size:12px;">\n      <thead><tr style="background:#e0f2fe;"><th scope="col" aria-sort="ascending" style="padding:6px;text-align:left;"><button type="button" style="background:none;border:0;font-weight:700;color:#0369a1;cursor:pointer;">Service &#9650;</button></th><th scope="col" style="padding:6px;text-align:left;">p95</th></tr></thead>\n      <tbody><tr><th scope="row" style="padding:6px;text-align:left;">Auth</th><td style="padding:6px;">18ms</td></tr></tbody>\n    </table>\n  </div>\n</main>',
          expectedOutput: 'Accessible sortable table rendered',
          lineByLine: [
            { line: '<th scope="col" aria-sort="ascending"><button type="button">Service</button></th>', explanation: 'Keyboard-sortable header announcing ascending order properly.' }
          ],
          exercise: {
            title: 'Accessible Sortable Column Header',
            question: 'Write `<table><thead><tr><th scope="col" aria-sort="descending"><button type="button">Score</button></th></tr></thead><tbody><tr><td>98</td></tr></tbody></table>` cleanly.',
            requirements: ['Place aria-sort on <th> and wrap label inside <button type="button">'],
            starterCode: '<main style="padding:16px;">\n  <!-- Add sortable table header -->\n</main>',
            hint: '<table><thead><tr><th scope="col" aria-sort="descending"><button type="button">Score</button></th></tr></thead><tbody><tr><td>98</td></tr></tbody></table>',
            testCases: [{ input: '(none)', expectedOutput: 'Sortable table rendered' }],
            solutionCode: '<main style="padding:16px;"><table><thead><tr><th scope="col" aria-sort="descending"><button type="button">Score</button></th></tr></thead><tbody><tr><td>98</td></tr></tbody></table></main>',
            solutionExplanation: 'Matches WAI-ARIA sortable table specification accurately.'
          },
          mcqs: [
            { q: 'Which element carries `aria-sort="ascending"` while `<button type="button">` handles keyboard clicks?', opts: ['Both on `<button>`', '`aria-sort` goes on the **`<th>`**, while `<button>` sits inside `<th>`!', 'On `<table>`', 'On `<tr>`'], ans: 1, exp: 'Spec attaches `aria-sort` strictly to `<th>` / `role="columnheader"`.' },
            { q: 'Why wrap an `overflow-x: auto` table container with `tabindex="0" role="region" aria-label="..."`?', opts: ['Adds borders', 'Scrollable containers aren’t keyboard-scrollable with Arrow keys unless made focusable (`tabindex="0"`) or holding focusable internals!', 'Forces grid', 'Hides overflow'], ans: 1, exp: 'WCAG Keyboard 2.1.1 ensures horizontal scroll works without a mouse.' },
            { q: 'Why NEVER attach `onClick` directly to `<th scope="col">Price</th>` without an inner `<button>`?', opts: ['Slow event', '`<th>` isn’t focusable via Tab and lacks button semantics for screen readers', 'Breaks `colspan`', 'Invalid HTML'], ans: 1, exp: 'Interactive controls inside headers need real `<button>` triggers.' },
            { q: 'If `"&#9650;"` visual sort arrow sits inside `<button>Price <span aria-hidden="true">&#9650;</span></button>`, why hide the arrow triangle with `aria-hidden`?', opts: ['CSS color', 'Avoids screen readers reading `"black up-pointing triangle"` while `aria-sort="ascending"` ALREADY announces sort order cleanly!', 'Hides visually', 'Font bug'], ans: 1, exp: 'Keeps spoken button labels crisp and clean.' },
            { q: 'What value should `aria-sort` have on currently UNSORTED sortable columns?', opts: ['`"ascending"`', '`"none"` (or omitted cleanly until clicked)', '`"false"`', '`"unsorted"`'], ans: 1, exp: '`"none"` clearly signals column can be sorted without an active sort.' }
          ]
        },
        {
          id: 'a11y-cognitive-autocomplete',
          title: 'Cognitive Accessibility, Combobox Autocomplete & Error Prevention',
          chapterTitle: 'Chapter 3: Patterns & Media',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          subtopics: ['Plain concise English & predictable navigation layouts', 'WCAG 2.2 Accessible Authentication (allow paste in password fields!!)', 'WCAG 2.2 Redundant Entry avoidance', 'ARIA Combobox basics (`role="combobox"`, `aria-activedescendant`)'],
          shortSummary: 'Design cognitively clear UIs cleanly: **NEVER block paste into password/OTP inputs** (WCAG 2.2 Accessible Authentication!), avoid duplicate entry across checkout steps, and structure comboboxes accessibly.',
          whyImportant: 'Blocking paste (`onPaste={e => e.preventDefault()}`) on Confirm Password or Email fields locks out password-manager users and cognitive-disability users immediately—violating WCAG 2.2 AA!',
          realWorldUse: 'Login/registration security, multi-step onboarding, and search typeahead comboboxes.',
          explanation: [
            '**WCAG 2.2 Accessible Authentication (3.3.8)**: users MUST be able to sign in with password managers (never block copy/paste!) or passkeys/magic links—cognitive puzzles like custom memory CAPTCHAs or blocked paste fail AA compliance!',
            '**`aria-activedescendant`**: keeps keyboard typing focus cleanly inside search `<input role="combobox">` while Arrow Down highlights dropdown suggestions cleanly via ID reference!'
          ],
          howItWorks: '`aria-activedescendant` announces highlighted listbox options without tearing cursor focus out of the search box.',
          syntax: '<input role="combobox" aria-expanded="true" aria-controls="opts" aria-autocomplete="list" />',
          keyRules: ['NEVER block paste on login/password/2FA inputs (WCAG 2.2 Accessible Authentication!).', 'Avoid forcing users to re-type info they already entered earlier in the same session (`Redundant Entry`).', 'Support password managers cleanly via standard `name`/`autocomplete` and visible `"Show password"` toggles.'],
          commonMistakes: ['Adding `onPaste={(e) => e.preventDefault()}` onto Confirm Password inputs.', 'Building custom CAPTCHA puzzles without accessible alternatives or passkeys.'],
          terminology: [{ term: 'Accessible Authentication (3.3.8)', definition: 'WCAG 2.2 criterion forbidding cognitive-function puzzles and paste blocking on login flows unless accessible alternatives exist.' }],
          code: '<main style="padding:16px;font-family:system-ui;font-size:13px;">\n  <label for="pw2" style="display:block;font-weight:700;margin-bottom:4px;">Password (Paste &amp; Password-Manager Friendly)</label>\n  <input id="pw2" type="password" autocomplete="current-password" style="width:100%;box-sizing:border-box;padding:8px;border:1px solid #475569;border-radius:8px;" />\n</main>',
          expectedOutput: 'Accessible auth input rendered',
          lineByLine: [
            { line: 'autocomplete="current-password"', explanation: 'Supports 1Password/Bitwarden/OS Keychain cleanly without paste blocking.' }
          ],
          exercise: {
            title: 'Accessible Search Combobox Shell',
            question: 'Create `<label for="s">City</label><input id="s" type="text" role="combobox" aria-expanded="false" aria-controls="city-list" aria-autocomplete="list" /><ul id="city-list" role="listbox" hidden></ul>` cleanly.',
            requirements: ['Include role="combobox", aria-expanded, aria-controls, aria-autocomplete, and listbox ul'],
            starterCode: '<main style="padding:16px;">\n  <!-- Add ARIA combobox shell -->\n</main>',
            hint: '<label for="s">City</label><input id="s" type="text" role="combobox" aria-expanded="false" aria-controls="city-list" aria-autocomplete="list" /><ul id="city-list" role="listbox" hidden></ul>',
            testCases: [{ input: '(none)', expectedOutput: 'ARIA combobox rendered' }],
            solutionCode: '<main style="padding:16px;"><label for="s">City</label><input id="s" type="text" role="combobox" aria-expanded="false" aria-controls="city-list" aria-autocomplete="list" /><ul id="city-list" role="listbox" hidden></ul></main>',
            solutionExplanation: 'Establishes standard search combobox linkage preserving typing cursor inside input.'
          },
          mcqs: [
            { q: 'Why does disabling paste (`onPaste={e => e.preventDefault()}`) in a "Confirm Password" field violate WCAG 2.2 AA?', opts: ['Breaks Chrome UI', 'Blocks password managers cleanly, forcing cognitive memorization/transcribing violating Accessible Authentication!', 'CSS overlap', 'Slows focus'], ans: 1, exp: 'Never block paste on authentication inputs (typing practice games are an unrelated pedagogical exercise, never login forms!).' },
            { q: 'How does an accessible search combobox (`role="combobox"`) announce highlighted dropdown items while keeping user typing cursor inside `<input>`?', opts: ['Calls `.focus()` on `<li>`', 'Updates **`aria-activedescendant="option-3"`** directly on the focused `<input>` as Arrow Down moves!', 'Uses `role="alert"` on every key', 'Submits form'], ans: 1, exp: 'Lets user keep typing seamlessly while navigating suggestions.' },
            { q: 'What does WCAG 2.2 `"Redundant Entry"` prevent inside multi-step onboarding forms?', opts: ['Placeholder color', 'Asking users to re-type already-entered data (e.g. billing vs shipping address) without pre-filling or a single checkbox!', 'Double validation', 'Skip links'], ans: 1, exp: 'Auto-populate or offer one-click `"Same as billing"` options.' },
            { q: 'Why include a visible `"Show password"` toggle `<button aria-pressed="...">`?', opts: ['Debug only', 'Helps users with dyslexia, motor tremors, or mobile keyboards verify complex passwords before submitting!', 'Breaks security', 'Required by Safari'], ans: 1, exp: 'Reduces failed login lockouts dramatically.' },
            { q: 'Should `"Session expiring in 30 seconds"` modals let users extend their session cleanly?', opts: ['No, log out silently', 'Yes—WCAG 2.2.1 Timing Adjustable requires alerting and letting users extend time limits (`+20s` / Extend Session)!', 'Alert() only', 'Reload page'], ans: 1, exp: 'Users reading slowly or using assistive tools need warning + extension controls.' }
          ]
        },
        {
          id: 'a11y-error-prevention-confirmation',
          title: 'Error Prevention, Destructive Confirmations & Live Announcements',
          chapterTitle: 'Chapter 3: Patterns & Media',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          subtopics: ['WCAG 3.3.4 reversible/checked/confirmed critical actions', 'Undo pattern vs annoying modal spam', 'Separating status (polite) vs alert (urgent)', 'Readable descriptive confirmation text'],
          shortSummary: 'Protect users cleanly from costly accidental deletions or financial commits via Undo actions, review steps, and explicit confirmation prompts (`WCAG 3.3.4`).',
          whyImportant: 'Motor-impaired users or accidental double-clicks can trigger irreversible actions immediately unless reversible Undo or explicit Confirmation protects destructive buttons.',
          realWorldUse: 'Account deletion modals, email/wire-transfer review screens, and trash-can Undo bars.',
          explanation: [
            '**WCAG 3.3.4 Error Prevention**: for financial transactions, legal commits, or destructive data deletion, make actions either (1) **Reversible** (Trash / Undo), (2) **Checked** for input errors before commit, or (3) **Confirmed** via a review summary step!'
          ],
          howItWorks: 'Reversible soft-deletes paired with accessible `role="status"` Undo feedback avoid constant confirmation fatigue while protecting critical state.',
          syntax: '<div role="status" aria-live="polite">Item moved to trash. <button type="button">Undo</button></div>',
          keyRules: ['Guard permanent deletions and purchases with reversible Undo or clear Confirmation review.', 'Never wrap confirmation buttons in vague `"OK"`/`"Yes"` labels—say `"Delete project"` and `"Keep project"`!', 'Keep status updates polite (`role="status"`).'],
          commonMistakes: ['Putting irreversible `"Delete All"` triggers directly inside row toolbars with zero confirmation or Undo.', 'Using vague `"Confirm?" -> "Yes" / "No"` modal buttons where screen-reader users forget which does what!'],
          terminology: [{ term: 'Reversible Action UX', definition: 'Soft-delete / Undo pattern letting users recover cleanly from accidental triggers without confirmation fatigue.' }],
          code: '<main style="padding:16px;font-family:system-ui;font-size:13px;">\n  <div role="status" aria-live="polite" style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;background:#f0f9ff;border:1px solid #7dd3fc;border-radius:10px;">\n    <span>Draft moved to trash.</span>\n    <button type="button" style="background:#0284c7;color:#fff;border:0;padding:6px 12px;border-radius:8px;font-weight:700;">Undo</button>\n  </div>\n</main>',
          expectedOutput: 'Accessible reversible Undo banner rendered',
          lineByLine: [
            { line: 'role="status" ... <button type="button">Undo</button>', explanation: 'Announces deletion gently while offering immediate 1-click Undo.' }
          ],
          exercise: {
            title: 'Explicit Confirmation Pair',
            question: 'Create `<section aria-labelledby="del-h"><h2 id="del-h">Delete API Key?</h2><button type="button">Keep Key</button><button type="button">Delete Key</button></section>` cleanly.',
            requirements: ['Use descriptive action labels instead of vague Yes/No buttons'],
            starterCode: '<main style="padding:16px;">\n  <!-- Add explicit labeled confirmation section -->\n</main>',
            hint: '<section aria-labelledby="del-h"><h2 id="del-h">Delete API Key?</h2><button type="button">Keep Key</button><button type="button">Delete Key</button></section>',
            testCases: [{ input: '(none)', expectedOutput: 'Explicit confirmation rendered' }],
            solutionCode: '<main style="padding:16px;"><section aria-labelledby="del-h"><h2 id="del-h">Delete API Key?</h2><button type="button">Keep Key</button><button type="button">Delete Key</button></section></main>',
            solutionExplanation: 'Replaces ambiguous Yes/No choices with unambiguous action verbs.'
          },
          mcqs: [
            { q: 'Why are confirmation buttons labeled `"Keep File"` and `"Delete File"` far more accessible than `"Cancel"` and `"OK"`?', opts: ['Shorter', 'Users jumping directly via screen-reader button lists immediately understand the exact consequence without re-reading the prompt!', 'Smaller font', 'Required by HTML5'], ans: 1, exp: 'Action-specific verbs remove fatal ambiguity.' },
            { q: 'Wait—when placing a `<button>Undo</button>` INSIDE an `aria-live="polite"` toast, what extra nuance matters for keyboard users?', opts: ['No nuance', 'Live regions read text ONLY—they do NOT automatically click or move Tab focus to `"Undo"`! Use Undo patterns OR persistent Trash recovery views cleanly!', 'Disables button', 'Moves focus always'], ans: 1, exp: 'Always ensure deleted items remain recoverable from Trash/History cleanly if a transient toast expires!' },
            { q: 'Which WCAG 3.3.4 paths protect users committing financial orders or deleting data?', opts: ['Only reCAPTCHA', 'Make submissions **Reversible**, **Checked** for errors, OR **Confirmed** via a review summary!', 'Disable Enter key', 'Remove Submit'], ans: 1, exp: 'Standard safeguard triad for consequential user submissions.' },
            { q: 'What happens if `"Delete"` sits visually next to `"Save"` with tiny 2px spacing and identical outline styling?', opts: ['Clean UI', 'High accidental destructive mis-click risk! Separate destructive actions clearly visually and structurally', 'Saves space', 'Better UX'], ans: 1, exp: 'Clear visual + spatial separation prevents mis-taps.' },
            { q: 'When should `role="alert"` replace `role="status"`?', opts: ['Successful saves', 'Time-sensitive failure messages (`"Network disconnected — changes unsaved!"`) requiring immediate notification', 'Typing hints', 'Page load'], ans: 1, exp: 'Reserve `alert` for urgent blocking warnings.' }
          ]
        },
        {
          id: 'a11y-cards-links-regions',
          title: 'Clickable Cards Pattern, Grids & Accessible Navigation Menus',
          chapterTitle: 'Chapter 3: Patterns & Media',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          subtopics: ['Why NEVER wrap whole 200-word <article> cards inside <a>!!', 'Clean ::after stretched pseudo-link card pattern', 'Separating secondary action buttons via relative + z-index', 'Navigation list landmarks cleanly'],
          shortSummary: 'Avoid wrapping huge 200-word `<article>` cards inside `<a>` (which forces screen readers to announce the entire card as one giant link!), and stretch a clean `<a class="card-link">::after</a>` overlay cleanly across the card.',
          whyImportant: 'Wrapping an `<article>` with title, badge, price, and 3 paragraphs inside `<a href="...">` turns the entire text wall into ONE chaotic unnavigable spoken link!',
          realWorldUse: 'Catalog track cards, blog post cards, and product tiles with secondary Bookmark/Share buttons.',
          explanation: [
            '**Pro Card Pattern**: keep the `<a href="/tracks/html5">HTML5 Track</a>` cleanly around ONLY the heading (`<h2><a href="...">...</a></h2>`), set `.card { position: relative; }`, expand `.card-title a::after { content: ""; position: absolute; inset: 0; }`, and lift secondary buttons (Bookmark/Share) cleanly above with `position: relative; z-index: 1;`!',
            'Result: full-card mouse click works seamlessly, Bookmark button clicks independently, AND screen readers hear crisp `"HTML5 Track, link"`!'
          ],
          howItWorks: 'The `::after` pseudo-element expands clickable surface area visually while keeping semantic `<a>` text concise.',
          syntax: '.card { position: relative; }\n.card h2 a::after { content: ""; position: absolute; inset: 0; }\n.card .bookmark { position: relative; z-index: 1; }',
          keyRules: ['Keep `<a href>` text concise around ONLY the card heading, never wrapping paragraphs or images + buttons inside one `<a>`.', 'Lift nested secondary `<button>`s cleanly with `position: relative; z-index: 1;` (note: never nest `<button>` INSIDE `<a>`!).', 'Select text cleanly without breaking card accessibility cleanly when needed.'],
          commonMistakes: ['Nesting `<button aria-label="Bookmark">` directly INSIDE an `<a href="/card">` wrapper (invalid HTML AND double-fires navigation when bookmarking!).', 'Wrapping huge 5-paragraph cards directly in `<a>...</a>`.'],
          terminology: [{ term: 'Stretched Pseudo-Link Card', definition: 'Making an entire `<article>` clickable visually via `h2 a::after { position: absolute; inset: 0; }` without wrapping the DOM in `<a>`.' }],
          code: '<main style="padding:16px;font-family:system-ui;">\n  <article style="position:relative;border:1px solid #bae6fd;border-radius:14px;padding:14px;background:#fff;">\n    <h2 style="margin:0 0 4px;font-size:15px;"><a href="#course" style="color:#0369a1;text-decoration:none;">HTML5 Complete Track</a></h2>\n    <p style="margin:0 0 10px;font-size:12px;color:#475569;">Semantic markup and WCAG guides.</p>\n    <button type="button" style="position:relative;z-index:1;background:#e0f2fe;color:#0369a1;border:0;padding:6px 10px;border-radius:8px;font-size:12px;font-weight:700;">Bookmark</button>\n  </article>\n</main>',
          expectedOutput: 'Accessible clickable card pattern rendered',
          lineByLine: [
            { line: '<h2><a href="#course">HTML5 Complete Track</a></h2>', explanation: 'Concise link name wrapped strictly around heading text.' },
            { line: '<button ... style="position:relative;z-index:1;">Bookmark</button>', explanation: 'Sits cleanly outside `<a>` and above any stretched `::after` overlay.' }
          ],
          exercise: {
            title: 'Non-Nested Accessible Track Card',
            question: 'Create `<article style="position:relative"><h2><a href="#t">CSS Grid</a></h2><p>2D layouts</p><button type="button" style="position:relative;z-index:1">Save</button></article>` cleanly.',
            requirements: ['Keep <button> sibling outside <a>, NOT nested inside <a>'],
            starterCode: '<main style="padding:16px;">\n  <!-- Add accessible non-nested card -->\n</main>',
            hint: '<article style="position:relative"><h2><a href="#t">CSS Grid</a></h2><p>2D layouts</p><button type="button" style="position:relative;z-index:1">Save</button></article>',
            testCases: [{ input: '(none)', expectedOutput: 'Accessible card markup rendered' }],
            solutionCode: '<main style="padding:16px;"><article style="position:relative"><h2><a href="#t">CSS Grid</a></h2><p>2D layouts</p><button type="button" style="position:relative;z-index:1">Save</button></article></main>',
            solutionExplanation: 'Prevents invalid nested interactive elements and verbose link text dumps.'
          },
          mcqs: [
            { q: 'Why NEVER wrap a 100-word `<article>` (title, 2 paragraphs, tags, and a Bookmark `<button>`) inside one big `<a href="...">` tag?', opts: ['CSS slows down', 'Screen readers announce ALL 100 words as one unskippable link AND nesting `<button>` inside `<a>` violates HTML!', 'Hides badge', 'Breaks SSR'], ans: 1, exp: 'Stretch `h2 a::after { inset: 0; }` on a relative card instead!' },
            { q: 'When using `.card h2 a::after { position: absolute; inset: 0; }`, how do secondary controls inside `.card` (like `"Bookmark"`) stay clickable cleanly?', opts: ['Use `<span>`', 'Give `<button>` sibling `position: relative; z-index: 1;` so it stacks above the stretched `::after` click layer!', 'Add `onclick` on card', 'Hide `::after`'], ans: 1, exp: 'Cleanly separates card navigation from secondary actions.' },
            { q: 'What extra UX benefit does keeping `<a>` solely around the heading give users viewing links lists?', opts: ['Smaller DOM', 'Concise readable link list (`"CSS Grid"`, `"HTML5"`) instead of multi-paragraph blobs', 'Auto dark mode', 'Skips focus'], ans: 1, exp: 'Link menus remain immediately scannable.' },
            { q: 'Where should `focus-within` highlight styles live on a stretched pseudo-link card?', opts: ['On `::after` only', 'Style `.card:has(a:focus-visible)` or `.card:focus-within` cleanly so keyboard focus on the card link outlines the whole card too!', 'Disable outlines', 'Never outline cards'], ans: 1, exp: 'Visual card outline matches full-card click affordance cleanly.' },
            { q: 'Can you use JavaScript `onClick={() => navigate(...)}` on a `<div class="card">` INSTEAD of `<a>`?', opts: ['Identical UX', 'Anti-pattern—loses middle-click new tab, right-click copy URL, hover URL preview, and screen-reader `"link"` semantics!', 'Faster', 'Required in SPA'], ans: 1, exp: 'Always anchor primary navigation onto a real `<a href>` element.' }
          ]
        }
      ]
    },
    {
      id: 'a11y-m4-engineering-testing',
      title: 'Module 4: Testing Tooling, React/SPA ARIA & Compliance Audits',
      description: 'Automated testing (axe-core, Playwright/Testing Library byRole!), dark/high-contrast adaptation, PDF/email notes, and accessibility checklists.',
      topics: [
        {
          id: 'a11y-testing-byrole',
          title: 'Automated Accessibility Audits (`axe-core`, Testing Library `getByRole`) & Manual Flows',
          chapterTitle: 'Chapter 4: Audits & Engineering',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Testing Library getByRole("button", { name: /save/i }) forces clean semantics!', 'axe-core Playwright CI integration', 'Keyboard-only manual QA protocol', 'Screen reader VoiceOver / NVDA sanity checks'],
          shortSummary: 'Catch accessibility regressions early in unit tests cleanly by querying **`getByRole("button", { name })`** (instead of fragile `.btn` selectors!) alongside CI `axe-core` and manual Tab testing.',
          whyImportant: 'Tests using `getByRole("button", { name: "Save" })` FAIL automatically if a teammate switches `<button>` to a clickable `<div>` or strips an icon\'s accessible name!',
          realWorldUse: 'Vitest + Testing Library component suites and Playwright `@axe-core/playwright` PR gates.',
          explanation: [
            '**Accessibility-First Testing**: prefer `screen.getByRole("button", { name: /submit/i })` or `getByLabelText("Email")` over `data-testid`—if your unit test can’t find an input by its label or role, neither can a screen-reader user!',
            'Run `@axe-core/playwright` against real rendered pages (catching color contrast, missing `alt`, invalid ARIA attributes, and landmark violations automatically).'
          ],
          howItWorks: 'Testing Library computes actual browser Accessible Roles + Accessible Names during DOM test runs.',
          syntax: '<!-- Semantic markup matches getByRole("button", { name: "Save" }) directly! -->',
          keyRules: ['Prefer `getByRole` and `getByLabelText` over `data-testid` inside UI tests.', 'Run `axe` scans cleanly across Light AND Dark themes (contrast bugs hide in dark mode!).', 'Complete manual keyboard Tab/Shift+Tab/Enter/Space/Esc checks on every new modal/form.'],
          commonMistakes: ['Writing tests strictly around `querySelector(".submit-btn")` that pass cleanly on an inaccessible `<div class="submit-btn">`!', 'Scanning only the closed/initial page state with `axe` while ignoring opened modals, dropdowns, and inline error states!'],
          terminology: [{ term: 'getByRole Testing', definition: 'Querying UI elements in tests by WAI-ARIA role and accessible name so semantic accessibility stays verified.' }],
          code: '<main style="padding:16px;font-family:system-ui;font-size:13px;">\n  <label for="audit-q" style="display:block;font-weight:700;margin-bottom:4px;">Track Filter</label>\n  <input id="audit-q" type="search" placeholder="Filter..." style="padding:8px;border:1px solid #475569;border-radius:8px;margin-bottom:10px;width:100%;box-sizing:border-box;" />\n  <button type="button" style="background:#0369a1;color:#fff;border:0;padding:8px 14px;border-radius:8px;font-weight:700;">Apply Filter</button>\n</main>',
          expectedOutput: 'Role-testable search and filter controls rendered',
          lineByLine: [
            { line: 'getByLabelText("Track Filter") & getByRole("button", { name: "Apply Filter" })', explanation: 'DOM matches both standard Accessible Name queries cleanly.' }
          ],
          exercise: {
            title: 'ByRole-Ready Settings Bar',
            question: 'Create `<nav aria-label="Filters"><label for="sort">Sort</label><select id="sort"><option value="az">A-Z</option></select><button type="button">Reset</button></nav>` cleanly.',
            requirements: ['Use named nav, labeled select, and native button'],
            starterCode: '<main style="padding:16px;">\n  <!-- Add byRole-queryable filter bar -->\n</main>',
            hint: '<nav aria-label="Filters"><label for="sort">Sort</label><select id="sort"><option value="az">A-Z</option></select><button type="button">Reset</button></nav>',
            testCases: [{ input: '(none)', expectedOutput: 'ByRole filter bar rendered' }],
            solutionCode: '<main style="padding:16px;"><nav aria-label="Filters"><label for="sort">Sort</label><select id="sort"><option value="az">A-Z</option></select><button type="button">Reset</button></nav></main>',
            solutionExplanation: 'Matches `getByRole("navigation", { name: "Filters" })`, `getByLabelText("Sort")`, and `getByRole("button", { name: "Reset" })`!'
          },
          mcqs: [
            { q: 'Why does Testing Library recommend `getByRole("button", { name: "Save" })` ahead of `getByTestId("save-btn")`?', opts: ['Shorter string', 'Automatically fails the test if the control loses its semantic `<button>` role or accessible label!', 'Runs faster', 'Skips CSS'], ans: 1, exp: 'Aligns unit test selectors directly with assistive user journeys.' },
            { q: 'What blind spot remains if you ONLY run `axe` on initial page load without interacting first?', opts: ['Fonts skipped', 'Misses contrast, ARIA, and focus traps inside opened modals, error banners, and expanded tabs!', 'CSS ignored', 'HTML unparsed'], ans: 1, exp: 'Trigger modals, error validation, and dark mode before calling `axe`.' },
            { q: 'Why test `axe` scans under BOTH Light Mode and Dark Mode in CI?', opts: ['Saves snapshots', 'Low-contrast muted slate text (`#64748b`) that passes on white may fail 4.5:1 cleanly on dark `#0f172a` surfaces!', 'Fixes cache', 'Only Safari fails'], ans: 1, exp: 'Contrast ratio depends completely on paired theme colors.' },
            { q: 'What keyboard test catches accidental keyboard traps immediately?', opts: ['Pressing `Ctrl+R`', 'Verify **`Tab` AND `Shift+Tab`** can always move backward out of any non-modal widget cleanly!', 'Arrow keys only', 'F5'], ans: 1, exp: 'Trapped focus violates WCAG 2.1.2 No Keyboard Trap (one of the hardest critical blockers!).' },
            { q: 'Which free Windows vs built-in macOS screen readers let engineers test real speech navigation?', opts: ['Notepad', '**NVDA** (free Windows open-source) and **VoiceOver** (`Cmd+F5` built into macOS / iOS)', 'TalkBack on desktop only', 'Narrator deprecated'], ans: 1, exp: 'NVDA + Firefox/Chrome and VoiceOver + Safari cover real desktop/mobile testing cleanly.' }
          ]
        },
        {
          id: 'a11y-aria-misuse-pitfalls',
          title: 'Common ARIA Anti-Patterns, `aria-hidden` Hazards & `role="presentation"`',
          chapterTitle: 'Chapter 4: Audits & Engineering',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          subtopics: ['NEVER put aria-hidden="true" on a focusable element!!', 'No ARIA is better than Bad ARIA!', 'role="presentation" / role="none" stripping semantics', 'aria-owns pitfalls'],
          shortSummary: 'Avoid destructive ARIA anti-patterns—especially putting **`aria-hidden="true"` onto an element holding focusable buttons/links** (creating invisible ghost Tab stops!) or adding `role="application"`.',
          whyImportant: 'Setting `aria-hidden="true"` hides elements from screen readers YET leaves children inside keyboard Tab order—so blind keyboard users Tab straight into silent invisible dead air!!',
          realWorldUse: 'Fixing drawer/carousel accessibility audits (`"aria-hidden element must not contain focusable descendants"`!).',
          explanation: [
            '**Fourth Rule of ARIA**: NEVER set `aria-hidden="true"` on any element that IS focusable or CONTAINS focusable `<button>`/`<a>`/`<input>` children! Use native `hidden` or **`inert`** instead—`inert` blocks BOTH screen readers AND keyboard focus cleanly!',
            '**No ARIA beats Bad ARIA**: `role="application"` disables standard browser screen-reader browse shortcuts (`H` for headings, `Arrows` for reading!)—practically NEVER apply `role="application"` to web pages!'
          ],
          howItWorks: '`aria-hidden="true"` strips AOM tree visibility only; DOM `tabindex` remains interactive unless `inert` or `hidden` is set.',
          syntax: '<!-- WRONG: <div aria-hidden="true"><button>Ok</button></div> -->\n<!-- RIGHT: <div inert><button>Ok</button></div> -->',
          keyRules: ['NEVER put `aria-hidden="true"` around focusable controls (use `inert` or `hidden`!).', 'Never set `role="application"` on regular pages/widgets.', 'Remove `role` hacks cleanly rather than layering conflicting ARIA attributes.'],
          commonMistakes: ['Hiding collapsed off-screen carousel slides with `aria-hidden="true"` while their `<a href>` links remain in Tab order (`"ghost tab stops"`!).', 'Adding `role="heading" aria-level="2"` on a `<h2>` redundantly.'],
          terminology: [{ term: 'Ghost Focus Trap', definition: 'Focusable control sitting inside `aria-hidden="true"`, reachable by Tab yet completely silent to screen readers.' }],
          code: '<main style="padding:16px;font-family:system-ui;font-size:13px;">\n  <div style="border:1px solid #bae6fd;background:#f0f9ff;padding:12px;border-radius:10px;">\n    <strong style="color:#0369a1;">Rule #4 Check</strong>\n    <p style="margin:4px 0 0;color:#334155;">Inactive slides/drawers use <code>inert</code> or <code>hidden</code> — never <code>aria-hidden="true"</code> over live links!</p>\n  </div>\n</main>',
          expectedOutput: 'ARIA Rule #4 safety note rendered',
          lineByLine: [
            { line: 'inert or hidden over aria-hidden', explanation: 'Simultaneously blocks pointer, Tab focus, and screen-reader tree cleanly.' }
          ],
          exercise: {
            title: 'Inert Collapsed Slide Fix',
            question: 'Replace an unsafe off-screen slide safely using `<section aria-label="Slide 2" inert><a href="#s2">Read Slide 2</a></section>` cleanly.',
            requirements: ['Use inert instead of aria-hidden="true" around interactive link'],
            starterCode: '<main style="padding:16px;">\n  <!-- Replace aria-hidden hazard safely using inert -->\n</main>',
            hint: '<section aria-label="Slide 2" inert><a href="#s2">Read Slide 2</a></section>',
            testCases: [{ input: '(none)', expectedOutput: 'Inert slide rendered safely' }],
            solutionCode: '<main style="padding:16px;"><section aria-label="Slide 2" inert><a href="#s2">Read Slide 2</a></section></main>',
            solutionExplanation: '`inert` prevents hidden off-screen links from entering keyboard Tab sequence.'
          },
          mcqs: [
            { q: 'Why do `axe` and Chrome DevTools flag `<div aria-hidden="true"><a href="/sale">Shop</a></div>` as a severe failure?', opts: ['Missing contrast', 'The link STILL receives keyboard `Tab` focus even though `aria-hidden` silenced it completely ("ghost focus")!', 'Broken CSS', 'Adds scroll'], ans: 1, exp: 'Use `inert` or `hidden` whenever hiding interactive subtrees.' },
            { q: 'What breaks immediately if you wrap a normal web app `<div role="application">`?', opts: ['Hides images', 'Disables screen readers\' normal Browse Mode single-letter navigation keys (`H` headings, `K` links, reading arrows)!', 'Kills JS clicks', 'Blocks CSS'], ans: 1, exp: 'Only custom canvas/game/IDE grids overriding every keystroke ever consider it.' },
            { q: 'Which ARIA role strips native heading/table semantics (e.g. turning a decorative layout `<table>` non-tabular cleanly)?', opts: ['`role="div"`', '`role="presentation"` (or `role="none"`)', '`aria-hidden`', '`inert`'], ans: 1, exp: 'Preferred over fake layout tables—better still, use CSS Grid!' },
            { q: 'Wait: what happens if `<button role="presentation" onclick="...">Save</button>` is written?', opts: ['Button turns into non-semantic text while staying Tab-focusable!', 'Browser ignores `role="presentation"` OR creates an unlabelled focusable conflict—NEVER put `role="none"` on focusable elements!', 'Deletes onclick', 'Makes button inert'], ans: 1, exp: 'HTML spec forbids `role="none"` / `presentation` on focusable/interactive elements.' },
            { q: 'Which principle explains `"No ARIA is better than Bad ARIA"`?', opts: ['HTML5 omits ARIA', 'Broken custom ARIA overrides break native expectations cleanly; simple semantic HTML already succeeds 80%+ out of the box!', 'Faster load', 'Smaller bundle'], ans: 1, exp: 'Start with pure semantic HTML, then layer verified ARIA patterns sparingly.' }
          ]
        },
        {
          id: 'a11y-rich-widgets-treegrid',
          title: 'Tooltips, Live Status Toasts, Carousels & Custom Widget Patterns',
          chapterTitle: 'Chapter 4: Audits & Engineering',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          subtopics: ['Accessible tooltip triggers (<button> + hover/focus + Esc dismiss!)', 'WCAG 1.4.13 Content on Hover or Focus', 'Clean pagination <nav aria-label="Pagination">', 'Breadcrumbs nav + aria-current="page"'],
          shortSummary: 'Build WCAG 1.4.13 compliant hover/focus tooltips (hoverable, dismissible with `Escape`, persistent while hovered!), accessible `<nav aria-label="Pagination">`, and clear breadcrumb landmarks.',
          whyImportant: 'Pure CSS tooltips on `<span>` icons cannot receive keyboard focus, disappear when magnified users try hovering onto the tooltip itself, and stay stuck over content with no `Escape` key!',
          realWorldUse: 'Dashboard metric `"?"` info buttons, checkout step breadcrumbs, and catalog pagination.',
          explanation: [
            '**WCAG 1.4.13 Hover/Focus Tooltips**: (1) Trigger via native `<button type="button">` (so keyboard `Tab` reaches it!), (2) Keep tooltip open when cursor moves *onto* the tooltip box (`Hoverable`), (3) Dismiss cleanly with `Escape` (`Dismissible`), and (4) Stay visible until dismissed/unhovered (`Persistent`).',
            '**Breadcrumbs & Pagination**: wrap in `<nav aria-label="Breadcrumb">` (`<ol>`) and mark current final item cleanly with `aria-current="page"`!'
          ],
          howItWorks: '`aria-describedby="tip-1"` links visible tooltip text directly to the trigger button.',
          syntax: '<nav aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li><a href="/web" aria-current="page">Web</a></li></ol></nav>',
          keyRules: ['Trigger info tooltips from native `<button>` + `aria-describedby` (never unfocusable `<span title="...">`!).', 'Always allow `Escape` to hide floating tooltips without moving focus.', 'Mark current breadcrumb/page with `aria-current="page"`.'],
          commonMistakes: ['Putting critical form instructions ONLY inside CSS `[title]` hover tooltips (unreachable on phones and keyboards!).', 'Using `<div class="breadcrumbs">` without `<nav aria-label="Breadcrumb">` and `<ol>`.'],
          terminology: [{ term: 'Content on Hover/Focus (1.4.13)', definition: 'WCAG rule requiring hover-triggered popups/tooltips to be Dismissible (Esc), Hoverable, and Persistent.' }],
          code: '<main style="padding:16px;font-family:system-ui;font-size:13px;">\n  <nav aria-label="Breadcrumb">\n    <ol style="display:flex;gap:8px;list-style:none;margin:0;padding:0;">\n      <li><a href="#home" style="color:#475569;">Home</a> /</li>\n      <li><a href="#a11y" aria-current="page" style="color:#0369a1;font-weight:700;">Accessibility</a></li>\n    </ol>\n  </nav>\n</main>',
          expectedOutput: 'Accessible Breadcrumb navigation rendered',
          lineByLine: [
            { line: '<nav aria-label="Breadcrumb"><ol>...aria-current="page"', explanation: 'Identifies trail hierarchy and current active crumb semantically.' }
          ],
          exercise: {
            title: 'Accessible Tooltip Info Button',
            question: 'Create `<button type="button" aria-label="Latency details" aria-describedby="tip-p95">?</button><p id="tip-p95" role="tooltip">95th percentile latency in ms.</p>` cleanly.',
            requirements: ['Use native button with aria-describedby matching role="tooltip" id'],
            starterCode: '<main style="padding:16px;">\n  <!-- Add button-triggered tooltip -->\n</main>',
            hint: '<button type="button" aria-label="Latency details" aria-describedby="tip-p95">?</button><p id="tip-p95" role="tooltip">95th percentile latency in ms.</p>',
            testCases: [{ input: '(none)', expectedOutput: 'Accessible tooltip rendered' }],
            solutionCode: '<main style="padding:16px;"><button type="button" aria-label="Latency details" aria-describedby="tip-p95">?</button><p id="tip-p95" role="tooltip">95th percentile latency in ms.</p></main>',
            solutionExplanation: 'Exposes supplementary tooltip text via Tab focus and `aria-describedby`.'
          },
          mcqs: [
            { q: 'Why do `<span class="help-icon" title="CVV is on card back">?</span>` patterns fail keyboard/mobile accessibility?', opts: ['Icon too small', '`<span>` has no Tab focus and native `title` tooltips fail completely on touch phones and keyboard navigation!', 'Text clipped', 'CSS warning'], ans: 1, exp: 'Use a native `<button type="button">` opening accessible inline/popover disclosure!' },
            { q: 'Three mandatory properties of hover-triggered popups under WCAG 1.4.13?', opts: ['Fast, round, bright', '**Dismissible (`Esc`), Hoverable (can move mouse onto popup), and Persistent (doesn’t vanish mid-read)**', 'Fixed, blurred, animated', 'Opaque, centered, tall'], ans: 1, exp: 'Essential for screen magnifier users panning cursors slowly onto tooltips.' },
            { q: 'Which ARIA attribute marks the active page link inside `<nav aria-label="Pagination">`?', opts: ['`aria-selected="true"`', '`aria-current="page"`', '`aria-active="true"`', '`aria-pressed="true"`'], ans: 1, exp: 'Identifies active page link clearly in breadcrumbs and pagination.' },
            { q: 'Wait—in HTML breadcrumbs `<ol>`, why prefer `<a href="/web" aria-current="page">` (or plain text) without relying solely on `/` CSS pseudo separators (`aria-hidden`)?', opts: ['Looks prettier', 'Visual `/` or `>` characters injected cleanly via CSS `::after` won’t clutter screen readers with `"slash slash"`!', 'Faster flex', 'Saves DOM'], ans: 1, exp: 'Decorative CSS separators stay cleanly silent in screen readers!' },
            { q: 'What native HTML API simplifies accessible light-dismiss popovers triggered by `<button popovertarget="...">`?', opts: ['`title` attr', 'Native HTML Popover API (`popover` + `popovertarget`)', '`iframe`', '`canvas`'], ans: 1, exp: 'Handles Top Layer, `Escape`, click-outside dismissal, and `aria-expanded` wiring cleanly!' }
          ]
        },
        {
          id: 'a11y-design-engineering-culture',
          title: 'Accessibility Checklists, Design Annotations & Shift-Left Workflows',
          chapterTitle: 'Chapter 4: Audits & Engineering',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          subtopics: ['Shift-left Figma heading/focus-order annotations', 'Component-library baked-in accessible primitives', 'Contrast & focus-visible design tokens', 'Pragmatic WCAG 2.2 AA release checklist'],
          shortSummary: 'Bake accessibility in at design and component-primitive stages (Figma heading/Tab notes + Radix/React Aria/native defaults) instead of costly last-minute remediation sprints.',
          whyImportant: 'Fixing broken accessibility after building 80 custom `<div>` components costs 5–10x more than choosing native/accessible primitives on Day 1!',
          realWorldUse: 'Design system governance, PR a11y checklists, and VPAC/WCAG 2.2 AA compliance sign-offs.',
          explanation: [
            '**Shift-Left Accessibility**: annotate heading hierarchy (`H1`, `H2`), Landmark regions, Focus order, and Alt intentions right on Figma handoffs before code even begins!',
            '**Default Safe Components**: design button/dialog/select primitives once so every product engineer inherits `type="button"`, `:focus-visible`, `44px` tap sizing, and `4.5:1` theme tokens automatically.'
          ],
          howItWorks: 'Design tokens + shared primitives eliminate 80% of recurring accessibility defects structurally.',
          syntax: '<!-- Shift-left triage: Landmarks -> Headings -> Contrast -> Keyboard Tab/Esc -> Labels -->',
          keyRules: ['Verify contrast ratios directly inside Figma/token generation.', 'Test every component PR using Keyboard + `axe` cleanly.', 'Default `<Button>` wrappers to `type="button"` unless explicitly passed `type="submit"`.'],
          commonMistakes: ['Treating accessibility as a post-launch QA phase.', 'Leaving custom component wrappers without forwarded `aria-*` props.'],
          terminology: [{ term: 'Shift-Left Accessibility', definition: 'Catching semantic, contrast, and keyboard requirements during design and component authoring instead of pre-launch audits.' }],
          code: '<main style="padding:16px;font-family:system-ui;font-size:13px;">\n  <section aria-labelledby="chk-h" style="border:1px solid #bae6fd;background:#fff;border-radius:12px;padding:14px;">\n    <h1 id="chk-h" style="margin:0 0 8px;font-size:15px;color:#0369a1;">WCAG 2.2 AA Release Gate</h1>\n    <ul style="margin:0;padding-left:18px;color:#334155;">\n      <li>4.5:1 text / 3:1 borders &amp; icons</li>\n      <li>Full Tab / Shift+Tab / Enter / Esc navigation</li>\n      <li>Unique landmarks, headings &amp; labels</li>\n    </ul>\n  </section>\n</main>',
          expectedOutput: 'WCAG 2.2 AA release gate checklist rendered',
          lineByLine: [
            { line: 'WCAG 2.2 AA Release Gate', explanation: 'Actionable 3-point PR review gate.' }
          ],
          exercise: {
            title: 'Accessible Primitive Checklist Card',
            question: 'Create `<section aria-labelledby="p1"><h2 id="p1">PR A11y Gate</h2><ul><li>Keyboard tested</li><li>Labels bound</li></ul></section>` cleanly.',
            requirements: ['Use labeled section with h2 id and unordered checklist'],
            starterCode: '<main style="padding:16px;">\n  <!-- Add accessible checklist section -->\n</main>',
            hint: '<section aria-labelledby="p1"><h2 id="p1">PR A11y Gate</h2><ul><li>Keyboard tested</li><li>Labels bound</li></ul></section>',
            testCases: [{ input: '(none)', expectedOutput: 'PR gate checklist rendered' }],
            solutionCode: '<main style="padding:16px;"><section aria-labelledby="p1"><h2 id="p1">PR A11y Gate</h2><ul><li>Keyboard tested</li><li>Labels bound</li></ul></section></main>',
            solutionExplanation: 'Clean landmark naming and list markup.'
          },
          mcqs: [
            { q: 'Why bake accessibility into shared `<Button>` and `<Dialog>` design-system primitives instead of ad-hoc pages?', opts: ['Saves 2 CSS lines', 'Every feature team automatically inherits `:focus-visible`, contrast tokens, keyboard handling, and ARIA wiring by default!', 'Skips unit tests', 'Enables SSR'], ans: 1, exp: 'Fixes systemic errors at the root primitive layer.' },
            { q: 'Why should a React/Vue design system `<Button>` component default `type="button"` rather than native `<button>`\'s `type="submit"`?', opts: ['Styles faster', 'Prevents accidental form submissions when toolbar/icon buttons sit inside a `<form>`!', 'Needed for icons', 'Increases contrast'], ans: 1, exp: 'Explicit `type="submit"` opts in deliberately when submitting forms.' },
            { q: 'Which 4 manual checks belong in every frontend PR review checklist?', opts: ['Font only', 'Tab/Shift+Tab flow, visible `:focus-visible` ring, >= 4.5:1 contrast, and native labels/landmarks!', 'Minified CSS', 'Shadow blur'], ans: 1, exp: 'Covers the core keyboard/visual/semantic baseline cleanly.' },
            { q: 'Why forward `...restProps` (including `aria-*` and `id`) cleanly in wrapper UI components?', opts: ['Faster props', 'Callers can attach `aria-describedby`, `aria-controls`, or `aria-expanded` seamlessly!', 'Skips types', 'Hides div'], ans: 1, exp: 'Never silently drop ARIA attributes in component wrappers.' },
            { q: 'What is the cheapest phase of the software lifecycle to catch heading/contrast/keyboard structure gaps?', opts: ['Post-launch legal audit', 'During Design handoff & Component Architecture ("Shift Left")', 'Production incident', 'SEO crawl'], ans: 1, exp: 'Fixing contrast/landmarks in Figma costs minutes rather than weeks later.' }
          ]
        },
        {
          id: 'a11y-screen-reader-testing',
          title: 'Screen Reader Audits & Accessible DOM Inspections',
          chapterTitle: 'Chapter 4: Engineering, Testing & Culture',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['Accessibility Tree vs DOM', 'VoiceOver / NVDA / TalkBack smoke tests', 'Role + Name + State check', 'Avoiding screen-reader-only guesswork'],
          shortSummary: 'Inspect the browser Accessibility Tree directly and run real VoiceOver/NVDA keyboard sweeps rather than relying on automated checkers alone.',
          whyImportant: 'Automated tools like axe-core catch only ~30-45% of accessibility failures—manual keyboard + screen-reader verification catches real focus and speech bugs.',
          realWorldUse: 'Release sign-off gates for checkout flows, auth modals, and complex navigation menus.',
          explanation: [
            'Every DOM node enters the browser Accessibility Tree exposing Role, Accessible Name, and State (`checked`, `expanded`, `disabled`).',
            'Never hide visual elements awkwardly off-screen with `left: -9999px` on RTL layouts; use standard `sr-only` clip-rect patterns or visible labels.'
          ],
          howItWorks: 'Assistive tools read the platform Accessibility Tree constructed jointly from HTML semantics, computed CSS visibility, and ARIA attributes.',
          syntax: `<button type="button" aria-expanded="false" aria-controls="panel">\n  <span class="sr-only">Toggle account </span>Details\n</button>`,
          keyRules: ['Verify Role + Name + State in Browser DevTools Accessibility pane.', 'Perform a mouse-unplugged keyboard + screen reader pass on critical user journeys.'],
          commonMistakes: ['Assuming 100/100 Lighthouse means the site is actually usable by blind users.', 'Testing only `aria-label` strings in code without checking actual spoken announcements.'],
          terminology: [
            { term: 'Accessibility Tree', definition: 'Parallel tree exposed to OS screen readers containing element Role, Name, Value, and State.' },
            { term: 'sr-only', definition: 'Visually hidden utility keeping text visible to screen readers via 1px clip rect without `display: none`.' }
          ],
          code: `<div style="font:14px system-ui;padding:12px;border:1px solid #cbd5e1;border-radius:10px">\n  <button type="button" aria-expanded="true" aria-controls="details-box" style="padding:6px 12px;border-radius:8px;border:1px solid #2563eb;background:#eff6ff;color:#1d4ed8;font-weight:600">Account Security</button>\n  <p id="details-box" style="margin:8px 0 0;color:#334155">2FA Status: Enabled</p>\n</div>`,
          expectedOutput: 'Renders an accordion disclosure pair reporting role="button", expanded="true", and controlled region.',
          lineByLine: [
            { line: 'aria-expanded="true" aria-controls="details-box"', explanation: 'Exposes live toggle state and links target panel cleanly in the Accessibility Tree.' },
            { line: '<p id="details-box">', explanation: 'Referenced region announced cleanly when expanded.' }
          ],
          exercise: {
            title: 'Explicit Accessible Disclosure Button',
            question: 'Wire a native `<button type="button">` with `aria-expanded="false"` and `aria-controls="faq-ans"`.',
            requirements: ['Use native `<button type="button">`', 'Add `aria-expanded` and `aria-controls` linked to target `id`'],
            starterCode: `<div>\n  <!-- Add accessible button + target panel -->\n</div>`,
            hint: 'Match `aria-controls="faq-ans"` with `id="faq-ans"` cleanly.',
            testCases: [{ input: 'sr', expectedOutput: 'Role+Name+State wired' }],
            solutionCode: `<div style="font:14px system-ui">\n  <button type="button" aria-expanded="false" aria-controls="faq-ans">Show Answer</button>\n  <p id="faq-ans">Keyboard shortcuts require Tab + Enter parity.</p>\n</div>`,
            solutionExplanation: 'Communicates interactive toggle role, label, and collapsed state cleanly.'
          },
          mcqs: [
            { q: 'Why can a site score 100/100 on automated Lighthouse accessibility audits yet STILL fail blind keyboard users?', opts: ['Lighthouse skips contrast', 'Automated tools cannot verify logical tab order, meaningful alt descriptions, focus traps, or coherent keyboard flows (~55%+ of issues require manual review)!', 'CSS blocks readers', 'Chrome disables ARIA'], ans: 1, exp: 'Automated linters catch syntax/contrast cleanly, never intent or logical interaction.' },
            { q: 'What three properties must every interactive UI control expose cleanly in the Accessibility Tree?', opts: ['Font, padding, margin', 'Role, Accessible Name, and State/Value!', 'Color, border, radius', 'Href, src, style'], ans: 1, exp: 'Core WCAG 4.1.2 Name, Role, Value pillar.' },
            { q: 'Why does `display: none` fail as an `.sr-only` utility class?', opts: ['Slows repaint', '`display: none` strips the node completely from the Accessibility Tree so screen readers CANNOT hear it either!', 'Shrinks width', 'Disables Tab'], ans: 1, exp: 'Use `position: absolute; width: 1px; height: 1px; clip-path: inset(50%); overflow: hidden;` cleanly.' },
            { q: 'Best DevTools shortcut for checking what a screen reader actually receives before launching VoiceOver/NVDA?', opts: ['Network waterfall', 'Elements -> Accessibility Pane (inspections of Computed Properties: Role, Name, State)!', 'Console log', 'Application storage'], ans: 1, exp: 'Shows computed accessible name precedence instantly.' },
            { q: 'Why avoid custom `role="application"` wrappers on web forms or content pages?', opts: ['Slows JS', 'It turns off normal screen-reader browse navigation keys (headings/links shortcuts), trapping users unless every single key is custom-coded!', 'Disables colors', 'Breaks CSS'], ans: 1, exp: 'Reserve `role="application"` strictly for rare full-canvas editors/games.' }
          ]
        },
        {
          id: 'a11y-svg-icons-charts',
          title: 'Accessible SVGs, Charts & Color-Blind Safe Data Visuals',
          chapterTitle: 'Chapter 4: Engineering, Testing & Culture',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Never convey state by color alone', 'Inline SVG role="img" + title', 'Redundant text/icons on statuses', 'Accessible chart table fallback'],
          shortSummary: 'Stop relying on red/green color alone—pair status badges, SVGs, and charts with explicit text labels, icons, or numeric captions.',
          whyImportant: 'Roughly 1 in 12 men have red-green color vision deficiency; charts/statuses communicating solely via hue become unreadable.',
          realWorldUse: 'Analytics charts, build status badges, form validation errors, and financial gains/losses.',
          explanation: [
            'WCAG 1.4.1 forbids using color as the ONLY visual means of conveying information—always add an icon glyph, pattern, or short word ("Failed", "+4.2%").',
            'When an `<svg>` carries real meaning (like a brand logo link), add `role="img"` and `aria-label="..."` cleanly.'
          ],
          howItWorks: 'Pairing distinct silhouettes (checkmark vs warning triangle) + visible text guarantees both monochrome and color-deficient readers decode status identically.',
          syntax: `<span style="color:#b91c1c;font-weight:700">! Build Failed (2 errors)</span>`,
          keyRules: ['Never render red vs green dots without adjacent text labels or icons.', 'Provide data-table summaries or aria-label values alongside data charts.'],
          commonMistakes: ['Rendering unlabeled green/red circles in status tables.', 'Putting `aria-hidden="true"` on icon-only buttons without giving `<button>` an `aria-label`.'],
          terminology: [
            { term: 'WCAG 1.4.1 Use of Color', definition: 'Requirement ensuring color is paired with shape, text, or pattern cues.' },
            { term: 'Accessible SVG Role', definition: 'Adding `role="img"` + `aria-label` when vector graphics carry standalone meaning.' }
          ],
          code: `<div style="display:flex;gap:8px;font:600 13px system-ui">\n  <span style="background:#dcfce7;color:#166534;padding:4px 10px;border-radius:8px">&#10003; Passing</span>\n  <span style="background:#fee2e2;color:#991b1b;padding:4px 10px;border-radius:8px">&#9888; Failing</span>\n</div>`,
          expectedOutput: 'Displays color-blind safe Pass/Fail badges pairing contrast, icon glyph, and explicit status words.',
          lineByLine: [
            { line: '&#10003; Passing', explanation: 'Pairs green palette with checkmark glyph and word "Passing".' },
            { line: '&#9888; Failing', explanation: 'Pairs red palette with warning icon and word "Failing".' }
          ],
          exercise: {
            title: 'Color-Blind Safe Status List',
            question: 'Create two `<li>` status items pairing text status labels ("Online", "Degraded") with distinct glyphs.',
            requirements: ['Do not rely on bare colored circles', 'Include high-contrast text and distinct icons'],
            starterCode: `<ul style="font:14px system-ui;list-style:none;padding:0">\n  <!-- Add accessible statuses -->\n</ul>`,
            hint: 'Prefix text with distinct glyphs like `✓` and `!`.',
            testCases: [{ input: 'color', expectedOutput: 'Multi-cue status badges' }],
            solutionCode: `<ul style="font:600 14px system-ui;list-style:none;padding:0;display:grid;gap:6px">\n  <li style="color:#166534">&#10003; API Gateway: Online</li>\n  <li style="color:#991b1b">&#9888; Worker Queue: Degraded</li>\n</ul>`,
            solutionExplanation: 'Communicates state clearly even in pure grayscale mode.'
          },
          mcqs: [
            { q: 'Why does showing red vs green dots alone in a server dashboard violate WCAG 1.4.1?', opts: ['Uses too much CSS', 'Color-blind and screen-reader users cannot distinguish bare colored hues without text/shape/symbol cues!', 'Dots disappear on print', 'Low FPS'], ans: 1, exp: 'Never make color the sole conveyor of meaning.' },
            { q: 'How should an icon-only `<button>` holding a trash `<svg>` be labeled cleanly?', opts: ['Add `alt="Delete"` on `<svg>`', 'Put `aria-label="Delete item"` on the `<button>` AND `aria-hidden="true"` on the decorative `<svg>`!', 'Wrap in `<div>`', 'Add `title` to path'], ans: 1, exp: 'Names the interactive button directly without reading child paths.' },
            { q: 'Best practice for bar/line charts used by blind screen-reader users?', opts: ['Convert to JPEG', 'Pair visual SVG chart with clear `role="img" aria-label="..."` summary AND an accessible `<table>` toggle/view!', 'Animate bars', 'Add tooltips only'], ans: 1, exp: 'Enables cell-by-cell numerical navigation cleanly.' },
            { q: 'What contrast ratio does WCAG 2.2 AA require for meaningful UI icons and chart borders (Non-text Contrast 1.4.11)?', opts: ['1.5:1', 'At least 3:1 against adjacent background colors!', '10:1', '2:1'], ans: 1, exp: '3:1 ensures interactive boundaries and meaningful icons stay distinguishable.' },
            { q: 'On a multi-series line chart, how should dashed vs solid lines be styled alongside distinct colors?', opts: ['Identical thickness', 'Differentiate series using distinct dash patterns/point markers AND direct inline labels!', 'Remove legend', 'Blur background'], ans: 1, exp: 'Keeps series legible in monochrome and colorblind views.' }
          ]
        },
        {
          id: 'a11y-notifications-toasts',
          title: 'Live Regions, Toasts & Non-Intrusive Feedback (`aria-live`)',
          chapterTitle: 'Chapter 4: Engineering, Testing & Culture',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['role="status" vs role="alert"', 'Pre-mounted container rule', 'Never hijack focus on toasts', 'Persistent undo actions'],
          shortSummary: 'Announce async background saves and errors cleanly via persistent `role="status"`/`role="alert"` live regions without stealing user focus.',
          whyImportant: 'Injecting a brand-new `aria-live` element at toast creation time often fails to announce in NVDA/VoiceOver; pre-mounted live containers fix it reliably.',
          realWorldUse: 'Auto-save indicators, inline toast confirmations, search result counts, and background error banners.',
          explanation: [
            'Keep the `role="status"` (`aria-live="polite"`) container mounted in the DOM from page load, then inject status text inside it when async actions resolve.',
            'Use `role="status"` for success confirmations and reserve `role="alert"` (`assertive`) strictly for urgent errors—never auto-dismiss toasts containing required buttons.'
          ],
          howItWorks: 'MutationObservers inside screen readers watch existing live-region containers for text node mutations and speak updates politely when speech pauses.',
          syntax: `<div role="status" aria-live="polite" aria-atomic="true">Saved draft cleanly.</div>`,
          keyRules: ['Mount the live container early before inserting dynamic message text.', 'Never steal keyboard focus onto passive confirmation toasts.'],
          commonMistakes: ['Rendering `<div role="status">Saved</div>` conditionally all at once often silences announcements.', 'Using `aria-live="assertive"` for every minor notification interrupts screen readers aggressively.'],
          terminology: [
            { term: 'aria-live="polite"', definition: 'Queues spoken update until the screen reader finishes reading the current sentence.' },
            { term: 'aria-atomic="true"', definition: 'Speaks the entire live container text as a whole unit whenever part of it updates.' }
          ],
          code: `<div role="status" aria-live="polite" aria-atomic="true" style="font:600 13px system-ui;padding:10px 14px;border-radius:10px;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe">\n  Profile changes saved automatically.\n</div>`,
          expectedOutput: 'Renders a calm, polite live-region status banner cleanly without interrupting focus.',
          lineByLine: [
            { line: 'role="status" aria-live="polite"', explanation: 'Queues non-urgent confirmation speech cleanly.' },
            { line: 'aria-atomic="true"', explanation: 'Reads the full confirmation sentence coherently.' }
          ],
          exercise: {
            title: 'Live Search Result Status Container',
            question: 'Create an accessible `role="status"` banner displaying `"Showing 12 filtered tracks"` with `aria-live="polite"`.',
            requirements: ['Use `role="status"`', 'Include `aria-live="polite"` and `aria-atomic="true"`'],
            starterCode: `<div style="font:14px system-ui">\n  Showing 12 filtered tracks\n</div>`,
            hint: 'Add `role="status" aria-live="polite" aria-atomic="true"` to the status `<div>`.',
            testCases: [{ input: 'live', expectedOutput: 'Polite status region' }],
            solutionCode: `<div role="status" aria-live="polite" aria-atomic="true" style="font:600 13px system-ui;padding:8px 12px;background:#f0fdf4;color:#166534;border-radius:8px">\n  Showing 12 filtered tracks\n</div>`,
            solutionExplanation: 'Ensures assistive users hear filter result count updates seamlessly without moving focus.'
          },
          mcqs: [
            { q: 'Why do conditionally mounted `<div role="alert">...</div>` elements sometimes fail to speak in certain browser/SR combinations?', opts: ['Missing font', 'Screen readers register `aria-live` observers on initial mount; mounting the container beforehand and updating its text child triggers reliably!', 'Alerts require click', 'Disabled on desktop'], ans: 1, exp: 'Pre-mount the live container cleanly on initial render.' },
            { q: 'When should a toast NEVER auto-hide after 3 seconds?', opts: ['Short messages', 'When the toast contains an interactive action button like "Undo Delete" that slow/motor-impaired users need time to reach!', 'Green badges', 'Error icons'], ans: 1, exp: 'WCAG 2.2.1 Timing Adjustable protects users from disappearing interactive controls.' },
            { q: 'Difference between `role="status"` (`polite`) vs `role="alert"` (`assertive`)?', opts: ['Identical', '`status` waits politely for current speech to finish; `alert` interrupts immediately for urgent failures!', 'Alert hides text', 'Status disables buttons'], ans: 1, exp: 'Overusing `assertive` creates hostile speech UX.' },
            { q: 'Should a passive "Link copied!" toast call `.focus()` on itself?', opts: ['Yes always', 'No! Moving focus away from the active Copy button disorients keyboard users—let `role="status"` announce silently!', 'Only in modals', 'Scrolls page'], ans: 1, exp: 'Preserve active button focus cleanly.' },
            { q: 'What does `aria-atomic="true"` control inside a status banner showing `"3 of 12 complete"`?', opts: ['Prevents deletion', 'Forces the screen reader to announce the full phrase `"3 of 12 complete"` instead of reading `"3"` alone!', 'Locks DOM', 'Hides label'], ans: 1, exp: 'Provides full numeric context on partial text mutations.' }
          ]
        },
        {
          id: 'a11y-intl-rtl-readability',
          title: 'Readable Typography, Zoom Reflow (400%) & Target Spacing',
          chapterTitle: 'Chapter 4: Engineering, Testing & Culture',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['WCAG 1.4.10 Reflow at 320px/400%', 'WCAG 2.5.8 Target Size >= 24px/44px', 'User font-size rem scaling', 'Plain concise copy'],
          shortSummary: 'Build CSS/HTML layouts in `rem` units that reflow seamlessly at 400% browser zoom without horizontal scrolling and maintain spacious interactive tap targets.',
          whyImportant: 'Low-vision users zoom pages to 200%-400% daily; `px`-locked fonts or overlapping tiny icon buttons render apps completely unusable.',
          realWorldUse: 'Mobile bottom navs, responsive headers, icon button toolbars, and settings forms.',
          explanation: [
            'WCAG 1.4.10 Reflow demands zero two-dimensional horizontal scrolling down to a 320 CSS px viewport width (equivalent to 1280px at 400% zoom).',
            'WCAG 2.2 SC 2.5.8 requires at least `24x24px` target sizing (and `44x44px` is best practice on touch screens) with clean gaps between adjacent controls.'
          ],
          howItWorks: 'Expressing root typography and container queries in `rem` allows user OS font preferences (e.g., 20px default) to scale entire layouts smoothly without clipping.',
          syntax: `<div style="display:flex;flex-wrap:wrap;gap:12px">\n  <button type="button" style="min-width:44px;min-height:44px">Save</button>\n</div>`,
          keyRules: ['Never write `user-scalable=no` or `maximum-scale=1` inside `<meta name="viewport">`.', 'Ensure buttons preserve >= 24px (ideally 44px) hit boxes with comfortable `gap`.'],
          commonMistakes: ['Fixed-height cards (`height: 120px`) clip expanded zoomed text.', 'Tiny `16px x 16px` pagination dots packed shoulder-to-shoulder cause mis-taps.'],
          terminology: [
            { term: 'WCAG 1.4.10 Reflow', definition: 'Single-column reflow requirement at 320 CSS px width without losing content or 2D scroll.' },
            { term: 'Target Size (2.5.8)', definition: 'WCAG 2.2 criterion ensuring clickable targets meet minimum `24x24px` area or spacing.' }
          ],
          code: `<nav aria-label="Touch toolbar" style="display:flex;flex-wrap:wrap;gap:10px;font:600 14px system-ui">\n  <button type="button" style="min-height:44px;padding:0 16px;border-radius:10px;border:1px solid #cbd5e1;background:#fff">Edit</button>\n  <button type="button" style="min-height:44px;padding:0 16px;border-radius:10px;border:0;background:#2563eb;color:#fff">Publish</button>\n</nav>`,
          expectedOutput: 'Renders accessible 44px-tall wrapped toolbar buttons with zero pinch-zoom clipping.',
          lineByLine: [
            { line: 'flex-wrap:wrap;gap:10px', explanation: 'Allows buttons to stack cleanly at 320px/400% zoom without horizontal overflow.' },
            { line: 'min-height:44px', explanation: 'Guarantees comfortable WCAG/mobile tap height cleanly.' }
          ],
          exercise: {
            title: '44px Wrapping Action Bar',
            question: 'Create two accessible `<button type="button">` elements inside a wrapping `flex` container with `min-height: 44px` and `gap: 8px`.',
            requirements: ['Set `flex-wrap: wrap` and `gap: 8px`', 'Set `min-height: 44px` on buttons'],
            starterCode: `<div style="display:flex">\n  <button type="button">Back</button>\n  <button type="button">Next</button>\n</div>`,
            hint: 'Add `flex-wrap:wrap;gap:8px` on the container and `min-height:44px` on both buttons.',
            testCases: [{ input: 'reflow', expectedOutput: 'Reflow-safe touch buttons' }],
            solutionCode: `<div style="display:flex;flex-wrap:wrap;gap:8px">\n  <button type="button" style="min-height:44px;padding:0 14px">Back</button>\n  <button type="button" style="min-height:44px;padding:0 14px">Next</button>\n</div>`,
            solutionExplanation: 'Prevents narrow-screen horizontal scrolling and tiny mis-tap errors.'
          },
          mcqs: [
            { q: 'Why does WCAG 1.4.4 explicitly forbid `<meta name="viewport" content="user-scalable=no">`?', opts: ['Breaks Safari CSS', 'It blocks pinch-to-zoom for low-vision mobile users!', 'Hides keyboard', 'Disables font load'], ans: 1, exp: 'Never lock viewport zoom on user devices.' },
            { q: 'What viewport width corresponds directly to 400% zoom on a 1280px desktop screen?', opts: ['640px', '320 CSS px (1280 / 4)!', '480px', '200px'], ans: 1, exp: 'Pages styled cleanly for 320px automatically satisfy WCAG 400% reflow!' },
            { q: 'Why avoid fixed pixel heights (`height: 80px; overflow: hidden`) on cards holding user text?', opts: ['Uses GPU', 'When users increase OS font size (`20px+`), fixed pixel boxes clip text vertically cleanly avoided by `min-height`!', 'Slower flexbox', 'Drops borders'], ans: 1, exp: 'Let containers expand vertically via `min-height`.' },
            { q: 'Minimum interactive pointer target dimension added in WCAG 2.2 Success Criterion 2.5.8 (AA)?', opts: ['12px x 12px', 'At least 24px x 24px (with 44px x 44px recommended for touch ergonomics)!', '8px x 8px', '100px x 100px'], ans: 1, exp: 'Reduces accidental neighbor button clicks for tremor/touch users.' },
            { q: 'Why express typography `font-size` in `rem` rather than `px`?', opts: ['Looks bolder', '`rem` scales cleanly with the user’s root browser font preference instead of ignoring accessibility zoom settings!', 'Saves DOM nodes', 'Faster paint'], ans: 1, exp: 'Respects system-wide visual accessibility settings automatically.' }
          ]
        }
      ]
    },
    {
      id: 'a11y-m5-projects-interview',
      title: 'Module 5: Projects & Accessibility Engineering Interview Prep',
      description: 'Senior WCAG/ARIA interview prep plus Beginner, Intermediate, and Capstone accessible UI projects.',
      topics: [
        {
          id: 'a11y-interview-prep',
          title: 'Top Accessibility (a11y) Interview Questions (WCAG 2.2, ARIA, Focus, Contrast)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['First & Fourth Rules of ARIA', 'Modal focus trap & restoration', 'Roving tabindex vs active-descendant', 'WCAG 2.2 new AA criteria (Target Size, Focus Not Obscured, Accessible Auth)'],
          shortSummary: 'Ace frontend accessibility interviews cleanly: First Rule of ARIA, `aria-hidden` + focus hazards, WCAG 2.2 AA rules (`Target Size`, `Focus Not Obscured`, `Accessible Auth`), and real audit techniques.',
          whyImportant: 'Top tech companies evaluate accessibility explicitly in frontend UI coding interviews (custom modals, comboboxes, tabs, and forms!).',
          realWorldUse: 'Staff frontend interviews, design-system lead rounds, and government/enterprise compliance reviews.',
          explanation: [
            'Master these 4 signature topics: (1) Native `<button>`/`<a>`/`<dialog>.showModal()` beats custom `<div>`, (2) Never put `aria-hidden="true"` over focusable children (`inert`!), (3) `aria-describedby` vs `aria-labelledby`, and (4) `Tab`/`Enter`/`Space`/`Esc`/Arrow contracts!'
          ],
          howItWorks: 'Demonstrates complete command of DOM + CSS + AOM interactions simultaneously.',
          syntax: '<!-- Key mastery: Semantic HTML -> Visible Focus -> Keyboard Contracts -> Live Regions -->',
          keyRules: ['Explain clearly why `getByRole` + manual keyboard Tabbing beats Lighthouse scores alone.', 'Compare `aria-labelledby` (replaces label name) vs `aria-describedby` (supplementary hint/error).', 'Know all 4 WCAG 2.2 AA upgrades (`Target Size 24px`, `Focus Not Obscured`, `Dragging Alternatives`, `Accessible Auth`).'],
          commonMistakes: ['Claiming `"100% Lighthouse Accessibility score means zero bugs"`.', 'Confusing `aria-pressed` (toggle button) with `aria-checked` (checkbox/switch) or `aria-selected` (tabs/listbox).'],
          terminology: [{ term: 'WCAG 2.2', definition: 'Current W3C accessibility standard adding `Focus Not Obscured`, `Dragging`, `Target Size`, `Redundant Entry`, and `Accessible Authentication`.' }],
          code: '<main style="padding:16px;font-family:system-ui;font-size:13px;">\n  <article style="border:1px solid #bae6fd;border-radius:12px;padding:14px;background:#fff;">\n    <h1 style="margin:0 0 6px;font-size:15px;color:#0369a1;">A11y Interview Core Summary</h1>\n    <p style="margin:0;color:#334155;">1) Native first &bull; 2) Focus restore on close &bull; 3) Allow paste in passwords &bull; 4) Never hide live focus in <code>aria-hidden</code>.</p>\n  </article>\n</main>',
          expectedOutput: 'Accessibility interview summary rendered',
          lineByLine: [
            { line: 'A11y Interview Core Summary', explanation: 'Consolidates top rules tested in frontend UI rounds.' }
          ],
          exercise: {
            title: 'Accessible Audit Fix Refactor',
            question: 'Refactor `<div onclick="go()">Settings</div>` cleanly into `<nav aria-label="User"><a href="#settings">Settings</a></nav>` with high-contrast styling.',
            requirements: ['Replace clickable div with semantic <nav> + <a href>'],
            starterCode: '<main style="padding:16px;">\n  <!-- Replace broken <div onclick> nav item cleanly -->\n</main>',
            hint: '<nav aria-label="User"><a href="#settings" style="color:#0369a1;font-weight:700;">Settings</a></nav>',
            testCases: [{ input: '(none)', expectedOutput: 'Refactored nav link rendered' }],
            solutionCode: '<main style="padding:16px;"><nav aria-label="User"><a href="#settings" style="color:#0369a1;font-weight:700;">Settings</a></nav></main>',
            solutionExplanation: 'Restores keyboard focus, URL preview, and screen-reader `"link"` role.'
          },
          mcqs: [
            { q: 'Distinguish `aria-pressed`, `aria-checked`, and `aria-selected` cleanly:', opts: ['Interchangeable', '`aria-pressed` = toggle buttons (`Mute`), `aria-checked` = checkboxes/`switch`es, `aria-selected` = active tabs or listbox options!', 'Only CSS differs', 'All boolean divs'], ans: 1, exp: 'Matching the exact attribute to the widget role prevents jarring speech output.' },
            { q: 'Difference between `aria-labelledby` and `aria-describedby`?', opts: ['Identical', '`aria-labelledby` sets the control\'s PRIMARY name (overriding visible label!); `aria-describedby` appends secondary hint/error context AFTER!', 'Tooltip only', 'Order reversed'], ans: 1, exp: 'Never put helper error messages in `aria-labelledby`!' },
            { q: 'Wait—in an `<input>` inside `<label>` WITH `aria-label="Search"`, what wins as Accessible Name?', opts: ['Visible `<label>`', '`aria-label="Search"` overrides the native `<label>` text completely!', 'Both joined', 'Placeholder'], ans: 1, exp: 'Be careful: `aria-label` silently overwrites `<label>`!' },
            { q: 'Which 2 attributes belong on a non-modal live toast banner vs an urgent failure banner?', opts: ['Both `role="dialog"`', '`role="status"` (`aria-live="polite"`) for non-urgent updates vs `role="alert"` (`aria-live="assertive"`) for critical errors', 'Both `hidden`', '`aria-controls`'], ans: 1, exp: 'Respect speech queue interruption severity cleanly.' },
            { q: 'Why does native `<dialog>.showModal()` solve 4 accessibility requirements at once?', opts: ['Faster JS', 'Handles Top Layer isolation, `Escape` closing, background `inert`ness, and automatic focus restoration cleanly!', 'Adds gradient', 'Encrypts form'], ans: 1, exp: 'Eliminates brittle custom focus-trap libraries.' }
          ]
        },
        {
          id: 'a11y-project-beginner',
          title: 'Project 1 (Beginner): WCAG AA High-Contrast Notification & Form Card',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['4.5:1+ contrast & 3:1 input borders', 'Bound label for/id + aria-describedby hint', '44px comfortable tap button', 'Polite role="status" live bar'],
          shortSummary: 'Build a WCAG 2.2 AA compliant form & status widget pairing high-contrast border `#475569`, bound `<label for>`, `aria-describedby` guidance, `44px` tap submit, and a polite `role="status"` bar.',
          whyImportant: 'Practicing visual contrast, label association, and tap sizing together in one clean component.',
          realWorldUse: 'Newsletter subscriptions, OTP requests, and password-reset forms.',
          explanation: [
            'Combines `#0f172a` / `#334155` text on `#ffffff`, `#475569` input border (`> 7:1`!), `<label for>`, `aria-describedby` guidance, `44px` button height, and `role="status"`.'
          ],
          howItWorks: 'Keyboard, touch, low-vision zoom, and screen-reader flows all align cleanly.',
          syntax: '<label for="sub-e">Email</label><input id="sub-e" aria-describedby="sub-h" />',
          keyRules: ['Keep borders >= 3:1 contrast (`#64748b` or darker `#475569` on white!).', 'Avoid red/green color-only status messages.', 'Give submit `<button>` >= 44px height.'],
          commonMistakes: ['Putting faint `#e2e8f0` borders on inputs.', 'Missing `type="submit"` / `type="button"` distinction.'],
          terminology: [{ term: 'AA Form Card', definition: 'Form widget passing contrast, label binding, guidance, focus outline, and touch sizing.' }],
          code: '<main style="padding:16px;font-family:system-ui;font-size:13px;">\n  <form style="border:1px solid #475569;border-radius:14px;padding:16px;background:#fff;display:flex;flex-direction:column;gap:10px;">\n    <h1 style="margin:0;font-size:16px;color:#0f172a;">Newsletter</h1>\n    <label for="sub-em" style="font-weight:700;color:#0f172a;">Email address</label>\n    <input id="sub-em" name="email" type="email" autocomplete="email" aria-describedby="sub-hint" required style="padding:10px;border:1px solid #475569;border-radius:8px;min-height:44px;box-sizing:border-box;" />\n    <p id="sub-hint" style="margin:0;font-size:12px;color:#334155;">We send 1 weekly digest. Unsubscribe anytime.</p>\n    <button type="submit" style="min-height:44px;background:#0369a1;color:#fff;border:0;border-radius:8px;font-weight:700;">Subscribe</button>\n    <p role="status" aria-live="polite" style="margin:0;font-size:12px;color:#065f46;font-weight:600;">Ready for accessible submission.</p>\n  </form>\n</main>',
          expectedOutput: 'WCAG AA compliant newsletter card rendered',
          lineByLine: [
            { line: 'border:1px solid #475569; min-height:44px;', explanation: 'Meets non-text contrast (>7:1) and mobile touch target height.' }
          ],
          exercise: {
            title: 'AA Contrast & Tap Form',
            question: 'Create `<form><label for="f1">Handle</label><input id="f1" aria-describedby="fh1" style="border:1px solid #475569;min-height:44px;" /><p id="fh1">Letters and numbers only.</p><button type="submit" style="min-height:44px;">Save</button></form>` cleanly.',
            requirements: ['Use >= 3:1 border, aria-describedby, and >= 44px min-height'],
            starterCode: '<main style="padding:16px;">\n  <!-- Build AA accessible form -->\n</main>',
            hint: '<form><label for="f1">Handle</label><input id="f1" aria-describedby="fh1" style="border:1px solid #475569;min-height:44px;" /><p id="fh1">Letters and numbers only.</p><button type="submit" style="min-height:44px;">Save</button></form>',
            testCases: [{ input: '(none)', expectedOutput: 'AA accessible form rendered' }],
            solutionCode: '<main style="padding:16px;"><form><label for="f1">Handle</label><input id="f1" aria-describedby="fh1" style="border:1px solid #475569;min-height:44px;" /><p id="fh1">Letters and numbers only.</p><button type="submit" style="min-height:44px;">Save</button></form></main>',
            solutionExplanation: 'Combines visible label, hint association, high-contrast input border, and ergonomic button.'
          },
          mcqs: [
            { q: 'What contrast ratio does `#475569` slate border achieve against `#ffffff` white background?', opts: ['1.8:1 (fail)', '~7.4:1 (cleanly passes both 3:1 border AND 4.5:1 text rules!)', '2.1:1', '3.0:1'], ans: 1, exp: 'Dark slate `#475569`/`#64748b` ensures clean border contrast.' },
            { q: 'Why bind `sub-hint` via `aria-describedby="sub-hint"` onto `<input>`?', opts: ['Hides hint', 'Screen readers automatically announce the unsubscribe note directly after the field label when focused!', 'Forces lowercase', 'Validates email'], ans: 1, exp: 'Surfaces crucial helper context without jumping away.' },
            { q: 'Why give `<input>` AND `<button>` `min-height: 44px`?', opts: ['Looks taller', 'Comfortable touch targets on mobile screens preventing mis-taps', 'Needed for flex', 'Fixes padding'], ans: 1, exp: 'Ergonomic mobile accessibility standard.' },
            { q: 'What attribute ensures Safari/Chrome password & email managers recognize the input cleanly?', opts: ['`data-type="email"`', '`autocomplete="email"` paired with `name="email"`', '`spellcheck="true"`', '`role="textbox"`'], ans: 1, exp: 'Reduces typing burden for cognitive and motor-impaired users.' },
            { q: 'Why keep `<p role="status" aria-live="polite">` mounted cleanly inside the form?', opts: ['Always prints red', 'Pre-mounted status containers announce dynamically injected submission results reliably', 'Hides label', 'Saves CSS'], ans: 1, exp: 'Reliable assistive announcement pattern.' }
          ]
        },
        {
          id: 'a11y-project-intermediate',
          title: 'Project 2 (Intermediate): Accessible Tabbed & Sortable Data Panel',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['WAI-ARIA tablist + roving tabindex=0/-1', 'aria-labelledby linking tabpanel back to active tab', 'Sortable <table> with aria-sort on <th> and <button>', 'Scroll region tabindex="0"'],
          shortSummary: 'Combine WAI-ARIA Tabs (`role="tablist"`, `role="tab"`, `aria-selected`, `role="tabpanel"`) with a sortable `<th scope="col" aria-sort>` table inside a keyboard-scrollable `role="region"`.',
          whyImportant: 'Unites complex composite ARIA widget patterns commonly found in real production dashboards.',
          realWorldUse: 'Analytics dashboards, admin consoles, and filterable financial ledgers.',
          explanation: [
            'Pair `role="tablist"` (`tabindex="0"` active / `"-1"` inactive) with `role="tabpanel" aria-labelledby="active-tab-id"` containing a properly scoped sortable table.'
          ],
          howItWorks: 'Composite roles declare clear structure while keeping Tab traversal crisp and fast.',
          syntax: '<div role="tablist">...</div><div role="tabpanel" aria-labelledby="t1"><table>...</table></div>',
          keyRules: ['Keep `aria-sort` on `<th>` wrapping a focusable `<button>`.', 'Hide collapsed tabs with `hidden`.', 'Maintain sequential `aria-controls` / `aria-labelledby` pairs.'],
          commonMistakes: ['Putting `aria-selected="true"` on a `<button>` WITHOUT `role="tab"` (`aria-selected` isn’t valid on plain buttons!).', 'Leaving inactive `<div role="tabpanel">` unhidden.'],
          terminology: [{ term: 'Composite Widget Roles', definition: 'Connected ARIA roles (`tablist`/`tab`/`tabpanel`) coordinating keyboard focus via roving tabindex.' }],
          code: '<main style="padding:14px;font-family:system-ui;font-size:12px;">\n  <div role="tablist" aria-label="Views" style="display:flex;gap:8px;margin-bottom:10px;">\n    <button id="vt1" type="button" role="tab" aria-selected="true" aria-controls="vp1" tabindex="0" style="background:#0369a1;color:#fff;border:0;padding:8px 12px;border-radius:8px;font-weight:700;">Latency</button>\n    <button id="vt2" type="button" role="tab" aria-selected="false" aria-controls="vp2" tabindex="-1" style="background:#e2e8f0;color:#0f172a;border:0;padding:8px 12px;border-radius:8px;">Errors</button>\n  </div>\n  <div id="vp1" role="tabpanel" aria-labelledby="vt1" style="overflow-x:auto;border:1px solid #cbd5e1;border-radius:10px;padding:10px;background:#fff;" tabindex="0">\n    <table style="width:100%;border-collapse:collapse;">\n      <thead><tr><th scope="col" aria-sort="ascending" style="text-align:left;padding:6px;"><button type="button" style="background:none;border:0;font-weight:700;color:#0369a1;">Region &#9650;</button></th><th scope="col" style="text-align:left;padding:6px;">p95</th></tr></thead>\n      <tbody><tr><th scope="row" style="text-align:left;padding:6px;">EU-West</th><td style="padding:6px;">16ms</td></tr></tbody>\n    </table>\n  </div>\n</main>',
          expectedOutput: 'Accessible Tablist and Sortable Table rendered',
          lineByLine: [
            { line: 'role="tab" aria-selected="true" tabindex="0"', explanation: 'Roving tabindex keeps Tab entry clean at selected tab.' },
            { line: '<th scope="col" aria-sort="ascending"><button>', explanation: 'Exposes sortable header cleanly via native button.' }
          ],
          exercise: {
            title: 'Accessible Metrics Tab & Panel',
            question: 'Build `<div role="tablist" aria-label="Metrics"><button id="m1" type="button" role="tab" aria-selected="true" aria-controls="mp1" tabindex="0">CPU</button></div><div id="mp1" role="tabpanel" aria-labelledby="m1">14%</div>` cleanly.',
            requirements: ['Include tablist, tab with aria-selected & tabindex=0, and linked tabpanel'],
            starterCode: '<main style="padding:16px;">\n  <!-- Add accessible tab + panel -->\n</main>',
            hint: '<div role="tablist" aria-label="Metrics"><button id="m1" type="button" role="tab" aria-selected="true" aria-controls="mp1" tabindex="0">CPU</button></div><div id="mp1" role="tabpanel" aria-labelledby="m1">14%</div>',
            testCases: [{ input: '(none)', expectedOutput: 'Accessible metrics tab rendered' }],
            solutionCode: '<main style="padding:16px;"><div role="tablist" aria-label="Metrics"><button id="m1" type="button" role="tab" aria-selected="true" aria-controls="mp1" tabindex="0">CPU</button></div><div id="mp1" role="tabpanel" aria-labelledby="m1">14%</div></main>',
            solutionExplanation: 'Links tab and panel cleanly following standard WAI-ARIA pattern.'
          },
          mcqs: [
            { q: 'Why does `<button aria-selected="true">` trigger an invalid-ARIA violation WITHOUT `role="tab"` (or `option`/`gridcell`)?', opts: ['Ignored always', '`aria-selected` is ONLY valid on specific selectable roles (`tab`, `option`, `row`, `gridcell`)!', 'Needs JS', 'Wrong color'], ans: 1, exp: 'Use `aria-pressed` on plain toggle buttons, `aria-selected` strictly inside composite widgets.' },
            { q: 'When a user focuses `#vt1` (`tabindex="0"`) inside the tablist and presses `Right Arrow`, what should JS update?', opts: ['Only visual class', 'Switch `aria-selected`, flip `tabindex` (`"0"` onto `#vt2`, `"-1"` onto `#vt1`), move `.focus()` cleanly, and unhide `#vp2`!', 'Submit form', 'Scroll footer'], ans: 1, exp: 'Complete roving-tabindex state sync.' },
            { q: 'Why put `tabindex="0"` on the scrollable `#vp1` `tabpanel` container wrapper?', opts: ['Required on all divs', 'Allows keyboard users to Arrow-scroll overflowed table contents cleanly (or receive focus if panel lacks internal links!)', 'Adds padding', 'Removes border'], ans: 1, exp: 'Recommended directly in WAI-ARIA Authoring Practices for `tabpanel`.' },
            { q: 'Where does `aria-labelledby="vt1"` sit cleanly?', opts: ['On `<table>`', 'On the `<div id="vp1" role="tabpanel" aria-labelledby="vt1">` panel itself!', 'On `<button>`', 'On `<td>`'], ans: 1, exp: 'Names the `tabpanel` region clearly after its controlling tab.' },
            { q: 'Why hide `"▲"` sort icon with `aria-hidden="true"` inside `<th aria-sort="ascending"><button>`?', opts: ['Saves px', 'Prevents redundant geometric character speech alongside `"ascending"` sort announcement', 'Only CSS', 'Fixes alignment'], ans: 1, exp: 'Clean assistive narration without visual clutter.' }
          ]
        },
        {
          id: 'a11y-project-capstone',
          title: 'Project 3 (Capstone): Complete Accessible Interactive Workspace & A11y Audit',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 10,
          subtopics: ['Skip link -> <main tabindex="-1"> + landmarks', 'Accessible form + aria-describedby validation', 'Stretched card link + z-index Bookmark (aria-pressed)', 'Polite live announcement & reduced-motion guard'],
          shortSummary: 'Assemble a full WCAG 2.2 AA page architecture integrating skip links, sequential landmarks, an error-bound search form, a stretched card with an independent `aria-pressed` Bookmark button, and polite `role="status"` updates.',
          whyImportant: 'Proves end-to-end production mastery uniting semantic HTML, accessible CSS, and compliant ARIA widget states cleanly.',
          realWorldUse: 'Accessible learning portals, marketplace catalogs, and SaaS dashboards passing enterprise audits.',
          explanation: [
            'Every component obeys the 4 rules cleanly: Skip link first in focus order, native landmarks, high-contrast inputs with `aria-describedby`, decoupled clickable `<article>` link + sibling `aria-pressed` toggle, and `:focus-visible` + `@media (prefers-reduced-motion)` safety.'
          ],
          howItWorks: 'Verified end-to-end across keyboard-only Tab/Shift+Tab/Enter/Space flow, voice/screen-reader tree, and automated `axe` checks.',
          syntax: '<header><a href="#main">Skip</a></header><main id="main" tabindex="-1">...</main>',
          keyRules: ['Zero `aria-hidden="true"` around focusable controls.', 'Maintain >= 4.5:1 text contrast, >= 3:1 UI borders, and >= 44px touch targets.', 'Keep nested action buttons cleanly sibling to heading links (`z-index: 1`), never nested inside `<a>`!'],
          commonMistakes: ['Nesting Bookmark `<button>` inside `<a href>` card wrapper.', 'Missing visible `:focus-visible` outlines or skip link `tabindex="-1"` target.'],
          terminology: [{ term: 'WCAG 2.2 AA Capstone', definition: 'Full end-to-end page passing landmark, heading, contrast, keyboard, touch target, and ARIA criteria simultaneously.' }],
          code: '<div style="font-family:system-ui;background:#f8fafc;color:#0f172a;padding:12px;">\n  <style>.fc:focus-visible{outline:3px solid #0284c7;outline-offset:2px;} @media(prefers-reduced-motion:reduce){*{animation:none !important;transition:none !important;}}</style>\n  <header style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">\n    <a href="#cp-main" class="fc" style="font-size:12px;color:#0369a1;font-weight:700;">Skip to content</a>\n    <button type="button" role="switch" aria-checked="false" class="fc" style="min-height:36px;padding:4px 10px;border-radius:8px;border:1px solid #475569;background:#fff;font-size:12px;font-weight:700;">Dark Mode</button>\n  </header>\n  <main id="cp-main" tabindex="-1" style="display:flex;flex-direction:column;gap:10px;">\n    <h1 style="margin:0;font-size:17px;">Accessible Catalog</h1>\n    <form style="display:flex;gap:8px;">\n      <label for="aq" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);">Search modules</label>\n      <input id="aq" type="search" placeholder="Filter tracks..." class="fc" style="flex:1;min-height:44px;padding:8px 10px;border:1px solid #475569;border-radius:8px;" />\n      <button type="submit" class="fc" style="min-height:44px;padding:0 14px;background:#0369a1;color:#fff;border:0;border-radius:8px;font-weight:700;">Go</button>\n    </form>\n    <article style="position:relative;background:#fff;border:1px solid #475569;border-radius:12px;padding:12px;display:flex;justify-content:space-between;align-items:center;">\n      <div><h2 style="margin:0;font-size:14px;"><a href="#a11y" class="fc" style="color:#0369a1;">WCAG 2.2 AA Guide</a></h2><p style="margin:2px 0 0;font-size:12px;color:#334155;">28 topics &bull; Keyboard safe</p></div>\n      <button type="button" aria-pressed="true" class="fc" style="position:relative;z-index:1;min-height:44px;min-width:44px;border-radius:8px;border:1px solid #0369a1;background:#f0f9ff;color:#0369a1;font-weight:700;padding:0 10px;">Saved</button>\n    </article>\n    <p role="status" aria-live="polite" style="margin:0;font-size:12px;color:#065f46;font-weight:600;">Showing 1 accessible module.</p>\n  </main>\n</div>',
          expectedOutput: 'Complete WCAG 2.2 AA accessible workspace rendered',
          lineByLine: [
            { line: '<a href="#cp-main">Skip to content</a> -> <main id="cp-main" tabindex="-1">', explanation: 'Immediate keyboard jump past top bar into unique `<main>`.' },
            { line: '<h2><a href="#a11y">...</a></h2> + <button aria-pressed="true">', explanation: 'Stretched link pattern keeping Bookmark button valid and independent.' }
          ],
          exercise: {
            title: 'Accessible Capstone Shell',
            question: 'Create `<header><a href="#m">Skip</a></header><main id="m" tabindex="-1"><h1>Catalog</h1><article><h2><a href="#c">Module</a></h2><button type="button" aria-pressed="false">Bookmark</button></article><p role="status" aria-live="polite">1 item</p></main>` cleanly.',
            requirements: ['Unite skip link, focusable main, non-nested card button with aria-pressed, and live status'],
            starterCode: '<div>\n  <!-- Assemble full WCAG capstone markup -->\n</div>',
            hint: '<header><a href="#m">Skip</a></header><main id="m" tabindex="-1"><h1>Catalog</h1><article><h2><a href="#c">Module</a></h2><button type="button" aria-pressed="false">Bookmark</button></article><p role="status" aria-live="polite">1 item</p></main>',
            testCases: [{ input: '(none)', expectedOutput: 'Accessible capstone shell rendered' }],
            solutionCode: '<header><a href="#m">Skip</a></header><main id="m" tabindex="-1"><h1>Catalog</h1><article><h2><a href="#c">Module</a></h2><button type="button" aria-pressed="false">Bookmark</button></article><p role="status" aria-live="polite">1 item</p></main>',
            solutionExplanation: 'Demonstrates complete landmark, card, toggle, and live status integration.'
          },
          mcqs: [
            { q: 'Why did the capstone search input hide `<label>` visually via `.sr-only` clipping instead of `display: none`?', opts: ['Saves CSS', '`display: none` silences `<label>` completely from screen readers; `.sr-only` clipping preserves full Accessible Name cleanly!', 'Works on Safari only', 'Sets contrast'], ans: 1, exp: 'Whenever compact bars omit visible labels, keep `.sr-only` bound via `for/id`!' },
            { q: 'Why did the Saved `<button aria-pressed="true">` sit beside `<h2><a>` rather than nested inside `<a>`?', opts: ['Better flex', 'HTML forbids nesting `<button>` inside `<a>`, keeping Bookmark and Card Navigation separately accessible cleanly!', 'Faster DOM', 'Smaller border'], ans: 1, exp: 'Valid semantic tree prevents broken assistive clicks.' },
            { q: 'Notice the Dark Mode `<button role="switch" aria-checked="false">`: what two keys must toggle it cleanly?', opts: ['Hover + Click', '**Enter AND Space** (handled automatically cleanly by native `<button type="button">`!)', 'Arrows only', 'Escape'], ans: 1, exp: 'Native `<button>` provides both keys natively.' },
            { q: 'Why do `:focus-visible` outlines plus `@media (prefers-reduced-motion: reduce)` pair cleanly on `.fc` controls?', opts: ['Dark theme', 'Honors visible keyboard rings while suppressing dizzy transitions for motion-sensitive users', 'Disables Tab', 'Smaller file'], ans: 1, exp: 'Complete multimodal ergonomics.' },
            { q: 'How would a React Testing Library suite verify the capstone Search & Saved button accessibly?', opts: ['`querySelector(".btn")`', '`getByLabelText("Search modules")` and `getByRole("button", { name: "Saved" })`!', '`getByTestId`', '`innerHTML.includes`'], ans: 1, exp: 'Tests real accessible roles and names directly.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'a11y-proj-form',
      title: 'WCAG 2.2 AA Form & Live Validation Card',
      difficulty: 'Beginner',
      overview: 'Build a high-contrast accessible form card pairing bound labels, `aria-describedby` guidance, `>= 44px` tap targets, and polite `role="status"` announcements.',
      objectives: ['Exceed 4.5:1 text & 3:1 border contrast', 'Support keyboard, mobile touch, and screen-reader announcements'],
      requiredConcepts: ['label for/id', 'aria-describedby', '44px touch targets', 'role="status"'],
      steps: ['Style `#475569` input borders + `#0369a1` submit CTA.', 'Bind helper/error messages via `aria-describedby`.', 'Include pre-mounted `role="status" aria-live="polite"`.'],
      sourceCode: '<main style="padding:16px;font-family:system-ui;"><form style="border:1px solid #475569;border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:8px;"><label for="e1" style="font-weight:700;">Email</label><input id="e1" type="email" autocomplete="email" aria-describedby="eh1" style="min-height:44px;border:1px solid #475569;border-radius:8px;padding:8px;" /><p id="eh1" style="margin:0;font-size:12px;color:#334155;">Never shared.</p><button type="submit" style="min-height:44px;background:#0369a1;color:#fff;border:0;border-radius:8px;font-weight:700;">Join</button></form></main>',
      expectedResult: 'WCAG AA compliant newsletter card rendered',
      explanation: 'Solid accessible form foundation matching WCAG 2.2 AA contrast and sizing.',
      extensions: ['Add submit Error Summary focusing invalid input cleanly.', 'Support `prefers-contrast: more` high-contrast borders.'],
      languageLabel: 'HTML'
    },
    {
      id: 'a11y-proj-tabs-table',
      title: 'Accessible ARIA Tablist & Sortable Metrics Grid',
      difficulty: 'Intermediate',
      overview: 'Implement WAI-ARIA `tablist`/`tab`/`tabpanel` with roving tabindex (`0`/`-1`) and an accessible `<th scope="col" aria-sort>` table.',
      objectives: ['Separate roving tabindex inside composite tabs', 'Expose column sort order cleanly via `aria-sort` + inner `<button>`'],
      requiredConcepts: ['role="tablist|tab|tabpanel"', 'aria-selected', 'aria-sort', 'tabindex="0" scroll region'],
      steps: ['Build `<div role="tablist">` with `aria-selected` + `tabindex` 0/-1.', 'Bind `role="tabpanel"` via `aria-labelledby`.', 'Place sort `<button>` inside `<th scope="col" aria-sort="ascending">`.'],
      sourceCode: '<main style="padding:14px;font-family:system-ui;"><div role="tablist" aria-label="Views" style="display:flex;gap:8px;margin-bottom:8px;"><button id="t1" type="button" role="tab" aria-selected="true" aria-controls="p1" tabindex="0" style="background:#0369a1;color:#fff;border:0;padding:8px 12px;border-radius:8px;">Latency</button></div><div id="p1" role="tabpanel" aria-labelledby="t1" tabindex="0"><table style="width:100%;"><thead><tr><th scope="col" aria-sort="ascending"><button type="button">Region</button></th></tr></thead><tbody><tr><td>US-East</td></tr></tbody></table></div></main>',
      expectedResult: 'Accessible Tablist and Sortable Table rendered',
      explanation: 'Follows WAI-ARIA Authoring Practices for Tabs and Sortable Tables.',
      extensions: ['Wire Left/Right/Home/End keyboard arrow switching in JS.', 'Test live via `@axe-core/playwright` and NVDA/VoiceOver.'],
      languageLabel: 'HTML'
    },
    {
      id: 'a11y-proj-capstone',
      title: 'Full WCAG 2.2 AA Accessible Workspace & Audit Suite',
      difficulty: 'Advanced',
      overview: 'Build a landmark-complete accessible catalog shell uniting skip links, `<main tabindex="-1">`, stretched heading cards with `aria-pressed` toggles, switches, and reduced-motion safety.',
      objectives: ['Guarantee full keyboard Tab/Shift+Tab/Enter/Space/Esc usability', 'Prevent `aria-hidden` ghost focus traps and nested interactive controls'],
      requiredConcepts: ['Skip link', 'role="switch"', 'Stretched pseudo-link card', 'prefers-reduced-motion'],
      steps: ['Add skip link pointing to `<main id="main" tabindex="-1">`.', 'Wire accessible search + `role="switch"` Dark Mode toggle.', 'Build non-nested `<article>` card with `aria-pressed` bookmark button.'],
      sourceCode: '<div style="padding:12px;font-family:system-ui;"><header><a href="#m">Skip to content</a></header><main id="m" tabindex="-1"><h1>Catalog</h1><article style="border:1px solid #475569;padding:12px;border-radius:10px;"><h2><a href="#g">WCAG 2.2 AA</a></h2><button type="button" aria-pressed="true">Saved</button></article><p role="status" aria-live="polite">1 accessible course</p></main></div>',
      expectedResult: 'Complete WCAG 2.2 AA workspace rendered',
      explanation: 'End-to-end production accessibility blueprint verified for keyboard and assistive technologies.',
      extensions: ['Write Testing Library `getByRole` test suite.', 'Audit modal trigger restoration with `<dialog>.showModal()`.'],
      languageLabel: 'HTML'
    }
  ]
};
