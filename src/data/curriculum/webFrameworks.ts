import type { Track } from '../../types/curriculum';
import { webAndInfraTracks } from '../webAndInfraTracks';

const baseHtml = webAndInfraTracks.find((t) => t.id === 'html5')!;
const baseCss = webAndInfraTracks.find((t) => t.id === 'css3')!;
const baseReact = webAndInfraTracks.find((t) => t.id === 'react-web')!;
const baseNode = webAndInfraTracks.find((t) => t.id === 'nodejs')!;

const expandedHtml: Track = {
  ...baseHtml,
  courseTitle: 'Complete Semantic HTML5 & Web Accessibility',
  badge: 'Live Mobile Preview',
  modules: [
    ...baseHtml.modules,
    {
      id: 'html-m2-semantic',
      title: 'Module 2: Semantic Landmarks, Tables, Media & Accessibility',
      description: 'Structure accessible tables, metadata, ARIA labels, and semantic landmarks.',
      lessons: [
        {
          id: 'html-semantic-table',
          stepNumber: 3,
          title: 'Semantic Tables, Metadata & Accessibility',
          chapterTitle: 'Chapter 3: Tables, Landmarks & ARIA',
          subtopics: ['<thead> / <tbody> / <th scope>', '<header>/<nav>/<main>/<footer>', 'alt & aria-label', 'SEO <meta> tags'],
          shortSummary: 'Build accessible data tables and semantic page landmarks rendered live on Mobile.',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          published: true,
          detailedExplanation: [
            'Semantic landmarks (<header>, <nav>, <main>, <article>, <footer>) let screen readers and search engines understand page structure immediately.',
            'Tables should always separate <thead> from <tbody> and mark headers with <th scope="col">.'
          ],
          keyTakeaways: [
            'Always provide descriptive alt text on informative <img> tags.',
            'Use native <button> instead of clickable <div> for keyboard accessibility.'
          ],
          realWorldUse: 'Accessible enterprise dashboards, SEO-friendly SaaS marketing pages.',
          previewKind: 'mobile-html',
          languageLabel: 'HTML',
          runnerKind: 'html',
          code: `<main style="padding: 16px; font-family: system-ui;">
  <h2 style="font-size: 16px; color: #0f172a; margin: 0 0 10px;">API Latency Report</h2>
  <table style="width: 100%; border-collapse: collapse; font-size: 12px;">
    <thead>
      <tr style="background: #e0f2fe; color: #0369a1;">
        <th scope="col" style="padding: 8px; text-align: left;">Service</th>
        <th scope="col" style="padding: 8px; text-align: left;">p95</th>
      </tr>
    </thead>
    <tbody>
      <tr style="border-bottom: 1px solid #e2e8f0;"><td style="padding: 8px;">Auth</td><td style="padding: 8px;">18ms</td></tr>
      <tr><td style="padding: 8px;">Billing</td><td style="padding: 8px;">24ms</td></tr>
    </tbody>
  </table>
</main>`,
          expectedOutput: 'Accessible HTML5 table rendered in Mobile Screen',
          assessments: {
            mcqs: [
              {
                id: 'html-a11y-mcq-1',
                question: 'Which HTML element represents the dominant unique content of a page?',
                options: ['<section>', '<main>', '<div class="main">', '<article>'],
                correctIndex: 1,
                explanation: 'The <main> landmark identifies the primary page content for assistive technologies.'
              },
              {
                id: 'html-a11y-mcq-2',
                question: 'Which attribute connects a <label> to an <input> element?',
                options: ['name', 'for (matching input id)', 'title', 'placeholder'],
                correctIndex: 1,
                explanation: '<label for="email"> binds cleanly to <input id="email">.'
              },
              {
                id: 'html-a11y-mcq-3',
                question: 'What is the purpose of <meta name="viewport" content="width=device-width, initial-scale=1.0">?',
                options: ['Loads CSS', 'Instructs mobile browsers to match layout width to device screen width', 'Enables SEO keywords', 'Sets dark mode'],
                correctIndex: 1,
                explanation: 'Without the viewport meta tag, mobile browsers render pages zoomed out at ~980px.'
              },
              {
                id: 'html-a11y-mcq-4',
                question: 'Which attribute makes a decorative image ignored by screen readers?',
                options: ['alt=""', 'alt="image"', 'aria-label="pic"', 'hidden'],
                correctIndex: 0,
                explanation: 'An empty alt="" tells screen readers to skip decorative icons/images.'
              },
              {
                id: 'html-a11y-mcq-5',
                question: 'Which element should wrap primary navigation links?',
                options: ['<menu>', '<nav>', '<aside>', '<header>'],
                correctIndex: 1,
                explanation: '<nav> designates a major navigation landmark.'
              }
            ],
            outputPredictions: [
              {
                id: 'html-a11y-op-1',
                code: `<input type="email" required />`,
                expectedOutput: 'Email input with native browser format & required validation',
                explanation: 'HTML5 validates email format automatically on form submit.'
              },
              {
                id: 'html-a11y-op-2',
                code: `<a href="https://example.com" target="_blank" rel="noopener noreferrer">Docs</a>`,
                expectedOutput: 'External link opening safely in a new tab',
                explanation: 'rel="noopener noreferrer" prevents tabnabbing security risks.'
              },
              {
                id: 'html-a11y-op-3',
                code: `<details><summary>FAQ</summary><p>Answer</p></details>`,
                expectedOutput: 'Native expandable accordion widget without JavaScript',
                explanation: '<details>/<summary> provides built-in keyboard-accessible toggling.'
              }
            ],
            findErrors: [
              {
                id: 'html-a11y-err-1',
                buggyCode: `<div onclick="submit()">Submit</div>`,
                errorDescription: 'Non-semantic clickable <div> lacks keyboard focus and button ARIA role.',
                fixedCode: `<button type="button" onclick="submit()">Submit</button>`
              },
              {
                id: 'html-a11y-err-2',
                buggyCode: `<img src="chart.png">`,
                errorDescription: 'Missing alt attribute hurts accessibility and fails HTML validation.',
                fixedCode: `<img src="chart.png" alt="Monthly API latency chart">`
              }
            ],
            shortAnswers: [
              {
                question: 'Why should placeholder never replace a <label>?',
                sampleAnswer: 'Placeholders disappear once the user starts typing, have low contrast, and are not reliably announced as accessible form labels.'
              }
            ],
            interviewQuestions: [
              {
                question: 'What is the difference between <section> and <article>?',
                answer: '<article> represents self-contained syndicated content (like a blog post or product card), while <section> groups thematically related content within a document.'
              }
            ]
          }
        }
      ]
    }
  ]
};

