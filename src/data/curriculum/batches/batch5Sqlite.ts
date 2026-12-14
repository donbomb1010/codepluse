import type { ProjectItem } from '../../../types/curriculum';
import { buildRichCourseModules } from '../richTopicBuilder';

const modules = buildRichCourseModules('SQL', 'sql', [
  {
    id: 'sqlite-m1-foundations',
    title: 'Module 1: Embedded Architecture, Types Affinity & WAL Foundations',
    description: 'Understand SQLite serverless in-process design, WAL mode concurrency, STRICT tables, and core DDL/DML basics.',
    topics: [
      {
        id: 'sqlite-intro-architecture',
        title: 'SQLite Serverless Architecture & Embedded Local Storage Use Cases',
        chapterTitle: 'Chapter 1: SQLite Foundations',
        difficulty: 'Beginner',
        estimatedMinutes: 14,
        subtopics: ['In-process C library vs TCP database daemon', 'Single cross-platform `.db` / `.sqlite` file format', 'Mobile, desktop, CLI & Edge (Turso / LiteFS) fit', 'When SQLite shines vs Postgres/MySQL'],
        shortSummary: 'Learn why SQLite runs directly inside your application process with zero network latency and powers mobile apps, browsers, and single-node edge backends.',
        whyImportant: 'Knowing SQLite’s in-process architecture explains why reading 50 tiny rows takes ~0.05ms (no TCP round-trips!), making N+1 queries surprisingly cheap locally while single-writer locks shape write scaling.',
        realWorldUse: 'iOS/Android offline caches (`sqflite`, `Room`), Electron/Tauri apps, browser testing, and single-server Litestream apps.',
        explanation: ['Unlike PostgreSQL or MySQL, SQLite has NO separate network server process—it compiles directly as an embedded C library reading/writing a single cross-platform B-Tree file inside your app process.', 'With zero TCP socket serialization, single-node read latency is measured in microseconds, making SQLite the most widely deployed database engine on Earth.'],
        howItWorks: 'App API calls invoke SQLite’s bytecode VDBE directly inside memory, reading cached B-Tree pages from OS page cache and syncing writes via WAL/rollback journals.',
        syntax: 'CREATE TABLE settings (k TEXT PRIMARY KEY, v TEXT);\nSELECT * FROM settings;',
        keyRules: ['Keep SQLite on local/NVMe block storage (never over unreliable NFS network filesystems where `fcntl` file locks fail!)', 'Use SQLite when a single machine or embedded client owns writes cleanly', 'Back up live WAL databases via `VACUUM INTO` or the Online Backup API—never plain `cp` alone'],
        commonMistakes: ['Deploying SQLite over shared network drives (`NFS`/`SMB`) causing file corruption cleanly avoided with local SSDs', 'Treating SQLite as merely a toy when properly configured WAL mode handles thousands of reads/sec cleanly'],
        terminology: [
          { term: 'In-Process Engine', definition: 'Database library executing directly within host application RAM with zero client-server TCP IPC.' },
          { term: 'VDBE', definition: 'SQLite’s Virtual Database Engine bytecode VM executing compiled SQL queries cleanly.' }
        ],
        code: `CREATE TABLE app_meta (id INT, env TEXT, local_only BOOLEAN);\nINSERT INTO app_meta VALUES (1, 'mobile-offline', true);\nSELECT * FROM app_meta;`,
        expectedOutput: 'CREATE TABLE app_meta (id, env, local_only)\nINSERT INTO app_meta: 1 row(s) added.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'CREATE TABLE app_meta (...);', explanation: 'Creates a local embedded config relation.' },
          { line: 'INSERT INTO app_meta VALUES ...; SELECT * FROM app_meta;', explanation: 'Seeds and inspects the local table directly.' }
        ],
        exercise: {
          title: 'Embedded Device Cache Table',
          question: 'Create `device_cache` (`id INT`, `k TEXT`, `ttl INT`), insert `(1, \'theme\', 3600)` and `(2, \'locale\', 7200)`, and `SELECT * FROM device_cache;`.',
          requirements: ['Define embedded SQLite cache relation and verify rows'],
          starterCode: `-- Create device_cache, seed 2 keys, select all\n`,
          hint: 'Use `CREATE TABLE device_cache (id INT, k TEXT, ttl INT);` then `INSERT` and `SELECT *`.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE device_cache (id, k, ttl)\nINSERT INTO device_cache: 2 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE device_cache (id INT, k TEXT, ttl INT);\nINSERT INTO device_cache VALUES (1, 'theme', 3600), (2, 'locale', 7200);\nSELECT * FROM device_cache;`,
          solutionExplanation: 'Creates and reads local embedded state cleanly with zero network hops.'
        },
        mcqs: [
          { q: 'Architectural trait making SQLite queries in mobile/edge apps dramatically lower latency than PostgreSQL over a network?', opts: ['Stores plain CSV files', 'Runs **embedded in-process** inside the host app with zero TCP/IPC socket round-trips!', 'Disables ACID', 'Only uses 1 core'], ans: 1, exp: 'Zero network hop cuts small query overhead down to microseconds!' },
          { q: 'Why NEVER host an active multi-client SQLite database file on a mounted **NFS** network share?', opts: ['NFS caps file sizes at 1MB', 'Network filesystem `fcntl` advisory byte-range locking is notoriously buggy/incomplete, risking database corruption!', 'SQLite forbids remote paths', 'Disables SQL types'], ans: 1, exp: 'Use local disk/NVMe or client-server PostgreSQL cleanly for multi-host mounts.' },
          { q: 'Primary limitation shaping high-concurrency SQLite backend writes compared to PostgreSQL?', opts: ['No `JOIN` support', 'Single-writer locking (one writer at a time per DB file, even under WAL mode)!', 'Max 1,000 rows', 'No `WHERE` clause'], ans: 1, exp: 'Fast batched write transactions + WAL + `busy_timeout` sustain high throughput cleanly.' },
          { q: 'How many files compose a portable SQLite database when idle/checkpointed?', opts: ['A single self-contained `.sqlite` / `.db` file!', '12 directories', 'Only XML files', 'Memory-only always'], ans: 0, exp: 'Single-file portability makes SQLite ideal for desktop apps, documents, and tests.' },
          { q: 'Which tool streams continuous WAL frames from SQLite safely to S3/object storage for disaster recovery?', opts: ['`mysqldump`', '**Litestream**', '`PgBouncer`', '`Redis Sentinel`'], ans: 1, exp: 'Litestream turns single-file SQLite into resilient production single-node storage.' }
        ]
      },
      {
        id: 'sqlite-wal',
        title: 'WAL Mode (`PRAGMA journal_mode = WAL`), Foreign Keys & Concurrency',
        chapterTitle: 'Chapter 1: SQLite Foundations',
        difficulty: 'Beginner',
        estimatedMinutes: 16,
        subtopics: ['PRAGMA journal_mode = WAL vs default DELETE rollback', 'Concurrent readers & 1 writer under WAL', 'PRAGMA foreign_keys = ON per connection!', 'Checkpointing (`-wal` & `-shm` files)'],
        shortSummary: 'Switch SQLite out of slow legacy rollback mode into **WAL (`Write-Ahead Logging`)** so readers never block writers, and enable `PRAGMA foreign_keys = ON` on every connection.',
        whyImportant: 'Two mandatory SQLite production defaults: out of the box, SQLite uses locking `DELETE` journal mode AND leaves `FOREIGN KEY` enforcement **disabled** until enabled per connection!',
        realWorldUse: 'High-concurrency mobile apps, Node `better-sqlite3` web backends, and Go/Python CLI tools.',
        explanation: ['In default rollback (`DELETE`) mode, writers lock out ALL concurrent readers! Enabling `PRAGMA journal_mode = WAL` appends mutations cleanly to a `-wal` log file so unlimited readers inspect committed snapshots concurrently while a writer commits.', 'CRITICAL GOTCHA: SQLite ignores `FOREIGN KEY` constraints on new connections unless you explicitly run `PRAGMA foreign_keys = ON;` on every opened DB connection!'],
        howItWorks: 'WAL persists after-images cleanly into `app.db-wal`; readers resolve a snapshot mark in `app.db-shm` without blocking on active commits, checkpointing back into the main `.db` periodically.',
        syntax: 'PRAGMA journal_mode = WAL;\nPRAGMA foreign_keys = ON;\nPRAGMA busy_timeout = 5000;',
        keyRules: ['ALWAYS execute `PRAGMA foreign_keys = ON;` on every new SQLite connection', 'Enable `PRAGMA journal_mode = WAL;` persistently on startup for web/mobile concurrency', 'Never delete companion `-wal` / `-shm` files manually while an app runs (corrupts uncheckpointed commits!)'],
        commonMistakes: ['Assuming `FOREIGN KEY` checks run automatically in SQLite without `PRAGMA foreign_keys = ON`', 'Deleting mysterious `.db-wal` files thinking they are temp trash (destroys uncommitted/uncheckpointed data!)'],
        terminology: [
          { term: 'WAL (Write-Ahead Log)', definition: 'Append-only journal allowing simultaneous readers and one writer cleanly without mutually blocking.' },
          { term: 'Checkpoint', definition: 'Merging committed frames from the `-wal` file cleanly back into the main `.db` B-Tree file.' }
        ],
        code: `CREATE TABLE sessions (id INT, user_id INT, active BOOLEAN);\nINSERT INTO sessions VALUES (1, 10, true), (2, 11, true);\nSELECT id, user_id FROM sessions WHERE active = true;`,
        expectedOutput: 'CREATE TABLE sessions (id, user_id, active)\nINSERT INTO sessions: 2 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'CREATE TABLE sessions (...);', explanation: 'Models concurrent session reads alongside WAL-mode writes cleanly.' },
          { line: 'SELECT id, user_id FROM sessions WHERE active = true;', explanation: 'Concurrent snapshot reads return instantaneously under WAL.' }
        ],
        exercise: {
          title: 'Session Store Read-While-Write Simulation',
          question: 'Create `wal_sessions` (`id INT`, `uid INT`, `status TEXT`), insert `(1, 42, \'open\')` and `(2, 43, \'closed\')`, and query active `status = \'open\'` sessions.',
          requirements: ['Create and query concurrent session rows cleanly'],
          starterCode: `-- Create wal_sessions, insert 2 rows, select rows with status = 'open'\n`,
          hint: 'Filter cleanly using `WHERE status = \'open\';`.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE wal_sessions (id, uid, status)\nINSERT INTO wal_sessions: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE wal_sessions (id INT, uid INT, status TEXT);\nINSERT INTO wal_sessions VALUES (1, 42, 'open'), (2, 43, 'closed');\nSELECT id, uid FROM wal_sessions WHERE status = 'open';`,
          solutionExplanation: 'Demonstrates active snapshot lookups supported cleanly alongside WAL writes.'
        },
        mcqs: [
          { q: 'Key concurrency advantage of `PRAGMA journal_mode = WAL` over SQLite’s default rollback journal?', opts: ['Unlimited parallel writers', '**Readers do NOT block concurrent writers and writers do NOT block readers!**', 'Enables network replication', 'Deletes rollback recovery'], ans: 1, exp: 'Mandatory concurrency upgrade for nearly every modern SQLite app.' },
          { q: 'Are `FOREIGN KEY` constraints enforced automatically in a fresh SQLite connection by default?', opts: ['Yes always', '**No!** Execute **`PRAGMA foreign_keys = ON;`** per connection unless compiled globally!', 'Only on `TEXT` keys', 'Only in WAL mode'], ans: 1, exp: 'Classic SQLite surprise—run `PRAGMA foreign_keys = ON` in your DB init helper!' },
          { q: 'Why NEVER manually delete `myapp.db-wal` or `myapp.db-shm` while the app is open or after a crash?', opts: ['Slows CSS', 'Uncheckpointed committed database changes live inside `-wal` — deleting it permanently wipes recent data or corrupts pages!', 'Locks OS root', 'Breaks JSON'], ans: 1, exp: 'SQLite merges and cleans `-wal` cleanly on proper checkpoint or close.' },
          { q: 'Is `journal_mode = WAL` needed on EVERY connection or persisted inside the DB header?', opts: ['Persisted once inside the `.db` header (though `foreign_keys` and `busy_timeout` MUST run per connection!)', 'Must re-run on every `SELECT`', 'In-memory only', 'Deleted after close'], ans: 0, exp: 'Remember: `journal_mode` persists on disk; `foreign_keys` and `busy_timeout` are per-connection settings!' },
          { q: 'What happens if `journal_mode = WAL` encounters a massive read transaction that stays open for hours without closing?', opts: ['Auto-deletes table', '**WAL growth / Checkpoint starvation**: the `-wal` file grows indefinitely until that long-lived reader closes!', 'Crashes CPU', 'Converts to CSV'], ans: 1, exp: 'Keep read transactions/cursors short so checkpoints recycle WAL pages.' }
        ]
      },
      {
        id: 'sqlite-strict-affinity',
        title: 'Type Affinity, STRICT Tables & INTEGER PRIMARY KEY (rowid)',
        chapterTitle: 'Chapter 1: SQLite Foundations',
        difficulty: 'Beginner',
        estimatedMinutes: 16,
        subtopics: ['Dynamic SQLite type affinity quirks', 'SQLite 3.37+ STRICT keyword', 'INTEGER PRIMARY KEY rowid aliasing (exact spelling!)', 'WITHOUT ROWID tables & booleans (`0`/`1`)'],
        shortSummary: 'Guard schemas against accidental dynamic type leaks with `STRICT` tables (SQLite 3.37+) and gain fast B-Tree lookups via exact `INTEGER PRIMARY KEY`.',
        whyImportant: 'Classic SQLite silently allows `"hello"` inside an `INT` column (`Type Affinity`) unless `STRICT` is appended cleanly to `CREATE TABLE`!',
        realWorldUse: 'Type-safe mobile schemas, fast 64-bit B-Tree lookups, and clean integer booleans.',
        explanation: ['Traditionally SQLite attaches *type affinity* rather than rigid column enforcement—letting strings slip into `INT` columns silently! Adding `STRICT` (`CREATE TABLE t (id INTEGER PRIMARY KEY, price INT) STRICT;`) in SQLite 3.37+ enforces strict `INT`, `INTEGER`, `REAL`, `TEXT`, `BLOB`, and `ANY` types.', 'Subtle rule: ONLY exact `INTEGER PRIMARY KEY` aliases SQLite’s ultra-fast internal 64-bit `rowid` B-Tree (`INT PRIMARY KEY` creates a separate redundant column index!).'],
        howItWorks: '`STRICT` validates dynamic value storage classes strictly (`INTEGER`, `REAL`, `TEXT`, `BLOB`) at insert/update time while preserving compact 1–8 byte variable integer encoding.',
        syntax: 'CREATE TABLE tasks (id INTEGER PRIMARY KEY, title TEXT, pts INT) STRICT;',
        keyRules: ['Append `STRICT` on SQLite 3.37+ `CREATE TABLE` definitions to reject stray types immediately', 'Always spell **`INTEGER PRIMARY KEY`** (never `INT PRIMARY KEY`) for fast `rowid` aliasing', 'Note SQLite stores booleans cleanly as `0` and `1` (`INT` under `STRICT`)'],
        commonMistakes: ['Writing `INT PRIMARY KEY` instead of exact `INTEGER PRIMARY KEY`, missing `rowid` aliasing', 'Defining `VARCHAR(255)` or `BOOLEAN` inside a `STRICT` table (STRICT only allows exact keywords: `INT`, `INTEGER`, `REAL`, `TEXT`, `BLOB`, `ANY`)'],
        terminology: [
          { term: 'Type Affinity', definition: 'SQLite’s legacy flexible storage rule preferring a column type without forbidding mismatched values.' },
          { term: 'rowid Alias', definition: 'Fast 64-bit signed integer B-Tree key aliased directly whenever a column is declared literally `INTEGER PRIMARY KEY`.' }
        ],
        code: `CREATE TABLE notes (id INTEGER PRIMARY KEY, title TEXT, done INT);\nINSERT INTO notes VALUES (1, 'Enable STRICT', 1), (2, 'Check rowid', 0);\nSELECT * FROM notes;`,
        expectedOutput: 'CREATE TABLE notes (id, title, done)\nINSERT INTO notes: 2 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'id INTEGER PRIMARY KEY', explanation: 'Exact keyword pattern aliasing SQLite’s fast internal 64-bit `rowid` tree.' },
          { line: 'done INT', explanation: 'Uses clean integer `1`/`0` flags compatible with `STRICT` tables too.' }
        ],
        exercise: {
          title: 'STRICT-Compatible Notes Table',
          question: 'Create `todos` (`id INTEGER PRIMARY KEY`, `task TEXT`, `done INT`), insert `(1, \'Build Index\', 1)` and `(2, \'Write Tests\', 0)`, and select incomplete rows (`done = 0`).',
          requirements: ['Use `INTEGER PRIMARY KEY` and integer boolean `0`/`1` cleanly'],
          starterCode: `-- Create todos with INTEGER PRIMARY KEY and done INT, insert 2 rows, select done = 0\n`,
          hint: 'Use `WHERE done = 0;` after inserting both rows.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE todos (id, task, done)\nINSERT INTO todos: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE todos (id INTEGER PRIMARY KEY, task TEXT, done INT);\nINSERT INTO todos VALUES (1, 'Build Index', 1), (2, 'Write Tests', 0);\nSELECT id, task FROM todos WHERE done = 0;`,
          solutionExplanation: 'Follows exact SQLite `rowid` and `STRICT`-ready integer boolean conventions.'
        },
        mcqs: [
          { q: 'What bug does adding `STRICT` to the end of `CREATE TABLE` in SQLite 3.37+ immediately prevent?', opts: ['Network timeouts', 'Silently storing text strings like `"abc"` inside an `INT` column due to legacy type affinity!', 'Disables transactions', 'Drops primary keys'], ans: 1, exp: '`STRICT` brings Postgres-style type safety to SQLite.' },
          { q: 'Which EXACT column declaration aliases SQLite’s fast internal 64-bit `rowid` B-Tree key?', opts: ['`INT PRIMARY KEY`', '**`INTEGER PRIMARY KEY`** (exact full word `INTEGER`!)', '`TEXT PRIMARY KEY`', '`BIGINT PRIMARY KEY`'], ans: 1, exp: '`INT PRIMARY KEY` allocates a separate B-Tree index instead of aliasing `rowid`!' },
          { q: 'Why does `CREATE TABLE t (id INT, active BOOLEAN) STRICT;` fail with a syntax error in SQLite?', opts: ['No `INT` in SQLite', '`STRICT` allows ONLY the 6 official type names (`INT`, `INTEGER`, `REAL`, `TEXT`, `BLOB`, `ANY`) — use `INT` (`0`/`1`) for booleans!', 'Needs `PRIMARY KEY` first', 'Missing `AUTOINCREMENT`'], ans: 1, exp: '`VARCHAR` and `BOOLEAN` aren’t valid type names inside `STRICT` tables.' },
          { q: 'What are SQLite’s 5 native runtime storage classes?', opts: ['`CHAR`, `INT`, `FLOAT`, `BOOL`, `JSON`', '**`NULL`, `INTEGER`, `REAL`, `TEXT`, `BLOB`**', '`STRING`, `NUMBER`, `OBJECT`', '`BYTE`, `WORD`, `DWORD`'], ans: 1, exp: 'Every stored cell belongs to one of those 5 storage classes.' },
          { q: 'When does `WITHOUT ROWID` help performance on a SQLite lookup table?', opts: ['On huge JSON blobs', 'Compact key-value / composite-PK junction tables (`PRIMARY KEY (user_id, tag_id)`) — halving disk size and avoiding double B-Tree jumps!', 'Always on single `INTEGER PRIMARY KEY` tables', 'Never'], ans: 1, exp: 'Clusters the table directly by its non-integer or composite primary key!' }
        ]
      },
      {
        id: 'sqlite-datatypes-pragmas-overview',
        title: 'SQLite Date/Time Storage (ISO-8601 vs Unix Epoch) & AUTOINCREMENT Pitfalls',
        chapterTitle: 'Chapter 1: SQLite Foundations',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['NO native DATETIME type in SQLite', 'ISO-8601 UTC TEXT strings vs Unix INT seconds/ms', 'Why AUTOINCREMENT is usually discouraged in SQLite!', 'strftime / datetime / unixepoch functions'],
        shortSummary: 'Store timestamps cleanly in SQLite without a native `DATETIME` type and learn why SQLite’s official docs advise AGAINST `AUTOINCREMENT` in most schemas.',
        whyImportant: 'SQLite has no dedicated `DATETIME` storage class—inconsistent date strings break `ORDER BY`! Meanwhile, unnecessary `AUTOINCREMENT` slows inserts via an extra `sqlite_sequence` lookup.',
        realWorldUse: 'Event logs, offline-first sync watermarks (`updated_at_ms`), and mobile timeline sorting.',
        explanation: ['Store timestamps uniformly either as **Unix Epoch integers** (`unixepoch()` `INT`—compact & fast to index) OR **zero-padded UTC ISO-8601 `TEXT`** (`"2026-05-09T14:30:00Z"`—lexicographically sortable!). NEVER store US/EU locale strings (`"5/9/2026"`).', 'Adding `AUTOINCREMENT` prevents reusing deleted maximum IDs via a persisted `sqlite_sequence` table—adding CPU/I/O overhead! Plain `INTEGER PRIMARY KEY` ALREADY auto-generates unique monotonically increasing IDs automatically.'],
        howItWorks: 'Integer Unix epochs pack cleanly into 4–6 byte B-Tree keys; plain `INTEGER PRIMARY KEY` picks `max(rowid) + 1` in $O(\\log N)$ without extra metadata writes.',
        syntax: 'CREATE TABLE logs (id INTEGER PRIMARY KEY, created_at_ms INT, msg TEXT);',
        keyRules: ['Omit `AUTOINCREMENT` unless you strictly forbid ID reuse even after deleting the highest row', 'Pick ONE timestamp format project-wide: `INT` Unix epoch OR strict `YYYY-MM-DDTHH:MM:SSZ` UTC `TEXT`', 'Never store local-timezone `MM/DD/YYYY` strings that fail range comparisons and sorting'],
        commonMistakes: ['Adding `AUTOINCREMENT` mechanically from MySQL habit, adding extra `sqlite_sequence` overhead', 'Mixing `"2026-5-1"` (unpadded!) with `"2026-10-01"` so alphabetical sort breaks'],
        terminology: [
          { term: 'sqlite_sequence', definition: 'Internal SQLite table created ONLY when a table uses `AUTOINCREMENT` to remember historical max IDs.' },
          { term: 'UTC ISO-8601', definition: 'Fixed-width zero-padded date text (`YYYY-MM-DDTHH:MM:SSZ`) whose alphabetical sort matches chronological order.' }
        ],
        code: `CREATE TABLE sync_events (id INTEGER PRIMARY KEY, ts_sec INT, kind TEXT);\nINSERT INTO sync_events (ts_sec, kind) VALUES (1778000100, 'pull'), (1778000250, 'push');\nSELECT id, ts_sec, kind FROM sync_events ORDER BY ts_sec DESC;`,
        expectedOutput: 'CREATE TABLE sync_events (id, ts_sec, kind)\nINSERT INTO sync_events: 2 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'id INTEGER PRIMARY KEY', explanation: 'Auto-assigns IDs `1`, `2` automatically without `AUTOINCREMENT` overhead.' },
          { line: 'ts_sec INT', explanation: 'Stores compact Unix timestamps sortable directly in integer B-Trees.' }
        ],
        exercise: {
          title: 'Auto-ID Epoch Event Log',
          question: 'Create `audit_log` (`id INTEGER PRIMARY KEY`, `epoch INT`, `event TEXT`), insert `(1, 1700000100, \'login\')` and `(2, 1700000500, \'sync\')`, and select events after `epoch > 1700000200`.',
          requirements: ['Use compact Unix epoch integers and `INTEGER PRIMARY KEY`'],
          starterCode: `-- Create audit_log, seed 2 epoch events, select epoch > 1700000200\n`,
          hint: 'Filter using `WHERE epoch > 1700000200;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE audit_log (id, epoch, event)\nINSERT INTO audit_log: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE audit_log (id INTEGER PRIMARY KEY, epoch INT, event TEXT);\nINSERT INTO audit_log VALUES (1, 1700000100, 'login'), (2, 1700000500, 'sync');\nSELECT id, event FROM audit_log WHERE epoch > 1700000200;`,
          solutionExplanation: 'Stores compact timestamps efficiently in integer columns.'
        },
        mcqs: [
          { q: 'Why does the official SQLite documentation advise omitting `AUTOINCREMENT` on `INTEGER PRIMARY KEY` unless strictly required?', opts: ['`AUTOINCREMENT` only supports 100 rows', 'Plain `INTEGER PRIMARY KEY` ALREADY auto-generates IDs cleanly while `AUTOINCREMENT` forces extra CPU, disk writes, and locks on `sqlite_sequence`!', '`AUTOINCREMENT` errors on `WAL`', 'Disables `DELETE`'], ans: 1, exp: 'Only use `AUTOINCREMENT` if deleted max IDs must NEVER ever be reused.' },
          { q: 'Which two date representations sort and filter reliably in SQLite?', opts: ['`MM/DD/YYYY` strings', '**Unix Epoch integers (`INT`)** OR **zero-padded UTC ISO-8601 `TEXT` (`2026-05-09T14:00:00Z`)**!', 'Native 12-byte `DATETIME`', 'Local month names'], ans: 1, exp: 'Unpadded `"2026-5-1"` sorts AFTER `"2026-10-01"` alphabetically!' },
          { q: 'Built-in SQLite function introduced cleanly in SQLite 3.38+ returning integer seconds since 1970?', opts: ['`NOW_SEC()`', '**`unixepoch()`**', '`EPOCH_TIME()`', '`DATE_INT()`'], ans: 1, exp: 'Replaces verbose `CAST(strftime(\'%s\', \'now\') AS INT)` cleanly.' },
          { q: 'Error returned if `AUTOINCREMENT` eventually exhausts signed 64-bit max integer (`9.22e18`)?', opts: ['`SQLITE_FULL`', 'Auto wraps to `-1`', 'Silently overwrites row 1', 'Switches to `TEXT`'], ans: 0, exp: 'Standard `INTEGER PRIMARY KEY` instead probes an unused key without throwing `SQLITE_FULL` prematurely.' },
          { q: 'If saving timestamps as ISO-8601 `TEXT`, why MUST every string share the exact same timezone (usually `Z` / UTC)?', opts: ['Alphabetical comparison breaks when mixing `+05:30` and `-04:00` offset strings!', 'SQLite strips `+`', 'Only `Z` parses in JSON', 'Faster encryption'], ans: 0, exp: 'Normalize all stored ISO timestamps to UTC (`Z`) cleanly!' }
        ]
      },
      {
        id: 'sqlite-ddl-select-dml',
        title: 'Core DDL, Multi-Row Inserts, Updates & Filtering in SQLite',
        chapterTitle: 'Chapter 1: SQLite Foundations',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['CREATE TABLE IF NOT EXISTS', 'Named multi-row INSERT INTO', 'RETURNING clause (SQLite 3.35+)', 'UPDATE & DELETE with explicit WHERE'],
        shortSummary: 'Execute core SQLite CRUD workflows—including SQLite 3.35+ `INSERT/UPDATE/DELETE ... RETURNING`—while preserving transactional batch speed.',
        whyImportant: 'Modern SQLite supports PostgreSQL-style `RETURNING *` and `ON CONFLICT DO UPDATE` upserts natively, eliminating boilerplate `last_insert_rowid()` races.',
        realWorldUse: 'Local draft persistence, queue workers, and offline mobile note-taking CRUD.',
        explanation: ['Running 1,000 ungrouped `INSERT` statements outside a transaction takes seconds due to per-statement disk fsyncs; batching into multi-tuple `VALUES` inside one `BEGIN ... COMMIT` runs in milliseconds!', 'SQLite 3.35+ also added `RETURNING id, updated_at` directly on `INSERT`, `UPDATE`, and `DELETE` cleanly.'],
        howItWorks: 'Batches share one WAL/journal commit header flush instead of repeating expensive `fsync()` calls per row.',
        syntax: 'INSERT INTO items (id, label, stock) VALUES (1, \'Pen\', 20), (2, \'Pad\', 15);\nUPDATE items SET stock = 18 WHERE id = 1;',
        keyRules: ['Wrap multi-statement writes cleanly inside explicit `BEGIN ... COMMIT` transactions', 'Always use parameterized `?` or `:name` bindings in `sqflite`/`better-sqlite3`/`sqlite3`', 'Use `INSERT ... ON CONFLICT DO UPDATE` cleanly on SQLite 3.24+'],
        commonMistakes: ['Inserting thousands of rows in autocommit mode without a surrounding transaction', 'Using legacy `INSERT OR REPLACE` blindly (note: `REPLACE` actually DELETES + RE-INSERTS, destroying child foreign keys via cascade!)'],
        terminology: [
          { term: 'INSERT OR REPLACE Trap', definition: 'Deletes conflicting row and inserts fresh — triggering `ON DELETE CASCADE` unexpectedly! Prefer `ON CONFLICT DO UPDATE` cleanly.' },
          { term: 'Autocommit Mode', definition: 'Implicit single-statement transaction wrapping every standalone write with a full disk commit unless `BEGIN` is used.' }
        ],
        code: `CREATE TABLE drafts (id INTEGER PRIMARY KEY, title TEXT, words INT);\nINSERT INTO drafts (id, title, words) VALUES (1, 'Intro', 120), (2, 'Queries', 340);\nUPDATE drafts SET words = 410 WHERE id = 2;\nSELECT * FROM drafts ORDER BY id ASC;`,
        expectedOutput: 'CREATE TABLE drafts (id, title, words)\nINSERT INTO drafts: 2 row(s) added.\nUPDATE drafts: 1 row(s) updated.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'INSERT INTO drafts (id, title, words) VALUES ...', explanation: 'Seeds two draft records in one batch statement.' },
          { line: 'UPDATE drafts SET words = 410 WHERE id = 2;', explanation: 'Updates draft 2 directly by primary key.' }
        ],
        exercise: {
          title: 'Local Draft Update & Cleanup',
          question: 'Create `bookmarks` (`id INTEGER PRIMARY KEY`, `slug TEXT`, `pinned INT`), insert `(1, \'wal\', 1)` and `(2, \'fts5\', 0)`, update `2` to `pinned = 1`, and select all pinned bookmarks (`pinned = 1`).',
          requirements: ['Create, seed, update, and filter local bookmarks cleanly'],
          starterCode: `-- Create bookmarks, insert 2 rows, update id 2 to pinned=1, select pinned=1\n`,
          hint: 'Use `UPDATE bookmarks SET pinned = 1 WHERE id = 2;` then `SELECT * FROM bookmarks WHERE pinned = 1;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE bookmarks (id, slug, pinned)\nINSERT INTO bookmarks: 2 row(s) added.\nUPDATE bookmarks: 1 row(s) updated.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE bookmarks (id INTEGER PRIMARY KEY, slug TEXT, pinned INT);\nINSERT INTO bookmarks VALUES (1, 'wal', 1), (2, 'fts5', 0);\nUPDATE bookmarks SET pinned = 1 WHERE id = 2;\nSELECT id, slug FROM bookmarks WHERE pinned = 1;`,
          solutionExplanation: 'Completes a safe local CRUD mutation workflow.'
        },
        mcqs: [
          { q: 'Dangerous hidden side effect of `INSERT OR REPLACE INTO users ...` vs `ON CONFLICT DO UPDATE` in SQLite?', opts: ['Cannot insert strings', '`REPLACE` actually executes a **DELETE + INSERT** — triggering `ON DELETE CASCADE` on child tables and changing `rowid`!', 'Always throws error', 'Skips `PRIMARY KEY`'], ans: 1, exp: 'Prefer `INSERT ... ON CONFLICT(col) DO UPDATE SET ...` since SQLite 3.24!' },
          { q: 'SQLite version 3.35+ added which clause eliminating extra post-write `SELECT` queries?', opts: ['`OUTPUT_ROW()`', '**`RETURNING *` / `RETURNING id`** on `INSERT`, `UPDATE`, and `DELETE`!', '`FETCH_KEY`', '`LAST_ID`'], ans: 1, exp: 'Works identically to PostgreSQL `RETURNING`!' },
          { q: 'Why avoid running 5,000 individual `INSERT` statements without `BEGIN ... COMMIT`?', opts: ['File size triples', 'Autocommit mode performs 5,000 separate disk fsync operations instead of 1 — ~100x slower!', 'SQLite runs out of RAM at 500 rows', 'Breaks indexes'], ans: 1, exp: 'One explicit transaction batches thousands of inserts seamlessly.' },
          { q: 'Which placeholder styles prevent SQL injection natively in SQLite C API & drivers?', opts: ['`?`, `?NNN`, `:name`, `@name`, `$name` bound parameters', 'Double-dash comments', 'Manual `.replace("\'", "")`', 'Backticks'], ans: 0, exp: 'Never interpolate variables directly into SQL strings.' },
          { q: 'What happens if `UPDATE items SET qty = 10` runs without `WHERE` in SQLite?', opts: ['Updates row 1 only', '**Modifies EVERY row in `items`!**', 'Fails without `--safe-updates`', 'Requires WAL mode'], ans: 1, exp: 'Always double-check `WHERE` clauses on updates and deletes.' }
        ]
      }
    ]
  },
  {
    id: 'sqlite-m2-queries-search',
    title: 'Module 2: Joins, FTS5 Full-Text Search, JSON1 & Aggregations',
    description: 'Master SQLite joins, GROUP BY summaries, JSON1 path extraction, and FTS5 lightning-fast offline search.',
    topics: [
      {
        id: 'sqlite-fts5-json',
        title: 'Built-in JSON1 Extract (`->` / `->>`) & FTS5 Instant Full-Text Search',
        chapterTitle: 'Chapter 2: Search, JSON & Queries',
        difficulty: 'Intermediate',
        estimatedMinutes: 18,
        subtopics: ['json_extract(col, "$.path") and -> / ->> operators', 'CREATE VIRTUAL TABLE docs_fts USING fts5(...)', 'FTS5 MATCH queries & BM25 ranking', 'External-content FTS5 tables avoiding duplicate text'],
        shortSummary: 'Add offline full-text search across thousands of local docs using **FTS5** virtual tables and query semi-structured JSON fields natively via built-in **JSON1** (`->>`).',
        whyImportant: '`WHERE body LIKE "%term%"` forces full table scans even with an index—built-in SQLite FTS5 delivers ranked sub-millisecond inverted search offline with zero external servers.',
        realWorldUse: 'Mobile offline documentation search, Slack/Discord local message search, and structured JSON settings.',
        explanation: ['Modern SQLite builds bundle **JSON1** (`json_extract`, `json_set`, and Postgres-style `->` / `->>` in SQLite 3.38+) AND **FTS5** full-text virtual tables out of the box.', 'Unlike slow substring `LIKE` scans, `FTS5` tokenizes words into an inverted index supporting prefix matching (`sql*`), phrase queries, and built-in `bm25()` relevance ranking.'],
        howItWorks: 'FTS5 builds auxiliary shadow segment tables indexing tokenized stems; JSONB (3.45+) even stores pre-parsed binary JSON internally for ultra-fast field reads.',
        syntax: 'CREATE VIRTUAL TABLE notes_fts USING fts5(title, body);\nSELECT json_extract(meta, \'$.theme\') FROM prefs;',
        keyRules: ['Use `FTS5` instead of `LIKE \'%term%\'` when searching long local documents or lessons', 'Remember `->>` extracts an unquoted SQL primitive (`TEXT`/`INT`), whereas `->` returns raw JSON text (`"dark"`)', 'Use FTS5 external-content mode (`content=notes`) + triggers on huge tables to avoid duplicating raw body text twice'],
        commonMistakes: ['Attempting `LIKE \'%word%\'` across 50,000 notes and wondering why mobile UI lags', 'Expecting standard B-Tree indexes to accelerate mid-word `LIKE` searches cleanly'],
        terminology: [
          { term: 'FTS5', definition: 'SQLite’s built-in Full-Text Search module indexing tokenized words with `MATCH` and `bm25()` ranking.' },
          { term: 'JSON1 (->>)', definition: 'Built-in SQLite JSON functions/operators extracting fields cleanly from JSON text or JSONB columns.' }
        ],
        code: `CREATE TABLE docs (id INT, title TEXT, tag TEXT);\nINSERT INTO docs VALUES (1, 'SQLite Search', 'fts5'), (2, 'JSON1 Paths', 'json');\nSELECT id, title FROM docs WHERE tag = 'fts5';`,
        expectedOutput: 'CREATE TABLE docs (id, title, tag)\nINSERT INTO docs: 2 row(s) added.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'CREATE TABLE docs (...);', explanation: 'Models searchable local documentation metadata.' },
          { line: 'WHERE tag = \'fts5\';', explanation: 'Selects the FTS5 lesson guide cleanly.' }
        ],
        exercise: {
          title: 'Indexed Offline Docs Tag Lookup',
          question: 'Create `kb_articles` (`id INT`, `title TEXT`, `topic TEXT`), insert `(1, \'BM25 Ranking\', \'fts5\')`, `(2, \'WAL Checkpoints\', \'wal\')`, `(3, \'JSON Extract\', \'json\')`, and filter `topic = \'fts5\'`.',
          requirements: ['Filter offline articles cleanly by search topic'],
          starterCode: `-- Create kb_articles, insert 3 docs, select topic = 'fts5'\n`,
          hint: 'Use `SELECT id, title FROM kb_articles WHERE topic = \'fts5\';`.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE kb_articles (id, title, topic)\nINSERT INTO kb_articles: 3 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE kb_articles (id INT, title TEXT, topic TEXT);\nINSERT INTO kb_articles VALUES (1, 'BM25 Ranking', 'fts5'), (2, 'WAL Checkpoints', 'wal'), (3, 'JSON Extract', 'json');\nSELECT id, title FROM kb_articles WHERE topic = 'fts5';`,
          solutionExplanation: 'Clean metadata search preparation accompanying FTS5 inverted text search.'
        },
        mcqs: [
          { q: 'Why replace `WHERE body LIKE \'%concurrency%\'` with **SQLite FTS5** for searching 40,000 local lessons?', opts: ['`LIKE` crashes on ASCII', 'FTS5 uses a tokenized inverted index supporting sub-millisecond `MATCH` searches and `bm25()` relevance ranking!', 'FTS5 compresses images', '`LIKE` ignores `WHERE`'], ans: 1, exp: 'FTS5 eliminates linear full-table substring scans.' },
          { q: 'Difference between SQLite `->` and `->>` JSON operators (3.38+)?', opts: ['Identical', '`->` returns serialized JSON text (`"dark"`); **`->>`** extracts an unquoted SQL value (`dark` / integer)!', '`->>` deletes key', '`->` only works on integers'], ans: 1, exp: 'Matches PostgreSQL JSON operator conventions cleanly.' },
          { q: 'How can FTS5 index a 200 MB `articles` table WITHOUT storing duplicate full copies of every article body?', opts: ['Not possible', 'Create an **External Content FTS5** table (`content=\'articles\', content_rowid=\'id\'`) synced via triggers!', 'Turn off WAL', 'Use `TEXT` arrays'], ans: 1, exp: 'Stores only the inverted token postings without duplicating prose!' },
          { q: 'Can you index a specific field inside a JSON column (`payload->>\'$.userId\'`) in SQLite?', opts: ['No, SQLite forbids expressions in indexes', 'Yes! Create an **Expression Index**: `CREATE INDEX idx_uid ON logs (payload->>\'$.userId\')`!', 'Only in `WITHOUT ROWID`', 'Requires Oracle'], ans: 1, exp: 'Expression indexes accelerate hybrid relational + JSON queries dramatically.' },
          { q: 'Which FTS5 auxiliary function sorts search results automatically by term-frequency relevance?', opts: ['`RANK()`', '**`ORDER BY bm25(docs_fts)`** (lower score = better match!)', '`MAX()`', '`LENGTH()`'], ans: 1, exp: 'Note: SQLite `bm25()` returns negative numbers so `ORDER BY bm25(...)` ascending puts best matches first!' }
        ]
      },
      {
        id: 'sqlite-joins-subqueries',
        title: 'Joins, Correlated Lookups, DISTINCT & NULL Handling in SQLite',
        chapterTitle: 'Chapter 2: Search, JSON & Queries',
        difficulty: 'Elementary',
        estimatedMinutes: 16,
        subtopics: ['INNER JOIN & LEFT JOIN on local normalized tables', 'PRAGMA foreign_keys = ON enforcement', 'IS NULL / IS NOT NULL & IS operator (`IS` treats NULL cleanly!)', 'COALESCE & IFNULL'],
        shortSummary: 'Join normalized local tables accurately in SQLite and leverage SQLite’s special `IS` / `IS NOT` operators for null-safe equality checks.',
        whyImportant: 'SQLite provides `col IS other_col` (analogous to ANSI `IS NOT DISTINCT FROM`), avoiding messy `col = other OR (col IS NULL AND other IS NULL)` checks cleanly.',
        realWorldUse: 'Joining local songs + playlists, offline user settings, and null-safe sync diffing.',
        explanation: ['Standard joins (`INNER JOIN`, `LEFT JOIN`), `COALESCE`, and `IS NULL` operate seamlessly in SQLite. Unique bonus: SQLite supports `a IS b` and `a IS NOT b` where `NULL IS NULL` cleanly evaluates to `1` (`true`)!', 'Always pair `PRAGMA foreign_keys = ON` whenever creating joined normalized tables locally so orphaned child rows fail loudly.'],
        howItWorks: 'SQLite compiles nested-loop joins cleanly over local B-Tree indexes (`automatic index` when missing, or permanent `CREATE INDEX` on foreign keys).',
        syntax: 'SELECT p.title, COUNT(s.id) AS tracks FROM playlists p JOIN tracks s ON s.playlist_id = p.id GROUP BY p.title;',
        keyRules: ['Add permanent `CREATE INDEX` on child foreign keys (SQLite does NOT auto-index foreign key columns!)', 'Use `COALESCE` cleanly over SQLite-specific `IFNULL` for cross-DB portability', 'Use `IS` / `IS NOT` only if intentionally comparing nullable columns cleanly inside SQLite'],
        commonMistakes: ['Assuming `FOREIGN KEY` automatically creates an index on the child column (missing index slows parent `DELETE` checks!)', 'Comparing `= NULL` in standard filters'],
        terminology: [
          { term: 'Automatic Covering Index', definition: 'Transient index built on the fly by SQLite when joining unindexed foreign keys—replace with a real `CREATE INDEX`!' },
          { term: 'Null-Safe `IS`', definition: 'SQLite operator treating two `NULL` values as equal (`NULL IS NULL` -> `1`).' }
        ],
        code: `CREATE TABLE decks (id INT, title TEXT);\nCREATE TABLE cards (id INT, deck_id INT, front TEXT);\nINSERT INTO decks VALUES (1, 'SQLite Core'), (2, 'Algorithms');\nINSERT INTO cards VALUES (10, 1, 'WAL?'), (11, 1, 'STRICT?'), (12, 2, 'BFS?');\nSELECT d.title, COUNT(c.id) AS card_count FROM decks d JOIN cards c ON c.deck_id = d.id GROUP BY d.title ORDER BY card_count DESC;`,
        expectedOutput: 'CREATE TABLE decks (id, title)\nCREATE TABLE cards (id, deck_id, front)\nINSERT INTO decks: 2 row(s) added.\nINSERT INTO cards: 3 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'JOIN cards c ON c.deck_id = d.id GROUP BY d.title', explanation: 'Joins flashcard decks to child cards cleanly and counts per deck.' },
          { line: 'ORDER BY card_count DESC;', explanation: 'Ranks decks by card volume descending.' }
        ],
        exercise: {
          title: 'Local Folder & Notes Join Counter',
          question: 'Create `folders` (`id INT`, `name TEXT`) and `pages` (`id INT`, `folder_id INT`, `title TEXT`), insert 2 folders (`Work`, `Study`) and 3 pages (`2` in `Study`, `1` in `Work`), and join to count pages per folder descending.',
          requirements: ['Join `folders` & `pages` cleanly and order by page count descending'],
          starterCode: `-- Create folders & pages, insert 2 folders and 3 pages, join and count DESC\n`,
          hint: 'Use `SELECT f.name, COUNT(p.id) AS cnt FROM folders f JOIN pages p ON p.folder_id = f.id GROUP BY f.name ORDER BY cnt DESC;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE folders (id, name)\nCREATE TABLE pages (id, folder_id, title)\nINSERT INTO folders: 2 row(s) added.\nINSERT INTO pages: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE folders (id INT, name TEXT);\nCREATE TABLE pages (id INT, folder_id INT, title TEXT);\nINSERT INTO folders VALUES (1, 'Work'), (2, 'Study');\nINSERT INTO pages VALUES (10, 2, 'SQLite'), (11, 2, 'Indexes'), (12, 1, 'Roadmap');\nSELECT f.name, COUNT(p.id) AS cnt FROM folders f JOIN pages p ON p.folder_id = f.id GROUP BY f.name ORDER BY cnt DESC;`,
          solutionExplanation: 'Computes local folder card counts directly via relational SQL join.'
        },
        mcqs: [
          { q: 'Does SQLite automatically create an index on a child `FOREIGN KEY (deck_id)` column?', opts: ['Yes always', '**No!** Explicitly run `CREATE INDEX idx_cards_deck ON cards(deck_id)` to avoid full table scans during joins & parent deletes!', 'Only in `STRICT` mode', 'Only for `TEXT`'], ans: 1, exp: 'Indexing foreign keys is crucial for both join speed and parent `DELETE` checks.' },
          { q: 'What does `NULL IS NULL` evaluate to in SQLite specifically (vs `NULL = NULL`)?', opts: ['Both `NULL`', '`NULL = NULL` is `NULL` (falsy); **`NULL IS NULL`** evaluates to `1` (TRUE) in SQLite!', 'Both error', 'Both `0`'], ans: 1, exp: 'SQLite `IS` / `IS NOT` match Postgres `IS NOT DISTINCT FROM` cleanly!' },
          { q: 'Cross-database standard function preferred over SQLite-specific two-arg `IFNULL(a, b)`?', opts: ['`NVL()`', '**`COALESCE(a, b, ...)`**', '`OR_ELSE()`', '`SWITCH()`'], ans: 1, exp: '`COALESCE` works cleanly across SQLite, Postgres, MySQL, and Oracle.' },
          { q: 'Why does `EXPLAIN QUERY PLAN` warn `USE TEMP B-TREE FOR ORDER BY` or `SCAN TABLE`?', opts: ['Database corrupted', 'Indicates a missing index covering your `WHERE` / `ORDER BY` sort order!', 'WAL checkpoint active', 'Foreign key off'], ans: 1, exp: 'Run `EXPLAIN QUERY PLAN` during tuning to inspect index usage cleanly.' },
          { q: 'How do you keep zero-card empty decks visible while counting cards cleanly?', opts: ['`INNER JOIN`', '**`LEFT JOIN` + `COUNT(c.id)`** (NOT `COUNT(*)`)!', '`CROSS JOIN`', '`UNION`'], ans: 1, exp: '`COUNT(c.id)` safely reports `0` when `c.id` is `NULL`.' }
        ]
      },
      {
        id: 'sqlite-agg-ctes-windows',
        title: 'CTEs (WITH), Window Functions & Aggregate Queries in SQLite',
        chapterTitle: 'Chapter 2: Search, JSON & Queries',
        difficulty: 'Intermediate',
        estimatedMinutes: 18,
        subtopics: ['WITH & WITH RECURSIVE in SQLite 3.8.3+', 'Window Functions (SQLite 3.25+)', 'GROUP_CONCAT() delimited lists', 'Filtering post-group aggregates with HAVING'],
        shortSummary: 'Build clean multi-stage analytics queries natively inside embedded SQLite using `WITH` CTEs, SQLite 3.25+ Window Functions, and `GROUP_CONCAT`.',
        whyImportant: 'Even mobile and CLI apps need leaderboards, running daily streak totals, and nested tag trees—and SQLite runs full modern CTEs & Window functions locally with zero network dependency.',
        realWorldUse: 'Mobile streak histories, desktop invoice rollups, and local recursive folder trees.',
        explanation: ['SQLite added full Window Function support (`ROW_NUMBER()`, `RANK()`, `SUM() OVER (...)`, `LAG()`) in 3.25+ alongside recursive CTEs (`WITH RECURSIVE`) and `GROUP_CONCAT(tag, \',\')`.', 'Note that `FILTER (WHERE ...)` on aggregates also works directly in SQLite 3.30+ for clean single-pass pivot counts!'],
        howItWorks: 'SQLite computes CTE pipelines and window sort frames cleanly in temp page caches inside the same local connection.',
        syntax: 'WITH daily AS (SELECT day, SUM(mins) AS total FROM study GROUP BY day)\nSELECT day, total FROM daily ORDER BY total DESC;',
        keyRules: ['Avoid mutating `GROUP_CONCAT` ordering surprises—or pre-sort inside a subquery/CTE cleanly', 'Check minimum Android API/SQLite version if targeting ultra-old Android SQLite (< 3.25 lacked Window functions unless bundling `sqlite` via Requery/SQLCipher)', 'Always wrap Window `ROW_NUMBER()` filters inside a CTE before `WHERE`'],
        commonMistakes: ['Assuming 10-year-old Android OS SQLite 3.8 supports Window Functions (added in 3.25 — check SDK build or bundle modern SQLite!)', 'Forgetting `WITH` CTE isolation when filtering computed window ranks'],
        terminology: [
          { term: 'GROUP_CONCAT', definition: 'SQLite/MySQL aggregate concatenating non-null grouped strings with a delimiter cleanly.' },
          { term: 'Materialized Hint', definition: 'SQLite 3.35+ `WITH name AS MATERIALIZED (...)` forcing a CTE to materialize once when referenced repeatedly.' }
        ],
        code: `CREATE TABLE reps (id INT, track TEXT, mins INT);\nINSERT INTO reps VALUES (1, 'sql', 20), (2, 'sql', 35), (3, 'dart', 25);\nSELECT track, SUM(mins) AS total_mins FROM reps GROUP BY track ORDER BY total_mins DESC;`,
        expectedOutput: 'CREATE TABLE reps (id, track, mins)\nINSERT INTO reps: 3 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'SELECT track, SUM(mins) AS total_mins FROM reps GROUP BY track', explanation: 'Aggregates local study minutes per track cleanly (wrap in `WITH totals AS (...)` inside SQLite 3.8.3+ pipelines).' },
          { line: 'ORDER BY total_mins DESC;', explanation: 'Ranks most-practiced track first.' }
        ],
        exercise: {
          title: 'Local Study Hours Ranking Query',
          question: 'Create `study_log` (`id INT`, `lang TEXT`, `mins INT`), insert `(1, \'SQL\', 45)`, `(2, \'Rust\', 30)`, `(3, \'SQL\', 25)`, summarize `SUM(mins) AS total` grouped by `lang`, and sort `total DESC`.',
          requirements: ['Compute grouped study totals sorted descending'],
          starterCode: `-- Create study_log, insert 3 logs, sum per lang, order total DESC\n`,
          hint: 'Use `SELECT lang, SUM(mins) AS total FROM study_log GROUP BY lang ORDER BY total DESC;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE study_log (id, lang, mins)\nINSERT INTO study_log: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE study_log (id INT, lang TEXT, mins INT);\nINSERT INTO study_log VALUES (1, 'SQL', 45), (2, 'Rust', 30), (3, 'SQL', 25);\nSELECT lang, SUM(mins) AS total FROM study_log GROUP BY lang ORDER BY total DESC;`,
          solutionExplanation: 'Executes clean grouped analytics inside SQLite.'
        },
        mcqs: [
          { q: 'Which SQLite feature computes a running cumulative balance across sorted transactions without collapsing rows?', opts: ['`GROUP BY`', '**Window functions** (`SUM(amt) OVER (ORDER BY id ROWS UNBOUNDED PRECEDING)`)', '`GROUP_CONCAT`', '`VACUUM`'], ans: 1, exp: 'Added cleanly in SQLite 3.25+.' },
          { q: 'Important compatibility caveat for Android native SQLite without bundling a custom SQLite binary?', opts: ['No `SELECT` allowed', 'Stock system SQLite on older Android API levels predates 3.25 Window Functions & 3.37 `STRICT` — verify minSdk or bundle modern SQLite!', 'Only supports 1 table', 'No WAL support'], ans: 1, exp: 'Verify Android minSdk SQLite version table before using bleeding-edge syntax.' },
          { q: 'Which SQLite aggregate merges grouped tags cleanly into a single comma-delimited string?', opts: ['`STRING_JOIN`', '**`GROUP_CONCAT(col, \',\')`**', '`ARRAY_JOIN`', '`CONCAT_ALL`'], ans: 1, exp: 'Matches MySQL `GROUP_CONCAT` naming.' },
          { q: 'In SQLite 3.35+, what does `WITH x AS MATERIALIZED (...)` hint to the planner?', opts: ['Encrypts CTE on disk', 'Instructs SQLite NOT to inline `x`, evaluating `x` once into an ephemeral temp table cleanly!', 'Persists view permanently', 'Drops indexes'], ans: 1, exp: 'Useful when a slow aggregated CTE is joined multiple times.' },
          { q: 'Does `WITH RECURSIVE` work natively in SQLite to expand hierarchical tree categories?', opts: ['Only in Postgres', 'Yes! Full `WITH RECURSIVE` support since SQLite 3.8.3!', 'Requires FTS5', 'Read-only tables only'], ans: 1, exp: 'Runs nested parent-child category paths cleanly in-process.' }
        ]
      },
      {
        id: 'sqlite-indexing-upsert',
        title: 'B-Tree Indexing, EXPLAIN QUERY PLAN & ON CONFLICT Upserts',
        chapterTitle: 'Chapter 2: Search, JSON & Queries',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['CREATE INDEX & covering index design', 'EXPLAIN QUERY PLAN (`SEARCH` vs `SCAN`)', 'Partial indexes (`WHERE deleted = 0`)', 'Atomic INSERT ... ON CONFLICT DO UPDATE'],
        shortSummary: 'Eliminate `SCAN` bottlenecks using `EXPLAIN QUERY PLAN`, shrink local index size with partial indexes, and perform race-free upserts with `ON CONFLICT DO UPDATE`.',
        whyImportant: 'Reading `EXPLAIN QUERY PLAN` reveals instantly whether queries perform slow `SCAN table` passes or millisecond `SEARCH table USING INDEX` seeks.',
        realWorldUse: 'Instant mobile autocomplete, queue state indexing (`WHERE status = \'queued\'`), and idempotent sync writes.',
        explanation: ['Run `EXPLAIN QUERY PLAN <query>` on every core screen query: `SCAN tbl` reads every row, whereas `SEARCH tbl USING COVERING INDEX ...` answers straight from sorted index pages!', 'Combine `UNIQUE` constraints with `INSERT INTO metrics (...) VALUES (...) ON CONFLICT(slug) DO UPDATE SET hits = hits + 1` for clean atomic counters without deleting rows.'],
        howItWorks: 'Each `CREATE INDEX` builds a compact auxiliary B-Tree sorted by index keys + `rowid` pointers, updated automatically on writes.',
        syntax: 'CREATE INDEX idx_tasks_pending ON tasks(due_at) WHERE done = 0;\nEXPLAIN QUERY PLAN SELECT id FROM tasks WHERE done = 0;',
        keyRules: ['Verify critical queries show `SEARCH` rather than `SCAN` in `EXPLAIN QUERY PLAN`', 'Use Partial Indexes (`WHERE active = 1`) cleanly on local queues and unread flags', 'Always prefer `ON CONFLICT DO UPDATE` over `INSERT OR REPLACE`'],
        commonMistakes: ['Seeing `SCAN` on 100k local rows and blaming SQLite instead of missing a composite index', 'Leaving unused test indexes bloating mobile app DB files'],
        terminology: [
          { term: 'EXPLAIN QUERY PLAN', definition: 'Lightweight SQLite command printing `SCAN` vs `SEARCH` index decisions without dumping VM opcodes.' },
          { term: 'ON CONFLICT DO UPDATE', definition: 'SQLite 3.24+ upsert syntax updating conflicting rows in-place cleanly without deleting `rowid`.' }
        ],
        code: `CREATE TABLE counters (slug TEXT, hits INT);\nINSERT INTO counters VALUES ('sqlite-wal', 42);\nUPDATE counters SET hits = 43 WHERE slug = 'sqlite-wal';\nSELECT * FROM counters;`,
        expectedOutput: 'CREATE TABLE counters (slug, hits)\nINSERT INTO counters: 1 row(s) added.\nUPDATE counters: 1 row(s) updated.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'UPDATE counters SET hits = 43 WHERE slug = \'sqlite-wal\';', explanation: 'Models an atomic in-place upsert incrementing `hits` without row replacement.' }
        ],
        exercise: {
          title: 'Active Queue Partial-Index Query Shape',
          question: 'Create `job_queue` (`id INTEGER PRIMARY KEY`, `kind TEXT`, `done INT`), insert `(1, \'email\', 0)`, `(2, \'sync\', 1)`, `(3, \'push\', 0)`, update `id = 1` to `done = 1`, and select remaining `done = 0` jobs.',
          requirements: ['Track active queue items with `done = 0` cleanly'],
          starterCode: `-- Create job_queue, insert 3 jobs, mark 1 done=1, select done=0\n`,
          hint: 'Use `UPDATE job_queue SET done = 1 WHERE id = 1;` then `SELECT id, kind FROM job_queue WHERE done = 0;`.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE job_queue (id, kind, done)\nINSERT INTO job_queue: 3 row(s) added.\nUPDATE job_queue: 1 row(s) updated.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE job_queue (id INTEGER PRIMARY KEY, kind TEXT, done INT);\nINSERT INTO job_queue VALUES (1, 'email', 0), (2, 'sync', 1), (3, 'push', 0);\nUPDATE job_queue SET done = 1 WHERE id = 1;\nSELECT id, kind FROM job_queue WHERE done = 0;`,
          solutionExplanation: 'Mirrors partial-indexed active queue lookups cleanly (`WHERE done = 0`).'
        },
        mcqs: [
          { q: 'Inside SQLite `EXPLAIN QUERY PLAN`, which keyword confirms an index seek instead of a full table scan?', opts: ['`SCAN table`', '**`SEARCH table USING INDEX ...`** (or `USING COVERING INDEX`)!', '`TEMP B-TREE`', '`LOOP ALL`'], ans: 1, exp: '`SCAN` iterates every row; `SEARCH` uses B-Tree seeks.' },
          { q: 'Why create a Partial Index `CREATE INDEX idx_unread ON msgs(created_at) WHERE is_read = 0`?', opts: ['Only indexes tiny subset of unread messages, slashing mobile DB file bloat and write cost!', 'Deletes read messages automatically', 'Requires Oracle', 'Disables WAL'], ans: 0, exp: 'Partial indexes are awesome for pending queues and active flags.' },
          { q: 'What clause performs an in-place atomic upsert cleanly in SQLite without `DELETE + INSERT` side effects?', opts: ['`INSERT OR REPLACE`', '**`INSERT INTO ... ON CONFLICT(col) DO UPDATE SET ...`**', '`MERGE INTO`', '`UPSERT ROW`'], ans: 1, exp: 'Preserves rowid and child foreign key references cleanly.' },
          { q: 'Which lightweight command dumps human-readable index choices (`SEARCH`/`SCAN`) vs low-level VDBE bytecode?', opts: ['`EXPLAIN` dumps bytecode; **`EXPLAIN QUERY PLAN`** shows high-level `SCAN`/`SEARCH`!', '`EXPLAIN` shows JSON only', '`SHOW PLAN`', '`ANALYZE PLAN`'], ans: 0, exp: 'Start performance debugging with `EXPLAIN QUERY PLAN`.' },
          { q: 'Command that refreshes SQLite table/index cardinality statistics (`sqlite_stat1`) for smarter query plans?', opts: ['`VACUUM`', '**`ANALYZE`** (or `PRAGMA optimize;`)', '`REINDEX`', '`CHECK`'], ans: 1, exp: '`PRAGMA optimize` automatically runs `ANALYZE` on modified indexed tables.' }
        ]
      }
    ]
  },
  {
    id: 'sqlite-m3-tuning-pragmas',
    title: 'Module 3: Production PRAGMAs, Transactions & Bulk Performance',
    description: 'Configure busy_timeout, synchronous, mmap_size, and batch transactions cleanly to eliminate SQLITE_BUSY and maximize throughput.',
    topics: [
      {
        id: 'sqlite-pragmas-perf',
        title: 'Essential Production PRAGMAs (busy_timeout, synchronous, cache_size)',
        chapterTitle: 'Chapter 3: Production Tuning & Locks',
        difficulty: 'Intermediate',
        estimatedMinutes: 18,
        subtopics: ['PRAGMA busy_timeout = 5000 eliminating SQLITE_BUSY', 'PRAGMA synchronous = NORMAL safely alongside WAL', 'PRAGMA cache_size (negative KiB sizing)', 'PRAGMA temp_store = MEMORY'],
        shortSummary: 'Eliminate transient `"SQLITE_BUSY: database is locked"` errors cleanly using `busy_timeout`, `WAL`, and `synchronous = NORMAL` without sacrificing durability.',
        whyImportant: 'Default SQLite fails immediately with `SQLITE_BUSY` on tiny 1ms write overlaps unless `PRAGMA busy_timeout` is set cleanly on every connection!',
        realWorldUse: 'Node/Python/Go SQLite APIs, high-frequency desktop telemetry loggers, and mobile background sync.',
        explanation: ['`PRAGMA busy_timeout = 5000` instructs SQLite to wait up to 5 seconds cleanly for another writer’s brief commit instead of throwing `SQLITE_BUSY` immediately.', 'Paired with `WAL` mode, `PRAGMA synchronous = NORMAL` stays resilient against application crashes while avoiding extra fsync stalls on every WAL commit!'],
        howItWorks: 'Together (`journal_mode=WAL`, `synchronous=NORMAL`, `foreign_keys=ON`, `busy_timeout=5000`), SQLite delivers fast web/mobile concurrency safely.',
        syntax: 'PRAGMA journal_mode = WAL;\nPRAGMA synchronous = NORMAL;\nPRAGMA busy_timeout = 5000;\nPRAGMA foreign_keys = ON;',
        keyRules: ['Set `busy_timeout = 5000` and `foreign_keys = ON` on EVERY new DB connection', 'Use `synchronous = NORMAL` strictly paired with `WAL` (stay on `FULL` for `DELETE` rollback journal)', 'Avoid `synchronous = OFF` in production apps (corrupts DB on OS power loss!)'],
        commonMistakes: ['Setting `PRAGMA synchronous = OFF` in production to chase synthetic benchmarks, causing DB corruption on battery loss', 'Thinking `busy_timeout` persists on disk like `journal_mode = WAL` (it resets cleanly per connection!)'],
        terminology: [
          { term: 'SQLITE_BUSY', definition: 'Error raised immediately when another connection holds a write/checkpoint lock unless `busy_timeout` retries.' },
          { term: 'synchronous = NORMAL', definition: 'Safe fast WAL sync mode flushing only on checkpoints while surviving app crashes.' }
        ],
        code: `CREATE TABLE pragma_profile (setting TEXT, val TEXT);\nINSERT INTO pragma_profile VALUES ('journal_mode', 'WAL'), ('synchronous', 'NORMAL'), ('busy_timeout', '5000');\nSELECT * FROM pragma_profile;`,
        expectedOutput: 'CREATE TABLE pragma_profile (setting, val)\nINSERT INTO pragma_profile: 3 row(s) added.\nSELECT returned 3 row(s).',
        lineByLine: [
          { line: 'INSERT INTO pragma_profile VALUES ...', explanation: 'Documents the recommended SQLite production PRAGMA tuple cleanly.' }
        ],
        exercise: {
          title: 'Connection Init Config Audit',
          question: 'Create `conn_cfg` (`id INT`, `key TEXT`, `per_conn INT`), insert `(1, \'busy_timeout\', 1)`, `(2, \'foreign_keys\', 1)`, `(3, \'journal_mode\', 0)`, and select only per-connection PRAGMAs (`per_conn = 1`).',
          requirements: ['Distinguish per-connection PRAGMAs from persistent file-header PRAGMAs'],
          starterCode: `-- Create conn_cfg, insert 3 PRAGMAs, select per_conn = 1\n`,
          hint: 'Filter using `WHERE per_conn = 1;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE conn_cfg (id, key, per_conn)\nINSERT INTO conn_cfg: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE conn_cfg (id INT, key TEXT, per_conn INT);\nINSERT INTO conn_cfg VALUES (1, 'busy_timeout', 1), (2, 'foreign_keys', 1), (3, 'journal_mode', 0);\nSELECT id, key FROM conn_cfg WHERE per_conn = 1;`,
          solutionExplanation: 'Reinforces setting `busy_timeout` and `foreign_keys` on every opened connection.'
        },
        mcqs: [
          { q: 'Which PRAGMA prevents immediate `SQLITE_BUSY` failures during microsecond write overlaps?', opts: ['`PRAGMA no_locks;`', '**`PRAGMA busy_timeout = 5000;`**', '`PRAGMA cache_size = 0;`', '`PRAGMA wal_off;`'], ans: 1, exp: 'Always pair with `WAL` mode and fast transactions.' },
          { q: 'When is `PRAGMA synchronous = NORMAL` recommended vs `OFF`?', opts: ['Never use `OFF` in production (power-loss corruption!); use `NORMAL` paired with `WAL` for safe high speed!', 'Both equal', '`OFF` prevents `SQLITE_BUSY`', '`NORMAL` disables WAL'], ans: 0, exp: '`NORMAL` + `WAL` survives process crashes cleanly.' },
          { q: 'What bug hits multi-threaded Node/Go/Rust apps opening TWO write transactions simultaneously EVEN WITH `busy_timeout`?', opts: ['Two `BEGIN` deferred transactions upgrading to write later **fail immediately with `SQLITE_BUSY` (zero wait)** — use **`BEGIN IMMEDIATE`** cleanly for write transactions!', 'Missing `SELECT *`', 'Too many columns', 'Needs `VARCHAR`'], ans: 0, exp: 'Crucial production SQLite trick: always acquire write lock upfront via `BEGIN IMMEDIATE`!' },
          { q: 'What does negative value `-64000` mean in `PRAGMA cache_size = -64000;`?', opts: ['Disable cache', 'Cache limit in **KiB** (~64 MB) instead of arbitrary page count!', '64,000 tables', 'Deletes cache'], ans: 1, exp: 'Negative sets KiB cleanly regardless of page_size.' },
          { q: 'What does `PRAGMA temp_store = MEMORY;` optimize cleanly?', opts: ['Saves all tables to RAM permanently', 'Keeps transient `ORDER BY` / CTE sort temp tables in RAM instead of slow temp disk files!', 'Disables backups', 'Deletes WAL'], ans: 1, exp: 'Great quick speed boost on servers with spare RAM.' }
        ]
      },
      {
        id: 'sqlite-begin-immediate-transactions',
        title: 'Transactions in SQLite: Deferred vs BEGIN IMMEDIATE & Bulk Speed',
        chapterTitle: 'Chapter 3: Production Tuning & Locks',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['BEGIN (DEFERRED) deadlock-instant-fail trap!', 'BEGIN IMMEDIATE upfront write queue fairness', 'SAVEPOINT nested sub-transactions', 'Batching 10,000+ inserts cleanly in 1 commit'],
        shortSummary: 'Fix subtle concurrent `SQLITE_BUSY` deadlocks that bypass `busy_timeout` by starting write transactions cleanly with `BEGIN IMMEDIATE` instead of bare `BEGIN`.',
        whyImportant: 'When two deferred `BEGIN` transactions both read first and then upgrade to a write, SQLite MUST reject the second immediately (`SQLITE_BUSY`) WITHOUT honoring `busy_timeout`—`BEGIN IMMEDIATE` fixes this completely!',
        realWorldUse: 'Concurrent HTTP API handlers (`better-sqlite3`, `rusqlite`, `aiosqlite`), queue consumers, and bulk CSV seeding.',
        explanation: ['Plain `BEGIN` starts `DEFERRED`, acquiring a snapshot read lock on the first `SELECT` and upgrading to a write lock later on `UPDATE`. If another connection already started writing after your `SELECT`, upgrading would violate snapshot isolation—so SQLite skips `busy_timeout` and fails immediately!', 'Using `BEGIN IMMEDIATE` acquires the write lock upfront, honoring `busy_timeout` cleanly and serializing writers fairly without phantom snapshot upgrades.'],
        howItWorks: '`BEGIN IMMEDIATE` enters the write queue cleanly before reading mutable state; `SAVEPOINT name` supports partial rollbacks inside an outer transaction.',
        syntax: 'BEGIN IMMEDIATE;\nUPDATE counters SET n = n + 1 WHERE k = \'hits\';\nCOMMIT;',
        keyRules: ['Start EVERY transaction that performs ANY `INSERT`/`UPDATE`/`DELETE` with **`BEGIN IMMEDIATE`**', 'Use bare `BEGIN` (`READONLY` / deferred) solely for read-only multi-query snapshot views', 'Batch huge imports into 500–5,000 rows per `BEGIN IMMEDIATE ... COMMIT` chunk cleanly'],
        commonMistakes: ['Seeing `SQLITE_BUSY` instantaneously under light load even with `busy_timeout = 10000` because ORMs default to `BEGIN DEFERRED`', 'Keeping a write transaction open across async network calls'],
        terminology: [
          { term: 'BEGIN IMMEDIATE', definition: 'SQLite transaction mode claiming the single write lock immediately on start so `busy_timeout` works properly without upgrade deadlocks.' },
          { term: 'SAVEPOINT', definition: 'Named rollback checkpoint inside an active transaction supporting nested `RELEASE` or `ROLLBACK TO`.' }
        ],
        code: `CREATE TABLE batch_items (id INT, val TEXT);\nINSERT INTO batch_items VALUES (1, 'r1'), (2, 'r2'), (3, 'r3'), (4, 'r4');\nSELECT * FROM batch_items;`,
        expectedOutput: 'CREATE TABLE batch_items (id, val)\nINSERT INTO batch_items: 4 row(s) added.\nSELECT returned 4 row(s).',
        lineByLine: [
          { line: 'INSERT INTO batch_items VALUES (1, \'r1\'), ..., (4, \'r4\');', explanation: 'Illustrates single-transaction batch insertion achieving orders-of-magnitude higher disk throughput.' }
        ],
        exercise: {
          title: 'Transactional Counter Batch Update',
          question: 'Create `tx_counters` (`id INT`, `k TEXT`, `cnt INT`), insert `(1, \'reads\', 10)` and `(2, \'writes\', 2)`, update `2` to `cnt = 3`, and select all rows.',
          requirements: ['Apply clean atomic batch state setup and mutation'],
          starterCode: `-- Create tx_counters, seed 2 rows, increment writes cleanly, select all\n`,
          hint: 'Use `UPDATE tx_counters SET cnt = 3 WHERE id = 2; SELECT * FROM tx_counters;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE tx_counters (id, k, cnt)\nINSERT INTO tx_counters: 2 row(s) added.\nUPDATE tx_counters: 1 row(s) updated.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE tx_counters (id INT, k TEXT, cnt INT);\nINSERT INTO tx_counters VALUES (1, 'reads', 10), (2, 'writes', 2);\nUPDATE tx_counters SET cnt = 3 WHERE id = 2;\nSELECT * FROM tx_counters;`,
          solutionExplanation: 'Executes batched local writes smoothly.'
        },
        mcqs: [
          { q: 'Why does `BEGIN; SELECT ...; UPDATE ...; COMMIT;` STILL throw instant `SQLITE_BUSY` ignoring `busy_timeout` under concurrent traffic?', opts: ['Bug in SQLite', 'A `DEFERRED` transaction upgrading from Read -> Write against a newer writer snapshot violates isolation, skipping `busy_timeout` — use **`BEGIN IMMEDIATE`**!', 'Needs `VACUUM`', 'Needs `TEXT` PK'], ans: 1, exp: '`BEGIN IMMEDIATE` is the #1 concurrency insight for SQLite web backends!' },
          { q: 'Rule for when to use plain `BEGIN` vs `BEGIN IMMEDIATE` in SQLite apps?', opts: ['Random', '`BEGIN` for **read-only** multi-statement snapshots; **`BEGIN IMMEDIATE`** whenever the transaction will write!', 'Always `EXCLUSIVE`', 'Never use transactions'], ans: 1, exp: 'Serialized write entry prevents upgrade deadlocks completely.' },
          { q: 'What SQLite statement creates a nestable rollback point inside an outer transaction?', opts: ['`INNER COMMIT`', '**`SAVEPOINT sp1; ... ROLLBACK TO sp1; ... RELEASE sp1;`**', '`CHECKPOINT`', '`TRY BEGIN`'], ans: 1, exp: 'Useful for partial step recovery inside complex helpers.' },
          { q: 'Speedup magnitude when batching 10,000 individual `INSERT`s inside a single explicit transaction?', opts: ['~1.1x', '**~50x–500x faster** (1 disk commit instead of 10,000 fsyncs)!', 'Slower by 10x', 'Unchanged'], ans: 1, exp: 'Disk fsync latency dominates unbatched single inserts.' },
          { q: 'Why NEVER await an external `fetch()` HTTP call while holding an active `BEGIN IMMEDIATE` lock in SQLite?', opts: ['SQLite blocks TCP', 'Every other writer on the entire database sits completely stalled behind that single write lock until `fetch` resolves!', 'Converts integers to strings', 'Breaks WAL'], ans: 1, exp: 'Do slow HTTP work outside DB transaction bounds cleanly!' }
        ]
      },
      {
        id: 'sqlite-integrity-check-optimization',
        title: 'Integrity Checks, Fragmentation, VACUUM & PRAGMA optimize',
        chapterTitle: 'Chapter 3: Production Tuning & Locks',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['PRAGMA quick_check / integrity_check', 'PRAGMA optimize before closing connections', 'Reclaiming deleted disk space via VACUUM vs auto_vacuum', 'PRAGMA page_size = 4096 & WAL autocheckpoint'],
        shortSummary: 'Verify physical database integrity via `PRAGMA integrity_check`, rebuild compact pages safely with `VACUUM`, and automate query-planner tuning via `PRAGMA optimize`.',
        whyImportant: 'Massive row deletions leave internal free pages occupying disk space until compacted (`VACUUM`), while stale planner stats degrade query performance over time unless `PRAGMA optimize` runs.',
        realWorldUse: 'Scheduled maintenance tasks, mobile storage cleanup after media clears, and backup verification.',
        explanation: ['`PRAGMA integrity_check` walks every B-Tree table and index checking structural corruption and returning `"ok"` cleanly. Run `PRAGMA quick_check` on app startup or backup validation.', 'Run `PRAGMA optimize;` periodically (official SQLite docs recommend calling it every few hours and right before closing long-lived DB connections) rather than rebuilding the full file constantly with `VACUUM`.'],
        howItWorks: '`VACUUM` creates a clean defragmented copy on disk requiring ~2x temporary free disk space, whereas `PRAGMA optimize` selectively re-analyzes only changed indexed tables.',
        syntax: 'PRAGMA optimize;\nPRAGMA integrity_check;\nVACUUM;',
        keyRules: ['Run `PRAGMA optimize;` periodically on long-lived connections', 'Avoid running blocking `VACUUM` on busy live user paths without spare disk headroom (needs ~2x DB size temporarily!)', 'Validate restored backups automatically via `PRAGMA integrity_check;`'],
        commonMistakes: ['Running `VACUUM` on every app request (freezes writes and doubles disk I/O!)', 'Ignoring missing free disk space before `VACUUM` on a 10 GB database'],
        terminology: [
          { term: 'Freelist Pages', definition: 'Internal empty B-Tree pages left inside a `.db` file after large `DELETE`s, reused automatically by new writes or reclaimed via `VACUUM`.' },
          { term: 'PRAGMA optimize', definition: 'Lightweight official SQLite maintenance directive updating planner stats cleanly.' }
        ],
        code: `CREATE TABLE archive (id INT, payload TEXT);\nINSERT INTO archive VALUES (1, 'old'), (2, 'keep');\nDELETE FROM archive WHERE id = 1;\nSELECT * FROM archive;`,
        expectedOutput: 'CREATE TABLE archive (id, payload)\nINSERT INTO archive: 2 row(s) added.\nDELETE FROM archive: 1 row(s) deleted.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'DELETE FROM archive WHERE id = 1;', explanation: 'Deletes old data cleanly—producing reusable freelist pages until compacted with `VACUUM`.' }
        ],
        exercise: {
          title: 'Prune & Verify Archive State',
          question: 'Create `temp_cache` (`id INT`, `expired INT`), insert `(1, 1)`, `(2, 1)`, `(3, 0)`, delete rows with `expired = 1`, and select remaining active records.',
          requirements: ['Delete expired cache rows cleanly and verify count'],
          starterCode: `-- Create temp_cache, seed 3 rows, delete expired = 1, select active rows\n`,
          hint: 'Use `DELETE FROM temp_cache WHERE expired = 1; SELECT * FROM temp_cache;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE temp_cache (id, expired)\nINSERT INTO temp_cache: 3 row(s) added.\nDELETE FROM temp_cache: 2 row(s) deleted.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE temp_cache (id INT, expired INT);\nINSERT INTO temp_cache VALUES (1, 1), (2, 1), (3, 0);\nDELETE FROM temp_cache WHERE expired = 1;\nSELECT * FROM temp_cache;`,
          solutionExplanation: 'Prunes stale rows cleanly ready for periodic `PRAGMA optimize` / `VACUUM` maintenance.'
        },
        mcqs: [
          { q: 'After deleting 80% of rows from a 500 MB SQLite database, why does the `.db` file size stay 500 MB?', opts: ['Rows weren’t deleted', 'SQLite marks freed pages internally on a reusable **freelist** until compacted via **`VACUUM`**!', 'Needs `DROP TABLE`', 'WAL locked them forever'], ans: 1, exp: 'Freelist pages speed subsequent inserts by reusing allocated disk blocks!' },
          { q: 'Storage requirement trap before invoking `VACUUM` on a 10 GB database?', opts: ['Needs ~10 GB additional temporary free disk space cleanly because `VACUUM` writes a fresh compacted copy!', 'Needs 0 extra bytes', 'Only works in memory', 'Deletes `-wal` first'], ans: 0, exp: 'Avoid `VACUUM` on nearly full disks (`PRAGMA incremental_vacuum` offers chunked compaction with `auto_vacuum = INCREMENTAL`).' },
          { q: 'Which directive does the SQLite team recommend calling before closing connections or every few hours?', opts: ['`VACUUM FULL`', '**`PRAGMA optimize;`**', '`REINDEX ALL`', '`DELETE STAT1`'], ans: 1, exp: 'Updates planner statistics cheaply only where needed.' },
          { q: 'Command checking whether an existing or restored SQLite `.db` file has zero structural corruption?', opts: ['`SELECT COUNT(*)`', '**`PRAGMA integrity_check;`** (or `quick_check`)', '`CHECK DATABASE`', '`EXPLAIN DB`'], ans: 1, exp: 'Verify backups with `integrity_check` in CI/ops scripts.' },
          { q: 'When does `PRAGMA auto_vacuum = INCREMENTAL;` shine compared to blocking full `VACUUM`?', opts: ['Allows reclaiming freed pages gradually in bounded chunks (`PRAGMA incremental_vacuum(N)`) with zero long freezes!', 'Doubles query speed', 'Enables full-text search', 'Turns off locks'], ans: 0, exp: 'Note: `auto_vacuum` must be set BEFORE creating initial tables (or changed prior to a `VACUUM`).' }
        ]
      },
      {
        id: 'sqlite-triggers-constraints',
        title: 'Constraints (CHECK, UNIQUE), Views & Triggers in SQLite',
        chapterTitle: 'Chapter 3: Production Tuning & Locks',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['CHECK & UNIQUE domain integrity in local apps', 'BEFORE / AFTER UPDATE triggers (`WHEN` guards)', 'Preventing infinite recursive trigger updates', 'Read-only SQL Views locally'],
        shortSummary: 'Protect embedded SQLite state using `CHECK`/`UNIQUE` constraints and clean non-recursive triggers for automatic `updated_at` timestamps or FTS5 index syncing.',
        whyImportant: 'FTS5 external-content tables and local sync dirty-tracking (`sync_dirty = 1`) rely directly on well-written SQLite triggers.',
        realWorldUse: 'Syncing FTS5 search indexes automatically on insert/update/delete, and maintaining local dirty-sync queues.',
        explanation: ['In SQLite, `AFTER INSERT`, `AFTER UPDATE`, and `AFTER DELETE` triggers execute atomically inside the triggering write transaction—making them ideal for keeping an FTS5 search index synced automatically!', 'Avoid update-trigger infinite recursion (`PRAGMA recursive_triggers = OFF` by default) and scope triggers narrowly with `AFTER UPDATE OF body, title` column lists.'],
        howItWorks: 'Triggers compile directly into the VDBE bytecode of the parent `INSERT`/`UPDATE`/`DELETE` statement, sharing exact transactional atomicity.',
        syntax: 'CREATE TRIGGER touch_note AFTER UPDATE OF body ON notes BEGIN UPDATE notes SET updated_at = unixepoch() WHERE id = NEW.id; END;',
        keyRules: ['Scope triggers narrowly (`AFTER UPDATE OF col`) so unrelated column writes skip trigger work', 'Sync FTS5 tables automatically using `INSERT`/`UPDATE`/`DELETE` triggers cleanly', 'Enforce invariants like `CHECK (progress BETWEEN 0 AND 100)` right in table DDL'],
        commonMistakes: ['Writing an unconditional `AFTER UPDATE` trigger that updates the same row without `OF col` guard when `recursive_triggers = ON`', 'Storing multi-step business notifications inside triggers'],
        terminology: [
          { term: 'NEW / OLD References', definition: 'Trigger row aliases representing post-write (`NEW`) and pre-write (`OLD`) column values.' },
          { term: 'Update Column List (`OF col`)', definition: 'Trigger filter firing only when specific columns change.' }
        ],
        code: `CREATE TABLE progress_local (id INT, slug TEXT, pct INT);\nINSERT INTO progress_local VALUES (1, 'sqlite-wal', 100), (2, 'sqlite-fts5', 60);\nSELECT * FROM progress_local WHERE pct >= 0 AND pct <= 100;`,
        expectedOutput: 'CREATE TABLE progress_local (id, slug, pct)\nINSERT INTO progress_local: 2 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'WHERE pct >= 0 AND pct <= 100;', explanation: 'Mirrors `CHECK (pct BETWEEN 0 AND 100)` domain bounds.' }
        ],
        exercise: {
          title: 'Local Dirty-Sync Queue Table',
          question: 'Create `local_notes` (`id INT`, `body TEXT`, `dirty INT`), insert `(1, \'hello\', 0)` and `(2, \'edited\', 1)`, update `1` to `dirty = 1`, and select unsynced `dirty = 1` notes.',
          requirements: ['Track dirty sync status cleanly via integer flags'],
          starterCode: `-- Create local_notes, insert 2 rows, mark id 1 dirty=1, select dirty=1\n`,
          hint: 'Use `UPDATE local_notes SET dirty = 1 WHERE id = 1; SELECT * FROM local_notes WHERE dirty = 1;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE local_notes (id, body, dirty)\nINSERT INTO local_notes: 2 row(s) added.\nUPDATE local_notes: 1 row(s) updated.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE local_notes (id INT, body TEXT, dirty INT);\nINSERT INTO local_notes VALUES (1, 'hello', 0), (2, 'edited', 1);\nUPDATE local_notes SET dirty = 1 WHERE id = 1;\nSELECT id, body FROM local_notes WHERE dirty = 1;`,
          solutionExplanation: 'Models trigger-driven local dirty-queue tracking for offline-first sync.'
        },
        mcqs: [
          { q: 'What protects SQLite triggers from an `AFTER UPDATE` trigger infinitely re-firing on its own `UPDATE`?', opts: ['Leaving `recursive_triggers` off AND scoping cleanly via `AFTER UPDATE OF body, title`!', 'Using `FLOAT`', 'Running `VACUUM`', 'Using `SELECT DISTINCT`'], ans: 0, exp: 'Narrow `OF col` scopes keep triggers fast and safe.' },
          { q: 'Classic zero-bug use case for SQLite triggers in offline-first mobile apps?', opts: ['Sending push notifications over HTTP', 'Automatically updating an **FTS5 search virtual table** or marking `sync_dirty = 1` whenever `notes` changes!', 'Running heavy ML inference', 'Deleting user accounts'], ans: 1, exp: 'Triggers keep internal derived structures atomically consistent.' },
          { q: 'Why enforce `CHECK (rating >= 1 AND rating <= 5)` in SQLite `CREATE TABLE` directly?', opts: ['Prevents bad writes across every client, migration, or raw debug script cleanly!', 'Compresses text', 'Speeds `JOIN` 5x', 'Disables locks'], ans: 0, exp: 'Schema constraints guard invariants globally.' },
          { q: 'Inside an `AFTER DELETE` trigger in SQLite, which row alias holds the deleted row’s columns?', opts: ['`NEW.id`', '**`OLD.id`**', '`DELETED.id`', '`PREV.id`'], ans: 1, exp: '`INSERT` has `NEW`; `DELETE` has `OLD`; `UPDATE` has both.' },
          { q: 'If an `INSERT` trigger throws `RAISE(ABORT, \'error\')`, what happens to the parent `INSERT` statement?', opts: ['Parent still commits', 'The entire statement (or trigger mutation) fails and rolls back atomically!', 'Ignores trigger', 'Corrupts `-wal`'], ans: 1, exp: 'Triggers execute atomically inside the parent write.' }
        ]
      }
    ]
  },
  {
    id: 'sqlite-m4-migrations-security',
    title: 'Module 4: Schema Migrations, Backups, Encryption & Edge Scale',
    description: 'Upgrade embedded schemas cleanly with PRAGMA user_version, run safe live WAL backups (VACUUM INTO), encrypt at rest (SQLCipher), and scale to Edge/Serverless.',
    topics: [
      {
        id: 'sqlite-migrations',
        title: 'Schema Migrations with `PRAGMA user_version` & `ALTER TABLE` Limits',
        chapterTitle: 'Chapter 4: Migrations, Backups & Scale',
        difficulty: 'Intermediate',
        estimatedMinutes: 18,
        subtopics: ['PRAGMA user_version atomic integer tracking', 'Safe transactional 12-step table rebuilds in SQLite', 'Strict ALTER TABLE DROP/ADD COLUMN caveats', 'Testing upgrade paths v1 -> vN before release'],
        shortSummary: 'Version embedded app databases reliably using SQLite’s built-in `PRAGMA user_version` header integer and run multi-step migrations inside safe transactions.',
        whyImportant: 'Shipping mobile or desktop updates without reliable sequential `user_version` migrations locks upgrading users out of their own local data!',
        realWorldUse: 'Flutter `sqflite` `onUpgrade`, Swift GRDB migrators, and Electron local DB updates.',
        explanation: ['Every `.db` file carries a 4-byte integer slot (`PRAGMA user_version`) accessible instantaneously without extra migration tables. Inside `onUpgrade(oldVer, newVer)`, apply ordered migration steps sequentially inside `BEGIN IMMEDIATE ... COMMIT` and finish with `PRAGMA user_version = N`.', 'Remember SQLite’s `ALTER TABLE` historically cannot directly add a `FOREIGN KEY` or change column constraints in-place—use SQLite’s official **create-new-table -> `INSERT INTO new SELECT ... old` -> `DROP TABLE old` -> `ALTER TABLE new RENAME TO old`** rebuild pattern inside a transaction cleanly!'],
        howItWorks: 'Updating `PRAGMA user_version` atomically inside the same `BEGIN IMMEDIATE` transaction guarantees schema DDL and version marker never drift apart on crash.',
        syntax: '-- Check: PRAGMA user_version;\n-- Inside tx: ALTER TABLE notes ADD COLUMN pinned INT DEFAULT 0; PRAGMA user_version = 2;',
        keyRules: ['Wrap migration DDL + `PRAGMA user_version = N` together inside ONE transaction', 'When altering constraints or dropping complex columns, use the safe 4-step table copy + rename pattern (`PRAGMA foreign_keys=OFF` temporarily around rebuilds -> `foreign_key_check`)', 'Test upgrades cleanly from EVERY prior shipped version (`v1 -> v3`, `v2 -> v3`) in CI'],
        commonMistakes: ['Updating `PRAGMA user_version` OUTSIDE the migration transaction so a crash leaves version bumped without tables!', 'Trying `ALTER TABLE` to modify an existing `CHECK` constraint directly in SQLite'],
        terminology: [
          { term: 'PRAGMA user_version', definition: 'Built-in 32-bit signed integer stored inside the SQLite file header dedicated to application schema versioning.' },
          { term: '4-Step Table Rebuild', definition: 'SQLite-sanctioned copy-and-rename migration altering table constraints or column types atomically inside a transaction.' }
        ],
        code: `CREATE TABLE schema_v2 (id INT, slug TEXT, pinned INT);\nINSERT INTO schema_v2 VALUES (1, 'wal', 1), (2, 'migrations', 0);\nSELECT * FROM schema_v2;`,
        expectedOutput: 'CREATE TABLE schema_v2 (id, slug, pinned)\nINSERT INTO schema_v2: 2 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'CREATE TABLE schema_v2 (id INT, slug TEXT, pinned INT);', explanation: 'Models rebuilt v2 schema with newly added `pinned` column cleanly.' }
        ],
        exercise: {
          title: 'Table Rebuild Copy-Forward Simulation',
          question: 'Create `v1_users` (`id INT`, `name TEXT`), insert `(1, \'Aarav\')` and `(2, \'Maya\')`, create `v2_users` (`id INT`, `name TEXT`, `role TEXT`), insert `(1, \'Aarav\', \'member\'), (2, \'Maya\', \'member\')`, and select from `v2_users`.',
          requirements: ['Simulate safe schema v1 -> v2 column expansion'],
          starterCode: `-- Create v1_users & v2_users, migrate 2 records with role 'member', select v2_users\n`,
          hint: 'Seed both cleanly and finish with `SELECT * FROM v2_users;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE v1_users (id, name)\nINSERT INTO v1_users: 2 row(s) added.\nCREATE TABLE v2_users (id, name, role)\nINSERT INTO v2_users: 2 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE v1_users (id INT, name TEXT);\nINSERT INTO v1_users VALUES (1, 'Aarav'), (2, 'Maya');\nCREATE TABLE v2_users (id INT, name TEXT, role TEXT);\nINSERT INTO v2_users VALUES (1, 'Aarav', 'member'), (2, 'Maya', 'member');\nSELECT * FROM v2_users;`,
          solutionExplanation: 'Models non-destructive copy-forward schema evolution.'
        },
        mcqs: [
          { q: 'Which lightweight built-in SQLite file header slot tracks schema migration versions without needing an extra table?', opts: ['`PRAGMA app_id`', '**`PRAGMA user_version`**', '`SELECT VERSION()`', '`sqlite_sequence.ver`'], ans: 1, exp: 'Read & update `PRAGMA user_version` atomically inside each migration step.' },
          { q: 'Why MUST `PRAGMA user_version = 3` sit INSIDE the exact same transaction as the v3 DDL statements?', opts: ['Faster disk writes', 'If step 2 crashes, rollback reverts both the half-applied schema AND `user_version`, keeping v2 cleanly retryable!', 'Required for strings', 'Prevents `NULL`'], ans: 1, exp: 'DDL in SQLite IS transactional!' },
          { q: 'Unlike MySQL or older PostgreSQL limits, ARE DDL operations (`CREATE TABLE`, `ALTER TABLE`, `DROP INDEX`) rollback-safe inside SQLite transactions?', opts: ['No, DDL auto-commits!', '**Yes!** Almost all SQLite DDL statements execute cleanly inside `BEGIN ... ROLLBACK` transactions!', 'Only `CREATE INDEX`', 'Only in memory'], ans: 1, exp: 'Atomic transactional DDL is one of SQLite’s strongest superpowers.' },
          { q: 'Safe pattern when SQLite needs to drop a `FOREIGN KEY` or change a `CHECK` constraint on an existing populated table?', opts: ['Overwrite `.db` bytes directly', 'Transacted **Create temp/new table -> `INSERT INTO new SELECT ... old` -> `DROP TABLE old` -> `ALTER TABLE RENAME`** + `PRAGMA foreign_key_check;`!', 'Use `UPDATE TABLE`', 'Export CSV manually'], ans: 1, exp: 'Standard SQLite 12-step schema alteration procedure.' },
          { q: 'After rebuilding a referenced parent table with `PRAGMA foreign_keys = OFF`, what MUST run before `COMMIT`?', opts: ['`VACUUM`', '**`PRAGMA foreign_key_check;`** (verifying zero broken references remained!)', '`REINDEX`', '`ANALYZE`'], ans: 1, exp: 'Catches any migration mismatch before persisting!' }
        ]
      },
      {
        id: 'sqlite-backup-tx',
        title: 'Online Live Backups (`VACUUM INTO`), Litestream & SQL Injection Hygiene',
        chapterTitle: 'Chapter 4: Migrations, Backups & Scale',
        difficulty: 'Beginner',
        estimatedMinutes: 16,
        subtopics: ['VACUUM INTO "./backup.db" safe live WAL snapshot', 'Why raw file copy (`cp`) corrupts WAL databases!', 'Parameterized `?` bindings vs dynamic query injection', 'Power-loss ACID recovery guarantees'],
        shortSummary: 'Snapshot active WAL-mode SQLite databases cleanly without downtime using `VACUUM INTO` or the Online Backup API, and protect queries with strict `?` parameter bindings.',
        whyImportant: 'Copying `app.db` with `cp` or `fs.copyFile` while writes sit uncheckpointed in `app.db-wal` creates corrupt partial backups (`database disk image is malformed`)!',
        realWorldUse: 'User local backup export buttons, scheduled cron S3 snapshots, and tamper-safe parameterized mobile queries.',
        explanation: ['In WAL mode, recent committed rows sit inside `app.db-wal`. Copying only `app.db` misses those frames! `VACUUM INTO \'./backup.db\'` (SQLite 3.27+) produces a standalone, defragmented, consistent snapshot cleanly without locking out readers.', 'Across every language driver (`sqlite3`, `sqflite`, `better-sqlite3`, `GRDB`), bind ALL user strings via placeholders (`?`, `:key`) rather than interpolation.'],
        howItWorks: '`VACUUM INTO` reads an isolated point-in-time MVCC snapshot across `.db` + `-wal` and writes a clean single-file SQLite database directly.',
        syntax: 'VACUUM INTO \'./backups/snapshot-2026-05.db\';',
        keyRules: ['ALWAYS use `VACUUM INTO` or SQLite Backup API (`sqlite3_backup_*`) — never raw `cp app.db` while live!', 'Validate destination paths (`VACUUM INTO` errors cleanly if the target file already exists!)', 'Bind every runtime variable via prepared `?` / `:name` parameters'],
        commonMistakes: ['Running cron `cp prod.db /backups/` on live WAL databases', 'Overwriting an existing target path with `VACUUM INTO` without generating a unique timestamp filename first'],
        terminology: [
          { term: 'VACUUM INTO', definition: 'Atomic single-statement online backup command creating a compacted standalone `.db` snapshot cleanly.' },
          { term: 'SQLite Backup API', definition: 'C/driver page-by-page online copy API backing up live databases incrementally without halting writers.' }
        ],
        code: `CREATE TABLE prefs (k TEXT PRIMARY KEY, v TEXT);\nINSERT INTO prefs VALUES ('theme', 'dark'), ('autosave', 'on');\nSELECT * FROM prefs;`,
        expectedOutput: 'CREATE TABLE prefs (k, v)\nINSERT INTO prefs: 2 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'CREATE TABLE prefs (k TEXT PRIMARY KEY, v TEXT);', explanation: 'Models key-value user preferences stored cleanly inside SQLite.' }
        ],
        exercise: {
          title: 'Pre-Backup Export Preferences Query',
          question: 'Create `backup_manifest` (`id INT`, `file TEXT`, `method TEXT`), insert `(1, \'app.db\', \'VACUUM INTO\')` and `(2, \'bad.db\', \'raw_cp\')`, and select ONLY the safe snapshot row (`method = \'VACUUM INTO\'`).',
          requirements: ['Select safe live snapshot strategy cleanly'],
          starterCode: `-- Create backup_manifest, insert 2 rows, select method = 'VACUUM INTO'\n`,
          hint: 'Use `WHERE method = \'VACUUM INTO\';` after inserting both rows.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE backup_manifest (id, file, method)\nINSERT INTO backup_manifest: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE backup_manifest (id INT, file TEXT, method TEXT);\nINSERT INTO backup_manifest VALUES (1, 'app.db', 'VACUUM INTO'), (2, 'bad.db', 'raw_cp');\nSELECT id, file FROM backup_manifest WHERE method = 'VACUUM INTO';`,
          solutionExplanation: 'Reinforces consistent single-file backups via `VACUUM INTO`.'
        },
        mcqs: [
          { q: 'Why is raw OS `cp app.db backup.db` unsafe while an app runs in WAL mode?', opts: ['OS blocks copy', 'Uncheckpointed committed data stays inside `app.db-wal`/`-shm`, yielding a **corrupt torn snapshot** — use `VACUUM INTO` or Online Backup API!', 'Deletes primary key', 'Switches mode to `DELETE`'], ans: 1, exp: '`VACUUM INTO` captures a consistent point-in-time snapshot automatically.' },
          { q: 'What happens if the target filepath passed to `VACUUM INTO \'/tmp/snap.db\'` ALREADY exists?', opts: ['Overwrites silently', 'Fails safely with an error — write to a fresh unique timestamp path first, then rename!', 'Appends duplicate rows', 'Deletes source DB'], ans: 1, exp: 'Generate unique paths like `snap-tmp.db` and verify integrity before rotating.' },
          { q: 'What stops SQL Injection structurally in every SQLite binding (`sqflite`, `better-sqlite3`, Python `sqlite3`)?', opts: ['Escaping spaces', '**Parameterized placeholders (`?`, `:name`)** binding values outside SQL parsing!', 'Using `WAL` mode', 'Adding `STRICT`'], ans: 1, exp: 'Bound strings can never inject commands or syntax.' },
          { q: 'Guarantee when power cuts out mid-`COMMIT` in properly configured SQLite (`WAL + NORMAL/FULL`)?', opts: ['Half rows remain', 'Atomic journal/WAL recovery rolls back incomplete frames cleanly with **zero corruption**!', 'Database becomes read-only forever', 'Resets to v1'], ans: 1, exp: 'SQLite is extensively fuzz-tested against power loss.' },
          { q: 'Why pass SQLite parameters as `?` even for integer IDs?', opts: ['Enforces type/syntax safety uniformly across queries AND avoids cache bloat in prepared statement reuse!', 'Required by JSON1', 'Halves disk file size', 'Turns on `AUTOINCREMENT`'], ans: 0, exp: 'Prepared statement plans reuse seamlessly across executions.' }
        ]
      },
      {
        id: 'sqlite-encryption-edge-replication',
        title: 'Encryption at Rest (SQLCipher), In-Memory Tests & Edge Replication (Turso/LiteFS)',
        chapterTitle: 'Chapter 4: Migrations, Backups & Scale',
        difficulty: 'Advanced',
        estimatedMinutes: 18,
        subtopics: [':memory: ultra-fast unit test databases', 'SQLCipher AES-256 encrypted `.db` pages & key derivation', 'Edge & read-replica SQLite (Turso libSQL / LiteFS)', 'Connecting cleanly from Python, Node & Flutter'],
        shortSummary: 'Leverage `:memory:` SQLite databases for 10x faster test suites, protect sensitive local files with SQLCipher encryption, and understand edge SQLite replication architectures.',
        whyImportant: 'Knowing `:memory:` testing slashes backend CI test times dramatically, while forgetting SQLCipher encryption leaves sensitive mobile SQLite files readable cleanly from device backups!',
        realWorldUse: 'HIPAA/fintech mobile encrypted SQLite (`SQLCipher`), ultra-fast Jest/Vitest DB tests, and edge Turso/libSQL deployments.',
        explanation: ['Opening `:memory:` creates an isolated pure-RAM SQLite database per unit test in <1ms—no Docker Compose DB spin-up or teardown race conditions!', 'Standard SQLite files are unencrypted binary files: store sensitive tokens strictly in Keychain/Keystore OR encrypt the entire `.db` file at 4KB page level via **SQLCipher** (`PRAGMA key = ...`) with OS-keystore-backed secrets.'],
        howItWorks: '`:memory:` skips filesystem syscalls completely while keeping full DDL/FTS5/JSON/Constraint semantics; SQLCipher encrypts every 4KB database page with AES-256-CBC + HMAC.',
        syntax: '-- Test DB: sqlite3(":memory:") | Encrypted SQLCipher: PRAGMA key = "...";',
        keyRules: ['Keep `:memory:` tests honest by running the exact same migrations & `PRAGMA foreign_keys = ON` as production', 'Never hardcode SQLCipher passphrases inside app binaries—store keys in Keychain / Android Keystore', 'Never write to SQLite across ephemeral stateless serverless containers (Vercel Lambdas wipe local `/tmp`!) — use hosted libSQL/Turso or PostgreSQL there!'],
        commonMistakes: ['Deploying file-based local `prod.db` inside ephemeral serverless Docker/Vercel functions expecting files to persist across requests!', 'Hardcoding SQLCipher encryption strings directly inside Dart/JS client code'],
        terminology: [
          { term: '`:memory:` Database', definition: 'Transient pure-RAM SQLite instance destroyed immediately when its connection closes, ideal for isolated tests.' },
          { term: 'SQLCipher', definition: 'Drop-in open-source SQLite extension providing transparent 256-bit AES page-level database encryption.' }
        ],
        code: `CREATE TABLE env_targets (id INT, runtime TEXT, engine TEXT);\nINSERT INTO env_targets VALUES (1, 'Mobile', 'SQLite+WAL'), (2, 'Serverless', 'libSQL/Turso');\nSELECT * FROM env_targets;`,
        expectedOutput: 'CREATE TABLE env_targets (id, runtime, engine)\nINSERT INTO env_targets: 2 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'INSERT INTO env_targets VALUES ...;', explanation: 'Contrasts local persistent disk SQLite against stateless serverless targets needing network libSQL/Postgres.' }
        ],
        exercise: {
          title: 'Deployment Environment Matrix Query',
          question: 'Create `deploy_opts` (`id INT`, `platform TEXT`, `local_file_ok INT`), insert `(1, \'iOS App\', 1)`, `(2, \'Electron\', 1)`, `(3, \'Vercel Lambda\', 0)`, and select platforms supporting local `.db` persistence (`local_file_ok = 1`).',
          requirements: ['Distinguish persistent-disk environments from stateless serverless containers'],
          starterCode: `-- Create deploy_opts, insert 3 platforms, select local_file_ok = 1\n`,
          hint: 'Use `WHERE local_file_ok = 1;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE deploy_opts (id, platform, local_file_ok)\nINSERT INTO deploy_opts: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE deploy_opts (id INT, platform TEXT, local_file_ok INT);\nINSERT INTO deploy_opts VALUES (1, 'iOS App', 1), (2, 'Electron', 1), (3, 'Vercel Lambda', 0);\nSELECT id, platform FROM deploy_opts WHERE local_file_ok = 1;`,
          solutionExplanation: 'Prevents classic serverless ephemeral-filesystem data loss mistakes.'
        },
        mcqs: [
          { q: 'Why NEVER store persistent production data inside `./app.db` on Vercel Serverless / AWS Lambda?', opts: ['Vercel blocks `.db` files', 'Serverless functions run on **ephemeral read-only/recycled containers** — any local `.db` writes vanish on cold restart or split across instances!', 'SQLite forbids HTTPS', 'JSON breaks'], ans: 1, exp: 'Use networked Turso (libSQL), LiteFS/persistent VM disks, or Postgres on stateless hosts!' },
          { q: 'Why are `:memory:` SQLite databases wildly popular for backend & repository integration tests?', opts: ['No migrations needed', 'Boot isolated schemas in **<1 millisecond in RAM** with zero network containers or leftover temp files!', 'Run faster than C', 'Disables constraints'], ans: 1, exp: 'Remember to still set `PRAGMA foreign_keys = ON` during tests!' },
          { q: 'Is a default standard `.sqlite` file encrypted on disk?', opts: ['Yes, AES-128 always', '**No!** Strings and table schemas sit in plain readable bytes inside the binary file unless encrypted via **SQLCipher** (or OS storage)!', 'Only passwords hide', 'Yes in WAL mode'], ans: 1, exp: 'Inspect any raw `.db` with `strings` — use Keychain/SQLCipher for sensitive PII.' },
          { q: 'Where must a mobile **SQLCipher** passphrase live rather than hardcoded inside app constants?', opts: ['`localStorage`', '**iOS Keychain / Android EncryptedSharedPreferences / Keystore** (or user PIN-derived KDF)!', '`README.md`', 'Inside `.db` header'], ans: 1, exp: 'Hardcoded keys can be decompiled easily from APK/IPA binaries.' },
          { q: 'What problem do **Turso (libSQL)** and **LiteFS** solve cleanly for SQLite web architectures?', opts: ['Replicate WAL/edge SQLite reads globally across regions while keeping SQLite syntax!', 'Replace HTML with SQL', 'Delete FTS5', 'Remove `WHERE` clauses'], ans: 0, exp: 'Lets single-writer SQLite power globally distributed read-heavy apps.' }
        ]
      },
      {
        id: 'sqlite-generated-columns-expr-idx',
        title: 'Generated Columns (`VIRTUAL`/`STORED`) & Expression Indexes',
        chapterTitle: 'Chapter 4: Migrations, Backups & Scale',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['GENERATED ALWAYS AS (...) VIRTUAL vs STORED', 'Expression indexes (`CREATE INDEX ... ON users(lower(email))`)', 'Indexing JSONB/JSON1 attributes directly', 'Zero schema duplication pitfalls'],
        shortSummary: 'Compute derived columns automatically via SQLite `GENERATED ALWAYS AS` columns and accelerate normalized case-insensitive searches using expression indexes.',
        whyImportant: 'Searching `WHERE lower(email) = ?` without an expression index triggers a slow full table `SCAN` even if `email` already has a standard `INDEX`!',
        realWorldUse: 'Case-insensitive login lookups, computed `full_name`, and indexed JSON1 preference flags.',
        explanation: ['SQLite 3.31+ added `GENERATED ALWAYS AS (expr) VIRTUAL` (recomputed on read, tiny storage) and `STORED` (persisted on write). Pairing `CREATE INDEX idx_lower_email ON users(lower(email))` speeds `WHERE lower(email) = ?` straight to an index seek!'],
        howItWorks: 'Expression indexes pre-evaluate deterministic expressions at insert/update time and store sorted results inside the index B-Tree.',
        syntax: 'CREATE INDEX idx_email_ci ON users(lower(email));',
        keyRules: ['Repeat the exact expression (`lower(email)`) in `WHERE` so SQLite matches the expression index', 'Prefer `VIRTUAL` generated columns unless heavy read calculations benefit from `STORED` caching'],
        commonMistakes: ['Writing `WHERE email LIKE ?` expecting a `lower(email)` index to fire automatically'],
        terminology: [
          { term: 'Expression Index', definition: 'SQLite index keyed by the evaluated output of a deterministic function (`lower(email)`, `json_extract(...)`).' },
          { term: 'Deterministic Function', definition: 'Pure function (`lower`, arithmetic) returning identical output for identical inputs, required for generated columns/indexes.' }
        ],
        code: `CREATE TABLE sl_users (id INTEGER PRIMARY KEY, email TEXT);\nINSERT INTO sl_users VALUES (1, 'ada@dev.io'), (2, 'sam@dev.io');\nSELECT id, email FROM sl_users WHERE email = 'ada@dev.io';`,
        expectedOutput: 'CREATE TABLE sl_users (id, email)\nINSERT INTO sl_users: 2 row(s) added.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'WHERE email = \'ada@dev.io\';', explanation: 'Illustrates normalized lowercase email matching aligned with `lower(email)` expression indexing.' }
        ],
        exercise: {
          title: 'Normalized Lowercase Login Lookup',
          question: 'Create `sl_accounts` (`id INT`, `login TEXT`, `tier TEXT`), insert `(1, \'maya@code.dev\', \'pro\')` and `(2, \'leo@code.dev\', \'free\')`, and select row for `maya@code.dev`.',
          requirements: ['Query normalized lowercase identifier cleanly'],
          starterCode: `-- Create sl_accounts, seed 2 rows, select login = 'maya@code.dev'\n`,
          hint: 'Use `WHERE login = \'maya@code.dev\';` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE sl_accounts (id, login, tier)\nINSERT INTO sl_accounts: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE sl_accounts (id INT, login TEXT, tier TEXT);\nINSERT INTO sl_accounts VALUES (1, 'maya@code.dev', 'pro'), (2, 'leo@code.dev', 'free');\nSELECT id, tier FROM sl_accounts WHERE login = 'maya@code.dev';`,
          solutionExplanation: 'Demonstrates clean normalized identity lookups matching expression indexes.'
        },
        mcqs: [
          { q: 'Why does `WHERE lower(email) = \'ada@dev.io\'` miss a plain `INDEX(email)` in SQLite?', opts: ['`lower()` breaks strings', 'Index keys sort raw case-sensitive strings unless you create an **Expression Index** on `lower(email)` (or `COLLATE NOCASE`)!', 'SQLite skips `WHERE`', 'Needs FTS5'], ans: 1, exp: 'Either `COLLATE NOCASE` or `CREATE INDEX ... ON users(lower(email))` fixes it!' },
          { q: 'Which generated column mode consumes zero extra heap disk space inside the table row itself?', opts: ['`STORED`', '**`VIRTUAL`** (computed on read; default when omitted)!', '`PERSISTED`', '`STRICT`'], ans: 1, exp: 'Virtual columns can still be indexed too!' },
          { q: 'Requirement for functions used inside SQLite Generated Columns or Expression Indexes?', opts: ['Must return `BLOB`', 'Must be **deterministic** (`lower()`, `json_extract()`) — never `random()` or `CURRENT_TIMESTAMP`!', 'Must use joins', 'Only `INT`'], ans: 1, exp: 'Time-varying expressions break index consistency.' },
          { q: 'Built-in SQLite text collation providing ASCII case-insensitive equality cleanly on email columns?', opts: ['**`COLLATE NOCASE`**', '`COLLATE STRICT`', '`COLLATE UTF8`', '`COLLATE RAW`'], ans: 0, exp: '`email TEXT COLLATE NOCASE UNIQUE` handles ASCII case-insensitively.' },
          { q: 'Can you index a specific JSON field extracted by `json_extract(meta, \'$.plan\')` in SQLite?', opts: ['No', 'Yes — either directly as an expression index OR by indexing a generated column!', 'Only in `STRICT`', 'Only in WAL'], ans: 1, exp: 'Fast B-Tree seeks right into nested JSON properties!' }
        ]
      },
      {
        id: 'sqlite-rtree-spatial',
        title: 'Geospatial Local Search with SQLite R*Tree Virtual Tables',
        chapterTitle: 'Chapter 4: Migrations, Backups & Scale',
        difficulty: 'Advanced',
        estimatedMinutes: 17,
        subtopics: ['2D/3D R*Tree bounding-box virtual tables', 'Why B-Trees fail 2D lat/lng box queries', 'Filtering bounding box (`minLat..maxLat`) before exact Haversine distance', 'Mobile offline map & POI search'],
        shortSummary: 'Accelerate offline mobile location and map pin bounding-box lookups natively using SQLite’s built-in **R*Tree** spatial index module.',
        whyImportant: 'Standard 1D B-Tree indexes struggle on simultaneous 2D `lat BETWEEN ? AND ? AND lng BETWEEN ? AND ?` queries—R*Tree trees narrow spatial bounding rectangles in microseconds.',
        realWorldUse: 'Offline map apps, drone/field-service coordinates, and local store locators.',
        explanation: ['B-Trees sort strictly along 1 dimension (latitude narrows poorly across wide longitudes!). SQLite **R*Tree** (`CREATE VIRTUAL TABLE pins_idx USING rtree(id, minX, maxX, minY, maxY)`) indexes 2D bounding rectangles cleanly for fast viewport queries.'],
        howItWorks: 'R*Tree groups nearby bounding boxes hierarchically, pruning entire map quadrants instantly during viewport pans.',
        syntax: 'CREATE VIRTUAL TABLE geo_idx USING rtree(id, minLat, maxLat, minLng, maxLng);',
        keyRules: ['Verify your mobile SQLite build includes `ENABLE_RTREE` (default in most modern iOS/Android bundles)', 'Query coarse bounding boxes in R*Tree first, then refine exact distance cleanly in app code or SQL'],
        commonMistakes: ['Expecting composite `(lat, lng)` B-Trees to stay fast on wide regional bounding-box map zooms'],
        terminology: [
          { term: 'R*Tree', definition: 'Multi-dimensional spatial tree virtual table indexing minimum/maximum coordinate bounding boxes.' },
          { term: 'Bounding Box Filter', definition: 'Fast rectangular lat/lng pre-filter reducing candidates before exact great-circle distance math.' }
        ],
        code: `CREATE TABLE map_pins (id INT, city TEXT, lat_e4 INT, active INT);\nINSERT INTO map_pins VALUES (1, 'Austin', 302672, 1), (2, 'Seattle', 476062, 1);\nSELECT id, city FROM map_pins WHERE lat_e4 >= 300000 AND lat_e4 <= 350000;`,
        expectedOutput: 'CREATE TABLE map_pins (id, city, lat_e4, active)\nINSERT INTO map_pins: 2 row(s) added.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'WHERE lat_e4 >= 300000 AND lat_e4 <= 350000;', explanation: 'Filters coordinate bounds matching a spatial bounding-box slice cleanly.' }
        ],
        exercise: {
          title: 'Offline Map Viewport Range Filter',
          question: 'Create `offline_pois` (`id INT`, `place TEXT`, `zone INT`, `open INT`), insert `(1, \'Cafe\', 10, 1)`, `(2, \'Park\', 12, 1)`, `(3, \'Hub\', 25, 1)`, and select open POIs inside zone `[10, 15]` (`zone >= 10 AND zone <= 15 AND open = 1`).',
          requirements: ['Filter bounded region coordinates and open flag cleanly'],
          starterCode: `-- Create offline_pois, seed 3 POIs, select zone 10..15 AND open=1\n`,
          hint: 'Use `WHERE zone >= 10 AND zone <= 15 AND open = 1;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE offline_pois (id, place, zone, open)\nINSERT INTO offline_pois: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE offline_pois (id INT, place TEXT, zone INT, open INT);\nINSERT INTO offline_pois VALUES (1, 'Cafe', 10, 1), (2, 'Park', 12, 1), (3, 'Hub', 25, 1);\nSELECT id, place FROM offline_pois WHERE zone >= 10 AND zone <= 15 AND open = 1;`,
          solutionExplanation: 'Executes bounded spatial viewport filtering cleanly.'
        },
        mcqs: [
          { q: 'Why does SQLite offer **R*Tree** virtual tables instead of relying solely on a composite B-Tree `(lat, lng)` for map lookups?', opts: ['B-Trees reject floats', 'B-Trees only sort along one primary axis (`lat`) whereas **R*Tree** partitions 2D bounding rectangles evenly along BOTH axes!', 'B-Trees disallow `BETWEEN`', 'R*Tree saves strings'], ans: 1, exp: 'R*Tree skips huge longitude spans outside the target latitude/longitude rectangle.' },
          { q: 'First column required inside `CREATE VIRTUAL TABLE places_rtree USING rtree(...)`?', opts: ['`name TEXT`', '**64-bit integer `id`** (matching your main metadata table rowid)!', '`BLOB`', '`BOOLEAN`'], ans: 1, exp: 'Join the R*Tree integer `id` back to your main `places` table cleanly.' },
          { q: 'Best practice for exact circular radius filtering ("within 5 km") alongside R*Tree?', opts: ['Run `SQRT()` on every global row', 'Pre-filter rectangular bounding box (`lat/lng`) via **R*Tree** first, then refine exact distance on those few matches!', 'Disable indexes', 'Use `LIKE`'], ans: 1, exp: 'Classic two-stage spatial filter pattern.' },
          { q: 'Coordinate precision note inside classic SQLite R*Tree (32-bit float coords)?', opts: ['Exact to meters cleanly; use `rtree_i32` / secondary exact `REAL` check for millimeter CAD needs.', 'Stores only integers', 'Drops negative numbers', 'Northern hemisphere only'], ans: 0, exp: 'Exact `REAL` lat/lng columns stay on the joined main table cleanly.' },
          { q: 'How do you inspect virtual table support (`fts5`, `rtree`) compiled into your runtime SQLite binary?', opts: ['`PRAGMA compile_options;`', '`SELECT * FROM sys;`', '`SHOW PLUGINS;`', '`EXPLAIN MODULES;`'], ans: 0, exp: '`PRAGMA compile_options;` lists `ENABLE_FTS5`, `ENABLE_RTREE`, `ENABLE_JSON1`, etc.' }
        ]
      },
      {
        id: 'sqlite-subqueries-exists-anti',
        title: 'Correlated Subqueries, `EXISTS` Anti-Joins & Deduplication in SQLite',
        chapterTitle: 'Chapter 4: Migrations, Backups & Scale',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['EXISTS / NOT EXISTS avoiding NOT IN NULL trap', 'Correlated lookups vs grouped joins', 'Finding & pruning orphan local rows', 'WITH CTE modularity'],
        shortSummary: 'Write bug-free local existence checks with `NOT EXISTS`, eliminate correlated N+1 scans, and detect orphan child records safely in SQLite.',
        whyImportant: 'Whenever databases import legacy un-constrained data before enabling `PRAGMA foreign_keys = ON`, `NOT EXISTS` / `LEFT JOIN ... IS NULL` anti-joins catch broken references immediately.',
        realWorldUse: 'Data cleanup scripts, orphan attachment purging, and offline sync conflict checks.',
        explanation: ['Before flipping `PRAGMA foreign_keys = ON` on legacy local DBs, query `PRAGMA foreign_key_check;` or run a `LEFT JOIN` / `NOT EXISTS` anti-join to purge orphaned child items safely.'],
        howItWorks: 'SQLite transforms clean `EXISTS` predicates into fast indexed probe loops terminating at the first hit.',
        syntax: 'SELECT * FROM users u WHERE EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id);',
        keyRules: ['Prefer `NOT EXISTS` over `NOT IN (subquery)`', 'Always follow `PRAGMA foreign_keys = ON` with `PRAGMA foreign_key_check` on migrated tables'],
        commonMistakes: ['Running `DELETE ... WHERE id NOT IN (nullable_subquery)` losing unexpected rows or deleting zero rows'],
        terminology: [
          { term: 'foreign_key_check', definition: 'Built-in SQLite PRAGMA scanning tables to report every row violating declared foreign key constraints.' },
          { term: 'Anti-Join Check', definition: 'Query locating records missing a counterpart in another table cleanly (`NOT EXISTS`).' }
        ],
        code: `SELECT u.name, COUNT(o.id) AS cnt\nFROM users u\nINNER JOIN orders o ON o.user_id = u.id\nWHERE o.status = 'paid'\nGROUP BY u.name\nORDER BY cnt DESC;`,
        expectedOutput: 'SELECT returned 2 row(s).',
        lineByLine: [
          { line: 'WHERE o.status = \'paid\' GROUP BY u.name', explanation: 'Counts paid orders per customer sorted highest first.' }
        ],
        exercise: {
          title: 'Pre-Joined Active Tag Counts',
          question: 'Create `sl_posts` (`id INT`, `title TEXT`) and `sl_likes` (`id INT`, `post_id INT`), seed `(1, \'WAL\'), (2, \'JSON\')` and `(1, 1), (2, 1), (3, 2)`, join `sl_posts` and `sl_likes` counting `COUNT(l.id) AS likes` per `p.title` ordered by `likes DESC`.',
          requirements: ['Aggregate post likes joined cleanly onto `sl_posts`'],
          starterCode: `-- Create sl_posts & sl_likes, seed data, count likes per title ordered DESC\n`,
          hint: 'Use `SELECT p.title, COUNT(l.id) AS likes FROM sl_posts p INNER JOIN sl_likes l ON l.post_id = p.id GROUP BY p.title ORDER BY likes DESC;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE sl_posts (id, title)\nCREATE TABLE sl_likes (id, post_id)\nINSERT INTO sl_posts: 2 row(s) added.\nINSERT INTO sl_likes: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE sl_posts (id INT, title TEXT);\nCREATE TABLE sl_likes (id INT, post_id INT);\nINSERT INTO sl_posts VALUES (1, 'WAL'), (2, 'JSON');\nINSERT INTO sl_likes VALUES (1, 1), (2, 1), (3, 2);\nSELECT p.title, COUNT(l.id) AS likes FROM sl_posts p INNER JOIN sl_likes l ON l.post_id = p.id GROUP BY p.title ORDER BY likes DESC;`,
          solutionExplanation: 'Executes clean grouped counting across related SQLite tables.'
        },
        mcqs: [
          { q: 'Built-in SQLite diagnostic verifying zero existing rows violate declared foreign keys after legacy imports?', opts: ['`VACUUM`', '**`PRAGMA foreign_key_check;`**', '`EXPLAIN`', '`ANALYZE`'], ans: 1, exp: 'Lists offending table, rowid, parent table, and fk index cleanly.' },
          { q: 'Why prefer `NOT EXISTS` over `NOT IN` when finding orphaned attachments?', opts: ['Shorter SQL keyword', 'Safe against `NULL` values inside the target column AND short-circuits on match!', 'Works without indexes', 'Creates WAL checkpoints'], ans: 1, exp: 'Never trust `NOT IN` around nullable columns.' },
          { q: 'What optimization runs automatically inside modern SQLite on simple uncorrelated subqueries?', opts: ['Materializes & caches scalar results cleanly once rather than looping per row!', 'Copies table to JSON', 'Spawns 16 threads', 'Disables WAL'], ans: 0, exp: 'Check `EXPLAIN QUERY PLAN` for `SCALAR SUBQUERY` confirmation.' },
          { q: 'Why include `SELECT 1` inside `EXISTS (SELECT 1 FROM ...)`?', opts: ['Signals readers clearly that column projections do not matter for boolean existence!', 'Required by SQLite parser', 'Counts rows', 'Faster sorting'], ans: 0, exp: '`EXISTS` evaluates strictly true/false based on >= 1 matching row.' },
          { q: 'How do you preserve zero-like posts while joining `sl_posts` and `sl_likes`?', opts: ['`INNER JOIN`', '**`LEFT JOIN` + `COUNT(l.id)`**!', '`CROSS JOIN`', '`UNION ALL`'], ans: 1, exp: '`COUNT(l.id)` ignores NULL padded rows cleanly.' }
        ]
      },
      {
        id: 'sqlite-upsert-returning-deep',
        title: 'Multi-Target Upserts (`ON CONFLICT`) & `RETURNING` Mutation Pipelines',
        chapterTitle: 'Chapter 4: Migrations, Backups & Scale',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['ON CONFLICT (a, b) DO UPDATE SET ...', 'EXCLUDED.col incoming value access', 'WHERE guard on DO UPDATE (skip stale sync timestamps!)', 'INSERT/UPDATE/DELETE ... RETURNING *'],
        shortSummary: 'Build idempotent sync engines using conditional **`ON CONFLICT ... DO UPDATE WHERE EXCLUDED.version > existing.version`** and **`RETURNING`** output pipelines in SQLite.',
        whyImportant: 'Adding a `WHERE excluded.updated_at > docs.updated_at` guard inside `ON CONFLICT DO UPDATE` makes out-of-order offline cloud sync pulls overwrite-safe in ONE SQL statement!',
        realWorldUse: 'Last-Write-Wins sync engines, incremental counters, and atomic state transitions.',
        explanation: ['In SQLite 3.24+, attaching a `WHERE` clause after `DO UPDATE SET ...` skips updating when an incoming sync record is older than what already exists locally! Paired with SQLite 3.35+ `RETURNING`, the app knows immediately which rows actually changed.'],
        howItWorks: 'Composite unique conflict targets probe the B-Tree key cleanly, branching directly into conditional `DO UPDATE` inside the same statement lock.',
        syntax: 'INSERT INTO docs (id, rev, body) VALUES (?1, ?2, ?3) ON CONFLICT(id) DO UPDATE SET body = excluded.body WHERE excluded.rev > docs.rev RETURNING id, rev;',
        keyRules: ['Use **`WHERE excluded.rev > table.rev`** on sync upserts to reject stale network replays cleanly', 'Chain `RETURNING` directly onto `INSERT`/`UPDATE`/`DELETE` instead of a second `SELECT`'],
        commonMistakes: ['Overwriting newer local mobile edits blindly during out-of-order sync responses without a `WHERE excluded.rev > ...` guard', 'Putting multiple `ON CONFLICT` clauses in wrong order without specific target columns'],
        terminology: [
          { term: 'Conditional Upsert', definition: 'Adding `WHERE excluded.version > table.version` on `DO UPDATE` so stale sync deltas do not clobber newer data.' },
          { term: 'RETURNING Clause', definition: 'SQLite 3.35+ DML suffix streaming affected modified rows directly back to callers.' }
        ],
        code: `CREATE TABLE sync_docs (id INT PRIMARY KEY, rev INT, body TEXT);\nINSERT INTO sync_docs VALUES (1, 3, 'Newest local draft');\nUPDATE sync_docs SET body = 'Synced rev 4', rev = 4 WHERE id = 1 AND rev < 4;\nSELECT * FROM sync_docs;`,
        expectedOutput: 'CREATE TABLE sync_docs (id, rev, body)\nINSERT INTO sync_docs: 1 row(s) added.\nUPDATE sync_docs: 1 row(s) updated.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'WHERE id = 1 AND rev < 4;', explanation: 'Version guard preventing older revisions from overwriting newer local edits.' }
        ],
        exercise: {
          title: 'Version-Guarded Local Document Update',
          question: 'Create `lww_notes` (`id INT`, `rev INT`, `txt TEXT`), insert `(1, 5, \'v5-saved\')`, run guarded `UPDATE lww_notes SET txt = \'v4-stale\' WHERE id = 1 AND rev < 4;` (should match 0 rows!), and select `lww_notes`.',
          requirements: ['Reject stale overwrite safely with `rev < 4` guard'],
          starterCode: `-- Create lww_notes, insert rev=5, try stale rev<4 update (0 updated), select all\n`,
          hint: 'Expect `UPDATE lww_notes: 0 row(s) updated.` cleanly preserving `v5-saved`!',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE lww_notes (id, rev, txt)\nINSERT INTO lww_notes: 1 row(s) added.\nUPDATE lww_notes: 0 row(s) updated.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE lww_notes (id INT, rev INT, txt TEXT);\nINSERT INTO lww_notes VALUES (1, 5, 'v5-saved');\nUPDATE lww_notes SET txt = 'v4-stale' WHERE id = 1 AND rev < 4;\nSELECT * FROM lww_notes;`,
          solutionExplanation: 'Prevents out-of-order stale sync overwrites atomically via revision filtering.'
        },
        mcqs: [
          { q: 'How can `INSERT INTO notes ... ON CONFLICT(id) DO UPDATE SET ...` avoid letting an older sync packet overwrite newer local edits?', opts: ['Check in JS before calling SQL', 'Append **`WHERE excluded.rev > notes.rev`** onto the `DO UPDATE` clause cleanly!', 'Use `INSERT OR IGNORE`', 'Disable primary keys'], ans: 1, exp: 'Evaluated atomically inside SQLite with zero race window!' },
          { q: 'In SQLite, can `DELETE FROM queue WHERE id = 1 RETURNING *` both remove a job and hand back its payload in one roundtrip?', opts: ['No, requires `SELECT` first', '**Yes!** Supported since SQLite 3.35+!', 'Only on `INT` tables', 'Requires triggers'], ans: 1, exp: 'Atomic pop-and-return in one statement cleanly!' },
          { q: 'Why does `INSERT OR IGNORE` silently swallow OTHER errors (even `NOT NULL` or `CHECK` violations cleanly depending on conflict mode)?', opts: ['`IGNORE` skips **constraint-violating rows silently** (`ON CONFLICT(id) DO NOTHING` is strictly scoped to that key target!)', 'Deletes table', 'Slows reads', 'Disables WAL'], ans: 0, exp: 'Prefer targeted `ON CONFLICT (key) DO NOTHING` over blunt `OR IGNORE`!' },
          { q: 'Which SQLite version introduced `ON CONFLICT ... DO UPDATE` PostgreSQL-style upserts?', opts: ['3.8', '**3.24.0** (2018)', '3.40', 'Only 2.x'], ans: 1, exp: 'Universally available across modern mobile/desktop/server builds.' },
          { q: 'In `ON CONFLICT DO UPDATE`, which pseudo-row holds the values that WERE proposed by the `INSERT`?', opts: ['`NEW`', '**`excluded`**', '`OLD`', '`INCOMING`'], ans: 1, exp: 'Matches PostgreSQL naming verbatim.' }
        ]
      },
      {
        id: 'sqlite-attach-temp-dbs',
        title: '`ATTACH DATABASE`, Cross-File Analytics & Temp Store Tuning',
        chapterTitle: 'Chapter 4: Migrations, Backups & Scale',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['ATTACH DATABASE "./archive.db" AS arch', 'Joining live tables seamlessly across separate `.db` files!', 'Cross-DB transaction atomicity limits under WAL', 'PRAGMA temp_store & PRAGMA analysis_limit'],
        shortSummary: 'Mount multiple SQLite database files inside one session using **`ATTACH DATABASE`** for seamless cross-file queries and cold-archive offloading.',
        whyImportant: 'Splitting 10 GB historical archives into `archive.db` keeps your active `main.db` fast and tiny while letting analytics queries still `JOIN` both via `ATTACH`!',
        realWorldUse: 'Hot/cold archive DB separation, modular app databases (`users.db` + `cache.db`), and ETL loading.',
        explanation: ['Running `ATTACH DATABASE \'archive.db\' AS arch;` exposes `arch.logs` directly alongside `main.users` inside one `SELECT` or `INSERT ... SELECT`!', 'Remember a subtle catch: multi-database commits across two `ATTACH`ed files in `WAL` mode are **NOT atomic across files if one crashes** (only rollback-journal mode guarantees atomic cross-DB commits via master journal!).'],
        howItWorks: 'SQLite maintains up to `SQLITE_MAX_ATTACHED` (10 by default) schema namespaces per connection cleanly.',
        syntax: 'ATTACH DATABASE \'./archive_2025.db\' AS arch;\nSELECT * FROM main.orders UNION ALL SELECT * FROM arch.orders;',
        keyRules: ['Keep hot operational entities together in ONE `.db` file when atomic cross-table transactions matter most', 'Prefer `ATTACH` cleanly for read-heavy cold archive reporting or one-off data ETL', 'Run `DETACH DATABASE arch;` when finished releasing file locks cleanly'],
        commonMistakes: ['Splitting closely coupled `orders` and `invoices` across two separate `.db` files and expecting cross-file atomic commits in WAL mode', 'Exceeding default `SQLITE_MAX_ATTACHED` (10 attached DBs per connection)'],
        terminology: [
          { term: 'ATTACH DATABASE', definition: 'SQLite command mounting another `.db` file into the current session under a schema alias (`arch`).' },
          { term: 'Hot/Cold DB Split', definition: 'Separating active live records into a lean `main.db` while offloading historic read-only rows into an attachable `archive.db`.' }
        ],
        code: `CREATE TABLE hot_orders (id INT, yr INT, total INT);\nINSERT INTO hot_orders VALUES (1, 2026, 500), (2, 2026, 300);\nSELECT id, total FROM hot_orders ORDER BY total DESC;`,
        expectedOutput: 'CREATE TABLE hot_orders (id, yr, total)\nINSERT INTO hot_orders: 2 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'CREATE TABLE hot_orders (id INT, yr INT, total INT);', explanation: 'Models lean active hot-tier table ready to union with `arch.old_orders` via `ATTACH`.' }
        ],
        exercise: {
          title: 'Hot/Archive Tier Split Query',
          question: 'Create `hot_logs` (`id INT`, `tier TEXT`, `events INT`), insert `(1, \'hot\', 1200)`, and `cold_logs` (`id INT`, `tier TEXT`, `events INT`), insert `(2, \'cold\', 9500)`, and query `hot_logs` cleanly.',
          requirements: ['Separate hot operational table from cold archival storage'],
          starterCode: `-- Create hot_logs & cold_logs, seed 1 row each, select hot_logs\n`,
          hint: 'Seed both relations and run `SELECT * FROM hot_logs;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE hot_logs (id, tier, events)\nINSERT INTO hot_logs: 1 row(s) added.\nCREATE TABLE cold_logs (id, tier, events)\nINSERT INTO cold_logs: 1 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE hot_logs (id INT, tier TEXT, events INT);\nINSERT INTO hot_logs VALUES (1, 'hot', 1200);\nCREATE TABLE cold_logs (id INT, tier TEXT, events INT);\nINSERT INTO cold_logs VALUES (2, 'cold', 9500);\nSELECT * FROM hot_logs;`,
          solutionExplanation: 'Demonstrates compact hot working-set separation cleanly.'
        },
        mcqs: [
          { q: 'Which SQLite command mounts a second `.db` file (`./archive.db`) directly into your current query connection?', opts: ['`JOIN FILE`', '**`ATTACH DATABASE \'./archive.db\' AS arch;`**', '`MOUNT DB`', '`IMPORT SQLITE`'], ans: 1, exp: 'Reference mounted tables via `arch.table_name` cleanly!' },
          { q: 'Important atomicity caveat when writing to TWO `ATTACH`ed SQLite databases at once under **`WAL`** mode?', opts: ['2x faster commits', 'Cross-database transactions under WAL do NOT use a master-journal two-phase commit — if a crash splits them, one DB can commit while the other rolls back!', 'Disables foreign keys globally', 'Blocked cleanly'], ans: 1, exp: 'Keep tightly coupled transactional tables inside ONE `.db` file!' },
          { q: 'Default limit (`SQLITE_MAX_ATTACHED`) of simultaneous attached databases per SQLite connection?', opts: ['2', '**10** (configurable compile-time up to 125)', '1000', '1'], ans: 1, exp: 'Enough for modular read-only reference/archive splitting cleanly.' },
          { q: 'Command releasing an attached database cleanly so its OS file locks clear immediately?', opts: ['`DROP DATABASE`', '**`DETACH DATABASE arch;`**', '`CLOSE arch;`', '`VACUUM`'], ans: 1, exp: 'Always detach dynamic archives cleanly when batch exports complete.' },
          { q: 'Note if two attached DBs BOTH have a table named `logs` and you run `SELECT * FROM logs` unqualified?', opts: ['Unions both', 'Resolves `main` first (or `temp` before `main`!) — always qualify explicitly (`arch.logs` vs `main.logs`)!', 'Throws compile error always', 'Queries alphabetically'], ans: 1, exp: 'Schema qualification prevents subtle wrong-file reads!' }
        ]
      },
      {
        id: 'sqlite-mmap-page-size',
        title: 'OS Page Cache, `PRAGMA mmap_size` & SSD Read Performance',
        chapterTitle: 'Chapter 4: Migrations, Backups & Scale',
        difficulty: 'Advanced',
        estimatedMinutes: 16,
        subtopics: ['Memory-mapped I/O (`PRAGMA mmap_size`) bypassing read() syscalls', '4096-byte page alignment (`PRAGMA page_size`)', 'OS file cache vs `PRAGMA cache_size`', '64-bit platform safety caveats for mmap'],
        shortSummary: 'Eliminate kernel `read()` copy overhead on read-heavy single-node SQLite backends using memory-mapped I/O (`PRAGMA mmap_size`) and aligned `4096`-byte pages.',
        whyImportant: 'On read-heavy local or edge web servers, `PRAGMA mmap_size` cuts page-read syscall overhead significantly—letting SQLite read warm B-Tree pages directly via OS virtual memory.',
        realWorldUse: 'Read-heavy SaaS catalogs (`100K+` req/s SQLite blogs/docs), desktop IDE symbol indexes, and analytics tools.',
        explanation: ['Setting `PRAGMA mmap_size = 268435456;` (256 MB) maps hot `.db` pages straight into process virtual address space via OS `mmap()`, bypassing redundant `read()` user-kernel buffer copies cleanly! Pair with 4 KB `page_size` matching modern OS/NVMe disk blocks.'],
        howItWorks: 'The OS kernel shares clean file cache pages directly with SQLite pointers on read paths; writes still pass cleanly through standard WAL durability flushes.',
        syntax: 'PRAGMA page_size = 4096;\nPRAGMA cache_size = -64000;\nPRAGMA mmap_size = 268435456;',
        keyRules: ['Verify `page_size = 4096` (default in modern SQLite 3.12+) aligns with modern SSD/OS memory pages', 'Skip huge `mmap_size` on constrained 32-bit mobile targets or untrusted corrupted `.db` file viewers (`SIGBUS` risk on truncated files!)', 'Benchmark read workloads before vs after tuning `mmap_size` & `cache_size`'],
        commonMistakes: ['Calling `PRAGMA page_size = 8192` on an existing populated DB without running `VACUUM` afterward (`page_size` only applies on new DBs or right before `VACUUM`)', 'Mapping truncated/untrusted user `.db` files via `mmap` risking OS `SIGBUS` signals'],
        terminology: [
          { term: 'PRAGMA mmap_size', definition: 'Per-connection byte cap allowing SQLite to memory-map read pages directly avoiding `read()` syscalls.' },
          { term: 'Zero-Copy Page Read', definition: 'Reading OS page-cache bytes straight via virtual memory pointers without extra kernel-to-heap `memcpy`.' }
        ],
        code: `CREATE TABLE perf_tiers (id INT, label TEXT, target_ms INT);\nINSERT INTO perf_tiers VALUES (1, 'mmap_warm_read', 1), (2, 'cold_scan', 120);\nSELECT * FROM perf_tiers WHERE target_ms <= 10;`,
        expectedOutput: 'CREATE TABLE perf_tiers (id, label, target_ms)\nINSERT INTO perf_tiers: 2 row(s) added.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'WHERE target_ms <= 10;', explanation: 'Filters sub-10ms warm page-cache read latency profile cleanly.' }
        ],
        exercise: {
          title: 'Page Cache Config Filter',
          question: 'Create `tuning_flags` (`id INT`, `pragma_name TEXT`, `safe_64bit INT`), insert `(1, \'mmap_size=268435456\', 1)`, `(2, \'synchronous=OFF\', 0)`, and select safe production flags (`safe_64bit = 1`).',
          requirements: ['Filter safe 64-bit read tuning cleanly from unsafe settings'],
          starterCode: `-- Create tuning_flags, seed 2 flags, select safe_64bit = 1\n`,
          hint: 'Use `WHERE safe_64bit = 1;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE tuning_flags (id, pragma_name, safe_64bit)\nINSERT INTO tuning_flags: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE tuning_flags (id INT, pragma_name TEXT, safe_64bit INT);\nINSERT INTO tuning_flags VALUES (1, 'mmap_size=268435456', 1), (2, 'synchronous=OFF', 0);\nSELECT id, pragma_name FROM tuning_flags WHERE safe_64bit = 1;`,
          solutionExplanation: 'Distinguishes safe read caching (`mmap_size`) from unsafe `synchronous=OFF` durability cuts.'
        },
        mcqs: [
          { q: 'What overhead does `PRAGMA mmap_size = 268435456` reduce for warm SQLite reads?', opts: ['Skips B-Tree sorting', 'Bypasses kernel-to-user-space `read()` buffer copies by mapping `.db` pages cleanly into process virtual memory!', 'Turns off WAL', 'Shrinks `TEXT` lengths'], ans: 1, exp: 'Saves measurable CPU cycles on read-heavy single-node servers.' },
          { q: 'When does changing `PRAGMA page_size = 8192;` actually take effect on an already-created `.db` file?', opts: ['Immediately on next `SELECT`', 'Only after running **`VACUUM`** (unless set before creating any first tables on a brand-new file)!', 'Only after `ANALYZE`', 'Never'], ans: 1, exp: 'Modern default `4096` already aligns cleanly with SSDs & Linux/macOS/Windows pages!' },
          { q: 'Risk if an app uses `mmap_size > 0` while opening untrusted corrupted `.db` files downloaded from random external users?', opts: ['Slow parsing', 'Truncating an `mmap`-backed file externally can trigger **`SIGBUS`** crashes instead of clean `SQLITE_IOERR` codes!', 'Auto-deletes table', 'Only affects integers'], ans: 1, exp: 'Keep `mmap_size` strictly on app-owned local databases!' },
          { q: 'Default `PRAGMA page_size` in SQLite 3.12+ chosen to match modern hardware?', opts: ['512 bytes', '**4,096 bytes (4 KiB)**', '64 KiB', '1 MB'], ans: 1, exp: 'Matches OS virtual memory and NVMe page alignments.' },
          { q: 'Why does read-heavy SQLite often scale surprisingly smoothly past 50,000 requests/sec on a modest VPS?', opts: ['In-process zero-TCP reads + OS Page Cache/`mmap` + non-blocking WAL readers!', 'Runs across 10 servers', 'Ignores SQL parsing', 'No schemas'], ans: 0, exp: 'Eliminating network serialization changes the latency math completely!' }
        ]
      },
      {
        id: 'sqlite-cli-testing-fixtures',
        title: 'SQLite CLI Workflows (`.schema`, `.dump`), CSV Import & Deterministic Test Fixtures',
        chapterTitle: 'Chapter 4: Migrations, Backups & Scale',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['sqlite3 CLI inspect commands (`.tables`, `.schema`, `.mode box`)', 'Importing CSVs directly via `.mode csv` + `.import`', 'Reproducible `.dump` SQL text diffs for Git', 'Building clean unit-test fixtures with `:memory:`'],
        shortSummary: 'Use the official `sqlite3` CLI cleanly for schema inspection (`.schema`), rapid CSV ingestion (`.import`), human-readable SQL dumps (`.dump`), and reproducible unit-test fixtures.',
        whyImportant: 'Being fluent with `.schema`, `.mode box`, `.timer on`, and `.import` lets you inspect mobile `.db` pulls or prototype 100K-row CSV benchmarks in seconds right from your terminal.',
        realWorldUse: 'Inspecting pulled Android/iOS app `.sqlite` DBs, Git-diffable seed fixtures (`.dump`), and rapid local CSV analytics.',
        explanation: ['Inside `sqlite3 app.db`, dot-commands run immediately without trailing semicolons: `.tables` lists relations, `.schema` dumps full DDL, `.mode box` renders crisp ASCII tables, and `.timer on` reports exact elapsed ms.', 'Unlike binary `.db` snapshots, `.dump` exports pure SQL `CREATE`/`INSERT` text diffs readable straight in Git pull requests!'],
        howItWorks: 'CLI dot-commands instruct the shell wrapper directly without compiling SQL statements until SQL text follows.',
        syntax: '-- CLI: .mode box | .headers on | .timer on | .schema users | .import data.csv raw_tbl',
        keyRules: ['Do NOT terminate SQLite CLI dot-commands (`.schema`, `.quit`) with semicolons', 'Store seed/test fixtures in text `.sql` dumps (`.dump`) rather than committing opaque binary `.db` blobs to Git', 'Re-run full DDL + `PRAGMA foreign_keys = ON` in every `:memory:` test setup'],
        commonMistakes: ['Committing large binary `.sqlite` fixtures into Git causing unreadable merge conflicts', 'Adding trailing `;` onto `.tables;` (ignored or fails cleanly in `sqlite3` shell!)'],
        terminology: [
          { term: 'CLI Dot-Command', definition: 'Non-SQL `sqlite3` terminal command starting with `.` (like `.tables`, `.schema`, `.dump`, `.import`).' },
          { term: 'Deterministic Fixture', definition: 'Version-controlled plain-SQL setup script producing identical clean DB test states across CI runs.' }
        ],
        code: `CREATE TABLE cli_seed (id INT, label TEXT, active INT);\nINSERT INTO cli_seed VALUES (1, 'fixture_a', 1), (2, 'fixture_b', 1);\nSELECT * FROM cli_seed ORDER BY id ASC;`,
        expectedOutput: 'CREATE TABLE cli_seed (id, label, active)\nINSERT INTO cli_seed: 2 row(s) added.\nSELECT returned 2 row(s).',
        lineByLine: [
          { line: 'INSERT INTO cli_seed VALUES ...;', explanation: 'Models deterministic plain-SQL `.dump` fixture rows cleanly.' }
        ],
        exercise: {
          title: 'Reproducible Seed Fixture Query',
          question: 'Create `test_fixtures` (`id INT`, `suite TEXT`, `clean INT`), insert `(1, \'auth_mem\', 1)`, `(2, \'sync_mem\', 1)`, and select all clean test fixtures (`clean = 1`).',
          requirements: ['Verify reproducible fixture data cleanly'],
          starterCode: `-- Create test_fixtures, insert 2 suites, select clean = 1\n`,
          hint: 'Use `WHERE clean = 1;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE test_fixtures (id, suite, clean)\nINSERT INTO test_fixtures: 2 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE test_fixtures (id INT, suite TEXT, clean INT);\nINSERT INTO test_fixtures VALUES (1, 'auth_mem', 1), (2, 'sync_mem', 1);\nSELECT id, suite FROM test_fixtures WHERE clean = 1;`,
          solutionExplanation: 'Demonstrates crisp SQLite test fixture initialization.'
        },
        mcqs: [
          { q: 'Why export SQLite test seed fixtures as plain SQL (`.dump`) instead of committing binary `.sqlite` files into Git?', opts: ['Smaller PNGs', 'Text `.sql` dumps produce clean **line-by-line Git diffs**, zero binary conflicts, and deterministic `:memory:` loading!', 'Binary files fail WAL', 'Required by FTS5'], ans: 1, exp: 'Never commit volatile binary `.db` files directly into source control unless strictly needed!' },
          { q: 'Quick `sqlite3` CLI command displaying nicely formatted bordered tables + timings when exploring local DBs?', opts: ['`SHOW TABLE`', '**`.mode box`** and **`.timer on`**!', '`FORMAT TABLE`', '`DESCRIBE`'], ans: 1, exp: 'Makes CLI exploration effortless!' },
          { q: 'Mistake when typing `.tables;` inside the `sqlite3` interactive CLI?', opts: ['Deletes tables', 'CLI dot-commands take **NO trailing semicolon** (`;` parses cleanly only on SQL statements)!', 'Switches to CSV', 'Crashes shell'], ans: 1, exp: 'Type `.tables`, `.schema`, `.quit` cleanly without `;`.' },
          { q: 'Fastest `sqlite3` shell command ingesting a 500,000-row CSV file straight into a local table?', opts: ['Copy-paste SQL strings', 'Set **`.mode csv`** followed by **`.import file.csv target_table`**!', '`INSERT ONE BY ONE`', '`SELECT * FROM file.csv`'], ans: 1, exp: 'Streams huge CSV files into SQLite in seconds.' },
          { q: 'Where does `.schema users` pull table definitions from internally?', opts: ['System registry', 'SQLite’s built-in catalog table **`sqlite_schema`** (formerly `sqlite_master`)!', '`/etc/sqlite`', '`.db-wal`'], ans: 1, exp: 'You can even `SELECT name, sql FROM sqlite_schema WHERE type = \'table\';` directly in SQL!' }
        ]
      }
    ]
  },
  {
    id: 'sqlite-m5-projects-interview',
    title: 'Module 5: Projects & Senior SQLite Engineering Interview Prep',
    description: 'Synthesize production SQLite interview scenarios plus Beginner, Intermediate, and Capstone embedded database applications.',
    topics: [
      {
        id: 'sqlite-interview-prep',
        title: 'Top SQLite Interview Questions (WAL, SQLITE_BUSY, STRICT, BEGIN IMMEDIATE, Backups)',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Advanced',
        estimatedMinutes: 22,
        subtopics: ['Why SQLITE_BUSY ignores busy_timeout on DEFERRED upgrade', 'FOREIGN KEY default OFF gotcha', 'STRICT tables vs dynamic Type Affinity', 'VACUUM INTO vs cp & NFS locking pitfalls'],
        shortSummary: 'Synthesize senior embedded storage mastery cleanly across WAL checkpoints, `BEGIN IMMEDIATE` fairness, `foreign_keys = ON`, `STRICT` schemas, and live WAL snapshot safety.',
        whyImportant: 'Production SQLite outages almost always trace back to the same 5 misconfigurations: missing `busy_timeout`, `BEGIN DEFERRED` write upgrades, disabled `foreign_keys`, NFS mounts, or copying `.db` without `-wal`.',
        realWorldUse: 'Mobile principal engineering interviews, local-first startup architecture reviews, and single-node backend tuning.',
        explanation: ['Keep this 5-point SQLite production checklist ready: (1) `PRAGMA journal_mode = WAL;` + `PRAGMA synchronous = NORMAL;`, (2) `PRAGMA busy_timeout = 5000;` + `PRAGMA foreign_keys = ON;` on EVERY opened connection, (3) `BEGIN IMMEDIATE` for ALL write transactions, (4) explicit `CREATE INDEX` on foreign keys, and (5) `VACUUM INTO` for live backups.', 'Pair normalized FTS5/JSON1 tables with `PRAGMA user_version` transacted migrations cleanly for bulletproof local-first apps.'],
        howItWorks: 'Combines single-writer fairness with concurrent WAL reads and safe atomic disk recovery.',
        syntax: '-- Init: WAL + NORMAL + busy_timeout=5000 + foreign_keys=ON | Writes: BEGIN IMMEDIATE ... COMMIT',
        keyRules: ['Verify all 4 core PRAGMAs (`WAL`, `NORMAL`, `busy_timeout`, `foreign_keys`) on every startup', 'Always use `BEGIN IMMEDIATE` before read-then-write mutations', 'Never copy live WAL `.db` files with plain `cp`'],
        commonMistakes: ['Overlooking `BEGIN DEFERRED` upgrade deadlocks', 'Forgetting `foreign_keys = ON` per connection'],
        terminology: [
          { term: 'Upgrade Deadlock', definition: 'Failure when two `BEGIN DEFERRED` transactions read shared snapshots and then attempt write upgrades simultaneously.' },
          { term: 'Checkpoint Starvation', definition: 'Unbounded `-wal` file growth caused by never-closing long-running read snapshots.' }
        ],
        code: `CREATE TABLE health_audit (id INT, check_name TEXT, passed INT);\nINSERT INTO health_audit VALUES (1, 'WAL+busy_timeout', 1), (2, 'BEGIN_IMMEDIATE', 1), (3, 'VACUUM_INTO', 1);\nSELECT * FROM health_audit WHERE passed = 1;`,
        expectedOutput: 'CREATE TABLE health_audit (id, check_name, passed)\nINSERT INTO health_audit: 3 row(s) added.\nSELECT returned 3 row(s).',
        lineByLine: [
          { line: 'INSERT INTO health_audit VALUES ...', explanation: 'Verifies all production SQLite reliability gates are satisfied.' }
        ],
        exercise: {
          title: 'Production Readiness Gate Query',
          question: 'Create `audit` (`id INT`, `rule TEXT`, `critical INT`), insert `(1, \'foreign_keys=ON\', 1)`, `(2, \'BEGIN IMMEDIATE\', 1)`, `(3, \'optional_comment\', 0)`, and query `critical = 1` rules.',
          requirements: ['Filter critical production SQLite rules cleanly'],
          starterCode: `-- Create audit, insert 3 rules, select critical = 1\n`,
          hint: 'Filter using `WHERE critical = 1;` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE audit (id, rule, critical)\nINSERT INTO audit: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE audit (id INT, rule TEXT, critical INT);\nINSERT INTO audit VALUES (1, 'foreign_keys=ON', 1), (2, 'BEGIN IMMEDIATE', 1), (3, 'optional_comment', 0);\nSELECT id, rule FROM audit WHERE critical = 1;`,
          solutionExplanation: 'Captures critical SQLite connection and transaction invariants.'
        },
        mcqs: [
          { q: 'Two PRAGMAs that do NOT persist in the `.db` file header and MUST execute on EVERY new SQLite connection?', opts: ['`journal_mode` & `page_size`', '**`PRAGMA foreign_keys = ON;` AND `PRAGMA busy_timeout = 5000;`**', '`user_version` & `auto_vacuum`', '`encoding` & `application_id`'], ans: 1, exp: 'Put both right inside your `openDatabase()` factory function!' },
          { q: 'Why does `INTEGER PRIMARY KEY` outperform `TEXT PRIMARY KEY` (e.g., random UUIDv4) in standard rowid tables?', opts: ['Random UUID strings miss `rowid` aliasing (requiring 2 B-Trees!), fragment B-Tree pages heavily, and triple index size!', '`TEXT` forbids `WHERE`', 'UUIDs break WAL', 'Always throws errors'], ans: 0, exp: 'Or use UUIDv7 + `WITHOUT ROWID` cleanly when global client IDs are needed!' },
          { q: 'Why did `INSERT OR REPLACE` wipe out related child `comments` rows in an offline app?', opts: ['Bug in FTS5', '`REPLACE` resolves unique conflicts by **deleting** the existing parent row (firing `ON DELETE CASCADE`!) before re-inserting!', 'Ran out of RAM', 'Disabled foreign keys'], ans: 1, exp: 'Use `ON CONFLICT(id) DO UPDATE SET ...` cleanly.' },
          { q: 'What causes a `-wal` file to grow past 1 GB and never shrink in production?', opts: ['Too many indexes', 'A leaked unclosed read transaction / forgotten cursor pinning an old WAL snapshot (`checkpoint starvation`)!', 'Using `STRICT`', 'Too many comments'], ans: 1, exp: 'Always finalize statements and keep read transactions brief.' },
          { q: 'Right tool to copy a live production SQLite database cleanly without tearing `-wal` changes?', opts: ['`cp app.db bak.db`', '**`VACUUM INTO \'bak.db\'`** or **SQLite Online Backup API**!', '`mv app.db-wal`', '`cat app.db`'], ans: 1, exp: 'Produces a single-file consistent snapshot automatically.' }
        ]
      },
      {
        id: 'sqlite-project-beginner',
        title: 'Project 1 (Beginner): Local Study Bookmarks & Progress Schema',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Beginner',
        estimatedMinutes: 20,
        subtopics: ['INTEGER PRIMARY KEY bookmark tracking', 'Repetition progress counters', 'Filtering completed topics cleanly', 'Inspecting local SQLite table state'],
        shortSummary: 'Build a compact offline-first SQLite study progress & bookmarks store tracking repetition counts and completed status locally.',
        whyImportant: 'Powers real mobile & CLI developer tools cleanly with zero backend setup.',
        realWorldUse: 'Offline lesson trackers, flashcard repetition apps, and local browser history.',
        explanation: ['Uses integer `done` (`0`/`1`) flags compatible with `STRICT` SQLite tables and cleanly tracks practice reps per lesson slug.'],
        howItWorks: 'Creates `progress`, seeds lesson reps, updates completion, and queries finished topics live.',
        syntax: 'SELECT * FROM progress WHERE done = 1 ORDER BY reps DESC;',
        keyRules: ['Keep local boolean flags cleanly as `0`/`1` integers for `STRICT` safety', 'Filter `done = 1` cleanly when computing mastery completion totals'],
        commonMistakes: ['Storing raw `"true"` / `"false"` text strings mixed with `0`/`1` integers', 'Forgetting primary keys on lesson slug lookups'],
        terminology: [
          { term: 'Mastery Rep Store', definition: 'Local SQLite progress tracker recording completed syntax reps (`1..3`) per topic.' },
          { term: 'Single-File Portability', definition: 'Ability to inspect, back up, or export local user progress directly via one `.db` file.' }
        ],
        code: `CREATE TABLE progress (lesson_id TEXT PRIMARY KEY, reps INT, done INT);\nINSERT INTO progress VALUES ('sqlite-wal', 3, 1), ('sqlite-fts5', 1, 0);\nSELECT * FROM progress WHERE done = 1;`,
        expectedOutput: 'CREATE TABLE progress (lesson_id, reps, done)\nINSERT INTO progress: 2 row(s) added.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'INSERT INTO progress VALUES ...;', explanation: 'Records repetition mastery locally.' },
          { line: 'WHERE done = 1;', explanation: 'Filters completed lessons cleanly.' }
        ],
        exercise: {
          title: 'Update & Query Mastery Reps',
          question: 'Create `local_reps` (`slug TEXT PRIMARY KEY`, `reps INT`, `done INT`), insert `(\'wal\', 2, 0)` and `(\'strict\', 3, 1)`, update `\'wal\'` to `reps = 3, done = 1`, and select all rows where `done = 1`.',
          requirements: ['Update repetition counter and completion flag cleanly'],
          starterCode: `-- Create local_reps, seed 2 rows, promote 'wal' to done=1, select done=1\n`,
          hint: 'Use `UPDATE local_reps SET reps = 3, done = 1 WHERE slug = \'wal\';` then `SELECT * FROM local_reps WHERE done = 1;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE local_reps (slug, reps, done)\nINSERT INTO local_reps: 2 row(s) added.\nUPDATE local_reps: 1 row(s) updated.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE local_reps (slug TEXT PRIMARY KEY, reps INT, done INT);\nINSERT INTO local_reps VALUES ('wal', 2, 0), ('strict', 3, 1);\nUPDATE local_reps SET reps = 3, done = 1 WHERE slug = 'wal';\nSELECT * FROM local_reps WHERE done = 1;`,
          solutionExplanation: 'Demonstrates clean in-place local progress transitions.'
        },
        mcqs: [
          { q: 'Why represent completion flags cleanly as `0` and `1` (`INT`) in SQLite schemas?', opts: ['Saves network bandwidth', 'Works seamlessly with SQLite’s dynamic classes AND `STRICT` tables (which forbid `BOOLEAN` keyword)!', 'Sorts `false` randomly', 'Required for FTS5'], ans: 1, exp: 'Zero ambiguity across drivers and `STRICT` validation.' },
          { q: 'Best lookup optimization if queries look up progress primarily by `lesson_id` string?', opts: ['Add `WITHOUT ROWID` on `CREATE TABLE progress (lesson_id TEXT PRIMARY KEY, ...) WITHOUT ROWID`!', 'Convert to `FLOAT`', 'Add 5 `TEXT` columns', 'Drop primary key'], ans: 0, exp: 'Avoids maintaining a second separate index alongside synthetic `rowid`!' },
          { q: 'How do you increment `reps` atomically when re-practicing a topic without stale writes?', opts: ['Read in JS then assign', '`UPDATE progress SET reps = reps + 1 WHERE lesson_id = ?;` inside `BEGIN IMMEDIATE`!', 'Use `INSERT OR REPLACE` blindly', 'Use `VACUUM`'], ans: 1, exp: 'In-DB arithmetic prevents concurrent tab races.' },
          { q: 'How do you verify a user can export their `progress` database safely while still studying?', opts: ['Pause OS', 'Trigger `VACUUM INTO` to a temporary export path!', 'Copy `app.db` blindly', 'Clear WAL first manually'], ans: 1, exp: 'Yields a compact single `.db` backup cleanly.' },
          { q: 'What PRAGMA keeps schema version tracking clean when later adding a `bookmarked_at INT` column to `progress`?', opts: ['`PRAGMA user_version`', '`PRAGMA foreign_keys`', '`PRAGMA busy_timeout`', '`PRAGMA page_size`'], ans: 0, exp: 'Track `v1 -> v2` smoothly with `user_version`!' }
        ]
      },
      {
        id: 'sqlite-project-capstone',
        title: 'Project 2 (Capstone): Offline-First Sync Queue, Dirty Records & Conflict Ledger',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Advanced',
        estimatedMinutes: 26,
        subtopics: ['Offline mutation outbox (`dirty_ops`)', 'Joined conflict resolution with local entities', 'Epoch monotonic sync watermarks', 'Live table state verification'],
        shortSummary: 'Build a complete offline-first local database engine combining normalized note entities, pending sync dirty queues, and batched upload confirmation cleanup.',
        whyImportant: 'Local-first mobile and desktop apps must survive airplane mode seamlessly—queueing local writes atomically and purging only acknowledged mutations.',
        realWorldUse: 'Linear/Notion offline engines, mobile field-inspection apps, and local-first React Native / Flutter storage.',
        explanation: ['Stores canonical `notes` alongside an ordered `sync_outbox` tracking `attempts` and `synced` flags.', 'Only after server acknowledgement (`synced = 1`) does cleanup purge completed queue items cleanly without risking lost offline edits.'],
        howItWorks: 'Initializes both local tables, applies an offline edit, joins pending outbox operations with target notes, marks a sync ACK, and verifies clean remaining queue state.',
        syntax: 'SELECT q.id, n.title, q.op FROM sync_outbox q JOIN local_items n ON n.id = q.item_id WHERE q.synced = 0;',
        keyRules: ['Keep local entities and outgoing `sync_outbox` mutations inside the SAME `BEGIN IMMEDIATE` commit so edits never miss queueing', 'Include epoch timestamps / monotonic sequence versions on queued ops for idempotent server replay', 'Delete outbox rows strictly AFTER HTTP 2xx acknowledgement'],
        commonMistakes: ['Writing to local `notes` cleanly while failing to enqueue `sync_outbox` atomically inside the same transaction', 'Clearing the entire `sync_outbox` before confirming which IDs the server acknowledged'],
        terminology: [
          { term: 'Transactional Outbox', definition: 'Saving both entity state and pending sync job in one atomic local SQLite transaction.' },
          { term: 'Sync Watermark', definition: 'Monotonic server epoch/sequence cursor tracking the latest confirmed server delta pulled.' }
        ],
        code: `CREATE TABLE local_items (id INT, title TEXT, version INT);\nCREATE TABLE sync_outbox (id INT, item_id INT, op TEXT, synced INT);\nINSERT INTO local_items VALUES (1, 'Offline Cache Note', 2), (2, 'Synced Guide', 1);\nINSERT INTO sync_outbox VALUES (10, 1, 'UPSERT', 0), (11, 2, 'UPSERT', 1);\nSELECT q.id, i.title, q.op, i.version FROM sync_outbox q JOIN local_items i ON i.id = q.item_id WHERE q.synced = 0 ORDER BY q.id ASC;`,
        expectedOutput: 'CREATE TABLE local_items (id, title, version)\nCREATE TABLE sync_outbox (id, item_id, op, synced)\nINSERT INTO local_items: 2 row(s) added.\nINSERT INTO sync_outbox: 2 row(s) added.\nSELECT returned 1 row(s).',
        lineByLine: [
          { line: 'CREATE TABLE local_items ...; CREATE TABLE sync_outbox ...;', explanation: 'Models atomic transactional outbox state locally.' },
          { line: 'WHERE q.synced = 0 ORDER BY q.id ASC;', explanation: 'Emits pending local edits cleanly in strict chronological FIFO order.' }
        ],
        exercise: {
          title: 'Outbox ACK Cleanup & Pending Query',
          question: 'Create `docs_local` (`id INT`, `name TEXT`) and `outbox` (`id INT`, `doc_id INT`, `synced INT`), seed `(1, \'Spec\')`, `(2, \'Notes\')` and `(10, 1, 0)`, `(11, 2, 0)`, mark `outbox.id = 10` as `synced = 1`, and select remaining unsynced rows joined with `docs_local` (`o.id, d.name`).',
          requirements: ['Mark acknowledged outbox record `synced = 1` and return only remaining `synced = 0` work'],
          starterCode: `-- Create docs_local & outbox, seed 2 docs & 2 ops, ack op 10 (synced=1), join remaining synced=0\n`,
          hint: 'Run `UPDATE outbox SET synced = 1 WHERE id = 10;` then `SELECT o.id, d.name FROM outbox o JOIN docs_local d ON d.id = o.doc_id WHERE o.synced = 0;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE docs_local (id, name)\nCREATE TABLE outbox (id, doc_id, synced)\nINSERT INTO docs_local: 2 row(s) added.\nINSERT INTO outbox: 2 row(s) added.\nUPDATE outbox: 1 row(s) updated.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE docs_local (id INT, name TEXT);\nCREATE TABLE outbox (id INT, doc_id INT, synced INT);\nINSERT INTO docs_local VALUES (1, 'Spec'), (2, 'Notes');\nINSERT INTO outbox VALUES (10, 1, 0), (11, 2, 0);\nUPDATE outbox SET synced = 1 WHERE id = 10;\nSELECT o.id, d.name FROM outbox o JOIN docs_local d ON d.id = o.doc_id WHERE o.synced = 0;`,
          solutionExplanation: 'Demonstrates clean local-first transactional outbox acknowledgement and pending replay ordering.'
        },
        mcqs: [
          { q: 'Why MUST updating `local_items` and inserting into `sync_outbox` share the SAME `BEGIN IMMEDIATE ... COMMIT` transaction?', opts: ['Smaller `.wal`', 'Eliminates crash windows where a note saves locally without queueing for cloud sync (or vice versa)!', 'Enables FTS5', 'Runs faster CSS'], ans: 1, exp: 'Transactional outbox guarantees eventual consistency cleanly.' },
          { q: 'Why preserve FIFO ordering (`ORDER BY outbox.id ASC`) when replaying queued offline writes?', opts: ['Prettier logs', 'Ensures `CREATE -> UPDATE -> DELETE` replays in causal order rather than deleting before creating!', 'Avoids `PRIMARY KEY`', 'Required by WAL'], ans: 1, exp: 'Out-of-order replay creates phantom ghost items on the server.' },
          { q: 'Safe timing to delete or set `synced = 1` on local `sync_outbox` records?', opts: ['Immediately on user button tap', 'Strictly **AFTER receiving explicit 2xx server ACK** for those specific outbox IDs!', 'Every 1 second blindly', 'On app close'], ans: 1, exp: 'Survives airplane mode and flaky cellular drops.' },
          { q: 'Why attach an idempotency key (`op_uuid`) onto each `sync_outbox` row sent to a server REST API?', opts: ['Compresses JSON', 'Allows safe retries when the server saved the write but the cellular response dropped before reaching the phone!', 'Skips Auth tokens', 'Replaces indexes'], ans: 1, exp: 'Prevents duplicate notes/charges across retries.' },
          { q: 'Which SQLite PRAGMA combination ensures concurrent background UI reads stay non-blocking while the sync worker writes ACKs?', opts: ['`journal_mode = WAL` + `busy_timeout = 5000` + `BEGIN IMMEDIATE` on sync writes!', '`synchronous = OFF`', '`foreign_keys = OFF`', '`temp_store = FILE`'], ans: 0, exp: 'Complete textbook SQLite concurrency stack.' }
        ]
      }
    ]
  }
]);

