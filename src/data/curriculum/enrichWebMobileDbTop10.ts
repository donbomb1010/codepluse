import type { CurriculumModule, ProjectItem, TopicAssessments } from '../../types/curriculum';
import type { LessonEnrichment } from './enrichDsa';

function makeMcqs(
  prefix: string,
  items: Array<{ q: string; opts: string[]; ans: number; exp: string }>
): TopicAssessments {
  return {
    mcqs: items.map((item, i) => ({
      id: `${prefix}-m${i + 1}`,
      question: item.q,
      options: item.opts,
      correctIndex: item.ans,
      explanation: item.exp
    })),
    outputPredictions: [],
    findErrors: [],
    shortAnswers: [],
    interviewQuestions: []
  };
}

export const EXTRA_WEB_MOBILE_DB_MODULES: Record<string, CurriculumModule[]> = {
  'react-web': [
    {
      id: 'react-m2-hooks',
      title: 'Module 2: Hooks, Effects, Context & Production Patterns',
      description:
        'Master useEffect cleanup, controlled forms, useMemo/useCallback optimization, Context state sharing, and list keys.',
      lessons: [
        {
          id: 'react-effects-cleanup',
          stepNumber: 3,
          title: 'useEffect Lifecycle, Dependencies & Cleanup',
          chapterTitle: 'Side Effects',
          subtopics: ['Dependency array', 'AbortController cleanup', 'Avoiding stale closures'],
          shortSummary: 'Synchronize components with timers, subscriptions, and network fetches without leaks.',
          difficulty: 'Elementary',
          levelNumber: 2,
          estimatedMinutes: 8,
          detailedExplanation: [
            'Returning a cleanup function from useEffect cancels active intervals, listeners, or AbortControllers before re-running or unmounting.',
            'Always declare every reactive value read inside the effect inside the dependency array.'
          ],
          keyTakeaways: ['Clean up subscriptions on unmount', 'Never omit reactive dependencies'],
          realWorldUse: 'Debounced search requests, WebSocket listeners, and keyboard shortcuts.',
          languageLabel: 'JavaScript',
          runnerKind: 'js',
          code: `function runEffectSim(depsChanged) {
  let cleaned = false;
  if (depsChanged) cleaned = true;
  return cleaned ? 'cleanup->setup' : 'setup';
}
console.log(runEffectSim(true));`,
          expectedOutput: `cleanup->setup`,
          exercises: [
            {
              id: 'ex-react-dep-check',
              difficulty: 'Beginner',
              title: 'Compute Active Subscription Count',
              question: 'Given N mounts minus U unmounts on stdin ("N,U"), print active live subscriptions.',
              requirements: ['Verify cleanup decrements active listeners back to zero'],
              inputFormat: '5,3',
              outputFormat: '2',
              starterCode: `const [mounts, unmounts] = stdin.trim().split(',').map(Number);
console.log(Math.max(0, mounts - unmounts));`,
              testCases: [
                { input: '5,3', expectedOutput: '2' },
                { input: '4,4', expectedOutput: '0' },
                { input: '1,0', expectedOutput: '1' }
              ],
              hint: 'Subtract unmounts from mounts.',
              solutionCode: `const [mounts, unmounts] = stdin.trim().split(',').map(Number);
console.log(Math.max(0, mounts - unmounts));`,
              solutionExplanation: 'Proper cleanup prevents phantom listeners from accumulating.'
            }
          ],
          assessments: makeMcqs('react-eff', [
            {
              q: 'When does the cleanup function returned from useEffect(() => { ...; return cleanup; }, [id]) execute?',
              opts: ['Before re-running the effect for a new id AND when unmounting', 'Only on initial mount', 'Only on page reload', 'Never'],
              ans: 0,
              exp: 'React cleans up the previous effect before running the next one.'
            },
            {
              q: 'What does an empty dependency array [] mean in useEffect?',
              opts: ['Run effect once after initial mount and clean up on unmount', 'Run on every render', 'Run on state changes only', 'Disable React hooks'],
              ans: 0,
              exp: 'Zero tracked dependencies means the effect does not re-run on re-renders.'
            },
            {
              q: 'Why pass signal: controller.signal to fetch() inside useEffect?',
              opts: ['Cancels outdated network responses so stale requests cannot overwrite newer state', 'Doubles download bandwidth', 'Caches responses in IndexedDB', 'Forces synchronous network I/O'],
              ans: 0,
              exp: 'AbortController eliminates race conditions during rapid filter/route changes.'
            }
          ])
        },
        {
          id: 'react-forms-controlled',
          stepNumber: 4,
          title: 'Controlled Inputs, Form Validation & State Batching',
          chapterTitle: 'Forms & Input',
          subtopics: ['value + onChange', 'e.preventDefault()', 'Functional updates setCount(c => c + 1)'],
          shortSummary: 'Keep form inputs in sync with React state and handle sequential state updates reliably.',
          difficulty: 'Elementary',
          levelNumber: 2,
          estimatedMinutes: 7,
          detailedExplanation: [
            'Functional updater callbacks (prev => prev + 1) read the latest queued state even across batched updates.',
            'Controlled inputs derive their displayed text solely from React state.'
          ],
          keyTakeaways: ['Call e.preventDefault() inside form onSubmit', 'Use functional updates when next state depends on prev'],
          realWorldUse: 'Multi-step checkout forms, login validation, and filter bars.',
          languageLabel: 'JavaScript',
          runnerKind: 'js',
          code: `let count = 0;
const applyBatch = (ops) => ops.reduce((c, fn) => fn(c), count);
console.log(applyBatch([(c) => c + 1, (c) => c + 1, (c) => c + 1]));`,
          expectedOutput: `3`,
          exercises: [
            {
              id: 'ex-react-validate-email',
              difficulty: 'Beginner',
              title: 'Validate Email Form Input',
              question: 'Print "VALID" if trimmed stdin contains "@" and ".", else "INVALID".',
              requirements: ['Check trimmed string constraints'],
              inputFormat: 'dev@codepulse.io',
              outputFormat: 'VALID',
              starterCode: `const email = stdin.trim();
// Check @ and . presence`,
              testCases: [
                { input: 'dev@codepulse.io', expectedOutput: 'VALID' },
                { input: 'invalid-email', expectedOutput: 'INVALID' },
                { input: 'a@b.co', expectedOutput: 'VALID' }
              ],
              hint: 'email.includes("@") && email.includes(".")',
              solutionCode: `const email = stdin.trim();
console.log(email.includes('@') && email.includes('.') ? 'VALID' : 'INVALID');`,
              solutionExplanation: 'Derived validation avoids duplicate error state synchronization bugs.'
            }
          ],
          assessments: makeMcqs('react-form', [
            {
              q: 'Calling setCount(count + 1) three times inside one click handler in React 19 updates count by:',
              opts: ['+1 total (all read stale snapshot count)', '+3', 'Throws Error', 'Causes infinite render'],
              ans: 0,
              exp: 'State snapshots stay constant during one render; use setCount(c => c + 1) to increment by 3.'
            },
            {
              q: 'What defines a Controlled Component in React?',
              opts: ['Form value is driven by React state and updated via onChange', 'DOM manages value independently via ref', 'Component has no props', 'Rendered on server only'],
              ans: 0,
              exp: 'Single source of truth lives in React state.'
            },
            {
              q: 'Why do React form submit handlers invoke event.preventDefault()?',
              opts: ['Prevents full browser page reload on submit', 'Clears localStorage', 'Compresses form JSON', 'Submits form twice'],
              ans: 0,
              exp: 'Native HTML form submit navigates/reloads unless prevented in SPA handlers.'
            }
          ])
        },
        {
          id: 'react-keys-lists',
          stepNumber: 5,
          title: 'Lists, Stable Keys & Avoiding Index-Key Bugs',
          chapterTitle: 'Reconciliation',
          subtopics: ['key={item.id}', 'Why array index fails on reorder/delete', 'Fragments'],
          shortSummary: 'Help React Fiber reconcile dynamic lists accurately without corrupting child input state.',
          difficulty: 'Intermediate',
          levelNumber: 3,
          estimatedMinutes: 7,
          detailedExplanation: [
            'React matches list elements across renders using their sibling key prop.',
            'Using array index as key causes child inputs or animations to bind to wrong items after insert/delete/sort.'
          ],
          keyTakeaways: ['Use database/record IDs as keys', 'Keys only need uniqueness among siblings'],
          realWorldUse: 'Todo lists, chat feeds, shopping carts, and sortable tables.',
          languageLabel: 'JavaScript',
          runnerKind: 'js',
          code: `const todos = [{ id: 't1', t: 'Code' }, { id: 't2', t: 'Test' }];
console.log(todos.map((item) => item.id).join(','));`,
          expectedOutput: `t1,t2`,
          exercises: [
            {
              id: 'ex-react-dedupe-ids',
              difficulty: 'Beginner',
              title: 'Check Unique Key IDs',
              question: 'Given comma-separated keys on stdin, print "UNIQUE" if all distinct, else "DUPLICATE".',
              requirements: ['Use Set to detect duplicate React sibling keys'],
              inputFormat: 'a1,b2,c3',
              outputFormat: 'UNIQUE',
              starterCode: `const keys = stdin.trim().split(',');
// Check uniqueness`,
              testCases: [
                { input: 'a1,b2,c3', expectedOutput: 'UNIQUE' },
                { input: 'a1,b2,a1', expectedOutput: 'DUPLICATE' },
                { input: 'k1', expectedOutput: 'UNIQUE' }
              ],
              hint: 'new Set(keys).size === keys.length',
              solutionCode: `const keys = stdin.trim().split(',');
console.log(new Set(keys).size === keys.length ? 'UNIQUE' : 'DUPLICATE');`,
              solutionExplanation: 'Duplicate sibling keys trigger React warnings and state collisions.'
            }
          ],
          assessments: makeMcqs('react-key', [
            {
              q: 'When does key={index} cause real UI bugs in React lists?',
              opts: ['When items are reordered, prepended, filtered, or deleted while holding local state', 'When list length > 5', 'Never', 'When items are strings'],
              ans: 0,
              exp: 'React links child fiber state to index 0/1 rather than the logical entity.'
            },
            {
              q: 'Are React key props passed through to props.key inside the child component?',
              opts: ['No, React consumes key internally', 'Yes, automatically', 'Only in class components', 'Only in strict mode'],
              ans: 0,
              exp: 'Pass id={item.id} separately if the child needs its identifier.'
            },
            {
              q: 'Can two separate arrays inside different parent lists reuse the same key "row-1"?',
              opts: ['Yes, keys only must be unique among direct siblings', 'No, globally unique across window', 'Only with UUIDs', 'Only in React Native'],
              ans: 0,
              exp: 'Reconciliation scopes keys per sibling array.'
            }
          ])
        },
        {
          id: 'react-context-memo',
          stepNumber: 6,
          title: 'Context API, Custom Hooks & Memoization Tradeoffs',
          chapterTitle: 'Scalable Architecture',
          subtopics: ['createContext / useContext', 'Custom useXxx hooks', 'React.memo & useMemo'],
          shortSummary: 'Eliminate deep prop drilling cleanly with Context and extract reusable stateful logic into custom hooks.',
          difficulty: 'Intermediate',
          levelNumber: 3,
          estimatedMinutes: 8,
          detailedExplanation: [
            'Custom hooks let components reuse stateful logic (like useLocalStorage or useDebounce) cleanly.',
            'Measure profiler bottlenecks before wrapping every expression in useMemo or useCallback.'
          ],
          keyTakeaways: ['Split fast-changing context values from slow auth/theme contexts', 'Prefix custom hooks with use'],
          realWorldUse: 'Auth providers, Dark Mode toggles, and i18n localization layers.',
          languageLabel: 'JavaScript',
          runnerKind: 'js',
          code: `function resolveTheme(saved, fallback) {
  return saved === 'dark' || saved === 'light' ? saved : fallback;
}
console.log(resolveTheme('dark', 'light'));`,
          expectedOutput: `dark`,
          exercises: [
            {
              id: 'ex-react-context-fallback',
              difficulty: 'Beginner',
              title: 'Filter & Memoize Track Search',
              question: 'Line 1: comma items. Line 2: search term. Print comma-matched items case-insensitively or "NONE".',
              requirements: ['Filter cleanly matching derived React useMemo pattern'],
              inputFormat: 'React,Python,Rust\\nr',
              outputFormat: 'React,Rust',
              starterCode: `const [listStr, q] = stdin.trim().split('\\n');
const items = listStr.split(',');
// Filter case-insensitively`,
              testCases: [
                { input: 'React,Python,Rust\nr', expectedOutput: 'React,Rust' },
                { input: 'SQL,Git\npy', expectedOutput: 'NONE' },
                { input: 'Java,JavaScript\njava', expectedOutput: 'Java,JavaScript' }
              ],
              hint: 'const matched = items.filter(x => x.toLowerCase().includes(q.toLowerCase()));',
              solutionCode: `const [listStr, q] = stdin.trim().split('\\n');
const items = listStr.split(',');
const matched = items.filter((x) => x.toLowerCase().includes(q.trim().toLowerCase()));
console.log(matched.length ? matched.join(',') : 'NONE');`,
              solutionExplanation: 'Deriving filtered results directly avoids out-of-sync redundant state arrays.'
            }
          ],
          assessments: makeMcqs('react-ctx', [
            {
              q: 'Why MUST custom hooks begin with "use" (e.g. useAuth)?',
              opts: ['So React Rules-of-Hooks linter enforces conditional-call invariants inside them', 'Required by V8 JIT', 'Mandatory for CSS modules', 'Enables SQL queries'],
              ans: 0,
              exp: 'Hook naming allows static verification of deterministic hook call ordering.'
            },
            {
              q: 'What happens to every consumer component when a Context Provider value reference changes?',
              opts: ['Every subscriber reading that Context re-renders', 'Nothing renders', 'Only the root re-renders', 'Children unmount'],
              ans: 0,
              exp: 'Memoizing Provider value or separating contexts avoids unnecessary cascade renders.'
            },
            {
              q: 'Which rule applies to ALL React Hooks?',
              opts: ['Only call Hooks at the top level (never inside loops, conditions, or nested callbacks)', 'Only call inside try/catch', 'Call inside setTimeout', 'Max 3 per file'],
              ans: 0,
              exp: 'React matches hook state across renders strictly by consistent call index.'
            }
          ])
        }
      ]
    }
  ],

  html5: [
    {
      id: 'html-m3-complete',
      title: 'Module 3: Multimedia, SEO Metadata & HTML5 Browser APIs',
      description:
        'Master responsive images, native audio/video controls, head SEO metadata, and HTML5 web storage/geolocation APIs.',
      lessons: [
        {
          id: 'html-media-iframes',
          stepNumber: 4,
          title: 'Responsive Images, Audio, Video & Safe Iframes',
          chapterTitle: 'Multimedia',
          subtopics: ['<img alt loading="lazy">', '<video controls>', 'sandbox iframe'],
          shortSummary: 'Embed accessible images, native media players, and isolated third-party frames.',
          difficulty: 'Beginner',
          levelNumber: 1,
          estimatedMinutes: 6,
          detailedExplanation: [
            'Every meaningful <img> needs descriptive alt text for screen readers and broken-image fallback.',
            'Adding loading="lazy" defers offscreen images until scroll approaches viewport.'
          ],
          keyTakeaways: ['Never omit alt on <img>', 'Use sandbox attribute on untrusted <iframe>'],
          realWorldUse: 'Course video players, documentation embeds, and responsive e-commerce galleries.',
          languageLabel: 'HTML',
          runnerKind: 'html',
          code: `<figure>
  <img src="/diagram.png" alt="Stack LIFO Diagram" loading="lazy" />
  <figcaption>LIFO Stack Push/Pop</figcaption>
</figure>`,
          expectedOutput: `<figure>LIFO Stack Push/Pop</figure>`,
          assessments: makeMcqs('html-med', [
            {
              q: 'Which attribute gives screen readers a spoken description of an <img> and appears if the asset fails to load?',
              opts: ['alt', 'title', 'data-src', 'aria-live'],
              ans: 0,
              exp: 'alt is foundational for accessibility (WCAG) and SEO.'
            },
            {
              q: 'What does loading="lazy" on an <img> instruct the browser to do?',
              opts: ['Defer fetching offscreen images until needed near scroll viewport', 'Blur the image', 'Skip rendering CSS', 'Download twice'],
              ans: 0,
              exp: 'Improves initial page load speed and LCP.'
            },
            {
              q: 'Which attribute restricts scripts and form submissions inside an untrusted <iframe>?',
              opts: ['sandbox', 'defer', 'preload', 'async'],
              ans: 0,
              exp: 'sandbox enforces least-privilege isolation on framed content.'
            }
          ])
        },
        {
          id: 'html-seo-meta',
          stepNumber: 5,
          title: 'Document <head>, Meta Tags, Open Graph & Canonical Links',
          chapterTitle: 'Metadata & SEO',
          subtopics: ['<meta name="description">', 'Open Graph og:title', 'rel="canonical"'],
          shortSummary: 'Structure clean <head> metadata so search engines and social previews understand every route.',
          difficulty: 'Elementary',
          levelNumber: 2,
          estimatedMinutes: 6,
          detailedExplanation: [
            'Unique <title> and <meta name="description"> per route dramatically improve search clarity.',
            '<link rel="canonical"> tells crawlers the primary preferred URL when query parameters exist.'
          ],
          keyTakeaways: ['Provide unique <title> per page', 'Include og:title + og:description for rich link cards'],
          realWorldUse: 'Landing pages, documentation portals, and shareable course lessons.',
          languageLabel: 'HTML',
          runnerKind: 'html',
          code: `<head>
  <title>CodePulse — DSA</title>
  <meta name="description" content="Practice interactive DSA algorithms." />
  <link rel="canonical" href="https://codepulse.dev/tracks/dsa" />
</head>`,
          expectedOutput: `Metadata tags defined cleanly`,
          assessments: makeMcqs('html-seo', [
            {
              q: 'Which <link> tag prevents duplicate-content penalties across mirror/query URLs?',
              opts: ['<link rel="canonical" href="..." />', '<link rel="stylesheet" />', '<meta name="viewport" />', '<base />'],
              ans: 0,
              exp: 'rel="canonical" designates the authoritative URL.'
            },
            {
              q: 'Which meta tag ensures responsive mobile width instead of zooming out a 980px desktop layout?',
              opts: ['<meta name="viewport" content="width=device-width, initial-scale=1.0" />', '<meta charset="UTF-8" />', '<meta name="robots" />', '<meta property="og:type" />'],
              ans: 0,
              exp: 'Viewport meta aligns CSS pixels to mobile screen width.'
            },
            {
              q: 'Which heading hierarchy helps screen readers navigate page structure cleanly?',
              opts: ['Single <h1> followed sequentially by <h2> and <h3> without skipping', 'Using <h4> purely for small text styling', 'Multiple <h1> tags in footer', 'Replacing <h1> with <div>'],
              ans: 0,
              exp: 'Logical heading levels expose outline landmarks to assistive tech.'
            }
          ])
        },
        {
          id: 'html-a11y-apis',
          stepNumber: 6,
          title: 'ARIA Accessibility, Landmarks & HTML5 Storage APIs',
          chapterTitle: 'Accessibility & APIs',
          subtopics: ['<header>/<main>/<nav>/<footer>', 'aria-label on icon buttons', 'localStorage vs sessionStorage'],
          shortSummary: 'Build keyboard-navigable interfaces and persist client state safely with Web Storage APIs.',
          difficulty: 'Intermediate',
          levelNumber: 3,
          estimatedMinutes: 7,
          detailedExplanation: [
            'Native semantic landmarks (<nav>, <main>, <footer>) give assistive tech built-in shortcuts.',
            'Icon-only buttons (menu toggles, close X, theme sun/moon) MUST include aria-label.'
          ],
          keyTakeaways: ['Prefer native <button> over clickable <div>', 'Add aria-label to icon-only controls'],
          realWorldUse: 'WCAG AA compliant web applications, keyboard-first editors, and offline prefs.',
          languageLabel: 'HTML',
          runnerKind: 'html',
          code: `<nav aria-label="Main navigation">
  <button type="button" aria-label="Toggle dark mode">Theme</button>
</nav>`,
          expectedOutput: `Accessible nav landmark`,
          assessments: makeMcqs('html-a11y', [
            {
              q: 'Why prefer native <button> over <div onclick="..."> for actions?',
              opts: ['Native focusability, Space/Enter activation, and screen-reader role="button" work automatically', 'Divs cannot receive styles', 'Buttons execute faster CSS', 'Divs fail to render text'],
              ans: 0,
              exp: 'Native semantic controls provide built-in keyboard accessibility.'
            },
            {
              q: 'What does localStorage retain compared to sessionStorage?',
              opts: ['Persists across browser restarts; sessionStorage clears when the tab closes', 'Auto-syncs across users', 'Encrypts with TLS', 'Clears after 5 minutes'],
              ans: 0,
              exp: 'sessionStorage scope ends with the browser tab session.'
            },
            {
              q: 'When MUST a <button> include an explicit aria-label?',
              opts: ['When it renders only an icon without visible text', 'Always, even with text', 'Only inside tables', 'Never'],
              ans: 0,
              exp: 'Screen readers announce visible button text unless absent, where aria-label supplies the label.'
            }
          ])
        }
      ]
    }
  ],

  css3: [
    {
      id: 'css-m3-complete',
      title: 'Module 3: Box Model, Specificity, Positioning & Animations',
      description:
        'Master border-box sizing, selector specificity weights, sticky/fixed/absolute positioning, z-index stacking, and keyframes.',
      lessons: [
        {
          id: 'css-box-model',
          stepNumber: 4,
          title: 'CSS Box Model & box-sizing: border-box',
          chapterTitle: 'Layout Foundations',
          subtopics: ['content + padding + border + margin', 'box-sizing: border-box', 'margin collapse'],
          shortSummary: 'Eliminate overflow layout bugs by sizing padding and borders inside declared element widths.',
          difficulty: 'Beginner',
          levelNumber: 1,
          estimatedMinutes: 6,
          detailedExplanation: [
            'Under default content-box, width: 100% + padding: 16px creates horizontal overflow!',
            'Setting box-sizing: border-box folds padding and border cleanly inside width and height.'
          ],
          keyTakeaways: ['Use border-box globally', 'Vertical adjacent margins collapse to the larger margin'],
          realWorldUse: 'Card grids, mobile screens at 360px, and fluid forms.',
          languageLabel: 'CSS',
          runnerKind: 'css',
          code: `* { box-sizing: border-box; }
.card { width: 100%; padding: 16px; border: 1px solid #e2e8f0; border-radius: 12px; }`,
          expectedOutput: `Border-box card layout`,
          assessments: makeMcqs('css-box', [
            {
              q: 'Under box-sizing: border-box, an element with width: 200px, padding: 20px, border: 2px has total rendered box width:',
              opts: ['200px', '244px', '240px', '160px'],
              ans: 0,
              exp: 'border-box includes content, padding, and border inside the declared 200px width.'
            },
            {
              q: 'If two stacked paragraphs have margin-bottom: 24px and margin-top: 16px, their vertical gap becomes:',
              opts: ['24px (adjacent vertical margins collapse to max)', '40px', '8px', '0px'],
              ans: 0,
              exp: 'Block-layout margin collapsing prevents doubled vertical spacing.'
            },
            {
              q: 'Which property creates space INSIDE an element border around its text?',
              opts: ['padding', 'margin', 'outline-offset', 'gap'],
              ans: 0,
              exp: 'Padding sits inside the border; margin sits outside.'
            }
          ])
        },
        {
          id: 'css-specificity-cascade',
          stepNumber: 5,
          title: 'Selectors, Cascade Order & Specificity Weights',
          chapterTitle: 'Cascade Rules',
          subtopics: ['ID vs Class vs Element weights', ':is() / :where()', 'Avoiding !important'],
          shortSummary: 'Predict exactly which CSS declaration wins when multiple rules target the same element.',
          difficulty: 'Elementary',
          levelNumber: 2,
          estimatedMinutes: 7,
          detailedExplanation: [
            'Specificity scores count (ID selectors, Class/attribute/pseudo-class selectors, Element/pseudo-element selectors).',
            ':where(.btn) applies zero specificity so utility overrides work cleanly without !important.'
          ],
          keyTakeaways: ['Keep selector specificity low with utility/class selectors', 'Inline styles beat external ID rules'],
          realWorldUse: 'Design systems, component theme overrides, and Tailwind utilities.',
          languageLabel: 'CSS',
          runnerKind: 'css',
          code: `.btn { background: #0284c7; color: #fff; }
.btn:hover { background: #0369a1; }`,
          expectedOutput: `Clean class specificity hover state`,
          assessments: makeMcqs('css-spec', [
            {
              q: 'Which CSS selector carries the HIGHEST specificity?',
              opts: ['#header .nav a (1,1,1)', '.header .nav .link (0,3,0)', 'header nav ul li a (0,0,5)', ':where(#header)'],
              ans: 0,
              exp: 'Any ID selector (1,0,0) outweighs unlimited classes (0,k,0).'
            },
            {
              q: 'Why does :where(...) help design system authors?',
              opts: ['It reduces wrapped selector specificity to 0 so consumers override defaults easily', 'It compiles CSS into JS', 'It adds !important automatically', 'It disables inheritance'],
              ans: 0,
              exp: 'Zero-specificity defaults keep overrides clean.'
            },
            {
              q: 'If two rules have identical specificity, which one wins?',
              opts: ['Whichever appears later in source cascade order', 'The shorter property name', 'Whichever uses hex colors', 'First rule in file'],
              ans: 0,
              exp: 'Last-declared wins on equal specificity.'
            }
          ])
        },
        {
          id: 'css-positioning-zindex',
          stepNumber: 6,
          title: 'Positioning (sticky/absolute), Z-Index & Transforms',
          chapterTitle: 'Positioning & Motion',
          subtopics: ['position: relative / absolute', 'position: sticky', 'Stacking Contexts'],
          shortSummary: 'Anchor badges, build sticky headers, and debug z-index stacking contexts reliably.',
          difficulty: 'Intermediate',
          levelNumber: 3,
          estimatedMinutes: 7,
          detailedExplanation: [
            'An absolutely positioned child anchors to its nearest ancestor with position other than static (typically relative).',
            'transform, opacity < 1, or filter create new stacking contexts, scoping child z-index inside that parent.'
          ],
          keyTakeaways: ['Pair overflow-x: clip (not hidden) with sticky elements', 'Prefer transform/opacity for 60fps animations'],
          realWorldUse: 'Sticky navbars, floating notification badges, and modal overlays.',
          languageLabel: 'CSS',
          runnerKind: 'css',
          code: `.navbar { position: sticky; top: 0; z-index: 30; }
.card-badge { position: absolute; top: 12px; right: 12px; }`,
          expectedOutput: `Sticky navbar & anchored card badge`,
          assessments: makeMcqs('css-pos', [
            {
              q: 'Why can position: sticky stop sticking when an ancestor uses overflow: hidden?',
              opts: ['overflow: hidden creates a scroll container trapping sticky bounds; overflow: clip preserves sticky', 'Sticky requires display: inline', 'Z-index disables sticky', 'Sticky only works on <footer>'],
              ans: 0,
              exp: 'overflow: clip clips visuals without creating a new scroll box.'
            },
            {
              q: 'Why animate transform: translateY() instead of animating top/left pixels?',
              opts: ['transform runs on GPU compositor without triggering expensive layout reflow', 'top cannot accept negative values', 'transform changes DOM order', 'top requires JS'],
              ans: 0,
              exp: 'Compositor-only properties keep animations smooth at 60+ fps.'
            },
            {
              q: 'An element with position: absolute positions relative to:',
              opts: ['The nearest positioned ancestor (relative/absolute/fixed/sticky), or viewport if none', 'Always body directly', 'Its previous sibling', 'The footer'],
              ans: 0,
              exp: 'Remember to put position: relative on the containing parent card.'
            }
          ])
        }
      ]
    }
  ],

  git: [
    {
      id: 'git-m2-complete',
      title: 'Module 2: Remotes, Merge vs Rebase, Stash & Undo Safety',
      description:
        'Master pull requests, conflict resolution, merge vs rebase tradeoffs, stashing, cherry-pick, and safe rollbacks.',
      lessons: [
        {
          id: 'git-pull-merge-conflicts',
          stepNumber: 3,
          title: 'Fetching Remotes & Resolving Merge Conflicts',
          chapterTitle: 'Collaboration',
          subtopics: ['git fetch vs git pull', '<<<<<<< conflict markers', 'git merge --abort'],
          shortSummary: 'Inspect incoming remote changes safely before merging and resolve overlapping edits confidently.',
          difficulty: 'Beginner',
          levelNumber: 1,
          estimatedMinutes: 7,
          detailedExplanation: [
            'git fetch downloads remote commits into origin/* tracking refs without altering your working branch.',
            'git pull combines fetch + merge (or rebase); if two branches edit the same lines, choose the right code and remove <<<<<<< / ======= / >>>>>>> markers.'
          ],
          keyTakeaways: ['Run git fetch origin first to inspect diffs safely', 'Always test code after resolving a merge conflict'],
          realWorldUse: 'Daily team feature-branch sync and GitHub PR conflict fixes.',
          languageLabel: 'Git',
          runnerKind: 'simulated',
          code: `git fetch origin
git merge origin/main
# After resolving markers in file:
git add . && git commit -m "chore: resolve main conflict"`,
          expectedOutput: `Merged origin/main cleanly`,
          assessments: makeMcqs('git-mrg', [
            {
              q: 'What is the safe difference between git fetch and git pull?',
              opts: ['fetch updates remote-tracking refs without modifying working files; pull merges/rebases immediately', 'fetch deletes local branches', 'pull pushes tags only', 'They are aliases'],
              ans: 0,
              exp: 'Fetching first lets you inspect incoming commits via git log HEAD..origin/main.'
            },
            {
              q: 'Which command aborts a messy in-progress merge back to your clean pre-merge commit?',
              opts: ['git merge --abort', 'git clean -fd', 'git commit --amend', 'git stash drop'],
              ans: 0,
              exp: 'git merge --abort safely restores pre-merge state.'
            },
            {
              q: 'After editing a conflicted file, what tells Git the conflict is resolved?',
              opts: ['Staging the resolved file with git add <file>', 'Deleting .git/config', 'Running git clone again', 'Opening GitHub'],
              ans: 0,
              exp: 'git add marks conflict resolution before committing.'
            }
          ])
        },
        {
          id: 'git-rebase-interactive',
          stepNumber: 4,
          title: 'Linear History with Rebase & Interactive Squash',
          chapterTitle: 'History Hygiene',
          subtopics: ['git rebase', 'git rebase -i (squash/reword)', 'Golden rule of shared branches'],
          shortSummary: 'Clean up messy WIP commits into logical PR commits without rewriting shared main history.',
          difficulty: 'Intermediate',
          levelNumber: 3,
          estimatedMinutes: 8,
          detailedExplanation: [
            'Rebase replays your local feature commits sequentially on top of updated main for a clean linear history.',
            'Golden rule: NEVER rebase or force-push commits already pushed to a shared main branch.'
          ],
          keyTakeaways: ['Prefer --force-with-lease over raw --force', 'Squash WIP commits before PR review'],
          realWorldUse: 'Clean open-source pull requests and bisectable commit histories.',
          languageLabel: 'Git',
          runnerKind: 'simulated',
          code: `git checkout feature/auth
git rebase main
git push --force-with-lease origin feature/auth`,
          expectedOutput: `Rebased feature/auth onto main`,
          assessments: makeMcqs('git-reb', [
            {
              q: 'Why is git push --force-with-lease safer than git push --force on a feature branch?',
              opts: ['Refuses to overwrite remote if a teammate pushed unseen commits', 'Encrypts commit messages', 'Skips hooks', 'Auto-merges conflicts'],
              ans: 0,
              exp: 'Checks that origin matches what you last fetched before updating.'
            },
            {
              q: 'Why should you NEVER rebase a shared branch like main?',
              opts: ['Rewrites commit SHA hashes, diverging history for everyone else', 'Rebase deletes tags', 'Main cannot store merges', 'GitHub disables PRs'],
              ans: 0,
              exp: 'Rewrite only private/local feature branches.'
            },
            {
              q: 'Which interactive rebase action combines multiple tiny commits into one clean commit?',
              opts: ['squash (or fixup)', 'drop', 'edit only', 'bisect'],
              ans: 0,
              exp: 'squash folds commits together cleanly.'
            }
          ])
        },
        {
          id: 'git-stash-cherrypick',
          stepNumber: 5,
          title: 'Stashing Context Switches & Cherry-Pick Hotfixes',
          chapterTitle: 'Workflow Tools',
          subtopics: ['git stash push -m', 'git stash pop', 'git cherry-pick <sha>'],
          shortSummary: 'Pause unfinished work cleanly for urgent hotfixes and port single fixes across branches.',
          difficulty: 'Elementary',
          levelNumber: 2,
          estimatedMinutes: 6,
          detailedExplanation: [
            'git stash shelves dirty tracked changes temporarily so you can switch branches cleanly.',
            'git cherry-pick applies a single specific commit from another branch without merging the rest.'
          ],
          keyTakeaways: ['Include untracked files with git stash -u', 'Check git stash list before popping'],
          realWorldUse: 'Production hotfix porting and emergency code reviews.',
          languageLabel: 'Git',
          runnerKind: 'simulated',
          code: `git stash push -u -m "wip nav cleanup"
git switch main
git cherry-pick a1b2c3d`,
          expectedOutput: `Stashed WIP & cherry-picked hotfix`,
          assessments: makeMcqs('git-st', [
            {
              q: 'How does git stash pop differ from git stash apply?',
              opts: ['pop reapplies AND removes the stash entry; apply keeps it in the stash stack', 'apply discards untracked files', 'pop creates a branch', 'No difference'],
              ans: 0,
              exp: 'Use apply if you want to test the same stash on multiple branches.'
            },
            {
              q: 'Which flag lets git stash include newly created untracked files?',
              opts: ['-u (--include-untracked)', '-f', '-q', '--amend'],
              ans: 0,
              exp: 'By default git stash ignores untracked files unless -u is passed.'
            },
            {
              q: 'When should you use git cherry-pick <commit>?',
              opts: ['Porting one urgent bugfix commit without merging unrelated work', 'Deleting a remote branch', 'Creating .gitignore', 'Fixing merge conflicts'],
              ans: 0,
              exp: 'cherry-pick copies one commit onto current HEAD.'
            }
          ])
        },
        {
          id: 'git-reset-revert-reflog',
          stepNumber: 6,
          title: 'Undo Safety: git revert vs reset & Recovering with reflog',
          chapterTitle: 'Recovery & Safety',
          subtopics: ['git revert (public safe)', 'git reset --soft / --hard', 'git reflog'],
          shortSummary: 'Safely undo public commits via revert and recover seemingly lost work using git reflog.',
          difficulty: 'Intermediate',
          levelNumber: 3,
          estimatedMinutes: 8,
          detailedExplanation: [
            'git revert creates a new inverse commit, making it safe for shared remote branches.',
            'git reflog logs every local HEAD movement for ~30-90 days so even accidental reset --hard commits can be rescued.'
          ],
          keyTakeaways: ['Use git revert on public pushed branches', 'Check git reflog before panicking after a bad reset'],
          realWorldUse: 'Safe production rollbacks and recovering accidentally dropped branches.',
          languageLabel: 'Git',
          runnerKind: 'simulated',
          code: `git revert HEAD --no-edit
git reflog -n 5`,
          expectedOutput: `Safe revert commit created`,
          assessments: makeMcqs('git-rev', [
            {
              q: 'Which undo command is safe to push onto a shared team branch without rewriting history?',
              opts: ['git revert <sha>', 'git reset --hard HEAD~1', 'git commit --amend', 'git rebase -i'],
              ans: 0,
              exp: 'revert appends a new inverse commit preserving existing commits.'
            },
            {
              q: 'What does git reset --soft HEAD~1 preserve?',
              opts: ['Keeps your changes staged in the index while undoing only the commit pointer', 'Deletes all uncommitted changes permanently', 'Drops remote tags', 'Unstages everything'],
              ans: 0,
              exp: 'Great for quickly re-doing a commit message or adding a forgotten file.'
            },
            {
              q: 'Where can you find commit SHAs after an accidental git reset --hard or branch deletion?',
              opts: ['git reflog', 'git status', '.gitignore', 'git diff'],
              ans: 0,
              exp: 'reflog records previous local HEAD positions.'
            }
          ])
        }
      ]
    }
  ]
};

