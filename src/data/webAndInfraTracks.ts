import type { Track } from '../types/curriculum';

export const webAndInfraTracks: Track[] = [
  {
    id: 'html5',
    name: 'HTML5',
    shortName: 'HTML5',
    tagline: 'Semantic document structure from Hello World tags to forms and mobile-ready UI cards.',
    category: 'web',
    badge: 'Live Mobile Preview',
    description:
      'Build real semantic HTML5 pages and watch them render live inside the interactive Mobile Screen preview.',
    highlights: ['Live Mobile Output', 'Hello World -> Pro', 'Semantic & Accessible'],
    modules: [
      {
        id: 'html-m1',
        title: 'Module 1: HTML5 Elements to Mobile Cards',
        description: 'Headings, lists, forms, and semantic product cards rendered live on mobile.',
        lessons: [
          {
            id: 'html-hello',
            stepNumber: 1,
            title: 'Hello World HTML Document',
            shortSummary: 'Create headings, paragraphs, and action buttons rendered live on mobile.',
            difficulty: 'Beginner',
            estimatedMinutes: 3,
            detailedExplanation: [
              'HTML5 defines page meaning and hierarchy using semantic tags like <main>, <h1>, <p>, and <button>.',
              'Switch to the Mobile Screen preview on the right to see your HTML render live!'
            ],
            keyTakeaways: [
              'Use one primary <h1> per view for accessibility and SEO.',
              'Inline styles or classes style elements cleanly.'
            ],
            realWorldUse: 'Every web page, email template, and mobile WebView.',
            previewKind: 'mobile-html',
            languageLabel: 'HTML',
            runnerKind: 'html',
            code: `<main style="font-family: system-ui; padding: 20px;">
  <span style="color: #0284c7; font-size: 12px; font-weight: 700;">STEP 1</span>
  <h1 style="margin: 6px 0; font-size: 22px; color: #0f172a;">Hello, World!</h1>
  <p style="color: #475569; font-size: 14px; line-height: 1.5;">
    Semantic HTML renders directly inside the mobile screen.
  </p>
  <button style="background: #0284c7; color: white; border: 0; padding: 10px 16px; border-radius: 10px; font-weight: 600;">
    Get Started
  </button>
</main>`,
            expectedOutput: `Rendered live in Mobile Screen preview`
          },
          {
            id: 'html-form-card',
            stepNumber: 2,
            title: 'Accessible Form & Input Card (Pro)',
            shortSummary: 'Pair <label> with <input> and HTML5 validation attributes.',
            difficulty: 'Intermediate',
            estimatedMinutes: 4,
            detailedExplanation: [
              'Linking <label for="..."> to an input id ensures screen readers and touch targets work cleanly on mobile devices.'
            ],
            keyTakeaways: [
              'type="email" triggers the email keyboard on mobile phones.',
              'required enables native browser validation.'
            ],
            realWorldUse: 'Sign-up flows, checkout forms, mobile web apps.',
            previewKind: 'mobile-html',
            languageLabel: 'HTML',
            runnerKind: 'html',
            code: `<section style="font-family: system-ui; padding: 18px; background: #f8fafc; min-height: 100%;">
  <div style="background: white; border: 1px solid #e2e8f0; border-radius: 14px; padding: 16px;">
    <h2 style="margin: 0 0 12px; font-size: 16px; color: #0f172a;">Developer Sign In</h2>
    <label for="email" style="display: block; font-size: 12px; font-weight: 600; color: #334155;">Email</label>
    <input id="email" type="email" placeholder="dev@company.com" required style="width: 100%; box-sizing: border-box; margin: 6px 0 12px; padding: 9px; border: 1px solid #cbd5e1; border-radius: 8px;" />
    <button type="submit" style="width: 100%; background: #0284c7; color: white; border: 0; padding: 10px; border-radius: 8px; font-weight: 600;">Continue</button>
  </div>
</section>`,
            expectedOutput: `Rendered interactive form in Mobile Screen`
          }
        ]
      }
    ]
  },
  {
    id: 'css3',
    name: 'CSS3',
    shortName: 'CSS3',
    tagline: 'Box model, Flexbox, Grid, and responsive design tokens rendered live on mobile.',
    category: 'web',
    badge: 'Live Mobile Preview',
    description:
      'Practice modern CSS layout—Flexbox, CSS Grid, spacing, and mobile-first UI styling—with instant live rendering in the Mobile Screen.',
    highlights: ['Live Mobile Output', 'Flexbox & Grid', 'Design Tokens'],
    modules: [
      {
        id: 'css-m1',
        title: 'Module 1: Flexbox, Grid & Production UI',
        description: 'Visual styling and responsive layout rendered directly on mobile.',
        lessons: [
          {
            id: 'css-flexbox',
            stepNumber: 1,
            title: 'Flexbox & Card Styling',
            shortSummary: 'Align elements vertically and horizontally with display: flex and gap.',
            difficulty: 'Beginner',
            estimatedMinutes: 4,
            detailedExplanation: [
              'Flexbox makes aligning mobile headers, rows, and action bars predictable using justify-content, align-items, and gap.'
            ],
            keyTakeaways: [
              'gap adds clean spacing without extra margin hacks.',
              'border-radius + subtle borders create crisp cards.'
            ],
            realWorldUse: 'Mobile navbars, dashboard metric cards, toolbars.',
            previewKind: 'mobile-css',
            languageLabel: 'CSS',
            runnerKind: 'css',
            code: `.card {
  font-family: system-ui, sans-serif;
  background: #ffffff;
  border: 1px solid #bae6fd;
  border-radius: 16px;
  padding: 16px;
  margin: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.badge {
  background: #e0f2fe;
  color: #0369a1;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
}`,
            expectedOutput: `Styled Flexbox card rendered in Mobile Screen`
          },
          {
            id: 'css-grid-prod',
            stepNumber: 2,
            title: 'CSS Grid Dashboard Tiles (Pro)',
            shortSummary: 'Build responsive two-column mobile stats grids with grid-template-columns.',
            difficulty: 'Intermediate',
            estimatedMinutes: 4,
            detailedExplanation: [
              'CSS Grid defines two-dimensional layouts concisely with repeat(2, 1fr) and gap.'
            ],
            keyTakeaways: [
              '1fr divides available space evenly.',
              'box-sizing: border-box keeps padding predictable.'
            ],
            realWorldUse: 'Mobile dashboards, product catalogs, pricing grids.',
            previewKind: 'mobile-css',
            languageLabel: 'CSS',
            runnerKind: 'css',
            code: `.grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  padding: 16px;
  font-family: system-ui, sans-serif;
}
.tile {
  background: #f0f9ff;
  border: 1px solid #bae6fd;
  border-radius: 12px;
  padding: 14px;
  font-weight: 700;
  color: #0c4a6e;
}`,
            expectedOutput: `2-column CSS Grid rendered in Mobile Screen`
          }
        ]
      }
    ]
  },
  {
    id: 'react-web',
    name: 'React',
    shortName: 'React',
    tagline: 'Components, props, hooks, and derived state logic for production web applications.',
    category: 'web',
    badge: '4 Lessons',
    description:
      'Practice React component thinking from pure props rendering through derived filtered lists and immutable state updates.',
    highlights: ['Hello Component -> Pro', 'Immutable State', 'Derived UI'],
    modules: [
      {
        id: 'react-m1',
        title: 'Module 1: Components & State Logic',
        description: 'Pure UI functions, list filtering, and immutable state transitions.',
        lessons: [
          {
            id: 'react-hello',
            stepNumber: 1,
            title: 'Hello Component & Props',
            shortSummary: 'Model a pure React component function receiving typed props.',
            difficulty: 'Beginner',
            estimatedMinutes: 3,
            detailedExplanation: [
              'In React, components are pure functions that take props and return UI descriptions deterministically.'
            ],
            keyTakeaways: [
              'Props are read-only inputs.',
              'Keep components small and focused.'
            ],
            realWorldUse: 'Design systems, reusable buttons, cards, and headers.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `function GreetingCard({ user, role }) {
  return \`<Card>\${user} (\${role})</Card>\`;
}
console.log(GreetingCard({ user: "Aarav", role: "Frontend" }));`,
            expectedOutput: `<Card>Aarav (Frontend)</Card>`
          },
          {
            id: 'react-derived-state',
            stepNumber: 2,
            title: 'Immutable State & Derived Search (Pro)',
            shortSummary: 'Update lists immutably and derive filtered results cleanly.',
            difficulty: 'Intermediate',
            estimatedMinutes: 4,
            detailedExplanation: [
              'Compute filtered views directly from state and query instead of storing duplicate filtered arrays.'
            ],
            keyTakeaways: [
              'Use spread/filter instead of .push() or .splice().',
              'Avoid redundant useEffect synchronization for derived data.'
            ],
            realWorldUse: 'Searchable tables, interactive task managers, carts.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `const tasks = [
  { id: 1, title: "Build UI", done: true },
  { id: 2, title: "Add API", done: false }
];
const addTask = (list, title) => [...list, { id: 3, title, done: false }];
const next = addTask(tasks, "Deploy");
console.log("Pending:", next.filter((t) => !t.done).map((t) => t.title));`,
            expectedOutput: `Pending: ["Add API", "Deploy"]`
          }
        ]
      }
    ]
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    shortName: 'Node.js',
    tagline: 'Server-side JavaScript runtime from CLI scripts to event emitters and JSON APIs.',
    category: 'web',
    badge: '3 Lessons',
    description:
      'Practice Node.js backend patterns: structured configuration, event-driven architecture, and clean HTTP/REST JSON route handlers.',
    highlights: ['Backend JS', 'Events & Middleware', 'REST JSON'],
    modules: [
      {
        id: 'node-m1',
        title: 'Module 1: Node.js Backend Patterns',
        description: 'Environment config, middleware pipelines, and JSON handlers.',
        lessons: [
          {
            id: 'node-hello',
            stepNumber: 1,
            title: 'Hello Node Config & Env',
            shortSummary: 'Read configuration safely with defaults for server startup.',
            difficulty: 'Beginner',
            estimatedMinutes: 3,
            detailedExplanation: [
              'Production Node apps centralize env config parsing with safe defaults at startup.'
            ],
            keyTakeaways: [
              'Nullish coalescing ?? preserves explicit 0 or false values.',
              'Validate required config before listening on a port.'
            ],
            realWorldUse: 'Express/Fastify servers, worker processes.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `function loadConfig(env) {
  return {
    port: Number(env.PORT ?? 3000),
    mode: env.NODE_ENV ?? "development"
  };
}
console.log(loadConfig({ PORT: "8080" }));`,
            expectedOutput: `{"port":8080,"mode":"development"}`
          },
          {
            id: 'node-middleware-prod',
            stepNumber: 2,
            title: 'API Route & Middleware Pipeline (Pro)',
            shortSummary: 'Chain authentication and JSON handler middleware cleanly.',
            difficulty: 'Intermediate',
            estimatedMinutes: 4,
            detailedExplanation: [
              'HTTP servers process requests through a pipeline of small middleware functions for auth, logging, and response formatting.'
            ],
            keyTakeaways: [
              'Middleware short-circuits unauthorized requests early.',
              'Return consistent { status, body } shapes.'
            ],
            realWorldUse: 'REST APIs, GraphQL gateways, webhook receivers.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `function authMiddleware(req, next) {
  if (!req.token) return { status: 401, body: "Unauthorized" };
  return next({ ...req, userId: "u_42" });
}
const res = authMiddleware({ token: "jwt_ok" }, (r) => ({
  status: 200,
  body: "Hello " + r.userId
}));
console.log(res);`,
            expectedOutput: `{"status":200,"body":"Hello u_42"}`
          }
        ]
      }
    ]
  },
  {
    id: 'sql',
    name: 'SQL',
    shortName: 'SQL',
    tagline: 'Live relational database engine: CREATE TABLE, INSERT, SELECT, UPDATE, DELETE, JOIN & GROUP BY.',
    category: 'data',
    badge: '6 Live SQL Labs',
    description:
      'Execute real SQL in the browser! Define tables with CREATE TABLE, insert rows, filter with WHERE, modify with UPDATE/DELETE, and inspect live relational tables.',
    highlights: ['Live Table Viewer', 'CREATE -> JOIN -> Pro', 'Real In-Browser SQL'],
    modules: [
      {
        id: 'sql-m1',
        title: 'Module 1: Tables, Inserts & Queries',
        description: 'Create tables from scratch, insert records, and query live rows.',
        lessons: [
          {
            id: 'sql-create-table',
            stepNumber: 1,
            title: 'CREATE TABLE & INSERT INTO',
            shortSummary: 'Define a typed relational table, insert rows, and view the live table immediately.',
            difficulty: 'Beginner',
            estimatedMinutes: 4,
            detailedExplanation: [
              'CREATE TABLE defines columns and data types (INT, TEXT, BOOLEAN). INSERT INTO adds structured rows.',
              'Click Run Code (or finish typing) to see the actual relational table rendered live in both Console and Mobile Screen!'
            ],
            keyTakeaways: [
              'Always give every table an INT primary identifier column.',
              'Multiple tuples can be inserted in a single INSERT INTO statement.'
            ],
            realWorldUse: 'Schema migrations, PostgreSQL/MySQL table creation, seeding.',
            previewKind: 'sql-table',
            languageLabel: 'SQL',
            runnerKind: 'sql',
            code: `CREATE TABLE products (
  id INT,
  name TEXT,
  price INT,
  in_stock BOOLEAN
);

INSERT INTO products (id, name, price, in_stock) VALUES
  (1, 'Laptop Stand', 45, true),
  (2, 'Mech Keyboard', 110, true),
  (3, 'USB-C Dock', 85, false);

SELECT * FROM products;`,
            expectedOutput: `products table created with 3 rows`
          },
          {
            id: 'sql-select',
            stepNumber: 2,
            title: 'SELECT, WHERE & ORDER BY',
            shortSummary: 'Filter rows from the live users table and sort by column.',
            difficulty: 'Beginner',
            estimatedMinutes: 3,
            detailedExplanation: [
              'SELECT picks explicit columns, WHERE filters matching records, and ORDER BY sorts ascending or descending.'
            ],
            keyTakeaways: [
              'Select explicit columns instead of SELECT *.',
              'LIMIT bounds result set size.'
            ],
            realWorldUse: 'User dashboards, paginated feeds, admin lookups.',
            previewKind: 'sql-table',
            languageLabel: 'SQL',
            runnerKind: 'sql',
            code: `SELECT id, name, plan
FROM users
WHERE active = true
ORDER BY id ASC
LIMIT 3;`,
            expectedOutput: `1 | Aarav | Pro\n2 | Maya  | Team\n4 | Priya | Pro`
          },
          {
            id: 'sql-update-delete',
            stepNumber: 3,
            title: 'UPDATE & DELETE Mutations',
            shortSummary: 'Safely update matching rows and delete stale records with WHERE.',
            difficulty: 'Beginner',
            estimatedMinutes: 4,
            detailedExplanation: [
              'Always pair UPDATE and DELETE with a targeted WHERE clause so you never overwrite or wipe an entire table.'
            ],
            keyTakeaways: [
              'Test your WHERE condition with SELECT first in production.',
              'Follow mutations with SELECT * to verify the updated table.'
            ],
            realWorldUse: 'Account upgrades, order status updates, GDPR deletions.',
            previewKind: 'sql-table',
            languageLabel: 'SQL',
            runnerKind: 'sql',
            code: `UPDATE users SET plan = 'Enterprise' WHERE id = 1;
DELETE FROM users WHERE active = false;
SELECT * FROM users;`,
            expectedOutput: `users table updated (id=1 Enterprise, inactive row removed)`
          }
        ]
      },
      {
        id: 'sql-m2',
        title: 'Module 2: Joins, Aggregations & Production Schemas',
        description: 'Link normalized tables, compute revenue totals, and build multi-table schemas.',
        lessons: [
          {
            id: 'sql-join-group',
            stepNumber: 4,
            title: 'INNER JOIN & GROUP BY',
            shortSummary: 'Join users and orders tables and sum total revenue per customer.',
            difficulty: 'Intermediate',
            estimatedMinutes: 4,
            detailedExplanation: [
              'INNER JOIN links tables via foreign keys (orders.user_id = users.id), and GROUP BY computes SUM/COUNT per customer.'
            ],
            keyTakeaways: [
              'WHERE filters rows before grouping; HAVING filters after.',
              'Use clear aliases (u, o) for multi-table queries.'
            ],
            realWorldUse: 'Revenue by customer, order volume analytics.',
            previewKind: 'sql-table',
            languageLabel: 'SQL',
            runnerKind: 'sql',
            code: `SELECT u.name, SUM(o.total) AS revenue
FROM users u
JOIN orders o ON o.user_id = u.id
GROUP BY u.name
ORDER BY revenue DESC;`,
            expectedOutput: `Aarav | 1450\nMaya  | 980\nRohan | 210`
          },
          {
            id: 'sql-prod-schema',
            stepNumber: 5,
            title: 'Production Multi-Table Order Report (Pro)',
            shortSummary: 'Create normalized customers & invoices tables, seed records, and run a JOIN report.',
            difficulty: 'Advanced',
            estimatedMinutes: 6,
            detailedExplanation: [
              'Real backend databases normalize entities across separate tables linked by foreign keys, then aggregate reports via JOIN + GROUP BY.'
            ],
            keyTakeaways: [
              'Separate customers from invoices to avoid duplicate customer data.',
              'View every created schema table below the query result.'
            ],
            realWorldUse: 'SaaS billing engines, ERP reporting, e-commerce backends.',
            previewKind: 'sql-table',
            languageLabel: 'SQL',
            runnerKind: 'sql',
            code: `CREATE TABLE customers (id INT, company TEXT);
CREATE TABLE invoices (id INT, customer_id INT, amount INT);

INSERT INTO customers VALUES (1, 'Acme'), (2, 'Nova');
INSERT INTO invoices VALUES (10, 1, 500), (11, 1, 750), (12, 2, 420);

SELECT c.company, SUM(i.amount) AS total_billed
FROM customers c
JOIN invoices i ON i.customer_id = c.id
GROUP BY c.company
ORDER BY total_billed DESC;`,
            expectedOutput: `Acme | 1250\nNova | 420`
          }
        ]
      }
    ]
  },
  {
    id: 'docker',
    name: 'Docker',
    shortName: 'Docker',
    tagline: 'Containerize applications from basic Dockerfiles to multi-stage non-root builds.',
    category: 'devops',
    badge: '3 Lessons',
    description:
      'Practice writing clean Dockerfiles, caching dependency layers, and hardening production containers with multi-stage builds.',
    highlights: ['Layer Caching', 'Multi-Stage Builds', 'Non-Root Security'],
    modules: [
      {
        id: 'docker-m1',
        title: 'Module 1: Containers & Production Builds',
        description: 'Build reproducible, minimal, secure container images.',
        lessons: [
          {
            id: 'docker-basic',
            stepNumber: 1,
            title: 'First Node/App Dockerfile',
            shortSummary: 'Order COPY package.json before COPY . to leverage Docker layer caching.',
            difficulty: 'Beginner',
            estimatedMinutes: 3,
            detailedExplanation: [
              'Copying manifest files and installing dependencies before copying source code ensures rebuilds stay fast when only code changes.'
            ],
            keyTakeaways: [
              'Order instructions from least-frequently to most-frequently changed.',
              'Use slim or alpine base images.'
            ],
            realWorldUse: 'CI/CD builds, Kubernetes pods, local dev parity.',
            languageLabel: 'Dockerfile',
            runnerKind: 'simulated',
            code: `FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
CMD ["node", "server.js"]`,
            expectedOutput: `Image built: node-app:latest (cached deps)`
          },
          {
            id: 'docker-multistage',
            stepNumber: 2,
            title: 'Multi-Stage Non-Root Build (Pro)',
            shortSummary: 'Compile in a builder stage and ship only artifacts as a non-root user.',
            difficulty: 'Intermediate',
            estimatedMinutes: 4,
            detailedExplanation: [
              'Multi-stage Dockerfiles keep compilers and devDependencies out of production images, shrinking size and attack surface.'
            ],
            keyTakeaways: [
              'COPY --from=builder copies only compiled dist artifacts.',
              'USER node avoids running containers as root.'
            ],
            realWorldUse: 'Production cloud deployments (ECS, Cloud Run, GKE).',
            languageLabel: 'Dockerfile',
            runnerKind: 'simulated',
            code: `FROM node:22-alpine AS builder
WORKDIR /app
COPY . .
RUN npm ci && npm run build

FROM node:22-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
USER node
CMD ["node", "dist/server.js"]`,
            expectedOutput: `Production image ready (non-root, zero devDeps)`
          }
        ]
      }
    ]
  },
  {
    id: 'git',
    name: 'Git',
    shortName: 'Git',
    tagline: 'Version control workflows from init and commits to clean branching and release tags.',
    category: 'devops',
    badge: '3 Lessons',
    description:
      'Build muscle memory on daily Git commands: staging, committing, feature branching, rebasing, and tagging production releases.',
    highlights: ['Commits & Branches', 'Rebase & Stash', 'Release Tags'],
    modules: [
      {
        id: 'git-m1',
        title: 'Module 1: Git Daily & Release Workflows',
        description: 'Clean commit history, feature branches, and tags.',
        lessons: [
          {
            id: 'git-basics',
            stepNumber: 1,
            title: 'Init, Branch & Conventional Commit',
            shortSummary: 'Create a feature branch and record a clean atomic commit.',
            difficulty: 'Beginner',
            estimatedMinutes: 3,
            detailedExplanation: [
              'Always work on focused feature branches off main so pull requests stay reviewable and revertible.'
            ],
            keyTakeaways: [
              'git switch -c feat/... creates and switches to a new branch.',
              'Conventional commits (feat:, fix:) clarify release history.'
            ],
            realWorldUse: 'Team pull requests, GitHub/GitLab CI triggers.',
            languageLabel: 'Git CLI',
            runnerKind: 'simulated',
            code: `git switch -c feat/auth-guard
git add src/auth.ts
git commit -m "feat: add JWT verification middleware"`,
            expectedOutput: `[feat/auth-guard a1b2c3d] feat: add JWT verification middleware`
          },
          {
            id: 'git-release-prod',
            stepNumber: 2,
            title: 'Sync Main, Tag & Release (Pro)',
            shortSummary: 'Rebase onto latest main and push an annotated SemVer release tag.',
            difficulty: 'Intermediate',
            estimatedMinutes: 4,
            detailedExplanation: [
              'Annotated tags (git tag -a v1.2.0) trigger production release pipelines and store tagger metadata.'
            ],
            keyTakeaways: [
              'git fetch --prune cleans deleted remote branches.',
              'Annotated tags carry release messages and timestamps.'
            ],
            realWorldUse: 'CI/CD automated releases, npm/Docker versioning.',
            languageLabel: 'Git CLI',
            runnerKind: 'simulated',
            code: `git switch main
git pull --ff-only origin main
git tag -a v1.2.0 -m "Release v1.2.0"
git push origin v1.2.0`,
            expectedOutput: `* [new tag] v1.2.0 -> v1.2.0`
          }
        ]
      }
    ]
  }
];
