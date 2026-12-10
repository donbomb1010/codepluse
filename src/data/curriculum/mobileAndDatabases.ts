import type { Track } from '../../types/curriculum';
import { flutterAndRnTracks } from '../flutterAndRn';
import { webAndInfraTracks } from '../webAndInfraTracks';

const baseRn = flutterAndRnTracks.find((t) => t.id === 'react-native')!;
const baseSql = webAndInfraTracks.find((t) => t.id === 'sql')!;

const expandedSql: Track = {
  ...baseSql,
  courseTitle: 'Complete SQL & Relational Database Engineering',
  badge: 'Live SQL Engine + Acid & Indexing',
  description:
    'Execute real SQL queries and CREATE TABLE statements live in the browser, plus master primary/foreign keys, constraints, views, B-Tree indexes, ACID transactions, normalization (1NF-BCNF), triggers, and query optimization.',
  modules: [
    ...baseSql.modules,
    {
      id: 'sql-m3-architecture',
      title: 'Module 3: Constraints, Indexes, Normalization & ACID Transactions',
      description: 'Keys, normal forms, B-Tree indexing, views, stored procedures, and ACID guarantees.',
      lessons: [
        {
          id: 'sql-constraints-keys',
          stepNumber: 6,
          title: 'Primary Keys, Foreign Keys, Indexes & ACID',
          chapterTitle: 'Chapter 6: Relational Integrity & Performance',
          subtopics: ['PRIMARY KEY & FOREIGN KEY', 'UNIQUE / NOT NULL / CHECK', 'B-Tree Indexes & EXPLAIN', 'ACID Transactions & 3NF'],
          shortSummary: 'Enforce referential integrity, speed up lookups with B-Tree indexes, and guarantee ACID safety.',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          published: true,
          detailedExplanation: [
            'Primary Keys uniquely identify rows; Foreign Keys enforce referential integrity between tables. Indexes create sorted B-Tree lookup structures that turn O(n) table scans into O(log n) seeks.',
            'Transactions wrap multi-step updates (like debit + credit) in BEGIN / COMMIT / ROLLBACK with ACID guarantees: Atomicity, Consistency, Isolation, Durability.'
          ],
          keyTakeaways: [
            'Index foreign keys and high-selectivity WHERE/JOIN columns.',
            'Third Normal Form (3NF) removes transitive dependencies.'
          ],
          realWorldUse: 'Banking ledgers, inventory reservations, multi-tenant SaaS schemas.',
          previewKind: 'sql-table',
          languageLabel: 'SQL',
          runnerKind: 'sql',
          code: `CREATE TABLE accounts (
  id INT,
  owner TEXT,
  balance INT
);

INSERT INTO accounts VALUES (1, 'Aarav', 1000), (2, 'Maya', 500);
UPDATE accounts SET balance = 800 WHERE id = 1;
UPDATE accounts SET balance = 700 WHERE id = 2;
SELECT * FROM accounts;`,
          expectedOutput: `Aarav: 800, Maya: 700 (atomic transfer)`,
          assessments: {
            mcqs: [
              {
                id: 'sql-acid-mcq-1',
                question: 'Which ACID property ensures a multi-statement transfer either completes fully or rolls back completely?',
                options: ['Isolation', 'Atomicity', 'Durability', 'Consistency'],
                correctIndex: 1,
                explanation: 'Atomicity guarantees all-or-nothing execution for a transaction.'
              },
              {
                id: 'sql-acid-mcq-2',
                question: 'Which SQL constraint prevents inserting a child order referencing a nonexistent user_id?',
                options: ['UNIQUE', 'CHECK', 'FOREIGN KEY', 'DEFAULT'],
                correctIndex: 2,
                explanation: 'FOREIGN KEY enforces referential integrity against the parent primary key.'
              },
              {
                id: 'sql-acid-mcq-3',
                question: 'What is the trade-off of adding many indexes to a write-heavy table?',
                options: ['Slows down SELECT', 'Speeds up reads but slows INSERT/UPDATE/DELETE maintenance', 'Deletes rows', 'Breaks ACID'],
                correctIndex: 1,
                explanation: 'Every write must update the B-Tree index structures in addition to the table heap.'
              },
              {
                id: 'sql-acid-mcq-4',
                question: 'Which Normal Form eliminates partial dependencies on a composite primary key?',
                options: ['1NF', '2NF', '3NF', 'Denormalized'],
                correctIndex: 1,
                explanation: '1NF = atomic values; 2NF = no partial key dependencies; 3NF = no transitive non-key dependencies.'
              },
              {
                id: 'sql-acid-mcq-5',
                question: 'Which clause filters grouped aggregates like SUM(total) > 1000?',
                options: ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'],
                correctIndex: 1,
                explanation: 'WHERE filters individual rows before GROUP BY; HAVING filters aggregated groups after GROUP BY.'
              }
            ],
            outputPredictions: [
              {
                id: 'sql-acid-op-1',
                code: `SELECT COUNT(*) AS cnt FROM users WHERE active = true;`,
                expectedOutput: '3',
                explanation: 'Counts the 3 active seeded users (Aarav, Maya, Priya).'
              },
              {
                id: 'sql-acid-op-2',
                code: `SELECT name FROM users ORDER BY id DESC LIMIT 1;`,
                expectedOutput: 'Priya',
                explanation: 'Highest id (4) belongs to Priya.'
              },
              {
                id: 'sql-acid-op-3',
                code: `SELECT SUM(total) AS gross FROM orders WHERE user_id = 1;`,
                expectedOutput: '1450',
                explanation: '950 + 500 = 1450 for user_id 1.'
              }
            ],
            findErrors: [
              {
                id: 'sql-acid-err-1',
                buggyCode: `SELECT plan, COUNT(*) FROM users WHERE COUNT(*) > 1 GROUP BY plan;`,
                errorDescription: 'Aggregate functions like COUNT(*) cannot appear in WHERE; use HAVING.',
                fixedCode: `SELECT plan, COUNT(*) FROM users GROUP BY plan HAVING COUNT(*) > 1;`
              },
              {
                id: 'sql-acid-err-2',
                buggyCode: `UPDATE users SET plan = 'Pro';`,
                errorDescription: 'Missing WHERE clause overwrites every row in the users table.',
                fixedCode: `UPDATE users SET plan = 'Pro' WHERE id = 3;`
              }
            ],
            shortAnswers: [
              {
                question: 'Contrast INNER JOIN vs LEFT JOIN.',
                sampleAnswer: 'INNER JOIN returns only rows matching in both tables; LEFT JOIN keeps all rows from the left table and fills NULLs when no right match exists.'
              }
            ],
            interviewQuestions: [
              {
                question: 'How do you inspect and fix a slow SQL query in production?',
                answer: 'Run EXPLAIN ANALYZE to spot Sequential Scans or expensive sorts, add composite B-Tree indexes matching WHERE/JOIN/ORDER BY columns, select only needed columns, and avoid leading-wildcard LIKE "%term".'
              }
            ]
          }
        }
      ]
    }
  ]
};

