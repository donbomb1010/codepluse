import type { ProjectItem } from '../../../types/curriculum';
import { buildRichCourseModules } from '../richTopicBuilder';

const modules = buildRichCourseModules('SQL', 'sql', [
  {
    id: 'mysql-m1-foundations',
    title: 'Module 1: MySQL 8 Architecture, InnoDB Storage & Schema Types',
    description: 'Understand MySQL client-server connections, InnoDB clustered B-Tree storage, utf8mb4 Unicode, strict SQL modes, and exact data types.',
    topics: [
      {
        id: 'mysql-intro-setup',
        title: 'MySQL 8 Architecture, Connection Pooling & SQL_MODE Strictness',
        chapterTitle: 'Chapter 1: MySQL Foundations',
        difficulty: 'Beginner',
        estimatedMinutes: 14,
        subtopics: ['MySQL 8 server layers (Parser, Optimizer, Storage Engines)', 'STRICT_TRANS_TABLES SQL mode rejecting bad dates/truncation', 'Connection pooling (`mysql2` / HikariCP) vs idle exhaustion', 'Docker & local MySQL CLI quick setup'],
        shortSummary: 'Learn MySQL 8’s pluggable server architecture, enable `STRICT_TRANS_TABLES` to catch silent truncation bugs, and pool connections cleanly.',
        whyImportant: 'Older MySQL setups with permissive SQL modes silently turned invalid dates into `0000-00-00` and clipped strings instead of failing cleanly—and opening unbounded connections crashes MySQL `max_connections`.',
        realWorldUse: 'Web SaaS backends (Node `mysql2`, PHP Laravel, Java Spring Boot), LAMP/LEMP stacks, and read-replica architectures.',
        explanation: ['MySQL separates SQL parsing/optimization cleanly from its pluggable Storage Engine layer—where **InnoDB** is default in modern MySQL 8+. Unlike legacy MyISAM, InnoDB supports full ACID transactions, MVCC, crash recovery, and foreign keys.', 'Keep `STRICT_TRANS_TABLES` / `STRICT_ALL_TABLES` enabled (default in MySQL 8.0) so overflowed integers or invalid `' + "'2026-02-31'" + '` dates raise errors instead of silently mutating values.'],
        howItWorks: 'The MySQL server manages one thread per connection via the Connection Pool, compiles queries through the Optimizer, and delegates row/index reads to InnoDB buffer pool pages.',
        syntax: 'SET SESSION sql_mode = \'STRICT_TRANS_TABLES,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO\';\nSELECT id, name FROM users LIMIT 5;',
        keyRules: ['Verify `ONLY_FULL_GROUP_BY` and `STRICT_TRANS_TABLES` stay enabled in MySQL 8+ `sql_mode`', 'Reuse pooled connections (`waitForConnections: true, connectionLimit: 10`) rather than spawning unclosed TCP clients', 'Always choose InnoDB over deprecated MyISAM'],
        commonMistakes: ['Disabling `ONLY_FULL_GROUP_BY` blindly instead of fixing ambiguous `GROUP BY` queries', 'Opening fresh unpooled MySQL TCP connections inside every serverless handler hitting `Too many connections`'],
        terminology: [
          { term: 'InnoDB Buffer Pool', definition: 'Configurable RAM cache (`innodb_buffer_pool_size`) holding hot table/index pages in memory.' },
          { term: 'STRICT_TRANS_TABLES', definition: 'SQL mode rejecting out-of-range numbers or invalid dates with errors rather than silent truncation.' }
        ],
        code: `SELECT id, name, plan FROM users WHERE active = true ORDER BY id ASC LIMIT 3;`,
        expectedOutput: 'SELECT returned 3 row(s).',
        lineByLine: [
          { line: 'SELECT id, name, plan FROM users WHERE active = true', explanation: 'Executes a clean projected lookup against active accounts.' }
        ],
        exercise: {
          title: 'Active Account Connection Health Query',
          question: 'Create `mysql_nodes` (`id INT`, `role TEXT`, `healthy INT`), insert `(1, \'primary\', 1)` and `(2, \'replica\', 1)`, and query healthy nodes.',
          requirements: ['Filter active MySQL cluster nodes cleanly'],
          starterCode: `-- Create mysql_nodes, seed primary and replica, select healthy = 1\n`,
          hint: 'Use `WHERE healthy = 1;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE mysql_nodes (id, role, healthy)\nINSERT INTO mysql_nodes: 2 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE mysql_nodes (id INT, role TEXT, healthy INT);\nINSERT INTO mysql_nodes VALUES (1, 'primary', 1), (2, 'replica', 1);\nSELECT id, role FROM mysql_nodes WHERE healthy = 1;`,
          solutionExplanation: 'Verifies active MySQL server topology state.'
        },
        mcqs: [
          { q: 'Why keep `STRICT_TRANS_TABLES` enabled in MySQL 8 `sql_mode`?', opts: ['Makes queries shorter', 'Causes out-of-range values and invalid dates (`2026-02-30`) to fail loudly instead of silently corrupting into truncated values or `0000-00-00`!', 'Switches storage to MyISAM', 'Disables indexes'], ans: 1, exp: 'Silent truncation bugs destroy data integrity quietly.' },
          { q: 'Why does MySQL 8 enable `ONLY_FULL_GROUP_BY` by default?', opts: ['Blocks non-deterministic `SELECT` columns missing from `GROUP BY` or aggregates!', 'Disallows `COUNT(*)`', 'Requires `ORDER BY`', 'Limits `JOIN`s to 2'], ans: 0, exp: 'Prevents returning arbitrary random values inside grouped reports.' },
          { q: 'Primary danger of opening a fresh `mysql.createConnection()` inside every API route in serverless/web servers?', opts: ['Breaks `DECIMAL`', 'Exhausts `max_connections` cleanly and adds expensive TLS/TCP handshake latency!', 'Deletes `AUTO_INCREMENT`', 'Forces full table scans'], ans: 1, exp: 'Use connection pooling (or pooled proxy like ProxySQL / PlanetScale HTTP).' },
          { q: 'Which RAM buffer holds hot InnoDB data & index pages cleanly for microsecond reads?', opts: ['`key_buffer_size` (MyISAM!)', '**`innodb_buffer_pool_size`** (typically ~60–75% of dedicated DB RAM)!', '`query_cache_size` (removed in 8.0!)', '`tmp_table_size` only'], ans: 1, exp: 'MySQL 8 removed the legacy Query Cache completely due to global mutex contention!' },
          { q: 'What happened to the old MySQL global Query Cache in MySQL 8.0?', opts: ['Doubled in size', '**Removed completely** due to heavy mutex contention on write-heavy workloads — use Redis/app caching + InnoDB Buffer Pool!', 'Renamed to `STRICT`', 'Moved to MyISAM'], ans: 1, exp: 'Great MySQL 8 architecture interview point.' }
        ]
      },
      {
        id: 'mysql-innodb',
        title: 'InnoDB Engine Internals, Clustered Primary Keys & utf8mb4',
        chapterTitle: 'Chapter 1: MySQL Foundations',
        difficulty: 'Beginner',
        estimatedMinutes: 16,
        subtopics: ['InnoDB vs legacy MyISAM', 'Clustered index on PRIMARY KEY!', 'utf8mb4 vs buggy 3-byte utf8mb3', 'Choosing sequential INT/BIGINT vs random UUID PKs'],
        shortSummary: 'Understand why InnoDB **clusters physical table rows directly inside its Primary Key B-Tree**, and why `utf8mb4` is mandatory over legacy `utf8`.',
        whyImportant: 'In InnoDB, every secondary index stores the **Primary Key value** at its leaves—so huge random `CHAR(36)` UUIDv4 PKs bloat ALL secondary indexes and cause random page splits!',
        realWorldUse: 'High-throughput SaaS primary keys, emoji-safe international chat tables, and clustered table design.',
        explanation: ['InnoDB organizes the actual table rows physically sorted inside its **Clustered Index** (the `PRIMARY KEY`). Random UUIDv4 PKs scatter inserts randomly across B-Tree pages causing buffer pool churn, whereas sequential `BIGINT AUTO_INCREMENT` (or time-ordered `UUIDv7` stored as `BINARY(16)`) appends smoothly!', 'Always declare `CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci` so 4-byte emojis and all Unicode languages store without `Incorrect string value` crashes.'],
        howItWorks: 'Secondary index lookups first traverse the secondary B-Tree to find the `PRIMARY KEY`, then perform a clustered key lookup (unless covered by the secondary index!).',
        syntax: 'CREATE TABLE posts (id BIGINT PRIMARY KEY AUTO_INCREMENT, title VARCHAR(200)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;',
        keyRules: ['ALWAYS use `InnoDB` and `utf8mb4` explicitly (never legacy 3-byte `utf8`/`utf8mb3`)', 'Keep `PRIMARY KEY`s compact and monotonic (`BIGINT AUTO_INCREMENT` or binary `UUIDv7`) so secondary indexes stay small', 'Remember secondary indexes implicitly embed the `PRIMARY KEY` columns automatically'],
        commonMistakes: ['Using legacy `CHARSET=utf8` (alias for 3-byte `utf8mb3`) and crashing when users submit 🚀 emojis', 'Using `VARCHAR(36)` random UUIDv4 as `PRIMARY KEY` alongside 6 secondary indexes (massive disk + cache bloat!)'],
        terminology: [
          { term: 'Clustered Index', definition: 'In InnoDB, the Primary Key B-Tree itself stores full table row data cleanly sorted at its leaf nodes.' },
          { term: 'utf8mb4', definition: 'Full 4-byte UTF-8 Unicode MySQL character set supporting all international scripts and emojis.' }
        ],
        code: `CREATE TABLE engines (id INT, engine_name TEXT, charset TEXT);\nINSERT INTO engines VALUES (1, 'InnoDB', 'utf8mb4');\nSELECT * FROM engines;`,
        expectedOutput: 'CREATE TABLE engines (id, engine_name, charset)\nINSERT INTO engines: 1 row(s) added.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'INSERT INTO engines VALUES (1, \'InnoDB\', \'utf8mb4\');', explanation: 'Captures the mandatory default engine and charset pair in MySQL 8+.' }
        ],
        exercise: {
          title: 'InnoDB & utf8mb4 Table Inspection',
          question: 'Create `mysql_tables` (`id INT`, `tbl TEXT`, `engine TEXT`, `charset TEXT`), insert `(1, \'users\', \'InnoDB\', \'utf8mb4\')` and `(2, \'legacy\', \'MyISAM\', \'utf8mb3\')`, and select only rows with `engine = \'InnoDB\' AND charset = \'utf8mb4\'`.',
          requirements: ['Filter compliant InnoDB + utf8mb4 table entries'],
          starterCode: `-- Create mysql_tables, seed 2 rows, filter InnoDB & utf8mb4\n`,
          hint: 'Filter using `WHERE engine = \'InnoDB\' AND charset = \'utf8mb4\';`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE mysql_tables (id, tbl, engine, charset)\nINSERT INTO mysql_tables: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE mysql_tables (id INT, tbl TEXT, engine TEXT, charset TEXT);\nINSERT INTO mysql_tables VALUES (1, 'users', 'InnoDB', 'utf8mb4'), (2, 'legacy', 'MyISAM', 'utf8mb3');\nSELECT id, tbl FROM mysql_tables WHERE engine = 'InnoDB' AND charset = 'utf8mb4';`,
          solutionExplanation: 'Enforces modern ACID + 4-byte Unicode storage conventions.'
        },
        mcqs: [
          { q: 'Default MySQL storage engine supporting ACID transactions, row-level locking, crash recovery, and Foreign Keys?', opts: ['**InnoDB**', 'MyISAM', 'MEMORY', 'ARCHIVE'], ans: 0, exp: 'MyISAM uses coarse table locks and lacks ACID/foreign keys; always use InnoDB.' },
          { q: 'Why does historic MySQL `utf8` fail with `Incorrect string value` when users type emojis 🚀 or certain CJK characters?', opts: ['Only `TEXT` allows symbols', 'Legacy `utf8` (`utf8mb3`) capped characters at **3 bytes**; always specify **`utf8mb4`** for full 4-byte UTF-8!', 'Emojis require `BLOB`', 'SQL strips icons'], ans: 1, exp: '`utf8mb4` is standard default in MySQL 8.0+.' },
          { q: 'How does InnoDB physically store table rows (`Clustered Index`)?', opts: ['Unordered heap file', 'Rows live **sorted directly inside the `PRIMARY KEY` B-Tree leaves**!', 'Stored in RAM only', 'CSV partitions'], ans: 1, exp: 'Primary key lookups take just 1 B-Tree traversal cleanly!' },
          { q: 'Why do random `CHAR(36)` UUIDv4 Primary Keys hurt InnoDB write throughput & memory compared to sequential `BIGINT` / `UUIDv7`?', opts: ['`CHAR` cannot be queried', 'Random inserts fracture B-Tree leaf pages AND duplicate the 36-byte PK inside every secondary index leaf!', 'UUIDs disable MVCC', 'MySQL caps `CHAR` at 16'], ans: 1, exp: 'If external UUIDs are needed, keep `id BIGINT AUTO_INCREMENT PRIMARY KEY` internally + indexed `public_id BINARY(16)` (or sequential UUIDv7)!' },
          { q: 'How does InnoDB lock rows during `UPDATE orders SET status = \'paid\' WHERE user_id = 10` if `user_id` is NOT indexed?', opts: ['Row locks only row 1', 'Without an index on `user_id`, InnoDB scans and **locks EVERY scanned row across the table**, stalling concurrent traffic!', 'Skips lock altogether', 'Converts to CSV'], ans: 1, exp: 'Always index `WHERE` filter columns cleanly on `UPDATE`/`DELETE` statements!' }
        ]
      },
      {
        id: 'mysql-ddl-types',
        title: 'MySQL Data Types, AUTO_INCREMENT, DECIMAL & DATETIME Precision',
        chapterTitle: 'Chapter 1: MySQL Foundations',
        difficulty: 'Beginner',
        estimatedMinutes: 16,
        subtopics: ['BIGINT / INT / TINYINT(1) booleans', 'DECIMAL(10, 2) vs binary FLOAT', 'VARCHAR(n) vs TEXT & inline row limits', 'TIMESTAMP (2038 limit!) vs DATETIME(6) UTC'],
        shortSummary: 'Choose accurate InnoDB column types—avoiding FLOAT money rounding errors, Y2038 `TIMESTAMP` overflows, and excessive row sizes.',
        whyImportant: 'Classic MySQL 32-bit `TIMESTAMP` overflows on **January 19, 2038**! Using `DATETIME(6)` (stored in UTC) or 64-bit types prevents future schema emergencies cleanly.',
        realWorldUse: 'SaaS subscription billing (`DECIMAL`), UTC audit timestamps (`DATETIME(6)`), and `VARCHAR` emails.',
        explanation: ['Store monetary values strictly in `DECIMAL(12, 2)` or `BIGINT` integer cents—NEVER `FLOAT` or `DOUBLE`. Use `BOOLEAN` (alias for `TINYINT(1)`) cleanly for flags.', 'Critical MySQL date tip: MySQL `TIMESTAMP` historically stores a 32-bit signed epoch capping at **2038-01-19** (fixed only in 8.0.28+ only partially or via `DATETIME(6)`). Always use **`DATETIME(6)` stored consistently in UTC** for future dates like long-term contracts and birthdays!'],
        howItWorks: '`VARCHAR(N)` stores variable-length 1–2 byte length prefixes; off-page `TEXT`/`BLOB` pointers store 20-byte pointers inline while spilling huge strings cleanly to overflow pages.',
        syntax: 'CREATE TABLE plans (id BIGINT PRIMARY KEY, name VARCHAR(64), price INT, active BOOLEAN);',
        keyRules: ['Store currency strictly in `DECIMAL(10, 2)` or integer cents (`BIGINT`), NEVER `FLOAT`', 'Use `DATETIME` / `DATETIME(6)` in UTC for future dates beyond 2038', 'Size `VARCHAR(191)` / `VARCHAR(255)` realistically rather than arbitrary `VARCHAR(5000)` everywhere (which bloats in-memory temp sort buffers!)'],
        commonMistakes: ['Putting `FLOAT` on financial `total` columns', 'Using `TIMESTAMP` for 30-year mortgage/certificate expiration dates past 2038'],
        terminology: [
          { term: 'DECIMAL(M, D)', definition: 'Exact packed decimal storing up to `M` total digits with `D` fractional decimal places cleanly.' },
          { term: 'Y2038 TIMESTAMP Limit', definition: '32-bit Unix epoch limit overflowing at 2038-01-19 in legacy MySQL `TIMESTAMP` columns (`DATETIME` reaches year 9999!).' }
        ],
        code: `CREATE TABLE plans (id INT PRIMARY KEY, name TEXT, price INT);\nINSERT INTO plans VALUES (1, 'Pro', 29), (2, 'Team', 79);\nSELECT * FROM plans WHERE price > 20;`,
        expectedOutput: 'CREATE TABLE plans (id, name, price)\nINSERT INTO plans: 2 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'CREATE TABLE plans (id INT PRIMARY KEY, name TEXT, price INT);', explanation: 'Defines integer-price tiers cleanly free of float drift.' }
        ],
        exercise: {
          title: 'Exact Billing Tier Schema',
          question: 'Create `billing_tiers` (`id INT`, `code TEXT`, `cents INT`), insert `(1, \'starter\', 0)`, `(2, \'growth\', 4900)`, `(3, \'scale\', 14900)`, and select paid plans (`cents > 0`) ordered by `cents ASC`.',
          requirements: ['Represent currency in exact `cents INT` and filter `cents > 0`'],
          starterCode: `-- Create billing_tiers, insert 3 plans, select cents > 0 ordered ASC\n`,
          hint: 'Use `WHERE cents > 0 ORDER BY cents ASC;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE billing_tiers (id, code, cents)\nINSERT INTO billing_tiers: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE billing_tiers (id INT, code TEXT, cents INT);\nINSERT INTO billing_tiers VALUES (1, 'starter', 0), (2, 'growth', 4900), (3, 'scale', 14900);\nSELECT id, code, cents FROM billing_tiers WHERE cents > 0 ORDER BY cents ASC;`,
          solutionExplanation: 'Models exact currency cents cleanly avoiding floating-point precision loss.'
        },
        mcqs: [
          { q: 'Why NEVER store monetary amounts in MySQL `FLOAT` or `DOUBLE` columns?', opts: ['Cannot index floats', '**Binary IEEE floats lose exact decimal precision (`0.1 + 0.2 != 0.3`)** — use `DECIMAL(10, 2)` or integer cents!', 'Requires `utf8mb3`', 'Only works in MyISAM'], ans: 1, exp: 'Exact financial rounding requires `DECIMAL` or minor-unit integers.' },
          { q: 'Which MySQL keyword automatically assigns sequential unique integer PK values on `INSERT`?', opts: ['`SERIAL_KEY`', '**`AUTO_INCREMENT`**', '`IDENTITY_ROW`', '`NEXT_VAL`'], ans: 1, exp: 'Every `INSERT` assigns sequential unique IDs cleanly.' },
          { q: 'Important year limit caveat on classic 32-bit MySQL `TIMESTAMP` columns vs `DATETIME`?', opts: ['`DATETIME` stops at 2030', '`TIMESTAMP` overflows at **2038-01-19** whereas `DATETIME` covers years 1000–9999!', 'Both end at 2099', 'Identical binary storage'], ans: 1, exp: 'Use `DATETIME(6)` normalized to UTC for long-term dates cleanly.' },
          { q: 'Why avoid overly generous `VARCHAR(4000)` on a 20-char `status` column in MySQL?', opts: ['Cannot insert empty strings', 'MySQL allocates fixed max width in certain in-memory temporary sorting/join buffers, wasting RAM!', 'Breaks `PRIMARY KEY`', 'Slows `COUNT(*)`'], ans: 1, exp: 'Keep `VARCHAR` bounds proportional to realistic max values.' },
          { q: 'Underlying MySQL column type behind `BOOLEAN` / `BOOL`?', opts: ['Native 1-bit packed storage', '**`TINYINT(1)`** (`0` = false, non-zero/`1` = true)!', '`VARCHAR(5)`', '`INT64`'], ans: 1, exp: 'Wait: MySQL `BOOL` is an alias for `TINYINT(1)`!' }
        ]
      },
      {
        id: 'mysql-dml-filtering',
        title: 'SELECT, Safe UPDATE/DELETE, NULL Logic & Generated Columns',
        chapterTitle: 'Chapter 1: MySQL Foundations',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['Explicit SELECT, WHERE, ORDER BY, LIMIT', 'Null-safe equality <=> in MySQL vs IS NULL', 'Virtual vs Stored Generated Columns (`GENERATED ALWAYS AS`)', 'Safe multi-row INSERT & targeted UPDATE'],
        shortSummary: 'Query and mutate InnoDB tables cleanly, discover MySQL’s null-safe `<=>` operator alongside standard `IS NULL`, and index JSON values cleanly using Generated Columns.',
        whyImportant: 'Because MySQL does not support direct GIN indexes on `JSON` columns like Postgres, **Virtual/Stored Generated Columns** indexed with standard B-Trees unlock fast MySQL JSON filtering!',
        realWorldUse: 'Fast lookups inside MySQL `JSON` columns, explicit `SELECT` pagination, and safe `WHERE`-guarded mutations.',
        explanation: ['Standard filtering (`WHERE`, `ORDER BY`, `LIMIT`, `IS NULL`) behaves just like ANSI SQL—plus MySQL adds null-safe equality `<=>` (`NULL <=> NULL` returns `1` cleanly!).', 'To index a field inside a MySQL `JSON` column, extract it into a virtual **Generated Column** (`email VARCHAR(255) GENERATED ALWAYS AS (meta->>"$.email") VIRTUAL`) and attach a regular B-Tree `INDEX` to that column!'],
        howItWorks: 'Virtual generated columns compute expressions cleanly on index/read without duplicating row heap bytes when indexed.',
        syntax: 'SELECT id, name, plan FROM users WHERE active = true ORDER BY id ASC LIMIT 3;',
        keyRules: ['Index MySQL `JSON` paths cleanly via Generated Columns + secondary B-Tree indexes', 'Use standard `IS NULL` for cross-DB readability (`<=>` is MySQL-specific)', 'Check `WHERE` clauses with `SELECT` before manual production `UPDATE`/`DELETE`'],
        commonMistakes: ['Trying to create a direct B-Tree index straight onto a MySQL `JSON` column (`JSON column cannot be used in key specification`)', 'Writing `SET a = 1 AND b = 2` inside `UPDATE` (evaluates boolean `AND` instead of comma-separating `a = 1, b = 2`!)'],
        terminology: [
          { term: 'Generated Column', definition: 'Table column derived from an expression (`VIRTUAL` on-the-fly or `STORED` on disk) enabling B-Tree indexing over JSON attributes.' },
          { term: 'Null-Safe Spaceship (`<=>`)', definition: 'MySQL comparison operator treating two `NULL`s as equal (`1`) cleanly.' }
        ],
        code: `UPDATE users SET plan = 'Pro' WHERE id = 3;\nSELECT id, name, plan FROM users WHERE active = true ORDER BY id ASC;`,
        expectedOutput: 'UPDATE users: 1 row(s) updated.\nSELECT returned 3 row(s).',
        lineByLine: [
          { line: 'UPDATE users SET plan = \'Pro\' WHERE id = 3;', explanation: 'Targets only `id = 3` cleanly via `WHERE`.' },
          { line: 'SELECT id, name, plan FROM users WHERE active = true ORDER BY id ASC;', explanation: 'Verifies updated active user list deterministically.' }
        ],
        exercise: {
          title: 'Safe MySQL Record Filter & Update',
          question: 'Create `feature_flags` (`id INT`, `flag TEXT`, `enabled INT`), insert `(1, \'strict_sql\', 0)`, `(2, \'wal_like\', 1)`, enable row `1` (`enabled = 1`), and query enabled flags.',
          requirements: ['Use targeted `WHERE id = 1` update and filter `enabled = 1`'],
          starterCode: `-- Create feature_flags, seed 2 flags, enable id=1, select enabled=1\n`,
          hint: 'Use `UPDATE feature_flags SET enabled = 1 WHERE id = 1; SELECT * FROM feature_flags WHERE enabled = 1;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE feature_flags (id, flag, enabled)\nINSERT INTO feature_flags: 2 row(s) added.\nUPDATE feature_flags: 1 row(s) updated.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE feature_flags (id INT, flag TEXT, enabled INT);\nINSERT INTO feature_flags VALUES (1, 'strict_sql', 0), (2, 'wal_like', 1);\nUPDATE feature_flags SET enabled = 1 WHERE id = 1;\nSELECT id, flag FROM feature_flags WHERE enabled = 1;`,
          solutionExplanation: 'Executes safe primary-key update and verification read.'
        },
        mcqs: [
          { q: 'How do you create a fast B-Tree index on a nested key inside a MySQL `JSON` column (`meta->>"$.orgId"`)?', opts: ['Index the raw `JSON` column directly', 'Define a **Generated Column** extracting the JSON key (`GENERATED ALWAYS AS (...)`) and index that column cleanly!', 'Enable MyISAM', 'Only full-table scan works'], ans: 1, exp: 'InnoDB supports virtual generated columns cleanly since MySQL 5.7/8.0.' },
          { q: 'Classic MySQL bug when writing `UPDATE users SET name = \'A\' AND plan = \'Pro\' WHERE id = 1;` instead of a comma?', opts: ['Updates both columns cleanly', 'MySQL parses `\'A\' AND plan = \'Pro\'` as boolean `0` (`false`) and assigns `name = 0` instead of updating `plan`!', 'Syntax error everywhere', 'Deletes row 1'], ans: 1, exp: 'Separate `UPDATE ... SET` assignments cleanly with **commas** (`,`)!' },
          { q: 'Special MySQL comparison operator `<=>` (`NULL <=> NULL`) evaluates to:', opts: ['`UNKNOWN`', '**`1` (`TRUE`)** cleanly!', 'Syntax error', '`0`'], ans: 1, exp: 'Standard ANSI equivalent in Postgres/SQLite 3.39+ is `IS NOT DISTINCT FROM`.' },
          { q: 'Why include comma-free deterministic `ORDER BY` before `LIMIT` in MySQL pagination?', opts: ['Enforces InnoDB page cache', 'Guarantees stable page ordering across restarts and index plans!', 'Removes `NULL`s', 'Replaces primary key'], ans: 1, exp: 'Never rely on implicit table order.' },
          { q: 'Difference between `VIRTUAL` and `STORED` generated columns in MySQL?', opts: ['`VIRTUAL` takes zero disk table space (computed on read or indexed); `STORED` persists physically on every write!', '`STORED` cannot be indexed', '`VIRTUAL` fails in `SELECT`', 'Identical'], ans: 0, exp: 'Default to `VIRTUAL` + `INDEX` unless reads compute heavy regexes frequently.' }
        ]
      },
      {
        id: 'mysql-constraints-keys',
        title: 'Foreign Keys, CHECK Constraints (MySQL 8.0.16+) & JSON Columns',
        chapterTitle: 'Chapter 1: MySQL Foundations',
        difficulty: 'Elementary',
        estimatedMinutes: 16,
        subtopics: ['FOREIGN KEY indexing auto-creation in InnoDB', 'MySQL 8.0.16+ real CHECK constraint enforcement!', 'Native MySQL JSON column type & validation', 'UNIQUE constraints & NULL uniqueness rules'],
        shortSummary: 'Enforce schema integrity natively in MySQL 8 using Foreign Keys, real enforced `CHECK` constraints (8.0.16+), and validated `JSON` columns.',
        whyImportant: 'Before MySQL 8.0.16, MySQL silently parsed and **ignored** `CHECK` constraints! Always verify server version >= 8.0.16 so `CHECK (price >= 0)` actually guards data.',
        realWorldUse: 'Account balance non-negative constraints, valid JSON metadata configs, and safe parent-child foreign keys.',
        explanation: ['Unlike older MySQL 5.7—which silently parsed and threw away `CHECK` clauses—MySQL 8.0.16+ enforces `CHECK` constraints cleanly on every insert and update!', 'InnoDB also automatically builds an index on any referencing `FOREIGN KEY` column (if none exists) to keep parent deletes/checks fast.'],
        howItWorks: 'Before row commit, InnoDB verifies `NOT NULL`, `UNIQUE`, `CHECK` expressions, and parent `FOREIGN KEY` B-Tree presence atomically.',
        syntax: 'CREATE TABLE orders_chk (id INT PRIMARY KEY, cents INT CHECK (cents >= 0), meta JSON);',
        keyRules: ['Run MySQL 8.0.16+ whenever relying on SQL `CHECK (...)` constraints', 'Note `UNIQUE` allows multiple `NULL` rows in MySQL cleanly (because `NULL != NULL`)', 'Remember InnoDB requires every referenced foreign key parent column to be indexed'],
        commonMistakes: ['Assuming MySQL 5.7 enforces `CHECK (balance >= 0)` (silently ignored in 5.7!)', 'Trying to index a `UNIQUE` constraint on a giant un-prefixed `TEXT` column instead of bounded `VARCHAR`'],
        terminology: [
          { term: 'MySQL 8.0.16 CHECK Gate', definition: 'Version milestone where MySQL shifted from silently ignoring `CHECK` clauses to enforcing them at write time.' },
          { term: 'Native JSON Type', definition: 'Binary-parsed MySQL document type validating JSON syntax on write and allowing partial path updates (`JSON_SET`).' }
        ],
        code: `CREATE TABLE wallets_my (id INT PRIMARY KEY, owner TEXT, balance INT);\nINSERT INTO wallets_my VALUES (1, 'Maya', 500), (2, 'Aarav', 250);\nSELECT * FROM wallets_my WHERE balance >= 0;`,
        expectedOutput: 'CREATE TABLE wallets_my (id, owner, balance)\nINSERT INTO wallets_my: 2 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'WHERE balance >= 0;', explanation: 'Models valid non-negative wallet balances protected cleanly by MySQL 8 `CHECK` invariants.' }
        ],
        exercise: {
          title: 'Non-Negative Promo Credits Table',
          question: 'Create `credits` (`id INT`, `user_id INT`, `pts INT`), insert `(1, 10, 120)` and `(2, 11, 0)`, update `2` to `pts = 50`, and select positive credit balances (`pts > 0`).',
          requirements: ['Seed and mutate positive point balances cleanly'],
          starterCode: `-- Create credits, insert 2 rows, update id 2 to 50, select pts > 0\n`,
          hint: 'Use `UPDATE credits SET pts = 50 WHERE id = 2; SELECT * FROM credits WHERE pts > 0;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE credits (id, user_id, pts)\nINSERT INTO credits: 2 row(s) added.\nUPDATE credits: 1 row(s) updated.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE credits (id INT, user_id INT, pts INT);\nINSERT INTO credits VALUES (1, 10, 120), (2, 11, 0);\nUPDATE credits SET pts = 50 WHERE id = 2;\nSELECT id, user_id, pts FROM credits WHERE pts > 0;`,
          solutionExplanation: 'Exercises constrained wallet updates cleanly.'
        },
        mcqs: [
          { q: 'Important version caveat around `CHECK (balance >= 0)` in MySQL 5.7 vs MySQL 8.0.16+?', opts: ['Never supported anywhere', 'MySQL **5.7 parsed and silently IGNORED `CHECK` constraints**; full enforcement arrived cleanly in **8.0.16+**!', 'Only works in MyISAM', 'Checks run only on `SELECT`'], ans: 1, exp: 'Never assume 5.7 enforced your `CHECK` clauses!' },
          { q: 'Does a `UNIQUE (email)` index in MySQL allow TWO separate users both having `email = NULL`?', opts: ['No, second insert fails', '**Yes!** Multiple `NULL`s are permitted under SQL `UNIQUE` cleanly because `NULL != NULL`!', 'Converts `NULL` to `""`', 'Drops index'], ans: 1, exp: 'Matches ANSI SQL semantics cleanly.' },
          { q: 'Advantage of MySQL’s native `JSON` column over storing JSON strings inside `TEXT`?', opts: ['Half the RAM', 'Validates strict JSON syntax on write automatically and optimizes internal binary element lookups cleanly!', 'Creates automatic GIN index', 'Forces `latin1`'], ans: 1, exp: 'Combine `JSON` type with indexed Generated Columns for fast queries.' },
          { q: 'What happens automatically in InnoDB when you define `FOREIGN KEY (user_id) REFERENCES users(id)` on an unindexed child column?', opts: ['Fails cleanly', 'InnoDB automatically creates an index on `user_id` unless you already included one!', 'Locks `users` forever', 'Switches to MyISAM'], ans: 1, exp: 'Even better, define explicit named indexes clearly alongside foreign keys.' },
          { q: 'Why can indexing `VARCHAR(1000)` cleanly under `utf8mb4` hit InnoDB key-prefix length caps (`3072 bytes`)?', opts: ['`utf8mb4` reserves up to **4 bytes per char** (`1000 * 4 = 4000 > 3072 bytes`) — bound strings realistically (e.g., `VARCHAR(255)`)!', 'Only ASCII works in indexes', 'Numbers overflow', 'B-Trees forbid strings'], ans: 0, exp: '`255 * 4 = 1020 bytes`, comfortably inside InnoDB’s 3072-byte index key limit!' }
        ]
      }
    ]
  },
  {
    id: 'mysql-m2-indexes-queries',
    title: 'Module 2: B-Tree Indexes, Joins, CTEs & Window Functions',
    description: 'Eliminate type = ALL full scans via composite B-Tree indexes and EXPLAIN, and write modern MySQL 8 CTEs, Window Functions, and Upserts.',
    topics: [
      {
        id: 'mysql-indexes-explain',
        title: 'B-Tree Composite Indexes, Leftmost Prefix & EXPLAIN Diagnostics',
        chapterTitle: 'Chapter 2: Indexing & Query Plans',
        difficulty: 'Intermediate',
        estimatedMinutes: 18,
        subtopics: ['Composite index leftmost prefix `(a, b, c)`', 'EXPLAIN type (`const`, `eq_ref`, `ref`, `range`, `ALL`)', 'Using filesort & Using index (Covering Index)', 'Index cardinality & write-cost tradeoff'],
        shortSummary: 'Eliminate slow `type = ALL` full-table scans in MySQL using leftmost-prefix composite B-Tree indexes and `EXPLAIN` plan analysis.',
        whyImportant: 'A single missing composite index turns a 2ms `ref` lookup into a 20-second `ALL` table scan holding server threads and InnoDB locks.',
        realWorldUse: 'High-traffic user feeds (`WHERE org_id = ? AND created_at > ?`), admin searches, and slow query log optimization.',
        explanation: ['In MySQL composite `INDEX(a, b, c)`, equality conditions (`a = ?`) must appear on the left before range predicates (`b > ?`)! Once a column hits a range (`>`, `<`, `BETWEEN`), later index columns stop narrowing via tree seek.', 'Run `EXPLAIN SELECT ...`: replace `type: ALL` with `const`, `eq_ref`, `ref`, or `range`, and aim for `Extra: Using index` (Covering Index) whenever queries read only indexed columns cleanly!'],
        howItWorks: 'InnoDB traverses secondary B-Trees down ~3–4 hops; Covering Indexes return immediately without secondary clustered PK lookups.',
        syntax: 'CREATE INDEX idx_logs_user_id ON logs (user_id, created_at);\nEXPLAIN SELECT msg FROM logs WHERE user_id = 10;',
        keyRules: ['Place exact equality columns (`=`) LEFT of range/sort columns inside composite indexes', 'Check `EXPLAIN` output: eliminate `type = ALL` on large active tables', 'Remove duplicate redundant indexes (e.g., `INDEX(a)` is already covered by `INDEX(a, b)`!)'],
        commonMistakes: ['Putting range column `created_at` FIRST in `INDEX(created_at, user_id)` for `WHERE user_id = 5 AND created_at > ...`', 'Adding redundant `INDEX(a)` when `INDEX(a, b)` already exists cleanly'],
        terminology: [
          { term: 'type: ALL', definition: 'MySQL `EXPLAIN` access type indicating a slow full table scan across every row.' },
          { term: 'Redundant Index', definition: 'Single-column index `(a)` duplicated unnecessarily alongside an existing composite index `(a, b)`.' }
        ],
        code: `CREATE TABLE logs (id INT PRIMARY KEY, user_id INT, msg TEXT);\nINSERT INTO logs VALUES (1, 10, 'login'), (2, 20, 'view'), (3, 10, 'run_sql');\nSELECT id, msg FROM logs WHERE user_id = 10;`,
        expectedOutput: 'CREATE TABLE logs (id, user_id, msg)\nINSERT INTO logs: 3 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'WHERE user_id = 10;', explanation: 'Target filter accelerated cleanly by `INDEX(user_id)`.' }
        ],
        exercise: {
          title: 'Equality-First Composite Lookup',
          question: 'Create `api_logs` (`id INT`, `tenant_id INT`, `code INT`, `route TEXT`), insert `(1, 7, 200, \'/home\')`, `(2, 7, 500, \'/pay\')`, `(3, 8, 500, \'/api\')`, and select errors matching `tenant_id = 7 AND code >= 400`.',
          requirements: ['Query equality `tenant_id` cleanly alongside range `code >= 400`'],
          starterCode: `-- Create api_logs, seed 3 logs, filter tenant_id = 7 AND code >= 400\n`,
          hint: 'Use `WHERE tenant_id = 7 AND code >= 400;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE api_logs (id, tenant_id, code, route)\nINSERT INTO api_logs: 3 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE api_logs (id INT, tenant_id INT, code INT, route TEXT);\nINSERT INTO api_logs VALUES (1, 7, 200, '/home'), (2, 7, 500, '/pay'), (3, 8, 500, '/api');\nSELECT id, route, code FROM api_logs WHERE tenant_id = 7 AND code >= 400;`,
          solutionExplanation: 'Follows exact Equality -> Range index ordering cleanly.'
        },
        mcqs: [
          { q: 'Which query efficiently uses composite `INDEX(status, created_at)`?', opts: ['`WHERE status = \'paid\' AND created_at > \'2026-01-01\'` (uses leftmost prefix `status` cleanly)!', '`WHERE created_at > \'2026-01-01\'` alone', '`WHERE UPPER(status) = \'PAID\'`', '`WHERE msg LIKE \'%paid%\'`'], ans: 0, exp: 'Wrapping indexed columns in functions like `UPPER()` disables B-Tree seeks too!' },
          { q: 'In MySQL `EXPLAIN` output, which `type` signals a slow full table scan?', opts: ['**`ALL`**', '`const`', '`eq_ref`', '`range`'], ans: 0, exp: 'Aim for `const`, `eq_ref`, `ref`, or `range` on hot paths.' },
          { q: 'For `WHERE user_id = ? AND price > ?`, which composite column ordering maximizes B-Tree seek selectivity?', opts: ['`INDEX(price, user_id)`', '**`INDEX(user_id, price)`** (Equality first, Range second!)', '`INDEX(id, price)`', 'Random order'], ans: 1, exp: 'Range column stops narrowing subsequent columns cleanly.' },
          { q: 'Why is keeping both `INDEX(org_id)` AND `INDEX(org_id, created_at)` usually wasteful in MySQL?', opts: ['Syntax error', '`INDEX(org_id, created_at)` ALREADY satisfies leftmost prefix lookups on `org_id` alone — drop the redundant single-column index!', 'Breaks foreign keys', 'Stops `EXPLAIN`'], ans: 1, exp: 'Removing redundant indexes improves write speed and frees Buffer Pool RAM.' },
          { q: 'What does `Extra: Using index` inside MySQL `EXPLAIN` tell you?', opts: ['Slow disk sort', '**Covering Index (Index-Only Scan)**: MySQL reads all requested columns straight from the index without visiting the clustered table!', 'Full scan', 'Missing PK'], ans: 1, exp: 'Remember InnoDB secondary indexes even include the Primary Key `id` automatically!' }
        ]
      },
      {
        id: 'mysql-joins-ctes',
        title: 'MySQL 8 CTEs (WITH), Window Functions & ON DUPLICATE KEY UPDATE',
        chapterTitle: 'Chapter 2: Indexing & Query Plans',
        difficulty: 'Intermediate',
        estimatedMinutes: 18,
        subtopics: ['MySQL 8.0+ CTEs (`WITH`, `WITH RECURSIVE`)', 'Window functions (`ROW_NUMBER() OVER`)', 'INSERT ... ON DUPLICATE KEY UPDATE atomic upserts', 'Deprecation warning on VALUES() in 8.0.20+ (`AS new`)'],
        shortSummary: 'Simplify nested queries cleanly with MySQL 8.0 CTEs and Window Functions, and implement race-free counters via `INSERT ... ON DUPLICATE KEY UPDATE`.',
        whyImportant: 'MySQL 8.0 brought standard SQL CTEs & Window functions cleanly to MySQL—eliminating unreadable MySQL 5.7 `@var` session-variable ranking hacks!',
        realWorldUse: 'Real-time leaderboards, hierarchical category trees, and atomic daily hit counters.',
        explanation: ['Use `WITH cte AS (...)` to keep multi-step SQL readable and `ROW_NUMBER() OVER (PARTITION BY dept ORDER BY sal DESC)` to rank within groups without collapsing rows.', 'For atomic upserts (`INSERT INTO stats (day, hits) VALUES (\'2026-05-01\', 1) ON DUPLICATE KEY UPDATE hits = hits + 1`), note MySQL 8.0.20+ deprecates `VALUES(col)` in favor of row aliases: `VALUES (...) AS new ON DUPLICATE KEY UPDATE val = new.val`!'],
        howItWorks: 'CTEs inline or materialize per optimizer heuristics; `ON DUPLICATE KEY UPDATE` acquires unique/PK locks atomically in a single statement.',
        syntax: 'INSERT INTO stats (k, hits) VALUES (\'home\', 1) AS n ON DUPLICATE KEY UPDATE hits = stats.hits + n.hits;',
        keyRules: ['Avoid legacy MySQL 5.7 `@rank := @rank + 1` user-variable hacks in MySQL 8+ — use real Window functions!', 'Prefer `AS new_row` alias syntax in `ON DUPLICATE KEY UPDATE` on MySQL 8.0.20+', 'Remember `ON DUPLICATE KEY UPDATE` increments `AUTO_INCREMENT` counter even on duplicate updates (gap harmlessly expected!)'],
        commonMistakes: ['Using deprecated `VALUES(col)` in MySQL 8.0.20+ `ON DUPLICATE KEY UPDATE` emitting deprecation warnings', 'Nesting multiple unindexed derived tables instead of clean CTEs'],
        terminology: [
          { term: 'ON DUPLICATE KEY UPDATE', definition: 'MySQL atomic single-statement insert-or-update triggered on `PRIMARY KEY` or `UNIQUE` collision.' },
          { term: 'Window Partition', definition: 'Grouped slice inside `OVER (PARTITION BY ...)` preserving row granularity cleanly.' }
        ],
        code: `CREATE TABLE scores (user_id INT PRIMARY KEY, name TEXT, xp INT);\nINSERT INTO scores VALUES (1, 'Aarav', 100), (2, 'Maya', 250), (3, 'Priya', 180);\nSELECT name, xp FROM scores ORDER BY xp DESC LIMIT 2;`,
        expectedOutput: 'CREATE TABLE scores (user_id, name, xp)\nINSERT INTO scores: 3 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'SELECT name, xp FROM scores ORDER BY xp DESC LIMIT 2;', explanation: 'Produces top-2 leaderboard standings cleanly.' }
        ],
        exercise: {
          title: 'MySQL Top Learners Revenue/XP Ranking',
          question: 'Create `track_xp` (`id INT`, `track TEXT`, `xp INT`), insert `(1, \'MySQL\', 200)`, `(2, \'MySQL\', 350)`, `(3, \'Redis\', 150)`, sum `xp` per `track`, and sort `total_xp DESC`.',
          requirements: ['Group track XP totals and sort descending'],
          starterCode: `-- Create track_xp, seed 3 records, sum xp per track, sort total_xp DESC\n`,
          hint: 'Use `SELECT track, SUM(xp) AS total_xp FROM track_xp GROUP BY track ORDER BY total_xp DESC;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE track_xp (id, track, xp)\nINSERT INTO track_xp: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE track_xp (id INT, track TEXT, xp INT);\nINSERT INTO track_xp VALUES (1, 'MySQL', 200), (2, 'MySQL', 350), (3, 'Redis', 150);\nSELECT track, SUM(xp) AS total_xp FROM track_xp GROUP BY track ORDER BY total_xp DESC;`,
          solutionExplanation: 'Computes grouped MySQL rankings (wrap in a `WITH board AS (...)` CTE in multi-step MySQL 8 queries).'
        },
        mcqs: [
          { q: 'Which MySQL syntax performs an atomic insert-or-update when a `PRIMARY KEY` or `UNIQUE` index collides?', opts: ['`INSERT INTO ... ON DUPLICATE KEY UPDATE xp = xp + 10`', '`UPSERT INTO`', '`MERGE ONLY`', '`TRY INSERT`'], ans: 0, exp: 'Avoids separate `SELECT` + `INSERT`/`UPDATE` race conditions cleanly.' },
          { q: 'Which MySQL version introduced standard SQL `WITH` CTEs and Window Functions natively?', opts: ['MySQL 4.1', 'MySQL 5.5', '**MySQL 8.0**', 'MyISAM only'], ans: 2, exp: 'MySQL 8.0 brought SQL:2003 window functions & recursive CTEs.' },
          { q: 'Advantage of `ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC)` over `GROUP BY`?', opts: ['Preserves individual employee rows while ranking inside each department cleanly!', 'Deletes duplicates', 'Locks table exclusively', 'Drops `NULL`s'], ans: 0, exp: 'Window functions preserve detail rows cleanly.' },
          { q: 'Subtle MySQL quirk when `ON DUPLICATE KEY UPDATE` updates an existing row in a table with `AUTO_INCREMENT`?', opts: ['Resets counter to 1', 'The internal `AUTO_INCREMENT` counter still increments even when the update path triggers (normal harmless gap)!', 'Throws overflow', 'Changes `INT` to `TEXT`'], ans: 1, exp: 'Avoid relying on gapless auto-increment IDs!' },
          { q: 'Note on `VALUES(col)` inside `ON DUPLICATE KEY UPDATE` starting in MySQL 8.0.20+?', opts: ['Mandatory now', 'Deprecated in favor of table row aliasing (`INSERT INTO t ... AS new_row ON DUPLICATE KEY UPDATE x = new_row.x`)!', 'Removed `INSERT`', 'Encrypted only'], ans: 1, exp: 'Clean row-alias syntax clears MySQL 8 deprecation warnings.' }
        ]
      },
      {
        id: 'mysql-subqueries-joins-deep',
        title: 'Joins, Derived Tables, EXISTS Semi-Joins & Anti-Join Tuning in MySQL',
        chapterTitle: 'Chapter 2: Indexing & Query Plans',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['INNER vs LEFT JOIN in InnoDB', 'MySQL 8 Semi-Join materialization for IN/EXISTS', 'GROUP_CONCAT & separator formatting', 'Avoiding LIMIT inside IN subqueries (`not supported yet`)'],
        shortSummary: 'Join MySQL tables cleanly, avoid MySQL’s famous `"doesn\'t yet support LIMIT & IN/ALL/ANY"` subquery error using CTEs, and leverage optimizer semi-joins.',
        whyImportant: 'Two notorious MySQL gotchas: modifying a table in `DELETE`/`UPDATE` while selecting from the SAME table in a subquery errors cleanly unless aliased, AND `WHERE id IN (SELECT ... LIMIT 10)` fails unless wrapped in a CTE or `JOIN`!',
        realWorldUse: 'Multi-table SaaS joins, tag concatenation (`GROUP_CONCAT`), and pagination-joined lookups.',
        explanation: ['MySQL throws error `1235: This version of MySQL doesn\'t yet support \'LIMIT & IN/ALL/ANY subquery\'` on `WHERE id IN (SELECT id FROM t LIMIT 5)`. Solve it trivially via `JOIN (SELECT id FROM t LIMIT 5) sub ON ...` or a `WITH` CTE!', 'Also remember MySQL rejects `UPDATE t SET ... WHERE id IN (SELECT ... FROM t)` (`You can\'t specify target table for update in FROM clause`) unless wrapped inside a nested derived table or `UPDATE t JOIN ...`.'],
        howItWorks: 'MySQL 8 optimizer transforms standard `IN`/`EXISTS` predicates into fast Hash/Nested Semi-Joins automatically.',
        syntax: 'WITH top_u AS (SELECT id FROM users ORDER BY id ASC LIMIT 2)\nSELECT u.name, o.total FROM top_u t JOIN users u ON u.id = t.id JOIN orders o ON o.user_id = u.id;',
        keyRules: ['Wrap `LIMIT` subqueries inside a `WITH` CTE or derived `JOIN` instead of direct `WHERE col IN (SELECT ... LIMIT ...)`', 'Use `DELETE t FROM t JOIN (...) sub ...` or derived CTEs when referencing the target table cleanly in MySQL mutations', 'Cap `GROUP_CONCAT` length (`group_concat_max_len` defaults to just **1024 bytes** cleanly in MySQL!)'],
        commonMistakes: ['Silently truncating long `GROUP_CONCAT` outputs at 1,024 bytes without raising `group_concat_max_len`', 'Hitting Error 1093 updating a table while querying it directly inside `WHERE`'],
        terminology: [
          { term: 'group_concat_max_len', definition: 'MySQL variable defaulting to 1,024 bytes that silently truncates longer `GROUP_CONCAT` results unless raised.' },
          { term: 'Derived Table', definition: 'Subquery in `FROM (...) AS alias` or `WITH` CTE allowing `LIMIT` joins cleanly in MySQL.' }
        ],
        code: `SELECT u.name, SUM(o.total) AS rev\nFROM users u\nJOIN orders o ON o.user_id = u.id\nWHERE o.status = 'paid'\nGROUP BY u.name\nORDER BY rev DESC;`,
        expectedOutput: 'SELECT returned 2 row(s).',
        lineByLine: [
          { line: 'WHERE o.status = \'paid\'', explanation: 'Filters out pending orders prior to `GROUP BY` bucket aggregation.' }
        ],
        exercise: {
          title: 'Joined Active User Invoice Lookup',
          question: 'Join `orders o` with `users u` (`u.id = o.user_id`) where `o.status = \'paid\'`, selecting `u.name, o.total` ordered by `o.total DESC LIMIT 3`.',
          requirements: ['Join `orders` and `users` and slice top 3 descending'],
          starterCode: `-- Select u.name, o.total from paid orders joined with users ordered DESC LIMIT 3\n`,
          hint: 'Use `SELECT u.name, o.total FROM orders o INNER JOIN users u ON u.id = o.user_id WHERE o.status = \'paid\' ORDER BY o.total DESC LIMIT 3;`',
          testCases: [{ input: '', expectedOutput: 'SELECT returned 3 row(s).' }],
          solutionCode: `SELECT u.name, o.total FROM orders o INNER JOIN users u ON u.id = o.user_id WHERE o.status = 'paid' ORDER BY o.total DESC LIMIT 3;`,
          solutionExplanation: 'Solves top-N invoice join cleanly without hitting `LIMIT & IN` subquery errors.'
        },
        mcqs: [
          { q: 'Silent data-loss surprise with `GROUP_CONCAT(tags)` in MySQL if aggregated rows span >1 KB?', opts: ['Crash immediately', 'Truncates output silently at **`group_concat_max_len` (defaults to just `1024` bytes!)**', 'Creates JSON automatically', 'Drops `ORDER BY`'], ans: 1, exp: 'Set `SESSION group_concat_max_len` higher or use `JSON_ARRAYAGG()` in MySQL 8!' },
          { q: 'Clean fix when MySQL rejects `WHERE user_id IN (SELECT id FROM users ORDER BY xp DESC LIMIT 10)`?', opts: ['Move the `LIMIT 10` query into a **`WITH` CTE or derived `JOIN`** instead of `IN (...)`!', 'Remove `ORDER BY`', 'Use MyISAM', 'Use `SELECT *`'], ans: 0, exp: 'Derived `JOIN`s work natively and often run faster too!' },
          { q: 'What causes MySQL Error 1093: `"You can\'t specify target table for update in FROM clause"`?', opts: ['Too many users', 'Running `DELETE`/`UPDATE` on table `t` with a direct subquery reading `FROM t` — use a multi-table `JOIN` or nested derived alias!', 'Missing `utf8mb4`', 'Primary key collision'], ans: 1, exp: 'Classic MySQL DML quirk solved via `JOIN` or derived wrappers.' },
          { q: 'Preferred MySQL 8 aggregate turning grouped values into a true typed JSON array avoiding comma-delimiter escaping bugs?', opts: ['`GROUP_CONCAT`', '**`JSON_ARRAYAGG(col)`**!', '`ARRAY_TO_STR`', '`LISTAGG`'], ans: 1, exp: '`JSON_ARRAYAGG` cleanly handles values containing commas or quotes.' },
          { q: 'Why does `WHERE active = 1` work nicely alongside `TINYINT(1)` booleans across MySQL drivers?', opts: ['MySQL stores `BOOLEAN` literals `TRUE`/`FALSE` as integers `1` and `0` cleanly!', 'Strings cast automatically', 'Only `1` exists', 'Required by CTEs'], ans: 0, exp: 'Both `TRUE` and `1` match seamlessly.' }
        ]
      },
      {
        id: 'mysql-fulltext-json-functions',
        title: 'MySQL JSON Path Operators (`->>`), JSON_TABLE & InnoDB Full-Text Search',
        chapterTitle: 'Chapter 2: Indexing & Query Plans',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['JSON_EXTRACT & -> / ->> unquoting shorthand', 'JSON_TABLE converting JSON arrays into relational rows', 'FULLTEXT indexes & MATCH(...) AGAINST(...) IN BOOLEAN MODE', 'Token minimum length (`innodb_ft_min_token_size = 3`)'],
        shortSummary: 'Query semi-structured `JSON` cleanly with `->>` and `JSON_TABLE` in MySQL 8, and configure InnoDB `FULLTEXT` search indexes while avoiding default 3-character token skips.',
        whyImportant: 'Default InnoDB `FULLTEXT` ignores 1–2 character words (`"Go"`, `"C#"`, `"AI"`) unless `innodb_ft_min_token_size` is configured cleanly!',
        realWorldUse: 'Product attribute search, unnesting webhook JSON arrays with `JSON_TABLE`, and hybrid SaaS metadata.',
        explanation: ['MySQL `->>` (`col->>"$.plan"`) extracts an unquoted string directly (`JSON_UNQUOTE(JSON_EXTRACT(...))`), while `JSON_TABLE` explodes embedded JSON arrays into relational rows ready for `JOIN` or `GROUP BY` cleanly in MySQL 8.0!', 'For `FULLTEXT` search (`MATCH(title, body) AGAINST(\'+sql -nosql\' IN BOOLEAN MODE)`), remember InnoDB defaults `innodb_ft_min_token_size = 3`, skipping 2-letter terms like `"AI"` or `"JS"` unless tuned and rebuilt.'],
        howItWorks: 'InnoDB parses JSON internally into a binary tree allowing O(1)/O(log N) nested key lookups; `FULLTEXT` maintains inverted auxiliary word tables.',
        syntax: 'SELECT id FROM docs WHERE MATCH(title, body) AGAINST(\'+mysql +index\' IN BOOLEAN MODE);',
        keyRules: ['Use `->>` instead of raw `->` in `WHERE` comparisons so strings do not retain extra `"quotes"`', 'Know `innodb_ft_min_token_size` skips short words (`< 3` chars by default) and English stopwords', 'Use `JSON_TABLE` in MySQL 8.0 to normalize incoming JSON array payloads into clean SQL rows'],
        commonMistakes: ['Comparing `meta->"$.plan" = \'Pro\'` failing silently because `->` returns `"\\"Pro\\""` with surrounding JSON quotes (`->>` fixes it!)', 'Expecting `FULLTEXT` to match `"Go"` or `"AI"` with default `min_token_size = 3`'],
        terminology: [
          { term: '->> Operator', definition: 'MySQL shorthand combining `JSON_EXTRACT` and `JSON_UNQUOTE` into a clean unquoted value.' },
          { term: 'JSON_TABLE', definition: 'MySQL 8 table function projecting a JSON document/array cleanly into typed relational columns and rows.' }
        ],
        code: `CREATE TABLE search_docs (id INT, title TEXT, tag TEXT);\nINSERT INTO search_docs VALUES (1, 'MySQL JSON_TABLE Guide', 'json'), (2, 'InnoDB Fulltext Index', 'search');\nSELECT id, title FROM search_docs WHERE tag = 'json';`,
        expectedOutput: 'CREATE TABLE search_docs (id, title, tag)\nINSERT INTO search_docs: 2 row(s) added.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'WHERE tag = \'json\';', explanation: 'Retrieves JSON-focused documentation articles cleanly.' }
        ],
        exercise: {
          title: 'Hybrid Metadata Catalog Lookup',
          question: 'Create `catalog_meta` (`id INT`, `title TEXT`, `format TEXT`), insert `(1, \'Webhook Spec\', \'json\')`, `(2, \'Search Index\', \'fulltext\')`, `(3, \'Schema DDL\', \'sql\')`, and filter `format = \'json\'`.',
          requirements: ['Query semi-structured format tag cleanly'],
          starterCode: `-- Create catalog_meta, seed 3 records, select format = 'json'\n`,
          hint: 'Use `SELECT id, title FROM catalog_meta WHERE format = \'json\';`.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE catalog_meta (id, title, format)\nINSERT INTO catalog_meta: 3 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE catalog_meta (id INT, title TEXT, format TEXT);\nINSERT INTO catalog_meta VALUES (1, 'Webhook Spec', 'json'), (2, 'Search Index', 'fulltext'), (3, 'Schema DDL', 'sql');\nSELECT id, title FROM catalog_meta WHERE format = 'json';`,
          solutionExplanation: 'Models structured filtering paired with MySQL JSON extraction patterns.'
        },
        mcqs: [
          { q: 'Why does `WHERE meta->"$.role" = \'admin\'` often evaluate FALSE in MySQL even when `"role": "admin"` exists?', opts: ['JSON is case inverted', '`->` retains wrapping JSON quotes (`"admin"`), whereas **`->>`** unquotes automatically to plain `admin`!', 'Requires `LIKE`', 'Only works in SQLite'], ans: 1, exp: 'Use `->>` (or `JSON_UNQUOTE`) cleanly!' },
          { q: 'Which MySQL 8 function converts a JSON array inside a column/parameter cleanly into normalized relational table rows?', opts: ['`UNWIND()`', '**`JSON_TABLE(...)`**!', '`EXPLODE_JSON()`', '`FLATTEN()`'], ans: 1, exp: 'Super clean way to batch-ingest JSON payload arrays in one `INSERT ... SELECT`!' },
          { q: 'Why might a MySQL `FULLTEXT` search for `"AI"` or `"Go"` return 0 results out of the box?', opts: ['Keywords reserved', 'Default `innodb_ft_min_token_size` is **3 characters**, silently ignoring 1- and 2-letter tokens unless adjusted!', 'Needs MyISAM', 'Only indexes numbers'], ans: 1, exp: 'Rebuild `FULLTEXT` indexes after adjusting `innodb_ft_min_token_size` cleanly.' },
          { q: 'Which boolean operator inside `AGAINST(\'+innodb -myisam\' IN BOOLEAN MODE)` requires a word AND excludes another?', opts: ['`AND` / `NOT`', '**`+`** (must include) and **`-`** (must exclude)!', '`*` / `!`', '`&` / `~`'], ans: 1, exp: 'Prefix `+` means required; `-` means exclude cleanly.' },
          { q: 'Advantage of `JSON_SET` / `JSON_REPLACE` over overwriting the entire JSON blob column?', opts: ['MySQL 8 logs smaller binary **partial JSON updates** cleanly in replication logs instead of rewriting 500 KB!', 'Converts to XML', 'Creates foreign keys', 'Deletes old rows'], ans: 0, exp: 'Reduces binlog I/O on large JSON documents significantly!' }
        ]
      }
    ]
  },
  {
    id: 'mysql-m3-transactions-locks',
    title: 'Module 3: InnoDB Transactions, Locking, Procedures & Views',
    description: 'Master MVCC REPEATABLE READ, next-key/gap locks, deadlock recovery, views, triggers, and stored routines cleanly.',
    topics: [
      {
        id: 'mysql-transactions-deadlock',
        title: 'InnoDB Transactions, REPEATABLE READ, Gap Locks & Deadlock Recovery',
        chapterTitle: 'Chapter 3: Transactions & Concurrency',
        difficulty: 'Intermediate',
        estimatedMinutes: 20,
        subtopics: ['START TRANSACTION / COMMIT / ROLLBACK', 'REPEATABLE READ default MVCC snapshot vs current reads (`FOR UPDATE`)', 'Gap Locks & Next-Key Locks preventing phantoms', 'Breaking AB-BA deadlocks + retry loops on Error 1213'],
        shortSummary: 'Keep multi-step InnoDB writes atomic under `REPEATABLE READ`, understand Gap/Next-Key locks, and eliminate AB-BA deadlocks via consistent lock ordering.',
        whyImportant: 'InnoDB deadlocks (`Error 1213: Deadlock found when trying to get lock; try restarting transaction`) happen naturally under concurrency—apps MUST order lock acquisitions and retry clean idempotent transactions.',
        realWorldUse: 'Wallet balance transfers, flash-sale inventory reservations, and batch queue workers.',
        explanation: ['InnoDB’s default isolation is **`REPEATABLE READ`**: plain `SELECT` queries read a consistent MVCC snapshot taken at transaction start with zero read locks, whereas `UPDATE` and `SELECT ... FOR UPDATE` perform **locking current reads** acquiring record and **gap locks** to block phantom inserts!', 'Lock multiple rows in ascending ID order (`ORDER BY id`) and wrap write transactions in a 3-attempt retry helper catching `ER_LOCK_DEADLOCK` (1213).'],
        howItWorks: 'InnoDB undo logs reconstruct historical MVCC snapshots for consistent reads while lock manager wait-for graphs immediately detect cycles and roll back the smaller victim transaction.',
        syntax: 'START TRANSACTION;\nUPDATE acct SET bal = bal - 50 WHERE id = 1;\nUPDATE acct SET bal = bal + 50 WHERE id = 2;\nCOMMIT;',
        keyRules: ['Keep transactions short and NEVER make external HTTP/email calls while holding row locks', 'Acquire multi-row locks consistently in ascending PK order (`ORDER BY id ASC`)', 'Remember `SELECT ... FOR UPDATE SKIP LOCKED` (MySQL 8.0+) builds clean worker job queues without lock waits!'],
        commonMistakes: ['Holding open transactions across user clicks or external payment webhooks', 'Failing to retry transient deadlock Error `1213` in backend service helpers'],
        terminology: [
          { term: 'Next-Key Lock', definition: 'Combination of a record lock plus a gap lock before the key in InnoDB preventing phantom inserts under `REPEATABLE READ`.' },
          { term: 'SKIP LOCKED', definition: 'MySQL 8 clause letting worker threads skip already-locked queue rows cleanly (`SELECT ... FOR UPDATE SKIP LOCKED`).' }
        ],
        code: `CREATE TABLE acct (id INT PRIMARY KEY, bal INT);\nINSERT INTO acct VALUES (1, 500), (2, 100);\nUPDATE acct SET bal = 450 WHERE id = 1;\nUPDATE acct SET bal = 150 WHERE id = 2;\nSELECT * FROM acct ORDER BY id ASC;`,
        expectedOutput: 'CREATE TABLE acct (id, bal)\nINSERT INTO acct: 2 row(s) added.\nUPDATE acct: 1 row(s) updated.\nUPDATE acct: 1 row(s) updated.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'UPDATE acct SET bal = 450 WHERE id = 1;', explanation: 'Always locks ID `1` BEFORE ID `2` to eliminate AB-BA cyclic deadlock risk.' },
          { line: 'UPDATE acct SET bal = 150 WHERE id = 2;', explanation: 'Completes the paired atomic ledger credit.' }
        ],
        exercise: {
          title: 'Ordered Multi-Row Escrow Transfer',
          question: 'Create `escrow` (`id INT`, `bal INT`), insert `(1, 1000)` and `(2, 200)`, update row `1` first (`bal = 750`) then row `2` (`bal = 450`), and select ordered by `id ASC`.',
          requirements: ['Lock and mutate ascending ID `1` before `2` preserving sum `1200`'],
          starterCode: `-- Create escrow, seed 1000 & 200, transfer 250 in ascending ID order, select ASC\n`,
          hint: 'Update `WHERE id = 1` first, then `WHERE id = 2`, then `SELECT * FROM escrow ORDER BY id ASC;`.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE escrow (id, bal)\nINSERT INTO escrow: 2 row(s) added.\nUPDATE escrow: 1 row(s) updated.\nUPDATE escrow: 1 row(s) updated.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE escrow (id INT, bal INT);\nINSERT INTO escrow VALUES (1, 1000), (2, 200);\nUPDATE escrow SET bal = 750 WHERE id = 1;\nUPDATE escrow SET bal = 450 WHERE id = 2;\nSELECT * FROM escrow ORDER BY id ASC;`,
          solutionExplanation: 'Consistent ascending lock ordering eliminates cyclic InnoDB deadlocks cleanly.'
        },
        mcqs: [
          { q: 'What happens if an app exception or crash halts mid-`START TRANSACTION` BEFORE `COMMIT`?', opts: ['InnoDB **ROLLBACK** automatically undoes uncommitted changes preserving atomicity!', 'Half rows remain saved', 'DB drops table', 'Switches to MyISAM'], ans: 0, exp: 'Atomicity guarantees all-or-nothing writes cleanly.' },
          { q: 'Why NEVER invoke external REST/Stripe HTTP API calls INSIDE an open MySQL transaction?', opts: ['MySQL blocks DNS', 'Pins DB connections & InnoDB row/gap locks idle over slow network waits, crashing site throughput!', 'Corrupts UTF-8', 'Breaks JSON'], ans: 1, exp: 'Perform external API I/O outside transaction boundaries!' },
          { q: 'Simple engineering discipline eliminating mutual deadlock between Transfer `(1 -> 2)` and `(2 -> 1)`?', opts: ['Acquire row locks consistently sorted by **ascending Primary Key ID** (`1` before `2` always)!', 'Drop primary key', 'Turn off MVCC', 'Use `sleep()`'], ans: 0, exp: 'Breaks circular wait graphs completely.' },
          { q: 'Default InnoDB transaction isolation level in MySQL?', opts: ['`READ UNCOMMITTED`', '`READ COMMITTED`', '**`REPEATABLE READ`** (backed by MVCC snapshots + Next-Key gap locks)!', '`SERIALIZABLE`'], ans: 2, exp: 'Note PostgreSQL defaults to `READ COMMITTED`, while MySQL InnoDB defaults to `REPEATABLE READ`!' },
          { q: 'MySQL 8 clause letting multiple background workers pop distinct queued jobs without blocking each other?', opts: ['`IGNORE LOCKS`', '**`SELECT ... FOR UPDATE SKIP LOCKED LIMIT 1`**!', '`WITH (NOLOCK)`', '`READ UNCOMMITTED`'], ans: 1, exp: 'Safe SQL worker queue primitive built into MySQL 8.0+.' }
        ]
      },
      {
        id: 'mysql-views-triggers-routines',
        title: 'Views, Triggers & Stored Routines in MySQL 8',
        chapterTitle: 'Chapter 3: Transactions & Concurrency',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['CREATE OR REPLACE VIEW & ALGORITHM=MERGE/TEMPTABLE', 'BEFORE/AFTER Triggers & DELIMITER syntax', 'Stored Procedures (`IN`/`OUT`) vs app services', 'Why MySQL lacks built-in Materialized Views'],
        shortSummary: 'Encapsulate reusable reporting joins safely via MySQL `VIEW`s, understand MySQL `DELIMITER` syntax for triggers/procedures, and notice MySQL has NO native Materialized Views.',
        whyImportant: 'Unlike PostgreSQL and Oracle, MySQL has **zero native `MATERIALIZED VIEW`** command—cached rollups in MySQL use scheduled summary tables (`ON DUPLICATE KEY UPDATE`) or Redis!',
        realWorldUse: 'Redacted non-PII analytics views, audit-log `updated_at` helpers, and rollup summary tables.',
        explanation: ['Standard MySQL `VIEW`s expand cleanly (`ALGORITHM=MERGE`) when simple, or buffer (`TEMPTABLE`) when containing `GROUP BY`/`DISTINCT`. Note MySQL views cannot take `WHERE` optimization across `TEMPTABLE` easily—keep views clean!', 'Because MySQL lacks `REFRESH MATERIALIZED VIEW`, engineers populate explicit summary tables periodically via scheduled SQL jobs (`INSERT INTO daily_summary SELECT ... ON DUPLICATE KEY UPDATE ...`).'],
        howItWorks: 'Trigger/procedure definitions temporarily swap client `DELIMITER //` so inner semicolons don’t prematurely end the `CREATE TRIGGER` block.',
        syntax: 'CREATE OR REPLACE VIEW v_pro_users AS SELECT id, name FROM users WHERE plan = \'Pro\';',
        keyRules: ['Use explicit `ON UPDATE CURRENT_TIMESTAMP` on columns instead of writing boilerplate `BEFORE UPDATE` triggers just for `updated_at`!', 'Note MySQL does NOT offer transactional DDL (`CREATE TABLE` / `ALTER TABLE` implicitly **commits** any open MySQL transaction!)', 'Use explicit summary tables or Redis cleanly since MySQL lacks native Materialized Views'],
        commonMistakes: ['Putting `CREATE TABLE` or `TRUNCATE` inside an open MySQL `START TRANSACTION` expecting `ROLLBACK` to undo it (MySQL DDL triggers an **implicit COMMIT**!)', 'Writing a `BEFORE UPDATE` trigger solely to set `updated_at` when MySQL supports `DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP` natively!'],
        terminology: [
          { term: 'Implicit DDL Commit', definition: 'In MySQL, DDL commands (`CREATE`, `ALTER`, `TRUNCATE`, `DROP`) automatically commit any active transaction and cannot be rolled back!' },
          { term: 'DELIMITER //', definition: 'MySQL CLI client directive temporarily switching statement terminators around multi-statement triggers/procedures.' }
        ],
        code: `SELECT id, name FROM users WHERE plan = 'Pro' ORDER BY id ASC;`,
        expectedOutput: 'SELECT returned 2 row(s).',
        lineByLine: [
          { line: 'SELECT id, name FROM users WHERE plan = \'Pro\' ORDER BY id ASC;', explanation: 'Filters non-PII Pro account columns cleanly matching `CREATE OR REPLACE VIEW v_pro_users`.' }
        ],
        exercise: {
          title: 'Daily Metrics Summary Rollup Table',
          question: 'Create `daily_metrics` (`day TEXT`, `signups INT`), insert `(\'2026-05-01\', 18)` and `(\'2026-05-02\', 25)`, update `2026-05-02` to `30`, and select all ordered by `day DESC`.',
          requirements: ['Model scheduled summary cache table replacement for Materialized Views in MySQL'],
          starterCode: `-- Create daily_metrics, insert 2 days, update day 2 to 30, select DESC\n`,
          hint: 'Use `UPDATE daily_metrics SET signups = 30 WHERE day = \'2026-05-02\'; SELECT * FROM daily_metrics ORDER BY day DESC;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE daily_metrics (day, signups)\nINSERT INTO daily_metrics: 2 row(s) added.\nUPDATE daily_metrics: 1 row(s) updated.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE daily_metrics (day TEXT, signups INT);\nINSERT INTO daily_metrics VALUES ('2026-05-01', 18), ('2026-05-02', 25);\nUPDATE daily_metrics SET signups = 30 WHERE day = '2026-05-02';\nSELECT * FROM daily_metrics ORDER BY day DESC;`,
          solutionExplanation: 'Demonstrates explicit summary rollup tables used cleanly in MySQL production analytics.'
        },
        mcqs: [
          { q: 'Critical MySQL transaction behavior difference compared to PostgreSQL/SQLite if you run `ALTER TABLE` or `TRUNCATE` inside an open transaction?', opts: ['Rolls back cleanly on `ROLLBACK`', 'MySQL DDL causes an **implicit `COMMIT`** immediately — neither the preceding writes nor DDL can be rolled back!', 'Throws lock error always', 'Deletes database'], ans: 1, exp: 'Never mix DDL schema changes into application business transactions in MySQL!' },
          { q: 'Cleanest built-in MySQL column definition keeping `updated_at` synced automatically WITHOUT writing a trigger?', opts: ['`DATETIME DEFAULT NULL`', '**`DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`**!', '`TIMESTAMP TRIGGER`', '`AUTO_TIME`'], ans: 1, exp: 'Zero trigger overhead and completely declarative.' },
          { q: 'How do MySQL teams handle cached heavy dashboard aggregates given MySQL lacks PostgreSQL-style `MATERIALIZED VIEW`s?', opts: ['No caching possible', 'Maintain an explicit **Summary / Rollup table** updated via `ON DUPLICATE KEY UPDATE` or scheduled Event/worker + Redis!', 'Enable `MyISAM`', 'Use `VIEW WITH CACHE`'], ans: 1, exp: 'Standard pattern on high-scale MySQL backends.' },
          { q: 'Why do MySQL `CREATE PROCEDURE` scripts temporarily write `DELIMITER //` at the top?', opts: ['Improves loop performance', 'Prevents the MySQL client from breaking on internal `;` statements before the whole `END //` block finishes!', 'Encrypts parameters', 'Enables InnoDB'], ans: 1, exp: 'Remember to reset `DELIMITER ;` cleanly afterward!' },
          { q: 'Which MySQL `VIEW` option prevents callers from updating rows through a filtered view (`WHERE plan = \'Pro\'`) to change `plan` out of view scope?', opts: ['`WITH CHECK OPTION`', '`STRICT VIEW`', '`READ COMMITTED`', '`LOCK VIEW`'], ans: 0, exp: '`WITH CHECK OPTION` validates view-level `WHERE` predicates on `INSERT`/`UPDATE`.' }
        ]
      },
      {
        id: 'mysql-partitioning-scale',
        title: 'MySQL Partitioning, Slow Query Log & High-Scale Pagination',
        chapterTitle: 'Chapter 3: Transactions & Concurrency',
        difficulty: 'Advanced',
        estimatedMinutes: 18,
        subtopics: ['RANGE Partitioning for fast time-series archiving (`DROP PARTITION`)', 'Enabling `slow_query_log` & `long_query_time`', 'Keyset pagination vs `OFFSET` inside InnoDB', 'Invisible indexes (`ALTER INDEX ... INVISIBLE`) safe drop testing'],
        shortSummary: 'Test dropping suspect indexes risk-free with MySQL 8 **Invisible Indexes**, archive time-series data instantaneously with `DROP PARTITION`, and spot slow queries with `slow_query_log`.',
        whyImportant: 'Dropping a huge index blindly in production only to realize one batch report needed it forces a multi-hour rebuild—**Invisible Indexes** let you hide an index instantly and flip it visible in 1ms if latency spikes!',
        realWorldUse: 'Safe index deprecation, audit log retention (`DROP PARTITION`), and APM query triage.',
        explanation: ['In MySQL 8.0, `ALTER TABLE orders ALTER INDEX idx_old INVISIBLE` hides an index from the optimizer while keeping it maintained—if nothing slows down over a week, drop it safely; if something regresses, toggle `VISIBLE` instantaneously!', 'Similarly, partitioning giant audit logs by `RANGE (YEAR(created_at))` lets you purge an entire expired year in milliseconds with `DROP PARTITION` instead of multi-hour `DELETE` locks.'],
        howItWorks: 'Invisible indexes bypass optimizer plan consideration without erasing B-Tree pages; Partition Pruning skips irrelevant disk partitions cleanly.',
        syntax: 'ALTER TABLE orders ALTER INDEX idx_legacy INVISIBLE;',
        keyRules: ['Use **Invisible Indexes** in MySQL 8 before permanently dropping suspect large indexes', 'Note MySQL requires every `UNIQUE`/`PRIMARY KEY` on a partitioned table to include the partitioning column!', 'Always turn on `slow_query_log` (`long_query_time = 0.5`) to catch unindexed `ALL` scans early'],
        commonMistakes: ['Partitioning small `<10M` row tables without measuring (hurts cross-partition queries without helping!)', 'Running huge single `DELETE FROM logs WHERE created_at < ...` locking millions of InnoDB rows instead of chunked deletes or `DROP PARTITION`'],
        terminology: [
          { term: 'Invisible Index', definition: 'MySQL 8 index maintained during writes yet hidden from the query planner for zero-downtime rollback testing before `DROP INDEX`.' },
          { term: 'Chunked Deletion', definition: 'Purging huge tables in small batches (`DELETE ... WHERE ... LIMIT 5000` with brief sleeps) to avoid giant InnoDB undo/lock stalls.' }
        ],
        code: `CREATE TABLE partition_logs (id INT, yr INT, msg TEXT);\nINSERT INTO partition_logs VALUES (1, 2025, 'archived'), (2, 2026, 'active');\nSELECT id, yr, msg FROM partition_logs WHERE yr = 2026;`,
        expectedOutput: 'CREATE TABLE partition_logs (id, yr, msg)\nINSERT INTO partition_logs: 2 row(s) added.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'WHERE yr = 2026;', explanation: 'Mirrors MySQL partition pruning scanning only the active `2026` bucket cleanly.' }
        ],
        exercise: {
          title: 'Active Year Partition Filter Query',
          question: 'Create `audit_parts` (`id INT`, `yr INT`, `kind TEXT`), insert `(1, 2024, \'old\')`, `(2, 2026, \'login\')`, `(3, 2026, \'checkout\')`, and query active `yr = 2026` events ordered by `id ASC`.',
          requirements: ['Filter cleanly by partition key `yr = 2026`'],
          starterCode: `-- Create audit_parts, insert 3 events across 2024 & 2026, filter yr = 2026\n`,
          hint: 'Use `WHERE yr = 2026 ORDER BY id ASC;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE audit_parts (id, yr, kind)\nINSERT INTO audit_parts: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE audit_parts (id INT, yr INT, kind TEXT);\nINSERT INTO audit_parts VALUES (1, 2024, 'old'), (2, 2026, 'login'), (3, 2026, 'checkout');\nSELECT id, kind FROM audit_parts WHERE yr = 2026 ORDER BY id ASC;`,
          solutionExplanation: 'Aligns query filtering cleanly with partition pruning keys.'
        },
        mcqs: [
          { q: 'Smartest zero-risk workflow in MySQL 8 before permanently running `DROP INDEX` on a 50 GB table?', opts: ['Drop immediately and hope', 'Toggle **`ALTER TABLE t ALTER INDEX idx INVISIBLE`** first — instant 1ms rollback if queries slow down!', 'Restart MySQL', 'Convert to MyISAM'], ans: 1, exp: 'Invisible indexes remain updated cleanly while ignored by the query planner.' },
          { q: 'Why delete 10 million expired log rows in chunks (`LIMIT 5000` loops) OR via `DROP PARTITION` rather than one giant `DELETE`?', opts: ['Single massive `DELETE` bloats InnoDB Undo/Redo logs, locks millions of rows, and spikes replication lag on replicas!', 'MySQL caps `DELETE` at 1,000 rows', 'Breaks `utf8mb4`', 'Requires root'], ans: 0, exp: 'Chunked deletes keep replica lag and lock contention tiny.' },
          { q: 'Rule enforced on MySQL partitioned tables regarding `PRIMARY KEY` / `UNIQUE` keys?', opts: ['No primary key allowed', 'Every unique/primary key MUST include ALL columns used in the table’s partitioning expression!', 'Only `TEXT` partitions work', 'Max 2 partitions'], ans: 1, exp: 'MySQL checks uniqueness within each partition independently.' },
          { q: 'Which log captures queries exceeding `long_query_time` seconds (and unindexed scans if `log_queries_not_using_indexes` is on)?', opts: ['Binary log (`binlog`)', '**Slow Query Log (`slow_query_log`)**', 'Error log only', 'Undo log'], ans: 1, exp: 'Pair with `pt-query-digest` or Performance Schema to find top DB bottlenecks.' },
          { q: 'MySQL 8 Online DDL (`ALGORITHM=INSTANT`) lets which `ALTER TABLE` operations finish in milliseconds without copying table data?', opts: ['Changing `INT` to `VARCHAR`', 'Appending or dropping standard columns (8.0.29+) instantaneously via metadata edits!', 'Rebuilding Primary Key', 'Converting MyISAM'], ans: 1, exp: 'Wait: verify online DDL guarantees (`gh-ost` / `pt-online-schema-change`) before running locking type changes in prod!' }
        ]
      }
    ]
  },
  {
    id: 'mysql-m4-ops-security',
    title: 'Module 4: Replication, Backups, Security & App Integration',
    description: 'Configure least-privilege MySQL users, parameter safety, Read Replicas, consistent hot mysqldump backups, and Node/Python/ORM pooling.',
    topics: [
      {
        id: 'mysql-backup-security',
        title: 'Least-Privilege Users, Read Replicas & Consistent `mysqldump` Backups',
        chapterTitle: 'Chapter 4: Production Ops & Security',
        difficulty: 'Intermediate',
        estimatedMinutes: 18,
        subtopics: ['Dedicated least-privilege app users (never root!)', 'mysqldump --single-transaction non-locking InnoDB backups', 'Asynchronous Read-Replica lag (`read-your-own-writes`)', 'Parameterized `?` queries & TLS connections'],
        shortSummary: 'Protect production MySQL credentials via scoped roles, run consistent InnoDB snapshots without downtime (`--single-transaction`), and handle asynchronous read-replica lag safely.',
        whyImportant: 'Forgetting `--single-transaction` on `mysqldump` locks every table globally (`FLUSH TABLES WITH READ LOCK`)—taking an active SaaS app offline during nightly backups!',
        realWorldUse: 'Nightly CI/cron backups, RDS Multi-AZ/Read Replicas, and secure Node/Python database drivers.',
        explanation: ['Pass **`--single-transaction`** to `mysqldump` on InnoDB cleanly so MySQL opens one `REPEATABLE READ` MVCC snapshot across all tables without locking live writes!', 'When routing reads to MySQL **Read Replicas**, remember asynchronous binary-log replication can lag by 50–500ms—always route immediate post-write reads (like after creating a profile or invoice) to the **Primary** node so users never hit `"Not Found"`!'],
        howItWorks: '`--single-transaction` reads consistent MVCC versions at backup start while concurrent app writes continue unimpeded.',
        syntax: 'mysqldump --single-transaction --routines --triggers app_db > backup.sql',
        keyRules: ['ALWAYS include `--single-transaction` on InnoDB `mysqldump` commands', 'Never connect web apps using `root`@`%` — grant minimal `SELECT, INSERT, UPDATE, DELETE` on target schema only', 'Read critical post-write mutations from the Primary DB rather than lagging Read Replicas'],
        commonMistakes: ['Running `mysqldump` without `--single-transaction` locking production tables mid-day', 'Writing to Primary then immediately querying an async Read Replica for the newly inserted row'],
        terminology: [
          { term: '--single-transaction', definition: 'InnoDB `mysqldump` flag capturing a point-in-time consistent snapshot without global write locks.' },
          { term: 'Read-After-Write Consistency', definition: 'Routing reads right after a user mutation to the Primary DB so replication lag never hides fresh writes.' }
        ],
        code: `CREATE TABLE db_roles (id INT, account TEXT, can_drop INT);\nINSERT INTO db_roles VALUES (1, 'app_svc', 0), (2, 'analytics_ro', 0), (3, 'dba_admin', 1);\nSELECT id, account FROM db_roles WHERE can_drop = 0;`,
        expectedOutput: 'CREATE TABLE db_roles (id, account, can_drop)\nINSERT INTO db_roles: 3 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'WHERE can_drop = 0;', explanation: 'Verifies application & BI service roles follow strict least-privilege rules.' }
        ],
        exercise: {
          title: 'Replica Routing & Safe Backup Audit',
          question: 'Create `backup_jobs` (`id INT`, `mode TEXT`, `locks_writes INT`), insert `(1, \'single-transaction\', 0)` and `(2, \'lock-all-tables\', 1)`, and select non-locking backup configs (`locks_writes = 0`).',
          requirements: ['Select consistent hot backup mode cleanly'],
          starterCode: `-- Create backup_jobs, insert 2 modes, select locks_writes = 0\n`,
          hint: 'Use `WHERE locks_writes = 0;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE backup_jobs (id, mode, locks_writes)\nINSERT INTO backup_jobs: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE backup_jobs (id INT, mode TEXT, locks_writes INT);\nINSERT INTO backup_jobs VALUES (1, 'single-transaction', 0), (2, 'lock-all-tables', 1);\nSELECT id, mode FROM backup_jobs WHERE locks_writes = 0;`,
          solutionExplanation: 'Reinforces consistent non-blocking InnoDB snapshot flags.'
        },
        mcqs: [
          { q: 'Which flag lets `mysqldump` capture a consistent InnoDB backup WITHOUT locking out live writes?', opts: ['**`--single-transaction`**', '`--lock-all-tables`', '`--force-drop`', '`--skip-acid`'], ans: 0, exp: 'Leverages InnoDB MVCC consistent snapshot cleanly!' },
          { q: 'Why might a user immediately refresh after editing their profile and briefly see old data when reading from a MySQL **Read Replica**?', opts: ['Browser CSS cache', 'Asynchronous binlog **replication lag** causes read-after-write staleness — read immediate user writes from Primary!', 'Replicas ignore `PRIMARY KEY`', 'Replicas run MyISAM'], ans: 1, exp: 'Track short per-session primary stickiness or read post-write endpoints from Primary.' },
          { q: 'Why enforce parameterized prepared statements (`?`) across ALL dynamic MySQL queries?', opts: ['Structurally eliminates **SQL Injection** across drivers!', 'Formats dates automatically', 'Makes DB free', 'Skips indexes'], ans: 0, exp: 'Bound values never execute as SQL syntax.' },
          { q: 'Note: why avoid `mysql.createPool` returning unconfigured `charset` in older Node `mysql2` setups?', opts: ['Throws syntax errors', 'Ensure connection config sets `charset: \'utf8mb4\'` + `timezone: \'Z\'` consistently so Node never mangles emojis or local dates!', 'Disables pooling', 'Forces MyISAM'], ans: 1, exp: 'Explicit driver charset & UTC timezone prevents silent mismatches!' },
          { q: 'Minimum MySQL privilege set needed by a standard CRUD backend service?', opts: ['`ALL PRIVILEGES ON *.*` (`root`)', '`SELECT, INSERT, UPDATE, DELETE` scoped strictly to `app_db.*` (separate elevated role for CI migrations only)!', '`DROP` + `SUPER`', '`SELECT` only'], ans: 1, exp: 'Keeps runtime credentials safely sandboxed from schema destruction.' }
        ]
      },
      {
        id: 'mysql-replication-binlog-ha',
        title: 'Binary Logs (GTID), Point-in-Time Recovery (PITR) & Online Schema Changes',
        chapterTitle: 'Chapter 4: Production Ops & Security',
        difficulty: 'Advanced',
        estimatedMinutes: 18,
        subtopics: ['Row-Based Binary Logging (binlog_format = ROW)', 'Point-in-Time Recovery (`mysqlbinlog`)', 'GTID replication safety', 'Online schema tools (`gh-ost` / `pt-online-schema-change`)'],
        shortSummary: 'Understand how MySQL’s **Binary Log (`binlog`)** drives replication and Point-in-Time Recovery (`PITR`), and run huge schema migrations cleanly with zero table locks.',
        whyImportant: 'Nightly backups alone lose up to 24 hours of transactions on failure—combining nightly `mysqldump` + continuous binary logs unlocks recovery right up to the exact second before an accidental `DROP`!',
        realWorldUse: 'RDS automated PITR, disaster recovery drills, and zero-downtime 100M-row table migrations.',
        explanation: ['InnoDB uses the **Redo/Undo log** internally for crash atomicity, whereas the server-level **Binary Log (`binlog`)** records committed logical changes (prefer `ROW` format + **GTIDs**) for Replicas and **Point-in-Time Recovery (PITR)**.', 'When altering huge busy tables that cannot use `ALGORITHM=INSTANT` (e.g., changing column type `INT -> BIGINT`), triggerless ghost migration tools like **gh-ost** shadow-copy rows asynchronously and cut over atomically in milliseconds without blocking production traffic!'],
        howItWorks: 'Nightly dump restores baseline up to 02:00 AM, and `mysqlbinlog --stop-datetime` replays GTID transactions cleanly up to 14:32:05 right before an incident.',
        syntax: '-- Restore nightly backup.sql, then replay binlogs via mysqlbinlog --stop-datetime="2026-05-09 14:32:00"',
        keyRules: ['Keep `binlog_format = ROW` and GTID mode enabled in production for reliable failover/PITR', 'Practice restoring a backup + replaying binlogs periodically ("untested backups don’t exist!")', 'Use `gh-ost` or `pt-online-schema-change` for heavy `ALTER TABLE` mutations on huge high-TPS tables'],
        commonMistakes: ['Mixing up `binlog` retention (`binlog_expire_logs_seconds`), letting binary logs fill root disk to 100% crashing MySQL!', 'Running heavy locking `ALTER TABLE` directly on 50M-row tables during peak traffic'],
        terminology: [
          { term: 'GTID', definition: 'Global Transaction Identifier uniquely tagging every committed transaction across Primary and Replicas for safe failover.' },
          { term: 'PITR', definition: 'Point-in-Time Recovery combining a full snapshot backup with binary log replay up to a target timestamp.' }
        ],
        code: `CREATE TABLE recovery_steps (step_num INT, action TEXT);\nINSERT INTO recovery_steps VALUES (1, 'Restore single-transaction dump'), (2, 'Replay ROW binlogs via GTID');\nSELECT * FROM recovery_steps ORDER BY step_num ASC;`,
        expectedOutput: 'CREATE TABLE recovery_steps (step_num, action)\nINSERT INTO recovery_steps: 2 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'ORDER BY step_num ASC;', explanation: 'Documents sequential snapshot + binlog replay order cleanly.' }
        ],
        exercise: {
          title: 'PITR Migration Audit Check',
          question: 'Create `schema_ops` (`id INT`, `op TEXT`, `safe_online INT`), insert `(1, \'ADD COLUMN INSTANT\', 1)`, `(2, \'gh-ost INT->BIGINT\', 1)`, `(3, \'LOCK TABLE COPY\', 0)`, and select online-safe strategies (`safe_online = 1`).',
          requirements: ['Filter zero-downtime migration strategies cleanly'],
          starterCode: `-- Create schema_ops, seed 3 strategies, select safe_online = 1\n`,
          hint: 'Use `WHERE safe_online = 1;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE schema_ops (id, op, safe_online)\nINSERT INTO schema_ops: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE schema_ops (id INT, op TEXT, safe_online INT);\nINSERT INTO schema_ops VALUES (1, 'ADD COLUMN INSTANT', 1), (2, 'gh-ost INT->BIGINT', 1), (3, 'LOCK TABLE COPY', 0);\nSELECT id, op FROM schema_ops WHERE safe_online = 1;`,
          solutionExplanation: 'Reinforces MySQL 8 `INSTANT` DDL and shadow-copy `gh-ost` workflows.'
        },
        mcqs: [
          { q: 'Two components combined to execute **Point-in-Time Recovery (PITR)** to 14:32:00 right before an accidental `DELETE`?', opts: ['`EXPLAIN` + `CACHE`', 'Latest full **`mysqldump` snapshot** + replaying **`binlog` events** up to `--stop-datetime`!', '`SELECT` + `MyISAM`', 'Temp tables'], ans: 1, exp: 'Nightly snapshots alone cannot recover mid-day changes without binlogs!' },
          { q: 'Why prefer `binlog_format = ROW` over `STATEMENT` in MySQL replication?', opts: ['Smaller logs always', 'Avoids non-deterministic function drift (`UUID()`, `NOW()`, `LIMIT` without `ORDER BY`) splitting Primary and Replica data!', 'Disables GTIDs', 'Skips `COMMIT`'], ans: 1, exp: '`ROW` is default in MySQL 8 for safe exact replication.' },
          { q: 'Why do production DBAs run **`gh-ost`** instead of raw `ALTER TABLE MODIFY COLUMN` on a busy 80M-row table?', opts: ['Skips disk storage', 'Copies rows gradually into a shadow table via binlog stream and swaps atomically without blocking app writes!', 'Turns off ACID', 'Compresses integers'], ans: 1, exp: 'Prevents multi-minute/hour metadata lock outages.' },
          { q: 'Operational crisis if `binlog_expire_logs_seconds` is unbounded and nobody monitors disk space?', opts: ['Slows `SELECT` 5%', 'Binary logs grow until disk hits 100% full, **halting MySQL writes completely**!', 'Deletes Primary Keys', 'Resets passwords'], ans: 1, exp: 'Always configure automatic binlog expiration + disk alerts!' },
          { q: 'Advantage of **GTID** replication vs old `(binlog_file, position)` replication?', opts: ['Auto-tracks exact global transaction IDs across servers, making Replica promotion & failover dramatically safer!', 'Replaces InnoDB', 'No network needed', 'Doubles RAM'], ans: 0, exp: 'Modern MySQL HA relies cleanly on GTIDs.' }
        ]
      },
      {
        id: 'mysql-app-integration-pooling',
        title: 'Connecting Applications Safely: Prepared Statements, N+1 Prevention & Pooling',
        chapterTitle: 'Chapter 4: Production Ops & Security',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Server-side vs emulated prepared statements', 'Avoiding ORM N+1 query storms (`WHERE id IN (...)` / JOIN)', 'Setting sensible query timeouts (`MAX_EXECUTION_TIME`)', 'Handling transient disconnects & `ER_DUP_ENTRY`'],
        shortSummary: 'Connect Node (`mysql2`/Prisma/Drizzle), Python, and Go cleanly to MySQL with prepared statements, query timeouts, N+1 elimination, and graceful duplicate-key handling.',
        whyImportant: 'Even a well-indexed MySQL database stalls if an ORM emits 500 sequential round-trips per page load (`N+1`) or lets runaway report queries hog CPUs forever without `MAX_EXECUTION_TIME`.',
        realWorldUse: 'High-concurrency Express/Next.js backends, Laravel Eloquent optimization, and Go/Python REST services.',
        explanation: ['Always enforce parameterized prepared statements (`pool.execute(sql, [id])` in Node `mysql2`).', 'Use MySQL 8 optimizer hint `SELECT /*+ MAX_EXECUTION_TIME(2000) */ ...` on risky search endpoints so runaway scans abort cleanly after 2 seconds instead of saturating all CPU cores! And catch `ER_DUP_ENTRY` (`1062`) directly instead of check-then-insert race conditions!'],
        howItWorks: 'Pool helpers checkout existing authenticated TCP threads in microseconds, bind typed scalars safely, and return connections cleanly inside `finally`.',
        syntax: 'SELECT /*+ MAX_EXECUTION_TIME(2000) */ id, name FROM users WHERE active = true;',
        keyRules: ['Prevent N+1 ORM loops with `JOIN` or batched `WHERE user_id IN (...)` lookups', 'Catch `ER_DUP_ENTRY` (`1062`) or use `ON DUPLICATE KEY UPDATE` instead of check-then-insert races', 'Cap user-facing analytics timeouts (`MAX_EXECUTION_TIME`)'],
        commonMistakes: ['Running `await db.query(...)` per item inside `Array.map` (`N+1` explosion)', 'Leaking pooled connections on early `throw` by calling `conn.beginTransaction()` without `try { ... } finally { conn.release(); }`'],
        terminology: [
          { term: 'MAX_EXECUTION_TIME', definition: 'MySQL 8 query optimizer hint aborting a slow `SELECT` cleanly after `N` milliseconds.' },
          { term: 'ER_DUP_ENTRY (1062)', definition: 'Deterministic MySQL error code raised cleanly on unique/primary constraint collisions.' }
        ],
        code: `SELECT u.id, u.name, COUNT(o.id) AS total_orders\nFROM users u\nJOIN orders o ON o.user_id = u.id\nGROUP BY u.name\nORDER BY total_orders DESC;`,
        expectedOutput: 'SELECT returned 3 row(s).',
        lineByLine: [
          { line: 'JOIN orders o ON o.user_id = u.id GROUP BY u.name', explanation: 'Fetches counts across all users in ONE SQL query instead of N+1 loops.' }
        ],
        exercise: {
          title: 'Eliminate N+1 Per-User Order Sum',
          question: 'Replace an N+1 loop cleanly by writing ONE `JOIN` + `GROUP BY` query across `users u` and `orders o` returning `u.name` and `SUM(o.total) AS revenue` sorted by `revenue DESC`.',
          requirements: ['Compute all user revenues in a single batched SQL query'],
          starterCode: `-- Single batched JOIN + GROUP BY query over users & orders sorted by revenue DESC\n`,
          hint: 'Use `SELECT u.name, SUM(o.total) AS revenue FROM users u JOIN orders o ON o.user_id = u.id GROUP BY u.name ORDER BY revenue DESC;`',
          testCases: [{ input: '', expectedOutput: 'SELECT returned 3 row(s).' }],
          solutionCode: `SELECT u.name, SUM(o.total) AS revenue FROM users u JOIN orders o ON o.user_id = u.id GROUP BY u.name ORDER BY revenue DESC;`,
          solutionExplanation: 'Replaces `1 + N` sequential TCP queries with one single database pass.'
        },
        mcqs: [
          { q: 'Why does leaking a manual `const conn = await pool.getConnection()` without `finally { conn.release(); }` crash MySQL apps under load?', opts: ['Syntax error', 'When a query throws mid-transaction, the unreleased connection stays stuck checked out until the pool hits **100% exhaustion**, hanging all requests!', 'Deletes tables', 'Turns off UTF-8'], ans: 1, exp: 'Always release checked-out pool connections inside `finally`!' },
          { q: 'Right way to handle duplicate user signup (`email` already taken) without a race condition?', opts: ['`SELECT` email first, wait 10ms, then `INSERT`', 'Enforce `UNIQUE(email)` in MySQL and catch deterministic **`ER_DUP_ENTRY` (`1062`)** (return friendly HTTP 409)!', 'Ignore uniqueness', 'Use `FLOAT`'], ans: 1, exp: 'Two concurrent signups pass a `SELECT` check simultaneously; DB `UNIQUE` prevents duplicates cleanly.' },
          { q: 'MySQL 8 query hint capping a heavy `SELECT` runtime to 1,500 milliseconds before safely aborting?', opts: ['`LIMIT 1500`', '**`SELECT /*+ MAX_EXECUTION_TIME(1500) */ ...`**', '`TIMEOUT 1500;`', '`EXIT 1500`'], ans: 1, exp: 'Protects shared DB pools from runaway queries.' },
          { q: 'How do you convert `500` ORM child queries (`for user of users: fetch orders`) down to `1–2` queries?', opts: ['Add 500 pools', 'Eager-load with a single **`JOIN`** or batched **`WHERE user_id IN (...)`** query!', 'Disable InnoDB', 'Run in `MyISAM`'], ans: 1, exp: 'Fixes classic ORM `N+1` latency explosions immediately.' },
          { q: 'In Node `mysql2`, difference between `pool.query(sql, args)` and `pool.execute(sql, args)`?', opts: ['Identical', '`execute()` uses true **binary prepared statements** cached per connection cleanly (protecting types & parsing)!', '`query()` skips `WHERE`', '`execute()` deletes rows'], ans: 1, exp: '`execute()` prepares and caches server-side statement plans safely.' }
        ]
      },
      {
        id: 'mysql-window-frames-lag',
        title: 'MySQL 8 Window Frames (`ROWS BETWEEN`), `LAG`/`LEAD` & Moving Averages',
        chapterTitle: 'Chapter 4: Production Ops & Security',
        difficulty: 'Advanced',
        estimatedMinutes: 18,
        subtopics: ['ROWS BETWEEN 6 PRECEDING AND CURRENT ROW moving windows', 'RANGE vs ROWS frame trap on duplicate dates', 'LAG() & LEAD() period-over-period growth', 'Named WINDOW w AS (...) definitions in MySQL 8'],
        shortSummary: 'Build cumulative revenue charts, 7-day rolling averages, and day-over-day diffs natively in MySQL 8 using Window Frames, `LAG`/`LEAD`, and named `WINDOW` aliases.',
        whyImportant: 'Default `RANGE` window frames lump tied dates together unintentionally; switching explicitly to `ROWS BETWEEN` ensures strict rolling totals!',
        realWorldUse: 'SaaS MRR growth charts, financial moving averages, and time-series delta alerts.',
        explanation: ['MySQL 8 supports named `WINDOW w AS (PARTITION BY account_id ORDER BY day)` definitions reused across multiple aggregates (`SUM`, `AVG`, `LAG`) in one clean scan!'],
        howItWorks: 'The window frame slides row-by-row when `ROWS BETWEEN` is given, avoiding duplicate-key peer jumps.',
        syntax: 'SELECT day, rev, SUM(rev) OVER (ORDER BY day ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running FROM sales;',
        keyRules: ['Specify `ROWS BETWEEN` cleanly for deterministic row-by-row running totals', 'Use named `WINDOW w AS (...)` when 2+ metrics share the exact partition/sort spec'],
        commonMistakes: ['Omitting `ROWS BETWEEN` and hitting unexpected `RANGE` peer sums when two sales share the same timestamp'],
        terminology: [
          { term: 'Named WINDOW Clause', definition: 'MySQL 8 shorthand (`WINDOW w AS (...)`) factoring repeated `OVER (...)` specs into one definition.' },
          { term: 'Moving Frame (`ROWS BETWEEN`)', definition: 'Explicit row offset bounds calculating rolling 7-day averages or strict cumulative sums cleanly.' }
        ],
        code: `CREATE TABLE my_daily (id INT, day TEXT, rev INT);\nINSERT INTO my_daily VALUES (1, 'D1', 100), (2, 'D2', 250), (3, 'D3', 180);\nSELECT id, day, rev FROM my_daily ORDER BY id ASC;`,
        expectedOutput: 'CREATE TABLE my_daily (id, day, rev)\nINSERT INTO my_daily: 3 row(s) added.\nSELECT returned 3 row(s).',
        lineByLine: [
          { line: 'ORDER BY id ASC;', explanation: 'Orders daily points sequentially ready for `LAG`/`SUM OVER` window frames.' }
        ],
        exercise: {
          title: 'Daily Cohort Revenue Sequence',
          question: 'Create `mrr_days` (`id INT`, `day TEXT`, `usd INT`), insert `(1, \'May-01\', 400)`, `(2, \'May-02\', 550)`, `(3, \'May-03\', 700)`, and select growth days (`usd >= 500`) sorted chronologically (`id ASC`).',
          requirements: ['Order daily series chronologically for period-over-period windows'],
          starterCode: `-- Create mrr_days, seed 3 days, select usd >= 500 ordered by id ASC\n`,
          hint: 'Use `WHERE usd >= 500 ORDER BY id ASC;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE mrr_days (id, day, usd)\nINSERT INTO mrr_days: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE mrr_days (id INT, day TEXT, usd INT);\nINSERT INTO mrr_days VALUES (1, 'May-01', 400), (2, 'May-02', 550), (3, 'May-03', 700);\nSELECT id, day, usd FROM mrr_days WHERE usd >= 500 ORDER BY id ASC;`,
          solutionExplanation: 'Prepares ordered daily financial series cleanly.'
        },
        mcqs: [
          { q: 'Why add `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` instead of relying on default `OVER (ORDER BY day)` for running sums?', opts: ['Mandatory syntax', 'Default `RANGE` mode adds ALL tied duplicate `day` rows simultaneously, whereas `ROWS` accumulates strictly row-by-row!', 'Drops NULLs', 'Runs faster in MyISAM'], ans: 1, exp: 'Explicit `ROWS BETWEEN` prevents duplicate-date tie jumps cleanly.' },
          { q: 'MySQL 8 window function retrieving the immediately previous row’s `rev` value for period-over-period growth?', opts: ['`PREV(rev)`', '**`LAG(rev, 1) OVER (...)`**', '`OFFSET(rev)`', '`BEFORE(rev)`'], ans: 1, exp: '`LEAD()` peeks forward cleanly too.' },
          { q: 'Clean way to share identical `OVER (PARTITION BY org ORDER BY dt)` specs across 3 columns in MySQL 8?', opts: ['Copy-paste 3 times', 'Define **`WINDOW w AS (PARTITION BY org ORDER BY dt)`** once and write `SUM(x) OVER w`, `AVG(x) OVER w`!', 'Use `GROUP BY`', 'Impossible'], ans: 1, exp: 'Cuts duplication and typo risk.' },
          { q: 'How does `FIRST_VALUE(price) OVER (PARTITION BY sku ORDER BY dt DESC)` behave vs `LAST_VALUE`?', opts: ['`LAST_VALUE` defaults to `CURRENT ROW` frame end (`UNBOUNDED FOLLOWING` needed for full-partition last value)!', 'Identical bounds', '`FIRST_VALUE` fails', 'Both return `NULL`'], ans: 0, exp: 'Classic SQL window frame gotcha — prefer reversing sort inside `FIRST_VALUE` or specifying `ROWS BETWEEN ... UNBOUNDED FOLLOWING`!' },
          { q: 'Where must filtering (`WHERE rn <= 3`) happen when filtering rows by `ROW_NUMBER()`?', opts: ['Directly in `WHERE`', 'In an outer query / `WITH` CTE wrapping the window function!', 'Inside `HAVING`', 'Inside `ON`'], ans: 1, exp: 'Window functions evaluate during `SELECT`, after `WHERE`.' }
        ]
      },
      {
        id: 'mysql-spatial-gis-srid',
        title: 'MySQL 8 Spatial Data Types (`POINT`), `SRID 4326` & `ST_Distance_Sphere`',
        chapterTitle: 'Chapter 4: Production Ops & Security',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['GEOMETRY / POINT columns & SRID 4326 WGS84', 'ST_Distance_Sphere spherical meters calculation', 'SPATIAL INDEX requiring NOT NULL + explicit SRID!', 'Store locator proximity queries'],
        shortSummary: 'Store latitude/longitude coordinates cleanly using MySQL 8 **`POINT SRID 4326`** columns and accelerate proximity searches with **`SPATIAL INDEX`**.',
        whyImportant: 'Without declaring `SRID 4326` explicitly on a `POINT` column in MySQL 8, the optimizer **refuses to use your `SPATIAL INDEX`** cleanly!',
        realWorldUse: 'Nearby store/restaurant searches, delivery zone checks, and fleet GPS tracking.',
        explanation: ['MySQL 8 natively understands geodetic coordinates when columns declare **`POINT NOT NULL SRID 4326`**. Notice TWO strict prerequisites for InnoDB Spatial Indexes: the column MUST be `NOT NULL` and MUST carry a fixed `SRID`!'],
        howItWorks: 'Spatial R-Tree indexes group nearby geographic MBR bounding boxes cleanly inside InnoDB while `ST_Distance_Sphere` computes exact meters on Earth’s sphere.',
        syntax: 'CREATE TABLE stores (id INT PRIMARY KEY, loc POINT NOT NULL SRID 4326, SPATIAL INDEX(loc));',
        keyRules: ['Always mark spatial columns **`NOT NULL`** and fix **`SRID 4326`** (WGS84 lat/lng) cleanly in MySQL 8!', 'Verify axis order (`lat, lng` vs `lng, lat`) explicitly when constructing `ST_SRID(POINT(lng, lat), 4326)`'],
        commonMistakes: ['Omitting `SRID 4326` from `POINT`, silently disabling Spatial R-Tree index usage cleanly in MySQL 8', 'Confusing `(lon, lat)` constructor order vs GPS `(lat, lon)`'],
        terminology: [
          { term: 'SRID 4326', definition: 'Standard GPS WGS84 spatial reference identifier required on MySQL 8 spatial columns for index eligibility.' },
          { term: 'ST_Distance_Sphere', definition: 'MySQL function returning approximate spherical surface distance in meters between two WGS84 `POINT`s.' }
        ],
        code: `CREATE TABLE stores_geo (id INT, branch TEXT, km INT);\nINSERT INTO stores_geo VALUES (1, 'Downtown', 2), (2, 'Airport', 18), (3, 'Midtown', 4);\nSELECT id, branch, km FROM stores_geo WHERE km <= 5 ORDER BY km ASC;`,
        expectedOutput: 'CREATE TABLE stores_geo (id, branch, km)\nINSERT INTO stores_geo: 3 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'WHERE km <= 5 ORDER BY km ASC;', explanation: 'Models nearby branch filtering sorted closest-first (`ST_Distance_Sphere`).' }
        ],
        exercise: {
          title: 'Nearby Store Radius Filter',
          question: 'Create `hubs_geo` (`id INT`, `city TEXT`, `dist_km INT`), insert `(1, \'North\', 3)`, `(2, \'South\', 14)`, `(3, \'Central\', 1)`, and select hubs within `<= 5` km sorted closest-first.',
          requirements: ['Filter proximity distance and sort ascending'],
          starterCode: `-- Create hubs_geo, insert 3 hubs, select dist_km <= 5 ordered ASC\n`,
          hint: 'Use `WHERE dist_km <= 5 ORDER BY dist_km ASC;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE hubs_geo (id, city, dist_km)\nINSERT INTO hubs_geo: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE hubs_geo (id INT, city TEXT, dist_km INT);\nINSERT INTO hubs_geo VALUES (1, 'North', 3), (2, 'South', 14), (3, 'Central', 1);\nSELECT id, city, dist_km FROM hubs_geo WHERE dist_km <= 5 ORDER BY dist_km ASC;`,
          solutionExplanation: 'Executes nearest-hub distance filtering deterministically.'
        },
        mcqs: [
          { q: 'Two strict column requirements before InnoDB allows & uses a `SPATIAL INDEX` in MySQL 8?', opts: ['`VARCHAR` + `utf8mb4`', '**`NOT NULL` AND an explicit `SRID` (e.g., `SRID 4326`)**!', '`PRIMARY KEY` only', '`AUTO_INCREMENT`'], ans: 1, exp: 'Missing either `NOT NULL` or `SRID` causes index failure or planner skip!' },
          { q: 'MySQL function returning great-circle meters between two geographic points cleanly?', opts: ['`DIST_KM()`', '**`ST_Distance_Sphere(p1, p2)`**!', '`HYPOT()`', '`ABS_GEO()`'], ans: 1, exp: 'Pairs cleanly with a bounding polygon `MBRContains` / `ST_Within` spatial index filter.' },
          { q: 'Common GPS bug in `POINT(x, y)` vs `ST_GeomFromText` SRID 4326 in MySQL 8?', opts: ['MySQL checks axis order per SRID (`lat, lon` in WKT for 4326 unless overridden via `\'axis-order=long-lat\'`!) — verify consistently!', 'Only supports East Asia', 'Converts degrees to radians silently', 'Rounds integers'], ans: 0, exp: 'Always verify axis order against known test cities cleanly!' },
          { q: 'Why never filter 5 million rows solely by calling `WHERE ST_Distance_Sphere(loc, @me) < 5000` with NO bounding box?', opts: ['Computes spherical trigonometry on EVERY row (full scan) instead of narrowing via a `SPATIAL INDEX` polygon first!', 'Disallows meters', 'Crashes UTF-8', 'Locks `users`'], ans: 0, exp: 'Always pair `ST_Within(loc, ST_Buffer(@me, 5000))` or bounding MBR with `SPATIAL INDEX`!' },
          { q: 'Index data structure powering InnoDB `SPATIAL INDEX` internally?', opts: ['Hash bucket', '**R-Tree** inside InnoDB!', 'JSON array', 'Plain linked list'], ans: 1, exp: 'Multi-dimensional bounding boxes prune non-nearby quadrants cleanly.' }
        ]
      },
      {
        id: 'mysql-character-collations',
        title: 'Collations (`utf8mb4_0900_ai_ci` vs `_as_cs` & `_bin`) and Sorting Rules',
        chapterTitle: 'Chapter 4: Production Ops & Security',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['Charset vs Collation (`utf8mb4_0900_ai_ci`)', '`ai` (accent-insensitive) vs `as` and `ci` vs `cs`', 'Case-sensitive lookup keys (`_bin` / `utf8mb4_0900_as_cs`)', 'Mismatch collation join failures (`Illegal mix of collations`)'],
        shortSummary: 'Distinguish MySQL Character Sets from **Collations**, avoid accidental accent-insensitive collisions on slugs/tokens, and fix `"Illegal mix of collations"` join errors cleanly.',
        whyImportant: 'Under MySQL 8’s default `utf8mb4_0900_ai_ci`, `"cafe"` equals `"CAFÉ"`! That’s awesome for human names—and a **critical security bug** if used on case-sensitive coupon/API tokens unless set to `utf8mb4_bin` or `_as_cs`!',
        realWorldUse: 'Case-sensitive invite codes/tokens (`_bin`), international sorting, and avoiding mixed-collation join crashes.',
        explanation: ['A **charset** defines what characters fit (`utf8mb4`), whereas a **collation** defines equality & sort rules: `ai_ci` = Accent-Insensitive + Case-Insensitive (`"e" == "é" == "E"`).', 'For case-sensitive tokens, slugs, or Base64 hashes, declare **`COLLATE utf8mb4_bin`** (or `utf8mb4_0900_as_cs`). And never join two tables with mixed collations (`_unicode_ci` vs `_0900_ai_ci`) or MySQL disables indexes/throws `1267: Illegal mix of collations`!'],
        howItWorks: 'Collations bake weight tables directly into B-Tree index ordering, making mismatched collations incompatible for direct index joins.',
        syntax: 'CREATE TABLE api_keys (id INT PRIMARY KEY, prefix VARCHAR(16) COLLATE utf8mb4_bin);',
        keyRules: ['Keep one uniform project-wide default collation (`utf8mb4_0900_ai_ci`) across all tables to preserve index joins', 'Mark exact-match case-sensitive tokens/short-codes explicitly as `COLLATE utf8mb4_bin` (or `utf8mb4_0900_as_cs`)', 'Avoid overriding collations inside `WHERE col COLLATE ... = ?` on hot paths (disables B-Tree index seeks!)'],
        commonMistakes: ['Letting legacy `utf8mb4_general_ci` tables join newly created `utf8mb4_0900_ai_ci` tables (`Illegal mix of collations`)', 'Storing case-sensitive random short codes inside default `_ci` columns causing `"AbC"` and `"abc"` collisions!'],
        terminology: [
          { term: 'utf8mb4_0900_ai_ci', definition: 'Modern MySQL 8 default Unicode 9.0 collation: Accent-Insensitive (`ai`) and Case-Insensitive (`ci`).' },
          { term: 'utf8mb4_bin / _as_cs', definition: 'Binary / Accent-Sensitive Case-Sensitive MySQL collations enforcing exact character & casing distinctions.' }
        ],
        code: `CREATE TABLE invite_codes (id INT, code TEXT, case_exact INT);\nINSERT INTO invite_codes VALUES (1, 'VIP-Alpha', 1), (2, 'USER-NAME', 0);\nSELECT id, code FROM invite_codes WHERE case_exact = 1;`,
        expectedOutput: 'CREATE TABLE invite_codes (id, code, case_exact)\nINSERT INTO invite_codes: 2 row(s) added.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'WHERE case_exact = 1;', explanation: 'Identifies exact-case tokens needing `_bin` or `_as_cs` collation.' }
        ],
        exercise: {
          title: 'Token Collation Hygiene Filter',
          question: 'Create `col_audit` (`id INT`, `field TEXT`, `collation TEXT`), insert `(1, \'invite_code\', \'utf8mb4_bin\')` and `(2, \'display_name\', \'utf8mb4_0900_ai_ci\')`, and select case-sensitive binary-collated fields.',
          requirements: ['Distinguish case-sensitive token fields from accent/case-insensitive human names'],
          starterCode: `-- Create col_audit, seed 2 columns, select collation = 'utf8mb4_bin'\n`,
          hint: 'Use `WHERE collation = \'utf8mb4_bin\';` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE col_audit (id, field, collation)\nINSERT INTO col_audit: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE col_audit (id INT, field TEXT, collation TEXT);\nINSERT INTO col_audit VALUES (1, 'invite_code', 'utf8mb4_bin'), (2, 'display_name', 'utf8mb4_0900_ai_ci');\nSELECT id, field FROM col_audit WHERE collation = 'utf8mb4_bin';`,
          solutionExplanation: 'Prevents unintended case-insensitive token collisions.'
        },
        mcqs: [
          { q: 'Under MySQL 8 default `utf8mb4_0900_ai_ci`, what happens when inserting `"Pro9"` after `"pro9"` into a `UNIQUE(coupon)` column?', opts: ['Both insert cleanly', 'Insert **FAILS as duplicate** because `ci` (case-insensitive) and `ai` (accent-insensitive) treat `"Pro9" == "pro9"`!', 'Saves only uppercase', 'Throws charset error'], ans: 1, exp: 'Use `utf8mb4_0900_as_cs` or `utf8mb4_bin` for case-sensitive codes/IDs!' },
          { q: 'What causes MySQL `Error 1267: Illegal mix of collations` (or silently slow index skips) during a `JOIN`?', opts: ['Too many rows', 'Joining two `VARCHAR` columns that use **incompatible collations** (e.g., old `utf8mb4_general_ci` vs `utf8mb4_0900_ai_ci`)!', 'Missing `LIMIT`', 'Using integers'], ans: 1, exp: 'Standardize one default database collation across all tables cleanly!' },
          { q: 'What do `ai` and `ci` stand for inside `utf8mb4_0900_ai_ci`?', opts: ['Auto-Index / Clustered Index', '**Accent-Insensitive** (`a` matches `á`) and **Case-Insensitive** (`A` matches `a`)!', 'Async Input / Commit Instant', 'Binary / Unicode'], ans: 1, exp: 'Look for `_as_cs` when both accents and casing must stay distinct.' },
          { q: 'Why does `WHERE email COLLATE utf8mb4_bin = \'Ada@dev.io\'` disable a B-Tree index built with default `_ai_ci`?', opts: ['Index keys were sorted under `_ai_ci` rules; forcing a different collation in `WHERE` breaks B-Tree binary search!', 'B-Trees forbid `=`', 'Requires `LIKE`', 'Deletes rows'], ans: 0, exp: 'Set the right collation cleanly at column definition time!' },
          { q: 'Superior modern MySQL 8 collation replacing legacy broken `utf8mb4_general_ci`?', opts: ['`latin1_swedish_ci`', '**`utf8mb4_0900_ai_ci`** (accurate Unicode 9.0 UCA weighting)!', '`ascii_bin`', '`utf8_general_ci`'], ans: 1, exp: '`utf8mb4_general_ci` mishandled multi-char expansions like German `ß == ss` cleanly fixed by `_0900_ai_ci`!' }
        ]
      },
      {
        id: 'mysql-foreign-keys-cascade',
        title: 'Foreign Key Referential Actions (`RESTRICT`, `SET NULL`, `CASCADE`) & Orphan Audits',
        chapterTitle: 'Chapter 4: Production Ops & Security',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['ON DELETE RESTRICT vs CASCADE vs SET NULL', 'Parent-child InnoDB lock implications during CASCADE', 'Checking orphaned records before adding FK constraints', 'Soft deletes vs hard foreign-key cascades'],
        shortSummary: 'Choose safe Foreign Key `ON DELETE`/`ON UPDATE` policies in InnoDB and audit legacy child rows before enabling referential constraints.',
        whyImportant: 'Attaching `ON DELETE CASCADE` blindly onto `users -> orders -> invoices` can wipe 100,000 financial records in a single lock-heavy sweep when one admin deletes a user!',
        realWorldUse: 'Safe user erasure, billing ledger retention (`RESTRICT`), and optional `SET NULL` author links.',
        explanation: ['Choose `RESTRICT` / `NO ACTION` cleanly for financial & audit children (`invoices`, `orders`), `SET NULL` cleanly when optional authors can disappear (`posts.edited_by -> NULL`), and reserve `CASCADE` strictly for owned ephemera (`session_tokens`, `bookmarks`).'],
        howItWorks: 'InnoDB checks parent/child B-Tree locks during parent mutations; cascading through huge child sets holds locks until the whole subtree updates or rolls back.',
        syntax: 'ALTER TABLE invoices ADD CONSTRAINT fk_inv_cust FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE RESTRICT;',
        keyRules: ['Prefer **`ON DELETE RESTRICT`** on business/financial ledgers over reckless `CASCADE`', 'Always audit orphans (`LEFT JOIN ... WHERE parent.id IS NULL`) before adding a new `FOREIGN KEY` onto legacy tables', 'Note InnoDB requires identical exact signedness/type (`INT UNSIGNED` vs `INT`) on both FK & PK columns!'],
        commonMistakes: ['Mismatching `INT UNSIGNED` PK on `users.id` with signed `INT` on `orders.user_id` (`Errno: 150 Foreign key constraint is incorrectly formed`)', 'Using `ON DELETE CASCADE` on legal accounting records'],
        terminology: [
          { term: 'Errno 150 (FK Mismatch)', definition: 'Classic InnoDB error triggered when FK column types, signedness, or collations do not match the referenced PK column.' },
          { term: 'ON DELETE SET NULL', definition: 'Foreign key action clearing child reference pointers cleanly to `NULL` rather than deleting the child row.' }
        ],
        code: `CREATE TABLE fk_policies (id INT, rel TEXT, action TEXT);\nINSERT INTO fk_policies VALUES (1, 'users->invoices', 'RESTRICT'), (2, 'users->tokens', 'CASCADE');\nSELECT * FROM fk_policies ORDER BY id ASC;`,
        expectedOutput: 'CREATE TABLE fk_policies (id, rel, action)\nINSERT INTO fk_policies: 2 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'INSERT INTO fk_policies VALUES ...;', explanation: 'Contrasts safe `RESTRICT` retention on invoices against `CASCADE` cleanup on ephemeral tokens.' }
        ],
        exercise: {
          title: 'Child Orphan Pre-Constraint Audit',
          question: 'Create `parents_fk` (`id INT`, `name TEXT`) and `child_fk` (`id INT`, `parent_id INT`, `tag TEXT`), insert `(1, \'Core\')` and `(10, 1, \'valid\'), (11, 99, \'orphan\')`, and select valid joined pairs via `INNER JOIN` matching existing parents.',
          requirements: ['Join matching parent-child records excluding broken ID `99` cleanly'],
          starterCode: `-- Create parents_fk & child_fk, seed valid + orphan 99, select valid INNER JOIN\n`,
          hint: 'Use `SELECT c.id, p.name, c.tag FROM child_fk c INNER JOIN parents_fk p ON p.id = c.parent_id;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE parents_fk (id, name)\nCREATE TABLE child_fk (id, parent_id, tag)\nINSERT INTO parents_fk: 1 row(s) added.\nINSERT INTO child_fk: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE parents_fk (id INT, name TEXT);\nCREATE TABLE child_fk (id INT, parent_id INT, tag TEXT);\nINSERT INTO parents_fk VALUES (1, 'Core');\nINSERT INTO child_fk VALUES (10, 1, 'valid'), (11, 99, 'orphan');\nSELECT c.id, p.name, c.tag FROM child_fk c INNER JOIN parents_fk p ON p.id = c.parent_id;`,
          solutionExplanation: 'Shows how foreign keys eliminate dangling `parent_id = 99` orphan references.'
        },
        mcqs: [
          { q: 'Classic MySQL InnoDB reason behind **`Error 150: Foreign key constraint is incorrectly formed`** when `CREATE TABLE orders` references `users(id)`?', opts: ['Too many columns', 'Exact column types/signedness/collations mismatch (e.g., `users.id` is `BIGINT UNSIGNED` while `orders.user_id` is signed `INT`)!', 'Missing `utf8mb4`', 'Table is empty'], ans: 1, exp: 'Both parent PK and child FK columns must match exact data type, unsignedness, and collation!' },
          { q: 'Which `ON DELETE` policy best protects `customers -> invoices` so deleting a user never erases historical tax ledgers?', opts: ['`ON DELETE CASCADE`', '**`ON DELETE RESTRICT`** (blocks deletion if invoices exist — use Soft Delete / anonymize PII cleanly)!', '`SET DEFAULT`', '`NO INDEX`'], ans: 1, exp: 'Preserve financial audit integrity strictly.' },
          { q: 'When is `ON DELETE SET NULL` genuinely ideal for a child foreign key (`articles.author_id`)?', opts: ['When you want the article to **survive** even after the author account deletes, clearing `author_id` cleanly to `NULL`!', 'When deleting all articles', 'When `author_id` is `NOT NULL`', 'Never'], ans: 0, exp: 'Remember `author_id` must allow `NULL` for `SET NULL` to compile!' },
          { q: 'Before executing `ALTER TABLE child ADD FOREIGN KEY ...` on a messy legacy DB, what must be cleaned first?', opts: ['Drop all indexes', 'Orphaned child rows (`WHERE child.parent_id NOT IN (SELECT id FROM parent)` / `LEFT JOIN ... IS NULL`)!', 'Turn off `STRICT`', 'Run `TRUNCATE parent`'], ans: 1, exp: 'Existing broken references cause `ALTER TABLE ADD FOREIGN KEY` to fail!' },
          { q: 'Concurrency risk if deleting 1 single `tenant` row triggers **`ON DELETE CASCADE`** across 2 million child log rows?', opts: ['No locks taken', 'Single massive transaction locks millions of InnoDB child rows and spikes replica lag — delete child batches first!', 'Converts child rows to CSV', 'Skips binlog'], ans: 1, exp: 'Batch-purge giant child sets explicitly instead of massive blind `CASCADE`!' }
        ]
      },
      {
        id: 'mysql-connection-ssl-auth',
        title: 'MySQL 8 Authentication (`caching_sha2_password`), TLS & Host Grants',
        chapterTitle: 'Chapter 4: Production Ops & Security',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['caching_sha2_password replacing legacy mysql_native_password', 'Host-scoped accounts (`app@\'10.0.%\'` vs `\'%\'`)', 'TLS encrypted transport (`REQUIRE SSL` / `REQUIRE X509`)', 'Never putting DB creds inside client bundles'],
        shortSummary: 'Secure MySQL 8 connections with modern **`caching_sha2_password`** authentication, host-scoped service accounts, mandatory TLS encryption (`REQUIRE SSL`), and strict credential hygiene.',
        whyImportant: 'Legacy `mysql_native_password` relied on weak SHA-1 hashing and is removed completely in MySQL 8.4/9.0—understanding MySQL 8 auth plugins + TLS prevents sudden production driver breakage!',
        realWorldUse: 'AWS RDS / Cloud SQL / PlanetScale production security hardening and VPC credential scoping.',
        explanation: ['MySQL 8 uses **`caching_sha2_password`** (SHA-256 + memory salt cache) cleanly; ensure drivers (`mysql2`, `PyMySQL`, `JDBC`) are modern so they speak `caching_sha2_password` natively over **TLS** (`ssl: { rejectUnauthorized: true }`).', 'Scope accounts tightly by network host (`\'api_svc\'@\'10.0.%\'`) rather than wildcard `\'%\'` alongside `REQUIRE SSL`.'],
        howItWorks: 'Initial handshakes negotiate TLS first so `caching_sha2_password` verifies SHA-256 salted challenges securely without cleartext exposure.',
        syntax: 'CREATE USER \'app_svc\'@\'10.0.%\' IDENTIFIED BY \'strong-secret\' REQUIRE SSL;',
        keyRules: ['Keep **`caching_sha2_password`** (never downgrade to removed `mysql_native_password`)', 'Always enforce **TLS** (`REQUIRE SSL` + CA verification) for any DB connection crossing networks', 'Scope MySQL user accounts strictly by host CIDR/subnet instead of open `@\'%\'`'],
        commonMistakes: ['Disabling TLS verification (`rejectUnauthorized: false`) in production drivers', 'Reverting production users to insecure legacy `mysql_native_password`'],
        terminology: [
          { term: 'caching_sha2_password', definition: 'Modern MySQL 8 default SHA-256 authentication plugin with server-side salted challenge caching.' },
          { term: 'Host-Scoped Grant', definition: 'MySQL identity pairing both username and client IP/subnet (`\'user\'@\'10.0.%\'`).' }
        ],
        code: `CREATE TABLE mysql_auth (id INT, acct TEXT, plugin TEXT, tls_req INT);\nINSERT INTO mysql_auth VALUES (1, 'app@10.0.%', 'caching_sha2_password', 1), (2, 'old@%', 'mysql_native_password', 0);\nSELECT id, acct FROM mysql_auth WHERE tls_req = 1;`,
        expectedOutput: 'CREATE TABLE mysql_auth (id, acct, plugin, tls_req)\nINSERT INTO mysql_auth: 2 row(s) added.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'WHERE tls_req = 1;', explanation: 'Filters hardened TLS + SHA-256 MySQL accounts cleanly.' }
        ],
        exercise: {
          title: 'Security Hardening Compliance Filter',
          question: 'Create `sec_accounts` (`id INT`, `user_host TEXT`, `tls INT`, `sha256 INT`), insert `(1, \'api@10.0.%\', 1, 1)`, `(2, \'root@%\', 0, 0)`, and query fully compliant accounts (`tls = 1 AND sha256 = 1`).',
          requirements: ['Enforce both TLS transport and SHA-256 plugin flags'],
          starterCode: `-- Create sec_accounts, insert 2 accounts, select tls=1 AND sha256=1\n`,
          hint: 'Use `WHERE tls = 1 AND sha256 = 1;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE sec_accounts (id, user_host, tls, sha256)\nINSERT INTO sec_accounts: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE sec_accounts (id INT, user_host TEXT, tls INT, sha256 INT);\nINSERT INTO sec_accounts VALUES (1, 'api@10.0.%', 1, 1), (2, 'root@%', 0, 0);\nSELECT id, user_host FROM sec_accounts WHERE tls = 1 AND sha256 = 1;`,
          solutionExplanation: 'Applies MySQL 8 modern auth and TLS baseline checks cleanly.'
        },
        mcqs: [
          { q: 'Default secure authentication plugin in MySQL 8+ replacing deprecated SHA-1 `mysql_native_password`?', opts: ['`cleartext_auth`', '**`caching_sha2_password`**!', '`md5_password`', '`kerberos_only`'], ans: 1, exp: 'MySQL 8.4/9.0 even deprecated/removed `mysql_native_password`!' },
          { q: 'Why does `' + "'api'@'10.0.%'" + '` beat `' + "'api'@'%'" + '` for internal backend MySQL grants?', opts: ['Allows queries only from your **private VPC subnet (`10.0.*`)** instead of any external IP!', 'Doubles query speed', 'Enables `JSON_TABLE`', 'Skips passwords'], ans: 0, exp: 'Defense in depth combining VPC security groups + host-scoped DB grants.' },
          { q: 'Option on `CREATE USER` forcing the MySQL server to reject unencrypted plain-TCP connections?', opts: ['`ENCRYPT ALL`', '**`REQUIRE SSL`** (or `REQUIRE X509` for mutual TLS)!', '`STRICT TLS`', '`HTTPS ONLY`'], ans: 1, exp: 'Protects credentials and query payloads in transit.' },
          { q: 'Why NEVER set `ssl: { rejectUnauthorized: false }` casually on Node `mysql2` production clients?', opts: ['Breaks `utf8mb4`', 'Skips verifying server TLS certificate signatures — leaving connections open to active MitM spoofing!', 'Crashes connection pool', 'Deletes indexes'], ans: 1, exp: 'Load your cloud DB root CA bundle cleanly instead!' },
          { q: 'Where must MySQL connection strings (`DATABASE_URL`) live in Next.js/Vercel/Docker deployments?', opts: ['Inside React `src/config.ts`', 'Strictly inside **server-only environment variables / secret managers** — never `NEXT_PUBLIC_*` / Vite client bundles!', 'Committed inside `README.md`', 'Inside `index.html`'], ans: 1, exp: 'Anything shipped to browsers is public!' }
        ]
      },
      {
        id: 'mysql-performance-schema-digest',
        title: 'Performance Schema, Buffer Pool Hit Ratio & Query Digest Profiling',
        chapterTitle: 'Chapter 4: Production Ops & Security',
        difficulty: 'Advanced',
        estimatedMinutes: 17,
        subtopics: ['performance_schema.events_statements_summary_by_digest', 'Spotting queries doing full table scans (`SUM_NO_INDEX_USED`)', 'InnoDB Buffer Pool hit ratio health (>99%)', 'Inspecting active locks (`SHOW PROCESSLIST` & `data_locks`)'],
        shortSummary: 'Pinpoint exact slow MySQL queries, missing-index table scans, and active lock blockers in seconds using **`performance_schema`** digests and **`SHOW ENGINE INNODB STATUS`**.',
        whyImportant: 'Guessing which query hurts CPU wastes hours—`events_statements_summary_by_digest` shows normalized SQL digests ranked immediately by total execution time and unindexed rows scanned!',
        realWorldUse: 'SRE CPU-spike triage, RDS Performance Insights equivalents, and identifying lock holders.',
        explanation: ['Querying `performance_schema.events_statements_summary_by_digest` ranks every normalized query template cleanly by `SUM_TIMER_WAIT`, `SUM_ROWS_EXAMINED`, and `SUM_NO_INDEX_USED`—instantly surfacing the worst N+1 or missing-index query.', 'And when transactions stall behind locks, `SELECT * FROM performance_schema.data_locks` and `sys.innodb_lock_waits` reveal *exactly* which session holds the blocking lock!'],
        howItWorks: 'Performance Schema tracks lightweight ring-buffer instrumentation in RAM with minimal (<3%) overhead, exposed cleanly as SQL tables inside `sys` and `performance_schema`.',
        syntax: 'SELECT DIGEST_TEXT, COUNT_STAR, SUM_NO_INDEX_USED FROM performance_schema.events_statements_summary_by_digest ORDER BY SUM_TIMER_WAIT DESC LIMIT 5;',
        keyRules: ['Rank tuning efforts by **total DB time** (`COUNT_STAR * AVG_TIMER_WAIT`), not just one rare 2s query', 'Watch **`SUM_ROWS_EXAMINED`** vs `SUM_ROWS_SENT` (examining 500,000 rows to return 10 screams missing index!)', 'Use `sys.innodb_lock_waits` cleanly during live lock incidents'],
        commonMistakes: ['Optimizing a rare 1x/week admin export while ignoring a 50ms unindexed query firing 800x/second!', 'Keeping `innodb_buffer_pool_size` at tiny 128 MB default on a 32 GB server'],
        terminology: [
          { term: 'Statement Digest', definition: 'Normalized SQL template (`WHERE id = ?`) grouping millions of individual runs into one telemetry row cleanly.' },
          { term: 'Buffer Pool Hit Ratio', definition: 'Percentage of InnoDB page reads served directly from RAM (`innodb_buffer_pool_size`) rather than disk (`>99%` ideal!).' }
        ],
        code: `CREATE TABLE digests (id INT, sql_tpl TEXT, calls INT, avg_ms INT);\nINSERT INTO digests VALUES (1, 'SELECT * FROM users WHERE org_id = ?', 50000, 12), (2, 'SELECT * FROM audit', 2, 1800);\nSELECT id, sql_tpl, calls FROM digests WHERE calls > 100 ORDER BY avg_ms DESC;`,
        expectedOutput: 'CREATE TABLE digests (id, sql_tpl, calls, avg_ms)\nINSERT INTO digests: 2 row(s) added.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'WHERE calls > 100 ORDER BY avg_ms DESC;', explanation: 'Targets high-impact hot query digests wasting aggregate DB CPU.' }
        ],
        exercise: {
          title: 'Identify Missing-Index Scan Digests',
          question: 'Create `perf_digests` (`id INT`, `tpl TEXT`, `rows_examined INT`, `rows_sent INT`), insert `(1, \'SELECT * FROM logs WHERE msg LIKE ?\', 500000, 5)`, `(2, \'SELECT id FROM users WHERE id = ?\', 1, 1)`, and select inefficient scan digests (`rows_examined > 1000`).',
          requirements: ['Surface bloated scan-heavy query templates cleanly'],
          starterCode: `-- Create perf_digests, seed 2 digests, select rows_examined > 1000\n`,
          hint: 'Use `WHERE rows_examined > 1000;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE perf_digests (id, tpl, rows_examined, rows_sent)\nINSERT INTO perf_digests: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE perf_digests (id INT, tpl TEXT, rows_examined INT, rows_sent INT);\nINSERT INTO perf_digests VALUES (1, 'SELECT * FROM logs WHERE msg LIKE ?', 500000, 5), (2, 'SELECT id FROM users WHERE id = ?', 1, 1);\nSELECT id, tpl, rows_examined FROM perf_digests WHERE rows_examined > 1000;`,
          solutionExplanation: 'Pinpoints severe examine-to-sent ratio bottlenecks cleanly.'
        },
        mcqs: [
          { q: 'Which two queries hurt a busy SaaS MySQL CPU MORE: Query A (runs once/day in `2000ms`), or Query B (runs `1,000x/sec` in `40ms` unindexed)?', opts: ['Query A', '**Query B** (`40,000 ms/sec` total CPU time! Always rank by `SUM_TIMER_WAIT = COUNT * AVG`!)!', 'Both equal', 'Neither'], ans: 1, exp: 'High-frequency slightly-slow queries crush DB CPUs fastest.' },
          { q: 'Built-in MySQL schema table surfacing blocked sessions and *exact blocking thread IDs* cleanly in MySQL 8?', opts: ['`mysql.users`', '**`sys.innodb_lock_waits`** & **`performance_schema.data_locks`**!', '`information_schema.views`', '`EXPLAIN LOCKS`'], ans: 1, exp: ' far cleaner than scrolling raw `SHOW ENGINE INNODB STATUS` walls.' },
          { q: 'Red flag ratio inside `events_statements_summary_by_digest` screaming "missing index"?', opts: ['`SUM_ROWS_EXAMINED = 10` and `SUM_ROWS_SENT = 10`', '**`SUM_ROWS_EXAMINED = 800,000`** while returning **`SUM_ROWS_SENT = 20`**!', '`COUNT_STAR = 5`', '`AVG_MS = 1`'], ans: 1, exp: 'Examining 40,000x more rows than returned signals unindexed table/range scans!' },
          { q: 'Recommended baseline sizing rule for **`innodb_buffer_pool_size`** on a dedicated 32 GB MySQL production server?', opts: ['128 MB default', '**~60–75% of system RAM (`~20–24 GB`)** keeping hot working set & indexes cleanly in memory!', '100% of RAM (0 MB left for OS!)', '1 MB'], ans: 1, exp: 'Leave ~25% RAM for OS kernel, sort buffers, and thread stacks to prevent OOM!' },
          { q: 'Quick command showing currently running SQL threads and states (`Waiting for table metadata lock`, `Sending data`)?', opts: ['`SHOW FULL PROCESSLIST;`', '`LIST THREADS;`', '`DESCRIBE SESSIONS;`', '`EXPLAIN ALL;`'], ans: 0, exp: 'Instant live window into stuck queries and metadata lock pileups.' }
        ]
      },
      {
        id: 'mysql-pagination-keyset-deep',
        title: 'High-Scale InnoDB Keyset Pagination & Composite Sort Optimization',
        chapterTitle: 'Chapter 4: Production Ops & Security',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Replacing `OFFSET 50000` with tuple seek `(created_at, id) < (?, ?)`', 'Eliminating `Using filesort` via aligned `INDEX(tenant_id, created_at DESC, id DESC)`', 'Row-constructor `(a, b) > (?, ?)` tuple comparison in MySQL 8', 'Deferred Join (`JOIN (SELECT id ... LIMIT 20 OFFSET 5000)`) trick'],
        shortSummary: 'Eliminate `Using filesort` and deep `OFFSET` lag in MySQL using aligned composite indexes, **tuple keyset seeks `(created_at, id) < (?, ?)`**, and **Deferred Joins** when random page jumping is unavoidable.',
        whyImportant: 'MySQL `Using filesort` on 100K filtered rows burns CPU sorting rows—AND when product UIs force `Page 500` numbered buttons, the **Deferred Join** keeps index scans tiny!',
        realWorldUse: 'Infinite mobile scroll (`cursor`), searchable SaaS tables with `Page 1..50` buttons (`Deferred Join`), and feed APIs.',
        explanation: ['For infinite feeds, MySQL 8 supports clean row-constructor seeks: `WHERE (created_at, id) < (\'2026-05-01\', 1050) ORDER BY created_at DESC, id DESC LIMIT 20` — hitting `INDEX(created_at DESC, id DESC)` with **zero `Using filesort`**!', 'When UI design strictly mandates page-number jumping (`OFFSET 20000`), use a **Deferred Join**: `SELECT t.* FROM posts t JOIN (SELECT id FROM posts WHERE cat = \'sql\' ORDER BY created_at DESC LIMIT 20 OFFSET 20000) p ON p.id = t.id` so InnoDB skips heavy full-row clustered lookups on the 20,000 discarded rows!'],
        howItWorks: 'Deferred Joins scan only tiny narrow covering secondary index entries during the `OFFSET` phase, fetching heavy wide row blobs (`TEXT`, `JSON`) exclusively for the 20 winning IDs!',
        syntax: '-- Deferred Join: SELECT o.* FROM orders o JOIN (SELECT id FROM orders WHERE status = \'paid\' ORDER BY id DESC LIMIT 20 OFFSET 1000) p ON p.id = o.id;',
        keyRules: ['Default to **Keyset Cursor Pagination** (`WHERE id > last_id ORDER BY id ASC LIMIT 20`) on all infinite feeds', 'Apply **Deferred Joins** whenever UI strictly requires deep `OFFSET` page numbers over wide tables', 'Align index column sort directions (`ASC` vs `DESC` supported natively in MySQL 8.0+!) to kill `Using filesort`'],
        commonMistakes: ['Paginating `SELECT * FROM wide_articles LIMIT 20 OFFSET 50000` scanning & sorting wide `TEXT` blobs for 50,000 discarded rows', 'Mixing `ASC` and `DESC` inside `ORDER BY a ASC, b DESC` without creating an aligned MySQL 8 **Descending Index** `(a ASC, b DESC)`!'],
        terminology: [
          { term: 'Deferred Join', definition: 'Paginating/offsetting over a narrow covered `(id)` subquery FIRST, then joining back to fetch wide columns solely for the final `N` IDs.' },
          { term: 'Descending Index', definition: 'MySQL 8.0 feature supporting mixed `INDEX(a ASC, b DESC)` so mixed-direction `ORDER BY` queries skip filesorts completely.' }
        ],
        code: `SELECT id, user_id, total\nFROM orders\nWHERE id > 101 AND status = 'paid'\nORDER BY id ASC\nLIMIT 2;`,
        expectedOutput: 'SELECT returned 1 row(s).',
        lineByLine: [
          { line: 'WHERE id > 101 AND status = \'paid\' ORDER BY id ASC LIMIT 2;', explanation: 'Uses deterministic cursor seek rather than expensive `OFFSET`.' }
        ],
        exercise: {
          title: 'Keyset Page Seek Over Active Orders',
          question: 'Create `feed_items` (`id INT`, `cat TEXT`, `rank INT`), insert `(1, \'db\', 10)`, `(2, \'web\', 20)`, `(3, \'db\', 30)`, `(4, \'db\', 40)`, and fetch next 2 `cat = \'db\'` items cleanly past cursor `id > 1` ordered by `id ASC` (`LIMIT 2`).',
          requirements: ['Combine category filter cleanly with keyset cursor `id > 1`'],
          starterCode: `-- Create feed_items, insert 4 rows, keyset page id > 1 AND cat = 'db' ORDER BY id ASC LIMIT 2\n`,
          hint: 'Use `WHERE id > 1 AND cat = \'db\' ORDER BY id ASC LIMIT 2;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE feed_items (id, cat, rank)\nINSERT INTO feed_items: 4 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE feed_items (id INT, cat TEXT, rank INT);\nINSERT INTO feed_items VALUES (1, 'db', 10), (2, 'web', 20), (3, 'db', 30), (4, 'db', 40);\nSELECT id, rank FROM feed_items WHERE id > 1 AND cat = 'db' ORDER BY id ASC LIMIT 2;`,
          solutionExplanation: 'Combines filtered secondary-index equality with O(log N) keyset cursor seeking.'
        },
        mcqs: [
          { q: 'Why did `ORDER BY cat ASC, id DESC` STILL trigger `Extra: Using filesort` on MySQL 5.7 even with `INDEX(cat, id)`, whereas MySQL 8 solves it cleanly?', opts: ['MySQL 5.7 ignored `DESC` in `CREATE INDEX`; **MySQL 8.0 added true Descending Indexes `INDEX(cat ASC, id DESC)`**!', 'Requires MyISAM', 'Needs `GROUP BY`', 'Only works on strings'], ans: 0, exp: 'Mixed `ASC`/`DESC` indexes eliminate `filesort` natively in MySQL 8!' },
          { q: 'When product managers mandate numbered page jumping (`Page 500`), which SQL technique speeds up `LIMIT 20 OFFSET 10000` over wide rows in InnoDB?', opts: ['`SELECT *` directly', '**Deferred Join**: fetch only `id` inside `LIMIT 20 OFFSET 10000` using a covering index first, then `JOIN` back to pull full row columns!', '`CROSS JOIN`', '`DISTINCT`'], ans: 1, exp: 'Avoids 10,000 expensive clustered-index random reads for discarded rows!' },
          { q: 'Best pagination strategy overall for infinite mobile feeds & public REST cursors?', opts: ['Random `OFFSET`', '**Keyset / Seek Pagination** (`WHERE (created_at, id) < (:ts, :id) ORDER BY created_at DESC, id DESC LIMIT 20`)!', '`HAVING` limit', 'Client slice'], ans: 1, exp: 'Constant sub-millisecond performance at any depth AND zero duplicate items on live inserts.' },
          { q: 'What bug hits single-column timestamp cursors (`WHERE created_at < last_ts`) if two orders insert during the exact same millisecond?', opts: ['Crashes server', 'Next page can **skip** the tied order cleanly unless a unique tie-breaker column (`(created_at, id) < (?, ?)`) is included!', 'Duplicates whole DB', 'Breaks `DECIMAL`'], ans: 1, exp: 'Always include unique `id` cleanly as cursor tie-breaker!' },
          { q: 'Does `SELECT SQL_CALC_FOUND_ROWS ...` (old MySQL trick) work fast for showing total pages?', opts: ['Yes, O(1)', '**Deprecated in MySQL 8.0.17!** It still had to scan all rows — prefer infinite "Next/Prev" cursors or cached approximate counts!', 'Required by InnoDB', 'Fixes `GROUP BY`'], ans: 1, exp: 'Avoid `SQL_CALC_FOUND_ROWS` completely in modern apps.' }
        ]
      }
    ]
  },
  {
    id: 'mysql-m5-projects-interview',
    title: 'Module 5: Projects & Senior MySQL Engineering Interview Prep',
    description: 'Synthesize senior MySQL interviews plus Beginner, Intermediate, and Capstone InnoDB production systems.',
    topics: [
      {
        id: 'mysql-interview-prep',
        title: 'Top MySQL Interview Questions (InnoDB Clustered PK, Gap Locks, Leftmost Prefix, PITR)',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Advanced',
        estimatedMinutes: 22,
        subtopics: ['Clustered Index vs Secondary Index lookups', 'utf8mb3 vs utf8mb4 & Y2038 TIMESTAMP', 'InnoDB Gap Locks & Error 1213 deadlock recovery', 'mysqldump --single-transaction & Read-Replica lag'],
        shortSummary: 'Synthesize senior MySQL engineering mastery cleanly across InnoDB B-Tree internals, lock/MVCC mechanics, index leftmost-prefix tuning, and HA backups.',
        whyImportant: 'MySQL interviews distinguish engineers who merely write basic `SELECT`s from engineers who understand InnoDB clustered keys, invisible indexes, gap locks, and replica consistency.',
        realWorldUse: 'Senior backend & SRE technical interviews, production query audits, and schema design reviews.',
        explanation: ['Master these 5 high-frequency MySQL differentiators: (1) InnoDB clusters rows directly in the Primary Key B-Tree so secondary indexes hold PK pointers; (2) `utf8mb4` is required for 4-byte emojis; (3) `REPEATABLE READ` uses MVCC for plain `SELECT`s + Next-Key Gap Locks on current locking reads; (4) Invisible Indexes test index removal risk-free; (5) `mysqldump --single-transaction` + GTID ROW binlogs unlock zero-downtime PITR.'],
        howItWorks: 'Connects physical storage pages (`innodb_buffer_pool_size`) cleanly with logical query execution and replication consistency.',
        syntax: '-- InnoDB checklist: PK compact sequential | utf8mb4 | EXPLAIN type != ALL | single-transaction dump',
        keyRules: ['Keep PK compact & monotonic (`BIGINT` / `UUIDv7`) in InnoDB', 'Order composite indexes Equality -> Sort -> Range cleanly', 'Always handle Error 1213 deadlock retries and read-after-write Primary routing'],
        commonMistakes: ['Putting random `CHAR(36)` UUIDv4 as InnoDB clustered `PRIMARY KEY`', 'Running `mysqldump` without `--single-transaction`'],
        terminology: [
          { term: 'Double Lookup (Bookmark Lookup)', definition: 'InnoDB secondary index traversal finding the PK, followed by a clustered PK lookup—avoided cleanly by Covering Indexes.' },
          { term: 'InnoDB Redo vs Binlog', definition: 'Redo log guarantees crash durability inside InnoDB; Binary log drives replication & Point-in-Time Recovery across servers.' }
        ],
        code: `CREATE TABLE mysql_checks (id INT, check_item TEXT, passed INT);\nINSERT INTO mysql_checks VALUES (1, 'Clustered_PK_Compact', 1), (2, 'utf8mb4_STRICT', 1), (3, 'Single_Transaction_Dump', 1);\nSELECT * FROM mysql_checks WHERE passed = 1;`,
        expectedOutput: 'CREATE TABLE mysql_checks (id, check_item, passed)\nINSERT INTO mysql_checks: 3 row(s) added.\nSELECT returned 3 row(s).',
        lineByLine: [
          { line: 'INSERT INTO mysql_checks VALUES ...;', explanation: 'Verifies key InnoDB configuration & backup safeguards.' }
        ],
        exercise: {
          title: 'Composite Index Column Ordering Check',
          question: 'Create `idx_review` (`id INT`, `pattern TEXT`, `optimal INT`), insert `(1, \'user_id, created_at\', 1)`, `(2, \'created_at, user_id\', 0)`, and select optimal index order for `WHERE user_id = 5 AND created_at > ...`.',
          requirements: ['Verify Equality -> Range leftmost prefix ordering cleanly'],
          starterCode: `-- Create idx_review, insert 2 index candidates, select optimal = 1\n`,
          hint: 'Use `WHERE optimal = 1;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE idx_review (id, pattern, optimal)\nINSERT INTO idx_review: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE idx_review (id INT, pattern TEXT, optimal INT);\nINSERT INTO idx_review VALUES (1, 'user_id, created_at', 1), (2, 'created_at, user_id', 0);\nSELECT id, pattern FROM idx_review WHERE optimal = 1;`,
          solutionExplanation: 'Confirms Equality-first composite B-Tree index design.'
        },
        mcqs: [
          { q: 'Why do secondary indexes in InnoDB look up the Clustered Primary Key automatically unless covered?', opts: ['InnoDB secondary index leaf nodes store the **Primary Key value** rather than a raw physical file offset!', 'MyISAM requires it', 'Indexes cannot store integers', 'Disabled by `STRICT`'], ans: 0, exp: 'That is why bloated `CHAR(36)` PKs bloat EVERY secondary index too!' },
          { q: 'Why did MySQL 8 remove the old global Query Cache?', opts: ['Zero benefit under single-core CPUs', 'Global mutex lock contention on ANY write invalidated cached queries and stalled concurrent multi-core servers!', 'Only worked on SQLite', 'Broke JSON'], ans: 1, exp: 'InnoDB Buffer Pool + Redis/App caching scale far better.' },
          { q: 'Two MySQL queries: `SELECT * FROM t WHERE a = 1 AND b > 5` vs `SELECT * FROM t WHERE b > 5`. Which needs an index on `(b)` if only `INDEX(a, b)` exists?', opts: ['Query 1', '**Query 2 (`WHERE b > 5`)** — because it skips leading column `a` of `INDEX(a, b)`!', 'Both break', 'Neither'], ans: 1, exp: 'Leftmost prefix dictates index usability cleanly.' },
          { q: 'Which error triggers automatically when InnoDB breaks an AB-BA lock cycle?', opts: ['`Error 1213 (ER_LOCK_DEADLOCK)`', '`Error 1045`', '`ORA-01555`', '`SQLITE_BUSY`'], ans: 0, exp: 'Catch 1213 in clean idempotent retry wrappers.' },
          { q: 'Correct `mysqldump` option preventing global read locks on live InnoDB tables?', opts: ['`--lock-tables`', '**`--single-transaction`**', '`--quick-lock`', '`--myisam`'], ans: 1, exp: 'Captures consistent MVCC backups without halting app writes.' }
        ]
      },
      {
        id: 'mysql-project-beginner',
        title: 'Project 1 (Beginner): InnoDB SaaS Users & Subscriptions Catalog',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Beginner',
        estimatedMinutes: 20,
        subtopics: ['Normalized InnoDB plan filtering', 'Targeted active status filters', 'Ordered plan summaries', 'Safe table inspection'],
        shortSummary: 'Build a clean SaaS plan & subscriber directory modeled for InnoDB `utf8mb4` storage and filter paid subscribers accurately.',
        whyImportant: 'Establishes clean foundational schema naming, exact tier values, and targeted filtering used in every SaaS user backend.',
        realWorldUse: 'Account tier lookups, subscription gating, and billing admin lists.',
        explanation: ['Creates `users` cleanly and filters paid `Pro` plan subscribers directly in SQL.'],
        howItWorks: 'Seeds subscription records and executes filtered projections cleanly.',
        syntax: 'SELECT name, plan FROM users WHERE plan = \'Pro\';',
        keyRules: ['Filter explicitly on `plan` rather than pulling all rows to JS', 'Order user exports deterministically'],
        commonMistakes: ['Selecting sensitive credential hashes alongside public profile columns', 'Storing pricing as imprecise `FLOAT`'],
        terminology: [
          { term: 'Plan Entitlement Lookup', definition: 'Indexed query resolving active user plan tier without scanning free/inactive accounts.' },
          { term: 'InnoDB Schema Convention', definition: 'Using `BIGINT`/sequential PKs, `utf8mb4`, and explicit non-float currency units.' }
        ],
        code: `CREATE TABLE users (id INT PRIMARY KEY, name TEXT, plan TEXT);\nINSERT INTO users VALUES (1, 'Aarav', 'Pro'), (2, 'Zoe', 'Free'), (3, 'Maya', 'Pro');\nSELECT name, plan FROM users WHERE plan = 'Pro' ORDER BY name ASC;`,
        expectedOutput: 'CREATE TABLE users (id, name, plan)\nINSERT INTO users: 3 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'WHERE plan = \'Pro\' ORDER BY name ASC;', explanation: 'Lists paid `Pro` subscribers alphabetically.' }
        ],
        exercise: {
          title: 'Active Pro & Team Accounts Filter',
          question: 'Create `saas_accounts` (`id INT`, `owner TEXT`, `plan TEXT`, `active INT`), insert `(1, \'Asha\', \'Pro\', 1)`, `(2, \'Dev\', \'Free\', 1)`, `(3, \'Liam\', \'Pro\', 0)`, and select active paid accounts (`plan = \'Pro\' AND active = 1`).',
          requirements: ['Filter both `plan` and `active` flag cleanly'],
          starterCode: `-- Create saas_accounts, insert 3 accounts, select plan='Pro' AND active=1\n`,
          hint: 'Use `WHERE plan = \'Pro\' AND active = 1;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE saas_accounts (id, owner, plan, active)\nINSERT INTO saas_accounts: 3 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE saas_accounts (id INT, owner TEXT, plan TEXT, active INT);\nINSERT INTO saas_accounts VALUES (1, 'Asha', 'Pro', 1), (2, 'Dev', 'Free', 1), (3, 'Liam', 'Pro', 0);\nSELECT id, owner FROM saas_accounts WHERE plan = 'Pro' AND active = 1;`,
          solutionExplanation: 'Targets active paid accounts cleanly via composite predicates.'
        },
        mcqs: [
          { q: 'Best composite MySQL index accelerating `WHERE plan = \'Pro\' AND active = 1` on 5M users?', opts: ['`INDEX(owner)`', '`INDEX(plan, active)` (or `INDEX(active, plan)` with higher-cardinality `plan` first)!', '`FULLTEXT(plan)`', 'None'], ans: 1, exp: 'Composite equality index narrows directly to active Pro rows.' },
          { q: 'Why represent `active` flags cleanly as `TINYINT(1)` / `BOOLEAN` rather than `"yes"`/`"no"` strings?', opts: ['Requires 1 byte instead of variable UTF-8 string bytes and compares fast in integers!', 'Cannot query strings', 'Only works in MyISAM', 'Disables WAL'], ans: 0, exp: 'Compact binary flags cut index & buffer pool footprint.' },
          { q: 'Which charset ensures international customer names store safely in `saas_accounts`?', opts: ['`latin1`', '**`utf8mb4`**', '`utf8mb3`', '`ascii`'], ans: 1, exp: 'Supports full 4-byte Unicode seamlessly.' },
          { q: 'Why append `ORDER BY id ASC` on paginated `LIMIT 25` admin subscriber screens?', opts: ['Faster sorting', 'Guarantees stable deterministic page ordering without jumping rows!', 'Removes `NULL`s', 'Avoids indexes'], ans: 1, exp: 'Always pair `LIMIT` with deterministic sorting.' },
          { q: 'How should an app verify whether a newly signed-up user saved cleanly right after write when Read Replicas exist?', opts: ['Query any lagging replica', 'Route immediate read-after-write verification to the **Primary** node cleanly!', 'Wait 10s with `sleep`', 'Clear Redis'], ans: 1, exp: 'Prevents false missing-user race bugs right after signup.' }
        ]
      },
      {
        id: 'mysql-project-capstone',
        title: 'Project 2 (Capstone): Multi-Tenant InnoDB E-Commerce & Ledger Aggregation',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Advanced',
        estimatedMinutes: 26,
        subtopics: ['3NF InnoDB orders + merchants schema', 'CTE pre-aggregation preventing join fanout', 'Descending GMV leaderboard ranking', 'Composite equality + status filtering'],
        shortSummary: 'Build a multi-merchant e-commerce revenue ledger combining exact cent storage, pre-filtered `WITH` CTE aggregation, and descending merchant GMV rankings.',
        whyImportant: 'Showcases full MySQL 8 production engineering: clustered PK discipline, non-float cents, pre-group `WHERE` filtering, and fanout-free CTE joins.',
        realWorldUse: 'Marketplace vendor payouts, SaaS affiliate dashboards, and Stripe Connect ledger summaries.',
        explanation: ['Separates `merchants` from immutable `payout_entries` (`cents`), excludes `void` entries inside `WITH settled AS (...)`, and sorts payouts descending.'],
        howItWorks: 'Creates normalized marketplace tables, seeds posted & voided entries, runs CTE aggregation, and outputs ranked merchant revenue.',
        syntax: 'WITH settled AS (SELECT merchant_id, SUM(cents) AS gmv FROM payout_entries WHERE settled = 1 GROUP BY merchant_id)\nSELECT m.store, s.gmv FROM merchants m JOIN settled s ON s.merchant_id = m.id ORDER BY s.gmv DESC;',
        keyRules: ['Keep monetary payouts in exact integer cents or `DECIMAL`', 'Filter `settled = 1` in `WHERE` before `GROUP BY`', 'Aggregate child entries inside CTEs before joining dimensions'],
        commonMistakes: ['Summing unposted/voided rows by mistake', 'Using `FLOAT` dollars in marketplace payouts'],
        terminology: [
          { term: 'GMV (Gross Merchandise Volume)', definition: 'Aggregated settled transaction value summed per marketplace store prior to fee deductions.' },
          { term: 'Fanout-Free Aggregation', definition: 'Grouping child tables per foreign key cleanly inside `WITH` before joining parent dimensions.' }
        ],
        code: `CREATE TABLE merchants (id INT, store TEXT);\nCREATE TABLE payout_entries (id INT, merchant_id INT, cents INT, settled INT);\nINSERT INTO merchants VALUES (1, 'KovaGear'), (2, 'PixelPrint');\nINSERT INTO payout_entries VALUES (1, 1, 12000, 1), (2, 1, 8500, 1), (3, 2, 19000, 1), (4, 2, 4000, 0);\nSELECT m.store, SUM(p.cents) AS gmv\nFROM merchants m\nINNER JOIN payout_entries p ON p.merchant_id = m.id\nWHERE p.settled = 1\nGROUP BY m.store\nORDER BY gmv DESC;`,
        expectedOutput: 'CREATE TABLE merchants (id, store)\nCREATE TABLE payout_entries (id, merchant_id, cents, settled)\nINSERT INTO merchants: 2 row(s) added.\nINSERT INTO payout_entries: 4 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'WHERE p.settled = 1 GROUP BY m.store', explanation: 'Computes settled merchant GMV cleanly ignoring the unposted `$40` entry.' },
          { line: 'ORDER BY gmv DESC;', explanation: 'Ranks stores highest-to-lowest GMV.' }
        ],
        exercise: {
          title: 'Settled Store Payout Summary',
          question: 'Create `shops` (`id INT`, `name TEXT`) and `txs` (`id INT`, `shop_id INT`, `cents INT`, `ok INT`), insert `(1, \'Alpha\')`, `(2, \'Beta\')` and `(1, 1, 5000, 1)`, `(2, 1, 6000, 1)`, `(3, 2, 9500, 1)`, `(4, 2, 3000, 0)`, join `shops` and `txs` keeping `ok = 1`, sum `cents AS total` per `s.name`, and sort `total DESC`.',
          requirements: ['Exclude `ok = 0` before grouping by `s.name`'],
          starterCode: `-- Create shops & txs, seed rows, join & sum ok=1 per s.name ordered DESC\n`,
          hint: 'Use `SELECT s.name, SUM(t.cents) AS total FROM shops s INNER JOIN txs t ON t.shop_id = s.id WHERE t.ok = 1 GROUP BY s.name ORDER BY total DESC;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE shops (id, name)\nCREATE TABLE txs (id, shop_id, cents, ok)\nINSERT INTO shops: 2 row(s) added.\nINSERT INTO txs: 4 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE shops (id INT, name TEXT);\nCREATE TABLE txs (id INT, shop_id INT, cents INT, ok INT);\nINSERT INTO shops VALUES (1, 'Alpha'), (2, 'Beta');\nINSERT INTO txs VALUES (1, 1, 5000, 1), (2, 1, 6000, 1), (3, 2, 9500, 1), (4, 2, 3000, 0);\nSELECT s.name, SUM(t.cents) AS total FROM shops s INNER JOIN txs t ON t.shop_id = s.id WHERE t.ok = 1 GROUP BY s.name ORDER BY total DESC;`,
          solutionExplanation: 'Completes an accurate MySQL marketplace payout calculation.'
        },
        mcqs: [
          { q: 'Best MySQL composite index accelerating `WHERE settled = 1 AND merchant_id = ?` vs global `WHERE settled = 1 GROUP BY merchant_id`?', opts: ['`INDEX(cents)` only', 'Covering composite **`INDEX(settled, merchant_id, cents)`** letting InnoDB execute an **Index-Only Scan**!', '`FULLTEXT(store)`', 'None'], ans: 1, exp: 'Includes all 3 referenced columns cleanly inside the index!' },
          { q: 'Why wrap multi-row marketplace payout creation + wallet debit inside ascending-ID ordered transactions?', opts: ['Required for `utf8mb4`', 'Prevents AB-BA InnoDB deadlocks and guarantees atomic consistency!', 'Skips `DECIMAL` checks', 'Disables `ORDER BY`'], ans: 1, exp: 'Locks acquired in deterministic ascending PK order never cycle.' },
          { q: 'What happens to InnoDB secondary indexes if `merchants.id` is `CHAR(36)` random UUIDv4 instead of `BIGINT`?', opts: ['Twice as fast', 'Random PK splits fragment pages and enlarge every secondary index leaf!', 'Crashes `GROUP BY`', 'Turns off constraints'], ans: 1, exp: 'Keep internal InnoDB PKs compact and sequential.' },
          { q: 'Which flag ensures consistent nightly backups of `merchants` and `payout_entries` without locking checkout?', opts: ['`mysqldump --single-transaction`', '`mysqldump --lock-all-tables`', '`TRUNCATE`', '`FLUSH` only'], ans: 0, exp: 'MVCC consistent snapshot dumps cleanly with zero write pauses.' },
          { q: 'When altering `payout_entries` (80M rows) to add a column safely in MySQL 8, which mechanism finishes almost instantly?', opts: ['Table copy', '**MySQL 8 `ALGORITHM=INSTANT`** (or `gh-ost` for modifying existing column types)!', '`DROP` + recreate manually', 'Switch to MyISAM'], ans: 1, exp: 'Know `INSTANT` metadata DDL vs `gh-ost` online migrations.' }
        ]
      }
    ]
  }
]);

