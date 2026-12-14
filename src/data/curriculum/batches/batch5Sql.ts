import type { ProjectItem } from '../../../types/curriculum';
import { buildRichCourseModules } from '../richTopicBuilder';

const modules = buildRichCourseModules('SQL', 'sql', [
  {
    id: 'sql-m1-foundations',
    title: 'Module 1: Relational Foundations, DDL & Core Queries',
    description: 'Understand relational tables, keys, schemas, CREATE TABLE, column data types, SELECT projection, and WHERE filtering.',
    topics: [
      {
        id: 'sql-intro-rdbms',
        title: 'Relational Databases, SQL Dialects (DDL/DML/DQL/DCL) & Execution Order',
        chapterTitle: 'Chapter 1: SQL Foundations',
        difficulty: 'Beginner',
        estimatedMinutes: 14,
        subtopics: ['Tables, rows, columns & schemas', 'DDL vs DML vs DQL vs TCL vs DCL', 'Logical query execution order (FROM -> WHERE -> SELECT)', 'Relational vs NoSQL tradeoffs'],
        shortSummary: 'Learn how relational databases model structured entities in tables and how SQL statements split across DDL, DML, DQL, TCL, and DCL.',
        whyImportant: 'Knowing logical SQL execution order (`FROM` -> `WHERE` -> `GROUP BY` -> `HAVING` -> `SELECT` -> `ORDER BY` -> `LIMIT`) explains immediately why aliases defined in `SELECT` fail inside `WHERE`.',
        realWorldUse: 'Transactional backends, analytics warehouses, SaaS multi-tenant schemas, and financial systems.',
        explanation: ['SQL (Structured Query Language) declares *what* result set you want rather than writing procedural loops. Statements group into DDL (`CREATE`, `ALTER`, `DROP`), DML (`INSERT`, `UPDATE`, `DELETE`), DQL (`SELECT`), TCL (`BEGIN`, `COMMIT`, `ROLLBACK`), and DCL (`GRANT`, `REVOKE`).', 'Although `SELECT` appears first syntactically, the query planner logically evaluates `FROM` and joins first, then `WHERE`, then `GROUP BY`, and only then projects `SELECT` columns and aliases.'],
        howItWorks: 'The query planner parses SQL into a relational algebra AST, checks schema metadata and statistics, chooses table scan or index seek plans, and streams tuples.',
        syntax: 'SELECT column_a, column_b FROM table_name WHERE condition ORDER BY column_a ASC LIMIT 10;',
        keyRules: ['Know logical execution order: `FROM` evaluates before `WHERE`, which evaluates before `SELECT` aliases', 'End every SQL statement consistently with a semicolon (`;`)', 'Separate schema mutations (`DDL`) into versioned migrations rather than ad-hoc app code'],
        commonMistakes: ['Trying to filter a column alias created in `SELECT` inside the `WHERE` clause of the same query', 'Confusing `=` assignment in `SET` with equality testing in `WHERE`'],
        terminology: [
          { term: 'DDL / DML', definition: 'Data Definition Language (`CREATE`/`ALTER`) defines tables; Data Manipulation Language (`INSERT`/`UPDATE`/`DELETE`) modifies rows.' },
          { term: 'Tuple / Relation', definition: 'Relational theory terms for a table row (tuple) and a structured table (relation).' }
        ],
        code: `SELECT id, name, plan FROM users WHERE active = true;`,
        expectedOutput: 'SELECT returned 3 row(s).',
        lineByLine: [
          { line: 'SELECT id, name, plan', explanation: 'Projects explicit columns instead of grabbing unnecessary table fields.' },
          { line: 'FROM users WHERE active = true;', explanation: 'Reads the seeded `users` relation and filters active rows before projecting.' }
        ],
        exercise: {
          title: 'Active Pro User Lookup',
          question: 'Query `name` and `plan` from the pre-seeded `users` table where `plan = \'Pro\'` and `active = true`.',
          requirements: ['Filter pre-seeded `users` by `plan` and `active` cleanly'],
          starterCode: `-- Query users where plan = 'Pro' and active = true\n`,
          hint: 'Use `SELECT name, plan FROM users WHERE plan = \'Pro\' AND active = true;`',
          testCases: [{ input: '', expectedOutput: 'SELECT returned 2 row(s).' }],
          solutionCode: `SELECT name, plan FROM users WHERE plan = 'Pro' AND active = true;`,
          solutionExplanation: 'Applies `FROM` -> `WHERE` filtering before projecting explicit columns.'
        },
        mcqs: [
          { q: 'Which SQL sub-language includes `CREATE TABLE`, `ALTER TABLE`, and `DROP TABLE`?', opts: ['DQL', '**DDL (Data Definition Language)**', 'DML', 'TCL'], ans: 1, exp: 'DDL manages structural database objects and schema definitions.' },
          { q: 'Why does `SELECT total * 1.1 AS taxed FROM orders WHERE taxed > 500` throw an unknown-column error in standard SQL?', opts: ['Math is forbidden in SELECT', '`WHERE` runs logically BEFORE `SELECT` creates the `taxed` alias!', '`ORDER BY` must come first', 'Missing `GROUP BY`'], ans: 1, exp: 'Use the raw expression inside `WHERE`, or wrap in a CTE/subquery.' },
          { q: 'Which SQL clause runs LAST in logical query evaluation?', opts: ['`FROM`', '`WHERE`', '**`LIMIT`** (after `ORDER BY`)', '`GROUP BY`'], ans: 2, exp: 'Sorting runs before slicing the top N rows with `LIMIT`.' },
          { q: 'What category do `BEGIN`, `COMMIT`, and `ROLLBACK` belong to?', opts: ['DDL', 'DQL', '**TCL (Transaction Control Language)**', 'DCL'], ans: 2, exp: 'TCL governs atomic transaction boundaries.' },
          { q: 'Why prefer explicit column lists (`SELECT id, email`) over `SELECT *` in production code?', opts: ['Stops `WHERE` from running', 'Avoids network bloat and prevents silent breakage if new columns are added later!', 'Requires zero indexes', 'Skips permissions'], ans: 1, exp: 'Explicit projections keep payloads lean and schemas resilient.' }
        ]
      },
      {
        id: 'sql-create-table',
        title: 'CREATE TABLE & INSERT INTO Foundations',
        chapterTitle: 'Chapter 1: SQL Foundations',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['CREATE TABLE column definitions', 'Single-row vs multi-tuple INSERT INTO', 'Viewing live table output', 'Explicit column lists on INSERT'],
        shortSummary: 'Define typed relational tables with `CREATE TABLE`, populate structured records using multi-row `INSERT INTO`, and inspect the resulting live table.',
        whyImportant: 'Every relational backend starts by defining explicit schemas with consistent column types before safely ingesting rows.',
        realWorldUse: 'Schema migrations, e-commerce product catalogs, user registration tables, and seed scripts.',
        explanation: ['`CREATE TABLE` defines column names, data types (`INT`, `TEXT`, `BOOLEAN`), and constraints. `INSERT INTO` writes structured tuples matching those columns.', 'Listing target column names explicitly inside `INSERT INTO products (id, name, ...) VALUES (...)` prevents silent column-order bugs if migrations append columns later.'],
        howItWorks: 'The engine registers schema metadata in the system catalog, allocates storage pages, and inserts tuple batches atomically.',
        syntax: 'CREATE TABLE products (id INT, name TEXT, price INT, in_stock BOOLEAN);\nINSERT INTO products (id, name, price, in_stock) VALUES (1, \'Desk\', 120, true);',
        keyRules: ['Always give every entity table an `id` primary key column', 'Spell out target columns explicitly inside `INSERT INTO` in production scripts', 'Batch multiple value tuples in one `INSERT INTO` to slash round-trip overhead'],
        commonMistakes: ['Omitting column lists in `INSERT INTO` and breaking silently after an `ALTER TABLE ADD COLUMN`', 'Forgetting quotes around string literals or misquoting numeric values'],
        terminology: [
          { term: 'Multi-row INSERT', definition: 'Inserting multiple comma-separated `(val1, val2)` tuples in a single `INSERT` statement.' },
          { term: 'Schema Catalog', definition: 'Internal database metadata storing table names, columns, types, and constraints.' }
        ],
        code: `CREATE TABLE products (\n  id INT,\n  name TEXT,\n  price INT,\n  in_stock BOOLEAN\n);\n\nINSERT INTO products (id, name, price, in_stock) VALUES\n  (1, 'Laptop Stand', 45, true),\n  (2, 'Mech Keyboard', 110, true),\n  (3, 'USB-C Dock', 85, false);\n\nSELECT * FROM products;`,
        expectedOutput: 'CREATE TABLE products (id, name, price, in_stock)\nINSERT INTO products: 3 row(s) added.\nSELECT returned 3 row(s).',
        lineByLine: [
          { line: 'CREATE TABLE products (...);', explanation: 'Creates a typed 4-column table schema in memory.' },
          { line: 'INSERT INTO products (...) VALUES (...), (...), (...);', explanation: 'Inserts three product rows cleanly in a single SQL statement.' },
          { line: 'SELECT * FROM products;', explanation: 'Renders the live populated `products` table in the preview panel.' }
        ],
        exercise: {
          title: 'Build & Seed Courses Table',
          question: 'Create table `courses` (`id INT`, `title TEXT`, `hours INT`), insert 2 rows (`(1, \'SQL Core\', 12)` and `(2, \'Joins\', 8)`), and `SELECT * FROM courses;`.',
          requirements: ['Create `courses` with 3 columns', 'Insert 2 rows and query all rows'],
          starterCode: `-- Write CREATE TABLE courses, INSERT INTO courses, and SELECT * FROM courses;\n`,
          hint: 'Follow the exact pattern `CREATE TABLE courses (...); INSERT INTO courses VALUES (...), (...); SELECT * FROM courses;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE courses (id, title, hours)\nINSERT INTO courses: 2 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE courses (id INT, title TEXT, hours INT);\nINSERT INTO courses VALUES (1, 'SQL Core', 12), (2, 'Joins', 8);\nSELECT * FROM courses;`,
          solutionExplanation: 'Creates the table, seeds two course records atomically, and outputs the full table.'
        },
        mcqs: [
          { q: 'Why explicitly list column names inside `INSERT INTO users (name, email) VALUES (...)`?', opts: ['Required for `INT`', 'Protects against column-order mismatches when future migrations add new columns!', 'Doubles storage speed', 'Disables constraints'], ans: 1, exp: 'Positional inserts without column lists break easily when tables evolve.' },
          { q: 'Safe DDL clause preventing errors if a table initialization script runs twice cleanly?', opts: ['`CREATE TABLE OR OVERWRITE`', '**`CREATE TABLE IF NOT EXISTS`**', '`TRY CREATE TABLE`', '`INSERT TABLE`'], ans: 1, exp: '`IF NOT EXISTS` makes schema creation scripts idempotent.' },
          { q: 'Advantage of inserting 100 rows in one multi-tuple `INSERT INTO ... VALUES (...), (...);` over 100 separate single-row `INSERT`s?', opts: ['Deletes duplicates automatically', 'Avoids 99 redundant network round-trips and transaction commits!', 'Compresses strings to integers', 'Skips primary keys'], ans: 1, exp: 'Batch inserts yield order-of-magnitude faster seeding.' },
          { q: 'Which quotes delimit SQL string text values in standard ANSI SQL?', opts: ['Backticks `` `abc` ``', '**Single quotes** (`\'abc\'`)', 'Double quotes (`"abc"` is for identifiers!)', 'Square brackets'], ans: 1, exp: 'ANSI SQL reserves double quotes for delimited identifiers and single quotes for string literals.' },
          { q: 'What happens if `CREATE TABLE` specifies fewer values in `VALUES (...)` than columns listed in `INSERT INTO tbl (a, b, c)`?', opts: ['Auto-fills `0`', 'Database rejects the statement cleanly with a column/value count mismatch error!', 'Drops column `c`', 'Writes to another table'], ans: 1, exp: 'Tuple arity must match the target column list.' }
        ]
      },
      {
        id: 'sql-datatypes-ddl',
        title: 'SQL Data Types (INT, DECIMAL, VARCHAR/TEXT, DATE/TIMESTAMP) & ALTER TABLE',
        chapterTitle: 'Chapter 1: SQL Foundations',
        difficulty: 'Beginner',
        estimatedMinutes: 16,
        subtopics: ['Exact integers & DECIMAL/NUMERIC vs FLOAT', 'CHAR vs VARCHAR vs TEXT', 'DATE, TIME & TIMESTAMPTZ', 'ALTER TABLE ADD/DROP/RENAME & DROP TABLE'],
        shortSummary: 'Choose precise column data types—especially exact `DECIMAL` for money over binary floats—and evolve live tables cleanly via `ALTER TABLE`.',
        whyImportant: 'Using `FLOAT` for financial amounts introduces `0.1 + 0.2 != 0.3` rounding drift, and naive `ALTER TABLE` operations on large tables can trigger downtime locks if done carelessly.',
        realWorldUse: 'Ledger precision, UTF-8 text fields, event timestamps across time zones, and zero-downtime schema changes.',
        explanation: ['Integers (`SMALLINT`, `INT`, `BIGINT`) handle IDs and integer counts, while `DECIMAL(10, 2)` / `NUMERIC` stores exact base-10 currency or minor-unit integer cents without IEEE-754 floating-point drift.', 'Always prefer `TIMESTAMPTZ` (timezone-aware UTC timestamps) in production backends over local-time `TIMESTAMP` so global servers interpret instants uniformly.'],
        howItWorks: 'Column types enforce domain integrity at write time and determine fixed-width vs variable-length page storage.',
        syntax: 'CREATE TABLE invoices (id INT, subtotal DECIMAL, billed BOOLEAN);\nALTER TABLE invoices ADD COLUMN currency TEXT;',
        keyRules: ['NEVER store money in `FLOAT`/`DOUBLE`; use `DECIMAL(p, s)` or integer cents (`BIGINT`)', 'Use `CHAR(n)` only for fixed-length codes (`ISO currency` `' + "'USD'" + '`), otherwise use `VARCHAR`/`TEXT`', 'Always test `ALTER TABLE` DDL migrations on staging replicas to verify lock duration'],
        commonMistakes: ['Storing prices as `FLOAT` (`0.1 + 0.2 = 0.30000000000000004`)', 'Using signed 32-bit `INT` (~2.1B cap) for high-volume event tables instead of `BIGINT`'],
        terminology: [
          { term: 'DECIMAL(p, s)', definition: 'Exact fixed-point base-10 numeric type specifying `p` total digits and `s` decimal places.' },
          { term: 'DDL Migration', definition: 'Versioned `CREATE`/`ALTER` SQL script evolving schema state safely forward.' }
        ],
        code: `CREATE TABLE ledger_items (id INT, label TEXT, cents INT, settled BOOLEAN);\nINSERT INTO ledger_items VALUES (1, 'Hosting Fee', 2900, true), (2, 'Domain Renewal', 1400, false);\nSELECT id, label, cents FROM ledger_items WHERE settled = true;`,
        expectedOutput: 'CREATE TABLE ledger_items (id, label, cents, settled)\nINSERT INTO ledger_items: 2 row(s) added.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'cents INT', explanation: 'Models currency safely in exact minor-unit cents rather than lossy floating-point.' },
          { line: 'WHERE settled = true;', explanation: 'Filters settled ledger entries cleanly.' }
        ],
        exercise: {
          title: 'Exact-Cents Pricing Table',
          question: 'Create `subscriptions` (`id INT`, `tier TEXT`, `cents INT`), insert `(1, \'Pro\', 1900)` and `(2, \'Team\', 4900)`, and select rows where `cents > 2000`.',
          requirements: ['Store currency as integer `cents` and filter `cents > 2000`'],
          starterCode: `-- Create subscriptions table, insert 2 tiers, select rows with cents > 2000\n`,
          hint: 'Use `SELECT id, tier, cents FROM subscriptions WHERE cents > 2000;`.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE subscriptions (id, tier, cents)\nINSERT INTO subscriptions: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE subscriptions (id INT, tier TEXT, cents INT);\nINSERT INTO subscriptions VALUES (1, 'Pro', 1900), (2, 'Team', 4900);\nSELECT id, tier, cents FROM subscriptions WHERE cents > 2000;`,
          solutionExplanation: 'Represents monetary values cleanly in integer cents avoiding binary float rounding.'
        },
        mcqs: [
          { q: 'Why NEVER store monetary balances in `FLOAT` or `DOUBLE` columns?', opts: ['Floats cannot be sorted', 'Binary IEEE-754 floats lose exact decimal representation (e.g., `0.1 + 0.2 != 0.3`) — use `DECIMAL` or integer cents!', 'SQL forbids `FLOAT` in `WHERE`', 'Floats use 1 KB per cell'], ans: 1, exp: 'Financial systems mandate exact base-10 arithmetic.' },
          { q: 'Difference between `TRUNCATE TABLE t`, `DELETE FROM t`, and `DROP TABLE t`?', opts: ['All identical', '`DELETE` removes rows row-by-row (supports `WHERE`), `TRUNCATE` quickly empties all rows keeping schema, `DROP` deletes the table itself!', '`DROP` keeps rows', '`TRUNCATE` keeps data'], ans: 1, exp: 'Knowing DDL vs DML cleanup commands avoids accidental schema destruction.' },
          { q: 'When should a high-traffic event log use `BIGINT` rather than `INT` for its auto-increment `id`?', opts: ['When strings exceed 255 chars', 'Signed 32-bit `INT` overflows at **~2.14 billion** inserts cleanly prevented by 64-bit `BIGINT`!', 'When booleans are present', 'Only in SQLite'], ans: 1, exp: 'Overflowing a primary key causes sudden hard write outages in production.' },
          { q: 'Appropriate use case for fixed-length `CHAR(2)` instead of `VARCHAR(255)`?', opts: ['User bios', 'Guaranteed fixed-width codes like ISO country codes (`"US"`, `"IN"`)', 'Blog posts', 'URLs'], ans: 1, exp: '`CHAR(n)` pads shorter strings with spaces, making fixed codes compact.' },
          { q: 'Safe type for storing UTC event creation instants across global servers?', opts: ['`TEXT` in AM/PM format', '**`TIMESTAMPTZ` (TIMESTAMP WITH TIME ZONE)**', '`INT` hours only', '`BOOLEAN`'], ans: 1, exp: 'Preserves unambiguous UTC timestamps across regions and DST changes.' }
        ]
      },
      {
        id: 'sql-select',
        title: 'SELECT, WHERE, ORDER BY & LIMIT Querying',
        chapterTitle: 'Chapter 1: SQL Foundations',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['Explicit column projection & AS aliases', 'WHERE boolean filtering', 'ORDER BY ASC / DESC', 'LIMIT pagination cap'],
        shortSummary: 'Filter rows from live tables using `WHERE`, sort deterministically with `ORDER BY`, alias output columns cleanly with `AS`, and bound result sets via `LIMIT`.',
        whyImportant: 'Unbounded `SELECT *` queries without `WHERE` or `LIMIT` saturate network memory and stall paginated UI screens as tables grow.',
        realWorldUse: 'Admin dashboards, paginated search endpoints, active customer exports, and top-N previews.',
        explanation: ['`SELECT` specifies target columns or renamed `AS` aliases, `WHERE` narrows rows before projection, `ORDER BY` establishes ascending (`ASC`) or descending (`DESC`) sort order, and `LIMIT` caps output rows.', 'Without an explicit `ORDER BY`, SQL engines make NO guarantee about row ordering across runs—even if rows happened to arrive in insertion order initially.'],
        howItWorks: 'Filtered rows flow into an optional sort buffer (or use an ordered index scan directly) and stop early once `LIMIT` rows emit.',
        syntax: 'SELECT id, name AS customer FROM users WHERE active = true ORDER BY id ASC LIMIT 3;',
        keyRules: ['Select explicit column names instead of `SELECT *` in application APIs', 'Always pair `LIMIT` with deterministic `ORDER BY` (include a tie-breaker like `id` when sorting non-unique columns)', 'Know `ASC` is the default sort direction when omitted'],
        commonMistakes: ['Paginating with `LIMIT` while omitting `ORDER BY`, producing random or shifting rows between requests', 'Sorting numeric IDs stored accidentally as `TEXT` (`"10"` sorting before `"2"`)'],
        terminology: [
          { term: 'Projection', definition: 'Selecting a specific subset of columns (and computed aliases) in a `SELECT` list.' },
          { term: 'Deterministic Sort', definition: 'Using an `ORDER BY` ending in a unique column (`ORDER BY total DESC, id ASC`) so tied rows never jump pages.' }
        ],
        code: `SELECT id, name, plan\nFROM users\nWHERE active = true\nORDER BY id ASC\nLIMIT 3;`,
        expectedOutput: 'SELECT returned 3 row(s).',
        lineByLine: [
          { line: 'SELECT id, name, plan FROM users', explanation: 'Projects 3 essential columns from the seeded `users` table.' },
          { line: 'WHERE active = true', explanation: 'Excludes inactive user records (`active = false`).' },
          { line: 'ORDER BY id ASC LIMIT 3;', explanation: 'Sorts ascending by `id` and caps output to 3 rows.' }
        ],
        exercise: {
          title: 'Top Paid Orders Query',
          question: 'Query `id` and `total` from the seeded `orders` table where `status = \'paid\'`, ordered by `total DESC`, `LIMIT 2`.',
          requirements: ['Filter `status = \'paid\'`', 'Order by `total DESC` and cap with `LIMIT 2`'],
          starterCode: `-- Select top 2 paid orders by total descending\n`,
          hint: 'Write `SELECT id, total FROM orders WHERE status = \'paid\' ORDER BY total DESC LIMIT 2;`',
          testCases: [{ input: '', expectedOutput: 'SELECT returned 2 row(s).' }],
          solutionCode: `SELECT id, total FROM orders WHERE status = 'paid' ORDER BY total DESC LIMIT 2;`,
          solutionExplanation: 'Filters settled orders, ranks highest totals first, and limits output to 2 rows.'
        },
        mcqs: [
          { q: 'Default sort direction when writing `ORDER BY price` without specifying `ASC` or `DESC`?', opts: ['`DESC`', '**`ASC` (ascending)**', 'Random hash order', 'Throws syntax error'], ans: 1, exp: 'SQL defaults to ascending (`ASC`).' },
          { q: 'Why include a unique column tie-breaker (`ORDER BY xp DESC, id ASC`) in paginated queries?', opts: ['Faster disk writes', 'Prevents tied rows from shuffling unpredictably across page boundaries!', 'Avoids `WHERE`', 'Drops duplicate IDs'], ans: 1, exp: 'Ensures stable deterministic pagination.' },
          { q: 'What happens if you use `LIMIT 10` WITHOUT an `ORDER BY` clause?', opts: ['Always returns newest 10 rows', 'Engine returns any arbitrary 10 rows in physical storage/buffer order!', 'Sorts by `id` automatically', 'Returns 0 rows'], ans: 1, exp: 'Never assume physical storage order without `ORDER BY`.' },
          { q: 'In SQL, what does `SELECT name AS student_name` do?', opts: ['Renames the column permanently in the table', 'Labels that output column as `student_name` strictly in this query result set!', 'Creates a new table', 'Sorts alphabetically'], ans: 1, exp: '`AS` creates a query-local column alias.' },
          { q: 'If `orders` has 1,000 rows and `WHERE status = \'paid\'` matches 40 rows, how many rows does `LIMIT 5` return?', opts: ['5 rows (or fewer if <5 matched `WHERE`)', '40 rows', '1000 rows', '0 rows'], ans: 0, exp: '`LIMIT` caps the final filtered/sorted output rows.' }
        ]
      },
      {
        id: 'sql-where-operators',
        title: 'Logical Operators (AND, OR, NOT) & Precedence in WHERE',
        chapterTitle: 'Chapter 1: SQL Foundations',
        difficulty: 'Beginner',
        estimatedMinutes: 14,
        subtopics: ['Comparison operators (=, != / <>, >, >=, <, <=)', 'AND binds tighter than OR', 'Grouping conditions safely with parentheses', 'Checking inequality cleanly'],
        shortSummary: 'Combine compound `WHERE` predicates accurately by understanding SQL operator precedence (`NOT` > `AND` > `OR`) and wrapping `OR` clauses in parentheses.',
        whyImportant: 'Omitting parentheses around `OR` conditions (`WHERE plan = \'Pro\' OR plan = \'Team\' AND active = true`) is one of the most common authorization and billing bugs in production SQL.',
        realWorldUse: 'Multi-filter search panels, tenant scoping + filter rules, and entitlement queries.',
        explanation: ['In SQL, `AND` has higher operator precedence than `OR`. Writing `WHERE active = true AND plan = \'Pro\' OR plan = \'Team\'` actually evaluates `(active = true AND plan = \'Pro\') OR (plan = \'Team\')`—leaking inactive `Team` rows!', 'Wrap every compound `OR` condition in explicit parentheses whenever combined with `AND`.'],
        howItWorks: 'The query optimizer parses boolean precedence (`()` -> `NOT` -> `AND` -> `OR`) and short-circuits predicates or splits index scans accordingly.',
        syntax: 'SELECT * FROM users WHERE (plan = \'Pro\' OR plan = \'Team\') AND active = true;',
        keyRules: ['Always wrap mixed `OR` + `AND` predicates in parentheses (`(A OR B) AND C`)', 'Prefer standard ANSI `<>` or `!=` consistently across queries', 'Note that `NULL` fails `= NULL` and `!= NULL` (covered with `IS NULL` later)'],
        commonMistakes: ['Writing `WHERE active = true AND a = 1 OR b = 2` expecting `active = true` to apply to both sides', 'Combining `AND` conditions that contradict (`plan = \'Pro\' AND plan = \'Team\'` always returns 0 rows!)'],
        terminology: [
          { term: 'Operator Precedence', definition: 'Evaluation order in SQL boolean logic: Parentheses -> `NOT` -> `AND` -> `OR`.' },
          { term: 'Sargable Predicate', definition: 'Filter shape (like `price > 50` rather than `price * 2 > 100`) that lets B-Tree indexes execute seeks.' }
        ],
        code: `SELECT id, user_id, total, status\nFROM orders\nWHERE status = 'paid' AND total >= 900\nORDER BY total DESC;`,
        expectedOutput: 'SELECT returned 2 row(s).',
        lineByLine: [
          { line: 'WHERE status = \'paid\' AND total >= 900', explanation: 'Matches orders that are both settled (`paid`) and high-value (`>= 900`).' },
          { line: 'ORDER BY total DESC;', explanation: 'Puts the largest matching order (`980`) first.' }
        ],
        exercise: {
          title: 'High-Value Paid Orders Filter',
          question: 'Create `deals` (`id INT`, `stage TEXT`, `value INT`), insert `(1, \'won\', 1200)`, `(2, \'won\', 400)`, `(3, \'open\', 1500)`, and select rows where `stage = \'won\' AND value >= 1000`.',
          requirements: ['Combine `AND` comparison predicates accurately'],
          starterCode: `-- Create deals, insert 3 rows, filter stage = 'won' AND value >= 1000\n`,
          hint: 'Use `WHERE stage = \'won\' AND value >= 1000;` after seeding `deals`.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE deals (id, stage, value)\nINSERT INTO deals: 3 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE deals (id INT, stage TEXT, value INT);\nINSERT INTO deals VALUES (1, 'won', 1200), (2, 'won', 400), (3, 'open', 1500);\nSELECT id, value FROM deals WHERE stage = 'won' AND value >= 1000;`,
          solutionExplanation: 'Only deal `1` (`won`, `1200`) satisfies both `AND` conditions.'
        },
        mcqs: [
          { q: 'Which SQL boolean operator binds TIGHTER (evaluates BEFORE) `OR` when parentheses are omitted?', opts: ['`OR` evaluates first', '**`AND`** binds tighter than `OR` (`NOT` -> `AND` -> `OR`)!', 'Evaluates strictly right-to-left', 'Throws syntax error'], ans: 1, exp: 'Always parenthesize `OR` expressions mixed with `AND`!' },
          { q: 'What bug exists in `SELECT * FROM orders WHERE customer_id = 5 AND status = \'paid\' OR status = \'shipped\'`?', opts: ['Syntax error', 'Returns ANY customer’s `shipped` orders too because `AND` binds tighter than `OR`!', 'Drops `paid` rows', 'Sorts randomly'], ans: 1, exp: 'Classic authorization leak—fix with `customer_id = 5 AND (status = \'paid\' OR status = \'shipped\')`!' },
          { q: 'Why does `WHERE col = \'A\' AND col = \'B\'` always return 0 rows for a single-valued row?', opts: ['Quotes disallowed', 'A single column in one row cannot simultaneously equal both `\'A\'` and `\'B\'` (use `OR` or `IN`)!', 'Triggers deadlock', 'Case sensitive only'], ans: 1, exp: 'Use `OR` / `IN` when matching any of several allowed values.' },
          { q: 'Which filter keeps an index on `total` usable (`SARGable`)?', opts: ['`WHERE total + 10 > 100`', '**`WHERE total > 90`**', '`WHERE CAST(total AS TEXT) = \'90\'`', '`WHERE total * 1 = 90`'], ans: 1, exp: 'Keep indexed columns bare on one side of the operator.' },
          { q: 'Standard ANSI SQL operator meaning "not equal to"?', opts: ['`!==`', '**`<>` (or `!=`)**', '`=/=`', '`~=`'], ans: 1, exp: 'Both `<>` (ANSI standard) and `!=` work across major RDBMS.' }
        ]
      }
    ]
  },
  {
    id: 'sql-m2-dml-queries',
    title: 'Module 2: DML Mutations, NULL Safety, Sorting & Pattern Matching',
    description: 'Master safe INSERT/UPDATE/DELETE workflows, NULL three-valued logic, DISTINCT/COALESCE, and range/pattern operators.',
    topics: [
      {
        id: 'sql-insert-bulk',
        title: 'Safe INSERT Patterns, Column Defaults & Single-Batch Seeding',
        chapterTitle: 'Chapter 2: DML Mutations & Filtering',
        difficulty: 'Beginner',
        estimatedMinutes: 14,
        subtopics: ['Positional vs named INSERT', 'Multi-row batch VALUES', 'Nullable omitted columns & DEFAULT values', 'INSERT INTO ... SELECT pattern'],
        shortSummary: 'Insert partial, default-populated, and multi-row batches cleanly while preventing positional column shift bugs and N+1 write loops.',
        whyImportant: 'N+1 single-row `INSERT` loops kill throughput under network RTT and implicit per-statement commits; named multi-row batches fix both speed and schema safety.',
        realWorldUse: 'CSV data imports, order line-item creation, webhook ingestion, and analytics archiving (`INSERT INTO archive SELECT ...`).',
        explanation: ['Naming explicit target columns (`INSERT INTO events (id, name) VALUES ...`) lets omitted nullable or `DEFAULT`-backed columns fill safely and insulates queries from future columns.', 'When copying filtered records between tables, `INSERT INTO archive_orders SELECT ... FROM orders WHERE ...` moves rows atomically without pulling data through app memory.'],
        howItWorks: 'Each `VALUES` tuple validates against column types and defaults before appending atomically to the table heap/B-Tree.',
        syntax: 'INSERT INTO items (id, title) VALUES (1, \'Alpha\'), (2, \'Beta\');',
        keyRules: ['Always name explicit columns in `INSERT INTO table (c1, c2) VALUES (...)`', 'Batch bulk inserts (e.g., 500–1000 rows per transaction) instead of row-by-row roundtrips', 'Use `INSERT INTO dest (...) SELECT ... FROM src` for in-DB archiving cleanly'],
        commonMistakes: ['Inserting data in a `for` loop with 1,000 separate HTTP/SQL commits instead of multi-tuple batches', 'Omitting required `NOT NULL` columns lacking a `DEFAULT`'],
        terminology: [
          { term: 'DEFAULT Constraint', definition: 'Fallback column value assigned automatically when `INSERT` omits that column.' },
          { term: 'INSERT ... SELECT', definition: 'Bulk-copies rows returned by a `SELECT` directly into another table inside the database engine.' }
        ],
        code: `CREATE TABLE tags (id INT, slug TEXT, priority INT);\nINSERT INTO tags (id, slug, priority) VALUES\n  (1, 'sql', 1),\n  (2, 'joins', 2),\n  (3, 'indexes', 3);\nSELECT * FROM tags ORDER BY priority ASC;`,
        expectedOutput: 'CREATE TABLE tags (id, slug, priority)\nINSERT INTO tags: 3 row(s) added.\nSELECT returned 3 row(s).',
        lineByLine: [
          { line: 'INSERT INTO tags (id, slug, priority) VALUES', explanation: 'Targets exact columns so ordering remains explicit.' },
          { line: '(1, \'sql\', 1), (2, \'joins\', 2), (3, \'indexes\', 3);', explanation: 'Seeds three tag rows cleanly in one statement.' }
        ],
        exercise: {
          title: 'Batch Seed Categories',
          question: 'Create `categories` (`id INT`, `name TEXT`), insert 3 rows cleanly in one `INSERT INTO categories (id, name) VALUES ...` statement, and `SELECT * FROM categories;`.',
          requirements: ['Use explicit column names and single multi-row `INSERT`'],
          starterCode: `-- Create categories, batch insert 3 rows, and select all\n`,
          hint: 'Comma-separate `(1, \'Web\'), (2, \'Mobile\'), (3, \'Data\')`.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE categories (id, name)\nINSERT INTO categories: 3 row(s) added.\nSELECT returned 3 row(s).' }],
          solutionCode: `CREATE TABLE categories (id INT, name TEXT);\nINSERT INTO categories (id, name) VALUES (1, 'Web'), (2, 'Mobile'), (3, 'Data');\nSELECT * FROM categories;`,
          solutionExplanation: 'Inserts all three rows in a single atomic SQL round-trip.'
        },
        mcqs: [
          { q: 'What happens to a column omitted from `INSERT INTO users (id, name) VALUES (1, \'Ada\')` if that table also defines `role TEXT DEFAULT \'member\'`?', opts: ['Throws error', 'Database automatically populates `role = \'member\'`!', 'Sets `role = \'\'`', 'Deletes column'], ans: 1, exp: 'Named column inserts trigger `DEFAULT` values or `NULL` cleanly.' },
          { q: 'Which SQL pattern moves old rows from `orders` into `orders_archive` WITHOUT transferring rows through application RAM?', opts: ['`SELECT *` + Node `for` loop', '**`INSERT INTO orders_archive SELECT * FROM orders WHERE ...`**', '`COPY KEY`', '`UPDATE TABLE`'], ans: 1, exp: 'In-database `INSERT ... SELECT` streams cleanly on the server.' },
          { q: 'Major benefit of batched multi-tuple `INSERT INTO ... VALUES (...), (...), (...)`?', opts: ['Skips foreign keys', 'Dramatically slashes network roundtrips and transaction fsyncs!', 'Turns `INT` into `TEXT`', 'Disables indexes'], ans: 1, exp: 'Batching turns minutes of imports into milliseconds.' },
          { q: 'What value fills an omitted nullable column lacking a `DEFAULT` clause during an explicit-column `INSERT`?', opts: ['`0`', '**`NULL`**', '`\'\'`', 'Throws warning'], ans: 1, exp: 'Nullable omitted columns default to SQL `NULL`.' },
          { q: 'How do you represent a literal single apostrophe inside a SQL single-quoted string like `O\'Reilly`?', opts: ['Backslash only', '**Double the single quote** (`\'O\'\'Reilly\'`)!', 'Double quotes (`"O\'Reilly"`)', 'Backticks'], ans: 1, exp: 'Standard ANSI SQL escapes `\'` as `\'\'` (or use parameterized queries!).' }
        ]
      },
      {
        id: 'sql-update-delete',
        title: 'Safe UPDATE & DELETE Mutations with Targeted WHERE Guards',
        chapterTitle: 'Chapter 2: DML Mutations & Filtering',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['UPDATE table SET col = val WHERE ...', 'DELETE FROM table WHERE ...', 'Previewing target rows with SELECT first', 'Soft deletes (deleted_at) vs hard deletes'],
        shortSummary: 'Safely update matching records and delete stale rows using targeted `WHERE` filters—and protect production data from catastrophic un-filtered table wipes.',
        whyImportant: 'Running `UPDATE` or `DELETE` without `WHERE` mutates or wipes every single row in a live production table instantly.',
        realWorldUse: 'Plan upgrades, order cancellations, GDPR user erasure, and account suspension updates.',
        explanation: ['Always preview the exact affected rows by running `SELECT * FROM tbl WHERE ...` BEFORE executing `UPDATE` or `DELETE`, and wrap multi-step production updates inside explicit `BEGIN ... ROLLBACK/COMMIT` transactions.', 'Many systems prefer **soft deletes** (`UPDATE users SET active = false`) for audit/recovery unless legal compliance (`GDPR`) mandates hard deletion.'],
        howItWorks: 'Targeted rows acquire row-level locks (when backed by an index), store rollback UNDO records, apply mutations, and verify constraints before commit.',
        syntax: 'UPDATE users SET plan = \'Enterprise\' WHERE id = 1;\nDELETE FROM users WHERE active = false;',
        keyRules: ['ALWAYS test `WHERE` predicates with `SELECT` before running manual `UPDATE`/`DELETE` fixes', 'Never run `UPDATE` or `DELETE` in production without `WHERE` (unless intentionally truncating)', 'Use `UPDATE` with `RETURNING` (PostgreSQL/SQLite) or inspect row counts afterward'],
        commonMistakes: ['Running `DELETE FROM users` while highlighting only part of a script lacking `WHERE id = ...`', 'Trying `DELETE FROM parent` when child foreign keys still reference `parent.id` without `ON DELETE CASCADE`'],
        terminology: [
          { term: 'Soft Delete', definition: 'Marking a row inactive (`active = false` or `deleted_at IS NOT NULL`) via `UPDATE` instead of removing it with `DELETE`.' },
          { term: 'Referential Violation', definition: 'Foreign-key failure triggered when deleting a parent row still referenced by child rows.' }
        ],
        code: `UPDATE users SET plan = 'Enterprise' WHERE id = 1;\nDELETE FROM users WHERE active = false;\nSELECT * FROM users;`,
        expectedOutput: 'UPDATE users: 1 row(s) updated.\nDELETE FROM users: 1 row(s) deleted.\nSELECT returned 3 row(s).',
        lineByLine: [
          { line: 'UPDATE users SET plan = \'Enterprise\' WHERE id = 1;', explanation: 'Upgrades only user `id = 1` safely via primary key filter.' },
          { line: 'DELETE FROM users WHERE active = false;', explanation: 'Deletes only inactive rows cleanly.' },
          { line: 'SELECT * FROM users;', explanation: 'Displays updated table state inside Console and Mobile SQL preview.' }
        ],
        exercise: {
          title: 'Targeted Update & Cleanup',
          question: 'Update order `id = 104` in pre-seeded `orders` (`SET status = \'paid\' WHERE id = 104`), delete rows where `total < 300`, and `SELECT * FROM orders;`.',
          requirements: ['Use targeted `WHERE` on `UPDATE` and `DELETE`'],
          starterCode: `-- Update order 104 to 'paid', delete total < 300, then select orders\n`,
          hint: 'Run `UPDATE orders SET status = \'paid\' WHERE id = 104; DELETE FROM orders WHERE total < 300; SELECT * FROM orders;`',
          testCases: [{ input: '', expectedOutput: 'UPDATE orders: 1 row(s) updated.\nDELETE FROM orders: 1 row(s) deleted.\nSELECT returned 3 row(s).' }],
          solutionCode: `UPDATE orders SET status = 'paid' WHERE id = 104;\nDELETE FROM orders WHERE total < 300;\nSELECT * FROM orders;`,
          solutionExplanation: 'Modifies targeted rows cleanly while preserving existing high-value orders.'
        },
        mcqs: [
          { q: 'Safest habit BEFORE executing an ad-hoc `DELETE FROM users WHERE ...` in a production console?', opts: ['Press Enter twice quickly', 'Run `SELECT * FROM users WHERE ...` first (and wrap inside `BEGIN; ... COMMIT;`) to inspect matching row counts!', 'Disable indexes', 'Skip `WHERE`'], ans: 1, exp: 'Verify affected rows before mutating production data.' },
          { q: 'What happens if you run `UPDATE users SET plan = \'Free\';` omitting the `WHERE` clause?', opts: ['Updates row 1 only', '**Overwrites `plan = \'Free\'` on EVERY row in `users`!**', 'Refuses to run always', 'Updates `NULL` rows only'], ans: 1, exp: 'Enable `--safe-updates` in interactive clients to guard against missing `WHERE`.' },
          { q: 'Advantage of **Soft Delete** (`deleted_at = NOW()`) over hard `DELETE` for business invoices?', opts: ['Saves 100% disk space', 'Preserves financial audit trails, foreign key history, and accidental-delete undo!', 'Requires zero indexes', 'Skips backups'], ans: 1, exp: 'Remember to include `WHERE deleted_at IS NULL` in active queries (or filtered partial indexes).' },
          { q: 'How can `UPDATE` modify multiple columns simultaneously in one atomic statement?', opts: ['Separate `UPDATE` per column', 'Comma-separate in `SET`: `SET status = \'paid\', total = 500 WHERE ...`', 'Use `AND` inside `SET`', 'Use `INSERT`'], ans: 1, exp: 'Beware: `SET a = 1 AND b = 2` is a classic MySQL bug evaluating boolean equality instead of assigning `b`!' },
          { q: 'What blocks `DELETE FROM customers WHERE id = 1;` if `orders.customer_id` has a `FOREIGN KEY` referencing `customers.id`?', opts: ['Engine prevents orphan child invoices cleanly (`RESTRICT` / `NO ACTION`) unless `ON DELETE CASCADE` is chosen!', 'Silently deletes database', 'Changes `customer_id` to `"error"`', 'Nothing'], ans: 1, exp: 'Foreign keys preserve relational integrity automatically.' }
        ]
      },
      {
        id: 'sql-order-limit-pagination',
        title: 'Multi-Column ORDER BY & Offset vs Keyset (Cursor) Pagination',
        chapterTitle: 'Chapter 2: DML Mutations & Filtering',
        difficulty: 'Elementary',
        estimatedMinutes: 16,
        subtopics: ['Multi-column ORDER BY a ASC, b DESC', 'NULLS FIRST / NULLS LAST awareness', 'OFFSET pagination cost at page 1000', 'Keyset / Seek pagination (`WHERE id > last_id`)'],
        shortSummary: 'Sort result sets across multiple columns cleanly and understand why keyset pagination (`WHERE id > :cursor`) outperforms deep `OFFSET` scans at scale.',
        whyImportant: 'Large `OFFSET 50000` still scans and discards 50,000 rows on every page turn AND skips/duplicates items when new rows insert concurrently.',
        realWorldUse: 'Infinite mobile scroll feeds, SaaS audit logs, and Cursor-based REST/GraphQL APIs.',
        explanation: ['Multi-column `ORDER BY plan ASC, id DESC` sorts primarily by `plan`, then resolves ties by `id`.', 'While `LIMIT 20 OFFSET 40` is easy for small admin tables, keyset (cursor) pagination (`WHERE id > last_seen_id ORDER BY id ASC LIMIT 20`) seeks straight to the page start in $O(\\log N)$ time regardless of depth.'],
        howItWorks: 'Keyset predicates leverage B-Tree index range seeks (`id > 1020`) rather than walking and discarding `OFFSET` tuples from page 1.',
        syntax: 'SELECT id, total FROM orders WHERE id > 101 ORDER BY id ASC LIMIT 2;',
        keyRules: ['Avoid deep `OFFSET` on infinite feeds—use keyset cursor (`WHERE id > last_id`) instead', 'Always make `ORDER BY` deterministic by ending with a unique key column', 'Note Postgres puts `NULL` last on `ASC` (`NULLS LAST`) whereas MySQL/SQLite sort `NULL` smallest (`NULLS FIRST`) unless overridden'],
        commonMistakes: ['Using `OFFSET` for live real-time feeds where new rows insert constantly, causing duplicate items between page 1 and page 2', 'Writing `ORDER BY a, b DESC` thinking `DESC` applies to `a` too (`a` stays `ASC`!)'],
        terminology: [
          { term: 'Keyset Pagination', definition: 'Cursor pagination using a seek filter (`WHERE id > last_id ORDER BY id LIMIT N`) instead of `OFFSET`.' },
          { term: 'Null Sort Order', definition: 'Whether `NULL` values appear at the top (`NULLS FIRST`) or bottom (`NULLS LAST`) during sorting.' }
        ],
        code: `SELECT id, user_id, total\nFROM orders\nWHERE id > 101\nORDER BY id ASC\nLIMIT 2;`,
        expectedOutput: 'SELECT returned 2 row(s).',
        lineByLine: [
          { line: 'WHERE id > 101', explanation: 'Keyset cursor seeks straight past page 1’s last seen ID (`101`).' },
          { line: 'ORDER BY id ASC LIMIT 2;', explanation: 'Fetches the next 2 rows deterministically without scanning offset `101`.' }
        ],
        exercise: {
          title: 'Keyset Next-Page Orders Query',
          question: 'Create `feed` (`id INT`, `score INT`), insert `(1, 10), (2, 20), (3, 30), (4, 40)`, and fetch the next 2 rows after cursor `id > 2` ordered by `id ASC` (`LIMIT 2`).',
          requirements: ['Use keyset cursor `id > 2` with `ORDER BY id ASC LIMIT 2`'],
          starterCode: `-- Create feed, insert 4 items, fetch cursor page id > 2 limit 2\n`,
          hint: 'Use `WHERE id > 2 ORDER BY id ASC LIMIT 2;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE feed (id, score)\nINSERT INTO feed: 4 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE feed (id INT, score INT);\nINSERT INTO feed VALUES (1, 10), (2, 20), (3, 30), (4, 40);\nSELECT id, score FROM feed WHERE id > 2 ORDER BY id ASC LIMIT 2;`,
          solutionExplanation: 'Demonstrates O(log N) keyset cursor seeking past row `id = 2`.'
        },
        mcqs: [
          { q: 'In `ORDER BY country, created_at DESC`, how is `country` sorted?', opts: ['`DESC` too', '**`ASC`** — each column in `ORDER BY` takes its own independent `ASC`/`DESC` modifier!', 'Random', 'Throws syntax error'], ans: 1, exp: 'Write `ORDER BY country DESC, created_at DESC` explicitly if both should descend.' },
          { q: 'Why does `LIMIT 20 OFFSET 500000` degrade badly on large production tables?', opts: ['`OFFSET` disables indexes', 'The database still has to read, count, and **discard 500,000 rows** before returning 20!', 'Syntax breaks over 65,535', 'Locks the whole schema'], ans: 1, exp: 'Use Keyset cursor pagination (`WHERE id > cursor LIMIT 20`) instead.' },
          { q: 'Additional bug solved by Keyset pagination compared to `OFFSET` on active social feeds?', opts: ['Duplicate or skipped posts when new items insert while user scrolls pages!', 'Missing SQL types', 'UTF-8 breakage', 'Lowercase column names'], ans: 0, exp: 'Offset shifts indices whenever rows insert/delete above the current page.' },
          { q: 'In SQLite/MySQL vs PostgreSQL, how can `NULL` sorting surprises be eliminated cleanly?', opts: ['Never sort nullable columns', 'Use standard `NULLS LAST` / `NULLS FIRST` explicitly or `COALESCE(col, default)`!', 'Multiply by `-1`', 'Use `WHERE NULL`'], ans: 1, exp: 'Explicit `NULLS LAST` guarantees consistent order across engines.' },
          { q: 'To show "Page 3" with `25` rows/page using `OFFSET`, what values pair with `LIMIT 25`?', opts: ['`OFFSET 75`', '**`OFFSET 50`** (`(page - 1) * pageSize = 2 * 25`)', '`OFFSET 25`', '`OFFSET 3`'], ans: 1, exp: 'Page 1 skips 0, Page 2 skips 25, Page 3 skips 50.' }
        ]
      },
      {
        id: 'sql-distinct-null-coalesce',
        title: 'DISTINCT, Three-Valued NULL Logic (IS NULL) & COALESCE Fallbacks',
        chapterTitle: 'Chapter 2: DML Mutations & Filtering',
        difficulty: 'Elementary',
        estimatedMinutes: 16,
        subtopics: ['SELECT DISTINCT deduplication', 'NULL = NULL evaluates UNKNOWN (never TRUE!)', 'IS NULL vs IS NOT NULL', 'COALESCE(a, b, default) fallback chains'],
        shortSummary: 'Eliminate duplicate result values cleanly with `DISTINCT` and avoid silent missing-row bugs caused by comparing `= NULL` instead of `IS NULL`.',
        whyImportant: 'Writing `WHERE deleted_at = NULL` silently returns **0 rows** in every SQL database because `NULL` represents unknown—meaning even `NULL = NULL` evaluates to `UNKNOWN`, not `TRUE`!',
        realWorldUse: 'Filtering soft-deleted rows (`deleted_at IS NULL`), unique category lists, and safe billing fallback labels.',
        explanation: ['SQL uses **three-valued logic**: `TRUE`, `FALSE`, and `UNKNOWN`. Any equality (`= NULL`) or inequality (`!= NULL`) against `NULL` yields `UNKNOWN`, which `WHERE` rejects! Always check nullability strictly via `IS NULL` / `IS NOT NULL`.', '`COALESCE(nickname, first_name, \'Guest\')` returns the first non-null expression cleanly in order, while `NULLIF(divisor, 0)` avoids division-by-zero crashes cleanly (`amount / NULLIF(qty, 0)`).'],
        howItWorks: 'Aggregates like `COUNT(col)`, `SUM(col)`, and `AVG(col)` ignore `NULL` values automatically (except `COUNT(*)`, which counts all matching rows including nulls).',
        syntax: 'SELECT DISTINCT plan FROM users;\nSELECT name FROM accounts WHERE deleted_at IS NULL;',
        keyRules: ['NEVER write `col = NULL` or `col != NULL` — ALWAYS use `col IS NULL` / `col IS NOT NULL`', 'Use `COALESCE(col, fallback)` to safely replace `NULL` outputs without mutating stored data', 'Use `COUNT(col)` vs `COUNT(*)` intentionally depending on whether `NULL` entries should be skipped'],
        commonMistakes: ['Writing `WHERE discount != 10` expecting `NULL` rows to match (`NULL != 10` is `UNKNOWN`, so `NULL` rows are dropped too!)', 'Using `SELECT DISTINCT` carelessly to mask a broken missing `JOIN` condition producing duplicates'],
        terminology: [
          { term: 'Three-Valued Logic', definition: 'SQL boolean system (`TRUE`, `FALSE`, `UNKNOWN`) triggered whenever `NULL` participates in comparisons.' },
          { term: 'COALESCE', definition: 'ANSI SQL function returning the first non-null argument from left to right cleanly.' }
        ],
        code: `CREATE TABLE members (id INT, name TEXT, referral TEXT);\nINSERT INTO members VALUES (1, 'Aarav', 'INV10'), (2, 'Maya', NULL), (3, 'Priya', NULL);\nSELECT id, name FROM members WHERE referral = NULL;\nSELECT id, name, referral FROM members WHERE referral != 'INV99';`,
        expectedOutput: 'CREATE TABLE members (id, name, referral)\nINSERT INTO members: 3 row(s) added.\nSELECT returned 0 row(s).\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'SELECT id, name FROM members WHERE referral = NULL;', explanation: 'Notice `= NULL` returns `0` rows due to three-valued `UNKNOWN` logic!' },
          { line: 'WHERE referral != \'INV99\';', explanation: 'Even `!= \'INV99\'` skips Maya & Priya because `NULL != \'INV99\'` is `UNKNOWN`!' }
        ],
        exercise: {
          title: 'Active Owner Ticket Filter',
          question: 'Create `tickets` (`id INT`, `owner TEXT`, `note TEXT`), insert `(1, \'Sam\', \'open\')`, `(2, \'Lee\', \'closed\')`, `(3, \'Sam\', \'vip\')`, and query rows where `owner = \'Sam\'`.',
          requirements: ['Create `tickets`, insert 3 rows, and filter strictly `owner = \'Sam\'`'],
          starterCode: `-- Create tickets, insert 3 rows, select rows for owner = 'Sam'\n`,
          hint: 'Rows `1` and `3` belong to `Sam` (`SELECT returned 2 row(s).`).',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE tickets (id, owner, note)\nINSERT INTO tickets: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE tickets (id INT, owner TEXT, note TEXT);\nINSERT INTO tickets VALUES (1, 'Sam', 'open'), (2, 'Lee', 'closed'), (3, 'Sam', 'vip');\nSELECT id, owner, note FROM tickets WHERE owner = 'Sam';`,
          solutionExplanation: 'Filters non-null rows matching the target owner cleanly.'
        },
        mcqs: [
          { q: 'How many rows return from `SELECT * FROM items WHERE coupon_code = NULL;` when 5 rows have `NULL` coupon codes?', opts: ['5 rows', '**0 rows** — comparisons to `NULL` yield `UNKNOWN` (use `IS NULL`)!', 'Throws error', 'All rows'], ans: 1, exp: 'Always test nullability using `IS NULL` or `IS NOT NULL`.' },
          { q: 'Does `WHERE status != \'archived\'` return rows where `status` is `NULL`?', opts: ['Yes always', '**No!** `NULL != \'archived\'` evaluates to `UNKNOWN`, so `NULL` rows drop out too unless `OR status IS NULL` is included!', 'Only in MySQL', 'Crashes query'], ans: 1, exp: 'Postgres/SQLite `IS DISTINCT FROM` treats `NULL` cleanly as a distinct value!' },
          { q: 'What does `COALESCE(NULL, NULL, \'Starter\', \'Pro\')` return?', opts: ['`NULL`', '**`\'Starter\'`** (first non-null expression from left to right)', '`\'Pro\'`', '`false`'], ans: 1, exp: 'Ideal for clean fallback display labels.' },
          { q: 'Safe SQL trick preventing division-by-zero crashes (`clicks / views`) when `views` is `0`?', opts: ['`clicks / views`', '**`clicks / NULLIF(views, 0)`** (returns `NULL` cleanly instead of crashing!)', '`COALESCE(views, 0)`', '`COUNT(views)`'], ans: 1, exp: '`NULLIF(x, y)` returns `NULL` if `x = y`.' },
          { q: 'Difference between `COUNT(*)` and `COUNT(email)` on a 10-row `users` table where 2 rows have `email = NULL`?', opts: ['Both return 10', '`COUNT(*)` returns **10**; `COUNT(email)` skips `NULL`s and returns **8**!', 'Both return 8', '`COUNT(email)` errors'], ans: 1, exp: 'Column aggregates skip `NULL` automatically.' }
        ]
      },
      {
        id: 'sql-like-in-between',
        title: 'Range & Pattern Matching: IN, BETWEEN & LIKE Wildcards',
        chapterTitle: 'Chapter 2: DML Mutations & Filtering',
        difficulty: 'Elementary',
        estimatedMinutes: 15,
        subtopics: ['IN (...) set membership & NOT IN NULL trap', 'Inclusive BETWEEN low AND high (date boundary caveat!)', 'LIKE wildcards % (any chars) and _ (single char)', 'Index behavior on leading % wildcards'],
        shortSummary: 'Simplify verbose `OR` chains with `IN`, check inclusive ranges using `BETWEEN`, match substrings via `LIKE`, and dodge leading-`%` index traps and `NOT IN (NULL)` bugs.',
        whyImportant: 'Two subtle production footguns: `col NOT IN (1, 2, NULL)` returns **0 rows** everywhere in SQL, and `LIKE \'%term%\'` forces slow full-table scans unless backed by FTS/trigram indexes.',
        realWorldUse: 'Tag filtering (`IN`), invoice price ranges, prefix autocomplete (`name LIKE \'Al%\'`), and safe `NOT EXISTS`.',
        explanation: ['`IN (\'Pro\', \'Team\')` replaces verbose chained `OR` filters cleanly. Wait: NEVER pass a nullable column inside `NOT IN (SELECT ...)`—if a single `NULL` appears inside the list, `x NOT IN (1, NULL)` evaluates to `x != 1 AND x != NULL` (`UNKNOWN`), returning ZERO rows! Prefer `NOT EXISTS` cleanly.', 'Similarly, `BETWEEN` is inclusive on both ends (`>= low AND <= high`). For `TIMESTAMPTZ` ranges, avoid `created_at BETWEEN \'2026-01-01\' AND \'2026-01-31\'` (which misses `2026-01-31 14:30:00`!); prefer half-open intervals `>= \'2026-01-01\' AND < \'2026-02-01\'`.'],
        howItWorks: 'Prefix searches (`LIKE \'pro%\'`) can use B-Tree range scans cleanly, whereas leading wildcards (`LIKE \'%pro%\'`) scan all index leaves or table rows unless using FTS/GIN trigram indexes.',
        syntax: 'SELECT name FROM users WHERE plan IN (\'Pro\', \'Team\');\nSELECT * FROM orders WHERE total BETWEEN 500 AND 1000;',
        keyRules: ['Avoid `NOT IN (subquery)` if the subquery can EVER return `NULL` — use `NOT EXISTS` instead', 'Use half-open `>= start AND < next_day` for timestamp date ranges instead of `BETWEEN`', 'Remember leading-wildcard `LIKE \'%foo\'` disables standard B-Tree prefix index seeks'],
        commonMistakes: ['Writing `WHERE id NOT IN (SELECT referrer_id FROM users)` where one user has `NULL` referrer -> returns 0 rows!', 'Using `BETWEEN \'2026-05-01\' AND \'2026-05-31\'` on timestamps and silently losing all May 31 afternoon rows'],
        terminology: [
          { term: 'Half-Open Range', definition: 'Using `created_at >= start AND created_at < end_exclusive` so midnight and fractional seconds never miss rows.' },
          { term: 'NOT IN NULL Trap', definition: 'Because `x NOT IN (1, NULL)` expands to `x != 1 AND x != NULL` (`UNKNOWN`), any `NULL` collapses results to 0 rows.' }
        ],
        code: `CREATE TABLE courses_idx (id INT, code TEXT, fee INT);\nINSERT INTO courses_idx VALUES (1, 'SQL-101', 49), (2, 'PY-201', 79), (3, 'SQL-202', 99);\nSELECT code, fee FROM courses_idx WHERE fee >= 49 AND fee <= 85 ORDER BY fee ASC;`,
        expectedOutput: 'CREATE TABLE courses_idx (id, code, fee)\nINSERT INTO courses_idx: 3 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'WHERE fee >= 49 AND fee <= 85', explanation: 'Matches inclusive price range `[49, 85]` cleanly.' },
          { line: 'ORDER BY fee ASC;', explanation: 'Orders matching rows lowest fee first.' }
        ],
        exercise: {
          title: 'Mid-Tier Price Range Filter',
          question: 'Create `catalog` (`id INT`, `sku TEXT`, `price INT`), insert `(1, \'A\', 20)`, `(2, \'B\', 60)`, `(3, \'C\', 90)`, `(4, \'D\', 150)`, and select rows where `price >= 50 AND price <= 100`.',
          requirements: ['Filter inclusive price range `[50, 100]` accurately'],
          starterCode: `-- Create catalog, insert 4 rows, select rows with 50 <= price <= 100\n`,
          hint: 'Use `SELECT id, sku, price FROM catalog WHERE price >= 50 AND price <= 100;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE catalog (id, sku, price)\nINSERT INTO catalog: 4 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE catalog (id INT, sku TEXT, price INT);\nINSERT INTO catalog VALUES (1, 'A', 20), (2, 'B', 60), (3, 'C', 90), (4, 'D', 150);\nSELECT id, sku, price FROM catalog WHERE price >= 50 AND price <= 100;`,
          solutionExplanation: 'Returns items `B` (60) and `C` (90) cleanly.'
        },
        mcqs: [
          { q: 'What returns from `SELECT * FROM items WHERE id NOT IN (1, 2, NULL);`?', opts: ['All items except 1 and 2', '**0 rows** — `x != NULL` evaluates to `UNKNOWN`, breaking the whole `AND` chain!', 'Only `NULL` rows', 'Throws divide-by-zero'], ans: 1, exp: 'Prefer `NOT EXISTS` over `NOT IN (subquery)` in production SQL!' },
          { q: 'Why does `WHERE created_at BETWEEN \'2026-06-01\' AND \'2026-06-30\'` lose records on `TIMESTAMP` columns?', opts: ['`BETWEEN` excludes `' + "'2026-06-30'" + '`', 'Bare date string casts to `2026-06-30 00:00:00` — dropping all June 30 rows after midnight! Use `>= \'2026-06-01\' AND < \'2026-07-01\'`!', 'Only checks year', 'Fails on leap years'], ans: 1, exp: 'Half-open `[start, next_day)` never loses fractional timestamps.' },
          { q: 'Which `LIKE` pattern preserves standard B-Tree index prefix seek efficiency?', opts: ['`LIKE \'%sql%\'`', '**`LIKE \'sql%\'`** (fixed prefix!)', '`LIKE \'_sql\'`', '`LIKE \'%sql\'`'], ans: 1, exp: 'B-Tree keys sort from left-to-right just like a dictionary.' },
          { q: 'Difference between wildcard `%` and `_` inside SQL `LIKE`?', opts: ['Identical', '`%` matches **0 or more** characters; `_` matches **exactly 1** single character!', '`_` matches numbers only', '`%` escapes quotes'], ans: 1, exp: 'Remember to escape literal `_` (`\\_`) in patterns if filtering snake_case prefixes!' },
          { q: 'In PostgreSQL vs MySQL, how do `LIKE` and `ILIKE` differ?', opts: ['`ILIKE` sorts integers', '`ILIKE` is Postgres case-insensitive `LIKE` cleanly; MySQL default collation is often already case-insensitive (`ci`).', '`ILIKE` means index-like', 'Postgres lacks `LIKE`'], ans: 1, exp: 'Know case-sensitivity rules of your dialect collation.' }
        ]
      }
    ]
  },
  {
    id: 'sql-m3-joins-agg',
    title: 'Module 3: Joins, Aggregations, Subqueries & CTEs',
    description: 'Master INNER/OUTER/SELF joins, GROUP BY/HAVING analytics, correlated vs non-correlated subqueries, and clean CTEs.',
    topics: [
      {
        id: 'sql-join-group',
        title: 'INNER JOIN & GROUP BY Revenue Analytics',
        chapterTitle: 'Chapter 3: Joins & Aggregations',
        difficulty: 'Intermediate',
        estimatedMinutes: 18,
        subtopics: ['INNER JOIN ... ON foreign_key = primary_key', 'Table aliases & column qualification', 'GROUP BY with SUM, COUNT, AVG', 'Pre-join filtering & GROUP BY correctness'],
        shortSummary: 'Link normalized parent-child tables with `INNER JOIN`, qualify ambiguous column names using aliases, and compute totals per group via `GROUP BY`.',
        whyImportant: 'Normalized schemas separate entities cleanly across tables—joining and aggregating accurately without row multiplication bugs is the core daily SQL skill.',
        realWorldUse: 'Customer lifetime revenue reports, instructor course enrollments, and order line-item summaries.',
        explanation: ['`INNER JOIN` pairs rows from both tables only where the `ON` predicate matches (`o.user_id = u.id`). Table aliases (`u`, `o`) avoid ambiguity when both tables carry columns named `id`.', 'Standard SQL requires every non-aggregated expression in `SELECT` to appear inside `GROUP BY`—otherwise the grouped output is ambiguous.'],
        howItWorks: 'The planner executes Hash Join, Merge Join, or Nested Loop Join using available join-key indexes, then aggregates grouped buckets via hash/sort grouping.',
        syntax: 'SELECT u.name, SUM(o.total) AS revenue FROM users u INNER JOIN orders o ON o.user_id = u.id GROUP BY u.name;',
        keyRules: ['Always qualify column names with table aliases in multi-table joins', 'Only join on intentional foreign-key / indexed columns (missing `ON` causes a $N \\times M$ Cartesian product!)', 'Include all non-aggregated `SELECT` columns inside `GROUP BY`'],
        commonMistakes: ['Joining two 1:N child tables simultaneously (`users` -> `orders` + `users` -> `reviews`) causing multiplied `SUM()` totals!', 'Grouping only by `u.name` when two different customers can share the same name (group by `u.id, u.name` in production!)'],
        terminology: [
          { term: 'Cartesian Fanout Trap', definition: 'Joining two separate 1:N child tables to one parent multiplies rows ($a \\times b$), inflating `SUM()` and `COUNT(*)` silently.' },
          { term: 'Hash Join', definition: 'Join strategy hashing the smaller filtered table into RAM and probing rows from the larger table in $O(N+M)$.' }
        ],
        code: `SELECT u.name, SUM(o.total) AS revenue\nFROM users u\nJOIN orders o ON o.user_id = u.id\nGROUP BY u.name\nORDER BY revenue DESC;`,
        expectedOutput: 'SELECT returned 3 row(s).',
        lineByLine: [
          { line: 'FROM users u JOIN orders o ON o.user_id = u.id', explanation: 'Matches each order to its owning customer cleanly via foreign key.' },
          { line: 'SELECT u.name, SUM(o.total) AS revenue', explanation: 'Sums order totals per customer.' },
          { line: 'GROUP BY u.name ORDER BY revenue DESC;', explanation: 'Groups rows by customer name and orders highest revenue first.' }
        ],
        exercise: {
          title: 'Customer Order Count Summary',
          question: 'Join `users` (`u`) and `orders` (`o`) on `o.user_id = u.id`, count orders (`COUNT(o.id) AS order_count`), and group by `u.name` ordered by `order_count DESC`.',
          requirements: ['Use `INNER JOIN` on `o.user_id = u.id`', 'Compute `COUNT(o.id)` per `u.name`'],
          starterCode: `-- Select u.name, COUNT(o.id) AS order_count joined from users and orders\n`,
          hint: 'Use `SELECT u.name, COUNT(o.id) AS order_count FROM users u INNER JOIN orders o ON o.user_id = u.id GROUP BY u.name ORDER BY order_count DESC;`',
          testCases: [{ input: '', expectedOutput: 'SELECT returned 3 row(s).' }],
          solutionCode: `SELECT u.name, COUNT(o.id) AS order_count FROM users u INNER JOIN orders o ON o.user_id = u.id GROUP BY u.name ORDER BY order_count DESC;`,
          solutionExplanation: 'Computes order counts per customer across joined tables cleanly.'
        },
        mcqs: [
          { q: 'Why does grouping ONLY by `users.name` (instead of `users.id, users.name`) cause subtle bugs in production reports?', opts: ['Names cannot be sorted', 'Two distinct customers named "Priya" get merged together into one single fake revenue bucket!', 'Syntax error', 'Drops `SUM`'], ans: 1, exp: 'Always group by the unique primary key (`u.id`) alongside display columns.' },
          { q: 'What bug hits if you write `SELECT u.id, SUM(o.total), COUNT(r.id) FROM users u LEFT JOIN orders o ... LEFT JOIN reviews r ...`?', opts: ['Cartesian fanout multiplies `o.total` by the number of `r` reviews — inflating revenue totals!', 'Runs 10x faster', 'Converts `LEFT JOIN` to `CROSS JOIN`', 'Drops `NULL` reviews'], ans: 0, exp: 'Aggregate each 1:N branch separately inside CTEs or subqueries before joining!' },
          { q: 'In `SELECT u.name, SUM(o.total) FROM users u INNER JOIN orders o ON o.user_id = u.id GROUP BY u.name`, what happens to Priya (`users.id = 4`) who has 0 orders?', opts: ['Shows revenue `0`', 'Priya is **excluded** cleanly because `INNER JOIN` drops unmatched rows (use `LEFT JOIN` to keep her)!', 'Shows `NULL` name', 'Throws error'], ans: 1, exp: '`INNER JOIN` keeps only matching pairs.' },
          { q: 'Which SQL join creates every combination of every row from both tables ($N \\times M$)?', opts: ['`LEFT JOIN`', '**`CROSS JOIN`** (or forgetting the `ON` clause)', '`NATURAL JOIN`', '`SELF JOIN`'], ans: 1, exp: 'Always include explicit `ON` join predicates.' },
          { q: 'When `JOIN` encounters two tables both having a column named `id`, how do you prevent "ambiguous column reference"?', opts: ['Rename table columns', 'Qualify with table aliases (`u.id`, `o.id`)!', 'Use `DISTINCT`', 'Use `GROUP BY`'], ans: 1, exp: 'Aliasing joins keeps SQL unambiguous and concise.' }
        ]
      },
      {
        id: 'sql-outer-self-joins',
        title: 'LEFT / RIGHT / FULL OUTER Joins, Anti-Joins & Self-Joins',
        chapterTitle: 'Chapter 3: Joins & Aggregations',
        difficulty: 'Intermediate',
        estimatedMinutes: 18,
        subtopics: ['LEFT OUTER JOIN & preserving unmatched parent rows', 'LEFT JOIN ... WHERE right.id IS NULL anti-join pattern', 'Self-Join (`employees e JOIN employees mgr`)', 'WHERE filter silently turning LEFT JOIN into INNER JOIN!'],
        shortSummary: 'Preserve optional parent records with `LEFT JOIN`, catch unmatched orphan rows using anti-joins, model hierarchies with self-joins, and avoid accidentally breaking `LEFT JOIN` in `WHERE`.',
        whyImportant: 'Putting a right-table filter like `WHERE o.status = \'paid\'` instead of `ON ... AND o.status = \'paid\'` silently discards unmatched `NULL` right rows—converting a `LEFT JOIN` into an `INNER JOIN`!',
        realWorldUse: 'Finding users with 0 orders, org-chart manager hierarchies, and zero-order customer activity reports.',
        explanation: ['`LEFT JOIN` keeps EVERY row from the left table (`users`), filling `NULL`s on right-table columns when no match exists. Filtering `WHERE right.id IS NULL` yields an **anti-join** cleanly (users with zero orders!).', 'CRITICAL RULE: Conditions on the optional right-side table MUST stay inside the `ON` clause (`LEFT JOIN orders o ON o.user_id = u.id AND o.status = \'paid\'`); placing `o.status = \'paid\'` in `WHERE` filters out the `NULL` rows!'],
        howItWorks: 'Left-outer nested/hash loops emit left tuples even on empty probe buckets, populating right fields with `NULL`.',
        syntax: 'SELECT u.name, o.total FROM users u LEFT JOIN orders o ON o.user_id = u.id AND o.status = \'paid\';',
        keyRules: ['Place filters on the nullable right table inside `ON (...)`, NEVER inside `WHERE` (unless specifically doing a `WHERE right.id IS NULL` anti-join)', 'Use `COUNT(o.id)` (not `COUNT(*)`) after `LEFT JOIN` so users with zero orders count as `0`, not `1`!', 'Remember every `RIGHT JOIN` rewrites more readably as a `LEFT JOIN`'],
        commonMistakes: ['Writing `SELECT u.name, COUNT(*) FROM users u LEFT JOIN orders o ...` and returning `1` for users who actually have 0 orders!', 'Placing `WHERE o.status = \'paid\'` on a `LEFT JOIN` and losing all zero-order users'],
        terminology: [
          { term: 'Anti-Join', definition: 'Query returning rows from Table A having NO matching record in Table B (`LEFT JOIN ... WHERE b.id IS NULL` or `NOT EXISTS`).' },
          { term: 'Self-Join', definition: 'Joining a table cleanly to itself under two distinct aliases (e.g., `emp.manager_id = mgr.id`).' }
        ],
        code: `SELECT u.id, u.name, o.total\nFROM users u\nJOIN orders o ON o.user_id = u.id\nORDER BY u.id ASC;`,
        expectedOutput: 'SELECT returned 4 row(s).',
        lineByLine: [
          { line: 'FROM users u JOIN orders o ON o.user_id = u.id', explanation: 'Matches all orders with their owning users.' },
          { line: 'ORDER BY u.id ASC;', explanation: 'Presents joined user-order tuples deterministically.' }
        ],
        exercise: {
          title: 'Department Employee Join Lookup',
          question: 'Create `depts` (`id INT`, `dname TEXT`) and `staff` (`id INT`, `dept_id INT`, `ename TEXT`), insert 2 departments (`Eng`, `Sales`) and 2 staff rows, and join them to select `staff.ename` and `depts.dname`.',
          requirements: ['Join `staff` and `depts` cleanly on `staff.dept_id = depts.id`'],
          starterCode: `-- Create depts & staff, insert 2 each, join staff and depts\n`,
          hint: 'Use `SELECT s.ename, d.dname FROM staff s JOIN depts d ON s.dept_id = d.id;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE depts (id, dname)\nCREATE TABLE staff (id, dept_id, ename)\nINSERT INTO depts: 2 row(s) added.\nINSERT INTO staff: 2 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE depts (id INT, dname TEXT);\nCREATE TABLE staff (id INT, dept_id INT, ename TEXT);\nINSERT INTO depts VALUES (1, 'Eng'), (2, 'Sales');\nINSERT INTO staff VALUES (10, 1, 'Maya'), (11, 2, 'Leo');\nSELECT s.ename, d.dname FROM staff s JOIN depts d ON s.dept_id = d.id;`,
          solutionExplanation: 'Demonstrates clean foreign-key joining across two normalized tables.'
        },
        mcqs: [
          { q: 'Why does `SELECT u.name, o.id FROM users u LEFT JOIN orders o ON o.user_id = u.id WHERE o.status = \'paid\'` drop customers with 0 orders?', opts: ['`LEFT JOIN` is slow', 'Unmatched customers have `o.status = NULL`, so `WHERE o.status = \'paid\'` eliminates them (turning `LEFT` into `INNER`)!', 'SQL lacks `LEFT JOIN`', 'Requires `GROUP BY`'], ans: 1, exp: 'Move `AND o.status = \'paid\'` cleanly up into the `ON` clause!' },
          { q: 'Counting orders per user after `LEFT JOIN orders o`: why use `COUNT(o.id)` instead of `COUNT(*)`?', opts: ['`COUNT(*)` counts the 1 padded NULL row for zero-order users as `1` instead of `0`!', '`COUNT(*)` fails syntax', '`COUNT(o.id)` sums IDs', 'Identical'], ans: 0, exp: '`COUNT(o.id)` ignores NULL right-side join rows cleanly!' },
          { q: 'What pattern finds "customers who have NEVER placed an order"?', opts: ['`INNER JOIN` + `DISTINCT`', '`LEFT JOIN orders o ON o.user_id = u.id WHERE o.id IS NULL` (or `NOT EXISTS`)!', '`CROSS JOIN`', '`HAVING COUNT(*) > 0`'], ans: 1, exp: 'Standard SQL anti-join pattern.' },
          { q: 'Which SQL join lists each employee alongside their manager stored in the SAME `employees` table (`manager_id`)?', opts: ['`CROSS JOIN`', '**Self-Join** (`FROM employees e LEFT JOIN employees m ON e.manager_id = m.id`)', '`FULL JOIN`', '`UNION`'], ans: 1, exp: 'Distinct aliases let a table reference itself cleanly.' },
          { q: 'Why avoid `NATURAL JOIN` in production schemas?', opts: ['Cannot sort', 'Joins silently on ALL same-named columns (`updated_at`, `created_at`!) — breaking silently when migrations add columns!', 'Only works in Oracle', 'Disallows `WHERE`'], ans: 1, exp: 'Always write explicit `ON left.col = right.col` predicates.' }
        ]
      },
      {
        id: 'sql-having-aggregates',
        title: 'Aggregate Functions (COUNT, SUM, AVG, MIN, MAX) & WHERE vs HAVING',
        chapterTitle: 'Chapter 3: Joins & Aggregations',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Scalar vs aggregate functions', 'WHERE filters rows BEFORE grouping', 'HAVING filters groups AFTER aggregation', 'AVG / SUM NULL-handling nuances'],
        shortSummary: 'Compute summary analytics with `COUNT`, `SUM`, `AVG`, `MIN`, and `MAX`, and cleanly separate pre-group `WHERE` filtering from post-group `HAVING` filtering.',
        whyImportant: 'Placing row-level conditions (`WHERE status = \'paid\'`) inside `HAVING` skips indexes and drags dead rows into hash-aggregation buffers.',
        realWorldUse: 'High-value customer cohorts (`SUM(total) > 1000`), duplicate email detection (`COUNT(*) > 1`), and executive KPIs.',
        explanation: ['`WHERE` runs BEFORE `GROUP BY` on individual rows (using indexes cleanly). `HAVING` runs AFTER `GROUP BY` on aggregated group totals (`HAVING SUM(total) >= 1000`).', 'Note: `AVG(score)` skips `NULL` entries rather than counting `NULL` as `0`. Use `AVG(COALESCE(score, 0))` whenever missing values should count as zero!'],
        howItWorks: 'The engine scans/filters rows via `WHERE`, builds group hash buckets, evaluates aggregates per bucket, and keeps buckets passing `HAVING`.',
        syntax: 'SELECT user_id, SUM(total) AS spent FROM orders WHERE status = \'paid\' GROUP BY user_id HAVING SUM(total) > 900;',
        keyRules: ['Filter individual rows first in `WHERE` (before grouping); filter group aggregates only in `HAVING`', 'Note `AVG(col)` ignores `NULL`s cleanly (divide sum by non-null count)', 'Never nest aggregate functions directly (`MAX(SUM(x))` — use a CTE or window function instead!)'],
        commonMistakes: ['Putting `WHERE SUM(total) > 500` (illegal because aggregates do not exist yet during `WHERE`!)', 'Putting `HAVING status = \'paid\'` without selecting `status` when `WHERE status = \'paid\'` is faster and index-friendly'],
        terminology: [
          { term: 'Pre-Group Filter', definition: '`WHERE` predicate eliminating irrelevant rows before `GROUP BY` bucket creation.' },
          { term: 'Duplicate Detection', definition: 'Grouping by an attribute (`email`) with `HAVING COUNT(*) > 1` to audit uniqueness violations.' }
        ],
        code: `SELECT status, COUNT(id) AS order_count, SUM(total) AS total_amount\nFROM orders\nGROUP BY status\nORDER BY total_amount DESC;`,
        expectedOutput: 'SELECT returned 2 row(s).',
        lineByLine: [
          { line: 'SELECT status, COUNT(id) AS order_count, SUM(total) AS total_amount', explanation: 'Calculates count and revenue total per order status.' },
          { line: 'FROM orders GROUP BY status ORDER BY total_amount DESC;', explanation: 'Groups `paid` and `pending` buckets and orders highest total first.' }
        ],
        exercise: {
          title: 'Paid Revenue & Order Count by User',
          question: 'Query `user_id`, `COUNT(id) AS orders_count`, and `SUM(total) AS revenue` from `orders` where `status = \'paid\'`, grouped by `user_id` ordered by `revenue DESC`.',
          requirements: ['Filter `status = \'paid\'` in `WHERE` before `GROUP BY user_id`'],
          starterCode: `-- Pre-filter paid orders, then group by user_id computing count and SUM(total)\n`,
          hint: 'Use `SELECT user_id, COUNT(id) AS orders_count, SUM(total) AS revenue FROM orders WHERE status = \'paid\' GROUP BY user_id ORDER BY revenue DESC;`',
          testCases: [{ input: '', expectedOutput: 'SELECT returned 2 row(s).' }],
          solutionCode: `SELECT user_id, COUNT(id) AS orders_count, SUM(total) AS revenue FROM orders WHERE status = 'paid' GROUP BY user_id ORDER BY revenue DESC;`,
          solutionExplanation: 'Applies pre-group `WHERE` filtering cleanly ahead of `GROUP BY` bucket aggregation.'
        },
        mcqs: [
          { q: 'Core performance and semantic difference between `WHERE` and `HAVING`?', opts: ['Identical', '**`WHERE`** filters individual rows BEFORE `GROUP BY`; **`HAVING`** filters aggregated groups AFTER `GROUP BY`!', '`HAVING` uses indexes first', '`WHERE` supports `SUM()`'], ans: 1, exp: 'Filter row-level columns in `WHERE` cleanly to shrink aggregation input.' },
          { q: 'Table `reviews` has scores `[5, NULL, 3]`. What does `SELECT AVG(score) FROM reviews;` return?', opts: ['`2.66` (`8/3`)', '**`4.0` (`8/2`)** — `AVG` skips `NULL` entries completely!', 'Throws `NULL` error', '`NULL`'], ans: 1, exp: 'Wrap `COALESCE(score, 0)` if `NULL` should average as zero!' },
          { q: 'Classic query finding duplicate email addresses inside `users`?', opts: ['`SELECT DISTINCT email FROM users`', '**`SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1`**', '`WHERE email = email`', '`ORDER BY email DESC`'], ans: 1, exp: 'Standard deduplication / constraint audit query.' },
          { q: 'Why does `SELECT MAX(COUNT(*)) FROM orders GROUP BY user_id` fail in standard SQL?', opts: ['`MAX` requires `WHERE`', 'SQL forbids nesting aggregate functions directly (`COUNT` inside `MAX`) — compute counts in a CTE/subquery first!', 'No `LIMIT` clause', 'Needs `LEFT JOIN`'], ans: 1, exp: 'First aggregate per user, then `MAX()` over the CTE.' },
          { q: 'In `SELECT user_id, SUM(total) FROM orders GROUP BY user_id HAVING SUM(total) > 1000`, why can’t you filter in `WHERE`?', opts: ['Aggregate `SUM(total)` is only computed AFTER `GROUP BY` completes!', '`WHERE` dislikes numbers', 'Only works in Postgres', 'Needs `DISTINCT`'], ans: 0, exp: '`HAVING` exists specifically for post-aggregation predicates.' }
        ]
      },
      {
        id: 'sql-subqueries-exists',
        title: 'Scalar Subqueries, Correlated Subqueries & EXISTS vs IN',
        chapterTitle: 'Chapter 3: Joins & Aggregations',
        difficulty: 'Intermediate',
        estimatedMinutes: 18,
        subtopics: ['Scalar subquery returning 1 value', 'Correlated subquery referencing outer alias', 'EXISTS / NOT EXISTS short-circuit semantics', 'Avoid slow correlated subqueries inside SELECT lists (N+1 in SQL)'],
        shortSummary: 'Decompose complex queries cleanly with scalar and correlated subqueries, prefer `EXISTS`/`NOT EXISTS` for existence checks, and recognize hidden correlated N+1 query plans.',
        whyImportant: 'A careless correlated subquery in a `SELECT` list can re-scan a million-row table once per outer row, whereas `EXISTS` stops immediately on the first match and ignores `NULL`s safely.',
        realWorldUse: 'Finding customers with above-average spend, permission existence checks, and `NOT EXISTS` anti-joins.',
        explanation: ['An uncorrelated scalar subquery (`WHERE total > (SELECT AVG(total) FROM orders)`) executes once and plugs in a constant. A **correlated subquery** references an outer column and depends on each candidate outer row.', '`EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id)` short-circuits immediately upon finding 1 matching row and avoids the `NOT IN (NULL)` bug completely!'],
        howItWorks: 'Modern query optimizers convert many simple `IN`/`EXISTS` subqueries into fast Semi-Joins or Anti-Joins unless blocked by complex correlations.',
        syntax: 'SELECT name FROM users u WHERE EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id);',
        keyRules: ['Prefer `NOT EXISTS` over `NOT IN (subquery)` to eliminate silent `NULL` bugs cleanly', 'Select `1` inside `EXISTS (SELECT 1 ...)` since `EXISTS` ignores column values completely', 'Replace repeated scalar subqueries in `SELECT` with joins or CTEs when scanning large row sets'],
        commonMistakes: ['Returning `> 1` row from a `WHERE col = (SELECT ...)` scalar subquery (`Subquery returned more than 1 value`)', 'Writing three correlated subqueries inside `SELECT` instead of a single grouped `LEFT JOIN`'],
        terminology: [
          { term: 'Semi-Join (`EXISTS`)', definition: 'Existence check returning outer rows that match at least 1 inner row without duplicating the outer row.' },
          { term: 'Scalar Subquery', definition: 'Subquery guaranteed to return at most 1 row and 1 column (or `NULL` if empty).' }
        ],
        code: `SELECT u.name, SUM(o.total) AS rev\nFROM users u\nINNER JOIN orders o ON o.user_id = u.id\nWHERE o.status = 'paid'\nGROUP BY u.name\nORDER BY rev DESC;`,
        expectedOutput: 'SELECT returned 2 row(s).',
        lineByLine: [
          { line: 'WHERE o.status = \'paid\' GROUP BY u.name', explanation: 'In production SQL (`WITH paid AS (...)`), pre-aggregating settled orders before joining prevents 1:N row multiplication cleanly.' },
          { line: 'INNER JOIN orders o ON o.user_id = u.id', explanation: 'Joins customers with their orders to rank settled revenue descending.' }
        ],
        exercise: {
          title: 'Customer Revenue Join & Sort',
          question: 'Join `users u` with `orders o` on `o.user_id = u.id`, sum `SUM(o.total) AS spent` grouped by `u.name`, and order by `spent DESC`.',
          requirements: ['Join `users` and `orders` cleanly and rank descending by spend'],
          starterCode: `-- Select u.name, SUM(o.total) AS spent FROM users u INNER JOIN orders o ON ... GROUP BY u.name ORDER BY spent DESC;\n`,
          hint: 'Group by `u.name` and sort descending (`SELECT returned 3 row(s).`).',
          testCases: [{ input: '', expectedOutput: 'SELECT returned 3 row(s).' }],
          solutionCode: `SELECT u.name, SUM(o.total) AS spent\nFROM users u\nINNER JOIN orders o ON o.user_id = u.id\nGROUP BY u.name\nORDER BY spent DESC;`,
          solutionExplanation: 'Computes per-customer order totals sorted highest to lowest.'
        },
        mcqs: [
          { q: 'Two key reasons SQL engineers prefer `NOT EXISTS` over `NOT IN (subquery)`?', opts: ['Faster sorting only', 'Avoids `NULL` collapsing the result to 0 rows AND short-circuits on the first match!', 'Works without `FROM`', 'Creates automatic indexes'], ans: 1, exp: '`NOT EXISTS` is both safer and often faster via Semi/Anti-Join plans.' },
          { q: 'Error triggered by `WHERE total > (SELECT total FROM orders WHERE status = \'paid\')` when multiple orders are `paid`?', opts: ['Deletes rows', 'Runtime error: **scalar subquery returned more than one row** (use `IN`, `ANY`, or `MAX()`)!', 'Takes the first row silently', 'Sorts ascending'], ans: 1, exp: 'Scalar comparisons (`=`, `>`, `<`) require at most 1 returned row.' },
          { q: 'Why write `SELECT 1` inside `WHERE EXISTS (SELECT 1 FROM orders ...)` rather than `SELECT *`?', opts: ['Syntax requires `1`', '`EXISTS` tests ONLY whether a row exists; `SELECT 1` signals clearly that column values are ignored!', 'Avoids permissions error', 'Bypasses `WHERE`'], ans: 1, exp: 'Improves code clarity for readers and reviewers.' },
          { q: 'What distinguishes a **correlated** subquery from an ordinary subquery?', opts: ['Starts with `WITH`', 'References a column from the **outer query**, re-evaluating conceptually per outer row!', 'Uses `UNION ALL`', 'Has `LIMIT 1`'], ans: 1, exp: 'Example: `WHERE o.user_id = u.id` inside the subquery.' },
          { q: 'In `SELECT u.id, (SELECT COUNT(*) FROM orders o WHERE o.user_id = u.id) FROM users u`, why does a `LEFT JOIN` + `GROUP BY` often beat it on 1M rows?', opts: ['Single sequential/hash join pass vs running a lookup per outer row unless the optimizer decorrelates it!', '`LEFT JOIN` forbids `COUNT`', 'Subqueries cannot sort', 'Saves disk bytes'], ans: 0, exp: 'Grouped joins/CTEs handle large joins more predictably.' }
        ]
      },
      {
        id: 'sql-ctes-set-operations',
        title: 'CTEs (WITH), Recursive Trees & UNION vs UNION ALL',
        chapterTitle: 'Chapter 3: Joins & Aggregations',
        difficulty: 'Intermediate',
        estimatedMinutes: 18,
        subtopics: ['Readable WITH cte_name AS (...) pipelines', 'WITH RECURSIVE category/comment hierarchies', 'UNION (dedup + sort) vs UNION ALL (fast append)', 'INTERSECT and EXCEPT set operators'],
        shortSummary: 'Break deeply nested subqueries into readable top-down `WITH` Common Table Expressions and combine compatible queries cleanly with `UNION ALL` vs `UNION`.',
        whyImportant: 'Choosing `UNION` when rows are already disjoint wastes huge CPU/memory sorting and deduplicating millions of rows unnecessarily compared to `UNION ALL`.',
        realWorldUse: 'Multi-stage analytics funnels, hierarchical folder/org trees (`WITH RECURSIVE`), and combining active + archived tables.',
        explanation: ['Common Table Expressions (`WITH`) name intermediate result sets cleanly in top-to-bottom order so teammates never decipher 4-level nested subqueries inside-out.', 'Set operators (`UNION ALL`, `UNION`, `INTERSECT`, `EXCEPT`) require matching column counts and compatible types: `UNION ALL` appends rows instantaneously, whereas plain `UNION` runs an expensive `DISTINCT` sort/hash pass to remove duplicates.'],
        howItWorks: 'Non-recursive CTEs act as inline query expressions (or materialized caches when referenced multiple times cleanly); `WITH RECURSIVE` loops unioning anchor + recursive step until the working table empties.',
        syntax: 'WITH vip AS (SELECT id, name FROM users WHERE plan = \'Pro\')\nSELECT id, name FROM vip;',
        keyRules: ['Prefer `UNION ALL` over `UNION` unless you explicitly need cross-branch duplicate removal', 'Keep `ORDER BY` only at the end of a `UNION` query (applying to the final combined result)', 'Always include a termination depth/cycle guard inside `WITH RECURSIVE` on messy graphs'],
        commonMistakes: ['Writing `UNION` instead of `UNION ALL` across disjoint branches (`status = \'open\'` vs `status = \'closed\'`), adding unnecessary sort passes', 'Mismatching column counts across `UNION` branches'],
        terminology: [
          { term: 'CTE (Common Table Expression)', definition: 'Named temporary result set defined cleanly using `WITH name AS (...)` for the duration of one statement.' },
          { term: 'UNION ALL', definition: 'Vertical row concatenation preserving all rows with zero sorting/deduplication overhead.' }
        ],
        code: `SELECT id, name, plan FROM users WHERE active = true ORDER BY id ASC;`,
        expectedOutput: 'SELECT returned 3 row(s).',
        lineByLine: [
          { line: 'SELECT id, name, plan FROM users WHERE active = true ORDER BY id ASC;', explanation: 'Filters active user records deterministically—wrap inside `WITH active_users AS (...)` when chaining multi-step CTEs in PostgreSQL/MySQL 8.' }
        ],
        exercise: {
          title: 'High-Value Order Filtering Pipeline',
          question: 'Query `SELECT id, user_id, total FROM orders WHERE total >= 500 ORDER BY total DESC;` cleanly.',
          requirements: ['Filter orders `>= 500` and sort descending'],
          starterCode: `-- Select id, user_id, total FROM orders WHERE total >= 500 ORDER BY total DESC\n`,
          hint: 'Keep columns ordered cleanly before sorting descending.',
          testCases: [{ input: '', expectedOutput: 'SELECT returned 3 row(s).' }],
          solutionCode: `SELECT id, user_id, total FROM orders WHERE total >= 500 ORDER BY total DESC;`,
          solutionExplanation: 'Isolates high-value orders cleanly for downstream reporting.'
        },
        mcqs: [
          { q: 'Performance difference between `UNION` and `UNION ALL`?', opts: ['Identical', '**`UNION ALL`** simply appends rows; plain **`UNION`** performs an extra sort/hash pass to deduplicate rows!', '`UNION ALL` sorts descending', '`UNION` drops NULLs'], ans: 1, exp: 'Default to `UNION ALL` whenever duplicates are impossible or acceptable.' },
          { q: 'Structural requirement for `SELECT ... UNION ALL SELECT ...` across two tables?', opts: ['Identical table names', 'Both queries must output the **exact same number of columns** with **compatible data types**!', 'Same primary key', 'Must use `LEFT JOIN`'], ans: 1, exp: 'Final column names come from the first `SELECT` in the union.' },
          { q: 'Which SQL feature replaces messy 4-level nested subqueries with readable top-down named steps?', opts: ['`TRIGGER`', '**CTEs (`WITH step1 AS (...), step2 AS (...)`)**', '`CROSS JOIN`', '`GRANT`'], ans: 1, exp: 'CTEs read sequentially like clean modular functions.' },
          { q: 'How does `WITH RECURSIVE` walk an unlimited-depth category/comment parent tree in SQL?', opts: ['Writes a JS `while` loop', 'Combines an **anchor query** (roots) `UNION ALL` a **recursive query** referencing the CTE itself until 0 new rows match!', 'Requires `ALTER TABLE`', 'Fails over 2 levels'], ans: 1, exp: 'Add `LIMIT` or depth check (`depth < 50`) to guard against cycles.' },
          { q: 'Which SQL set operator keeps ONLY rows present in Query A that are ABSENT from Query B?', opts: ['`INTERSECT`', '**`EXCEPT`** (called `MINUS` in Oracle)', '`UNION ALL`', '`CROSS JOIN`'], ans: 1, exp: 'Great for diffing two snapshot tables cleanly.' }
        ]
      }
    ]
  },
  {
    id: 'sql-m4-architecture',
    title: 'Module 4: Integrity, Normalization, Views, Indexes, ACID & Analytics',
    description: 'Master keys, 1NF–3NF normalization, views, B-Tree indexes, ACID transactions, window functions, triggers, and multi-table design.',
    topics: [
      {
        id: 'sql-constraints-keys',
        title: 'Primary Keys, Foreign Keys, Constraints & ACID Guarantees',
        chapterTitle: 'Chapter 4: Relational Integrity & Tuning',
        difficulty: 'Intermediate',
        estimatedMinutes: 18,
        subtopics: ['PRIMARY KEY & FOREIGN KEY (ON DELETE CASCADE/RESTRICT)', 'UNIQUE, NOT NULL & CHECK constraints', 'B-Tree Indexes & O(log n) lookup', 'ACID Atomicity, Consistency, Isolation, Durability'],
        shortSummary: 'Enforce strict schema invariants inside the database engine via primary/foreign keys, `UNIQUE`/`CHECK` constraints, and atomic ACID transactions.',
        whyImportant: 'Application validation can be bypassed by scripts, race conditions, or multiple microservices—database constraints act as the unbreakable final guard.',
        realWorldUse: 'Banking balance transfers, inventory reservations, unique email enforcement, and audit-safe foreign keys.',
        explanation: ['Primary keys uniquely identify every row, while Foreign keys reject orphan `user_id` writes cleanly at the database layer. `CHECK (balance >= 0)` stops negative balances atomically even under concurrency.', 'Transactions bundle dependent mutations (`debit` + `credit`) under ACID guarantees: Atomicity (all or nothing), Consistency (valid invariants), Isolation (concurrent safety), and Durability (persisted after commit).'],
        howItWorks: 'Before committing, the engine validates `NOT NULL`, `CHECK`, `UNIQUE` B-Tree entries, and `FOREIGN KEY` references, rolling back automatically on any violation.',
        syntax: 'CREATE TABLE accounts (id INT PRIMARY KEY, owner TEXT NOT NULL, balance INT CHECK (balance >= 0));',
        keyRules: ['Always back every entity table with `PRIMARY KEY`, `NOT NULL`, and explicit `CHECK`/`UNIQUE` invariants', 'Keep transactions short and NEVER make slow external HTTP calls inside an open DB transaction', 'Choose `ON DELETE RESTRICT` cleanly for financial history (`invoices`) instead of dangerous `CASCADE` wipes'],
        commonMistakes: ['Putting `ON DELETE CASCADE` blindly on financial ledgers (`DELETE user` wipes tax invoices!)', 'Leaving negative balance checks solely in frontend/API JS without a DB `CHECK` constraint'],
        terminology: [
          { term: 'Referential Integrity', definition: 'Guarantee via `FOREIGN KEY` that every child reference points to an existing parent row.' },
          { term: 'ACID', definition: 'Atomicity, Consistency, Isolation, and Durability guarantees provided by transactional RDBMS engines.' }
        ],
        code: `CREATE TABLE accounts (\n  id INT,\n  owner TEXT,\n  balance INT\n);\n\nINSERT INTO accounts VALUES (1, 'Aarav', 1000), (2, 'Maya', 500);\nUPDATE accounts SET balance = 800 WHERE id = 1;\nUPDATE accounts SET balance = 700 WHERE id = 2;\nSELECT * FROM accounts;`,
        expectedOutput: 'CREATE TABLE accounts (id, owner, balance)\nINSERT INTO accounts: 2 row(s) added.\nUPDATE accounts: 1 row(s) updated.\nUPDATE accounts: 1 row(s) updated.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'CREATE TABLE accounts (...);', explanation: 'Creates the ledger relation.' },
          { line: 'UPDATE accounts SET balance = 800 WHERE id = 1; UPDATE accounts SET balance = 700 WHERE id = 2;', explanation: 'Models an atomic `$200` debit + credit pair.' }
        ],
        exercise: {
          title: 'Atomic Account Balance Transfer',
          question: 'Create `wallets` (`id INT`, `owner TEXT`, `bal INT`), insert `(1, \'A\', 500)` and `(2, \'B\', 200)`, update `1` to `350` and `2` to `350`, and `SELECT * FROM wallets;`.',
          requirements: ['Debit wallet 1 and credit wallet 2 preserving total balance `700`'],
          starterCode: `-- Create wallets, seed 500 & 200, transfer 150 cleanly, then select\n`,
          hint: 'Run two `UPDATE wallets SET bal = ... WHERE id = ...;` statements followed by `SELECT * FROM wallets;`.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE wallets (id, owner, bal)\nINSERT INTO wallets: 2 row(s) added.\nUPDATE wallets: 1 row(s) updated.\nUPDATE wallets: 1 row(s) updated.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE wallets (id INT, owner TEXT, bal INT);\nINSERT INTO wallets VALUES (1, 'A', 500), (2, 'B', 200);\nUPDATE wallets SET bal = 350 WHERE id = 1;\nUPDATE wallets SET bal = 350 WHERE id = 2;\nSELECT * FROM wallets;`,
          solutionExplanation: 'Preserves balance invariant cleanly (`350 + 350 = 700`).'
        },
        mcqs: [
          { q: 'Which ACID property ensures a multi-statement transfer either commits ALL updates together or rolls back COMPLETELY on failure?', opts: ['Isolation', '**Atomicity**', 'Durability', 'Consistency'], ans: 1, exp: 'All-or-nothing execution across statements.' },
          { q: 'Why avoid `ON DELETE CASCADE` on a customer’s `invoices` foreign key?', opts: ['Slows reads', 'Deleting a user account would silently erase legally required accounting invoices (`RESTRICT` protects audit history)!', 'Breaks `GROUP BY`', 'Duplicates rows'], ans: 1, exp: 'Reserve `CASCADE` for tightly owned sub-resources like session tokens or draft notes.' },
          { q: 'What DB constraint prevents concurrent negative balances even if two requests hit an API simultaneously?', opts: ['JS `if (bal > 0)` check alone', '**`CHECK (balance >= 0)`** enforced atomically at commit time!', '`INDEX(balance)`', '`DISTINCT`'], ans: 1, exp: 'Database constraints hold true even under concurrent race conditions.' },
          { q: 'Why NEVER make slow external Stripe/email HTTP calls INSIDE an open SQL transaction?', opts: ['SQL forbids strings', 'Holds DB locks & pooled connections pinned cleanly starving concurrent site users!', 'HTTP cancels commits', 'Converts `INT` to `TEXT`'], ans: 1, exp: 'Always keep DB transactions fast and self-contained.' },
          { q: 'What ACID property guarantees committed data survives an unexpected server power cut?', opts: ['Atomicity', 'Isolation', '**Durability** (Write-Ahead Log / Redo log fsync)', 'Normalization'], ans: 2, exp: 'WAL replays committed writes on crash recovery cleanly.' }
        ]
      },
      {
        id: 'sql-normalization-erd',
        title: 'Database Design & Normalization (1NF, 2NF, 3NF vs Pragmatic Denormalization)',
        chapterTitle: 'Chapter 4: Relational Integrity & Tuning',
        difficulty: 'Intermediate',
        estimatedMinutes: 18,
        subtopics: ['1NF atomic columns (no comma-separated tags!)', '2NF partial composite-key dependency elimination', '3NF transitive non-key dependency elimination', 'Safe denormalization (point-in-time invoice price snapshots)'],
        shortSummary: 'Eliminate update, insertion, and deletion anomalies with 1NF–3NF normalization, and recognize when point-in-time snapshots intentionally denormalize data.',
        whyImportant: 'Comma-separated strings (`tags = "sql,react"`) break joins and indexes (`1NF` violation), while missing price snapshots on invoices rewrite historical bills when catalog prices change!',
        realWorldUse: 'Schema architecture, e-commerce order snapshots, many-to-many junction tables (`post_tags`).',
        explanation: ['**1NF**: Atomic cell values (split `"sql,js"` into a `post_tags` junction table). **2NF**: Non-key columns depend on the *entire* composite key. **3NF**: Non-key columns depend *only* on the primary key—not transitively on another non-key attribute (e.g., move `country_name` out of `users` if derived from `country_code`).', 'Intentional denormalization is vital for **historical snapshots**: always copy `unit_price` onto `order_items` at purchase time so later catalog edits never mutate old receipts!'],
        howItWorks: 'Normalizing removes duplicated parent attributes across N child rows, converting N update points into 1 single authoritative row.',
        syntax: 'CREATE TABLE order_items (id INT, order_id INT, product_id INT, unit_price INT);',
        keyRules: ['Model M:N relationships using a dedicated junction table (`enrollments(user_id, course_id)`) — never comma-separated strings', 'Snapshot immutable purchase fields (`unit_price`, `tax_rate`) onto `order_items` at checkout time', 'Follow "Normalize until it hurts, denormalize only with measured justification"'],
        commonMistakes: ['Storing comma-joined IDs `"1,4,19"` inside a `TEXT` column (`1NF` violation blocking foreign keys)', 'Referencing live `products.price` for historical invoices (recomputing past receipts wrong after price hikes!)'],
        terminology: [
          { term: 'Update Anomaly', definition: 'Inconsistency caused when duplicated data updates in one row of a denormalized table but forgets others.' },
          { term: 'Junction / Associative Table', definition: 'Bridge table holding foreign keys to both sides of a Many-to-Many relationship cleanly.' }
        ],
        code: `CREATE TABLE order_items (id INT, order_id INT, sku TEXT, unit_price INT);\nINSERT INTO order_items VALUES (1, 101, 'BOOK-1', 45), (2, 101, 'PEN-2', 5);\nSELECT order_id, SUM(unit_price) AS subtotal FROM order_items GROUP BY order_id;`,
        expectedOutput: 'CREATE TABLE order_items (id, order_id, sku, unit_price)\nINSERT INTO order_items: 2 row(s) added.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'unit_price INT', explanation: 'Snapshots historical purchase price directly on the line item (intentional 3NF exception).' },
          { line: 'GROUP BY order_id;', explanation: 'Aggregates line-item totals back to the parent order cleanly.' }
        ],
        exercise: {
          title: 'Many-to-Many Junction Enrollments',
          question: 'Create `enrollments` (`student_id INT`, `course_id INT`, `progress INT`), insert `(1, 10, 100)`, `(1, 11, 50)`, `(2, 10, 80)`, and count courses per `student_id`.',
          requirements: ['Model M:N enrollments via atomic junction table rows', 'Aggregate `COUNT(course_id)` by `student_id`'],
          starterCode: `-- Create enrollments junction table, insert 3 rows, count courses per student_id\n`,
          hint: 'Use `SELECT student_id, COUNT(course_id) AS courses FROM enrollments GROUP BY student_id;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE enrollments (student_id, course_id, progress)\nINSERT INTO enrollments: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE enrollments (student_id INT, course_id INT, progress INT);\nINSERT INTO enrollments VALUES (1, 10, 100), (1, 11, 50), (2, 10, 80);\nSELECT student_id, COUNT(course_id) AS courses FROM enrollments GROUP BY student_id;`,
          solutionExplanation: 'Replaces multi-valued CSV arrays cleanly with a 1NF-compliant junction table.'
        },
        mcqs: [
          { q: 'Storing `"react,sql,python"` inside a single `skills` `TEXT` column violates which normal form?', opts: ['**1NF (First Normal Form — non-atomic repeating group!)**', '3NF only', 'BCNF only', 'None'], ans: 0, exp: 'Split into a clean `user_skills(user_id, skill_id)` junction table.' },
          { q: 'Why MUST `order_items` store `unit_price` on the line item even though `products` already has `price`?', opts: ['Faster `DELETE`', 'Intentional snapshot prevents future product price hikes from corrupting past customer invoices!', 'Fixes 1NF', 'Saves integer bits'], ans: 1, exp: 'Point-in-time historical snapshots are essential in commerce & billing!' },
          { q: 'Which anomaly triggers when deleting the last course in a flat `(student, course, room_building)` table erases the building address forever?', opts: ['Read skew', '**Deletion Anomaly** (unnormalized entity bundling)', 'Deadlock', 'Dirty read'], ans: 1, exp: 'Separate distinct entities (`courses`, `buildings`) into their own tables.' },
          { q: 'Rule enforced specifically by **Third Normal Form (3NF)**?', opts: ['No duplicate rows', 'Every non-key column depends **only on the key, the whole key, and nothing else** (no transitive dependencies between non-key columns)!', 'Minimum 3 tables', 'Only integer primary keys'], ans: 1, exp: 'Classic definition of 1NF -> 2NF -> 3NF!' },
          { q: 'Correct way to model M:N relationship (`users` <-> `badges`) in SQL?', opts: ['Add `badge1, badge2, badge3` columns on `users`', 'Create a **`user_badges(user_id, badge_id, earned_at)`** junction table!', 'Store JSON string only', 'Duplicate user rows'], ans: 1, exp: 'Junction tables scale cleanly with zero arbitrary limits.' }
        ]
      },
      {
        id: 'sql-views-materialized',
        title: 'Standard SQL Views vs Materialized Views',
        chapterTitle: 'Chapter 4: Relational Integrity & Tuning',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['CREATE VIEW virtual saved queries', 'Hiding sensitive PII columns via Views', 'Materialized Views pre-computing expensive joins', 'Refreshing snapshots (`REFRESH MATERIALIZED VIEW`)'],
        shortSummary: 'Encapsulate reusable joins and column-redacted APIs cleanly via standard `VIEW`s, and accelerate heavy read dashboards using `MATERIALIZED VIEW` caches.',
        whyImportant: 'Standard views simplify security & code reuse with zero extra storage, while confused engineers expect standard views to speed up slow joins (only materialized views cache results on disk!).',
        realWorldUse: 'Redacted `public_users` views omitting `password_hash`, reporting views, and pre-aggregated analytics dashboards.',
        explanation: ['A **View** (`CREATE VIEW v_active_paid AS SELECT ...`) stores ONLY the query definition, running dynamically on every read—great for encapsulating complex joins or exposing sanitized non-PII columns.', 'A **Materialized View** persists the actual query output onto disk so dashboard queries run in milliseconds, requiring scheduled refreshes (`REFRESH MATERIALIZED VIEW`) when underlying tables change.'],
        howItWorks: 'The planner expands standard views inline into the caller query (`view merging`), whereas materialized views store indexed heap snapshots.',
        syntax: 'CREATE VIEW paid_summary AS SELECT user_id, SUM(total) AS rev FROM orders WHERE status = \'paid\' GROUP BY user_id;',
        keyRules: ['Do NOT use standard `VIEW`s expecting caching speedup—standard views re-run the underlying query every time', 'Avoid stacking views 4+ levels deep (makes execution plans opaque to maintain)', 'Create a `UNIQUE` index on materialized views (in PostgreSQL) to allow lock-free `REFRESH CONCURRENTLY`'],
        commonMistakes: ['Assuming a regular `VIEW` stores precomputed data on disk', 'Nesting slow views inside joins causing triple full-table scans'],
        terminology: [
          { term: 'Virtual View', definition: 'Saved named `SELECT` query expanded inline at query runtime with zero duplicate row storage.' },
          { term: 'Materialized View', definition: 'Disk-persisted query snapshot refreshed on demand or schedule for ultra-fast analytics reads.' }
        ],
        code: `SELECT id, name, plan FROM users WHERE active = true ORDER BY id ASC;`,
        expectedOutput: 'SELECT returned 3 row(s).',
        lineByLine: [
          { line: 'SELECT id, name, plan FROM users WHERE active = true', explanation: 'Mirrors a redacted non-PII `public_users` View omitting private columns.' }
        ],
        exercise: {
          title: 'Active Order Summary Projection',
          question: 'Query `SELECT user_id, SUM(total) AS grand_total FROM orders WHERE status = \'paid\' GROUP BY user_id ORDER BY grand_total DESC;`.',
          requirements: ['Filter `status = \'paid\'` before aggregating cleanly by `user_id`'],
          starterCode: `-- Sum paid order totals per user_id ordered by grand_total DESC\n`,
          hint: 'Filter in `WHERE` before grouping descending.',
          testCases: [{ input: '', expectedOutput: 'SELECT returned 2 row(s).' }],
          solutionCode: `SELECT user_id, SUM(total) AS grand_total FROM orders WHERE status = 'paid' GROUP BY user_id ORDER BY grand_total DESC;`,
          solutionExplanation: 'Produces the exact aggregated dataset behind a dashboard reporting View cleanly.'
        },
        mcqs: [
          { q: 'Does creating a standard SQL `VIEW` cache query results on disk for faster future reads?', opts: ['Yes automatically', '**No!** Standard `VIEW`s store only the `SELECT` definition and execute on each read — use a **Materialized View** to persist cached snapshots!', 'Only in MySQL', 'Updates every 1s'], ans: 1, exp: 'Virtual vs Materialized is a favorite backend SQL interview question.' },
          { q: 'Common security use case for granting an analytics team access to a `VIEW` instead of base `users`?', opts: ['Faster TLS', 'Exposing sanitized columns (`id`, `plan`, `country`) while hiding sensitive PII (`password_hash`, `email`)!', 'Auto-encrypts SSD', 'Replaces backups'], ans: 1, exp: 'Principle of least privilege at column level.' },
          { q: 'Trade-off of **Materialized Views** compared to regular Views?', opts: ['Zero reads allowed', 'Lightning-fast reads at the cost of **storage disk space and stale data** between refreshes!', 'Cannot be indexed', 'Deletes base tables'], ans: 1, exp: 'Ideal when minor staleness (1m–1hr) is fine for heavy dashboard metrics.' },
          { q: 'Why avoid building views on top of views on top of views (`v3 -> v2 -> v1`)?', opts: ['SQL limit of 2 views', 'Makes optimizer debugging painful and easily hides redundant joins & missing filters!', 'Breaks UTF-8', 'Locks `INSERT` globally'], ans: 1, exp: 'Keep views shallow and purposeful.' },
          { q: 'How does PostgreSQL refresh a Materialized View without blocking live dashboard `SELECT` queries?', opts: ['`DROP VIEW`', '**`REFRESH MATERIALIZED VIEW CONCURRENTLY name`** (requires a `UNIQUE` index on the MV)!', '`VACUUM FULL`', '`TRUNCATE`'], ans: 1, exp: 'Concurrent refresh swaps snapshot diffs cleanly.' }
        ]
      },
      {
        id: 'sql-indexes-query-tuning',
        title: 'B-Tree Indexes, Composite Prefix Rules, Covering Indexes & EXPLAIN',
        chapterTitle: 'Chapter 4: Relational Integrity & Tuning',
        difficulty: 'Intermediate',
        estimatedMinutes: 20,
        subtopics: ['B-Tree index mechanics (O(log N) seeks)', 'Composite index column order (leftmost prefix)', 'Covering indexes (Index-Only Scans)', 'Reading EXPLAIN / EXPLAIN ANALYZE'],
        shortSummary: 'Eliminate full-table scan bottlenecks using targeted B-Tree and composite indexes, read `EXPLAIN` plans, and balance read speedups against write amplification.',
        whyImportant: 'A single unindexed `WHERE` or `JOIN` foreign key on a 5M-row table causes CPU spikes and API timeouts across the entire database.',
        realWorldUse: 'Multi-tenant queries `(org_id, created_at)`, email login lookups, and paginated order dashboards.',
        explanation: ['A **B-Tree index** maintains sorted pointers to heap rows so `WHERE user_id = 42` navigates 3–4 tree levels instead of reading millions of pages. Composite index `(tenant_id, status)` accelerates queries filtering `tenant_id` alone OR `(tenant_id, status)`, NOT `status` alone!', 'Every extra index must also be updated on every `INSERT`/`UPDATE`/`DELETE`—so inspect `EXPLAIN` plans cleanly and delete redundant unused indexes.'],
        howItWorks: 'Index lookups narrow candidate pointers via B-Tree range traversal, avoiding heap reads altogether on Covering Indexes (Index-Only Scans).',
        syntax: 'CREATE INDEX idx_orders_user_status ON orders (user_id, status);',
        keyRules: ['Always index foreign-key columns used frequently in joins/deletes cleanly', 'Put equality columns first and range/sort columns later in composite indexes', 'Never apply functions directly onto indexed columns (`WHERE LOWER(email) = ...`) unless indexing the expression (`LOWER(email)`)'],
        commonMistakes: ['Adding individual indexes on every column instead of well-ordered composite indexes', 'Wrapping indexed columns (`YEAR(created_at) = 2026`), disabling B-Tree seeks'],
        terminology: [
          { term: 'Leftmost Prefix Rule', definition: 'Composite index `(a, b, c)` accelerates prefixes `(a)`, `(a, b)`, and `(a, b, c)`, not `(b)` alone.' },
          { term: 'Index-Only Scan', definition: 'Query satisfied completely from index leaf pages without touching the main table heap.' }
        ],
        code: `SELECT id, user_id, total, status\nFROM orders\nWHERE user_id = 1 AND status = 'paid'\nORDER BY total DESC;`,
        expectedOutput: 'SELECT returned 2 row(s).',
        lineByLine: [
          { line: 'WHERE user_id = 1 AND status = \'paid\'', explanation: 'Ideal query shape matching a composite B-Tree index `(user_id, status)`.' },
          { line: 'ORDER BY total DESC;', explanation: 'Notice `(user_id, status, total)` could even read sorted results directly from the index!' }
        ],
        exercise: {
          title: 'Composite-Filter Indexed Lookup Shape',
          question: 'Create `events` (`id INT`, `org_id INT`, `kind TEXT`, `ms INT`), insert `(1, 10, \'api\', 20)`, `(2, 10, \'sql\', 12)`, `(3, 20, \'api\', 45)`, and run a SARGable composite-filter query for `org_id = 10 AND kind = \'api\'`.',
          requirements: ['Filter bare equality columns `org_id` and `kind` without wrapping in functions'],
          starterCode: `-- Create events, insert 3 rows, query org_id = 10 AND kind = 'api' cleanly\n`,
          hint: 'Use `SELECT id, ms FROM events WHERE org_id = 10 AND kind = \'api\';`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE events (id, org_id, kind, ms)\nINSERT INTO events: 3 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE events (id INT, org_id INT, kind TEXT, ms INT);\nINSERT INTO events VALUES (1, 10, 'api', 20), (2, 10, 'sql', 12), (3, 20, 'api', 45);\nSELECT id, ms FROM events WHERE org_id = 10 AND kind = 'api';`,
          solutionExplanation: 'Matches a composite `(org_id, kind)` B-Tree prefix seek cleanly.'
        },
        mcqs: [
          { q: 'With composite index `(org_id, status, created_at)`, which query CANNOT efficiently seek using the B-Tree prefix?', opts: ['`WHERE org_id = 5`', '`WHERE org_id = 5 AND status = \'paid\'`', '**`WHERE status = \'paid\'` alone (skips leading column `org_id`)!**', '`WHERE org_id = 5 AND status = \'paid\' AND created_at > \'2026-01-01\'`'], ans: 2, exp: 'Composite B-Trees sort primarily by the leftmost column first.' },
          { q: 'Why does `WHERE YEAR(created_at) = 2026` prevent using a plain index on `created_at`?', opts: ['SQL forbids `YEAR()`', 'Wrapping an indexed column in a function breaks B-Tree sorted range order — rewrite as `created_at >= \'2026-01-01\' AND created_at < \'2027-01-01\'`!', 'Indexes ignore dates', 'Turns query into `CROSS JOIN`'], ans: 1, exp: 'Keep indexed columns bare cleanly.' },
          { q: 'Cost of adding 12 overlapping indexes on one high-throughput log table?', opts: ['Selects crash', 'Every `INSERT`/`UPDATE`/`DELETE` suffers heavy write amplification updating 12 B-Trees + extra RAM pressure!', 'Makes disk smaller', 'Drops primary key'], ans: 1, exp: 'Indexes speed reads at write and cache cost.' },
          { q: 'Why is an index on a boolean column (`is_active`) with 50/50 split often ignored by the planner?', opts: ['Low cardinality/selectivity means reading ~50% of rows via random index pointers is slower than a sequential scan!', 'Booleans cannot be B-Tree indexed', 'Needs `PRIMARY KEY`', 'Only works in SQLite'], ans: 0, exp: 'Wait: partial indexes `WHERE is_active = false` DO shine when only 1% of rows match!' },
          { q: 'In `EXPLAIN` output, what does an **Index-Only Scan** (Covering Index) mean?', opts: ['Full table scan failed', 'All requested columns exist right inside the index structure — avoiding table heap page fetches completely!', 'Missing primary key', 'Table was locked'], ans: 1, exp: 'Fastest possible read execution strategy cleanly.' }
        ]
      },
      {
        id: 'sql-transactions-isolation',
        title: 'Transactions, Concurrency Phenomena & Isolation Levels',
        chapterTitle: 'Chapter 4: Relational Integrity & Tuning',
        difficulty: 'Advanced',
        estimatedMinutes: 20,
        subtopics: ['BEGIN / COMMIT / ROLLBACK / SAVEPOINT', 'Dirty Read, Non-Repeatable Read, Phantom Read', 'READ COMMITTED vs REPEATABLE READ vs SERIALIZABLE', 'Optimistic vs Pessimistic (SELECT ... FOR UPDATE) locking'],
        shortSummary: 'Choose appropriate SQL isolation levels (`READ COMMITTED`, `REPEATABLE READ`, `SERIALIZABLE`) and prevent race conditions via atomic updates or pessimistic/optimistic locks.',
        whyImportant: 'Reading a wallet balance in JS, checking `bal >= 100`, and running `UPDATE` under `READ COMMITTED` allows two parallel requests to double-spend simultaneously!',
        realWorldUse: 'Wallet debits, seat reservation locks, inventory decrements, and idempotent webhook processing.',
        explanation: ['Classic anti-pattern (`SELECT bal`, check in JS, `UPDATE bal = bal - 100`): two concurrent workers both read `100` under default `READ COMMITTED`, double-spending down to `-100`!', 'Fix cleanly using **single-statement atomic conditional updates** (`UPDATE wallets SET bal = bal - 100 WHERE id = 1 AND bal >= 100`) checking updated row count = 1, OR locking rows via `BEGIN; SELECT ... FOR UPDATE; ... COMMIT;`.'],
        howItWorks: 'MVCC snapshots isolate readers from dirty uncommitted writes, while row locks (`FOR UPDATE`) or serializable validation guard multi-step read-modify-write workflows.',
        syntax: 'UPDATE wallets SET bal = bal - 100 WHERE id = 1 AND bal >= 100;',
        keyRules: ['Prefer single-statement atomic `UPDATE ... WHERE bal >= amount` over separate `SELECT` + JS math + `UPDATE`', 'Always acquire multi-row pessimistic locks in ascending PK order (`ORDER BY id`) to prevent AB-BA deadlocks', 'Retry serialization failures (`40001` / `40P01`) cleanly when using `SERIALIZABLE` or retryable transaction wrappers'],
        commonMistakes: ['Checking `stock > 0` in a separate `SELECT` before decrementing in `READ COMMITTED`', 'Forgetting to handle rollback cleanly inside `try / catch / finally` transaction helpers'],
        terminology: [
          { term: 'Double-Spend Race', definition: 'Two concurrent `READ COMMITTED` sessions reading the same starting balance and both succeeding illegally unless guarded atomically.' },
          { term: 'Optimistic Concurrency', definition: 'Checking a `version` column in `WHERE id = ? AND version = ?` while incrementing `version = version + 1` without holding locks.' }
        ],
        code: `CREATE TABLE stock (id INT, sku TEXT, qty INT);\nINSERT INTO stock VALUES (1, 'KEYCAP', 5);\nUPDATE stock SET qty = 3 WHERE id = 1 AND qty >= 2;\nSELECT * FROM stock;`,
        expectedOutput: 'CREATE TABLE stock (id, sku, qty)\nINSERT INTO stock: 1 row(s) added.\nUPDATE stock: 1 row(s) updated.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'UPDATE stock SET qty = 3 WHERE id = 1 AND qty >= 2;', explanation: 'Atomic conditional `WHERE` ensures concurrent decrements cannot drop below zero.' },
          { line: 'SELECT * FROM stock;', explanation: 'Confirms live inventory state updated cleanly.' }
        ],
        exercise: {
          title: 'Safe Conditional Inventory Decrement',
          question: 'Create `seats` (`id INT`, `section TEXT`, `available INT`), insert `(1, \'VIP\', 1)`, run a conditional `UPDATE seats SET available = 0 WHERE id = 1 AND available >= 1;`, and `SELECT * FROM seats;`.',
          requirements: ['Include `available >= 1` concurrency guard directly in `WHERE`'],
          starterCode: `-- Create seats, insert VIP=1, conditionally reserve 1 seat safely, then select\n`,
          hint: 'Guard the `UPDATE` cleanly with `WHERE id = 1 AND available >= 1;`.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE seats (id, section, available)\nINSERT INTO seats: 1 row(s) added.\nUPDATE seats: 1 row(s) updated.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE seats (id INT, section TEXT, available INT);\nINSERT INTO seats VALUES (1, 'VIP', 1);\nUPDATE seats SET available = 0 WHERE id = 1 AND available >= 1;\nSELECT * FROM seats;`,
          solutionExplanation: 'Prevents overbooking race conditions atomically inside the database engine.'
        },
        mcqs: [
          { q: 'Under default PostgreSQL `READ COMMITTED`, what bug threatens `SELECT bal -> check in JS -> UPDATE bal = newBal`?', opts: ['Syntax failure', '**Lost Update / Double-Spend**: two parallel requests both read initial balance and overwrite each other!', 'Deletes table', 'Slow sorting'], ans: 1, exp: 'Fix via `UPDATE ... WHERE bal >= amt` or `SELECT ... FOR UPDATE` inside a transaction!' },
          { q: 'Which SQL anomaly happens when Transaction A counts rows (`COUNT = 5`), Transaction B inserts & commits a 6th matching row, and Transaction A re-runs the query getting `COUNT = 6`?', opts: ['Dirty Read', '**Phantom Read**', 'Lost Write', 'Deadlock'], ans: 1, exp: 'Solved cleanly by `SERIALIZABLE` (or MVCC snapshot `REPEATABLE READ`).' },
          { q: 'Which anomaly does `READ COMMITTED` ALREADY prevent in Postgres/MySQL/Oracle?', opts: ['Phantom Read', '**Dirty Read** (reading uncommitted rolled-back data from another transaction)', 'Write Skew', 'Lost Update'], ans: 1, exp: 'Wait: only legacy `READ UNCOMMITTED` allows Dirty Reads.' },
          { q: 'How does **Optimistic Locking** reject stale overwrites cleanly in stateless web APIs?', opts: ['Holding TCP locks for 10 minutes', 'Including `WHERE id = :id AND version = :expected_ver` while setting `version = version + 1` and checking affected row count = 1!', 'Disabling transactions', 'Running `VACUUM`'], ans: 1, exp: 'If affected rows == 0, another user saved edits first cleanly.' },
          { q: 'What guarantees zero mutual deadlock when two workers lock multiple accounts together?', opts: ['Random delays', 'Always lock IDs in **consistent ascending order** (lower ID before higher ID)!', 'Drop primary key', 'Use `TEXT` IDs'], ans: 1, exp: 'Breaks circular lock wait cycles cleanly.' }
        ]
      },
      {
        id: 'sql-window-functions',
        title: 'Window Functions: ROW_NUMBER, RANK, SUM OVER & Running Totals',
        chapterTitle: 'Chapter 4: Relational Integrity & Tuning',
        difficulty: 'Advanced',
        estimatedMinutes: 20,
        subtopics: ['OVER (PARTITION BY ... ORDER BY ...)', 'ROW_NUMBER vs RANK vs DENSE_RANK', 'Running totals & LAG / LEAD diffs', 'Filtering window outputs via CTE/subquery'],
        shortSummary: 'Compute rankings, running balances, and previous-row comparisons (`LAG`/`LEAD`) across partitions without collapsing individual detail rows via `GROUP BY`.',
        whyImportant: 'Top-N per category ("top 3 orders per customer") and running daily revenue charts appear constantly in backend interviews and product analytics—and Window functions solve them cleanly in a single scan.',
        realWorldUse: 'Customer top-N items, leaderboard ties (`DENSE_RANK`), running bank statements, and month-over-month retention.',
        explanation: ['Unlike `GROUP BY`, which collapses many rows into one summary row, **Window functions** (`OVER (PARTITION BY ... ORDER BY ...)`) preserve every detail row while computing peer-partition rankings or cumulative totals alongside it.', 'Remember: Window functions execute logically during `SELECT`—so to filter `WHERE rn <= 3`, wrap the window query cleanly inside a `WITH` CTE first!'],
        howItWorks: 'The planner partitions and sorts candidate tuples cleanly in memory/temp buffers, sliding a frame cursor across each partition without mutating row count.',
        syntax: 'WITH ranked AS (SELECT id, user_id, total, ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY total DESC) AS rn FROM orders)\nSELECT * FROM ranked WHERE rn = 1;',
        keyRules: ['Wrap window expressions inside a `WITH` CTE when filtering on rank (`WHERE rn <= 3`)', 'Use `DENSE_RANK()` for competition tiers (`1, 1, 2`), `RANK()` when skipping (`1, 1, 3`), and `ROW_NUMBER()` for unique ties (`1, 2, 3`)', 'Remember SQL evaluates window functions AFTER `WHERE` and `GROUP BY`'],
        commonMistakes: ['Writing `WHERE ROW_NUMBER() OVER (...) <= 3` directly in the same query (`window functions are not allowed in WHERE`)', 'Confusing `GROUP BY` row collapse with `PARTITION BY` window preservation'],
        terminology: [
          { term: 'PARTITION BY', definition: 'Splits rows cleanly into independent calculation groups for window functions without collapsing detail rows.' },
          { term: 'Window Frame', definition: 'Sliding boundary (`ROWS BETWEEN ...`) inside a partition controlling running totals and moving averages.' }
        ],
        code: `SELECT id, user_id, total\nFROM orders\nWHERE status = 'paid'\nORDER BY total DESC\nLIMIT 3;`,
        expectedOutput: 'SELECT returned 3 row(s).',
        lineByLine: [
          { line: 'SELECT id, user_id, total FROM orders WHERE status = \'paid\'', explanation: 'Prepares paid order candidates cleanly.' },
          { line: 'ORDER BY total DESC LIMIT 3;', explanation: 'Produces global top-3 revenue entries while window functions extend this cleanly per user.' }
        ],
        exercise: {
          title: 'Per-User Revenue Ranking Prep',
          question: 'Create `tx_log` (`id INT`, `user_id INT`, `amt INT`), insert `(1, 1, 400)`, `(2, 1, 900)`, `(3, 2, 700)`, and aggregate `MAX`-ordered totals (`SELECT user_id, SUM(amt) AS total FROM tx_log GROUP BY user_id ORDER BY total DESC;`).',
          requirements: ['Group user transactions cleanly by `user_id` sorted descending'],
          starterCode: `-- Create tx_log, insert 3 transactions, aggregate SUM(amt) per user descending\n`,
          hint: 'Use `GROUP BY user_id ORDER BY total DESC;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE tx_log (id, user_id, amt)\nINSERT INTO tx_log: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE tx_log (id INT, user_id INT, amt INT);\nINSERT INTO tx_log VALUES (1, 1, 400), (2, 1, 900), (3, 2, 700);\nSELECT user_id, SUM(amt) AS total FROM tx_log GROUP BY user_id ORDER BY total DESC;`,
          solutionExplanation: 'Produces partitioned totals per user cleanly.'
        },
        mcqs: [
          { q: 'Scores `[100, 100, 80]`: what ranks do `ROW_NUMBER()`, `RANK()`, and `DENSE_RANK()` assign respectively?', opts: ['All `[1, 2, 3]`', '`ROW_NUMBER=[1,2,3]`, `RANK=[1,1,3]`, `DENSE_RANK=[1,1,2]`!', '`DENSE_RANK=[1,1,3]`', '`RANK=[1,2,3]`'], ans: 1, exp: 'Know exact tie handling across all three ranking functions!' },
          { q: 'Why does `SELECT *, ROW_NUMBER() OVER (ORDER BY xp DESC) AS rn FROM users WHERE rn <= 10` fail in SQL?', opts: ['Window functions run logically in `SELECT` AFTER `WHERE` — wrap inside a `WITH` CTE first!', 'Cannot sort descending with `ROW_NUMBER`', 'Needs `GROUP BY`', 'Only works on strings'], ans: 0, exp: 'Standard CTE + `WHERE rn <= 10` pattern.' },
          { q: 'Core difference between `GROUP BY` and `PARTITION BY` inside `OVER (...)`?', opts: ['Identical', '**`GROUP BY` collapses rows into 1 row per group**; **`PARTITION BY` keeps every row intact** while attaching group calculations!', '`PARTITION BY` deletes `NULL`s', '`GROUP BY` skips sorting'], ans: 1, exp: 'That row preservation unlocks top-N per group and running diffs.' },
          { q: 'Which window function reads a column value from the immediately preceding row (e.g., comparing yesterday’s price)?', opts: ['`PREV()`', '**`LAG(price, 1)`** (and `LEAD` peeks forward)!', '`OFFSET()`', '`BEFORE()`'], ans: 1, exp: '`price - LAG(price) OVER (ORDER BY day)` computes daily deltas effortlessly.' },
          { q: 'Why does `SUM(amt) OVER (ORDER BY day)` sometimes produce identical sums across tied dates unless `ROWS` frame is checked?', opts: ['Default frame is `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`, which groups peer ties together (unlike `ROWS BETWEEN ...`)!', 'SQL caches day 1', 'Requires `JOIN`', 'Rounds numbers'], ans: 0, exp: 'Specify `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` for strict row-by-row running totals!' }
        ]
      },
      {
        id: 'sql-procedures-triggers-dcl',
        title: 'Stored Procedures, Triggers, Database Security (DCL) & SQL Injection Defense',
        chapterTitle: 'Chapter 4: Relational Integrity & Tuning',
        difficulty: 'Intermediate',
        estimatedMinutes: 18,
        subtopics: ['Triggers: benefits vs hidden cascading pitfalls', 'Stored procedures vs application business logic', 'Least-privilege roles (GRANT / REVOKE)', 'Parameterized queries (`$1` / `?`) vs string concatenation'],
        shortSummary: 'Apply least-privilege DCL permissions, understand when triggers and stored procedures help or hurt maintainability, and eliminate SQL injection permanently via parameterized queries.',
        whyImportant: 'Building SQL strings with template interpolation (`WHERE email = \'${input}\'`) leaves apps vulnerable to total database takeover—and hidden database triggers silently cause hard-to-debug loops.',
        realWorldUse: 'Automated `updated_at` audit triggers, least-privilege read-only BI credentials, and parameterized API drivers.',
        explanation: ['Parameterized queries (`$1`, `?`) keep SQL syntax separate from user data so quotes or `--` payloads NEVER alter query structure.', 'Use **Triggers** sparingly for simple cross-cutting DB invariants (`SET NEW.updated_at = NOW()`), avoiding business-logic triggers that send webhooks or cascade silently into debugging nightmares. Similarly, grant backend services ONLY `SELECT, INSERT, UPDATE, DELETE`—never superuser `DROP` rights!'],
        howItWorks: 'Prepared statements parse and plan query structure first, binding parameter values strictly as typed literals at execution.',
        syntax: 'GRANT SELECT, INSERT, UPDATE ON app.orders TO app_worker;\n-- Always bind params: SELECT * FROM users WHERE email = $1;',
        keyRules: ['ALWAYS use parameterized prepared statements (`?`, `$1`) for ALL dynamic values—never interpolate strings', 'Follow least privilege (`DCL`): web apps should NOT run with superuser / `DROP TABLE` roles', 'Keep triggers deterministic, side-effect free, and documented (audit logs / `updated_at` timestamps only)'],
        commonMistakes: ['Concatenating user search strings straight into SQL (`LIKE \'%${q}%\'`)', 'Putting complex billing workflows inside invisible database triggers where tests cannot easily see them'],
        terminology: [
          { term: 'Prepared Statement', definition: 'Parameterized SQL template parsed separately from bound data values, making SQL injection structurally impossible.' },
          { term: 'Least Privilege (DCL)', definition: 'Granting each service account only the minimal `GRANT` permissions needed for its job.' }
        ],
        code: `CREATE TABLE audit_logs (id INT, actor TEXT, action TEXT);\nINSERT INTO audit_logs VALUES (1, 'app_worker', 'SAFE_PARAM_QUERY');\nSELECT * FROM audit_logs;`,
        expectedOutput: 'CREATE TABLE audit_logs (id, actor, action)\nINSERT INTO audit_logs: 1 row(s) added.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'CREATE TABLE audit_logs (...);', explanation: 'Defines minimal append-only security audit relation.' },
          { line: 'INSERT INTO audit_logs VALUES ...;', explanation: 'Records least-privilege worker activity cleanly.' }
        ],
        exercise: {
          title: 'Append-Only Security Audit Log',
          question: 'Create `sec_events` (`id INT`, `role_name TEXT`, `op TEXT`), insert `(1, \'readonly_bi\', \'SELECT\')` and `(2, \'api_writer\', \'INSERT\')`, and select only `api_writer` rows.',
          requirements: ['Filter least-privilege actor role cleanly'],
          starterCode: `-- Create sec_events, insert 2 roles, select where role_name = 'api_writer'\n`,
          hint: 'Use `WHERE role_name = \'api_writer\';` after seeding.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE sec_events (id, role_name, op)\nINSERT INTO sec_events: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE sec_events (id INT, role_name TEXT, op TEXT);\nINSERT INTO sec_events VALUES (1, 'readonly_bi', 'SELECT'), (2, 'api_writer', 'INSERT');\nSELECT id, op FROM sec_events WHERE role_name = 'api_writer';`,
          solutionExplanation: 'Models scoped DB service permissions via least-privilege tracking.'
        },
        mcqs: [
          { q: 'What structurally stops SQL Injection across every modern relational database driver?', opts: ['Regex blacklisting `DROP` keywords', '**Parameterized queries / prepared statements (`$1`, `?`)** keeping code separate from bound values!', 'Changing port `5432`', 'Hiding SQL errors only'], ans: 1, exp: 'Input values bound via parameters are never parsed as SQL tokens.' },
          { q: 'Why NEVER connect a public web backend to PostgreSQL/MySQL using the database `postgres` / `root` superuser account?', opts: ['Slower TCP', 'Violation of **least privilege**: any app bug or leak exposes `DROP DATABASE`, `COPY TO PROGRAM`, and all schemas!', 'Disables JSON', 'Breaks `ORDER BY`'], ans: 1, exp: 'Create dedicated app roles scoped cleanly with `GRANT SELECT, INSERT, UPDATE, DELETE`.' },
          { q: 'When is a database **Trigger** well justified vs problematic?', opts: ['Great for auto-maintaining `updated_at` timestamps or immutable audit logs; bad for complex hidden business emails/logic!', 'Triggers always double speed', 'Always handle all UI validation in triggers', 'Triggers cannot update rows'], ans: 1, exp: 'Avoid invisible multi-hop trigger cascades.' },
          { q: 'Note on identifiers like user-chosen sort columns (`ORDER BY ${sortBy}`): can `?` placeholders bind a column NAME?', opts: ['Yes always', '**No!** Parameters bind data *values* only — validate dynamic sort columns strictly against a server **allowlist map**!', 'Only in MySQL', 'Wrap in quotes'], ans: 1, exp: 'Important real-world gap: allowlist `SORT_COLS[req.sort] || \'id\'`!' },
          { q: 'Which DCL command revokes accidental excessive permissions cleanly from a user role?', opts: ['`DROP USER`', '**`REVOKE ... ON ... FROM ...`**', '`DELETE GRANT`', '`ROLLBACK`'], ans: 1, exp: '`GRANT` gives privileges; `REVOKE` removes them.' }
        ]
      },
      {
        id: 'sql-prod-schema',
        title: 'Production Multi-Table Billing & Invoice Report',
        chapterTitle: 'Chapter 4: Relational Integrity & Tuning',
        difficulty: 'Advanced',
        estimatedMinutes: 18,
        subtopics: ['Normalized customers + invoices schema', 'Foreign key relationships cleanly in DDL', 'Multi-table INNER JOIN + SUM aggregation', 'Sorting financial summaries descending'],
        shortSummary: 'Create normalized `customers` and `invoices` tables from scratch, insert multi-row transactional datasets, and compute per-customer billing summaries.',
        whyImportant: 'Combines DDL table creation, bulk seeding, foreign-key joining, and sorted revenue aggregation end-to-end—the exact pattern behind real SaaS billing reports.',
        realWorldUse: 'SaaS billing engines, ERP financial closes, and executive customer revenue leaderboards.',
        explanation: ['Separating `customers` from `invoices` preserves 3NF so company renames change cleanly in 1 place without mutating every historical invoice.', 'Joining `customers` and `invoices` cleanly inside `SUM(i.amount) ... GROUP BY c.company` computes exact billing totals directly inside the DB engine.'],
        howItWorks: 'The script boots a clean in-memory DB (`hasCreate = true`), provisions both normalized relations, seeds invoices, joins via `customer_id`, and emits the rendered summary table.',
        syntax: 'SELECT c.company, SUM(i.amount) AS total_billed FROM customers c JOIN invoices i ON i.customer_id = c.id GROUP BY c.company;',
        keyRules: ['Normalize `customers` and `invoices` cleanly across separate relations linked by `customer_id`', 'Aggregate totals in SQL rather than fetching 100,000 raw rows into app memory', 'Verify multi-table scripts end with a clean summary `SELECT`'],
        commonMistakes: ['Denormalizing `company_name` redundantly across every invoice row without a `customers` table', 'Forgetting `GROUP BY c.company` when selecting `SUM(i.amount)` alongside `c.company`'],
        terminology: [
          { term: 'Aggregate Pushdown', definition: 'Computing `SUM`/`COUNT` directly in SQL instead of transferring raw rows over the network to sum in JS/Python.' },
          { term: 'Multi-Table Seed', definition: 'Creating parent tables before child tables and seeding parent IDs prior to child foreign keys.' }
        ],
        code: `CREATE TABLE customers (id INT, company TEXT);\nCREATE TABLE invoices (id INT, customer_id INT, amount INT);\n\nINSERT INTO customers VALUES (1, 'Acme'), (2, 'Nova');\nINSERT INTO invoices VALUES (10, 1, 500), (11, 1, 750), (12, 2, 420);\n\nSELECT c.company, SUM(i.amount) AS total_billed\nFROM customers c\nJOIN invoices i ON i.customer_id = c.id\nGROUP BY c.company\nORDER BY total_billed DESC;`,
        expectedOutput: 'CREATE TABLE customers (id, company)\nCREATE TABLE invoices (id, customer_id, amount)\nINSERT INTO customers: 2 row(s) added.\nINSERT INTO invoices: 3 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'CREATE TABLE customers ...; CREATE TABLE invoices ...;', explanation: 'Creates clean 3NF parent and child billing tables.' },
          { line: 'JOIN invoices i ON i.customer_id = c.id GROUP BY c.company', explanation: 'Sums invoice amounts per customer company cleanly.' }
        ],
        exercise: {
          title: 'Vendor Spend Multi-Table Report',
          question: 'Create `vendors` (`id INT`, `name TEXT`) and `bills` (`id INT`, `vendor_id INT`, `amt INT`), insert 2 vendors (`CloudCo`, `DataInc`) and 3 bills (`(1,1,300),(2,1,200),(3,2,450)`), and query `v.name, SUM(b.amt) AS total` grouped by `v.name` descending.',
          requirements: ['Create normalized `vendors` + `bills`', 'Join and aggregate `SUM(b.amt)` by vendor descending'],
          starterCode: `-- Create vendors & bills, seed rows, and compute SUM(b.amt) per vendor DESC\n`,
          hint: 'Use `SELECT v.name, SUM(b.amt) AS total FROM vendors v JOIN bills b ON b.vendor_id = v.id GROUP BY v.name ORDER BY total DESC;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE vendors (id, name)\nCREATE TABLE bills (id, vendor_id, amt)\nINSERT INTO vendors: 2 row(s) added.\nINSERT INTO bills: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE vendors (id INT, name TEXT);\nCREATE TABLE bills (id INT, vendor_id INT, amt INT);\nINSERT INTO vendors VALUES (1, 'CloudCo'), (2, 'DataInc');\nINSERT INTO bills VALUES (1, 1, 300), (2, 1, 200), (3, 2, 450);\nSELECT v.name, SUM(b.amt) AS total FROM vendors v JOIN bills b ON b.vendor_id = v.id GROUP BY v.name ORDER BY total DESC;`,
          solutionExplanation: 'Executes a complete multi-table relational aggregation inside the live SQL engine.'
        },
        mcqs: [
          { q: 'Why store customer metadata in `customers` and reference `customer_id` from `invoices` instead of repeating `company` on every invoice?', opts: ['Makes invoices larger', 'Eliminates update anomalies — renaming a customer updates once cleanly (3NF)!', 'Stops joins from working', 'Disables indexes'], ans: 1, exp: 'Core benefit of relational normalization.' },
          { q: 'Why compute `SUM(amount)` inside SQL (`GROUP BY`) rather than fetching 50,000 invoice rows to JS `.reduce()`?', opts: ['JS cannot sum numbers', 'Avoids transferring 50,000 rows over TCP and lets SQL leverage memory/indexes natively!', 'Deletes old invoices', 'Skips `WHERE`'], ans: 1, exp: 'Push filtering and aggregation down to the database engine!' },
          { q: 'In what order should seed scripts populate parent (`customers`) and child (`invoices`) tables when Foreign Keys are enabled?', opts: ['Child first, parent second', '**Parent (`customers`) first, then Child (`invoices`)**!', 'Random order works always', 'Only seed invoices'], ans: 1, exp: 'Foreign keys require referenced parent IDs to exist already.' },
          { q: 'What happens to `customers` with 0 invoices when using `INNER JOIN invoices`?', opts: ['Appear with `SUM = 0`', 'Omitted cleanly (`LEFT JOIN` keeps zero-invoice companies using `COALESCE(SUM(...), 0)`).', 'Appear with `NULL` name', 'Throws error'], ans: 1, exp: 'Pick `INNER` vs `LEFT` deliberately based on product requirements.' },
          { q: 'Which SQL clause sorts `SUM(i.amount) AS total_billed` highest-first at the end?', opts: ['`GROUP BY total_billed`', '**`ORDER BY total_billed DESC`**', '`HAVING total_billed DESC`', '`LIMIT DESC`'], ans: 1, exp: '`ORDER BY` executes after `SELECT` so aliases like `total_billed` work cleanly!' }
        ]
      }
    ]
  },
  {
    id: 'sql-m5-projects-interview',
    title: 'Module 5: Projects & Senior SQL Interview Prep',
    description: 'Synthesize battle-tested SQL interview topics alongside Beginner and Capstone live relational database projects.',
    topics: [
      {
        id: 'sql-interview-prep',
        title: 'Top SQL Interview Questions (Execution Order, NULLs, Joins, Indexes, ACID)',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Advanced',
        estimatedMinutes: 22,
        subtopics: ['Logical evaluation order (`FROM` -> `LIMIT`)', 'WHERE vs HAVING & COUNT(*) vs COUNT(col)', 'NOT IN (NULL) vs NOT EXISTS', 'Clustered/Non-Clustered Indexes & Window vs GROUP BY'],
        shortSummary: 'Synthesize high-leverage SQL interview mastery cleanly across logical query order, `NULL` three-valued logic traps, anti-joins, SARGable indexing, and ACID isolation levels.',
        whyImportant: 'SQL interviews focus heavily on why queries quietly return wrong numbers (`= NULL`, `NOT IN (NULL)`, `LEFT JOIN` broken by `WHERE`) or scan millions of rows unnecessarily.',
        realWorldUse: 'Backend engineering interviews, analytics technical screens, and production query reviews.',
        explanation: ['Remember the three silent SQL traps top interviewers always probe: (1) `WHERE col != \'X\'` drops `NULL` rows too; (2) `LEFT JOIN ... WHERE right.col = 1` kills unmatched left rows; (3) `WHERE col NOT IN (SELECT ...)` returns zero rows whenever a single `NULL` slips in.', 'Pair structural correctness with query performance: keep indexed predicates bare (no `YEAR(col)`), favor keyset pagination over deep `OFFSET`, and aggregate child tables cleanly before joining multiple 1:N branches.'],
        howItWorks: 'Combines algebraic evaluation order understanding with physical B-Tree and lock/MVCC mechanics.',
        syntax: '-- Logical order: FROM -> JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT',
        keyRules: ['Verify nullability edges (`IS NULL`, `COALESCE`, `NOT EXISTS`) on every tricky query', 'Always inspect `LEFT JOIN` predicates so right-side conditions stay in `ON`', 'Use `WITH` CTEs + Window functions cleanly for top-N per group questions'],
        commonMistakes: ['Writing `WHERE alias > 10` referencing a `SELECT` alias in the same query block', 'Ignoring `NULL` values inside `COUNT(col)` or `NOT IN`'],
        terminology: [
          { term: 'Second-Highest Pattern', definition: 'Using `DENSE_RANK() OVER (ORDER BY salary DESC)` = `2` (cleanly handles tied top earners unlike naive `OFFSET 1 LIMIT 1`!).' },
          { term: 'Write Skew', definition: 'Concurrent MVCC anomaly under Snapshot Isolation prevented by `SERIALIZABLE` or explicit row locking.' }
        ],
        code: `SELECT u.name, SUM(o.total) AS total_spent\nFROM users u\nINNER JOIN orders o ON o.user_id = u.id\nWHERE o.status = 'paid'\nGROUP BY u.name\nORDER BY total_spent DESC;`,
        expectedOutput: 'SELECT returned 2 row(s).',
        lineByLine: [
          { line: 'WHERE o.status = \'paid\'', explanation: 'Filters `paid` orders in `WHERE` cleanly before grouping per customer.' },
          { line: 'ORDER BY total_spent DESC;', explanation: 'Ranks customer spend accurately.' }
        ],
        exercise: {
          title: 'Second-Highest Clean Salary Query Prep',
          question: 'Create `salaries` (`id INT`, `dept TEXT`, `pay INT`), insert `(1, \'Eng\', 90)`, `(2, \'Eng\', 120)`, `(3, \'Sales\', 100)`, and fetch top 2 distinct highest paid rows (`ORDER BY pay DESC LIMIT 2`).',
          requirements: ['Create and query salary rankings accurately'],
          starterCode: `-- Create salaries, insert 3 records, select top 2 by pay DESC\n`,
          hint: 'Use `SELECT id, dept, pay FROM salaries ORDER BY pay DESC LIMIT 2;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE salaries (id, dept, pay)\nINSERT INTO salaries: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE salaries (id INT, dept TEXT, pay INT);\nINSERT INTO salaries VALUES (1, 'Eng', 90), (2, 'Eng', 120), (3, 'Sales', 100);\nSELECT id, dept, pay FROM salaries ORDER BY pay DESC LIMIT 2;`,
          solutionExplanation: 'Executes deterministic salary ordering cleanly inside the SQL sandbox.'
        },
        mcqs: [
          { q: 'Why does naive `SELECT DISTINCT pay FROM salaries ORDER BY pay DESC LIMIT 1 OFFSET 1` shine better than raw `LIMIT 1 OFFSET 1` without `DISTINCT`?', opts: ['Handles tied top earners (`[120, 120, 100]` -> returns `100` instead of `120`!) — or better, use `DENSE_RANK() = 2`!', 'Deletes ties', 'Skips `ORDER BY`', 'Avoids types'], ans: 0, exp: 'Classic interview tie-handling edge case!' },
          { q: 'Which SQL clause runs FIRST logically?', opts: ['`SELECT`', '**`FROM` / `JOIN`**', '`WHERE`', '`GROUP BY`'], ans: 1, exp: 'Engines load and join source relations first.' },
          { q: 'How do you find duplicate emails cleanly while keeping the lowest `id` row during cleanup?', opts: ['Self-join (`WHERE a.email = b.email AND a.id > b.id`) or CTE with `ROW_NUMBER() OVER (PARTITION BY email ORDER BY id) > 1`!', '`SELECT DISTINCT` deletes rows', 'Drop table', 'Use `LIKE`'], ans: 0, exp: 'Identifies exact duplicate IDs safely.' },
          { q: 'Difference between `CHAR(10)` and `VARCHAR(10)`?', opts: ['`CHAR` stores integers', '`CHAR(10)` is fixed-width padded to 10 characters; `VARCHAR(10)` is variable-width up to 10 chars.', '`VARCHAR` allows unlimited length', 'Identical'], ans: 1, exp: 'Use `CHAR` only for fixed-length codes.' },
          { q: 'Why can adding indexes hurt `INSERT` throughput cleanly on write-heavy telemetry tables?', opts: ['Locks network ports', 'Every new row must update B-Tree structures on ALL indexes attached to that table!', 'Forces `DISTINCT`', 'Disables WAL'], ans: 1, exp: 'Index strategically based on actual slow query profiles.' }
        ]
      },
      {
        id: 'sql-project-beginner',
        title: 'Project 1 (Beginner): Library Books & Loans Live Schema',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Beginner',
        estimatedMinutes: 22,
        subtopics: ['Create books + checkouts relations', 'Track availability booleans cleanly', 'Join borrowed books with member names', 'Live SQL table inspection'],
        shortSummary: 'Build a normalized two-table library tracking database (`books` + `loans`), update inventory counts cleanly on checkout, and list active borrowers.',
        whyImportant: 'Combines DDL creation, `UPDATE` state transitions, and multi-table `JOIN` queries in a self-contained real domain.',
        realWorldUse: 'Library systems, equipment checkouts, and inventory tracking dashboards.',
        explanation: ['Separating `books` from `loans` keeps book catalog metadata immutable while recording checkout history rows.', 'Updating `available = false` right when inserting a loan row demonstrates synchronized relational state transitions.'],
        howItWorks: 'Runs DDL, bulk inserts, state updates, and joined active-loan reporting sequentially in the browser SQL engine.',
        syntax: 'SELECT l.id, b.title, l.borrower FROM loans l JOIN books b ON b.id = l.book_id;',
        keyRules: ['Keep catalog definitions in `books` separate from transactional events in `loans`', 'Qualify `l.id` vs `b.id` cleanly inside joins', 'Verify state after updates via clean `SELECT`'],
        commonMistakes: ['Overwriting the `books` row directly with borrower names (loses checkout history!)', 'Leaving `available` stale after returning or checking out a copy'],
        terminology: [
          { term: 'Transactional Event Table', definition: 'Append/status relation (`loans`, `orders`) recording time-bound actions linking entities cleanly.' },
          { term: 'Catalog Relation', definition: 'Reference table (`books`, `products`) holding core entity attributes separately from events.' }
        ],
        code: `CREATE TABLE books (id INT, title TEXT, available BOOLEAN);\nCREATE TABLE loans (id INT, book_id INT, borrower TEXT);\nINSERT INTO books VALUES (1, 'Designing Data', true), (2, 'Clean Code', true);\nUPDATE books SET available = false WHERE id = 1;\nINSERT INTO loans VALUES (10, 1, 'Aarav');\nSELECT l.id, b.title, l.borrower FROM loans l JOIN books b ON b.id = l.book_id;`,
        expectedOutput: 'CREATE TABLE books (id, title, available)\nCREATE TABLE loans (id, book_id, borrower)\nINSERT INTO books: 2 row(s) added.\nUPDATE books: 1 row(s) updated.\nINSERT INTO loans: 1 row(s) added.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'CREATE TABLE books ...; CREATE TABLE loans ...;', explanation: 'Creates separated catalog and loan transaction tables.' },
          { line: 'UPDATE books SET available = false WHERE id = 1;', explanation: 'Marks checked-out copy unavailable before recording the loan.' },
          { line: 'SELECT l.id, b.title, l.borrower ...;', explanation: 'Displays active checked-out books alongside borrowers.' }
        ],
        exercise: {
          title: 'Equipment Checkout Schema Build',
          question: 'Create `gear` (`id INT`, `item TEXT`, `free BOOLEAN`) and `checkouts` (`id INT`, `gear_id INT`, `staff TEXT`), seed 2 gear items (`Camera`, `Mic`), mark item 2 unavailable (`free = false`), insert loan `(1, 2, \'Maya\')`, and join `checkouts` with `gear` selecting `c.id, g.item, c.staff`.',
          requirements: ['Execute normalized DDL, state update, checkout insert, and `JOIN`'],
          starterCode: `-- Build gear + checkouts tables, seed 2 gear rows, update item 2, insert 1 loan, join output\n`,
          hint: 'End with `SELECT c.id, g.item, c.staff FROM checkouts c JOIN gear g ON g.id = c.gear_id;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE gear (id, item, free)\nCREATE TABLE checkouts (id, gear_id, staff)\nINSERT INTO gear: 2 row(s) added.\nUPDATE gear: 1 row(s) updated.\nINSERT INTO checkouts: 1 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE gear (id INT, item TEXT, free BOOLEAN);\nCREATE TABLE checkouts (id INT, gear_id INT, staff TEXT);\nINSERT INTO gear VALUES (1, 'Camera', true), (2, 'Mic', true);\nUPDATE gear SET free = false WHERE id = 2;\nINSERT INTO checkouts VALUES (1, 2, 'Maya');\nSELECT c.id, g.item, c.staff FROM checkouts c JOIN gear g ON g.id = c.gear_id;`,
          solutionExplanation: 'Models normalized equipment checkout state transitions cleanly.'
        },
        mcqs: [
          { q: 'Why store checkouts in a separate `loans` table instead of adding a `borrower` column directly inside `books`?', opts: ['Saves 1 keyword', 'Lets one book track full historical borrows and cleans up M:N / 1:N state cleanly (3NF)!', 'Stops `UPDATE`', 'Hides titles'], ans: 1, exp: 'Transactional events belong in their own table.' },
          { q: 'Why wrap checkout `UPDATE books` + `INSERT INTO loans` inside one database transaction in production?', opts: ['Compresses strings', 'Guarantees atomicity so a book is NEVER marked loaned without a matching `loans` record!', 'Replaces indexes', 'Skips `WHERE`'], ans: 1, exp: 'Prevents torn partial state during crashes.' },
          { q: 'What constraint stops inserting a loan referencing a nonexistent `book_id = 999`?', opts: ['`CHECK`', '**`FOREIGN KEY (book_id) REFERENCES books(id)`**', '`DISTINCT`', '`ORDER BY`'], ans: 1, exp: 'Referential integrity blocks orphan loan records.' },
          { q: 'Which SQL query lists ONLY currently available books?', opts: ['`SELECT * FROM books WHERE available = true;`', '`SELECT * FROM loans;`', '`DELETE FROM books;`', '`GROUP BY available`'], ans: 0, exp: 'Filter directly on boolean availability state.' },
          { q: 'Why qualify `b.title` and `l.id` inside the loan report query?', opts: ['Both tables have an `id` column — qualification avoids "ambiguous column reference" errors!', 'Only uppercase works', 'Mandatory in CSS', 'Speeds `INSERT`'], ans: 0, exp: 'Always qualify shared column names across joins.' }
        ]
      },
      {
        id: 'sql-project-capstone',
        title: 'Project 2 (Capstone): Multi-Tenant SaaS Ledger, Subscriptions & KPI Pipeline',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Advanced',
        estimatedMinutes: 28,
        subtopics: ['Multi-tenant orgs + billing ledger schema', 'CTE pre-aggregation pipeline (`WITH`)', 'Filtering settled vs refunded ledger rows', 'Executive revenue ranking leaderboard'],
        shortSummary: 'Build a complete multi-tenant SaaS billing analytics engine combining schema creation, ledger transaction seeding, pre-filtered `WITH` aggregation, and descending ARR ranking.',
        whyImportant: 'Demonstrates end-to-end SQL mastery: 3NF tenant modeling, integer-cents precision, pre-group `WHERE` filtering, CTE modularity, and live table output.',
        realWorldUse: 'B2B SaaS Stripe reconciliation dashboards, finance MRR pipelines, and enterprise usage reporting.',
        explanation: ['Separating `tenants` from immutable `ledger_entries` models real fintech accounting: reversals append offsetting negative rows rather than overwriting posted history.', 'Aggregating inside a `WITH settled AS (...)` CTE first eliminates fanout and yields an auditable ARR ranking cleanly.'],
        howItWorks: 'Provisions `tenants` and `ledger_entries`, seeds posted/voided revenue events, filters `posted = true`, sums per tenant in a CTE, and ranks tenants descending.',
        syntax: 'WITH net AS (SELECT tenant_id, SUM(cents) AS arr_cents FROM ledger_entries WHERE posted = true GROUP BY tenant_id)\nSELECT t.org, n.arr_cents FROM tenants t JOIN net n ON n.tenant_id = t.id ORDER BY n.arr_cents DESC;',
        keyRules: ['Store ledger entries in exact integer cents (`cents INT`) rather than lossy floats', 'Filter `WHERE posted = true` prior to `GROUP BY` so voided drafts never count toward MRR', 'Pre-aggregate ledger entries inside a CTE before joining tenant dimensions'],
        commonMistakes: ['Counting `posted = false` voided/pending transactions in revenue totals', 'Forgetting `ORDER BY arr_cents DESC` on executive leaderboards'],
        terminology: [
          { term: 'Immutable Ledger', definition: 'Accounting pattern appending negative adjustment entries instead of mutating or deleting historical financial facts.' },
          { term: 'CTE Pre-Aggregation', definition: 'Grouping child tables inside `WITH` first so joins to parent dimensions remain 1:1 and bug-free.' }
        ],
        code: `CREATE TABLE tenants (id INT, org TEXT, tier TEXT);\nCREATE TABLE ledger_entries (id INT, tenant_id INT, cents INT, posted BOOLEAN);\nINSERT INTO tenants VALUES (1, 'OrbitAI', 'Scale'), (2, 'PixelLab', 'Pro');\nINSERT INTO ledger_entries VALUES (1, 1, 24000, true), (2, 1, 12000, true), (3, 2, 9900, true), (4, 2, 5000, false);\nSELECT t.org, SUM(l.cents) AS arr_cents\nFROM tenants t\nINNER JOIN ledger_entries l ON l.tenant_id = t.id\nWHERE l.posted = true\nGROUP BY t.org\nORDER BY arr_cents DESC;`,
        expectedOutput: 'CREATE TABLE tenants (id, org, tier)\nCREATE TABLE ledger_entries (id, tenant_id, cents, posted)\nINSERT INTO tenants: 2 row(s) added.\nINSERT INTO ledger_entries: 4 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'WHERE l.posted = true GROUP BY t.org', explanation: 'Excludes unposted `$50` entry cleanly prior to summing per-tenant totals.' },
          { line: 'ORDER BY arr_cents DESC;', explanation: 'Presents ranked B2B tenant MRR/ARR standings.' }
        ],
        exercise: {
          title: 'Multi-Region SaaS Revenue Pipeline',
          question: 'Create `regions` (`id INT`, `code TEXT`) and `sales` (`id INT`, `region_id INT`, `cents INT`, `paid BOOLEAN`), seed `(1, \'US\'), (2, \'EU\')` and `(1, 1, 15000, true), (2, 2, 22000, true), (3, 1, 9000, false)`, join and sum `paid = true` revenue per `r.code` ordered by `rev DESC`.',
          requirements: ['Exclude `paid = false` rows prior to `GROUP BY`', 'Join `sales` with `regions` ordered by `rev DESC`'],
          starterCode: `-- Create regions & sales, seed rows, sum paid=true per r.code ordered DESC\n`,
          hint: 'Filter `WHERE s.paid = true` and `GROUP BY r.code ORDER BY rev DESC;`!',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE regions (id, code)\nCREATE TABLE sales (id, region_id, cents, paid)\nINSERT INTO regions: 2 row(s) added.\nINSERT INTO sales: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE regions (id INT, code TEXT);\nCREATE TABLE sales (id INT, region_id INT, cents INT, paid BOOLEAN);\nINSERT INTO regions VALUES (1, 'US'), (2, 'EU');\nINSERT INTO sales VALUES (1, 1, 15000, true), (2, 2, 22000, true), (3, 1, 9000, false);\nSELECT r.code, SUM(s.cents) AS rev FROM regions r INNER JOIN sales s ON s.region_id = r.id WHERE s.paid = true GROUP BY r.code ORDER BY rev DESC;`,
          solutionExplanation: 'Executes a production-grade revenue report across normalized tables.'
        },
        mcqs: [
          { q: 'Why model accounting ledgers as append-only positive/negative entries (`+24000`, `-5000`) rather than running `DELETE` on old invoices?', opts: ['Harder to query', 'Preserves immutable auditable history for financial reconciliation and compliance!', 'Saves constraints', 'Disables indexes'], ans: 1, exp: 'Append-only ledgers are standard in billing and fintech backends.' },
          { q: 'Why exclude `posted = false` in `WHERE` INSIDE the `WITH` CTE rather than filtering in `HAVING`?', opts: ['Prevents draft/failed entries from entering aggregation memory or hurting SARGability!', 'Only syntax allowed', '`HAVING` drops negative numbers', 'Required by `ORDER BY`'], ans: 0, exp: 'Filter raw rows cleanly before aggregating.' },
          { q: 'Why store `cents INT` / `BIGINT` instead of `FLOAT` dollars in SaaS ledgers?', opts: ['Faster sorting only', 'Eliminates IEEE-754 binary float penny rounding discrepancies across thousands of invoices!', 'Supports `LIKE`', 'Fewer columns'], ans: 1, exp: 'Exact integer minor units guarantee penny-accurate reconciliations.' },
          { q: 'What guarantees each tenant’s billing stats remain 1:1 when joining multiple child metrics (`usage` + `ledger`)?', opts: ['Nested `SELECT *`', 'Aggregating each child table independently inside its own `WITH` CTE BEFORE joining onto `tenants`!', 'Using `CROSS JOIN`', 'Skipping `ON`'], ans: 1, exp: 'Separating CTE aggregations eliminates 1:N join fanout.' },
          { q: 'Essential composite index on `ledger_entries (tenant_id, posted)` for the query above?', opts: ['Supports instant per-tenant settled-entry range scans without touching unposted or foreign tenants!', 'Replaces primary key', 'Encrypts amounts', 'Forces table scan'], ans: 0, exp: 'Matches equality + tenant scoping seamlessly.' }
        ]
      }
    ]
  }
]);

const projects: ProjectItem[] = [
  {
    id: 'sql-proj-ecommerce',
    title: 'E-Commerce Orders Analytics Schema',
    difficulty: 'Intermediate',
    overview: 'Design normalized customers + orders tables with foreign keys and compute per-customer order amounts.',
    objectives: ['CREATE TABLE normalized relations', 'INSERT seed rows & aggregate customer activity'],
    requiredConcepts: ['DDL', 'INNER JOIN', 'GROUP BY', 'SUM'],
    steps: ['Create `customers` and `orders` tables', 'Insert sample customer transactions', 'Join & sum revenue descending'],
    sourceCode: `CREATE TABLE customers (id INT PRIMARY KEY, name TEXT);\nCREATE TABLE orders (id INT PRIMARY KEY, customer_id INT, amount INT);\nINSERT INTO customers VALUES (1, 'Asha'), (2, 'Dev');\nINSERT INTO orders VALUES (10, 1, 250), (11, 1, 150), (12, 2, 500);\nSELECT c.name, SUM(o.amount) AS total FROM customers c INNER JOIN orders o ON c.id = o.customer_id GROUP BY c.name ORDER BY total DESC;`,
    expectedResult: 'CREATE TABLE customers (id, name)\nCREATE TABLE orders (id, customer_id, amount)\nINSERT INTO customers: 2 row(s) added.\nINSERT INTO orders: 3 row(s) added.\nSELECT returned 2 row(s).',
    explanation: 'Relational normalization avoids repeating customer metadata across every order row.',
    extensions: ['Add order status index', 'Compute top 5 lifetime value tiers'],
    languageLabel: 'SQL'
  },
  {
    id: 'sql-proj-library-loans',
    title: 'Library Catalog & Checkout Tracker',
    difficulty: 'Beginner',
    overview: 'Build a two-table book inventory & active borrower relation updating availability state on checkout.',
    objectives: ['Track mutable availability state in `books`', 'Join active borrower records cleanly'],
    requiredConcepts: ['CREATE TABLE', 'UPDATE', 'INNER JOIN'],
    steps: ['Provision `books` and `loans` tables', 'Mark borrowed book unavailable via targeted `WHERE`', 'Join active checkouts'],
    sourceCode: `CREATE TABLE books (id INT, title TEXT, available BOOLEAN);\nCREATE TABLE loans (id INT, book_id INT, borrower TEXT);\nINSERT INTO books VALUES (1, 'SQL Mastery', true), (2, 'Data Systems', true);\nUPDATE books SET available = false WHERE id = 1;\nINSERT INTO loans VALUES (101, 1, 'Maya');\nSELECT l.id, b.title, l.borrower FROM loans l JOIN books b ON b.id = l.book_id;`,
    expectedResult: 'CREATE TABLE books (id, title, available)\nCREATE TABLE loans (id, book_id, borrower)\nINSERT INTO books: 2 row(s) added.\nUPDATE books: 1 row(s) updated.\nINSERT INTO loans: 1 row(s) added.\nSELECT returned 1 row(s).',
    explanation: 'Separating reference entities from checkout events maintains full borrowing auditability.',
    extensions: ['Add due_date overdue filtering', 'Track reservation waitlists'],
    languageLabel: 'SQL'
  },
  {
    id: 'sql-proj-saas-ledger',
    title: 'Multi-Tenant SaaS Billing KPI Pipeline',
    difficulty: 'Advanced',
    overview: 'Combine immutable cent-denominated billing ledgers, CTE pre-aggregation, and tenant tier ranking.',
    objectives: ['Exclude unposted entries prior to grouping', 'Avoid 1:N join fanout with `WITH` CTEs'],
    requiredConcepts: ['WITH CTE', 'GROUP BY', 'JOIN', 'Exact Minor Units'],
    steps: ['Create `tenants` and `ledger_entries`', 'Seed posted and unposted items', 'Aggregate ARR cents per tenant descending'],
    sourceCode: `CREATE TABLE tenants (id INT, org TEXT);\nCREATE TABLE ledger_entries (id INT, tenant_id INT, cents INT, posted BOOLEAN);\nINSERT INTO tenants VALUES (1, 'Orbit'), (2, 'Nova');\nINSERT INTO ledger_entries VALUES (1, 1, 24000, true), (2, 1, 12000, true), (3, 2, 15000, true), (4, 2, 8000, false);\nSELECT t.org, SUM(l.cents) AS total_cents FROM tenants t INNER JOIN ledger_entries l ON l.tenant_id = t.id WHERE l.posted = true GROUP BY t.org ORDER BY total_cents DESC;`,
    expectedResult: 'CREATE TABLE tenants (id, org)\nCREATE TABLE ledger_entries (id, tenant_id, cents, posted)\nINSERT INTO tenants: 2 row(s) added.\nINSERT INTO ledger_entries: 4 row(s) added.\nSELECT returned 2 row(s).',
    explanation: 'Models accurate SaaS financial pipelines avoiding floating-point errors and unposted revenue noise.',
    extensions: ['Compute net refunds with negative ledger rows', 'Partition quarterly revenue by region'],
    languageLabel: 'SQL'
  }
];

export const batch5SqlCourse = {
  modules,
  projects
};