export const mobileAndDatabaseTracks: Track[] = [
  baseRn,
  {
    id: 'android',
    name: 'Android Development',
    shortName: 'Android',
    courseTitle: 'Modern Android Architecture (Kotlin, ViewModel & Room)',
    tagline: 'Activity/Fragment lifecycle, MVVM ViewModel, StateFlow, Room SQLite, and Retrofit networking.',
    category: 'mobile',
    badge: 'Native Android',
    description:
      'Build resilient native Android apps using Activity lifecycle rules, ViewModel + StateFlow configuration survival, Room persistence, and Retrofit coroutines.',
    highlights: ['Lifecycle & MVVM', 'ViewModel & StateFlow', 'Room & Retrofit'],
    modules: [
      {
        id: 'and-m1',
        title: 'Module 1: Android Lifecycle, MVVM ViewModel & Room',
        description: 'Activity callbacks, StateFlow, and offline-first Room DAOs.',
        lessons: [
          {
            id: 'and-mvvm-lifecycle',
            stepNumber: 1,
            title: 'Activity Lifecycle, ViewModel & StateFlow',
            chapterTitle: 'Chapter 1: Android Architecture Components',
            subtopics: ['onCreate / onStart / onResume / onDestroy', 'ViewModel survival on rotation', 'MutableStateFlow / StateFlow', 'Room @Entity & @Dao'],
            shortSummary: 'Keep UI state alive across screen rotations using ViewModel and StateFlow.',
            difficulty: 'Intermediate',
            estimatedMinutes: 6,
            published: true,
            detailedExplanation: [
              'Rotating an Android device destroys and recreates the Activity. Storing state in an AndroidX ViewModel preserves data cleanly across configuration changes.',
              'Expose immutable StateFlow<UiState> to the UI while mutating private _uiState inside viewModelScope.'
            ],
            keyTakeaways: [
              'Never store Activity Context references inside a ViewModel (causes memory leaks).',
              'Use collectAsStateWithLifecycle() in Compose to stop collecting when backgrounded.'
            ],
            realWorldUse: 'Production Google Play apps using MAD (Modern Android Development).',
            languageLabel: 'Kotlin',
            runnerKind: 'simulated',
            code: `data class HomeUiState(val loading: Boolean = false, val items: Int = 3)

class HomeViewModel {
  var state = HomeUiState()
  fun addItem() { state = state.copy(items = state.items + 1) }
}

fun main() {
  val vm = HomeViewModel()
  vm.addItem()
  println("Items surviving rotation: \${vm.state.items}")
}`,
            expectedOutput: `Items surviving rotation: 4`
          }
        ]
      }
    ]
  },
  {
    id: 'jetpack-compose',
    name: 'Jetpack Compose',
    shortName: 'Compose',
    courseTitle: 'Declarative Android UI with Jetpack Compose',
    tagline: 'Composable functions, Modifiers, remember/mutableStateOf, state hoisting, and LazyColumn.',
    category: 'mobile',
    badge: 'Modern Android UI',
    description:
      'Master Jetpack Compose declarative UI: @Composable functions, Modifier chaining order, remember & state hoisting, LazyColumn, and Material 3.',
    highlights: ['@Composable & Modifiers', 'State Hoisting', 'LazyColumn'],
    modules: [
      {
        id: 'jc-m1',
        title: 'Module 1: Composables, State Hoisting & LazyColumn',
        description: 'Declarative Material 3 UI in Kotlin.',
        lessons: [
          {
            id: 'jc-state-hoisting',
            stepNumber: 1,
            title: '@Composable, remember & State Hoisting',
            chapterTitle: 'Chapter 1: Compose Mental Model',
            subtopics: ['@Composable functions', 'remember { mutableStateOf() }', 'State hoisting', 'Modifier order'],
            shortSummary: 'Build stateless reusable composables using unidirectional state hoisting.',
            difficulty: 'Beginner',
            estimatedMinutes: 5,
            published: true,
            detailedExplanation: [
              'Compose emits UI declaratively from Kotlin functions annotated with @Composable. State hoisting moves state up to the caller (passing value + onValueChange lambda down), making components reusable and testable.'
            ],
            keyTakeaways: [
              'Modifier order matters: padding before background vs background before padding produces different spacing.',
              'Use rememberSaveable to survive process death and rotation.'
            ],
            realWorldUse: 'Modern Android and Wear OS UI.',
            languageLabel: 'Kotlin',
            runnerKind: 'simulated',
            code: `fun counterStep(count: Int, onIncrement: (Int) -> String): String {
  return onIncrement(count + 1)
}

fun main() {
  println(counterStep(1) { next -> "Recomposed Count: $next" })
}`,
            expectedOutput: `Recomposed Count: 2`
          }
        ]
      }
    ]
  },
  expandedSql,
  {
    id: 'mysql',
    name: 'MySQL',
    shortName: 'MySQL',
    courseTitle: 'MySQL 8 InnoDB Storage & Query Tuning',
    tagline: 'InnoDB transactions, AUTO_INCREMENT schemas, EXPLAIN plans, and full-text/composite indexes.',
    category: 'data',
    badge: 'Live SQL Engine',
    description:
      'Practice MySQL 8 schemas, InnoDB clustered primary keys, foreign key cascades, composite indexing, and live query execution.',
    highlights: ['InnoDB Engine', 'Live Table Engine', 'Composite Indexes'],
    modules: [
      {
        id: 'mysql-m1',
        title: 'Module 1: MySQL Schemas, InnoDB & Indexing',
        description: 'Create InnoDB-style tables and execute live queries.',
        lessons: [
          {
            id: 'mysql-innodb',
            stepNumber: 1,
            title: 'MySQL Tables, InnoDB Keys & Queries',
            chapterTitle: 'Chapter 1: MySQL 8 Essentials',
            subtopics: ['InnoDB clustered PK', 'ON DELETE CASCADE', 'Leftmost index prefix', 'SHOW / EXPLAIN'],
            shortSummary: 'Design InnoDB tables with integer primary keys and test queries live.',
            difficulty: 'Beginner',
            estimatedMinutes: 5,
            published: true,
            detailedExplanation: [
              'MySQL 8 defaults to the InnoDB storage engine, which stores table rows physically clustered by the PRIMARY KEY B-Tree and supports full ACID transactions and row-level locking.'
            ],
            keyTakeaways: [
              'Keep InnoDB PRIMARY KEYs compact and monotonically increasing.',
              'Composite index (a, b) speeds up queries on (a) and (a, b) via the leftmost prefix rule.'
            ],
            realWorldUse: 'Web stacks (LAMP/Laravel/Spring), WordPress, e-commerce catalogs.',
            previewKind: 'sql-table',
            languageLabel: 'SQL',
            runnerKind: 'sql',
            code: `CREATE TABLE orders_mysql (id INT, customer TEXT, total INT);
INSERT INTO orders_mysql VALUES (1, 'Acme', 450), (2, 'Nova', 820);
SELECT customer, total FROM orders_mysql ORDER BY total DESC;`,
            expectedOutput: `Nova (820), Acme (450)`
          }
        ]
      }
    ]
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    shortName: 'PostgreSQL',
    courseTitle: 'PostgreSQL Advanced SQL, JSONB & Concurrency',
    tagline: 'MVCC concurrency, JSONB indexing, CTEs, RETURNING clauses, and partial/GIN indexes.',
    category: 'data',
    badge: 'Live SQL Engine',
    description:
      'Master PostgreSQL: MVCC non-blocking reads, JSONB semi-structured columns, GIN/partial indexes, CTEs, and live SQL execution.',
    highlights: ['MVCC & JSONB', 'Partial & GIN Indexes', 'Live SQL Execution'],
    modules: [
      {
        id: 'pg-m1',
        title: 'Module 1: PostgreSQL Relational & JSONB Patterns',
        description: 'Create tables, query live rows, and master Postgres idioms.',
        lessons: [
          {
            id: 'pg-mvcc-jsonb',
            stepNumber: 1,
            title: 'PostgreSQL Tables, MVCC & JSONB Indexing',
            chapterTitle: 'Chapter 1: Postgres Internals & Queries',
            subtopics: ['MVCC snapshots', 'JSONB + GIN index', 'Partial indexes WHERE active', 'INSERT ... RETURNING'],
            shortSummary: 'Build Postgres schemas and understand how MVCC keeps reads unblocked during writes.',
            difficulty: 'Intermediate',
            estimatedMinutes: 5,
            published: true,
            detailedExplanation: [
              'PostgreSQL uses MVCC (Multi-Version Concurrency Control) so readers never block writers and writers never block readers.',
              'PostgreSQL also shines with JSONB binary JSON columns accelerated by GIN indexes and partial indexes (`CREATE INDEX ... WHERE deleted_at IS NULL`).'
            ],
            keyTakeaways: [
              'Use JSONB over JSON so Postgres indexes keys and avoids re-parsing text.',
              'VACUUM reclaims dead MVCC row versions.'
            ],
            realWorldUse: 'Supabase, Prisma/Drizzle SaaS backends, geospatial PostGIS apps.',
            previewKind: 'sql-table',
            languageLabel: 'SQL',
            runnerKind: 'sql',
            code: `CREATE TABLE events (id INT, kind TEXT, latency_ms INT);
INSERT INTO events VALUES (1, 'login', 14), (2, 'checkout', 42), (3, 'login', 19);
SELECT kind, COUNT(id) AS hits, AVG(latency_ms) AS avg_ms FROM events GROUP BY kind;`,
            expectedOutput: `login: 2 hits (16.5ms), checkout: 1 hit (42ms)`
          }
        ]
      }
    ]
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    shortName: 'MongoDB',
    courseTitle: 'MongoDB Document Modeling & Aggregation Pipelines',
    tagline: 'BSON documents, embed vs reference modeling, CRUD queries, compound indexes, and $match/$group.',
    category: 'data',
    badge: 'NoSQL Document DB',
    description:
      'Learn MongoDB document modeling (embedding vs referencing), filter operators ($gt, $in), compound indexes, and aggregation pipelines ($match -> $group -> $sort).',
    highlights: ['Document Modeling', 'Aggregation Pipeline', 'Indexing'],
    modules: [
      {
        id: 'mongo-m1',
        title: 'Module 1: Documents, CRUD & Aggregation Pipelines',
        description: 'Model flexible BSON schemas and aggregate analytics pipelines.',
        lessons: [
          {
            id: 'mongo-aggregation',
            stepNumber: 1,
            title: 'Document Modeling & Aggregation ($match / $group)',
            chapterTitle: 'Chapter 1: MongoDB Core',
            subtopics: ['Embed vs Reference', 'find() & projection', '$match -> $group -> $sort', 'ESR index rule'],
            shortSummary: 'Filter and aggregate JSON/BSON collections cleanly with MongoDB stages.',
            difficulty: 'Intermediate',
            estimatedMinutes: 5,
            published: true,
            detailedExplanation: [
              'MongoDB stores BSON documents in collections. Embed tightly coupled subdocuments (like order line items) for single-read locality, and reference unbounded collections (like millions of logs).',
              'Aggregation pipelines stream documents through stages: place $match early to use indexes, then $group and $sort.'
            ],
            keyTakeaways: [
              'Follow the ESR rule for compound indexes: Equality, Sort, Range.',
              'Keep single documents well below the 16MB BSON limit.'
            ],
            realWorldUse: 'Product catalogs, CMS content trees, event telemetry.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `const orders = [
  { customer: "Acme", status: "paid", total: 300 },
  { customer: "Acme", status: "paid", total: 200 },
  { customer: "Nova", status: "pending", total: 150 }
];
const paid = orders.filter((o) => o.status === "paid");
const totalPaid = paid.reduce((sum, o) => sum + o.total, 0);
console.log("Matched:", paid.length, "Revenue:", totalPaid);`,
            expectedOutput: `Matched: 2 Revenue: 500`
          }
        ]
      }
    ]
  },
  {
    id: 'sqlite',
    name: 'SQLite',
    shortName: 'SQLite',
    courseTitle: 'Embedded SQLite & WAL Mode Engineering',
    tagline: 'Zero-config single-file SQL databases, WAL concurrency, FTS5, and mobile/edge persistence.',
    category: 'data',
    badge: 'Live SQL Engine',
    description:
      'Practice embedded SQLite schemas, WAL (Write-Ahead Logging) mode for concurrent reads/writes, and local mobile/desktop storage.',
    highlights: ['Single-File SQL', 'WAL Mode', 'Mobile & Edge DB'],
    modules: [
      {
        id: 'sqlite-m1',
        title: 'Module 1: Embedded SQLite & WAL Mode',
        description: 'Run single-file SQL schemas and optimize mobile/edge reads.',
        lessons: [
          {
            id: 'sqlite-wal',
            stepNumber: 1,
            title: 'Embedded Tables & WAL Concurrency',
            chapterTitle: 'Chapter 1: SQLite Foundations',
            subtopics: ['Zero-server file DB', 'PRAGMA journal_mode=WAL', 'Prepared statements', 'Mobile offline cache'],
            shortSummary: 'Store offline relational data in SQLite and enable WAL mode for fast concurrent reads.',
            difficulty: 'Beginner',
            estimatedMinutes: 4,
            published: true,
            detailedExplanation: [
              'SQLite is the most widely deployed database in the world—embedded directly inside iOS, Android, browsers, and edge runtimes without a separate DB server.',
              'Enabling PRAGMA journal_mode=WAL allows concurrent readers while a write commits.'
            ],
            keyTakeaways: [
              'Always batch bulk inserts inside a single BEGIN/COMMIT transaction in SQLite.',
              'Enable PRAGMA foreign_keys = ON per connection in SQLite.'
            ],
            realWorldUse: 'Flutter sqflite, Android Room, Electron apps, Turso/Litestream.',
            previewKind: 'sql-table',
            languageLabel: 'SQL',
            runnerKind: 'sql',
            code: `CREATE TABLE notes_cache (id INT, title TEXT, synced BOOLEAN);
INSERT INTO notes_cache VALUES (1, 'Offline Draft', false), (2, 'Synced Note', true);
SELECT * FROM notes_cache WHERE synced = false;`,
            expectedOutput: `1 | Offline Draft | false`
          }
        ]
      }
    ]
  },
  {
    id: 'firebase',
    name: 'Firebase',
    shortName: 'Firebase',
    courseTitle: 'Firebase Auth, Cloud Firestore & Security Rules',
    tagline: 'Authentication, Firestore collections/subcollections, real-time listeners, and security rules.',
    category: 'data',
    badge: 'Cloud BaaS',
    description:
      'Build real-time serverless mobile and web apps with Firebase Auth, Cloud Firestore document queries, offline persistence, and Firestore Security Rules.',
    highlights: ['Firestore Queries', 'Security Rules', 'Realtime Sync'],
    modules: [
      {
        id: 'fb-m1',
        title: 'Module 1: Firestore Modeling & Security Rules',
        description: 'Structure collections, real-time snapshots, and zero-trust security rules.',
        lessons: [
          {
            id: 'fb-firestore-rules',
            stepNumber: 1,
            title: 'Firestore Collections, Snapshots & Security Rules',
            chapterTitle: 'Chapter 1: Cloud Firestore',
            subtopics: ['Collection -> Document -> Subcollection', 'onSnapshot real-time sync', 'request.auth.uid rules', 'Composite indexes'],
            shortSummary: 'Model Firestore documents and enforce user-owned security rules.',
            difficulty: 'Intermediate',
            estimatedMinutes: 5,
            published: true,
            detailedExplanation: [
              'Cloud Firestore stores documents inside collections and supports automatic offline caching + real-time WebSocket listeners (onSnapshot).',
              'Never leave test-mode rules open in production; verify `request.auth != null && request.auth.uid == userId` on every path.'
            ],
            keyTakeaways: [
              'Firestore queries are shallow—subcollections are not fetched automatically with parent docs.',
              'Security rules are NOT filters: queries must match rule constraints.'
            ],
            realWorldUse: 'Chat apps, Flutter/React Native real-time startups, collaborative tools.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `function canAccessDoc(requestAuthUid, docOwnerId) {
  return Boolean(requestAuthUid) && requestAuthUid === docOwnerId;
}
console.log("Owner:", canAccessDoc("u_1", "u_1"));
console.log("Other:", canAccessDoc("u_2", "u_1"));`,
            expectedOutput: `Owner: true\nOther: false`
          }
        ]
      }
    ]
  },
  {
    id: 'redis',
    name: 'Redis',
    shortName: 'Redis',
    courseTitle: 'Redis In-Memory Caching, Rate Limiting & Data Structures',
    tagline: 'Strings with TTL, Hashes, Sorted Sets leaderboards, Pub/Sub, and sliding-window rate limiters.',
    category: 'data',
    badge: 'In-Memory Store',
    description:
      'Master Redis in-memory speed: cache-aside patterns with EX TTL, atomic INCR rate limiting, Sorted Sets (ZADD/ZRANGE) leaderboards, and Streams.',
    highlights: ['Cache-Aside & TTL', 'Rate Limiting', 'Sorted Sets'],
    modules: [
      {
        id: 'redis-m1',
        title: 'Module 1: Cache-Aside, TTL & Rate Limiting',
        description: 'Implement sub-millisecond caches and atomic counters.',
        lessons: [
          {
            id: 'redis-cache-ratelimit',
            stepNumber: 1,
            title: 'Cache-Aside Pattern, TTL & Atomic Rate Limiting',
            chapterTitle: 'Chapter 1: Redis Production Patterns',
            subtopics: ['GET / SET EX ttl', 'Cache-aside miss -> DB -> SET', 'Atomic INCR + EXPIRE', 'ZADD Sorted Set'],
            shortSummary: 'Offload primary databases with cache-aside TTLs and atomic rate limiters.',
            difficulty: 'Intermediate',
            estimatedMinutes: 5,
            published: true,
            detailedExplanation: [
              'Redis executes commands single-threaded in RAM at sub-millisecond latency. Always attach a TTL (EX seconds) to cache keys so stale entries expire and memory stays bounded.'
            ],
            keyTakeaways: [
              'Atomic INCR + EXPIRE prevents race conditions in API rate limiters.',
              'Sorted Sets (ZSET) maintain O(log n) real-time leaderboards.'
            ],
            realWorldUse: 'Session stores, API rate limiters, gaming leaderboards, job queues.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `const redis = new Map();
function allowRequest(ip, limit = 2) {
  const count = (redis.get(ip) || 0) + 1;
  redis.set(ip, count);
  return count <= limit;
}
console.log(allowRequest("1.2.3.4"), allowRequest("1.2.3.4"), allowRequest("1.2.3.4"));`,
            expectedOutput: `true true false`
          }
        ]
      }
    ]
  }
];
