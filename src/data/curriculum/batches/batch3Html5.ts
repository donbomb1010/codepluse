import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch3Html5Course: FullCourseReplacement = {
  modules: buildRichCourseModules('HTML', 'html', [
    {
      id: 'html-m1-foundations',
      title: 'Module 1: Document Structure, Text Semantics & Core Links',
      description: 'HTML5 DOCTYPE, parser anatomy, headings outline, links, images, and lists rendered live on Mobile.',
      topics: [
        {
          id: 'html-hello',
          title: 'Introduction to HTML5, Document Anatomy & Standards Mode',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          subtopics: ['<!DOCTYPE html> vs Quirks Mode', '<html lang="en"> screen reader rule', '<meta charset="utf-8"> & viewport', 'Live Mobile HTML rendering'],
          shortSummary: 'Trigger modern HTML5 Standards Mode with `<!DOCTYPE html>`, declare document language (`lang="en"`), and render semantic cards natively.',
          whyImportant: 'Omitting `<!DOCTYPE html>` flips browsers into 1990s Quirks Mode, breaking box-sizing and CSS Flexbox/Grid layouts immediately!',
          realWorldUse: 'Every production web app shell, static landing page, and email/webview container.',
          explanation: [
            'Every HTML5 document starts with `<!DOCTYPE html>`, sets `<html lang="en">` so assistive screen readers load the right pronunciation profile, and includes `<meta charset="utf-8">` plus `<meta name="viewport" content="width=device-width, initial-scale=1.0">` inside `<head>`.',
            'Never put visual CSS boxes directly inside `<div>` soup—start with clean structural tags inside `<main>`.'
          ],
          howItWorks: 'The browser HTML5 tokenizer parses tags incrementally into the DOM tree even across streaming network chunks.',
          syntax: '<!DOCTYPE html>\n<html lang="en">\n  <head><meta charset="utf-8" /></head>\n  <body><main>...</main></body>\n</html>',
          keyRules: ['Always start pages with `<!DOCTYPE html>` and `<html lang="...">`.', 'Declare `<meta charset="utf-8">` as the very first element in `<head>` (within the first 1024 bytes).', 'Separate structure (`HTML`) from layout/theme (`CSS`) cleanly.'],
          commonMistakes: ['Putting text or comments before `<!DOCTYPE html>`, triggering Quirks Mode.', 'Omitting `<meta name="viewport">`, causing mobile browsers to zoom out to ~980px width!'],
          terminology: [
            { term: 'Standards Mode', definition: 'Modern layout engine mode activated strictly by `<!DOCTYPE html>` at byte 1.' },
            { term: 'Quirks Mode', definition: 'Legacy compatibility layout mode triggered when DOCTYPE is missing or malformed.' }
          ],
          code: '<main style="padding:16px;font-family:system-ui;">\n  <section style="background:#f0f9ff;border:1px solid #bae6fd;border-radius:14px;padding:16px;">\n    <h1 style="margin:0 0 6px;font-size:18px;color:#0369a1;">Hello HTML5</h1>\n    <p style="margin:0;font-size:13px;color:#334155;">Standards Mode + UTF-8 mobile shell ready.</p>\n  </section>\n</main>',
          expectedOutput: 'HTML5 mobile card rendered cleanly',
          lineByLine: [
            { line: '<main ...>', explanation: 'Identifies unique primary document content landmark.' },
            { line: '<h1>Hello HTML5</h1>', explanation: 'Top-level document heading parsed first by screen readers and crawlers.' }
          ],
          exercise: {
            title: 'Semantic Welcome Card',
            question: 'Create a `<main>` wrapper containing an `<h1>CodePulse</h1>` and a `<p>HTML5 Ready</p>` paragraph.',
            requirements: ['Use <main>, <h1>, and <p> semantically'],
            starterCode: '<main style="padding:16px;">\n  <!-- Add h1 and p -->\n</main>',
            hint: '<main style="padding:16px;"><h1>CodePulse</h1><p>HTML5 Ready</p></main>',
            testCases: [{ input: '(none)', expectedOutput: 'CodePulse HTML5 card rendered' }],
            solutionCode: '<main style="padding:16px;">\n  <h1>CodePulse</h1>\n  <p>HTML5 Ready</p>\n</main>',
            solutionExplanation: 'Clean semantic wrapper with top-level heading and paragraph copy.'
          },
          mcqs: [
            { q: 'What happens if `<!DOCTYPE html>` is omitted from the top of an HTML file?', opts: ['Syntax crash', 'Browsers switch into Quirks Mode, distorting box-model and legacy sizing', 'Disables JS', 'Strips CSS'], ans: 1, exp: 'Standards Mode requires `<!DOCTYPE html>` before any content.' },
            { q: 'Why declare `<html lang="en">` cleanly on the root element?', opts: ['Enables Flexbox', 'Tells screen readers, hyphenation engines, and spellcheckers the document language', 'Loads fonts', 'Sets timezone'], ans: 1, exp: 'WCAG requires `lang` for accurate text-to-speech pronunciation.' },
            { q: 'Where must `<meta charset="utf-8">` appear in `<head>`?', opts: ['After `<script>`', 'Near the top (within first 1024 bytes) before `<title>` text', 'Inside `<body>`', 'Footer'], ans: 1, exp: 'Browser prescanner detects encoding before decoding title characters.' },
            { q: 'What mobile bug occurs if `<meta name="viewport" content="width=device-width, initial-scale=1">` is missing?', opts: ['No scrolling', 'Mobile browsers shrink a ~980px virtual desktop viewport instead of matching device CSS pixels', 'Blocks forms', 'Breaks links'], ans: 1, exp: 'Viewport meta activates true mobile breakpoints.' },
            { q: 'Which element marks the single primary content body of a page for assistive tech?', opts: ['`<section>`', '`<main>`', '`<div>`', '`<header>`'], ans: 1, exp: 'Keep one visible `<main>` landmark per document.' }
          ]
        },
        {
          id: 'html-elements-nesting',
          title: 'Elements, Void Elements, Block vs Inline & Valid Nesting',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          subtopics: ['Void elements (<img>, <br>, <hr>, <input>)', 'Valid phrasing vs flow nesting', 'Boolean attributes (disabled, hidden, required)', 'Never nest interactive elements'],
          shortSummary: 'Distinguish void self-closing elements, boolean attributes (presence = true!), and valid HTML5 nesting rules (`<button>` cannot contain `<button>` or `<a>`).',
          whyImportant: 'Invalid nesting like `<p><div>Hi</div></p>` or `<a href="#"><div><button>Go</button></div></a>` forces the HTML parser to auto-close `<p>` early or create unreachable keyboard traps!',
          realWorldUse: 'Clean React JSX hydration (React throws immediate hydration mismatch warnings on invalid nesting like `<div>` inside `<p>`!).',
          explanation: [
            '**Void Elements** (`<img>`, `<input>`, `<meta>`, `<link>`, `<br>`, `<hr>`) CANNOT have closing tags or children—and **Boolean Attributes** (`disabled`, `required`, `readonly`, `hidden`) are TRUE simply by existing (`disabled="false"` IS STILL DISABLED!! Remove the attribute entirely to enable!).',
            'Never put block `<section>`/`<div>` inside `<p>` (HTML auto-closes `<p>` right before `<div>`), and never wrap clickable `<button>` inside `<a>`.'
          ],
          howItWorks: 'The HTML5 tree builder auto-repairs broken nesting silently differently from JSX/XML expectations.',
          syntax: '<button type="button" disabled>Wait...</button>',
          keyRules: ['In HTML, `disabled="false"` STILL disables the control—omit the boolean attribute instead!', 'Never nest `<a>` inside `<button>` or `<div>` inside `<p>`.', 'Void tags (`<img>`, `<input>`) must never have closing `</input>` tags.'],
          commonMistakes: ['Writing `<input disabled="false">` thinking it unlocks the input (`disabled` stays active!).', 'Wrapping `<div>` cards inside `<p>` tags, breaking React hydration cleanly!'],
          terminology: [{ term: 'Void Element', definition: 'HTML element with no end tag and no children (`meta`, `img`, `input`, `br`, `hr`).' }],
          code: '<div style="padding:16px;font-family:system-ui;display:flex;flex-direction:column;gap:10px;">\n  <p style="margin:0;color:#0f172a;font-size:14px;">Valid phrasing inline: <strong>Bold</strong> and <code>code</code>.</p>\n  <hr style="border:0;border-top:1px solid #cbd5e1;width:100%;" />\n  <button type="button" disabled style="padding:8px 12px;border-radius:8px;border:1px solid #cbd5e1;background:#e2e8f0;color:#64748b;">Disabled Button</button>\n</div>',
          expectedOutput: 'Valid nesting and disabled boolean button rendered',
          lineByLine: [
            { line: '<hr ... />', explanation: 'Void separator with no closing tag.' },
            { line: '<button type="button" disabled>', explanation: 'Boolean `disabled` blocks focus/click whenever attribute name is present.' }
          ],
          exercise: {
            title: 'Boolean Attribute & Phrasing Check',
            question: 'Create a `<p>` containing `<strong>Live</strong>` and `<input type="email" required placeholder="you@dev.io">` cleanly without invalid block nesting.',
            requirements: ['Use <p>, <strong>, and void <input required>'],
            starterCode: '<div style="padding:16px;">\n  <!-- Add p + required email input -->\n</div>',
            hint: '<div style="padding:16px;"><p><strong>Live</strong> Email</p><input type="email" required placeholder="you@dev.io" /></div>',
            testCases: [{ input: '(none)', expectedOutput: 'Required input rendered' }],
            solutionCode: '<div style="padding:16px;"><p><strong>Live</strong> Email</p><input type="email" required placeholder="you@dev.io" /></div>',
            solutionExplanation: 'Uses phrasing `<strong>` inside `<p>` and sibling void `<input>` with boolean `required`.'
          },
          mcqs: [
            { q: 'What happens in HTML if you write `<button disabled="false">Submit</button>`?', opts: ['Button stays clickable', 'Button IS DISABLED because boolean attribute presence—regardless of value—means true!', 'Syntax error', 'Renders text'], ans: 1, exp: 'Omit `disabled` altogether when false.' },
            { q: 'What happens when browsers parse `<p>Hello <div>World</div></p>`?', opts: ['Div sits inside p', 'Parser auto-closes `<p>` immediately before `<div>`, leaving an orphan empty `</p>`!', 'Throws error', 'Skips Hello'], ans: 1, exp: '`<p>` only holds phrasing content (`span`, `strong`, `a`).' },
            { q: 'Which of these is a void element that must NOT contain child HTML?', opts: ['`<button>`', '`<img>` (`input`, `br`, `hr`, `meta`)', '`<a>`', '`<ul>`'], ans: 1, exp: 'Void elements have no inner DOM slot.' },
            { q: 'Why NEVER nest a `<button>` inside an `<a href="...">` tag?', opts: ['Slows CSS', 'Nested interactive elements violate HTML specs, break React/accessibility trees, and cause unpredictable clicks!', 'Ignores href', 'No font'], ans: 1, exp: 'Keep one interactive control per target element.' },
            { q: 'What default `type` does `<button>Save</button>` take inside a `<form>` if omitted?!', opts: ['`"button"`', '`"submit"`—clicking it unexpectedly submits and reloads the form!', '`"reset"`', 'None'], ans: 1, exp: 'Always write `type="button"` for non-submit action buttons inside forms!' }
          ]
        },
        {
          id: 'html-headings-outline',
          title: 'Heading Hierarchy (h1–h6), Typography & Text Semantics',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          subtopics: ['Sequential h1 -> h2 -> h3 outline', 'Never choose heading levels by font size', '<strong> vs <b>, <em> vs <i>', '<time datetime="..."> machine dates'],
          shortSummary: 'Keep headings sequential (`h1` -> `h2` -> `h3`) for screen reader rotor navigation and pair CSS sizes independently from semantic level.',
          whyImportant: 'Over 60% of screen reader users navigate long pages by jumping between headings; skipping `h1 -> h4` breaks mental outline structure.',
          realWorldUse: 'Documentation portals, SaaS settings pages, and news/blog typography.',
          explanation: [
            'Choose heading tags strictly by **document hierarchy** (`h1` page title -> `h2` major section -> `h3` subsection), NEVER skipping levels just because `h4` looks smaller (style heading font size with CSS classes cleanly!).',
            'Use `<strong>` for semantic urgency, `<em>` for stress emphasis, `<code>`/`<pre>` for code, and `<time datetime="2026-05-01">` for machine-readable dates.'
          ],
          howItWorks: 'Assistive tech exposes headings (`H` shortcut in NVDA/VoiceOver) as a navigable tree.',
          syntax: '<h1>Dashboard</h1>\n<h2>Metrics</h2>\n<time datetime="2026-05-01">May 1, 2026</time>',
          keyRules: ['Never skip heading levels (`h1 -> h2 -> h3`, never `h1 -> h4`).', 'Keep one clear top `<h1>` describing the view.', 'Use `<time datetime="ISO-8601">` for dates crawlers can parse unambiguously.'],
          commonMistakes: ['Using `<h3>` instead of `<h2>` solely because `<h2>` looked too large.', 'Using fake `<div>` bold paragraphs instead of real `<h2>` landmarks.'],
          terminology: [{ term: 'Heading Outline', definition: 'Logical hierarchy `h1..h6` exposed to browsers and screen readers for fast section jumping.' }],
          code: '<article style="padding:16px;font-family:system-ui;">\n  <h1 style="margin:0 0 4px;font-size:18px;">Release Notes</h1>\n  <p style="margin:0 0 12px;font-size:12px;color:#64748b;">Published <time datetime="2026-05-01">May 1, 2026</time></p>\n  <h2 style="margin:0 0 6px;font-size:15px;color:#0284c7;">Highlights</h2>\n  <p style="margin:0;font-size:13px;">Added <strong>zero-copy</strong> parser with <em>strict</em> heading order.</p>\n</article>',
          expectedOutput: 'Sequential heading outline rendered',
          lineByLine: [
            { line: '<h1>...</h1> ... <h2>...</h2>', explanation: 'Sequential nesting preserves navigable hierarchy.' },
            { line: '<time datetime="2026-05-01">', explanation: 'Separates human-friendly date text from ISO attribute.' }
          ],
          exercise: {
            title: 'Sequential Documentation Outline',
            question: 'Build an `<article>` with sequential `<h1>API Guide</h1>`, `<h2>Auth</h2>`, and a `<time datetime="2026-06-01">June 1</time>`.',
            requirements: ['Use h1 -> h2 sequential order and <time datetime>'],
            starterCode: '<article style="padding:16px;">\n  <!-- Add h1, time, h2 -->\n</article>',
            hint: '<article style="padding:16px;"><h1>API Guide</h1><time datetime="2026-06-01">June 1</time><h2>Auth</h2></article>',
            testCases: [{ input: '(none)', expectedOutput: 'API Guide outline rendered' }],
            solutionCode: '<article style="padding:16px;">\n  <h1>API Guide</h1>\n  <time datetime="2026-06-01">June 1</time>\n  <h2>Auth</h2>\n</article>',
            solutionExplanation: 'Valid `h1` -> `h2` outline paired with ISO `datetime`.'
          },
          mcqs: [
            { q: 'Why shouldn’t you jump directly from `<h1>` to `<h4>` inside a card title?', opts: ['CSS breaks', 'Breaks screen-reader heading hierarchy (`h1 -> h2 -> h3`); adjust visual font size using CSS instead', 'Search penalty ban', 'Invalid JS'], ans: 1, exp: 'HTML level expresses structure, CSS controls pixels.' },
            { q: 'Which element conveys machine-readable timestamps alongside human text cleanly?', opts: ['`<date>`', '`<time datetime="2026-05-01">`', '`<span>`', '`<meta>`'], ans: 1, exp: '`datetime` stores ISO-8601 unambiguously.' },
            { q: 'Semantic difference between `<em>` and `<i>` in modern HTML5?', opts: ['Identical', '`<em>` adds spoken/semantic stress emphasis; `<i>` denotes alternate voice/idiom/technical term without stress', '`<i>` is deprecated', 'CSS only'], ans: 1, exp: 'Screen readers inflect `<em>` cleanly.' },
            { q: 'What attribute distinguishes `<strong>` vs `<b>`?', opts: ['Color', '`<strong>` denotes importance/urgency semantically; `<b>` draws visual attention only', 'Size', 'None'], ans: 1, exp: 'Prefer `<strong>` for real emphasis.' },
            { q: 'Can you use `<h1>` with CSS `font-size: 14px`?', opts: ['No, minimum 24px', 'Yes! HTML heading rank and CSS font size are completely independent', 'Only inside header', 'Breaks DOCTYPE'], ans: 1, exp: 'Always size visually via CSS while keeping heading levels logical.' }
          ]
        },
        {
          id: 'html-links-navigation',
          title: 'Anchor Links (`<a>`), Downloads, Tabs (`rel="noopener"`) & `<nav>`',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          subtopics: ['<a> navigation vs <button> actions', 'target="_blank" security (noopener/noreferrer)', 'mailto:, tel:, and download attributes', 'Skip-to-content links & aria-current="page"'],
          shortSummary: 'Use `<a href>` exclusively for URL navigation (never fake JS `div`s!), secure new-tab links with `rel="noopener noreferrer"`, and highlight active links with `aria-current="page"`.',
          whyImportant: 'Links let users middle-click, right-click copy URLs, and drag bookmarks—div click handlers silently destroy standard browser UX!',
          realWorldUse: 'Accessible navbars, skip links, downloadable invoice PDFs (`download`), and external OAuth/docs links.',
          explanation: [
            '**Links go places (`<a href="...">`); Buttons do actions (`<button type="button">`)**: never omit `href` on clickable `<a>` or attach `onClick` redirects to `<div>`!',
            'For `target="_blank"`, modern browsers imply `noopener`, while explicit `rel="noopener noreferrer"` protects older engines and hides referrer URLs when desired. Mark the current route link cleanly with `aria-current="page"`.'
          ],
          howItWorks: 'Omitting `href` removes `<a>` from keyboard `Tab` order automatically.',
          syntax: '<nav aria-label="Main">\n  <a href="/docs" aria-current="page">Docs</a>\n  <a href="https://example.com" target="_blank" rel="noopener noreferrer">External</a>\n</nav>',
          keyRules: ['Use `<a href="...">` for navigation, `<button>` for in-page actions.', 'Include `rel="noopener noreferrer"` on external `target="_blank"` links.', 'Mark active nav item with `aria-current="page"`, not just color!'],
          commonMistakes: ['Writing `<a onclick="openModal()">Edit</a>` without `href` (unreachable by Tab key!).', 'Saying `"Click here"` link text—write descriptive text like `"Read pricing guide"` for screen reader link lists.'],
          terminology: [{ term: 'aria-current="page"', definition: 'Screen-reader attribute announcing which nav link represents the active page.' }],
          code: '<nav aria-label="Primary" style="padding:14px;display:flex;gap:12px;background:#f8fafc;border-bottom:1px solid #e2e8f0;font-family:system-ui;font-size:13px;">\n  <a href="#home" aria-current="page" style="color:#0284c7;font-weight:700;text-decoration:none;">Home</a>\n  <a href="#docs" style="color:#475569;text-decoration:none;">Docs</a>\n  <a href="mailto:hi@codepulse.dev" style="color:#475569;text-decoration:none;">Email</a>\n</nav>',
          expectedOutput: 'Accessible navigation bar rendered',
          lineByLine: [
            { line: 'aria-label="Primary"', explanation: 'Distinguishes primary header `<nav>` from footer `<nav>` in screen reader landmark lists.' },
            { line: 'aria-current="page"', explanation: 'Communicates current route semantically alongside bold blue style.' }
          ],
          exercise: {
            title: 'Accessible External & Active Navigation',
            question: 'Create a `<nav aria-label="Docs">` containing `<a href="/start" aria-current="page">Start</a>` and an external link `<a href="https://mdn.io" target="_blank" rel="noopener noreferrer">MDN</a>`.',
            requirements: ['Include aria-current="page" and rel="noopener noreferrer"'],
            starterCode: '<nav aria-label="Docs" style="padding:14px;display:flex;gap:12px;">\n  <!-- Add links -->\n</nav>',
            hint: '<nav aria-label="Docs"><a href="/start" aria-current="page">Start</a><a href="https://mdn.io" target="_blank" rel="noopener noreferrer">MDN</a></nav>',
            testCases: [{ input: '(none)', expectedOutput: 'Nav links rendered' }],
            solutionCode: '<nav aria-label="Docs" style="padding:14px;display:flex;gap:12px;">\n  <a href="/start" aria-current="page">Start</a>\n  <a href="https://mdn.io" target="_blank" rel="noopener noreferrer">MDN</a>\n</nav>',
            solutionExplanation: 'Combines active route semantics and hardened new-tab external linking.'
          },
          mcqs: [
            { q: 'What happens if you create `<a onclick="save()">Save</a>` without an `href` attribute?', opts: ['Submits form', 'Browser removes it from Tab keyboard focus and stops treating it as a link—use `<button type="button">` instead!', 'Works identically', 'Throws error'], ans: 1, exp: 'An `<a>` without `href` is a placeholder, not an interactive link.' },
            { q: 'Why avoid link text like `"Click here"` or `"Read more"` alone?', opts: ['Bad CSS', 'Screen-reader users pull up a list of all links out of context—descriptive labels like `"Download Q1 report"` stay understandable!', 'Longer DOM', 'Slows SEO only'], ans: 1, exp: 'Link text should make sense standing alone.' },
            { q: 'What does `aria-current="page"` tell assistive technology inside a `<nav>`?', opts: ['External tab', 'Indicates this specific nav link corresponds to the active page', 'Hidden link', 'Required field'], ans: 1, exp: 'Visual blue underline alone isn’t announced to blind users.' },
            { q: 'Which attribute prompts browsers to save a same-origin file instead of navigating to it?', opts: ['`save`', '`download="invoice.pdf"`', '`target="_save"`', '`rel="file"`'], ans: 1, exp: '`download` hints file download with optional suggested filename.' },
            { q: 'When should `<button>` be chosen instead of `<a href>`?', opts: ['Navigating to `/about`', 'Triggering UI actions like opening a modal, toggling a filter, or submitting state without changing URL', 'Linking to PDF', 'External site'], ans: 1, exp: 'Rule of thumb: links navigate, buttons perform actions.' }
          ]
        },
        {
          id: 'html-images-media-perf',
          title: 'Images (`<img>`), Responsive `srcset`, `alt` & Core Web Vitals CLS',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Informative vs empty alt="" decorative rule', 'Explicit width & height eliminating CLS jump', '<picture> & <img srcset sizes> art direction', 'loading="lazy" (never on above-the-fold LCP hero!)'],
          shortSummary: 'Eliminate jarring mobile layout shifts (`CLS = 0`) by always declaring `width`/`height` on `<img>`, use accurate `alt` text (`alt=""` for decorative), and reserve `loading="lazy"` strictly for below-the-fold images.',
          whyImportant: 'Putting `loading="lazy"` on the hero LCP image delays page render badly, while missing `width`/`height` causes mobile buttons to jump down right as users tap!',
          realWorldUse: 'E-commerce product grids, responsive hero images, and Lighthouse CLS/LCP optimization.',
          explanation: [
            'Always include `width` and `height` HTML attributes on `<img>` paired with `max-width: 100%; height: auto;` in CSS so browsers reserve the exact aspect-ratio box *before* image bytes finish downloading!',
            'Use empty `alt=""` on purely decorative icons so screen readers skip reading noisy filenames like `"chevron-right-icon.svg"`—NEVER omit `alt` completely!'
          ],
          howItWorks: 'Browsers compute intrinsic aspect ratio directly from `width / height` attributes during initial paint.',
          syntax: '<img src="hero.webp" alt="CodePulse Workspace" width="320" height="180" style="max-width:100%;height:auto;" />',
          keyRules: ['ALWAYS include `alt` (`alt=""` when purely decorative; omit `alt` NEVER!).', 'Set `width` and `height` attributes to eliminate Cumulative Layout Shift (CLS).', 'Keep `loading="eager"` (`fetchpriority="high"`) on top hero LCP image; use `loading="lazy"` below the fold.'],
          commonMistakes: ['Writing `alt="image of logo"` (skip `"image of"`—screen readers already announce "graphic/image"!).', 'Setting `loading="lazy"` on the main hero image, hurting LCP scores!'],
          terminology: [{ term: 'CLS (Cumulative Layout Shift)', definition: 'Core Web Vital measuring unexpected visual jumps caused by unsized images or late banners.' }],
          code: '<figure style="margin:0;padding:16px;font-family:system-ui;">\n  <div style="width:100%;aspect-ratio:16/9;background:linear-gradient(135deg,#0284c7,#38bdf8);border-radius:12px;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;">16:9 Reserved Hero Box (CLS 0)</div>\n  <figcaption style="font-size:12px;color:#475569;margin-top:6px;">Explicit box dimensions prevent mobile layout shift.</figcaption>\n</figure>',
          expectedOutput: 'Responsive figure with 0 CLS box rendered',
          lineByLine: [
            { line: '<figure> ... <figcaption>', explanation: 'Groups visual media semantically with its explanatory caption.' }
          ],
          exercise: {
            title: 'Semantic `<figure>` Caption Block',
            question: 'Wrap a preview block or `<img>` inside `<figure>` with `<figcaption>Architecture Diagram</figcaption>` cleanly.',
            requirements: ['Use <figure> and <figcaption>'],
            starterCode: '<div style="padding:16px;">\n  <!-- Add figure + figcaption -->\n</div>',
            hint: '<figure><figcaption>Architecture Diagram</figcaption></figure>',
            testCases: [{ input: '(none)', expectedOutput: 'Figure rendered' }],
            solutionCode: '<figure style="padding:16px;margin:0;"><div style="height:80px;background:#e0f2fe;border-radius:10px;"></div><figcaption>Architecture Diagram</figcaption></figure>',
            solutionExplanation: 'Semantically associates caption text directly with visual content.'
          },
          mcqs: [
            { q: 'What should `alt` be set to on a purely decorative background flourish SVG/image?', opts: ['Omit `alt` completely', '`alt=""` (empty string tells screen readers to skip it cleanly)', '`alt="decorative"`', '`alt="image"`'], ans: 1, exp: 'Omitting `alt` altogether makes screen readers read the raw URL filename!' },
            { q: 'Why NEVER put `loading="lazy"` on the main above-the-fold hero banner image?', opts: ['Breaks CSS', 'Defers fetching the hero until layout settles, severely degrading Largest Contentful Paint (LCP)!', 'Disables srcset', 'Crashes Safari'], ans: 1, exp: 'Above-the-fold hero images need eager fetch + `fetchpriority="high"`.' },
            { q: 'How do HTML `width` and `height` attributes eliminate layout jump alongside responsive `max-width: 100%; height: auto;`?', opts: ['Crops image', 'Modern browsers calculate intrinsic `aspect-ratio` automatically before image download finishes', 'Compresses PNG', 'Locks fixed px'], ans: 1, exp: 'Reserves exact layout geometry immediately.' },
            { q: 'When should `<picture><source media="..." srcset="..."></picture>` replace bare `<img srcset>`?', opts: ['Always', 'When doing art-direction cropping (wide landscape desktop vs square crop on mobile!) or format fallbacks (`avif`/`webp`)', 'Single static icon', 'Fonts only'], ans: 1, exp: '`<picture>` handles art direction and format MIME negotiation.' },
            { q: 'Why omit `"picture of"` inside `alt` descriptions?', opts: ['SEO rule only', 'Screen readers automatically announce "graphic/image", making `"Image of..."` redundant noise', 'Saves bytes', 'Invalid attr'], ans: 1, exp: 'Describe the information/purpose directly (`"Quarterly revenue chart rising 18%"`).' }
          ]
        },
        {
          id: 'html-lists-data-structures',
          title: 'Ordered (`<ol>`), Unordered (`<ul>`) & Description Lists (`<dl>`)',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 4,
          subtopics: ['<ul> vs <ol> (start/reversed)', '<dl>, <dt>, <dd> key-value metadata', 'Proper nested <li> sublists', 'Why navbars use <ul> or links cleanly'],
          shortSummary: 'Model step sequences with `<ol>`, grouped menus/items with `<ul>`, and key-value glossaries or spec sheets cleanly with `<dl>/<dt>/<dd>`.',
          whyImportant: 'Screen readers announce item counts ("List, 4 items — 1 of 4") automatically on `<ul>`/`<ol>`, helping mobile users gauge list length immediately.',
          realWorldUse: 'Breadcrumbs, checkout steps (`<ol>`), spec tables/metadata pairs (`<dl>`), and feature bullets.',
          explanation: [
            '**`<ol>`** communicates meaningful order (steps, rankings; supports `start="3"` and `reversed`), **`<ul>`** communicates unordered groupings, and **`<dl>`** pairs `<dt>` terms cleanly with `<dd>` descriptions.',
            'Remember: ONLY `<li>` (or `<div>` wrapping `<dt>/<dd>` pairs inside `<dl>`) are valid direct children of `<ul>`/`<ol>`—nested sublists MUST sit inside a parent `<li>`, never directly inside `<ul>`!'
          ],
          howItWorks: 'Lists expose `list` / `listitem` accessibility roles automatically with item index metadata.',
          syntax: '<dl>\n  <dt>Status</dt><dd>Healthy</dd>\n</dl>',
          keyRules: ['Nest sub-`<ul>` inside a parent `<li>...<ul>...</ul></li>`, never directly inside `<ul>`.', 'Use `<dl>`/`<dt>`/`<dd>` for metadata key-value lists (order summary, user specs).', 'Use `list-style: none` in CSS carefully (Note: Safari removes VoiceOver list role when `list-style: none` unless checked or keeping semantic context).'],
          commonMistakes: ['Putting `<ul>` as a direct sibling of `<li>` instead of inside an `<li>`.', 'Using `<ul>` for sequential 1-2-3 steps where `<ol>` expresses sequence cleanly.'],
          terminology: [{ term: 'Description List (`<dl>`)', definition: 'Semantic pairing of `<dt>` terms and `<dd>` definitions/values.' }],
          code: '<div style="padding:16px;font-family:system-ui;font-size:13px;">\n  <h3 style="margin:0 0 8px;font-size:14px;">Deploy Checklist</h3>\n  <ol style="margin:0 0 12px;padding-left:18px;color:#0f172a;">\n    <li>Run tests</li>\n    <li>Build static bundle</li>\n  </ol>\n  <dl style="margin:0;display:grid;grid-template-columns:80px 1fr;gap:4px;">\n    <dt style="font-weight:700;color:#475569;">Region</dt><dd style="margin:0;color:#0284c7;">us-east-1</dd>\n  </dl>\n</div>',
          expectedOutput: 'Ordered list and definition list rendered',
          lineByLine: [
            { line: '<ol><li>...</li></ol>', explanation: 'Renders sequential deployment checklist.' },
            { line: '<dl><dt>Region</dt><dd>us-east-1</dd></dl>', explanation: 'Key-value metadata rendered cleanly via CSS Grid.' }
          ],
          exercise: {
            title: 'Key-Value Description List',
            question: 'Create a `<dl>` displaying two pairs: `<dt>Plan</dt><dd>Pro</dd>` and `<dt>Seats</dt><dd>5</dd>`.',
            requirements: ['Use <dl>, <dt>, and <dd> tags cleanly'],
            starterCode: '<dl style="padding:16px;">\n  <!-- Add dt/dd pairs -->\n</dl>',
            hint: '<dl style="padding:16px;"><dt>Plan</dt><dd>Pro</dd><dt>Seats</dt><dd>5</dd></dl>',
            testCases: [{ input: '(none)', expectedOutput: 'Description list rendered' }],
            solutionCode: '<dl style="padding:16px;"><dt>Plan</dt><dd>Pro</dd><dt>Seats</dt><dd>5</dd></dl>',
            solutionExplanation: 'Semantic key-value pairing via HTML description list.'
          },
          mcqs: [
            { q: 'Where must a nested sub-list `<ul>` be placed inside a parent `<ul>`?', opts: ['Anywhere directly inside parent `<ul>`', 'Inside an owning `<li>` element (`<li>Docs<ul><li>Intro</li></ul></li>`)', 'Inside `<span>`', 'Outside `<ul>`'], ans: 1, exp: 'Only `<li>` (and script/template) may be direct children of `<ul>`/`<ol>`.' },
            { q: 'Which HTML list best represents metadata pairs like `Author: Ada` / `License: MIT`?', opts: ['`<ul>`', '`<ol>`', '`<dl>` (`<dt>` + `<dd>`)', '`<table>` always'], ans: 2, exp: '`<dl>` models term/value pairs natively.' },
            { q: 'What boolean attribute counts an `<ol>` down (`3, 2, 1`)?', opts: ['`desc`', '`reversed`', '`order="-1"`', '`invert`'], ans: 1, exp: '`<ol reversed>` reverses item numbering automatically.' },
            { q: 'What Safari VoiceOver quirk happens when setting `list-style: none` on `<ul>`?', opts: ['Deletes `<li>`', 'Safari stops exposing `role="list"` unless `role="list"` is explicitly kept (though plain `nav` links without bullets work fine too)', 'Forces Flexbox', 'Hides bullets only in Chrome'], ans: 1, exp: 'Helpful accessibility awareness when styling menus.' },
            { q: 'When choose `<ol>` over `<ul>`?', opts: ['Bullet lists', 'Whenever item order/ranking changes meaning (breadcrumbs, recipes, steps)', 'Navigation logos', 'Footer links'], ans: 1, exp: 'Order carries semantic meaning in `<ol>`.' }
          ]
        }
      ]
    },
    {
      id: 'html-m2-forms-semantic-tables',
      title: 'Module 2: Semantic Landmarks, Tables & Interactive Forms',
      description: 'Page landmarks, accessible data tables, forms/input types, native validation attributes, and buttons.',
      topics: [
        {
          id: 'html-semantic-table',
          title: 'Semantic Tables (`<thead>`/`<tbody>`/`<th scope>`) & Captions',
          chapterTitle: 'Chapter 2: Landmarks, Tables & Forms',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['<caption> table title for screen readers', '<thead>, <tbody>, <tfoot> separation', '<th scope="col"> & <th scope="row">', 'Zero layout tables (CSS Grid instead)'],
          shortSummary: 'Build screen-reader-navigable tables using `<caption>`, `<thead>`/`<tbody>`, and `<th scope="col" | "row">`, wrapping mobile tables in `overflow-x: auto`.',
          whyImportant: 'Without `<th scope>`, blind users reading row 4 hear bare numbers ("24ms") with no idea which column header or service row owns that cell!',
          realWorldUse: 'Pricing comparison matrices, billing ledgers, and analytics latency reports.',
          explanation: [
            'Separate column headers cleanly in `<thead>`, rows in `<tbody>`, totals in `<tfoot>`, and identify header cells with `<th scope="col">` or `<th scope="row">`. Include `<caption>` (even visually hidden if needed) so assistive tools name the table.',
            'On narrow 375px phones, wrap wide `<table>`s in `<div style="overflow-x:auto" tabindex="0">` so users scroll tables cleanly without breaking viewport width.'
          ],
          howItWorks: 'Screen readers announce column + row headers automatically as users step across cells (`Ctrl+Alt+Arrows`).',
          syntax: '<table><caption>Latencies</caption><thead><tr><th scope="col">Service</th></tr></thead><tbody>...</tbody></table>',
          keyRules: ['Always use `<th scope="col">` / `<th scope="row">` instead of bold `<td><b>` cells!', 'Use `<table>` ONLY for tabular data—never page layout (use CSS Grid/Flexbox).', 'Place `<caption>` as the first child of `<table>`.'],
          commonMistakes: ['Putting `<tr>` headers inside `<tbody>` using `<td>` instead of `<thead>` + `<th scope="col">`.', 'Building responsive tables that overflow `375px` mobile screens horizontally without an `overflow-x: auto` wrapper.'],
          terminology: [{ term: 'scope attribute', definition: 'Marks whether a `<th>` cell headers a `"col"`umn or `"row"`.' }],
          code: '<main style="padding:16px;font-family:system-ui;">\n  <table style="width:100%;border-collapse:collapse;font-size:12px;">\n    <caption style="text-align:left;font-weight:700;margin-bottom:8px;color:#0f172a;">API Latency Report</caption>\n    <thead>\n      <tr style="background:#e0f2fe;color:#0369a1;">\n        <th scope="col" style="padding:8px;text-align:left;">Service</th>\n        <th scope="col" style="padding:8px;text-align:left;">p95</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr style="border-bottom:1px solid #e2e8f0;"><th scope="row" style="padding:8px;text-align:left;font-weight:600;">Auth</th><td style="padding:8px;">18ms</td></tr>\n      <tr><th scope="row" style="padding:8px;text-align:left;font-weight:600;">Billing</th><td style="padding:8px;">24ms</td></tr>\n    </tbody>\n  </table>\n</main>',
          expectedOutput: 'Accessible HTML5 table rendered in Mobile Screen',
          lineByLine: [
            { line: '<caption>API Latency Report</caption>', explanation: 'Accessible title read upon entering the table.' },
            { line: '<th scope="col">Service</th> / <th scope="row">Auth</th>', explanation: 'Binds both column and row axes explicitly.' }
          ],
          exercise: {
            title: 'Accessible 2x2 Pricing Table',
            question: 'Create a `<table>` with `<caption>Plans</caption>`, `<thead>` headers (`Tier`, `Price` with `scope="col"`), and 1 row in `<tbody>` (`Pro`, `$12`).',
            requirements: ['Use caption, thead, tbody, and th scope="col"'],
            starterCode: '<table style="width:100%;border-collapse:collapse;">\n  <!-- Add caption, thead, tbody -->\n</table>',
            hint: '<table><caption>Plans</caption><thead><tr><th scope="col">Tier</th><th scope="col">Price</th></tr></thead><tbody><tr><td>Pro</td><td>$12</td></tr></tbody></table>',
            testCases: [{ input: '(none)', expectedOutput: 'Pricing table rendered' }],
            solutionCode: '<table style="width:100%;border-collapse:collapse;"><caption>Plans</caption><thead><tr><th scope="col">Tier</th><th scope="col">Price</th></tr></thead><tbody><tr><td>Pro</td><td>$12</td></tr></tbody></table>',
            solutionExplanation: 'Clean accessible data table structure.'
          },
          mcqs: [
            { q: 'Which element should sit FIRST inside `<table>` to give it an accessible name?', opts: ['`<thead>`', '`<caption>`', '`<h1>` inside `<tr>`', '`title` attr'], ans: 1, exp: '`<caption>` labels the entire table cleanly.' },
            { q: 'Why mark header cells with `<th scope="col">` instead of `<td class="bold">`?', opts: ['Shorter', 'Associates every cell underneath directly with its column header for screen readers', 'Faster paint', 'Adds borders'], ans: 1, exp: '`scope` gives assistive tools exact row/column coordinates.' },
            { q: 'How do you keep a 6-column table from breaking mobile `375px` horizontal scroll?', opts: ['Shrink font to 6px', 'Wrap `<table>` inside a container with `overflow-x: auto`', 'Hide 4 columns via JS', 'Switch to `<div>`'], ans: 1, exp: 'Contained horizontal scroll isolates overflow cleanly inside the table wrapper.' },
            { q: 'What attribute spans one table cell horizontally across two columns?', opts: ['`span="2"`', '`colspan="2"` (`rowspan` spans rows)', '`width="2"`', '`merge="2"`'], ans: 1, exp: '`colspan` merges horizontal columns cleanly.' },
            { q: 'When should `<table>` NOT be used?', opts: ['Financial ledgers', 'Multi-column card layouts or page chrome (use CSS Grid/Flexbox!)', 'Schedules', 'Comparison matrices'], ans: 1, exp: 'Tables are strictly for 2D relational data.' }
          ]
        },
        {
          id: 'html-landmarks-layout',
          title: 'Semantic Landmarks (`header`, `nav`, `main`, `article`, `aside`, `footer`)',
          chapterTitle: 'Chapter 2: Landmarks, Tables & Forms',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          subtopics: ['header/nav/main/aside/footer landmarks', 'article (self-contained) vs section (thematic)', 'Multiple <nav> labels with aria-label', 'Replacing div soup cleanly'],
          shortSummary: 'Structure pages with standard HTML5 landmarks (`header`, `nav`, `main`, `aside`, `footer`) and choose `<article>` vs `<section>` accurately.',
          whyImportant: 'Landmarks let assistive software jump straight to Navigation, Main, Search, or Footer instead of tabbing through 40 header links.',
          realWorldUse: 'Blog posts (`<article>`), docs sidebars (`<aside>`), and multi-nav site layouts.',
          explanation: [
            '**<article>** holds standalone syndicatable content (blog post, product card, forum comment) that makes sense outside the page; **<section>** groups thematic subsections (ideally carrying a heading `h2..h6`).',
            'When a page has 2 `<nav>` elements (header + footer), label each uniquely (`aria-label="Primary"`, `aria-label="Footer"`).'
          ],
          howItWorks: 'Landmark elements automatically populate screen-reader Rotor / Landmark menus.',
          syntax: '<header><nav aria-label="Main">...</nav></header>\n<main><article>...</article></main>\n<footer>...</footer>',
          keyRules: ['Keep one visible `<main>` per document.', 'Give every `<section>` a descriptive heading (`<h2>`–`<h6>`) or use plain `<div>` for pure styling wrappers!', 'Label multiple `<nav>` landmarks distinctly with `aria-label`.'],
          commonMistakes: ['Replacing EVERY styling wrapper `<div>` blindly with `<section>` ("sectionitus") without headings!', 'Nesting `<main>` inside `<article>`.'],
          terminology: [{ term: '<article>', definition: 'Self-contained composition distributable independently (post, widget, comment).' }],
          code: '<div style="font-family:system-ui;padding:12px;">\n  <header style="padding:10px;background:#0284c7;color:#fff;border-radius:10px 10px 0 0;font-weight:700;">Header Banner</header>\n  <main style="padding:12px;background:#fff;border:1px solid #e2e8f0;">\n    <article><h2 style="margin:0 0 4px;font-size:15px;">Daily Tip</h2><p style="margin:0;font-size:13px;color:#475569;">Semantic tags beat div soup.</p></article>\n  </main>\n  <footer style="padding:8px 12px;background:#f1f5f9;font-size:11px;color:#64748b;border-radius:0 0 10px 10px;">Footer Metadata</footer>\n</div>',
          expectedOutput: 'Landmark page structure rendered',
          lineByLine: [
            { line: '<header> / <main> / <footer>', explanation: 'Separates chrome banner, unique core body, and footer info cleanly.' }
          ],
          exercise: {
            title: 'Full Semantic Page Shell',
            question: 'Construct a layout with `<header>Brand</header>`, `<main><h1>Feed</h1></main>`, and `<footer>Copyright</footer>`.',
            requirements: ['Use <header>, <main>, <h1>, and <footer>'],
            starterCode: '<div>\n  <!-- Add header, main, footer -->\n</div>',
            hint: '<header>Brand</header><main><h1>Feed</h1></main><footer>Copyright</footer>',
            testCases: [{ input: '(none)', expectedOutput: 'Semantic page shell rendered' }],
            solutionCode: '<header style="padding:10px;background:#f0f9ff;">Brand</header><main style="padding:10px;"><h1>Feed</h1></main><footer style="padding:10px;">Copyright</footer>',
            solutionExplanation: 'Standard top-level HTML5 landmark skeleton.'
          },
          mcqs: [
            { q: 'When should you use `<div>` instead of `<section>`?', opts: ['Never in HTML5', 'Whenever wrapping elements strictly for CSS spacing/flexbox layout with no thematic heading!', 'For page footers', 'For blog posts'], ans: 1, exp: '`<div>` remains the right choice for pure styling hooks.' },
            { q: 'What distinguishes `<article>` from `<section>`?', opts: ['Border style', '`<article>` is independently self-contained (feeds/cards/posts); `<section>` groups thematic parts of a document', 'JS event support', 'Mobile only'], ans: 1, exp: 'Ask: would this block make sense cleanly inside an RSS reader?' },
            { q: 'If a layout includes BOTH a top bar `<nav>` and a sidebar `<nav>`, how should you distinguish them for screen readers?', opts: ['Different classes', 'Add unique `aria-label="Primary"` and `aria-label="Sidebar"` attributes', 'Use `<div>` on one', 'Wrap in footer'], ans: 1, exp: '`aria-label` names duplicate landmark roles clearly.' },
            { q: 'Which landmark wraps tangential side content like related articles or callouts?', opts: ['`<main>`', '`<aside>`', '`<header>`', '`<footer>`'], ans: 1, exp: '`<aside>` marks complementary content.' },
            { q: 'How many visible `<main>` landmarks should a normal page contain?', opts: ['One per card', 'Strictly ONE active visible `<main>` per document', 'One per module', 'Unlimited'], ans: 1, exp: 'Multiple visible `<main>` tags confuse "skip to main" navigation.' }
          ]
        },
        {
          id: 'html-form-card',
          title: 'HTML5 Forms, Input Types, Labels, Fieldsets & Autocomplete',
          chapterTitle: 'Chapter 2: Landmarks, Tables & Forms',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['<label for="..."> binding & click target expansion', 'Mobile keyboards: email, tel, number, url, search', '<fieldset> + <legend> for radio/checkbox groups', 'autocomplete="email" & password manager compatibility'],
          shortSummary: 'Wire accessible forms with explicit `<label for>`, mobile-friendly input types (`email`, `tel`, `inputmode`), `<fieldset>/<legend>`, and standard `autocomplete` tokens.',
          whyImportant: 'Placeholder text vanishes the instant a user types and cannot substitute for `<label>`—while proper `type`/`inputmode` triggers numeric or `@` keyboards on phones!',
          realWorldUse: 'Mobile checkout, login forms, 2FA OTP fields (`autocomplete="one-time-code"`), and filters.',
          explanation: [
            'Every input MUST have an associated `<label for="id">` (NEVER placeholder-only!)—clicking the label focuses the input too, expanding small radio/checkbox touch targets!',
            'Trigger the numeric mobile keypad cleanly on card/ZIP codes using `inputmode="numeric" pattern="[0-9]*"` instead of `type="number"` (because `type="number"` strips leading zeros like `02139` and shows unwanted spinner arrows!).'
          ],
          howItWorks: 'Form submission serializes named (`name="..."`) controls automatically into URL query (`GET`) or request body (`POST`).',
          syntax: '<label for="otp">Code</label>\n<input id="otp" name="otp" inputmode="numeric" autocomplete="one-time-code" required />',
          keyRules: ['Bind every form control to a visible `<label for="...">`.', 'Use `type="text" inputmode="numeric"` for ZIP/OTP/credit cards rather than `type="number"`!', 'Group radio/checkbox sets cleanly with `<fieldset>` and `<legend>`.'],
          commonMistakes: ['Omitting `name="..."` on inputs (submits zero values!).', 'Using placeholder text instead of visible `<label>`.', 'Putting `type="number"` on phone numbers/ZIP codes (strips leading zero `0`!).'],
          terminology: [{ term: 'inputmode', definition: 'Hints mobile virtual keyboards (`numeric`, `decimal`, `email`) without enforcing number-spinner parsing.' }],
          code: '<form style="padding:16px;font-family:system-ui;display:flex;flex-direction:column;gap:10px;background:#f8fafc;border-radius:12px;">\n  <label for="email" style="font-size:12px;font-weight:700;color:#0f172a;">Work Email</label>\n  <input id="email" name="email" type="email" autocomplete="email" required placeholder="ada@acme.io" style="padding:9px;border:1px solid #cbd5e1;border-radius:8px;" />\n  <button type="submit" style="background:#0284c7;color:#fff;border:0;padding:10px;border-radius:8px;font-weight:700;">Continue</button>\n</form>',
          expectedOutput: 'Accessible mobile login form rendered',
          lineByLine: [
            { line: '<label for="email"> ... <input id="email" ...>', explanation: 'Links label text directly to input ID for screen readers and tap focus.' },
            { line: 'type="email" autocomplete="email"', explanation: 'Opens mobile `@` keyboard and password manager autofill.' }
          ],
          exercise: {
            title: 'OTP Numeric Input Form',
            question: 'Create a form with `<label for="code">OTP</label>` bound to `<input id="code" name="code" inputmode="numeric" autocomplete="one-time-code" required>` and a submit `<button type="submit">Verify</button>`.',
            requirements: ['Use label for/id, inputmode="numeric", autocomplete, and type="submit"'],
            starterCode: '<form style="padding:16px;">\n  <!-- Add OTP label, input, and Verify submit button -->\n</form>',
            hint: '<form><label for="code">OTP</label><input id="code" name="code" inputmode="numeric" autocomplete="one-time-code" required /><button type="submit">Verify</button></form>',
            testCases: [{ input: '(none)', expectedOutput: 'OTP form rendered' }],
            solutionCode: '<form style="padding:16px;display:flex;flex-direction:column;gap:8px;"><label for="code">OTP</label><input id="code" name="code" inputmode="numeric" autocomplete="one-time-code" required /><button type="submit">Verify</button></form>',
            solutionExplanation: 'Uses `inputmode="numeric"` so leading zeros like `004123` never get stripped.'
          },
          mcqs: [
            { q: 'Why prefer `<input type="text" inputmode="numeric">` over `type="number"` for ZIP codes and OTPs?', opts: ['Smaller size', '`type="number"` strips leading zeros (`02138` -> `2138`), renders spinners, and accepts `"e"` scientific notation!', 'Required in HTML5', 'Blocks copy'], ans: 1, exp: 'ZIP/IDs/OTPs are digit strings, not arithmetic quantities.' },
            { q: 'What happens to a `<input>` during form submission if its `name` attribute is missing (even if `id` is set)?', opts: ['Submits using `id`', 'Excluded completely from submitted form payload (`FormData` / `GET` query)!', 'Throws error', 'Defaults to empty key'], ans: 1, exp: 'Browser forms key values solely off `name="..."`.' },
            { q: 'Which pair semantically names a group of radio buttons?', opts: ['`<label>` + `<div>`', '`<fieldset>` + `<legend>`', '`<ul>` + `<li>`', '`<section>` + `<p>`'], ans: 1, exp: '`<legend>` provides group context before every radio item.' },
            { q: 'Why NEVER rely purely on `placeholder` in place of `<label>`?', opts: ['Gray color only', 'Placeholders disappear once typing starts AND often aren’t read consistently as accessible names', 'Breaks POST', 'Only works Chrome'], ans: 1, exp: 'Keep visible persistent labels above inputs.' },
            { q: 'Which attribute enables iOS/Android SMS auto-fill for 6-digit login verification?', opts: ['`type="otp"`', '`autocomplete="one-time-code"`', '`inputmode="sms"`', '`autofill="code"`'], ans: 1, exp: 'Recognized natively by mobile OS autofill engines.' }
          ]
        },
        {
          id: 'html-validation-controls',
          title: 'Native Form Validation, Buttons & Constraint Attributes',
          chapterTitle: 'Chapter 2: Landmarks, Tables & Forms',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          subtopics: ['required, minlength, maxlength, min, max, pattern', ':invalid / :user-invalid styling', 'novalidate for custom JS form handlers', 'readonly vs disabled submission difference'],
          shortSummary: 'Use built-in HTML5 constraint attributes (`required`, `minlength`, `pattern`, `novalidate`) and know the critical difference between `readonly` (submits!) and `disabled` (excluded!).',
          whyImportant: 'Disabled inputs do NOT submit their values in `FormData`, AND `:user-invalid` beats `:invalid` so empty inputs don’t flash angry red borders before users even click!',
          realWorldUse: 'Multi-step signups, coupon validation, and JavaScript-controlled forms (`novalidate`).',
          explanation: [
            '**`readonly` vs `disabled`**: `disabled` prevents focus AND omits the field completely from form submission; **`readonly`** allows focus/selection AND STILL includes the value on submit!',
            'Always repeat all HTML5 validation on the backend (`required`, `maxlength`, regex) because users can delete browser attributes via DevTools in 2 seconds.'
          ],
          howItWorks: 'Constraint Validation API (`input.checkValidity()`, `setCustomValidity()`) integrates native attributes with custom JS validation.',
          syntax: '<form novalidate>\n  <input name="sku" readonly value="SKU-99" />\n  <input name="qty" type="number" min="1" max="10" required />\n</form>',
          keyRules: ['Never skip backend validation—client HTML5 attributes are UX helpers, not security!', 'Use `readonly` (not `disabled`) when a locked field must still submit its value.', 'Prefer modern CSS `:user-invalid` over `:invalid` for cleaner UI UX.'],
          commonMistakes: ['Setting `disabled` on a prefilled price/email field and wondering why `req.body` receives `undefined`!', 'Forgetting `pattern` checks full-string match automatically (anchored implicitly as `^(?:pattern)$`).'],
          terminology: [{ term: 'Constraint Validation', definition: 'Built-in browser form checks triggered cleanly on submit using HTML attributes.' }],
          code: '<form style="padding:16px;font-family:system-ui;display:flex;flex-direction:column;gap:8px;">\n  <label for="sku" style="font-size:12px;font-weight:700;">SKU (Readonly submits!)</label>\n  <input id="sku" name="sku" readonly value="SKU-42" style="padding:8px;background:#f1f5f9;border:1px solid #cbd5e1;border-radius:8px;" />\n  <label for="qty" style="font-size:12px;font-weight:700;">Quantity (1–10)</label>\n  <input id="qty" name="qty" type="number" min="1" max="10" value="2" required style="padding:8px;border:1px solid #cbd5e1;border-radius:8px;" />\n</form>',
          expectedOutput: 'Constraint validation form rendered',
          lineByLine: [
            { line: 'readonly value="SKU-42"', explanation: 'Locks editing while retaining focusability and server payload submission.' },
            { line: 'min="1" max="10" required', explanation: 'Enforces integer range natively before submit.' }
          ],
          exercise: {
            title: 'Username Pattern & Range Form',
            question: 'Create an input `<input name="user" minlength="3" maxlength="16" pattern="[a-z0-9_]+" required>` alongside a `readonly` plan tag input.',
            requirements: ['Include minlength, maxlength, pattern, required, and readonly'],
            starterCode: '<form style="padding:16px;">\n  <!-- Add pattern username + readonly tier -->\n</form>',
            hint: '<form><input name="user" minlength="3" maxlength="16" pattern="[a-z0-9_]+" required /><input name="tier" readonly value="free" /></form>',
            testCases: [{ input: '(none)', expectedOutput: 'Pattern form rendered' }],
            solutionCode: '<form style="padding:16px;"><input name="user" minlength="3" maxlength="16" pattern="[a-z0-9_]+" required /><input name="tier" readonly value="free" /></form>',
            solutionExplanation: 'Enforces lowercase alphanumeric handle rules while keeping readonly plan field submittable.'
          },
          mcqs: [
            { q: 'Critical difference between `disabled` and `readonly` when submitting an HTML `<form>`?', opts: ['No difference', '`readonly` IS submitted to the server; `disabled` is OMITTED from form data completely!', '`disabled` is faster', '`readonly` turns gray only'], ans: 1, exp: 'Use `readonly` (or hidden input) whenever locked values must travel with the payload.' },
            { q: 'Why does `:user-invalid` provide better UX than `:invalid` in CSS?', opts: ['Faster', 'Only activates red error styles AFTER the user interacts/edits, instead of showing red on initial page load!', 'Validates regex', 'Works IE6'], ans: 1, exp: 'Avoids blaming users before they touch a required input.' },
            { q: 'In `<input pattern="[0-9]{4}">`, does HTML require `^` and `$` anchors inside `pattern`?', opts: ['Yes, or `"a1234b"` passes!', 'No—HTML5 automatically wraps `pattern` as `^(?:pattern)$` matching the whole value', 'Only Chrome', 'Depends on form'], ans: 1, exp: 'Whole-value anchoring is built into the `pattern` attribute specification.' },
            { q: 'Why add `novalidate` onto `<form>` in custom React/Vue validation apps?', opts: ['Disables JS submit', 'Suppresses inconsistent native browser tooltip popups so your accessible inline errors display cleanly', 'Removes required attrs', 'Encrypts POST'], ans: 1, exp: 'Allows uniform custom error summaries while keeping `required`/`type` semantics.' },
            { q: 'Can you skip server-side input checks if every form field has `required` and `maxlength`?', opts: ['Yes', 'Never—browser attributes can be stripped trivially via DevTools or `curl`', 'Only on HTTPS', 'Only with pattern'], ans: 1, exp: 'Always treat client validation as convenience UX only.' }
          ]
        },
        {
          id: 'html-select-datalist-inputs',
          title: 'Select Dropdowns, Textareas, Date Pickers & `<datalist>`',
          chapterTitle: 'Chapter 2: Landmarks, Tables & Forms',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          subtopics: ['<select> / <optgroup> / <option>', '<textarea> wrap/rows without closing tag omission', '<datalist> autocomplete suggestions', 'type="date" ISO value YYYY-MM-DD'],
          shortSummary: 'Build accessible dropdowns (`<select>`/`<optgroup>`), `<textarea>` (note: requires explicit `</textarea>` closing tag!), native `<datalist>` suggestions, and ISO date pickers.',
          whyImportant: 'Unlike `<input>`, `<textarea>` is NOT a void element (missing `</textarea>` swallows the rest of your page!), and `type="date"` always formats its DOM `.value` cleanly as `YYYY-MM-DD`.',
          realWorldUse: 'Country/role dropdowns, feedback notes, timezone/city typeahead (`<datalist>`), and booking forms.',
          explanation: [
            '**`<select>`** enforces strict choice from a list (use `<optgroup label="...">` cleanly for grouping), while **`<datalist>`** links suggestions via `list="cities"` while still allowing free-form text.',
            '**`<textarea>`** sets initial content *between* opening and closing tags (no `value` HTML attribute on `<textarea>`—remember plain `HTML` escapes `<` cleanly!).'
          ],
          howItWorks: 'Setting `<option value="">` triggers `required` validation failures cleanly on placeholder `"Choose..."` rows.',
          syntax: '<select name="role" required><option value="">Choose...</option><option value="dev">Developer</option></select>',
          keyRules: ['Give placeholder `<option value="">` an empty value so `required` catches unselected dropdowns.', 'Always close `<textarea>...</textarea>`; it is not a void element.', 'Remember `<input type="date">` `.value` always returns ISO `"YYYY-MM-DD"` regardless of OS display format.'],
          commonMistakes: ['Putting text in `<textarea value="hi">` in HTML instead of `<textarea>hi</textarea>` (ignored in plain HTML!).', 'Setting `<option>-- Pick --</option>` without `value=""` so `"-- Pick --"` satisfies `required`!'],
          terminology: [{ term: '<datalist>', definition: 'HTML element supplying native browser autocomplete `<option>` suggestions to an `<input list="...">`.' }],
          code: '<form style="padding:16px;font-family:system-ui;display:flex;flex-direction:column;gap:10px;">\n  <label for="role" style="font-size:12px;font-weight:700;">Role</label>\n  <select id="role" name="role" required style="padding:8px;border:1px solid #cbd5e1;border-radius:8px;">\n    <option value="">-- Select Role --</option>\n    <optgroup label="Engineering"><option value="fe">Frontend</option><option value="be">Backend</option></optgroup>\n  </select>\n  <label for="bio" style="font-size:12px;font-weight:700;">Bio</label>\n  <textarea id="bio" name="bio" rows="3" placeholder="Short bio" style="padding:8px;border:1px solid #cbd5e1;border-radius:8px;"></textarea>\n</form>',
          expectedOutput: 'Select, optgroup, and textarea rendered',
          lineByLine: [
            { line: '<option value="">-- Select Role --</option>', explanation: 'Empty value makes `required` prompt selection instead of submitting placeholder text.' },
            { line: '<textarea ...></textarea>', explanation: 'Explicit closing tag required by HTML5.' }
          ],
          exercise: {
            title: 'City `<datalist>` Input',
            question: 'Create an `<input id="city" name="city" list="cities" />` paired with `<datalist id="cities">` containing two `<option value="...">` items (`Tokyo`, `Berlin`).',
            requirements: ['Bind input list="cities" to datalist id="cities"'],
            starterCode: '<div style="padding:16px;">\n  <!-- Add input + datalist -->\n</div>',
            hint: '<input id="city" name="city" list="cities" /><datalist id="cities"><option value="Tokyo"></option><option value="Berlin"></option></datalist>',
            testCases: [{ input: '(none)', expectedOutput: 'Datalist rendered' }],
            solutionCode: '<div style="padding:16px;"><label for="city">City</label><input id="city" name="city" list="cities" /><datalist id="cities"><option value="Tokyo"></option><option value="Berlin"></option></datalist></div>',
            solutionExplanation: 'Links input directly to native `<datalist>` suggestions with zero JavaScript.'
          },
          mcqs: [
            { q: 'What bug happens with `<select required><option>Choose role</option><option value="admin">Admin</option></select>`?', opts: ['Throws error', 'First `<option>` without `value=""` has value `"Choose role"`, so `required` sees it as ALREADY satisfied!', 'Hides admin', 'Resets form'], ans: 1, exp: 'Give placeholder `<option value="">` an explicit empty value.' },
            { q: 'How do you initialize text inside plain HTML `<textarea>`?', opts: ['`<textarea value="hi">`', 'Put text between tags: `<textarea>hi</textarea>`', '`text="hi"`', '`default="hi"`'], ans: 1, exp: '`value` attribute does not exist in standard HTML `<textarea>` (React special-cases it cleanly).' },
            { q: 'Difference between `<select>` and `<input list="opts">` + `<datalist id="opts">`?', opts: ['Same element', '`<select>` limits selection strictly to listed options; `<datalist>` offers suggestions while permitting free typing', 'Datalist needs JS', 'Select is void'], ans: 1, exp: 'Choose `<datalist>` for combo-box typeahead.' },
            { q: 'What format does `dateInput.value` always return regardless of German vs US browser locale?', opts: ['MM/DD/YYYY', 'Strict ISO `YYYY-MM-DD`', 'Unix ms', 'Locale string'], ans: 1, exp: 'Native date inputs standardize programmatic `.value` as ISO dates.' },
            { q: 'Which tag groups related `<option>` items under a non-selectable label inside `<select>`?', opts: ['`<group>`', '`<optgroup label="...">`', '`<fieldset>`', '`<ul>`'], ans: 1, exp: '`<optgroup>` organizes long dropdown menus cleanly.' }
          ]
        },
        {
          id: 'html-interactive-native',
          title: 'Native `<details>`, `<summary>`, `<dialog>` & `popover` APIs',
          chapterTitle: 'Chapter 2: Landmarks, Tables & Forms',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          subtopics: ['<details> / <summary> accordion with zero JS', '<dialog> modal via .showModal() vs .show()', '::backdrop & ESC close natively', 'HTML Popover API (popover / popovertarget)'],
          shortSummary: 'Build native accordions (`<details>`/`<summary>`), accessible top-layer modals (`<dialog>` `.showModal()`), and light-dismiss tooltips (`popover`) with minimal/zero JavaScript.',
          whyImportant: 'Replacing hand-rolled `z-index: 99999` div modals eliminates ESC-key bugs, background focus-trap leaks, and backdrop stacking bugs automatically!',
          realWorldUse: 'FAQ accordions, confirmation modals, cookie sheets, and accessible menu popovers.',
          explanation: [
            '**`<dialog>`** called via `.showModal()` automatically enters the browser\'s **Top Layer** (immune to parent `overflow: hidden` or `z-index`!), dims background via `::backdrop`, handles `Escape`, and traps focus inside!',
            '**`<details>` + `<summary>`** renders accessible keyboard-toggleable FAQ accordions natively (add `open` boolean attr to start expanded).'
          ],
          howItWorks: 'Top-layer elements (`showModal()`, `[popover]`) paint cleanly above every normal CSS stacking context.',
          syntax: '<details open>\n  <summary>FAQ Question</summary>\n  <p>Answer text cleanly disclosed.</p>\n</details>',
          keyRules: ['Use `<dialog>.showModal()` (NOT `.show()`) when you need true modal backdrop + focus inertness.', 'Put `<summary>` directly inside `<details>` as its first child.', 'Style dialog overlay cleanly via CSS `dialog::backdrop`.'],
          commonMistakes: ['Calling `dialog.show()` instead of `dialog.showModal()` expecting `::backdrop` dimmer and background inertness!', 'Adding clickable `role="button"` `<div>` accordions instead of native `<details>/<summary>`.'],
          terminology: [{ term: 'Top Layer', definition: 'Browser rendering layer above all `z-index` stacking contexts used by `showModal()` dialogs and `popover`s.' }],
          code: '<div style="padding:16px;font-family:system-ui;">\n  <details open style="border:1px solid #bae6fd;border-radius:10px;padding:12px;background:#f0f9ff;">\n    <summary style="font-weight:700;color:#0369a1;cursor:pointer;">Native HTML5 Accordion</summary>\n    <p style="margin:8px 0 0;font-size:13px;color:#334155;">Zero JavaScript needed for Enter/Space toggle and ARIA expanded state!</p>\n  </details>\n</div>',
          expectedOutput: 'Native details/summary accordion rendered',
          lineByLine: [
            { line: '<details open>', explanation: 'Boolean `open` displays disclosed answer initially while staying interactive.' },
            { line: '<summary>', explanation: 'Acts automatically as accessible toggle button.' }
          ],
          exercise: {
            title: 'Zero-JS FAQ Disclosure',
            question: 'Create two `<details>` blocks with `<summary>` headings (`Billing FAQ`, `Security`) and `<p>` answers.',
            requirements: ['Use two <details> elements containing <summary> and <p>'],
            starterCode: '<section style="padding:16px;">\n  <!-- Add two <details> FAQs -->\n</section>',
            hint: '<section><details><summary>Billing FAQ</summary><p>Cancel anytime.</p></details><details><summary>Security</summary><p>TLS encrypted.</p></details></section>',
            testCases: [{ input: '(none)', expectedOutput: 'FAQ disclosure rendered' }],
            solutionCode: '<section style="padding:16px;"><details><summary>Billing FAQ</summary><p>Cancel anytime.</p></details><details><summary>Security</summary><p>TLS encrypted.</p></details></section>',
            solutionExplanation: 'Keyboard-accessible FAQ accordions with zero custom script.'
          },
          mcqs: [
            { q: 'Difference between `dialog.showModal()` and `dialog.show()`?', opts: ['No difference', '`.showModal()` puts the dialog in the Top Layer, activates `::backdrop`, handles `Escape`, and makes page background `inert`!', '`.show()` animates', '`.showModal()` needs jQuery'], ans: 1, exp: 'Use `showModal()` for blocking modal dialogs cleanly.' },
            { q: 'Which native pair provides an accessible expand/collapse widget with zero JavaScript?', opts: ['`<div>` + `<span>`', '`<details>` + `<summary>`', '`<section>` + `<header>`', '`<ul>` + `<ol>`'], ans: 1, exp: 'Handles arrow icons, Space/Enter toggle, and screen-reader state automatically.' },
            { q: 'Why do Top Layer `<dialog>` and `[popover]` beat `z-index: 99999` modals?', opts: ['Uses GPU only', 'Top Layer paints outside parent `overflow: hidden` clipping and arbitrary `z-index` traps!', 'Fewer tags', 'Loads CSS faster'], ans: 1, exp: 'Parent stacking contexts can never trap a Top Layer modal!' },
            { q: 'What pseudo-element styles the dimmed overlay behind a `.showModal()` `<dialog>`?', opts: ['`::before`', '`dialog::backdrop`', '`::overlay`', '`::mask`'], ans: 1, exp: '`dialog::backdrop { background: rgb(0 0 0 / 0.5); }` styles modal dimming natively.' },
            { q: 'Which boolean attribute makes `<details>` start open on initial render?', opts: ['`expanded`', '`open`', '`active`', '`visible`'], ans: 1, exp: 'Presence of `open` expands details cleanly.' }
          ]
        }
      ]
    },
    {
      id: 'html-m3-media-seo-embeds',
      title: 'Module 3: Multimedia, Vector SVG, Security & Metadata/SEO',
      description: 'Audio/video controls, iframe sandboxing, inline SVG accessibility, HTML entities, `<head>` SEO meta/Open Graph, and resource hints.',
      topics: [
        {
          id: 'html-media-iframes',
          title: 'HTML5 Audio, Video (`<track>`), `<svg>` & Sandboxed `<iframe>`',
          chapterTitle: 'Chapter 3: Media, Embeds & Metadata',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['<video> muted autoplay playsinline + <track kind="captions">', '<audio> with fallback <source> formats', '<iframe sandbox loading="lazy" title="..."> security', 'Inline <svg> role="img" vs aria-hidden="true"'],
          shortSummary: 'Ship captions (`<track>`) on `<video>`, sandbox untrusted embeds with `<iframe sandbox title="...">`, and label inline `<svg>` graphics accessibly.',
          whyImportant: 'Unsandboxed third-party `<iframe>` embeds can trigger top-frame redirects or popups; uncaptioned videos exclude deaf users!',
          realWorldUse: 'Product demo videos, podcast players, OAuth/payment iframes, and crisp inline UI icons.',
          explanation: [
            '**`<video>`**: include `controls` and `<track kind="captions" srclang="en" label="English" />`; remember browsers block unmuted autoplay everywhere (`muted autoplay playsinline` is required on iOS/Android for silent loops!).',
            '**`<iframe>`**: ALWAYS set descriptive `title="..."`, `loading="lazy"`, and restrict capabilities via **`sandbox`** (`sandbox=""` disables scripts/forms/popups; never combine `allow-scripts` + `allow-same-origin` on untrusted origins because the iframe can delete its own sandbox!).'
          ],
          howItWorks: 'Empty `sandbox=""` places embedded documents in an opaque unique origin isolating cookies/DOM completely.',
          syntax: '<iframe title="Demo" src="https://example.com" sandbox="allow-scripts" loading="lazy"></iframe>',
          keyRules: ['NEVER combine `allow-scripts` + `allow-same-origin` in `<iframe sandbox>` for untrusted third-party URLs!', 'Always supply `title` on `<iframe>` for screen readers.', 'Mark decorative inline `<svg>` with `aria-hidden="true"` cleanly.'],
          commonMistakes: ['Writing `<video autoplay>` expecting sound autoplay—mobile browsers reject unmuted autoplay immediately.', 'Setting `sandbox="allow-scripts allow-same-origin"` on user embeds (completely bypasses sandbox!).'],
          terminology: [{ term: 'sandbox (iframe)', definition: 'Origin/capability restriction blocking scripts, forms, popups, and parent DOM navigation.' }],
          code: '<div style="padding:16px;font-family:system-ui;display:flex;flex-direction:column;gap:10px;">\n  <div style="display:flex;align-items:center;gap:8px;">\n    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="#0284c7"><circle cx="12" cy="12" r="10"/></svg>\n    <strong style="font-size:14px;">Media &amp; Safe Embeds</strong>\n  </div>\n  <p style="margin:0;font-size:12px;color:#475569;">Decorative SVG hides cleanly via <code>aria-hidden="true"</code>; iframes isolate via <code>sandbox</code>.</p>\n</div>',
          expectedOutput: 'Inline SVG icon and safe media card rendered',
          lineByLine: [
            { line: '<svg aria-hidden="true" ...>', explanation: 'Prevents screen reader from announcing raw SVG paths on decorative badges.' }
          ],
          exercise: {
            title: 'Accessible Inline SVG Badge',
            question: 'Create a `<button type="button">` containing a decorative `<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">` and visible text `Upload`.',
            requirements: ['Include button type="button", svg aria-hidden="true", and visible label text'],
            starterCode: '<div style="padding:16px;">\n  <!-- Add accessible icon button -->\n</div>',
            hint: '<button type="button"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><rect width="16" height="16"/></svg> Upload</button>',
            testCases: [{ input: '(none)', expectedOutput: 'Icon button rendered' }],
            solutionCode: '<button type="button"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><rect width="16" height="16"/></svg> Upload</button>',
            solutionExplanation: 'Hides redundant SVG while button exposes clear text label `Upload`.'
          },
          mcqs: [
            { q: 'Why NEVER pair `allow-scripts` AND `allow-same-origin` on an untrusted `<iframe>`?', opts: ['Slows CPU', 'Embedded script runs under the host origin and can remove its own `sandbox` attribute!', 'Disables CSS', 'Blocks video'], ans: 1, exp: 'Separate untrusted sandboxes onto an opaque origin (omit `allow-same-origin`) or separate subdomain.' },
            { q: 'Why does `<video autoplay>` silently fail on Safari iOS and Chrome unless paired with other attributes?', opts: ['Bad codec', 'Browsers require `muted` (and `playsinline` on iOS) before allowing autoplay!', 'Needs JS', 'Wrong poster'], ans: 1, exp: 'Protects users from unexpected loud audio.' },
            { q: 'What attribute hides a purely decorative `<svg>` icon next to `"Save"` text cleanly?', opts: ['`alt=""` (not valid on SVG!)', '`aria-hidden="true"`', '`hidden` (hides visually too!)', '`disabled`'], ans: 1, exp: 'Unlike `<img>`, `<svg>` uses `aria-hidden="true"` when decorative.' },
            { q: 'Which `<video>` child tag provides WebVTT closed captions/subtitles?', opts: ['`<subtitles>`', '`<track kind="captions" srclang="en">`', '`<caption>`', '`<source>`'], ans: 1, exp: '`kind="captions"` includes dialogue plus non-speech sound descriptions.' },
            { q: 'Why include a `title` attribute on every content `<iframe>`?', opts: ['Tooltip only', 'Screen readers announce `title` so users know what embedded widget they are entering', 'Enables fullscreen', 'SEO boost only'], ans: 1, exp: 'Required by WCAG 4.1.2 / 2.4.1 frame naming rules.' }
          ]
        },
        {
          id: 'html-entities-templating',
          title: 'HTML Character Entities, `<template>` & Dynamic Slot Safety',
          chapterTitle: 'Chapter 3: Media, Embeds & Metadata',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          subtopics: ['&lt;, &gt;, &amp;, &quot;, &#39; XSS escaping rules', '&copy; &rarr; &mdash; typography entities', 'Inert `<template>` fragments (not parsed visually/scripts unrun)', 'Why textContent beats innerHTML'],
          shortSummary: 'Escape `<`, `>`, `&`, `"`, `\'` cleanly in HTML source, use inert `<template>` blocks for reusable DOM fragments, and defend against XSS by avoiding raw `innerHTML` with user input.',
          whyImportant: 'Inserting unescaped `<` or `&` breaks layouts—worse, injecting untrusted strings into `innerHTML` causes immediate Stored/Reflected XSS!',
          realWorldUse: 'Safe blog code snippets (`&lt;div&gt;`), Web Component Shadow DOM templates, and client list cloning.',
          explanation: [
            '**Five critical HTML characters** must escape when representing literal text: `&amp;` (`&`), `&lt;` (`<`), `&gt;` (`>`), `&quot;` (`"`), and `&#39;` (`\'`).',
            '**`<template>`** holds hidden inert DOM trees (`img` inside `<template>` does NOT download until cloned with `tpl.content.cloneNode(true)`!).'
          ],
          howItWorks: 'HTML inside `<template>` parses into inert `.content` DocumentFragment cleanly without side effects.',
          syntax: '<code>&lt;button&gt;Save&lt;/button&gt;</code>\n<template id="row"><li></li></template>',
          keyRules: ['Escape `<`, `>`, `&`, `"`, `\'` in HTML attributes and dynamic HTML output.', 'Use `<template>` when storing client-side DOM blueprints instead of `display: none` `<div>` (which eager-loads images!).', 'Assign untrusted strings in JS via `el.textContent`, NEVER `el.innerHTML`!'],
          commonMistakes: ['Writing raw `<code><div></code>` in HTML tutorials without escaping `&lt;div&gt;`—browser renders an invisible real `<div>`!', 'Using hidden `display: none` divs as JS cloning templates (downloads images + collides duplicate `id`s!).'],
          terminology: [{ term: 'Inert DOM (<template>)', definition: 'DOM fragment held inactive without rendering or fetching resources until cloned into document.' }],
          code: '<div style="padding:16px;font-family:system-ui;">\n  <pre style="background:#0f172a;color:#38bdf8;padding:12px;border-radius:10px;font-size:12px;margin:0;">&lt;nav aria-label=&quot;Docs&quot;&gt;&amp;copy; 2026&lt;/nav&gt;</pre>\n</div>',
          expectedOutput: 'Escaped HTML snippet code rendered cleanly',
          lineByLine: [
            { line: '&lt;nav ...&gt;&amp;copy; 2026&lt;/nav&gt;', explanation: 'Renders literal angle brackets `<` `>` safely inside `<pre>` without creating a DOM node.' }
          ],
          exercise: {
            title: 'Escaped Code Tutorial Card',
            question: 'Display literal `<span>Hi & Buy</span>` safely inside a `<code>` block using HTML entities (`&lt;`, `&gt;`, `&amp;`).',
            requirements: ['Use &lt;, &gt;, and &amp; entities inside <code>'],
            starterCode: '<div style="padding:16px;">\n  <!-- Display escaped <span>Hi & Buy</span> inside <code> -->\n</div>',
            hint: '<code>&lt;span&gt;Hi &amp; Buy&lt;/span&gt;</code>',
            testCases: [{ input: '(none)', expectedOutput: 'Escaped code rendered' }],
            solutionCode: '<div style="padding:16px;"><code>&lt;span&gt;Hi &amp; Buy&lt;/span&gt;</code></div>',
            solutionExplanation: 'Prevents browser from parsing literal example tags as DOM nodes.'
          },
          mcqs: [
            { q: 'Why does `<template><img src="heavy.png"></template>` NOT download `heavy.png` on page load?', opts: ['Lazy attr automatic', '`<template>` contents live inside an inert `DocumentFragment` inactive until cloned into DOM!', 'Blocked by CORS', 'Display none stops fetch'], ans: 1, exp: 'Note: plain `<div style="display:none"><img src="..."></div>` DOES download images immediately!' },
            { q: 'Which 5 HTML character entities prevent markup breakup and attribute injection?', opts: ['Only `<` and `>`', '`&amp;`, `&lt;`, `&gt;`, `&quot;`, `&#39;`', '`&nbsp;` only', '`&copy;`'], ans: 1, exp: 'Covers text content and single/double-quoted attributes.' },
            { q: 'What happens in a browser tutorial if you write `<pre><b>Hello</b></pre>` without `&lt;`/`&gt;`?', opts: ['Prints `<b>` text', 'Renders bold **Hello** with NO `<b>` tags visible!', 'Syntax crash', 'Escapes automatically'], ans: 1, exp: 'HTML parser interprets `<b>` as a real element even inside `<pre>`/`<code>`.' },
            { q: 'Safest DOM property in JS when setting untrusted user bio text inside HTML?', opts: ['`innerHTML`', '`textContent`', '`outerHTML`', '`insertAdjacentHTML`'], ans: 1, exp: '`textContent` renders literally with zero HTML execution.' },
            { q: 'How do you clone reusable `<template>` markup into a live list cleanly?', opts: ['`tpl.innerHTML`', '`tpl.content.cloneNode(true)`', '`tpl.copy()`', '`eval(tpl)`'], ans: 1, exp: 'Deep clone produces independent live DOM nodes.' }
          ]
        },
        {
          id: 'html-seo-meta',
          title: 'SEO Metadata (`<title>`, `<meta>`, Canonical & Open Graph Social Cards)',
          chapterTitle: 'Chapter 3: Media, Embeds & Metadata',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Unique <title> + <meta name="description"> per route', 'Canonical URL (<link rel="canonical">)', 'Open Graph (og:title, og:image, twitter:card)', 'JSON-LD Structured Data (<script type="application/ld+json">)'],
          shortSummary: 'Configure unique `<title>`/`<meta description>`, deduplicate URLs cleanly with `rel="canonical"`, enrich Slack/X link previews with Open Graph tags, and embed JSON-LD structured data.',
          whyImportant: 'Duplicate missing `<title>`s and missing `og:image` tags wreck search snippets and make shared links look blank on WhatsApp, Slack, and LinkedIn!',
          realWorldUse: 'Marketing landing pages, SaaS docs, and SSR frameworks (`Next.js` Metadata API).',
          explanation: [
            'Every indexable route needs a unique `<title>` (~50–60 chars), concise `<meta name="description">` (~140–160 chars), and `<link rel="canonical" href="...">` preventing `?utm_source=` duplicate-indexing penalties.',
            'Social crawlers (WhatsApp, X, Slack, Discord) usually do NOT run client-side JS—Open Graph tags (`og:title`, `og:description`, absolute HTTPS `og:image`) MUST be present in initial server/static HTML!'
          ],
          howItWorks: 'Search bots and unfurlers fetch initial HTML `<head>` tags directly before hydration.',
          syntax: '<link rel="canonical" href="https://example.com/guide" />\n<meta property="og:title" content="HTML5 Guide" />',
          keyRules: ['Keep `<meta name="robots" content="noindex">` ONLY off public production routes (never leak staging `noindex` to prod!).', 'Open Graph `og:image` must be an absolute `https://` URL (not `/img/og.png`).', 'Note: Google ignores `<meta name="keywords">` completely—focus on real headings & content.'],
          commonMistakes: ['Accidentally shipping `<meta name="robots" content="noindex">` from staging into production (de-indexes your entire site from Google!).', 'Passing relative `content="/og.png"` inside `og:image` (breaks social previews).'],
          terminology: [{ term: 'Canonical URL', definition: 'Authoritative `<link rel="canonical">` URL telling crawlers which duplicate/query variant should hold SEO rank.' }],
          code: '<main style="padding:16px;font-family:system-ui;">\n  <div style="border:1px solid #cbd5e1;border-radius:12px;overflow:hidden;max-width:320px;">\n    <div style="background:#0f172a;color:#38bdf8;padding:18px;font-weight:800;">CodePulse OG Preview</div>\n    <div style="padding:12px;background:#fff;">\n      <div style="font-size:13px;font-weight:700;color:#0f172a;">HTML5 SEO &amp; Open Graph Guide</div>\n      <div style="font-size:11px;color:#64748b;margin-top:4px;">codepulse.dev/tracks/html5 &bull; Canonical + JSON-LD</div>\n    </div>\n  </div>\n</main>',
          expectedOutput: 'Social Open Graph preview card rendered',
          lineByLine: [
            { line: 'Canonical + JSON-LD', explanation: 'Visual preview showing how `<title>` and `<meta property="og:*">` unfurl cleanly.' }
          ],
          exercise: {
            title: 'SEO & Social Preview Meta Block',
            question: 'Write `<title>Docs</title>`, `<link rel="canonical" href="https://acme.dev/docs" />`, and `<meta property="og:title" content="Docs" />`.',
            requirements: ['Include title, canonical link, and og:title'],
            starterCode: '<!-- Add title, canonical link, and og:title -->\n',
            hint: '<title>Docs</title><link rel="canonical" href="https://acme.dev/docs" /><meta property="og:title" content="Docs" />',
            testCases: [{ input: '(none)', expectedOutput: 'SEO metadata snippet verified' }],
            solutionCode: '<title>Docs</title>\n<link rel="canonical" href="https://acme.dev/docs" />\n<meta property="og:title" content="Docs" />',
            solutionExplanation: 'Standard minimal SEO + social unfurl header tags.'
          },
          mcqs: [
            { q: 'Why use `<link rel="canonical" href="https://site.com/pricing">` on marketing pages?', opts: ['Faster TLS', 'Consolidates SEO signals across query variants (`?utm_source=...`) onto one authoritative URL', 'Loads font', 'Redirects browser'], ans: 1, exp: 'Prevents split search ranking across tracking query parameters.' },
            { q: 'Why do `<meta property="og:image" content="/og.png">` relative paths break in WhatsApp/LinkedIn shares?', opts: ['PNG unsupported', 'Social crawlers require full absolute `https://domain.com/og.png` URLs', 'Missing width', 'Only JPG works'], ans: 1, exp: 'Unfurl bots expect absolute HTTPS URLs.' },
            { q: 'Which single staging tag accidentally pushed to production erases a site from Google Search?', opts: ['`<meta charset>`', '`<meta name="robots" content="noindex">`', '`<base>`', '`og:type`'], ans: 1, exp: 'Audit `robots` tags and `robots.txt` carefully on every release!' },
            { q: 'Does `<meta name="keywords" content="...">` improve Google Search ranking today?', opts: ['Yes strongly', 'No—major engines ignore `meta keywords` completely due to historical spam', 'Required for mobile', 'Boosts OG card'], ans: 1, exp: 'Focus on descriptive `<title>`, headings, semantic markup, and quality prose.' },
            { q: 'What attribute syntax do Open Graph tags use instead of standard `name=`?', opts: ['`key=`', '`property="og:title"`', '`rel=`', '`data=`'], ans: 1, exp: 'Open Graph (`RDFa`) specifies `property="og:*"`.' }
          ]
        },
        {
          id: 'html-resource-hints-scripts',
          title: 'Script Loading (`defer`, `async`, `module`) & Preload/Preconnect Hints',
          chapterTitle: 'Chapter 3: Media, Embeds & Metadata',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Blocking <script> vs defer vs async', '<script type="module"> automatic deferral', '<link rel="preconnect"> TLS warmup', '<link rel="preload" as="..."> fonts/LCP'],
          shortSummary: 'Eliminate render-blocking scripts cleanly using `defer` or `type="module"`, warm critical third-party origins with `preconnect`, and avoid abusing `preload` everywhere.',
          whyImportant: 'A plain `<script src="app.js">` inside `<head>` freezes HTML parsing completely while waiting on network + execution!',
          realWorldUse: 'Fast First Contentful Paint (FCP), non-blocking analytics (`async`), and early hero font preloads.',
          explanation: [
            '**`defer`** downloads in parallel without blocking HTML parsing AND executes *in order* right before `DOMContentLoaded` (`type="module"` behaves identically!). **`async`** downloads in parallel and executes *immediately when ready* (out of order—great ONLY for independent scripts like analytics!).',
            'Use `<link rel="preload" as="font" crossorigin>` sparingly for genuine critical above-the-fold fonts/hero LCP assets (`crossorigin` IS REQUIRED even on same-origin font preloads!!).'
          ],
          howItWorks: 'Non-blocking scripts let mobile browsers paint HTML & CSS immediately before JS arrives.',
          syntax: '<script src="/app.js" defer></script>\n<link rel="preload" href="/font.woff2" as="font" type="font/woff2" crossorigin />',
          keyRules: ['Never place blocking `<script src>` inside `<head>` without `defer`, `async`, or `type="module"`.', 'Always add `crossorigin` onto `<link rel="preload" as="font">` or browsers fetch the font TWICE!', 'Remember `<script type="module">` is strict-mode & deferred automatically.'],
          commonMistakes: ['Putting `async` on two interdependent scripts (`vendor.js` then `app.js`), causing intermittent race crashes!', 'Omitting `crossorigin` on `as="font"` preload links, double-downloading the font file!'],
          terminology: [{ term: 'Render-Blocking Script', definition: 'Plain `<script>` pausing HTML DOM construction until fetched and executed.' }],
          code: '<main style="padding:16px;font-family:system-ui;font-size:12px;">\n  <div style="background:#ecfeff;border:1px solid #67e8f9;border-radius:10px;padding:12px;">\n    <strong style="color:#0e7490;">Non-Blocking Pipeline</strong>\n    <ul style="margin:6px 0 0;padding-left:18px;color:#334155;">\n      <li><code>defer</code>: parallel download, ordered before DOMContentLoaded</li>\n      <li><code>async</code>: parallel download, runs ASAP out-of-order</li>\n    </ul>\n  </div>\n</main>',
          expectedOutput: 'Script loading guide rendered',
          lineByLine: [
            { line: 'defer vs async', explanation: 'Visual summary comparing execution ordering guarantees.' }
          ],
          exercise: {
            title: 'Non-Blocking Head Script Snippet',
            question: 'Write a deferred ES module tag `<script type="module" src="/main.js"></script>` and a preconnect hint `<link rel="preconnect" href="https://cdn.example.com" />`.',
            requirements: ['Include type="module" and rel="preconnect"'],
            starterCode: '<!-- Add preconnect link and module script -->\n',
            hint: '<link rel="preconnect" href="https://cdn.example.com" /><script type="module" src="/main.js"></script>',
            testCases: [{ input: '(none)', expectedOutput: 'Script hint snippet verified' }],
            solutionCode: '<link rel="preconnect" href="https://cdn.example.com" />\n<script type="module" src="/main.js"></script>',
            solutionExplanation: 'Warms DNS+TLS cleanly while deferring module execution automatically.'
          },
          mcqs: [
            { q: 'Difference between `<script defer>` and `<script async>`?', opts: ['Identical', '`defer` preserves script declaration order after HTML parsing; `async` executes immediately when downloaded in unpredictable order!', 'Async blocks HTML', 'Defer skips DOM'], ans: 1, exp: 'Use `defer` for app bundles; `async` strictly for independent trackers.' },
            { q: 'What happens if you omit `crossorigin` on `<link rel="preload" href="/ui.woff2" as="font">`?', opts: ['Syntax error', 'Because CSS `@font-face` uses anonymous CORS mode, omitting `crossorigin` forces the browser to download the font TWICE!', 'Font renders bold', 'Blocked by CSP'], ans: 1, exp: 'Font fetches ALWAYS require matching `crossorigin` credential mode.' },
            { q: 'Is `defer` needed on `<script type="module" src="...">`?', opts: ['Yes or blocks', 'No—ES module scripts defer execution cleanly by default unless overridden with `async`', 'Only in Safari', 'Blocks DOM always'], ans: 1, exp: '`type="module"` implies `defer` AND strict mode automatically.' },
            { q: 'Which resource hint initiates early DNS + TCP + TLS handshake for a critical external API/CDN?', opts: ['`prefetch`', '`preconnect`', '`dns-prefetch` only', '`canonical`'], ans: 1, exp: '`preconnect` saves ~100-300ms round-trips on TLS setup.' },
            { q: 'Why avoid adding `<link rel="preload">` to 20 low-priority assets?', opts: ['Browser ban', 'Over-preloading steals bandwidth from critical CSS/LCP hero requests and hurts FCP!', 'Memory crash', 'Deletes cache'], ans: 1, exp: 'Reserve `preload` for 1-3 genuinely critical early-discovered resources.' }
          ]
        }
      ]
    },
    {
      id: 'html-m4-a11y-apis-perf',
      title: 'Module 4: Accessibility, Microdata, Web APIs & Best Practices',
      description: 'HTML accessibility, native attributes (`hidden`/`inert`/`contenteditable`), progressive forms/tables, HTML performance, and clean authoring checklists.',
      topics: [
        {
          id: 'html-a11y-apis',
          title: 'Built-in Accessibility Attributes (`inert`, `hidden`, `tabindex`, Live Regions)',
          chapterTitle: 'Chapter 4: Accessibility & Modern Attributes',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['inert HTML attribute freezing background trees', 'hidden vs hidden="until-found"', 'tabindex="0" vs "-1" vs never > 0!', 'role="status" & aria-live="polite"'],
          shortSummary: 'Simplify accessible UIs natively with **`inert`** (disabling background clicks/focus during drawers), **`tabindex="0"/-1`** rules, and polite live status announcements.',
          whyImportant: 'Adding manual JS keydown traps or positive `tabindex="5"` destroys predictable keyboard navigation across every page!',
          realWorldUse: 'Slide-over drawers (`inert` on main), toast notifications (`role="status"`), and searchable collapsed accordions (`hidden="until-found"`).',
          explanation: [
            '**`inert`**: placing `inert` on `<main>` when a side drawer opens disables mouse clicks, text selection, `Tab` focus, AND screen-reader cursor inside `<main>` in one attribute!',
            '**`tabindex`**: use `"0"` cleanly if a custom widget needs natural Tab order, `"-1"` ONLY for programmatic `.focus()`, and **NEVER `tabindex > 0`**!'
          ],
          howItWorks: '`tabindex="0"` participates cleanly in DOM visual reading order without hijacking Tab sequence.',
          syntax: '<div role="status" aria-live="polite">3 results found</div>\n<main inert>Background paused</main>',
          keyRules: ['NEVER use positive `tabindex` (`1`, `2`, `99`).', 'Prefer native HTML controls over `tabindex="0" role="button"` whenever possible.', 'Use `aria-live="polite"` for status updates and `assertive` ONLY for urgent critical alerts.'],
          commonMistakes: ['Putting `tabindex="1"` on a navbar button, forcing keyboard users through broken tab jumps across the page.', 'Using `aria-live="assertive"` for harmless typing counters, interrupting users constantly.'],
          terminology: [{ term: 'inert attribute', definition: 'Native HTML boolean attribute disabling pointer, keyboard focus, find-in-page, and accessibility events on a subtree.' }],
          code: '<main style="padding:16px;font-family:system-ui;">\n  <p role="status" aria-live="polite" style="padding:10px;border-radius:8px;background:#ecfdf5;color:#065f46;font-size:13px;font-weight:600;margin:0;">Saved cleanly &bull; Screen reader notified politely</p>\n</main>',
          expectedOutput: 'Polite live region rendered',
          lineByLine: [
            { line: 'role="status" aria-live="polite"', explanation: 'Waits for user pause before reading update aloud.' }
          ],
          exercise: {
            title: 'Live Toast & Skip Link',
            question: 'Write an accessible toast `<p role="status" aria-live="polite">Profile updated</p>` inside `<main>`.',
            requirements: ['Use role="status" and aria-live="polite" inside <main>'],
            starterCode: '<main style="padding:16px;">\n  <!-- Add polite status message -->\n</main>',
            hint: '<main><p role="status" aria-live="polite">Profile updated</p></main>',
            testCases: [{ input: '(none)', expectedOutput: 'Status toast rendered' }],
            solutionCode: '<main style="padding:16px;"><p role="status" aria-live="polite">Profile updated</p></main>',
            solutionExplanation: 'Announces updates gracefully without stealing keyboard focus.'
          },
          mcqs: [
            { q: 'Why must `tabindex="1"` or `tabindex="5"` NEVER appear in modern HTML?', opts: ['Ignored by Chrome', 'Hijacks natural DOM tab order, jumping keyboard focus unpredictably across the page', 'Disables CSS hover', 'Breaks forms'], ans: 1, exp: 'Use `0` (natural DOM order) or `-1` (programmatic `.focus()` only).' },
            { q: 'What happens when a drawer opens and `<main inert>` is set on the page body?', opts: ['Turns gray only', 'Background clicks, Tab focus, selection, and screen reader browsing inside `<main>` are blocked natively!', 'Hides `<main>` visually', 'Reloads DOM'], ans: 1, exp: '`inert` makes background freeze trivial without fragile focus loops.' },
            { q: 'Difference between `hidden` and `hidden="until-found"`?', opts: ['Same', '`hidden="until-found"` stays collapsed visually until browser Ctrl+F search matches text inside it and auto-expands!', 'Only works tables', 'Removes from DOM'], ans: 1, exp: 'Makes collapsed FAQ sections Ctrl+F searchable cleanly!' },
            { q: 'Why mount an empty `<div role="status">` BEFORE inserting updated text via JS?', opts: ['No reason', 'Screen readers monitor mutations inside *existing* live regions; mounting container + text at once often isn’t announced!', 'Saves CSS', 'Avoids reflow'], ans: 1, exp: 'Pre-mount live regions on load, then update `.textContent` cleanly.' },
            { q: 'When does `tabindex="-1"` help accessibility?', opts: ['Hides button', 'Lets JS call `heading.focus()` cleanly (e.g. after client-side route navigation or modal close) without putting a static heading into Tab stops!', 'Disables input', 'Forces autofocus'], ans: 1, exp: 'Standard pattern for SPA focus management.' }
          ]
        },
        {
          id: 'html-data-attrs-microsyntax',
          title: 'Custom `data-*` Attributes, `translate` & Global HTML Attributes',
          chapterTitle: 'Chapter 4: Accessibility & Modern Attributes',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          subtopics: ['data-* kebab-case to JS dataset camelCase', 'translate="no" protecting code/brand words', 'enterkeyhint="search" / "send" mobile keyboards', 'spellcheck="false" on code/handle inputs'],
          shortSummary: 'Attach clean DOM metadata using `data-*` (`el.dataset.*`), tune mobile action keys via `enterkeyhint`, and protect code blocks with `translate="no"` and `spellcheck="false"`.',
          whyImportant: 'Global HTML attributes polish mobile UX (`enterkeyhint="search"` turns iOS/Android Return key into Search!) and prevent auto-translators from mangling variable names!',
          realWorldUse: 'Multilingual docs (`translate="no"` on `<code>`), chat `enterkeyhint="send"`, and CSS `[data-state="open"]` hooks.',
          explanation: [
            '**`data-user-id="42"`** becomes `el.dataset.userId` automatically (note: NEVER store sensitive secrets in `data-*`, and parse strings carefully!), and can even style CSS directly cleanly via `[data-status="error"]`.',
            'Put `translate="no"` on brand names and `<code>` blocks so Google Translate / Safari Translate never mistranslate `const array`!'
          ],
          howItWorks: 'Browser hyphens in `data-foo-bar` map cleanly to `dataset.fooBar` strings.',
          syntax: '<input type="search" enterkeyhint="search" spellcheck="false" />\n<code translate="no">npm run build</code>',
          keyRules: ['Use `translate="no"` on brand logos, code snippets, and usernames.', 'Use `spellcheck="false"` on username/email/code inputs cleanly.', 'Never store sensitive PII or auth tokens inside `data-*` DOM attributes.'],
          commonMistakes: ['Putting private prices or admin flags in `data-admin="false"` trusting client tampering.', 'Letting browser spellcheck underline technical handles in red squiggles.'],
          terminology: [{ term: 'enterkeyhint', definition: 'Mobile virtual keyboard attribute customizing the Enter key icon (`search`, `send`, `next`, `done`).' }],
          code: '<div style="padding:16px;font-family:system-ui;display:flex;flex-direction:column;gap:8px;">\n  <input type="search" enterkeyhint="search" spellcheck="false" placeholder="Search tracks..." style="padding:8px;border:1px solid #cbd5e1;border-radius:8px;" />\n  <p style="margin:0;font-size:12px;color:#475569;">Brand token: <code translate="no" style="background:#f1f5f9;padding:2px 6px;border-radius:4px;">CodePulse</code></p>\n</div>',
          expectedOutput: 'Search enterkeyhint & translate="no" rendered',
          lineByLine: [
            { line: 'enterkeyhint="search" spellcheck="false"', explanation: 'Polishes mobile keyboard action button cleanly.' },
            { line: '<code translate="no">', explanation: 'Prevents auto-translate extensions from mangling identifiers.' }
          ],
          exercise: {
            title: 'Protected Code Search Input',
            question: 'Create `<input type="text" data-role="cmd" enterkeyhint="go" spellcheck="false" />` cleanly inside `<div>`.',
            requirements: ['Use data-role, enterkeyhint, and spellcheck="false"'],
            starterCode: '<div style="padding:16px;">\n  <!-- Add command input -->\n</div>',
            hint: '<input type="text" data-role="cmd" enterkeyhint="go" spellcheck="false" />',
            testCases: [{ input: '(none)', expectedOutput: 'Protected command input rendered' }],
            solutionCode: '<div style="padding:16px;"><input type="text" data-role="cmd" enterkeyhint="go" spellcheck="false" /></div>',
            solutionExplanation: 'Combines metadata `data-*` hook with mobile key hint and spellcheck control.'
          },
          mcqs: [
            { q: 'How is HTML `data-item-count="5"` accessed via the DOM `dataset` property in JavaScript?', opts: ['`el.dataset["item-count"]`', '`el.dataset.itemCount` (camelCased string `"5"`)', '`el.data.itemCount`', '`el.itemCount`'], ans: 1, exp: 'Dashes strip and camelCase automatically.' },
            { q: 'What mobile UX detail does `enterkeyhint="send"` customize?', opts: ['Prevents form submit', 'Labels the mobile virtual keyboard Return key clearly as "Send"', 'Auto-submits on blur', 'Sets focus'], ans: 1, exp: 'Gives clear visual intent in chat/search boxes.' },
            { q: 'Why add `translate="no"` onto `<code>` technical commands inside documentation?', opts: ['Faster CSS', 'Stops browser translation tools from translating code keywords like `return` or `map`!', 'Blocks copy', 'Enables syntax highlight'], ans: 1, exp: 'Keeps copyable code snippets accurate across user locales.' },
            { q: 'Can CSS select elements purely by custom `data-*` values cleanly?', opts: ['No, classes only', 'Yes—via `[data-state="loading"] { ... }` attribute selectors!', 'Requires JS', 'Only ids'], ans: 1, exp: 'Keeps component state hooks declarative.' },
            { q: 'What type is every value returned by `el.dataset.*`?', opts: ['Auto number/boolean', 'Always a `string` (convert `"true"`/`"5"` explicitly!)', 'Object', 'Any'], ans: 1, exp: '`el.dataset.enabled === "true"` rather than truthy string checks!' }
          ]
        },
        {
          id: 'html-progressive-tables-cards',
          title: 'Responsive HTML Patterns, `<progress>`, `<meter>` & `<output>`',
          chapterTitle: 'Chapter 4: Accessibility & Modern Attributes',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          subtopics: ['<progress> task completion vs <meter> gauge range', '<output> accessible form calculation display', 'Low/high/optimum thresholds on <meter>', 'Semantic card markup without over-nesting'],
          shortSummary: 'Distinguish `<progress>` (task completion 0..100%) from `<meter>` (static gauge like disk usage with `low`/`high`/`optimum`) and expose calculated values via `<output>`.',
          whyImportant: 'Using `<progress>` vs `<meter>` accurately gives assistive users immediate meaning ("70% loaded" vs "85% full — warning high range").',
          realWorldUse: 'File upload bars (`<progress>`), password/storage strength (`<meter>`), and pricing calculators (`<output>`).',
          explanation: [
            '**`<progress value="65" max="100">`**: represents ongoing completion progress (omit `value` for indeterminate spinning/loading progress!).',
            '**`<meter value="85" min="0" max="100" low="30" high="80" optimum="20">`**: represents scalar gauge measurement inside known bounds with green/yellow/red range semantics!'
          ],
          howItWorks: '`<output name="total" for="qty price">` connects dynamic calculation text semantically to its input controls.',
          syntax: '<progress value="70" max="100">70%</progress>\n<meter value="0.85" low="0.3" high="0.8" optimum="0.2">85%</meter>',
          keyRules: ['Use `<progress>` ONLY for dynamic progress toward completion; use `<meter>` for gauges (storage, ratings, quotas).', 'Omit `value` on `<progress>` cleanly for indeterminate loading state (never `value="0"` when unknown).', 'Put fallback text inside `<progress>70%</progress>` cleanly.'],
          commonMistakes: ['Using `<progress>` to render a star rating or disk quota bar instead of `<meter>`.', 'Animating `<div style="width:70%">` without `role="progressbar"` + `aria-valuenow` (use `<progress>` natively!).'],
          terminology: [{ term: '<meter>', definition: 'HTML5 scalar gauge widget supporting `min`, `max`, `low`, `high`, and `optimum` color thresholds.' }],
          code: '<div style="padding:16px;font-family:system-ui;display:flex;flex-direction:column;gap:10px;font-size:13px;">\n  <label>Build Progress <progress value="75" max="100" style="width:100%;">75%</progress></label>\n  <label>Disk Quota (85% High) <meter value="85" min="0" max="100" low="30" high="80" optimum="20" style="width:100%;">85%</meter></label>\n</div>',
          expectedOutput: 'Progress and meter widgets rendered',
          lineByLine: [
            { line: '<progress value="75" max="100">', explanation: 'Built-in semantic progressbar.' },
            { line: '<meter value="85" ... high="80" optimum="20">', explanation: 'Renders warning bar cleanly because value 85 exceeds high 80 while optimum is low!' }
          ],
          exercise: {
            title: 'Disk Usage Meter & Progress Pair',
            question: 'Create a `<progress value="40" max="100">40%</progress>` and a `<meter value="6" min="0" max="10">6/10</meter>`.',
            requirements: ['Use native <progress> and <meter> elements'],
            starterCode: '<div style="padding:16px;">\n  <!-- Add progress and meter -->\n</div>',
            hint: '<progress value="40" max="100">40%</progress><meter value="6" min="0" max="10">6/10</meter>',
            testCases: [{ input: '(none)', expectedOutput: 'Progress and meter rendered' }],
            solutionCode: '<div style="padding:16px;"><progress value="40" max="100">40%</progress><meter value="6" min="0" max="10">6/10</meter></div>',
            solutionExplanation: 'Native accessible gauges with zero custom ARIA boilerplate.'
          },
          mcqs: [
            { q: 'Which native element represents a static disk storage gauge `"42 GB / 50 GB"`?', opts: ['`<progress>`', '`<meter>`', '`<output>`', '`<span>`'], ans: 1, exp: 'Gauges inside fixed ranges belong in `<meter>`, not `<progress>`.' },
            { q: 'How do you put `<progress>` into an indeterminate "busy loading" state?', opts: ['`value="-1"`', 'Omit the `value` attribute completely (`<progress>Loading...</progress>`)', '`indeterminate="true"`', '`max="0"`'], ans: 1, exp: 'Valueless `<progress>` enters indeterminate mode.' },
            { q: 'What element semantically represents live calculated totals from two form sliders?', opts: ['`<span>`', '`<output for="a b">`', '`<meter>`', '`<label>`'], ans: 1, exp: '`<output>` connects calculated results cleanly to source control IDs.' },
            { q: 'Why does `<meter value="90" min="0" max="100" low="30" high="80" optimum="10">` turn warning/red automatically in browsers?', opts: ['Random CSS', 'Measured `90` falls past `high="80"` far from `optimum="10"`!', 'Exceeds max', 'Needs JS'], ans: 1, exp: 'Native sub-optimal color zones reflect semantic thresholds.' },
            { q: 'If styling a custom `<div>` bar instead of `<progress>`, what minimum ARIA contract is needed?', opts: ['None', '`role="progressbar"` with `aria-valuenow`, `aria-valuemin`, and `aria-valuemax` + accessible label', '`aria-hidden`', '`tabindex="-1"`'], ans: 1, exp: 'Prefer native `<progress>` cleanly whenever possible.' }
          ]
        },
        {
          id: 'html-csp-security-integrity',
          title: 'HTML Security: SRI Hashes, CSP Basics & Safe Linking',
          chapterTitle: 'Chapter 4: Accessibility & Modern Attributes',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          subtopics: ['Subresource Integrity (integrity="sha384-...")', 'Referrer-Policy privacy trimming', 'Content-Security-Policy XSS mitigation', 'Autocomplete="off" limits & form actions'],
          shortSummary: 'Verify CDN third-party stylesheets/scripts cryptographically with `integrity="sha384-..."` (SRI), protect referral query strings via `referrerpolicy`, and understand CSP defense.',
          whyImportant: 'If an external CDN is compromised, Subresource Integrity stops browsers from executing tampered scripts or malicious CSS immediately!',
          realWorldUse: 'Banking frontends, PCI dashboards, and CDN-hosted icon/font/framework assets.',
          explanation: [
            '**SRI (`integrity="sha384-..." crossorigin="anonymous"`)**: browser hashes fetched CDN bytes and blocks execution cleanly if the hash mismatches!',
            '**`referrerpolicy="strict-origin-when-cross-origin"`** trims secret path tokens/query params from HTTP `Referer` headers when navigating off-site.'
          ],
          howItWorks: 'Subresource Integrity validates SHA-256/384/512 digest matching before evaluating script/CSS payloads.',
          syntax: '<link rel="stylesheet" href="https://cdn.example.com/ui.css" integrity="sha384-..." crossorigin="anonymous" />',
          keyRules: ['Always pair `integrity` with `crossorigin="anonymous"` on external CDN assets.', 'Never rely purely on `<meta http-equiv="Content-Security-Policy">` when HTTP response headers are available (note `frame-ancestors` ONLY works via HTTP headers, NOT `<meta>`!).', 'Keep clickable controls explicit `<button>` / `<a href>` so extension/sanitizer checks stay predictable.'],
          commonMistakes: ['Adding `integrity="..."` without `crossorigin="anonymous"`, breaking CORS digest checks!', 'Writing `frame-ancestors \'none\'` inside HTML `<meta>` (ignored silently by browsers—send via HTTP CSP response header!).'],
          terminology: [{ term: 'SRI (Subresource Integrity)', definition: 'Cryptographic hash attribute verifying CDN files have not been tampered with.' }],
          code: '<main style="padding:16px;font-family:system-ui;font-size:12px;">\n  <div style="border:1px solid #bfdbfe;background:#eff6ff;padding:12px;border-radius:10px;">\n    <strong style="color:#1d4ed8;">HTML Defense Layers</strong>\n    <p style="margin:6px 0 0;color:#334155;">SRI hashes validate CDN bytes; HTTP CSP blocks inline script injection.</p>\n  </div>\n</main>',
          expectedOutput: 'HTML security overview rendered',
          lineByLine: [
            { line: 'HTML Defense Layers', explanation: 'Documents browser-verified integrity + CSP defense boundary.' }
          ],
          exercise: {
            title: 'Privacy-Safe External Link',
            question: 'Write an external link `<a href="https://docs.example.com" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">Security Docs</a>` cleanly.',
            requirements: ['Include rel="noopener noreferrer" and referrerpolicy="no-referrer"'],
            starterCode: '<div style="padding:16px;">\n  <!-- Add privacy-hardened external link -->\n</div>',
            hint: '<a href="https://docs.example.com" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">Security Docs</a>',
            testCases: [{ input: '(none)', expectedOutput: 'Hardened link rendered' }],
            solutionCode: '<div style="padding:16px;"><a href="https://docs.example.com" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">Security Docs</a></div>',
            solutionExplanation: 'Prevents opener access and strips source URL paths from external navigation headers.'
          },
          mcqs: [
            { q: 'Which companion attribute MUST accompany `integrity="sha384-..."` when loading from a third-party CDN?', opts: ['`defer`', '`crossorigin="anonymous"`', '`async`', '`sandbox`'], ans: 1, exp: 'CORS check is required before Subresource Integrity reads response digest.' },
            { q: 'Which CSP directive ONLY works in HTTP response headers and gets ignored inside HTML `<meta>`?', opts: ['`script-src`', '`frame-ancestors` (clickjacking defense)', '`img-src`', '`default-src`'], ans: 1, exp: '`frame-ancestors` and `report-uri` require HTTP CSP headers.' },
            { q: 'What does `integrity` protect against cleanly?', opts: ['Server SQL injection', 'Compromised external CDN files serving modified/malicious JS or CSS bytes', 'User passwords', 'CORS preflight'], ans: 1, exp: 'Mismatch halts execution immediately.' },
            { q: 'What does `referrerpolicy="strict-origin-when-cross-origin"` leak (if anything) to external sites?', opts: ['Full query token path', 'Origin domain ONLY (`https://yoursite.com/`)—strips private `/reset?token=...` paths cross-origin!', 'Nothing ever', 'User cookies'], ans: 1, exp: 'Balances analytics attribution cleanly without leaking private paths.' },
            { q: 'Why disable `unsafe-inline` scripts in strict CSP headers?', opts: ['Faster CSS', 'Even if an XSS payload slips `<script>...</script>` into DOM, CSP refuses to execute inline scripts!', 'Breaks DOM', 'Smaller HTML'], ans: 1, exp: 'Turns injected HTML script tags inert.' }
          ]
        },
        {
          id: 'html-clean-checklist',
          title: 'HTML5 Authoring Best Practices & Clean Semantic Audits',
          chapterTitle: 'Chapter 4: Accessibility & Modern Attributes',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          subtopics: ['Validator compliance (W3C Nu)', 'Zero div/span fake interactive elements', 'One visible <main>, clean headings, real labels', 'Lean DOM depth & mobile responsiveness'],
          shortSummary: 'Audit HTML documents cleanly for semantic structure, lean DOM node count (< 1,500), native controls over custom ARIA hacks, and zero validation defects.',
          whyImportant: 'Deep bloated wrapper DOM trees slow CSS recalculation, JS hydration, and screen-reader traversal simultaneously.',
          realWorldUse: 'CI `html-validate` / Lighthouse checks before merging frontend PRs.',
          explanation: [
            '**Five Golden Rules of Clean HTML5**: (1) `<!DOCTYPE html>` + `lang`, (2) Native `<button>`/`<a>`/`<label>`, (3) Sequential `h1..h6`, (4) Sized `<img>` with accurate `alt`, (5) Keep DOM shallow cleanly without 10 nested `<div>` wrappers!'
          ],
          howItWorks: 'Browsers parse and style flat semantic HTML faster with out-of-the-box keyboard and accessibility behavior.',
          syntax: '<!DOCTYPE html><html lang="en">...<main><h1>Title</h1><button type="button">Action</button></main></html>',
          keyRules: ['Keep DOM depth minimal without pointless wrapper `<div>`s.', 'Run HTML validation + Lighthouse accessibility checks regularly.', 'Never strip interactive semantics when styling.'],
          commonMistakes: ['Nesting 8 empty wrapper `<div>` layers for simple margins instead of CSS `gap`/`padding`.', 'Duplicate element `id`s across repeated cards (breaks `<label for>` and `aria-labelledby`!).'],
          terminology: [{ term: 'Duplicate ID Bug', definition: 'Reusing identical `id="email"` on multiple inputs, breaking labels and anchor jumps cleanly.' }],
          code: '<main style="padding:16px;font-family:system-ui;">\n  <article style="border:1px solid #bae6fd;border-radius:12px;padding:14px;background:#fff;">\n    <h1 style="margin:0 0 6px;font-size:16px;color:#0f172a;">Clean HTML Checklist</h1>\n    <ul style="margin:0;padding-left:18px;font-size:13px;color:#334155;">\n      <li>Unique <code>id</code> per control</li>\n      <li>Native <code>&lt;button&gt;</code> &amp; <code>&lt;a&gt;</code></li>\n      <li>Shallow DOM tree</li>\n    </ul>\n  </article>\n</main>',
          expectedOutput: 'HTML5 checklist article rendered',
          lineByLine: [
            { line: '<article><h1>...</h1><ul>...</ul></article>', explanation: 'Concise 3-layer DOM tree with zero bloat.' }
          ],
          exercise: {
            title: 'Shallow Clean Product Card',
            question: 'Refactor a bloated card cleanly into `<article><h2>Starter Kit</h2><p>$29</p><a href="/buy">Buy Now</a></article>`.',
            requirements: ['Use flat article, h2, p, and anchor tag without extra wrapper divs'],
            starterCode: '<main style="padding:16px;">\n  <!-- Add lean article card -->\n</main>',
            hint: '<article><h2>Starter Kit</h2><p>$29</p><a href="/buy">Buy Now</a></article>',
            testCases: [{ input: '(none)', expectedOutput: 'Lean product card rendered' }],
            solutionCode: '<main style="padding:16px;"><article><h2>Starter Kit</h2><p>$29</p><a href="/buy">Buy Now</a></article></main>',
            solutionExplanation: 'Uses semantic tags directly with zero unnecessary wrapper divs.'
          },
          mcqs: [
            { q: 'What breaks when two cards on a page accidentally share `id="title"` or `id="email"`?', opts: ['CSS stops', 'IDs must be unique per document—`<label for="email">`, `getElementById`, and `aria-labelledby` all bind only to the FIRST duplicate!', 'Auto-renamed', 'Deletes second'], ans: 1, exp: 'Use `class` for styling multiples and unique `id`s per control.' },
            { q: 'Why does Lighthouse warn when total DOM nodes exceed ~1,500?', opts: ['Breaks HTTP', 'Large DOM trees slow initial layout, CSS selector matching, React diffing, and increase mobile RAM', 'Drops fonts', 'Stops links'], ans: 1, exp: 'Keep markup lean and paginate/virtualize massive tables.' },
            { q: 'What replaces `<div class="btn" onclick="...">Submit</div>` cleanly?', opts: ['`<span role="btn">`', '`<button type="button">Submit</button>` (or `type="submit"` inside `<form>`)', '`<p>`', '`<img alt="Submit">`'], ans: 1, exp: 'Native `<button>` handles Tab, Enter, Space, and disabled cleanly.' },
            { q: 'Which validator catches mismatched tags and invalid nesting (`<div>` inside `<p>`)?', opts: ['Prettier', 'W3C Nu HTML Validator / `html-validate`', 'ESLint only', 'Sass'], ans: 1, exp: 'Catches invalid structure before runtime hydration issues appear.' },
            { q: 'Best practice for adding gap between 3 buttons inside a toolbar?', opts: ['Wrap each in `<p>`', 'Use CSS `display: flex; gap: 8px;` directly on the container cleanly without wrapper tags', 'Add `<br>` tags', 'Use `&nbsp;&nbsp;`'], ans: 1, exp: 'CSS `gap` eliminates spacer tags.' }
          ]
        },
        {
          id: 'html-canvas-graphics',
          title: 'SVG Icons vs `<canvas>` Graphics Elements',
          chapterTitle: 'Chapter 4: Modern Architecture & Graphics',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Inline crisp vector <svg>', 'viewBox coordinate scaling', 'When to pick <canvas>', 'Accessible SVG roles'],
          shortSummary: 'Choose crisp scalable `<svg viewBox>` elements for icons, logos, and diagrams—and reserve `<canvas>` for pixel/game framebuffers.',
          whyImportant: 'Inline SVGs stay razor-sharp at any Retina DPI, inherit CSS `currentColor`, and support accessible labels cleanly.',
          realWorldUse: 'Design system icon libraries, status badges, sparklines, and brand marks across web apps.',
          explanation: [
            'Vector `<svg viewBox="0 0 24 24">` renders mathematically crisp paths at 1x, 2x, or 4x pixel densities without raster blur.',
            'Setting `stroke="currentColor"` automatically matches surrounding text/dark-mode colors, whereas `aria-hidden="true"` hides decorative icons cleanly.'
          ],
          howItWorks: 'The `viewBox="minX minY width height"` defines an internal coordinate grid that scales smoothly into whatever CSS `width`/`height` box renders it.',
          syntax: `<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">\n  <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2" />\n</svg>`,
          keyRules: ['Add `aria-hidden="true"` when adjacent text already names a button.', 'Use explicit `viewBox` on every SVG so scaling preserves proportions cleanly.'],
          commonMistakes: ['Omitting `viewBox` causes icons to clip when CSS resizes width/height.', 'Using `<canvas>` for static logos loses screen-reader clarity and crisp zoom.'],
          terminology: [
            { term: 'viewBox', definition: 'Internal SVG coordinate system `(minX minY width height)` enabling responsive vector scaling.' },
            { term: 'currentColor', definition: 'CSS keyword inheriting the element computed `color` property into SVG `stroke` or `fill`.' }
          ],
          code: `<div style="display:flex;align-items:center;gap:8px;font:600 14px system-ui;color:#0f766e">\n  <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">\n    <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2" />\n    <path d="M8 12l3 3 5-6" fill="none" stroke="currentColor" stroke-width="2" />\n  </svg>\n  <span>Verified Vector Status</span>\n</div>`,
          expectedOutput: 'Renders a crisp emerald SVG checkmark beside "Verified Vector Status".',
          lineByLine: [
            { line: 'viewBox="0 0 24 24"', explanation: 'Defines a 24x24 scalable coordinate grid cleanly.' },
            { line: 'stroke="currentColor"', explanation: 'Inherits emerald `#0f766e` text color automatically.' },
            { line: 'aria-hidden="true"', explanation: 'Hides redundant decorative icon from screen readers.' }
          ],
          exercise: {
            title: 'Accessible Inline Brand Badge',
            question: 'Build a compact SVG badge inside a flex banner with `viewBox="0 0 24 24"` and visible label.',
            requirements: ['Include inline `<svg viewBox="0 0 24 24">`', 'Mark decorative `<svg>` with `aria-hidden="true"`'],
            starterCode: `<div style="display:flex;align-items:center;gap:8px">\n  <!-- Add crisp inline SVG -->\n  <span>Live Node</span>\n</div>`,
            hint: 'Use `viewBox="0 0 24 24"` and a `<circle>` or `<path>` with `currentColor`.',
            testCases: [{ input: 'badge', expectedOutput: 'Crisp SVG icon' }],
            solutionCode: `<div style="display:flex;align-items:center;gap:8px;font:600 14px system-ui;color:#2563eb">\n  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">\n    <circle cx="12" cy="12" r="8" fill="currentColor" />\n  </svg>\n  <span>Live Node</span>\n</div>`,
            solutionExplanation: 'Inline vector scales sharply at any resolution and hides redundant glyph speech cleanly.'
          },
          mcqs: [
            { q: 'Why does resizing an `<svg>` without a `viewBox` clip instead of scaling cleanly?', opts: ['No fill color', 'The SVG lacks an internal coordinate boundary to map onto new CSS dimensions!', 'Browser blocks width', 'Needs PNG'], ans: 1, exp: '`viewBox` establishes the internal coordinate space needed to scale smoothly.' },
            { q: 'Which attribute should decorate an icon SVG positioned directly next to clear visible text like "Save"?', opts: ['`role="heading"`', '`aria-hidden="true"`', '`alt="Save"`', '`tabindex="0"`'], ans: 1, exp: 'Avoids announcing "image Save" twice.' },
            { q: 'When is `<canvas>` strictly preferable over `<svg>`?', opts: ['Navigation icons', 'Thousands of per-frame particle simulations, WebGL, or pixel-manipulation editors!', 'Company logo', 'Bar labels'], ans: 1, exp: 'DOM-heavy SVGs slow down beyond thousands of rapidly mutating nodes.' },
            { q: 'What does `stroke="currentColor"` achieve inside inline `<svg>` icons?', opts: ['Sets red ink', 'Automatically inherits CSS text `color`, adapting effortlessly to hover states and dark mode!', 'Enables click', 'Freezes size'], ans: 1, exp: 'Keeps icon color unified with surrounding CSS themes cleanly.' },
            { q: 'Why omit `alt` on `<svg>` elements?', opts: ['Forbidden globally', '`alt` only belongs on `<img>`, `<area>`, `<input type="image">`; use `aria-label` or `<title>` for standalone meaningful SVGs!', 'Breaks strokes', 'Hides colors'], ans: 1, exp: 'Validates ARIA cleanly on SVG elements.' }
          ]
        },
        {
          id: 'html-microdata-jsonld',
          title: 'Structured Data: `<script type="application/ld+json">` & Metadata',
          chapterTitle: 'Chapter 4: Modern Architecture & Graphics',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['JSON-LD script blocks', 'Schema.org Course & Article', 'Keeping visible text synced', 'Clean head metadata'],
          shortSummary: 'Attach machine-readable Schema.org JSON-LD blocks cleanly without cluttering visual DOM markup.',
          whyImportant: 'Search engines parse structured JSON-LD cleanly to render course rich snippets, breadcrumbs, and FAQs.',
          realWorldUse: 'Course pages, documentation portals, e-commerce product pages, and technical blogs.',
          explanation: [
            '`<script type="application/ld+json">` embeds non-executing structured metadata cleanly inside `<head>` or `<body>`.',
            'Never execute arbitrary user input inside JSON-LD: safely escape `<` (`\\u003c`) when serializing server strings so `</script>` cannot break out.'
          ],
          howItWorks: 'Because the script `type` is `application/ld+json` instead of JS, browsers skip execution while search crawlers parse the JSON object directly.',
          syntax: `<script type="application/ld+json">\n{"@context":"https://schema.org","@type":"Course","name":"HTML5 Track"}\n</script>`,
          keyRules: ['Structured fields must match visible page content honestly.', 'Escape `<` characters when server-rendering JSON inside HTML scripts.'],
          commonMistakes: ['Putting fake 5-star ratings into JSON-LD risks search penalties.', 'Leaving trailing commas breaks JSON parsing completely.'],
          terminology: [
            { term: 'JSON-LD', definition: 'JSON for Linking Data—embedded structured Schema.org graph understood by search engines.' },
            { term: 'XSS Script Breakout', definition: 'Vulnerability caused by unescaped `</script>` strings inside HTML `<script>` bodies.' }
          ],
          code: `<article style="font:14px system-ui;padding:12px;border:1px solid #cbd5e1;border-radius:10px">\n  <h2 style="margin:0 0 4px">HTML5 Mastery</h2>\n  <p style="margin:0;color:#475569">Structured course card paired cleanly with Schema metadata.</p>\n  <script type="application/ld+json">{"@context":"https://schema.org","@type":"Course","name":"HTML5 Mastery"}</script>\n</article>`,
          expectedOutput: 'Displays the clean visible Course article card while JSON-LD remains silently embedded.',
          lineByLine: [
            { line: '<article>', explanation: 'Presents visible course heading and summary cleanly to humans.' },
            { line: 'type="application/ld+json"', explanation: 'Non-executable MIME type holding machine-readable Schema.org JSON.' }
          ],
          exercise: {
            title: 'Course Article & Structured Summary Card',
            question: 'Render a semantic `<article>` card with `<h2>` title paired cleanly with `<time datetime="...">` publication date.',
            requirements: ['Use `<article>` and `<h2>`', 'Include semantic `<time datetime="2026-01-15">` element'],
            starterCode: `<article style="font:14px system-ui">\n  <h2>Release Notes</h2>\n  <!-- Add semantic time tag -->\n</article>`,
            hint: 'Wrap readable date text inside `<time datetime="2026-01-15">Jan 15, 2026</time>`.',
            testCases: [{ input: 'article', expectedOutput: 'Article with machine-readable time' }],
            solutionCode: `<article style="font:14px system-ui;padding:12px;border:1px solid #e2e8f0;border-radius:10px">\n  <h2 style="margin:0 0 4px">Release Notes</h2>\n  <time datetime="2026-01-15" style="color:#64748b">Jan 15, 2026</time>\n</article>`,
            solutionExplanation: 'Pairs clean human presentation with ISO `datetime` semantics.'
          },
          mcqs: [
            { q: 'Why does the browser NOT execute `<script type="application/ld+json">` as JavaScript?', opts: ['Missing `defer`', 'Its MIME type is `application/ld+json`, so browsers parse/ignore execution while crawlers inspect the JSON!', 'Sandboxed', 'Only runs on POST'], ans: 1, exp: 'Only JS MIME types execute in browsers.' },
            { q: 'Critical security step when serializing user-provided strings into inline `<script type="application/ld+json">`?', opts: ['Add CSS reset', 'Escape `<` as `\\u003c` so user data containing `</script>` cannot close the script tag (XSS)!', 'Use `var`', 'Minify whitespace'], ans: 1, exp: 'Standard HTML script-breakout defense.' },
            { q: 'What does Google require for rich-result eligibility on structured data?', opts: ['Hidden spam tags', 'Structured data claims must honestly match visible content on the page!', 'At least 5 scripts', 'Must use XML'], ans: 1, exp: 'Hidden/misleading schema violates rich-result guidelines.' },
            { q: 'Why does `<time datetime="2026-03-01">March 1</time>` help machines?', opts: ['Adds clock icon', 'Machine parsers read unambiguous ISO-8601 `datetime` cleanly while humans see friendly locale formatting!', 'Sorts DOM', 'Loads font'], ans: 1, exp: 'Clean separation of display string and ISO date.' },
            { q: 'Why prefer JSON-LD over inline `itemprop` microdata across every HTML tag?', opts: ['Microdata is illegal', 'JSON-LD decouples schema maintenance cleanly from DOM refactors and CSS layout markup!', 'Smaller HTTP header', 'Works offline'], ans: 1, exp: 'Changing UI grid markup never accidentally breaks schema hierarchy.' }
          ]
        },
        {
          id: 'html-i18n-rtl-ruby',
          title: 'Internationalization: `lang`, `dir="rtl"`, `<bdi>` & `<ruby>`',
          chapterTitle: 'Chapter 4: Modern Architecture & Graphics',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Document and inline lang=""', 'Logical flow dir="rtl" vs auto', 'Bi-directional isolation <bdi>', 'CJK <ruby> phonetic annotations'],
          shortSummary: 'Author globally resilient HTML supporting multiple languages, mixed LTR/RTL usernames via `<bdi>`, and automatic pronunciation cues.',
          whyImportant: 'Without `lang` and `<bdi>`, screen readers pick wrong accents and mixed Arabic/English strings scramble punctuation.',
          realWorldUse: 'Global SaaS dashboards, multilingual comment threads, social usernames, and educational apps.',
          explanation: [
            'Always set root `<html lang="en">` (and inline `<span lang="es">Hola</span>` when switching languages) so TTS voices pronounce text accurately.',
            '`<bdi>` isolates user-supplied text whose writing direction is unknown—preventing trailing colons or badges from jumping sides inside mixed-script sentences.'
          ],
          howItWorks: 'The Unicode Bidirectional Algorithm consults `<bdi>` boundaries to resolve strong RTL/LTR character runs locally without spilling into surrounding punctuation.',
          syntax: `<p>User: <bdi dir="auto">العميل</bdi> — 5 posts</p>`,
          keyRules: ['Wrap dynamic foreign/user names inside `<bdi>` cleanly.', 'Pair HTML `dir="rtl"` with CSS logical properties (`margin-inline-start`) cleanly.'],
          commonMistakes: ['Using inline CSS `unicode-bidi` instead of semantic `<bdi>` and `dir` attributes.', 'Leaving `<html lang="en">` blank breaks screen-reader voice detection.'],
          terminology: [
            { term: '<bdi>', definition: 'Bidirectional Isolate element preventing user text direction from scrambling neighboring punctuation.' },
            { term: 'dir="auto"', definition: 'Lets the browser infer LTR vs RTL cleanly from the first strong character.' }
          ],
          code: `<div style="font:14px system-ui;padding:12px;border:1px solid #cbd5e1;border-radius:10px">\n  <p style="margin:0 0 6px">Reviewer: <bdi dir="auto">يوسف</bdi> (Score: 98)</p>\n  <p lang="ja" style="margin:0"><ruby>東京<rt>とうきょう</rt></ruby> Hub</p>\n</div>`,
          expectedOutput: 'Isolates mixed Arabic name cleanly with "(Score: 98)" intact and displays phonetic ruby text.',
          lineByLine: [
            { line: '<bdi dir="auto">يوسف</bdi>', explanation: 'Isolates RTL username so "(Score: 98)" stays cleanly ordered.' },
            { line: '<ruby>東京<rt>とうきょう</rt></ruby>', explanation: 'Renders pronunciation annotation above kanji.' }
          ],
          exercise: {
            title: 'Bi-Directional Safe Comment Row',
            question: 'Render two comment meta lines isolating dynamic usernames safely using `<bdi>` tags.',
            requirements: ['Wrap username inside `<bdi>`', 'Include readable message count next to it'],
            starterCode: `<p style="font:14px system-ui">\n  Author: <!-- isolate name --> — 4 replies\n</p>`,
            hint: 'Wrap the author string in `<bdi dir="auto">...</bdi>`.',
            testCases: [{ input: 'bdi', expectedOutput: 'Isolated author name' }],
            solutionCode: `<p style="font:14px system-ui;padding:10px;border:1px solid #e2e8f0;border-radius:8px">\n  Author: <bdi dir="auto">سارة</bdi> — 4 replies\n</p>`,
            solutionExplanation: 'Prevents the em-dash and "4 replies" from jumping positions in RTL strings.'
          },
          mcqs: [
            { q: 'Why does `<bdi>` prevent scrambled punctuation when rendering user comments containing Arabic/Hebrew names in English pages?', opts: ['Translates automatically', 'It creates a bidirectional isolation boundary so mixed RTL/LTR runs never corrupt adjacent colons/numbers!', 'Locks monospace font', 'Strips symbols'], ans: 1, exp: 'Stops directional bleed cleanly in HTML.' },
            { q: 'Effect of omitting `lang="en"` on `<html>` (or inline spans switching languages)?', opts: ['Zero effect', 'Screen readers use default OS pronunciation, mangling foreign words, and auto-hyphenation/translation fail!', 'CSS stops loading', 'Forms disable'], ans: 1, exp: 'TTS engines rely directly on `lang` attributes.' },
            { q: 'When should `dir="rtl"` live on `<html>` rather than inside CSS `direction: rtl;`?', opts: ['Prefer CSS always', 'Directionality is semantic content structure—set `dir` in HTML so copy/paste, scrollbars, and assistive tech know layout direction immediately!', 'CSS ignores RTL', 'Only works in Safari'], ans: 1, exp: 'Semantic HTML `dir` works even before external CSS loads.' },
            { q: 'Purpose of `<rt>` nested inside `<ruby>`?', opts: ['Right-align table', 'Provides ruby phonetic/furigana pronunciation text rendered above/beside base characters!', 'Runtime telemetry', 'Reset timer'], ans: 1, exp: 'Standard semantic tag for ruby annotations.' },
            { q: 'What does `dir="auto"` do on `<input>` or `<bdi>`?', opts: ['Rotates layout randomly', 'Detects direction cleanly from the element’s first strong directional character!', 'Disables keyboard', 'Forces uppercase'], ans: 1, exp: 'Ideal for user-submitted input whose script is unknown upfront.' }
          ]
        },
        {
          id: 'html-forms-file-uploads',
          title: 'File Uploads (`<input type="file">`, `accept`, `enctype`)',
          chapterTitle: 'Chapter 4: Modern Architecture & Graphics',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['multipart/form-data encoding', 'MIME accept filters & multiple', 'capture on mobile cameras', 'Server verification rule'],
          shortSummary: 'Configure `<form enctype="multipart/form-data">` and `<input type="file" accept>` cleanly for binary uploads across mobile & desktop.',
          whyImportant: 'Sending `<input type="file">` with default `application/x-www-form-urlencoded` only uploads the filename string, corrupting uploads silently!',
          realWorldUse: 'Profile avatar pickers, invoice PDF uploads, and support ticket attachments.',
          explanation: [
            'Forms uploading files MUST specify `method="post" enctype="multipart/form-data"` so binary file bytes transmit intact.',
            'Treat `accept=".png,.jpg,image/*"` purely as a helpful picker UX filter—always verify MIME bytes and file sizes on the backend!'
          ],
          howItWorks: '`multipart/form-data` splits form fields and binary file payloads into boundary-separated MIME parts cleanly over HTTP POST.',
          syntax: `<form method="post" enctype="multipart/form-data">\n  <label for="av">Avatar</label>\n  <input id="av" name="avatar" type="file" accept="image/png,image/jpeg" required />\n</form>`,
          keyRules: ['Always use `method="post"` + `enctype="multipart/form-data"` for native file forms.', 'Pair `<label for="...">` cleanly so screen readers name the file control.'],
          commonMistakes: ['Forgetting `enctype="multipart/form-data"` causes servers to receive empty file fields.', 'Relying on client `accept` alone without server-side magic-byte checks.'],
          terminology: [
            { term: 'multipart/form-data', definition: 'Form encoding splitting binary file buffers and text inputs into boundary-delimited parts.' },
            { term: 'accept attribute', definition: 'Hints OS file pickers on allowed file extensions or MIME families.' }
          ],
          code: `<form method="post" enctype="multipart/form-data" style="font:14px system-ui;padding:12px;border:1px solid #cbd5e1;border-radius:10px;display:grid;gap:8px">\n  <label for="doc" style="font-weight:600">Upload Receipt (PDF / PNG)</label>\n  <input id="doc" name="receipt" type="file" accept=".pdf,image/png" multiple />\n  <small style="color:#64748b">Max 5 MB per file. Multiple files enabled.</small>\n</form>`,
          expectedOutput: 'Renders an accessible multi-file picker configured with `multipart/form-data` and helper caption.',
          lineByLine: [
            { line: 'enctype="multipart/form-data"', explanation: 'Transmits binary file streams properly over POST.' },
            { line: 'accept=".pdf,image/png" multiple', explanation: 'Filters picker to PDF/PNG and permits multi-file selection.' }
          ],
          exercise: {
            title: 'Accessible Avatar Upload Form',
            question: 'Create a semantic POST upload form with `enctype="multipart/form-data"`, labeled `type="file"`, and `accept="image/*"`.',
            requirements: ['Set `method="post"` and `enctype="multipart/form-data"`', 'Connect `<label for>` to `<input type="file">`'],
            starterCode: `<form>\n  <!-- Add file label and input -->\n</form>`,
            hint: 'Include `accept="image/*"` on the `<input type="file">` element.',
            testCases: [{ input: 'upload', expectedOutput: 'Multipart image form' }],
            solutionCode: `<form method="post" enctype="multipart/form-data" style="font:14px system-ui;display:grid;gap:8px">\n  <label for="photo">Profile Photo</label>\n  <input id="photo" name="photo" type="file" accept="image/*" required />\n</form>`,
            solutionExplanation: 'Ensures both clean multipart POST encoding and accessible label association.'
          },
          mcqs: [
            { q: 'What happens if a `<form>` submits `<input type="file">` WITHOUT `enctype="multipart/form-data"`?', opts: ['Uploads faster', 'Only the plain filename text is sent—actual binary file bytes are NEVER transmitted!', 'Auto-zips file', 'Refuses POST'], ans: 1, exp: 'Default urlencoded encoding cannot carry binary streams cleanly.' },
            { q: 'Why must backend servers ALWAYS re-validate file type and bytes even when `<input accept=".png">` is present?', opts: ['CSS changes MIME', 'Any user can toggle "All Files" in OS dialogs or send raw HTTP POST payloads directly!', 'Faster disk write', 'Only checks PNG header'], ans: 1, exp: '`accept` is a client UX hint, never a security boundary.' },
            { q: 'Which attribute lets users pick 3 images at once inside one `<input type="file">`?', opts: ['`count="3"`', '`multiple`', '`batch`', '`array`'], ans: 1, exp: 'Boolean `multiple` enables multi-file selection.' },
            { q: 'How can `method="get"` handle `enctype="multipart/form-data"`?', opts: ['Works identically', 'It cannot—binary multipart upload payloads require `method="post"`!', 'Encrypts URL', 'Drops query'], ans: 1, exp: 'URL query strings cannot hold multipart HTTP bodies.' },
            { q: 'How do you associate a custom file-picker caption with screen readers cleanly?', opts: ['Nest hidden divs', 'Bind `<label for="id">` cleanly to `<input id="..." type="file">` or add descriptive `<small>` referenced via `aria-describedby`!', 'Use placeholder', 'Add `title`'], ans: 1, exp: 'Standard explicit label and helper-text wiring.' }
          ]
        }
      ]
    },
    {
      id: 'html-m5-projects-interview',
      title: 'Module 5: Projects & Frontend HTML5 Interview Prep',
      description: 'Senior HTML5/accessibility interview prep plus Beginner, Intermediate, and Capstone HTML5 mobile/web projects.',
      topics: [
        {
          id: 'html-interview-prep',
          title: 'Top HTML5 Interview Questions (DOCTYPE, Semantics, Forms, Scripts, ARIA)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Quirks Mode vs <!DOCTYPE html>', 'defer vs async vs module', '<a> vs <button>, readonly vs disabled', 'data-*, <template>, and inert'],
          shortSummary: 'Synthesize core HTML5 architecture questions cleanly: parser/Quirks Mode, resource deferral ordering, semantic accessibility contracts, and safe form serialization.',
          whyImportant: 'Frontend technical interviews test practical HTML edge cases—never dismissing HTML as "just tags"!',
          realWorldUse: 'Frontend/Full-stack technical screens and accessibility code reviews.',
          explanation: [
            'Interviewers consistently test: why `<!DOCTYPE html>` prevents Quirks Mode, why `defer` beats `async` for bundle order, `readonly` vs `disabled` form payload behavior, `<button>` vs `<a href>`, and First Rule of ARIA.'
          ],
          howItWorks: 'Browser engine combines HTML5 tokenization + DOM + Accessibility Object Model (AOM) simultaneously.',
          syntax: '<!-- Key trio: DOCTYPE + defer/module + semantic landmarks -->',
          keyRules: ['Know exact differences: `readonly` submits vs `disabled` omits; `defer` ordered vs `async` unordered.', 'Know `alt=""` decorative vs omitted `alt` filename bug.', 'Explain why `<dialog>.showModal()` beats manual `z-index` traps.'],
          commonMistakes: ['Saying `type="number"` works best for ZIP/OTP fields (strips leading zeros!).', 'Saying `async` guarantees declaration execution order (`defer` does, `async` does not!).'],
          terminology: [{ term: 'AOM (Accessibility Tree)', definition: 'Parallel tree derived from HTML semantics exposing roles, names, and states to assistive software.' }],
          code: '<main style="padding:16px;font-family:system-ui;font-size:13px;">\n  <h1 style="margin:0 0 8px;font-size:16px;color:#0369a1;">HTML5 Interview Quick-Ref</h1>\n  <ol style="margin:0;padding-left:18px;color:#0f172a;line-height:1.6;">\n    <li><code>&lt;!DOCTYPE html&gt;</code> enforces Standards Mode.</li>\n    <li><code>readonly</code> submits; <code>disabled</code> does NOT.</li>\n    <li><code>defer</code> executes ordered; <code>async</code> runs on arrival.</li>\n  </ol>\n</main>',
          expectedOutput: 'HTML5 interview reference rendered',
          lineByLine: [
            { line: 'HTML5 Interview Quick-Ref', explanation: 'Summarizes top browser parsing and form submission rules.' }
          ],
          exercise: {
            title: 'Accessible Skip-Link Page Header',
            question: 'Create `<header><a href="#main-content">Skip to main content</a></header><main id="main-content" tabindex="-1"><h1>Docs</h1></main>` cleanly.',
            requirements: ['Bind skip link href="#main-content" to <main id="main-content" tabindex="-1">'],
            starterCode: '<div>\n  <!-- Add skip link header + focusable main -->\n</div>',
            hint: '<header><a href="#main-content">Skip to main content</a></header><main id="main-content" tabindex="-1"><h1>Docs</h1></main>',
            testCases: [{ input: '(none)', expectedOutput: 'Skip link layout rendered' }],
            solutionCode: '<header><a href="#main-content">Skip to main content</a></header><main id="main-content" tabindex="-1"><h1>Docs</h1></main>',
            solutionExplanation: '`tabindex="-1"` on `<main>` ensures Safari/Chrome actually move keyboard focus cleanly when the skip link activates!'
          },
          mcqs: [
            { q: 'Why add `tabindex="-1"` onto `<main id="main-content">` for a "Skip to main content" link?', opts: ['Adds Tab stop', 'Lets browsers move focus programmatically straight onto `<main>` when `#main-content` hash activates!', 'Hides header', 'Enables scroll'], ans: 1, exp: 'Standard WCAG pattern for non-interactive landmark jump targets.' },
            { q: 'What happens if you attach `integrity` on `<script>` without `crossorigin="anonymous"` on a third-party CDN?', opts: ['Same safety', 'SRI fails or blocks cleanly because CORS is required to inspect cross-origin script bytes', 'Caches twice', 'Skips execution silently'], ans: 1, exp: 'Always include `crossorigin="anonymous"` alongside SRI hashes.' },
            { q: 'Which script attribute executes scripts strictly in HTML document order right before `DOMContentLoaded`?', opts: ['`async`', '`defer` (or `type="module"`)', '`preload`', '`nomodule`'], ans: 1, exp: '`defer` preserves order while downloading non-blockingly.' },
            { q: 'When is `<input type="email" readonly>` submitted inside `<form>` vs `disabled`?', opts: ['Neither', '`readonly` submits `"email=..."`; `disabled` sends nothing', 'Both', '`disabled` only'], ans: 1, exp: 'Disabled controls never serialize on form submission.' },
            { q: 'Which image optimization causes LCP regression if added carelessly to the hero banner?', opts: ['`width` + `height`', '`loading="lazy"`', '`decoding="async"`', '`alt` text'], ans: 1, exp: 'Never lazy-load above-the-fold hero images!' }
          ]
        },
        {
          id: 'html-project-beginner',
          title: 'Project 1 (Beginner): Semantic Developer Portfolio Profile Card',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['Semantic <article>/<header>/<footer>', '<dl> metrics summary + <time>', 'Accessible links & descriptive alt', 'Mobile-first card flow'],
          shortSummary: 'Assemble a clean semantic developer profile card combining `<article>`, sequential headings, `<dl>` skill metrics, and accessible social links.',
          whyImportant: 'Applies clean HTML structure directly to a practical component with zero unnecessary divs or accessibility defects.',
          realWorldUse: 'Author bios, speaker directory cards, and GitHub-style profile headers.',
          explanation: [
            'Combine `<article>`, `<header>`, `<dl>/<dt>/<dd>`, `<time>`, and `<nav aria-label="Social">` into a crisp, semantic mobile profile component.'
          ],
          howItWorks: 'Renders crisp in the Mobile Screen with clean screen-reader navigation.',
          syntax: '<article><header><h1>Ada</h1></header><dl>...</dl></article>',
          keyRules: ['Follow sequential heading levels.', 'Use `<dl>` for paired stats instead of fake paragraphs.', 'Label link navigation explicitly.'],
          commonMistakes: ['Putting `<div>` clickable icons without visible text or `aria-label`.', 'Skipping `<h1>` and starting straight at `<h3>`.'],
          terminology: [{ term: 'Component Landmarks', definition: 'Semantic grouping tags (`article`, `header`, `footer`) inside self-contained cards.' }],
          code: '<main style="padding:16px;font-family:system-ui;">\n  <article style="border:1px solid #bae6fd;border-radius:16px;padding:16px;background:#fff;">\n    <header style="margin-bottom:12px;">\n      <h1 style="margin:0;font-size:18px;color:#0f172a;">Ada Lovelace</h1>\n      <p style="margin:2px 0 0;font-size:12px;color:#0284c7;">Systems &amp; Web Engineer</p>\n    </header>\n    <dl style="margin:0 0 12px;display:grid;grid-template-columns:1fr 1fr;gap:8px;background:#f8fafc;padding:10px;border-radius:10px;font-size:12px;">\n      <div><dt style="color:#64748b;">Tracks</dt><dd style="margin:0;font-weight:700;">14 Web</dd></div>\n      <div><dt style="color:#64748b;">Joined</dt><dd style="margin:0;font-weight:700;"><time datetime="2026-01">Jan 2026</time></dd></div>\n    </dl>\n    <nav aria-label="Links" style="display:flex;gap:10px;font-size:12px;">\n      <a href="#work" style="color:#0284c7;font-weight:700;">Projects</a>\n      <a href="mailto:ada@example.dev" style="color:#475569;">Contact</a>\n    </nav>\n  </article>\n</main>',
          expectedOutput: 'Semantic developer profile card rendered',
          lineByLine: [
            { line: '<article><header>...<dl>...<nav>', explanation: 'Self-contained semantic card with structured metadata.' }
          ],
          exercise: {
            title: 'Developer Bio Card',
            question: 'Create an `<article>` profile containing `<h1>Sam</h1>`, a `<dl>` with `<dt>Role</dt><dd>Frontend</dd>`, and `<a href="#work">Work</a>`.',
            requirements: ['Use article, h1, dl/dt/dd, and a[href]'],
            starterCode: '<main style="padding:16px;">\n  <!-- Build profile article -->\n</main>',
            hint: '<main><article><h1>Sam</h1><dl><dt>Role</dt><dd>Frontend</dd></dl><a href="#work">Work</a></article></main>',
            testCases: [{ input: '(none)', expectedOutput: 'Bio card rendered' }],
            solutionCode: '<main style="padding:16px;"><article><h1>Sam</h1><dl><dt>Role</dt><dd>Frontend</dd></dl><a href="#work">Work</a></article></main>',
            solutionExplanation: 'Clean HTML5 semantics with zero unneeded wrapper clutter.'
          },
          mcqs: [
            { q: 'Why wrap an `<h1>` + subtitle inside `<article><header>` cleanly?', opts: ['No reason', 'Groups introductory header content of that `<article>` cleanly for outlines', 'Adds border', 'Forces flex'], ans: 1, exp: '`<header>` scopes naturally to its nearest `<article>`/`<section>` or page.' },
            { q: 'Which element marks `"Jan 2026"` cleanly for machines?', opts: ['`<span date>`', '`<time datetime="2026-01">Jan 2026</time>`', '`<b>`', '`<data>`'], ans: 1, exp: 'Standard ISO `datetime` tagging.' },
            { q: 'Why use `<dl>` for the 2-item metric block (`Tracks: 14`) instead of bare `<div>`s?', opts: ['Smaller size', 'Conveys explicit label-value term relationship to screen readers', 'Saves CSS', 'Avoids margins'], ans: 1, exp: 'Key-value semantics aid navigation.' },
            { q: 'Note valid `<dl>` grouping: can a `<div>` wrap `<dt>` + `<dd>` pairs for CSS Grid cards?', opts: ['Forbidden in HTML5', 'Yes! HTML5 explicitly allows `<div>` inside `<dl>` solely to group `<dt>`+`<dd>` pairs!', 'Only `<span>`', 'Breaks DOM'], ans: 1, exp: 'Spec explicitly permits `<dl><div><dt/><dd/></div></dl>` for styling grids cleanly!' },
            { q: 'What link type launches the user\'s mail client cleanly?', opts: ['`<a href="email://...">`', '`<a href="mailto:ada@example.dev">`', '`type="email"` on `<a>`', '`<mail>`'], ans: 1, exp: '`mailto:` opens default email handler.' }
          ]
        },
        {
          id: 'html-project-intermediate',
          title: 'Project 2 (Intermediate): Accessible Mobile Checkout & Validation Form',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['Explicit labels + autocomplete tokens', '<fieldset>/<legend> payment choice radios', 'inputmode="numeric" card/ZIP fields', '<output> order total + button type discipline'],
          shortSummary: 'Build a complete accessible mobile checkout form with grouped payment `<fieldset>/<legend>`, `autocomplete` autofill tokens, `inputmode="numeric"`, and clear `<output>` summary.',
          whyImportant: 'Checkout conversion drops sharply on mobile when virtual keyboards lack `email`/`numeric` hints or broken `<label>`s frustrate screen readers.',
          realWorldUse: 'SaaS subscription upgrades, Stripe-style checkout sheets, and booking apps.',
          explanation: [
            'Combine `<label for>`, `<fieldset>/<legend>` for radio shipping choices, `autocomplete="cc-name"` / `inputmode="numeric"`, `readonly` promo summary, and explicit `<button type="submit">`. '
          ],
          howItWorks: 'Every input links clearly to labels, mobile keyboards adapt per field, and constraints validate cleanly.',
          syntax: '<fieldset><legend>Tier</legend><label><input type="radio" name="tier" value="pro" checked /> Pro</label></fieldset>',
          keyRules: ['Give radio groups identical `name="tier"` inside `<fieldset><legend>`.', 'Avoid `type="number"` for card/postal codes (`inputmode="numeric"`!).', 'Make submit CTA `<button type="submit">`.'],
          commonMistakes: ['Giving each radio button a different `name=` (so all radios become selectable simultaneously!).', 'Wrapping radios without `<fieldset>/<legend>`.'],
          terminology: [{ term: 'Radio Name Grouping', definition: 'Shared `name="..."` attribute linking mutually exclusive `<input type="radio">` options.' }],
          code: '<main style="padding:14px;font-family:system-ui;font-size:13px;">\n  <form style="display:flex;flex-direction:column;gap:10px;background:#fff;border:1px solid #cbd5e1;border-radius:14px;padding:14px;">\n    <h1 style="margin:0;font-size:16px;">Checkout</h1>\n    <div>\n      <label for="buyer" style="display:block;font-weight:700;font-size:12px;margin-bottom:4px;">Receipt Email</label>\n      <input id="buyer" name="email" type="email" autocomplete="email" required placeholder="dev@site.io" style="width:100%;box-sizing:border-box;padding:8px;border:1px solid #cbd5e1;border-radius:8px;" />\n    </div>\n    <fieldset style="border:1px solid #e2e8f0;border-radius:8px;padding:8px 10px;">\n      <legend style="font-size:12px;font-weight:700;">Plan</legend>\n      <label style="margin-right:12px;"><input type="radio" name="plan" value="m" checked /> Monthly</label>\n      <label><input type="radio" name="plan" value="y" /> Yearly</label>\n    </fieldset>\n    <div style="display:flex;justify-content:space-between;align-items:center;">\n      <span style="font-size:12px;color:#475569;">Total: <output name="total" style="font-weight:700;color:#0f172a;">$19.00</output></span>\n      <button type="submit" style="background:#0284c7;color:#fff;border:0;padding:9px 14px;border-radius:8px;font-weight:700;">Pay Now</button>\n    </div>\n  </form>\n</main>',
          expectedOutput: 'Accessible checkout form rendered',
          lineByLine: [
            { line: '<fieldset><legend>Plan</legend>...', explanation: 'Pairs radio inputs with group title cleanly.' },
            { line: '<output name="total">$19.00</output>', explanation: 'Exposes computed summary text cleanly.' }
          ],
          exercise: {
            title: 'Accessible Radio Plan Form',
            question: 'Create a `<form>` with `<fieldset><legend>Shipping</legend>` containing two radios (`name="ship"`, `Standard` and `Express`) and a `<button type="submit">Order</button>`.',
            requirements: ['Use form, fieldset, legend, two same-name radios, and submit button'],
            starterCode: '<form style="padding:16px;">\n  <!-- Add shipping fieldset and Order button -->\n</form>',
            hint: '<form><fieldset><legend>Shipping</legend><label><input type="radio" name="ship" value="std" checked /> Standard</label><label><input type="radio" name="ship" value="exp" /> Express</label></fieldset><button type="submit">Order</button></form>',
            testCases: [{ input: '(none)', expectedOutput: 'Shipping radio form rendered' }],
            solutionCode: '<form style="padding:16px;"><fieldset><legend>Shipping</legend><label><input type="radio" name="ship" value="std" checked /> Standard</label><label><input type="radio" name="ship" value="exp" /> Express</label></fieldset><button type="submit">Order</button></form>',
            solutionExplanation: 'Mutual exclusion works natively via matching `name="ship"` inside `<fieldset>`.'
          },
          mcqs: [
            { q: 'Why do two radio buttons fail to toggle each other exclusively if one uses `name="opt1"` and `name="opt2"`?', opts: ['Missing id', 'Radio exclusivity is grouped solely by matching `name` attributes!', 'Needs JS', 'Different values'], ans: 1, exp: 'Give every option in one radio set identical `name="..."` and distinct `value="..."`.' },
            { q: 'Why keep `autocomplete="email"` on checkout receipt inputs?', opts: ['Validates regex', 'Lets password managers and OS autofill populate accurate emails in one tap on mobile', 'Encrypts value', 'Hides placeholder'], ans: 1, exp: 'Dramatically reduces mobile checkout dropoff.' },
            { q: 'What value attribute on a checked radio button (`<input type="radio" name="plan">`) gets submitted if `value="..."` is omitted?!', opts: ['Empty string', '`"on"` (default HTML checkbox/radio string when `value` isn’t provided!!)', 'Label text', 'True'], ans: 1, exp: 'Always supply explicit `value="monthly"`!' },
            { q: 'Why wrap inline `<input type="radio">` inside `<label>...</label>`?', opts: ['Required by CSS', 'Clicking anywhere on the text toggles the small radio circle, doubling mobile tap accuracy', 'Skips `for` bug', 'Auto-checks first'], ans: 1, exp: 'Improves mobile ergonomics immediately.' },
            { q: 'Which `<output>` element semantics apply to live order summaries?', opts: ['Hidden value', 'Implicit `role="status"` semantics exposing computed checkout totals cleanly', 'Only numbers', 'Readonly text'], ans: 1, exp: 'Associates dynamic form calculation results natively.' }
          ]
        },
        {
          id: 'html-project-capstone',
          title: 'Project 3 (Capstone): Complete Accessible Mobile Docs & Status Dashboard',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 10,
          subtopics: ['Full landmark hierarchy + skip link', 'Data table with caption + col/row scope', 'Native <details> FAQ + <meter> SLO bar', 'Zero-bloat responsive mobile markup'],
          shortSummary: 'Unite every HTML5 pillar cleanly into an accessible Service Status Dashboard featuring landmarks, live `<role="status">` summary, `<meter>` SLA gauges, `<th scope>` table, and native `<details>` incident history.',
          whyImportant: 'Demonstrates complete production markup uniting semantic layout, tabular data, native widgets, and WCAG structure without any bloated JS widgets.',
          realWorldUse: 'Status pages (`status.company.com`), SaaS observability overview screens, and developer portals.',
          explanation: [
            'Architecture combines `<header><nav aria-label="Status">`, `<main>` containing `<p role="status">`, an operational `<table>` with `<caption>` and `<th scope>`, `<meter>` latency gauge, `<details>` past incident accordion, and `<footer>`. '
          ],
          howItWorks: 'Every section serves clear landmarks and works identically with mouse, touch, keyboard Tab, and screen reader.',
          syntax: '<header>...</header><main><h1>Status</h1><table>...</table><details>...</details></main><footer>...</footer>',
          keyRules: ['Preserve single `<main>`, sequential headings (`h1 -> h2`), and `scope` on table headers.', 'Escape all code entities (`&lt;`, `&amp;`) cleanly.', 'No orphaned interactive `<div>` elements anywhere.'],
          commonMistakes: ['Putting dashboard KPI cards inside `<table>` layout instead of CSS Flexbox/Grid.', 'Forgetting `aria-live="polite"` on dynamic status summaries.'],
          terminology: [{ term: 'Landmark Complete Architecture', definition: 'Full page covered cleanly by `<header>`, `<nav>`, `<main>`, and `<footer>` with zero orphaned top-level content.' }],
          code: '<div style="font-family:system-ui;background:#f8fafc;min-height:100%;">\n  <header style="background:#0f172a;color:#fff;padding:12px 16px;display:flex;justify-content:space-between;align-items:center;">\n    <strong style="font-size:14px;">CloudPulse Status</strong>\n    <nav aria-label="Primary"><a href="#incidents" style="color:#38bdf8;font-size:12px;text-decoration:none;">History</a></nav>\n  </header>\n  <main style="padding:14px;display:flex;flex-direction:column;gap:12px;">\n    <p role="status" aria-live="polite" style="margin:0;padding:10px 12px;border-radius:10px;background:#ecfdf5;color:#065f46;font-size:12px;font-weight:700;">All 3 regions operational &bull; 99.98% SLA</p>\n    <meter value="99.98" min="90" max="100" low="95" high="99" optimum="100" style="width:100%;">99.98%</meter>\n    <table style="width:100%;border-collapse:collapse;background:#fff;border-radius:10px;overflow:hidden;font-size:12px;">\n      <caption style="text-align:left;font-weight:700;margin-bottom:6px;">Core Regions</caption>\n      <thead><tr style="background:#e0f2fe;color:#0369a1;"><th scope="col" style="padding:8px;text-align:left;">Region</th><th scope="col" style="padding:8px;text-align:left;">p95</th></tr></thead>\n      <tbody><tr><th scope="row" style="padding:8px;text-align:left;">US-East</th><td style="padding:8px;">14ms</td></tr></tbody>\n    </table>\n    <details id="incidents" style="background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:10px;font-size:12px;">\n      <summary style="font-weight:700;cursor:pointer;">Recent Incident Log (0 Active)</summary>\n      <p style="margin:6px 0 0;color:#475569;">Resolved maintenance <time datetime="2026-05-01">May 1</time>.</p>\n    </details>\n  </main>\n  <footer style="padding:10px 16px;font-size:11px;color:#64748b;">Semantic HTML5 Capstone</footer>\n</div>',
          expectedOutput: 'Complete semantic Status Dashboard rendered',
          lineByLine: [
            { line: '<header><nav> ... <main> ... <footer>', explanation: 'Top-level landmarks wrap the entire mobile page cleanly.' },
            { line: '<table> + <meter> + <details>', explanation: 'Unites semantic tabular data, range telemetry, and zero-JS disclosure cleanly.' }
          ],
          exercise: {
            title: 'Status Dashboard Core',
            question: 'Assemble `<header><strong>API</strong></header><main><p role="status">OK</p><table><caption>Nodes</caption><thead><tr><th scope="col">Host</th></tr></thead><tbody><tr><td>edge-1</td></tr></tbody></table></main><footer>v1</footer>` cleanly.',
            requirements: ['Include header, main, role="status", accessible table, and footer'],
            starterCode: '<div>\n  <!-- Assemble semantic dashboard -->\n</div>',
            hint: '<header><strong>API</strong></header><main><p role="status">OK</p><table><caption>Nodes</caption><thead><tr><th scope="col">Host</th></tr></thead><tbody><tr><td>edge-1</td></tr></tbody></table></main><footer>v1</footer>',
            testCases: [{ input: '(none)', expectedOutput: 'Dashboard rendered cleanly' }],
            solutionCode: '<header><strong>API</strong></header><main><p role="status">OK</p><table><caption>Nodes</caption><thead><tr><th scope="col">Host</th></tr></thead><tbody><tr><td>edge-1</td></tr></tbody></table></main><footer>v1</footer>',
            solutionExplanation: 'Combines semantic page landmarks and accessible data markup cleanly.'
          },
          mcqs: [
            { q: 'Why wrap an external incident feed or status table in semantic landmarks instead of all `<div>`s?', opts: ['Smaller JS', 'Enables assistive tech landmark jumping (`header` / `main` / `footer`) and search indexing clarity', 'Faster TLS', 'Adds padding'], ans: 1, exp: 'Landmarks expose instant page map navigation.' },
            { q: 'In the capstone table, why use `<th scope="row">US-East</th>` on the first cell of body rows?', opts: ['Font bold only', 'Identifies `"US-East"` as the row header naming every metric horizontally along that row!', 'Prevents wrap', 'Required by Flexbox'], ans: 1, exp: 'Both column (`scope="col"`) and row (`scope="row"`) headers give full cell context.' },
            { q: 'Why does `<details id="incidents">` target cleanly when clicking `<a href="#incidents">`?', opts: ['Needs JS', 'Standard HTML anchor fragments jump directly to matching `id` elements natively', 'Needs `showModal`', 'Only `<section>` works'], ans: 1, exp: 'Fragment URLs `#id` scroll natively with zero JS.' },
            { q: 'Note on `<meter value="99.98" min="90" max="100" low="95" high="99" optimum="100">`: what color zone does 99.98 get?', opts: ['Red error', 'Green optimal (because 99.98 matches the `optimum="100"` side above `high="99"`!)', 'Gray', 'Blue'], ans: 1, exp: '`high="99"` with `optimum="100"` marks `99..100` as optimal green and `< 95` as warning/critical!' },
            { q: 'What guarantees top-level elements sit inside semantic regions in WCAG landmark audits?', opts: ['Only `<span>`', 'Every visible element lives inside `<header>`, `<nav>`, `<main>`, `<aside>`, or `<footer>` cleanly', 'Putting `<footer>` in `<main>`', 'Using inline styles'], ans: 1, exp: 'Zero orphaned content outside landmarks satisfies accessibility audits cleanly.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'html-proj-profile',
      title: 'Semantic Mobile Developer Profile Card',
      difficulty: 'Beginner',
      overview: 'Build a semantic `<article>` card using sequential headings, `<dl>/<dt>/<dd>` metadata pairs, `<time>`, and accessible navigation.',
      objectives: ['Replace div clutter with clean HTML5 landmarks', 'Link ISO timestamps and mailto/nav links'],
      requiredConcepts: ['<article>', '<dl>/<dt>/<dd>', '<time datetime>', '<nav aria-label>'],
      steps: ['Create `<article><header><h1>` structure.', 'Add `<dl>` key-value stats grid.', 'Wire `<nav aria-label>` action links cleanly.'],
      sourceCode: '<main style="padding:16px;font-family:system-ui;"><article style="border:1px solid #bae6fd;border-radius:14px;padding:16px;background:#fff;"><h1 style="margin:0 0 6px;font-size:18px;">Ada Lovelace</h1><dl style="margin:0 0 10px;"><dt>Specialty</dt><dd style="margin:0;color:#0284c7;">HTML5 &amp; Systems</dd></dl><a href="mailto:ada@dev.io">Email</a></article></main>',
      expectedResult: 'Semantic mobile profile card rendered',
      explanation: 'Demonstrates lean, screen-reader-friendly card markup cleanly.',
      extensions: ['Add responsive `<picture>` portrait with explicit `width`/`height` for 0 CLS.', 'Include JSON-LD `Person` schema block.'],
      languageLabel: 'HTML'
    },
    {
      id: 'html-proj-checkout',
      title: 'Accessible Mobile Checkout & Constraint Form',
      difficulty: 'Intermediate',
      overview: 'Create a mobile checkout sheet with `<label for>`, `autocomplete`, `<fieldset>/<legend>` radio grouping, `inputmode="numeric"`, and `<output>`.',
      objectives: ['Configure mobile virtual keyboards accurately', 'Keep locked summary fields submittable via `readonly`'],
      requiredConcepts: ['<label for>', '<fieldset>/<legend>', 'inputmode="numeric"', '<output>'],
      steps: ['Bind email + `autocomplete="email"`.', 'Group billing radios inside `<fieldset><legend>`.', 'Display total cleanly in `<output>` alongside `type="submit"`.'],
      sourceCode: '<main style="padding:16px;font-family:system-ui;"><form style="display:flex;flex-direction:column;gap:10px;"><label for="e">Email</label><input id="e" name="email" type="email" autocomplete="email" required /><fieldset><legend>Tier</legend><label><input type="radio" name="t" value="pro" checked /> Pro</label></fieldset><output name="tot">$19</output><button type="submit">Pay</button></form></main>',
      expectedResult: 'Accessible checkout form rendered',
      explanation: 'Follows HTML5 autofill, keyboard, and grouping standards cleanly.',
      extensions: ['Add `hidden` or `readonly` promo code summary.', 'Pair custom JS `:user-invalid` validation cleanly with `novalidate`.'],
      languageLabel: 'HTML'
    },
    {
      id: 'html-proj-status',
      title: 'Complete Accessible Cloud Status Dashboard',
      difficulty: 'Advanced',
      overview: 'Assemble an accessible service status dashboard using `<header>`, `<nav>`, `<main>`, `<p role="status">`, `<meter>`, `<th scope>` tables, and `<details>`.',
      objectives: ['Eliminate all non-landmark top-level content', 'Provide keyboard and screen-reader native disclosures & tables'],
      requiredConcepts: ['Landmarks', '<th scope="col|row">', '<meter>', '<details>/<summary>'],
      steps: ['Build `<header><nav>` + `<main>` + `<footer>` frame.', 'Add live status banner + SLA `<meter>`.', 'Display region metrics table and `<details>` incident log.'],
      sourceCode: '<header style="padding:12px;background:#0f172a;color:#fff;"><strong>Status</strong></header><main style="padding:14px;font-family:system-ui;"><p role="status" aria-live="polite" style="background:#ecfdf5;color:#065f46;padding:8px;border-radius:8px;">All Systems Operational</p><meter value="99.9" min="90" max="100" optimum="100" style="width:100%;">99.9%</meter><details style="margin-top:10px;"><summary>Incidents (0)</summary><p>No active outages.</p></details></main>',
      expectedResult: 'Status Dashboard rendered cleanly',
      explanation: 'Full landmark-complete accessible dashboard rendered purely with native HTML5.',
      extensions: ['Embed `<dialog>.showModal()` incident detail drawer.', 'Wrap wide metrics tables in `overflow-x: auto` mobile scroller.'],
      languageLabel: 'HTML'
    }
  ]
};