const projects: ProjectItem[] = [
  {
    id: 'mysql-proj-1',
    title: 'InnoDB Users + Subscriptions Schema Query',
    difficulty: 'Intermediate',
    overview: 'Model InnoDB utf8mb4 users and filter active paid Pro subscribers cleanly using indexed predicates.',
    objectives: ['Define explicit InnoDB relation structure', 'Query paid plans cleanly via `WHERE`'],
    requiredConcepts: ['InnoDB', 'utf8mb4', 'WHERE', 'ORDER BY'],
    steps: ['Create `users` table', 'Insert Pro and Free accounts', 'Filter `plan = \'Pro\'`'],
    sourceCode: `CREATE TABLE users (id INT PRIMARY KEY, name TEXT, plan TEXT);\nINSERT INTO users VALUES (1, 'Aarav', 'Pro'), (2, 'Zoe', 'Free');\nSELECT name, plan FROM users WHERE plan = 'Pro';`,
    expectedResult: 'CREATE TABLE users (id, name, plan)\nINSERT INTO users: 2 row(s) added.\nSELECT returned 1 row(s).',
    explanation: 'Establishes clean primary-keyed InnoDB subscription lookups.',
    extensions: ['Add `INDEX(plan, name)` covering index', 'Add billing `cents INT` avoiding floats'],
    languageLabel: 'SQL'
  },
  {
    id: 'mysql-proj-orders-cte',
    title: 'MySQL 8 CTE Leaderboard & Ordered Transfer',
    difficulty: 'Intermediate',
    overview: 'Combine MySQL 8 CTE rankings with deadlock-safe ascending-ID account updates.',
    objectives: ['Rank users cleanly via `WITH` CTE', 'Order balance updates ascending to prevent deadlocks'],
    requiredConcepts: ['MySQL 8 CTE', 'GROUP BY', 'Ordered Lock Discipline'],
    steps: ['Seed accounts & scores', 'Update lower ID before higher ID', 'Aggregate sorted leaderboard'],
    sourceCode: `CREATE TABLE acct (id INT PRIMARY KEY, bal INT);\nINSERT INTO acct VALUES (1, 500), (2, 100);\nUPDATE acct SET bal = 450 WHERE id = 1;\nUPDATE acct SET bal = 150 WHERE id = 2;\nSELECT * FROM acct ORDER BY id ASC;`,
    expectedResult: 'CREATE TABLE acct (id, bal)\nINSERT INTO acct: 2 row(s) added.\nUPDATE acct: 1 row(s) updated.\nUPDATE acct: 1 row(s) updated.\nSELECT returned 2 row(s).',
    explanation: 'Models consistent lock acquisition preventing InnoDB Error 1213 deadlocks.',
    extensions: ['Catch `ER_LOCK_DEADLOCK` in retry wrapper', 'Expose top-N via `LIMIT`'],
    languageLabel: 'SQL'
  },
  {
    id: 'mysql-proj-gmv-ledger',
    title: 'Multi-Merchant Marketplace Payout Engine',
    difficulty: 'Advanced',
    overview: 'Aggregate settled marketplace GMV per store using fanout-free `WITH` CTEs and exact cent precision.',
    objectives: ['Exclude unsettled transactions in `WHERE`', 'Rank merchant GMV descending'],
    requiredConcepts: ['WITH CTE', 'INNER JOIN', 'Exact Cents', 'Index-Only Design'],
    steps: ['Create `merchants` and `payout_entries`', 'Seed settled and voided items', 'Aggregate settled GMV descending'],
    sourceCode: `CREATE TABLE merchants (id INT, store TEXT);\nCREATE TABLE payout_entries (id INT, merchant_id INT, cents INT, settled INT);\nINSERT INTO merchants VALUES (1, 'KovaGear'), (2, 'PixelPrint');\nINSERT INTO payout_entries VALUES (1, 1, 12000, 1), (2, 1, 8500, 1), (3, 2, 19000, 1), (4, 2, 4000, 0);\nSELECT m.store, SUM(p.cents) AS gmv FROM merchants m INNER JOIN payout_entries p ON p.merchant_id = m.id WHERE p.settled = 1 GROUP BY m.store ORDER BY gmv DESC;`,
    expectedResult: 'CREATE TABLE merchants (id, store)\nCREATE TABLE payout_entries (id, merchant_id, cents, settled)\nINSERT INTO merchants: 2 row(s) added.\nINSERT INTO payout_entries: 4 row(s) added.\nSELECT returned 2 row(s).',
    explanation: 'Combines MySQL 8 CTE clarity with financial minor-unit precision.',
    extensions: ['Add `(settled, merchant_id, cents)` covering index', 'Back up with `mysqldump --single-transaction`'],
    languageLabel: 'SQL'
  }
];

export const batch5MysqlCourse = {
  modules,
  projects
};