const expandedCss: Track = {
  ...baseCss,
  courseTitle: 'Modern CSS3: Box Model, Flexbox, Grid, Variables & Animations',
  badge: 'Live Mobile Preview',
  modules: [
    ...baseCss.modules,
    {
      id: 'css-m2-advanced',
      title: 'Module 2: CSS Variables, Transitions & Responsive Media Queries',
      description: 'Custom properties (--var), specificity, z-index, and keyframe animations.',
      lessons: [
        {
          id: 'css-vars-animations',
          stepNumber: 3,
          title: 'CSS Custom Properties, Transitions & Media Queries',
          chapterTitle: 'Chapter 3: Design Tokens & Responsive Motion',
          subtopics: [':root --variables', 'Specificity & cascade', '@media queries', 'transition & @keyframes'],
          shortSummary: 'Define reusable CSS color tokens and smooth hardware-accelerated hover transitions.',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          published: true,
          detailedExplanation: [
            'CSS Custom Properties (--brand: #0284c7) let teams theme entire apps cleanly without duplicating hex colors.',
            'Animate transform and opacity rather than width/top so animations stay on the GPU compositor thread at 60fps.'
          ],
          keyTakeaways: [
            'Specificity order: inline > #id > .class/:pseudo-class > element.',
            'Always set box-sizing: border-box so padding stays inside declared widths.'
          ],
          realWorldUse: 'Dark/light theme switching, responsive breakpoints, micro-interactions.',
          previewKind: 'mobile-css',
          languageLabel: 'CSS',
          runnerKind: 'css',
          code: `:root { --sky: #0284c7; }
.card {
  background: #ffffff;
  border: 2px solid var(--sky);
  border-radius: 14px;
  padding: 16px;
  margin: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.badge {
  background: var(--sky);
  color: #ffffff;
  padding: 5px 10px;
  border-radius: 999px;
  font-size: 12px;
}`,
          expectedOutput: 'CSS Variables card rendered live in Mobile Screen'
        }
      ]
    }
  ]
};

