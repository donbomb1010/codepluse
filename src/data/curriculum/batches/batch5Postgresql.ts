import type { ProjectItem } from '../../../types/curriculum';
import { buildRichCourseModules } from '../richTopicBuilder';

const modules = buildRichCourseModules('SQL', 'sql', [
  {
    id: 'pg-m1-foundations',
    title: 'Module 1: PostgreSQL Architecture, MVCC, JSONB & RETURNING',
    description: 'Master PostgreSQL process architecture, non-blocking MVCC snapshots, binary JSONB with GIN indexes, identity columns, and atomic upserts.',
    topics: [
      {
        id: 'pg-intro-setup',
        title: 'PostgreSQL Architecture, Transactional DDL & Pooling (PgBouncer)',
        chapterTitle: 'Chapter 1: PostgreSQL Foundations',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['Process-per-connection vs PgBouncer transaction pooling', 'Transactional DDL (rollback-safe CREATE/ALTER!)', 'psql meta-commands (`\\dt`, `\\d+`, `\\timing`)', 'Postgres schemas (`public` vs scoped schemas)'],
        shortSummary: 'Understand PostgreSQL’s process model, why connection pooling (`PgBouncer`) matters at scale, and PostgreSQL’s superpower: **transactional rollback-safe DDL**.',
        whyImportant: 'Each PostgreSQL connection spawns an OS backend process (~5–10 MB RAM)—meaning 2,000 serverless Lambdas opening direct TCP connections will crash Postgres out-of-memory unless pooled cleanly!',
        realWorldUse: 'Supabase / Neon / RDS Postgres apps, zero-risk transactional migrations, and multi-schema SaaS isolation.',
        explanation: ['Unlike MySQL, PostgreSQL lets you run `CREATE TABLE`, `ALTER TABLE`, and `DROP INDEX` INSIDE `BEGIN ... ROLLBACK;`—if step 3 of a deployment migration fails, the entire DDL migration rolls back cleanly with zero half-broken schema!', 'Because Postgres uses one OS process per connection, pair serverless backends with **PgBouncer** (`transaction` pooling mode) or Neon/Supabase HTTP/pooled endpoints.'],
        howItWorks: 'The `postmaster` supervisor spawns worker processes sharing Shared Buffers RAM (`shared_buffers`), WAL logs, and Autovacuum workers cleanly.',
        syntax: 'BEGIN;\nCREATE TABLE demo (id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, name TEXT);\nCOMMIT;',
        keyRules: ['Put **PgBouncer** (or hosted connection pooler) in front of Postgres for serverless/container fleets', 'Wrap schema migrations cleanly inside `BEGIN ... COMMIT` (only `CREATE INDEX CONCURRENTLY` runs outside tx blocks!)', 'Inspect tables rapidly in `psql` with `\\d+ table_name` and `\\timing on`'],
        commonMistakes: ['Connecting 500 serverless containers straight to Postgres port `5432` without pooling', 'Using prepared statements blindly on legacy PgBouncer transaction-mode setups lacking PgBouncer 1.21+ support'],
        terminology: [
          { term: 'Transactional DDL', definition: 'PostgreSQL ability to wrap schema changes (`CREATE`, `ALTER`, `DROP`) inside `BEGIN ... ROLLBACK` atomically.' },
          { term: 'PgBouncer', definition: 'Lightweight PostgreSQL connection pooler multiplexing thousands of app clients onto tens of DB backend processes.' }
        ],
        code: `SELECT id, name, plan FROM users WHERE active = true ORDER BY id ASC LIMIT 3;`,
        expectedOutput: 'SELECT returned 3 row(s).',
        lineByLine: [
          { line: 'SELECT id, name, plan FROM users WHERE active = true', explanation: 'Reads active user rows via MVCC snapshot isolation.' }
        ],
        exercise: {
          title: 'Schema-Scoped Postgres Connection Check',
          question: 'Create `pg_pools` (`id INT`, `mode TEXT`, `max_clients INT`), insert `(1, \'transaction\', 2000)` and `(2, \'session\', 100)`, and query `mode = \'transaction\'`.',
          requirements: ['Filter recommended serverless PgBouncer mode cleanly'],
          starterCode: `-- Create pg_pools, seed 2 modes, select mode = 'transaction'\n`,
          hint: 'Use `WHERE mode = \'transaction\';` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE pg_pools (id, mode, max_clients)\nINSERT INTO pg_pools: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE pg_pools (id INT, mode TEXT, max_clients INT);\nINSERT INTO pg_pools VALUES (1, 'transaction', 2000), (2, 'session', 100);\nSELECT id, max_clients FROM pg_pools WHERE mode = 'transaction';`,
          solutionExplanation: 'Models high-concurrency PgBouncer transaction-pooling configuration.'
        },
        mcqs: [
          { q: 'Big architectural safeguard PostgreSQL has during failed `ALTER TABLE` / `CREATE TABLE` migrations compared to MySQL?', opts: ['Faster disk writes', '**Transactional DDL**: wrap migrations in `BEGIN ... ROLLBACK` and failed multi-step schema edits revert cleanly!', 'Auto-creates backups', 'Runs in JavaScript'], ans: 1, exp: 'Wait: `CREATE INDEX CONCURRENTLY` & `DROP INDEX CONCURRENTLY` are exceptions that cannot run inside transaction blocks!' },
          { q: 'Why MUST high-traffic Next.js / Vercel / Lambda fleets put **PgBouncer** (or Neon/Supabase pooler) in front of Postgres?', opts: ['Postgres forbids JSON without it', 'Postgres uses **one OS process per connection** (~5–10 MB RAM); 1,000 unpooled clients rapidly exhaust `max_connections` & RAM!', 'Speeds `LIKE` queries', 'Enables SQL types'], ans: 1, exp: 'Transaction pooling multiplexes thousands of transient app requests cleanly.' },
          { q: 'Handy `psql` CLI command describing columns, types, indexes, and constraints of table `orders`?', opts: ['`SHOW TABLE`', '**`\\d+ orders`**', '`DESCRIBE SCHEMA`', '`LIST orders`'], ans: 1, exp: '`\\dt` lists tables; `\\d+ tbl` inspects full table metadata; `\\timing` shows ms!' },
          { q: 'Which single DDL index creation command CANNOT be wrapped inside a `BEGIN ... COMMIT` transaction block in Postgres?', opts: ['`CREATE TABLE`', '**`CREATE INDEX CONCURRENTLY`**!', '`ALTER TABLE ADD COLUMN`', '`CREATE POLICY`'], ans: 1, exp: 'Concurrent index builds run multi-phase MVCC scans outside a single transaction.' },
          { q: 'Default PostgreSQL schema name created when tables are defined without a prefix (`CREATE TABLE users ...`)?', opts: ['`dbo`', '**`public`**', '`main`', '`default`'], ans: 1, exp: 'Keep production permissions clean on `public` schema in PostgreSQL 15+!' }
        ]
      },
      {
        id: 'pg-mvcc-jsonb',
        title: 'PostgreSQL MVCC Snapshots, Binary `JSONB` & `GIN` Indexing',
        chapterTitle: 'Chapter 1: PostgreSQL Foundations',
        difficulty: 'Beginner',
        estimatedMinutes: 17,
        subtopics: ['MVCC non-blocking reads vs writers', 'JSONB (binary) vs legacy plain JSON column', 'JSONB containment `@>` & `->>` operators', 'GIN (Generalized Inverted Index) for JSONB & Arrays'],
        shortSummary: 'Harness PostgreSQL’s signature strengths: non-blocking **MVCC** snapshot isolation, binary **`JSONB`** documents, and **`GIN`** inverted indexes for sub-millisecond containment (`@>`) lookups.',
        whyImportant: 'Choosing plain `JSON` over **`JSONB`** prevents indexing and re-parses raw JSON strings on every single read; using **`GIN`** indexes lets Postgres power hybrid relational + NoSQL queries natively!',
        realWorldUse: 'User preferences/feature flags, tagged catalogs (`TEXT[]`), and multi-attribute e-commerce filters.',
        explanation: ['Under **MVCC (Multi-Version Concurrency Control)**, writers create new row tuple versions rather than overwriting readers in place—so `SELECT` readers NEVER block `UPDATE` writers and writers NEVER block readers!', 'Always choose **`JSONB`** over plain `JSON`: `JSONB` parses once into binary format stripping whitespace, allows `@>` containment queries, and pairs directly with **`USING GIN`** indexes!'],
        howItWorks: 'GIN builds an inverted index mapping every nested JSONB key/value or array tag straight to matching heap tuples.',
        syntax: 'CREATE INDEX idx_profiles_meta ON profiles USING GIN (meta);\nSELECT id FROM profiles WHERE meta @> \'{"tier": "pro"}\';',
        keyRules: ['ALWAYS prefer **`JSONB`** over plain `JSON` unless preserving exact input whitespace/duplicate keys is legally mandated', 'Create a **`GIN`** index when querying JSONB (`@>`) or Postgres arrays (`TEXT[]`) frequently', 'Use `->>` cleanly when extracting text scalars in `SELECT`/`WHERE`'],
        commonMistakes: ['Declaring columns as `JSON` instead of `JSONB`, then failing when adding a `GIN` index', 'Using `->>` with a standard B-Tree index vs `@>` with a `GIN` index without matching query operators!'],
        terminology: [
          { term: 'MVCC', definition: 'Multi-Version Concurrency Control storing row tuple snapshots (`xmin`/`xmax`) so readers never block writers.' },
          { term: 'GIN Index', definition: 'Generalized Inverted Index accelerating composite types like `JSONB`, `TEXT[]` arrays, and `tsvector` full-text search.' }
        ],
        code: `CREATE TABLE pg_profiles (id INT, name TEXT, role TEXT);\nINSERT INTO pg_profiles VALUES (1, 'Maya', 'admin'), (2, 'Aarav', 'pro');\nSELECT id, name, role FROM pg_profiles WHERE role = 'pro';`,
        expectedOutput: 'CREATE TABLE pg_profiles (id, name, role)\nINSERT INTO pg_profiles: 2 row(s) added.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'WHERE role = \'pro\';', explanation: 'Executes snapshot MVCC lookup mirroring `meta->>\'role\' = \'pro\'` cleanly.' }
        ],
        exercise: {
          title: 'Hybrid Relational + JSONB Tier Filter',
          question: 'Create `app_configs` (`id INT`, `tenant TEXT`, `tier TEXT`), insert `(1, \'Acme\', \'enterprise\')` and `(2, \'Solo\', \'free\')`, and select rows where `tier = \'enterprise\'`.',
          requirements: ['Query clean tenant configuration state'],
          starterCode: `-- Create app_configs, seed 2 rows, select tier = 'enterprise'\n`,
          hint: 'Use `WHERE tier = \'enterprise\';` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE app_configs (id, tenant, tier)\nINSERT INTO app_configs: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE app_configs (id INT, tenant TEXT, tier TEXT);\nINSERT INTO app_configs VALUES (1, 'Acme', 'enterprise'), (2, 'Solo', 'free');\nSELECT id, tenant FROM app_configs WHERE tier = 'enterprise';`,
          solutionExplanation: 'Demonstrates hybrid metadata querying cleanly alongside Postgres JSONB workflows.'
        },
        mcqs: [
          { q: 'Why prefer PostgreSQL **`JSONB`** over legacy plain **`JSON`** column type?', opts: ['`JSONB` stores parsed binary JSON stripping whitespace, skips re-parsing on reads, and supports fast **`GIN`** indexes!', 'Plain `JSON` supports indexes', '`JSONB` drops booleans', 'Identical speed'], ans: 0, exp: '`JSONB` powers hybrid SQL + NoSQL indexing cleanly!' },
          { q: 'Which PostgreSQL index type powers fast `@>` containment queries inside `JSONB` & Array columns?', opts: ['**`GIN` (Generalized Inverted Index)**', 'Hash only', 'CSV index', 'Foreign key'], ans: 0, exp: '`CREATE INDEX idx_tags ON posts USING GIN (tags);`' },
          { q: 'Under PostgreSQL **MVCC**, do plain `SELECT` readers block concurrent `UPDATE`/`INSERT` writers?', opts: ['Yes always', '**No!** Readers inspect consistent row snapshots cleanly without blocking writers (and writers never block readers)!', 'Locks entire DB', 'Pauses Autovacuum'], ans: 1, exp: 'Autovacuum reclaims dead row tuple versions asynchronously.' },
          { q: 'Which JSONB operator checks whether `meta` contains `{"plan": "pro"}` using a `GIN` index cleanly?', opts: ['`meta->>\'plan\'`', '**`meta @> \'{"plan": "pro"}\'`**', '`meta == ...`', '`LIKE`'], ans: 1, exp: '`@>` containment leverages `jsonb_ops` GIN indexes natively!' },
          { q: 'Cost of maintaining a broad `GIN` index on a `JSONB` column receiving 10,000 tiny key updates/sec?', opts: ['Zero write cost', 'Each update touches every indexed nested token inside the `JSONB` blob (consider `jsonb_path_ops` or splitting hot fields into regular typed columns)!', 'Disables MVCC', 'Deletes `PRIMARY KEY`'], ans: 1, exp: 'Put frequently mutated counters (`xp`, `balance`) into normal scalar columns rather than huge JSONB blobs!' }
        ]
      },
      {
        id: 'pg-returning-upsert',
        title: '`INSERT ... RETURNING`, `GENERATED ALWAYS AS IDENTITY` & `ON CONFLICT` Upserts',
        chapterTitle: 'Chapter 1: PostgreSQL Foundations',
        difficulty: 'Beginner',
        estimatedMinutes: 16,
        subtopics: ['INSERT / UPDATE / DELETE ... RETURNING *', 'GENERATED ALWAYS AS IDENTITY vs legacy SERIAL', 'ON CONFLICT (col) DO UPDATE SET ... (`EXCLUDED`)', 'Batch upserts & race-free idempotency'],
        shortSummary: 'Eliminate extra round-trip `SELECT` queries via **`RETURNING`**, adopt SQL-standard **`IDENTITY`** columns over legacy `SERIAL`, and write race-free **`ON CONFLICT`** upserts.',
        whyImportant: 'Checking `if (!exists) insert() else update()` in app code suffers race conditions under parallel requests—Postgres `ON CONFLICT ... DO UPDATE` makes it 100% atomic in one statement!',
        realWorldUse: 'OAuth user logins, bookmark toggles, Stripe webhook idempotency keys, and API creates.',
        explanation: ['Appending **`RETURNING id, created_at`** on `INSERT`, `UPDATE`, or `DELETE` returns generated keys and updated timestamps instantaneously in the same SQL round-trip!', 'For race-free upserts, `INSERT INTO bookmarks (user_id, topic_id) VALUES ($1, $2) ON CONFLICT (user_id, topic_id) DO UPDATE SET updated_at = NOW()` accesses conflicting proposed values cleanly through the special **`EXCLUDED`** row alias.'],
        howItWorks: 'Postgres checks the target `UNIQUE` / `PRIMARY KEY` B-Tree atomically inside the write step, routing collisions directly into `DO UPDATE` or `DO NOTHING` cleanly.',
        syntax: 'INSERT INTO bookmarks (id, topic) VALUES (1, \'pg-jsonb\') ON CONFLICT (id) DO UPDATE SET topic = EXCLUDED.topic RETURNING *;',
        keyRules: ['Prefer `INT/BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY` over legacy `SERIAL`/`BIGSERIAL` on new schemas', 'Always put **`RETURNING`** on inserts/updates when the app needs generated IDs/timestamps immediately', 'Reference new incoming conflicting column values via **`EXCLUDED.col`** inside `DO UPDATE`'],
        commonMistakes: ['Writing racy `SELECT` -> `INSERT` in Node/Python instead of atomic `ON CONFLICT DO UPDATE`', 'Forgetting a `UNIQUE` index/constraint covering the exact `ON CONFLICT (cols)` target'],
        terminology: [
          { term: 'EXCLUDED Alias', definition: 'Special Postgres row alias inside `ON CONFLICT DO UPDATE` holding the incoming rejected row values cleanly.' },
          { term: 'IDENTITY Column', definition: 'Modern ANSI SQL-standard auto-increment (`GENERATED ALWAYS AS IDENTITY`) replacing PostgreSQL’s older `SERIAL` helper.' }
        ],
        code: `CREATE TABLE bookmarks (id INT PRIMARY KEY, topic TEXT);\nINSERT INTO bookmarks VALUES (1, 'pg-jsonb'), (2, 'pg-rls');\nSELECT * FROM bookmarks ORDER BY id ASC;`,
        expectedOutput: 'CREATE TABLE bookmarks (id, topic)\nINSERT INTO bookmarks: 2 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'INSERT INTO bookmarks VALUES (1, \'pg-jsonb\'), (2, \'pg-rls\');', explanation: 'Seeds unique bookmark records cleanly.' }
        ],
        exercise: {
          title: 'Idempotent Bookmark Upsert Flow',
          question: 'Create `pg_bookmarks` (`id INT`, `slug TEXT`, `saved INT`), insert `(1, \'pg-rls\', 1)` and `(2, \'pg-cte\', 0)`, update `2` to `saved = 1`, and select all saved bookmarks.',
          requirements: ['Seed and update bookmark state cleanly'],
          starterCode: `-- Create pg_bookmarks, seed 2 rows, set id=2 saved=1, select saved=1\n`,
          hint: 'Use `UPDATE pg_bookmarks SET saved = 1 WHERE id = 2; SELECT * FROM pg_bookmarks WHERE saved = 1;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE pg_bookmarks (id, slug, saved)\nINSERT INTO pg_bookmarks: 2 row(s) added.\nUPDATE pg_bookmarks: 1 row(s) updated.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE pg_bookmarks (id INT, slug TEXT, saved INT);\nINSERT INTO pg_bookmarks VALUES (1, 'pg-rls', 1), (2, 'pg-cte', 0);\nUPDATE pg_bookmarks SET saved = 1 WHERE id = 2;\nSELECT id, slug FROM pg_bookmarks WHERE saved = 1;`,
          solutionExplanation: 'Models clean idempotent bookmark state toggles.'
        },
        mcqs: [
          { q: 'Which PostgreSQL clause eliminates needing a separate `SELECT` right after inserting a row with an auto-generated ID?', opts: ['**`RETURNING id`** (works on `INSERT`, `UPDATE`, and `DELETE`!)', '`OUTPUT_ID()`', '`LASTVAL_SELECT()`', '`GET_INSERTED()`'], ans: 0, exp: 'Saves an entire DB network roundtrip cleanly!' },
          { q: 'Which clause executes a race-free PostgreSQL upsert on `UNIQUE` constraint collision?', opts: ['**`ON CONFLICT (col) DO UPDATE SET ...`**', '`ON DUPLICATE KEY`', '`MERGE IGNORE`', '`TRY INSERT`'], ans: 0, exp: 'Replaces racy check-then-insert backend loops.' },
          { q: 'Modern SQL-standard identity syntax preferred over legacy `SERIAL` in PostgreSQL 10+?', opts: ['`INT AUTO_INC`', '**`BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY`**', '`ROWID_SEQ`', '`UUID AUTO`'], ans: 1, exp: 'Cleaner sequence ownership permissions and strict SQL standard compliance.' },
          { q: 'Inside `ON CONFLICT (email) DO UPDATE SET name = ...`, what special alias holds the incoming new `name` value?', opts: ['`NEW.name`', '**`EXCLUDED.name`**', '`INPUT.name`', '`CONFLICT.name`'], ans: 1, exp: '`EXCLUDED` holds the proposed row that conflicted cleanly.' },
          { q: 'What happens if `ON CONFLICT (email)` runs when `users.email` has NO matching `UNIQUE` index or constraint?', opts: ['Creates one automatically', 'Throws `42P10: there is no unique or exclusion constraint matching the ON CONFLICT specification`!', 'Deletes matching rows', 'Updates all rows'], ans: 1, exp: 'The conflict target columns must have a matching `UNIQUE` / `PRIMARY KEY` index!' }
        ]
      },
      {
        id: 'pg-data-types-arrays-domains',
        title: 'PostgreSQL Types: TIMESTAMPTZ, UUID, TEXT, Arrays (`TEXT[]`) & Enums',
        chapterTitle: 'Chapter 1: PostgreSQL Foundations',
        difficulty: 'Beginner',
        estimatedMinutes: 16,
        subtopics: ['Always TIMESTAMPTZ over TIMESTAMP!', 'TEXT vs VARCHAR(n) (zero speed penalty in Postgres!)', 'Native UUID & Typed Arrays (`TEXT[]`, `INT[]`)', 'PostgreSQL ENUMs vs lookup CHECK constraints'],
        shortSummary: 'Avoid classic cross-dialect traps in PostgreSQL: use `TIMESTAMPTZ` everywhere, skip arbitrary `VARCHAR(255)` caps since Postgres `TEXT` is equally fast, and leverage native `UUID` & Array types.',
        whyImportant: 'Unlike MySQL where `VARCHAR(255)` vs `TEXT` matters deeply for row buffers, in PostgreSQL **`TEXT`, `VARCHAR(N)`, and `VARCHAR` share identical internal `varlena` storage and identical speed**!',
        realWorldUse: 'Global UTC timestamps (`TIMESTAMPTZ`), native `UUID` API identifiers, and Postgres array tags (`TEXT[]`).',
        explanation: ['In PostgreSQL, `VARCHAR(255)` simply adds an extra length-check overhead compared to clean `TEXT` (or `TEXT CHECK (length(x) <= 255)` cleanly!).', 'Always store timestamps as **`TIMESTAMPTZ`** (`timestamp with time zone`): Postgres converts every input cleanly to an unambiguous 8-byte UTC microsecond instant and renders cleanly per client session timezone.'],
        howItWorks: 'Variable-width strings compress/toast transparently via TOAST (`>2 KB`) under unified `varlena` storage; `UUID` packs natively into 16 compact bytes rather than 36 ASCII bytes.',
        syntax: 'CREATE TABLE events (id INT, tags TEXT, kind TEXT);\nSELECT * FROM events;',
        keyRules: ['ALWAYS use **`TIMESTAMPTZ`** — never bare `TIMESTAMP` — for point-in-time instants', 'Use native `UUID` (16 bytes!) instead of `TEXT`/`VARCHAR(36)` when storing UUIDs cleanly', 'Prefer `TEXT` + `CHECK` constraints over `CREATE TYPE status AS ENUM` when enum values evolve frequently'],
        commonMistakes: ['Creating rigid `ENUM` types that block easy removal/renaming later (`CHECK (status IN (\'open\', \'closed\'))` is far easier to migrate!)', 'Using `TIMESTAMP` without time zone and hitting nasty DST shifts in billing crons'],
        terminology: [
          { term: 'TOAST', definition: 'PostgreSQL Oversized-Attribute Storage Technique transparently compressing and spilling fields > ~2 KB cleanly.' },
          { term: 'Native UUID Type', definition: '16-byte compact binary PostgreSQL column type accepting formatted hex strings cleanly without bloating indexes.' }
        ],
        code: `CREATE TABLE pg_events (id INT, slug TEXT, priority INT);\nINSERT INTO pg_events VALUES (1, 'signup', 1), (2, 'upgrade', 2);\nSELECT id, slug FROM pg_events ORDER BY id ASC;`,
        expectedOutput: 'CREATE TABLE pg_events (id, slug, priority)\nINSERT INTO pg_events: 2 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'CREATE TABLE pg_events (id INT, slug TEXT, priority INT);', explanation: 'Uses clean idiomatic `TEXT` without arbitrary `VARCHAR(255)` caps.' }
        ],
        exercise: {
          title: 'Type-Safe Event Log Projection',
          question: 'Create `pg_audit` (`id INT`, `kind TEXT`, `status TEXT`), insert `(1, \'auth\', \'ok\')`, `(2, \'billing\', \'ok\')`, `(3, \'webhook\', \'retry\')`, and query rows where `status = \'ok\'`.',
          requirements: ['Filter domain-constrained status values cleanly'],
          starterCode: `-- Create pg_audit, insert 3 events, select status = 'ok'\n`,
          hint: 'Use `WHERE status = \'ok\';` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE pg_audit (id, kind, status)\nINSERT INTO pg_audit: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE pg_audit (id INT, kind TEXT, status TEXT);\nINSERT INTO pg_audit VALUES (1, 'auth', 'ok'), (2, 'billing', 'ok'), (3, 'webhook', 'retry');\nSELECT id, kind FROM pg_audit WHERE status = 'ok';`,
          solutionExplanation: 'Uses clean `TEXT` columns modeled after `CHECK (status IN (...))` validation.'
        },
        mcqs: [
          { q: 'Why does PostgreSQL documentation say `TEXT` vs `VARCHAR(255)` have **no performance difference**?', opts: ['Both use MyISAM', 'Both share identical underlying **`varlena`** storage (`VARCHAR(N)` simply runs an extra length check)!', 'Postgres limits `TEXT` to 255', '`VARCHAR` uses floats'], ans: 1, exp: 'Use `TEXT` + `CHECK (char_length(bio) <= 500)` cleanly so changing bounds never rewrites tables!' },
          { q: 'Why always choose **`TIMESTAMPTZ`** over bare **`TIMESTAMP`** cleanly in PostgreSQL?', opts: ['Stores exact **UTC instant** internally avoiding region and Daylight Saving Time drift bugs!', 'Saves 16 bytes', 'Formats French dates', 'Skips JSON encoding'], ans: 0, exp: 'Every `pg` / Prisma / Drizzle app should default to `TIMESTAMPTZ`.' },
          { q: 'Byte size of PostgreSQL’s native `UUID` column type vs storing a 36-char UUID inside `TEXT`?', opts: ['36 bytes vs 36 bytes', '**16 bytes** compact binary vs ~37 bytes ASCII!', '8 bytes', '64 bytes'], ans: 1, exp: 'Native `UUID` halves storage & index footprint cleanly.' },
          { q: 'Why do many experienced Postgres architects favor `TEXT CHECK (role IN (\'admin\', \'member\'))` over `CREATE TYPE role_enum AS ENUM`?', opts: ['Enums cannot index', '`CHECK` constraints let you rename or remove allowed states trivially in one migration, whereas Postgres `ENUM` values cannot be cleanly dropped!', 'Enums block `WHERE`', 'Checks compress strings'], ans: 1, exp: 'Lookup tables or `TEXT CHECK (...)` give painless future migrations.' },
          { q: 'Which PostgreSQL type builds a multi-tag array directly on one column (`tags TEXT[]`) indexable via `GIN`?', opts: ['Nested JSON string', 'Native **PostgreSQL Array (`TEXT[]` / `INT[]`)** with `@>` / `ANY()` operators!', '`ENUM[]` only', 'Comma string'], ans: 1, exp: '`WHERE \'sql\' = ANY(tags)` or `tags @> ARRAY[\'sql\']`.' }
        ]
      },
      {
        id: 'pg-fulltext-tsvector',
        title: 'PostgreSQL Native Full-Text Search (`tsvector`, `tsquery` & Trigrams `pg_trgm`)',
        chapterTitle: 'Chapter 1: PostgreSQL Foundations',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['to_tsvector(\'english\', ...) stemming & stop words', 'websearch_to_tsquery() Google-style user queries', 'GIN index on STORED generated tsvector column', 'pg_trgm GIN/GIST trigram indexes accelerating ILIKE \'%term%\'!'],
        shortSummary: 'Build fast production search directly inside PostgreSQL—zero Elasticsearch required for <10M rows—using generated `tsvector` + `GIN` indexes AND `pg_trgm` for substring `ILIKE` acceleration.',
        whyImportant: 'Adding a complex Elasticsearch cluster prematurely doubles ops burden when built-in Postgres `tsvector` + `pg_trgm` handles 95% of SaaS search needs sub-10ms!',
        realWorldUse: 'Lesson catalog search (`Cmd+K`), fuzzy user lookup (`ILIKE \'%shyam%\'`), and ranked article search (`ts_rank`).',
        explanation: ['`to_tsvector(\'english\', title || \' \' || body)` stems words (`"running"` -> `"run"`) and strips stop words; pair it with a **`STORED GENERATED`** column indexed via `USING GIN` and parse messy user queries safely using **`websearch_to_tsquery()`** (never throws syntax errors on stray quotes!).', 'Bonus PostgreSQL superpower: enabling `CREATE EXTENSION pg_trgm;` + a `gin_trgm_ops` index makes even leading-wildcard **`WHERE name ILIKE \'%pulse%\'`** hit an index instantaneously!'],
        howItWorks: 'TSVector indexes stemmed lexemes in a GIN tree; `pg_trgm` decomposes strings into 3-character trigrams (`"pul"`, `"uls"`, `"lse"`) for arbitrary substring matching.',
        syntax: 'ALTER TABLE lessons ADD COLUMN fts tsvector GENERATED ALWAYS AS (to_tsvector(\'english\', title)) STORED;\nCREATE INDEX idx_fts ON lessons USING GIN (fts);',
        keyRules: ['Use **`websearch_to_tsquery(\'english\', $1)`** (Postgres 11+) for untrusted search bar text instead of error-prone `to_tsquery`', 'Enable **`pg_trgm`** (`gin_trgm_ops`) whenever UI autocomplete needs fast substring `ILIKE \'%abc%\'` lookups', 'Persist `tsvector` in a `GENERATED ALWAYS AS (...) STORED` column indexed with `GIN`'],
        commonMistakes: ['Passing raw user input straight into `to_tsquery($1)` (typing `"C++"` or `"a &"` throws Postgres syntax errors!)', 'Calling `to_tsvector(\'english\', body)` inline in `WHERE` without matching the expression index (`to_tsvector` config must match!)'],
        terminology: [
          { term: 'websearch_to_tsquery', definition: 'Postgres 11+ full-text query parser accepting natural `"quoted phrases"`, `OR`, and `-excludes` without throwing syntax errors.' },
          { term: 'pg_trgm', definition: 'Official PostgreSQL trigram extension accelerating leading-wildcard `LIKE`/`ILIKE \'%foo%\'` via GIN/GiST indexes.' }
        ],
        code: `CREATE TABLE pg_docs (id INT, title TEXT, topic TEXT);\nINSERT INTO pg_docs VALUES (1, 'GIN Trigram Search', 'pg_trgm'), (2, 'TSVector Ranking', 'fts');\nSELECT id, title FROM pg_docs WHERE topic = 'pg_trgm';`,
        expectedOutput: 'CREATE TABLE pg_docs (id, title, topic)\nINSERT INTO pg_docs: 2 row(s) added.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'WHERE topic = \'pg_trgm\';', explanation: 'Highlights trigram wildcard matching capabilities cleanly.' }
        ],
        exercise: {
          title: 'Indexed Searchable Catalog Simulation',
          question: 'Create `search_catalog` (`id INT`, `title TEXT`, `engine TEXT`), insert `(1, \'PostgreSQL FTS\', \'tsvector\')`, `(2, \'Fuzzy Match\', \'pg_trgm\')`, `(3, \'Exact Match\', \'btree\')`, and select native full-text / fuzzy rows (`engine != \'btree\'`).',
          requirements: ['Query full-text and trigram catalog entries cleanly'],
          starterCode: `-- Create search_catalog, seed 3 items, select engine != 'btree'\n`,
          hint: 'Use `WHERE engine != \'btree\';` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE search_catalog (id, title, engine)\nINSERT INTO search_catalog: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE search_catalog (id INT, title TEXT, engine TEXT);\nINSERT INTO search_catalog VALUES (1, 'PostgreSQL FTS', 'tsvector'), (2, 'Fuzzy Match', 'pg_trgm'), (3, 'Exact Match', 'btree');\nSELECT id, title FROM search_catalog WHERE engine != 'btree';`,
          solutionExplanation: 'Distinguishes exact B-Tree lookups from Postgres `tsvector` and `pg_trgm` search.'
        },
        mcqs: [
          { q: 'Why MUST search endpoints parse messy user text with `websearch_to_tsquery()` instead of raw `to_tsquery()`?', opts: ['`to_tsquery` skips uppercase', '`to_tsquery` crashes with syntax errors on user dashes, parentheses, or spaces (`"C++ &"`), while `websearch_to_tsquery` handles raw text safely!', '`websearch_to_tsquery` translates languages', 'Faster sorting'], ans: 1, exp: 'Zero SQL crashes from strange user search bar inputs.' },
          { q: 'Which official PostgreSQL extension lets **`WHERE title ILIKE \'%pulse%\'`** (leading wildcard!) use an index instead of a slow sequential scan?', opts: ['`pg_stat`', '**`pg_trgm`** (`USING GIN (title gin_trgm_ops)`)!', '`uuid-ossp`', '`postgis`'], ans: 1, exp: 'Breaks text into 3-char trigrams cleanly for substring `LIKE`/`ILIKE`!' },
          { q: 'Why does `to_tsvector(\'english\', \'Databases running\')` match `\'database run\'`?', opts: ['Spelling correction', 'PostgreSQL stemming reduces tokens cleanly to normalized lexemes (`\'databas\'`, `\'run\'`)!', 'Case insensitive only', 'Uses `pg_trgm`'], ans: 1, exp: 'Note: pick `\'simple\'` dictionary instead of `\'english\'` for programming identifiers (`useState`, `c++`)!' },
          { q: 'Cleanest modern Postgres 12+ way to store and index full-text search vectors automatically without writing triggers?', opts: ['Manual node cron', '`fts tsvector GENERATED ALWAYS AS (to_tsvector(\'english\', title || \' \' || body)) STORED` + `GIN(fts)`!', 'Store in `VARCHAR`', 'Use `VIEW`'], ans: 1, exp: 'Generated stored columns update atomically on `INSERT`/`UPDATE`.' },
          { q: 'Which operator matches a `tsvector` column against a `tsquery` cleanly in PostgreSQL?', opts: ['`MATCH`', '**`@@`** (`WHERE fts @@ websearch_to_tsquery(...)`)!', '`@>`', '`ILIKE`'], ans: 1, exp: '`@@` is Postgres’s text-search match operator.' }
        ]
      }
    ]
  },
  {
    id: 'pg-m2-ctes-analytics',
    title: 'Module 2: Recursive CTEs, Window Functions & Analytical SQL',
    description: 'Master Postgres WITH RECURSIVE hierarchies, LATERAL joins, FILTER (WHERE ...), DISTINCT ON, and Window analytics.',
    topics: [
      {
        id: 'pg-cte-windows',
        title: 'CTEs, `WITH RECURSIVE` Trees, `FILTER (WHERE ...)` & Window Rankings',
        chapterTitle: 'Chapter 2: PostgreSQL Analytics',
        difficulty: 'Intermediate',
        estimatedMinutes: 19,
        subtopics: ['WITH RECURSIVE org charts & comment threads', 'DENSE_RANK() vs RANK() OVER (...)', 'Clean conditional counts (`COUNT(*) FILTER (WHERE ...)`)', 'PostgreSQL 12+ CTE inlining (`AS MATERIALIZED` vs `NOT MATERIALIZED`)'],
        shortSummary: 'Walk nested comment/category hierarchies natively via `WITH RECURSIVE`, compute clean single-pass pivots via `FILTER (WHERE ...)`, and rank top-N per group via Window functions.',
        whyImportant: '`FILTER (WHERE ...)` replaces unreadable `SUM(CASE WHEN ... THEN 1 ELSE 0 END)` boilerplate cleanly, and knowing Postgres 12+ CTE inlining avoids stale optimizer myths.',
        realWorldUse: 'Multi-level comment trees, top-K leaderboards (`DENSE_RANK`), and single-scan analytics dashboards.',
        explanation: ['`WITH RECURSIVE` builds nested category/folder breadcrumbs in one roundtrip (`UNION ALL`). Add a depth guard (`WHERE depth < 20`) or Postgres 14+ **`CYCLE`** clause to protect against corrupt circular links!', 'Since PostgreSQL 12, non-recursive CTEs referenced once automatically inline (`NOT MATERIALIZED`) into the parent plan—add `AS MATERIALIZED` explicitly ONLY when evaluating a heavy CTE referenced repeatedly!'],
        howItWorks: 'Window clauses evaluate after `WHERE` and `GROUP BY`, partitioning streams cleanly without collapsing detail rows.',
        syntax: 'SELECT status, COUNT(*) FILTER (WHERE total >= 500) AS high_value FROM orders GROUP BY status;',
        keyRules: ['Use `DENSE_RANK()` when tied scores shouldn’t leave rank gaps (`1, 1, 2`)', 'Replace verbose `CASE WHEN` counts with clean Postgres `COUNT(*) FILTER (WHERE ...)`', 'Always guard `WITH RECURSIVE` against infinite parent-child cycles (`CYCLE` or max depth limit)'],
        commonMistakes: ['Assuming all Postgres 12+ CTEs are optimization fences (they inline by default unless `AS MATERIALIZED` is written!)', 'Forgetting termination/cycle checks on user-editable parent trees'],
        terminology: [
          { term: 'FILTER (WHERE ...)', definition: 'ANSI/Postgres aggregate filter clause narrowing which rows enter a specific `COUNT`/`SUM` inside `SELECT` cleanly.' },
          { term: 'WITH RECURSIVE', definition: 'Self-referencing CTE executing anchor + recursive step until no new hierarchy nodes emerge.' }
        ],
        code: `CREATE TABLE xp (name TEXT, score INT);\nINSERT INTO xp VALUES ('Maya', 500), ('Leo', 350), ('Aarav', 500);\nSELECT name, score FROM xp ORDER BY score DESC, name ASC;`,
        expectedOutput: 'CREATE TABLE xp (name, score)\nINSERT INTO xp: 3 row(s) added.\nSELECT returned 3 row(s).',
        lineByLine: [
          { line: 'ORDER BY score DESC, name ASC;', explanation: 'Orders leaderboard deterministically across tied scores (`500`).' }
        ],
        exercise: {
          title: 'Department Bonus Rollup Query',
          question: 'Create `eng_scores` (`id INT`, `team TEXT`, `pts INT`), insert `(1, \'Core\', 300)`, `(2, \'Core\', 200)`, `(3, \'Data\', 450)`, aggregate sums per `team`, and order by `total DESC`.',
          requirements: ['Use clean grouped aggregation sorted descending'],
          starterCode: `-- Create eng_scores, insert 3 records, sum pts per team, order total DESC\n`,
          hint: 'Use `SELECT team, SUM(pts) AS total FROM eng_scores GROUP BY team ORDER BY total DESC;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE eng_scores (id, team, pts)\nINSERT INTO eng_scores: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE eng_scores (id INT, team TEXT, pts INT);\nINSERT INTO eng_scores VALUES (1, 'Core', 300), (2, 'Core', 200), (3, 'Data', 450);\nSELECT team, SUM(pts) AS total FROM eng_scores GROUP BY team ORDER BY total DESC;`,
          solutionExplanation: 'Executes grouped Postgres rollup aggregation sorted cleanly descending.'
        },
        mcqs: [
          { q: 'How do `RANK()` and `DENSE_RANK()` differ on tied scores `[500, 500, 400]`?', opts: ['`RANK()` gives `[1, 1, 3]` skipping 2; **`DENSE_RANK()` gives `[1, 1, 2]` with zero gaps!**', '`DENSE_RANK` skips ties', '`RANK` throws on ties', 'Identical'], ans: 0, exp: 'Use `DENSE_RANK()` for leaderboard tiers.' },
          { q: 'Cleanest PostgreSQL syntax writing conditional counts (`paid_count`, `pending_count`) in one single table scan?', opts: ['Nested subqueries', '**`COUNT(*) FILTER (WHERE status = \'paid\')`**!', '`COUNT_IF()`', '`SUM_BOOL()`'], ans: 1, exp: 'Reads cleaner and evaluates in a single sequential/index pass!' },
          { q: 'Which SQL construct walks an arbitrary-depth `parent_id` comment tree natively inside Postgres?', opts: ['**`WITH RECURSIVE tree AS (... UNION ALL ...)`**', '`CROSS JOIN SELF`', '`GROUP BY LOOP`', '`TRIGGER`'], ans: 0, exp: 'Always include a depth limit or `CYCLE` clause in production!' },
          { q: 'In PostgreSQL 12+, how does the planner execute a non-recursive CTE referenced once cleanly (`WITH c AS (SELECT * FROM big) SELECT * FROM c WHERE id = 5`)?', opts: ['Copies entire 10M-row table first', '**Inlines** the CTE automatically pushing `id = 5` down to an index seek (`NOT MATERIALIZED` default)!', 'Skips `WHERE`', 'Throws error'], ans: 1, exp: 'Use `AS MATERIALIZED` explicitly if you specifically want evaluation once.' },
          { q: 'How do you find the single most recent order per user in PostgreSQL WITHOUT writing a `ROW_NUMBER()` subquery?', opts: ['`UNIQUE(user_id)`', 'Postgres-exclusive **`SELECT DISTINCT ON (user_id) user_id, id, total FROM orders ORDER BY user_id, created_at DESC`**!', '`GROUP BY user_id`', '`FIRST(orders)`'], ans: 1, exp: '`DISTINCT ON (col)` is one of PostgreSQL’s best ergonomic gems!' }
        ]
      },
      {
        id: 'pg-lateral-distinct-on',
        title: 'Postgres Superpowers: `DISTINCT ON` & `LEFT JOIN LATERAL` Top-N Per Group',
        chapterTitle: 'Chapter 2: PostgreSQL Analytics',
        difficulty: 'Advanced',
        estimatedMinutes: 18,
        subtopics: ['DISTINCT ON (user_id) keeping first row per group', 'Matching leftmost ORDER BY rule for DISTINCT ON', 'LEFT JOIN LATERAL correlated top-3 per parent', 'Composite index synergy (`(user_id, created_at DESC)`)'],
        shortSummary: 'Solve "latest 1 or top-3 orders per customer" elegantly in PostgreSQL using **`DISTINCT ON`** and **`LEFT JOIN LATERAL`** backed by composite indexes.',
        whyImportant: 'Standard `ROW_NUMBER() OVER (PARTITION BY user_id ...)` often scans ALL orders across all users before filtering `rn <= 3`, whereas `LATERAL` + `LIMIT 3` executes fast index seeks per active user!',
        realWorldUse: 'User activity feeds showing latest 3 posts per followed creator, and latest login per account.',
        explanation: ['`SELECT DISTINCT ON (user_id) ... ORDER BY user_id, created_at DESC` picks strictly the first row for each `user_id` cleanly—remember the first columns of `ORDER BY` MUST match `DISTINCT ON (...)`!', 'For "top **K** items per parent" (`K > 1`), **`LEFT JOIN LATERAL (SELECT ... FROM orders o WHERE o.user_id = u.id ORDER BY o.created_at DESC LIMIT 3) latest ON true`** executes an index seek per customer (`u`) cleanly without reading all old orders!'],
        howItWorks: '`LATERAL` allows subqueries inside `FROM` to reference columns from preceding `FROM` tables (`u.id`) cleanly—pairing seamlessly with `LIMIT K`.',
        syntax: 'SELECT u.name, x.total FROM users u LEFT JOIN LATERAL (SELECT total FROM orders o WHERE o.user_id = u.id ORDER BY total DESC LIMIT 2) x ON true;',
        keyRules: ['Always start `ORDER BY` with the exact column(s) listed in `DISTINCT ON (...)`', 'Use `LEFT JOIN LATERAL (... LIMIT K) alias ON true` (not `INNER JOIN LATERAL`) so parents with 0 matches still stay!', 'Back `LATERAL` subqueries with `(user_id, sort_col DESC)` composite indexes'],
        commonMistakes: ['Putting `DISTINCT ON (user_id)` with `ORDER BY total DESC` directly (fails: leftmost `ORDER BY` MUST start with `user_id`!)', 'Using `CROSS JOIN LATERAL` and accidentally dropping users who have 0 orders'],
        terminology: [
          { term: 'DISTINCT ON', definition: 'PostgreSQL extension returning the first row of each distinct group according to the `ORDER BY` sort order.' },
          { term: 'JOIN LATERAL', definition: 'Correlated `FROM`-clause subquery referencing prior joined tables, ideal for index-backed Top-K per parent.' }
        ],
        code: `SELECT u.name, o.total\nFROM orders o\nINNER JOIN users u ON u.id = o.user_id\nWHERE o.status = 'paid'\nORDER BY o.total DESC\nLIMIT 2;`,
        expectedOutput: 'SELECT returned 2 row(s).',
        lineByLine: [
          { line: 'WHERE o.status = \'paid\' ORDER BY o.total DESC LIMIT 2;', explanation: 'Ranks top-K revenue rows joined cleanly back onto `users` (`LEFT JOIN LATERAL` scales this per-group in Postgres!).' }
        ],
        exercise: {
          title: 'Top Paid Orders Per Customer Prep',
          question: 'Query `u.name` and `SUM(o.total) AS rev` across `users u` and `orders o` (`o.user_id = u.id`) where `o.status = \'paid\'`, grouped by `u.name`, ordered by `rev DESC`.',
          requirements: ['Pre-filter `paid` orders cleanly before summarizing per customer'],
          starterCode: `-- Query u.name, SUM(o.total) AS rev for paid orders ordered by rev DESC\n`,
          hint: 'Use `SELECT u.name, SUM(o.total) AS rev FROM users u JOIN orders o ON o.user_id = u.id WHERE o.status = \'paid\' GROUP BY u.name ORDER BY rev DESC;`',
          testCases: [{ input: '', expectedOutput: 'SELECT returned 2 row(s).' }],
          solutionCode: `SELECT u.name, SUM(o.total) AS rev FROM users u JOIN orders o ON o.user_id = u.id WHERE o.status = 'paid' GROUP BY u.name ORDER BY rev DESC;`,
          solutionExplanation: 'Computes clean settled customer rankings.'
        },
        mcqs: [
          { q: 'Syntax rule enforced whenever writing `SELECT DISTINCT ON (user_id) ...` in PostgreSQL?', opts: ['Requires `GROUP BY`', 'The leftmost column(s) of `ORDER BY` MUST start with `user_id` (e.g., `ORDER BY user_id, created_at DESC`)!', 'Limits query to 10 rows', 'Forbids joins'], ans: 1, exp: 'Wrap in an outer query `ORDER BY created_at DESC` if you want global chronological ordering afterward!' },
          { q: 'Why does `LEFT JOIN LATERAL (... WHERE o.user_id = u.id ORDER BY o.total DESC LIMIT 3) ON true` beat `ROW_NUMBER()` over 50M orders when showing 20 users?', opts: ['Skips indexes', 'Executes 20 targeted index lookups touching **at most ~60 order rows** instead of scanning & sorting 50M orders!', 'Deletes duplicate rows', 'Runs in browser'], ans: 1, exp: 'Massive speedup when outer rows are paginated or small (`LIMIT 20`)!' },
          { q: 'Why pick **`LEFT JOIN LATERAL ... ON true`** instead of `CROSS JOIN LATERAL` for top-3 recent posts per user?', opts: ['`CROSS JOIN LATERAL` silently **drops** users who have 0 posts; `LEFT JOIN LATERAL ... ON true` preserves them cleanly!', 'Faster sorts', 'Fixes UTF-8', 'Only syntax valid'], ans: 0, exp: 'Just like `LEFT JOIN`, `ON true` preserves unmatched outer rows.' },
          { q: 'Index unlocking fast execution for `SELECT * FROM orders WHERE user_id = u.id ORDER BY created_at DESC LIMIT 3` inside `LATERAL`?', opts: ['`INDEX(created_at)` only', '**Composite `INDEX(user_id, created_at DESC)`**!', '`GIN(user_id)`', '`HASH(total)`'], ans: 1, exp: 'Seeks `user_id` directly to the latest 3 pre-sorted index leaves in <0.1ms!' },
          { q: 'Can you use `DISTINCT ON` inside MySQL or SQLite natively?', opts: ['Yes everywhere', '**No!** `DISTINCT ON` is a PostgreSQL-specific SQL extension (use `ROW_NUMBER() = 1` elsewhere)!', 'Only in SQLite', 'Only in Oracle'], ans: 1, exp: 'Great dialect distinction to remember.' }
        ]
      },
      {
        id: 'pg-set-ops-aggregates',
        title: 'Array Aggregations (`array_agg`, `string_agg`), Unnest & Materialized Views',
        chapterTitle: 'Chapter 2: PostgreSQL Analytics',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['string_agg(col, \', \' ORDER BY col)', 'array_agg() & json_agg()', 'UNNEST() exploding arrays into rows cleanly', 'REFRESH MATERIALIZED VIEW CONCURRENTLY'],
        shortSummary: 'Roll up grouped tags and child items into strings, arrays, or JSON right inside SQL (`string_agg`, `json_agg`), explode arrays with `UNNEST()`, and cache dashboards cleanly with Materialized Views.',
        whyImportant: 'Returning an article alongside its tags in ONE query (`array_agg(t.name)`) or bulk-inserting 1,000 rows via `UNNEST($1::int[], $2::text[])` eliminates messy N+1 queries and huge multi-parameter limits!',
        realWorldUse: 'Bulk batch upserts with `UNNEST`, JSON API responses straight from Postgres (`jsonb_agg`), and cached BI dashboards.',
        explanation: ['Postgres `string_agg(name, \', \' ORDER BY name)` cleanly supports inline `ORDER BY` without needing MySQL `group_concat_max_len` hacks, while `jsonb_agg` builds nested JSON arrays right inside SQL.', 'For high-throughput batch inserts in Node `pg` / Python `psycopg`, passing 2 column arrays into **`INSERT INTO items (id, name) SELECT * FROM UNNEST($1::int[], $2::text[])`** sends thousands of rows safely in ONE tiny parameterized query avoiding Postgres’s 65,535 parameter limit!'],
        howItWorks: '`UNNEST` converts synchronized arrays lazily into row tuples cleanly; `MATERIALIZED VIEW` stores precomputed physical heap pages indexable just like tables.',
        syntax: '-- Bulk array insert: INSERT INTO tags SELECT * FROM UNNEST($1::int[], $2::text[]);\n-- MV refresh: REFRESH MATERIALIZED VIEW CONCURRENTLY mv_stats;',
        keyRules: ['Use **`UNNEST($1::type[])`** cleanly for bulk inserts avoiding Postgres’s `65535` bind parameter limit', 'Always add a **`UNIQUE INDEX`** onto Materialized Views before running `REFRESH MATERIALIZED VIEW CONCURRENTLY`', 'Put `ORDER BY` inside `string_agg(tag, \',\' ORDER BY tag)` for deterministic string outputs'],
        commonMistakes: ['Passing 20,000 rows × 5 columns (`100,000` `$1..$100000` parameters) hitting Postgres’s `65,535` protocol limit (`UNNEST` uses just 5 parameters!)', 'Running blocking `REFRESH MATERIALIZED VIEW` (without `CONCURRENTLY`) freezing dashboard readers'],
        terminology: [
          { term: 'UNNEST()', definition: 'Set-returning PostgreSQL function transforming an array (or multiple parallel arrays) into relational rows.' },
          { term: 'CONCURRENTLY Refresh', definition: 'Postgres Materialized View refresh computing diffs without blocking concurrent `SELECT` dashboard readers.' }
        ],
        code: `CREATE TABLE pg_tags (id INT, course_id INT, tag TEXT);\nINSERT INTO pg_tags VALUES (1, 10, 'sql'), (2, 10, 'postgres'), (3, 11, 'redis');\nSELECT course_id, COUNT(tag) AS tag_count FROM pg_tags GROUP BY course_id ORDER BY tag_count DESC;`,
        expectedOutput: 'CREATE TABLE pg_tags (id, course_id, tag)\nINSERT INTO pg_tags: 3 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'GROUP BY course_id ORDER BY tag_count DESC;', explanation: 'Groups tag rows cleanly per course ID descending.' }
        ],
        exercise: {
          title: 'Course Tag Rollup Counts',
          question: 'Create `module_tags` (`id INT`, `track TEXT`, `tag TEXT`), insert `(1, \'pg\', \'mvcc\')`, `(2, \'pg\', \'rls\')`, `(3, \'pg\', \'gin\')`, `(4, \'sql\', \'joins\')`, and group counts by `track` descending.',
          requirements: ['Group tag entries cleanly per track sorted descending'],
          starterCode: `-- Create module_tags, insert 4 rows, group COUNT(tag) by track DESC\n`,
          hint: 'Use `SELECT track, COUNT(tag) AS cnt FROM module_tags GROUP BY track ORDER BY cnt DESC;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE module_tags (id, track, tag)\nINSERT INTO module_tags: 4 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE module_tags (id INT, track TEXT, tag TEXT);\nINSERT INTO module_tags VALUES (1, 'pg', 'mvcc'), (2, 'pg', 'rls'), (3, 'pg', 'gin'), (4, 'sql', 'joins');\nSELECT track, COUNT(tag) AS cnt FROM module_tags GROUP BY track ORDER BY cnt DESC;`,
          solutionExplanation: 'Prepares normalized grouped tag rollups cleanly.'
        },
        mcqs: [
          { q: 'PostgreSQL trick letting a single parameterized `INSERT` load 50,000 rows without exceeding the 65,535 bind-parameter protocol limit?', opts: ['Disable parameters', 'Pass column arrays into **`SELECT * FROM UNNEST($1::int[], $2::text[])`** (just 2 parameters total)!', 'Convert to CSV string', 'Disable WAL'], ans: 1, exp: '`UNNEST` also keeps SQL query plans reusable across variable batch sizes!' },
          { q: 'Prerequisite required by PostgreSQL before `REFRESH MATERIALIZED VIEW CONCURRENTLY mv_kpi` succeeds?', opts: ['Table must have zero rows', 'The Materialized View MUST have at least one **`UNIQUE` index** covering its rows!', 'Superuser only', 'Disable MVCC'], ans: 1, exp: 'Postgres needs a unique key to compute row-level diffs cleanly.' },
          { q: 'How do you concatenate grouped strings in sorted order in PostgreSQL without truncation?', opts: ['`GROUP_CONCAT`', '**`string_agg(tag, \', \' ORDER BY tag)`**!', '`LISTAGG`', '`STRING_JOIN`'], ans: 1, exp: 'Unlike MySQL `GROUP_CONCAT`, Postgres has no 1 KB hidden truncation default!' },
          { q: 'Gotcha when using `array_agg(c.tag)` after a **`LEFT JOIN`** on a parent with 0 tags?', opts: ['Returns empty array `[]`', 'Returns **`{NULL}`** (a 1-element array containing `NULL`) unless guarded with **`FILTER (WHERE c.tag IS NOT NULL)`**!', 'Throws exception', 'Deletes parent'], ans: 1, exp: 'Pair `COALESCE(array_agg(t) FILTER (WHERE t IS NOT NULL), \'{}\')` cleanly!' },
          { q: 'Difference between `json_agg` and `jsonb_agg`?', opts: ['`jsonb_agg` builds binary JSONB usable directly with `@>` / `-` manipulation cleanly; `json_agg` returns plain text JSON.', 'Identical types', '`json_agg` sorts keys automatically', '`jsonb_agg` forbids booleans'], ans: 0, exp: 'Prefer `jsonb_agg` / `jsonb_build_object` cleanly.' }
        ]
      }
    ]
  },
  {
    id: 'pg-m3-indexing-security',
    title: 'Module 3: Partial/Covering Indexes, Constraints & Row-Level Security (RLS)',
    description: 'Master Partial & INCLUDE indexes, lock-free CONCURRENTLY builds, EXPLAIN (ANALYZE, BUFFERS), CHECK/TIMESTAMPTZ, and Supabase-ready RLS policies.',
    topics: [
      {
        id: 'pg-partial-indexes',
        title: 'Partial Indexes, Covering (`INCLUDE`) Indexes & `EXPLAIN (ANALYZE, BUFFERS)`',
        chapterTitle: 'Chapter 3: Indexing & Performance',
        difficulty: 'Intermediate',
        estimatedMinutes: 19,
        subtopics: ['Partial Indexes (`WHERE deleted_at IS NULL`)', 'Covering Indexes (`INCLUDE (col1, col2)`) Index-Only Scans', 'CREATE INDEX CONCURRENTLY avoiding production write locks!', 'EXPLAIN (ANALYZE, BUFFERS) vs write rollback caution'],
        shortSummary: 'Shrink Postgres index size by 90% with **Partial Indexes**, unlock Index-Only Scans with **`INCLUDE`**, and create live production indexes lock-free via **`CONCURRENTLY`**.',
        whyImportant: 'Standard `CREATE INDEX` locks out ALL writes (`INSERT`/`UPDATE`/`DELETE`) on busy production tables until complete—taking your app offline unless **`CONCURRENTLY`** is specified!',
        realWorldUse: 'Zero-downtime SaaS migrations, sparse active-queue indexing (`WHERE status = \'queued\'`), and Supabase tuning.',
        explanation: ['If 98% of orders are `"completed"` and queries constantly poll `"pending"` jobs, **`CREATE INDEX CONCURRENTLY idx_pending ON orders(id) WHERE status = \'pending\'`** keeps the index tiny and instant!', 'Add **`INCLUDE (total, user_id)`** to allow Index-Only Scans (make sure Autovacuum keeps the table **Visibility Map** clean!). And NEVER run `EXPLAIN ANALYZE` on an `UPDATE`/`DELETE` without wrapping inside `BEGIN; EXPLAIN ANALYZE ...; ROLLBACK;`—because `ANALYZE` actually executes the write!'],
        howItWorks: '`CONCURRENTLY` makes two MVCC passes without taking a `SHARE` write-blocking lock; `BUFFERS` counts exact shared cache hits (`Buffers: shared hit=... read=...`).',
        syntax: 'CREATE INDEX CONCURRENTLY idx_tasks_pending ON tasks (created_at) INCLUDE (title) WHERE state = \'pending\';',
        keyRules: ['ALWAYS use **`CREATE INDEX CONCURRENTLY`** (and `DROP INDEX CONCURRENTLY`) on live production tables', 'Wrap write-statement `EXPLAIN ANALYZE` runs strictly inside `BEGIN; ...; ROLLBACK;`', 'Remember Postgres requires `WHERE` queries to repeat the exact Partial Index condition (`state = \'pending\'`) to match it'],
        commonMistakes: ['Running plain `CREATE INDEX` inside peak production hours locking writes on a 20M-row table', 'Running bare `EXPLAIN ANALYZE DELETE FROM ...` thinking it is a dry-run (actually deletes the rows!)'],
        terminology: [
          { term: 'CONCURRENTLY Index Build', definition: 'Non-blocking Postgres index creation allowing live writes during construction (must execute outside a `BEGIN` transaction block).' },
          { term: 'Visibility Map', definition: 'Per-page bitmap maintained by Autovacuum allowing Postgres Index-Only Scans to skip checking heap pages for dead tuples.' }
        ],
        code: `CREATE TABLE tasks (id INT PRIMARY KEY, state TEXT, title TEXT);\nINSERT INTO tasks VALUES (1, 'pending', 'Index audit'), (2, 'done', 'Initial seed');\nSELECT id, title FROM tasks WHERE state = 'pending';`,
        expectedOutput: 'CREATE TABLE tasks (id, state, title)\nINSERT INTO tasks: 2 row(s) added.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'WHERE state = \'pending\';', explanation: 'Exact predicate matching a sparse Partial Index `WHERE state = \'pending\'`.' }
        ],
        exercise: {
          title: 'Sparse Active Queue Filter',
          question: 'Create `pg_jobs` (`id INT`, `status TEXT`, `payload TEXT`), insert `(1, \'queued\', \'mail\')`, `(2, \'done\', \'pdf\')`, `(3, \'queued\', \'sync\')`, and select `queued` rows cleanly.',
          requirements: ['Filter active queue rows matching partial-index predicate `status = \'queued\'`'],
          starterCode: `-- Create pg_jobs, seed 3 jobs, select status = 'queued'\n`,
          hint: 'Use `WHERE status = \'queued\';` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE pg_jobs (id, status, payload)\nINSERT INTO pg_jobs: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE pg_jobs (id INT, status TEXT, payload TEXT);\nINSERT INTO pg_jobs VALUES (1, 'queued', 'mail'), (2, 'done', 'pdf'), (3, 'queued', 'sync');\nSELECT id, payload FROM pg_jobs WHERE status = 'queued';`,
          solutionExplanation: 'Demonstrates high-selectivity active queue queries boosted by Postgres Partial Indexes.'
        },
        mcqs: [
          { q: 'Why pass **`CONCURRENTLY`** whenever creating an index on a busy live production PostgreSQL table?', opts: ['Compresses disk 50%', 'Builds the index **without holding a write-blocking lock** against concurrent `INSERT`/`UPDATE`/`DELETE` traffic!', 'Runs inside `BEGIN`', 'Deletes `NULL` rows'], ans: 1, exp: 'Remember: `CONCURRENTLY` must run outside a `BEGIN ... COMMIT` block (set `disableTransactions` in Prisma/Flyway/Knex if needed!).' },
          { q: 'If 99% of orders are archived (`\'done\'`) and your worker queries `WHERE status = \'pending\'`, what index keeps RAM tiny and blazing fast?', opts: ['**Partial index**: `CREATE INDEX ... ON orders(id) WHERE status = \'pending\'`', 'Hash index every column', 'Duplicate table manually', 'Drop primary key'], ans: 0, exp: 'Only `pending` rows occupy B-Tree index pages!' },
          { q: 'Critical safety warning before running `EXPLAIN ANALYZE` on an `UPDATE` or `DELETE` query?', opts: ['Returns 0 output', '`EXPLAIN ANALYZE` **ACTUALLY EXECUTES the write query** — wrap it inside `BEGIN; EXPLAIN ANALYZE ...; ROLLBACK;`!', 'Is read-only estimate', 'Turns off constraints'], ans: 1, exp: 'Never run bare `EXPLAIN ANALYZE DELETE` on production data!' },
          { q: 'How do you attach non-searchable payload columns (`email, plan`) onto a `user_id` B-Tree for **Index-Only Scans** without bloating sort keys?', opts: ['**`CREATE INDEX ... ON users (id) INCLUDE (email, plan)`**!', '`FULLTEXT`', '`GIN`', '`UNIQUE` everything'], ans: 0, exp: 'Postgres 11+ `INCLUDE` stores covering columns strictly in leaf pages.' },
          { q: 'What happens if a failed `CREATE INDEX CONCURRENTLY` aborts mid-run leaving an **`INVALID`** index behind?', opts: ['Auto fixes on next write', 'Inspect `pg_index.indisvalid`, run `DROP INDEX CONCURRENTLY` on the broken invalid index, then recreate!', 'Deletes table', 'Blocks all `SELECT`'], ans: 1, exp: 'Invalid indexes still slow writes without serving reads—clean them up!' }
        ]
      },
      {
        id: 'pg-constraints-rls',
        title: '`CHECK` Constraints, Exclusion Constraints & Row-Level Security (`RLS`)',
        chapterTitle: 'Chapter 3: Indexing & Performance',
        difficulty: 'Intermediate',
        estimatedMinutes: 19,
        subtopics: ['CHECK invariants at the DB boundary', 'Row-Level Security (`ENABLE ROW LEVEL SECURITY` & `CREATE POLICY`)', 'Supabase / JWT `auth.uid() = user_id` multi-tenancy', 'Bypassing RLS risk with table owners & `(SELECT auth.uid())` tuning'],
        shortSummary: 'Enforce strict business invariants via `CHECK` constraints and isolate multi-tenant SaaS user rows directly inside the database engine via **Row-Level Security (`RLS`)**.',
        whyImportant: 'RLS empowers Postgres/Supabase APIs to authenticate JWT tokens at the database edge—AND knowing `(SELECT auth.uid())` initPlan caching avoids 100x RLS policy slowdowns!',
        realWorldUse: 'Supabase multi-tenant tables, HIPAA/SOC2 strict tenant isolation, and double-booking prevention.',
        explanation: ['Enabling **`ALTER TABLE notes ENABLE ROW LEVEL SECURITY;`** denies ALL non-owner reads/writes by default until explicit policies (`CREATE POLICY owner_read ON notes FOR SELECT USING (auth.uid() = user_id);`) permit access.', 'Critical RLS tuning tip: wrapping `(SELECT auth.uid()) = user_id` lets PostgreSQL cache the function once per query (`InitPlan`) instead of re-evaluating per scanned row—and ALWAYS add a B-Tree index on `user_id`!'],
        howItWorks: 'Postgres appends active `CREATE POLICY` expressions cleanly onto every query’s `WHERE` (`USING`) and write-check (`WITH CHECK`) plan automatically.',
        syntax: 'ALTER TABLE notes ENABLE ROW LEVEL SECURITY;\nCREATE POLICY own_notes ON notes USING ((SELECT auth.uid()) = user_id);',
        keyRules: ['Add `WITH CHECK (...)` on `INSERT`/`UPDATE` RLS policies so users cannot insert rows owned by someone else’s `user_id`!', 'Always index RLS filter columns (`user_id`, `org_id`) and wrap helper functions in `(SELECT auth.uid())` for speed', 'Never connect web user API traffic as the table owner or a `BYPASSRLS` role (`postgres`) when relying on RLS!'],
        commonMistakes: ['Turning on `ENABLE ROW LEVEL SECURITY` and forgetting to create ANY policy (blocks ALL app reads silently!)', 'Writing `USING (auth.uid() = user_id)` without an index on `user_id` or `WITH CHECK` on writes'],
        terminology: [
          { term: 'RLS (Row-Level Security)', definition: 'Per-row security policies enforced inside PostgreSQL filtering/validating visible and writable rows per session role/JWT.' },
          { term: 'WITH CHECK Clause', definition: 'RLS policy check evaluated against newly inserted/updated row values (`INSERT`/`UPDATE`), preventing horizontal privilege spoofing.' }
        ],
        code: `CREATE TABLE wallets (id INT PRIMARY KEY, user_id INT, balance INT);\nINSERT INTO wallets VALUES (1, 10, 100), (2, 20, 400);\nSELECT id, balance FROM wallets WHERE user_id = 10 AND balance >= 0;`,
        expectedOutput: 'CREATE TABLE wallets (id, user_id, balance)\nINSERT INTO wallets: 2 row(s) added.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'WHERE user_id = 10 AND balance >= 0;', explanation: 'Models combined RLS tenant isolation (`user_id = 10`) and `CHECK (balance >= 0)` domain guard.' }
        ],
        exercise: {
          title: 'Multi-Tenant Isolated Notes Filter',
          question: 'Create `tenant_notes` (`id INT`, `owner_id INT`, `body TEXT`), insert `(1, 42, \'Private A\')`, `(2, 99, \'Other User\')`, `(3, 42, \'Private B\')`, and query rows visible strictly to `owner_id = 42`.',
          requirements: ['Isolate tenant rows strictly via `owner_id = 42`'],
          starterCode: `-- Create tenant_notes, seed 3 notes across owners 42 & 99, query owner_id = 42\n`,
          hint: 'Use `WHERE owner_id = 42;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE tenant_notes (id, owner_id, body)\nINSERT INTO tenant_notes: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE tenant_notes (id INT, owner_id INT, body TEXT);\nINSERT INTO tenant_notes VALUES (1, 42, 'Private A'), (2, 99, 'Other User'), (3, 42, 'Private B');\nSELECT id, body FROM tenant_notes WHERE owner_id = 42;`,
          solutionExplanation: 'Mirrors exact per-row RLS predicate isolation inside queries.'
        },
        mcqs: [
          { q: 'How does PostgreSQL **Row-Level Security (`RLS`)** secure multi-tenant Supabase/SaaS tables?', opts: ['Hides table names only', 'Automatically attaches per-row `USING` / `WITH CHECK` policies inside Postgres (e.g., matching `auth.uid() = user_id`)!', 'Encrypts column types', 'Blocks SQL completely'], ans: 1, exp: 'Protects even direct client REST/PostgREST access safely!' },
          { q: 'What guarantees negative wallet balances NEVER insert even if a buggy JS API skips validation?', opts: ['JS TypeScript interface', '**`CHECK (balance >= 0)`** table constraint!', 'README note', 'Optional B-Tree index'], ans: 1, exp: 'Enforced atomically by Postgres at write time.' },
          { q: 'Why add **`WITH CHECK (auth.uid() = user_id)`** on an RLS `INSERT`/`UPDATE` policy alongside `USING`?', opts: ['Prevents a malicious client from `INSERT`ing a row forged with someone else’s `user_id`!', 'Doubles query speed', 'Needed for `DELETE` only', 'Enables `TIMESTAMPTZ`'], ans: 0, exp: '`USING` governs existing rows; `WITH CHECK` validates incoming new/modified rows!' },
          { q: 'Why wrap `(SELECT auth.uid()) = user_id` inside Supabase/Postgres RLS policies?', opts: ['Forces `InitPlan` once-per-query caching instead of invoking `auth.uid()` row-by-row across huge tables!', 'Bypasses RLS', 'Fixes NULLs', 'Converts UUID to TEXT'], ans: 0, exp: 'Dramatically cuts CPU cost on filtered scans!' },
          { q: 'Silent trap if a backend connects as the table owner or `postgres` superuser while testing RLS?', opts: ['Table owners and `BYPASSRLS` superusers **bypass RLS completely** (unless `FORCE ROW LEVEL SECURITY` is set and low-privilege roles are tested)!', 'Runs 2x slower', 'Drops policies', 'Throws syntax error'], ans: 0, exp: 'Always test RLS explicitly using `SET LOCAL ROLE authenticated;`!' }
        ]
      },
      {
        id: 'pg-procedures-triggers-listen',
        title: 'PL/pgSQL Functions, Triggers, Extensions & LISTEN/NOTIFY',
        chapterTitle: 'Chapter 3: Indexing & Performance',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['Minimal `updated_at` PL/pgSQL trigger', 'Extensions (`pgcrypto`, `pg_trgm`, `pgvector`)', 'LISTEN / NOTIFY lightweight real-time pub/sub', 'SECURITY DEFINER vs SECURITY INVOKER caveats'],
        shortSummary: 'Automate `updated_at` timestamps with lightweight triggers, leverage Postgres’s rich Extension ecosystem (`pgvector`, `pgcrypto`), and secure `SECURITY DEFINER` functions against search-path hijacking.',
        whyImportant: 'PostgreSQL Extensions like **`pgvector`** turn Postgres directly into an AI vector + relational store, while forgetting `SET search_path = \'\'` on `SECURITY DEFINER` functions is a known privilege escalation hole!',
        realWorldUse: 'Auto-updating timestamps, AI similarity search (`pgvector`), and real-time event notifications (`NOTIFY`).',
        explanation: ['Postgres `CREATE EXTENSION` loads battle-tested capabilities straight into your schema (`pgvector` for AI embeddings, `pg_trgm` for fuzzy search, `pg_stat_statements` for query monitoring).', 'When writing a `SECURITY DEFINER` function (running with creator permissions), ALWAYS pin `SET search_path = \'\'` and schema-qualify tables (`public.users`) to close search-path injection exploits!'],
        howItWorks: 'Trigger functions (`RETURNS TRIGGER`) inspect/mutate `NEW` before row storage; `NOTIFY channel, payload` dispatches async events only AFTER transaction `COMMIT` succeeds cleanly!',
        syntax: 'CREATE FUNCTION set_updated_at() RETURNS TRIGGER AS $$ BEGIN NEW.updated_at = NOW(); RETURN NEW; END; $$ LANGUAGE plpgsql;',
        keyRules: ['Always add **`SET search_path = \'\'`** on any `SECURITY DEFINER` Postgres function', 'Remember **`NOTIFY` only fires upon successful `COMMIT`** — rolled-back writes never emit phantom alerts!', 'Keep triggers small (`updated_at`, audit append) rather than hiding business logic or slow network calls'],
        commonMistakes: ['Writing `SECURITY DEFINER` helpers without pinning `search_path` (CVE-class privilege escalation!)', 'Expecting `NOTIFY` to persist events reliably while subscribers are offline (unlike transactional outbox / queues!)'],
        terminology: [
          { term: 'SECURITY DEFINER', definition: 'Postgres function flag executing with the creator’s privileges instead of the caller’s (`SECURITY INVOKER`).' },
          { term: 'pgvector', definition: 'Official PostgreSQL extension adding vector columns and HNSW/IVFFlat cosine/L2 similarity indexes.' }
        ],
        code: `CREATE TABLE pg_ext (id INT, ext TEXT, purpose TEXT);\nINSERT INTO pg_ext VALUES (1, 'pgvector', 'AI embeddings'), (2, 'pg_trgm', 'Fuzzy ILIKE');\nSELECT * FROM pg_ext ORDER BY id ASC;`,
        expectedOutput: 'CREATE TABLE pg_ext (id, ext, purpose)\nINSERT INTO pg_ext: 2 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'INSERT INTO pg_ext VALUES ...;', explanation: 'Documents flagship PostgreSQL extensions installed via `CREATE EXTENSION`.' }
        ],
        exercise: {
          title: 'Security & Extension Catalog Audit',
          question: 'Create `fn_audit` (`id INT`, `fn TEXT`, `safe_path INT`), insert `(1, \'grant_badge\', 1)`, `(2, \'legacy_helper\', 0)`, and query safe functions (`safe_path = 1`).',
          requirements: ['Verify `search_path`-pinned helper records cleanly'],
          starterCode: `-- Create fn_audit, insert 2 functions, select safe_path = 1\n`,
          hint: 'Use `WHERE safe_path = 1;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE fn_audit (id, fn, safe_path)\nINSERT INTO fn_audit: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE fn_audit (id INT, fn TEXT, safe_path INT);\nINSERT INTO fn_audit VALUES (1, 'grant_badge', 1), (2, 'legacy_helper', 0);\nSELECT id, fn FROM fn_audit WHERE safe_path = 1;`,
          solutionExplanation: 'Highlights safe function hardening practices.'
        },
        mcqs: [
          { q: 'Critical security rule whenever creating a Postgres **`SECURITY DEFINER`** function?', opts: ['Use `VARCHAR` only', 'Always set **`SET search_path = \'\'`** (or `pg_catalog, pg_temp`) and qualify table schemas (`public.users`)!', 'Disable RLS', 'Add `LIMIT 1`'], ans: 1, exp: 'Prevents callers shadowing tables/operators in a malicious search path.' },
          { q: 'Awesome transactional guarantee of PostgreSQL **`NOTIFY`** compared to firing Redis `PUBLISH` mid-transaction?', opts: ['Persists 30 days', '`NOTIFY` dispatches ONLY if and when the surrounding **`COMMIT` succeeds** (never emitting alerts for rolled-back writes)!', 'Runs on GPU', 'Automatically retries offline clients'], ans: 1, exp: 'Note: `NOTIFY` still drops if zero listeners are connected—pair with an outbox table for guaranteed delivery!' },
          { q: 'Popular PostgreSQL extension adding `vector(1536)` columns and HNSW nearest-neighbor AI embedding search?', opts: ['`postgis`', '**`pgvector`**!', '`pg_stat`', '`pg_cron`'], ans: 1, exp: 'Lets AI RAG apps run vector similarity joined directly with SQL `WHERE` / RLS!' },
          { q: 'Wait: unlike MySQL `ON UPDATE CURRENT_TIMESTAMP`, how do you auto-update `updated_at` in PostgreSQL?', opts: ['Add `ON UPDATE NOW()` directly in DDL (unsupported in PG!)', 'Attach a tiny lightweight `BEFORE UPDATE` trigger setting `NEW.updated_at = NOW();` (or update explicitly in app/ORM)!', 'Use `TIMESTAMPTZ AUTO`', 'Use `VIEW`'], ans: 1, exp: 'Classic Postgres vs MySQL difference!' },
          { q: 'Which built-in extension tracks exact aggregate execution counts, mean ms, and cache hits across all Postgres SQL queries?', opts: ['`pg_trgm`', '**`pg_stat_statements`**!', '`pgcrypto`', '`citext`'], ans: 1, exp: 'First extension to inspect when finding the top 5 slowest production queries!' }
        ]
      }
    ]
  },
  {
    id: 'pg-m4-ops-scale',
    title: 'Module 4: Concurrency (`SKIP LOCKED`), Autovacuum, Tuning & Backups',
    description: 'Build Postgres background queues with SKIP LOCKED, tune Autovacuum, prevent Transaction ID wraparound, and run pg_dump/PITR safely.',
    topics: [
      {
        id: 'pg-tx-vac',
        title: 'Transactions, `FOR UPDATE SKIP LOCKED`, Autovacuum & `pg_dump`',
        chapterTitle: 'Chapter 4: Operations & Concurrency',
        difficulty: 'Intermediate',
        estimatedMinutes: 19,
        subtopics: ['FOR UPDATE SKIP LOCKED zero-Redis job queues', 'Dead tuples & Autovacuum reclamation', 'Idle-in-transaction connection danger (`idle_in_transaction_session_timeout`)', 'pg_dump -Fc compressed snapshots & pg_restore'],
        shortSummary: 'Implement lock-free multi-worker Postgres job queues with `FOR UPDATE SKIP LOCKED`, understand why **Autovacuum** is critical to MVCC health, and back up safely via `pg_dump -Fc`.',
        whyImportant: 'An idle unclosed `BEGIN` (`idle in transaction`) prevents Autovacuum from reclaiming dead row versions across the entire DB—bloating tables and eventually triggering Transaction ID wraparound shutdown!',
        realWorldUse: 'PgBoss/Graphile Worker background queues, production SRE tuning, and automated `pg_dump` DR pipelines.',
        explanation: ['`SELECT id, payload FROM jobs WHERE status = \'queued\' ORDER BY id LIMIT 1 FOR UPDATE SKIP LOCKED` lets 50 worker processes safely claim distinct jobs in parallel with zero blocking!', 'Always configure **`idle_in_transaction_session_timeout`** (e.g., `30s`) so buggy app workers crashing mid-`BEGIN` never block Autovacuum forever.'],
        howItWorks: '`SKIP LOCKED` skips tuples held by concurrent `FOR UPDATE` row locks cleanly; Autovacuum freezes old XIDs and clears dead tuple slots on heap & index pages.',
        syntax: 'SELECT id FROM jobs WHERE status = \'queued\' ORDER BY id ASC LIMIT 1 FOR UPDATE SKIP LOCKED;',
        keyRules: ['Use **`FOR UPDATE SKIP LOCKED`** for Postgres-backed worker queues without blocking peer workers', 'Set `idle_in_transaction_session_timeout` & `statement_timeout` cleanly in production', 'Never disable **Autovacuum** globally — tune per-table vacuum scale factors (`autovacuum_vacuum_scale_factor = 0.02`) on giant hot tables instead!'],
        commonMistakes: ['Disabling Autovacuum globally thinking it hurts CPU (causes massive table bloat & eventual Transaction ID Wraparound emergency lock!)', 'Using `pg_dump` plain text without checking `pg_restore` cleanly on staging'],
        terminology: [
          { term: 'Dead Tuples', definition: 'Superseded MVCC row versions marked obsolete after `UPDATE`/`DELETE`, reclaimed asynchronously by Autovacuum.' },
          { term: 'XID Wraparound', definition: 'Postgres 32-bit transaction ID limit requiring periodic Autovacuum `FREEZE` maintenance so ancient rows never look "in the future".' }
        ],
        code: `CREATE TABLE pg_jobs_q (id INT PRIMARY KEY, task TEXT, status TEXT);\nINSERT INTO pg_jobs_q VALUES (1, 'send_cert', 'queued'), (2, 'digest', 'done');\nUPDATE pg_jobs_q SET status = 'processing' WHERE id = 1;\nSELECT * FROM pg_jobs_q WHERE status = 'processing';`,
        expectedOutput: 'CREATE TABLE pg_jobs_q (id, task, status)\nINSERT INTO pg_jobs_q: 2 row(s) added.\nUPDATE pg_jobs_q: 1 row(s) updated.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'UPDATE pg_jobs_q SET status = \'processing\' WHERE id = 1;', explanation: 'Models an atomic worker claiming an unlocked queued task.' }
        ],
        exercise: {
          title: 'Worker Queue State Claim Transition',
          question: 'Create `worker_pool` (`id INT`, `job TEXT`, `state TEXT`), insert `(1, \'export_pdf\', \'queued\')`, `(2, \'send_mail\', \'queued\')`, claim job `1` (`state = \'running\'`), and query remaining `queued` tasks.',
          requirements: ['Transition claimed task cleanly without dropping peer queued tasks'],
          starterCode: `-- Create worker_pool, seed 2 queued tasks, set id=1 running, select remaining queued\n`,
          hint: 'Use `UPDATE worker_pool SET state = \'running\' WHERE id = 1; SELECT * FROM worker_pool WHERE state = \'queued\';`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE worker_pool (id, job, state)\nINSERT INTO worker_pool: 2 row(s) added.\nUPDATE worker_pool: 1 row(s) updated.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE worker_pool (id INT, job TEXT, state TEXT);\nINSERT INTO worker_pool VALUES (1, 'export_pdf', 'queued'), (2, 'send_mail', 'queued');\nUPDATE worker_pool SET state = 'running' WHERE id = 1;\nSELECT id, job FROM worker_pool WHERE state = 'queued';`,
          solutionExplanation: 'Models `SKIP LOCKED` queue claiming state cleanly.'
        },
        mcqs: [
          { q: 'What does `SELECT ... FOR UPDATE SKIP LOCKED` accomplish cleanly for multi-worker PostgreSQL queues?', opts: ['Each worker claims the next **unlocked** queued row instantaneously without stalling on rows locked by peers!', 'Deletes locked rows', 'Restarts Postgres', 'Converts table to Redis'], ans: 0, exp: 'Battle-tested SQL worker pool pattern!' },
          { q: 'What does PostgreSQL **Autovacuum** reclaim continuously in the background?', opts: ['**Dead tuple versions** left behind by MVCC `UPDATE`/`DELETE` AND freezes old XIDs preventing wraparound!', 'Old backups', 'Unused foreign keys', 'Admin passwords'], ans: 0, exp: 'Essential lifecycle companion to non-blocking MVCC reads.' },
          { q: 'Official CLI command creating compressed custom-format PostgreSQL dumps ready for parallel `pg_restore`?', opts: ['**`pg_dump -Fc`**', '`mysqldump`', '`psql --backup`', '`VACUUM INTO`'], ans: 0, exp: 'Supports multi-threaded `pg_restore -j 4` and selective table restores!' },
          { q: 'Why configure **`idle_in_transaction_session_timeout`** on production PostgreSQL servers?', opts: ['Kills leaked uncommitted client transactions that hold locks and block Autovacuum from cleaning dead tuples!', 'Doubles `shared_buffers`', 'Forces `SERIALIZABLE`', 'Deletes `pg_stat`'], ans: 0, exp: 'Prevents silent bloat emergencies caused by buggy app crashes.' },
          { q: 'When a 100M-row table has high churn (`20M` updates/day), why can default `autovacuum_vacuum_scale_factor = 0.2` run too rarely?', opts: ['20% of 100M is **20 million dead tuples** before Autovacuum triggers! Lower per-table `scale_factor` (e.g., `0.01`–`0.02`)!', 'Triggers too often', 'Disables GIN', 'Only works on `JSON`'], ans: 0, exp: 'Always tune Autovacuum thresholds down on giant hot tables.' }
        ]
      },
      {
        id: 'pg-isolation-partitioning',
        title: 'Isolation Levels (Write Skew / `SERIALIZABLE`), Logical Replication & Partitioning',
        chapterTitle: 'Chapter 4: Operations & Concurrency',
        difficulty: 'Advanced',
        estimatedMinutes: 19,
        subtopics: ['Postgres default READ COMMITTED vs REPEATABLE READ vs SERIALIZABLE', 'Preventing Write Skew (SSI Serializable Snapshot Isolation)', 'Declarative Range/List Partitioning (`PARTITION BY RANGE`)', 'Logical Replication (`PUBLICATION`/`SUBSCRIPTION`) zero-downtime upgrades'],
        shortSummary: 'Differentiate Postgres `READ COMMITTED` from MySQL `REPEATABLE READ`, eliminate subtle MVCC Write Skew via `SERIALIZABLE`, and partition or upgrade major versions with zero downtime.',
        whyImportant: 'PostgreSQL defaults to **`READ COMMITTED`** (whereas MySQL defaults to `REPEATABLE READ`)! And Postgres **`SERIALIZABLE` (SSI)** detects Write Skew cleanly *without* pessimistic full-table locks—requiring clean retry logic on serialization errors (`40001`).',
        realWorldUse: 'Zero-downtime major PostgreSQL upgrades (`14 -> 17` via Logical Replication), strict financial/scheduling invariants, and billion-row time-series logs.',
        explanation: ['Under Postgres `REPEATABLE READ` (Snapshot Isolation), two concurrent doctors reading `on_call_count = 2` and each removing *different* rows can leave 0 doctors on call (**Write Skew**)! Upgrading to **`SERIALIZABLE`** catches that conflict (`SQLSTATE 40001`), requiring app retry.', 'Declarative **`PARTITION BY RANGE (created_at)`** lets billion-row audit/event tables drop old monthly chunks cleanly with `DROP TABLE events_2025_01` in <1ms!'],
        howItWorks: 'Postgres SSI tracks SIREAD predicate locks across snapshots without blocking readers; Logical Replication decodes WAL streams logically across different major PG versions.',
        syntax: 'BEGIN ISOLATION LEVEL SERIALIZABLE;\n-- Perform invariant check + mutation; retry on SQLSTATE 40001!\nCOMMIT;',
        keyRules: ['Know Postgres defaults to **`READ COMMITTED`** — use atomic `UPDATE ... WHERE` or higher isolation for multi-step checks', 'Wrap `SERIALIZABLE` / `REPEATABLE READ` transactions inside automatic retry loops handling `SQLSTATE 40001`', 'Use **Logical Replication** cleanly for zero-downtime major Postgres version upgrades'],
        commonMistakes: ['Assuming Postgres defaults to `REPEATABLE READ` like MySQL InnoDB', 'Writing `SERIALIZABLE` transactions without catching/retrying `40001` serialization failures'],
        terminology: [
          { term: 'SSI (Serializable Snapshot Isolation)', definition: 'Postgres `SERIALIZABLE` implementation preventing Write Skew via conflict graph detection without locking reads.' },
          { term: 'Logical Replication', definition: 'WAL stream publishing row changes by table (`CREATE PUBLICATION`), enabling cross-version zero-downtime upgrades.' }
        ],
        code: `CREATE TABLE pg_shifts (id INT, doctor TEXT, on_call INT);\nINSERT INTO pg_shifts VALUES (1, 'Dr. Maya', 1), (2, 'Dr. Leo', 1);\nSELECT id, doctor FROM pg_shifts WHERE on_call = 1;`,
        expectedOutput: 'CREATE TABLE pg_shifts (id, doctor, on_call)\nINSERT INTO pg_shifts: 2 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'WHERE on_call = 1;', explanation: 'Models the classic scheduling invariant requiring at least 1 doctor on call safely via `SERIALIZABLE` / locks.' }
        ],
        exercise: {
          title: 'Monthly Partitioned Metrics Lookup',
          question: 'Create `pg_monthly_logs` (`id INT`, `month TEXT`, `ok INT`), insert `(1, \'2026-04\', 1)`, `(2, \'2026-05\', 1)`, `(3, \'2026-05\', 0)`, and query active May 2026 records (`month = \'2026-05\' AND ok = 1`).',
          requirements: ['Filter cleanly on partition key `month` and `ok`'],
          starterCode: `-- Create pg_monthly_logs, seed 3 logs, query month='2026-05' AND ok=1\n`,
          hint: 'Use `WHERE month = \'2026-05\' AND ok = 1;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE pg_monthly_logs (id, month, ok)\nINSERT INTO pg_monthly_logs: 3 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE pg_monthly_logs (id INT, month TEXT, ok INT);\nINSERT INTO pg_monthly_logs VALUES (1, '2026-04', 1), (2, '2026-05', 1), (3, '2026-05', 0);\nSELECT id, month FROM pg_monthly_logs WHERE month = '2026-05' AND ok = 1;`,
          solutionExplanation: 'Aligns predicates cleanly with declarative Postgres `PARTITION BY RANGE` pruning.'
        },
        mcqs: [
          { q: 'Default transaction isolation level in PostgreSQL out of the box?', opts: ['`READ UNCOMMITTED`', '**`READ COMMITTED`**', '`REPEATABLE READ`', '`SERIALIZABLE`'], ans: 1, exp: 'Remember: MySQL InnoDB defaults to `REPEATABLE READ`, Postgres defaults to `READ COMMITTED`!' },
          { q: 'Anomaly where Transaction A & B each read `>= 2` rows under Snapshot (`REPEATABLE READ`) and update **disjoint** rows, breaking a global count invariant?', opts: ['Dirty Read', '**Write Skew** — solved cleanly by **`SERIALIZABLE`** (or locking parent)!', 'Lost Index', 'Deadlock only'], ans: 1, exp: 'Postgres SSI detects Write Skew cleanly.' },
          { q: 'Which SQLSTATE must application helpers automatically retry when using `ISOLATION LEVEL SERIALIZABLE`?', opts: ['`23505` (unique violation)', '**`40001` (`serialization_failure`)**!', '`42P01` (undefined table)', '`22P02`'], ans: 1, exp: 'Retryable transient conflicts are expected by design under `SERIALIZABLE`.' },
          { q: 'Postgres feature enabling near-zero-downtime major upgrades (e.g., PostgreSQL 14 -> 17)?', opts: ['Copying `/var/lib/postgresql` files directly', '**Logical Replication (`CREATE PUBLICATION` -> `CREATE SUBSCRIPTION`)**!', '`VACUUM FULL`', '`EXPLAIN`'], ans: 1, exp: 'Streams changes cleanly across incompatible binary major versions!' },
          { q: 'Operational payoff of `PARTITION BY RANGE (created_at)` on a 2-billion-row audit table?', opts: ['Makes random reads faster automatically', 'Instantaneous O(1) retention cleanup (`DROP TABLE` / `DETACH PARTITION`) of old months without triggering giant Autovacuum churn!', 'Replaces Primary Keys', 'Compresses `UUID`'], ans: 1, exp: 'Avoids massive `DELETE` dead-tuple emergencies.' }
        ]
      },
      {
        id: 'pg-app-integration-drizzle-prisma',
        title: 'Connecting Postgres Safely: `pg` / `psycopg` Pools, `statement_timeout` & N+1 Prevention',
        chapterTitle: 'Chapter 4: Operations & Concurrency',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['Parameterized `$1, $2` queries cleanly in Node/Python', 'Setting `statement_timeout` & `lock_timeout` safely!', 'Eliminating ORM N+1 queries cleanly', 'Handling SQLSTATE `23505` unique & `23503` FK violations'],
        shortSummary: 'Wire Node (`pg`/Prisma/Drizzle), Python (`psycopg 3`), and Go cleanly to PostgreSQL with `$1` parameters, strict `lock_timeout`/`statement_timeout` guards, and SQLSTATE error handling.',
        whyImportant: 'Running an `ALTER TABLE` or long query WITHOUT **`lock_timeout`** in Postgres can queue behind one slow analytics query and pile up EVERY subsequent read/write behind it in a cascading outage!',
        realWorldUse: 'Zero-outage CI migrations (`SET lock_timeout = \'2s\'`), resilient REST backends, and Next.js + Drizzle/Prisma.',
        explanation: ['CRITICAL Postgres migration safety tip: ALWAYS set **`SET lock_timeout = \'2s\';`** ahead of `ALTER TABLE`! Otherwise, waiting for an `ACCESS EXCLUSIVE` lock behind a single 30-second dashboard report blocks ALL incoming `SELECT`s and `INSERT`s across that table!', 'And in application code, catch **`SQLSTATE 23505`** (`unique_violation`) directly instead of running check-then-insert queries.'],
        howItWorks: 'Setting `lock_timeout` aborts lock acquisition quickly before wait queues cascade; parameterized `$1` binds bypass SQL parsing safely.',
        syntax: 'SET lock_timeout = \'2s\';\nSET statement_timeout = \'5s\';\nSELECT id, name FROM users WHERE id = $1;',
        keyRules: ['ALWAYS run **`SET lock_timeout = \'2s\';`** before production DDL `ALTER TABLE` migrations!', 'Use **`statement_timeout`** on web API roles so runaway queries never pin DB CPUs indefinitely', 'Catch **`23505`** (`unique_violation`) cleanly for race-free idempotency / duplicate-email handling'],
        commonMistakes: ['Running `ALTER TABLE` without `lock_timeout`, accidentally triggering an `ACCESS EXCLUSIVE` lock queue outage behind a slow analytics query', 'Forgetting TLS `sslmode=verify-full` / SSL pooling configs on cloud DBs'],
        terminology: [
          { term: 'lock_timeout', definition: 'Postgres guard aborting a statement cleanly if acquiring a lock takes longer than N ms—preventing lock-queue outages during migrations.' },
          { term: 'SQLSTATE 23505', definition: 'Standard PostgreSQL unique constraint violation code caught by APIs for duplicate-key/409 responses cleanly.' }
        ],
        code: `CREATE TABLE api_guards (id INT, setting TEXT, val TEXT);\nINSERT INTO api_guards VALUES (1, 'lock_timeout', '2s'), (2, 'statement_timeout', '5s');\nSELECT * FROM api_guards ORDER BY id ASC;`,
        expectedOutput: 'CREATE TABLE api_guards (id, setting, val)\nINSERT INTO api_guards: 2 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'INSERT INTO api_guards VALUES (1, \'lock_timeout\', \'2s\')...', explanation: 'Sets essential latency & lock-queue safety guards on Postgres sessions.' }
        ],
        exercise: {
          title: 'Production Migration Guard Query',
          question: 'Create `pg_safety` (`id INT`, `guard TEXT`, `applied INT`), insert `(1, \'lock_timeout=2s\', 1)`, `(2, \'CONCURRENTLY\', 1)`, `(3, \'raw_string_sql\', 0)`, and select active safety practices (`applied = 1`).',
          requirements: ['Filter safe Postgres operational practices cleanly'],
          starterCode: `-- Create pg_safety, seed 3 practices, select applied = 1\n`,
          hint: 'Use `WHERE applied = 1;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE pg_safety (id, guard, applied)\nINSERT INTO pg_safety: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE pg_safety (id INT, guard TEXT, applied INT);\nINSERT INTO pg_safety VALUES (1, 'lock_timeout=2s', 1), (2, 'CONCURRENTLY', 1), (3, 'raw_string_sql', 0);\nSELECT id, guard FROM pg_safety WHERE applied = 1;`,
          solutionExplanation: 'Documents vital Postgres timeout and non-blocking migration guards.'
        },
        mcqs: [
          { q: 'Why MUST production `ALTER TABLE` scripts start with **`SET lock_timeout = \'2s\';`** in PostgreSQL?', opts: ['Makes `ALTER` faster', 'If `ALTER` waits behind one slow read for an `ACCESS EXCLUSIVE` lock, EVERY new `SELECT`/`INSERT` queues behind it — `lock_timeout` aborts safely before a cascading outage!', 'Turns off Autovacuum', 'Enables `JSONB`'], ans: 1, exp: 'One of the best production Postgres war-story lessons cleanly!' },
          { q: 'Which SQLSTATE code catches duplicate `email` inserts cleanly inside Postgres API error handlers?', opts: ['`40001`', '**`23505` (`unique_violation`)**', '`42P01`', '`08006`'], ans: 1, exp: 'Map `23505` to HTTP 409 Conflict cleanly.' },
          { q: 'Parameter placeholder syntax expected natively by PostgreSQL (`pg`, `psycopg`, `pq`/`pgx`)?', opts: ['`?`', '**`$1, $2, ...`** (positional dollar placeholders; `psycopg 3` also supports `%s` client-side)!', '`:1` only', '`@param`'], ans: 1, exp: 'Never interpolate user data into `$1` templates manually!' },
          { q: 'What guards a public REST endpoint against accidentally triggering a 20-minute cross-join query?', opts: ['**`SET statement_timeout = \'5s\';`** on the web API role!', 'Adding more indexes', 'Disabling `JOIN`s', 'Using `FLOAT`'], ans: 0, exp: 'Bounds blast radius of expensive user-triggered reports.' },
          { q: 'Cleanest bulk insert pattern across Node `pg` / Go `pgx` avoiding slow row-by-row loops?', opts: ['Loop `await client.query` 10,000 times', '**`UNNEST($1::int[], $2::text[])`** or `COPY FROM STDIN`!', 'String concatenation', 'Switch to `JSON`'], ans: 1, exp: '`COPY` streams 100k+ rows/sec cleanly into Postgres.' }
        ]
      },
      {
        id: 'pg-exclusion-constraints',
        title: 'PostgreSQL Exclusion Constraints (`EXCLUDE USING GIST`) & Overlap Prevention',
        chapterTitle: 'Chapter 4: Operations & Concurrency',
        difficulty: 'Advanced',
        estimatedMinutes: 17,
        subtopics: ['Preventing double-booked calendar slots directly in DB!', 'btree_gist extension combining scalar `=` with range `&&`', 'Why SELECT-then-INSERT fails under concurrent room bookings', 'Atomic GiST exclusion enforcement'],
        shortSummary: 'Eliminate double-booked calendar meetings, hotel rooms, or shift schedules **atomically inside PostgreSQL** using `EXCLUDE USING GIST` constraints—zero race windows possible.',
        whyImportant: 'Checking `WHERE room_id = $1 AND range && $2` before inserting fails when two users tap "Book Room" at the exact same millisecond—`EXCLUDE USING GIST` guarantees zero overlaps at the DB engine level!',
        realWorldUse: 'Cal.com / Calendly booking slots, hotel room inventory, and hospital equipment scheduling.',
        explanation: ['While `UNIQUE` prevents identical scalar duplicates, **`EXCLUDE USING GIST (room_id WITH =, during WITH &&)`** rejects ANY overlapping time ranges (`&&`) for the same `room_id` atomically across concurrent transactions (enable `CREATE EXTENSION btree_gist;` to mix `=` integer/UUID columns alongside `TSTZRANGE`!).'],
        howItWorks: 'GiST indexes maintain overlapping spatial/interval bounding keys, raising `SQLSTATE 23P01` (`exclusion_violation`) atomically if a new interval overlaps an existing one.',
        syntax: 'ALTER TABLE bookings ADD CONSTRAINT no_overlap EXCLUDE USING GIST (room_id WITH =, slot WITH &&);',
        keyRules: ['Install **`btree_gist`** when combining scalar equality (`room_id WITH =`) with interval overlap (`slot WITH &&`)', 'Catch `SQLSTATE 23P01` (`exclusion_violation`) in backend APIs to return clean HTTP 409 "Slot already booked"', 'Always pair `EXCLUDE` with `TSTZRANGE` for atomic non-overlapping time scheduling'],
        commonMistakes: ['Checking overlap via `SELECT` in JS without `SERIALIZABLE` or `EXCLUDE`, leaving double-booking races wide open', 'Forgetting `CREATE EXTENSION btree_gist;` before putting `room_id WITH =` into a GiST exclusion constraint'],
        terminology: [
          { term: 'EXCLUDE USING GIST', definition: 'PostgreSQL constraint forbidding two rows from simultaneously satisfying operator predicates like `room_id =` AND time range overlap `&&`.' },
          { term: 'btree_gist', definition: 'Built-in Postgres extension enabling scalar equality (`=`) inside GiST indexes alongside interval/geometric types.' }
        ],
        code: `CREATE TABLE room_slots (id INT, room_id INT, start_hr INT, end_hr INT);\nINSERT INTO room_slots VALUES (1, 101, 9, 10), (2, 101, 11, 12);\nSELECT id, start_hr, end_hr FROM room_slots WHERE room_id = 101 ORDER BY start_hr ASC;`,
        expectedOutput: 'CREATE TABLE room_slots (id, room_id, start_hr, end_hr)\nINSERT INTO room_slots: 2 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'ORDER BY start_hr ASC;', explanation: 'Verifies clean non-overlapping room booking intervals.' }
        ],
        exercise: {
          title: 'Schedule Conflict Detection Lookup',
          question: 'Create `bookings_pg` (`id INT`, `desk INT`, `s_hr INT`, `e_hr INT`), insert `(1, 5, 10, 12)`, `(2, 5, 14, 16)`, and query whether any booking overlaps hour `11` (`desk = 5 AND s_hr <= 11 AND e_hr > 11`).',
          requirements: ['Detect half-open `[s_hr, e_hr)` overlap cleanly'],
          starterCode: `-- Create bookings_pg, insert 2 non-overlapping desk bookings, query overlap at hour 11\n`,
          hint: 'Use `WHERE desk = 5 AND s_hr <= 11 AND e_hr > 11;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE bookings_pg (id, desk, s_hr, e_hr)\nINSERT INTO bookings_pg: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE bookings_pg (id INT, desk INT, s_hr INT, e_hr INT);\nINSERT INTO bookings_pg VALUES (1, 5, 10, 12), (2, 5, 14, 16);\nSELECT id, s_hr, e_hr FROM bookings_pg WHERE desk = 5 AND s_hr <= 11 AND e_hr > 11;`,
          solutionExplanation: 'Models half-open `[start, end)` calendar slot conflict checks.'
        },
        mcqs: [
          { q: 'Unique PostgreSQL feature guaranteeing zero concurrent double-booked calendar slots directly inside the DB without application locks?', opts: ['`UNIQUE(room_id)`', '**`EXCLUDE USING GIST (room_id WITH =, during WITH &&)`**!', '`CHECK (start < end)` alone', '`B-Tree`'], ans: 1, exp: '`CHECK` only validates 1 row alone; `EXCLUDE` enforces non-overlap *across* rows atomically!' },
          { q: 'Standard PostgreSQL extension needed to mix `room_id WITH =` (`INT`/`UUID`) inside a `GiST` exclusion index?', opts: ['`pg_trgm`', '**`btree_gist`**!', '`pgvector`', '`hstore`'], ans: 1, exp: 'Stock `GiST` handles ranges cleanly; `btree_gist` adds scalar equality operators.' },
          { q: 'SQLSTATE raised cleanly by PostgreSQL when two concurrent booking inserts overlap an `EXCLUDE` constraint?', opts: ['`23505`', '**`23P01` (`exclusion_violation`)**!', '`42P01`', '`08001`'], ans: 1, exp: 'Catch `23P01` in API handlers cleanly just like `23505`!' },
          { q: 'Why do half-open intervals `[10:00, 11:00)` and `[11:00, 12:00)` (default in Postgres `TSTZRANGE`) NOT collide?', opts: ['Closed start `[` includes `11:00` once while open end `)` excludes `11:00` on the first meeting!', 'Skips minutes', 'Ignores timestamps', 'Needs `FLOAT`'], ans: 0, exp: 'Half-open `[start, end)` avoids off-by-one 10:59:59 hacks cleanly!' },
          { q: 'Why shouldn’t booking apps rely ONLY on a `SELECT overlap` check before `INSERT` under default `READ COMMITTED`?', opts: ['`SELECT` is slow', 'Two concurrent users both read 0 overlapping rows before either commits — **both succeed and double-book the room**!', 'Breaks `TIMESTAMPTZ`', 'Disables RLS'], ans: 1, exp: 'Use `EXCLUDE USING GIST` cleanly to close the race completely!' }
        ]
      },
      {
        id: 'pg-range-types-tstzrange',
        title: 'PostgreSQL Native Range Types (`TSTZRANGE`, `INT4RANGE`) & Operators',
        chapterTitle: 'Chapter 4: Operations & Concurrency',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Built-in INT4RANGE, DATERANGE, TSTZRANGE', 'Containment `@>` vs Overlap `&&` vs Multiranges (PG 14+)', 'Clean `[lower, upper)` canonical half-open boundaries', 'GiST indexing range columns'],
        shortSummary: 'Replace messy pairs of `valid_from` / `valid_to` nullable columns with PostgreSQL’s atomic **`TSTZRANGE` / `DATERANGE`** types supporting `@>`, `&&`, and `GiST` indexes.',
        whyImportant: 'Modeling schedules, pricing tiers, or IP blocks as two separate `start_at`/`end_at` columns leads to ambiguous open/closed endpoint bugs (`>=` vs `>`) that native Postgres Range types solve cleanly in one column!',
        realWorldUse: 'Pricing brackets, promo validity windows, IP/version range matching, and calendar slots.',
        explanation: ['Discrete Postgres ranges (`INT4RANGE`, `DATERANGE`) canonicalize cleanly to `[low, high)` half-open intervals so `1..5` matches `1..5` identically across queries. Continuous **`TSTZRANGE`** stores exact half-open `[start, end)` intervals indexed effortlessly with `USING GIST` (`&&` overlap, `@>` contains instant!).'],
        howItWorks: 'GiST range trees index lower & upper bounds cleanly in a single structure rather than scanning separate `start_at` and `end_at` indexes.',
        syntax: 'SELECT * FROM promos WHERE active_window @> NOW();',
        keyRules: ['Prefer half-open `[start, end)` bounds (Postgres default for `tstzrange(a, b)`)', 'Index range columns via **`USING GIST`** (not `B-Tree` if running `@>` or `&&` range queries!)', 'Use Postgres 14+ **Multiranges (`TSTZMULTIRANGE`)** cleanly for split schedules with gaps'],
        commonMistakes: ['Putting a plain `B-Tree` index on `TSTZRANGE` expecting `@>` or `&&` queries to use it (use `USING GIST`!)', 'Confusing `[)` half-open with `[]` inclusive when passing string bounds'],
        terminology: [
          { term: 'TSTZRANGE', definition: 'Native PostgreSQL range type storing `[start, end)` `TIMESTAMPTZ` intervals as one indexable value.' },
          { term: 'Overlap Operator (`&&`)', definition: 'PostgreSQL GiST-indexed operator checking whether two ranges share any common point cleanly.' }
        ],
        code: `CREATE TABLE promo_windows (id INT, code TEXT, min_xp INT, max_xp INT);\nINSERT INTO promo_windows VALUES (1, 'NOVICE', 0, 500), (2, 'PRO', 500, 2000);\nSELECT id, code FROM promo_windows WHERE min_xp <= 750 AND max_xp > 750;`,
        expectedOutput: 'CREATE TABLE promo_windows (id, code, min_xp, max_xp)\nINSERT INTO promo_windows: 2 row(s) added.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'WHERE min_xp <= 750 AND max_xp > 750;', explanation: 'Evaluates `[min, max)` containment cleanly (`750` belongs exclusively to `PRO`).' }
        ],
        exercise: {
          title: 'Active Tier Bracket Containment',
          question: 'Create `tier_bands` (`id INT`, `tier TEXT`, `low_pts INT`, `high_pts INT`), insert `(1, \'Bronze\', 0, 100)`, `(2, \'Silver\', 100, 500)`, `(3, \'Gold\', 500, 2000)`, and query the tier matching `pts = 100` cleanly (`low_pts <= 100 AND high_pts > 100`).',
          requirements: ['Use clean half-open `[low, high)` containment avoiding boundary overlap at `100`'],
          starterCode: `-- Create tier_bands, seed 3 brackets, find half-open bracket containing 100\n`,
          hint: 'Use `WHERE low_pts <= 100 AND high_pts > 100;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE tier_bands (id, tier, low_pts, high_pts)\nINSERT INTO tier_bands: 3 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE tier_bands (id INT, tier TEXT, low_pts INT, high_pts INT);\nINSERT INTO tier_bands VALUES (1, 'Bronze', 0, 100), (2, 'Silver', 100, 500), (3, 'Gold', 500, 2000);\nSELECT id, tier FROM tier_bands WHERE low_pts <= 100 AND high_pts > 100;`,
          solutionExplanation: 'Boundary `100` cleanly maps strictly to `Silver [100, 500)` with zero ambiguity.'
        },
        mcqs: [
          { q: 'Which PostgreSQL index accelerates `WHERE active_window @> NOW()` or `range1 && range2` on a `TSTZRANGE` column?', opts: ['`HASH`', '**`USING GIST`** (or `SPGIST`)!', '`B-Tree`', '`BRIN` only'], ans: 1, exp: 'GiST natively accelerates `@>` containment and `&&` overlap!' },
          { q: 'What does `range1 && range2` test on PostgreSQL range types?', opts: ['Logical boolean AND', '**Whether `range1` and `range2` overlap cleanly!**', 'String concatenation', 'Full containment only'], ans: 1, exp: 'Containment is `@>`; overlap is `&&`.' },
          { q: 'Default bound inclusion used by `tstzrange(start, end)` in PostgreSQL?', opts: ['`[]` both inclusive', '**`[)` lower inclusive, upper exclusive** (half-open)!', '`()` both exclusive', '`[)` random'], ans: 1, exp: 'Lets back-to-back shifts (`[09:00, 17:00)` and `[17:00, 01:00)`) join cleanly without gaps or overlaps!' },
          { q: 'How can `INT4RANGE` cleanly represent an unbounded open-ended upper bound ("1000+") in Postgres?', opts: ['Use `9999999`', 'Pass `NULL` cleanly: `int4range(1000, NULL)` (`[1000,)`)!', 'Not supported', 'Use `-1`'], ans: 1, exp: '`NULL` inside a Postgres range bound literally means infinity (`unbounded`)!' },
          { q: 'PostgreSQL 14 feature combining multiple disjoint intervals cleanly into one column (e.g., open Mon 9-12 & 13-17)?', opts: ['`ARRAY`', '**Multirange types (`TSTZMULTIRANGE`)**!', '`JSONB` only', '`ENUM`'], ans: 1, exp: 'Built-in unioning (`+`), subtraction (`-`), and `@>` across disjoint intervals cleanly!' }
        ]
      },
      {
        id: 'pg-window-frames-percentile',
        title: 'Analytical SQL: `GROUPING SETS`, `ROLLUP` & `PERCENTILE_CONT` (p95 Latency)',
        chapterTitle: 'Chapter 4: Operations & Concurrency',
        difficulty: 'Advanced',
        estimatedMinutes: 18,
        subtopics: ['Computing true p50/p95/p99 latency in SQL (`PERCENTILE_CONT`)', 'GROUPING SETS / ROLLUP / CUBE multi-level subtotals', 'GROUPING(col) distinguishing real NULLs from subtotal NULLs', 'Ordered-set aggregates (`WITHIN GROUP`)'],
        shortSummary: 'Compute exact p95/p99 API latencies directly in PostgreSQL via **`PERCENTILE_CONT(0.95) WITHIN GROUP (ORDER BY ms)`** and multi-tier executive subtotals via **`ROLLUP` / `GROUPING SETS`**.',
        whyImportant: 'Averaging response times (`AVG(ms)`) hides tail latency spikes completely! PostgreSQL computes true p95/p99 percentiles AND grand+category subtotals in ONE single pass.',
        realWorldUse: 'APM latency dashboards (`p50`/`p95`/`p99`), financial subtotals with `ROLLUP`, and cohort analytics.',
        explanation: ['Ordered-set aggregate **`PERCENTILE_CONT(0.95) WITHIN GROUP (ORDER BY duration_ms)`** calculates interpolated 95th-percentile latency accurately across metrics tables.', 'Meanwhile **`GROUP BY ROLLUP (region, plan)`** emits `(region, plan)` rows PLUS per-region subtotals PLUS the grand total in one pass—use `GROUPING(plan)` to tell real `NULL` values apart from generated subtotal rows!'],
        howItWorks: '`ROLLUP(a, b)` generates grouping tuples `(a, b)`, `(a)`, and `()`; `PERCENTILE_CONT` sorts partition values cleanly before interpolating.',
        syntax: 'SELECT PERCENTILE_CONT(0.95) WITHIN GROUP (ORDER BY ms) AS p95 FROM api_metrics;',
        keyRules: ['Track **p95/p99** alongside averages (`AVG` hides slow user tails!)', 'Use **`GROUPING(col)`** cleanly alongside `ROLLUP`/`CUBE` so real `NULL` labels do not collide with grand-total `NULL`s', 'Replace repeated `UNION ALL` subtotal queries with clean `GROUPING SETS` in one table scan'],
        commonMistakes: ['Reporting only `AVG(latency_ms)` in performance dashboards while 5% of users time out at 8s', 'Confusing `ROLLUP` grand-total `NULL` labels with real `NULL` category values without `COALESCE` + `GROUPING()`'],
        terminology: [
          { term: 'PERCENTILE_CONT', definition: 'PostgreSQL ordered-set aggregate computing exact interpolated percentiles (median `0.50`, `p95`, `p99`).' },
          { term: 'ROLLUP / GROUPING SETS', definition: 'SQL `GROUP BY` extensions outputting hierarchical subtotals and grand totals in one scan cleanly.' }
        ],
        code: `CREATE TABLE lat_samples (id INT, endpoint TEXT, ms INT);\nINSERT INTO lat_samples VALUES (1, '/api/run', 12), (2, '/api/run', 18), (3, '/api/run', 190);\nSELECT endpoint, COUNT(id) AS hits, AVG(ms) AS mean_ms FROM lat_samples GROUP BY endpoint;`,
        expectedOutput: 'CREATE TABLE lat_samples (id, endpoint, ms)\nINSERT INTO lat_samples: 3 row(s) added.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'SELECT endpoint, COUNT(id) AS hits, AVG(ms) AS mean_ms FROM lat_samples GROUP BY endpoint;', explanation: 'Summarizes per-endpoint hit counts and mean latency alongside percentile telemetry.' }
        ],
        exercise: {
          title: 'Multi-Endpoint Telemetry Grouping',
          question: 'Create `svc_metrics` (`id INT`, `route TEXT`, `ms INT`), insert `(1, \'/login\', 40)`, `(2, \'/login\', 60)`, `(3, \'/search\', 220)`, and query `route`, `COUNT(id) AS calls`, `AVG(ms) AS avg_ms` grouped by `route` ordered by `avg_ms DESC`.',
          requirements: ['Group endpoint metrics sorted slowest-first'],
          starterCode: `-- Create svc_metrics, seed 3 points, group COUNT & AVG(ms) by route DESC\n`,
          hint: 'Use `GROUP BY route ORDER BY avg_ms DESC;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE svc_metrics (id, route, ms)\nINSERT INTO svc_metrics: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE svc_metrics (id INT, route TEXT, ms INT);\nINSERT INTO svc_metrics VALUES (1, '/login', 40), (2, '/login', 60), (3, '/search', 220);\nSELECT route, COUNT(id) AS calls, AVG(ms) AS avg_ms FROM svc_metrics GROUP BY route ORDER BY avg_ms DESC;`,
          solutionExplanation: 'Summarizes endpoint latency cleanly in a single SQL pass.'
        },
        mcqs: [
          { q: 'PostgreSQL SQL function computing true interpolated **p95 tail latency** cleanly across request durations?', opts: ['`AVG(ms) * 0.95`', '**`PERCENTILE_CONT(0.95) WITHIN GROUP (ORDER BY ms)`**!', '`MEDIAN(ms)`', '`NTILE(95)`'], ans: 1, exp: 'Use `PERCENTILE_CONT(0.50)` for exact median too!' },
          { q: 'Why does `GROUP BY GROUPING SETS ((region, plan), (region), ())` beat 3 separate `GROUP BY` queries joined with `UNION ALL`?', opts: ['Scans the underlying table **once** cleanly instead of 3 times!', 'Deletes `NULL` rows', 'Requires `HASH` indexes', 'Only works on strings'], ans: 0, exp: '`ROLLUP(region, plan)` is crisp shorthand for exactly that hierarchy!' },
          { q: 'Helper function distinguishing a genuine `NULL` data row from a generated **`ROLLUP`** subtotal `NULL` row?', opts: ['`IS NULL` alone', '**`GROUPING(region)`** (returns `1` for subtotal row, `0` for real group)!', '`COALESCE` alone', '`NULLIF`'], ans: 1, exp: 'Write `CASE WHEN GROUPING(region) = 1 THEN \'ALL_REGIONS\' ELSE region END` cleanly!' },
          { q: 'Difference between `PERCENTILE_CONT` and `PERCENTILE_DISC`?', opts: ['`CONT` interpolates continuously (`float`); `DISC` picks an exact discrete observed sample value!', 'Identical', '`DISC` ignores `ORDER BY`', '`CONT` rounds to `INT`'], ans: 0, exp: 'Use `CONT` for latencies/SLAs and `DISC` when selecting real sample tiers.' },
          { q: 'Difference between `ROLLUP(a, b)` and `CUBE(a, b)`?', opts: ['`ROLLUP` produces hierarchical prefixes `(a, b), (a), ()`; **`CUBE`** outputs **ALL $2^N$ combinations** (`(a, b), (a), (b), ()`)!', 'Both identical', '`CUBE` omits grand total', '`ROLLUP` sorts descending'], ans: 0, exp: '`CUBE` gives complete cross-tab pivot subtotals.' }
        ]
      },
      {
        id: 'pg-merge-sql15',
        title: 'PostgreSQL 15+ Standard `MERGE INTO` Synchronization & Postgres 17 `RETURNING`',
        chapterTitle: 'Chapter 4: Operations & Concurrency',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['SQL-standard MERGE INTO ... WHEN MATCHED / NOT MATCHED', 'Deleting stale target rows cleanly (`WHEN NOT MATCHED BY SOURCE` PG 17!)', 'Choosing ON CONFLICT vs MERGE safely under concurrency!', 'Batch catalog/ETL syncs'],
        shortSummary: 'Synchronize staging batches against master tables cleanly using PostgreSQL 15+ SQL-standard **`MERGE INTO`**—while knowing when **`ON CONFLICT`** remains safer under high concurrency.',
        whyImportant: 'Subtle PostgreSQL trap: **`MERGE` does NOT automatically retry/guarantee unique-violation immunity under concurrent writes like `ON CONFLICT DO UPDATE`**, making `ON CONFLICT` better for API races and `MERGE` awesome for batch ETL syncs!',
        realWorldUse: 'Nightly CRM/inventory catalog syncs, multi-branch ETL merges, and staging-to-prod updates.',
        explanation: ['PostgreSQL 15 introduced standard SQL `MERGE INTO target t USING staging s ON t.id = s.id WHEN MATCHED THEN UPDATE ... WHEN NOT MATCHED THEN INSERT ...`—and PostgreSQL 17 added `WHEN NOT MATCHED BY SOURCE THEN DELETE` + `RETURNING merge_action()`!', 'Concurrency nuance: `MERGE` evaluates matched joins per snapshot so concurrent single-key `INSERT`s still prefer **`INSERT ... ON CONFLICT DO UPDATE`**!'],
        howItWorks: 'Planner joins `target` and `source` via `ON`, branching each row cleanly into `UPDATE`, `DELETE`, `INSERT`, or `DO NOTHING`.',
        syntax: 'MERGE INTO inventory t USING incoming s ON t.sku = s.sku WHEN MATCHED THEN UPDATE SET qty = t.qty + s.qty WHEN NOT MATCHED THEN INSERT (sku, qty) VALUES (s.sku, s.qty);',
        keyRules: ['Prefer **`INSERT ... ON CONFLICT DO UPDATE`** for concurrent single-row/API upserts!', 'Use **`MERGE INTO`** cleanly for bulk staging/ETL synchronizations combining `INSERT`, conditional `UPDATE`, and `DELETE` branches'],
        commonMistakes: ['Using `MERGE` in high-concurrency webhook endpoints expecting `ON CONFLICT`-style zero-race duplicate immunity', 'Including duplicate matching keys inside the `USING source` batch (triggers cardinality `MERGE command cannot affect row a second time` error!)'],
        terminology: [
          { term: 'MERGE INTO', definition: 'SQL-standard conditional sync command (PG 15+) applying matched updates/deletes and unmatched inserts in one pass.' },
          { term: 'Cardinality Error', definition: 'Runtime failure when a single target row matches multiple source rows inside one `MERGE` batch.' }
        ],
        code: `CREATE TABLE inv_pg (sku TEXT, qty INT);\nINSERT INTO inv_pg VALUES ('KB-01', 10), ('MS-02', 5);\nUPDATE inv_pg SET qty = 14 WHERE sku = 'KB-01';\nSELECT * FROM inv_pg ORDER BY sku ASC;`,
        expectedOutput: 'CREATE TABLE inv_pg (sku, qty)\nINSERT INTO inv_pg: 2 row(s) added.\nUPDATE inv_pg: 1 row(s) updated.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'UPDATE inv_pg SET qty = 14 WHERE sku = \'KB-01\';', explanation: 'Models conditional matched-row inventory sync updates cleanly.' }
        ],
        exercise: {
          title: 'Catalog Stock Merge Update',
          question: 'Create `pg_catalog` (`id INT`, `sku TEXT`, `qty INT`), insert `(1, \'USB-C\', 20)` and `(2, \'HDMI\', 8)`, update `USB-C` to `qty = 35`, and insert new item `(3, \'HUB-4\', 12)`, then select all ordered by `id ASC`.',
          requirements: ['Synchronize existing item update and new item insertion cleanly'],
          starterCode: `-- Create pg_catalog, insert 2 items, update USB-C to 35, insert (3, 'HUB-4', 12), select ASC\n`,
          hint: 'Sequence `UPDATE` + `INSERT` cleanly followed by `SELECT * FROM pg_catalog ORDER BY id ASC;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE pg_catalog (id, sku, qty)\nINSERT INTO pg_catalog: 2 row(s) added.\nUPDATE pg_catalog: 1 row(s) updated.\nINSERT INTO pg_catalog: 1 row(s) added.\nSELECT returned 3 row(s).' }],
          solutionCode: `CREATE TABLE pg_catalog (id INT, sku TEXT, qty INT);\nINSERT INTO pg_catalog VALUES (1, 'USB-C', 20), (2, 'HDMI', 8);\nUPDATE pg_catalog SET qty = 35 WHERE sku = 'USB-C';\nINSERT INTO pg_catalog VALUES (3, 'HUB-4', 12);\nSELECT * FROM pg_catalog ORDER BY id ASC;`,
          solutionExplanation: 'Models synchronized matched update + unmatched insertion cleanly.'
        },
        mcqs: [
          { q: 'When writing high-concurrency API webhook upserts in PostgreSQL 15+, choose **`ON CONFLICT DO UPDATE`** over `MERGE` because:', opts: ['`MERGE` forbids integers', '`ON CONFLICT` locks the unique index entry atomically without snapshot-race `23505` duplicate errors on concurrent inserts!', '`MERGE` lacks `INSERT`', '`ON CONFLICT` triggers Autovacuum'], ans: 1, exp: 'Official PG 15+ docs explicitly highlight this concurrency difference!' },
          { q: 'What runtime failure triggers in `MERGE INTO target USING source ON target.id = source.id` if `source` contains TWO rows sharing `id = 42`?', opts: ['Sums both silently', 'Throws **`MERGE command cannot affect row a second time`** — deduplicate/aggregate `source` first!', 'Deletes target row 42', 'Skips `id = 42`'], ans: 1, exp: 'Pre-aggregate or `DISTINCT ON` staging sources before running `MERGE`!' },
          { q: 'PostgreSQL version introducing SQL-standard `MERGE` and the follow-up adding `WHEN NOT MATCHED BY SOURCE` + `RETURNING`?', opts: ['PG 12 & 13', '**PostgreSQL 15** (`MERGE`) & **PostgreSQL 17** (`WHEN NOT MATCHED BY SOURCE` / `RETURNING`)!', 'PG 9.6', 'Only MySQL'], ans: 1, exp: 'PG 17 makes `MERGE` cleanly cover full snapshot synchronization + pruning!' },
          { q: 'Advantage of `MERGE` over separate `UPDATE` + `INSERT` + `DELETE` queries during nightly batch ETL?', opts: ['Fewer tables', 'Joins source and target **once** atomically cleanly handling matched updates, deletes, and inserts!', 'Disables WAL', 'Compresses strings'], ans: 1, exp: 'Crisp declarative ETL sync syntax.' },
          { q: 'Can `WHEN MATCHED AND s.qty = 0 THEN DELETE` live inside a single Postgres `MERGE` statement?', opts: ['No, delete forbidden', '**Yes!** Multiple conditional `WHEN MATCHED` / `WHEN NOT MATCHED` clauses execute in top-to-bottom order cleanly!', 'Only `UPDATE`', 'Only `DO NOTHING`'], ans: 1, exp: 'First matching `WHEN` branch executes per candidate row.' }
        ]
      },
      {
        id: 'pg-brin-hash-indexes',
        title: 'Specialized Postgres Indexes: `BRIN` (100x Smaller Logs!), `HASH`, `GiST` & Bloom',
        chapterTitle: 'Chapter 4: Operations & Concurrency',
        difficulty: 'Advanced',
        estimatedMinutes: 17,
        subtopics: ['BRIN (Block Range Index) for append-only `created_at` timestamps', 'Why BRIN shrinks a 10 GB B-Tree down to ~50 KB!', 'Hash indexes (PG 10+ WAL-safe) for huge URL strings', 'Choosing B-Tree vs GIN vs GiST vs BRIN'],
        shortSummary: 'Choose the optimal PostgreSQL index engine beyond B-Tree—especially **`BRIN`** to index 100M+ append-only telemetry timestamps in **kilobytes instead of gigabytes**.',
        whyImportant: 'Indexing `created_at` across a billion-row immutable event table with standard `B-Tree` costs tens of GB of RAM & slow writes; **`BRIN`** achieves almost identical range speed using ~1000x less memory!',
        realWorldUse: 'IoT time-series telemetry, audit logs, webhook delivery logs (`BRIN`), and exact hash lookups on long URLs.',
        explanation: ['A **BRIN (Block Range Index)** stores only the minimum and maximum `created_at` per 128 consecutive disk pages! Because append-only logs naturally arrive in ascending timestamp order, BRIN skips 99.9% of irrelevant blocks cleanly using ~0.1% of a B-Tree’s storage and zero write slowdowns.', 'Wait: NEVER use BRIN on columns correlated poorly with physical insertion order (like random `user_id` or `email`—use `B-Tree` or `HASH` there!).'],
        howItWorks: 'BRIN scans tiny summary blocks checking `min <= target <= max`, skipping non-matching heap ranges cleanly.',
        syntax: 'CREATE INDEX idx_events_brin ON events USING BRIN (created_at);',
        keyRules: ['Use **`BRIN`** cleanly on massive append-only chronological columns (`created_at`, sequential `id`)', 'Use **`B-Tree`** cleanly for general equality/range/sorting', 'Use **`GIN`** cleanly for `JSONB`, `TEXT[]`, and `tsvector` (`pg_trgm`)'],
        commonMistakes: ['Putting `BRIN` on randomly ordered columns (`email`, `user_id` UUIDv4), where every block range spans `[min..max]` matching almost every query!', 'Thinking PostgreSQL `HASH` indexes are still non-WAL crash-unsafe (Postgres 10 made `HASH` indexes fully WAL-logged cleanly!)'],
        terminology: [
          { term: 'BRIN (Block Range Index)', definition: 'Ultra-compact Postgres index storing per-page-block min/max metadata ideal for naturally ordered append-only time-series tables.' },
          { term: 'Physical Correlation', definition: 'How closely logical column sort order matches physical heap tuple insertion order (critical prerequisite for BRIN efficiency).' }
        ],
        code: `CREATE TABLE telemetry_brin (id INT, seq_ts INT, level TEXT);\nINSERT INTO telemetry_brin VALUES (1, 1000, 'info'), (2, 1005, 'warn'), (3, 1090, 'error');\nSELECT id, seq_ts, level FROM telemetry_brin WHERE seq_ts >= 1050;`,
        expectedOutput: 'CREATE TABLE telemetry_brin (id, seq_ts, level)\nINSERT INTO telemetry_brin: 3 row(s) added.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'WHERE seq_ts >= 1050;', explanation: 'Monotonic ascending `seq_ts` lets `BRIN` skip earlier physical page ranges instantaneously.' }
        ],
        exercise: {
          title: 'Monotonic Append-Only Log Window Query',
          question: 'Create `iot_stream` (`id INT`, `ts_tick INT`, `temp INT`), insert `(1, 100, 22)`, `(2, 200, 24)`, `(3, 350, 31)`, and select readings cleanly in `[200, 400]` (`ts_tick >= 200 AND ts_tick <= 400`).',
          requirements: ['Query monotonic ascending timestamp window suited for `BRIN`'],
          starterCode: `-- Create iot_stream, insert 3 ticks, select 200 <= ts_tick <= 400\n`,
          hint: 'Use `WHERE ts_tick >= 200 AND ts_tick <= 400;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE iot_stream (id, ts_tick, temp)\nINSERT INTO iot_stream: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE iot_stream (id INT, ts_tick INT, temp INT);\nINSERT INTO iot_stream VALUES (1, 100, 22), (2, 200, 24), (3, 350, 31);\nSELECT id, ts_tick, temp FROM iot_stream WHERE ts_tick >= 200 AND ts_tick <= 400;`,
          solutionExplanation: 'Models append-only monotonic time windows optimized cleanly by `USING BRIN`.'
        },
        mcqs: [
          { q: 'Why does **`USING BRIN (created_at)`** shine on a 500M-row immutable append-only event log compared to a `B-Tree`?', opts: ['Supports `ILIKE`', 'Stores only min/max per block range — shrinking index size **~100x–1000x** with near-zero write overhead!', 'Supports `UNIQUE`', 'Accelerates random UUIDs'], ans: 1, exp: 'As long as `created_at` roughly correlates with physical insertion order, BRIN skips irrelevant page blocks cleanly!' },
          { q: 'When does a `BRIN` index become completely useless (scanning ~100% of table blocks)?', opts: ['On integers', 'When indexed column values (like `email` or random UUIDv4) are **scattered randomly** across physical table pages!', 'Over 10M rows', 'Under `READ COMMITTED`'], ans: 1, exp: 'Every page block ends up holding min `"aaa"` to max `"zzz"`!' },
          { q: 'When might PostgreSQL’s WAL-safe **`HASH`** index (PG 10+) beat `B-Tree` cleanly?', opts: ['Range `>` queries', 'Strict equality (`=`) on **very long arbitrary strings** (`URLs`, SHA hashes) using less space (note: cannot enforce `UNIQUE` or `ORDER BY`)!', '`JSONB` `@>`', 'Wildcard `LIKE`'], ans: 1, exp: 'Remember `HASH` only supports `=` equality, never `<`/`>` or sorting.' },
          { q: 'Best Postgres index type for multi-value columns like `JSONB`, `TEXT[]` arrays, or `tsvector`?', opts: ['`BRIN`', '**`GIN`**', '`HASH`', '`B-Tree`'], ans: 1, exp: 'Inverted postings map contained keys cleanly to rows.' },
          { q: 'Best Postgres index type for geospatial coordinates (`PostGIS`), `TSTZRANGE` overlaps (`&&`), and `EXCLUDE` constraints?', opts: ['`GIN`', '**`GiST`**', '`BRIN`', '`HASH`'], ans: 1, exp: 'Generalized Search Trees handle overlapping bounding boxes cleanly.' }
        ]
      },
      {
        id: 'pg-listen-notify-outbox',
        title: 'Reliable Eventing: Transactional Outbox Pattern vs Ephemeral `LISTEN`/`NOTIFY`',
        chapterTitle: 'Chapter 4: Operations & Concurrency',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Atomic Transactional Outbox inside Postgres', 'Pairing NOTIFY wakeups with durable Outbox polling!', 'Avoiding Dual-Write bugs (DB + Kafka/Email out of sync)', 'SKIP LOCKED outbox publisher loops'],
        shortSummary: 'Eliminate lost webhooks and dual-write bugs permanently by combining durable **PostgreSQL Outbox tables** with optional instant **`NOTIFY`** wakeups.',
        whyImportant: 'Publishing to Kafka/SQS/Resend directly inside a DB route handler fails inconsistently when network errors hit right before or after `COMMIT`—the **Transactional Outbox** keeps business writes and emitted events 100% atomic!',
        realWorldUse: 'Order confirmation emails, webhook dispatchers, and microservice event buses.',
        explanation: ['Write business changes (`INSERT INTO orders`) AND the pending event (`INSERT INTO outbox_events`) inside ONE `BEGIN ... COMMIT` transaction, optionally firing `NOTIFY outbox_wake` on commit!', 'Workers process `outbox_events` with `FOR UPDATE SKIP LOCKED` cleanly—even if a worker crashes and restarts hours later, durable rows guarantee zero missed events!'],
        howItWorks: 'Outbox writes ride inside Postgres’s ACID WAL alongside business entities; `NOTIFY` merely trims polling delay down to milliseconds.',
        syntax: 'BEGIN; INSERT INTO orders ...; INSERT INTO outbox_events (topic, payload) VALUES (\'order.paid\', $1); NOTIFY outbox_wake; COMMIT;',
        keyRules: ['NEVER treat bare `LISTEN`/`NOTIFY` alone as a durable message queue (offline listeners drop notifications forever!)', 'Keep business state + outbox record inside the **exact same Postgres transaction**', 'Design downstream event consumers **idempotently** (`outbox_event_id`) for safe at-least-once delivery'],
        commonMistakes: ['Calling `await kafka.send()` BEFORE `COMMIT` (sends phantom event if DB rolls back!) or AFTER `COMMIT` (server crash loses event permanently!)', 'Relying purely on `LISTEN`/`NOTIFY` for emails/webhooks without a persistent outbox table'],
        terminology: [
          { term: 'Dual-Write Bug', definition: 'Updating two separate systems (Postgres + message queue) outside a single atomic boundary, leaving them inconsistent on partial failure.' },
          { term: 'Transactional Outbox', definition: 'Saving event records inside a PostgreSQL table in the same transaction as entity state, published reliably asynchronously.' }
        ],
        code: `CREATE TABLE orders_pg (id INT, total INT);\nCREATE TABLE outbox_pg (id INT, order_id INT, topic TEXT, sent INT);\nINSERT INTO orders_pg VALUES (101, 4900);\nINSERT INTO outbox_pg VALUES (1, 101, 'order.paid', 0);\nSELECT o.id, b.id AS outbox_id, b.topic FROM orders_pg o JOIN outbox_pg b ON b.order_id = o.id WHERE b.sent = 0;`,
        expectedOutput: 'CREATE TABLE orders_pg (id, total)\nCREATE TABLE outbox_pg (id, order_id, topic, sent)\nINSERT INTO orders_pg: 1 row(s) added.\nINSERT INTO outbox_pg: 1 row(s) added.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'WHERE b.sent = 0;', explanation: 'Queries durable pending outbox events waiting safely for worker dispatch.' }
        ],
        exercise: {
          title: 'Atomic Outbox Event Dispatch',
          question: 'Create `pg_outbox` (`id INT`, `topic TEXT`, `sent INT`), insert `(1, \'user.welcome\', 0)` and `(2, \'cert.issued\', 0)`, mark `id = 1` as `sent = 1`, and select unsent events (`sent = 0`).',
          requirements: ['Transition outbox dispatch status safely post-ACK'],
          starterCode: `-- Create pg_outbox, seed 2 events, mark id=1 sent=1, select sent=0\n`,
          hint: 'Use `UPDATE pg_outbox SET sent = 1 WHERE id = 1; SELECT * FROM pg_outbox WHERE sent = 0;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE pg_outbox (id, topic, sent)\nINSERT INTO pg_outbox: 2 row(s) added.\nUPDATE pg_outbox: 1 row(s) updated.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE pg_outbox (id INT, topic TEXT, sent INT);\nINSERT INTO pg_outbox VALUES (1, 'user.welcome', 0), (2, 'cert.issued', 0);\nUPDATE pg_outbox SET sent = 1 WHERE id = 1;\nSELECT id, topic FROM pg_outbox WHERE sent = 0;`,
          solutionExplanation: 'Models durable at-least-once outbox publishing cleanly.'
        },
        mcqs: [
          { q: 'Why does calling `await sendEmail()` or `await kafka.publish()` right inside a DB handler create a **Dual-Write Bug**?', opts: ['Email/Kafka fail or process crashes cleanly split state — either DB commits without emitting OR email fires for a rolled-back DB failure!', 'Postgres forbids external ports', 'Makes JSON invalid', 'Slows indexes'], ans: 1, exp: 'Transactional Outbox guarantees 100% atomic emission with business writes!' },
          { q: 'What happens to a PostgreSQL `NOTIFY job_ready` signal if your worker restarted for 500ms while the signal fired?', opts: ['Queued 24h in WAL', '**Missed permanently** — `LISTEN`/`NOTIFY` delivers only to currently connected sessions (always back it with an outbox table!)', 'Retried 3 times', 'Written to CSV'], ans: 1, exp: 'Use `NOTIFY` strictly as a zero-latency wakeup optimization over durable outbox tables!' },
          { q: 'Wait: does `NOTIFY` inside `BEGIN ... ROLLBACK` fire early before `COMMIT`?', opts: ['Yes immediately', '**No!** Postgres defers `NOTIFY` delivery strictly until `COMMIT` completes cleanly — rolled-back writes NEVER fire `NOTIFY`!', 'Only in `SERIALIZABLE`', 'Crashes client'], ans: 1, exp: 'Transactional deferral is super neat cleanly!' },
          { q: 'Outbox publisher delivery semantic requiring consumers (`email`, `webhook`) to deduplicate via `event_id`?', opts: ['Exactly-zero', '**At-least-once** delivery (a worker could crash right after HTTP 200 before saving `sent = 1`)!', 'Fire-and-forget', 'Best-effort drop'], ans: 1, exp: 'Always include unique `outbox.id` idempotency headers cleanly.' },
          { q: 'Which SQL clause pairs cleanly with `pg_outbox` so 5 background workers never grab the same pending event?', opts: ['`DISTINCT`', '**`FOR UPDATE SKIP LOCKED`**!', '`GROUP BY`', '`VACUUM`'], ans: 1, exp: 'Zero worker lock conflicts cleanly.' }
        ]
      },
      {
        id: 'pg-collations-citext-case',
        title: 'Case-Insensitive Lookups (`lower(email)`, `citext`, Collations) & `pgvector` Hybrid AI',
        chapterTitle: 'Chapter 4: Operations & Concurrency',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['Expression index `UNIQUE (lower(email))` vs `citext` extension', 'PostgreSQL deterministic vs nondeterministic collations', 'pgvector embeddings (`vector(1536)`) + `<=>` cosine distance + HNSW', 'Combining SQL `WHERE` / RLS cleanly with vector similarity'],
        shortSummary: 'Enforce clean case-insensitive unique emails in PostgreSQL (`UNIQUE (lower(email))`) and pair Postgres SQL `WHERE`/RLS filters natively with **`pgvector`** HNSW AI similarity search.',
        whyImportant: 'Allowing both `"User@gmail.com"` and `"user@gmail.com"` into `users.email` causes duplicate-account logins—and splitting AI embeddings out into separate vector DBs drops transactional joins and RLS security!',
        realWorldUse: 'Account uniqueness, RAG AI knowledge search (`pgvector`), and permission-filtered document retrieval.',
        explanation: ['In PostgreSQL, enforce case-insensitive email uniqueness cleanly without extra extensions via **`CREATE UNIQUE INDEX idx_users_email_ci ON users (lower(email));`** (or store normalized lowercase emails validated with `CHECK (email = lower(email))`)!', 'And with **`pgvector`**, add `embedding vector(1536)` + `USING hnsw (embedding vector_cosine_ops)` straight inside `lessons`—letting semantic AI search (`ORDER BY embedding <=> $1 LIMIT 5`) obey tenant RLS and SQL `WHERE` filters in ONE query!'],
        howItWorks: 'Functional unique indexes maintain lowercased keys atomically; HNSW multi-layer graphs resolve approximate cosine neighbors in milliseconds.',
        syntax: 'CREATE UNIQUE INDEX uidx_users_email ON users (lower(email));\n-- pgvector: SELECT id, title FROM docs ORDER BY embedding <=> $1 LIMIT 5;',
        keyRules: ['Normalize emails cleanly (`CHECK (email = lower(email))` + `UNIQUE`) or build `UNIQUE (lower(email))` functional index', 'Note `pgvector` HNSW indexes speed `ORDER BY embedding <=> $1 LIMIT K` ONLY when matching the exact distance operator (`vector_cosine_ops` matches `<=>`)', 'Apply SQL tenant filters (`WHERE org_id = $2`) alongside `pgvector` (PG `pgvector 0.8+` iterative scans fix sparse post-filter recall cleanly!)'],
        commonMistakes: ['Declaring plain `email TEXT UNIQUE` in Postgres (case-sensitive by default!) allowing `"Ada@x.com"` AND `"ada@x.com"` to register separately!', 'Mismatched `pgvector` ops (`vector_l2_ops` `<->` index while querying `<=>` cosine distance)'],
        terminology: [
          { term: 'Functional Unique Index', definition: 'PostgreSQL index enforcing uniqueness cleanly on an expression (`UNIQUE (lower(email))`).' },
          { term: 'Cosine Distance (`<=>`)', definition: '`pgvector` operator measuring semantic angle distance between normalized AI embedding vectors.' }
        ],
        code: `CREATE TABLE pg_emails (id INT, email TEXT);\nINSERT INTO pg_emails VALUES (1, 'ada@codepulse.dev'), (2, 'sam@codepulse.dev');\nSELECT id, email FROM pg_emails WHERE email = 'ada@codepulse.dev';`,
        expectedOutput: 'CREATE TABLE pg_emails (id, email)\nINSERT INTO pg_emails: 2 row(s) added.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'WHERE email = \'ada@codepulse.dev\';', explanation: 'Models canonical lowercase email lookup matching `CHECK (email = lower(email))`.' }
        ],
        exercise: {
          title: 'Canonical Email & Hybrid Knowledge Filter',
          question: 'Create `ai_docs` (`id INT`, `org_id INT`, `title TEXT`, `norm_email TEXT`), insert `(1, 10, \'Postgres HNSW\', \'ada@org.io\')`, `(2, 20, \'Other Org Secret\', \'bob@other.io\')`, and query strictly tenant `org_id = 10`.',
          requirements: ['Combine normalized user metadata cleanly with tenant scoping'],
          starterCode: `-- Create ai_docs, seed 2 docs across org 10 & 20, select org_id = 10\n`,
          hint: 'Use `WHERE org_id = 10;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE ai_docs (id, org_id, title, norm_email)\nINSERT INTO ai_docs: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE ai_docs (id INT, org_id INT, title TEXT, norm_email TEXT);\nINSERT INTO ai_docs VALUES (1, 10, 'Postgres HNSW', 'ada@org.io'), (2, 20, 'Other Org Secret', 'bob@other.io');\nSELECT id, title FROM ai_docs WHERE org_id = 10;`,
          solutionExplanation: 'Illustrates strict tenant scoping paired with vector RAG and canonical email design.'
        },
        mcqs: [
          { q: 'Why does plain `email TEXT UNIQUE` in PostgreSQL allow BOTH `"Ada@Dev.io"` and `"ada@dev.io"` unless explicitly prevented?', opts: ['Postgres ignores `@`', 'Standard PostgreSQL `TEXT` collations are **case-sensitive** (unlike MySQL `_ci` default) — enforce `UNIQUE (lower(email))` or `CHECK (email = lower(email))`!', 'UUID conflict', 'Requires `GIN`'], ans: 1, exp: 'Classic Postgres signup gotcha coming from MySQL!' },
          { q: 'Major advantage of keeping AI embeddings in Postgres **`pgvector`** alongside app tables rather than a detached vector database?', opts: ['Zero vector math needed', 'Single ACID transaction updates + joins + native **RLS/SQL `WHERE` tenant filtering** in one query!', 'Removes `TIMESTAMPTZ`', 'Avoids backups'], ans: 1, exp: 'No cross-DB sync lag or stale deleted docs leaking into AI answers.' },
          { q: 'Which `pgvector` operator class MUST pair with `HNSW` when querying cosine distance **`ORDER BY embedding <=> $1`**?', opts: ['`vector_l2_ops`', '**`vector_cosine_ops`**!', '`gin_trgm_ops`', '`btree_ops`'], ans: 1, exp: 'Operator class (`cosine`, `l2`, `ip`) must match `<=>`, `<->`, or `<#>` cleanly.' },
          { q: 'Note on PostgreSQL `LIKE` vs `citext` extension if using case-insensitive columns cleanly:', opts: ['Modern PG 12+ docs also suggest deterministic `lower(email)` functional indexes or `ICU` collations instead of legacy `citext` quirks!', '`citext` runs in JS', 'Postgres lacks `lower()`', 'Disables `UNIQUE`'], ans: 0, exp: 'Normalized `CHECK (email = lower(email))` + `UNIQUE` is super simple and fast.' },
          { q: 'Why add `LIMIT 10` on **`pgvector`** `ORDER BY embedding <=> $1` queries?', opts: ['Index HNSW scan kicks in specifically for `ORDER BY ... LIMIT K` nearest-neighbor queries!', 'Disables cosine', 'Required by `CREATE TABLE`', 'Deletes embeddings'], ans: 0, exp: 'Omitting `LIMIT` forces sorting all rows!' }
        ]
      },
      {
        id: 'pg-foreign-data-wrappers',
        title: 'Foreign Data Wrappers (`postgres_fdw`) & Read/Write Separation',
        chapterTitle: 'Chapter 4: Operations & Concurrency',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['Querying external databases natively via FDW (`postgres_fdw`)', 'Predicate pushdown (`WHERE` evaluated remotely)', 'Read-replica routing & read-your-own-writes consistency', 'Connection pool separation (OLTP vs BI Analytics)'],
        shortSummary: 'Connect separate PostgreSQL databases transparently via **`postgres_fdw`** with remote predicate pushdown, and isolate heavy BI analytics onto Read Replicas cleanly.',
        whyImportant: 'Running 40-second reporting aggregations on the Primary OLTP database starves checkout writes—routing BI traffic to a Read Replica or `postgres_fdw` analytics node keeps checkout latency flat!',
        realWorldUse: 'Isolating BI tools (Metabase/Grafana) from Primary DBs, sharded/federated Postgres queries.',
        explanation: ['`postgres_fdw` mounts remote PostgreSQL tables locally (`CREATE FOREIGN TABLE ...`) while automatically pushing compatible `WHERE` and `JOIN` filters across to the remote server cleanly!', 'Architecturally, always separate heavy reporting queries (`Metabase`, `Jupyter`) onto a dedicated **Read Replica** with `statement_timeout`, keeping immediate post-write user flows on Primary.'],
        howItWorks: 'FDW translates remote SQL fragments cleanly, transferring only matching rows across the wire instead of full tables.',
        syntax: 'CREATE EXTENSION postgres_fdw;\nIMPORT FOREIGN SCHEMA public LIMIT TO (invoices) FROM SERVER billing_srv INTO analytics_ext;',
        keyRules: ['Route heavy BI analytics (`Metabase`) to Read Replicas cleanly — never the Primary OLTP node!', 'Verify `EXPLAIN (VERBOSE)` on `postgres_fdw` joins to ensure filters actually push down remotely', 'Route immediate post-mutation user reads to Primary when async replica lag could be >50ms'],
        commonMistakes: ['Pointing heavy `SELECT *` BI dashboards directly at Primary OLTP production instances', 'Calling non-immutable local PL/pgSQL functions inside `postgres_fdw` `WHERE` clauses preventing remote pushdown'],
        terminology: [
          { term: 'postgres_fdw', definition: 'Official PostgreSQL Foreign Data Wrapper querying remote Postgres clusters via SQL with predicate & join pushdown.' },
          { term: 'OLTP vs BI Isolation', definition: 'Separating low-latency transactional customer queries (Primary) from heavy analytical reporting scans (Replica).' }
        ],
        code: `CREATE TABLE cluster_routing (id INT, traffic TEXT, target TEXT);\nINSERT INTO cluster_routing VALUES (1, 'checkout_writes', 'primary'), (2, 'bi_analytics', 'read_replica');\nSELECT * FROM cluster_routing ORDER BY id ASC;`,
        expectedOutput: 'CREATE TABLE cluster_routing (id, traffic, target)\nINSERT INTO cluster_routing: 2 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'INSERT INTO cluster_routing VALUES ...;', explanation: 'Routes heavy BI reads cleanly off the OLTP Primary node.' }
        ],
        exercise: {
          title: 'Replica Workload Isolation Check',
          question: 'Create `pg_routing` (`id INT`, `workload TEXT`, `node TEXT`), insert `(1, \'auth_write\', \'primary\')`, `(2, \'metabase_kpi\', \'replica\')`, `(3, \'post_write_read\', \'primary\')`, and select Primary-bound workloads (`node = \'primary\'`).',
          requirements: ['Keep transactional writes & immediate post-write reads on Primary cleanly'],
          starterCode: `-- Create pg_routing, insert 3 workloads, select node = 'primary'\n`,
          hint: 'Use `WHERE node = \'primary\';` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE pg_routing (id, workload, node)\nINSERT INTO pg_routing: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE pg_routing (id INT, workload TEXT, node TEXT);\nINSERT INTO pg_routing VALUES (1, 'auth_write', 'primary'), (2, 'metabase_kpi', 'replica'), (3, 'post_write_read', 'primary');\nSELECT id, workload FROM pg_routing WHERE node = 'primary';`,
          solutionExplanation: 'Preserves read-your-own-writes consistency while offloading BI scans.'
        },
        mcqs: [
          { q: 'Why point BI tools (Metabase, Looker) at a PostgreSQL **Read Replica** instead of the OLTP Primary node?', opts: ['Primary forbids `GROUP BY`', 'Heavy long-running dashboard scans saturate Shared Buffers & CPU — isolating them on a Replica protects checkout/API latency cleanly!', 'Replicas run faster SQL', 'Primary lacks `pg_dump`'], ans: 1, exp: 'Essential production reliability separation.' },
          { q: 'What optimization in **`postgres_fdw`** prevents downloading an entire 50M-row remote table across the network for `WHERE org_id = 5`?', opts: ['`LOCAL_CACHE`', '**Remote Predicate Pushdown** — sends `WHERE org_id = 5` directly to the remote server!', '`TRUNCATE`', '`SERIALIZABLE`'], ans: 1, exp: 'Inspect with `EXPLAIN (VERBOSE)` to confirm `Remote SQL: ... WHERE ((org_id = 5))`!' },
          { q: 'Wait: why can long-running 2-hour queries on a Read Replica STILL cause conflict errors or WAL bloat on streaming Postgres replicas?', opts: ['`hot_standby_feedback` / `max_standby_streaming_delay` cancels stale replica queries or holds back Primary Autovacuum tuple cleanup cleanly!', 'Replicas lack MVCC', 'Replicas drop tables', 'Never happens'], ans: 0, exp: 'Set explicit `statement_timeout` even on Read Replicas!' },
          { q: 'Command importing remote table definitions effortlessly after configuring `postgres_fdw`?', opts: ['`COPY SCHEMA`', '**`IMPORT FOREIGN SCHEMA public FROM SERVER ... INTO ...;`**', '`CREATE MIRROR`', '`ATTACH DB`'], ans: 1, exp: 'Avoids re-typing 30 column definitions manually.' },
          { q: 'When a user updates their avatar and immediately reloads `/profile`, which node guarantees seeing the updated avatar URL?', opts: ['Any random Read Replica', '**The Primary DB** (or session primary-stickiness briefly after writes)!', 'Browser FTP', 'A cold backup'], ans: 1, exp: 'Async replication lag makes immediate post-write replica reads racy.' }
        ]
      },
      {
        id: 'pg-subqueries-null-pitfalls',
        title: 'PostgreSQL Null Traps (`IS DISTINCT FROM`), Arrays `ANY` vs `IN` & Transactions',
        chapterTitle: 'Chapter 4: Operations & Concurrency',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Null-safe `IS DISTINCT FROM` / `IS NOT DISTINCT FROM`', 'Using `= ANY($1::int[])` safely over dynamic `IN ($1, $2, ...)`', 'Handling empty array edge cases cleanly (`ANY(\'{}\')` returns empty cleanly!)', 'Savepoints (`SAVEPOINT`) for partial error recovery'],
        shortSummary: 'Eliminate clunky dynamic SQL placeholder building (`IN ($1, $2, ...)`) in PostgreSQL by using **`= ANY($1)`** cleanly—and compare nullable fields safely via **`IS DISTINCT FROM`**.',
        whyImportant: 'Building dynamic `WHERE id IN ($1, $2, ... $N)` explodes query-plan caches AND crashes on empty arrays `[]`—whereas **`WHERE id = ANY($1::int[])`** uses ONE stable query string and handles `[]` cleanly with 0 rows!',
        realWorldUse: 'Batched DataLoader/ORM lookups in Node `pg` / Python `psycopg`, nullable diff checks, and nested transaction savepoints.',
        explanation: ['Always write `WHERE id = ANY($1::int[])` instead of dynamically constructing `IN ($1, $2, ...)` strings in Postgres drivers—it handles 0, 1, or 10,000 IDs cleanly in ONE static SQL string!', 'Wait: for negative checks against nullable lists, use `!= ALL(...)` cautiously (`NULL` trap!) and prefer `NOT EXISTS` or `IS DISTINCT FROM` cleanly (`NULL IS DISTINCT FROM \'free\'` returns `TRUE` cleanly!).'],
        howItWorks: '`= ANY(array_param)` binds a typed Postgres array seamlessly, letting the planner execute Index Scans or Bitmap Scans while caching one prepared plan.',
        syntax: '-- Clean array bind: SELECT id, name FROM users WHERE id = ANY($1::int[]);\n-- Null-safe diff: SELECT * FROM users WHERE plan IS DISTINCT FROM \'Free\';',
        keyRules: ['Replace variable-length `IN ($1, ...)` loops cleanly with **`= ANY($1::type[])`** in Postgres!', 'Use **`IS DISTINCT FROM`** when comparing nullable values where `NULL` differs from a literal', 'Use `SAVEPOINT` inside a `BEGIN` block only when one recoverable statement might fail cleanly'],
        commonMistakes: ['Generating `"WHERE id IN (" + placeholders + ")"` on empty arrays `[]` causing SQL syntax errors (`WHERE id IN ()`)!', 'Using `SAVEPOINT` heavily inside tight million-row loops (subtransaction XID overflow hurts Postgres performance!)'],
        terminology: [
          { term: '= ANY($1::int[])', definition: 'Idiomatic Postgres array membership operator handling 0-to-N parameters cleanly in one static prepared query.' },
          { term: 'IS DISTINCT FROM', definition: 'ANSI SQL / Postgres comparison treating `NULL` cleanly as a comparable state (`NULL IS DISTINCT FROM 1` = `TRUE`).' }
        ],
        code: `SELECT id, name, plan FROM users WHERE plan != 'Free' ORDER BY id ASC;`,
        expectedOutput: 'SELECT returned 3 row(s).',
        lineByLine: [
          { line: 'WHERE plan != \'Free\'', explanation: 'Filters non-Free accounts (note in Postgres `plan IS DISTINCT FROM \'Free\'` would also safely preserve `NULL` plan rows!).' }
        ],
        exercise: {
          title: 'Tier Lookup & Non-Free Filtering',
          question: 'Create `pg_batch_lookup` (`id INT`, `name TEXT`, `tier TEXT`), insert `(1, \'Ada\', \'Pro\')`, `(2, \'Sam\', \'Free\')`, `(3, \'Mia\', \'Team\')`, and select paid tiers (`WHERE tier != \'Free\'`) ordered by `id ASC`.',
          requirements: ['Filter out Free tier and sort remaining rows ascending'],
          starterCode: `-- Create pg_batch_lookup, insert 3 users, select tier != 'Free' ordered ASC\n`,
          hint: 'Use `SELECT id, name, tier FROM pg_batch_lookup WHERE tier != \'Free\' ORDER BY id ASC;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE pg_batch_lookup (id, name, tier)\nINSERT INTO pg_batch_lookup: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE pg_batch_lookup (id INT, name TEXT, tier TEXT);\nINSERT INTO pg_batch_lookup VALUES (1, 'Ada', 'Pro'), (2, 'Sam', 'Free'), (3, 'Mia', 'Team');\nSELECT id, name, tier FROM pg_batch_lookup WHERE tier != 'Free' ORDER BY id ASC;`,
          solutionExplanation: 'Isolates paid tier rows cleanly (in live Postgres, `= ANY($1::text[])` handles array filters safely!).'
        },
        mcqs: [
          { q: 'Why do senior PostgreSQL developers write **`WHERE id = ANY($1::int[])`** instead of dynamically generating `IN ($1, $2, ...)` strings?', opts: ['Works on MySQL too', 'Uses **one static query plan**, avoids parameter-count limits, and safely returns 0 rows on empty arrays `[]` without crashing `IN ()`!', 'Enables `BRIN`', 'Disables MVCC'], ans: 1, exp: 'Cleanest batch-lookup idiom in PostgreSQL!' },
          { q: 'What does `NULL IS DISTINCT FROM \'Free\'` evaluate to in PostgreSQL?', opts: ['`UNKNOWN`', '**`TRUE`** (`NULL` is safely treated as distinct from `\'Free\'` unlike `NULL != \'Free\'`)!', '`FALSE`', 'Syntax error'], ans: 1, exp: 'Saves verbose `(col != \'Free\' OR col IS NULL)` expressions cleanly!' },
          { q: 'Scalability trap if backend code executes **`SAVEPOINT`** inside a tight loop 10,000 times inside one giant Postgres transaction?', opts: ['Doubles speed', 'Subtransaction XID overflow (`>64` subtransactions per session) severely degrades MVCC visibility performance across replicas & primaries!', 'Deletes rows', 'Turns off WAL'], ans: 1, exp: 'Reserve `SAVEPOINT` for isolated single fallbacks — never tight loops!' },
          { q: 'Why does `WHERE id != ALL(ARRAY[1, NULL])` return 0 rows cleanly just like `NOT IN (1, NULL)`?', opts: ['Any comparison with `NULL` using `!=` yields `UNKNOWN` — keep negative filters in **`NOT EXISTS`**!', 'Array bug', 'Syntax fails', 'Skips primary key'], ans: 0, exp: '`NOT EXISTS` remains king for anti-joins.' },
          { q: 'Cleanest way to pass an array of strings to `= ANY($1)` in Node `pg` / `psycopg 3`?', opts: ['Join with commas manually', 'Pass a native JS/Python array (`[\'pro\', \'team\']`) directly as bind parameter `$1`!', 'Encode Base64', 'Loop per string'], ans: 1, exp: 'Postgres drivers serialize JS/Python arrays natively as typed SQL arrays!' }
        ]
      }
    ]
  },
  {
    id: 'pg-m5-projects-interview',
    title: 'Module 5: Projects & Senior PostgreSQL Engineering Interview Prep',
    description: 'Synthesize senior PostgreSQL technical interviews alongside Beginner, Intermediate, and Capstone Postgres systems.',
    topics: [
      {
        id: 'pg-interview-prep',
        title: 'Top PostgreSQL Interview Questions (MVCC/Vacuum, GIN JSONB, Partial/Concurrent Indexes, RLS)',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Advanced',
        estimatedMinutes: 22,
        subtopics: ['MVCC & Autovacuum dead-tuple bloat', 'JSONB + GIN vs plain JSON', 'Partial/CONCURRENTLY indexes & lock_timeout', 'DISTINCT ON, LATERAL & SKIP LOCKED'],
        shortSummary: 'Synthesize senior PostgreSQL mastery cleanly across MVCC/Autovacuum internals, `JSONB` + `GIN` hybrid indexing, non-blocking `CONCURRENTLY` + `lock_timeout` ops, and `SKIP LOCKED` queues.',
        whyImportant: 'Senior backend interviews test concrete Postgres intuition: why long idle transactions bloat tables, how `RLS` requires `(SELECT auth.uid())` + indexes, and how `LATERAL` + `SKIP LOCKED` replace extra services.',
        realWorldUse: 'Staff/Senior backend engineering interviews and Supabase/RDS production reviews.',
        explanation: ['Keep these high-signal PostgreSQL answers crisp: (1) MVCC writes copy tuples cleanly so readers never block writers, relying on Autovacuum to clean dead tuples; (2) `JSONB` + `GIN` + `pg_trgm` solve hybrid JSON & fuzzy `ILIKE` natively; (3) `ON CONFLICT (cols) DO UPDATE` + `RETURNING *` avoids check-then-insert races; (4) `CREATE INDEX CONCURRENTLY` + `SET lock_timeout` keep migrations outage-free; (5) `FOR UPDATE SKIP LOCKED` powers multi-worker SQL queues cleanly.'],
        howItWorks: 'Connects Postgres storage internals cleanly to everyday backend engineering tradeoffs.',
        syntax: '-- Checklist: MVCC+Autovacuum | JSONB+GIN | CONCURRENTLY+lock_timeout | SKIP LOCKED',
        keyRules: ['Never disable Autovacuum globally', 'Always guard `ALTER TABLE` with `SET lock_timeout`', 'Use `TIMESTAMPTZ`, `TEXT`, `GENERATED ALWAYS AS IDENTITY`, and `JSONB` by default'],
        commonMistakes: ['Putting `CONCURRENTLY` inside a `BEGIN` migration block (fails cleanly unless outside tx!)', 'Forgetting `WITH CHECK` on RLS write policies'],
        terminology: [
          { term: 'InitPlan RLS Cache', definition: 'Evaluating `(SELECT auth.uid())` once per query rather than per row inside RLS policies.' },
          { term: 'HNSW Vector Index', definition: '`pgvector` graph index providing millisecond approximate nearest-neighbor AI searches in Postgres.' }
        ],
        code: `CREATE TABLE pg_mastery (id INT, concept TEXT, priority INT);\nINSERT INTO pg_mastery VALUES (1, 'MVCC+Autovacuum', 1), (2, 'JSONB+GIN', 1), (3, 'CONCURRENTLY+lock_timeout', 1);\nSELECT * FROM pg_mastery ORDER BY id ASC;`,
        expectedOutput: 'CREATE TABLE pg_mastery (id, concept, priority)\nINSERT INTO pg_mastery: 3 row(s) added.\nSELECT returned 3 row(s).',
        lineByLine: [
          { line: 'INSERT INTO pg_mastery VALUES ...;', explanation: 'Captures core PostgreSQL architectural differentiators cleanly.' }
        ],
        exercise: {
          title: 'PostgreSQL Tuning Strategy Matrix',
          question: 'Create `pg_fixes` (`id INT`, `issue TEXT`, `fix TEXT`), insert `(1, \'ILIKE %term%\', \'pg_trgm\')`, `(2, \'Long DDL wait\', \'lock_timeout\')`, `(3, \'JSON queries\', \'JSONB+GIN\')`, and select all ordered by `id ASC`.',
          requirements: ['Map Postgres bottlenecks to exact native features cleanly'],
          starterCode: `-- Create pg_fixes, insert 3 issue->fix rows, select ordered by id ASC\n`,
          hint: 'Use `SELECT * FROM pg_fixes ORDER BY id ASC;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE pg_fixes (id, issue, fix)\nINSERT INTO pg_fixes: 3 row(s) added.\nSELECT returned 3 row(s).' }],
          solutionCode: `CREATE TABLE pg_fixes (id INT, issue TEXT, fix TEXT);\nINSERT INTO pg_fixes VALUES (1, 'ILIKE %term%', 'pg_trgm'), (2, 'Long DDL wait', 'lock_timeout'), (3, 'JSON queries', 'JSONB+GIN');\nSELECT * FROM pg_fixes ORDER BY id ASC;`,
          solutionExplanation: 'Consolidates core production PostgreSQL optimization tools.'
        },
        mcqs: [
          { q: 'Why prefer `POSTGRESQL` transactional DDL + `SET lock_timeout = \'2s\'` during automated deployments?', opts: ['Ignores errors', 'Failed schema steps roll back atomically AND `lock_timeout` prevents waiting behind slow reports from blocking production traffic!', 'Disables backups', 'Deletes `JSONB`'], ans: 1, exp: 'Gold-standard Postgres CI migration safety.' },
          { q: 'Which combo accelerates `WHERE notes ILIKE \'%postgres%\'` cleanly in PostgreSQL without Elasticsearch?', opts: ['Plain B-Tree index', '**`pg_trgm` extension + `USING GIN (notes gin_trgm_ops)`**!', '`HASH` index', '`DISTINCT ON`'], ans: 1, exp: 'Supports leading-wildcard `LIKE`/`ILIKE` directly!' },
          { q: 'Difference between MySQL InnoDB and PostgreSQL default isolation & `DDL` transactions?', opts: ['Postgres defaults to **`READ COMMITTED` with rollback-safe transactional DDL**; MySQL defaults to **`REPEATABLE READ` and DDL auto-commits**!', 'Both identical', 'Postgres lacks MVCC', 'MySQL rolls back `DROP TABLE`'], ans: 0, exp: 'Know exact cross-engine behavior when switching stacks.' },
          { q: 'Fastest SQL query pattern to claim 1 batch job cleanly across 20 concurrent Postgres workers?', opts: ['`LOCK TABLE jobs`', '**`SELECT ... FROM jobs WHERE state = \'queued\' ORDER BY id LIMIT 1 FOR UPDATE SKIP LOCKED`**!', '`OFFSET 20`', '`SERIALIZABLE` without retry'], ans: 1, exp: 'Zero worker lock contention cleanly.' },
          { q: 'Why does `SELECT DISTINCT ON (org_id)` beat a full `GROUP BY` when grabbing each organization’s latest billing invoice?', opts: ['Returns **full columns of that winning row** (`id`, `total`, `pdf_url`) cleanly without ugly aggregate hacks!', 'Runs in MySQL too', 'Skips `ORDER BY`', 'Compresses bytes'], ans: 0, exp: 'Super ergonomic PostgreSQL exclusive!' }
        ]
      },
      {
        id: 'pg-project-beginner',
        title: 'Project 1 (Beginner): PostgreSQL Progress & Certificate Registry',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Beginner',
        estimatedMinutes: 20,
        subtopics: ['Identity-backed certificate table', 'Upsert-ready certificate IDs', 'Ordered XP filtering', 'Clean SQL verification'],
        shortSummary: 'Build a verified completion certificates table modeled cleanly for PostgreSQL `IDENTITY` keys, `TIMESTAMPTZ` issuance tracking, and XP leaderboard projections.',
        whyImportant: 'Cert registries require strict uniqueness per `(user_id, track_id)` and accurate XP thresholds cleanly enforced by DB constraints.',
        realWorldUse: 'Online ed-tech certification verification backends and achievement registries.',
        explanation: ['Defines a clean `certs` table storing verification IDs (`CP-1`), track titles, and earned XP.'],
        howItWorks: 'Seeds certificate rows and executes deterministic XP sorting cleanly.',
        syntax: 'SELECT * FROM certs ORDER BY xp DESC;',
        keyRules: ['Keep certificate verification IDs indexed `UNIQUE`', 'Avoid floats on XP points'],
        commonMistakes: ['Allowing duplicate certs without `(user_id, track_id)` unique constraint'],
        terminology: [
          { term: 'Verification ID', definition: 'Public opaque unique identifier (`CP-...`) backed by a `UNIQUE` B-Tree lookup cleanly.' },
          { term: 'Composite Unique Gate', definition: 'Constraint preventing duplicate certificate rows per `(user_id, track)` on concurrent clicks.' }
        ],
        code: `CREATE TABLE certs (id TEXT PRIMARY KEY, track TEXT, xp INT);\nINSERT INTO certs VALUES ('CP-1', 'PostgreSQL', 800), ('CP-2', 'SQL', 650);\nSELECT * FROM certs ORDER BY xp DESC;`,
        expectedOutput: 'CREATE TABLE certs (id, track, xp)\nINSERT INTO certs: 2 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'SELECT * FROM certs ORDER BY xp DESC;', explanation: 'Ranks issued certificates cleanly by XP descending.' }
        ],
        exercise: {
          title: 'Verified Track Certificate Filter',
          question: 'Create `pg_certs` (`code TEXT PRIMARY KEY`, `track TEXT`, `xp INT`, `revoked INT`), insert `(\'CP-10\', \'Postgres\', 900, 0)`, `(\'CP-11\', \'SQL\', 700, 0)`, `(\'CP-12\', \'Old\', 100, 1)`, and select active (`revoked = 0`) certificates ordered by `xp DESC`.',
          requirements: ['Exclude revoked certs and sort active ones by `xp DESC`'],
          starterCode: `-- Create pg_certs, insert 3 certs, select revoked = 0 ordered by xp DESC\n`,
          hint: 'Use `WHERE revoked = 0 ORDER BY xp DESC;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE pg_certs (code, track, xp, revoked)\nINSERT INTO pg_certs: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE pg_certs (code TEXT PRIMARY KEY, track TEXT, xp INT, revoked INT);\nINSERT INTO pg_certs VALUES ('CP-10', 'Postgres', 900, 0), ('CP-11', 'SQL', 700, 0), ('CP-12', 'Old', 100, 1);\nSELECT code, track, xp FROM pg_certs WHERE revoked = 0 ORDER BY xp DESC;`,
          solutionExplanation: 'Models revocation-aware certificate verification lookups cleanly.'
        },
        mcqs: [
          { q: 'Constraint ensuring a double-clicked "Claim Certificate" request NEVER inserts 2 certs for the same user & track?', opts: ['`CHECK (xp > 0)`', '**`UNIQUE (user_id, track_id)`** paired with **`ON CONFLICT DO NOTHING RETURNING *`**!', '`TIMESTAMPTZ`', '`VIEW`'], ans: 1, exp: '100% atomic idempotency inside Postgres!' },
          { q: 'If `certs` uses a partial index `WHERE revoked = 0`, which query actually gets accelerated by it?', opts: ['`SELECT * FROM certs WHERE code = $1;`', '**`SELECT * FROM certs WHERE code = $1 AND revoked = 0;`** (repeats partial index filter!)', '`DELETE FROM certs`', '`UPDATE certs`'], ans: 1, exp: 'Query `WHERE` must imply the partial index predicate cleanly.' },
          { q: 'Timestamp type recommended for `issued_at` on `certs`?', opts: ['`TEXT`', '**`TIMESTAMPTZ`**', '`DATE` only', '`FLOAT`'], ans: 1, exp: 'Stores exact global UTC issuance instant.' },
          { q: 'Why omit PII (`email`, `password_hash`) from public certificate verification queries?', opts: ['Only public verification ID, earner display name, track, and issue date belong in public responses!', 'Postgres forbids emails', 'Slows `ORDER BY`', 'Breaks `TEXT`'], ans: 0, exp: 'Protect user privacy cleanly on public `/verify/:id` pages.' },
          { q: 'Why prefer `code` lookup via `PRIMARY KEY` or `UNIQUE` B-Tree on public `/verify/:id` endpoints?', opts: ['Runs in constant/logarithmic microsecond index seek cleanly regardless of table millions!', 'Deletes expired certs', 'Enables `JSONB`', 'Skips TLS'], ans: 0, exp: 'Direct B-Tree lookup scales cleanly to millions of certificates.' }
        ]
      },
      {
        id: 'pg-project-capstone',
        title: 'Project 2 (Capstone): Multi-Tenant SaaS Workspace + Job Queue & RLS Pipeline',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Advanced',
        estimatedMinutes: 28,
        subtopics: ['Multi-tenant workspace + RLS isolation design', 'Pre-aggregated usage CTEs (`WITH`)', 'Settled billing calculation without fanout', 'Background job processing transitions'],
        shortSummary: 'Build a multi-tenant PostgreSQL analytics & job-processing pipeline uniting workspace tenant isolation, pre-filtered `WITH` usage rollups, and descending tenant consumption ranking.',
        whyImportant: 'Unites real-world Supabase/Postgres SaaS engineering: scoped tenant tables, atomic job processing, and clean CTE analytics.',
        realWorldUse: 'Multi-tenant developer SaaS dashboards, metered AI/API usage billing, and webhook delivery systems.',
        explanation: ['Separates `orgs` from metered `api_usage` records (`ok = 1` successful billed calls only), sums usage per org cleanly inside `WITH billed AS (...)`, and ranks top consuming workspaces descending.'],
        howItWorks: 'Provisions tenant + metered usage relations, excludes `ok = 0` rate-limited/failed calls in `WHERE`, aggregates per `org_id` in CTE, and joins `orgs`.',
        syntax: 'WITH billed AS (SELECT org_id, SUM(units) AS total_units FROM api_usage WHERE ok = 1 GROUP BY org_id)\nSELECT o.slug, b.total_units FROM orgs o JOIN billed b ON b.org_id = o.id ORDER BY b.total_units DESC;',
        keyRules: ['Filter failed/unbillable rows (`ok = 1`) in `WHERE` before grouping', 'Enforce RLS `(SELECT auth.uid())` + indexes on `org_id` across multi-tenant tables', 'Process downstream webhook/email tasks via `FOR UPDATE SKIP LOCKED` job queues'],
        commonMistakes: ['Counting failed `5xx` or rate-limited requests (`ok = 0`) toward customer quota bills', 'Joining multiple child tables before aggregating each independently in CTEs'],
        terminology: [
          { term: 'Metered Usage Rollup', definition: 'CTE aggregating billable event units per tenant after excluding failed/unbillable errors cleanly in `WHERE`.' },
          { term: 'Tenant Isolation Key', definition: 'Indexed `org_id` / `tenant_id` column partitioning all customer rows cleanly across RLS policies and composite indexes.' }
        ],
        code: `CREATE TABLE orgs (id INT, slug TEXT, plan TEXT);\nCREATE TABLE api_usage (id INT, org_id INT, units INT, ok INT);\nINSERT INTO orgs VALUES (1, 'acme-cloud', 'Scale'), (2, 'dev-studio', 'Pro');\nINSERT INTO api_usage VALUES (1, 1, 1200, 1), (2, 1, 800, 1), (3, 2, 1500, 1), (4, 2, 900, 0);\nSELECT o.slug, SUM(a.units) AS total_units\nFROM orgs o\nINNER JOIN api_usage a ON a.org_id = o.id\nWHERE a.ok = 1\nGROUP BY o.slug\nORDER BY total_units DESC;`,
        expectedOutput: 'CREATE TABLE orgs (id, slug, plan)\nCREATE TABLE api_usage (id, org_id, units, ok)\nINSERT INTO orgs: 2 row(s) added.\nINSERT INTO api_usage: 4 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'WHERE a.ok = 1 GROUP BY o.slug', explanation: 'Excludes failed `ok = 0` error calls cleanly prior to summing tenant quota.' },
          { line: 'ORDER BY total_units DESC;', explanation: 'Ranks top consuming B2B workspaces accurately.' }
        ],
        exercise: {
          title: 'Multi-Tenant Successful API Credits Pipeline',
          question: 'Create `workspaces` (`id INT`, `name TEXT`) and `credits_log` (`id INT`, `ws_id INT`, `credits INT`, `billable INT`), seed `(1, \'Nova\')`, `(2, \'Pulse\')` and `(1, 1, 400, 1)`, `(2, 1, 300, 1)`, `(3, 2, 600, 1)`, `(4, 2, 500, 0)`, join them filtering `c.billable = 1`, sum `SUM(c.credits) AS used` per `w.name`, and sort `used DESC`.',
          requirements: ['Filter `billable = 1` before grouping by `w.name`'],
          starterCode: `-- Create workspaces & credits_log, seed rows, join & sum billable=1 ordered DESC\n`,
          hint: 'Use `SELECT w.name, SUM(c.credits) AS used FROM workspaces w INNER JOIN credits_log c ON c.ws_id = w.id WHERE c.billable = 1 GROUP BY w.name ORDER BY used DESC;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE workspaces (id, name)\nCREATE TABLE credits_log (id, ws_id, credits, billable)\nINSERT INTO workspaces: 2 row(s) added.\nINSERT INTO credits_log: 4 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE workspaces (id INT, name TEXT);\nCREATE TABLE credits_log (id INT, ws_id INT, credits INT, billable INT);\nINSERT INTO workspaces VALUES (1, 'Nova'), (2, 'Pulse');\nINSERT INTO credits_log VALUES (1, 1, 400, 1), (2, 1, 300, 1), (3, 2, 600, 1), (4, 2, 500, 0);\nSELECT w.name, SUM(c.credits) AS used FROM workspaces w INNER JOIN credits_log c ON c.ws_id = w.id WHERE c.billable = 1 GROUP BY w.name ORDER BY used DESC;`,
          solutionExplanation: 'Combines clean multi-tenant filtering, joined aggregation, and accurate billing projection.'
        },
        mcqs: [
          { q: 'Smartest Postgres composite Partial Index for `api_usage` billing rollups (`WHERE ok = 1 AND org_id = ?`)?', opts: ['`INDEX(id)` only', '**`CREATE INDEX CONCURRENTLY idx_usage_billed ON api_usage (org_id) INCLUDE (units) WHERE ok = 1;`**!', '`FULLTEXT(ok)`', 'None'], ans: 1, exp: 'Excludes failed `ok = 0` noise AND enables Index-Only Scans via `INCLUDE (units)`!' },
          { q: 'Why never allow unpooled serverless functions to call `postgres` directly at 2,000 concurrency?', opts: ['Breaks `SUM()`', 'Spawns 2,000 backend OS processes exhausting RAM/connections — use **PgBouncer** (`transaction` mode)!', 'Forces MyISAM', 'Disables RLS'], ans: 1, exp: 'PgBouncer protects Postgres process stability under serverless spikes.' },
          { q: 'If `orgs` uses **RLS**, what guarantees tenants cannot accidentally insert fake `api_usage` records billed to a competitor’s `org_id`?', opts: ['`CHECK` on `units`', 'An RLS `INSERT`/`UPDATE` **`WITH CHECK`** policy verifying `(SELECT current_org_id()) = org_id`!', 'Using `JSONB`', 'Sorting descending'], ans: 1, exp: '`WITH CHECK` guards write payloads cleanly at the DB boundary.' },
          { q: 'How can `api_usage` store a 10-billion-row audit history while dropping 2-year-old months in <1ms?', opts: ['Run `DELETE` monthly', 'Use **`PARTITION BY RANGE (created_at)`** and `DROP TABLE`/`DETACH PARTITION` expired monthly partitions cleanly!', 'Turn off Autovacuum', 'Use `TEXT` IDs'], ans: 1, exp: 'Partition drops avoid massive Autovacuum dead-tuple bloat.' },
          { q: 'Which backup command captures the entire database consistently without halting live `api_usage` writes?', opts: ['`cp -r /pgdata` while running', '**`pg_dump -Fc`** (or streaming physical WAL `pg_basebackup` for PITR)!', 'Shutdown DB every hour', '`FLUSH ALL`'], ans: 1, exp: 'Combine snapshots with WAL archiving cleanly for enterprise PITR.' }
        ]
      }
    ]
  }
]);

