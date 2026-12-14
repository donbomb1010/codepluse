import type { ProjectItem } from '../../../types/curriculum';
import { buildRichCourseModules } from '../richTopicBuilder';

const modules = buildRichCourseModules('SQL', 'sql', [
  {
    id: 'dbms-m1-models-algebra',
    title: 'Module 1: DBMS Architecture, Relational Model & Keys',
    description: 'Master Three-Schema DBMS architecture, ER modeling, Relational Algebra operators, and Super/Candidate/Primary/Foreign Keys.',
    topics: [
      {
        id: 'dbms-three-schema-arch',
        title: 'DBMS Architecture, Data Independence & Relational Model',
        chapterTitle: 'Chapter 1: Relational Foundations & ER Design',
        difficulty: 'Beginner',
        estimatedMinutes: 14,
        subtopics: ['ANSI/SPARC 3-Schema Architecture', 'Physical vs Logical Data Independence', 'Relation, Tuple & Domain definitions', 'Set vs Bag multiset semantics'],
        shortSummary: 'Understand how DBMS separates External Views, Logical Conceptual Schemas, and Physical Storage to achieve true Data Independence.',
        whyImportant: 'Adding a B+Tree index or reorganizing SSD pages changes Physical Storage without rewriting a single line of application SQL!',
        realWorldUse: 'Enterprise database migrations, backward-compatible API views, and PostgreSQL/MySQL storage upgrades.',
        explanation: [
          'The **ANSI/SPARC 3-Schema Architecture** splits databases into **External Level** (user-facing Views), **Conceptual Level** (tables, types, constraints), and **Internal/Physical Level** (pages, B+Trees, heap compression).',
          'True Relational Algebra models sets (no duplicate tuples), whereas real SQL tables allow **multisets (bags)** unless bounded by a **`PRIMARY KEY`** or `UNIQUE` constraint.'
        ],
        howItWorks: 'Logical Data Independence insulates External Views when columns normalize; Physical Data Independence insulates SQL queries when indexes or tablespaces relocate.',
        syntax: 'CREATE TABLE accounts (id INT PRIMARY KEY, holder TEXT);',
        keyRules: ['Separate Logical Schema changes from Physical Index/Storage tuning', 'Always enforce a `PRIMARY KEY` to restore mathematical relation uniqueness', 'Remember SQL tables are multisets unless `DISTINCT` or `UNIQUE` is applied'],
        commonMistakes: ['Embedding physical byte-offset paths directly inside application queries (breaking Physical Data Independence)', 'Skipping Primary Keys and permitting duplicate logical entities'],
        terminology: [
          { term: 'Physical Data Independence', definition: 'Ability to alter indexes, page layouts, or SSD storage without changing SQL queries or schema.' },
          { term: 'Tuple & Attribute', definition: 'Mathematical relational terms for a table row (`tuple`) and column (`attribute`).' }
        ],
        code: `CREATE TABLE schemas_demo (id INT PRIMARY KEY, layer TEXT);\nINSERT INTO schemas_demo VALUES (1, 'External View'), (2, 'Logical Table'), (3, 'Physical B+Tree');\nSELECT id, layer FROM schemas_demo ORDER BY id ASC;`,
        expectedOutput: `CREATE TABLE schemas_demo (id, layer)\nINSERT INTO schemas_demo: 3 row(s) added.\nSELECT returned 3 row(s).`,
        lineByLine: [{ line: 'CREATE TABLE schemas_demo (id INT PRIMARY KEY, layer TEXT);', explanation: 'Defines Logical schema level cleanly decoupled from physical B+Tree layout.' }],
        exercise: {
          title: 'Provision Logical Entity Relation',
          question: 'Create `courses_meta` (`id INT PRIMARY KEY`, `code TEXT`), insert `(1, \'CS101\'), (2, \'CS202\')`, and select all ordered by `id ASC`.',
          requirements: ['Define Primary Key enforcing strict tuple uniqueness'],
          starterCode: `-- Create courses_meta, insert 2 rows, select ASC\n`,
          hint: 'Use `CREATE TABLE courses_meta (id INT PRIMARY KEY, code TEXT); ...`.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE courses_meta (id, code)\nINSERT INTO courses_meta: 2 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE courses_meta (id INT PRIMARY KEY, code TEXT);\nINSERT INTO courses_meta VALUES (1, 'CS101'), (2, 'CS202');\nSELECT id, code FROM courses_meta ORDER BY id ASC;`,
          solutionExplanation: 'Creates clean relational schema separated from storage engine layout.'
        },
        mcqs: [
          { q: 'Which DBMS independence lets DBAs add a covering B+Tree index or partition a table without breaking existing app queries?', opts: ['View Independence', '**Physical Data Independence**', 'Referential Independence', 'ACID Isolation'], ans: 1, exp: 'Physical storage tuning stays invisible to logical SQL!' },
          { q: 'Exact difference between strict mathematical Relational Theory and real SQL tables?', opts: ['SQL forbids strings', 'Relational relations are **Sets** (no duplicates); SQL tables default to **Bags/Multisets** unless constrained by `PRIMARY KEY`/`UNIQUE`!', 'SQL lacks joins', 'Relations require NULLs'], ans: 1, exp: 'That is why SQL `UNION ALL` preserves bags while `UNION` restores sets.' },
          { q: 'Which ANSI/SPARC schema tier exposes redacted non-PII `VIEW`s tailored to specific client teams?', opts: ['Internal/Physical', 'Conceptual', '**External Level**', 'WAL Log'], ans: 2, exp: 'External views expose tailored logical subsets securely.' },
          { q: 'Logical Data Independence protects external client code via what mechanism when splitting one wide table into two normalized tables?', opts: ['Rewriting all UIs', '**A backward-compatible joined `VIEW`** at the External layer!', 'Dropping constraints', 'Rebuilding indexes'], ans: 1, exp: 'Views insulate clients from conceptual splits cleanly.' },
          { q: 'Relational model word for the number of columns (`attributes`) in a table vs number of rows (`tuples`)?', opts: ['Depth & Width', '**Degree (arity) = columns; Cardinality = rows**', 'Height & Fanout', 'Rank & Order'], ans: 1, exp: 'Classic DBMS exam/interview vocabulary.' }
        ]
      },
      {
        id: 'dbms-keys-er',
        title: 'ER Modeling & Keys: Super, Candidate, Primary & Foreign Keys',
        chapterTitle: 'Chapter 1: Relational Foundations & ER Design',
        difficulty: 'Beginner',
        estimatedMinutes: 16,
        subtopics: ['Superkey vs Minimal Candidate Key', 'Primary vs Alternate vs Surrogate Key', 'Weak Entities & Identifying Relationships', '1:1, 1:N, M:N Junction Mapping'],
        shortSummary: 'Translate ER diagrams into relational schemas accurately while distinguishing Superkeys, minimal Candidate Keys, Foreign Keys, and M:N junction tables.',
        whyImportant: 'Confusing minimal Candidate Keys with redundant Superkeys or failing to build an M:N bridge table produces un-indexable redundant schemas.',
        realWorldUse: 'Enrollment `students <-> courses` junction schemas, Weak Entity `invoice_items`, and foreign key cascades.',
        explanation: [
          'A **Superkey** uniquely identifies every row (even `{id, email, name}`!). Removing ANY redundant column without losing uniqueness leaves a minimal **Candidate Key** (`{id}`, `{email}`). One Candidate Key becomes the **Primary Key**; remaining ones become **Alternate Keys (`UNIQUE`)**.',
          'Map **M:N relationships** strictly via a dedicated **Associative/Junction Table** carrying `(left_id, right_id)` Foreign Keys — never comma-separated strings!'
        ],
        howItWorks: 'A **Weak Entity** (e.g. `line_items` inside `orders`) lacks its own standalone identity, inheriting `(order_id, line_no)` as a composite Primary Key with `ON DELETE CASCADE`.',
        syntax: 'CREATE TABLE enrollments (student_id INT, course_id INT, PRIMARY KEY (student_id, course_id));',
        keyRules: ['Verify minimality before naming a **Candidate Key** (removing any attribute must break uniqueness!)', 'Map M:N relationships using a bridge table with Composite Key or Surrogate PK + `UNIQUE(a, b)`', 'Pick Foreign Key `RESTRICT`, `CASCADE`, or `SET NULL` intentionally per entity lifecycle'],
        commonMistakes: ['Storing M:N tags inside `"tag1,tag2"` CSV text columns (breaks 1NF & foreign keys!)', 'Assuming every Foreign Key column must be `NOT NULL` (optional `manager_id` permits `NULL`)'],
        terminology: [
          { term: 'Candidate Key', definition: 'Minimal Superkey containing zero unnecessary attributes.' },
          { term: 'Weak Entity', definition: 'Dependent entity identified partly via a parent owner’s key (`ON DELETE CASCADE`).' }
        ],
        code: `CREATE TABLE students (id INT PRIMARY KEY, email TEXT UNIQUE);\nCREATE TABLE enroll (student_id INT, track_id INT);\nINSERT INTO students VALUES (1, 'a@cp.dev'), (2, 'b@cp.dev');\nINSERT INTO enroll VALUES (1, 10), (1, 20), (2, 10);\nSELECT s.email, e.track_id FROM students s INNER JOIN enroll e ON e.student_id = s.id ORDER BY e.track_id ASC;`,
        expectedOutput: `CREATE TABLE students (id, email)\nCREATE TABLE enroll (student_id, track_id)\nINSERT INTO students: 2 row(s) added.\nINSERT INTO enroll: 3 row(s) added.\nSELECT returned 3 row(s).`,
        lineByLine: [{ line: 'INSERT INTO enroll VALUES (1, 10), (1, 20), (2, 10);', explanation: 'Models an M:N enrollment bridge cleanly without repeating student email or storing comma lists!' }],
        exercise: {
          title: 'Model M:N Course Authors Bridge',
          question: 'Create `authors` (`author_id INT`, `name TEXT`) and `course_authors` (`course_id INT`, `author_id INT`), seed 2 authors (`1: Ada`, `2: Dev`) and 2 bridge links `(100, 1), (100, 2)`, and join to list authors on course `100`.',
          requirements: ['Join `authors` and `course_authors` where `course_id = 100`'],
          starterCode: `-- Create authors & course_authors, seed 2 rows each, join for course_id = 100\n`,
          hint: 'End with `SELECT a.name FROM authors a INNER JOIN course_authors ca ON a.author_id = ca.author_id WHERE ca.course_id = 100 ORDER BY a.author_id ASC;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE authors (author_id, name)\nCREATE TABLE course_authors (course_id, author_id)\nINSERT INTO authors: 2 row(s) added.\nINSERT INTO course_authors: 2 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE authors (author_id INT, name TEXT);\nCREATE TABLE course_authors (course_id INT, author_id INT);\nINSERT INTO authors VALUES (1, 'Ada'), (2, 'Dev');\nINSERT INTO course_authors VALUES (100, 1), (100, 2);\nSELECT a.name FROM authors a INNER JOIN course_authors ca ON a.author_id = ca.author_id WHERE ca.course_id = 100 ORDER BY a.author_id ASC;`,
          solutionExplanation: 'Represents M:N entity associations cleanly in 3NF without duplicate data.'
        },
        mcqs: [
          { q: 'Exact property separating a **Candidate Key** from a general **Superkey**?', opts: ['Integer only', '**Minimality** (no proper subset of a Candidate Key uniquely identifies rows!)', 'Never indexed', 'Allows `NULL`s'], ans: 1, exp: '`{id, email}` is a Superkey when `{id}` alone already guarantees uniqueness!' },
          { q: 'How many **Primary Keys** vs **Candidate Keys** can a single relational table have?', opts: ['Multiple PKs', '**1 Primary Key**, **>= 1 Candidate Keys** (extra candidates become `UNIQUE` Alternate Keys!)', 'Max 2 Candidates', '0 Candidates'], ans: 1, exp: 'Every table should designate one Candidate Key as PK.' },
          { q: 'How does ER-to-Relational translation map an **M:N (Many-to-Many)** relationship (`Students <-> Courses`)?', opts: ['Comma CSV inside `Students`', '**Dedicated Junction/Bridge table** holding Foreign Keys referencing BOTH sides!', 'Duplicate rows 10x', 'Add 5 `course_1..course_5` columns'], ans: 1, exp: 'Bridge tables keep referential integrity and unbounded cardinality clean.' },
          { q: 'What ER concept describes `order_items` identified by `(order_id, line_number)` that cannot exist once its parent `order` deletes?', opts: ['Superkey', '**Weak Entity** (paired with identifying `ON DELETE CASCADE`)', 'Derived attribute', 'View'], ans: 1, exp: 'Weak entities depend existentially on an owner strong entity.' },
          { q: 'Which Foreign Key delete rule blocks deleting a `customer` who still has financial `invoices`?', opts: ['`CASCADE`', '**`RESTRICT` / `NO ACTION`**', '`SET NULL`', '`DROP`'], ans: 1, exp: 'Never auto-`CASCADE` deletes on accounting ledgers!' }
        ]
      },
      {
        id: 'dbms-relational-algebra',
        title: 'Relational Algebra & Query Equivalence Transformations',
        chapterTitle: 'Chapter 1: Relational Foundations & ER Design',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['Selection sigma & Projection pi', 'Cartesian Product x vs Equi-Join', 'Set ops & Relational Division', 'Predicate Pushdown equivalence'],
        shortSummary: 'Connect SQL clauses back to formal **Relational Algebra** (`sigma`, `pi`, `bowtie`) and understand why pushing `sigma` selections down cuts join work 100x.',
        whyImportant: 'Database query optimizers rewrite your SQL into equivalent Relational Algebra trees — understanding **Predicate Pushdown** explains why plans speed up!',
        realWorldUse: 'PostgreSQL / Spark / DuckDB query optimizers, Parquet predicate pushdown, and "find users who completed EVERY course" division.',
        explanation: [
          'Core operators: **Selection (`sigma_p(R)`)** = SQL `WHERE`; **Projection (`pi_cols(R)`)** = SQL `SELECT cols` (deduped); **Natural/Theta Join (`R bowtie S`)** = SQL `JOIN ON`.',
          '**Predicate Pushdown Equivalence**: `sigma_{u.plan="Pro"}(Users bowtie Orders)` equals `(sigma_{u.plan="Pro"}(Users)) bowtie Orders` — filtering `Users` FIRST shrinks intermediate join memory by orders of magnitude!'
        ],
        howItWorks: 'Relational Division (`R / S`: find students enrolled in ALL required courses) maps in SQL cleanly to double-negated `NOT EXISTS` ("no required course lacks an enrollment by student s").',
        syntax: '-- Algebraic Pushdown: filter sigma(R) BEFORE joining S!',
        keyRules: ['Push `WHERE` selections down as close to leaf table scans as possible', 'Apply early column projections (`pi`) so wide blobs never ride into sort/join buffers', 'Beware `OUTER JOIN` asymmetries where pushing a right-table filter converts `LEFT JOIN` unintentionally into `INNER JOIN`!'],
        commonMistakes: ['Putting `RIGHT_TBL.col = 5` in outer `WHERE` instead of `ON` during `LEFT JOIN` (invalid algebraic pushdown past NULL-preserving join!)', 'Computing full Cartesian cross products before filtering join keys'],
        terminology: [
          { term: 'Predicate Pushdown', definition: 'Algebraic rewrite moving `sigma` filters below joins/unions to discard rows early.' },
          { term: 'Relational Division', definition: 'Query locating entities in `A` paired with EVERY member of set `B`.' }
        ],
        code: `SELECT u.name, o.total\nFROM users u\nINNER JOIN orders o ON o.user_id = u.id\nWHERE u.plan = 'Pro'\nORDER BY o.total DESC;`,
        expectedOutput: `SELECT returned 2 row(s).`,
        lineByLine: [{ line: 'WHERE u.plan = \'Pro\'', explanation: 'Optimizer pushes `sigma_{plan="Pro"}(users)` directly onto `users` scan BEFORE joining `orders`!' }],
        exercise: {
          title: 'Early Projection & Filter Join Plan',
          question: 'Query `users u` joined with `orders o` keeping strictly `o.status = \'paid\'`, projecting `u.name, o.total`, ordered `o.total DESC`.',
          requirements: ['Project minimal attributes and filter paid status cleanly'],
          starterCode: `-- Select u.name, o.total for paid orders ordered descending\n`,
          hint: 'Filter `WHERE o.status = \'paid\' ORDER BY o.total DESC;`.',
          testCases: [{ input: '', expectedOutput: 'SELECT returned 3 row(s).' }],
          solutionCode: `SELECT u.name, o.total FROM users u INNER JOIN orders o ON o.user_id = u.id WHERE o.status = 'paid' ORDER BY o.total DESC;`,
          solutionExplanation: 'Filters `orders` early and projects only 2 attributes across the join.'
        },
        mcqs: [
          { q: 'SQL clause directly corresponding to Relational Algebra **Selection (`sigma`)** vs **Projection (`pi`)**?', opts: ['`SELECT` = `sigma`, `WHERE` = `pi`', '**`WHERE` = `sigma` (filters rows); `SELECT` = `pi` (chooses columns!)**', '`JOIN` = `sigma`', '`GROUP BY` = `pi`'], ans: 1, exp: 'Common naming confusion: Relational **Selection** picks *rows*, **Projection** picks *columns*!' },
          { q: 'Why does **Predicate Pushdown (`(sigma_p(R)) bowtie S`)** accelerate joins dramatically?', opts: ['Skips indexes', 'Drops non-matching rows BEFORE hashing/sorting/joining massive tables, slashing intermediate RAM & CPU!', 'Reverses `ORDER BY`', 'Turns inner join into cross join'], ans: 1, exp: 'Cornerstone of every relational & Parquet/Iceberg optimizer.' },
          { q: 'When is pushing `sigma_{S.status="ok"}(R LEFT JOIN S)` into `WHERE` vs keeping inside `S` algebraically **DIFFERENT**?', opts: ['Never', 'In `LEFT JOIN`, filtering `S.status="ok"` in `WHERE` kills NULL-padded unmatched left rows (`INNER JOIN`!), whereas `ON` keeps unmatched `R` rows!', 'Always identical', 'Only in SQLite'], ans: 1, exp: 'Optimizer cannot push outer `WHERE` filters on the null-supplying side into `ON` unless null-rejecting!' },
          { q: 'Which SQL pattern implements Relational Algebra **Division (`A / B` — students who completed EVERY mandatory module)**?', opts: ['`INNER JOIN`', '**Double `NOT EXISTS`** ("no mandatory module exists that student `s` has NOT completed") or `GROUP BY HAVING COUNT(DISTINCT mod) = total`!', '`CROSS JOIN`', '`UNION`'], ans: 1, exp: '`COUNT(DISTINCT)` or double `NOT EXISTS` expresses universal quantification cleanly.' },
          { q: 'Formal Relational Algebra definition of an **Equi-Join / Natural Join (`R bowtie S`)**?', opts: ['`sigma_c(R) x S`', '**Selection `sigma_c` applied over Cartesian Product `R x S`** (executed in `O(N+M)` via Hash Join rather than naive `N*M`!)', '`R UNION S`', '`R EXCEPT S`'], ans: 1, exp: 'Logical definition uses `R x S`; physical engines never materialize full `N*M`!' }
        ]
      },
      {
        id: 'dbms-functional-deps',
        title: 'Functional Dependencies, Attribute Closure & Lossless Joins',
        chapterTitle: 'Chapter 1: Relational Foundations & ER Design',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['X -> Y Functional Dependency semantics', 'Armstrong Axioms & Closure X+', 'Canonical Minimal Cover', 'Lossless-Join vs Dependency Preservation'],
        shortSummary: 'Compute Attribute Closures (`X+`) systematically to discover ALL Candidate Keys and guarantee decompositions never create spurious phantom rows.',
        whyImportant: 'Decomposing a table blindly without checking **Lossless-Join** produces bogus phantom combinations when tables join back together!',
        realWorldUse: 'Automated schema normalization verification and finding hidden redundant keys.',
        explanation: [
          '**`X -> Y`** means knowing `X` uniquely determines `Y` across ALL valid rows (`user_id -> email`). Compute **Attribute Closure `X+`** by repeatedly adding right-hand sides whenever all left-hand attributes are in `X+`; if `X+` covers ALL table attributes, `X` is a Superkey!',
          'Decomposition `(R1, R2)` of `R` is **Lossless** iff **`(R1 intersect R2) -> R1` OR `(R1 intersect R2) -> R2`** (their shared columns MUST form a Superkey of at least one half!).'
        ],
        howItWorks: 'Check Armstrong Axioms cleanly: Reflexivity (`AB -> A`), Augmentation (`A -> B => AC -> BC`), Transitivity (`A -> B, B -> C => A -> C`).',
        syntax: '// Lossless Decomposition R -> (R1, R2): common attributes (R1 n R2)+ contains R1 or R2!',
        keyRules: ['Compute `X+` algorithmically rather than guessing Candidate Keys by intuition', 'NEVER ship a schema decomposition that violates **Lossless Join** (`creates fake phantom rows on JOIN`!)', 'Note 3NF always guarantees BOTH Lossless Join AND Dependency Preservation; BCNF can occasionally sacrifice Dependency Preservation'],
        commonMistakes: ['Joining two tables across a non-key shared attribute (e.g. `city`) and inventing fake cross-matched rows (`Lossy Join`!)', 'Confusing an FD `X -> Y` (semantic invariant across all future data) with looking at 3 sample rows only'],
        terminology: [
          { term: 'Attribute Closure (X+)', definition: 'Maximal set of attributes functionally determined by `X` under given FD rules.' },
          { term: 'Lossy Join Decomposition', definition: 'Bad table split where joining pieces back returns MORE spurious tuples than original table!' }
        ],
        code: `CREATE TABLE emp_dept (emp_id INT PRIMARY KEY, dept_id INT, dept_name TEXT);\nINSERT INTO emp_dept VALUES (1, 10, 'Eng'), (2, 10, 'Eng'), (3, 20, 'Data');\nSELECT dept_id, dept_name, COUNT(emp_id) AS staff FROM emp_dept GROUP BY dept_id ORDER BY dept_id ASC;`,
        expectedOutput: `CREATE TABLE emp_dept (emp_id, dept_id, dept_name)\nINSERT INTO emp_dept: 3 row(s) added.\nSELECT returned 2 row(s).`,
        lineByLine: [{ line: 'SELECT dept_id, dept_name, COUNT(emp_id) AS staff FROM emp_dept GROUP BY dept_id ORDER BY dept_id ASC;', explanation: 'Notice transitive dependency `emp_id -> dept_id -> dept_name` repeats `"Eng"` per row until extracted into a separate `departments` table!' }],
        exercise: {
          title: 'Normalize Functional Dependency Into Pure Determinant Lookup',
          question: 'Create `depts_3nf` (`dept_id INT PRIMARY KEY`, `dept_name TEXT`), insert `(10, \'Eng\'), (20, \'Data\')` eliminating transitive repetition, and select `dept_id, dept_name` ordered `ASC`.',
          requirements: ['Extract transitive determinant `dept_id -> dept_name` cleanly into its own table'],
          starterCode: `-- Create depts_3nf, insert 2 unique departments, select ASC\n`,
          hint: 'End with `SELECT dept_id, dept_name FROM depts_3nf ORDER BY dept_id ASC;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE depts_3nf (dept_id, dept_name)\nINSERT INTO depts_3nf: 2 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE depts_3nf (dept_id INT PRIMARY KEY, dept_name TEXT);\nINSERT INTO depts_3nf VALUES (10, 'Eng'), (20, 'Data');\nSELECT dept_id, dept_name FROM depts_3nf ORDER BY dept_id ASC;`,
          solutionExplanation: 'Every non-key attribute `dept_name` depends strictly on primary determinant `dept_id` (3NF/BCNF) with zero update anomalies!'
        },
        mcqs: [
          { q: 'Exact formal test proving splitting `R` into `(R1, R2)` guarantees a **Lossless Join** (zero phantom spurious tuples)?', opts: ['Equal column counts', 'Common attributes **`(R1 ∩ R2)` form a Superkey of `R1` OR of `R2`** (`(R1 ∩ R2)+` covers all of `R1` or `R2`)!', 'Alphabetical order', 'Both have `INT`'], ans: 1, exp: 'Joining across a non-unique common column multiplies unrelated left and right rows!' },
          { q: 'Given `R(A, B, C, D)` with FDs `{A -> B, B -> C, C -> A}`, how many **Candidate Keys** exist?', opts: ['1 (`AD`)', '**3** (`AD`, `BD`, and `CD` — since `A`, `B`, `C` cycle symmetrically and `D` never appears on RHS!)', '2', '4'], ans: 1, exp: 'Any attribute missing from ALL right-hand sides (`D`) MUST belong to every Candidate Key!' },
          { q: 'Which Armstrong Axiom derives `AC -> BC` directly from `A -> B`?', opts: ['Reflexivity', '**Augmentation**', 'Transitivity', 'Decomposition'], ans: 1, exp: 'Appending identical attribute(s) `C` to both sides keeps validity.' },
          { q: 'Tradeoff separating **BCNF** from **3NF**?', opts: ['BCNF allows NULLs', '3NF ALWAYS preserves BOTH Lossless Join AND Dependency Preservation; **BCNF** removes extra key-RHS anomalies but may sacrifice Dependency Preservation!', '3NF is slower', 'Identical'], ans: 1, exp: 'Famous canonical normalization result.' },
          { q: 'True statement about `X -> Y`: if two rows agree on `X`, what MUST hold?', opts: ['Both delete together', '**They MUST agree on `Y`** across every valid state of the table!', 'Sorted ascending', '`Y` is integer'], ans: 1, exp: 'Definition of a Functional Dependency invariant.' }
        ]
      }
    ]
  },
  {
    id: 'dbms-m2-normalization-storage',
    title: 'Module 2: Normalization (1NF–BCNF/4NF), Buffer Pool & Heap Files',
    description: 'Master 1NF/2NF/3NF/BCNF/4NF, update/delete anomalies, Slotted-Page layouts, and LRU-K / Clock Buffer Pool managers.',
    topics: [
      {
        id: 'dbms-normalization',
        title: 'Normalization: 1NF, 2NF, 3NF, BCNF & 4NF Anomalies',
        chapterTitle: 'Chapter 2: Normalization & Storage Internals',
        difficulty: 'Beginner',
        estimatedMinutes: 17,
        subtopics: ['Insertion, Update & Deletion anomalies', '1NF atomic vs 2NF partial vs 3NF transitive', 'BCNF strict LHS = Superkey', '4NF independent multi-valued attributes'],
        shortSummary: 'Eliminate Insertion, Update, and Deletion anomalies step-by-step across `1NF -> 2NF -> 3NF -> BCNF -> 4NF`.',
        whyImportant: 'Packing customer city inside every order row causes contradictory updates, wasted space, and accidental data deletion when cancelling the sole order.',
        realWorldUse: 'OLTP billing schemas, HR payroll entities, and preventing partial-update inconsistencies.',
        explanation: [
          'Quick checklist: **1NF** = atomic scalar cells (no CSV/arrays hiding relations); **2NF** = zero **partial dependencies** on only *part* of a composite PK; **3NF** = zero **transitive dependencies** (`PK -> A -> B` non-key to non-key); **BCNF** = EVERY non-trivial FD `X -> Y` has a **Superkey** on `X`!',
          '**4NF** stops independent **multi-valued facts** sharing one table (e.g. an employee’s independent `skills` AND `languages` multiplied into cross-product pairs — split into two separate tables!).'
        ],
        howItWorks: 'Mnemonic for 1NF-3NF: "Every non-key attribute depends on **the Key (1NF), the WHOLE Key (2NF), and NOTHING BUT the Key (3NF/BCNF)**, so help me Codd!"',
        syntax: '-- Split PK(order_id, sku) + warehouse_city -> separate sku -> warehouse_city (removes 2NF partial dep!)',
        keyRules: ['Normalize OLTP transactional tables to **3NF/BCNF** cleanly by default', 'Check composite keys specifically for 2NF partial dependencies', 'Separate independent 1:N attribute sets (`skills`, `certs`) cleanly into distinct tables (4NF!)'],
        commonMistakes: ['Thinking 2NF violations happen on single-column `id` Primary Keys (only composite keys can have *partial* key dependencies!)', 'Deleting a customer’s sole order inside an unnormalized table and accidentally losing the customer’s address too (Deletion Anomaly!)'],
        terminology: [
          { term: 'Transitive Dependency (3NF)', definition: 'Non-key column depending on another non-key column (`order_id -> customer_id -> customer_zip`).' },
          { term: 'Multi-Valued Anomaly (4NF)', definition: 'Combining two unrelated 1:N sets of one entity in a single table forcing spurious Cartesian cross-rows.' }
        ],
        code: `CREATE TABLE customers_3nf (id INT PRIMARY KEY, name TEXT, city TEXT);\nCREATE TABLE orders_3nf (id INT PRIMARY KEY, cust_id INT, total INT);\nINSERT INTO customers_3nf VALUES (1, 'Asha', 'BLR');\nINSERT INTO orders_3nf VALUES (10, 1, 250), (11, 1, 120);\nSELECT c.name, c.city, o.total FROM customers_3nf c INNER JOIN orders_3nf o ON o.cust_id = c.id;`,
        expectedOutput: `CREATE TABLE customers_3nf (id, name, city)\nCREATE TABLE orders_3nf (id, cust_id, total)\nINSERT INTO customers_3nf: 1 row(s) added.\nINSERT INTO orders_3nf: 2 row(s) added.\nSELECT returned 2 row(s).`,
        lineByLine: [{ line: 'CREATE TABLE customers_3nf ...; CREATE TABLE orders_3nf ...;', explanation: 'Moves `city` out of `orders` so updating Asha’s city edits ONE row cleanly with zero transitive anomaly!' }],
        exercise: {
          title: 'Normalize Order-Item Partial Dependency (2NF)',
          question: 'Separate `products_2nf` (`sku INT`, `name TEXT`) from `order_items_2nf` (`ord_id INT`, `sku INT`, `qty INT`), seed `(101, \'SSD\')` and `(1, 101, 2)`, and join them selecting `oi.ord_id, p.name, oi.qty`.',
          requirements: ['Eliminate `sku -> name` partial dependency from composite `(ord_id, sku)` cleanly'],
          starterCode: `-- Create products_2nf & order_items_2nf, seed 1 row each, inner join\n`,
          hint: 'Join on `p.sku = oi.sku`.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE products_2nf (sku, name)\nCREATE TABLE order_items_2nf (ord_id, sku, qty)\nINSERT INTO products_2nf: 1 row(s) added.\nINSERT INTO order_items_2nf: 1 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE products_2nf (sku INT, name TEXT);\nCREATE TABLE order_items_2nf (ord_id INT, sku INT, qty INT);\nINSERT INTO products_2nf VALUES (101, 'SSD');\nINSERT INTO order_items_2nf VALUES (1, 101, 2);\nSELECT oi.ord_id, p.name, oi.qty FROM order_items_2nf oi INNER JOIN products_2nf p ON p.sku = oi.sku;`,
          solutionExplanation: 'Moves `product.name` onto its full `sku` key resolving 2NF partial dependency!'
        },
        mcqs: [
          { q: 'Can a table with a **single-column Primary Key (`id`)** EVER fail **2NF** (while already in 1NF)?', opts: ['Yes always', '**No!** 2NF forbids dependencies on a *proper subset* of a composite key — a 1-column key has no smaller non-empty subset!', 'Only with `TEXT` PKs', 'Only with NULLs'], ans: 1, exp: 'Single-PK tables in 1NF are automatically in 2NF (check **3NF** for transitive deps next!).' },
          { q: 'In `(order_id PK, cust_id, cust_email)`, FD `order_id -> cust_id -> cust_email` violates which normal form?', opts: ['1NF', '2NF', '**3NF (Transitive Dependency between non-key attributes!)**', '4NF only'], ans: 2, exp: 'Separate `customers` (`cust_id -> cust_email`).' },
          { q: 'Classic **Deletion Anomaly** when course titles and student enrollments sit unnormalized in 1 flat table?', opts: ['Too slow', 'Deleting the ONLY student enrolled in `"Compilers"` deletes the last record containing `"Compilers"`’s room/credits too!', 'Primary key overflow', 'Duplicates `NULL`'], ans: 1, exp: 'Normalization separates independent entity lifecycles cleanly.' },
          { q: 'Condition defining **Boyce-Codd Normal Form (`BCNF`)** strictly stronger than 3NF?', opts: ['Allows arrays', 'For EVERY non-trivial FD `X -> Y`, **`X` MUST be a Superkey** (no exceptions even if `Y` is a prime attribute!)', 'Requires 4 tables', 'Forbids `JOIN`'], ans: 1, exp: '3NF allows `X -> Y` when `Y` belongs to a Candidate Key; BCNF forbids even that.' },
          { q: 'Employee `dev` knows `[Go, Rust]` AND speaks `[Hindi, English]`: storing all 4 combinations `(dev, Go, Hindi), (dev, Go, English)...` in ONE table violates which form?', opts: ['1NF', '2NF', '3NF', '**4NF (`Multi-Valued Dependency` anomaly!)**'], ans: 3, exp: 'Split `dev_langs` and `dev_spoken` into two clean independent tables.' }
        ]
      },
      {
        id: 'dbms-slotted-pages-buffer-pool',
        title: 'Physical Storage: Slotted Pages, Tuple IDs (TID) & Buffer Pool Clock',
        chapterTitle: 'Chapter 2: Normalization & Storage Internals',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Fixed 8KB/16KB Slotted-Page layout', 'Slot directory -> variable tuple stability', 'Buffer Pool frames & Pin Counts', 'Clock-Sweep vs LRU sequential scan pollution'],
        shortSummary: 'Explore how PostgreSQL/InnoDB pack variable-length rows inside **Slotted Pages** and prevent full-table scans from evicting hot index frames in **Buffer Pools**.',
        whyImportant: 'Explains why database indexes point to stable `(page_id, slot_idx)` pairs instead of brittle byte offsets AND why naive LRU caches thrash during backups!',
        realWorldUse: 'PostgreSQL `Shared Buffers` (`Clock-Sweep`), MySQL InnoDB `Buffer Pool` (young/old midpoint LRU!), and Heap File storage.',
        explanation: [
          'A **Slotted Page** grows an array of 2-byte **slot pointers (`line pointers`)** forward from the page header while appending actual variable-length row tuples backward from the end of the page! Compacting deleted holes moves tuple bytes inside the page WITHOUT breaking external index **`(page_id, slot_num)`** pointers!',
          'In the **Buffer Pool**, naive LRU breaks whenever a 10 GB analytics scan floods every hot OLTP index page out (**Sequential Flooding**!). **Clock-Sweep** (usage count bits) and InnoDB **Midpoint Insertion LRU** protect hot pages from transient sequential scans.'
        ],
        howItWorks: 'Before modifying a page in RAM, workers **Pin (`pin_count++`)** its frame so the Buffer Pool Manager cannot evict it mid-read/write, then mark `dirty = true` before unpinning.',
        syntax: '// Tuple Identifier TID = (PageID, SlotIndex) -> stable even across intra-page compaction!',
        keyRules: ['NEVER evict a Buffer Pool frame while `pin_count > 0`', 'Flush WAL log records BEFORE flushing a dirty Buffer Pool data page (**Write-Ahead Logging Rule**!)', 'Protect Buffer Pools from sequential scan flooding via **Clock-Sweep / Midpoint LRU**'],
        commonMistakes: ['Pointing B+Tree secondary leaves to volatile RAM/byte offsets instead of stable `(page_id, slot_id)` TIDs', 'Forgetting to unpin pages cleanly on exceptions (pin leak crashes Buffer Pool!)'],
        terminology: [
          { term: 'Slotted Page', definition: 'Disk block pairing a forward slot offset array with backward variable-length tuple data for stable internal compaction.' },
          { term: 'Sequential Flooding', definition: 'One massive `SELECT *` scan flushing ALL hot OLTP cache pages out of a naive LRU buffer pool.' }
        ],
        code: `CREATE TABLE buffer_frames (frame_id INT PRIMARY KEY, page_id INT, pins INT, dirty INT);\nINSERT INTO buffer_frames VALUES (0, 42, 2, 1), (1, 17, 0, 0), (2, 88, 0, 1);\nSELECT frame_id, page_id FROM buffer_frames WHERE pins = 0 ORDER BY frame_id ASC;`,
        expectedOutput: `CREATE TABLE buffer_frames (frame_id, page_id, pins, dirty)\nINSERT INTO buffer_frames: 3 row(s) added.\nSELECT returned 2 row(s).`,
        lineByLine: [{ line: 'SELECT frame_id, page_id FROM buffer_frames WHERE pins = 0', explanation: 'Eviction candidate search strictly skips `page 42` (`pins = 2`) currently pinned by active queries!' }],
        exercise: {
          title: 'Track Evictable Clean Frames',
          question: 'Create `pool_state` (`id INT`, `pinned INT`, `dirty INT`), insert `(1, 1, 1), (2, 0, 1), (3, 0, 0)`, and query zero-flush instant eviction targets (`pinned = 0 AND dirty = 0`).',
          requirements: ['Filter strictly unpinned clean frame `(3, 0, 0)`'],
          starterCode: `-- Create pool_state, seed 3 frames, select pinned = 0 AND dirty = 0\n`,
          hint: 'Use `WHERE pinned = 0 AND dirty = 0;`.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE pool_state (id, pinned, dirty)\nINSERT INTO pool_state: 3 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE pool_state (id INT, pinned INT, dirty INT);\nINSERT INTO pool_state VALUES (1, 1, 1), (2, 0, 1), (3, 0, 0);\nSELECT id FROM pool_state WHERE pinned = 0 AND dirty = 0;`,
          solutionExplanation: 'Clean unpinned frames evict in 0 disk writes compared to dirty frames requiring WAL + page flush!'
        },
        mcqs: [
          { q: 'Why do PostgreSQL heap files store **`(page_id, slot_num)`** (`ctid`) in indexes via a **Slotted Page** directory instead of raw byte offsets?', opts: ['Smaller ints', 'Rearranging/vacumming variable-width rows INSIDE a page only shifts slot offsets — external indexes stay completely intact!', 'Skips checksums', 'Enables SQLite WAL'], ans: 1, exp: 'Slotted indirection avoids rewriting 10 B+Tree indexes whenever a page compacts!' },
          { q: 'Bug called **Sequential Flooding** in a database Buffer Pool?', opts: ['Network drop', 'One cold backup / full table scan evicts 100% of hot OLTP working pages from a naive LRU pool!', 'WAL overflow', 'Deadlock'], ans: 1, exp: 'Solved via Clock-Sweep usage counters, LRU-K, or InnoDB midpoint LRU!' },
          { q: 'Strict Buffer Pool eviction rule regarding frame **`pin_count`**?', opts: ['Evict highest pins', 'Frames with **`pin_count > 0` CANNOT EVER be evicted** until all active readers/writers unpin cleanly!', 'Ignore pins on dirty pages', 'Pin only roots'], ans: 1, exp: 'Prevents ripping an in-memory block out from under an executing thread!' },
          { q: 'What MUST happen BEFORE a **dirty Buffer Pool page** is flushed back onto disk (`WAL` rule)?', opts: ['Truncate table', 'Its corresponding **WAL log records (up to pageLSN)** MUST already be flushed (`fsync`) to durable WAL disk!', 'Vacuum page', 'Lock table'], ans: 1, exp: 'Guarantees crash recovery can undo uncommitted dirty pages!' },
          { q: 'How does InnoDB **Midpoint Insertion LRU** stop 1 single table-scan read from polluting the hot `young` Buffer Pool head?', opts: ['Rejects scans', 'New pages insert ~3/8ths down in the **`old` sublist**, promoting to `young` ONLY if referenced AGAIN later (`innodb_old_blocks_time`)!', 'Pins forever', 'Disables LRU'], ans: 1, exp: 'Single-use scan blocks cycle harmlessly out of `old` without displacing hot working indexes!' }
        ]
      },
      {
        id: 'dbms-bplus-trees',
        title: 'B+Trees, Hash Indexes, Covering Indexes & Clustered Storage',
        chapterTitle: 'Chapter 2: Normalization & Storage Internals',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Clustered (InnoDB PK) vs Heap + Secondary TID (Postgres)', 'Double lookup penalty vs Covering Index', 'Static vs Extendible / Linear Hash Indexes', 'Composite Prefix order'],
        shortSummary: 'Contrast **Clustered B+Tree Tables** (`InnoDB`) against **Heap + Unclustered TIDs** (`PostgreSQL`) and see how **Covering Indexes** skip table heaps completely.',
        whyImportant: 'Explains why InnoDB secondary lookups jump through TWO B+Trees (`sec -> PK -> row`) whereas Postgres jumps `B+Tree -> Heap Page`!',
        realWorldUse: 'PostgreSQL `INCLUDE` Index-Only Scans, InnoDB PK selection, and Hash index equality vs B+Tree range tradeoffs.',
        explanation: [
          'In **PostgreSQL**, table rows sit in an unordered **Heap**; EVERY index leaf maps `key -> Heap TID`, costing 1 extra heap fetch unless ALL `SELECT` columns sit in the index (**Index-Only Scan** + Visibility Map!).',
          'In **MySQL InnoDB**, the table itself IS sorted physically inside the **Primary Key B+Tree (`Clustered Index`)** — secondary indexes store the `PK value` (never physical address!), meaning keeping PKs small (`BIGINT` vs 36-char `UUID`) shrinks EVERY secondary index cleanly!'
        ],
        howItWorks: 'Hash indexes (`=`, `IN`) execute single bucket lookups cleanly (`O(1)` average), yet CANNOT answer `WHERE age > 20` or `ORDER BY` because hashing destroys key ordering!',
        syntax: 'SELECT email, plan FROM users WHERE plan = \'Pro\'; -- covered if INDEX(plan, email)!',
        keyRules: ['Pick **B+Tree** by default (handles equality, `< > BETWEEN`, `LIKE \'abc%\'`, `ORDER BY`); pick **Hash** strictly for pure `=` lookups', 'Keep **Clustered PKs** compact and sequential (`BIGINT`, `UUIDv7`) in InnoDB', 'Remember `PostgreSQL` Index-Only Scans still peek the Heap unless the page’s **Visibility Map** confirms all tuples are visible!'],
        commonMistakes: ['Putting random `UUIDv4` strings as InnoDB Clustered PKs (fragments pages AND bloats every secondary index leaf!)', 'Using a `HASH` index on `WHERE created_at >= ...` range queries'],
        terminology: [
          { term: 'Clustered Index', definition: 'Physical table storage ordered directly by Primary Key inside a B+Tree (InnoDB, SQL Server).' },
          { term: 'Covering Index (Index-Only)', definition: 'Index holding every column needed by a query so engine skips touching the base table heap.' }
        ],
        code: `CREATE TABLE idx_demo (id INT PRIMARY KEY, plan TEXT, score INT);\nINSERT INTO idx_demo VALUES (1, 'Pro', 90), (2, 'Free', 40), (3, 'Pro', 95);\nSELECT id, score FROM idx_demo WHERE plan = 'Pro' ORDER BY score DESC;`,
        expectedOutput: `CREATE TABLE idx_demo (id, plan, score)\nINSERT INTO idx_demo: 3 row(s) added.\nSELECT returned 2 row(s).`,
        lineByLine: [{ line: 'SELECT id, score FROM idx_demo WHERE plan = \'Pro\' ORDER BY score DESC;', explanation: 'Composite index `(plan, score, id)` turns BOTH filtering AND sorting into zero-sort index scans!' }],
        exercise: {
          title: 'Covering Index Predicate Design',
          question: 'Create `metrics_idx` (`id INT`, `svc TEXT`, `ms INT`), insert `(1, \'auth\', 12), (2, \'pay\', 45), (3, \'auth\', 8)`, and run a single-predicate range check `WHERE svc = \'auth\' ORDER BY ms ASC`.',
          requirements: ['Filter equality column first (`svc`) and sort matching index tail (`ms`)'],
          starterCode: `-- Create metrics_idx, insert 3 rows, filter svc = 'auth' ORDER BY ms ASC\n`,
          hint: 'Leading equality `(svc)` + trailing sort `(ms)` avoids extra file-sort steps cleanly!',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE metrics_idx (id, svc, ms)\nINSERT INTO metrics_idx: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE metrics_idx (id INT, svc TEXT, ms INT);\nINSERT INTO metrics_idx VALUES (1, 'auth', 12), (2, 'pay', 45), (3, 'auth', 8);\nSELECT id, ms FROM metrics_idx WHERE svc = 'auth' ORDER BY ms ASC;`,
          solutionExplanation: 'Matches leading equality -> sorted range/order composite index prefix `(svc, ms)`.'
        },
        mcqs: [
          { q: 'Exact storage cost of making Primary Key a wide `64-byte` string in **MySQL InnoDB (Clustered)** vs **PostgreSQL (Heap)**?', opts: ['Same everywhere', 'In **InnoDB**, EVERY secondary index leaf embeds a full copy of the `64-byte` PK instead of compact `6-byte` Heap TIDs — bloating ALL secondary indexes!', 'Postgres bloats more', 'Faster in InnoDB'], ans: 1, exp: 'Clustered secondary lookups always re-traverse the PK B+Tree.' },
          { q: 'One query type **Hash Indexes** accelerate cleanly (`O(1)`), and one query type Hash Indexes **CANNOT optimize at all**?', opts: ['Fast `BETWEEN`, fails `=`', '**Fast `=`, completely UNABLE to optimize `< / > / BETWEEN / ORDER BY` ranges**!', 'Fast `LIKE`, fails `IN`', 'Fast joins only'], ans: 1, exp: 'Hash functions scatter neighboring sorted keys randomly across buckets.' },
          { q: 'What allows a **PostgreSQL `Index-Only Scan`** to STILL read the Heap on heavily updated rows?', opts: ['No reason', 'Postgres indexes store ZERO MVCC transaction visibility (`xmin/xmax`), so it checks the **Visibility Map** and falls back to the Heap if the page isn’t marked all-visible!', 'MySQL rule', 'Small pages'], ans: 1, exp: 'Autovacuum keeps Visibility Map bits fresh for true Heap-free scans!' },
          { q: 'Why does **`INDEX (tenant_id, created_at)`** help `WHERE tenant_id = 5 AND created_at > ...` yet FAIL to accelerate **`WHERE created_at > ...` alone**?', opts: ['Too slow', '**Leftmost Prefix Rule** — `created_at` entries are only sorted INSIDE each distinct `tenant_id` slice, not globally!', 'Dates unindexed', 'Only works on `INT`'], ans: 1, exp: 'Always put leading equality predicates before trailing range columns!' },
          { q: 'Difference between an **Extendible Hash Index** vs static fixed-bucket hashing?', opts: ['Uses B-Trees', 'Directory bit-depth doubles cleanly resizing ONLY overflowing individual buckets rather than locking & rehashing the whole file!', 'Sorted leaves', 'Zero collision'], ans: 1, exp: 'Supports dynamic growth gracefully across disk blocks.' }
        ]
      },
      {
        id: 'dbms-query-optimizer-joins',
        title: 'Query Execution Plans: Nested Loop, Hash Join & Sort-Merge Join',
        chapterTitle: 'Chapter 2: Normalization & Storage Internals',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Iterator Volcano pull model', 'Nested Loop vs Index Nested Loop', 'Hash Join build/probe partitions', 'Sort-Merge Join pre-sorted efficiency'],
        shortSummary: 'Choose and tune relational physical join algorithms (**Index Nested Loop**, **Hash Join**, **Sort-Merge Join**) and cardinality estimation.',
        whyImportant: 'Knowing WHY an optimizer picked Nested Loop over Hash Join (e.g. stale row statistics thinking 1M rows are 5 rows!) lets you fix 60-second queries in seconds!',
        realWorldUse: 'PostgreSQL `EXPLAIN ANALYZE` tuning, analytics Hash Joins, and diagnosing stale `ANALYZE` statistics.',
        explanation: [
          'Three classic physical joins: (1) **Index Nested Loop** (`O(N * log M)`) shines when outer table is tiny (`20` rows!) and inner table is indexed; (2) **Hash Join** (`O(N + M)`) builds an in-RAM hash table of the **smaller build side** and streams the larger probe side (great for large unsorted equi-joins!); (3) **Sort-Merge Join** shines when BOTH sides are already index-sorted or need inequality merges.',
          'All execution nodes pull tuples lazily via the **Volcano Iterator (`next()`)** pipeline without materializing massive intermediate lists in RAM cleanly unless sorting/hashing blocks!'
        ],
        howItWorks: 'If Hash Join’s smaller side exceeds `work_mem`, **Grace Hash Join** partitions both tables on disk via a hash into matching bucket pairs.',
        syntax: '-- Small outer + inner index => Index Nested Loop\n-- Large unsorted equi-join => Hash Join (build smaller side!)',
        keyRules: ['Keep table histograms fresh (**`ANALYZE`**) so planner knows which table is actually smaller for Hash Join build!', 'Use **Hash Join** (`=`) over unindexed Nested Loops (`O(N * M)` quadratic catastrophe!)', 'Sort-Merge excels when outputting `ORDER BY join_key` directly without a post-join sort'],
        commonMistakes: ['Stale optimizer statistics making the engine pick Nested Loop across 500,000 x 500,000 rows (`250 billion` checks!)', 'Building Hash Join table on the LARGER side when stats underestimate cardinality'],
        terminology: [
          { term: 'Volcano Iterator Model', definition: 'Top-down `open() -> next() -> close()` pipelined execution pulling 1 tuple (or vector batch) at a time.' },
          { term: 'Grace Hash Join', definition: 'Disk-spill hash partitioning splitting oversized joins cleanly into `B` matching hash buckets.' }
        ],
        code: `CREATE TABLE build_sm (id INT, tag TEXT);\nCREATE TABLE probe_lg (id INT, b_id INT, qty INT);\nINSERT INTO build_sm VALUES (1, 'Fast'), (2, 'Core');\nINSERT INTO probe_lg VALUES (10, 1, 5), (11, 2, 9), (12, 1, 3);\nSELECT b.tag, SUM(p.qty) AS tot FROM build_sm b INNER JOIN probe_lg p ON p.b_id = b.id GROUP BY b.tag ORDER BY tot DESC;`,
        expectedOutput: `CREATE TABLE build_sm (id, tag)\nCREATE TABLE probe_lg (id, b_id, qty)\nINSERT INTO build_sm: 2 row(s) added.\nINSERT INTO probe_lg: 3 row(s) added.\nSELECT returned 2 row(s).`,
        lineByLine: [{ line: 'FROM build_sm b INNER JOIN probe_lg p ON p.b_id = b.id', explanation: 'Hash Join builds compact hash table on small `build_sm` (2 rows) and streams `probe_lg` cleanly in `O(N + M)`!' }],
        exercise: {
          title: 'Indexed Lookup vs Large Equi-Join Filter',
          question: 'Create `dept_dim` (`id INT`, `dept TEXT`) and `emp_fact` (`id INT`, `d_id INT`, `sal INT`), seed `(1, \'Eng\'), (2, \'Ops\')` and `(1, 1, 100), (2, 1, 150), (3, 2, 90)`, join and compute `SUM(sal) AS total` per `dept` ordered `total DESC`.',
          requirements: ['Join dimension cleanly and group by department descending'],
          starterCode: `-- Create dept_dim & emp_fact, seed rows, inner join and sum sal DESC\n`,
          hint: 'Filter/join on `e.d_id = d.id`, group by `d.dept` ascending/descending (`total DESC`).',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE dept_dim (id, dept)\nCREATE TABLE emp_fact (id, d_id, sal)\nINSERT INTO dept_dim: 2 row(s) added.\nINSERT INTO emp_fact: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE dept_dim (id INT, dept TEXT);\nCREATE TABLE emp_fact (id INT, d_id INT, sal INT);\nINSERT INTO dept_dim VALUES (1, 'Eng'), (2, 'Ops');\nINSERT INTO emp_fact VALUES (1, 1, 100), (2, 1, 150), (3, 2, 90);\nSELECT d.dept, SUM(e.sal) AS total FROM dept_dim d INNER JOIN emp_fact e ON e.d_id = d.id GROUP BY d.dept ORDER BY total DESC;`,
          solutionExplanation: 'Computes departmental payroll totals cleanly across fact-dimension joins.'
        },
        mcqs: [
          { q: 'Which physical join algorithm shines when joining **`50` filtered customers** with a **100M-row `orders` table** indexed on `customer_id`?', opts: ['Block Nested Loop (no index)', '**Index Nested Loop Join** (`50` x `O(log 100M)` index seeks < 2ms vs scanning 100M rows!)', 'Hash Join scanning 100M rows', 'Cartesian Cross Join'], ans: 1, exp: 'Small outer + indexed inner makes Index Nested Loop unbeatable.' },
          { q: 'Why does a **Hash Join** ALWAYS try to hash the **SMALLER** of its two input relations in memory?', opts: ['Strings only', 'Keeps the in-memory Hash Table compact inside `work_mem` without spilling buckets to disk (`Grace Hash Join`)!', 'Requires sorting', 'Skips nulls'], ans: 1, exp: 'Probe side simply streams through 1 row at a time with zero table RAM!' },
          { q: 'Can a **Hash Join** evaluate a non-equality join condition like `ON events.ts BETWEEN shifts.start_ts AND shifts.end_ts`?', opts: ['Yes, always fast', '**No — Hash Joins work ONLY on exact equality (`=`) keys**; inequalities require Sort-Merge/Interval/Nested Loop!', 'Only in MySQL', 'Works with `LIKE`'], ans: 1, exp: 'Hashing cannot match continuous inequality ranges.' },
          { q: 'Primary root cause when Postgres/MySQL picks a disastrous **Nested Loop Join** over 500,000 rows thinking it had 3 rows?', opts: ['CPU bug', '**Outdated table statistics (`ANALYZE`)** causing severe cardinality underestimation!', 'Too much RAM', 'Missing WAL'], ans: 1, exp: 'Running `ANALYZE` updates row estimates and flips plans right back to Hash/Merge Join!' },
          { q: 'Advantage of **Vectorized Batch Execution** (e.g. DuckDB/ClickHouse: 1,024 tuples/next) over classic row-by-row **Volcano `next()`**?', opts: ['Simpler code', 'Amortizes virtual function-call dispatch 1,000x AND unlocks SIMD CPU vector math on tight column arrays!', 'Needs no types', 'Avoids RAM'], ans: 1, exp: 'Modern OLAP engines pair vectorized execution with columnar storage.' }
        ]
      }
    ]
  },
  {
    id: 'dbms-m3-acid-concurrency',
    title: 'Module 3: ACID Transactions, 2PL Deadlocks, MVCC & WAL Recovery',
    description: 'Master ACID guarantees, Isolation anomalies, Strict 2PL Deadlocks, MVCC snapshots vs Locks, and ARIES STEAL/NO-FORCE crash recovery.',
    topics: [
      {
        id: 'dbms-wal-acid',
        title: 'ACID Properties & ARIES Crash Recovery (WAL, STEAL/NO-FORCE)',
        chapterTitle: 'Chapter 3: Transactions & Recovery',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['Atomicity, Consistency, Isolation, Durability', 'STEAL vs NO-FORCE buffer pool policies', 'ARIES Analysis -> Redo -> Undo passes', 'Fuzzy Checkpoints & CLRs'],
        shortSummary: 'Understand how **Write-Ahead Logging (`WAL`)** and **ARIES (`STEAL / NO-FORCE`)** recover cleanly from power crashes in seconds.',
        whyImportant: 'Explains why `COMMIT` returns instantaneously by appending a compact sequential WAL entry without forcing slow random heap page flushes (`NO-FORCE`)!',
        realWorldUse: 'PostgreSQL `pg_wal` recovery, InnoDB Redo+Undo logs, and SQLite rollback/WAL crash safety.',
        explanation: [
          'Modern engines pick **`STEAL`** (Buffer Pool *may* write dirty uncommitted pages to disk early if RAM runs short — requiring **UNDO log**!) paired with **`NO-FORCE`** (`COMMIT` does NOT flush huge random data pages to disk yet — requiring **REDO log**!).',
          '**ARIES Crash Recovery** runs 3 passes: (1) **Analysis** scans forward from last Checkpoint to list active uncommitted txns + dirty pages; (2) **Redo** ("repeating history") replays ALL logged changes cleanly forward; (3) **Undo** rolls back uncommitted txns backward writing **CLRs** so crashes mid-recovery stay safe!'
        ],
        howItWorks: 'Strict WAL invariant: flush log record (`LSN`) BEFORE flushing its modified data page (so Undo info always exists on disk) AND flush commit WAL record BEFORE returning `COMMIT OK` (`Durability`)!',
        syntax: '-- Commit flush: WAL fsync ONLY (sequential!), NOT full random heap pages (NO-FORCE)!',
        keyRules: ['`STEAL` needs **UNDO**; `NO-FORCE` needs **REDO**', 'WAL `fsync` precedes dirty heap page eviction (fixes Atomicity) and precedes client `COMMIT` ACK (guarantees Durability)', 'ARIES **Redo** repeats ALL history (even losers!) before **Undo** reverses uncommitted winners cleanly'],
        commonMistakes: ['Thinking `COMMIT` flushes every modified table heap page synchronously (`NO-FORCE` avoids slow random writes via WAL!)', 'Skipping `fsync` after WAL writes (`OS page cache` drops committed data on power loss!)'],
        terminology: [
          { term: 'STEAL / NO-FORCE', definition: 'High-speed buffer policy permitting early dirty eviction (`STEAL` -> needs UNDO) and skipping random commit flushes (`NO-FORCE` -> needs REDO).' },
          { term: 'LSN (Log Sequence Number)', definition: 'Monotonically increasing WAL offset stamped on every disk page to verify which changes reached disk.' }
        ],
        code: `CREATE TABLE wal_demo (lsn INT PRIMARY KEY, txn TEXT, op TEXT, committed INT);\nINSERT INTO wal_demo VALUES (101, 'T1', 'DEBIT_50', 1), (102, 'T2', 'CREDIT_99', 0);\nSELECT lsn, txn, op FROM wal_demo WHERE committed = 0;`,
        expectedOutput: `CREATE TABLE wal_demo (lsn, txn, op, committed)\nINSERT INTO wal_demo: 2 row(s) added.\nSELECT returned 1 row(s).`,
        lineByLine: [{ line: 'SELECT lsn, txn, op FROM wal_demo WHERE committed = 0;', explanation: 'Identifies active loser txn `T2` (`committed = 0`) needing **UNDO** after ARIES Redo!' }],
        exercise: {
          title: 'Track Committed vs Aborted Crash Recovery Logs',
          question: 'Create `crash_log` (`id INT`, `txn TEXT`, `state TEXT`), insert `(1, \'T1\', \'COMMIT\'), (2, \'T2\', \'ACTIVE\'), (3, \'T3\', \'COMMIT\')`, and select committed transactions needing `REDO` (`state = \'COMMIT\'`).',
          requirements: ['Filter committed transactions surviving crash cleanly'],
          starterCode: `-- Create crash_log, seed 3 txns, select state = 'COMMIT' ordered ASC\n`,
          hint: 'Select `WHERE state = \'COMMIT\' ORDER BY id ASC;` (`2 row(s)`).',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE crash_log (id, txn, state)\nINSERT INTO crash_log: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE crash_log (id INT, txn TEXT, state TEXT);\nINSERT INTO crash_log VALUES (1, 'T1', 'COMMIT'), (2, 'T2', 'ACTIVE'), (3, 'T3', 'COMMIT');\nSELECT id, txn FROM crash_log WHERE state = 'COMMIT' ORDER BY id ASC;`,
          solutionExplanation: 'Committed entries (`T1`, `T3`) stay durable via REDO, whereas uncommitted `T2` rolls back via UNDO.'
        },
        mcqs: [
          { q: 'Why do high-performance DBMS engines adopt **`STEAL` + `NO-FORCE`** buffer pool policies?', opts: ['No recovery needed', '`STEAL` lets RAM stay flexible under pressure (needing **UNDO**); `NO-FORCE` makes `COMMIT` fast by flushing ONLY sequential WAL instead of random heap pages (needing **REDO**)!', 'Simplifies locks', 'Eliminates WAL'], ans: 1, exp: 'Sequential WAL appends beat random heap writes by ~100x.' },
          { q: 'Exact **Write-Ahead Logging (`WAL`)** ordering constraint before evicting a dirty page modified by uncommitted `T1`?', opts: ['Delete `T1`', 'Ensure WAL UNDO log record (`pageLSN <= flushedLSN`) is **`fsync`’d to disk BEFORE the dirty data page overwrites disk**!', 'Lock database', 'Commit `T1` first'], ans: 1, exp: 'Otherwise a power cut leaves corrupted uncommitted data with zero undo record!' },
          { q: 'Three phases of **ARIES Crash Recovery** in strict execution order?', opts: ['Undo -> Redo -> Checkpoint', '**Analysis -> Redo (repeating history) -> Undo (rolling back losers)**', 'Lock -> Sort -> Flush', 'Verify -> Truncate -> Scan'], ans: 1, exp: 'Repeating history first ensures page LSN invariants align cleanly for backward Undo.' },
          { q: 'What happens if power fails **IN THE MIDDLE** of ARIES Undo phase?', opts: ['Corrupts forever', 'ARIES writes **`CLR` (Compensation Log Records)** for each undone step so restarting skips already-undone work cleanly without infinite loops!', 'Wipes WAL', 'Reverts to backup'], ans: 1, exp: 'Idempotent crash recovery across repeated crashes!' },
          { q: 'ACID meaning of **"C" (`Consistency`)** in transactions vs `CAP` theorem’s "C"?', opts: ['Exact same', 'ACID **Consistency** preserves app database invariants (`CHECK`, balances valid); CAP **Consistency** means linearizable read-latest across replicas!', 'Replicas only', 'Disk checksums'], ans: 1, exp: 'Overloaded term frequently probed in interviews.' }
        ]
      },
      {
        id: 'dbms-isolation',
        title: 'Isolation Levels, Concurrency Anomalies & Write Skew',
        chapterTitle: 'Chapter 3: Transactions & Recovery',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['Dirty Read / Non-Repeatable Read / Phantom Read', 'Read Committed vs Repeatable Read vs Serializable', 'Snapshot Isolation Write Skew anomaly!', 'SSI vs 2PL'],
        shortSummary: 'Distinguish Dirty Reads, Non-Repeatable Reads, Phantoms, and **Snapshot Isolation Write Skew** across SQL Isolation Levels.',
        whyImportant: 'Default `READ COMMITTED` drops subtle race checks (`check balance -> debit`), and even `REPEATABLE READ` Snapshot Isolation misses **Write Skew** on disjoint rows!',
        realWorldUse: 'Preventing double-spending wallets, booking last doctor-on-call shifts (`Write Skew`), and preventing negative balances.',
        explanation: [
          'Standard SQL anomalies: **Dirty Read** (seeing uncommitted edits that later rollback), **Non-Repeatable Read** (re-reading the same row sees someone else’s committed edit), **Phantom Read** (re-running a `WHERE` range sees newly inserted matching rows!).',
          '**Snapshot Isolation (`REPEATABLE READ` in PostgreSQL)** prevents Dirty, Non-Repeatable, AND Phantom reads — yet still suffers **Write Skew** (two txns read `2 on-call doctors` simultaneously and update *different* doctor rows to `off-duty`, leaving `0`!). Fix via **`SERIALIZABLE` (`SSI`)** or explicit **`FOR UPDATE`** locking!'
        ],
        howItWorks: 'Under `SERIALIZABLE Snapshot Isolation (SSI)`, Postgres tracks `SIREAD` predicate read locks without blocking readers, aborting ONLY when dangerous `rw`-antidependency cycles appear (`Serialization Failure -> retry!`).',
        syntax: '-- Default: Postgres=READ COMMITTED | MySQL InnoDB=REPEATABLE READ\n-- Prevent Write Skew: SERIALIZABLE (with retry!) or SELECT ... FOR UPDATE',
        keyRules: ['NEVER perform "read balance -> compute in JS -> UPDATE" under `READ COMMITTED` without `FOR UPDATE` or atomic `UPDATE ... WHERE bal >= amt`!', 'Retry transactions cleanly when `SERIALIZABLE` raises serialization error (`40001`)', 'Recognize `Write Skew` spans **disjoint rows** satisfying one shared aggregate invariant'],
        commonMistakes: ['Assuming `REPEATABLE READ` (Snapshot Isolation) eliminates ALL concurrency bugs (`Write Skew` slips through!)', 'Not wrapping `SERIALIZABLE` transactions in an automatic retry loop upon `40001` aborts'],
        terminology: [
          { term: 'Write Skew', definition: 'Snapshot Isolation anomaly where two txns read overlapping premise, mutate disjoint rows, and violate an invariant together.' },
          { term: 'Phantom Read', definition: 'Range query returning new rows inserted and committed mid-transaction by a peer (`mitigated by gap locks or MVCC snapshots`).' }
        ],
        code: `CREATE TABLE doctors (id INT PRIMARY KEY, name TEXT, on_call INT);\nINSERT INTO doctors VALUES (1, 'Dr. A', 1), (2, 'Dr. B', 1);\nUPDATE doctors SET on_call = 0 WHERE id = 1;\nSELECT id, name FROM doctors WHERE on_call = 1;`,
        expectedOutput: `CREATE TABLE doctors (id, name, on_call)\nINSERT INTO doctors: 2 row(s) added.\nUPDATE doctors: 1 row(s) updated.\nSELECT returned 1 row(s).`,
        lineByLine: [{ line: 'UPDATE doctors SET on_call = 0 WHERE id = 1;', explanation: 'Safe sequential transfer leaves `Dr. B` on call — concurrent un-serialized Snapshot txns could leave `0`!' }],
        exercise: {
          title: 'Atomic Conditional Debit Preventing Lost Updates',
          question: 'Create `wallets` (`id INT`, `bal INT`), insert `(1, 100)`, safely debit `$40` ONLY if `bal >= 40` via `UPDATE wallets SET bal = 60 WHERE id = 1 AND bal = 100`, and select remaining row.',
          requirements: ['Guard balance invariant directly inside `UPDATE ... WHERE`'],
          starterCode: `-- Create wallets, seed (1, 100), conditional update where bal = 100, select\n`,
          hint: 'Single atomic `UPDATE ... WHERE id = 1 AND bal = 100` prevents concurrent double-spends cleanly!',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE wallets (id, bal)\nINSERT INTO wallets: 1 row(s) added.\nUPDATE wallets: 1 row(s) updated.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE wallets (id INT, bal INT);\nINSERT INTO wallets VALUES (1, 100);\nUPDATE wallets SET bal = 60 WHERE id = 1 AND bal = 100;\nSELECT id, bal FROM wallets WHERE id = 1;`,
          solutionExplanation: 'Pushes balance check atomically into row lock eliminating lost-update race windows.'
        },
        mcqs: [
          { q: 'Concurrency anomaly where two concurrent **Snapshot Isolation** txns both check `total_on_call === 2`, then each sets a *different* doctor `off`, leaving `0` on call?', opts: ['Dirty Read', 'Phantom Read', '**Write Skew**', 'Deadlock'], ans: 2, exp: 'Snapshot Isolation checks write-write conflicts on the SAME row, missing disjoint-row Write Skew!' },
          { q: 'Two ways to eliminate **Write Skew** safely in PostgreSQL?', opts: ['`READ UNCOMMITTED`', '**`ISOLATION LEVEL SERIALIZABLE` (`SSI` + client retry) OR explicit `FOR UPDATE` locking / materialized lock row**!', 'Increase `work_mem`', 'Use `TEXT` IDs'], ans: 1, exp: 'SSI catches `rw`-antidependency cycles with minimal read blocking.' },
          { q: 'SQL anomaly occurring when `T1` reads `COUNT(*) = 5` matching `status = "open"`, `T2` inserts and commits a 6th `"open"` row, and `T1` re-runs getting `6`?', opts: ['Dirty Read', 'Lost Update', '**Phantom Read**', 'Write Skew'], ans: 2, exp: 'Prevented cleanly by InnoDB Gap/Next-Key locks or Snapshot/Serializable isolation!' },
          { q: 'Default SQL Isolation Level in **PostgreSQL** vs **MySQL InnoDB**?', opts: ['Both Serializable', 'Postgres = **`READ COMMITTED`**; MySQL InnoDB = **`REPEATABLE READ`**', 'Both Read Uncommitted', 'Opposite'], ans: 1, exp: 'Important portability difference when porting financial updates!' },
          { q: 'Why MUST client apps catch SQLSTATE **`40001` (`serialization_failure`)** when enabling `SERIALIZABLE`?', opts: ['DB crashed', 'Optimistic `SSI` resolves serialization conflicts by **aborting one conflicting transaction**, expecting clean idempotent client retry!', 'Syntax error', 'Disk full'], ans: 1, exp: 'Aborts are normal conflict-resolution signals, not fatal bugs.' }
        ]
      },
      {
        id: 'dbms-views-materialized',
        title: 'Logical Views, Security Views & Materialized Summary Tables',
        chapterTitle: 'Chapter 3: Transactions & Recovery',
        difficulty: 'Intermediate',
        estimatedMinutes: 14,
        subtopics: ['Virtual Views & WITH CHECK OPTION', 'Updatable vs Read-Only Views', 'Materialized View refresh trade-offs', 'PII column redaction'],
        shortSummary: 'Simplify client schemas with Logical Views and speed up heavy dashboard aggregations with Materialized View caches.',
        whyImportant: 'Teams often mistake regular Views for cached result tables; knowing when Views inline vs Materialize prevents slow reports.',
        realWorldUse: 'Redacted analytics views omitting PII columns and hourly materialized KPI dashboards.',
        explanation: ['Virtual Views expand inline at query compile time (`0` extra disk bytes), whereas Materialized Views store computed snapshots refreshed periodically.'],
        howItWorks: '`WITH CHECK OPTION` stops updates through a filtered View (`WHERE tier = "Pro"`) from saving rows violating that View condition.',
        syntax: 'CREATE VIEW v_active AS SELECT id, name FROM users WHERE active = true;',
        keyRules: ['Do NOT treat standard Virtual Views as performance caches', 'Refresh Materialized Views concurrently where supported (`UNIQUE` key required)'],
        commonMistakes: ['Updating underlying multi-table Join Views (`generally non-updatable without INSTEAD OF triggers`)', 'Nesting Views 5 layers deep hiding missing filters'],
        terminology: [
          { term: 'View Merging', definition: 'Optimizer inlining a View query cleanly into the outer caller plan.' },
          { term: 'WITH CHECK OPTION', definition: 'Clause validating mutations made through a View still match its `WHERE` definition.' }
        ],
        code: `CREATE TABLE v_src (id INT PRIMARY KEY, user_name TEXT, tier TEXT);\nINSERT INTO v_src VALUES (1, 'Asha', 'Pro'), (2, 'Dev', 'Free'), (3, 'Mia', 'Pro');\nSELECT id, user_name FROM v_src WHERE tier = 'Pro' ORDER BY id ASC;`,
        expectedOutput: `CREATE TABLE v_src (id, user_name, tier)\nINSERT INTO v_src: 3 row(s) added.\nSELECT returned 2 row(s).`,
        lineByLine: [{ line: 'SELECT id, user_name FROM v_src WHERE tier = \'Pro\' ORDER BY id ASC;', explanation: 'Models sanitized non-PII `v_pro_users` projection cleanly.' }],
        exercise: {
          title: 'Pre-Aggregated View Rollup Projection',
          question: 'Create `view_orders` (`id INT`, `plan TEXT`, `cents INT`), insert `(1, \'Pro\', 500), (2, \'Pro\', 300), (3, \'Free\', 100)`, and sum `cents` per `plan` ordered descending.',
          requirements: ['Group metrics cleanly like a precomputed Materialized View'],
          starterCode: `-- Create view_orders, insert 3 rows, sum cents per plan ORDER BY tot DESC\n`,
          hint: 'Use `SELECT plan, SUM(cents) AS tot FROM view_orders GROUP BY plan ORDER BY tot DESC;`.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE view_orders (id, plan, cents)\nINSERT INTO view_orders: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE view_orders (id INT, plan TEXT, cents INT);\nINSERT INTO view_orders VALUES (1, 'Pro', 500), (2, 'Pro', 300), (3, 'Free', 100);\nSELECT plan, SUM(cents) AS tot FROM view_orders GROUP BY plan ORDER BY tot DESC;`,
          solutionExplanation: 'Produces grouped KPI snapshots cleanly matching Materialized View semantics.'
        },
        mcqs: [
          { q: 'Does a standard **`CREATE VIEW`** store rows separately on disk for instant caching?', opts: ['Yes always', '**No** — standard Views expand their `SELECT` query dynamically on each read!', 'Only with `ORDER BY`', 'Compresses tables'], ans: 1, exp: 'Only **Materialized Views** store cached snapshots on disk.' },
          { q: 'Constraint allowing Postgres `REFRESH MATERIALIZED VIEW CONCURRENTLY` without blocking live readers?', opts: ['`CHECK` constraint', 'A **`UNIQUE` index** covering unique MV rows!', 'Foreign key', '`NOT NULL` only'], ans: 1, exp: 'Lets engine diff old vs new snapshots safely without exclusive access locks.' },
          { q: 'Purpose of **`WITH CHECK OPTION`** on an updatable filtered View (`WHERE status = "open"`)?', opts: ['Checks syntax', 'Rejects `INSERT`/`UPDATE` values through the View that would violate `status = "open"`!', 'Enables WAL', 'Creates index'], ans: 1, exp: 'Prevents rows vanishing unexpectedly through View edits.' },
          { q: 'Main benefit of Views for **Logical Data Independence**?', opts: ['Faster CPU', 'Insulates downstream BI apps cleanly when underlying physical tables split or normalize!', 'Skips permissions', 'Stops SQLi'], ans: 1, exp: 'Old table shape remains accessible via backward-compatible Views.' },
          { q: 'Performance pitfall of stacking Views inside Views 4+ layers deep?', opts: ['No SQL syntax', 'Query optimizers struggle simplifying redundant nested joins & filters, inflating plan search/execution cost!', 'Deletes rows', 'Drops indexes'], ans: 1, exp: 'Keep view hierarchies shallow and purposeful.' }
        ]
      },
      {
        id: 'dbms-stored-procs-triggers',
        title: 'Stored Procedures, Triggers & Mutating Table Traps',
        chapterTitle: 'Chapter 3: Transactions & Recovery',
        difficulty: 'Intermediate',
        estimatedMinutes: 14,
        subtopics: ['Procedural SQL blocks vs App code tradeoffs', 'BEFORE vs AFTER row triggers', 'Audit log triggers & cascading loops', 'ORA-04091 Mutating table traps'],
        shortSummary: 'Evaluate **Stored Procedures** and **Triggers** (`BEFORE`/`AFTER`) cleanly while avoiding hidden trigger cascades and testing lockouts.',
        whyImportant: 'Uncontrolled `AFTER INSERT/UPDATE` triggers create invisible side-effects, N+1 slows, and recursive trigger bombs.',
        realWorldUse: 'Immutable compliance audit logs, PostgreSQL `tsvector` update triggers, and batch invariants.',
        explanation: ['**`BEFORE` triggers** inspect/normalize `NEW.col` BEFORE the row hits disk; **`AFTER` triggers** emit audit records AFTER constraints pass cleanly.', 'Heavy domain logic belongs in version-controlled app services unless DB-bound constraints/audits strictly demand in-engine execution.'],
        howItWorks: 'Always inspect `OLD` vs `NEW` columns inside update triggers (`WHEN (OLD.val IS DISTINCT FROM NEW.val)`) to prevent infinite self-updates!',
        syntax: '-- Trigger guard: only run AFTER UPDATE WHEN (OLD.status IS DISTINCT FROM NEW.status)!',
        keyRules: ['Keep DB triggers minimal, deterministic, and strictly non-recursive', 'Avoid external network/HTTP calls inside DB triggers (blocks holding row locks while network stalls!)', 'Use declarative `DEFAULT` / `GENERATED ALWAYS` / `CHECK` before reaching for triggers'],
        commonMistakes: ['Calling external HTTP webhooks from an SQL trigger while holding active DB row locks', 'Trigger modifying the same table triggering itself recursively infinitely'],
        terminology: [
          { term: 'Row-Level Trigger', definition: 'Callback executing `FOR EACH ROW` before or after `INSERT`/`UPDATE`/`DELETE`.' },
          { term: 'Cascading Trigger Loop', definition: 'Trigger A updating Table B whose Trigger B updates Table A infinitely until stack/depth failure.' }
        ],
        code: `CREATE TABLE audit_items (id INT PRIMARY KEY, state TEXT);\nINSERT INTO audit_items VALUES (1, 'DRAFT');\nUPDATE audit_items SET state = 'PUBLISHED' WHERE id = 1;\nSELECT id, state FROM audit_items WHERE state = 'PUBLISHED';`,
        expectedOutput: `CREATE TABLE audit_items (id, state)\nINSERT INTO audit_items: 1 row(s) added.\nUPDATE audit_items: 1 row(s) updated.\nSELECT returned 1 row(s).`,
        lineByLine: [{ line: 'UPDATE audit_items SET state = \'PUBLISHED\' WHERE id = 1;', explanation: 'Transitioning `DRAFT -> PUBLISHED` fires an `AFTER UPDATE` audit record in real engines cleanly.' }],
        exercise: {
          title: 'Trigger-Tracked Status Audit Simulation',
          question: 'Create `doc_audit` (`id INT`, `prev_st TEXT`, `next_st TEXT`), seed `(1, \'OPEN\', \'CLOSED\'), (2, \'OPEN\', \'OPEN\')`, and select strictly changed transitions (`WHERE next_st = \'CLOSED\'`).',
          requirements: ['Filter strictly actual state mutations ignoring no-op updates'],
          starterCode: `-- Create doc_audit, insert 2 rows, select next_st = 'CLOSED'\n`,
          hint: 'Only row 1 reflects a genuine status transition.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE doc_audit (id, prev_st, next_st)\nINSERT INTO doc_audit: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE doc_audit (id INT, prev_st TEXT, next_st TEXT);\nINSERT INTO doc_audit VALUES (1, 'OPEN', 'CLOSED'), (2, 'OPEN', 'OPEN');\nSELECT id, prev_st, next_st FROM doc_audit WHERE next_st = 'CLOSED';`,
          solutionExplanation: 'Models `WHEN (OLD IS DISTINCT FROM NEW)` filtering inside audit triggers.'
        },
        mcqs: [
          { q: 'Why NEVER fire external HTTP API calls synchronously inside a SQL **`AFTER INSERT` Trigger**?', opts: ['No JSON in SQL', 'Transaction holds DB row/table locks AND buffer pins open across slow unreliable network waits, risking connection-pool exhaustion!', 'Triggers disallow `SELECT`', 'Breaks WAL'], ans: 1, exp: 'Insert an **Outbox table** row synchronously in the trigger/txn and relay HTTP asynchronously via worker!' },
          { q: 'Preference: `BEFORE INSERT` vs `AFTER INSERT` trigger when normalizing `NEW.email = LOWER(NEW.email)`?', opts: ['`AFTER`', '**`BEFORE`** (modifies tuple BEFORE it writes to heap & indexes cleanly!)', 'Neither', 'Both'], ans: 1, exp: 'AFTER triggers cannot mutate the already-written `NEW` row!' },
          { q: 'Why guard `AFTER UPDATE` triggers with `WHEN (OLD.col IS DISTINCT FROM NEW.col)`?', opts: ['Syntax rule', 'Skips redundant audit writes and **prevents infinite self-trigger loops** on unchanged columns!', 'Faster CPU', 'Avoids `NULL`s'], ans: 1, exp: 'Only runs when tracked fields truly changed.' },
          { q: 'Better declarative replacement for a `BEFORE INSERT` trigger validating `price > 0` or `updated_at` timestamps?', opts: ['Dynamic SQL', '**`CHECK (price > 0)` / `GENERATED ALWAYS` / `ON UPDATE CURRENT_TIMESTAMP`**!', 'Client JS only', 'Cron job'], ans: 1, exp: 'Declarative constraints are clearer, faster, and planner-visible.' },
          { q: 'What does an uncaught exception thrown inside ANY `BEFORE` or `AFTER` DB trigger do to the triggering SQL statement & transaction?', opts: ['Ignored silently', '**Aborts and rolls back the statement/transaction atomically!**', 'Logs warning only', 'Retries 3 times'], ans: 1, exp: 'Triggers participate atomically inside the caller’s transaction.' }
        ]
      },
      {
        id: 'dbms-bitmap-fulltext-indexes',
        title: 'Specialized Indexes: GIN Inverted Text, Bitmap & BRIN Block Range',
        chapterTitle: 'Chapter 3: Transactions & Recovery',
        difficulty: 'Advanced',
        estimatedMinutes: 15,
        subtopics: ['GIN Inverted Index for text/JSONB/arrays', 'Bitmap Index vs Bitmap Heap Scan', 'BRIN 100x smaller append-log index', 'Write-amplification tradeoffs'],
        shortSummary: 'Choose specialized physical indexes (**GIN**, **Bitmap**, **BRIN**) beyond B+Trees for arrays, full-text search, and billion-row time-series logs.',
        whyImportant: 'Using a B+Tree on a 10 TB append-only event timestamp log wastes hundreds of gigabytes — a **BRIN index** fits in megabytes!',
        realWorldUse: 'PostgreSQL `GIN` (`JSONB` / `tsvector`), Postgres `BRIN` on `created_at`, and Data Warehouse Bitmap indexes.',
        explanation: [
          '**`GIN` (Generalized Inverted Index)** indexes multi-valued fields (arrays, JSONB keys, stemmed document words) by mapping each token -> sorted posting list of matching Row TIDs.',
          '**`BRIN` (Block Range Index)** stores only `(min, max)` values per ~128 contiguous disk pages — **100x+ smaller** than B+Tree! Note BRIN works ONLY when rows sit physically ordered on disk (`append-only created_at`), failing completely on randomly scattered columns!'
        ],
        howItWorks: 'Postgres **Bitmap Index Scan** combines two B-Tree indexes (`idx_plan` AND `idx_country`) by building in-memory bitmaps and `&`-intersecting before reading Heap pages cleanly in physical disk order!',
        syntax: '-- GIN: JSONB/Array containment & Full-Text\n-- BRIN: Huge naturally-ordered append timestamps (1% of B-Tree size!)',
        keyRules: ['Pick **GIN** for `JSONB`, `TEXT[]` containment, and Full-Text tokens (expect slightly higher write cost!)', 'Pick **BRIN** strictly when physical heap disk order correlates tightly with column value (`append-only timestamps`)', 'Avoid traditional **Oracle/Warehouse Bitmap Indexes** on high-concurrency OLTP tables (locks whole compressed value bitmaps!)'],
        commonMistakes: ['Putting a `BRIN` index on random UUIDs or non-correlated `user_id` (`min..max` covers the full domain on every block -> scans 100% of table!)', 'Indexing `JSONB` with default B-Tree instead of `GIN` expecting `@>` queries to accelerate'],
        terminology: [
          { term: 'GIN (Inverted Index)', definition: 'Index mapping individual array elements/tokens/JSON keys to lists of matching Heap TIDs.' },
          { term: 'BRIN (Block Range)', definition: 'Ultra-compact index storing strictly `(min, max)` summaries per contiguous group of disk blocks.' }
        ],
        code: `CREATE TABLE brin_blocks (block_id INT PRIMARY KEY, min_ts INT, max_ts INT);\nINSERT INTO brin_blocks VALUES (1, 100, 199), (2, 200, 299), (3, 300, 399);\nSELECT block_id FROM brin_blocks WHERE min_ts >= 200 ORDER BY block_id ASC;`,
        expectedOutput: `CREATE TABLE brin_blocks (block_id, min_ts, max_ts)\nINSERT INTO brin_blocks: 3 row(s) added.\nSELECT returned 2 row(s).`,
        lineByLine: [{ line: 'SELECT block_id FROM brin_blocks WHERE min_ts >= 200', explanation: 'Skips Block 1 completely via tiny `(min, max)` metadata without indexing every row!' }],
        exercise: {
          title: 'Inverted Posting List Lookup (GIN Concept)',
          question: 'Create `gin_tokens` (`token TEXT`, `doc_id INT`), seed `(\'sql\', 1), (\'sql\', 3), (\'dbms\', 2)`, and query matching `doc_id`s for token `\'sql\'` (`2` rows).',
          requirements: ['Model token-to-document posting lookup cleanly'],
          starterCode: `-- Create gin_tokens, insert 3 token->doc links, select doc_id for token = 'sql'\n`,
          hint: 'Filter `WHERE token = \'sql\' ORDER BY doc_id ASC;`.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE gin_tokens (token, doc_id)\nINSERT INTO gin_tokens: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE gin_tokens (token TEXT, doc_id INT);\nINSERT INTO gin_tokens VALUES ('sql', 1), ('sql', 3), ('dbms', 2);\nSELECT doc_id FROM gin_tokens WHERE token = 'sql' ORDER BY doc_id ASC;`,
          solutionExplanation: 'GIN inverted posting lists retrieve matching document IDs without scanning full JSON/text fields!'
        },
        mcqs: [
          { q: 'Exact prerequisite making a **BRIN index** 99% smaller AND fast on a 5 TB log table?', opts: ['Strings only', 'Rows MUST be **physically clustered/ordered** by that column on disk (e.g. append-only `created_at`!) so `(min, max)` ranges stay narrow per block!', 'Must be unique', 'Requires Hash index'], ans: 1, exp: 'Random values span `[min..max]` everywhere, making BRIN skip 0 blocks!' },
          { q: 'PostgreSQL index family designed specifically for **`JSONB` `@>` containment**, **`TEXT[]` arrays**, and **`tsvector` full-text search**?', opts: ['`BRIN`', '**`GIN` (Generalized Inverted Index)**', '`HASH`', '`UNIQUE`'], ans: 1, exp: 'Indexes individual nested components directly.' },
          { q: 'Why do OLAP warehouses love **Bitmap Indexes**, while high-concurrency OLTP databases forbid them?', opts: ['No integer support', 'One single `UPDATE`/`INSERT` mutating an OLTP value locks the entire **compressed bitmap chunk** shared across thousands of rows!', 'Bitmap forbids `COUNT`', 'Uses 10x disk'], ans: 1, exp: 'OLTP uses B+Trees + ephemeral in-RAM **Bitmap Heap Scans** at query time instead!' },
          { q: 'How does PostgreSQL **`Bitmap Index Scan` -> `Bitmap Heap Scan`** use TWO separate indexes simultaneously?', opts: ['Scans table twice', 'Turns both index matches into RAM page bitmaps, intersects (`AND`) or unions (`OR`) bits, and reads Heap pages cleanly in sequential disk order!', 'Drops 2nd index', 'Sorts RAM'], ans: 1, exp: 'Eliminates random disk thrashing while intersecting filters cleanly!' },
          { q: 'Why can heavy **`GIN`** indexing on a rapidly updated column slow down `INSERT`/`UPDATE` writes compared to B-Tree (mitigated by `fastupdate`)?', opts: ['No MVCC', 'One single document update may mutate 50 separate inverted token posting entries inside GIN (buffered via `fastupdate` pending list)!', 'Locks whole DB', 'Forces `SERIALIZABLE`'], ans: 1, exp: 'Understand write-amplification tradeoffs across index families.' }
        ]
      },
      {
        id: 'dbms-cost-estimation-explain',
        title: 'Query Optimization Internals: Cost Estimation, Histograms & EXPLAIN',
        chapterTitle: 'Chapter 3: Transactions & Recovery',
        difficulty: 'Advanced',
        estimatedMinutes: 16,
        subtopics: ['Selectivity & Cardinality Math', 'Skewed Histograms vs Uniform Assumption', 'Sequential vs Random I/O cost weights', 'Reading EXPLAIN ANALYZE loops'],
        shortSummary: 'Read **Cost-Based Optimizers (CBO)** cleanly: selectivity math, skewed **Histograms**, correlated-column traps, and **`EXPLAIN ANALYZE`** mismatches.',
        whyImportant: 'When an optimizer thinks `1,000,000` rows match `5` rows (`cardinality error`), every downstream join & memory decision goes wrong!',
        realWorldUse: 'PostgreSQL `CREATE STATISTICS` multi-column stats, fixing `EXPLAIN ANALYZE` SeqScan choices, and tuning I/O cost params.',
        explanation: [
          'Cost-Based Optimizers estimate `Cost = (Pages_Read * seq_or_random_weight) + (Rows_Processed * cpu_weight)`. Notice scanning **90% of a table** is FASTER via a **Sequential Scan** than bouncing randomly across an Index + Heap!',
          'Skewed values (`99% country="US"`, `1% "IS"`) break uniform `1/distinct` formulas unless **Equi-Depth / Most-Common-Values Histograms** exist; correlated pairs (`make="Honda" AND model="Civic"`) multiply probabilities blindly (`P(A) * P(B)`) unless extended multi-column statistics (`CREATE STATISTICS`) are built!'
        ],
        howItWorks: 'Always compare **`estimated rows`** vs **`actual rows`** inside `EXPLAIN ANALYZE` — huge `100x+` gaps immediately reveal stale `ANALYZE` stats or correlated columns!',
        syntax: '-- Good: Est rows ~ Actual rows\n-- Bad: Seq Scan chosen when Actual = 2 rows vs Est = 500,000 (run ANALYZE!)',
        keyRules: ['Sequential Scans legitimately beat Index Scans once query selectivity exceeds ~`10–20%` of heap pages (unless Index-Only!)', 'Check `Estimated vs Actual rows` FIRST inside `EXPLAIN ANALYZE`', 'Run `ANALYZE` after bulk data loads cleanly'],
        commonMistakes: ['Assuming every `Seq Scan` in `EXPLAIN` is a bug (for tiny 50-row tables or 80%-match filters, `Seq Scan` IS optimal!)', 'Multiplying independent column selectivities blindly (`city="NYC" AND state="NY"`) cleanly underestimating rows!'],
        terminology: [
          { term: 'Selectivity', definition: 'Estimated fraction (`0.0..1.0`) of table rows surviving a filter predicate.' },
          { term: 'Correlated Statistics', definition: 'Extended multi-column stats preventing `P(A) * P(B)` underestimates on linked columns (`zip` + `city`).' }
        ],
        code: `CREATE TABLE stats_hist (tier TEXT PRIMARY KEY, row_pct INT);\nINSERT INTO stats_hist VALUES ('Free', 92), ('Pro', 7), ('Enterprise', 1);\nSELECT tier, row_pct FROM stats_hist WHERE row_pct < 10 ORDER BY row_pct ASC;`,
        expectedOutput: `CREATE TABLE stats_hist (tier, row_pct)\nINSERT INTO stats_hist: 3 row(s) added.\nSELECT returned 2 row(s).`,
        lineByLine: [{ line: 'SELECT tier, row_pct FROM stats_hist WHERE row_pct < 10', explanation: 'Skewed histograms let CBO pick `Index Scan` for `Enterprise` (`1%`) while picking `Seq Scan` for `Free` (`92%`)!' }],
        exercise: {
          title: 'Select Scan Plan by Filter Selectivity',
          question: 'Create `scan_plans` (`id INT`, `sel_pct INT`, `plan TEXT`), insert `(1, 1, \'IndexScan\'), (2, 75, \'SeqScan\')`, and select optimal low-selectivity index case (`sel_pct = 1`).',
          requirements: ['Verify narrow `1%` predicate picks Index Scan cleanly'],
          starterCode: `-- Create scan_plans, seed 2 rows, select sel_pct = 1\n`,
          hint: 'Select `id, plan` where `sel_pct = 1`.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE scan_plans (id, sel_pct, plan)\nINSERT INTO scan_plans: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE scan_plans (id INT, sel_pct INT, plan TEXT);\nINSERT INTO scan_plans VALUES (1, 1, 'IndexScan'), (2, 75, 'SeqScan');\nSELECT id, plan FROM scan_plans WHERE sel_pct = 1;`,
          solutionExplanation: 'Shows selectivity-driven CBO switch between Index Seek and Sequential Scan.'
        },
        mcqs: [
          { q: 'Why does a healthy PostgreSQL/MySQL optimizer intentionally pick **`Seq Scan`** over **`Index Scan`** when `WHERE plan = "Free"` matches **85%** of rows?', opts: ['Index broken', 'Randomly jumping back-and-forth between B+Tree and Heap for 85% of rows costs MORE I/O than one clean sequential table sweep!', 'Too few CPUs', 'Bans strings'], ans: 1, exp: 'Sequential disk/RAM reads crush random lookups past ~15–25% selectivity.' },
          { q: 'First metric to inspect when diagnosing a terrible slow plan inside **`EXPLAIN ANALYZE`**?', opts: ['Query character length', '**`Estimated rows` vs `Actual rows`** (huge gaps indicate stale `ANALYZE` stats or unmodeled column correlations!)', 'Table name length', 'Timezone'], ans: 1, exp: 'Fix cardinality estimation BEFORE forcing fragile manual planner hints!' },
          { q: 'Classic independence assumption bug in `WHERE zip = "10001" AND state = "NY"` without multi-column statistics?', opts: ['Too fast', 'Optimizer multiplies `1/50000 * 1/50`, estimating ~`0` rows even though 100% of `10001` rows ARE in `NY`!', 'Ignores `AND`', 'Deletes rows'], ans: 1, exp: 'Postgres `CREATE STATISTICS (dependencies)` captures functional/correlated skew.' },
          { q: 'Why does **`EXPLAIN` alone** NOT show actual runtime bugs compared to **`EXPLAIN ANALYZE`** (or `EXPLAIN (ANALYZE, BUFFERS)`)?', opts: ['Same command', '`EXPLAIN` prints planner **guesses** without running the query; **`EXPLAIN ANALYZE` actually executes** it showing true loop times, rows, and buffer hits/disk spills!', 'Only works on `INSERT`', 'Hides joins'], ans: 1, exp: 'Remember: `EXPLAIN ANALYZE` on mutating `DELETE`/`UPDATE` runs the mutation unless wrapped inside `BEGIN; ... ROLLBACK;`!' },
          { q: 'In SSD cloud databases (`AWS EBS/NVMe`), why do modern PostgreSQL tuners lower `random_page_cost` from `4.0` down toward **`1.1`**?', opts: ['Disable indexes', 'SSDs serve random reads nearly as fast as sequential reads (unlike old spinning HDDs!), letting the planner appropriately prefer Indexes!', 'Increase WAL', 'Fix nulls'], ans: 1, exp: 'Matches hardware I/O characteristics accurately.' }
        ]
      },
      {
        id: 'dbms-backup-pitr-security',
        title: 'Backups, Point-in-Time Recovery (PITR) & Schema Migrations Zero-Downtime',
        chapterTitle: 'Chapter 3: Transactions & Recovery',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['Logical (pg_dump) vs Physical + WAL PITR', 'Restore-to-exact-second recovery', 'Expand-Contract zero-downtime migrations', 'Lock timeout guards on ALTER TABLE'],
        shortSummary: 'Protect databases with continuous WAL **Point-in-Time Recovery (PITR)** and deploy **Expand-and-Contract** migrations without locking checkout.',
        whyImportant: 'Nightly 2 AM snapshots still lose up to 24 hours of orders on an accidental `DROP TABLE` — continuous WAL archiving restores to `10:42:05 AM` cleanly!',
        realWorldUse: 'RDS/Cloud SQL PITR restores, Postgres `lock_timeout` migrations, and dual-write Expand-Contract rollouts.',
        explanation: [
          '**Logical backups (`pg_dump` / `mysqldump`)** export portable SQL/binary dumps (great for small DBs & cross-version upgrades). **Physical Base Backup + Continuous WAL Archiving (`PITR`)** replays exact archived WAL segments up to `target_time = "10:41:59"` right before a disastrous accidental `DELETE`!',
          'In production migrations, **`ALTER TABLE` acquiring `ACCESS EXCLUSIVE` lock queues behind long `SELECT` queries AND blocks EVERY new query behind itself**! Use `SET lock_timeout = "2s"` + **Expand-Contract** (add nullable col -> deploy code -> backfill in batches -> add `NOT NULL NOT VALID` -> validate cleanly!).'
        ],
        howItWorks: 'Backup safety rule #1: an **untested backup is not a backup** — schedule automated monthly restore drills into staging!',
        syntax: '-- Zero-downtime migration: SET lock_timeout = "2s";\n-- Expand (new col) -> Backfill batches -> Switch -> Contract (drop old)!',
        keyRules: ['Pair daily Physical Snapshots with continuous **WAL Archiving** for second-level **PITR**', 'Set explicit `lock_timeout` on EVERY `ALTER TABLE` migration so a blocked DDL never stalls the entire live API!', 'Test backup **RESTORES** regularly in isolated environments (measure actual `RTO` and `RPO`!)'],
        commonMistakes: ['Running `ALTER TABLE orders ...` during peak traffic without `lock_timeout` (`lock-queue pileup` crashes whole site!)', 'Backing up cleanly nightly while never testing `pg_restore` until an actual production crash occurs'],
        terminology: [
          { term: 'PITR (Point-in-Time Recovery)', definition: 'Restoring physical base snapshot + replaying archived WAL logs strictly up to exact pre-incident timestamp.' },
          { term: 'RPO vs RTO', definition: 'Recovery Point Objective (max tolerable data loss window) vs Recovery Time Objective (max restore duration).' }
        ],
        code: `CREATE TABLE migrations_log (step_no INT PRIMARY KEY, phase TEXT, downtime_ms INT);\nINSERT INTO migrations_log VALUES (1, 'Expand_AddCol', 0), (2, 'Backfill_Batch', 0), (3, 'Contract_DropOld', 0);\nSELECT step_no, phase FROM migrations_log WHERE downtime_ms = 0 ORDER BY step_no ASC;`,
        expectedOutput: `CREATE TABLE migrations_log (step_no, phase, downtime_ms)\nINSERT INTO migrations_log: 3 row(s) added.\nSELECT returned 3 row(s).`,
        lineByLine: [{ line: 'WHERE downtime_ms = 0 ORDER BY step_no ASC;', explanation: 'Expand-and-Contract decomposes breaking renames/splits into three zero-downtime phases!' }],
        exercise: {
          title: 'Track Backup RPO Compliance Check',
          question: 'Create `backup_jobs` (`id INT`, `mode TEXT`, `rpo_sec INT`), insert `(1, \'NightlyDump\', 86400), (2, \'PITR_WAL\', 5)`, and select compliant backups (`rpo_sec <= 60`).',
          requirements: ['Filter low-RPO PITR recovery configuration cleanly'],
          starterCode: `-- Create backup_jobs, insert 2 modes, select rpo_sec <= 60\n`,
          hint: 'Only `PITR_WAL` achieves `<= 60` second RPO cleanly.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE backup_jobs (id, mode, rpo_sec)\nINSERT INTO backup_jobs: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE backup_jobs (id INT, mode TEXT, rpo_sec INT);\nINSERT INTO backup_jobs VALUES (1, 'NightlyDump', 86400), (2, 'PITR_WAL', 5);\nSELECT id, mode FROM backup_jobs WHERE rpo_sec <= 60;`,
          solutionExplanation: 'Continuous WAL streaming drops data-loss window from 24 hours down to seconds.'
        },
        mcqs: [
          { q: 'Why does a daily 2 AM **`pg_dump`** fail strict fintech recovery needs, solved by **Base Snapshot + Continuous WAL Archiving (`PITR`)**?', opts: ['Dumps forbid `INT`', 'Nightly dumps lose up to **24 hours (`RPO`)** of transactions; **PITR** replays WAL logs cleanly up to the exact second before an incident!', 'Dumps corrupt schemas', 'WAL compresses 100x'], ans: 1, exp: 'Every committed write sits safely in archived WAL segments.' },
          { q: 'Silent production outage when running `ALTER TABLE orders ADD CONSTRAINT ...` behind one 30-second analytics `SELECT`?', opts: ['No outage', '`ALTER` requests **`ACCESS EXCLUSIVE`** lock, waits on the analytics `SELECT`, AND **blocks ALL arriving checkout `SELECT`/`INSERT`s** behind its queue!', 'Deletes `orders`', 'Kills Postgres'], ans: 1, exp: 'ALWAYS set `SET lock_timeout = "2s"` + wrap migrations cleanly!' },
          { q: 'Safe **Zero-Downtime** strategy renaming column `user_name -> username` across active rolling servers?', opts: ['`ALTER TABLE RENAME COLUMN` directly', '**Expand-Contract**: add `username`, dual-write old & new, backfill old rows, deploy reads to `username`, then drop `user_name`!', 'Stop app 10 mins', 'Use `VIEW` only'], ans: 1, exp: 'Old and new app binaries run simultaneously with zero crashes!' },
          { q: 'Exact difference between **`RPO`** and **`RTO`**?', opts: ['Identical', '**`RPO` = max acceptable lost data time** (e.g. `< 5s`); **`RTO` = max acceptable downtime duration to restore** (e.g. `< 15m`)!', '`RTO` is backup size', '`RPO` is CPU %'], ans: 1, exp: 'Both drive backup & multi-AZ architecture choices.' },
          { q: 'Why can **`pg_dump` / `mysqldump --single-transaction`** capture consistent backups WITHOUT locking live writers?', opts: ['Stops traffic', 'Opens one **MVCC Repeatable Read snapshot** at `t = 0`, exporting every table cleanly as of `t = 0`!', 'Reads RAM only', 'Uses `READ UNCOMMITTED`'], ans: 1, exp: 'MVCC isolates snapshot exports without pausing production!' }
        ]
      },
      {
        id: 'dbms-2pl-deadlocks-mvcc',
        title: 'Concurrency Protocols: Strict 2PL, Wait-For Deadlocks & MVCC',
        chapterTitle: 'Chapter 3: Transactions & Recovery',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Shared (S) vs Exclusive (X) locks', 'Strict Two-Phase Locking (2PL)', 'Wait-For Graph Deadlock detection & Wait-Die', 'MVCC Writers never block Readers!'],
        shortSummary: 'Compare Pessimistic **Strict 2PL** lock-waits & deadlocks against optimistic **MVCC** where readers never block writers.',
        whyImportant: 'Pure 2PL blocks every reader behind uncommitted writers; MVCC unlocks massive mixed read/write web scalability.',
        realWorldUse: 'PostgreSQL MVCC `xmin/xmax` tuples, InnoDB Wait-For deadlock detector, and timestamp ordering.',
        explanation: [
          '**Two-Phase Locking (2PL)** separates a **Growing Phase** (acquiring S/X locks, releasing none!) from a **Shrinking Phase**. **Strict 2PL** holds ALL **Exclusive (`X`) locks** cleanly until `COMMIT` / `ROLLBACK` to prevent dirty cascading aborts!',
          '**MVCC (`Multi-Version Concurrency Control`)** appends a fresh row version tagged `[xmin, xmax]` on writes instead of overwriting in place — readers read matching committed snapshots cleanly so **Readers NEVER block Writers, and Writers NEVER block Readers**!'
        ],
        howItWorks: 'Deadlock defense: either build a **Wait-For Graph** hunting cycles (`abort youngest txn`), OR lock resources in strict ascending ID order, OR use timestamp prevention (`Wait-Die` / `Wound-Wait`).',
        syntax: '-- Strict 2PL: hold X-locks until COMMIT!\n-- MVCC: readers read committed version < snap_id without S-locks!',
        keyRules: ['Hold Exclusive `X` locks until transaction end (**Strict 2PL**) to prevent Cascading Rollbacks', 'Acquire row locks in deterministic ascending PK order to eliminate AB-BA Deadlocks', 'Remember MVCC trades extra version storage + **Vacuum/GC cleanup** for non-blocking reads!'],
        commonMistakes: ['Releasing an `X` lock early mid-transaction (Cascading Rollback disaster if transaction later aborts!)', 'Keeping long-running idle-in-transaction MVCC snapshots open (blocks Vacuum from reclaiming dead row bloat!)'],
        terminology: [
          { term: 'Strict 2PL', definition: 'Locking protocol holding all Exclusive write locks until `COMMIT`/`ROLLBACK` to guarantee strict recoverability.' },
          { term: 'Wait-For Graph', definition: 'Directed cycle detector where edge `T1 -> T2` means `T1` blocks waiting for a lock held by `T2`.' }
        ],
        code: `CREATE TABLE mvcc_versions (row_id INT, xmin INT, xmax INT, val TEXT);\nINSERT INTO mvcc_versions VALUES (1, 10, 25, 'v1_old'), (1, 25, 9999, 'v2_committed');\nSELECT row_id, val FROM mvcc_versions WHERE xmin = 10;`,
        expectedOutput: `CREATE TABLE mvcc_versions (row_id, xmin, xmax, val)\nINSERT INTO mvcc_versions: 2 row(s) added.\nSELECT returned 1 row(s).`,
        lineByLine: [{ line: 'SELECT row_id, val FROM mvcc_versions WHERE xmin = 10;', explanation: 'Concurrent reader snapshot `< 25` cleanly sees `v1_old` (`xmin=10, xmax=25`) with ZERO lock blocking on `v2`!' }],
        exercise: {
          title: 'Query Committed Active MVCC Tuple',
          question: 'Create `row_vers` (`id INT`, `xmin INT`, `xmax INT`, `name TEXT`), insert `(1, 5, 18, \'Draft\'), (1, 18, 99999, \'Live\')`, and query live visible tuple `WHERE xmax = 99999`.',
          requirements: ['Select latest open-ended MVCC version cleanly'],
          starterCode: `-- Create row_vers, insert 2 versions, select xmax = 99999\n`,
          hint: 'Only version `18..99999` (`Live`) remains active.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE row_vers (id, xmin, xmax, name)\nINSERT INTO row_vers: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE row_vers (id INT, xmin INT, xmax INT, name TEXT);\nINSERT INTO row_vers VALUES (1, 5, 18, 'Draft'), (1, 18, 99999, 'Live');\nSELECT id, name FROM row_vers WHERE xmax = 99999;`,
          solutionExplanation: 'Demonstrates append-new-version semantics avoiding in-place reader lock stalls.'
        },
        mcqs: [
          { q: 'Core scalability superpower of **MVCC** compared to traditional **Strict 2PL** locking?', opts: ['Uses 0 bytes disk', '**Readers NEVER block Writers and Writers NEVER block Readers** via immutable snapshot versions!', 'Never deadlocks on `UPDATE`', 'Skips `COMMIT`'], ans: 1, exp: 'Note two writers touching the SAME row still wait/serialize via row locks!' },
          { q: 'Disaster if a 2PL database releases an **Exclusive (`X`) write lock** early BEFORE `COMMIT`?', opts: ['Faster disk', '**Cascading Rollbacks / Dirty Reads**: if `T2` reads `T1`’s early-unlocked edit and `T1` subsequently `ROLLBACK`s, `T2` committed corrupt phantom state!', 'Smaller WAL', 'More indexes'], ans: 1, exp: 'Strict 2PL prevents cascading aborts cleanly.' },
          { q: 'Operational downside of PostgreSQL-style **Append-in-Heap MVCC** requiring background **Autovacuum**?', opts: ['No SQL joins', 'Every `UPDATE`/`DELETE` leaves **dead old row versions** inside heap pages until Vacuum reclaims space!', 'Locks tables permanently', 'Breaks `ORDER BY`'], ans: 1, exp: 'Oracle/MySQL InnoDB keep old versions in separate Rollback/Undo segments instead.' },
          { q: 'What detects circular wait cycles (`T1 waits on T2`, `T2 waits on T1`) inside locking engines?', opts: ['Bloom Filter', '**Wait-For Graph cycle detection** (aborting victim with fewest undo writes) or lock timeouts!', 'Consistent Hashing', '2-Phase Commit'], ans: 1, exp: 'Cycle breaks restore progress immediately.' },
          { q: 'Difference between **`Wait-Die`** (non-preemptive) and **`Wound-Wait`** (preemptive) timestamp deadlock prevention?', opts: ['Identical', 'Wait-Die: **older waits, younger aborts**; Wound-Wait: **older wounds/aborts younger, younger waits** — BOTH strictly avoid cycles!', 'Younger always wins', 'Random victim'], ans: 1, exp: 'Wound-Wait avoids repeated starvation retries by letting older transactions force progress.' }
        ]
      }
    ]
  },
  {
    id: 'dbms-m4-oltp-distributed',
    title: 'Module 4: OLTP vs OLAP Columnar, Partitioning & Distributed 2PC',
    description: 'Master OLTP Row Stores vs OLAP Columnar Compression, Horizontal Sharding vs Partitioning, 2-Phase Commit (2PC), and CAP/Spanner.',
    topics: [
      {
        id: 'dbms-oltp-olap',
        title: 'Row Store (OLTP) vs Columnar Store (OLAP) & ETL Pipelines',
        chapterTitle: 'Chapter 4: Analytical & Distributed DBMS',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['N-ary Row Store vs Columnar Decomposition', 'RLE / Dictionary / Bit-Pack compression', 'Late Materialization & SIMD scans', 'HTAP & CDC pipelines'],
        shortSummary: 'Contrast transactional **Row Stores (`OLTP`)** with **Columnar Stores (`OLAP`)** that scan 100x fewer bytes on wide analytical aggregations.',
        whyImportant: 'Summing 1 column (`revenue`) across a 100-column, 1-billion-row Parquet/ClickHouse table skips 99 columns of disk I/O completely!',
        realWorldUse: 'ClickHouse, DuckDB, Snowflake, BigQuery, Apache Parquet, and CDC analytics sinks.',
        explanation: [
          '**Row Stores** (`Postgres, InnoDB`) lay `[col1, col2, ..., col50]` sequentially per row -> 1 write touches 1 contiguous slot (**OLTP winner**!).',
          '**Column Stores** (`Parquet, ClickHouse, BigQuery`) pack all `revenue[]` values contiguously together! Uniform types unlock extreme compression (**Run-Length Encoding**, **Dictionary Coding**, **Delta Encoding**) + **Late Materialization** filtering masks before touching remaining columns!'
        ],
        howItWorks: 'Selecting `SUM(price)` on a 40-column 1 TB table reads ONLY the `price` column chunk (~15 GB compressed -> 2 seconds vs minutes!).',
        syntax: '-- OLTP: SELECT * FROM orders WHERE id = 42;\n-- OLAP: SELECT region, SUM(cents) FROM orders GROUP BY region;',
        keyRules: ['Keep user-facing transactional CRUD (`INSERT/UPDATE` single rows) in **OLTP Row Stores**', 'Export heavy BI aggregates/scans via CDC onto **Columnar OLAP / Parquet** stores', 'Sort columnar Parquet tables by common filter keys (`date, country`) to maximize **Zone Map Min/Max Row-Group skipping**!'],
        commonMistakes: ['Deleting/updating 1 single row frequently inside immutable Columnar Parquet files (slow file rewrites!)', 'Running 10-million-row `SELECT SUM(...)` analytics queries straight against live OLTP Postgres primaries'],
        terminology: [
          { term: 'Zone Map (Min/Max Skip)', definition: 'Storing min/max bounds per columnar block (`64K rows`) so queries skip non-matching blocks with zero decompression.' },
          { term: 'Late Materialization', definition: 'Evaluating columnar `WHERE` bitmasks directly on compressed codes before reconstructing matching full rows.' }
        ],
        code: `CREATE TABLE olap_sales (id INT PRIMARY KEY, region TEXT, cents INT);\nINSERT INTO olap_sales VALUES (1, 'NA', 5000), (2, 'EU', 7500), (3, 'NA', 3000);\nSELECT region, SUM(cents) AS rev FROM olap_sales GROUP BY region ORDER BY rev DESC;`,
        expectedOutput: `CREATE TABLE olap_sales (id, region, cents)\nINSERT INTO olap_sales: 3 row(s) added.\nSELECT returned 2 row(s).`,
        lineByLine: [{ line: 'SELECT region, SUM(cents) AS rev FROM olap_sales GROUP BY region', explanation: 'Columnar OLAP touches strictly `region[]` and `cents[]` vectors, skipping all 40 unused columns!' }],
        exercise: {
          title: 'OLAP High-Value Region Aggregation',
          question: 'Create `events_olap` (`id INT`, `tier TEXT`, `ms INT`), seed `(1, \'Pro\', 10), (2, \'Pro\', 20), (3, \'Free\', 50)`, and compute `SUM(ms) AS total_ms` grouped by `tier` ordered `total_ms DESC`.',
          requirements: ['Group analytical column aggregate cleanly'],
          starterCode: `-- Create events_olap, seed 3 rows, group by tier ORDER BY total_ms DESC\n`,
          hint: 'Free = 50, Pro = 30 -> returns 2 grouped rows.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE events_olap (id, tier, ms)\nINSERT INTO events_olap: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE events_olap (id INT, tier TEXT, ms INT);\nINSERT INTO events_olap VALUES (1, 'Pro', 10), (2, 'Pro', 20), (3, 'Free', 50);\nSELECT tier, SUM(ms) AS total_ms FROM events_olap GROUP BY tier ORDER BY total_ms DESC;`,
          solutionExplanation: 'Models column-oriented grouping over dense numeric measures.'
        },
        mcqs: [
          { q: 'Why do **Columnar OLAP engines** (`ClickHouse, DuckDB, Parquet`) compress disk size 5x–15x better than OLTP Row Stores?', opts: ['Smaller headers', 'Every block stores identical-type homogeneous columns (e.g. `country = "US"` repeated 100k times -> **RLE & Dictionary encoding**)!', 'Drops indexes', 'Truncates floats'], ans: 1, exp: 'Mixing dates, ints, and long strings row-by-row prevents clean vector compression.' },
          { q: 'Why are **Column Stores** TERRIBLE for `UPDATE users SET last_login = NOW() WHERE id = 42` single-row updates?', opts: ['No `WHERE` clause', 'Updating 1 row must seek or rewrite 30 separate disjoint compressed column chunks across storage!', 'Lacks integers', 'No joins'], ans: 1, exp: 'Row stores write 1 row in 1 single contiguous page slot!' },
          { q: 'Optimization skipping entire 100,000-row **Parquet / ORC blocks** whenever `WHERE ts > "2026-05-01"` exceeds a block’s stored `max_ts`?', opts: ['B+Tree seek', '**Zone Maps (Min/Max Data Skipping)**', 'Hash Join', 'Bloom Delete'], ans: 1, exp: 'Zero decompression cost on non-overlapping blocks!' },
          { q: 'Meaning of **Late Materialization** inside vectorized OLAP engines?', opts: ['Delays backups', 'Runs filter predicates directly against **compressed columns** to produce matching bitmasks before stitching final output columns!', 'Writes slow rows', 'Disables WAL'], ans: 1, exp: 'Minimizes RAM copies for filtered-out rows.' },
          { q: 'Standard production pipeline syncing live OLTP Postgres/MySQL changes cleanly into OLAP warehouses without heavy `SELECT *` batch dumps?', opts: ['Hourly CSV emails', '**Change Data Capture (`CDC` via Debezium streaming Postgres WAL / MySQL binlog)**!', 'Shared SQLite', 'Triggers writing to browser'], ans: 1, exp: 'Near-real-time zero-query-load replication.' }
        ]
      },
      {
        id: 'dbms-distributed-2pc-raft',
        title: 'Distributed DBMS: 2-Phase Commit (2PC), Consensus (Raft) & Sharding',
        chapterTitle: 'Chapter 4: Analytical & Distributed DBMS',
        difficulty: 'Advanced',
        estimatedMinutes: 17,
        subtopics: ['2-Phase Commit Prepare / Commit blocking flaw', 'Consensus Raft / Paxos Quorum resilience', 'Range vs Hash Sharding hotspots', 'Cross-shard join avoidance'],
        shortSummary: 'Understand how distributed databases coordinate atomic commits (**2PC**), fault-tolerant leader replication (**Raft**), and horizontal **Sharding**.',
        whyImportant: 'Naive **2PC** stalls indefinitely if the Coordinator crashes right after participants vote `YES` — Raft/Replicated Coordinators solve blocking cleanly!',
        realWorldUse: 'CockroachDB / Google Spanner (`Raft + 2PC`), Vitess MySQL sharding, and Citus PostgreSQL.',
        explanation: [
          '**2-Phase Commit (`2PC`)**: Phase 1 (`Prepare`) asks shards to lock & WAL-log (`Vote YES/NO`); Phase 2 (`Commit/Abort`) finalizes. **Blocking Flaw**: if Coordinator crashes right between Phase 1 and Phase 2, participants holding `YES` locks stay stuck uncertain until Coordinator recovers!',
          '**Raft Consensus** replicates commit decisions across a **`2F + 1` quorum** (`3` or `5` nodes), electing a new Leader automatically if one crashes without losing committed writes!'
        ],
        howItWorks: 'Hash sharding spreads sequential inserts evenly across shards (no hot tail shard!) while Range sharding accelerates `BETWEEN` range scans cleanly.',
        syntax: '// Quorum W + R > N guarantees overlap of latest committed write!',
        keyRules: ['Avoid cross-shard distributed joins in hot OLTP loops — co-locate entities by `tenant_id` shard key!', 'Pick Hash Sharding to prevent write-head hotspots on monotonic timestamps/IDs', 'Pair 2PC Coordinator state onto a Raft-replicated log (`Spanner/CockroachDB`) to avoid single-node 2PC coordinator blocking'],
        commonMistakes: ['Sharding by low-cardinality booleans or monotonic timestamps cleanly concentrating 100% of writes onto 1 hot shard!', 'Running multi-shard 2PC locks over unreliable WAN latency inside critical user paths without timeouts'],
        terminology: [
          { term: '2-Phase Commit (2PC)', definition: 'Atomic distributed commit protocol (`Prepare` -> `Commit`) vulnerable to blocking on single-coordinator crash.' },
          { term: 'Quorum Overlap (W + R > N)', definition: 'Ensuring read and write replica majorities intersect on at least 1 up-to-date node.' }
        ],
        code: `CREATE TABLE shards_meta (shard_id INT PRIMARY KEY, key_range TEXT, primary_node TEXT);\nINSERT INTO shards_meta VALUES (1, 'tenants_0_999', 'node-us-1'), (2, 'tenants_1000_1999', 'node-us-2');\nSELECT shard_id, primary_node FROM shards_meta WHERE shard_id = 2;`,
        expectedOutput: `CREATE TABLE shards_meta (shard_id, key_range, primary_node)\nINSERT INTO shards_meta: 2 row(s) added.\nSELECT returned 1 row(s).`,
        lineByLine: [{ line: 'SELECT shard_id, primary_node FROM shards_meta WHERE shard_id = 2;', explanation: 'Routes tenant queries strictly to their co-located shard without scatter-gather fanout!' }],
        exercise: {
          title: 'Verify Co-Located Tenant Routing Table',
          question: 'Create `tenant_shards` (`t_id INT`, `shard INT`, `region TEXT`), seed `(10, 1, \'EU\'), (20, 2, \'US\')`, and route tenant `20` cleanly.',
          requirements: ['Filter strictly by co-located shard key `t_id = 20`'],
          starterCode: `-- Create tenant_shards, seed 2 tenants, query t_id = 20\n`,
          hint: 'Select `shard, region` where `t_id = 20`.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE tenant_shards (t_id, shard, region)\nINSERT INTO tenant_shards: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE tenant_shards (t_id INT, shard INT, region TEXT);\nINSERT INTO tenant_shards VALUES (10, 1, 'EU'), (20, 2, 'US');\nSELECT shard, region FROM tenant_shards WHERE t_id = 20;`,
          solutionExplanation: 'Tenant-key co-location keeps joins local within 1 shard instead of cross-network 2PC!'
        },
        mcqs: [
          { q: 'Classic blocking vulnerability in single-coordinator **2-Phase Commit (`2PC`)**?', opts: ['Drops rows', 'If Coordinator crashes right after Shard A and B both lock rows & vote `YES`, **participants CANNOT safely commit or abort until Coordinator returns**!', 'No locks used', 'Only works in SQLite'], ans: 1, exp: 'CockroachDB / Spanner fix this by replicating coordinator logs via Raft/Paxos.' },
          { q: 'Minimum cluster size in **Raft / Paxos** consensus to tolerate `1` complete server crash automatically?', opts: ['2 servers', '**3 servers** (majority quorum = `2` can elect leader and commit safely!)', '4 servers', '1 server'], ans: 1, exp: 'A 2-node cluster loses strict majority (`2/2`) on 1 crash; always deploy odd `2F + 1`!' },
          { q: 'Why does **Range Sharding** by `created_at` date create a severe write bottleneck in distributed time-series DBs?', opts: ['No compression', '100% of current live writes land on the SINGLE newest-date shard while older shards sit idle!', 'Breaks `SELECT`', 'Stops backups'], ans: 1, exp: 'Hash sharding spreads live writes evenly across all shards!' },
          { q: 'Replication formula **`N = 5, W = 3, R = 3`**: why are stale reads structurally prevented (`W + R > N`)?', opts: ['Encrypts packets', 'Any `3`-node read quorum MUST overlap any `3`-node write quorum on **at least 1 node holding the latest write**!', 'Uses 2PC', 'Runs in `O(1)`'], ans: 1, exp: 'Pigeonhole principle guarantees intersection!' },
          { q: 'Best practice designing schemas for **horizontally sharded** Postgres (`Citus`) or MySQL (`Vitess`)?', opts: ['Shard randomly per table', 'Pick a **shared Distribution/Co-location Key (`tenant_id`)** so multi-table `JOIN`s execute locally inside 1 single shard!', 'Turn off indexes', 'Use `CROSS JOIN`'], ans: 1, exp: 'Avoids expensive cross-network scatter-gather joins.' }
        ]
      },
      {
        id: 'dbms-security-catalog-views',
        title: 'System Catalogs, Query Views, Roles (RBAC) & SQL Injection Internals',
        chapterTitle: 'Chapter 4: Analytical & Distributed DBMS',
        difficulty: 'Beginner',
        estimatedMinutes: 14,
        subtopics: ['System Catalog tables (pg_class / information_schema)', 'Views vs Materialized Views refresh', 'Least-Privilege DCL Grants', 'AST Parse-Tree SQL Injection immunity'],
        shortSummary: 'Explore how DBMS metadata lives in self-describing **System Catalogs**, enforce **Least-Privilege RBAC**, and understand why Prepared Statements stop SQL Injection at the parser AST!',
        whyImportant: 'Prepared Statements separate SQL grammar parsing from bound parameter literals inside the engine, making SQLi structurally impossible.',
        realWorldUse: 'Migration tools inspecting `information_schema`, multi-tenant RBAC roles, and parameterized drivers.',
        explanation: [
          'Every DBMS stores tables, column types, indexes, and locks inside its own relational **System Catalog** (`pg_catalog`, `information_schema`, `sqlite_master`), enabling schema inspection via regular SQL!',
          '**Prepared Statements (`PREPARE / EXECUTE`)** compile the SQL syntax tree ONCE with typed placeholders (`$1, ?`). Even if `$1` contains `"1 OR 1=1; DROP TABLE"`, the DBMS treats it strictly as a literal data value — **never SQL syntax**!'
        ],
        howItWorks: 'Parse SQL template -> Build AST & optimize plan -> Bind parameter values directly into AST leaf literal slots.',
        syntax: '-- Prepared binding stops SQLi at AST parse boundary ($1 is strictly data, never syntax!)',
        keyRules: ['ALWAYS bind untrusted inputs via Prepared Statements (`?`, `$1`)', 'Never grant superuser DB credentials to public web API pools', 'Inspect `information_schema` / `pg_stat_*` cleanly to audit unused indexes & schema drift'],
        commonMistakes: ['String-interpolating `ORDER BY ${col}` cleanly thinking Prepared Statements bind column/table identifiers (they ONLY bind **values** — use strict allowlists for identifiers!)', 'Escaping quotes manually instead of parameterized queries'],
        terminology: [
          { term: 'System Catalog (Data Dictionary)', definition: 'Self-describing internal DBMS metadata tables recording schemas, columns, constraints, and permissions.' },
          { term: 'AST Parameter Binding', definition: 'Attaching user data strictly into value leaf slots AFTER SQL grammar parsing completes.' }
        ],
        code: `CREATE TABLE catalog_demo (tbl_name TEXT, owner_role TEXT, indexed INT);\nINSERT INTO catalog_demo VALUES ('users', 'app_rw', 1), ('audit_log', 'sec_ro', 1);\nSELECT tbl_name, owner_role FROM catalog_demo WHERE indexed = 1 ORDER BY tbl_name ASC;`,
        expectedOutput: `CREATE TABLE catalog_demo (tbl_name, owner_role, indexed)\nINSERT INTO catalog_demo: 2 row(s) added.\nSELECT returned 2 row(s).`,
        lineByLine: [{ line: 'SELECT tbl_name, owner_role FROM catalog_demo WHERE indexed = 1', explanation: 'Models querying relational metadata inside `information_schema` / `pg_class`.' }],
        exercise: {
          title: 'RBAC Table Permission Registry Query',
          question: 'Create `rbac_grants` (`id INT`, `role_name TEXT`, `can_drop INT`), seed `(1, \'api_user\', 0), (2, \'dba_admin\', 1)`, and select strictly non-destructive roles (`can_drop = 0`).',
          requirements: ['Audit least-privilege operational accounts cleanly'],
          starterCode: `-- Create rbac_grants, seed 2 roles, select can_drop = 0\n`,
          hint: 'Filter `WHERE can_drop = 0;` (`1 row(s)`).',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE rbac_grants (id, role_name, can_drop)\nINSERT INTO rbac_grants: 2 row(s) added.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE rbac_grants (id INT, role_name TEXT, can_drop INT);\nINSERT INTO rbac_grants VALUES (1, 'api_user', 0), (2, 'dba_admin', 1);\nSELECT id, role_name FROM rbac_grants WHERE can_drop = 0;`,
          solutionExplanation: 'Verifies application runtime roles exclude dangerous `DROP` / DDL privileges.'
        },
        mcqs: [
          { q: 'Why do **Prepared Statements (`WHERE email = $1`)** defeat SQL Injection cleanly regardless of weird Unicode quotes?', opts: ['Regex strips `OR`', 'DBMS parses & compiles the **SQL AST FIRST** with `$1` as an opaque value node — `$1` can NEVER alter grammar structure!', 'Base64 encodes input', 'Blocks strings'], ans: 1, exp: 'Syntax and data stay strictly isolated.' },
          { q: 'One place **Prepared Statements CANNOT parameterize directly**, requiring a strict server **allowlist** instead?', opts: ['Strings in `WHERE`', 'Dynamic **table names, column names (`ORDER BY ${col}`), or `ASC`/`DESC` keywords**!', 'Integers in `LIMIT`', 'Numbers in `SET`'], ans: 1, exp: 'Query structure (`FROM`, `ORDER BY` identifier) must be known before AST compilation!' },
          { q: 'What internal DBMS feature lets `pg_dump`, ORMs, and SQL tools inspect every table and column using ordinary `SELECT` queries?', opts: ['External XML files', '**System Catalog (`information_schema` / `pg_catalog`)** storing metadata as relational tables!', 'NoSQL cache', 'ENV vars'], ans: 1, exp: 'Databases manage their own metadata relationally!' },
          { q: 'Principle of Least Privilege for a public web backend’s PostgreSQL/MySQL login role?', opts: ['Use `postgres` / `root`', 'Grant strictly **`SELECT, INSERT, UPDATE, DELETE`** on app tables (with `DROP` / `ALTER` reserved solely for CI migrations)!', 'Read-only forever', 'No password in VPC'], ans: 1, exp: 'Limits blast radius even if an app bug triggers accidental deletes/truncates.' },
          { q: 'Does a standard **`VIEW`** prevent SQL Injection automatically if your backend builds `"SELECT * FROM view WHERE id = " + rawInput`?', opts: ['Yes, Views stop SQLi', '**No!** String concatenation STILL injects `WHERE` predicates — always parameterize View queries too!', 'Only in MySQL', 'Views reject `WHERE`'], ans: 1, exp: 'Views control schema/column visibility, never raw query string concatenation!' }
        ]
      }
    ]
  },
  {
    id: 'dbms-m5-projects-interview',
    title: 'Module 5: DBMS Architecture Interviews & Live Schema Projects',
    description: 'Synthesize ACID, Indexing, MVCC, and Normalization interviews alongside live SQL DBMS storage & transaction projects.',
    topics: [
      {
        id: 'dbms-interview-prep',
        title: 'Top DBMS Interview Questions (B+Trees, ACID/WAL, MVCC, Isolation, OLAP)',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Advanced',
        estimatedMinutes: 20,
        subtopics: ['B+Tree vs Hash vs LSM choices', 'ARIES WAL recovery mechanics', 'Isolation anomalies & Write Skew', '3NF vs pragmatic denormalization'],
        shortSummary: 'Synthesize deep DBMS internals across physical page structures, ARIES recovery, concurrency protocols, and OLTP/OLAP tradeoffs.',
        whyImportant: 'Principal backend & database interviews ask *how the engine itself works under the hood*, not just `SELECT` syntax.',
        realWorldUse: 'Senior backend design interviews, database selection reviews, and incident debugging.',
        explanation: [
          'Key interview pillars: (1) **B+Trees** (`<= 4` page hops + linked leaves) vs **LSM** (sequential writes + Tombstones + Compaction); (2) **ARIES WAL** (`STEAL + NO-FORCE` -> Analysis, Redo, Undo); (3) **MVCC** (non-blocking snapshot reads vs Vacuum); (4) **Write Skew** (`SERIALIZABLE` or `FOR UPDATE`).',
          'Combine 3NF correctness with targeted read performance via covering indexes, views, and separated OLAP warehouses.'
        ],
        howItWorks: 'Demonstrates clean multi-table reporting over normalized storage structures.',
        syntax: '-- Normalized 3NF tables + Covering/Composite B+Tree indexing + Strict WAL durability!',
        keyRules: ['State exact anomaly per Isolation Level cleanly', 'Tie B+Tree leaf sizes back to 4KB–16KB SSD pages', 'Explain WHY `WAL` makes `NO-FORCE` commits durable without random data-page flushes'],
        commonMistakes: ['Claiming `REPEATABLE READ` Snapshot Isolation stops Write Skew (`SERIALIZABLE` / `FOR UPDATE` required!)', 'Confusing ACID Consistency with CAP Consistency'],
        terminology: [
          { term: 'Doublewrite Buffer', definition: 'InnoDB safeguard protecting against torn 16 KB pages when OS crashes mid-write across 4 KB disk sectors.' },
          { term: 'Visibility Map', definition: 'Postgres bitmask per heap page enabling fast Index-Only Scans when all tuples on a page are globally visible.' }
        ],
        code: `SELECT u.plan, COUNT(o.id) AS orders_cnt, SUM(o.total) AS revenue\nFROM users u\nINNER JOIN orders o ON o.user_id = u.id\nWHERE o.status = 'paid'\nGROUP BY u.plan\nORDER BY revenue DESC;`,
        expectedOutput: `SELECT returned 2 row(s).`,
        lineByLine: [{ line: 'WHERE o.status = \'paid\' GROUP BY u.plan', explanation: 'Aggregates normalized orders per plan cleanly using index-friendly pre-filtering.' }],
        exercise: {
          title: 'Normalized Plan Tier Revenue Audit',
          question: 'Create `tiers` (`id INT`, `label TEXT`) and `invoices` (`id INT`, `tier_id INT`, `amt INT`, `paid INT`), seed `(1, \'Pro\'), (2, \'Team\')` and `(1, 1, 50, 1), (2, 2, 200, 1), (3, 2, 90, 0)`, join `paid = 1` rows summing `amt` per `label` descending.',
          requirements: ['Pre-filter `paid = 1` cleanly prior to `GROUP BY t.label`'],
          starterCode: `-- Create tiers & invoices, seed rows, sum paid=1 per label DESC\n`,
          hint: 'End with `ORDER BY total DESC;`.',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE tiers (id, label)\nCREATE TABLE invoices (id, tier_id, amt, paid)\nINSERT INTO tiers: 2 row(s) added.\nINSERT INTO invoices: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE tiers (id INT, label TEXT);\nCREATE TABLE invoices (id INT, tier_id INT, amt INT, paid INT);\nINSERT INTO tiers VALUES (1, 'Pro'), (2, 'Team');\nINSERT INTO invoices VALUES (1, 1, 50, 1), (2, 2, 200, 1), (3, 2, 90, 0);\nSELECT t.label, SUM(i.amt) AS total FROM tiers t INNER JOIN invoices i ON i.tier_id = t.id WHERE i.paid = 1 GROUP BY t.label ORDER BY total DESC;`,
          solutionExplanation: 'Unites normalized 3NF schema, pre-group filtering, and descending rank cleanly.'
        },
        mcqs: [
          { q: 'Why does **InnoDB** use a **Doublewrite Buffer** alongside its WAL Redo Log?', opts: ['Doubles speed', 'If a crash occurs mid-write of a 16 KB page across 4 KB hardware sectors (**torn page**), WAL Redo deltas cannot cleanly apply on corrupted half-pages without intact baseline pages!', 'Compression', 'Stores passwords'], ans: 1, exp: 'Protects against partial page writes during power loss.' },
          { q: 'Fastest isolation upgrade solving **Write Skew** without manually adding `SELECT ... FOR UPDATE` locks?', opts: ['`READ COMMITTED`', '**`ISOLATION LEVEL SERIALIZABLE`** (with client retry on `40001`!)', '`READ UNCOMMITTED`', 'Drop indexes'], ans: 1, exp: 'SSI catches disjoint-row conflict cycles automatically.' },
          { q: 'When does an **LSM-Tree (`RocksDB`)** outperform a **B+Tree (`InnoDB`)** dramatically?', opts: ['Point lookups with no cache', '**Write-heavy sequential ingestion streams** (turning random page writes into sequential WAL+MemTable appends!)', 'Inequality joins', 'Small 100-row tables'], ans: 1, exp: 'Write amplification is tiny relative to random in-place B+Tree page updates.' },
          { q: 'What guarantees a **Slotted Page** stays uncorrupted when `VACUUM` slides variable strings inside a page?', opts: ['Locks all servers', 'Only the internal page slot array updates — external B+Tree index `(page_id, slot_id)` pointers remain untouched!', 'Rebuilds all indexes', 'Stops WAL'], ans: 1, exp: 'Clean storage abstraction decoupling internal offsets from external TIDs.' },
          { q: 'Why does **PostgreSQL `COUNT(*)`** over 50M rows scan slowly compared to **ClickHouse**?', opts: ['No SQL `COUNT`', 'Postgres Row-Store MVCC must walk millions of heap/visibility pages checking per-row `xmin/xmax` visibility, whereas ClickHouse counts compressed sparse column metadata!', 'Postgres lacks RAM', 'ClickHouse drops rows'], ans: 1, exp: 'Row MVCC vs Columnar OLAP engine design.' }
        ]
      },
      {
        id: 'dbms-project-beginner-schema',
        title: 'Project 1 (Beginner): 3NF Hospital Shifts & On-Call Guard Schema',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Beginner',
        estimatedMinutes: 20,
        subtopics: ['3NF department separation', 'Active shift updates', 'Joined active coverage checks', 'Zero anomalies'],
        shortSummary: 'Build a clean 3NF hospital department and doctor shift schema eliminating update/deletion anomalies and querying live coverage.',
        whyImportant: 'Applies 3NF entity splitting and safe conditional updates cleanly in an intuitive real-world domain.',
        realWorldUse: 'Healthcare roster trackers, support escalation schedules, and incident on-call rotations.',
        explanation: ['Separating `wards` from `shifts` guarantees updating a ward floor never edits dozens of shift rows or deletes ward records when shifts clear.'],
        howItWorks: 'Creates normalized `wards` + `shifts`, updates status cleanly, and joins active coverage.',
        syntax: 'SELECT s.doc, w.ward_name FROM shifts s INNER JOIN wards w ON w.id = s.ward_id WHERE s.active = 1;',
        keyRules: ['Keep ward metadata separate from shift assignments (3NF)', 'Qualify joined columns cleanly', 'Verify active coverage count after shift updates'],
        commonMistakes: ['Repeating `ward_floor` directly on every shift row (update anomaly!)', 'Deleting sole shift record inside an unnormalized table'],
        terminology: [
          { term: 'Entity Separation', definition: 'Isolating reference tables (`wards`) from assignment event tables (`shifts`) per 3NF.' },
          { term: 'Update Guard', definition: 'Strict primary-key `WHERE` filter updating strictly 1 targeted shift record.' }
        ],
        code: `CREATE TABLE wards (id INT PRIMARY KEY, ward_name TEXT);\nCREATE TABLE shifts (id INT PRIMARY KEY, ward_id INT, doc TEXT, active INT);\nINSERT INTO wards VALUES (1, 'ICU'), (2, 'ER');\nINSERT INTO shifts VALUES (10, 1, 'Dr. Rao', 1), (11, 1, 'Dr. Kim', 1), (12, 2, 'Dr. Lee', 1);\nUPDATE shifts SET active = 0 WHERE id = 10;\nSELECT s.doc, w.ward_name FROM shifts s INNER JOIN wards w ON w.id = s.ward_id WHERE s.active = 1 ORDER BY s.id ASC;`,
        expectedOutput: `CREATE TABLE wards (id, ward_name)\nCREATE TABLE shifts (id, ward_id, doc, active)\nINSERT INTO wards: 2 row(s) added.\nINSERT INTO shifts: 3 row(s) added.\nUPDATE shifts: 1 row(s) updated.\nSELECT returned 2 row(s).`,
        lineByLine: [{ line: 'UPDATE shifts SET active = 0 WHERE id = 10;', explanation: 'Transitions `Dr. Rao` off duty cleanly leaving `Dr. Kim` on ICU coverage.' }],
        exercise: {
          title: 'On-Call Support Rotation Schema',
          question: 'Create `teams` (`id INT`, `name TEXT`) and `oncall` (`id INT`, `team_id INT`, `eng TEXT`, `active INT`), seed `(1, \'Core\')` and `(1, 1, \'Ada\', 1), (2, 1, \'Sam\', 1)`, mark id `1` `active = 0`, and join remaining `active = 1` coverage.',
          requirements: ['Normalized 2-table schema with clean update & filtered join'],
          starterCode: `-- Create teams & oncall, seed rows, deactivate id=1, join active=1\n`,
          hint: 'End with `WHERE o.active = 1;` (`1 row(s)`).',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE teams (id, name)\nCREATE TABLE oncall (id, team_id, eng, active)\nINSERT INTO teams: 1 row(s) added.\nINSERT INTO oncall: 2 row(s) added.\nUPDATE oncall: 1 row(s) updated.\nSELECT returned 1 row(s).' }],
          solutionCode: `CREATE TABLE teams (id INT, name TEXT);\nCREATE TABLE oncall (id INT, team_id INT, eng TEXT, active INT);\nINSERT INTO teams VALUES (1, 'Core');\nINSERT INTO oncall VALUES (1, 1, 'Ada', 1), (2, 1, 'Sam', 1);\nUPDATE oncall SET active = 0 WHERE id = 1;\nSELECT o.eng, t.name FROM oncall o INNER JOIN teams t ON t.id = o.team_id WHERE o.active = 1;`,
          solutionExplanation: 'Preserves `teams` intact cleanly while updating active assignments.'
        },
        mcqs: [
          { q: 'Which anomaly disappears by storing `ward_name` inside `wards` instead of repeating it on every `shifts` row?', opts: ['No change', '**Update & Deletion Anomalies** (renaming `"ICU"` updates 1 row cleanly and never disappears when shifts empty!)', 'Buffer overflow', 'Missing keys'], ans: 1, exp: 'Classic 3NF normalization win.' },
          { q: 'Concurrency risk if two doctors simultaneously execute `Check count >= 2 -> UPDATE active = 0` on disjoint rows under Snapshot Isolation?', opts: ['Dirty Read', '**Write Skew** (fix via `SERIALIZABLE` or explicit row lock!)', 'Phantom', 'Deadlock'], ans: 1, exp: 'Disjoint-row invariant checks require Serializable or `FOR UPDATE`.' },
          { q: 'Why index `shifts(ward_id, active)` cleanly in production?', opts: ['No benefit', 'Composite index lets `WHERE ward_id = 1 AND active = 1` jump directly to active ward doctors without scanning historical shifts!', 'Shrinks strings', 'Disables WAL'], ans: 1, exp: 'Exact composite prefix matches active shift lookups cleanly.' },
          { q: 'Best Foreign Key rule on `shifts.ward_id -> wards.id` when someone tries deleting an active hospital ward?', opts: ['`CASCADE` silent wipe', '**`RESTRICT`** blocking accidental cascade wipes of medical audit logs!', '`SET NULL`', 'None'], ans: 0 + 1, exp: 'Preserve historical audit trails cleanly via `RESTRICT`.' },
          { q: 'In ARIES WAL crash recovery, what happens if `UPDATE shifts` crashes BEFORE `COMMIT`?', opts: ['Stays `active = 0`', '**UNDO phase** restores `active = 1` cleanly using the pre-image WAL record!', 'Deletes `shifts`', 'Locks table'], ans: 1, exp: 'Atomicity preserves all-or-nothing guarantees.' }
        ]
      },
      {
        id: 'dbms-project-capstone-storage',
        title: 'Project 2 (Capstone): Multi-Tenant OLTP -> OLAP Warehouse Ledger',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Advanced',
        estimatedMinutes: 26,
        subtopics: ['Normalized OLTP tenant accounts', 'Immutable WAL-backed transaction events', 'Pre-filtered OLAP region rollups', 'Full relational table verification'],
        shortSummary: 'Build a complete normalized tenant ledger & analytical rollup pipeline demonstrating 3NF, exact minor units, and OLTP-to-OLAP aggregation.',
        whyImportant: 'Brings together schema normalization, transaction correctness, index-friendly predicates, and columnar-style OLAP reporting.',
        realWorldUse: 'Fintech settlement engines feeding B2B revenue analytics warehouses.',
        explanation: ['Models immutable settled vs failed ledger postings joined across normalized multi-tenant accounts and ranked descending.'],
        howItWorks: 'Creates `org_accounts` + `tx_ledger`, filters `settled = 1`, groups per organization, and ranks descending.',
        syntax: 'SELECT o.org, SUM(t.cents) AS net FROM org_accounts o INNER JOIN tx_ledger t ON t.org_id = o.id WHERE t.settled = 1 GROUP BY o.org ORDER BY net DESC;',
        keyRules: ['Use exact `cents INT` avoiding floats', 'Filter `settled = 1` in `WHERE` cleanly before grouping', 'Separate normalized dimensions (`org_accounts`) from append-only events (`tx_ledger`)'],
        commonMistakes: ['Including failed/reversed `settled = 0` entries inside settled revenue', 'Using `HAVING` on non-aggregated filter predicates'],
        terminology: [
          { term: 'Settled Fact Ledger', definition: 'Append-only transaction log separating cleared postings from unposted drafts cleanly.' },
          { term: 'Analytical Rollup', definition: 'Grouped `SUM`/`COUNT` OLAP aggregation summarizing granular transaction rows by tenant.' }
        ],
        code: `CREATE TABLE org_accounts (id INT PRIMARY KEY, org TEXT, plan TEXT);\nCREATE TABLE tx_ledger (id INT PRIMARY KEY, org_id INT, cents INT, settled INT);\nINSERT INTO org_accounts VALUES (1, 'Vertex', 'Enterprise'), (2, 'Spark', 'Pro');\nINSERT INTO tx_ledger VALUES (1, 1, 50000, 1), (2, 1, -5000, 1), (3, 2, 18000, 1), (4, 2, 9000, 0);\nSELECT o.org, SUM(t.cents) AS net_cents FROM org_accounts o INNER JOIN tx_ledger t ON t.org_id = o.id WHERE t.settled = 1 GROUP BY o.org ORDER BY net_cents DESC;`,
        expectedOutput: `CREATE TABLE org_accounts (id, org, plan)\nCREATE TABLE tx_ledger (id, org_id, cents, settled)\nINSERT INTO org_accounts: 2 row(s) added.\nINSERT INTO tx_ledger: 4 row(s) added.\nSELECT returned 2 row(s).`,
        lineByLine: [{ line: 'WHERE t.settled = 1 GROUP BY o.org ORDER BY net_cents DESC;', explanation: 'Nets `50000 - 5000 = 45000` for Vertex and `18000` for Spark cleanly excluding unsettled `9000`!' }],
        exercise: {
          title: 'Multi-Region Settlement Warehouse Rollup',
          question: 'Create `hubs` (`id INT`, `city TEXT`) and `hub_tx` (`id INT`, `hub_id INT`, `cents INT`, `ok INT`), seed `(1, \'NYC\'), (2, \'LON\')` and `(1, 1, 900, 1), (2, 2, 1200, 1), (3, 1, 400, 0)`, join `ok = 1` rows, sum `cents AS total` per `city`, and sort `total DESC`.',
          requirements: ['Exclude `ok = 0` cleanly before `GROUP BY h.city`'],
          starterCode: `-- Create hubs & hub_tx, seed rows, join ok=1 and sum total DESC\n`,
          hint: 'Use `SELECT h.city, SUM(t.cents) AS total FROM hubs h INNER JOIN hub_tx t ON t.hub_id = h.id WHERE t.ok = 1 GROUP BY h.city ORDER BY total DESC;`',
          testCases: [{ input: '', expectedOutput: 'CREATE TABLE hubs (id, city)\nCREATE TABLE hub_tx (id, hub_id, cents, ok)\nINSERT INTO hubs: 2 row(s) added.\nINSERT INTO hub_tx: 3 row(s) added.\nSELECT returned 2 row(s).' }],
          solutionCode: `CREATE TABLE hubs (id INT, city TEXT);\nCREATE TABLE hub_tx (id INT, hub_id INT, cents INT, ok INT);\nINSERT INTO hubs VALUES (1, 'NYC'), (2, 'LON');\nINSERT INTO hub_tx VALUES (1, 1, 900, 1), (2, 2, 1200, 1), (3, 1, 400, 0);\nSELECT h.city, SUM(t.cents) AS total FROM hubs h INNER JOIN hub_tx t ON t.hub_id = h.id WHERE t.ok = 1 GROUP BY h.city ORDER BY total DESC;`,
          solutionExplanation: 'Produces exact settled regional warehouse metrics across normalized hub dimensions.'
        },
        mcqs: [
          { q: 'Why pair **PostgreSQL (OLTP)** + **CDC** -> **ClickHouse/Snowflake (OLAP)** instead of running `SUM(cents)` across 1B rows directly on OLTP?', opts: ['Postgres lacks `SUM`', 'Separates sub-millisecond transactional OLTP buffer pools cleanly from heavy columnar sequential BI aggregations!', 'ClickHouse skips SQL', 'Saves backups'], ans: 1, exp: 'Prevents analytical table scans from stalling checkout/OLTP caches!' },
          { q: 'Why store a reversal (`-5000`) cleanly as an append-only row instead of running `DELETE` on `tx_ledger`?', opts: ['Harder to query', 'Maintains an immutable financial audit trail AND avoids dead-tuple heap fragmentation (`MVCC Vacuum`)!', 'Skips indexes', 'Faster joins'], ans: 1, exp: 'Core ledger accounting principle.' },
          { q: 'Best composite B+Tree index on `tx_ledger` for per-org settled rollups (`WHERE settled = 1 AND org_id = ?`)?', opts: ['`INDEX(cents)`', '**Covering `INDEX (org_id, settled, cents)`** (or partial index `ON (org_id) INCLUDE (cents) WHERE settled = 1` in Postgres!)', '`HASH(settled)`', 'None'], ans: 1, exp: 'Enables fast Index-Only Scans without heap visits!' },
          { q: 'In ARIES WAL, what guarantees committed `+50000` survives even if power cuts 1 ms after `COMMIT` returns?', opts: ['RAM stays warm', '**Sequential WAL `fsync` (`NO-FORCE`)** finished BEFORE `COMMIT` acknowledged!', 'OS page cache', 'MVCC Vacuum'], ans: 1, exp: 'WAL REDO replays committed deltas safely upon reboot.' },
          { q: 'If `tx_ledger` grows across 10 shards in distributed CockroachDB/Citus, which shard key prevents cross-network joins with `org_accounts`?', opts: ['Random `id`', '**Shared `org_id` co-location key** placing each organization’s account and ledger rows on the same shard!', '`cents`', '`settled`'], ans: 1, exp: 'Localizes per-tenant joins cleanly onto one node.' }
        ]
      }
    ]
  }
]);

const projects: ProjectItem[] = [
  {
    id: 'dbms-proj-1',
    title: '3NF Normalized Schema & Transactional Isolation Table',
    difficulty: 'Intermediate',
    overview: 'Model 3NF normalized accounts and transactions cleanly without transitive update anomalies.',
    objectives: ['Separate parent dimensions from child transactional rows', 'Aggregate settled amounts per customer'],
    requiredConcepts: ['3NF', 'Primary Keys', 'INNER JOIN', 'ACID Isolation'],
    steps: ['Create `customers` and `orders` relations', 'Insert valid transactional rows', 'Join and compute customer totals descending'],
    sourceCode: `CREATE TABLE customers (id INT PRIMARY KEY, name TEXT);\nCREATE TABLE orders (id INT PRIMARY KEY, cust_id INT, total INT);\nINSERT INTO customers VALUES (1, 'Ada'), (2, 'Sam');\nINSERT INTO orders VALUES (10, 1, 300), (11, 1, 200), (12, 2, 450);\nSELECT c.name, SUM(o.total) AS rev FROM customers c INNER JOIN orders o ON o.cust_id = c.id GROUP BY c.name ORDER BY rev DESC;`,
    expectedResult: 'CREATE TABLE customers (id, name)\nCREATE TABLE orders (id, cust_id, total)\nINSERT INTO customers: 2 row(s) added.\nINSERT INTO orders: 3 row(s) added.\nSELECT returned 2 row(s).',
    explanation: 'Avoids repeating customer metadata per order while supporting clean grouped aggregates.',
    extensions: ['Enforce `SERIALIZABLE` on shared limits', 'Add partial index on settled status'],
    languageLabel: 'SQL'
  },
  {
    id: 'dbms-proj-wards-coverage',
    title: 'Hospital Ward Shift & Write-Skew Safe Roster',
    difficulty: 'Beginner',
    overview: 'Normalize hospital wards from doctor shifts cleanly and track active duty changes via targeted updates.',
    objectives: ['Avoid deletion/update anomalies via 3NF table splitting', 'Update single shifts and query active ward coverage'],
    requiredConcepts: ['Normalization', 'Update Guards', 'INNER JOIN'],
    steps: ['Provision `wards` and `shifts`', 'Deactivate outgoing shift', 'Join remaining active doctors per ward'],
    sourceCode: `CREATE TABLE wards (id INT PRIMARY KEY, ward_name TEXT);\nCREATE TABLE shifts (id INT PRIMARY KEY, ward_id INT, doc TEXT, active INT);\nINSERT INTO wards VALUES (1, 'ICU'), (2, 'ER');\nINSERT INTO shifts VALUES (10, 1, 'Dr. Rao', 1), (11, 1, 'Dr. Kim', 1), (12, 2, 'Dr. Lee', 1);\nUPDATE shifts SET active = 0 WHERE id = 10;\nSELECT s.doc, w.ward_name FROM shifts s INNER JOIN wards w ON w.id = s.ward_id WHERE s.active = 1 ORDER BY s.id ASC;`,
    expectedResult: 'CREATE TABLE wards (id, ward_name)\nCREATE TABLE shifts (id, ward_id, doc, active)\nINSERT INTO wards: 2 row(s) added.\nINSERT INTO shifts: 3 row(s) added.\nUPDATE shifts: 1 row(s) updated.\nSELECT returned 2 row(s).',
    explanation: 'Prevents anomalies and models clean duty state updates.',
    extensions: ['Add `SERIALIZABLE` guard against concurrent Write Skew', 'Index `(ward_id, active)`'],
    languageLabel: 'SQL'
  },
  {
    id: 'dbms-proj-oltp-olap-ledger',
    title: 'Multi-Tenant OLTP -> OLAP Ledger Aggregation',
    difficulty: 'Advanced',
    overview: 'Combine immutable minor-unit transaction postings, unsettled row exclusion, and ranked tenant revenue analytics.',
    objectives: ['Store exact cent postings including reversals', 'Filter `settled = 1` cleanly prior to grouped aggregation'],
    requiredConcepts: ['OLTP vs OLAP', 'Immutable Ledger', 'Exact Minor Units', 'Group Rollups'],
    steps: ['Create `org_accounts` and `tx_ledger`', 'Seed settled credits, debits, and unsettled drafts', 'Compute net tenant revenue descending'],
    sourceCode: `CREATE TABLE org_accounts (id INT PRIMARY KEY, org TEXT, plan TEXT);\nCREATE TABLE tx_ledger (id INT PRIMARY KEY, org_id INT, cents INT, settled INT);\nINSERT INTO org_accounts VALUES (1, 'Vertex', 'Enterprise'), (2, 'Spark', 'Pro');\nINSERT INTO tx_ledger VALUES (1, 1, 50000, 1), (2, 1, -5000, 1), (3, 2, 18000, 1), (4, 2, 9000, 0);\nSELECT o.org, SUM(t.cents) AS net_cents FROM org_accounts o INNER JOIN tx_ledger t ON t.org_id = o.id WHERE t.settled = 1 GROUP BY o.org ORDER BY net_cents DESC;`,
    expectedResult: 'CREATE TABLE org_accounts (id, org, plan)\nCREATE TABLE tx_ledger (id, org_id, cents, settled)\nINSERT INTO org_accounts: 2 row(s) added.\nINSERT INTO tx_ledger: 4 row(s) added.\nSELECT returned 2 row(s).',
    explanation: 'Models clean analytical rollups separated from OLTP transaction logs.',
    extensions: ['Partition `tx_ledger` by `org_id` for distributed shards', 'Stream WAL via CDC to columnar storage'],
    languageLabel: 'SQL'
  }
];

export const batch6DbmsCourse = {
  modules,
  projects
};