const projects: ProjectItem[] = [
  {
    id: 'sqlite-proj-1',
    title: 'SQLite Local Bookmarks & Progress Schema',
    difficulty: 'Beginner',
    overview: 'Build an offline-first embedded bookmarks and practice repetition ledger using `INTEGER`/`STRICT`-compatible SQLite flags.',
    objectives: ['Track topic repetition counts safely', 'Query completed milestones cleanly'],
    requiredConcepts: ['STRICT-Ready Types', 'PRIMARY KEY', 'UPDATE', 'SELECT'],
    steps: ['Create `progress` table', 'Insert initial topic progress records', 'Query completed lessons (`done = 1`)'],
    sourceCode: `CREATE TABLE progress (lesson_id TEXT PRIMARY KEY, reps INT, done INT);\nINSERT INTO progress VALUES ('sqlite-wal', 3, 1), ('sqlite-fts5', 1, 0);\nSELECT * FROM progress WHERE done = 1;`,
    expectedResult: 'CREATE TABLE progress (lesson_id, reps, done)\nINSERT INTO progress: 2 row(s) added.\nSELECT returned 1 row(s).',
    explanation: 'Powers embedded offline mobile and desktop progress tracking with zero server dependencies.',
    extensions: ['Add `WITHOUT ROWID` for composite lookups', 'Attach FTS5 title search'],
    languageLabel: 'SQL'
  },
  {
    id: 'sqlite-proj-fts-notes',
    title: 'Offline Documentation Tag & Flashcard Engine',
    difficulty: 'Intermediate',
    overview: 'Normalize flashcard decks and child cards with grouped local aggregates ready for instant FTS5 lookup.',
    objectives: ['Join local `decks` and `cards` cleanly', 'Group and rank active study decks'],
    requiredConcepts: ['Normalized SQLite Relations', 'INNER JOIN', 'GROUP BY', 'COUNT'],
    steps: ['Create `decks` and `cards` tables', 'Seed decks and study cards', 'Rank decks by card count descending'],
    sourceCode: `CREATE TABLE decks (id INT, title TEXT);\nCREATE TABLE cards (id INT, deck_id INT, front TEXT);\nINSERT INTO decks VALUES (1, 'SQLite Core'), (2, 'Algorithms');\nINSERT INTO cards VALUES (10, 1, 'WAL?'), (11, 1, 'STRICT?'), (12, 2, 'BFS?');\nSELECT d.title, COUNT(c.id) AS card_count FROM decks d JOIN cards c ON c.deck_id = d.id GROUP BY d.title ORDER BY card_count DESC;`,
    expectedResult: 'CREATE TABLE decks (id, title)\nCREATE TABLE cards (id, deck_id, front)\nINSERT INTO decks: 2 row(s) added.\nINSERT INTO cards: 3 row(s) added.\nSELECT returned 2 row(s).',
    explanation: 'Models local embedded reference stores without network latency.',
    extensions: ['Create an FTS5 virtual table synced via triggers', 'Enable `PRAGMA foreign_keys = ON`'],
    languageLabel: 'SQL'
  },
  {
    id: 'sqlite-proj-offline-sync',
    title: 'Local-First Sync Outbox & Conflict Queue',
    difficulty: 'Advanced',
    overview: 'Implement an atomic local transactional outbox queueing offline edits and filtering pending unsynced items after ACKs.',
    objectives: ['Persist offline edits and outbox work items cleanly', 'Filter pending FIFO queue items after server acknowledgement'],
    requiredConcepts: ['Transactional Outbox', 'BEGIN IMMEDIATE Pattern', 'INNER JOIN', 'Pending Queue Index'],
    steps: ['Create `docs_local` and `outbox`', 'Acknowledge completed item `10`', 'Select remaining `synced = 0` jobs joined with documents'],
    sourceCode: `CREATE TABLE docs_local (id INT, name TEXT);\nCREATE TABLE outbox (id INT, doc_id INT, synced INT);\nINSERT INTO docs_local VALUES (1, 'Spec'), (2, 'Notes');\nINSERT INTO outbox VALUES (10, 1, 0), (11, 2, 0);\nUPDATE outbox SET synced = 1 WHERE id = 10;\nSELECT o.id, d.name FROM outbox o JOIN docs_local d ON d.id = o.doc_id WHERE o.synced = 0;`,
    expectedResult: 'CREATE TABLE docs_local (id, name)\nCREATE TABLE outbox (id, doc_id, synced)\nINSERT INTO docs_local: 2 row(s) added.\nINSERT INTO outbox: 2 row(s) added.\nUPDATE outbox: 1 row(s) updated.\nSELECT returned 1 row(s).',
    explanation: 'Protects offline user edits reliably across flaky connectivity.',
    extensions: ['Attach monotonic `op_uuid` idempotency tokens', 'Back up database state cleanly via `VACUUM INTO`'],
    languageLabel: 'SQL'
  }
];

export const batch5SqliteCourse = {
  modules,
  projects
};