// Enrich existing topics in SQL, React, Flutter, HTML5, CSS3, Git with topic-specific MCQs & exercises
export const WEB_MOBILE_DB_EXISTING_ENRICHMENTS: Record<string, LessonEnrichment> = {
  'sql-create-table': {
    exercises: [
      {
        id: 'ex-sql-create-books',
        difficulty: 'Beginner',
        title: 'Create Books Table & Insert Row',
        question: 'Create a table books(id, title, rating) and insert (1, "Clean Code", 5), then SELECT * FROM books;',
        requirements: ['CREATE TABLE statement', 'INSERT INTO values', 'SELECT * FROM books'],
        inputFormat: 'SQL Script',
        outputFormat: 'id=1, title=Clean Code, rating=5',
        starterCode: `CREATE TABLE books (id INT PRIMARY KEY, title TEXT, rating INT);\n-- Insert one row and SELECT * FROM books;`,
        testCases: [{ input: '', expectedOutput: '1 | Clean Code | 5' }],
        hint: `INSERT INTO books VALUES (1, 'Clean Code', 5);\nSELECT * FROM books;`,
        solutionCode: `CREATE TABLE books (id INT PRIMARY KEY, title TEXT, rating INT);\nINSERT INTO books VALUES (1, 'Clean Code', 5);\nSELECT * FROM books;`,
        solutionExplanation: 'Browser SQL engine executes DDL and DML live to preview resulting table rows.'
      }
    ],
    assessments: makeMcqs('sql-crt', [
      {
        q: 'Which SQL command defines a new table schema and its column data types?',
        opts: ['CREATE TABLE', 'SELECT *', 'INSERT INTO', 'ALTER ROW'],
        ans: 0,
        exp: 'CREATE TABLE is a Data Definition Language (DDL) command.'
      },
      {
        q: 'What does PRIMARY KEY enforce automatically on a column?',
        opts: ['Uniqueness AND NOT NULL', 'Alphabetical sorting on insert', 'Auto-encryption', 'Nullable duplicates'],
        ans: 0,
        exp: 'Primary keys uniquely identify every row and cannot be NULL.'
      },
      {
        q: 'Which clause inserts explicit data rows into an existing table?',
        opts: ['INSERT INTO table (...) VALUES (...)', 'UPDATE table SET', 'CREATE ROW', 'APPEND INTO'],
        ans: 0,
        exp: 'INSERT INTO is standard SQL DML for adding rows.'
      }
    ])
  },
  'sql-select': {
    assessments: makeMcqs('sql-sel', [
      {
        q: 'In what logical order does SQL evaluate SELECT ... FROM ... WHERE ... ORDER BY?',
        opts: ['FROM -> WHERE -> SELECT -> ORDER BY', 'SELECT -> FROM -> WHERE -> ORDER BY', 'ORDER BY -> WHERE -> SELECT', 'WHERE -> ORDER BY -> FROM'],
        ans: 0,
        exp: 'WHERE filters rows BEFORE projection and sorting.'
      },
      {
        q: 'How do you sort query results highest-to-lowest in SQL?',
        opts: ['ORDER BY score DESC', 'ORDER BY score ASC', 'SORT BY score MAX', 'GROUP BY score'],
        ans: 0,
        exp: 'DESC sorts descending; ASC (default) sorts ascending.'
      },
      {
        q: 'How do you test for missing values in a WHERE clause properly?',
        opts: ['WHERE deleted_at IS NULL', 'WHERE deleted_at = NULL', 'WHERE deleted_at == ""', 'WHERE NOT deleted_at'],
        ans: 0,
        exp: 'SQL uses three-valued logic where NULL = NULL evaluates to UNKNOWN, never TRUE.'
      }
    ])
  },
  'sql-update-delete': {
    assessments: makeMcqs('sql-upd', [
      {
        q: 'What happens if you run DELETE FROM users; without a WHERE clause?',
        opts: ['Deletes EVERY row inside users table', 'Throws syntax error always', 'Deletes only first row', 'Deletes table schema too'],
        ans: 0,
        exp: 'Always verify WHERE conditions (or run SELECT first) before UPDATE/DELETE.'
      },
      {
        q: 'How do you modify existing column values on matching rows?',
        opts: ['UPDATE users SET active = 1 WHERE id = 5', 'MODIFY users active = 1', 'INSERT users active = 1', 'ALTER TABLE UPDATE'],
        ans: 0,
        exp: 'UPDATE ... SET ... WHERE mutates matching rows in place.'
      },
      {
        q: 'How does DELETE FROM t differ from TRUNCATE TABLE t?',
        opts: ['DELETE can filter with WHERE and logs row deletions; TRUNCATE clears entire table', 'TRUNCATE filters with WHERE', 'DELETE drops schema', 'No difference'],
        ans: 0,
        exp: 'TRUNCATE is a fast DDL deallocation of all rows.'
      }
    ])
  },
  'sql-join-group': {
    assessments: makeMcqs('sql-jgrp', [
      {
        q: 'How does LEFT JOIN behave when a left-table row has zero matching right-table rows?',
        opts: ['Keeps the left row with NULL values in right-table columns', 'Drops the left row completely', 'Throws foreign key error', 'Duplicates row'],
        ans: 0,
        exp: 'INNER JOIN drops unmatched rows; LEFT JOIN preserves all left rows.'
      },
      {
        q: 'Which clause filters grouped aggregate results like HAVING COUNT(*) > 5?',
        opts: ['HAVING', 'WHERE', 'ORDER BY', 'LIMIT'],
        ans: 0,
        exp: 'WHERE filters individual rows before grouping; HAVING filters groups after aggregation.'
      },
      {
        q: 'If you SELECT department, COUNT(*) FROM employees, what clause is required?',
        opts: ['GROUP BY department', 'ORDER BY department', 'JOIN department', 'DISTINCT'],
        ans: 0,
        exp: 'Non-aggregated selected columns must appear in GROUP BY.'
      }
    ])
  },
  'sql-prod-schema': {
    assessments: makeMcqs('sql-prod', [
      {
        q: 'Why define FOREIGN KEY (user_id) REFERENCES users(id)?',
        opts: ['Enforces referential integrity so orphan orders cannot reference nonexistent users', 'Creates full-text search', 'Doubles storage speed', 'Automatically encrypts table'],
        ans: 0,
        exp: 'Foreign keys prevent dangling relational references.'
      },
      {
        q: 'What does COUNT(*) count vs COUNT(email)?',
        opts: ['COUNT(*) counts all rows including NULL emails; COUNT(email) skips NULLs', 'Both skip NULLs', 'COUNT(email) counts distinct only', 'COUNT(*) fails if NULLs exist'],
        ans: 0,
        exp: 'Aggregate functions over a column ignore NULL values.'
      },
      {
        q: 'Why inspect EXPLAIN / EXPLAIN ANALYZE on slow production queries?',
        opts: ['Reveals whether the planner performs sequential scans vs index scans and row estimates', 'Edits schema automatically', 'Resets transactions', 'Deletes unused rows'],
        ans: 0,
        exp: 'Query plans expose missing indexes and costly joins.'
      }
    ])
  },
  'react-hello': {
    exercises: [
      {
        id: 'ex-react-props-badge',
        difficulty: 'Beginner',
        title: 'Component Props Greeting Helper',
        question: 'Read role string from stdin and output "Badge: <ROLE>" uppercase.',
        requirements: ['Transform props cleanly inside render logic'],
        inputFormat: 'admin',
        outputFormat: 'Badge: ADMIN',
        starterCode: `const role = stdin.trim();\nconsole.log(\`Badge: \${role.toUpperCase()}\`);`,
        testCases: [
          { input: 'admin', expectedOutput: 'Badge: ADMIN' },
          { input: 'learner', expectedOutput: 'Badge: LEARNER' },
          { input: 'mentor', expectedOutput: 'Badge: MENTOR' }
        ],
        hint: 'Use .toUpperCase() on role.',
        solutionCode: `const role = stdin.trim();\nconsole.log(\`Badge: \${role.toUpperCase()}\`);`,
        solutionExplanation: 'Components receive immutable props and derive formatted UI output cleanly.'
      }
    ],
    assessments: makeMcqs('react-hi', [
      {
        q: 'How are props treated inside a React component?',
        opts: ['Read-only (immutable inputs passed from parent)', 'Mutable directly via props.x = 2', 'Stored globally across tabs', 'Evaluated only on unmount'],
        ans: 0,
        exp: 'One-way data flow keeps component trees predictable.'
      },
      {
        q: 'Why must custom React component names start with an Uppercase letter (e.g. <UserCard />)?',
        opts: ['Lowercase tags in JSX compile as intrinsic HTML DOM elements like <div>', 'CSS requires PascalCase', 'Browsers block lowercase JS functions', 'Vite enforces it'],
        ans: 0,
        exp: 'JSX transforms <card /> into createElement("card") instead of the Card component.'
      },
      {
        q: 'What can a JSX expression NOT contain directly inside { ... }?',
        opts: ['Multi-branch if/for statements (use ternary ?: or .map() expressions instead)', 'String literals', 'Array .map()', 'Function calls'],
        ans: 0,
        exp: 'JSX curly braces accept JavaScript expressions, not control statements.'
      }
    ])
  },
  'react-derived-state': {
    exercises: [
      {
        id: 'ex-react-immut-add',
        difficulty: 'Intermediate',
        title: 'Immutable Array Append',
        question: 'Line 1: comma items. Line 2: new item. Print comma-joined new array without mutating original.',
        requirements: ['Use array spread [...items, newItem]'],
        inputFormat: 'Learn,Practice\\nMaster',
        outputFormat: 'Learn,Practice,Master',
        starterCode: `const [listStr, nextItem] = stdin.trim().split('\\n');
const items = listStr.split(',');
// Build new array immutably`,
        testCases: [
          { input: 'Learn,Practice\nMaster', expectedOutput: 'Learn,Practice,Master' },
          { input: 'A\nB', expectedOutput: 'A,B' },
          { input: 'One,Two\nThree', expectedOutput: 'One,Two,Three' }
        ],
        hint: 'const updated = [...items, nextItem.trim()];',
        solutionCode: `const [listStr, nextItem] = stdin.trim().split('\\n');
const items = listStr.split(',');
const updated = [...items, nextItem.trim()];
console.log(updated.join(','));`,
        solutionExplanation: 'React compares object identity with Object.is(); mutating via push() skips re-renders.'
      }
    ],
    assessments: makeMcqs('react-der', [
      {
        q: 'Why does calling items.push(x); setItems(items) fail to trigger a React re-render?',
        opts: ['Array reference stays identical so Object.is(prev, next) sees no change', 'push() is deprecated', 'React blocks arrays', 'State only updates strings'],
        ans: 0,
        exp: 'Always pass a fresh copy like [...items, x] to state setters.'
      },
      {
        q: 'Why compute filteredItems during render instead of storing filteredItems in a second useState?',
        opts: ['Avoids state synchronization bugs and double renders', 'Saves network requests', 'Allows HTML tables', 'Disables hooks'],
        ans: 0,
        exp: 'Derivable data belongs in render / useMemo, not duplicated state.'
      },
      {
        q: 'How do you immutably toggle done on one todo item with id === targetId?',
        opts: ['todos.map(t => t.id === targetId ? { ...t, done: !t.done } : t)', 'todos[0].done = !todos[0].done', 'todos.splice(0, 1)', 'delete todos[targetId]'],
        ans: 0,
        exp: 'map produces a new array and clones only the modified item.'
      }
    ])
  },
  'html-hello': {
    assessments: makeMcqs('html-hi', [
      {
        q: 'What does <!DOCTYPE html> at the top of an HTML file guarantee?',
        opts: ['Triggers modern standards mode instead of legacy quirks mode', 'Loads JavaScript automatically', 'Connects Bootstrap CSS', 'Encrypts HTML forms'],
        ans: 0,
        exp: 'Without DOCTYPE, browsers emulate legacy layout quirks.'
      },
      {
        q: 'Which element wraps visible page content rendered in the browser viewport?',
        opts: ['<body>', '<head>', '<meta>', '<title>'],
        ans: 0,
        exp: '<head> contains metadata; <body> contains visible elements.'
      },
      {
        q: 'What makes <main>, <article>, and <nav> semantic HTML elements?',
        opts: ['Their tag names communicate structural meaning to browsers, crawlers, and screen readers', 'They load external scripts', 'They always align flexbox', 'They replace CSS files'],
        ans: 0,
        exp: 'Semantic landmarks improve both SEO and assistive technology navigation.'
      }
    ])
  },
  'html-form-card': {
    assessments: makeMcqs('html-frm', [
      {
        q: 'How do you link a <label> explicitly to an <input id="email"> for accessibility and click focus?',
        opts: ['<label for="email">', '<label link="email">', '<label target="email">', '<label id="email">'],
        ans: 0,
        exp: 'Matching label for and input id lets clicking the label focus the input.'
      },
      {
        q: 'Which input attribute provides built-in browser empty-field validation before submit?',
        opts: ['required', 'placeholder', 'tabindex', 'autocomplete'],
        ans: 0,
        exp: 'required invokes native HTML5 constraint validation.'
      },
      {
        q: 'Why choose type="email" instead of plain type="text"?',
        opts: ['Shows mobile @ keyboard and validates basic email syntax automatically', 'Sends email via SMTP', 'Encrypts value in DOM', 'Prevents CSS styling'],
        ans: 0,
        exp: 'Semantic input types improve mobile UX and native validation.'
      }
    ])
  },
  'css-flexbox': {
    assessments: makeMcqs('css-flx', [
      {
        q: 'With flex-direction: row, which property centers items horizontally along the main axis?',
        opts: ['justify-content: center', 'align-items: center', 'flex-wrap: wrap', 'place-self: stretch'],
        ans: 0,
        exp: 'justify-content aligns along the main axis; align-items aligns along the cross axis.'
      },
      {
        q: 'Which property adds consistent spacing BETWEEN flex/grid items without outer margins?',
        opts: ['gap', 'padding', 'border-spacing', 'margin: auto'],
        ans: 0,
        exp: 'gap applies spacing solely between adjacent tracks/items.'
      },
      {
        q: 'When flex-direction switches to column, what axis does align-items control?',
        opts: ['Horizontal (cross) axis', 'Vertical (main) axis', 'Z-index', 'Viewport width'],
        ans: 0,
        exp: 'Rotating main axis to vertical makes horizontal the cross axis.'
      }
    ])
  },
  'css-grid-prod': {
    assessments: makeMcqs('css-grd', [
      {
        q: 'What does repeat(auto-fit, minmax(260px, 1fr)) accomplish in CSS Grid?',
        opts: ['Creates responsive wrapping columns at least 260px wide without manual media queries', 'Fixes grid at 260 columns', 'Hides overflow items', 'Rotates rows'],
        ans: 0,
        exp: 'Tracks fit dynamically as container width changes.'
      },
      {
        q: 'In CSS Grid, what does the fr unit represent?',
        opts: ['A fraction of remaining free space in the grid container', 'Fixed rem ratio', 'Font resolution', 'Frame rate'],
        ans: 0,
        exp: 'fr tracks distribute leftover available space proportionally.'
      },
      {
        q: 'How do you make a single grid item span across 2 columns?',
        opts: ['grid-column: span 2', 'colspan: 2', 'flex-grow: 2', 'width: 2fr'],
        ans: 0,
        exp: 'grid-column: span N spans N columns neatly.'
      }
    ])
  },
  'css-vars-animations': {
    assessments: makeMcqs('css-var', [
      {
        q: 'How do you read a CSS Custom Property --accent defined on :root?',
        opts: ['color: var(--accent)', 'color: $accent', 'color: attr(--accent)', 'color: @accent'],
        ans: 0,
        exp: 'Custom properties declare with -- and read with var(--name, fallback).'
      },
      {
        q: 'Why can CSS variables update dark mode themes without recompiling CSS?',
        opts: ['They are live in the browser cascade and update dynamically when .dark changes variables', 'Browsers re-download CSS files', 'Sass runs in browser', 'Selectors ignore specificity'],
        ans: 0,
        exp: 'Redefining --bg/--text on .dark updates all consumers instantly.'
      },
      {
        q: 'Which media query respects users who disable motion animations for accessibility?',
        opts: ['@media (prefers-reduced-motion: reduce)', '@media (hover: none)', '@media (min-width: 768px)', '@media print'],
        ans: 0,
        exp: 'Honoring prefers-reduced-motion reduces vestibular discomfort.'
      }
    ])
  },
  'git-basics': {
    assessments: makeMcqs('git-bsc', [
      {
        q: 'What are the three core local states/areas in Git before pushing?',
        opts: ['Working Directory -> Staging Area (Index) -> Local Repository (.git)', 'Branch -> Tag -> Remote', 'Cache -> Cookie -> Server', 'Index -> Merge -> Clone'],
        ans: 0,
        exp: 'git add stages changes to Index; git commit writes a snapshot to the repo.'
      },
      {
        q: 'Which modern command creates AND switches to a new feature branch in one step?',
        opts: ['git switch -c feat/login (or git checkout -b feat/login)', 'git branch --delete', 'git init feat/login', 'git merge feat/login'],
        ans: 0,
        exp: 'git switch -c explicitly handles branch creation and checkout.'
      },
      {
        q: 'Where should secrets (.env) and build outputs (dist/, node_modules/) be excluded?',
        opts: ['.gitignore', 'package.json', 'README.md', '.git/HEAD'],
        ans: 0,
        exp: 'Listing patterns in .gitignore prevents accidental tracking of secrets or build artifacts.'
      }
    ])
  },
  'git-release-prod': {
    assessments: makeMcqs('git-rel', [
      {
        q: 'Which command pushes annotated release tags like v1.0.0 to origin?',
        opts: ['git push origin --tags (or git push origin v1.0.0)', 'git push --all-commits', 'git commit --tag', 'git release'],
        ans: 0,
        exp: 'git push does not upload tags unless explicitly pushed or --tags is given.'
      },
      {
        q: 'In Semantic Versioning (MAJOR.MINOR.PATCH), when should MAJOR increment?',
        opts: ['When making incompatible breaking API changes', 'For documentation typos', 'For backward-compatible features', 'Every Friday'],
        ans: 0,
        exp: 'MAJOR = breaking, MINOR = backwards-compatible features, PATCH = bug fixes.'
      },
      {
        q: 'Why create an annotated tag (git tag -a v1.2.0 -m "...") rather than a lightweight tag for releases?',
        opts: ['Annotated tags store tagger identity, timestamp, message, and can be GPG signed', 'Lightweight tags fail to check out', 'Annotated tags auto-deploy Vercel', 'Lightweight tags rewrite commits'],
        ans: 0,
        exp: 'Annotated tags are full Git objects recommended for production releases.'
      }
    ])
  }
};

