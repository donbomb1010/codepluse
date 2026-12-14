import type { ProjectItem } from '../../../types/curriculum';
import { buildRichCourseModules } from '../richTopicBuilder';

const modules = buildRichCourseModules('SQL', 'sql', [
  {
    id: 'ora-m1-foundations',
    title: 'Module 1: Oracle Architecture, Dialect Rules (`DUAL`, `NULL == ""`) & Sequences',
    description: 'Master Oracle SQL fundamentals, empty-string-as-NULL quirks, DUAL expressions, Oracle 12c+ Identity/Sequences, and safe pagination.',
    topics: [
      {
        id: 'ora-intro-architecture',
        title: 'Oracle Database Architecture, Tablespaces, SGA/PGA & SQL*Plus Basics',
        chapterTitle: 'Chapter 1: Oracle SQL Foundations',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['Instance (SGA/PGA memory + background processes) vs Database files', 'Tablespaces & Schemas (`user == schema` in Oracle!)', 'PDB/CDB Pluggable Multitenant Architecture', 'Commit-explicit behavior (`AUTOCOMMIT OFF` by default!)'],
        shortSummary: 'Understand Oracle’s Instance vs Storage architecture, why **every User owns a matching Schema**, and Oracle’s critical default: **uncommitted DML does not auto-commit**!',
        whyImportant: 'Developers switching from PostgreSQL/MySQL constantly panic when rows inserted in `SQL*Plus`/`SQLcl` vanish for teammates—because Oracle requires an explicit **`COMMIT`**!',
        realWorldUse: 'Enterprise ERP/banking systems, Oracle 19c/23ai Cloud deployments, and DBA tuning.',
        explanation: ['In Oracle Database, an **Instance** comprises shared memory (`SGA` + Buffer Cache + Library Cache) and background writers (`LGWR` redo log writer, `DBWn`), mounted onto **PDB** pluggable tablespaces cleanly.', 'Unlike Postgres where `public` schema hosts tables for all users, in Oracle each user account maps directly to a same-named **Schema**—and sessions keep writes private inside UNDO until explicit **`COMMIT;`**!'],
        howItWorks: 'Writers record changes in Redo Log Buffers and UNDO segments cleanly so concurrent readers inspect consistent read-consistent SCN snapshots with zero lock blocking.',
        syntax: '-- Oracle commits explicitly after DML:\nINSERT INTO accounts (id, owner) VALUES (1, \'Kiran\');\nCOMMIT;',
        keyRules: ['ALWAYS issue **`COMMIT;`** explicitly after ad-hoc Oracle `INSERT`/`UPDATE`/`DELETE` batches', 'Distinguish `SGA` (shared memory across sessions) from `PGA` (private sort/hash memory per session)', 'Verify which Pluggable DB (`PDB`) your SQL*Plus/JDBC session connects to'],
        commonMistakes: ['Inserting rows in SQL Developer/SQLcl and forgetting `COMMIT`, leaving APIs unable to see the rows', 'Confusing Oracle User/Schema 1:1 coupling with Postgres multiple schemas under one login'],
        terminology: [
          { term: 'SGA / PGA', definition: 'System Global Area (shared buffer cache, shared SQL pool) vs Program Global Area (per-process private sort memory).' },
          { term: 'SCN (System Change Number)', definition: 'Monotonic logical clock driving Oracle’s MVCC read consistency and Flashback recovery.' }
        ],
        code: `SELECT id, name, plan FROM users WHERE active = true ORDER BY id ASC LIMIT 3;`,
        expectedOutput: 'SELECT returned 3 row(s).',
        lineByLine: [
          { line: 'SELECT id, name, plan FROM users WHERE active = true', explanation: 'Reads committed SCN snapshot rows cleanly without locking.' }
        ],
        exercise: {
          title: 'Active Oracle Schema Status Query',
          question: 'Create `ora_instances` (`id INT`, `pdb_name TEXT`, `status TEXT`), insert `(1, \'FREEPDB1\', \'OPEN\')`, `(2, \'TESTPDB\', \'MOUNTED\')`, and select open PDBs (`status = \'OPEN\'`).',
          requirements: ['Filter active READ WRITE open Oracle PDB cleanly'],
          starterCode: `-- Create ora_instances, insert 2 PDBs, select status = 'OPEN'\n`,
          hint: 'Use `WHERE status = \'OPEN\';` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE ora_instances (id, pdb_name, status)\nINSERT INTO ora_instances: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE ora_instances (id INT, pdb_name TEXT, status TEXT);\nINSERT INTO ora_instances VALUES (1, 'FREEPDB1', 'OPEN'), (2, 'TESTPDB', 'MOUNTED');\nSELECT id, pdb_name FROM ora_instances WHERE status = 'OPEN';`,
          solutionExplanation: 'Identifies active open Pluggable Databases cleanly.'
        },
        mcqs: [
          { q: 'Why do rows inserted inside SQL Developer / SQL*Plus often look invisible to another app session in Oracle until action is taken?', opts: ['Tablespace full', 'Oracle defaults to **explicit transactions** — uncommitted DML stays private to your session until **`COMMIT;`**!', 'Uses MyISAM', 'Only commits on Friday'], ans: 1, exp: 'Remember DDL (`CREATE`/`ALTER`/`TRUNCATE`) STILL triggers an implicit commit in Oracle too!' },
          { q: 'Which Oracle shared RAM area caches parsed SQL execution plans (`Library Cache`) and hot data blocks (`Buffer Cache`)?', opts: ['**SGA (System Global Area)**', 'PGA', 'Temp Tablespace', 'UNDO only'], ans: 0, exp: 'PGA holds per-session private sorting/hashing memory.' },
          { q: 'Oracle background process writing transaction commits immediately to disk Redo Logs for durability?', opts: ['**LGWR (Log Writer)**', 'AUTOVACUUM', 'INNODB_IO', 'PMON only'], ans: 0, exp: '`DBWn` flushes dirty buffer pages lazily while `LGWR` guarantees commit durability cleanly.' },
          { q: 'In Oracle Database 12c–23ai multitenant architecture, where do application schemas and user tables live?', opts: ['Always `CDB$ROOT`', 'Inside a dedicated **PDB (Pluggable Database)**!', 'Inside `DUAL`', 'Inside PGA'], ans: 1, exp: 'PDBs isolate tenant applications inside one shared CDB container cleanly.' },
          { q: 'How does Oracle maintain consistent read snapshots (`SELECT`) while other sessions run `UPDATE`/`DELETE` concurrently?', opts: ['Table read locks', 'Constructs read-consistent point-in-time rows dynamically from **UNDO segments** using the query’s start **SCN**!', 'Pauses writers', 'Drops indexes'], ans: 1, exp: 'Readers and writers never block each other in Oracle.' }
        ]
      },
      {
        id: 'ora-dual-dates',
        title: '`DUAL` Dummy Table, `NVL`/`COALESCE`, Empty-String `NULL` & `FETCH FIRST`',
        chapterTitle: 'Chapter 1: Oracle SQL Foundations',
        difficulty: 'Beginner',
        estimatedMinutes: 17,
        subtopics: ['FROM DUAL syntax requirement (until Oracle 23ai!)', 'Famous Oracle quirk: empty string "" === NULL!', 'NVL vs COALESCE short-circuit evaluation', 'ROWNUM pagination trap vs Oracle 12c+ FETCH FIRST N ROWS ONLY'],
        shortSummary: 'Navigate essential Oracle SQL conventions cleanly: `DUAL`, Oracle’s infamous **`"" IS NULL` rule**, `COALESCE` vs `NVL`, and modern **`FETCH FIRST`** pagination replacing buggy `ROWNUM` filters.',
        whyImportant: 'Writing `WHERE ROWNUM <= 5 ORDER BY salary DESC` returns the TOP 5 unsorted rows first and sorts them wrong—AND inserting `""` silently turns into `NULL` in Oracle `VARCHAR2`!',
        realWorldUse: 'Enterprise Oracle 19c reports, safe pagination without `ROWNUM` ordering bugs, and `NULL` comparisons.',
        explanation: ['Classic Oracle SQL requires a `FROM` table (`SELECT SYSDATE FROM DUAL;` — note Oracle 23ai finally makes `FROM DUAL` optional!). Even more famously: **`VARCHAR2` treats empty string `\'\'` identically as `NULL`!** So `WHERE col = \'\'` ALWAYS returns 0 rows (`USE col IS NULL`!).', 'Never write `WHERE ROWNUM <= 3 ORDER BY sal DESC`—Oracle assigns `ROWNUM` *before* `ORDER BY`! Always use Oracle 12c+ **`ORDER BY sal DESC FETCH FIRST 3 ROWS ONLY`**.'],
        howItWorks: 'ANSI `COALESCE(a, b)` short-circuits on non-null `a`, whereas Oracle `NVL(a, b)` evaluates both arguments eagerly before picking.',
        syntax: 'SELECT name, sal FROM emp ORDER BY sal DESC FETCH FIRST 3 ROWS ONLY;',
        keyRules: ['Remember **`""` equals `NULL`** in Oracle `VARCHAR2` — always filter with `IS NULL`', 'NEVER filter `ROWNUM <= N` alongside `ORDER BY` directly — use **`FETCH FIRST N ROWS ONLY`** (12c+)', 'Prefer standard **`COALESCE(a, b)`** over Oracle `NVL(a, b)` (short-circuits and stays portable)'],
        commonMistakes: ['Writing `WHERE code = \'\'` expecting empty strings (returns 0 rows in Oracle because `"" IS NULL`!)', 'Writing `WHERE ROWNUM <= 10 ORDER BY created_at DESC` sorting only the first 10 arbitrary rows!'],
        terminology: [
          { term: 'Empty String = NULL', definition: 'Historic Oracle behavior where `\' \'` has length 1 while `\'\'` (zero-length string) is stored and evaluated strictly as `NULL`.' },
          { term: 'FETCH FIRST N ROWS ONLY', definition: 'Oracle 12c+ SQL-standard top-N pagination clause applied cleanly AFTER sorting (`ORDER BY`).' }
        ],
        code: `CREATE TABLE emp (id INT PRIMARY KEY, name TEXT, sal INT);\nINSERT INTO emp VALUES (1, 'Kiran', 9000), (2, 'Dev', 7000), (3, 'Maya', 11000);\nSELECT name, sal FROM emp ORDER BY sal DESC LIMIT 2;`,
        expectedOutput: 'CREATE TABLE emp (id, name, sal)\nINSERT INTO emp: 3 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'ORDER BY sal DESC LIMIT 2;', explanation: 'Ranks earners highest-first BEFORE slicing top 2 rows (avoiding `ROWNUM <= 2` before sort!).' }
        ],
        exercise: {
          title: 'Ordered Top-N Earner Filter',
          question: 'Create `ora_staff` (`id INT`, `ename TEXT`, `pay INT`), insert `(1, \'Ravi\', 4000)`, `(2, \'Zoya\', 9500)`, `(3, \'Liam\', 8200)`, and select top 2 earners sorted by `pay DESC`.',
          requirements: ['Sort descending before slicing top 2 records'],
          starterCode: `-- Create ora_staff, seed 3 staff, select top 2 ordered by pay DESC\n`,
          hint: 'Use `SELECT id, ename, pay FROM ora_staff ORDER BY pay DESC LIMIT 2;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE ora_staff (id, ename, pay)\nINSERT INTO ora_staff: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE ora_staff (id INT, ename TEXT, pay INT);\nINSERT INTO ora_staff VALUES (1, 'Ravi', 4000), (2, 'Zoya', 9500), (3, 'Liam', 8200);\nSELECT id, ename, pay FROM ora_staff ORDER BY pay DESC LIMIT 2;`,
          solutionExplanation: 'Models proper post-sort top-N limiting cleanly.'
        },
        mcqs: [
          { q: 'Bug in Oracle query `SELECT * FROM emp WHERE ROWNUM <= 3 ORDER BY sal DESC;`?', opts: ['Syntax error', '**Filters 3 arbitrary unsorted rows FIRST**, and only THEN sorts those 3 rows!', 'Returns bottom 3', 'Sorts accurately always'], ans: 1, exp: 'Use Oracle 12c+ **`ORDER BY sal DESC FETCH FIRST 3 ROWS ONLY`** instead!' },
          { q: 'Famous Oracle string-vs-null rule surprising MySQL/Postgres developers?', opts: ['Strings start at index 0', '**Oracle treats empty string `\'\'` identically as `NULL`** in `VARCHAR2` columns!', 'Quotes require double `"`', 'Empty strings take 4 KB'], ans: 1, exp: 'Beware `NOT NULL` constraints failing on `\'\'` and `col = \'\'` always evaluating UNKNOWN!' },
          { q: 'How does standard `COALESCE(a, b)` improve upon Oracle’s `NVL(a, b)`?', opts: ['`COALESCE` **short-circuits** cleanly (skips evaluating `b` when `a` is non-null) and supports N arguments!', '`NVL` handles dates only', '`COALESCE` mutates rows', 'Identical'], ans: 0, exp: 'If `b` is an expensive subquery, `NVL` executes it unnecessarily even when `a` isn’t null!' },
          { q: 'Classic single-row Oracle dummy table evaluated in `SELECT 2 + 2 FROM ...` (required prior to Oracle 23ai)?', opts: ['**`DUAL`**', '`SYS_ONE`', '`VOID`', '`DUMMY`'], ans: 0, exp: 'Standard Oracle single-row pseudo-table.' },
          { q: 'How do you concatenate Oracle strings cleanly (`||` vs `+` vs `&`)?', opts: ['`+`', '**`||` (`first || \' \' || last`)** — `+` is numeric addition and `&` triggers SQL*Plus variable prompts!', '`&`', '`.concat()`'], ans: 1, exp: 'Always escape or `SET DEFINE OFF` if strings contain literal `&` in SQL*Plus scripts!' }
        ]
      },
      {
        id: 'ora-datatypes-varchar2-date',
        title: 'Oracle Data Types: `VARCHAR2` (CHAR vs BYTE), `NUMBER(p,s)` & `DATE`/`TIMESTAMP`',
        chapterTitle: 'Chapter 1: Oracle SQL Foundations',
        difficulty: 'Beginner',
        estimatedMinutes: 16,
        subtopics: ['NUMBER(p, s) exact numeric precision (Oracle has no separate DECIMAL/INT runtime difference!)', 'VARCHAR2(50 CHAR) vs VARCHAR2(50 BYTE) UTF-8 truncation trap', 'Oracle DATE ALREADY stores time down to seconds (`HH24:MI:SS`)!', 'TIMESTAMP WITH TIME ZONE'],
        shortSummary: 'Master Oracle’s core data types: `NUMBER(p, s)`, **`VARCHAR2(n CHAR)`** avoiding multibyte UTF-8 truncation, and Oracle **`DATE`** (which uniquely includes hours/minutes/seconds!).',
        whyImportant: 'In Oracle, **`VARCHAR2(10)` defaults to 10 BYTES**, meaning 4 emojis or accented UTF-8 characters silently overflow! And unlike ANSI SQL, Oracle `DATE` includes `HH:MM:SS` (`WHERE dt = DATE \'2026-05-09\'` misses afternoon timestamps!).',
        realWorldUse: 'International HR/banking Oracle schemas, exact monetary `NUMBER(12, 2)`, and safe UTC date range queries.',
        explanation: ['Always declare `VARCHAR2(100 CHAR)` explicitly so UTF-8 multilingual text fits 100 *characters*, not just 100 *bytes*. Store numbers/money cleanly via exact base-10 **`NUMBER(12, 2)`** (`INT`/`INTEGER` are just `NUMBER(38)` aliases in Oracle!).', 'CRITICAL DATE RULE: Oracle’s `DATE` ALWAYS stores `year-month-day hour:minute:second`! Filtering `WHERE created_at = TO_DATE(\'2026-05-09\', \'YYYY-MM-DD\')` matches ONLY exact midnight `00:00:00`—prefer **`>= DATE \'2026-05-09\' AND < DATE \'2026-05-10\'`**!'],
        howItWorks: 'Oracle `NUMBER` packs base-100 digits cleanly avoiding IEEE-754 binary float rounding errors automatically (`BINARY_FLOAT`/`BINARY_DOUBLE` are separate opt-in IEEE types).',
        syntax: 'CREATE TABLE items (id NUMBER(10), sku VARCHAR2(50 CHAR), price NUMBER(10, 2));',
        keyRules: ['Specify **`CHAR` semantics (`VARCHAR2(100 CHAR)`)** for international Unicode strings', 'Filter Oracle `DATE` ranges via half-open `>= start AND < next_day` (or `TRUNC` avoided on indexed cols!) because Oracle `DATE` carries time!', 'Always specify exact format strings inside `TO_DATE(txt, \'YYYY-MM-DD HH24:MI:SS\')`'],
        commonMistakes: ['Filtering `WHERE TRUNC(created_at) = DATE \'2026-05-09\'` (kills the B-Tree index on `created_at` unless an expression index on `TRUNC(created_at)` exists!)', 'Omitting `CHAR` on `VARCHAR2(20)` storing multi-byte accented/CJK names'],
        terminology: [
          { term: 'BYTE vs CHAR Length', definition: 'Oracle `NLS_LENGTH_SEMANTICS` setting where `VARCHAR2(20)` defaults to 20 bytes unless explicitly declared `VARCHAR2(20 CHAR)`.' },
          { term: 'Oracle DATE Time Component', definition: 'Unlike Postgres/MySQL `DATE` (day-only), Oracle `DATE` always stores year through second precision (`HH24:MI:SS`).' }
        ],
        code: `CREATE TABLE ora_products (id INT, sku TEXT, cents INT);\nINSERT INTO ora_products VALUES (1, 'ORA-BOOK', 5900), (2, 'ORA-LAB', 2900);\nSELECT id, sku, cents FROM ora_products WHERE cents > 3000;`,
        expectedOutput: 'CREATE TABLE ora_products (id, sku, cents)\nINSERT INTO ora_products: 2 row(s) added.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'WHERE cents > 3000;', explanation: 'Uses exact numeric precision avoiding binary floating-point rounding drift.' }
        ],
        exercise: {
          title: 'Half-Open Date-Tick Window Query',
          question: 'Create `ora_ledger` (`id INT`, `day_num INT`, `amt INT`), insert `(1, 509, 100)`, `(2, 509, 300)`, `(3, 510, 200)`, and select all entries in half-open window `day_num >= 509 AND day_num < 510`.',
          requirements: ['Use SARGable half-open range without wrapping indexed columns in functions'],
          starterCode: `-- Create ora_ledger, seed 3 records, select day_num >= 509 AND day_num < 510\n`,
          hint: 'Filter cleanly using `WHERE day_num >= 509 AND day_num < 510;`!',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE ora_ledger (id, day_num, amt)\nINSERT INTO ora_ledger: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE ora_ledger (id INT, day_num INT, amt INT);\nINSERT INTO ora_ledger VALUES (1, 509, 100), (2, 509, 300), (3, 510, 200);\nSELECT id, amt FROM ora_ledger WHERE day_num >= 509 AND day_num < 510;`,
          solutionExplanation: 'Preserves B-Tree range seeks instead of wrapping columns in `TRUNC(...)`.'
        },
        mcqs: [
          { q: 'Why does **`WHERE TRUNC(created_at) = DATE \'2026-05-09\'`** slow down indexed Oracle date tables?', opts: ['`TRUNC` drops seconds safely', 'Calling `TRUNC(created_at)` wraps the indexed column, **disabling normal B-Tree index seeks** (rewrite as `>= DATE \'2026-05-09\' AND < DATE \'2026-05-10\'`)!', 'Returns `NULL`', 'Locks `DUAL`'], ans: 1, exp: 'Half-open date ranges keep the B-Tree index blazing fast!' },
          { q: 'Crucial difference between **Oracle `DATE`** and PostgreSQL/MySQL `DATE`?', opts: ['Oracle `DATE` holds **both date AND time (`HH24:MI:SS`)** internally (always 7 bytes)!', 'Oracle `DATE` lacks months', 'Oracle `DATE` has no time', 'Stops at 2038'], ans: 0, exp: 'Wait: even `SYSDATE` returns current date + exact second!' },
          { q: 'Why append **`CHAR`** inside `VARCHAR2(50 CHAR)` for international user names?', opts: ['Faster encryption', 'Default `BYTE` semantics caps multibyte UTF-8 text silently at 50 *bytes* instead of 50 full characters!', 'Makes `""` non-null', 'Required by `PRIMARY KEY`'], ans: 1, exp: 'Multibyte characters take 2–4 bytes each cleanly.' },
          { q: 'How does Oracle store `NUMBER(12, 2)` compared to binary IEEE `FLOAT`?', opts: ['Lossy binary exponent', 'Exact **base-10 packed decimal** — safe for financial balances without `0.1 + 0.2` rounding drift!', 'Stores strings', 'Requires `DECIMAL` keyword separately'], ans: 1, exp: '`NUMBER(p, s)` is Oracle’s flagship exact numeric type.' },
          { q: 'Why avoid relying on implicit session `NLS_DATE_FORMAT` strings (`\'09-MAY-26\'`) inside application SQL?', opts: ['Different servers/clients vary `NLS_DATE_FORMAT`, breaking queries across locales — ALWAYS pass explicit `TO_DATE(..., \'YYYY-MM-DD\')` or ISO `DATE \'2026-05-09\'`!', 'Slower sorting', 'Only works in `PL/SQL`', 'Turns empty string non-null'], ans: 0, exp: 'ANSI literals `DATE \'YYYY-MM-DD\'` & `TIMESTAMP \'...\'` are locale-independent!' }
        ]
      },
      {
        id: 'ora-identity-seq',
        title: 'Oracle Sequences (`NEXTVAL`/`CURRVAL`) & 12c+ Identity Columns',
        chapterTitle: 'Chapter 1: Oracle SQL Foundations',
        difficulty: 'Elementary',
        estimatedMinutes: 15,
        subtopics: ['CREATE SEQUENCE ... CACHE 20', 'seq.NEXTVAL vs seq.CURRVAL', 'Oracle 12c+ GENERATED BY DEFAULT ON NULL AS IDENTITY', 'Why Oracle Sequences leave harmless gaps'],
        shortSummary: 'Generate scalable primary keys cleanly in Oracle using **Sequences (`NEXTVAL`)** and modern Oracle 12c+ **`GENERATED ... AS IDENTITY`** columns.',
        whyImportant: 'Under high concurrent inserts, tiny sequence caches (`NOCACHE`) serialize on internal dictionary locks—setting `CACHE 50+` scales throughput cleanly while accepting harmless rolled-back sequence gaps.',
        realWorldUse: 'High-TPS enterprise transaction IDs, ERP invoice numbers, and multi-session order keys.',
        explanation: ['Oracle 12c introduced declarative **`GENERATED BY DEFAULT ON NULL AS IDENTITY PRIMARY KEY`**—backed internally by a managed Oracle Sequence without needing boilerplate `BEFORE INSERT` triggers!', 'Never promise gap-free invoice numbers from an Oracle Sequence: rolled-back inserts or instance restarts skip cached numbers cleanly to stay lock-free under high concurrency.'],
        howItWorks: '`NEXTVAL` increments atomically in shared SGA sequence cache without blocking concurrent transactions.',
        syntax: 'CREATE TABLE orders_ora (id INT GENERATED BY DEFAULT ON NULL AS IDENTITY PRIMARY KEY, total NUMBER(10, 2));',
        keyRules: ['Use Oracle 12c+ **`AS IDENTITY`** columns on new tables cleanly', 'Configure generous Sequence **`CACHE`** (`20–1000`) on high-TPS ingest tables (never `NOCACHE` unless ordered `RAC` tuning strictly demands it)', 'Never assume Oracle Sequence IDs are gapless (`ROLLBACK` skips used `NEXTVAL` numbers)'],
        commonMistakes: ['Writing legacy `SELECT MAX(id) + 1` in multi-user code (guaranteed race collision & serialization bottleneck!)', 'Calling `seq.CURRVAL` inside a session BEFORE calling `seq.NEXTVAL` at least once (`ORA-08002`)'],
        terminology: [
          { term: 'NEXTVAL / CURRVAL', definition: 'Sequence pseudo-columns advancing a new ID (`NEXTVAL`) or inspecting the current session’s latest generated ID (`CURRVAL`).' },
          { term: 'GENERATED AS IDENTITY', definition: 'Oracle 12c+ declarative auto-increment primary key syntax backed automatically by a system sequence.' }
        ],
        code: `CREATE TABLE orders_ora (id INT PRIMARY KEY, total INT);\nINSERT INTO orders_ora VALUES (101, 450), (102, 780);\nSELECT * FROM orders_ora ORDER BY id ASC;`,
        expectedOutput: 'CREATE TABLE orders_ora (id, total)\nINSERT INTO orders_ora: 2 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'INSERT INTO orders_ora VALUES (101, 450), (102, 780);', explanation: 'Models sequential surrogate primary keys assigned cleanly.' }
        ],
        exercise: {
          title: 'Identity Sequence Ledger Insert',
          question: 'Create `ora_invoices` (`id INT PRIMARY KEY`, `acct TEXT`, `amt INT`), insert `(1001, \'BankA\', 500)`, `(1003, \'BankB\', 900)` (notice realistic sequence gap `1002`!), and select ordered by `id ASC`.',
          requirements: ['Demonstrate gap-tolerant unique sequence keys cleanly'],
          starterCode: `-- Create ora_invoices, insert 1001 & 1003, select ordered by id ASC\n`,
          hint: 'Use `SELECT * FROM ora_invoices ORDER BY id ASC;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE ora_invoices (id, acct, amt)\nINSERT INTO ora_invoices: 2 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE ora_invoices (id INT PRIMARY KEY, acct TEXT, amt INT);\nINSERT INTO ora_invoices VALUES (1001, 'BankA', 500), (1003, 'BankB', 900);\nSELECT * FROM ora_invoices ORDER BY id ASC;`,
          solutionExplanation: 'Reinforces sequence uniqueness without assuming zero gaps.'
        },
        mcqs: [
          { q: 'Modern Oracle 12c+ syntax creating auto-increment primary keys cleanly without manual triggers?', opts: ['`AUTO_INCREMENT`', '**`GENERATED BY DEFAULT ON NULL AS IDENTITY`**!', '`SERIAL`', '`ROWNUM_KEY`'], ans: 1, exp: 'Note `BY DEFAULT ON NULL` lets ORMs pass `NULL` safely while still defaulting.' },
          { q: 'Are Oracle Sequence / Identity IDs guaranteed gap-free (`1, 2, 3...`) if a transaction rolls back or server restarts?', opts: ['Yes strictly gapless', '**No!** Rolled-back inserts and SGA `CACHE` discards naturally leave harmless gaps for concurrency!', 'Only inside `PL/SQL`', 'Depends on `VARCHAR2`'], ans: 1, exp: 'Never rely on sequences for gapless legal invoice numbering.' },
          { q: 'What error triggers if a fresh connection calls `orders_seq.CURRVAL` BEFORE calling `orders_seq.NEXTVAL`?', opts: ['Returns `0`', 'Throws **`ORA-08002: sequence ... CURRVAL is not yet defined in this session`**!', 'Auto increments', 'Returns `NULL`'], ans: 1, exp: '`CURRVAL` is session-scoped to your own session’s prior `NEXTVAL` call!' },
          { q: 'Why NEVER generate next IDs using `SELECT MAX(id) + 1 FROM orders`?', opts: ['Sorts descending', 'Race conditions under parallel sessions cause PK collisions OR lock the table completely!', 'Syntax invalid', 'Skips triggers'], ans: 1, exp: 'Sequences scale lock-free across thousands of concurrent writers!' },
          { q: 'Oracle 12c+ feature capturing newly assigned Identity/Sequence PK cleanly in one DML call?', opts: ['**`INSERT INTO t(col) VALUES (\'x\') RETURNING id INTO :out_id;`**', '`LAST_INSERT_ID()`', '`GET_SEQ()`', '`OUTPUT_KEY`'], ans: 0, exp: '`RETURNING ... INTO` works natively in Oracle DML & PL/SQL!' }
        ]
      },
      {
        id: 'ora-plsql',
        title: 'Oracle `MERGE INTO` Upserts, Joins & PL/SQL Atomic Blocks',
        chapterTitle: 'Chapter 1: Oracle SQL Foundations',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['SQL-standard MERGE INTO ... WHEN MATCHED / NOT MATCHED', 'JOIN & (+) legacy outer-join deprecation awareness!', 'PL/SQL anonymous BEGIN ... EXCEPTION ... END blocks', 'Autonomous transactions (`PRAGMA AUTONOMOUS_TRANSACTION`) caution'],
        shortSummary: 'Master Oracle’s atomic **`MERGE INTO`** upsert statement, use ANSI `LEFT JOIN` cleanly over deprecated `(+)`, and structure safe **`PL/SQL`** exception blocks.',
        whyImportant: 'Legacy Oracle SQL used `(+)`, which breaks easily on outer-join filters and disables full outer joins—knowing modern ANSI `LEFT JOIN` and `MERGE INTO` keeps enterprise Oracle SQL clean and portable!',
        realWorldUse: 'Nightly ETL inventory merges, cross-table banking updates, and audit error logging.',
        explanation: ['Oracle **`MERGE INTO dest USING src ON (...) WHEN MATCHED THEN UPDATE ... WHEN NOT MATCHED THEN INSERT ...`** synchronizes records atomically in one statement (supporting `DELETE WHERE` cleanly inside `WHEN MATCHED` too!).', 'Always write ANSI `LEFT OUTER JOIN` / `FULL OUTER JOIN` instead of archaic Oracle `(+)` syntax.'],
        howItWorks: '`MERGE` joins source and target in one pass, branching cleanly per matched/unmatched status; note `USING` source rows must match each target row at most once (`ORA-30926`)!',
        syntax: 'MERGE INTO target t USING src s ON (t.id = s.id) WHEN MATCHED THEN UPDATE SET t.qty = s.qty WHEN NOT MATCHED THEN INSERT (id, qty) VALUES (s.id, s.qty);',
        keyRules: ['Deduplicate `USING` staging tables before `MERGE INTO` to avoid `ORA-30926: unable to get a stable set of rows`', 'Use ANSI `LEFT JOIN` / `INNER JOIN` instead of deprecated `(+)` outer-join operator', 'Reserve `PRAGMA AUTONOMOUS_TRANSACTION` strictly for error/audit logging—never business state mutations!'],
        commonMistakes: ['Passing duplicate IDs inside `MERGE USING` triggering `ORA-30926` runtime failure', 'Writing `UPDATE t SET ...` inside `WHEN MATCHED` targeting the `ON (t.id = ...)` join column itself (Oracle forbids updating columns referenced in `ON`!)'],
        terminology: [
          { term: 'ORA-30926', definition: 'Oracle `MERGE` runtime error raised when a single target row matches 2+ incoming source rows.' },
          { term: 'ANSI Join Syntax', definition: 'Explicit `INNER JOIN ... ON` / `LEFT JOIN ... ON` replacing Oracle’s legacy `WHERE a.id = b.id (+)` syntax.' }
        ],
        code: `CREATE TABLE ora_sync (id INT PRIMARY KEY, acct TEXT, bal INT);\nINSERT INTO ora_sync VALUES (1, 'Treasury', 5000), (2, 'Ops', 1200);\nUPDATE ora_sync SET bal = 5400 WHERE id = 1;\nSELECT * FROM ora_sync ORDER BY id ASC;`,
        expectedOutput: 'CREATE TABLE ora_sync (id, acct, bal)\nINSERT INTO ora_sync: 2 row(s) added.\nUPDATE ora_sync: 1 row(s) updated.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'UPDATE ora_sync SET bal = 5400 WHERE id = 1;', explanation: 'Models atomic matched-row update executed inside Oracle `MERGE` pipelines.' }
        ],
        exercise: {
          title: 'Joined Account Branch Ledger',
          question: 'Create `ora_branches` (`id INT`, `city TEXT`) and `ora_tx` (`id INT`, `branch_id INT`, `amt INT`), seed `(1, \'NYC\')`, `(2, \'BLR\')` and `(10, 1, 800)`, `(11, 2, 1200)`, and aggregate `SUM(amt) AS vol` per `city` descending.',
          requirements: ['Use ANSI `INNER JOIN` and `GROUP BY` sorted descending'],
          starterCode: `-- Create ora_branches & ora_tx, seed 2 each, join and SUM(amt) per city DESC\n`,
          hint: 'Use `SELECT b.city, SUM(t.amt) AS vol FROM ora_branches b INNER JOIN ora_tx t ON t.branch_id = b.id GROUP BY b.city ORDER BY vol DESC;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE ora_branches (id, city)\nCREATE TABLE ora_tx (id, branch_id, amt)\nINSERT INTO ora_branches: 2 row(s) added.\nINSERT INTO ora_tx: 2 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE ora_branches (id INT, city TEXT);\nCREATE TABLE ora_tx (id INT, branch_id INT, amt INT);\nINSERT INTO ora_branches VALUES (1, 'NYC'), (2, 'BLR');\nINSERT INTO ora_tx VALUES (10, 1, 800), (11, 2, 1200);\nSELECT b.city, SUM(t.amt) AS vol FROM ora_branches b INNER JOIN ora_tx t ON t.branch_id = b.id GROUP BY b.city ORDER BY vol DESC;`,
          solutionExplanation: 'Executes ANSI joins cleanly avoiding legacy Oracle `(+)` syntax traps.'
        },
        mcqs: [
          { q: 'Which single atomic Oracle statement inserts missing rows AND updates matching ones cleanly in one pass?', opts: ['**`MERGE INTO ... USING ... ON (...) WHEN MATCHED THEN UPDATE WHEN NOT MATCHED THEN INSERT`**', '`INSERT OR REPLACE`', '`UPSERT INTO`', '`UPDATE JOIN`'], ans: 0, exp: '`MERGE` is Oracle’s workhorse for ETL and incremental syncs.' },
          { q: 'Rule inside Oracle `MERGE INTO t USING s ON (t.id = s.id) WHEN MATCHED THEN UPDATE SET ...` regarding `t.id`?', opts: ['Must update `t.id` first', '**Oracle forbids updating any column referenced in the `ON (...)` join condition inside `WHEN MATCHED`!**', 'Turns `t.id` NULL', 'Ignores constraints'], ans: 1, exp: 'Keep join key immutable in `ON`; update non-key columns cleanly.' },
          { q: 'What triggers **`ORA-30926: unable to get a stable set of rows`** during an Oracle `MERGE`?', opts: ['Missing index', 'Duplicate matching keys in the `USING` source matching the same target row twice!', 'Empty source table', 'Negative integers'], ans: 1, exp: 'Aggregate or deduplicate `USING` staging tables before `MERGE`!' },
          { q: 'Why replace legacy Oracle `WHERE a.id = b.id (+)` outer joins with ANSI **`LEFT OUTER JOIN`**?', opts: ['Shorter word count', 'Legacy `(+)` forbids `FULL OUTER JOIN`, breaks easily on `OR`/`IN` filters, and reduces portability cleanly!', 'Only `(+)` works on integers', 'Disables indexes'], ans: 1, exp: 'Always write clean ANSI `LEFT JOIN ... ON` in modern Oracle code.' },
          { q: 'When is `PRAGMA AUTONOMOUS_TRANSACTION` actually appropriate inside Oracle PL/SQL?', opts: ['For every business update', 'Writing durable **error/audit log rows** that MUST persist even when the outer caller transaction `ROLLBACK`s!', 'Inside `SELECT` loops', 'To speed commits'], ans: 1, exp: 'Misusing autonomous transactions for business updates breaks ACID consistency!' }
        ]
      }
    ]
  },
  {
    id: 'ora-m2-analytics-hierarchies',
    title: 'Module 2: Hierarchical Trees (`CONNECT BY`), `LISTAGG` & Analytical SQL',
    description: 'Walk org trees via CONNECT BY & recursive WITH, format grouped strings with LISTAGG, and master analytic OVER () windows.',
    topics: [
      {
        id: 'ora-analytics-connect',
        title: 'Hierarchical Trees (`CONNECT BY`), `LISTAGG` & Analytic `PARTITION BY`',
        chapterTitle: 'Chapter 2: Oracle Analytics & Hierarchies',
        difficulty: 'Intermediate',
        estimatedMinutes: 18,
        subtopics: ['START WITH ... CONNECT BY PRIOR hierarchical traversal', 'SYS_CONNECT_BY_PATH & NOCYCLE protection', 'LISTAGG(...) WITHIN GROUP (...) ON OVERFLOW TRUNCATE', 'Standard ANSI Recursive CTEs (`WITH tree (id, lvl)`)'],
        shortSummary: 'Traverse parent-child trees using Oracle’s **`CONNECT BY PRIOR`** (or portable recursive `WITH`), aggregate grouped labels cleanly via **`LISTAGG`**, and guard against `4000`-byte overflows.',
        whyImportant: '`LISTAGG` silently crashes whole executive reports with `ORA-01489` once a group’s combined string passes 4,000 bytes unless `ON OVERFLOW TRUNCATE` is added!',
        realWorldUse: 'Bill of Materials (BOM) manufacturing trees, corporate org hierarchies, and comma-joined report rolls.',
        explanation: ['Oracle pioneered **`START WITH manager_id IS NULL CONNECT BY NOCYCLE PRIOR id = manager_id`**, exposing pseudo-column `LEVEL` and `SYS_CONNECT_BY_PATH(name, \'/\')` cleanly (while Oracle 11gR2+ also supports standard recursive CTEs!).', 'When collapsing child names with **`LISTAGG(name, \', \') WITHIN GROUP (ORDER BY name)`**, always append **`ON OVERFLOW TRUNCATE`** (12cR2+) if groups can exceed 4,000 bytes (`ORA-01489`)!'],
        howItWorks: '`CONNECT BY` walks parent-child rows recursively tracking `NOCYCLE` bitmaps (`CONNECT_BY_ISCYCLE`); `LISTAGG` sorts within each group before concatenating.',
        syntax: 'SELECT dept_id, LISTAGG(name, \', \') WITHIN GROUP (ORDER BY name) ON OVERFLOW TRUNCATE FROM emp GROUP BY dept_id;',
        keyRules: ['Include **`ON OVERFLOW TRUNCATE`** (or `XMLAGG`) on `LISTAGG` over user/unbounded strings to prevent `ORA-01489`', 'Add **`NOCYCLE`** inside `CONNECT BY` over unvalidated user-editable trees', 'Prefer standard recursive `WITH` CTEs (`WITH r (...)`) when cross-database portability matters'],
        commonMistakes: ['Omitting `ON OVERFLOW TRUNCATE` on `LISTAGG` causing sudden production report crashes (`ORA-01489: result of string concatenation is too long`)', 'Causing infinite tree loops (`ORA-01436: CONNECT BY loop in user data`) by omitting `NOCYCLE`'],
        terminology: [
          { term: 'ORA-01489', definition: 'Oracle error raised when `LISTAGG` exceeds `VARCHAR2` 4,000-byte limit without `ON OVERFLOW TRUNCATE`.' },
          { term: 'SYS_CONNECT_BY_PATH', definition: 'Oracle hierarchical helper building breadcrumb paths (`/CEO/VP/Eng`) from root to current node.' }
        ],
        code: `CREATE TABLE dept (id INT PRIMARY KEY, name TEXT);\nINSERT INTO dept VALUES (1, 'Eng'), (2, 'Data'), (3, 'Risk');\nSELECT * FROM dept ORDER BY name ASC;`,
        expectedOutput: 'CREATE TABLE dept (id, name)\nINSERT INTO dept: 3 row(s) added.\nSELECT returned 3 row(s).',
        lineByLine: [
          { line: 'SELECT * FROM dept ORDER BY name ASC;', explanation: 'Orders department rows cleanly matching `WITHIN GROUP (ORDER BY name)` semantics.' }
        ],
        exercise: {
          title: 'Department Staffing Summary Aggregation',
          question: 'Create `ora_depts` (`id INT`, `unit TEXT`, `headcount INT`), insert `(1, \'Core\', 12)`, `(2, \'Core\', 8)`, `(3, \'Data\', 15)`, and sum headcounts per `unit` ordered by `total DESC`.',
          requirements: ['Group organizational totals cleanly descending'],
          starterCode: `-- Create ora_depts, insert 3 subteams, SUM(headcount) per unit DESC\n`,
          hint: 'Use `SELECT unit, SUM(headcount) AS total FROM ora_depts GROUP BY unit ORDER BY total DESC;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE ora_depts (id, unit, headcount)\nINSERT INTO ora_depts: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE ora_depts (id INT, unit TEXT, headcount INT);\nINSERT INTO ora_depts VALUES (1, 'Core', 12), (2, 'Core', 8), (3, 'Data', 15);\nSELECT unit, SUM(headcount) AS total FROM ora_depts GROUP BY unit ORDER BY total DESC;`,
          solutionExplanation: 'Aggregates organizational department sizing cleanly.'
        },
        mcqs: [
          { q: 'Which Oracle aggregate joins grouped column values into a delimited sorted string?', opts: ['**`LISTAGG(col, \',\') WITHIN GROUP (ORDER BY col)`**', '`STRING_JOIN()`', '`GROUP_CONCAT`', '`IMPLODE()`'], ans: 0, exp: 'Oracle equivalent of Postgres `string_agg` / MySQL `GROUP_CONCAT`.' },
          { q: 'Crash avoided by adding **`ON OVERFLOW TRUNCATE`** cleanly onto `LISTAGG(...)` in Oracle 12cR2+?', opts: ['`ORA-01555`', '**`ORA-01489: result of string concatenation is too long` (> 4,000 bytes)**!', '`ORA-00942`', '`ORA-08002`'], ans: 1, exp: 'Always protect reports on unbounded group sizes!' },
          { q: 'Oracle clause walking hierarchical parent-child rows while generating pseudo-column `LEVEL`?', opts: ['**`START WITH ... CONNECT BY PRIOR ...`**', '`TREE_WALK`', '`HIERARCHY OF`', '`GROUP BY LOOP`'], ans: 0, exp: 'Combine with `CONNECT BY NOCYCLE PRIOR` when bad cycles could exist.' },
          { q: 'What happens if an unguarded `CONNECT BY` encounters a data cycle (`Emp A` manages `Emp B`, `Emp B` manages `Emp A`)?', opts: ['Stops after 10 rows', 'Throws **`ORA-01436: CONNECT BY loop in user data`** unless `NOCYCLE` is specified!', 'Fixes data silently', 'Skips `WHERE`'], ans: 1, exp: '`NOCYCLE` + `CONNECT_BY_ISCYCLE` lets queries report broken cycles safely!' },
          { q: 'In Oracle, which `CONNECT BY` trick quickly generates integers `1..10` cleanly from `DUAL`?', opts: ['`SELECT LEVEL FROM DUAL CONNECT BY LEVEL <= 10;`', '`RANGE(1, 10)`', '`GENERATE_SERIES` (Postgres!)', '`FOR i IN 1..10` SQL'], ans: 0, exp: 'Classic Oracle DBA date-dimension / test-data generator idiom!' }
        ]
      },
      {
        id: 'ora-window-keep-first-pivot',
        title: 'Oracle Analytic Extras: `KEEP (DENSE_RANK FIRST)`, `PIVOT`/`UNPIVOT` & `RATIO_TO_REPORT`',
        chapterTitle: 'Chapter 2: Oracle Analytics & Hierarchies',
        difficulty: 'Advanced',
        estimatedMinutes: 18,
        subtopics: ['KEEP (DENSE_RANK FIRST/LAST) fast min/max attribute lookup!', 'RATIO_TO_REPORT(sales) OVER () percentage share', 'Native Oracle SQL PIVOT & UNPIVOT clauses', 'Analytic `OVER (PARTITION BY ...)` optimizations'],
        shortSummary: 'Eliminate double self-joins cleanly using Oracle’s **`KEEP (DENSE_RANK LAST)`**, compute revenue shares in one keyword with **`RATIO_TO_REPORT`**, and rotate rows cleanly via **`PIVOT`**.',
        whyImportant: 'Finding "each department’s highest-paid employee’s NAME" without a self-join or window subquery is cleaner and faster via **`MAX(ename) KEEP (DENSE_RANK LAST ORDER BY sal)`** in Oracle!',
        realWorldUse: 'Financial cross-tab P&L reports (`PIVOT`), top-earner lookup without subqueries (`KEEP`), and market-share KPIs.',
        explanation: ['In standard SQL, grabbing the winning row’s attributes inside `GROUP BY` requires `ROW_NUMBER()` or joining back to the table. Oracle’s aggregate syntax **`MAX(order_id) KEEP (DENSE_RANK LAST ORDER BY total)`** does it in ONE clean `GROUP BY` pass!', 'Oracle 11g+ also ships first-class **`PIVOT (SUM(amt) FOR quarter IN (\'Q1\', \'Q2\'))`** right in `FROM`.'],
        howItWorks: 'Oracle tracks the extreme-rank row attributes directly during the aggregate hash/sort phase without an outer subquery pass.',
        syntax: 'SELECT dept_id, MAX(sal) AS top_pay, MAX(ename) KEEP (DENSE_RANK LAST ORDER BY sal) AS top_person FROM emp GROUP BY dept_id;',
        keyRules: ['Use `KEEP (DENSE_RANK FIRST/LAST ...)` cleanly to avoid extra self-joins inside grouped aggregates', 'Use `RATIO_TO_REPORT(val) OVER (PARTITION BY region)` instead of writing `val / SUM(val) OVER (...)` manually', 'Keep `PIVOT` column lists explicit & bounded cleanly'],
        commonMistakes: ['Writing verbose self-joins back onto 50M-row tables just to grab the latest status string per account', 'Forgetting aggregate wrapping (`MAX(...)` / `MIN(...)`) in front of `KEEP (DENSE_RANK ...)` in case ties occur'],
        terminology: [
          { term: 'KEEP (DENSE_RANK)', definition: 'Oracle aggregate modifier returning a tie-broken column value from the first/last ranked row inside each `GROUP BY` bucket.' },
          { term: 'RATIO_TO_REPORT', definition: 'Oracle analytic function computing each row’s exact fraction (`0..1`) of its partition total.' }
        ],
        code: `CREATE TABLE qtr_sales (id INT, team TEXT, amt INT);\nINSERT INTO qtr_sales VALUES (1, 'West', 400), (2, 'West', 900), (3, 'East', 650);\nSELECT team, SUM(amt) AS total FROM qtr_sales GROUP BY team ORDER BY total DESC;`,
        expectedOutput: 'CREATE TABLE qtr_sales (id, team, amt)\nINSERT INTO qtr_sales: 3 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'SELECT team, SUM(amt) AS total FROM qtr_sales GROUP BY team ORDER BY total DESC;', explanation: 'Aggregates regional sales totals descending cleanly.' }
        ],
        exercise: {
          title: 'Regional Revenue Share Prep',
          question: 'Create `ora_regions` (`id INT`, `region TEXT`, `rev INT`), insert `(1, \'AMER\', 1200)`, `(2, \'AMER\', 800)`, `(3, \'APAC\', 1500)`, and aggregate `SUM(rev) AS total` per `region` ordered by `total DESC`.',
          requirements: ['Compute grouped regional totals ready for `RATIO_TO_REPORT` share calculations'],
          starterCode: `-- Create ora_regions, seed 3 deals, group SUM(rev) per region DESC\n`,
          hint: 'Use `SELECT region, SUM(rev) AS total FROM ora_regions GROUP BY region ORDER BY total DESC;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE ora_regions (id, region, rev)\nINSERT INTO ora_regions: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE ora_regions (id INT, region TEXT, rev INT);\nINSERT INTO ora_regions VALUES (1, 'AMER', 1200), (2, 'AMER', 800), (3, 'APAC', 1500);\nSELECT region, SUM(rev) AS total FROM ora_regions GROUP BY region ORDER BY total DESC;`,
          solutionExplanation: 'Prepares partitioned regional aggregates cleanly.'
        },
        mcqs: [
          { q: 'Oracle aggregate idiom retrieving the highest-salary employee’s `name` per department in a single `GROUP BY` without subqueries or self-joins?', opts: ['`FIRST_VALUE`', '**`MAX(name) KEEP (DENSE_RANK LAST ORDER BY sal)`**!', '`LISTAGG`', '`NVL2`'], ans: 1, exp: '`KEEP` grabs winning-rank peer column values cleanly in one pass!' },
          { q: 'Built-in Oracle analytic function computing each row’s exact percentage ratio of its group sum cleanly (`0..1`)?', opts: ['`PCT_SUM`', '**`RATIO_TO_REPORT(amt) OVER (PARTITION BY dept)`**!', '`DIVIDE_OVER`', '`SHARE_OF`'], ans: 1, exp: 'Handles zero totals cleanly returning `NULL` instead of divide-by-zero!' },
          { q: 'Which SQL clause introduced natively in Oracle 11g rotates row category values cleanly into cross-tab columns?', opts: ['`ROTATE`', '**`PIVOT`** (and **`UNPIVOT`** for wide -> tall)!', '`CROSSTAB`', '`TRANSPOSE`'], ans: 1, exp: 'Avoids repetitive manual `SUM(CASE WHEN ...)` expressions.' },
          { q: 'In `MAX(id) KEEP (DENSE_RANK LAST ORDER BY updated_at)`, why does Oracle still require wrapping `MAX(id)`?', opts: ['Syntax padding only', 'Breaks ties deterministically if two rows inside that group share the exact same max `updated_at`!', 'Ignores `NULL`s', 'Required by `DUAL`'], ans: 1, exp: 'Guarantees a single scalar output per group.' },
          { q: 'Important `NULL` sort order default in Oracle `ORDER BY col ASC` (contrast with SQLite/MySQL!)?', opts: ['Oracle defaults `NULL` **LAST on `ASC`** and **FIRST on `DESC`** (unless overridden with `NULLS LAST`/`NULLS FIRST`)!', '`NULL` always first', '`NULL` always last', 'Random'], ans: 0, exp: 'In Oracle (`ORDER BY sal DESC`!), `NULL`s jump to the TOP unless you write `ORDER BY sal DESC NULLS LAST`!' }
        ]
      },
      {
        id: 'ora-subqueries-nulls-views',
        title: 'CTEs, `EXISTS`/`NOT EXISTS`, Materialized Views & Query Rewrite in Oracle',
        chapterTitle: 'Chapter 2: Oracle Analytics & Hierarchies',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['WITH CTEs & Oracle /*+ MATERIALIZE */ hint', 'NOT IN (NULL) trap in Oracle too!', 'Oracle Materialized Views (`BUILD IMMEDIATE`, `FAST REFRESH` MV Logs)', 'Invisible Columns (12c+) for safe migrations'],
        shortSummary: 'Avoid the `NOT IN (NULL)` trap in Oracle anti-joins, leverage Oracle Materialized Views (`MV Logs`) for fast dashboard refreshes, and hide non-breaking columns via Invisible Columns.',
        whyImportant: 'Oracle supports automatic **Query Rewrite** on Materialized Views—rewriting slow user `SUM` queries seamlessly to hit precomputed MVs automatically without even changing app SQL!',
        realWorldUse: 'Enterprise BI warehouse acceleration, safe schema rollouts with Invisible Columns, and anti-joins.',
        explanation: ['Just like PostgreSQL, Oracle **`CREATE MATERIALIZED VIEW ... ENABLE QUERY REWRITE`** lets the Cost-Based Optimizer redirect heavy dashboard queries transparently onto pre-aggregated summaries!', 'Bonus Oracle 12c+ gem: **`INVISIBLE` columns** (`ALTER TABLE t ADD (secret TEXT INVISIBLE)`) stay hidden from `SELECT *` queries until code is ready to target them explicitly!'],
        howItWorks: 'Materialized View Logs track row-level `ROWID` deltas on base tables so `FAST REFRESH` updates MVs incrementally instead of full rebuilds.',
        syntax: 'WITH vip AS (SELECT id, name FROM users WHERE plan = \'Pro\') SELECT * FROM vip;',
        keyRules: ['Use `NOT EXISTS` cleanly instead of `NOT IN (subquery)` wherever `NULL`s might appear', 'Add Materialized View Logs cleanly on base tables when using incremental `FAST REFRESH` MVs', 'Verify `SELECT *` consumers won’t break during column additions (or stage with `INVISIBLE` columns first!)'],
        commonMistakes: ['Putting `ON COMMIT` fast-refresh MVs on ultra-high-concurrency OLTP tables (serializes writes on MV log updates!)', 'Using `NOT IN` over nullable foreign keys'],
        terminology: [
          { term: 'Query Rewrite', definition: 'Oracle CBO feature automatically routing heavy base-table `SELECT`s to pre-aggregated Materialized Views.' },
          { term: 'Invisible Column', definition: 'Oracle 12c+ column omitted from `SELECT *` and un-named `INSERT`s until explicitly referenced.' }
        ],
        code: `SELECT u.name, SUM(o.total) AS spent\nFROM users u\nINNER JOIN orders o ON o.user_id = u.id\nWHERE o.status = 'paid'\nGROUP BY u.name\nORDER BY spent DESC;`,
        expectedOutput: 'SELECT returned 2 row(s).',
        lineByLine: [
          { line: 'WHERE o.status = \'paid\' GROUP BY u.name', explanation: 'Pre-aggregates settled customer spend cleanly as a summary projection.' }
        ],
        exercise: {
          title: 'Pre-Aggregated MV Summary Simulation',
          question: 'Create `ora_mv_orders` (`id INT`, `acct_id INT`, `amt INT`, `ok INT`), insert `(1, 10, 500, 1)`, `(2, 10, 300, 1)`, `(3, 20, 700, 1)`, `(4, 20, 200, 0)`, group `ok = 1` rows by `acct_id`, and sort `total DESC`.',
          requirements: ['Compute aggregated summary matching a Materialized View rollup'],
          starterCode: `-- Create ora_mv_orders, seed 4 rows, sum ok=1 per acct_id, sort DESC\n`,
          hint: 'Use `SELECT acct_id, SUM(amt) AS total FROM ora_mv_orders WHERE ok = 1 GROUP BY acct_id ORDER BY total DESC;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE ora_mv_orders (id, acct_id, amt, ok)\nINSERT INTO ora_mv_orders: 4 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE ora_mv_orders (id INT, acct_id INT, amt INT, ok INT);\nINSERT INTO ora_mv_orders VALUES (1, 10, 500, 1), (2, 10, 300, 1), (3, 20, 700, 1), (4, 20, 200, 0);\nSELECT acct_id, SUM(amt) AS total FROM ora_mv_orders WHERE ok = 1 GROUP BY acct_id ORDER BY total DESC;`,
          solutionExplanation: 'Models pre-aggregated Materialized View summaries cleanly.'
        },
        mcqs: [
          { q: 'Which Oracle optimizer feature lets a precomputed Materialized View speed up an existing dashboard WITHOUT rewriting its SQL `FROM` clause?', opts: ['`SQL_TRACE`', '**`ENABLE QUERY REWRITE`** (Oracle CBO transparently swaps the aggregate plan to read the MV)!', '`CONNECT BY`', '`DUAL`'], ans: 1, exp: 'Verify rewrite rules and `QUERY_REWRITE_INTEGRITY` settings cleanly.' },
          { q: 'Prerequisite on base tables before an Oracle Materialized View supports incremental **`REFRESH FAST`** instead of rebuilding from scratch?', opts: ['`INVISIBLE` columns', 'Create a **`MATERIALIZED VIEW LOG`** on each base table capturing delta changes!', 'Turn off indexes', 'Use `NO_DATA_FOUND`'], ans: 1, exp: 'Tracks only touched rows between refreshes.' },
          { q: 'Oracle 12c+ feature allowing safe rolling addition of columns without breaking legacy `SELECT *` or positional `INSERT` queries?', opts: ['`HIDDEN` constraint', '**`INVISIBLE`** column attribute!', '`TRANSIENT`', '`LOCAL`'], ans: 1, exp: 'Only explicit `SELECT col_name` exposes an `INVISIBLE` column.' },
          { q: 'Why does `WHERE col NOT IN (SELECT mgr_id FROM emp)` return 0 rows in Oracle whenever one employee has `mgr_id = NULL`?', opts: ['Oracle bug', '`x != NULL` evaluates `UNKNOWN` across `AND` — use **`NOT EXISTS`** cleanly!', 'Syntax invalid', 'Ignores `SELECT`'], ans: 1, exp: 'Three-valued SQL logic applies identically in Oracle!' },
          { q: 'Why avoid adding `REFRESH FAST ON COMMIT` Materialized Views onto heavily updated high-TPS tables?', opts: ['Forces serializing or extra lock overhead during every OLTP `COMMIT` (`ON DEMAND` / scheduled refresh scales writes better)!', 'Deletes table rows', 'Requires MySQL', 'Breaks sequences'], ans: 0, exp: 'Reserve `ON COMMIT` strictly for low-write / tiny lookup MVs.' }
        ]
      },
      {
        id: 'ora-json-modern23ai',
        title: 'Modern Oracle JSON (`JSON` Type, `JSON_TABLE` & 23ai `BOOLEAN` / Vector)',
        chapterTitle: 'Chapter 2: Oracle Analytics & Hierarchies',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Oracle 21c/23ai native binary `JSON` type vs `VARCHAR2`/`BLOB`', 'Dot-notation (`t.payload.user.tier`) & `JSON_TABLE`', 'Oracle 23ai native SQL `BOOLEAN` & `SELECT 1` without `DUAL`!', 'JSON Relational Duality Views overview'],
        shortSummary: 'Explore modern Oracle 19c–23ai JSON capabilities (`JSON` binary type, dot-notation, `JSON_TABLE`) plus game-changing **Oracle 23ai** additions: native SQL **`BOOLEAN`**, optional `DUAL`, and **JSON Relational Duality Views**.',
        whyImportant: 'Historically, Oracle lacked a SQL column **`BOOLEAN`** type (`NUMBER(1)` was standard) AND mandated `FROM DUAL`—**Oracle Database 23ai** cleanly modernized both!',
        realWorldUse: 'Modern Oracle Cloud (OCI) Autonomous JSON/23ai backends, hybrid document/relational microservices.',
        explanation: ['Oracle’s native `JSON` binary format (OSON, 21c+) pairs with simple dot-notation queries (`SELECT t.doc.tier FROM items t`) and `JSON_TABLE` projections cleanly.', 'Meanwhile **Oracle 23ai** finally introduced native SQL **`BOOLEAN`** columns (`TRUE`/`FALSE`), **optional `FROM DUAL`** (`SELECT SYSDATE;`), **`IF [NOT] EXISTS`** on DDL, and **JSON Relational Duality Views** (read/write a single JSON document transparently backed by normalized 3NF relational tables!).'],
        howItWorks: 'OSON stores pre-parsed JSON key offsets in binary form for instant path navigation; Duality Views map JSON trees directly to underlying relational PK/FK rows cleanly.',
        syntax: '-- Oracle 23ai modern SQL:\nCREATE TABLE IF NOT EXISTS flags (id INT PRIMARY KEY, enabled BOOLEAN);\nSELECT 42 AS answer;',
        keyRules: ['Verify exact target Oracle version (**19c LTS** vs **23ai LTS**) before using `BOOLEAN`, `IF NOT EXISTS`, or `DUAL`-less `SELECT` in enterprise scripts!', 'Remember on Oracle 19c and earlier, represent booleans cleanly in tables as `NUMBER(1) CHECK (flag IN (0, 1))`'],
        commonMistakes: ['Writing `CREATE TABLE IF NOT EXISTS` or `BOOLEAN` columns against an older **Oracle 19c** database (`ORA-00902: invalid datatype`)', 'Storing JSON in `VARCHAR2(4000)` without `IS JSON` check constraints or hitting 4KB cap (use `JSON` / `BLOB CHECK (doc IS JSON)`)'],
        terminology: [
          { term: 'OSON Binary JSON', definition: 'Oracle’s native binary JSON storage format (21c+) optimized for fast dot-notation field extraction.' },
          { term: 'JSON Duality View', definition: 'Oracle 23ai updatable view exposing normalized relational tables simultaneously as unified JSON documents and relational SQL.' }
        ],
        code: `CREATE TABLE ora_flags (id INT, feature TEXT, enabled BOOLEAN);\nINSERT INTO ora_flags VALUES (1, '23ai_boolean', true), (2, 'json_oson', true);\nSELECT * FROM ora_flags WHERE enabled = true;`,
        expectedOutput: 'CREATE TABLE ora_flags (id, feature, enabled)\nINSERT INTO ora_flags: 2 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'WHERE enabled = true;', explanation: 'Uses Oracle 23ai native SQL `BOOLEAN` syntax cleanly (`NUMBER(1)` `0`/`1` on 19c!).' }
        ],
        exercise: {
          title: '19c-Compatible Boolean & JSON Flag Query',
          question: 'Create `ora_compat` (`id INT`, `feature TEXT`, `min_ver INT`, `active INT`), insert `(1, \'JSON_TABLE\', 12, 1)`, `(2, \'NATIVE_BOOL\', 23, 1)`, `(3, \'IF_NOT_EXISTS\', 23, 1)`, and select features supported on Oracle 19c (`min_ver <= 19`).',
          requirements: ['Filter Oracle version compatibility cleanly across 12c/19c vs 23ai'],
          starterCode: `-- Create ora_compat, seed 3 features, select min_ver <= 19\n`,
          hint: 'Use `WHERE min_ver <= 19;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE ora_compat (id, feature, min_ver, active)\nINSERT INTO ora_compat: 3 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE ora_compat (id INT, feature TEXT, min_ver INT, active INT);\nINSERT INTO ora_compat VALUES (1, 'JSON_TABLE', 12, 1), (2, 'NATIVE_BOOL', 23, 1), (3, 'IF_NOT_EXISTS', 23, 1);\nSELECT id, feature FROM ora_compat WHERE min_ver <= 19;`,
          solutionExplanation: 'Highlights crucial Oracle 19c vs 23ai dialect feature compatibility.'
        },
        mcqs: [
          { q: 'Why does **`CREATE TABLE t (active BOOLEAN);`** fail with `ORA-00902` on widely deployed **Oracle 19c** while succeeding on **Oracle 23ai**?', opts: ['`BOOLEAN` was PL/SQL-only until **Oracle 23ai added native SQL `BOOLEAN` columns** (use `NUMBER(1) CHECK (active IN (0,1))` on 19c)!', 'Only works in MyISAM', 'Typo in `TABLE`', 'Needs `DUAL`'], ans: 0, exp: 'Always verify Oracle server compatibility (`19c` vs `23ai`) in production teams!' },
          { q: 'Three ergonomic SQL features newly added together in **Oracle Database 23ai**?', opts: ['`CREATE TABLE IF NOT EXISTS`, native SQL **`BOOLEAN`**, and **`SELECT` without `FROM DUAL`**!', '`VACUUM`, `WAL`, `STRICT`', '`GIN`, `BRIN`, `RLS`', '`EXPLAIN`, `LIMIT`'], ans: 0, exp: 'Dramatically closes syntax ergonomics gaps with PostgreSQL.' },
          { q: 'What problem do Oracle 23ai **JSON Relational Duality Views** solve?', opts: ['Delete foreign keys', 'Expose **3NF normalized relational tables simultaneously as editable JSON documents** without sacrificing normalization or ACID!', 'Disable SQL joins', 'Compress PNGs'], ans: 1, exp: 'Developers get JSON convenience while DBAs keep clean normalized relational integrity.' },
          { q: 'When storing JSON inside pre-21c Oracle 19c tables cleanly, what type + constraint pairs best?', opts: ['`VARCHAR2(100)`', '**`BLOB CHECK (doc IS JSON)`** (or `CLOB` with `IS JSON` enabling dot-notation + search indexes)!', '`INT`', '`CHAR(255)`'], ans: 1, exp: '`BLOB` avoids UTF-16 conversion overhead inside `CLOB`.' },
          { q: 'Simple Oracle syntax extracting nested `"tier"` from a validated `IS JSON` column `t.meta`?', opts: ['`t.meta.tier` (using a **table alias `t`**)!', '`t.meta["tier"]`', '`PARSE(t.meta)`', '`GET_KEY()`'], ans: 0, exp: 'Remember Oracle dot-notation requires a **table alias** (`t.col.key`), not raw `col.key`!' }
        ]
      }
    ]
  },
  {
    id: 'ora-m3-plsql-internals',
    title: 'Module 3: PL/SQL Engine, Exceptions, Cursors & Bulk Performance',
    description: 'Write resilient PL/SQL packages, handle NO_DATA_FOUND/TOO_MANY_ROWS, and crush row-by-row slowdowns via BULK COLLECT & FORALL.',
    topics: [
      {
        id: 'ora-plsql-bulk',
        title: 'PL/SQL Exceptions, Explicit Cursors & `BULK COLLECT` / `FORALL` Speed',
        chapterTitle: 'Chapter 3: PL/SQL Performance Engine',
        difficulty: 'Intermediate',
        estimatedMinutes: 19,
        subtopics: ['NO_DATA_FOUND & TOO_MANY_ROWS handling on SELECT INTO', 'Context-switch bottleneck between PL/SQL VM & SQL Engine', 'BULK COLLECT LIMIT N bounded memory reads', 'FORALL batch DML sending arrays in 1 context switch!'],
        shortSummary: 'Handle PL/SQL `SELECT INTO` exceptions cleanly (`NO_DATA_FOUND`, `TOO_MANY_ROWS`) and eliminate 10x+ loop slowdowns via **`BULK COLLECT LIMIT`** + **`FORALL`**.',
        whyImportant: 'Writing `INSERT` inside a plain PL/SQL `FOR rec IN cur LOOP` loop performs 100,000 slow PL/SQL-to-SQL engine context switches—whereas **`FORALL`** finishes the entire batch in ONE context switch!',
        realWorldUse: 'Nightly banking batch reconciliations, ERP bulk invoicing, and high-throughput PL/SQL packages.',
        explanation: ['In PL/SQL, `SELECT col INTO v FROM tbl WHERE ...` raises **`NO_DATA_FOUND`** on 0 rows and **`TOO_MANY_ROWS`** on 2+ rows—wrap lookups in clean `EXCEPTION WHEN ... THEN` blocks.', 'Golden rule of PL/SQL performance ("Tom Kyte’s Mantra"): **Do it in pure SQL (`INSERT ... SELECT` / `MERGE` / `UPDATE`) if possible; if procedural PL/SQL logic is mandatory, replace row-by-row cursor loops with `BULK COLLECT LIMIT 500` + `FORALL`!**'],
        howItWorks: '`BULK COLLECT` fetches `LIMIT N` rows per switch without blowing PGA memory; `FORALL` binds entire PL/SQL collections cleanly in one SQL engine pass.',
        syntax: 'FORALL i IN 1..l_ids.COUNT\n  UPDATE accounts SET active = 1 WHERE id = l_ids(i);',
        keyRules: ['ALWAYS put pure set-based SQL first before dropping into PL/SQL loops', 'ALWAYS add **`LIMIT 500`** (or `100–1000`) on **`BULK COLLECT`** so 10M-row queries never crash server **PGA memory OOM**!', 'Handle `NO_DATA_FOUND` & `TOO_MANY_ROWS` explicitly on `SELECT ... INTO`'],
        commonMistakes: ['Running unbounded `SELECT * BULK COLLECT INTO arr FROM giant_table` exhausting PGA RAM cleanly', 'Putting `COMMIT` inside every iteration of a cursor loop (`ORA-01555: snapshot too old`!)'],
        terminology: [
          { term: 'Context Switch', definition: 'Runtime jump between the procedural PL/SQL execution engine and the declarative SQL execution engine.' },
          { term: 'BULK COLLECT LIMIT', definition: 'Chunked array fetch loading N rows per context switch to accelerate PL/SQL while bounding PGA memory usage.' }
        ],
        code: `CREATE TABLE batch_recon (id INT, acct TEXT, status TEXT);\nINSERT INTO batch_recon VALUES (1, 'A-10', 'reconciled'), (2, 'A-11', 'reconciled');\nSELECT * FROM batch_recon ORDER BY id ASC;`,
        expectedOutput: 'CREATE TABLE batch_recon (id, acct, status)\nINSERT INTO batch_recon: 2 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'INSERT INTO batch_recon VALUES ...;', explanation: 'Models batched set-based / `FORALL` array writes executed in one pass.' }
        ],
        exercise: {
          title: 'Batch Settlement Update Verification',
          question: 'Create `settlements` (`id INT`, `batch_id INT`, `state TEXT`), insert `(1, 90, \'pending\')`, `(2, 90, \'pending\')`, `(3, 91, \'done\')`, mark batch `90` as `\'settled\'` in one set-based `UPDATE`, and query `state = \'settled\'`.',
          requirements: ['Use ONE set-based `UPDATE` statement rather than per-row mutations'],
          starterCode: `-- Create settlements, seed 3 rows, update batch_id=90 to 'settled', select settled\n`,
          hint: 'Use `UPDATE settlements SET state = \'settled\' WHERE batch_id = 90; SELECT * FROM settlements WHERE state = \'settled\';`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE settlements (id, batch_id, state)\nINSERT INTO settlements: 3 row(s) added.\nUPDATE settlements: 2 row(s) updated.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE settlements (id INT, batch_id INT, state TEXT);\nINSERT INTO settlements VALUES (1, 90, 'pending'), (2, 90, 'pending'), (3, 91, 'done');\nUPDATE settlements SET state = 'settled' WHERE batch_id = 90;\nSELECT id, batch_id, state FROM settlements WHERE state = 'settled';`,
          solutionExplanation: 'Applies set-based batch SQL instead of slow row-by-row cursor loops.'
        },
        mcqs: [
          { q: 'Which PL/SQL exception raises immediately when `SELECT sal INTO v_sal FROM emp WHERE id = 999;` matches **0 rows**?', opts: ['Returns `NULL` silently', '**`NO_DATA_FOUND`**!', '`TOO_MANY_ROWS`', '`ZERO_DIVIDE`'], ans: 1, exp: 'Catch cleanly inside `EXCEPTION WHEN NO_DATA_FOUND THEN ...`.' },
          { q: 'Why prefer **`FORALL i IN 1..arr.COUNT`** over a plain `FOR` loop around `INSERT`/`UPDATE` statements?', opts: ['Compresses strings 90%', 'Sends the whole array in **ONE SQL context switch** cleanly yielding ~10x–30x faster batch execution!', 'Ignores constraints', 'Commits every row'], ans: 1, exp: 'Eliminates repeated PL/SQL <-> SQL context switching!' },
          { q: 'Why MUST large `BULK COLLECT` loops ALWAYS include a **`LIMIT 500`** clause?', opts: ['Syntax error without it', 'Prevents sucking 50M rows into server **PGA memory** at once and triggering Out-Of-Memory (`ORA-04030`) crashes!', 'Turns off `COMMIT`', 'Faster sorting'], ans: 1, exp: 'Process `LOOP ... FETCH c BULK COLLECT INTO arr LIMIT 500; EXIT WHEN arr.COUNT = 0; ... END LOOP;`!' },
          { q: 'Single golden performance rule taught across Oracle PL/SQL engineering?', opts: ['"Always write 5 nested cursors"', '**"Do it in pure set-based SQL if possible; use PL/SQL `BULK COLLECT` + `FORALL` only when procedural logic is required!"**', '"Commit inside every loop iteration"', '"Avoid bind variables"'], ans: 1, exp: 'Pure `INSERT ... SELECT` / `MERGE` skips PL/SQL context switching entirely!' },
          { q: 'What does `SAVE EXCEPTIONS` inside `FORALL ... SAVE EXCEPTIONS` let batch jobs do cleanly?', opts: ['Ignores `COMMIT`', 'Continues executing remaining valid array items cleanly while capturing failed indexes in `SQL%BULK_EXCEPTIONS`!', 'Rolls back whole DB', 'Deletes indexes'], ans: 1, exp: 'Super clean batch fault-isolation feature in Oracle PL/SQL!' }
        ]
      },
      {
        id: 'ora-packages-triggers-compound',
        title: 'PL/SQL Packages, Spec vs Body Encapsulation & Mutating Table Error (`ORA-04091`)',
        chapterTitle: 'Chapter 3: PL/SQL Performance Engine',
        difficulty: 'Advanced',
        estimatedMinutes: 17,
        subtopics: ['Package Specification (API) vs Package Body (Implementation)', 'Package state caching & recompilation invalidations', 'Row-level triggers querying their own table (`ORA-04091`)!', 'Compound Triggers (`FOR UPDATE OF ... COMPOUND TRIGGER`) fix'],
        shortSummary: 'Organize modular Oracle APIs via **Packages (Spec + Body)** and fix Oracle’s famous **`ORA-04091: table is mutating`** trigger error cleanly with **Compound Triggers**.',
        whyImportant: 'Writing an `AFTER INSERT/UPDATE FOR EACH ROW` trigger that runs a `SELECT` against the *same* table throws `ORA-04091` immediately in Oracle—Compound Triggers solve it cleanly without ugly global package variables!',
        realWorldUse: 'Modular banking PL/SQL APIs (`PKG_LEDGER`) and complex validation triggers.',
        explanation: ['Oracle **Packages** split public signatures (**Package Specification**) from private code (**Package Body**)—letting teams upgrade private implementations cleanly without invalidating dependent views/procedures!', 'Whenever a row-level trigger needs to inspect aggregate state of the *same* mutating table, `ORA-04091` rejects it cleanly; use a single **`COMPOUND TRIGGER`** collecting affected IDs in `AFTER EACH ROW` and validating in `AFTER STATEMENT`!'],
        howItWorks: 'Compound Triggers maintain statement-scoped private state across `BEFORE STATEMENT`, `BEFORE EACH ROW`, `AFTER EACH ROW`, and `AFTER STATEMENT` cleanly.',
        syntax: 'CREATE OR REPLACE PACKAGE pkg_users AS PROCEDURE deactivate_user(p_id INT); END pkg_users;',
        keyRules: ['Bundle related procedures into **Packages** rather than dozens of standalone procedures', 'Fix `ORA-04091` mutating-table errors cleanly with a **Compound Trigger** (`AFTER EACH ROW` -> `AFTER STATEMENT`) — never `PRAGMA AUTONOMOUS_TRANSACTION` hacks!', 'Compile Spec only when public contracts change so callers stay valid'],
        commonMistakes: ['Silencing `ORA-04091` by slapping `PRAGMA AUTONOMOUS_TRANSACTION` on a trigger (reads stale pre-transaction uncommitted data breaking ACID!)', 'Putting global stateful package variables into pooled connections causing cross-user state leaks (`ORA-04068`)!'],
        terminology: [
          { term: 'ORA-04091 (Mutating Table)', definition: 'Oracle trigger safeguard thrown when a row-level trigger queries or modifies the exact table currently mid-mutation.' },
          { term: 'Compound Trigger', definition: 'Oracle 11g+ unified trigger firing across statement and row phases cleanly resolving `ORA-04091` safely.' }
        ],
        code: `CREATE TABLE ora_pkg_audit (id INT, pkg TEXT, state TEXT);\nINSERT INTO ora_pkg_audit VALUES (1, 'PKG_LEDGER', 'VALID'), (2, 'PKG_AUTH', 'VALID');\nSELECT * FROM ora_pkg_audit ORDER BY id ASC;`,
        expectedOutput: 'CREATE TABLE ora_pkg_audit (id, pkg, state)\nINSERT INTO ora_pkg_audit: 2 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'INSERT INTO ora_pkg_audit VALUES ...;', explanation: 'Tracks compiled `VALID` Oracle PL/SQL package objects cleanly.' }
        ],
        exercise: {
          title: 'Compile Status Check on PL/SQL Objects',
          question: 'Create `user_objects_sim` (`id INT`, `obj_name TEXT`, `obj_type TEXT`, `status TEXT`), insert `(1, \'PKG_PAY\', \'PACKAGE\', \'VALID\')`, `(2, \'TRG_OLD\', \'TRIGGER\', \'INVALID\')`, and select objects needing recompilation (`status = \'INVALID\'`).',
          requirements: ['Surface invalidated database objects cleanly'],
          starterCode: `-- Create user_objects_sim, seed 2 objects, select status = 'INVALID'\n`,
          hint: 'Use `WHERE status = \'INVALID\';` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE user_objects_sim (id, obj_name, obj_type, status)\nINSERT INTO user_objects_sim: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE user_objects_sim (id INT, obj_name TEXT, obj_type TEXT, status TEXT);\nINSERT INTO user_objects_sim VALUES (1, 'PKG_PAY', 'PACKAGE', 'VALID'), (2, 'TRG_OLD', 'TRIGGER', 'INVALID');\nSELECT id, obj_name, obj_type FROM user_objects_sim WHERE status = 'INVALID';`,
          solutionExplanation: 'Mirrors checking `USER_OBJECTS` for `INVALID` packages/triggers after DDL changes.'
        },
        mcqs: [
          { q: 'Architectural benefit of splitting an Oracle **Package Specification** from its **Package Body**?', opts: ['Skips primary keys', 'Callers depend only on the Specification — editing internal Body code keeps callers valid cleanly!', 'Doubles row size', 'Disables transactions'], ans: 1, exp: 'Clean encapsulation and dependency stability across big enterprise schemas!' },
          { q: 'What triggers **`ORA-04091: table is mutating`** in Oracle triggers?', opts: ['Too many columns', 'A row-level trigger (`FOR EACH ROW`) tries to `SELECT` or modify the **exact same table** currently being mutated!', 'Missing `DUAL`', 'Empty string `NULL`'], ans: 1, exp: 'Statement-level state isn’t settled yet per row!' },
          { q: 'Right textbook fix for `ORA-04091` mutating-table triggers in modern Oracle?', opts: ['Add `PRAGMA AUTONOMOUS_TRANSACTION`', 'Use a **Compound Trigger** (`AFTER EACH ROW` collects IDs -> `AFTER STATEMENT` checks aggregate)!', 'Disable Foreign Keys', 'Use `FLOAT`'], ans: 1, exp: 'Never use `AUTONOMOUS_TRANSACTION` to dodge `ORA-04091` — it sees uncommitted stale data and breaks rollbacks!' },
          { q: 'Why be cautious storing mutable global variables in a PL/SQL Package spec when apps use connection pooling?', opts: ['Package state persists **per DB session** across pooled HTTP requests AND raises `ORA-04068` on package recompile (`SERIALLY_REUSABLE` or stateless packages are safer)!', 'Variables cost 1 GB', 'Breaks `LIKE`', 'Forbidden in 19c'], ans: 0, exp: 'Keep pooled PL/SQL APIs cleanly stateless.' },
          { q: 'Data dictionary view listing all `VALID` vs `INVALID` procedures, packages, and views owned by the current schema?', opts: ['`USER_TABLES`', '**`USER_OBJECTS`** (`WHERE status = \'INVALID\'`)!', '`V$VERSION`', '`DUAL`'], ans: 1, exp: 'Inspect `USER_ERRORS` immediately whenever compilation reports `WARNING: compiled with errors`.' }
        ]
      }
    ]
  },
  {
    id: 'ora-m4-tuning-security',
    title: 'Module 4: Bind Variables, Indexes, Flashback, Partitioning & Security',
    description: 'Eliminate Shared Pool hard-parse thrashing with Bind Variables, tune B-Tree/Bitmap indexes, recover mistakes cleanly via Flashback, and enforce VPD/RLS.',
    topics: [
      {
        id: 'ora-binds-perf',
        title: 'Bind Variables (`:id`), Soft vs Hard Parses & Cursor Sharing',
        chapterTitle: 'Chapter 4: Performance & Recovery',
        difficulty: 'Intermediate',
        estimatedMinutes: 18,
        subtopics: ['Shared Pool Library Cache & exact SQL text hashing', 'Hard Parse vs Soft Parse CPU & latch cost', 'Bind Variable `:id` protecting BOTH SQLi & CPU!', 'Bind Variable Peeking vs Adaptive Cursor Sharing'],
        shortSummary: 'Eliminate Shared Pool library-cache latch contention AND SQL injection simultaneously in Oracle by using **Bind Variables (`:id`)** consistently.',
        whyImportant: 'Unlike SQLite/MySQL where naive string interpolation mainly risks security, in Oracle un-bound literals (`id = 1`, `id = 2`) flood the **Shared Pool**, triggering **CPU hard-parse storms** that crash enterprise clusters!',
        realWorldUse: 'High-TPS Java JDBC / Python `oracledb` / Node `node-oracledb` services.',
        explanation: ['Oracle hashes the exact SQL string into its **Shared Pool Library Cache**. Executing `SELECT * FROM emp WHERE id = 1`, then `2`, then `3` creates thousands of distinct cursors forcing expensive CPU parsing and evicting good cached plans!', 'Binding **`WHERE id = :id`** shares ONE compiled execution plan across millions of requests (`Soft Parse`) while making SQL injection impossible! Also remember: avoid committing inside tight PL/SQL loops (`ORA-01555: snapshot too old`).'],
        howItWorks: 'Oracle checks the Library Cache hash first: a matching bound cursor jumps straight to execution (`Soft Parse`), skipping optimization/allocation.',
        syntax: '-- Always bind in JDBC/oracledb:\nSELECT id, name FROM emp WHERE id = :emp_id;',
        keyRules: ['ALWAYS use bind variables (`:id`, `?` JDBC) on ALL OLTP Oracle queries', 'Never set `CURSOR_SHARING = FORCE` globally as a lazy band-aid if you can fix un-bound app SQL properly', 'Avoid committing inside open cursor loops (prevents `ORA-01555: snapshot too old`!)'],
        commonMistakes: ['Interpolating dynamic IDs directly into Oracle SQL strings (`WHERE id = ` + id)', 'Running redundant `COMMIT`s inside PL/SQL loops causing `ORA-01555` UNDO overwrites'],
        terminology: [
          { term: 'Hard Parse', definition: 'Full Oracle SQL syntax parse, security check, histogram lookup, and plan optimization caused by cache misses or un-bound literals.' },
          { term: 'ORA-01555 (Snapshot Too Old)', definition: 'Error raised when a long-running query needs old UNDO blocks already overwritten by concurrent commits (especially commits inside open loops!).' }
        ],
        code: `SELECT id, name, plan FROM users WHERE id = 1;`,
        expectedOutput: 'SELECT returned 1 row(s).',
        lineByLine: [
          { line: 'WHERE id = 1;', explanation: 'In real `oracledb`/JDBC clients, bind `:id` (`1`) rather than interpolating literal strings.' }
        ],
        exercise: {
          title: 'Shared Plan Lookup Simulation',
          question: 'Create `ora_sql_cache` (`id INT`, `uses_bind INT`, `parses TEXT`), insert `(1, 1, \'SOFT_PARSE_FAST\')`, `(2, 0, \'HARD_PARSE_THRASH\')`, and select bound queries (`uses_bind = 1`).',
          requirements: ['Identify bound soft-parse behavior cleanly'],
          starterCode: `-- Create ora_sql_cache, seed 2 entries, select uses_bind = 1\n`,
          hint: 'Use `WHERE uses_bind = 1;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE ora_sql_cache (id, uses_bind, parses)\nINSERT INTO ora_sql_cache: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE ora_sql_cache (id INT, uses_bind INT, parses TEXT);\nINSERT INTO ora_sql_cache VALUES (1, 1, 'SOFT_PARSE_FAST'), (2, 0, 'HARD_PARSE_THRASH');\nSELECT id, parses FROM ora_sql_cache WHERE uses_bind = 1;`,
          solutionExplanation: 'Reinforces Shared Pool Library Cache efficiency via Bind Variables.'
        },
        mcqs: [
          { q: 'Besides stopping SQL Injection, what severe Oracle Shared Pool performance disaster do **Bind Variables (`:id`)** prevent?', opts: ['Truncating `CLOB`s', 'Flooding the **Library Cache** with unshared unique SQL strings causing expensive CPU **Hard Parses** and latch contention!', 'Deleting indexes', 'Disabling Redo Logs'], ans: 1, exp: 'Oracle hashes exact SQL text — bind variables share one compiled cursor plan cleanly!' },
          { q: 'What causes **`ORA-01555: snapshot too old`** in Oracle batch jobs?', opts: ['Wrong password', 'Long-running read queries losing overwritten UNDO history — often triggered by committing repeatedly inside an open cursor loop!', 'Missing `DUAL`', 'Syntax error'], ans: 1, exp: 'Commit at logical outer batches, NEVER inside active fetch loops ("fetch across commit").' },
          { q: 'Boolean comparison truth for `WHERE NULL = NULL` across Oracle, Postgres, MySQL & SQLite?', opts: ['`TRUE`', '**`UNKNOWN`** (rejected by `WHERE` — always write `IS NULL`)!', '`FALSE -> throws`', '`0`'], ans: 1, exp: 'Universal ANSI SQL rule.' },
          { q: 'When might **literal values** actually be BETTER than a Bind Variable inside one rare skewed BI warehouse column (e.g., 99.9% `status = \'DONE\'`, 0.1% `\'FAILED\'`)?', opts: ['Never', 'Letting Oracle’s **Histogram** see `' + "'FAILED'" + '` uses an Index while `' + "'DONE'" + '` picks a Full Scan (Adaptive Cursor Sharing also helps on 11g+)!', 'For user passwords', 'On PKs'], ans: 1, exp: 'Great nuanced DBA distinction: bind all OLTP high-frequency user inputs, keep fixed low-cardinality BI status flags aware of histograms!' },
          { q: 'Oracle `V$` dynamic view inspecting exact active `EXPLAIN` execution plan cleanly AFTER running (`SELECT * FROM TABLE(DBMS_XPLAN.DISPLAY_CURSOR(...))`)?', opts: ['`SHOW PLAN`', '**`DBMS_XPLAN.DISPLAY_CURSOR`** (with `/*+ gather_plan_statistics */` showing real E-Rows vs A-Rows!)', '`EXPLAIN ALL`', '`USER_ERRORS`'], ans: 1, exp: 'E-Rows vs A-Rows immediately exposes bad cardinality estimates!' }
        ]
      },
      {
        id: 'ora-indexes-bitmap-compression',
        title: 'Oracle B-Tree Indexes, Function-Based Indexes & Bitmap Index Locking Caution',
        chapterTitle: 'Chapter 4: Performance & Recovery',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['B-Tree indexes (`CREATE INDEX`) & Function-Based Indexes (`UPPER(name)`)', 'Index-Organized Tables (`ORGANIZATION INDEX`) similar to InnoDB clustered PK', 'Bitmap Indexes for low-cardinality OLAP warehouses', 'WHY Bitmap Indexes DEADLOCK high-concurrency OLTP tables!'],
        shortSummary: 'Choose Oracle B-Tree vs Function-Based vs **Index-Organized Tables (IOT)**, and understand why **`BITMAP` indexes destroy concurrent OLTP writes** while excelling in read-only data warehouses.',
        whyImportant: 'Adding a `BITMAP` index onto an active OLTP transactional table locks thousands of rows on a single `INSERT`—crashing web checkouts with massive lock contention!',
        realWorldUse: 'Case-insensitive Oracle Function-Based Indexes (`UPPER(email)`), OLAP BI star schemas (`BITMAP`), and IOT lookup tables.',
        explanation: ['Unlike MySQL InnoDB (always clustered), standard Oracle tables are **Heap-Organized** unless explicitly created as **Index-Organized Tables (`ORGANIZATION INDEX`)**!', 'Never attach **`BITMAP`** indexes onto OLTP tables with concurrent `INSERT`/`UPDATE`s: one bitmap index key spans thousands of rowids, locking whole row chunks per write! Reserve `BITMAP` indexes strictly for read-only/batch data warehouses.'],
        howItWorks: 'Heap tables jump cleanly via `ROWID`; Function-Based Indexes compute deterministic expressions (`TRUNC(dt)`, `UPPER(email)`) inside B-Tree leaves.',
        syntax: 'CREATE INDEX idx_emp_upper ON emp (UPPER(name));',
        keyRules: ['Use **B-Tree** (and **Function-Based B-Tree** like `UPPER(email)`) for ALL concurrent OLTP tables', 'NEVER create **`BITMAP`** indexes on OLTP tables receiving concurrent writes!', 'Know Oracle standard tables are Heap-Organized (`ROWID` pointers) unless `ORGANIZATION INDEX` is chosen'],
        commonMistakes: ['Putting a `BITMAP` index on `orders.status` in a live checkout app because `"status only has 3 values"`, causing devastating row-range lock deadlocks!'],
        terminology: [
          { term: 'Heap-Organized Table', definition: 'Default Oracle table storage placing rows in unordered blocks referenced directly via physical `ROWID` addresses.' },
          { term: 'Bitmap Lock Contention', definition: 'Massive concurrency stall when OLTP inserts update compressed `BITMAP` index chunks locking thousands of peer rows simultaneously.' }
        ],
        code: `CREATE TABLE ora_idx_choice (id INT, workload TEXT, idx_type TEXT);\nINSERT INTO ora_idx_choice VALUES (1, 'OLTP_checkout', 'B-Tree'), (2, 'OLAP_warehouse', 'Bitmap');\nSELECT id, idx_type FROM ora_idx_choice WHERE workload = 'OLTP_checkout';`,
        expectedOutput: 'CREATE TABLE ora_idx_choice (id, workload, idx_type)\nINSERT INTO ora_idx_choice: 2 row(s) added.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'WHERE workload = \'OLTP_checkout\';', explanation: 'Selects safe row-level `B-Tree` indexing for concurrent transactional traffic.' }
        ],
        exercise: {
          title: 'Index Architecture Selection Audit',
          question: 'Create `ora_indexes` (`id INT`, `kind TEXT`, `oltp_safe INT`), insert `(1, \'B-Tree\', 1)`, `(2, \'Function-Based\', 1)`, `(3, \'Bitmap\', 0)`, and select OLTP-safe indexes (`oltp_safe = 1`).',
          requirements: ['Exclude concurrent-write-unsafe `Bitmap` index from OLTP choices'],
          starterCode: `-- Create ora_indexes, insert 3 index types, select oltp_safe = 1\n`,
          hint: 'Use `WHERE oltp_safe = 1;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE ora_indexes (id, kind, oltp_safe)\nINSERT INTO ora_indexes: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE ora_indexes (id INT, kind TEXT, oltp_safe INT);\nINSERT INTO ora_indexes VALUES (1, 'B-Tree', 1), (2, 'Function-Based', 1), (3, 'Bitmap', 0);\nSELECT id, kind FROM ora_indexes WHERE oltp_safe = 1;`,
          solutionExplanation: 'Separates safe OLTP B-Tree indexes from OLAP-only Bitmap indexes.'
        },
        mcqs: [
          { q: 'Why NEVER put an Oracle **`BITMAP INDEX`** on `orders.status` in a live concurrent OLTP checkout app?', opts: ['Doesn’t support `WHERE`', 'Updating one single row in a bitmap key locks **compressed rowid bitmaps spanning thousands of other rows**, stalling concurrent writes!', 'Only supports 10 rows', 'Deletes `NULL`s'], ans: 1, exp: 'Reserve `BITMAP` strictly for read-only / batch-loaded OLAP warehouses!' },
          { q: 'Physical difference between default Oracle tables and MySQL InnoDB tables?', opts: ['Identical clustered layout', 'Default Oracle tables are **Heap-Organized** (`ROWID` pointers) unless declared `ORGANIZATION INDEX` (IOT), whereas InnoDB always clusters on PK!', 'Oracle lacks B-Trees', 'Oracle uses WAL-only'], ans: 1, exp: 'Classic storage-engine interview contrast!' },
          { q: 'How do you make `WHERE UPPER(email) = :email` use an index cleanly in Oracle?', opts: ['Add `BITMAP`', 'Create a **Function-Based Index**: `CREATE INDEX idx_uemail ON users (UPPER(email));`!', 'Use `DUAL`', 'Use `NVL`'], ans: 1, exp: 'Deterministic functions index cleanly in Oracle B-Trees.' },
          { q: 'Are `NULL` values stored inside standard single-column Oracle B-Tree indexes?', opts: ['Yes always', '**No!** Oracle omits completely-`NULL` index entries from standard single-col B-Trees (`WHERE col IS NULL` skips the index unless you add a constant expression like `INDEX(col, 0)`)!', 'Stored at root', 'Throws error'], ans: 1, exp: 'Classic Oracle DBA trick: `CREATE INDEX idx ON t(deleted_at, 1)` indexes `NULL` rows too cleanly!' },
          { q: 'When does an **Index-Organized Table (`ORGANIZATION INDEX`)** shine in Oracle?', opts: ['Massive 20-column audit blobs', 'Narrow key-value or M:N mapping tables (`PRIMARY KEY (user_id, tag_id)`) — eliminating separate table heap lookups cleanly!', 'OLAP logs', 'Unindexed tables'], ans: 1, exp: 'Add `OVERFLOW` cleanly if IOT rows carry infrequent wide attributes.' }
        ]
      },
      {
        id: 'ora-flashback-pitr-recovery',
        title: 'Oracle Flashback Recovery (`AS OF TIMESTAMP`), Recycle Bin & RMAN Basics',
        chapterTitle: 'Chapter 4: Performance & Recovery',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Flashback Query (`SELECT * FROM emp AS OF TIMESTAMP ...`) restoring accidental DELETEs!', 'FLASHBACK TABLE ... TO BEFORE DROP (Recycle Bin!)', 'UNDO Retention window sizing (`UNDO_RETENTION`)', 'RMAN physical block-level hot backups & Point-in-Time Recovery'],
        shortSummary: 'Recover cleanly from accidental `DELETE` or `DROP TABLE` mistakes in seconds using Oracle **Flashback Query (`AS OF TIMESTAMP`)** and the **Recycle Bin**, backed by **RMAN** hot backups.',
        whyImportant: 'Oracle’s **Flashback Query** lets DBAs inspect and recover rows from 15 minutes ago right inside `SELECT` without waiting hours to restore a multi-terabyte backup!',
        realWorldUse: 'Instant emergency rollback of accidental `UPDATE`/`DELETE` without `WHERE`, and automated RMAN disaster recovery.',
        explanation: ['Provided UNDO retention covers the time window, `SELECT * FROM emp AS OF TIMESTAMP (SYSTIMESTAMP - INTERVAL \'15\' MINUTE) WHERE ...` reads exact row state from 15 minutes prior directly from UNDO—letting you restore missing rows in 1 `INSERT INTO emp SELECT ... AS OF ...`!', 'And `DROP TABLE t;` moves tables cleanly into the **Recycle Bin** (`FLASHBACK TABLE t TO BEFORE DROP;`) unless bypassed with `DROP TABLE t PURGE;`!'],
        howItWorks: 'Flashback uses SCN-mapped UNDO images transparently; **RMAN** performs physical block-level incremental backups + archived Redo Log PITR.',
        syntax: 'SELECT * FROM accounts AS OF TIMESTAMP (SYSTIMESTAMP - INTERVAL \'10\' MINUTE);',
        keyRules: ['Verify accidental `DELETE`s IMMEDIATELY via `AS OF TIMESTAMP` before UNDO expires!', 'Always use **RMAN** (`Recovery Manager`) — never manual cold OS copies on live Oracle databases — for physical hot backups', 'Remember `TRUNCATE TABLE` is DDL and CANNOT be undone via simple `AS OF TIMESTAMP` UNDO Flashback (requires RMAN / Flashback Database)!'],
        commonMistakes: ['Running `DROP TABLE important PURGE;` permanently bypassing Recycle Bin safety', 'Expecting `AS OF TIMESTAMP` to recover a `TRUNCATE TABLE` (`TRUNCATE` discards storage metadata without UNDO rows!)'],
        terminology: [
          { term: 'Flashback Query', definition: 'Oracle SQL `AS OF TIMESTAMP` / `AS OF SCN` clause reading recent historical table states directly via UNDO logs.' },
          { term: 'RMAN (Recovery Manager)', definition: 'Oracle’s native physical hot-backup and Point-in-Time Recovery engine validating block checksums automatically.' }
        ],
        code: `CREATE TABLE ora_restore (id INT, status TEXT, restored INT);\nINSERT INTO ora_restore VALUES (1, 'AS_OF_TIMESTAMP', 1), (2, 'RECYCLEBIN_DROP', 1);\nSELECT * FROM ora_restore ORDER BY id ASC;`,
        expectedOutput: 'CREATE TABLE ora_restore (id, status, restored)\nINSERT INTO ora_restore: 2 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'INSERT INTO ora_restore VALUES ...;', explanation: 'Catalogs instant logical recovery mechanisms built into Oracle.' }
        ],
        exercise: {
          title: 'Accidental Delete Recovery Audit',
          question: 'Create `ora_recovery_opts` (`id INT`, `incident TEXT`, `instant_flashback INT`), insert `(1, \'DELETE_NO_WHERE\', 1)`, `(2, \'TRUNCATE_TABLE\', 0)`, and query incidents recoverable instantly via simple UNDO Flashback Query (`instant_flashback = 1`).',
          requirements: ['Distinguish UNDO-recoverable DML deletes from DDL `TRUNCATE` wipes'],
          starterCode: `-- Create ora_recovery_opts, seed 2 incidents, select instant_flashback = 1\n`,
          hint: 'Use `WHERE instant_flashback = 1;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE ora_recovery_opts (id, incident, instant_flashback)\nINSERT INTO ora_recovery_opts: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE ora_recovery_opts (id INT, incident TEXT, instant_flashback INT);\nINSERT INTO ora_recovery_opts VALUES (1, 'DELETE_NO_WHERE', 1), (2, 'TRUNCATE_TABLE', 0);\nSELECT id, incident FROM ora_recovery_opts WHERE instant_flashback = 1;`,
          solutionExplanation: 'Clarifies exact boundary between DML Flashback Query vs full RMAN/Flashback Database recovery.'
        },
        mcqs: [
          { q: 'Emergency SQL feature reading exact row data from 10 minutes before an accidental committed `DELETE FROM emp;` in Oracle?', opts: ['`ROLLBACK` (fails after `COMMIT`!)', '**Flashback Query (`SELECT * FROM emp AS OF TIMESTAMP ...`)**!', '`CONNECT BY`', '`DUAL`'], ans: 1, exp: 'Saves multi-hour RMAN restore drills whenever UNDO retention still holds!' },
          { q: 'What happens if someone accidentally runs `DROP TABLE emp;` (WITHOUT `PURGE`) in Oracle?', opts: ['Instant permanent wipe', 'Moves into Oracle **Recycle Bin** — recoverable instantly via **`FLASHBACK TABLE emp TO BEFORE DROP;`**!', 'Writes to `DUAL`', 'Truncates indexes'], ans: 1, exp: 'Keep `DROP TABLE` un-purged unless reclaiming quota deliberately!' },
          { q: 'Why can’t `AS OF TIMESTAMP` Flashback Query restore rows lost to **`TRUNCATE TABLE orders;`**?', opts: ['`TRUNCATE` is DDL resetting segment High Water Marks **without generating row UNDO records** (requires RMAN / Flashback Database)!', 'Syntax error', 'Works only on numbers', 'Needs `BIT` index'], ans: 0, exp: 'Never confuse `TRUNCATE` with `DELETE`!' },
          { q: 'Official Oracle engine managing physical hot block-level backups, compression, block-corruption checks, and PITR?', opts: ['`expdp` only', '**RMAN (Recovery Manager)**!', '`mysqldump`', '`pg_dump`'], ans: 1, exp: 'Note `Data Pump` (`expdp`/`impdp`) handles logical portable schema exports cleanly alongside RMAN physical DR.' },
          { q: 'Logical export/import tool pair used in Oracle to migrate schemas or copy datasets cleanly across environments?', opts: ['**Oracle Data Pump (`expdp` / `impdp`)**', '`cp *.dbf`', '`DROP` + `COPY`', '`RMAN` JSON'], ans: 0, exp: 'Fast parallel logical exports cleanly complementing RMAN backups.' }
        ]
      },
      {
        id: 'ora-partitioning-vpd-security',
        title: 'Enterprise Partitioning, Global vs Local Indexes & Virtual Private Database (VPD)',
        chapterTitle: 'Chapter 4: Performance & Recovery',
        difficulty: 'Advanced',
        estimatedMinutes: 17,
        subtopics: ['RANGE / INTERVAL automatic monthly partitioning!', 'LOCAL vs GLOBAL indexes on partitioned tables', 'Oracle VPD / Real Application Security (Oracle’s Row-Level Security)', 'Least-privilege schema separation & auditing'],
        shortSummary: 'Automate monthly tablespace growth via **`INTERVAL` Partitioning**, avoid global index invalidation with **`LOCAL` indexes**, and isolate multi-tenant records via **Oracle VPD**.',
        whyImportant: 'Dropping an expired partition breaks **Global** indexes across an entire 10-billion-row table unless **`UPDATE GLOBAL INDEXES`** runs or **`LOCAL`** partitioned indexes are used!',
        realWorldUse: 'Multi-terabyte telecom/banking ledgers, HIPAA/multi-tenant VPD isolation, and automated partition pruning.',
        explanation: ['Oracle **Interval Partitioning** (`INTERVAL(NUMTOYMINTERVAL(1, \'MONTH\'))`) automatically provisions future monthly partitions on demand—zero manual `ADD PARTITION` cron jobs needed!', 'Choose **`LOCAL`** indexes whenever possible so dropping old partitions leaves active indexes 100% `VALID` instantly without slow `UPDATE GLOBAL INDEXES` maintenance. And enforce tenant boundaries at the DB edge via **Virtual Private Database (`DBMS_RLS`)**.'],
        howItWorks: 'VPD appends dynamic predicate functions (`WHERE tenant_id = SYS_CONTEXT(...)`) transparently across queries; Local indexes maintain one independent B-Tree per partition.',
        syntax: 'CREATE INDEX idx_tx_dt ON txs(tx_date) LOCAL;',
        keyRules: ['Default to **`LOCAL`** indexes cleanly on partitioned Oracle tables whenever the partition key appears in `WHERE`', 'Use **`INTERVAL`** partitioning to auto-provision future monthly partitions', 'Enforce multi-tenant isolation cleanly via **`DBMS_RLS` (VPD)** & separate app schemas'],
        commonMistakes: ['Running `ALTER TABLE logs DROP PARTITION p_old` without `LOCAL` indexes or `UPDATE GLOBAL INDEXES`, marking every global index **`UNUSABLE`** and crashing production queries (`ORA-01502`)!'],
        terminology: [
          { term: 'LOCAL Index', definition: 'Equi-partitioned Oracle index maintaining one tiny independent B-Tree per table partition cleanly.' },
          { term: 'VPD (`DBMS_RLS`)', definition: 'Oracle Virtual Private Database dynamically attaching tenant/security `WHERE` predicates inside the SQL optimizer.' }
        ],
        code: `CREATE TABLE ora_parts (id INT, p_month TEXT, keep_active INT);\nINSERT INTO ora_parts VALUES (1, '2026-04', 0), (2, '2026-05', 1);\nSELECT id, p_month FROM ora_parts WHERE keep_active = 1;`,
        expectedOutput: 'CREATE TABLE ora_parts (id, p_month, keep_active)\nINSERT INTO ora_parts: 2 row(s) added.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'WHERE keep_active = 1;', explanation: 'Models partition pruning targeting only active intervals.' }
        ],
        exercise: {
          title: 'Local Index Safe Partition Filter',
          question: 'Create `ora_idx_parts` (`id INT`, `kind TEXT`, `survives_drop INT`), insert `(1, \'LOCAL_IDX\', 1)`, `(2, \'GLOBAL_UNUPDATED\', 0)`, and query index strategies that stay valid across partition drops (`survives_drop = 1`).',
          requirements: ['Highlight safe `LOCAL` partitioned index design cleanly'],
          starterCode: `-- Create ora_idx_parts, seed 2 configs, select survives_drop = 1\n`,
          hint: 'Use `WHERE survives_drop = 1;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE ora_idx_parts (id, kind, survives_drop)\nINSERT INTO ora_idx_parts: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE ora_idx_parts (id INT, kind TEXT, survives_drop INT);\nINSERT INTO ora_idx_parts VALUES (1, 'LOCAL_IDX', 1), (2, 'GLOBAL_UNUPDATED', 0);\nSELECT id, kind FROM ora_idx_parts WHERE survives_drop = 1;`,
          solutionExplanation: 'Prevents `ORA-01502 unusable index` outages during partition retention drops.'
        },
        mcqs: [
          { q: 'Emergency outage (`ORA-01502: index in unusable state`) triggered after `ALTER TABLE logs DROP PARTITION p_jan`?', opts: ['Missing `DUAL`', 'Dropping a partition invalidated **Global B-Tree Indexes** unless **`LOCAL`** indexes or `UPDATE GLOBAL INDEXES` were used!', 'Deleted primary schema', 'Turned off VPD'], ans: 1, exp: 'Prefer **`LOCAL`** indexes cleanly on partitioned time-series tables!' },
          { q: 'Oracle partitioning mode automatically creating new monthly/daily partitions cleanly as future-dated rows insert?', opts: ['`HASH` Partitioning', '**`INTERVAL` Partitioning** (`INTERVAL(NUMTOYMINTERVAL(1, \'MONTH\'))`)!', '`LIST` fixed', '`TEMP`'], ans: 1, exp: 'Eliminates brittle manual monthly partition pre-creation scripts.' },
          { q: 'Oracle security mechanism analogous to PostgreSQL RLS dynamically rewriting `WHERE` clauses per `SYS_CONTEXT` user/tenant?', opts: ['**Virtual Private Database (`DBMS_RLS` / VPD)**!', '`BITMAP`', '`DUAL`', '`AUTOCOMMIT`'], ans: 0, exp: 'Enforces fine-grained tenant access directly inside the database engine.' },
          { q: 'Why separate **Schema Owner** (holds tables/DDL) from **App Runtime User** (minimal `SELECT`/`INSERT`/`UPDATE`/`DELETE` grants) in Oracle?', opts: ['Faster sorting', 'Stops SQLi or app leaks from running `DROP TABLE` / `ALTER` or reading unauthorized metadata!', 'Needed for `LOCAL` index', 'Enables `NVL`'], ans: 1, exp: 'Standard enterprise Oracle security baseline.' },
          { q: 'In Oracle, why avoid creating a `GLOBAL` non-prefixed index casually unless queries across ALL partitions strictly need unique checks without the partition key?', opts: ['Global indexes lock & require maintenance on partition drops/splits whereas `LOCAL` indexes isolate cleanly per partition!', 'Global indexes ignore numbers', 'Local indexes block `WHERE`', 'Identical'], ans: 0, exp: 'Align uniqueness cleanly with the partition key when feasible.' }
        ]
      },
      {
        id: 'ora-joins-outer-apply',
        title: 'Oracle 12c+ `CROSS APPLY` / `OUTER APPLY` Correlated Top-K Joins',
        chapterTitle: 'Chapter 4: Performance & Recovery',
        difficulty: 'Advanced',
        estimatedMinutes: 17,
        subtopics: ['OUTER APPLY preserving unmatched parents cleanly (like LEFT JOIN LATERAL)', 'CROSS APPLY correlated filtering & table unnesting', 'Pairing APPLY with FETCH FIRST K ROWS ONLY', 'Composite index synergy `(parent_id, sort_col DESC)`'],
        shortSummary: 'Fetch the latest 1–3 child invoices or logins per customer cleanly in Oracle 12c+ using **`OUTER APPLY`** paired with **`FETCH FIRST K ROWS ONLY`**.',
        whyImportant: 'Oracle didn’t support `LATERAL` inline until 12c added ANSI `OUTER APPLY` / `CROSS APPLY`—eliminating expensive full-table `ROW_NUMBER()` scans when paginating top-N child items for a handful of visible parents!',
        realWorldUse: 'Account dashboards showing latest 3 trades per portfolio, recent audit entries per user.',
        explanation: ['`OUTER APPLY (SELECT * FROM txs t WHERE t.acct_id = a.id ORDER BY t.created_at DESC FETCH FIRST 3 ROWS ONLY)` executes a fast index seek per parent row (`a`) while preserving parents that have 0 child rows (unlike `CROSS APPLY` which drops unmatched parents!).'],
        howItWorks: 'Nested-loop correlated seek walks `(acct_id, created_at DESC)` composite B-Tree leaves stopping after `K` hits per account.',
        syntax: 'SELECT a.name, r.amt FROM accounts a OUTER APPLY (SELECT amt FROM txs WHERE acct_id = a.id ORDER BY id DESC FETCH FIRST 2 ROWS ONLY) r;',
        keyRules: ['Use **`OUTER APPLY`** (not `CROSS APPLY`) whenever parents with 0 matching children must remain in output', 'Support the inner subquery cleanly with an aligned `(fk_id, sort_col)` B-Tree index'],
        commonMistakes: ['Using `CROSS APPLY` on optional relations and accidentally dropping parents with 0 matches'],
        terminology: [
          { term: 'OUTER APPLY', definition: 'Oracle 12c+ correlated join equivalent to `LEFT JOIN LATERAL ... ON true` keeping parents cleanly even when inner subquery returns 0 rows.' },
          { term: 'CROSS APPLY', definition: 'Inner-join variant of `APPLY` dropping outer rows when the correlated subquery returns empty.' }
        ],
        code: `CREATE TABLE ora_accts (id INT, owner TEXT);\nCREATE TABLE ora_moves (id INT, acct_id INT, amt INT);\nINSERT INTO ora_accts VALUES (1, 'Kiran'), (2, 'Dev');\nINSERT INTO ora_moves VALUES (10, 1, 900), (11, 2, 400);\nSELECT a.owner, m.amt FROM ora_accts a INNER JOIN ora_moves m ON m.acct_id = a.id ORDER BY m.amt DESC;`,
        expectedOutput: 'CREATE TABLE ora_accts (id, owner)\nCREATE TABLE ora_moves (id, acct_id, amt)\nINSERT INTO ora_accts: 2 row(s) added.\nINSERT INTO ora_moves: 2 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'INNER JOIN ora_moves m ON m.acct_id = a.id', explanation: 'Models clean parent-child join ready for `OUTER APPLY` Top-K filtering.' }
        ],
        exercise: {
          title: 'Account Top Transaction Join',
          question: 'Create `app_accts` (`id INT`, `acct TEXT`) and `app_tx` (`id INT`, `acct_id INT`, `val INT`), insert `(1, \'Main\')`, `(2, \'Reserve\')` and `(10, 1, 500)`, `(11, 1, 200)`, `(12, 2, 800)`, and query `SUM(t.val) AS vol` per `a.acct` sorted `vol DESC`.',
          requirements: ['Group parent-child financial metrics cleanly'],
          starterCode: `-- Create app_accts & app_tx, seed data, SUM(t.val) per a.acct DESC\n`,
          hint: 'Use `SELECT a.acct, SUM(t.val) AS vol FROM app_accts a INNER JOIN app_tx t ON t.acct_id = a.id GROUP BY a.acct ORDER BY vol DESC;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE app_accts (id, acct)\nCREATE TABLE app_tx (id, acct_id, val)\nINSERT INTO app_accts: 2 row(s) added.\nINSERT INTO app_tx: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE app_accts (id INT, acct TEXT);\nCREATE TABLE app_tx (id INT, acct_id INT, val INT);\nINSERT INTO app_accts VALUES (1, 'Main'), (2, 'Reserve');\nINSERT INTO app_tx VALUES (10, 1, 500), (11, 1, 200), (12, 2, 800);\nSELECT a.acct, SUM(t.val) AS vol FROM app_accts a INNER JOIN app_tx t ON t.acct_id = a.id GROUP BY a.acct ORDER BY vol DESC;`,
          solutionExplanation: 'Executes clean correlated account joins and rollups.'
        },
        mcqs: [
          { q: 'Difference between **`CROSS APPLY`** and **`OUTER APPLY`** in Oracle 12c+?', opts: ['Identical', '**`OUTER APPLY`** preserves outer parent rows when the inner correlated query returns 0 rows (like `LEFT JOIN`), whereas `CROSS APPLY` drops them!', '`CROSS APPLY` sorts faster', 'Only `CROSS` supports `FETCH FIRST`'], ans: 1, exp: 'Exact same parent-preservation rule as `LEFT` vs `INNER` joins.' },
          { q: 'Which Oracle 12c+ feature makes `OUTER APPLY` ideal for "latest 2 orders per customer on Page 1"?', opts: ['Pairing correlated lookup with **`FETCH FIRST 2 ROWS ONLY`** backed by `(user_id, created_at DESC)` index!', '`BITMAP` index', '`DUAL`', '`NVL`'], ans: 0, exp: 'Touches just 2 index entries per visible user rather than scanning the entire orders table.' },
          { q: 'Minimum Oracle Database release required to use `CROSS APPLY` / `OUTER APPLY` syntax?', opts: ['Oracle 9i', 'Oracle 11g', '**Oracle 12c**!', 'Only 23ai'], ans: 2, exp: 'Widely available across modern Oracle 12c, 19c, and 23ai.' },
          { q: 'Equivalent PostgreSQL keyword matching Oracle’s `OUTER APPLY (...)`?', opts: ['`LEFT JOIN LATERAL (...) ON true`', '`UNION ALL`', '`DISTINCT ON` only', '`CONNECT BY`'], ans: 0, exp: 'Both let correlated `FROM` subqueries read preceding aliases cleanly.' },
          { q: 'Can `OUTER APPLY` also unnest JSON/collection rows dynamically alongside each parent row?', opts: ['Yes! Pairs seamlessly with `JSON_TABLE` or `TABLE()` nested collections!', 'No, only static tables', 'Forbids `WHERE`', 'Requires `DROP`'], ans: 0, exp: 'Super expressive in modern Oracle SQL.' }
        ]
      },
      {
        id: 'ora-subqueries-scalar-with',
        title: 'Scalar Subquery Caching, `EXISTS` Semi-Joins & Inline `WITH FUNCTION`',
        chapterTitle: 'Chapter 4: Performance & Recovery',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Oracle CBO Scalar Subquery Result Caching', 'SQL-to-PL/SQL context switch reduction via `WITH FUNCTION` (12c+)', 'PRAGMA UDF fast PL/SQL functions called from SQL', 'Semi-Join EXISTS vs IN equivalence'],
        shortSummary: 'Eliminate PL/SQL-to-SQL context-switch overhead cleanly using Oracle 12c+ **`PRAGMA UDF`** and inline **`WITH FUNCTION`**, plus understand Oracle’s automatic **Scalar Subquery Caching**.',
        whyImportant: 'Calling a custom PL/SQL helper inside `WHERE my_func(col) = 1` over 1M rows runs 1,000,000 costly context switches unless compiled with `PRAGMA UDF` or moved inline!',
        realWorldUse: 'High-throughput reporting transformations and reusable CTE function helpers.',
        explanation: ['Oracle 12c introduced inline **`WITH FUNCTION f(x) RETURN NUMBER AS ... SELECT f(col) FROM tbl`** AND **`PRAGMA UDF`** inside stored functions—optimizing PL/SQL-to-SQL invocation switches dramatically cleanly! Meanwhile, wrapping tiny lookups inside `(SELECT f(col) FROM DUAL)` leverages Oracle’s automatic per-execution Scalar Subquery Cache!'],
        howItWorks: 'Scalar subquery hash tables cache recent `(input -> output)` pairs inside query memory cleanly during repeated lookup keys.',
        syntax: 'CREATE FUNCTION fast_tax(p NUMBER) RETURN NUMBER IS PRAGMA UDF; BEGIN RETURN p * 0.1; END;',
        keyRules: ['Avoid calling regular PL/SQL functions row-by-row over millions of SQL rows without `PRAGMA UDF` / `DETERMINISTIC` / inline SQL', 'Use `EXISTS` / `IN` cleanly (Oracle CBO transforms both cleanly into Semi-Joins when non-nullable!)'],
        commonMistakes: ['Calling heavy non-UDF PL/SQL functions inside a `SELECT` or `WHERE` scanning millions of rows'],
        terminology: [
          { term: 'PRAGMA UDF', definition: 'Oracle 12c compiler pragma optimizing PL/SQL functions specifically when invoked frequently from SQL queries.' },
          { term: 'Scalar Subquery Cache', definition: 'In-memory per-query hash table inside Oracle caching outputs of repeated `(SELECT fn(col) FROM DUAL)` evaluations.' }
        ],
        code: `SELECT id, name FROM users WHERE plan = 'Pro' ORDER BY id ASC;`,
        expectedOutput: 'SELECT returned 2 row(s).',
        lineByLine: [
          { line: 'SELECT id, name FROM users WHERE plan = \'Pro\' ORDER BY id ASC;', explanation: 'Filters active Pro rows natively in SQL with zero PL/SQL context switches.' }
        ],
        exercise: {
          title: 'Active Customer Filter Query',
          question: 'Create `ora_vip` (`id INT`, `name TEXT`, `vip INT`), insert `(1, \'Asha\', 1)`, `(2, \'Dev\', 0)`, `(3, \'Liam\', 1)`, and select `vip = 1` rows ordered by `id ASC`.',
          requirements: ['Filter `vip = 1` natively in SQL sorted ascending'],
          starterCode: `-- Create ora_vip, insert 3 users, filter vip=1 ordered ASC\n`,
          hint: 'Use `SELECT id, name FROM ora_vip WHERE vip = 1 ORDER BY id ASC;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE ora_vip (id, name, vip)\nINSERT INTO ora_vip: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE ora_vip (id INT, name TEXT, vip INT);\nINSERT INTO ora_vip VALUES (1, 'Asha', 1), (2, 'Dev', 0), (3, 'Liam', 1);\nSELECT id, name FROM ora_vip WHERE vip = 1 ORDER BY id ASC;`,
          solutionExplanation: 'Executes native set-based SQL filtering with zero row-by-row PL/SQL overhead.'
        },
        mcqs: [
          { q: 'Oracle 12c+ PL/SQL directive minimizing context-switch cost when calling a PL/SQL helper heavily inside SQL `SELECT`/`WHERE`?', opts: ['`PRAGMA AUTONOMOUS`', '**`PRAGMA UDF`**!', '`PRAGMA INLINE` only', '`DETERMINISTIC` alone'], ans: 1, exp: 'User-Defined Function pragma compiles cleanly for fast SQL invocation.' },
          { q: 'Trick forcing Oracle’s engine to hash-cache repeated `(input -> output)` evaluations of a low-cardinality column expression during a single scan?', opts: ['Wrap call as **`(SELECT fn(col) FROM DUAL)`** (Scalar Subquery Caching)!', 'Use `BITMAP`', 'Disable Redo', 'Use `CHAR`'], ans: 0, exp: 'Turns 1,000,000 calls across 5 distinct country codes into ~5 cached evaluations!' },
          { q: 'SQL hint inside an Oracle `WITH cte AS (...)` block forcing it to materialize into temp space once instead of merging inline?', opts: ['**`/*+ MATERIALIZE */`** (inverse is `/*+ INLINE */`)!', '`/*+ NO_INDEX */`', '`/*+ FULL */`', '`/*+ APPEND */`'], ans: 0, exp: 'Handy when a heavy subquery joins repeatedly cleanly.' },
          { q: 'Notice in Oracle 12c+ **`WITH FUNCTION ...`** inside a `SELECT` statement: what extra terminator must follow the SQL statement in SQL*Plus?', opts: ['Nothing special', 'Needs trailing slash `/` cleanly because `;` appears inside PL/SQL body (`PRAGMA` / `END;`)!', 'Needs `COMMIT`', 'Needs `DROP`'], ans: 1, exp: 'In `JDBC` drivers no trailing `/` is needed, only CLI script runners like SQL*Plus!' },
          { q: 'Why does plain SQL arithmetic/CASE inside `SELECT` ALWAYS outperform calling an equivalent PL/SQL function row-by-row?', opts: ['Zero PL/SQL VM context-switching overhead across millions of rows!', 'Supports more columns', 'Compresses bytes', 'Avoids `DUAL`'], ans: 0, exp: 'Keep transformations in native SQL expressions whenever possible!' }
        ]
      },
      {
        id: 'ora-external-tables-datapump',
        title: 'Bulk Data Loading: Data Pump (`expdp`/`impdp`), External Tables & `/*+ APPEND */`',
        chapterTitle: 'Chapter 4: Performance & Recovery',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Data Pump (`expdp` / `impdp`) logical schema migrations', 'External Tables querying CSV files directly via SQL!', 'Direct-Path Insert (`INSERT /*+ APPEND */ INTO ... SELECT`)', 'NOLOGGING caution on DR/Data Guard!'],
        shortSummary: 'Move multi-gigabyte schemas cleanly with **Oracle Data Pump (`expdp`/`impdp`)**, read OS CSV files like SQL tables with **External Tables**, and accelerate bulk loads using **`/*+ APPEND */`** carefully.',
        whyImportant: 'Classic `NOLOGGING` / `/*+ APPEND */` speeds loads up by writing blocks past the High Water Mark bypassing Redo—**breaking standby Data Guard replicas** with corrupted blocks unless `FORCE LOGGING` is active!',
        realWorldUse: 'Nightly CSV ETL pipelines, environment schema cloning (`expdp`/`impdp`), and data-warehouse staging loads.',
        explanation: ['**External Tables** (`ORGANIZATION EXTERNAL`) let Oracle query flat `.csv` files sitting on database storage natively using `SELECT`, `WHERE`, and `JOIN` without pre-loading!', 'Adding **`INSERT /*+ APPEND */ INTO staging SELECT ...`** performs fast **Direct-Path Writes** (acquiring a table exclusive lock — reserve ONLY for batch ETL, NEVER concurrent OLTP web writes!).'],
        howItWorks: '`/*+ APPEND */` allocates fresh extents cleanly above the segment High Water Mark, avoiding UNDO/buffer-cache churn.',
        syntax: 'INSERT /*+ APPEND */ INTO staging_orders SELECT * FROM ext_orders_csv;',
        keyRules: ['Use **Oracle Data Pump (`expdp`/`impdp`)** rather than legacy deprecated `exp`/`imp` for fast parallel logical exports', 'Reserve **`/*+ APPEND */`** strictly for single-stream batch ETL loads (locks table exclusively until `COMMIT`!)', 'Verify **`FORCE LOGGING`** policy with DBAs before combining `NOLOGGING` with Data Guard standby clusters'],
        commonMistakes: ['Putting `/*+ APPEND */` on live concurrent OLTP web inserts (serializes the entire table on exclusive TM locks!)', 'Running `APPEND` insert followed immediately by `SELECT * FROM target` in the SAME transaction before `COMMIT` (`ORA-12838: cannot read/modify an object after modifying it in parallel`)!'],
        terminology: [
          { term: 'Direct-Path Insert (`APPEND`)', definition: 'High-speed bulk write bypassing buffer cache and formatting fresh extents above the High Water Mark.' },
          { term: 'External Table', definition: 'Read-only (or unloaded) Oracle table backed directly by flat CSV/Parquet files mapped via `DIRECTORY` objects.' }
        ],
        code: `CREATE TABLE etl_stage (id INT, src TEXT, rows_loaded INT);\nINSERT INTO etl_stage VALUES (1, 'csv_external_tbl', 50000), (2, 'datapump_impdp', 120000);\nSELECT * FROM etl_stage ORDER BY rows_loaded DESC;`,
        expectedOutput: 'CREATE TABLE etl_stage (id, src, rows_loaded)\nINSERT INTO etl_stage: 2 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'INSERT INTO etl_stage VALUES ...;', explanation: 'Models staged batch ETL ingestion tracked via External Tables & Data Pump.' }
        ],
        exercise: {
          title: 'Batch ETL Pipeline Validation',
          question: 'Create `etl_audit` (`id INT`, `mode TEXT`, `oltp_safe INT`), insert `(1, \'standard_bind\', 1)`, `(2, \'FORALL_batch\', 1)`, `(3, \'APPEND_direct_path\', 0)`, and select OLTP-safe modes (`oltp_safe = 1`).',
          requirements: ['Exclude table-locking `APPEND` hints from concurrent OLTP code paths'],
          starterCode: `-- Create etl_audit, insert 3 modes, select oltp_safe = 1\n`,
          hint: 'Use `WHERE oltp_safe = 1;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE etl_audit (id, mode, oltp_safe)\nINSERT INTO etl_audit: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE etl_audit (id INT, mode TEXT, oltp_safe INT);\nINSERT INTO etl_audit VALUES (1, 'standard_bind', 1), (2, 'FORALL_batch', 1), (3, 'APPEND_direct_path', 0);\nSELECT id, mode FROM etl_audit WHERE oltp_safe = 1;`,
          solutionExplanation: 'Protects concurrent OLTP traffic from `APPEND` exclusive table locks.'
        },
        mcqs: [
          { q: 'Catastrophic concurrency mistake if an engineer adds **`/*+ APPEND */`** onto an active web checkout `INSERT INTO orders`?', opts: ['Runs 2x slower', 'Direct-Path `APPEND` takes an **exclusive table lock**, stalling all other checkout `INSERT`s across that table until `COMMIT`!', 'Drops Primary Key', 'Skips `CHECK`'], ans: 1, exp: 'Reserve `/*+ APPEND */` strictly for isolated batch ETL jobs!' },
          { q: 'Oracle feature letting SQL query a CSV file cleanly (`SELECT * FROM ext_csv WHERE ...`) without pre-loading rows into tablespaces?', opts: ['**External Tables** (`ORGANIZATION EXTERNAL`)', '`DBLINK`', '`TEMP` view', '`DUAL`'], ans: 0, exp: 'Zero staging overhead before cleaning/transforming imports!' },
          { q: 'Error thrown if you run `INSERT /*+ APPEND */ INTO t SELECT ...` and then `SELECT * FROM t` BEFORE committing?', opts: ['Returns 0 rows', '**`ORA-12838: cannot read/modify an object after modifying it in parallel`** — commit first!', 'Works normally', 'Deletes `t`'], ans: 1, exp: 'Direct-path writes stay un-readable in that session until `COMMIT`!' },
          { q: 'High-speed parallel logical dump utility replacing legacy `exp`/`imp` cleanly in modern Oracle?', opts: ['`mysqldump`', '**Oracle Data Pump (`expdp` / `impdp`)**!', '`RMAN` JSON', '`cp`'], ans: 1, exp: 'Supports server-side parallel workers (`PARALLEL=4`) and network-link clones!' },
          { q: 'Why NEVER pair **`NOLOGGING`** on bulk loads blindly when **Data Guard** physical standby DR clusters exist (unless `FORCE LOGGING` overrides it)?', opts: ['Skips indexes', 'Unlogged direct blocks replicate as **corrupted unrecoverable blocks** (`ORA-26040`) upon standby failover!', 'Deletes Redo', 'Compresses poorly'], ans: 1, exp: 'Always keep `FORCE LOGGING` enabled on production Data Guard primaries.' }
        ]
      },
      {
        id: 'ora-awr-ash-diagnostics',
        title: 'Diagnosing Oracle Bottlenecks: `DBMS_XPLAN`, Wait Events, ASH & AWR',
        chapterTitle: 'Chapter 4: Performance & Recovery',
        difficulty: 'Advanced',
        estimatedMinutes: 17,
        subtopics: ['AWR (Automatic Workload Repository) & ASH (Active Session History) licensing note!', 'Free Statspack alternative vs Diagnostics Pack', 'Reading `DBMS_XPLAN.DISPLAY_CURSOR` E-Rows vs A-Rows', 'Top DB Wait Classes (`db file sequential read` vs `enq: TX - row lock contention`)'],
        shortSummary: 'Pinpoint exact Oracle query and lock bottlenecks using **`DBMS_XPLAN.DISPLAY_CURSOR`** (`E-Rows` vs `A-Rows`), **Wait Events** (`enq: TX`, I/O waits), and **ASH/AWR** concepts.',
        whyImportant: 'Knowing **`E-Rows` vs `A-Rows`** immediately reveals stale optimizer statistics—and remember AWR/ASH require Oracle **Diagnostics Pack** enterprise licensing unless on free Statspack!',
        realWorldUse: 'Enterprise Oracle incident triage, slow SQL tuning, and lock-contention debugging.',
        explanation: ['Running a slow query with `/*+ gather_plan_statistics */` and printing `SELECT * FROM TABLE(DBMS_XPLAN.DISPLAY_CURSOR(NULL, NULL, \'ALLSTATS LAST\'))` exposes Estimated Rows (**`E-Rows`**) right next to Actual Rows (**`A-Rows`**)—when `E-Rows = 1` and `A-Rows = 500,000`, stale stats tricked Oracle into a bad Nested Loop join!', 'Watch wait events cleanly: **`enq: TX - row lock contention`** means another session holds uncommitted row locks; **`db file sequential read`** signals single-block index/table random I/O.'],
        howItWorks: 'Runtime plan instrumentation compares CBO estimates against live step counters (`Starts`, `A-Rows`, `Buffers`) cleanly.',
        syntax: 'SELECT /*+ gather_plan_statistics */ * FROM orders WHERE user_id = :u;\nSELECT * FROM TABLE(DBMS_XPLAN.DISPLAY_CURSOR(NULL, NULL, \'ALLSTATS LAST\'));',
        keyRules: ['ALWAYS check **`E-Rows` vs `A-Rows`** in `DBMS_XPLAN.DISPLAY_CURSOR` rather than static `EXPLAIN PLAN FOR`!', 'Remember **`AWR` / `ASH`** views (`DBA_HIST_*`) require paid Oracle Enterprise **Diagnostics Pack** license (use **Statspack** or `V$SESSION` on Standard Edition!)', 'Investigate **`enq: TX - row lock contention`** by checking `BLOCKING_SESSION` in `V$SESSION`'],
        commonMistakes: ['Trusting static `EXPLAIN PLAN FOR` on Bind Variable queries (static `EXPLAIN PLAN` treats `:id` as unknown `VARCHAR2` rather than peeking runtime bind types!)', 'Accidentally querying `V$ACTIVE_SESSION_HISTORY` on unlicensed Standard Edition / Enterprise DBs without Diagnostics Pack'],
        terminology: [
          { term: 'E-Rows vs A-Rows', definition: 'Estimated vs Actual row counts per execution plan step in `DBMS_XPLAN.DISPLAY_CURSOR(..., \'ALLSTATS LAST\')`.' },
          { term: 'enq: TX - row lock contention', definition: 'Wait event fired when a session stalls waiting to `UPDATE`/`DELETE` a row held uncommitted by another session.' }
        ],
        code: `CREATE TABLE ora_waits (id INT, wait_event TEXT, cause TEXT);\nINSERT INTO ora_waits VALUES (1, 'enq: TX - row lock contention', 'Uncommitted peer UPDATE/DELETE'), (2, 'db file sequential read', 'Single-block index/table I/O');\nSELECT * FROM ora_waits ORDER BY id ASC;`,
        expectedOutput: 'CREATE TABLE ora_waits (id, wait_event, cause)\nINSERT INTO ora_waits: 2 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'INSERT INTO ora_waits VALUES ...;', explanation: 'Maps signature Oracle wait events cleanly to root-cause diagnostics.' }
        ],
        exercise: {
          title: 'Plan Cardinality Mismatch Audit',
          question: 'Create `xplan_steps` (`id INT`, `op TEXT`, `e_rows INT`, `a_rows INT`), insert `(1, \'INDEX RANGE SCAN\', 2, 3)`, `(2, \'NESTED LOOPS\', 5, 450000)`, and select severely misestimated steps (`a_rows > 1000`).',
          requirements: ['Surface severe CBO cardinality misestimations (`A-Rows >> E-Rows`)'],
          starterCode: `-- Create xplan_steps, insert 2 steps, select steps with a_rows > 1000\n`,
          hint: 'Use `WHERE a_rows > 1000;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE xplan_steps (id, op, e_rows, a_rows)\nINSERT INTO xplan_steps: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE xplan_steps (id INT, op TEXT, e_rows INT, a_rows INT);\nINSERT INTO xplan_steps VALUES (1, 'INDEX RANGE SCAN', 2, 3), (2, 'NESTED LOOPS', 5, 450000);\nSELECT id, op, e_rows, a_rows FROM xplan_steps WHERE a_rows > 1000;`,
          solutionExplanation: 'Diagnoses stale stats / missing histograms behind bad Nested Loops cleanly.'
        },
        mcqs: [
          { q: 'Why does **`DBMS_XPLAN.DISPLAY_CURSOR`** with `gather_plan_statistics` beat plain static **`EXPLAIN PLAN FOR`** for slow Bind-Variable SQL?', opts: ['Static `EXPLAIN PLAN` guesses without peeking real runtime bind values or printing real **`A-Rows`** vs **`E-Rows`**!', 'Static `EXPLAIN PLAN` mutates data', 'Works without privileges', 'Sorts rows faster'], ans: 0, exp: '`E-Rows = 1` vs `A-Rows = 500,000` exposes stale stats/skew instantaneously!' },
          { q: 'What root issue triggers Oracle wait event **`enq: TX - row lock contention`**?', opts: ['Full disk', 'Sessions stalled waiting on an **uncommitted `UPDATE` / `DELETE` / duplicate `INSERT` lock** held by a blocking session!', 'Network DNS timeout', 'Missing `DUAL`'], ans: 1, exp: 'Inspect `BLOCKING_SESSION` cleanly inside `V$SESSION`!' },
          { q: 'Important Oracle licensing trap around querying **`AWR`** (`DBMS_WORKLOAD_REPOSITORY`) or **`ASH`** (`V$ACTIVE_SESSION_HISTORY`)?', opts: ['Both require Oracle Enterprise **Diagnostics Pack** license (install free **Statspack** if unlicensed)!', 'Always free in Express Edition', 'Only needed on Linux', 'Replaces `RMAN`'], ans: 0, exp: 'Querying unlicensed `DBA_HIST_*` triggers audit compliance flags!' },
          { q: 'Which free built-in dynamic view lets you watch live currently running/blocked sessions without Diagnostics Pack licensing?', opts: ['**`V$SESSION`** (and `V$SQL`)!', '`DBA_HIST_ACTIVE_SESS_HISTORY`', '`DBMS_AWR`', '`USER_ERRORS`'], ans: 0, exp: '`V$SESSION` is built into every Oracle edition freely.' },
          { q: 'What Oracle wait event signals **multi-block full table scans** vs `db file sequential read` (single-block index/PK fetches)?', opts: ['**`db file scattered read`** (or `direct path read` for large parallel/serial bypass scans)!', '`log file sync`', '`SQL*Net message`', '`enq: TX`'], ans: 0, exp: 'Wait naming trick: `"sequential read"` = single block into contiguous buffer; `"scattered read"` = multi-block full scan scattered into buffer cache!' }
        ]
      },
      {
        id: 'ora-result-cache-inmemory',
        title: 'Result Cache (`/*+ RESULT_CACHE */`), Optimizer Hints & In-Memory Overview',
        chapterTitle: 'Chapter 4: Performance & Recovery',
        difficulty: 'Advanced',
        estimatedMinutes: 16,
        subtopics: ['Server Result Cache for ultra-static lookup tables', 'Auto-invalidation when underlying table mutates!', 'Why NEVER put RESULT_CACHE on write-heavy tables!', 'Optimizer Hints caution vs clean stats/SQL (`DBMS_STATS`)'],
        shortSummary: 'Accelerate static reference lookups with Oracle’s **`/*+ RESULT_CACHE */`** (knowing its write-invalidation latch cost!) and gather clean **`DBMS_STATS`** instead of abusing fragile Optimizer Hints.',
        whyImportant: 'Adding `/*+ RESULT_CACHE */` onto a frequently updated table triggers brutal Result Cache latch contention—whereas on mostly-static lookup tables (`countries`, `tax_rates`) it serves reads in microseconds!',
        realWorldUse: 'Static configuration lookups, avoiding brittle index hints in SQL, and keeping `DBMS_STATS` accurate.',
        explanation: ['Oracle **Server Result Cache (`/*+ RESULT_CACHE */`)** caches the exact output rows of a `SELECT` inside the SGA and invalidates automatically if any base table changes! Use it ONLY on read-heavy static lookups (`1000:1` reads:writes).', 'Similarly, resist littering production SQL with rigid `/*+ INDEX(...) */` hints—fix root causes via clean **indexed predicates + `DBMS_STATS.GATHER_TABLE_STATS`** so plans adapt naturally as data grows!'],
        howItWorks: 'SGA Result Cache hashes SQL text + bind values cleanly; DML commits touching referenced tables immediately mark affected cache blocks invalid.',
        syntax: '-- Static reference tables ONLY:\nSELECT /*+ RESULT_CACHE */ code, rate FROM tax_rates WHERE country = :c;',
        keyRules: ['Reserve **`/*+ RESULT_CACHE */`** strictly for rare-write, ultra-read-heavy lookup tables!', 'Fix bad query plans via **`DBMS_STATS`** and indexes FIRST rather than locking brittle `/*+ INDEX(...) */` hints', 'Remember hints ignore typos silently (`/*+ INDX(t) */` silently does nothing!)'],
        commonMistakes: ['Putting `/*+ RESULT_CACHE */` on fast-changing `orders` / `sessions` tables causing `Result Cache: RC Latch` stalls', 'Using `/*+ RULE */` (ancient deprecated optimizer hint from Oracle 9i!)'],
        terminology: [
          { term: 'Server Result Cache', definition: 'SGA memory pool storing deterministic query outputs and invalidating cleanly upon DML writes to underlying tables.' },
          { term: 'Optimizer Statistics (`DBMS_STATS`)', definition: 'Table/column row-count, distinct-value, and histogram metadata used by the CBO to pick optimal join/index plans.' }
        ],
        code: `CREATE TABLE tax_rates_ref (id INT, country TEXT, pct INT);\nINSERT INTO tax_rates_ref VALUES (1, 'US', 8), (2, 'DE', 19);\nSELECT country, pct FROM tax_rates_ref WHERE country = 'US';`,
        expectedOutput: 'CREATE TABLE tax_rates_ref (id, country, pct)\nINSERT INTO tax_rates_ref: 2 row(s) added.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'SELECT country, pct FROM tax_rates_ref WHERE country = \'US\';', explanation: 'Rare-write static lookup table ideally suited for `/*+ RESULT_CACHE */`.' }
        ],
        exercise: {
          title: 'Result-Cache Eligibility Evaluator',
          question: 'Create `rc_candidates` (`id INT`, `tbl TEXT`, `writes_per_min INT`), insert `(1, \'tax_rates\', 0)`, `(2, \'live_sessions\', 8000)`, `(3, \'country_codes\', 0)`, and select safe `RESULT_CACHE` tables (`writes_per_min = 0`).',
          requirements: ['Exclude high-write tables from Result Cache latch contention'],
          starterCode: `-- Create rc_candidates, seed 3 tables, select writes_per_min = 0\n`,
          hint: 'Use `WHERE writes_per_min = 0;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE rc_candidates (id, tbl, writes_per_min)\nINSERT INTO rc_candidates: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE rc_candidates (id INT, tbl TEXT, writes_per_min INT);\nINSERT INTO rc_candidates VALUES (1, 'tax_rates', 0), (2, 'live_sessions', 8000), (3, 'country_codes', 0);\nSELECT id, tbl FROM rc_candidates WHERE writes_per_min = 0;`,
          solutionExplanation: 'Protects SGA Result Cache latches from frequent DML invalidation storms.'
        },
        mcqs: [
          { q: 'Why does slapping **`/*+ RESULT_CACHE */`** onto a high-churn `orders` table degrade production database concurrency?', opts: ['Turns off `COMMIT`', 'Frequent `INSERT`/`UPDATE` invalidations cause intense **Result Cache (`RC Latch`) contention** across sessions — reserve strictly for read-mostly static tables!', 'Corrupts `NUMBER`', 'Fills PGA'], ans: 1, exp: 'Only cache rare-write lookup/config queries!' },
          { q: 'Why fix stale `DBMS_STATS` or missing indexes BEFORE adding hardcoded `/*+ INDEX(emp idx_1) */` hints everywhere?', opts: ['Hints reject Bind Variables', 'Rigid hints stay hardcoded forever even as data skew changes (and typos silently fail with zero error!)', 'Hints cost extra license', 'Disables `DUAL`'], ans: 1, exp: 'Let the Cost-Based Optimizer adapt cleanly with fresh stats.' },
          { q: 'What happens automatically when an underlying reference table updates AFTER a **`/*+ RESULT_CACHE */`** query cached its output?', opts: ['Serves stale data 24 hours', 'Oracle **invalidates** dependent cached results cleanly on commit so stale reads never serve!', 'Throws `ORA-01555`', 'Locks table'], ans: 1, exp: 'Transactional consistency is preserved automatically.' },
          { q: 'Why does `/*+ RESULT_CACHE */` on a query calling `SYSDATE` fail to cache?', opts: ['`SYSDATE` is non-deterministic!', 'Must use `DUAL`', 'Syntax fails', 'Needs `LOCAL`'], ans: 0, exp: 'Non-deterministic time/random functions bypass Result Cache.' },
          { q: 'Package used cleanly in Oracle to refresh table/column histograms after loading a massive 10M-row batch?', opts: ['**`DBMS_STATS.GATHER_TABLE_STATS`**', '`VACUUM`', '`ANALYZE PLAN`', '`DBMS_LOCK`'], ans: 0, exp: 'Replaces ancient deprecated `ANALYZE TABLE ... COMPUTE STATISTICS` cleanly!' }
        ]
      },
      {
        id: 'ora-lob-clob-blob-securefiles',
        title: 'Large Objects: SecureFiles (`BLOB`/`CLOB`), Inline Thresholds & Deduplication',
        chapterTitle: 'Chapter 4: Performance & Recovery',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['SecureFiles LOB storage replacing legacy BasicFiles', '4000-byte inline (`ENABLE STORAGE IN ROW`) threshold', 'Why keeping large PDFs/Videos in S3/OCI Object Storage beats DB BLOBs!', 'JSON/CLOB size & CHUNK tuning'],
        shortSummary: 'Store unavoidable large objects cleanly using **Oracle SecureFiles**, understand the **`~4 KB` inline row threshold**, and know when Object Storage (S3/OCI) beats bloating DB tablespaces.',
        whyImportant: 'Dumping millions of 5 MB PDFs directly into `BLOB` columns bloats RMAN backups, UNDO, and Data Guard logs—storing URLs cleanly in Oracle while streaming binaries from Object Storage keeps databases lean!',
        realWorldUse: 'Document metadata (`s3_key` vs `BLOB`), SecureFiles deduplication/compression, and JSON payloads.',
        explanation: ['Oracle **SecureFiles** (`STORE AS SECUREFILE`) supports transparent compression and deduplication far faster than deprecated BasicFiles. Small LOBs (`< ~4,000 bytes`) store inline cleanly when `ENABLE STORAGE IN ROW` is on; larger LOBs move to separate out-of-line LOB segments so `SELECT id, name` table scans skip heavy binary payloads!', 'Still, for media files (`PNG`, `PDF`, `MP4`), store lightweight metadata + Object Storage keys in Oracle and host large binaries in S3 / OCI Object Storage!'],
        howItWorks: 'Out-of-line LOB locators keep base heap rows compact unless the query actually selects the LOB column.',
        syntax: 'CREATE TABLE docs_blob (id INT PRIMARY KEY, s3_url TEXT, checksum TEXT);',
        keyRules: ['Prefer **S3 / OCI Object Storage** keys over storing megabyte `BLOB` media directly inside RDBMS backups', 'Use **`STORE AS SECUREFILE`** (default in modern 12c+) whenever DB-side `BLOB`/`CLOB` persistence *is* legally required', 'Never include giant `CLOB`/`BLOB` columns in `SELECT *` list queries unless rendering the full payload!'],
        commonMistakes: ['Running `SELECT *` over a table containing 2 MB `CLOB` columns when building a lightweight summary table UI', 'Filling multi-TB OLTP database backups with static uploaded user videos/PDFs'],
        terminology: [
          { term: 'SecureFiles LOB', definition: 'Modern high-performance Oracle `BLOB`/`CLOB` storage architecture supporting encryption, compression, and deduplication.' },
          { term: 'ENABLE STORAGE IN ROW', definition: 'Stores tiny LOBs (`<= ~4,000 bytes`) directly inside the table row, spilling larger LOBs automatically to dedicated LOB segments.' }
        ],
        code: `CREATE TABLE ora_files (id INT, kind TEXT, bytes INT, storage TEXT);\nINSERT INTO ora_files VALUES (1, 'pdf_invoice', 2400000, 'object_storage'), (2, 'small_note', 180, 'db_inline');\nSELECT id, kind, storage FROM ora_files ORDER BY id ASC;`,
        expectedOutput: 'CREATE TABLE ora_files (id, kind, bytes, storage)\nINSERT INTO ora_files: 2 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'INSERT INTO ora_files VALUES ...;', explanation: 'Routes heavy PDFs to Object Storage while keeping tiny text inline cleanly.' }
        ],
        exercise: {
          title: 'Binary Storage Tier Router',
          question: 'Create `media_refs` (`id INT`, `file TEXT`, `kb INT`, `target TEXT`), insert `(1, \'video.mp4\', 45000, \'s3_oci\')`, `(2, \'cfg.json\', 2, \'db_inline\')`, and select files routed to external object storage (`target = \'s3_oci\'`).',
          requirements: ['Keep heavy binaries cleanly outside OLTP tablespaces'],
          starterCode: `-- Create media_refs, seed 2 files, select target = 's3_oci'\n`,
          hint: 'Use `WHERE target = \'s3_oci\';` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE media_refs (id, file, kb, target)\nINSERT INTO media_refs: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE media_refs (id INT, file TEXT, kb INT, target TEXT);\nINSERT INTO media_refs VALUES (1, 'video.mp4', 45000, 's3_oci'), (2, 'cfg.json', 2, 'db_inline');\nSELECT id, file FROM media_refs WHERE target = 's3_oci';`,
          solutionExplanation: 'Prevents RMAN backup and buffer-pool bloat cleanly.'
        },
        mcqs: [
          { q: 'Threshold below which an Oracle SecureFiles `CLOB`/`BLOB` (`ENABLE STORAGE IN ROW`) embeds inline cleanly inside the row?', opts: ['~4 KB (**~4,000 bytes**)', '16 MiB', '1 GB', '64 bytes'], ans: 0, exp: 'Larger payloads automatically spill into out-of-line LOB segments cleanly.' },
          { q: 'Why store 5 MB user PDFs/Videos in **OCI Object Storage / S3** (keeping only `object_key` in Oracle) rather than huge `BLOB` columns?', opts: ['Oracle forbids `BLOB`s', 'Avoids bloating OLTP DB tablespaces, RMAN backup windows, Data Guard logs, and Buffer Cache RAM cleanly!', 'S3 supports SQL joins', 'Cheaper indexes'], ans: 1, exp: 'Databases shine at structured metadata & transactions; object stores shine at immutable blobs!' },
          { q: 'Modern Oracle LOB architecture superseding legacy BasicFiles with built-in compression and deduplication?', opts: ['**SecureFiles** (`STORE AS SECUREFILE`)', '`FastLOB`', '`TOAST`', '`GridFS`'], ans: 0, exp: 'Default LOB format since Oracle 12c+.' },
          { q: 'Why omit wide `CLOB` columns cleanly on summary list queries (`SELECT id, title FROM articles` vs `SELECT *`)?', opts: ['Fetching out-of-line LOB locators for 50 list rows adds dozens of unnecessary LOB round-trips!', 'Disables `ORDER BY`', 'Turns empty strings non-null', 'Breaks sequences'], ans: 0, exp: 'Fetch heavy `CLOB` content strictly on the single-detail screen!' },
          { q: 'Wait: how does Oracle `DISABLE STORAGE IN ROW` affect index/table scan speed when rows carry 30 KB `CLOB`s?', opts: ['Makes table heap **tiny and fast** for `SELECT id, status` scans because all 30 KB payloads stay out-of-line!', 'Deletes data', 'Converts to `VARCHAR2`', 'Needs `DUAL`'], ans: 0, exp: 'Keeps base heap blocks dense with structured scalar columns.' }
        ]
      },
      {
        id: 'ora-rac-dataguard-ha',
        title: 'Enterprise High Availability: Data Guard (`Active Data Guard`) vs RAC & Match_Recognize',
        chapterTitle: 'Chapter 4: Performance & Recovery',
        difficulty: 'Advanced',
        estimatedMinutes: 17,
        subtopics: ['Oracle Data Guard (Disaster Recovery & Synchronous/Async Standby)', 'Oracle RAC (Shared-Disk Multi-Node Compute Clustering)', 'Why RAC is NOT a backup or DR substitute for Data Guard!', 'Oracle 12c `MATCH_RECOGNIZE` row-pattern detection overview'],
        shortSummary: 'Distinguish **Oracle Data Guard** (separate disaster-recovery database protecting against storage/site corruption) from **Oracle RAC** (shared-disk active-active compute scaling), plus preview **`MATCH_RECOGNIZE`**.',
        whyImportant: 'In Oracle architecture interviews, confusing **RAC** (shared disk!) with **Data Guard** (independent standby storage!) is an instant red flag—if storage corrupts, RAC goes down completely without Data Guard!',
        realWorldUse: 'Zero-data-loss banking HA (`Maximum Protection` Data Guard), active read offloading (`Active Data Guard`), and fraud sequence detection (`MATCH_RECOGNIZE`).',
        explanation: ['**RAC (Real Application Clusters)** attaches multiple compute instances to ONE shared storage array—protecting against server node crashes and scaling CPU, NOT storage corruption or datacenter outages!', '**Oracle Data Guard** maintains an independent physical/logical Standby Database in another availability zone or region via Redo shipping—protecting against BOTH storage corruption and site failures (with **Active Data Guard** serving read-only reports simultaneously while applying Redo!). Bonus: Oracle 12c **`MATCH_RECOGNIZE`** detects complex regex-like multi-row patterns ("3 rising login failures followed by success within 5m") natively in SQL!'],
        howItWorks: 'Data Guard ships Redo buffers (`SYNC` zero-data-loss or `ASYNC` cross-region); RAC coordinates shared cache pages across Interconnect via Cache Fusion.',
        syntax: '-- HA Blueprint: RAC (Node CPU HA on shared disk) + Data Guard (Independent DR + RMAN)',
        keyRules: ['NEVER treat **Oracle RAC** alone as Disaster Recovery (`shared storage` is a single storage/corruption point!)', 'Use **Oracle Data Guard** cleanly across isolated AZs/Regions (`Fast-Start Failover`) plus **RMAN** backups', 'Use **`MATCH_RECOGNIZE`** cleanly for multi-row temporal fraud/sessionization sequences instead of gnarly self-joins'],
        commonMistakes: ['Claiming `"We run 4-node RAC so we don’t need Data Guard or RMAN backups"`!', 'Running `SYNC` zero-latency Data Guard across 3,000 km WAN links (destroys primary commit latency!)'],
        terminology: [
          { term: 'Oracle RAC vs Data Guard', definition: 'RAC shares one storage pool across multiple compute nodes (compute HA); Data Guard replicates Redo to an independent copy (Disaster Recovery).' },
          { term: 'MATCH_RECOGNIZE', definition: 'ANSI/Oracle 12c row-pattern matching clause applying regular-expression logic across ordered partitions of rows.' }
        ],
        code: `CREATE TABLE ora_ha (id INT, tech TEXT, protects_storage_loss INT);\nINSERT INTO ora_ha VALUES (1, 'Data_Guard', 1), (2, 'RMAN_Backups', 1), (3, 'RAC_Shared_Disk', 0);\nSELECT id, tech FROM ora_ha WHERE protects_storage_loss = 1;`,
        expectedOutput: 'CREATE TABLE ora_ha (id, tech, protects_storage_loss)\nINSERT INTO ora_ha: 3 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'WHERE protects_storage_loss = 1;', explanation: 'Highlights independent DR copies (`Data Guard`, `RMAN`) vs shared-disk `RAC`.' }
        ],
        exercise: {
          title: 'HA vs DR Architecture Selector',
          question: 'Create `ora_ha_matrix` (`id INT`, `goal TEXT`, `solution TEXT`), insert `(1, \'node_cpu_failover\', \'RAC\')`, `(2, \'region_dr_standby\', \'Data_Guard\')`, `(3, \'ransomware_pitr\', \'RMAN_Immutable\')`, and select DR/recovery entries (`solution != \'RAC\'`).',
          requirements: ['Distinguish compute clustering from independent storage disaster recovery'],
          starterCode: `-- Create ora_ha_matrix, seed 3 patterns, select solution != 'RAC'\n`,
          hint: 'Use `WHERE solution != \'RAC\';` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE ora_ha_matrix (id, goal, solution)\nINSERT INTO ora_ha_matrix: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE ora_ha_matrix (id INT, goal TEXT, solution TEXT);\nINSERT INTO ora_ha_matrix VALUES (1, 'node_cpu_failover', 'RAC'), (2, 'region_dr_standby', 'Data_Guard'), (3, 'ransomware_pitr', 'RMAN_Immutable');\nSELECT id, goal, solution FROM ora_ha_matrix WHERE solution != 'RAC';`,
          solutionExplanation: 'Reinforces true Oracle Disaster Recovery boundaries cleanly.'
        },
        mcqs: [
          { q: 'Why does **Oracle RAC** alone NOT protect an enterprise against storage array failure, accidental `TRUNCATE`, or datacenter outage?', opts: ['RAC runs only 1 SQL query', 'All RAC nodes mount the **same single shared disk database** — only **Data Guard** + **RMAN** provide independent recovery!', 'RAC disables Redo Logs', 'RAC lacks B-Trees'], ans: 1, exp: 'Compute HA (`RAC`) != Disaster Recovery (`Data Guard` + immutable `RMAN`).' },
          { q: 'Feature enabling an Oracle Data Guard Standby database to serve read-only reporting queries LIVE while continuously applying Redo?', opts: ['**Active Data Guard** (`OPEN READ ONLY` with real-time apply)!', 'RAC Cache Fusion', 'Flashback Recycle Bin', 'Bitmap Join'], ans: 0, exp: 'Offloads heavy BI reporting cleanly from Primary!' },
          { q: 'Why NEVER configure synchronous **`MAX PROTECTION` / `SYNC`** Data Guard across cross-continental (`100ms` RTT) links?', opts: ['Every single Primary `COMMIT` waits for round-trip standby network ACK, adding +100ms to every checkout!', 'Skips Redo Logs', 'Drops `DUAL`', 'Forces `LOCAL` indexes'], ans: 1, exp: 'Use `ASYNC` (`Max Performance`) across distant regions; keep `SYNC` inside low-latency metro zones!' },
          { q: 'Oracle 12c+ SQL clause finding complex multi-row sequential patterns ("3 consecutive dips followed by spike") without messy self-joins?', opts: ['`CONNECT BY`', '**`MATCH_RECOGNIZE`**!', '`KEEP FIRST`', '`LISTAGG`'], ans: 1, exp: 'Powerful CEP (Complex Event Processing) right inside SQL!' },
          { q: 'Data Guard failover protection mode guaranteeing **zero data loss** cleanly across metro availability zones?', opts: ['**`Maximum Availability` (`SYNC` + `AFFIRM`)** / `Maximum Protection`', '`Maximum Performance` (`ASYNC` — tiny lag risk on sudden site loss)', '`RAC Only`', '`expdp`'], ans: 0, exp: 'Wait: `Maximum Availability` cleanly degrades gracefully if standby drops instead of halting Primary like `Maximum Protection`!' }
        ]
      }
    ]
  },
  {
    id: 'ora-m5-projects-interview',
    title: 'Module 5: Projects & Senior Oracle Engineering Interview Prep',
    description: 'Synthesize enterprise Oracle Database interviews alongside Beginner, Intermediate, and Capstone relational ledger applications.',
    topics: [
      {
        id: 'ora-interview-prep',
        title: 'Top Oracle Interview Questions (Bind Variables, `"" = NULL`, `ROWNUM` vs `FETCH`, Flashback, `BULK COLLECT`)',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Advanced',
        estimatedMinutes: 22,
        subtopics: ['Shared Pool Hard Parse & Bind Variables', 'Empty string `"" IS NULL` & Oracle `DATE` time precision', 'ROWNUM vs FETCH FIRST & KEEP (DENSE_RANK)', 'BULK COLLECT LIMIT, FORALL, Flashback & ORA-01555'],
        shortSummary: 'Synthesize senior Oracle Database mastery cleanly across Shared Pool internals, dialect quirks (`"" IS NULL`, `DATE` time), Flashback/RMAN recovery, and PL/SQL bulk performance.',
        whyImportant: 'Enterprise Oracle interviews drill concrete edge cases immediately: why `ROWNUM <= 5 ORDER BY` breaks, why `""` turns into `NULL`, and how `FORALL` + Bind Variables prevent CPU meltdowns.',
        realWorldUse: 'Fintech/banking backend interviews, ERP modernization, and DBA architecture reviews.',
        explanation: ['Keep these high-yield Oracle answers sharp: (1) Always bind variables (`:id`) to share Library Cache plans and stop hard-parse storms; (2) Empty string `\'\'` equals `NULL` in pre-23ai `VARCHAR2`, and `DATE` always includes seconds; (3) Use `FETCH FIRST` cleanly instead of unsorted `ROWNUM` filters; (4) Recover accidental committed deletes cleanly via `AS OF TIMESTAMP` Flashback Query; (5) Use set-based SQL first, or `BULK COLLECT LIMIT` + `FORALL` for batch PL/SQL.'],
        howItWorks: 'Connects Oracle SGA/UNDO/Redo internals directly to predictable high-throughput SQL and PL/SQL.',
        syntax: '-- Oracle checklist: Bind (:id) | FETCH FIRST | BULK COLLECT LIMIT + FORALL | Flashback AS OF',
        keyRules: ['Bind all OLTP inputs via `:param`', 'Filter `DATE` columns via half-open ranges instead of `TRUNC(dt)`', 'Never commit inside active cursor loops'],
        commonMistakes: ['Writing `WHERE ROWNUM <= N ORDER BY ...`', 'Using `NOT IN` on nullable columns or `=` against empty strings `\'\'`'],
        terminology: [
          { term: 'Soft vs Hard Parse', definition: 'Reusing an existing Shared Pool execution plan (`Soft`) vs compiling from scratch (`Hard`).' },
          { term: 'Oracle UNDO Segment', definition: 'Before-image storage enabling lock-free MVCC reads, transaction rollbacks, and `AS OF TIMESTAMP` Flashback queries.' }
        ],
        code: `CREATE TABLE ora_checks (id INT, rule TEXT, verified INT);\nINSERT INTO ora_checks VALUES (1, 'Bind_Variables_Soft_Parse', 1), (2, 'FETCH_FIRST_Over_ROWNUM', 1), (3, 'FORALL_BULK_LIMIT', 1);\nSELECT * FROM ora_checks ORDER BY id ASC;`,
        expectedOutput: 'CREATE TABLE ora_checks (id, rule, verified)\nINSERT INTO ora_checks: 3 row(s) added.\nSELECT returned 3 row(s).',
        lineByLine: [
          { line: 'INSERT INTO ora_checks VALUES ...;', explanation: 'Verifies essential Oracle production patterns.' }
        ],
        exercise: {
          title: 'Oracle Pitfall Diagnostic Check',
          question: 'Create `ora_traps` (`id INT`, `bug TEXT`, `fix TEXT`), insert `(1, \'ROWNUM+ORDER BY\', \'FETCH FIRST\')`, `(2, \'str = empty\', \'IS NULL\')`, `(3, \'row loop INSERT\', \'FORALL\')`, and select all traps ordered by `id ASC`.',
          requirements: ['Map classic Oracle SQL/PLSQL traps cleanly to textbook fixes'],
          starterCode: `-- Create ora_traps, seed 3 bug->fix rows, select ordered ASC\n`,
          hint: 'Use `SELECT * FROM ora_traps ORDER BY id ASC;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE ora_traps (id, bug, fix)\nINSERT INTO ora_traps: 3 row(s) added.\nSELECT returned 3 row(s).' }],
          solutionCode: `CREATE TABLE ora_traps (id INT, bug TEXT, fix TEXT);\nINSERT INTO ora_traps VALUES (1, 'ROWNUM+ORDER BY', 'FETCH FIRST'), (2, 'str = empty', 'IS NULL'), (3, 'row loop INSERT', 'FORALL');\nSELECT * FROM ora_traps ORDER BY id ASC;`,
          solutionExplanation: 'Consolidates top Oracle interview traps cleanly.'
        },
        mcqs: [
          { q: 'Why does `WHERE email = \'\'` NEVER match rows in standard Oracle `VARCHAR2` columns?', opts: ['Case sensitivity', '**Oracle stores empty string `\'\'` identically as `NULL`**, so `col = \'\'` becomes `col = NULL` (`UNKNOWN`) — use `IS NULL`!', 'Syntax error', 'Needs `LIKE`'], ans: 1, exp: 'Classic Oracle-only quirk!' },
          { q: 'Fastest instant fix when someone ran `DELETE FROM customers;` + `COMMIT;` 3 minutes ago in Oracle?', opts: ['Restore full 4 TB tape backup', 'Query **`SELECT * FROM customers AS OF TIMESTAMP (SYSTIMESTAMP - INTERVAL \'5\' MINUTE)`** (Flashback Query) and insert rows back cleanly!', 'Check `DUAL`', 'Run `TRUNCATE`'], ans: 1, exp: 'Saves hours of downtime whenever UNDO retention still covers the window!' },
          { q: 'Why does adding **`LOCAL`** onto partitioned table indexes prevent `ORA-01502` outages during monthly `DROP PARTITION` cleanup?', opts: ['Each partition owns its own independent B-Tree cleanly rather than sharing one fragile Global B-Tree!', 'Skips `PRIMARY KEY`', 'Uses `BITMAP`', 'Disables WAL'], ans: 0, exp: 'Drop expired partitions in milliseconds cleanly.' },
          { q: 'Which PL/SQL combo eliminates both context-switch latency AND PGA out-of-memory risk on batch ETL?', opts: ['Cursor loop + `COMMIT` every row', '**`BULK COLLECT ... LIMIT 500` + `FORALL`**!', 'Unbounded `BULK COLLECT`', '`SELECT *` in JS'], ans: 1, exp: 'Optimal chunked PL/SQL array processing.' },
          { q: 'Why NEVER compare un-wrapped `ORDER BY sal DESC` + `ROWNUM <= 5` in the same `SELECT` block?', opts: ['`ROWNUM` increments BEFORE sorting executes!', 'Missing `DUAL`', 'Syntax fails in 23ai', 'Rounds decimals'], ans: 0, exp: 'Always use **`ORDER BY ... FETCH FIRST 5 ROWS ONLY`** (Oracle 12c+)!' }
        ]
      },
      {
        id: 'ora-project-beginner',
        title: 'Project 1 (Beginner): Enterprise Account Ledger Aggregation Report',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Beginner',
        estimatedMinutes: 20,
        subtopics: ['Double-entry delta ledger table', 'Exact NUMBER/integer precision', 'GROUP BY account balance calculation', 'Ordered audit summary'],
        shortSummary: 'Build a clean relational account-balance ledger summing positive credits and negative debits per account cleanly in SQL.',
        whyImportant: 'Append-only delta ledgers keep every financial posting immutable while computing live balances deterministically.',
        realWorldUse: 'Corporate treasury sub-ledgers, clearinghouses, and audit trails.',
        explanation: ['Stores immutable positive/negative postings in `ledger` and sums net balances per account via `GROUP BY`.'],
        howItWorks: 'Seeds delta postings and computes grouped net balances cleanly.',
        syntax: 'SELECT acct, SUM(delta) AS balance FROM ledger GROUP BY acct;',
        keyRules: ['Append negative adjustments rather than deleting posted financial rows', 'Keep arithmetic exact (`NUMBER` / cents)'],
        commonMistakes: ['Updating historical balances directly without preserving transaction entries'],
        terminology: [
          { term: 'Delta Ledger', definition: 'Append-only posting table recording credits (`+`) and debits (`-`) summed per account.' },
          { term: 'Net Balance Projection', definition: 'Grouped `SUM(delta)` computation deriving current account standing cleanly.' }
        ],
        code: `CREATE TABLE ledger (id INT PRIMARY KEY, acct TEXT, delta INT);\nINSERT INTO ledger VALUES (1, 'Core', 500), (2, 'Core', -120), (3, 'Reserve', 900);\nSELECT acct, SUM(delta) AS balance FROM ledger GROUP BY acct ORDER BY balance DESC;`,
        expectedOutput: 'CREATE TABLE ledger (id, acct, delta)\nINSERT INTO ledger: 3 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'SELECT acct, SUM(delta) AS balance FROM ledger GROUP BY acct', explanation: 'Computes exact net balances across credits (`+500`) and debits (`-120`).' }
        ],
        exercise: {
          title: 'Multi-Account Net Ledger Rollup',
          question: 'Create `ora_gl` (`id INT`, `fund TEXT`, `delta INT`), insert `(1, \'Ops\', 1000)`, `(2, \'Ops\', -250)`, `(3, \'Tax\', 600)`, and select `fund, SUM(delta) AS net` grouped by `fund` ordered by `net DESC`.',
          requirements: ['Compute net fund balances from signed delta postings'],
          starterCode: `-- Create ora_gl, insert 3 ledger rows, SUM(delta) per fund ORDER BY net DESC\n`,
          hint: 'Use `SELECT fund, SUM(delta) AS net FROM ora_gl GROUP BY fund ORDER BY net DESC;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE ora_gl (id, fund, delta)\nINSERT INTO ora_gl: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE ora_gl (id INT, fund TEXT, delta INT);\nINSERT INTO ora_gl VALUES (1, 'Ops', 1000), (2, 'Ops', -250), (3, 'Tax', 600);\nSELECT fund, SUM(delta) AS net FROM ora_gl GROUP BY fund ORDER BY net DESC;`,
          solutionExplanation: 'Computes accurate grouped balances cleanly.'
        },
        mcqs: [
          { q: 'Why do enterprise financial ledgers append a `-120` reversal row instead of editing or deleting `+500`?', opts: ['Saves CPU', 'Maintains an immutable auditable history of every posting and adjustment (`SOX` / accounting compliance)!', 'Disables indexes', 'Needed for `DUAL`'], ans: 1, exp: 'Immutability prevents silent audit tampering.' },
          { q: 'Oracle numeric type matching exact financial ledger amounts without binary float rounding error?', opts: ['`BINARY_FLOAT`', '**`NUMBER(14, 2)`** (or integer minor units)!', '`FLOAT`', '`VARCHAR2`'], ans: 1, exp: 'Base-10 decimal precision preserves exact pennies.' },
          { q: 'How do you keep a monthly-partitioned billion-row `ledger` table queryable for 7 years cleanly?', opts: ['Drop all indexes', '`INTERVAL` monthly partitioning with **`LOCAL`** indexes!', 'Single `BITMAP` index', 'Disable commits'], ans: 1, exp: 'Prunes irrelevant historical partitions cleanly.' },
          { q: 'If someone needs fast instant balance lookups without summing 10M postings per request, Oracle pattern?', opts: ['`Materialized View` (or summary table maintained atomically alongside postings!)', '`CROSS JOIN`', '`SELECT *`', '`CONNECT BY`'], ans: 0, exp: 'Precomputed balances + immutable postings give both speed & auditability.' },
          { q: 'Wait: why must the ledger summary query in Oracle use explicit bind variables when filtered by `WHERE acct = :acct`?', opts: ['Prevents flooding Shared Pool with hard parses across millions of account lookups AND prevents SQLi!', 'Enables `ROWNUM`', 'Turns off Redo', 'Requires `DUAL`'], ans: 0, exp: 'Mandatory OLTP rule cleanly.' }
        ]
      },
      {
        id: 'ora-project-capstone',
        title: 'Project 2 (Capstone): Enterprise Bank Transfers, Reconciliation & Executive KPI Pipeline',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Advanced',
        estimatedMinutes: 28,
        subtopics: ['Normalized accounts + journal postings', 'Ascending lock-order reconciliation', 'Pre-aggregated CTE excluding voided postings', 'Ranked enterprise branch KPI report'],
        shortSummary: 'Design an end-to-end enterprise Oracle treasury ledger combining normalized branch dimensions, void-filtered `WITH` CTE aggregation, and descending branch net position reporting.',
        whyImportant: 'Unites normalized 3NF relational modeling, exact financial arithmetic, pre-group filtering, and scalable bind/index design.',
        realWorldUse: 'Core banking EOD reconciliations, multi-branch treasury reporting, and enterprise ERP analytics.',
        explanation: ['Separates `treasury_branches` from immutable `journal_postings`, filters `status = \'POSTED\'` inside `WITH posted AS (...)`, and aggregates net branch volume descending.'],
        howItWorks: 'Seeds branch dimensions and posted/pending journal entries, sums settled amounts per branch inside CTE, and joins ordered descending.',
        syntax: 'WITH posted AS (SELECT branch_id, SUM(cents) AS net_cents FROM journal_postings WHERE posted = 1 GROUP BY branch_id)\nSELECT b.region, p.net_cents FROM treasury_branches b JOIN posted p ON p.branch_id = b.id ORDER BY p.net_cents DESC;',
        keyRules: ['Exclude unposted/pending rows inside `WHERE` prior to grouping', 'Pre-aggregate postings in `WITH` CTEs cleanly', 'Keep lock updates strictly ascending by primary key ID'],
        commonMistakes: ['Including reversed/unposted pending items in EOD settled revenue', 'Using `FLOAT` or missing bind variables in production treasury queries'],
        terminology: [
          { term: 'EOD Reconciliation', definition: 'End-of-day settled ledger aggregation verifying posted debits and credits balance per branch cleanly.' },
          { term: 'Branch Dimension Join', definition: 'Joining pre-aggregated ledger facts back to normalized branch reference tables 1:1.' }
        ],
        code: `CREATE TABLE treasury_branches (id INT, region TEXT);\nCREATE TABLE journal_postings (id INT, branch_id INT, cents INT, posted INT);\nINSERT INTO treasury_branches VALUES (1, 'EMEA'), (2, 'APAC');\nINSERT INTO journal_postings VALUES (1, 1, 80000, 1), (2, 1, -15000, 1), (3, 2, 95000, 1), (4, 2, 40000, 0);\nSELECT b.region, SUM(j.cents) AS net_cents\nFROM treasury_branches b\nINNER JOIN journal_postings j ON j.branch_id = b.id\nWHERE j.posted = 1\nGROUP BY b.region\nORDER BY net_cents DESC;`,
        expectedOutput: 'CREATE TABLE treasury_branches (id, region)\nCREATE TABLE journal_postings (id, branch_id, cents, posted)\nINSERT INTO treasury_branches: 2 row(s) added.\nINSERT INTO journal_postings: 4 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'WHERE j.posted = 1 GROUP BY b.region', explanation: 'Sums settled credits and reversals strictly excluding unposted `40000`.' },
          { line: 'ORDER BY net_cents DESC;', explanation: 'Presents net settled regional standings accurately.' }
        ],
        exercise: {
          title: 'Settled Clearinghouse Treasury Report',
          question: 'Create `clear_desks` (`id INT`, `desk TEXT`) and `clear_tx` (`id INT`, `desk_id INT`, `amt INT`, `ok INT`), seed `(1, \'FX\')`, `(2, \'Rates\')` and `(1, 1, 5000, 1)`, `(2, 1, -1000, 1)`, `(3, 2, 6500, 1)`, `(4, 2, 9000, 0)`, join keeping `ok = 1`, sum `amt AS vol` per `d.desk`, and order `vol DESC`.',
          requirements: ['Exclude `ok = 0` before grouping onto `clear_desks`'],
          starterCode: `-- Create clear_desks & clear_tx, seed rows, join & sum ok=1 per d.desk ordered DESC\n`,
          hint: 'Use `SELECT d.desk, SUM(t.amt) AS vol FROM clear_desks d INNER JOIN clear_tx t ON t.desk_id = d.id WHERE t.ok = 1 GROUP BY d.desk ORDER BY vol DESC;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE clear_desks (id, desk)\nCREATE TABLE clear_tx (id, desk_id, amt, ok)\nINSERT INTO clear_desks: 2 row(s) added.\nINSERT INTO clear_tx: 4 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE clear_desks (id INT, desk TEXT);\nCREATE TABLE clear_tx (id INT, desk_id INT, amt INT, ok INT);\nINSERT INTO clear_desks VALUES (1, 'FX'), (2, 'Rates');\nINSERT INTO clear_tx VALUES (1, 1, 5000, 1), (2, 1, -1000, 1), (3, 2, 6500, 1), (4, 2, 9000, 0);\nSELECT d.desk, SUM(t.amt) AS vol FROM clear_desks d INNER JOIN clear_tx t ON t.desk_id = d.id WHERE t.ok = 1 GROUP BY d.desk ORDER BY vol DESC;`,
          solutionExplanation: 'Executes an accurate clearinghouse EOD summary cleanly excluding pending items.'
        },
        mcqs: [
          { q: 'Best composite Oracle index for `journal_postings` if EOD jobs constantly query `WHERE posted = 1 AND branch_id = :b` over 500M rows?', opts: ['`BITMAP(posted)` on live OLTP!', '**Composite `B-Tree` `(branch_id, posted, cents)`** (or function-based / partitioned `LOCAL` index)!', '`HASH` only', 'Unindexed'], ans: 1, exp: 'Never put `BITMAP` indexes on live concurrent OLTP tables!' },
          { q: 'Why aggregate `journal_postings` inside `WITH posted AS (...)` before joining `treasury_branches`?', opts: ['Keeps joins 1:1 avoiding multiplication fanout if a second child table joins later!', 'Saves Oracle from `DUAL`', 'Enables `AUTOCOMMIT`', 'Skips constraints'], ans: 0, exp: 'Clean modular relational pattern.' },
          { q: 'In real Oracle batch jobs processing 500K postings procedurally in PL/SQL, which construct beats row loops by 20x?', opts: ['`DBMS_OUTPUT.PUT_LINE`', '**`BULK COLLECT LIMIT 500` + `FORALL`**!', '`COMMIT` inside every loop iteration', 'Dynamic string SQL'], ans: 1, exp: 'Minimal context switches with bounded PGA usage.' },
          { q: 'If an operator accidentally ran `DELETE FROM journal_postings;` and `COMMIT`ed 2 minutes ago, fastest recovery?', opts: ['Wait 4 hours for tape restore', 'Run **Flashback Query (`AS OF TIMESTAMP`)** to inspect and re-insert deleted rows immediately!', 'Restart Listener', 'Check Recycle Bin for rows'], ans: 1, exp: 'Note Recycle Bin restores *dropped tables*, while Flashback Query restores *deleted rows*!' },
          { q: 'Why enforce `NUMBER(14, 0)` / integer cents + explicit `COMMIT` on multi-step Oracle treasury transfers?', opts: ['Exact base-10 arithmetic plus all-or-nothing ACID atomicity across debit + credit!', 'Required by `LISTAGG`', 'Enables empty string equality', 'Disables UNDO'], ans: 0, exp: 'Core transactional fintech guarantee.' }
        ]
      }
    ]
  }
]);