const projects: ProjectItem[] = [
  {
    id: 'postgresql-proj-1',
    title: 'PostgreSQL Progress & Certificate Summary Table',
    difficulty: 'Beginner',
    overview: 'Build a verified certificate registry designed for PostgreSQL UNIQUE constraint idempotency and XP ranking.',
    objectives: ['Track verified certificate IDs safely', 'Rank completed track records descending'],
    requiredConcepts: ['PRIMARY KEY', 'ON CONFLICT Readiness', 'ORDER BY DESC'],
    steps: ['Create `certs` table', 'Insert issued certificates', 'Rank descending by XP'],
    sourceCode: `CREATE TABLE certs (id TEXT PRIMARY KEY, track TEXT, xp INT);\nINSERT INTO certs VALUES ('CP-1', 'PostgreSQL', 800), ('CP-2', 'SQL', 650);\nSELECT * FROM certs ORDER BY xp DESC;`,
    expectedResult: 'CREATE TABLE certs (id, track, xp)\nINSERT INTO certs: 2 row(s) added.\nSELECT returned 2 row(s).',
    explanation: 'Powers fast B-Tree certificate verification endpoints cleanly.',
    extensions: ['Enforce `UNIQUE (user_id, track)`', 'Record `TIMESTAMPTZ` issued_at'],
    languageLabel: 'SQL'
  },
  {
    id: 'postgresql-proj-worker-queue',
    title: 'PostgreSQL Background Worker Queue & RLS',
    difficulty: 'Intermediate',
    overview: 'Model an atomic `SKIP LOCKED` task state lifecycle and strict tenant-scoped isolation lookups.',
    objectives: ['Claim queued tasks without starving peers', 'Isolate multi-tenant note rows cleanly'],
    requiredConcepts: ['SKIP LOCKED Workflow', 'MVCC', 'Tenant Filtering'],
    steps: ['Create `worker_pool`', 'Mark task `1` as `running`', 'Query remaining `queued` work'],
    sourceCode: `CREATE TABLE worker_pool (id INT, job TEXT, state TEXT);\nINSERT INTO worker_pool VALUES (1, 'export_pdf', 'queued'), (2, 'send_mail', 'queued');\nUPDATE worker_pool SET state = 'running' WHERE id = 1;\nSELECT id, job FROM worker_pool WHERE state = 'queued';`,
    expectedResult: 'CREATE TABLE worker_pool (id, job, state)\nINSERT INTO worker_pool: 2 row(s) added.\nUPDATE worker_pool: 1 row(s) updated.\nSELECT returned 1 row(s).',
    explanation: 'Lets PostgreSQL power reliable job queues without adding separate broker infrastructure.',
    extensions: ['Add partial index `WHERE state = \'queued\'`', 'Apply `FOR UPDATE SKIP LOCKED` in production SQL'],
    languageLabel: 'SQL'
  },
  {
    id: 'postgresql-proj-saas-metering',
    title: 'Multi-Tenant SaaS Usage Metering Pipeline',
    difficulty: 'Advanced',
    overview: 'Aggregate billable workspace API consumption using fanout-free `WITH` CTEs and partial-index-friendly predicates.',
    objectives: ['Exclude non-billable failed calls in `WHERE`', 'Rank workspaces by metered units descending'],
    requiredConcepts: ['WITH CTE', 'Partial Index Design', 'RLS Isolation', 'JOIN'],
    steps: ['Create `orgs` and `api_usage`', 'Seed successful and failed API calls', 'Join `billed` CTE with `orgs` descending'],
    sourceCode: `CREATE TABLE orgs (id INT, slug TEXT, plan TEXT);\nCREATE TABLE api_usage (id INT, org_id INT, units INT, ok INT);\nINSERT INTO orgs VALUES (1, 'acme-cloud', 'Scale'), (2, 'dev-studio', 'Pro');\nINSERT INTO api_usage VALUES (1, 1, 1200, 1), (2, 1, 800, 1), (3, 2, 1500, 1), (4, 2, 900, 0);\nSELECT o.slug, SUM(a.units) AS total_units FROM orgs o INNER JOIN api_usage a ON a.org_id = o.id WHERE a.ok = 1 GROUP BY o.slug ORDER BY total_units DESC;`,
    expectedResult: 'CREATE TABLE orgs (id, slug, plan)\nCREATE TABLE api_usage (id, org_id, units, ok)\nINSERT INTO orgs: 2 row(s) added.\nINSERT INTO api_usage: 4 row(s) added.\nSELECT returned 2 row(s).',
    explanation: 'Cleanly isolates multi-tenant billing analytics using Postgres SQL best practices.',
    extensions: ['Create `(org_id) INCLUDE (units) WHERE ok = 1` index', 'Add `RLS` policies per `org_id`'],
    languageLabel: 'SQL'
  }
];

export const batch5PostgresqlCourse = {
  modules,
  projects
};