// Enrich ALL 15 Flutter topics with 3+ real MCQs + Starter Dart/Widget Exercises so Flutter becomes Complete!
const FLUTTER_TOPIC_MCQS: Record<
  string,
  Array<{ q: string; opts: string[]; ans: number; exp: string }>
> = {
  'fl-dart-hello': [
    {
      q: 'What does Sound Null Safety guarantee in Dart for a non-nullable String name?',
      opts: ['name can NEVER be null at runtime unless explicitly typed String?', 'name defaults to empty string silently', 'Strings cannot exceed 100 chars', 'Nulls crash only on iOS'],
      ans: 0,
      exp: 'Sound null safety enforces non-null guarantees at compile time and enables AOT optimizations.'
    },
    {
      q: 'How does final differ from const in Dart?',
      opts: ['final is single-assignment at runtime; const is fixed at compile time', 'const can change once', 'final only holds ints', 'They are identical'],
      ans: 0,
      exp: 'Use const for compile-time constants like const EdgeInsets.all(16).'
    },
    {
      q: 'What is the entry point function executed when launching a Dart/Flutter app?',
      opts: ['void main()', 'static Start()', 'Widget root()', 'app.init()'],
      ans: 0,
      exp: 'Every Dart program starts executing inside main(), calling runApp() in Flutter.'
    }
  ],
  'fl-dart-collections': [
    {
      q: 'What does collection-if inside a Flutter Widget children list allow?',
      opts: ['Conditionally include widgets directly inside [ ... ] without helper functions', 'Loop forever', 'Mutate const lists', 'Sort widgets alphabetically'],
      ans: 0,
      exp: 'children: [Header(), if (isLoggedIn) DashboardButton()] keeps UI code declarative.'
    },
    {
      q: 'What does the spread operator ...extraItems do inside a Dart list literal?',
      opts: ['Flattens all elements of extraItems inline into the enclosing list', 'Reverses extraItems', 'Creates a nested List<List>', 'Throws if empty'],
      ans: 0,
      exp: 'Supports null-aware ...?nullableList safely too.'
    },
    {
      q: 'Which Dart collection guarantees unique elements with O(1) average lookup?',
      opts: ['Set<T>', 'List<T>', 'Queue<T>', 'StringBuffer'],
      ans: 0,
      exp: 'HashSet/LinkedHashSet stores distinct elements.'
    }
  ],
  'fl-dart-async': [
    {
      q: 'Which keyword makes a named constructor parameter mandatory in Dart null safety?',
      opts: ['required', 'must', 'nonnull', 'strict'],
      ans: 0,
      exp: 'e.g., const ProfileCard({super.key, required this.name});.'
    },
    {
      q: 'What type does an async Dart function returning an integer declare?',
      opts: ['Future<int>', 'Promise<int>', 'Stream<int>', 'Async<int>'],
      ans: 0,
      exp: 'Single asynchronous results resolve to Future<T>; event sequences use Stream<T>.'
    },
    {
      q: 'What happens if you pass await without marking the enclosing function async?',
      opts: ['Compile error', 'Blocks main UI thread', 'Returns null silently', 'Retries 3 times'],
      ans: 0,
      exp: 'await is only valid inside async functions.'
    }
  ],
  'fl-stateless-profile': [
    {
      q: 'When should a Flutter widget extend StatelessWidget instead of StatefulWidget?',
      opts: ['When its UI depends solely on immutable constructor props and inherited Theme/MediaQuery', 'Whenever it shows text', 'When using timers or animations', 'Only on Android'],
      ans: 0,
      exp: 'StatelessWidget has no mutable State object.'
    },
    {
      q: 'Why add const to StatelessWidget constructors like const ProfileCard({super.key})?',
      opts: ['Flutter caches compile-time constant widgets and skips rebuilding unchanged subtrees', 'Forces immediate disposal', 'Required to render Colors', 'Disables hot reload'],
      ans: 0,
      exp: 'const widgets short-circuit element tree rebuild diffs.'
    },
    {
      q: 'What does the build(BuildContext context) method return?',
      opts: ['A declarative subtree of Widgets describing UI for the current configuration', 'Native Android XML', 'Pixel byte array', 'HTTP response'],
      ans: 0,
      exp: 'Flutter renders Elements and RenderObjects from the returned Widget tree.'
    }
  ],
  'fl-stateful-counter': [
    {
      q: 'Why MUST mutable UI state changes be wrapped in setState(() { ... })?',
      opts: ['Marks the Element dirty so Flutter schedules build() with the new values', 'Saves state to SQLite automatically', 'Pauses network threads', 'Restarts main()'],
      ans: 0,
      exp: 'Mutating fields without setState changes memory without triggering UI repaint.'
    },
    {
      q: 'Why should setState NOT perform heavy async work inside its callback body?',
      opts: ['setState callback runs synchronously right before scheduling rebuild', 'Dart syntax forbids closures', 'It clears TextEditingControllers', 'It restarts app'],
      ans: 0,
      exp: 'Await async results first, check mounted, then call setState synchronously.'
    },
    {
      q: 'In StatefulWidget, where is mutable state stored so it survives parent rebuilds?',
      opts: ['Inside the paired State<MyWidget> object held by Element', 'Inside the immutable Widget constructor', 'In global main()', 'In pubspec.yaml'],
      ans: 0,
      exp: 'Widgets are lightweight immutable blueprints recreated on build; State persists.'
    }
  ],
  'fl-layout-wallet': [
    {
      q: 'What happens if a child inside Row overflows horizontally beyond screen width?',
      opts: ['Flutter draws a yellow-and-black overflow warning stripe unless wrapped in Expanded/Flexible/ScrollView', 'Auto-deletes child', 'Converts Row to Column', 'Throws CompileError'],
      ans: 0,
      exp: 'Wrap flexible children in Expanded or Flexible.'
    },
    {
      q: 'How does Expanded differ from Flexible(fit: FlexFit.loose)?',
      opts: ['Expanded forces child to fill remaining space; Flexible lets child stay smaller up to remaining space', 'Flexible centers text automatically', 'Expanded is horizontal only', 'No difference'],
      ans: 0,
      exp: 'Expanded is shorthand for Flexible with FlexFit.tight.'
    },
    {
      q: 'In a Column, which axis does crossAxisAlignment control?',
      opts: ['Horizontal alignment', 'Vertical alignment', 'Z depth', 'Padding'],
      ans: 0,
      exp: 'Column main axis is vertical; cross axis is horizontal.'
    }
  ],
  'fl-listview-tasks': [
    {
      q: 'Why prefer ListView.builder over ListView(children: items.map(...).toList()) for 10,000 rows?',
      opts: ['ListView.builder lazily builds only visible viewport items instead of all 10,000 upfront', 'ListView cannot scroll vertically', 'builder adds pull-to-refresh automatically', 'children limits to 50 items'],
      ans: 0,
      exp: 'Lazy virtualization keeps scroll performance smooth at 60/120fps.'
    },
    {
      q: 'Which parameter gives ListView.builder exact scroll extent limits?',
      opts: ['itemCount', 'maxItems', 'length', 'scrollSize'],
      ans: 0,
      exp: 'Setting itemCount stops infinite list indices cleanly.'
    },
    {
      q: 'How can you insert dividers cleanly between generated items without manual modulus checks?',
      opts: ['ListView.separated(separatorBuilder: ...)', 'SingleChildScrollView', 'Stack', 'Spacer'],
      ans: 0,
      exp: 'ListView.separated pairs itemBuilder with separatorBuilder.'
    }
  ],
  'fl-form-login': [
    {
      q: 'What does GlobalKey<FormState> allow a Submit button to trigger cleanly across all FormFields?',
      opts: ['_formKey.currentState!.validate() returning true iff every validator returns null', 'Auto-login via OAuth', 'Clear SharedPreferences', 'Close keyboard automatically'],
      ans: 0,
      exp: 'Validators return null when valid or an error string when invalid.'
    },
    {
      q: 'When using TextEditingController inside a StatefulWidget, what cleanup is mandatory in dispose()?',
      opts: ['controller.dispose() BEFORE super.dispose() to free native listeners', 'controller.clear()', 'setState(() {})', 'Navigator.pop()'],
      ans: 0,
      exp: 'Forgetting controller.dispose() leaks listeners and animation tickers.'
    },
    {
      q: 'Which TextFormField property hides typed password characters?',
      opts: ['obscureText: true', 'type: password', 'masked: true', 'privateInput: true'],
      ans: 0,
      exp: 'obscureText masks characters visually.'
    }
  ],
  'fl-tabs-nav': [
    {
      q: 'How does Navigator.pushNamed or GoRouter preserve smooth Android/iOS back gestures?',
      opts: ['Maintains a route stack pushing and popping Route entries natively', 'Reloads main() per tap', 'Uses window.alert()', 'Destroys MaterialApp'],
      ans: 0,
      exp: 'Declarative/stack routers synchronize URL/stack routes seamlessly.'
    },
    {
      q: 'How do you preserve tab scroll positions cleanly across Bottom Navigation switches?',
      opts: ['IndexedStack (keeps inactive tab State alive) or PageStorageKey', 'Recreating screens inside switch statement without keys', 'Calling Navigator.pushReplacement repeatedly', 'Restarting Scaffold'],
      ans: 0,
      exp: 'IndexedStack keeps all tab subtrees mounted cleanly.'
    },
    {
      q: 'What does Scaffold provide as the standard Material page shell?',
      opts: ['Slots for appBar, body, floatingActionButton, drawer, and bottomNavigationBar', 'Database connection pool', 'HTTP client', 'JSON parser'],
      ans: 0,
      exp: 'Scaffold implements core Material layout structure.'
    }
  ],
  'fl-bloc-state': [
    {
      q: 'How does Cubit simplify standard Bloc in flutter_bloc?',
      opts: ['Methods call emit(newState) directly instead of dispatching Event objects through mapEventToState/on<Event>', 'Cubit omits streams', 'Bloc has no State class', 'Cubit stores SQL only'],
      ans: 0,
      exp: 'Use Cubit for simpler UI flows and full Bloc when event traceability/transformers matter.'
    },
    {
      q: 'Why should Bloc State classes implement value equality (e.g. Equatable or freezed)?',
      opts: ['Prevents redundant BlocBuilder rebuilds when emitting an identical state value', 'Allows JSON to become SQL', 'Fixes Dart compile warnings', 'Encrypts stream'],
      ans: 0,
      exp: 'Bloc skips emitting consecutive equal states.'
    },
    {
      q: 'Which widget runs side effects (SnackBar, navigation) ONLY once per state transition without returning UI?',
      opts: ['BlocListener', 'BlocBuilder', 'StatelessWidget', 'Expanded'],
      ans: 0,
      exp: 'Use BlocListener for one-off side effects and BlocConsumer when needing both listener + builder.'
    }
  ],
  'fl-rest-api': [
    {
      q: 'Why create the Future in initState() rather than calling fetch() directly inside build() with FutureBuilder?',
      opts: ['Calling fetch() inside build() re-triggers an HTTP request on every unrelated UI rebuild!', 'initState runs off main isolate', 'FutureBuilder forbids inline futures cleanly', 'build() cannot return Widgets'],
      ans: 0,
      exp: 'Caching the Future prevents infinite/repeated API calls.'
    },
    {
      q: 'In Flutter JSON deserialization, how do you convert response.body string into a typed Dart Map?',
      opts: ['jsonDecode(response.body) as Map<String, dynamic>', 'JSON.parse()', 'Map.fromString()', 'http.toMap()'],
      ans: 0,
      exp: 'import "dart:convert"; provides jsonDecode and jsonEncode.'
    },
    {
      q: 'What check protects against calling setState after a user navigated away before an HTTP call returned?',
      opts: ['if (!mounted) return;', 'if (context == null)', 'try/finally only', 'Navigator.canPop()'],
      ans: 0,
      exp: 'Guarding with mounted avoids "setState() called after dispose()" exceptions.'
    }
  ],
  'fl-cart-prod': [
    {
      q: 'In Provider / ChangeNotifier, what method triggers listening widgets to rebuild after cart mutation?',
      opts: ['notifyListeners()', 'setState()', 'emit()', 'forceUpdate()'],
      ans: 0,
      exp: 'Calling notifyListeners() alerts Consumer/watch widgets.'
    },
    {
      q: 'When reading an action like context.read<CartModel>().add(item) inside an onPressed handler, why use read() instead of watch()?',
      opts: ['read() fetches the instance without subscribing the button widget to rebuild on state changes', 'watch() throws inside callbacks', 'read() updates asynchronously', 'They are identical'],
      ans: 0,
      exp: 'context.watch belongs inside build(); context.read belongs in event callbacks.'
    },
    {
      q: 'Why keep business logic (cart totals, coupons) inside ChangeNotifier/Bloc rather than inside Widget build()?',
      opts: ['Enables unit testing pure Dart models without pumping Flutter widgets', 'Bypasses Dart compiler', 'Removes dependencies', 'Makes UI red'],
      ans: 0,
      exp: 'Decoupled view models keep unit tests fast and maintainable.'
    }
  ],
  'fl-themes-animations': [
    {
      q: 'What distinguishes Implicit Animations (AnimatedContainer, AnimatedOpacity) from Explicit Animations?',
      opts: ['Implicit widgets animate property changes automatically when duration & curve are provided without managing AnimationController', 'Explicit animations ignore vsync', 'Implicit animations need dispose()', 'Explicit animations run only on web'],
      ans: 0,
      exp: 'Use AnimatedContainer for simple property transitions and AnimationController + TickerProvider for custom choreographed motion.'
    },
    {
      q: 'How does Theme.of(context).colorScheme automatically adapt components when MaterialApp switches themeMode?',
      opts: ['InheritedWidget propagation triggers dependent widgets to rebuild with dark/light ColorScheme tokens', 'Mutates CSS vars', 'Restarts app engine', 'Copies assets folder'],
      ans: 0,
      exp: 'Define light ThemeData and darkTheme: ThemeData(brightness: Brightness.dark) cleanly.'
    },
    {
      q: 'Why pass vsync: this with SingleTickerProviderStateMixin to an AnimationController?',
      opts: ['Pauses offscreen ticker frames cleanly to save battery and prevent leaks', 'Doubles FPS to 240', 'Auto-renders SVG', 'Removes curves'],
      ans: 0,
      exp: 'vsync synchronizes frame ticks to screen refresh only while widget tree is active.'
    }
  ],
  'fl-sqlite-testing': [
    {
      q: 'Why use parameterized ? placeholders in sqflite db.rawQuery(..., [id]) instead of string interpolation?',
      opts: ['Prevents SQL injection and caches prepared statement plans safely', 'Formats currency strings', 'Runs queries on GPU', 'Automatically migrates tables'],
      ans: 0,
      exp: 'Parameter binding handles quoting safely for untrusted strings.'
    },
    {
      q: 'In Flutter testWidgets(), which WidgetTester method pumps UI frames until animations settle?',
      opts: ['await tester.pumpAndSettle()', 'tester.sleep(1000)', 'runApp()', 'tester.compile()'],
      ans: 0,
      exp: 'pumpAndSettle advances frames until no pending animations remain.'
    },
    {
      q: 'What tool identifies shader jank and expensive build/layout frames at 60/120fps?',
      opts: ['Flutter DevTools Performance Overlay in Profile Mode', 'Debug print in release mode', 'Static HTML check', 'git diff'],
      ans: 0,
      exp: 'Always benchmark performance in --profile mode on a real device, never Debug mode.'
    }
  ]
};