const projects: ProjectItem[] = [
  {
    id: 'oracle-proj-1',
    title: 'Oracle Relational Account Balance & Ledger Report',
    difficulty: 'Beginner',
    overview: 'Build an immutable delta-posting ledger tracking credits and debits per corporate account using exact arithmetic.',
    objectives: ['Record immutable signed delta entries', 'Compute net account balances cleanly via `GROUP BY`'],
    requiredConcepts: ['Immutable Ledger', 'SUM Aggregation', 'GROUP BY', 'Exact NUMBER Types'],
    steps: ['Create `ledger` table', 'Seed positive credit and negative debit entries', 'Group and rank net balances descending'],
    sourceCode: `CREATE TABLE ledger (id INT PRIMARY KEY, acct TEXT, delta INT);\nINSERT INTO ledger VALUES (1, 'Core', 500), (2, 'Core', -120);\nSELECT acct, SUM(delta) AS balance FROM ledger GROUP BY acct;`,
    expectedResult: 'CREATE TABLE ledger (id, acct, delta)\nINSERT INTO ledger: 2 row(s) added.\nSELECT returned 1 row(s).',
    explanation: 'Immutable postings maintain full auditability without mutating historical entries.',
    extensions: ['Partition yearly via `INTERVAL` + `LOCAL` indexes', 'Expose live rollups via Materialized Views'],
    languageLabel: 'SQL'
  },
  {
    id: 'oracle-proj-branch-joins',
    title: 'ANSI Multi-Branch Volume & MERGE Workflow',
    difficulty: 'Intermediate',
    overview: 'Join normalized regional branches cleanly using ANSI SQL (replacing legacy `(+)`) and rank volume descending.',
    objectives: ['Use portable ANSI `INNER JOIN` syntax', 'Aggregate settled branch volume descending'],
    requiredConcepts: ['ANSI JOIN', 'GROUP BY', 'Oracle 12c+ Pagination'],
    steps: ['Create `ora_branches` and `ora_tx`', 'Seed branch and transaction data', 'Join and aggregate regional totals'],
    sourceCode: `CREATE TABLE ora_branches (id INT, city TEXT);\nCREATE TABLE ora_tx (id INT, branch_id INT, amt INT);\nINSERT INTO ora_branches VALUES (1, 'NYC'), (2, 'BLR');\nINSERT INTO ora_tx VALUES (10, 1, 800), (11, 2, 1200);\nSELECT b.city, SUM(t.amt) AS vol FROM ora_branches b INNER JOIN ora_tx t ON t.branch_id = b.id GROUP BY b.city ORDER BY vol DESC;`,
    expectedResult: 'CREATE TABLE ora_branches (id, city)\nCREATE TABLE ora_tx (id, branch_id, amt)\nINSERT INTO ora_branches: 2 row(s) added.\nINSERT INTO ora_tx: 2 row(s) added.\nSELECT returned 2 row(s).',
    explanation: 'Clean ANSI Oracle SQL ready for 19c and 23ai deployments.',
    extensions: ['Bind filters cleanly with `:city`', 'Use `FETCH FIRST N ROWS ONLY`'],
    languageLabel: 'SQL'
  },
  {
    id: 'oracle-proj-treasury-kpi',
    title: 'Enterprise Treasury EOD Reconciliation Pipeline',
    difficulty: 'Advanced',
    overview: 'Aggregate posted treasury debits and credits per region while excluding pending entries via pre-filtered CTEs.',
    objectives: ['Exclude unposted entries in `WHERE` before grouping', 'Sort settled regional net positions descending'],
    requiredConcepts: ['WITH CTE', 'Pre-Group Filtering', 'Treasury Reconciliation'],
    steps: ['Create `treasury_branches` and `journal_postings`', 'Seed posted and unposted items', 'Aggregate settled regional KPIs descending'],
    sourceCode: `CREATE TABLE treasury_branches (id INT, region TEXT);\nCREATE TABLE journal_postings (id INT, branch_id INT, cents INT, posted INT);\nINSERT INTO treasury_branches VALUES (1, 'EMEA'), (2, 'APAC');\nINSERT INTO journal_postings VALUES (1, 1, 80000, 1), (2, 1, -15000, 1), (3, 2, 95000, 1), (4, 2, 40000, 0);\nSELECT b.region, SUM(j.cents) AS net_cents FROM treasury_branches b INNER JOIN journal_postings j ON j.branch_id = b.id WHERE j.posted = 1 GROUP BY b.region ORDER BY net_cents DESC;`,
    expectedResult: 'CREATE TABLE treasury_branches (id, region)\nCREATE TABLE journal_postings (id, branch_id, cents, posted)\nINSERT INTO treasury_branches: 2 row(s) added.\nINSERT INTO journal_postings: 4 row(s) added.\nSELECT returned 2 row(s).',
    explanation: 'Models enterprise EOD reconciliation pipelines safely.',
    extensions: ['Back up with RMAN incremental sets', 'Guard multi-tenant access with `DBMS_RLS` VPD'],
    languageLabel: 'SQL'
  }
];

export const batch5OracleCourse = {
  modules,
  projects
};