export const webFrameworkTracks: Track[] = [
  expandedHtml,
  expandedCss,
  baseReact,
  baseNode,
  {
    id: 'nextjs',
    name: 'Next.js',
    shortName: 'Next.js',
    courseTitle: 'Next.js App Router & Full-Stack React',
    tagline: 'Server Components, file-based routing, Server Actions, API Route Handlers, and SSR/SSG caching.',
    category: 'web',
    badge: 'Full-Stack React',
    description:
      'Master Next.js App Router architecture: app/ page routing, React Server Components vs Client Components, dynamic [slug] routes, Route Handlers (GET/POST), and metadata SEO.',
    highlights: ['App Router & RSC', 'Route Handlers', 'SSR & Caching'],
    modules: [
      {
        id: 'next-m1',
        title: 'Module 1: App Router, Server Components & API Handlers',
        description: 'Build fast server-rendered pages and typed Route Handlers.',
        lessons: [
          {
            id: 'next-routing-rsc',
            stepNumber: 1,
            title: 'App Router, Server vs Client Components & Route Handlers',
            chapterTitle: 'Chapter 1: Next.js App Router',
            subtopics: ['app/layout.tsx & page.tsx', '"use client" boundary', 'Dynamic [id] params', 'GET/POST route.ts'],
            shortSummary: 'Separate zero-bundle Server Components from interactive Client Components and define API Route Handlers.',
            difficulty: 'Intermediate',
            estimatedMinutes: 6,
            published: true,
            detailedExplanation: [
              'In the Next.js App Router, components inside app/ are React Server Components (RSC) by default—fetching DB/API data securely on the server without shipping server libraries to the browser.',
              'Add "use client" at the top of a file only when a component uses useState, useEffect, or browser event handlers.'
            ],
            keyTakeaways: [
              'Keep "use client" leaves as small as possible to minimize client JS bundle.',
              'app/api/health/route.ts exports named HTTP methods like GET and POST.'
            ],
            realWorldUse: 'SEO-critical SaaS apps, e-commerce storefronts, full-stack dashboards.',
            languageLabel: 'TypeScript',
            runnerKind: 'ts',
            code: `interface RouteResponse {
  status: string;
  cached: boolean;
}
function GET(): RouteResponse {
  return { status: "ok", cached: true };
}
console.log(GET());`,
            expectedOutput: `{"status":"ok","cached":true}`,
            assessments: {
              mcqs: [
                {
                  id: 'next-mcq-1',
                  question: 'What is the default component type inside the Next.js App Router (app/)?',
                  options: ['Client Component', 'React Server Component (RSC)', 'Web Worker', 'Static HTML only'],
                  correctIndex: 1,
                  explanation: 'Components in app/ are Server Components by default unless marked with "use client".'
                },
                {
                  id: 'next-mcq-2',
                  question: 'When must you add `"use client"` at the top of a Next.js component?',
                  options: ['When using async/await', 'When using useState, useEffect, or onClick handlers', 'When importing CSS', 'Always'],
                  correctIndex: 1,
                  explanation: 'React hooks and interactive DOM event handlers require a Client Component.'
                },
                {
                  id: 'next-mcq-3',
                  question: 'Which file in app/users/[id]/ matches URL /users/42?',
                  options: ['index.tsx', 'page.tsx', 'route.html', 'view.tsx'],
                  correctIndex: 1,
                  explanation: 'page.tsx makes a route segment publicly accessible.'
                },
                {
                  id: 'next-mcq-4',
                  question: 'Which Next.js component automatically optimizes image resizing, lazy loading, and WebP/AVIF formats?',
                  options: ['<img>', '<Picture>', 'next/image (<Image />)', '<Media />'],
                  correctIndex: 2,
                  explanation: 'next/image serves responsive modern formats and prevents layout shift (CLS).'
                },
                {
                  id: 'next-mcq-5',
                  question: 'Where do you define a REST JSON endpoint in the App Router?',
                  options: ['page.tsx', 'layout.tsx', 'route.ts', 'loading.tsx'],
                  correctIndex: 2,
                  explanation: 'route.ts exports HTTP verb handlers (GET, POST, PUT, DELETE).'
                }
              ],
              outputPredictions: [
                {
                  id: 'next-op-1',
                  code: `// app/blog/[slug]/page.tsx receives params: { slug: "hello" }\nconsole.log("hello");`,
                  expectedOutput: 'hello',
                  explanation: 'Dynamic folder [slug] injects the URL segment into params.slug.'
                },
                {
                  id: 'next-op-2',
                  code: `console.log(typeof Response.json);`,
                  expectedOutput: 'function',
                  explanation: 'Web Standard Response.json is used inside Next.js Route Handlers.'
                },
                {
                  id: 'next-op-3',
                  code: `const opts = { next: { revalidate: 60 } }; console.log(opts.next.revalidate);`,
                  expectedOutput: '60',
                  explanation: 'ISR revalidates cached fetch responses every 60 seconds.'
                }
              ],
              findErrors: [
                {
                  id: 'next-err-1',
                  buggyCode: `export default function Counter() {\n  const [n, setN] = useState(0);\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\n}`,
                  errorDescription: 'Using useState in an App Router file without `"use client"` throws a build error.',
                  fixedCode: `"use client";\nimport { useState } from "react";\nexport default function Counter() { ... }`
                },
                {
                  id: 'next-err-2',
                  buggyCode: `// app/api/items/page.tsx exporting GET`,
                  errorDescription: 'Route Handlers cannot coexist with page.tsx in the same segment and must be named route.ts.',
                  fixedCode: `// app/api/items/route.ts exporting async function GET()`
                }
              ],
              shortAnswers: [
                {
                  question: 'Why are Server Components beneficial for performance?',
                  sampleAnswer: 'Their code stays on the server (reducing client JS bundle size), and they query databases/APIs directly without an extra client-server waterfall.'
                }
              ],
              interviewQuestions: [
                {
                  question: 'Explain SSR vs SSG vs ISR in Next.js.',
                  answer: 'SSG builds HTML at deploy time; SSR renders fresh HTML per request; ISR caches static pages and regenerates them in the background after a revalidate interval.'
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'angular',
    name: 'Angular',
    shortName: 'Angular',
    courseTitle: 'Modern Angular Signals, Standalone Components & RxJS',
    tagline: 'Standalone components, Signals, Dependency Injection, Reactive Forms, and RxJS observables.',
    category: 'web',
    badge: 'Enterprise SPA',
    description:
      'Learn modern Angular: standalone @Component classes, @if/@for control flow, Signals, Services & Dependency Injection, and RxJS pipelines.',
    highlights: ['Signals & DI', 'Standalone Components', 'RxJS & Forms'],
    modules: [
      {
        id: 'ng-m1',
        title: 'Module 1: Standalone Components, Signals & DI Services',
        description: 'Build modular enterprise SPAs with Angular Signals and DI.',
        lessons: [
          {
            id: 'ng-signals-di',
            stepNumber: 1,
            title: 'Standalone Components, Signals & Dependency Injection',
            chapterTitle: 'Chapter 1: Modern Angular Architecture',
            subtopics: ['@Component standalone: true', 'signal() & computed()', '@Injectable services', '@for / @if templates'],
            shortSummary: 'Manage fine-grained reactivity with Angular Signals and inject singleton services cleanly.',
            difficulty: 'Intermediate',
            estimatedMinutes: 6,
            published: true,
            detailedExplanation: [
              'Modern Angular uses standalone components (no NgModules needed) and Signals (signal, computed, effect) for fine-grained reactivity.',
              '@Injectable({ providedIn: "root" }) registers shared services automatically in the root Dependency Injection container.'
            ],
            keyTakeaways: [
              'computed() derives reactive state automatically from signals.',
              'inject(Service) provides clean functional dependency injection.'
            ],
            realWorldUse: 'Large enterprise banking portals, admin consoles, internal ERPs.',
            languageLabel: 'TypeScript',
            runnerKind: 'ts',
            code: `function createSignal<T>(initial: T) {
  let value = initial;
  return {
    get: () => value,
    set: (next: T) => { value = next; }
  };
}
const count = createSignal(1);
count.set(count.get() + 2);
console.log("Signal value:", count.get());`,
            expectedOutput: `Signal value: 3`
          }
        ]
      }
    ]
  },
  {
    id: 'vuejs',
    name: 'Vue.js',
    shortName: 'Vue.js',
    courseTitle: 'Vue 3 Composition API & Reactive UI',
    tagline: 'Script setup, ref/reactive, computed properties, directives, and Pinia state management.',
    category: 'web',
    badge: 'Progressive UI',
    description:
      'Master Vue 3 Composition API (<script setup>), ref & computed reactivity, v-for/v-if directives, component props/emits, and Pinia stores.',
    highlights: ['Composition API', 'ref & computed', 'Directives & Pinia'],
    modules: [
      {
        id: 'vue-m1',
        title: 'Module 1: Vue 3 Composition API & Computed Reactivity',
        description: 'Reactive refs, computed values, and declarative template directives.',
        lessons: [
          {
            id: 'vue-composition',
            stepNumber: 1,
            title: 'Vue 3 <script setup>, ref() & computed()',
            chapterTitle: 'Chapter 1: Vue 3 Reactivity System',
            subtopics: ['ref() vs reactive()', 'computed() caching', 'v-model two-way binding', 'defineProps / defineEmits'],
            shortSummary: 'Track reactive primitives with ref() and cache derived values with computed().',
            difficulty: 'Beginner',
            estimatedMinutes: 5,
            published: true,
            detailedExplanation: [
              'Vue 3 uses Proxy-based reactivity. Wrap primitives in ref(initial) (accessed via .value in JS and unwrapped automatically in templates).',
              'computed() caches derived values and only recalculates when its reactive dependencies change.'
            ],
            keyTakeaways: [
              'Prefer ref() for consistent reactivity across primitives and objects.',
              'Use :key on v-for lists for efficient DOM diffing.'
            ],
            realWorldUse: 'Interactive SaaS dashboards, storefront filters, progressive web apps.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `function ref(val) { return { value: val }; }
const price = ref(50);
const qty = ref(3);
const subtotal = () => price.value * qty.value;
console.log("Vue subtotal:", subtotal());`,
            expectedOutput: `Vue subtotal: 150`
          }
        ]
      }
    ]
  },
  {
    id: 'expressjs',
    name: 'Express.js',
    shortName: 'Express.js',
    courseTitle: 'Express.js REST APIs, Middleware & Error Architecture',
    tagline: 'Routing, middleware chains, JSON validation, JWT auth guards, and centralized error handlers.',
    category: 'web',
    badge: 'Node.js Web API',
    description:
      'Build production REST APIs with Express.js: express.Router(), express.json(), authentication middleware, async error wrappers, and status codes.',
    highlights: ['Routing & Middleware', 'REST Status Codes', 'Error Handlers'],
    modules: [
      {
        id: 'exp-m1',
        title: 'Module 1: Express Routing, Middleware & Error Handling',
        description: 'Build clean REST endpoints with request validation and error middleware.',
        lessons: [
          {
            id: 'exp-middleware',
            stepNumber: 1,
            title: 'REST Routes, Middleware & 4-Arg Error Handler',
            chapterTitle: 'Chapter 1: Express Request Lifecycle',
            subtopics: ['app.use(express.json())', 'Router() modules', 'next(err)', '(err, req, res, next)'],
            shortSummary: 'Chain route middleware cleanly and centralize error responses in Express.',
            difficulty: 'Intermediate',
            estimatedMinutes: 5,
            published: true,
            detailedExplanation: [
              'Every Express middleware receives (req, res, next). Calling next() passes control downstream; calling next(err) jumps straight to the 4-argument error handler (err, req, res, next).'
            ],
            keyTakeaways: [
              'Always register express.json() before routes reading req.body.',
              'Centralized error middleware keeps route handlers clean and DRY.'
            ],
            realWorldUse: 'Node.js REST microservices, BFF gateways, webhook APIs.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `function runPipeline(req, middlewares) {
  let idx = 0;
  const res = { statusCode: 200, body: null };
  function next(err) {
    if (err) { res.statusCode = 500; res.body = err; return; }
    const fn = middlewares[idx++];
    if (fn) fn(req, res, next);
  }
  next();
  return res;
}
console.log(runPipeline({ path: "/users" }, [
  (req, _res, next) => { req.authed = true; next(); },
  (req, res) => { res.body = req.authed ? "Users List" : "Denied"; }
]));`,
            expectedOutput: `{"statusCode":200,"body":"Users List"}`
          }
        ]
      }
    ]
  },
  {
    id: 'tailwindcss',
    name: 'Tailwind CSS',
    shortName: 'Tailwind',
    courseTitle: 'Utility-First Design Systems with Tailwind CSS',
    tagline: 'Responsive prefixes, Flexbox/Grid utilities, hover/focus states, dark mode, and spacing scale.',
    category: 'web',
    badge: 'Utility CSS',
    description:
      'Build clean, consistent UI rapidly using Tailwind spacing/color scales, responsive sm:/md:/lg: prefixes, and accessible focus states.',
    highlights: ['Utility Scales', 'Responsive Breakpoints', 'Dark Mode & States'],
    modules: [
      {
        id: 'tw-m1',
        title: 'Module 1: Utility Classes, Responsive Grids & States',
        description: 'Compose production cards, navbars, and forms without writing custom CSS files.',
        lessons: [
          {
            id: 'tw-cards-grid',
            stepNumber: 1,
            title: 'Tailwind Utility Scales, Flex/Grid & States',
            chapterTitle: 'Chapter 1: Utility-First Layout',
            subtopics: ['p-4 / gap-3 / rounded-xl', 'grid-cols-1 md:grid-cols-3', 'hover: / focus: states', 'dark: variants'],
            shortSummary: 'Combine spacing, typography, responsive grids, and interactive hover/focus utilities cleanly.',
            difficulty: 'Beginner',
            estimatedMinutes: 4,
            published: true,
            detailedExplanation: [
              'Tailwind uses a mobile-first breakpoint system: unprefixed classes apply to all screens, while sm:, md:, and lg: apply at >=640px, >=768px, and >=1024px.'
            ],
            keyTakeaways: [
              'Tailwind purges unused utilities in production, keeping CSS tiny (~8-15KB gzip).',
              'Combine focus:ring-2 with focus:outline-none for accessible inputs.'
            ],
            realWorldUse: 'Modern React, Next.js, Vue, and Vite web applications.',
            previewKind: 'mobile-html',
            languageLabel: 'HTML',
            runnerKind: 'html',
            code: `<div style="font-family: system-ui; padding: 16px; background: #f8fafc;">
  <div style="background: white; border: 1px solid #bae6fd; border-radius: 14px; padding: 16px;">
    <span style="font-size: 11px; font-weight: 700; color: #0284c7;">TAILWIND CARD</span>
    <h3 style="margin: 6px 0; font-size: 16px; color: #0f172a;">Utility-First Design</h3>
    <p style="margin: 0; font-size: 12px; color: #64748b;">bg-white rounded-xl border border-sky-200 p-4</p>
  </div>
</div>`,
            expectedOutput: 'Tailwind style card rendered in Mobile Screen'
          }
        ]
      }
    ]
  },
  {
    id: 'bootstrap',
    name: 'Bootstrap',
    shortName: 'Bootstrap',
    courseTitle: 'Bootstrap 5 Grid, Components & Responsive Utilities',
    tagline: '12-column responsive grid, breakpoints, cards, navbars, modals, and form validation classes.',
    category: 'web',
    badge: 'UI Toolkit',
    description:
      'Build responsive layouts quickly with Bootstrap 5’s 12-column row/col grid, utility spacing, buttons, and form controls.',
    highlights: ['12-Column Grid', 'Pre-Built Components', 'Responsive Utilities'],
    modules: [
      {
        id: 'bs-m1',
        title: 'Module 1: Bootstrap 5 12-Column Grid & Components',
        description: 'Container, row, col-md-*, cards, and form controls.',
        lessons: [
          {
            id: 'bs-grid-cards',
            stepNumber: 1,
            title: 'Bootstrap 12-Column Grid & Cards',
            chapterTitle: 'Chapter 1: Responsive Grid System',
            subtopics: ['.container / .row', '.col-12 .col-md-6', '.card & .btn-primary', 'Spacing utilities p-3 mb-2'],
            shortSummary: 'Divide viewports into 12 flexible Flexbox columns across mobile and desktop breakpoints.',
            difficulty: 'Beginner',
            estimatedMinutes: 4,
            published: true,
            detailedExplanation: [
              'Bootstrap wraps columns (.col-*) inside .row inside .container. Column widths sum to 12 per row (e.g., two col-md-6 columns side-by-side on desktop, stacking cleanly to col-12 on mobile).'
            ],
            keyTakeaways: [
              'Always place .col-* directly inside .row.',
              'Bootstrap 5 dropped jQuery in favor of vanilla JS and CSS variables.'
            ],
            realWorldUse: 'Admin portals, enterprise internal tools, rapid prototypes.',
            previewKind: 'mobile-html',
            languageLabel: 'HTML',
            runnerKind: 'html',
            code: `<div style="font-family: system-ui; padding: 14px;">
  <div style="border: 1px solid #cbd5e1; border-radius: 10px; padding: 14px; background: white;">
    <h4 style="margin: 0 0 6px; font-size: 15px;">Bootstrap 5 Card</h4>
    <p style="margin: 0 0 10px; font-size: 12px; color: #475569;">col-12 col-md-6 responsive layout</p>
    <button style="background: #0d6efd; color: white; border: 0; padding: 7px 14px; border-radius: 6px; font-size: 12px;">btn-primary</button>
  </div>
</div>`,
            expectedOutput: 'Bootstrap card rendered in Mobile Screen'
          }
        ]
      }
    ]
  }
];