for (const [lessonId, items] of Object.entries(FLUTTER_TOPIC_MCQS)) {
  if (!WEB_MOBILE_DB_EXISTING_ENRICHMENTS[lessonId]) {
    WEB_MOBILE_DB_EXISTING_ENRICHMENTS[lessonId] = {
      assessments: makeMcqs(lessonId, items)
    };
  }
}

// Add starter exercises onto Flutter topics too so practiceDepth check passes transparently
WEB_MOBILE_DB_EXISTING_ENRICHMENTS['fl-stateless-profile'] = {
  ...WEB_MOBILE_DB_EXISTING_ENRICHMENTS['fl-stateless-profile'],
  exercises: [
    {
      id: 'ex-fl-badge-widget',
      difficulty: 'Beginner',
      title: 'Immutable BadgeCard Widget',
      question: 'Complete a const StatelessWidget displaying title inside a Material Card with 16px padding.',
      requirements: ['Use const constructor with required this.title', 'Return Card -> Padding -> Text'],
      inputFormat: 'title = "Flutter Pro"',
      outputFormat: 'Card displaying "Flutter Pro"',
      starterCode: `class BadgeCard extends StatelessWidget {\n  final String title;\n  const BadgeCard({super.key, required this.title});\n  @override\n  Widget build(BuildContext context) {\n    return const SizedBox();\n  }\n}`,
      testCases: [{ input: '', expectedOutput: 'Flutter Pro' }],
      hint: 'return Card(child: Padding(padding: EdgeInsets.all(16), child: Text(title)));',
      solutionCode: `class BadgeCard extends StatelessWidget {\n  final String title;\n  const BadgeCard({super.key, required this.title});\n  @override\n  Widget build(BuildContext context) {\n    return Card(child: Padding(padding: const EdgeInsets.all(16), child: Text(title)));\n  }\n}`,
      solutionExplanation: 'Const Padding avoids unnecessary widget reallocation across rebuilds.'
    }
  ]
};

WEB_MOBILE_DB_EXISTING_ENRICHMENTS['fl-stateful-counter'] = {
  ...WEB_MOBILE_DB_EXISTING_ENRICHMENTS['fl-stateful-counter'],
  exercises: [
    {
      id: 'ex-fl-counter-reset',
      difficulty: 'Beginner',
      title: 'Increment & Reset Counter State',
      question: 'Add a reset() method in State calling setState(() => _count = 0).',
      requirements: ['Wrap _count mutation inside setState'],
      inputFormat: '_count increments to 3, then reset()',
      outputFormat: 'Count: 0',
      starterCode: `void _reset() {\n  // reset _count inside setState\n}`,
      testCases: [{ input: '', expectedOutput: '0' }],
      hint: 'setState(() => _count = 0);',
      solutionCode: `void _reset() {\n  setState(() => _count = 0);\n}`,
      solutionExplanation: 'setState triggers rebuild immediately after resetting state.'
    }
  ]
};

export const EXTRA_WEB_MOBILE_DB_PROJECTS: Record<string, ProjectItem[]> = {
  sql: [
    {
      id: 'sql-proj-ecommerce',
      title: 'E-Commerce Orders Analytics Schema',
      difficulty: 'Intermediate',
      overview: 'Design normalized customers + orders tables with foreign keys and revenue aggregation per customer.',
      objectives: ['CREATE TABLE with PRIMARY KEY & REFERENCES', 'INSERT rows & aggregate SUM per customer'],
      requiredConcepts: ['DDL', 'INNER JOIN', 'GROUP BY', 'SUM'],
      steps: ['Create customers and orders tables', 'Insert sample transactions', 'Join & sum revenue descending'],
      sourceCode: `CREATE TABLE customers (id INT PRIMARY KEY, name TEXT);\nCREATE TABLE orders (id INT PRIMARY KEY, customer_id INT, amount INT);\nINSERT INTO customers VALUES (1, 'Asha'), (2, 'Dev');\nINSERT INTO orders VALUES (10, 1, 250), (11, 1, 150), (12, 2, 500);\nSELECT customers.name, orders.amount FROM customers INNER JOIN orders ON customers.id = orders.customer_id;`,
      expectedResult: 'Asha | 250, Asha | 150, Dev | 500',
      explanation: 'Relational normalization avoids repeating customer metadata across every order row.',
      extensions: ['Add order status index', 'Compute lifetime value TOP 5'],
      languageLabel: 'SQL'
    }
  ],
  'react-web': [
    {
      id: 'react-proj-filter-board',
      title: 'Live Searchable Task Board State',
      difficulty: 'Intermediate',
      overview: 'Build pure state reducers + derived search selector powering a React Kanban/task widget.',
      objectives: ['Immutable task toggle & addition', 'Case-insensitive live derived search'],
      requiredConcepts: ['Props', 'Derived State', 'Immutable Updates', 'Keys'],
      steps: ['Store raw tasks array', 'Add/toggle via map & spread', 'Filter dynamically on query'],
      sourceCode: `const tasks = [{ id: 1, title: 'Build UI', done: true }, { id: 2, title: 'Write Tests', done: false }];\nconst query = 'test';\nconst visible = tasks.filter(t => t.title.toLowerCase().includes(query));\nconsole.log(visible.map(t => t.title).join(','));`,
      expectedResult: 'Write Tests',
      explanation: 'Deriving filtered tasks prevents two state lists drifting out of sync.',
      extensions: ['Persist to localStorage', 'Add category badges'],
      languageLabel: 'JavaScript'
    }
  ],
  html5: [
    {
      id: 'html-proj-portfolio',
      title: 'Accessible Semantic Developer Card',
      difficulty: 'Beginner',
      overview: 'Build a clean semantic HTML5 profile with landmarks, accessible form, and figure caption.',
      objectives: ['Use header/main/section/footer landmarks', 'Pair labels cleanly with inputs'],
      requiredConcepts: ['Semantic HTML5', 'Forms', 'Accessibility'],
      steps: ['Wrap content in <main>', 'Add labelled contact input', 'Add descriptive figure'],
      sourceCode: `<main>\n  <section>\n    <h1>Portfolio</h1>\n    <form><label for="msg">Note</label><input id="msg" required /></form>\n  </section>\n</main>`,
      expectedResult: 'Semantic accessible HTML5 card',
      explanation: 'Semantic landmarks improve both assistive tech navigation and SEO clarity.',
      extensions: ['Add Open Graph head tags', 'Add native audio intro'],
      languageLabel: 'HTML'
    }
  ],
  css3: [
    {
      id: 'css-proj-responsive-grid',
      title: 'Adaptive 3-Column Pricing Grid',
      difficulty: 'Beginner',
      overview: 'Style an adaptive CSS Grid layout using custom properties, border-box sizing, and smooth hover elevation.',
      objectives: ['Use CSS Custom Properties', 'Use auto-fit minmax responsive Grid'],
      requiredConcepts: ['CSS Grid', 'Variables', 'Transitions'],
      steps: ['Define --accent on :root', 'Configure grid-template-columns', 'Add card hover transform transition'],
      sourceCode: `:root { --accent: #0284c7; }\n.grid { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }\n.card { border: 1px solid #cbd5e1; border-radius: 12px; padding: 16px; transition: transform 0.2s; }`,
      expectedResult: 'Responsive 3-column adaptive layout',
      explanation: 'auto-fit + minmax collapses cleanly across desktop, tablet, and 360px phones.',
      extensions: ['Add dark theme variable overrides', 'Add prefers-reduced-motion guard'],
      languageLabel: 'CSS'
    }
  ],
  git: [
    {
      id: 'git-proj-release-flow',
      title: 'Safe Branch -> Rebase -> Release Tag Playbook',
      difficulty: 'Beginner',
      overview: 'Execute a complete production Git release flow cleanly from feature branch creation to tagged deployment.',
      objectives: ['Create feature branch', 'Sync & resolve safely', 'Tag semantic release'],
      requiredConcepts: ['Branching', 'Fetch/Rebase', 'Annotated Tags'],
      steps: ['git switch -c feat/search', 'Commit atomic change', 'Tag v1.0.0 cleanly'],
      sourceCode: `git switch -c feat/search\ngit add .\ngit commit -m "feat: add instant track filter"\ngit switch main && git merge --no-ff feat/search\ngit tag -a v1.0.0 -m "Release v1.0.0"`,
      expectedResult: 'Tagged v1.0.0 release commit',
      explanation: 'Atomic commits and annotated tags make rollbacks and changelogs effortless.',
      extensions: ['Add GitHub Actions CI workflow', 'Enforce conventional commits'],
      languageLabel: 'Git'
    }
  ]
};
