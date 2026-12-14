import type { ProjectItem } from '../../../types/curriculum';
import { buildRichCourseModules } from '../richTopicBuilder';

const modules = buildRichCourseModules('JavaScript', 'js', [
  {
    id: 'mongo-m1-foundations',
    title: 'Module 1: Document Model, BSON Types, Setup & CRUD Basics',
    description: 'Understand MongoDB BSON documents, ObjectId timestamps, Embedded vs Referenced modeling, and core insert/find/update/delete patterns.',
    topics: [
      {
        id: 'mongo-intro-bson',
        title: 'Document Model, BSON Data Types & ObjectId Anatomy',
        chapterTitle: 'Chapter 1: MongoDB Foundations',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['Collections & Documents vs SQL Tables & Rows', 'BSON binary format (`ObjectId`, `Date`, `Decimal128`)', '12-byte ObjectId structure (4B timestamp + 5B random + 3B counter)', 'WiredTiger storage engine & document-level concurrency'],
        shortSummary: 'Learn how MongoDB stores flexible **BSON** documents inside WiredTiger collections and why 12-byte **`ObjectId`** keys embed creation timestamps cleanly without central sequence locks.',
        whyImportant: 'Knowing BSON types avoids floating-point bugs (`Decimal128` for money!) and reveals why `_id` (`ObjectId`) already encodes creation time naturally—often saving a redundant `createdAt` index!',
        realWorldUse: 'Product catalogs with varying attributes, event telemetry, CMS schemas, and user profiles.',
        explanation: ['MongoDB stores records as binary JSON (**BSON**) documents up to **16 MiB**, backed by the **WiredTiger** storage engine using document-level optimistic concurrency and MVCC.', 'Every `_id` defaults to a globally unique 12-byte **`ObjectId`**: 4 bytes Unix creation seconds + 5 bytes process/machine random + 3 bytes incrementing counter—naturally loosely ordered by creation time!'],
        howItWorks: 'WiredTiger compresses document pages on disk using Snappy/Zstd while caching hot working sets in RAM.',
        syntax: 'db.users.insertOne({ _id: ObjectId(), name: "Maya", createdAt: new Date() });',
        keyRules: ['Store exact currency amounts in **`Decimal128`** or integer minor units (`cents`) — NEVER JS `Number` doubles!', 'Use `new Date()` (BSON Date) instead of plain ISO date strings so TTL indexes & date operators (`$dateTrunc`) work natively', 'Leave `_id` as default `ObjectId` (or monotonic `UUIDv7` / numeric key) unless a natural unique key exists'],
        commonMistakes: ['Storing money as 64-bit IEEE double numbers in JSON/BSON (`0.1 + 0.2 !== 0.3`)', 'Storing dates as string `"2026-05-09"`, which prevents TTL index auto-expiration completely!'],
        terminology: [
          { term: 'BSON', definition: 'Binary JSON encoding adding rich types (`ObjectId`, `Date`, `Decimal128`, `BinData`) and fast length-prefixed traversal.' },
          { term: 'WiredTiger', definition: 'MongoDB’s default MVCC storage engine supporting document-level concurrency and Snappy/Zstd page compression.' }
        ],
        code: `const doc = { _id: '663c1a00', name: 'Maya', cents: 4900, active: true };\nconsole.log(doc.name, doc.cents);`,
        expectedOutput: 'Maya 4900',
        lineByLine: [
          { line: 'const doc = { _id: \'663c1a00\', name: \'Maya\', cents: 4900, active: true };', explanation: 'Models a BSON document storing exact integer cents cleanly.' }
        ],
        exercise: {
          title: 'BSON Order Payload Validator',
          question: 'Write JS `validateBsonDoc(doc)` returning `doc.name + ":" + doc.cents` if `typeof doc.cents === "number" && Number.isInteger(doc.cents) && doc.isBsonDate` else `"INVALID"`.',
          requirements: ['Verify exact integer currency cents and BSON Date presence cleanly'],
          starterCode: `function validateBsonDoc(doc) {\n  // return "Name:Cents" or "INVALID"\n}\nconsole.log(validateBsonDoc({ name: 'Pro', cents: 2900, isBsonDate: true }), validateBsonDoc({ name: 'Bad', cents: 29.99, isBsonDate: false }));`,
          hint: 'Use `Number.isInteger(doc.cents) && doc.isBsonDate` cleanly.',
          testCases: [{ input: '', expectedOutput: 'Pro:2900 INVALID' }],
          solutionCode: `function validateBsonDoc(doc) {\n  if (!Number.isInteger(doc.cents) || !doc.isBsonDate) return 'INVALID';\n  return \`\${doc.name}:\${doc.cents}\`;\n}\nconsole.log(validateBsonDoc({ name: 'Pro', cents: 2900, isBsonDate: true }), validateBsonDoc({ name: 'Bad', cents: 29.99, isBsonDate: false }));`,
          solutionExplanation: 'Guards against float money values and string timestamps in BSON.'
        },
        mcqs: [
          { q: 'Maximum size of a single BSON document in MongoDB?', opts: ['**16 MiB**', '64 KB', '1 GB', 'Unlimited'], ans: 0, exp: 'Use GridFS for huge binaries >16 MiB and avoid unbounded embedded arrays!' },
          { q: 'What metadata sits inside the first 4 bytes of every standard MongoDB **`ObjectId`**?', opts: ['Password hash', '**Unix creation timestamp in seconds** (naturally roughly chronological)!', 'Shard IP', 'Schema hash'], ans: 1, exp: 'Calling `id.getTimestamp()` gives exact creation second without needing an extra field!' },
          { q: 'Why MUST fields targeted by a MongoDB **TTL auto-expire index** store actual **`BSON Date`** objects rather than ISO date strings?', opts: ['Strings take too much space', 'MongoDB’s background TTL monitor **only expires `Date` (or array of `Date`) BSON fields** — string dates NEVER expire!', 'TTL forbids `_id`', 'Strings sort wrong'], ans: 1, exp: 'Silent TTL failure trap: always store `new Date()`!' },
          { q: 'BSON numeric type designed specifically for exact decimal currency math without float drift?', opts: ['`Double`', '**`Decimal128`** (or integer minor units `Int64`)!', '`Int32` float', '`BinData`'], ans: 1, exp: 'Maps cleanly from string `"19.99"` cleanly without IEEE-754 drift.' },
          { q: 'Default storage engine powering concurrency and page compression in modern MongoDB?', opts: ['MMAPv1 (removed!)', '**WiredTiger** (document-level MVCC locking & Zstd/Snappy compression)!', 'InnoDB', 'RocksDB only'], ans: 1, exp: 'WiredTiger replaced coarse collection-level locking from old MMAPv1.' }
        ]
      },
      {
        id: 'mongo-embed-ref',
        title: 'Schema Modeling: Embed vs Reference (1:Few, 1:Many, 1:Squillions)',
        chapterTitle: 'Chapter 1: MongoDB Foundations',
        difficulty: 'Beginner',
        estimatedMinutes: 17,
        subtopics: ['Rule of thumb: Data accessed together lives together', '1:Few embedded subdocuments vs 1:Squillions referencing', 'Unbounded array growth anti-pattern (16MB & padding moves!)', 'Computed/Snapshot Pattern (immutable invoice prices)'],
        shortSummary: 'Design performant MongoDB document schemas deciding cleanly between **Embedding** (1:Few, accessed together) and **Referencing** (1:Many unbounded growth).',
        whyImportant: 'Unbounded arrays inside a single document (`user.loginHistory.push(...)`) constantly rewrite growing documents on disk and eventually hit the 16 MiB hard crash wall!',
        realWorldUse: 'Order line-item snapshots (Embed!), product reviews/telemetry logs (Reference!), and user profiles.',
        explanation: ['In MongoDB, model around **your application’s read/write patterns** ("data that is accessed together should be stored together"). Embed bounded 1:Few items (e.g., `order.items`, `user.addresses` capped at 5).', 'NEVER embed unbounded 1:Many / 1:Squillions streams (comments, activity logs, telemetry)—store them in their own collection with `{ userId, createdAt }` parent references cleanly!'],
        howItWorks: 'Embedding fetches whole parent+child trees in ONE disk/network read without joins; referencing bounds parent document sizes permanently.',
        syntax: '// Embed bounded order snapshot; Reference unbounded reviews\nconst order = { _id: "o1", items: [{ sku: "JS-1", price: 29 }] };',
        keyRules: ['Keep embedded arrays strictly bounded (`<= ~100` items)', 'Snapshot immutable point-in-time prices/names inside embedded `order.items`', 'Move unbounded streams (logs, comments, messages) into separate collections referencing parent `_id`'],
        commonMistakes: ['Pushing unbounded telemetry/comments inside a single User/Post document until it crawls & blows the 16 MiB limit', 'Normalizing every tiny 1:1 sub-object into separate SQL-style collections forcing constant `$lookup` joins everywhere!'],
        terminology: [
          { term: 'Unbounded Array Anti-Pattern', definition: 'Growing an embedded array indefinitely (`$push` forever) causing 16 MiB crashes and bloated index updates.' },
          { term: 'Outlier / Bucket Pattern', definition: 'Splitting rare giant celebrity fanout lists into linked overflow documents or time buckets cleanly.' }
        ],
        code: `const doc = { user: 'Maya', tags: ['mongo', 'nosql'] };\nconsole.log(doc.tags.length);`,
        expectedOutput: '2',
        lineByLine: [
          { line: 'const doc = { user: \'Maya\', tags: [\'mongo\', \'nosql\'] };', explanation: 'Embeds a small bounded array (`tags`) cleanly inside the user profile.' }
        ],
        exercise: {
          title: 'Embed vs Reference Schema Classifier',
          question: 'Write JS `modelChoice(relationKind)` returning `"EMBED"` for `"order_items"` or `"user_addresses"` and `"REFERENCE"` for `"sensor_logs"` or `"product_reviews"`.',
          requirements: ['Distinguish bounded snapshots from unbounded child streams cleanly'],
          starterCode: `function modelChoice(relationKind) {\n  // return "EMBED" or "REFERENCE"\n}\nconsole.log(modelChoice('order_items'), modelChoice('sensor_logs'));`,
          hint: 'Use a `Set` of bounded relations cleanly.',
          testCases: [{ input: '', expectedOutput: 'EMBED REFERENCE' }],
          solutionCode: `function modelChoice(relationKind) {\n  return (relationKind === 'order_items' || relationKind === 'user_addresses') ? 'EMBED' : 'REFERENCE';\n}\nconsole.log(modelChoice('order_items'), modelChoice('sensor_logs'));`,
          solutionExplanation: 'Embeds bounded coupled data while referencing unbounded feeds.'
        },
        mcqs: [
          { q: 'Why NEVER embed 50,000 raw audit logs inside a single User document (`$push` forever)?', opts: ['Arrays cannot hold objects', 'Hits the **16 MiB doc ceiling**, explodes RAM working set, and forces costly multi-index rewrites on growing arrays!', 'Disables `_id`', 'Converts BSON to XML'], ans: 1, exp: 'Put logs into their own collection referencing `{ userId, ts }`!' },
          { q: 'When should `order.items` vs catalog `reviews` be EMBEDDED inside an Order document?', opts: ['Snapshot `price`/`title` inside `Order` (bounded & immutable point-in-time); store unbounded public `reviews` separately!', 'Never embed anything', 'Embed 100,000 logs inside User', 'Store everything in strings'], ans: 0, exp: 'Point-in-time checkout snapshots preserve historical receipt prices even when catalog edits happen!' },
          { q: 'MongoDB **Bucket Pattern** (`metrics_hourly` holding 60 1-minute samples per doc) optimizes time-series IoT workloads by:', opts: ['Slashing document & index overhead by **60x** while keeping document sizes safely bounded!', 'Removing timestamps', 'Replacing `_id` with floats', 'Enabling SQL `JOIN`s'], ans: 0, exp: 'Ideal middle ground between 1-doc-per-event and unbounded arrays!' },
          { q: 'Which aggregation stage performs a left outer join cleanly between two collections when referencing is needed?', opts: ['**`$lookup`**', '`$join`', '`$mergeCollection`', '`$relate`'], ans: 0, exp: 'Use selectively after designing schemas cleanly to avoid excessive cross-collection joins.' },
          { q: 'What does MongoDB’s **Extended Reference Pattern** store when `orders` references `users`?', opts: ['Duplicates the user’s `name` & `avatar` snapshot directly alongside `userId` so order lists render with zero `$lookup`!', 'Stores full password hashes', 'Uses XML', 'Deletes `users`'], ans: 0, exp: 'Duplicate ONLY rarely-changed read-heavy display fields cleanly!' }
        ]
      },
      {
        id: 'mongo-crud-queries-filters',
        title: 'CRUD Queries, Query Operators (`$in`, `$gt`, `$elemMatch`) & Safe Null Checks',
        chapterTitle: 'Chapter 1: MongoDB Foundations',
        difficulty: 'Beginner',
        estimatedMinutes: 16,
        subtopics: ['insertOne / insertMany (`ordered: false`)', 'Comparison ($gt, $gte, $in, $ne) & Logical ($and, $or)', 'Crucial array bug: $elemMatch vs implicit multi-condition array match!', 'Checking missing fields cleanly (`{ field: null }` matches BOTH null & missing!)'],
        shortSummary: 'Query and batch-insert MongoDB collections cleanly while avoiding the classic **array element mismatch bug** (solved by **`$elemMatch`**) and missing-field `null` traps.',
        whyImportant: 'Writing `db.scores.find({ results: { $gte: 80, $lt: 85 } })` matches documents where ONE array element is `95` and ANOTHER element is `10`! Only **`$elemMatch`** requires a *single* element to satisfy both conditions!',
        realWorldUse: 'E-commerce variant filtering (`size: "M"` AND `stock > 0`), bulk ingest (`ordered: false`), and safe pagination.',
        explanation: ['On array fields, MongoDB checks query predicates independently across ANY elements unless wrapped in **`$elemMatch`** (`items: { $elemMatch: { sku: "A", qty: { $gt: 0 } } }`).', 'Also remember `{ deletedAt: null }` matches BOTH documents where `deletedAt: null` AND documents missing the `deletedAt` key completely—add `$exists: true` if you strictly want explicit `null`s!'],
        howItWorks: 'Query planner turns BSON filter trees into `IXSCAN` range bounds over matching indexes; `insertMany(..., { ordered: false })` continues inserting remaining valid docs on single-item errors.',
        syntax: 'db.carts.find({ items: { $elemMatch: { sku: "KB-1", qty: { $gte: 2 } } } });',
        keyRules: ['ALWAYS use **`$elemMatch`** whenever 2+ predicates must match the **same object** inside an array', 'Pass `{ ordered: false }` on `insertMany()` bulk ingestion when non-conflicting items should still insert past duplicates', 'Use explicit cursor `.sort().limit()` paired with `_id` tie-breakers for stable pagination'],
        commonMistakes: ['Writing `find({ "items.sku": "A", "items.qty": { $gt: 0 } })` and accidentally matching carts where item 1 is `"A"` (qty 0) and item 2 is `"B"` (qty 5)!', 'Using `.skip(50000)` on deep pagination instead of keyset cursor `find({ _id: { $gt: lastId } }).limit(20)`'],
        terminology: [
          { term: '$elemMatch', definition: 'MongoDB query operator ensuring multiple predicates hold simultaneously for at least ONE single element of an array.' },
          { term: 'ordered: false', definition: '`insertMany` flag inserting non-failing documents even if one element hits a duplicate-key error.' }
        ],
        code: `const carts = [\n  { id: 1, items: [{ sku: 'A', qty: 0 }, { sku: 'B', qty: 3 }] },\n  { id: 2, items: [{ sku: 'A', qty: 2 }] }\n];\nconst matched = carts.filter(c => c.items.some(i => i.sku === 'A' && i.qty > 0));\nconsole.log(matched.map(c => c.id).join(','));`,
        expectedOutput: '2',
        lineByLine: [
          { line: 'c.items.some(i => i.sku === \'A\' && i.qty > 0)', explanation: 'Exact JavaScript equivalent of MongoDB `$elemMatch`: ONE element must match BOTH fields!' }
        ],
        exercise: {
          title: 'Single-Element Array $elemMatch Simulator',
          question: 'Write JS `matchElem(items, minScore, maxScore)` returning `true` only if ONE single element `x` in `items` has `x >= minScore && x <= maxScore`.',
          requirements: ['Mimic MongoDB `$elemMatch` semantics strictly per single array element'],
          starterCode: `function matchElem(items, minScore, maxScore) {\n  // return boolean\n}\nconsole.log(matchElem([10, 95], 80, 90), matchElem([10, 85], 80, 90));`,
          hint: 'Use `items.some(x => x >= minScore && x <= maxScore)` cleanly.',
          testCases: [{ input: '', expectedOutput: 'false true' }],
          solutionCode: `function matchElem(items, minScore, maxScore) {\n  return items.some(x => x >= minScore && x <= maxScore);\n}\nconsole.log(matchElem([10, 95], 80, 90), matchElem([10, 85], 80, 90));`,
          solutionExplanation: 'Notice `[10, 95]` satisfies `>=80` via `95` and `<=90` via `10` separately, returning `false` under `$elemMatch`!'
        },
        mcqs: [
          { q: 'Classic MongoDB array query bug in `db.orders.find({ "items.sku": "Pen", "items.qty": { $gt: 5 } })`?', opts: ['Syntax error', 'Matches orders where item #1 is `"Pen"` (qty `1`) and item #2 is `"Book"` (qty `10`) — fix with **`$elemMatch`**!', 'Skips arrays', 'Updates items'], ans: 1, exp: '`$elemMatch` pins all sub-conditions onto the exact same array element!' },
          { q: 'What documents match `db.users.find({ deletedAt: null })` in MongoDB?', opts: ['Only docs explicitly containing `{ deletedAt: null }`', '**BOTH** docs with `deletedAt: null` **AND docs missing the `deletedAt` field entirely**!', 'Throws syntax error', '0 docs'], ans: 1, exp: 'Add `{ $type: "null" }` or `{ $exists: true, $eq: null }` if distinguishing missing vs null!' },
          { q: 'Why pass `{ ordered: false }` to `insertMany(docs, { ordered: false })` on bulk log ingestion?', opts: ['Inserts asynchronously', 'Continues inserting remaining valid documents instead of aborting the whole batch on the first duplicate `_id`!', 'Disables indexes', 'Sorts documents'], ans: 1, exp: 'Bonus: MongoDB can parallelize unordered batches across shards too cleanly.' },
          { q: 'Better alternative to `.skip(100000).limit(20)` for infinite mobile feeds in MongoDB?', opts: ['`.skip()` is O(1)', 'Keyset/Range seek using an indexed cursor (`find({ _id: { $gt: lastSeenId } }).sort({ _id: 1 }).limit(20)`)!', 'Use `$unwind`', 'Read all into RAM'], ans: 1, exp: 'Avoids scanning and discarding 100,000 index keys on every page turn.' },
          { q: 'Default comparison between `$ne` / `$nin` and index usage in MongoDB?', opts: ['Very selective', 'Low-selectivity `$ne` checks often scan broad index ranges — prefer positive equality (`$in`) where indexed!', 'Always `COLLSCAN` error', 'Turns off WiredTiger'], ans: 1, exp: 'Positive inclusion predicates narrow B-Tree ranges tightly cleanly.' }
        ]
      },
      {
        id: 'mongo-atomic-updates',
        title: 'Atomic Updates (`$set`, `$inc`, `$push`, `$addToSet`, Positional `$[]`)',
        chapterTitle: 'Chapter 1: MongoDB Foundations',
        difficulty: 'Elementary',
        estimatedMinutes: 16,
        subtopics: ['$set, $unset & $inc race-free counters', '$addToSet deduplication vs $push ($each / $slice)', 'Filtered positional updates (`arrayFilters` `$[elem]`)', 'findOneAndUpdate (`returnDocument: "after"`)'],
        shortSummary: 'Mutate documents atomically on the MongoDB server via **`$set`**, **`$inc`**, **`$addToSet`**, and **`arrayFilters`**—eliminating read-modify-write race conditions completely.',
        whyImportant: 'Fetching `user` in JS, writing `user.xp += 50`, and calling `replaceOne` loses concurrent XP updates AND overwrites concurrent edits cleanly solved by `$inc`!',
        realWorldUse: 'XP counters, unique tag/bookmark sets (`$addToSet`), capped activity feeds (`$slice`), and atomic queue claims (`findOneAndUpdate`).',
        explanation: ['`$inc: { xp: 50 }` executes atomically inside WiredTiger with zero app roundtrip race conditions. `$addToSet` appends to an array ONLY if absent (idempotent!), whereas `$push` with `$each` and `$slice: -20` turns an array into a self-capping bounded log!', 'CRITICAL RULE: NEVER pass a plain object without `$` operators into `updateOne(filter, { xp: 50 })` (modern drivers rightly reject accidental replacement—always wrap in `{ $set: ... }`!).'],
        howItWorks: 'MongoDB acquires a brief WiredTiger write intent per document, executes update operators in place, and logs atomic oplog entries.',
        syntax: 'db.users.updateOne({ _id: u1 }, { $inc: { xp: 50 }, $addToSet: { badges: "sql" } });',
        keyRules: ['Always use atomic operators (`$set`, `$inc`, `$addToSet`, `$pull`) instead of fetch-edit-overwrite in JS', 'Cap `$push` history arrays cleanly with `{ $push: { logs: { $each: [ev], $slice: -50 } } }` to prevent unbounded bloat!', 'Use `findOneAndUpdate` (`returnDocument: "after"`) to claim-and-return jobs atomically'],
        commonMistakes: ['Reading a balance into JS, checking `bal >= cost`, and sending `{ $set: { bal: bal - cost } }` (race bug — put `{ _id, bal: { $gte: cost } }` right inside the `findOneAndUpdate` filter + `{ $inc: { bal: -cost } }`!)', 'Unbounded `$push` without `$slice` cap'],
        terminology: [
          { term: '$addToSet', definition: 'MongoDB atomic array update operator adding values strictly if not already present (idempotent set semantics).' },
          { term: 'arrayFilters ($[elem])', definition: 'Positional syntax updating specific nested array elements matching filter predicates inside one atomic update.' }
        ],
        code: `const state = { xp: 100, badges: ['starter'] };\nstate.xp += 50; // $inc\nif (!state.badges.includes('mongo')) state.badges.push('mongo'); // $addToSet\nconsole.log(state.xp, state.badges.join(','));`,
        expectedOutput: '150 starter,mongo',
        lineByLine: [
          { line: 'if (!state.badges.includes(\'mongo\')) state.badges.push(\'mongo\');', explanation: 'Models `$addToSet` idempotent deduplicated array updates cleanly.' }
        ],
        exercise: {
          title: 'Conditional Atomic Debit ($inc Guard)',
          question: 'Write JS `atomicDebit(wallet, cost)` returning `{ ok: true, bal }` (mutating `bal -= cost`) ONLY if `wallet.bal >= cost`, else `{ ok: false, bal: wallet.bal }` — modeling `updateOne({ bal: { $gte: cost } }, { $inc: { bal: -cost } })`.',
          requirements: ['Enforce non-negative balance guard atomically before decrementing'],
          starterCode: `function atomicDebit(wallet, cost) {\n  // return { ok, bal }\n}\nconst w = { bal: 100 };\nconsole.log(atomicDebit(w, 60).ok, w.bal, atomicDebit(w, 60).ok, w.bal);`,
          hint: 'Return `{ ok: false, bal: wallet.bal }` whenever `wallet.bal < cost`.',
          testCases: [{ input: '', expectedOutput: 'true 40 false 40' }],
          solutionCode: `function atomicDebit(wallet, cost) {\n  if (wallet.bal < cost) return { ok: false, bal: wallet.bal };\n  wallet.bal -= cost;\n  return { ok: true, bal: wallet.bal };\n}\nconst w = { bal: 100 };\nconsole.log(atomicDebit(w, 60).ok, w.bal, atomicDebit(w, 60).ok, w.bal);`,
          solutionExplanation: 'Prevents negative double-spend cleanly via filter-guarded `$inc`.'
        },
        mcqs: [
          { q: 'How do `$push` and `$addToSet` differ when updating MongoDB array fields?', opts: ['`$push` always appends even duplicates; **`$addToSet`** appends ONLY if the value is absent!', '`$addToSet` sorts descending', '`$push` deletes index 0', 'Identical'], ans: 0, exp: 'Awesome for idempotent bookmark/badge lists.' },
          { q: 'Why prefer `{ $inc: { views: 1 } }` over reading `doc.views` in Node then `{ $set: { views: doc.views + 1 } }`?', opts: ['**`$inc` executes atomically on the DB server**, preventing lost concurrent increments!', 'Saves JSON bytes only', 'Skips auth', 'Avoids `_id`'], ans: 0, exp: 'Eliminates classic read-modify-write race conditions.' },
          { q: 'How do you keep an embedded `recentActivity` array capped safely at the latest 20 entries in ONE atomic write?', opts: ['Check length in JS manually', '**`{ $push: { recentActivity: { $each: [item], $slice: -20 } } }`**!', 'Delete document monthly', 'Use `replaceOne`'], ans: 1, exp: 'Automatically keeps the last 20 elements bounded cleanly!' },
          { q: 'Atomic MongoDB pattern to claim an available queued job and get its payload back in ONE network roundtrip?', opts: ['`findOne()` then `updateOne()`', '**`findOneAndUpdate({ status: "queued" }, { $set: { status: "running" } }, { returnDocument: "after" })`**!', '`insertOne`', '`aggregate`'], ans: 1, exp: 'Prevents two workers claiming the same job simultaneously.' },
          { q: 'Which feature updates a SPECIFIC matching nested object inside an array (`items.$[el].qty`) cleanly in one query?', opts: ['`$elemMatch` only', '**`arrayFilters: [{ "el.sku": "KB-1" }]`** with `$[el]` positional operator!', '`ObjectId`', '`replaceOne`'], ans: 1, exp: 'Updates multiple matching sub-elements atomically.' }
        ]
      },
      {
        id: 'mongo-delete-upsert-patterns',
        title: 'Upserts (`upsert: true`, `$setOnInsert`), Soft Deletes & Change Streams Overview',
        chapterTitle: 'Chapter 1: MongoDB Foundations',
        difficulty: 'Elementary',
        estimatedMinutes: 15,
        subtopics: ['updateOne(..., { upsert: true }) + $setOnInsert!', 'Unique index prerequisite preventing upsert races!', 'deleteOne vs deleteMany vs Soft Deletes', 'MongoDB Change Streams (`collection.watch()`) over Oplog'],
        shortSummary: 'Build race-free MongoDB upserts using **`upsert: true`** + **`$setOnInsert`** paired with Unique indexes, and react to live DB mutations via **Change Streams**.',
        whyImportant: 'Without `$setOnInsert`, an upsert overwrites `createdAt` on every single update! AND without a **Unique index** on the filter key, two simultaneous `upsert: true` requests can still insert TWO duplicate documents!',
        realWorldUse: 'Idempotent webhook/analytics counters, OAuth account syncs (`$setOnInsert: { createdAt }`), and real-time dashboards (`watch()`).',
        explanation: ['`$setOnInsert: { createdAt: new Date(), role: "member" }` applies ONLY when an `upsert: true` actually inserts a fresh document—never touching existing rows!', 'Important concurrency warning from MongoDB’s docs: **`upsert: true` is NOT immune to duplicate inserts on parallel misses UNLESS a `UNIQUE` index backs your filter fields** (retry once cleanly if `E11000` fires!).'],
        howItWorks: 'Change Streams tail the replica-set oplog with `resumeToken` support so real-time microservices resume seamlessly after restarts.',
        syntax: 'db.users.updateOne({ email }, { $set: { lastLogin: now }, $setOnInsert: { createdAt: now } }, { upsert: true });',
        keyRules: ['Always back `upsert: true` filter keys with a **`UNIQUE` index** to prevent parallel duplicate-creation races!', 'Put initial defaults (`createdAt`, initial `role`) inside **`$setOnInsert`**, never `$set`', 'Persist `resumeToken` when consuming **Change Streams (`watch()`)** so restarts never miss events'],
        commonMistakes: ['Putting `createdAt: new Date()` inside `$set` on an `upsert: true` call (overwrites original creation timestamp on every update!)', 'Running `upsert: true` without a matching `UNIQUE` index'],
        terminology: [
          { term: '$setOnInsert', definition: 'MongoDB update operator setting fields strictly when `upsert: true` creates a new document, ignored on existing matches.' },
          { term: 'Change Stream', definition: 'Real-time event stream (`collection.watch()`) tailing MongoDB’s replica-set oplog with resumable tokens.' }
        ],
        code: `const existing = { email: 'ada@dev.io', createdAt: '2026-01-01', lastLogin: '2026-01-01' };\nexisting.lastLogin = '2026-05-09'; // $set only; $setOnInsert leaves createdAt untouched!\nconsole.log(existing.createdAt, existing.lastLogin);`,
        expectedOutput: '2026-01-01 2026-05-09',
        lineByLine: [
          { line: 'existing.lastLogin = \'2026-05-09\';', explanation: 'Updates mutable session field while `$setOnInsert` preserves original `createdAt`.' }
        ],
        exercise: {
          title: 'Upsert with $setOnInsert Semantics',
          question: 'Write JS `upsertDoc(store, id, now)` that creates `{ id, createdAt: now, updatedAt: now }` ONLY if missing, or updates ONLY `updatedAt = now` on existing docs, then returns the doc.',
          requirements: ['Preserve original `createdAt` strictly on existing documents'],
          starterCode: `function upsertDoc(store, id, now) {\n  // implement $set + $setOnInsert semantics\n}\nconst db = { 'u1': { id: 'u1', createdAt: 100, updatedAt: 100 } };\nupsertDoc(db, 'u1', 200); upsertDoc(db, 'u2', 300);\nconsole.log(db.u1.createdAt, db.u1.updatedAt, db.u2.createdAt);`,
          hint: 'Branch cleanly on whether `store[id]` already exists.',
          testCases: [{ input: '', expectedOutput: '100 200 300' }],
          solutionCode: `function upsertDoc(store, id, now) {\n  if (!store[id]) {\n    store[id] = { id, createdAt: now, updatedAt: now };\n  } else {\n    store[id].updatedAt = now;\n  }\n  return store[id];\n}\nconst db = { 'u1': { id: 'u1', createdAt: 100, updatedAt: 100 } };\nupsertDoc(db, 'u1', 200); upsertDoc(db, 'u2', 300);\nconsole.log(db.u1.createdAt, db.u1.updatedAt, db.u2.createdAt);`,
          solutionExplanation: 'Accurately implements `$setOnInsert` immutability alongside `$set` mutations.'
        },
        mcqs: [
          { q: 'MongoDB update operator applying fields ONLY when `upsert: true` inserts a brand-new document (never on updates)?', opts: ['`$set`', '**`$setOnInsert`**!', '`$init`', '`$default`'], ans: 1, exp: 'Keeps `createdAt` and starter roles untouched on subsequent updates!' },
          { q: 'Concurrency prerequisite preventing TWO parallel `updateOne({ email }, ..., { upsert: true })` requests from inserting 2 duplicate docs?', opts: ['Run `deleteMany` first', 'Create a **`UNIQUE` index** on `{ email: 1 }` (if `E11000` hits once, simple retry matches the winner cleanly)!', 'Use `insertMany`', 'Disable WiredTiger'], ans: 1, exp: 'Officially documented MongoDB `upsert` uniqueness rule!' },
          { q: 'Infrastructure requirement before **`collection.watch()` Change Streams** work in MongoDB?', opts: ['Standalone dev `mongod` works fine', 'Requires a **Replica Set** (or Sharded Cluster) so the `oplog` exists!', 'Minimum 64 GB RAM', 'SQL driver'], ans: 1, exp: 'Local dev Docker can boot single-node `--replSet rs0` easily for Change Streams & transactions.' },
          { q: 'How does a microservice consuming a MongoDB Change Stream avoid missing mutations across a 10-second pod restart?', opts: ['Cannot recover', 'Persist the latest **`resumeToken`** and pass `{ resumeAfter: token }` on `.watch()` startup!', 'Query `COLLSCAN`', 'Use TTL'], ans: 1, exp: 'Resumes from exact oplog event cleanly.' },
          { q: 'MongoDB duplicate-key error code caught by APIs when inserting an already-registered `email`?', opts: ['`40001`', '**`E11000`**!', '`ORA-00001`', '`23505`'], ans: 1, exp: 'Map `err.code === 11000` cleanly to HTTP 409 Conflict.' }
        ]
      }
    ]
  },
  {
    id: 'mongo-m2-aggregation',
    title: 'Module 2: Aggregation Pipelines, `$lookup` & Expressive Analytics',
    description: 'Master $match/$group/$unwind/$project/$facet pipelines, early index pushdown, $lookup joins, and expressive $expr queries.',
    topics: [
      {
        id: 'mongo-aggregation',
        title: 'Aggregation Pipeline Fundamentals (`$match`, `$group`, `$unwind`, `$project`)',
        chapterTitle: 'Chapter 2: Aggregation Pipelines',
        difficulty: 'Intermediate',
        estimatedMinutes: 19,
        subtopics: ['Stage-by-stage streaming pipeline architecture', 'Early $match & $sort index pushdown rule', '$unwind exploding arrays into per-item docs', '$group accumulators ($sum, $avg, $push, $addToSet)'],
        shortSummary: 'Build high-speed MongoDB analytics pipelines cleanly by placing **`$match`** and **`$sort`** early to leverage indexes before **`$unwind`** / **`$group`** run.',
        whyImportant: 'Putting `$group` BEFORE `$match` scans the ENTIRE collection and dumps every document through RAM instead of leveraging B-Tree index narrowing on `$match` first!',
        realWorldUse: 'Category XP leaderboards, nested tag breakdowns (`$unwind`), and real-time funnel metrics.',
        explanation: ['Every aggregation stage passes filtered/transformed documents cleanly to the next (`$match` -> `$sort` -> `$limit` -> `$unwind` -> `$group`).', 'Put **`$match`** as Stage 1 whenever possible: only leading `$match` & `$sort` stages can use MongoDB collection indexes (`IXSCAN`) cleanly before `$group` or `$project` alters document shapes!'],
        howItWorks: 'MongoDB optimizer fuses adjacent `$match`/`$sort`/`$limit` stages (`top-K` heapsort) and runs `$group` hash accumulation in 100 MB memory-capped stages.',
        syntax: 'db.orders.aggregate([\n  { $match: { status: "paid" } },\n  { $group: { _id: "$userId", total: { $sum: "$amount" } } }\n]);',
        keyRules: ['Place **`$match`** (and initial **`$sort`**) at the VERY BEGINNING of pipelines so indexes run cleanly', 'Filter empty arrays or `preserveNullAndEmptyArrays: true` on `$unwind` when parent docs shouldn’t vanish silently!', 'Watch default **100 MiB** memory limit per `$group`/`$sort` stage (`allowDiskUse: true` or better indexing when big!)'],
        commonMistakes: ['Putting `$match` *after* `$unwind` or `$group` on non-grouped fields, bypassing all collection indexes!', 'Unwinding an empty `tags: []` array without `preserveNullAndEmptyArrays: true`, accidentally dropping parent documents!'],
        terminology: [
          { term: '$unwind', definition: 'Aggregation stage emitting one document per array item (`preserveNullAndEmptyArrays: true` keeps empty-array docs).' },
          { term: 'Pipeline Index Pushdown', definition: 'Optimizer moving/using leading `$match` and `$sort` directly against collection B-Tree indexes before pipeline mutation.' }
        ],
        code: `const docs = [\n  { cat: 'dsa', status: 'paid', xp: 50 },\n  { cat: 'dsa', status: 'paid', xp: 30 },\n  { cat: 'sql', status: 'pending', xp: 40 }\n];\nconst dsaSum = docs.filter(d => d.status === 'paid' && d.cat === 'dsa').reduce((s, d) => s + d.xp, 0);\nconsole.log(dsaSum);`,
        expectedOutput: '80',
        lineByLine: [
          { line: 'docs.filter(d => d.status === \'paid\' && d.cat === \'dsa\')', explanation: 'Models leading `$match` index narrowing prior to `$group` `$sum`!' },
          { line: '.reduce((s, d) => s + d.xp, 0)', explanation: 'Accumulates `$group: { _id: "$cat", total: { $sum: "$xp" } }` cleanly.' }
        ],
        exercise: {
          title: 'Aggregate Paid Revenue by Category',
          question: 'Write JS `aggPaidByCat(orders)` filtering `{ status: "paid" }` first (`$match`), then summing `amount` grouped by `cat` (`$group`), returning `{ [cat]: sum }`.',
          requirements: ['Pre-filter `status === "paid"` prior to grouping cleanly'],
          starterCode: `function aggPaidByCat(orders) {\n  // return map of category -> paid sum\n}\nconst res = aggPaidByCat([{ cat: 'pro', status: 'paid', amount: 100 }, { cat: 'pro', status: 'void', amount: 500 }, { cat: 'team', status: 'paid', amount: 250 }]);\nconsole.log(res.pro, res.team);`,
          hint: 'Iterate after filtering `o.status === "paid"` cleanly.',
          testCases: [{ input: '', expectedOutput: '100 250' }],
          solutionCode: `function aggPaidByCat(orders) {\n  return orders.filter(o => o.status === 'paid').reduce((acc, o) => {\n    acc[o.cat] = (acc[o.cat] || 0) + o.amount;\n    return acc;\n  }, {});\n}\nconst res = aggPaidByCat([{ cat: 'pro', status: 'paid', amount: 100 }, { cat: 'pro', status: 'void', amount: 500 }, { cat: 'team', status: 'paid', amount: 250 }]);\nconsole.log(res.pro, res.team);`,
          solutionExplanation: 'Executes `$match` before `$group` cleanly ignoring voided entries.'
        },
        mcqs: [
          { q: 'Inside MongoDB Aggregation Pipelines, where should `$match` and `$sort` appear cleanly whenever possible?', opts: ['**As early as possible (Stage 1)** BEFORE `$group`/`$lookup`/`$unwind` so collection B-Tree indexes execute and shrink downstream docs!', 'Always last step', 'Always after `$unwind`', 'Outside pipeline'], ans: 0, exp: 'Early `$match` slashes RAM/CPU and leverages indexes cleanly.' },
          { q: 'Which aggregation stage deconstructs an array field into one output document per array element?', opts: ['**`$unwind`**', '`$project`', '`$bucket`', '`$merge`'], ans: 0, exp: 'Note `{ path: "$tags", preserveNullAndEmptyArrays: true }` avoids dropping parent docs with empty arrays!' },
          { q: 'Stage calculating sums, averages, and counts grouped by category key (like SQL `GROUP BY`)?', opts: ['**`$group: { _id: "$category", total: { $sum: 1 } }`**', '`$sort`', '`$lookup`', '`$match`'], ans: 0, exp: 'Remember `$group` has a 100 MiB RAM limit unless optimized or spilled via disk.' },
          { q: 'What silent bug triggers on `{ $unwind: "$items" }` when an order has `items: []`?', opts: ['Throws syntax error', '**Drops that parent document completely** from the pipeline unless **`preserveNullAndEmptyArrays: true`** is passed!', 'Inserts 0 items', 'Turns array to string'], ans: 1, exp: 'Always double-check whether empty-array parents must remain!' },
          { q: 'Why does **`$project`** at the *end* of a pipeline after `$match`/`$sort` sometimes beat `$addFields` early?', opts: ['Putting computed/reshaping stages BEFORE `$sort` can block MongoDB from recognizing index sort order!', 'Deletes indexes', 'Only `$project` handles strings', 'Disables `$group`'], ans: 0, exp: 'Filter and sort on indexed original keys first cleanly!' }
        ]
      },
      {
        id: 'mongo-lookup-facets-pipelines',
        title: 'Advanced Pipelines: Correlated `$lookup`, `$facet` Pagination & `$merge`/`$out`',
        chapterTitle: 'Chapter 2: Aggregation Pipelines',
        difficulty: 'Advanced',
        estimatedMinutes: 19,
        subtopics: ['$lookup equality vs uncorrelated/correlated `pipeline: [...]`!', 'Avoiding 16MB `$facet` overflow pitfalls!', 'Window functions (`$setWindowFields` in MongoDB 5.0+)', 'Materializing rollups cleanly via `$merge`'],
        shortSummary: 'Join related collections with sub-pipelined **`$lookup`**, compute total counts alongside page slices with **`$facet`** (watching 16 MiB traps!), and materialize rollups with **`$merge`**.',
        whyImportant: 'Putting `{ $facet: { rows: [...], total: [...] } }` right BEFORE filtering/slicing giant arrays crashes pipelines with `BSONObj size > 16MB`! Run `$match` BEFORE `$facet`, and index your foreign `$lookup` field!',
        realWorldUse: 'Filtered catalog results + total page counts, precomputed analytics (`$merge`), and moving rankings (`$setWindowFields`).',
        explanation: ['Always create an index on the **`foreignField`** of every `$lookup` collection (`orders.userId`) — otherwise every joined document triggers a slow `COLLSCAN` on the foreign collection!', 'Modern MongoDB 5.0+ also includes **`$setWindowFields`** for SQL-style running totals, moving averages, and `$denseRank` directly inside aggregations, plus **`$merge`** to incrementally upsert materialized rollup collections!'],
        howItWorks: '`$lookup` probes the foreign collection index per batch; `$merge` writes aggregated outputs into a persistent target collection cleanly without downtime (`whenMatched: "replace" | "merge"`).',
        syntax: 'db.orders.aggregate([\n  { $match: { status: "paid" } },\n  { $facet: { items: [{ $limit: 10 }], total: [{ $count: "n" }] } }\n]);',
        keyRules: ['ALWAYS index `foreignField` inside `$lookup` target collections!', 'Place **`$match`** and **`$sort`** BEFORE `$facet` so `$facet` does NOT buffer entire 500 MB collections into one 16 MiB BSON object!', 'Prefer **`$merge`** over `$out` when updating materialized summary collections incrementally without replacing the whole collection atomically'],
        commonMistakes: ['Missing an index on `$lookup` `foreignField` (turns joins into $O(N \\times M)$ quadratic stalls!)', 'Using `$facet` at the top of a giant collection hitting the 16 MiB BSON output limit'],
        terminology: [
          { term: '$facet', definition: 'Multi-branch aggregation stage computing paginated slices and total counts concurrently (`$match` MUST precede it!).' },
          { term: '$merge vs $out', definition: '`$merge` incrementally upserts/merges outputs into an existing collection cleanly, whereas `$out` replaces an entire collection wholesale.' }
        ],
        code: `const docs = [{ id: 1, paid: true, v: 50 }, { id: 2, paid: false, v: 99 }, { id: 3, paid: true, v: 80 }];\nconst filtered = docs.filter(d => d.paid);\nconst facet = { data: filtered.slice(0, 1), totalCount: filtered.length };\nconsole.log(facet.data[0].id, facet.totalCount);`,
        expectedOutput: '1 2',
        lineByLine: [
          { line: 'const filtered = docs.filter(d => d.paid);', explanation: 'Runs `$match` BEFORE `$facet` so only matching candidates split into `data` and `totalCount`.' }
        ],
        exercise: {
          title: 'Safe Match-Before-Facet Paginator',
          question: 'Write JS `paginateFacet(docs, cat, pageSize)` that matches `{ cat }` FIRST, then returns `{ page: matched.slice(0, pageSize), total: matched.length }`.',
          requirements: ['Apply category `$match` prior to slicing `$facet` results cleanly'],
          starterCode: `function paginateFacet(docs, cat, pageSize) {\n  // return { page, total }\n}\nconst out = paginateFacet([{ id: 1, cat: 'db' }, { id: 2, cat: 'web' }, { id: 3, cat: 'db' }], 'db', 1);\nconsole.log(out.page.length, out.total);`,
          hint: 'Filter by `d.cat === cat` before building the facet summary.',
          testCases: [{ input: '', expectedOutput: '1 2' }],
          solutionCode: `function paginateFacet(docs, cat, pageSize) {\n  const matched = docs.filter(d => d.cat === cat);\n  return { page: matched.slice(0, pageSize), total: matched.length };\n}\nconst out = paginateFacet([{ id: 1, cat: 'db' }, { id: 2, cat: 'web' }, { id: 3, cat: 'db' }], 'db', 1);\nconsole.log(out.page.length, out.total);`,
          solutionExplanation: 'Mirrors safe `$match -> $facet` catalog pagination cleanly.'
        },
        mcqs: [
          { q: 'Why does omitting an index on `foreignField` during a MongoDB **`$lookup`** cause severe production latency?', opts: ['Syntax error', 'Without an index on the foreign join key, every parent document can trigger a slow **`COLLSCAN`** across the foreign collection!', 'Breaks `$project`', 'Disables `_id`'], ans: 1, exp: 'Just like SQL foreign keys, index `$lookup` join columns cleanly!' },
          { q: 'Why MUST `$match` precede **`$facet`** in paginated catalog pipelines?', opts: ['`$facet` bundles all sub-pipeline results into a **single BSON document capped at 16 MiB** AND early `$match` uses indexes!', 'Syntax forbids `$match` after', 'Deletes rows', 'Required for `_id`'], ans: 0, exp: 'Remember `$facet` itself also blocks index optimization across its inner branches!' },
          { q: 'Difference between **`$merge`** and **`$out`** at the end of a scheduled MongoDB rollup aggregation?', opts: ['Identical', '**`$merge`** incrementally inserts/updates/merges into an existing target collection cleanly (`whenMatched`), whereas **`$out`** drops & swaps the whole collection!', '`$out` runs faster in JS', '`$merge` skips `_id`'], ans: 1, exp: 'Also `$merge` supports writing onto Sharded Collections cleanly!' },
          { q: 'MongoDB 5.0+ aggregation stage equivalent to SQL Window Functions (`SUM() OVER`, `$denseRank`, moving averages)?', opts: ['`$groupWindow`', '**`$setWindowFields`**!', '`$partitionBy`', '`$over`'], ans: 1, exp: 'Computes running totals & rankings without collapsing detail documents!' },
          { q: 'Why limit `$lookup` `pipeline: [...]` inner stages with explicit `$match` + `$project`?', opts: ['Avoids hitting the **16 MiB** parent document cap when pulling huge arrays of child fields into `as: "..."`!', 'Disables `_id`', 'Converts arrays to maps', 'Needed only for sharding'], ans: 0, exp: 'Project strictly required foreign fields cleanly!' }
        ]
      },
      {
        id: 'mongo-expr-atlas-search',
        title: 'Expression Queries (`$expr`), Text vs Atlas Search (`$search`) & Graph (`$graphLookup`)',
        chapterTitle: 'Chapter 2: Aggregation Pipelines',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['Comparing two fields inside same doc via `$expr` (`$gt: ["$spent", "$budget"]`)', '$expr index caveat!', 'MongoDB Atlas Search ($search Lucene) vs built-in $text limitations', '$graphLookup recursive hierarchy traversal'],
        shortSummary: 'Compare fields within the same document cleanly using **`$expr`**, traverse parent trees recursively with **`$graphLookup`**, and distinguish built-in `$text` from **Atlas Search (`$search`)**.',
        whyImportant: 'Basic `$text` indexes allow only ONE text index per collection and lack fuzzy typo matching—knowing **`$search` (Atlas Lucene)** vs `$text` and **`$expr`** index limitations saves painful rewrites!',
        realWorldUse: 'Over-budget alerts (`spent > budget`), category tree breadcrumbs (`$graphLookup`), and typo-tolerant SaaS search bars.',
        explanation: ['Standard `find({ spent: { $gt: ... } })` only compares against constants—use **`{ $expr: { $gt: ["$spent", "$budget"] } }`** to compare two fields on the SAME document cleanly (keep equality/prefix filters outside `$expr` so B-Tree indexes still run!).', 'For rich full-text autocomplete & fuzzy matching on MongoDB Atlas, **`$search`** (Apache Lucene) dramatically outperforms basic single-index `$text`.'],
        howItWorks: '`$graphLookup` executes breadth-first recursive hops up to `maxDepth` inside a collection; `$search` queries dedicated Lucene indexes directly as Stage 1.',
        syntax: 'db.budgets.find({ orgId: 10, $expr: { $gt: ["$spent", "$limit"] } });',
        keyRules: ['Pair `$expr` field comparisons with regular indexed predicates (`orgId: 10`) so MongoDB avoids scanning the entire collection', 'Use **`maxDepth`** cleanly inside `$graphLookup` to guard hierarchical graph traversals', 'Use Atlas **`$search`** as Stage 1 cleanly for fuzzy typo-tolerant or faceted full-text search'],
        commonMistakes: ['Putting ALL predicates inside `$expr` instead of regular `{ status: "active" }` indexable filters', 'Trying to create 2 separate `$text` indexes on one collection (MongoDB allows at most ONE `$text` index per collection!)'],
        terminology: [
          { term: '$expr', definition: 'Query operator unlocking aggregation expressions (comparing two document fields like `$spent > $budget`) inside `.find()` / `$match`.' },
          { term: '$graphLookup', definition: 'Recursive BFS aggregation stage traversing self-referencing hierarchies (`parentId` -> `_id`) inside MongoDB.' }
        ],
        code: `const budgets = [{ team: 'A', spent: 90, limit: 100 }, { team: 'B', spent: 130, limit: 100 }];\nconsole.log(budgets.filter(b => b.spent > b.limit).map(b => b.team).join(','));`,
        expectedOutput: 'B',
        lineByLine: [
          { line: 'budgets.filter(b => b.spent > b.limit)', explanation: 'Evaluates `$expr: { $gt: ["$spent", "$limit"] }` cross-field check cleanly.' }
        ],
        exercise: {
          title: 'Over-Quota Document Expression Check',
          question: 'Write JS `overQuotaTeams(rows, org)` filtering `r.org === org` (indexed filter) AND `r.used > r.quota` (`$expr`), returning matching `r.team` array.',
          requirements: ['Combine scoped equality filter with `$expr` two-field comparison cleanly'],
          starterCode: `function overQuotaTeams(rows, org) {\n  // return array of team names\n}\nconsole.log(overQuotaTeams([{ org: 1, team: 'Api', used: 120, quota: 100 }, { org: 1, team: 'Web', used: 50, quota: 100 }, { org: 2, team: 'Other', used: 200, quota: 50 }], 1).join(','));`,
          hint: 'Filter `r.org === org && r.used > r.quota` and map `r.team`.',
          testCases: [{ input: '', expectedOutput: 'Api' }],
          solutionCode: `function overQuotaTeams(rows, org) {\n  return rows.filter(r => r.org === org && r.used > r.quota).map(r => r.team);\n}\nconsole.log(overQuotaTeams([{ org: 1, team: 'Api', used: 120, quota: 100 }, { org: 1, team: 'Web', used: 50, quota: 100 }, { org: 2, team: 'Other', used: 200, quota: 50 }], 1).join(','));`,
          solutionExplanation: 'Combines fast org equality pruning with `$expr` cross-field evaluation.'
        },
        mcqs: [
          { q: 'MongoDB operator enabling a `.find()` query to compare TWO fields on the same document (`spent > budget`)?', opts: ['`$where` JS eval (slow!)', '**`$expr: { $gt: ["$spent", "$budget"] }`**!', '`$elemMatch`', '`$lookup`'], ans: 1, exp: 'Never use slow deprecated JS `$where` when native `$expr` works inside C++ engine cleanly!' },
          { q: 'Limit on standard built-in **`$text`** indexes per MongoDB collection (which Atlas `$search` cleanly overcomes)?', opts: ['Unlimited', 'At most **1 `$text` index per collection** (and no fuzzy typo matching)!', '10', '0 on Replica Sets'], ans: 1, exp: 'Atlas Search (`$search`) supports multi-field fuzzy, autocomplete, and BM25 scoring.' },
          { q: 'Aggregation stage performing recursive parent-child category/social-graph lookups inside MongoDB?', opts: ['**`$graphLookup`** (with `maxDepth`)!', '`$unwind`', '`$facet`', '`$bucket`'], ans: 0, exp: 'Equivalent to SQL `WITH RECURSIVE` hierarchy walks.' },
          { q: 'Why NEVER use JS string **`$where: "this.a > this.b"`** in production MongoDB queries?', opts: ['Runs a V8 JavaScript thread evaluation per document, disables indexes, and risks JS code-injection if unvalidated!', 'Only works on numbers', 'Drops TTL', 'Deletes `_id`'], ans: 0, exp: '`$expr` replaces `$where` completely cleanly and safely!' },
          { q: 'Stage position requirement for MongoDB Atlas Search **`$search`** inside `.aggregate([...])`?', opts: ['Last stage', '**MUST be the very FIRST stage (`index 0`)** of the pipeline!', 'Inside `$lookup` only', 'After `$group`'], ans: 1, exp: 'Applies Lucene search filtering upfront cleanly.' }
        ]
      }
    ]
  },
  {
    id: 'mongo-m3-indexes-tx',
    title: 'Module 3: ESR Compound Indexes, Schema Validation & Transactions',
    description: 'Design fast ESR compound indexes, TTL/Partial/Wildcard indexes, $jsonSchema collection rules, and Replica-Set ACID transactions.',
    topics: [
      {
        id: 'mongo-esr-indexes',
        title: 'Compound Indexes, The ESR Rule (`Equality -> Sort -> Range`) & TTL Expiration',
        chapterTitle: 'Chapter 3: Indexing & Performance',
        difficulty: 'Intermediate',
        estimatedMinutes: 19,
        subtopics: ['ESR Rule (Equality, Sort, Range)', 'Auditing IXSCAN vs COLLSCAN & `totalDocsExamined` in explain()', 'TTL auto-expiring session/OTP indexes (`expireAfterSeconds`)', 'Multikey Indexes on Arrays & Cartesian Multikey Bloat'],
        shortSummary: 'Design textbook compound MongoDB indexes using the **ESR Rule (`Equality -> Sort -> Range`)**, audit `explain("executionStats")`, and auto-purge sessions via **TTL** indexes.',
        whyImportant: 'Ordering compound index fields `(range, equality)` instead of **ESR `(Equality, Sort, Range)`** forces expensive in-memory sorting (`SORT` hitting 100 MB caps!) and broad scans!',
        realWorldUse: 'Paginated catalog feeds, OTP/session auto-deletion (`TTL`), and `explain()` latency triage.',
        explanation: ['Apply MongoDB’s **ESR Rule** to every compound query: place **Equality** keys (`status: "paid"`) first, **Sort** key (`createdAt: -1`) second, and **Range** filter (`price: { $gte: 50 }`) last! Notice why: equality fixes the prefix, sort matches the pre-sorted index order (eliminating blocking `SORT` stages!), and range scans bounded values.', 'Use **TTL indexes** (`expireAfterSeconds: 3600` on a `BSON Date` field) so background monitors auto-delete expired sessions/OTPs cleanly. Wait: remember MongoDB **forbids** indexing TWO separate arrays inside the same compound index (**Parallel Arrays Multikey Error**)!'],
        howItWorks: 'Compound B-Trees sort lexicographically by key tuples; `explain("executionStats")` verifies `IXSCAN` plus low `totalKeysExamined / nReturned` ratios.',
        syntax: 'db.courses.createIndex({ category: 1, xp: -1, updatedAt: 1 }); // E -> S -> R',
        keyRules: ['Follow **ESR**: **Equality -> Sort -> Range** on compound index keys', 'Verify `winningPlan.stage === "IXSCAN"` AND `totalDocsExamined` close to `nReturned` via `.explain("executionStats")`', 'NEVER index two separate array fields in one compound index (MongoDB rejects Parallel Array Multikey indexes!)'],
        commonMistakes: ['Putting `$gte` Range fields BEFORE Sort fields in a compound index, causing blocking in-memory sorts', 'Setting TTL indexes on `String` dates instead of `BSON Date` objects'],
        terminology: [
          { term: 'ESR Rule', definition: 'MongoDB compound index ordering guideline: Equality predicates first, Sort fields second, Range inequalities last.' },
          { term: 'Multikey Index', definition: 'Index created automatically when indexing an array field, storing one key entry per unique array item.' }
        ],
        code: `function esrOrder(eqKeys, sortKeys, rangeKeys) {\n  return [...eqKeys, ...sortKeys, ...rangeKeys];\n}\nconsole.log('Index order:', esrOrder(['category'], ['xp'], ['createdAt']).join(' -> '));`,
        expectedOutput: 'Index order: category -> xp -> createdAt',
        lineByLine: [
          { line: 'return [...eqKeys, ...sortKeys, ...rangeKeys];', explanation: 'Constructs exact Equality -> Sort -> Range compound index order.' }
        ],
        exercise: {
          title: 'Compound Index ESR Key Ordering',
          question: 'Write JS `buildEsrIndex(querySpec)` accepting `{ eq: string[], sort: string[], range: string[] }` and returning comma-joined `"k:dir"` entries (`1` for eq/range, `-1` for sort descending string if given, or `"k"` list cleanly). Let’s return `eq.concat(sort, range).join(",")`.',
          requirements: ['Order compound keys strictly Equality -> Sort -> Range'],
          starterCode: `function buildEsrIndex(spec) {\n  // return ordered keys joined by ","\n}\nconsole.log(buildEsrIndex({ eq: ['tenantId', 'status'], sort: ['createdAt'], range: ['total'] }));`,
          hint: 'Return `[...spec.eq, ...spec.sort, ...spec.range].join(",")` cleanly.',
          testCases: [{ input: '', expectedOutput: 'tenantId,status,createdAt,total' }],
          solutionCode: `function buildEsrIndex(spec) {\n  return [...spec.eq, ...spec.sort, ...spec.range].join(',');\n}\nconsole.log(buildEsrIndex({ eq: ['tenantId', 'status'], sort: ['createdAt'], range: ['total'] }));`,
          solutionExplanation: 'Applies ESR ordering deterministically across Equality, Sort, and Range fields.'
        },
        mcqs: [
          { q: 'Optimal ESR compound index for `db.tracks.find({ cat: "web", xp: { $gt: 100 } }).sort({ name: 1 })`?', opts: ['`{ cat: 1, name: 1, xp: 1 }` (**Equality -> Sort -> Range**)!', '`{ xp: 1, name: 1, cat: 1 }`', '`{ name: 1, xp: 1, cat: 1 }`', 'Single `{ xp: 1 }`'], ans: 0, exp: 'Equality narrows prefix, Sort avoids blocking RAM sort, Range scans cleanly!' },
          { q: 'Execution stage inside `.explain("executionStats")` confirming a slow unindexed full collection scan?', opts: ['**`COLLSCAN`**', '`IXSCAN`', '`IDHACK`', '`COUNT_SCAN`'], ans: 0, exp: 'Also verify `totalDocsExamined` isn’t 1000x larger than `nReturned`!' },
          { q: 'Special MongoDB index automatically purging expired OTP / session documents after `expireAfterSeconds`?', opts: ['**TTL Index (`expireAfterSeconds` on a `BSON Date` field)**', 'Sparse index', 'Text index', 'Hashed shard key'], ans: 0, exp: 'Background monitor runs roughly every 60 seconds (never expect exact millisecond expiry!).' },
          { q: 'Error triggered if you run `createIndex({ tags: 1, scores: 1 })` when BOTH `tags` and `scores` contain arrays in a document?', opts: ['Doubles speed', '**Cannot index parallel arrays** (`tags` and `scores` cannot both be multikey arrays in one index)!', 'Deletes arrays', 'Uses TTL'], ans: 1, exp: 'Avoids $N \\times M$ Cartesian index entry explosion.' },
          { q: 'Covered query optimization rule in MongoDB (`totalDocsExamined === 0`): what field MUST be explicitly excluded if not inside the index?', opts: ['**`_id: 0`** (`{ _id: 0, title: 1 }` alongside `{ title: 1 }` index)!', '`$unwind`', '`updatedAt`', '`allowDiskUse`'], ans: 0, exp: 'Projections include `_id` by default unless explicitly suppressed with `_id: 0`!' }
        ]
      },
      {
        id: 'mongo-partial-wildcard-indexes',
        title: 'Partial Indexes (`partialFilterExpression`), Sparse & Wildcard Indexes',
        chapterTitle: 'Chapter 3: Indexing & Performance',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['partialFilterExpression indexing strictly active/non-null subsets!', 'Why Partial Indexes replace legacy Sparse Indexes cleanly!', 'Wildcard Indexes (`$**`) for dynamic user-defined EAV attributes', 'Hidden Indexes (`hideIndex()`) safe deprecation'],
        shortSummary: 'Cut index RAM footprint cleanly using **Partial Indexes** (`partialFilterExpression`), index unknown user metadata with **Wildcard (`$**`)** indexes, and safely test dropping indexes via **`hideIndex()`**.',
        whyImportant: 'Classic **`sparse: true`** only skips *missing* fields—failing `E11000` on two users having `phone: null`! **`partialFilterExpression: { phone: { $type: "string" } }`** fixes that cleanly!',
        realWorldUse: 'Optional `UNIQUE` social handles (`phone` / `githubId`), sparse active queues, and dynamic product attributes (`specs.$**`).',
        explanation: ['Whenever an optional field (`phone`) should be `UNIQUE` ONLY when actually populated, use **`partialFilterExpression: { phone: { $type: "string" } }`**—letting unlimited accounts stay without a phone (`missing` or `null`) without colliding!', 'For unknown dynamic key-value bags (`specs.color`, `specs.voltage`), index **`{ "specs.$**": 1 }`** selectively rather than global `$**` across huge documents.'],
        howItWorks: 'Partial indexes insert B-Tree keys strictly for documents matching the `partialFilterExpression` filter cleanly.',
        syntax: 'db.users.createIndex({ phone: 1 }, { unique: true, partialFilterExpression: { phone: { $type: "string" } } });',
        keyRules: ['Prefer **Partial Indexes** over legacy `sparse: true` (sparse still rejects duplicate explicit `null` values!)', 'Scope **Wildcard Indexes** narrowly (`"specs.$**"`) rather than root `"$**"`', 'Test removing heavy unused indexes safely first via `db.col.hideIndex("idx_name")`'],
        commonMistakes: ['Creating `{ unique: true, sparse: true }` on optional fields and crashing when clients submit explicit `{ phone: null }` twice!', 'Expecting a Partial Index `{ partialFilterExpression: { status: "open" } }` to accelerate a query omitting `status: "open"`!'],
        terminology: [
          { term: 'partialFilterExpression', definition: 'Filter gating which documents enter a MongoDB index—ideal for optional `UNIQUE` constraints and tiny queue indexes.' },
          { term: 'Wildcard Index ($**)', definition: 'MongoDB index supporting arbitrary unknown nested attribute names inside a subdocument (`"attrs.$**": 1`).' }
        ],
        code: `const users = [{ id: 1, phone: null }, { id: 2, phone: null }, { id: 3, phone: '+1555' }];\nconst indexed = users.filter(u => typeof u.phone === 'string');\nconsole.log(indexed.length);`,
        expectedOutput: '1',
        lineByLine: [
          { line: 'users.filter(u => typeof u.phone === \'string\')', explanation: 'Mirrors `partialFilterExpression: { phone: { $type: "string" } }` skipping both nulls safely!' }
        ],
        exercise: {
          title: 'Optional Unique Handle Filter Check',
          question: 'Write JS `checkPartialUnique(docs, newHandle)` simulating `partialFilterExpression: { handle: { $type: "string" } }` uniqueness: allow multiple `null`/missing handles, reject only duplicate non-empty strings (`"OK"` vs `"E11000"`).',
          requirements: ['Allow unlimited null/missing values while rejecting duplicate string handles'],
          starterCode: `function checkPartialUnique(docs, newHandle) {\n  // return "OK" or "E11000"\n}\nconst existing = [{ handle: null }, { handle: 'ada' }];\nconsole.log(checkPartialUnique(existing, null), checkPartialUnique(existing, 'ada'), checkPartialUnique(existing, 'sam'));`,
          hint: 'Skip uniqueness collision check when `typeof newHandle !== "string"`.',
          testCases: [{ input: '', expectedOutput: 'OK E11000 OK' }],
          solutionCode: `function checkPartialUnique(docs, newHandle) {\n  if (typeof newHandle !== 'string') return 'OK';\n  return docs.some(d => d.handle === newHandle) ? 'E11000' : 'OK';\n}\nconst existing = [{ handle: null }, { handle: 'ada' }];\nconsole.log(checkPartialUnique(existing, null), checkPartialUnique(existing, 'ada'), checkPartialUnique(existing, 'sam'));`,
          solutionExplanation: 'Solves the classic `{ sparse: true, unique: true }` null-collision bug cleanly.'
        },
        mcqs: [
          { q: 'Why does **`partialFilterExpression: { email: { $type: "string" } }`** beat legacy `{ unique: true, sparse: true }` on optional fields?', opts: ['Smaller UUIDs', 'Sparse indexes **STILL collide `E11000` if two users send explicit `email: null`**; Partial Indexes skip `null` cleanly!', 'Works on `COLLSCAN` only', 'Disables `_id`'], ans: 1, exp: 'Partial Indexes cleanly supersede Sparse Indexes in MongoDB 3.2+!' },
          { q: 'Why might MongoDB ignore your Partial Index (`partialFilterExpression: { archived: false }`) during `find({ orgId: 5 })`?', opts: ['Index broken', 'The query `find` predicate **MUST explicitly include `archived: false`** so the planner knows every match sits inside the partial index!', 'Needs `$unwind`', 'Too fast'], ans: 1, exp: 'Query must mathematically imply the partial index filter.' },
          { q: 'Zero-risk command testing whether dropping a 10 GB index breaks any slow reports before calling `dropIndex`?', opts: ['**`db.collection.hideIndex("idx_name")`** (instant `unhideIndex` rollback if latency spikes!)', '`deleteIndex`', '`compact()`', '`reIndex()`'], ans: 0, exp: 'Added cleanly in MongoDB 4.4+!' },
          { q: 'Best practice when using a MongoDB **Wildcard Index (`$**`)** on custom e-commerce product specs (`specs.weight`, `specs.dpi`)?', opts: ['Index the entire root `{"$**": 1}` blindly', 'Scope tightly to **`{ "specs.$**": 1 }`** so stable common fields stay in focused compound indexes!', 'Use `$text` instead', 'Store CSV'], ans: 1, exp: 'Remember Wildcard Indexes cannot enforce `unique` or support compound sort+filter easily.' },
          { q: 'Default **maximum total indexes** allowed per single MongoDB collection?', opts: ['8', '**64** (though in practice keep `< 10–15` to avoid heavy write overhead!)', '256', 'Unlimited'], ans: 1, exp: 'Monitor `$indexStats` to drop zero-ops unused indexes cleanly!' }
        ]
      },
      {
        id: 'mongo-tx-schema',
        title: 'Schema Validation (`$jsonSchema`) & Multi-Document ACID Transactions',
        chapterTitle: 'Chapter 3: Indexing & Performance',
        difficulty: 'Intermediate',
        estimatedMinutes: 18,
        subtopics: ['$jsonSchema collection validators (`validationAction: "error"`)', 'Single-document atomic ACID guarantee without transactions!', 'Replica Set / Sharded requirement for multi-doc `withTransaction`', '60-second max transaction runtime & transient retry loops'],
        shortSummary: 'Enforce strict database-level types via **`$jsonSchema`** validators, leverage MongoDB’s **single-document atomicity**, and run multi-collection **`session.withTransaction()`** safely when needed.',
        whyImportant: 'Wait: unlike SQL where updating 1 entity + nested lines needs a transaction, **single-document writes in MongoDB are ALREADY atomic!** Use multi-doc transactions strictly when spanning multiple documents/collections—always on a **Replica Set**!',
        realWorldUse: 'Enforcing required BSON fields (`validationLevel: "strict"`), wallet transfers across accounts, and billing consistency.',
        explanation: ['Setting `{ validator: { $jsonSchema: { required: ["userId", "xp"], properties: { xp: { bsonType: "int", minimum: 0 } } } } }` protects MongoDB against buggy APIs or scripts even without Mongoose!', 'When multi-document atomicity *is* required (moving funds between 2 separate account docs), wrap **`await session.withTransaction(async () => ...)`** cleanly passing `{ session }` on EVERY operation inside the callback (note: multi-doc transactions require a Replica Set and default to a 60s lifetime!).'],
        howItWorks: '`withTransaction` uses WiredTiger snapshot isolation across replica-set oplogs and automatically retries `TransientTransactionError` & `UnknownTransactionCommitResult`!',
        syntax: 'await session.withTransaction(async () => {\n  await accts.updateOne({ _id: a }, { $inc: { bal: -50 } }, { session });\n  await accts.updateOne({ _id: b }, { $inc: { bal: 50 } }, { session });\n});',
        keyRules: ['Model coupled invariants inside ONE document first (single-doc atomicity needs zero transaction overhead!)', 'Always pass **`{ session }`** to EVERY read/write inside `withTransaction` (forgetting `{ session }` runs that query OUTSIDE the transaction!)', 'Configure `$jsonSchema` DB validators so bad writes reject at the storage layer cleanly'],
        commonMistakes: ['Forgetting `{ session }` on one `findOne`/`updateOne` inside `withTransaction` (silent partial non-atomic bug!)', 'Attempting `startTransaction()` against a bare standalone local `mongod` without `--replSet`'],
        terminology: [
          { term: '$jsonSchema Validator', definition: 'Collection-level JSON Schema validation rule enforced atomically by MongoDB on inserts and updates.' },
          { term: 'Session Pass-Through ({ session })', definition: 'Mandatory option attaching each driver operation inside `withTransaction` to the active snapshot lock context.' }
        ],
        code: `function checkSchema(doc) {\n  return typeof doc.userId === 'string' && Number.isInteger(doc.xp) && doc.xp >= 0;\n}\nconsole.log('Single doc write ACID:', checkSchema({ userId: 'u1', xp: 100 }));`,
        expectedOutput: 'Single doc write ACID: true',
        lineByLine: [
          { line: 'typeof doc.userId === \'string\' && Number.isInteger(doc.xp) && doc.xp >= 0;', explanation: 'Models `$jsonSchema` `bsonType` + `minimum` constraints cleanly.' }
        ],
        exercise: {
          title: 'Multi-Doc Session Transfer Guard',
          question: 'Write JS `transferTx(ledger, fromId, toId, amt)` checking `amt > 0` and `ledger[fromId] >= amt` atomically; throw `"INSUFFICIENT"` if failing (mutating neither!), else debit `fromId` & credit `toId` returning `"COMMITTED"`.',
          requirements: ['Preserve zero partial debit on insufficient funds cleanly'],
          starterCode: `function transferTx(ledger, fromId, toId, amt) {\n  // return "COMMITTED" or "ABORTED"\n}\nconst db = { a: 100, b: 20 };\nconsole.log(transferTx(db, 'a', 'b', 40), db.a, db.b, transferTx(db, 'a', 'b', 90), db.a);`,
          hint: 'Check `amt > 0 && (ledger[fromId] ?? 0) >= amt` before mutating either key.',
          testCases: [{ input: '', expectedOutput: 'COMMITTED 60 60 ABORTED 60' }],
          solutionCode: `function transferTx(ledger, fromId, toId, amt) {\n  if (amt <= 0 || (ledger[fromId] ?? 0) < amt) return 'ABORTED';\n  ledger[fromId] -= amt;\n  ledger[toId] = (ledger[toId] ?? 0) + amt;\n  return 'COMMITTED';\n}\nconst db = { a: 100, b: 20 };\nconsole.log(transferTx(db, 'a', 'b', 40), db.a, db.b, transferTx(db, 'a', 'b', 90), db.a);`,
          solutionExplanation: 'Prevents half-completed multi-document account mutations cleanly.'
        },
        mcqs: [
          { q: 'Are updates mutating 3 nested fields inside ONE single MongoDB document atomic without starting a multi-doc Transaction?', opts: ['**Yes! Single-document writes are always atomic and isolated in MongoDB!**', 'No, requires `session.withTransaction` always', 'Only in aggregations', 'Only under 1 KB'], ans: 0, exp: 'Embedding tightly coupled entities eliminates transaction overhead!' },
          { q: 'Infrastructure requirement before MongoDB allows multi-document ACID transactions (`startTransaction`)?', opts: ['**Replica Set** (or Sharded Cluster — never bare standalone `mongod`!)', 'GraphQL server', 'Docker root', 'Minimum 64 GB RAM'], ans: 0, exp: 'MongoDB Atlas clusters run Replica Sets out of the box cleanly.' },
          { q: 'How does MongoDB enforce required fields and non-negative types right in the database (beyond app/Mongoose checks)?', opts: ['**`$jsonSchema` collection validator**!', 'SQL `FOREIGN KEY`', 'README doc', 'Optional `ObjectId`'], ans: 0, exp: 'Guards against raw Compass/script writes too.' },
          { q: 'Sneaky bug when an `updateOne` inside `session.withTransaction(async () => ...)` omits `{ session }`?', opts: ['Throws compile error', 'That query silently executes **OUTSIDE the transaction** and commits immediately even if the rest rolls back!', 'Pauses 60s', 'Deletes `session`'], ans: 1, exp: 'ALWAYS thread `{ session }` into every driver call inside `withTransaction`!' },
          { q: 'Advantage of using the callback helper **`session.withTransaction(...)`** over manual `startTransaction()` / `commitTransaction()`?', opts: ['Automatically wraps & retries **`TransientTransactionError`** and **`UnknownTransactionCommitResult`** cleanly!', 'Skips Replica Set check', 'Removes 60s limit', 'Disables locks'], ans: 0, exp: 'Always prefer the modern `withTransaction()` callback API cleanly.' }
        ]
      }
    ]
  },
  {
    id: 'mongo-m4-ops-scale',
    title: 'Module 4: Production Ops, Sharding, Serverless Pooling & Security',
    description: 'Master Atlas connection pooling in Serverless/Next.js, Write/Read Concerns (w:"majority"), Horizontal Sharding keys, and security hardening.',
    topics: [
      {
        id: 'mongo-atlas-pooling',
        title: 'Serverless Pooling, Lean Projections & Write/Read Concerns (`w: "majority"`)',
        chapterTitle: 'Chapter 4: Operations & Scale',
        difficulty: 'Beginner',
        estimatedMinutes: 17,
        subtopics: ['Caching MongoClient globally in Vercel/Next.js/Lambda!', 'Omitting PII & huge arrays via `.project()`', 'Write Concern `w: "majority"` & `j: true` durability', 'Read Preference (`primary` vs `secondaryPreferred`) lag risks'],
        shortSummary: 'Prevent serverless connection storms by caching **`MongoClient`** promises globally, trim wire payloads with **Projections**, and protect writes via **`w: "majority"`**.',
        whyImportant: 'Calling `await MongoClient.connect()` inside every Next.js/Express API route rapidly exhausts Atlas connection pools (`M0`/`M10` limits)—and weak write concerns (`w: 1`) can roll back acknowledged writes during primary failover!',
        realWorldUse: 'Next.js + MongoDB Atlas Vercel apps, Node microservices, and resilient durable payment stores.',
        explanation: ['Store a module/global-scoped **`clientPromise`** outside route handlers so warm serverless instances reuse existing pooled sockets across requests without creating new TLS connections per click.', 'Set **`writeConcern: { w: "majority" }`** (default in MongoDB 5.0+) for critical state so a majority of replica nodes confirm before returning success—preventing acknowledged writes from rolling back after sudden primary failover!'],
        howItWorks: 'MongoClient maintains an internal non-blocking driver connection pool (`maxPoolSize`); projections filter fields server-side right before BSON serialization.',
        syntax: 'const cursor = users.find({ active: true }, { projection: { passwordHash: 0 } });',
        keyRules: ['Cache `MongoClient` connection promise at module/global scope (`globalThis._mongoClientPromise`) across serverless invocations', 'Never project `passwordHash` or unneeded 100 KB blobs over API wires', 'Keep **`w: "majority"`** on durable writes (`readConcern: "majority"` when stale-read rollback safety matters)'],
        commonMistakes: ['Calling `await client.connect(); ... await client.close();` per API handler in Next.js/Vercel!', 'Routing immediate post-write user reads to `secondaryPreferred` replicas causing missing newly created items'],
        terminology: [
          { term: 'Write Concern (w: "majority")', definition: 'Guarantee waiting until a quorum majority of replica-set members persist the write before acknowledging, preventing failover rollbacks.' },
          { term: 'Projection Exclusion/Inclusion', definition: 'Server-side field filtering (`{ name: 1 }` or `{ secret: 0 }`) minimizing network and RAM payload size.' }
        ],
        code: `const user = { id: 1, name: 'Dev', passwordHash: 'xyz_secret' };\nconst pub = { id: user.id, name: user.name };\nconsole.log(Object.keys(pub).join(','));`,
        expectedOutput: 'id,name',
        lineByLine: [
          { line: 'const pub = { id: user.id, name: user.name };', explanation: 'Models `{ projection: { passwordHash: 0 } }` excluding sensitive secrets server-side.' }
        ],
        exercise: {
          title: 'Global Singleton Pool & Safe Projection',
          question: 'Write JS `projectSafeUsers(docs)` returning strictly `{ id, name }` for active (`d.active === true`) documents, omitting `secret`.',
          requirements: ['Filter active records and project strictly non-sensitive fields'],
          starterCode: `function projectSafeUsers(docs) {\n  // return safe projected items\n}\nconst res = projectSafeUsers([{ id: 1, name: 'Ada', active: true, secret: 'abc' }, { id: 2, name: 'X', active: false, secret: 'def' }]);\nconsole.log(JSON.stringify(res));`,
          hint: 'Filter active docs then map `{ id: d.id, name: d.name }` cleanly.',
          testCases: [{ input: '', expectedOutput: '[{"id":1,"name":"Ada"}]' }],
          solutionCode: `function projectSafeUsers(docs) {\n  return docs.filter(d => d.active === true).map(d => ({ id: d.id, name: d.name }));\n}\nconst res = projectSafeUsers([{ id: 1, name: 'Ada', active: true, secret: 'abc' }, { id: 2, name: 'X', active: false, secret: 'def' }]);\nconsole.log(JSON.stringify(res));`,
          solutionExplanation: 'Prevents sensitive secret leaks over the wire cleanly.'
        },
        mcqs: [
          { q: 'Why NEVER call `client.connect()` and `client.close()` fresh inside every Next.js API / Vercel Serverless handler?', opts: ['MongoDB forbids two clients', 'TLS + SCRAM auth handshakes slow every request AND parallel spikes exhaust Atlas connection limits cleanly!', 'Drops indexes', 'Breaks JSON'], ans: 1, exp: 'Cache one global `clientPromise` singleton and keep `maxPoolSize` sensible (`~10`)!' },
          { q: 'What does `collection.find({}, { projection: { title: 1, _id: 0 } })` optimize?', opts: ['Creates an index', 'Sends minimal payloads across the network (and unlocks zero-heap-read **Covered Queries** when `_id: 0` matches an index)!', 'Deletes passwords', 'Turns off oplog'], ans: 1, exp: 'Remember MongoDB forbids mixing inclusion `1` and exclusion `0` in one projection—EXCEPT `_id: 0`!' },
          { q: 'Which Write Concern protects critical payments from rolling back if the Primary node crashes right after acknowledging?', opts: ['`w: 0`', '**`writeConcern: { w: "majority" }`**!', '`j: false`', '`ordered: false`'], ans: 1, exp: 'Majority-committed oplog entries survive automated Replica Set elections.' },
          { q: 'Error triggered if a single projection mixes inclusion and exclusion like `{ name: 1, secret: 0 }`?', opts: ['Works silently', 'Throws **`Projection cannot have a mix of inclusion and exclusion`** (`_id: 0` is the ONLY allowed exception)!', 'Drops `name`', 'Returns `null`'], ans: 1, exp: 'Either list strictly wanted fields (`1`) OR strictly excluded fields (`0`).' },
          { q: 'Why keep `readPreference: "primary"` for user dashboards immediately following a write?', opts: ['Secondary replicas lag asynchronously cleanly causing stale reads right after mutations!', 'Secondaries disallow indexes', 'Primary skips TLS', 'Secondaries delete TTL'], ans: 0, exp: 'Reserve `secondaryPreferred` cleanly for non-critical BI reporting reads.' }
        ]
      },
      {
        id: 'mongo-sharding-shard-keys',
        title: 'Horizontal Scaling: Replica Sets vs Sharding & Choosing Shard Keys',
        chapterTitle: 'Chapter 4: Operations & Scale',
        difficulty: 'Advanced',
        estimatedMinutes: 18,
        subtopics: ['Replica Set (HA & read scale) vs Sharding (write & storage scale)', 'Bad monotonic Shard Keys (`_id` ObjectId hotspot!)', 'Hashed vs Compound Range Shard Keys (`{ tenantId: 1, _id: 1 }`)', 'Targeted queries (`IXSCAN` on 1 shard) vs Scatter-Gather across all shards'],
        shortSummary: 'Distinguish High-Availability **Replica Sets** from horizontal **Sharded Clusters**, and choose non-hotspot **Compound Shard Keys** cleanly avoiding `ObjectId` write bottlenecks.',
        whyImportant: 'Sharding a collection with `{ _id: 1 }` (`ObjectId` monotonic timestamp) sends 100% of new inserts to the **LAST single shard** ("Write Hotspot")—giving zero write scaling despite paying for 10 shards!',
        realWorldUse: 'Multi-terabyte SaaS scaling (`{ tenantId: 1, _id: 1 }`), regional zone sharding, and high-throughput ingestion.',
        explanation: ['Always start with vertical scaling + indexes + caching BEFORE Sharding (sharding adds `mongos` routing & distributed join complexity). A **Replica Set** gives HA failover cleanly, while **Sharding** splits massive collections into chunk ranges across multiple shards.', 'Pick a Shard Key with **high cardinality**, **uniform write distribution**, and matching your **most common query filter (`{ orgId: 1, _id: 1 }` or `{ userId: "hashed" }`)** so queries hit **1 targeted shard** instead of expensive scatter-gather across 10 shards!'],
        howItWorks: '`mongos` routers inspect config-server chunk metadata: queries carrying the shard key route straight to 1 shard; queries missing it broadcast Scatter-Gather to every shard.',
        syntax: 'sh.shardCollection("app.events", { tenantId: 1, _id: 1 });',
        keyRules: ['Avoid pure monotonically increasing **Ranged `_id` / `createdAt`** Shard Keys on insert-heavy clusters (causes single-shard write hotspots!)', 'Include your multi-tenant query filter (`tenantId`) as the Shard Key prefix so customer queries avoid Scatter-Gather', 'Remember MongoDB 4.4+ allows refining/resharding Shard Keys, though picking right upfront stays vastly cheaper!'],
        commonMistakes: ['Sharding on low-cardinality `{ plan: 1 }` (`"free"`, `"pro"` = only 2 jumbo un-splittable chunks!)', 'Sharding prematurely on a 20 GB database where a compound index solves the issue in 5 minutes'],
        terminology: [
          { term: 'Shard Key Write Hotspot', definition: 'Routing 100% of sequential inserts onto one single max-range shard when sharding by monotonic `_id` or timestamps.' },
          { term: 'Scatter-Gather Query', definition: '`mongos` broadcasting a query missing the shard key across ALL cluster shards, inflating tail latency cleanly.' }
        ],
        code: `function routeShard(shardCount, tenantHash) {\n  return tenantHash % shardCount;\n}\nconsole.log('Target shard:', routeShard(4, 17), 'Count:', 1);`,
        expectedOutput: 'Target shard: 1 Count: 1',
        lineByLine: [
          { line: 'return tenantHash % shardCount;', explanation: 'Routes tenant queries straight to 1 targeted shard rather than Scatter-Gather across 4.' }
        ],
        exercise: {
          title: 'Shard Key Quality Evaluator',
          question: 'Write JS `evalShardKey(kind)` returning `"TARGETED_BALANCED"` for `"compound_tenant_id"` or `"hashed_user_id"`, `"HOTSPOT"` for `"monotonic_objectid"`, and `"LOW_CARDINALITY"` for `"boolean_flag"`.',
          requirements: ['Classify MongoDB shard key scalability traits accurately'],
          starterCode: `function evalShardKey(kind) {\n  // return classification\n}\nconsole.log(evalShardKey('compound_tenant_id'), evalShardKey('monotonic_objectid'), evalShardKey('boolean_flag'));`,
          hint: 'Map each shard key pattern cleanly.',
          testCases: [{ input: '', expectedOutput: 'TARGETED_BALANCED HOTSPOT LOW_CARDINALITY' }],
          solutionCode: `function evalShardKey(kind) {\n  if (kind === 'monotonic_objectid') return 'HOTSPOT';\n  if (kind === 'boolean_flag') return 'LOW_CARDINALITY';\n  return 'TARGETED_BALANCED';\n}\nconsole.log(evalShardKey('compound_tenant_id'), evalShardKey('monotonic_objectid'), evalShardKey('boolean_flag'));`,
          solutionExplanation: 'Captures the 3 classic MongoDB shard-key evaluation criteria: cardinality, write spread, and query isolation.'
        },
        mcqs: [
          { q: 'Why does sharding a high-insert event collection purely by Range `{ _id: 1 }` (default `ObjectId`) fail to scale writes?', opts: ['`ObjectId` cannot split', 'Monotonically increasing timestamps send **100% of new inserts to the single highest-range shard** (Write Hotspot)!', 'Disables WiredTiger', 'Turns off Atlas'], ans: 1, exp: 'Use Hashed (`{ _id: "hashed" }`) or Compound (`{ tenantId: 1, _id: 1 }`) cleanly!' },
          { q: 'Benefit of Compound Shard Key **`{ tenantId: 1, _id: 1 }`** over `{ _id: "hashed" }` in multi-tenant SaaS?', opts: ['No config servers needed', 'All of one tenant’s reads route cleanly to **1 targeted shard** (avoiding Scatter-Gather) while distributing tenants smoothly!', 'Compresses BSON 50%', 'Allows unindexed `$lookup`'], ans: 1, exp: 'Best of both worlds: high cardinality + targeted tenant reads.' },
          { q: 'What fails catastrophically if you shard a 10M-user collection on `{ countryCode: 1 }` with 80% of traffic in `"US"`?', opts: ['Low cardinality creates an **un-splittable Jumbo Chunk** hotspot on the `"US"` shard!', 'Deletes European users', 'Turns off `$match`', 'Breaks `ObjectId`'], ans: 0, exp: 'Never pick low-cardinality shard keys (`boolean`, `status`, `country` alone).' },
          { q: 'What happens when a query omits the Shard Key completely (`find({ email: "x" })`) on a 12-shard cluster?', opts: ['Throws syntax error', '`mongos` performs a **Scatter-Gather** query hitting ALL 12 shards!', 'Checks only shard 0', 'Uses TTL'], ans: 1, exp: 'Keep frequent queries aligned with the Shard Key!' },
          { q: 'When should you upgrade to Sharding vs simply scaling a 3-node Replica Set?', opts: ['From day 1 on 100 MB', 'Only when single-shard **RAM/Storage/IOPS write throughput saturates** vertically — Replica Sets already provide HA failover & read scaling!', 'On every Next.js app', 'Whenever `$unwind` is used'], ans: 1, exp: 'Unsharded Replica Sets handle tremendous scale cleanly with simpler ops.' }
        ]
      },
      {
        id: 'mongo-security-backups-monitoring',
        title: 'Security (NoSQL Injection, RBAC, TLS) & Backups (`mongodump --oplog`)',
        chapterTitle: 'Chapter 4: Operations & Scale',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['NoSQL `$gt` / `$ne` object injection in Express/JSON APIs!', 'Validating request inputs strictly with Zod/TypeScript strings', 'Least-privilege RBAC roles & VPC PrivateLink / TLS', 'Consistent Replica-Set backups (`mongodump --oplog` / Atlas snapshots)'],
        shortSummary: 'Close **NoSQL Operator Injection** (`{ password: { $ne: "" } }`) holes cleanly with strict runtime schema validation (Zod), enforce least-privilege RBAC, and capture point-in-time consistent backups.',
        whyImportant: 'Passing raw Express `req.body` into `users.findOne({ email: req.body.email, token: req.body.token })` lets an attacker send `{ "token": { "$gt": "" } }` in JSON to bypass authentication completely!',
        realWorldUse: 'Securing Node/Express APIs against NoSQL injection, HIPAA/PCI RBAC isolation, and disaster recovery.',
        explanation: ['CRITICAL Security Rule: Express `express.json()` parses arbitrary nested objects! If an attacker posts `{ "email": "admin@co.com", "code": { "$ne": null } }`, passing `req.body.code` straight into `findOne` matches ANY code! Validate inputs strictly via **Zod (`z.string()`)** or cast explicitly (`String(req.body.code)`)!', 'For backups on live Replica Sets, pass **`--oplog`** cleanly to `mongodump` (or use Atlas Continuous Cloud Backups) so point-in-time consistency holds across collections.'],
        howItWorks: 'Zod schema parsing strips/rejects unexpected `$`-prefixed operator objects before queries construct BSON filter trees.',
        syntax: '// NEVER pass raw req.body objects into queries:\nconst email = z.string().email().parse(req.body.email);',
        keyRules: ['ALWAYS parse & validate external HTTP inputs cleanly with **Zod** (`z.string()`, `z.number()`) — never pass untrusted `req.body` directly into MongoDB queries!', 'Disable unauthenticated default MongoDB instances — bind private VPC + enforce **SCRAM-SHA-256** + **TLS** + least-privilege `readWrite` app roles', 'Use `mongodump --oplog` / Atlas Snapshots for consistent point-in-time backups'],
        commonMistakes: ['Passing `{ token: req.body.token }` straight into `findOne()` allowing `{ "$ne": null }` login/reset bypasses!', 'Leaving database `root`/`atlasAdmin` credentials inside `.env` files shipped or overly broad across microservices'],
        terminology: [
          { term: 'NoSQL Operator Injection', definition: 'Attacker sending JSON operator payloads like `{ "$gt": "" }` via `req.body` to subvert MongoDB query filters unless validated as primitives.' },
          { term: 'mongodump --oplog', definition: 'Backup flag capturing live oplog tail entries during dump so restored multi-collection states remain consistent cleanly.' }
        ],
        code: `function sanitizeToken(raw) {\n  if (typeof raw !== 'string') return 'REJECT_OPERATOR_INJECTION';\n  return raw.length > 0 ? 'SAFE_STRING' : 'EMPTY';\n}\nconsole.log(sanitizeToken({ $ne: null }), sanitizeToken('tok_123'));`,
        expectedOutput: 'REJECT_OPERATOR_INJECTION SAFE_STRING',
        lineByLine: [
          { line: 'if (typeof raw !== \'string\') return \'REJECT_OPERATOR_INJECTION\';', explanation: 'Blocks malicious `{ "$ne": null }` JSON operator payloads before hitting `.findOne()`!' }
        ],
        exercise: {
          title: 'NoSQL $ Operator Sanitizer',
          question: 'Write JS `safeFilterValue(val)` returning `"OK:" + val` ONLY if `typeof val === "string"` and `!val.startsWith("$")`, else `"BLOCKED"`.',
          requirements: ['Reject non-string object payloads and `$`-prefixed operator strings cleanly'],
          starterCode: `function safeFilterValue(val) {\n  // return "OK:..." or "BLOCKED"\n}\nconsole.log(safeFilterValue({ $gt: '' }), safeFilterValue('$ne'), safeFilterValue('ada@dev.io'));`,
          hint: 'Check `typeof val !== "string" || val.startsWith("$")` cleanly.',
          testCases: [{ input: '', expectedOutput: 'BLOCKED BLOCKED OK:ada@dev.io' }],
          solutionCode: `function safeFilterValue(val) {\n  if (typeof val !== 'string' || val.startsWith('$')) return 'BLOCKED';\n  return 'OK:' + val;\n}\nconsole.log(safeFilterValue({ $gt: '' }), safeFilterValue('$ne'), safeFilterValue('ada@dev.io'));`,
          solutionExplanation: 'Stops JSON-body NoSQL operator injection at the API boundary.'
        },
        mcqs: [
          { q: 'What security vulnerability opens when an API runs `db.users.findOne({ email: req.body.email, resetCode: req.body.code })` on raw unvalidated JSON?', opts: ['CSS leak', '**NoSQL Operator Injection** — sending `{"code": {"$ne": ""}}` bypasses exact token equality!', 'Buffer overflow', 'Deadlock'], ans: 1, exp: 'Validate every query field strictly as a primitive string/number via Zod!' },
          { q: 'Authentication plugin preferred in modern MongoDB (vs deprecated `MONGODB-CR`)?', opts: ['**SCRAM-SHA-256** (and X.509 / OIDC)', 'Cleartext', 'MD5', 'SSH only'], ans: 0, exp: 'Enforce TLS + SCRAM-SHA-256 + IP/VPC PrivateLink allowlists.' },
          { q: 'Why pass **`--oplog`** when taking a live `mongodump` on a Replica Set?', opts: ['Skips indexes', 'Records concurrent writes into an oplog dump alongside snapshots so `mongorestore --oplogReplay` gives a consistent point-in-time state!', 'Compresses strings 50%', 'Turns off `_id`'], ans: 1, exp: 'Avoids half-written cross-collection skew during live dumps.' },
          { q: 'Built-in MongoDB role appropriate for a normal backend microservice reading/writing ONLY one app DB?', opts: ['`root`', '**`readWrite`** scoped strictly to that single database!', '`clusterAdmin`', '`dbOwner` on `admin`'], ans: 1, exp: 'Never grant `root` or `atlasAdmin` to web application containers.' },
          { q: 'Extra danger if `sanitize` middleware strips `$` only at top-level keys without recursive checking or Zod parsing?', opts: ['Nested payloads like `{ user: { $where: "..." } }` still sneak past shallow sanitizers — **explicit positive Zod schema parsing (`z.string()`) wins cleanly**!', 'Kills `ObjectId`', 'Breaks `limit`', 'Slows RAM'], ans: 0, exp: 'Always allowlist valid shapes cleanly rather than fragile regex blacklists.' }
        ]
      },
      {
        id: 'mongo-time-series-capped',
        title: 'Time-Series Collections, Capped Collections & Data Modeling Patterns',
        chapterTitle: 'Chapter 4: Operations & Scale',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['MongoDB 5.0+ native Time-Series Collections (`timeseries: { timeField, metaField }`)', 'Columnar compression & automatic internal bucketing', 'Computed Pattern pre-aggregating read-heavy counters', 'Subset Pattern keeping hot array slices inside main docs'],
        shortSummary: 'Compress telemetry & sensor streams automatically with MongoDB 5.0+ **Time-Series Collections**, and apply advanced patterns (**Subset Pattern**, **Computed Pattern**) cleanly.',
        whyImportant: 'Classic `Bucket Pattern` boilerplate is now **built automatically** into MongoDB 5.0+ Time-Series collections—delivering ~70–90% storage compression and fast clustered scans out of the box!',
        realWorldUse: 'IoT metrics, stock/crypto tick feeds (`timeseries`), and trimming giant review lists (`Subset Pattern`).',
        explanation: ['Declare `db.createCollection("metrics", { timeseries: { timeField: "ts", metaField: "sensorId", granularity: "minutes" }, expireAfterSeconds: 2592000 })` — MongoDB transparently buckets adjacent readings into compressed columnar pages internally!', 'Meanwhile, the **Subset Pattern** keeps just the **latest 10 reviews** embedded on a `Product` doc for fast first paint while offloading the remaining 50,000 reviews to a referenced `reviews` collection!'],
        howItWorks: 'Time-Series collections store columnar batches sorted by `(metaField, timeField)` seamlessly beneath normal `find`/`aggregate` APIs.',
        syntax: 'db.createCollection("telemetry", { timeseries: { timeField: "ts", metaField: "device" } });',
        keyRules: ['Set `metaField` cleanly to stable low-frequency grouping metadata (like `deviceId` or `orgId`), never changing per-reading metrics!', 'Use the **Subset Pattern** whenever 95% of UI loads only display the top 5–10 child items (`latestReviews`)', 'Prefer Time-Series collections + TTL over legacy rigid **Capped Collections** unless tailing legacy tailable cursors specifically'],
        commonMistakes: ['Putting rapidly changing metrics (`cpuTemp`) inside `metaField` (destroys time-series bucketing compression cleanly!)', 'Embedding all 5,000 reviews on `Product` when pages render only the first 5 (`Subset Pattern` fixes working set RAM!)'],
        terminology: [
          { term: 'Subset Pattern', definition: 'Embedding ONLY the most recently/frequently accessed 5–10 child items inside a parent doc while referencing the complete archive separately.' },
          { term: 'metaField', definition: 'MongoDB Time-Series field identifying the static source entity (`sensorId`, `symbol`) used to group compressed buckets.' }
        ],
        code: `const product = { sku: 'CAM-1', topReviews: ['Great!', 'Solid'], totalCount: 1420 };\nconsole.log(product.topReviews.length, product.totalCount);`,
        expectedOutput: '2 1420',
        lineByLine: [
          { line: 'topReviews: [\'Great!\', \'Solid\'], totalCount: 1420', explanation: 'Models Subset + Computed Patterns keeping hot product payloads tiny.' }
        ],
        exercise: {
          title: 'Bounded Subset Pattern Capping Helper',
          question: 'Write JS `pushSubsetReview(doc, review, maxKeep)` prepending `review` to `doc.latestReviews`, slicing down to `maxKeep`, and incrementing `doc.totalReviews` (`$inc`).',
          requirements: ['Keep bounded hot array via `$slice` semantics while incrementing computed count'],
          starterCode: `function pushSubsetReview(doc, review, maxKeep) {\n  // update doc.latestReviews and doc.totalReviews\n}\nconst p = { latestReviews: ['r2', 'r1'], totalReviews: 2 };\npushSubsetReview(p, 'r3', 2);\nconsole.log(p.latestReviews.join(','), p.totalReviews);`,
          hint: 'Use `unshift(review)` + `.slice(0, maxKeep)` and `doc.totalReviews += 1`.',
          testCases: [{ input: '', expectedOutput: 'r3,r2 3' }],
          solutionCode: `function pushSubsetReview(doc, review, maxKeep) {\n  doc.latestReviews = [review, ...doc.latestReviews].slice(0, maxKeep);\n  doc.totalReviews += 1;\n  return doc;\n}\nconst p = { latestReviews: ['r2', 'r1'], totalReviews: 2 };\npushSubsetReview(p, 'r3', 2);\nconsole.log(p.latestReviews.join(','), p.totalReviews);`,
          solutionExplanation: 'Combines MongoDB Subset + Computed Patterns keeping parent documents lean indefinitely.'
        },
        mcqs: [
          { q: 'MongoDB schema pattern storing ONLY the newest 5–10 reviews directly on `Product` (alongside `totalReviews` count) while archiving the other 20,000 in `reviews`?', opts: ['Unbounded Array', '**Subset Pattern + Computed Pattern**!', 'Outlier anti-pattern', 'Capped Collection'], ans: 1, exp: 'Renders product pages in 1 fast read while keeping documents tiny in WiredTiger cache!' },
          { q: 'Field role mistake that ruins compression & clustering in a MongoDB 5.0+ **Time-Series Collection**?', opts: ['Using `Date` for `timeField`', 'Putting high-cardinality changing measurements (`price`, `temp`) inside **`metaField`** instead of static source IDs (`sensorId`)!', 'Adding TTL `expireAfterSeconds`', 'Using `ObjectId`'], ans: 1, exp: 'Every unique `metaField` value creates its own separate compressed bucket stream!' },
          { q: 'Why do modern MongoDB **Time-Series Collections** beat DIY `$push` bucket arrays on sensor data?', opts: ['Automatically bucket, compress columnar pages (~80% smaller!), cluster, and support clean `find`/`TTL` natively!', 'Skips timestamps', 'Only works offline', 'Turns off WiredTiger'], ans: 0, exp: 'Built-in engine support since MongoDB 5.0.' },
          { q: 'Advantage of **Computed Pattern** (`totalSold` updated via `$inc` on checkout) vs aggregating 500,000 orders on every catalog page view?', opts: ['Converts BSON to CSV', 'Turns expensive $O(N)$ live `$group` aggregations into $O(1)$ instant single-field reads!', 'Disables indexes', 'Deletes history'], ans: 1, exp: 'Ideal when reads vastly outnumber writes (1000:1).' },
          { q: 'Why avoid legacy **Capped Collections** for modern reliable queues?', opts: ['Wait: Capped collections **forbid arbitrary `deleteOne`**, require fixed byte size caps overwriting oldest un-processed items silently!', 'Too fast', 'No `_id` allowed', 'Requires Postgres'], ans: 0, exp: 'Use TTL + normal collections (or Streams/Redis) instead of Capped Collections.' }
        ]
      },
      {
        id: 'mongo-explain-winning-plan',
        title: 'Diagnosing Performance: Reading `explain("executionStats")` & Covered Queries',
        chapterTitle: 'Chapter 4: Operations & Scale',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['COLLSCAN vs IXSCAN -> FETCH vs PROJECTION_COVERED', 'Inspecting nReturned vs totalKeysExamined vs totalDocsExamined', 'Spot blocking in-memory SORT stage (>100 MB crash risk)', 'Building true zero-FETCH Covered Queries (`_id: 0`)'],
        shortSummary: 'Master **`explain("executionStats")`** to catch silent `COLLSCAN`s, bloated `totalDocsExamined` ratios, blocking `SORT` stages, and achieve zero-disk **`PROJECTION_COVERED`** queries.',
        whyImportant: 'Seeing `IXSCAN` alone in `.explain()` isn’t enough: if `totalKeysExamined = 500,000` to return `nReturned = 10` (or an unindexed `SORT` sits above `IXSCAN`), your index key order is wrong!',
        realWorldUse: 'Tuning slow MongoDB Atlas queries, eliminating `Sort exceeded memory limit` errors, and trimming IOPS bills.',
        explanation: ['Always run **`db.col.find(...).explain("executionStats")`** and inspect 4 numbers: `winningPlan.stage`, `nReturned`, `totalKeysExamined`, and `totalDocsExamined`. Ideally `totalDocsExamined === nReturned` (and `0` for Covered Queries where `projection: { _id: 0, ... }` fits wholly inside the index!).', 'If you spot an unindexed **`SORT`** stage sitting above `IXSCAN`, reorder your compound index via **ESR** (`Equality -> Sort -> Range`) so MongoDB reads pre-sorted directly!'],
        howItWorks: '`executionStats` runs the winning plan natively and reports exact keys scanned, documents fetched from WiredTiger pages, and execution millis.',
        syntax: 'db.orders.find({ orgId: 1, status: "paid" }).sort({ createdAt: -1 }).explain("executionStats");',
        keyRules: ['Verify `nReturned` stays close to `totalKeysExamined` and `totalDocsExamined` in `executionStats`', 'Eliminate blocking `SORT` stages above `IXSCAN` via ESR Sort-field alignment', 'Include **`_id: 0`** when aiming for zero-fetch Covered Queries (`totalDocsExamined: 0`)'],
        commonMistakes: ['Using bare `.explain()` (`queryPlanner` default) without `"executionStats"`, missing `totalDocsExamined` counts!', 'Forgetting `_id: 0` on covered projections, forcing `FETCH` lookups back into documents just for `_id`'],
        terminology: [
          { term: 'totalDocsExamined === 0', definition: 'Signature of a MongoDB **Covered Query** satisfied 100% from index keys (`PROJECTION_COVERED`) with zero document fetches.' },
          { term: 'Blocking SORT Stage', definition: 'In-memory sort step occurring when no index satisfies `sort()`, capped at 100 MiB RAM unless `allowDiskUse`.' }
        ],
        code: `function evalExplain(stats) {\n  if (stats.stage === 'COLLSCAN') return 'NEEDS_INDEX';\n  if (stats.hasSortStage) return 'REORDER_ESR_SORT';\n  return stats.totalDocsExamined === 0 ? 'COVERED_FASTEST' : 'INDEXED_OK';\n}\nconsole.log(evalExplain({ stage: 'IXSCAN', hasSortStage: false, totalDocsExamined: 0 }), evalExplain({ stage: 'COLLSCAN', hasSortStage: true, totalDocsExamined: 50000 }));`,
        expectedOutput: 'COVERED_FASTEST NEEDS_INDEX',
        lineByLine: [
          { line: 'stats.totalDocsExamined === 0 ? \'COVERED_FASTEST\'', explanation: 'Detects zero-fetch `PROJECTION_COVERED` execution plans cleanly.' }
        ],
        exercise: {
          title: 'Explain Plan Selectivity Checker',
          question: 'Write JS `checkSelectivity(nReturned, totalDocsExamined)` returning `"EFFICIENT"` if `nReturned > 0 && totalDocsExamined <= nReturned * 2` (or `totalDocsExamined === 0` when covered), else `"POOR_INDEX"`.',
          requirements: ['Flag wasteful index/collection scans examining far more docs than returned'],
          starterCode: `function checkSelectivity(nReturned, totalDocsExamined) {\n  // return "EFFICIENT" or "POOR_INDEX"\n}\nconsole.log(checkSelectivity(10, 0), checkSelectivity(10, 10), checkSelectivity(5, 80000));`,
          hint: 'Return `"EFFICIENT"` when `totalDocsExamined === 0 || (nReturned > 0 && totalDocsExamined <= nReturned * 2)`.',
          testCases: [{ input: '', expectedOutput: 'EFFICIENT EFFICIENT POOR_INDEX' }],
          solutionCode: `function checkSelectivity(nReturned, totalDocsExamined) {\n  if (totalDocsExamined === 0) return 'EFFICIENT';\n  return (nReturned > 0 && totalDocsExamined <= nReturned * 2) ? 'EFFICIENT' : 'POOR_INDEX';\n}\nconsole.log(checkSelectivity(10, 0), checkSelectivity(10, 10), checkSelectivity(5, 80000));`,
          solutionExplanation: 'Automates `explain("executionStats")` efficiency triage cleanly.'
        },
        mcqs: [
          { q: 'Why pass **`"executionStats"`** to `.explain("executionStats")` rather than calling bare `.explain()`?', opts: ['Bare `.explain()` deletes indexes', 'Bare `.explain()` shows only the planned tree (`queryPlanner`), whereas `"executionStats"` actually runs & reports `nReturned`, `totalDocsExamined`, & `executionTimeMillis`!', 'Runs faster', 'Only works in Python'], ans: 1, exp: 'Inspect actual runtime metrics before concluding a query is fast!' },
          { q: 'Hallmark of a **Covered Query** inside MongoDB `executionStats`?', opts: ['`COLLSCAN` = 0', '**`totalDocsExamined === 0`** (`PROJECTION_COVERED`, zero document fetches because all projected fields live inside the index)!', '`SORT` stage present', '`nReturned === 0`'], ans: 1, exp: 'Remember to include **`_id: 0`** if `_id` is not inside the compound index!' },
          { q: 'What tells you a query is throwing `"Sort exceeded memory limit of 104857600 bytes"` (100 MiB) unless fixed?', opts: ['A blocking **`SORT`** stage sitting above `IXSCAN` because the compound index wasn’t ordered via **ESR (Equality -> Sort -> Range)**!', 'Too many projections', 'Missing `$unwind`', 'TTL enabled'], ans: 0, exp: 'Align compound index keys to satisfy `.sort()` natively without RAM sorting!' },
          { q: 'If `totalKeysExamined = 250,000` and `nReturned = 12` during an `IXSCAN`, what likely happened?', opts: ['Query is ideal', 'Range/prefix selectivity is poor (e.g., `$gte` range or low-selectivity key appeared BEFORE tighter Equality fields in compound index)!', 'Covered query', 'Replica set lag'], ans: 1, exp: 'Reorder equality keys left of range filters!' },
          { q: 'Tool inside **MongoDB Atlas** flagging frequent `COLLSCAN`s and recommending exact missing ESR compound indexes automatically?', opts: ['**Performance Advisor**!', '`mongodump`', '`GridFS`', '`mongoimport`'], ans: 0, exp: 'Surfaces top unindexed production queries from real traffic!' }
        ]
      },
      {
        id: 'mongo-collations-regex-tuning',
        title: 'Case-Insensitive Collations (`strength: 2`) & Anchored Regex Index Usage',
        chapterTitle: 'Chapter 4: Operations & Scale',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['Case-insensitive Indexes via Collation (`locale: "en", strength: 2`)', 'Matching query collation to index collation!', 'Anchored regex `/^code/i` vs unanchored `/code/` index scans', 'Why `/^prefix/` case-sensitive beats unanchored regex'],
        shortSummary: 'Build fast case-insensitive indexes via **MongoDB Collations (`strength: 2`)** and avoid full index/collection scans caused by unanchored or `/i` case-insensitive regexes.',
        whyImportant: 'Writing `.find({ email: /^ada/i })` STILL scans EVERY index key unless backed by a case-insensitive **Collation Index (`strength: 2`)** cleanly!',
        realWorldUse: 'Case-insensitive email/username lookups, prefix autocomplete, and international sorting.',
        explanation: ['To make `{ email: 1 }` case-insensitive cleanly, specify `collation: { locale: "en", strength: 2 }` on **BOTH `createIndex` AND every `.find()` query**! Wait: if a query omits `{ collation: ... }`, MongoDB ignores the collation index!', 'On regexes: anchored case-sensitive prefix **`/^sql/`** executes a crisp B-Tree range seek, whereas unanchored **`/sql/`** or case-insensitive **`/^sql/i`** (without collation) must examine ALL keys!'],
        howItWorks: 'Collation strength `1` ignores case+diacritics, `2` ignores case while respecting accents, and `3` (default) enforces exact casing.',
        syntax: 'db.users.createIndex({ email: 1 }, { unique: true, collation: { locale: "en", strength: 2 } });',
        keyRules: ['Match the exact `collation` object on BOTH `createIndex(...)` and `.find(...).collation(...)` queries!', 'Anchor regex prefix lookups strictly with `^` (`/^prefix/`) — or use Atlas Search for fuzzy/substring search cleanly', 'Normalize emails (`email.toLowerCase().trim()`) at write time as an even simpler zero-gotcha alternative!'],
        commonMistakes: ['Creating a `strength: 2` collation index and forgetting `.collation({ locale: "en", strength: 2 })` on `.find()` (silently falls back to `COLLSCAN`!)', 'Using unanchored `/term/i` regexes on 5M-doc collections instead of `$search` / prefix / normalized fields'],
        terminology: [
          { term: 'Collation Strength 2', definition: 'MongoDB Unicode collation setting performing case-insensitive comparisons while distinguishing base accents cleanly.' },
          { term: 'Anchored Prefix Regex', definition: 'Regular expression starting with `^` (`/^pro/`) able to seek B-Tree range bounds directly without scanning every key.' }
        ],
        code: `function isRegexIndexFriendly(patternStr, flags) {\n  return patternStr.startsWith('^') && !flags.includes('i');\n}\nconsole.log(isRegexIndexFriendly('^sql', ''), isRegexIndexFriendly('sql', 'i'));`,
        expectedOutput: 'true false',
        lineByLine: [
          { line: 'patternStr.startsWith(\'^\') && !flags.includes(\'i\')', explanation: 'Anchored case-sensitive prefix regexes seek standard B-Tree ranges directly!' }
        ],
        exercise: {
          title: 'Regex & Normalized Email Index Guard',
          question: 'Write JS `emailLookupStrategy(hasCollationMatch, storesLowercase)` returning `"FAST_INDEX"` if either is `true`, else `"SLOW_SCAN"`.',
          requirements: ['Enforce either matched collation or normalized lowercase storage cleanly'],
          starterCode: `function emailLookupStrategy(hasCollationMatch, storesLowercase) {\n  // return "FAST_INDEX" or "SLOW_SCAN"\n}\nconsole.log(emailLookupStrategy(false, true), emailLookupStrategy(false, false));`,
          hint: 'Check `hasCollationMatch || storesLowercase` cleanly.',
          testCases: [{ input: '', expectedOutput: 'FAST_INDEX SLOW_SCAN' }],
          solutionCode: `function emailLookupStrategy(hasCollationMatch, storesLowercase) {\n  return (hasCollationMatch || storesLowercase) ? 'FAST_INDEX' : 'SLOW_SCAN';\n}\nconsole.log(emailLookupStrategy(false, true), emailLookupStrategy(false, false));`,
          solutionExplanation: 'Prevents forgotten `.collation()` or `/i` full-index scans on user logins.'
        },
        mcqs: [
          { q: 'Gotcha when creating a case-insensitive index `{ collation: { locale: "en", strength: 2 } }` on `users.email` in MongoDB?', opts: ['Only works on arrays', 'Client queries **MUST ALSO pass the exact `.collation({ locale: "en", strength: 2 })`** option or MongoDB skips that index!', 'Deletes duplicates', 'Disables `_id`'], ans: 1, exp: 'Or normalize `email.toLowerCase()` cleanly on write to skip collation boilerplate altogether!' },
          { q: 'Which regex runs an efficient B-Tree range seek in MongoDB without scanning every key in the index?', opts: ['`/auth/i`', '**`/^auth/`** (anchored start-of-string `^` without `/i` flag)!', '`/*auth/`', '`/[a-z]auth/`'], ans: 1, exp: 'Unanchored `/term/` or `/i` forces examining every index key!' },
          { q: 'What `collation` `strength` makes `"Cafe"` equal `"café"` (case-insensitive AND diacritic-insensitive)?', opts: ['`strength: 3`', '**`strength: 1`** (primary base characters only)!', '`strength: 2`', '`strength: 5`'], ans: 1, exp: '`1` = base char; `2` = base + accents (`e` != `é`, `A` == `a`); `3` = exact!' },
          { q: 'How do you make the **entire collection** default to a case-insensitive collation automatically so individual queries don’t forget?', opts: ['Set `collation` directly during `db.createCollection("users", { collation: ... })`!', 'Not supported', 'Use `$expr`', 'Restart `mongod`'], ans: 0, exp: 'Collection-level default collation applies seamlessly to queries & new indexes!' },
          { q: 'Even simpler alternative to collation indexes for `users.email` uniqueness?', opts: ['Store canonical **`email: input.trim().toLowerCase()`** cleanly alongside a standard `UNIQUE { email: 1 }` index!', 'Use regex `/i`', 'Drop unique index', 'Store array of casings'], ans: 0, exp: 'Zero query-collation mismatch risk cleanly across drivers & Atlas UI.' }
        ]
      },
      {
        id: 'mongo-geospatial-2dsphere',
        title: 'Geospatial Search (`2dsphere` GeoJSON, `$near` & `$geoWithin`)',
        chapterTitle: 'Chapter 4: Operations & Scale',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['GeoJSON Point format { type: "Point", coordinates: [lng, lat] }!', 'CRITICAL longitude-first [lng, lat] order!', '2dsphere spherical indexes vs legacy 2d flat', '$near sorted distance vs $geoWithin polygon'],
        shortSummary: 'Power location-aware store finders and delivery geofences in MongoDB using **GeoJSON `2dsphere` indexes**, **`$near`**, and **`$geoWithin`**—always remembering **[longitude, latitude]** coordinate order!',
        whyImportant: 'Reversing `[lat, lng]` instead of GeoJSON’s mandatory **`[longitude, latitude]`** order puts Austin or Bengaluru in the wrong ocean (or throws `Can\'t extract geo keys` outside `[-90, 90]` latitude bounds)!',
        realWorldUse: 'Ride-hailing nearby drivers (`$near`), delivery geofencing (`$geoWithin` Polygon), and branch locators.',
        explanation: ['Store coordinates cleanly as **GeoJSON**: `{ location: { type: "Point", coordinates: [-97.74, 30.26] } }` (`longitude` FIRST between `-180..180`, `latitude` SECOND between `-90..90`) and attach **`{ location: "2dsphere" }`**!', 'Use **`$near`** (returns results sorted closest-first with `$maxDistance` in **meters**) or **`$geoWithin`** (unordered fast polygon containment); in aggregations, remember **`$geoNear`** MUST be Stage 1!'],
        howItWorks: 'MongoDB partitions Earth’s sphere into S2 geometry cells indexed cleanly inside `2dsphere` B-Trees.',
        syntax: 'db.stores.createIndex({ location: "2dsphere" });\ndb.stores.find({ location: { $near: { $geometry: { type: "Point", coordinates: [-97.74, 30.26] }, $maxDistance: 5000 } } });',
        keyRules: ['ALWAYS put **LONGITUDE FIRST, LATITUDE SECOND** inside GeoJSON `coordinates: [lng, lat]`', 'Create a **`"2dsphere"`** index (`createIndex({ loc: "2dsphere" })`) — mandatory for `$near` / `$geoNear`!', 'Remember aggregation stage **`$geoNear`** MUST appear as the **very first stage** (`index 0`) cleanly'],
        commonMistakes: ['Writing `[lat, lng]` instead of `[lng, lat]` cleanly failing `latitude out of bounds [-90, 90]` on longitude `> 90` (like India/Tokyo `139°`)!', 'Putting `$match` BEFORE `$geoNear` in an aggregation pipeline (`$geoNear is only valid as the first stage in a pipeline`)'],
        terminology: [
          { term: 'GeoJSON [lng, lat]', definition: 'Standard RFC 7946 coordinate order putting longitude (`-180..180`) first and latitude (`-90..90`) second.' },
          { term: '$geoNear Stage', definition: 'Aggregation stage computing spherical meter distances (`distanceField`)—must be pipeline stage 0 backed by a `2dsphere` index.' }
        ],
        code: `function validGeoJsonPoint(coords) {\n  const [lng, lat] = coords;\n  return lng >= -180 && lng <= 180 && lat >= -90 && lat <= 90;\n}\nconsole.log(validGeoJsonPoint([77.59, 12.97]), validGeoJsonPoint([12.97, 139.69]));`,
        expectedOutput: 'true false',
        lineByLine: [
          { line: 'const [lng, lat] = coords;', explanation: 'Enforces GeoJSON `[longitude, latitude]` bounds rejecting swapped `(lat=12.97, lng=139.69)` errors!' }
        ],
        exercise: {
          title: 'GeoJSON Distance Radius Filter',
          question: 'Write JS `nearbyStores(stores, maxMeters)` formatting GeoJSON-valid (`coords[1] >= -90 && coords[1] <= 90`) stores with `distMeters <= maxMeters` sorted closest-first, returning `name` array.',
          requirements: ['Filter valid `[lng, lat]` GeoJSON points within `maxMeters` sorted ascending'],
          starterCode: `function nearbyStores(stores, maxMeters) {\n  // return sorted matching store names\n}\nconsole.log(nearbyStores([{ name: 'HubA', coords: [77.6, 12.9], distMeters: 1200 }, { name: 'Bad', coords: [12.9, 130.0], distMeters: 200 }, { name: 'HubB', coords: [77.5, 13.0], distMeters: 400 }], 2000).join(','));`,
          hint: 'Validate `lat` in `[-90, 90]` & `distMeters <= maxMeters`, sort ascending by `distMeters`.',
          testCases: [{ input: '', expectedOutput: 'HubB,HubA' }],
          solutionCode: `function nearbyStores(stores, maxMeters) {\n  return stores\n    .filter(s => s.coords[0] >= -180 && s.coords[0] <= 180 && s.coords[1] >= -90 && s.coords[1] <= 90 && s.distMeters <= maxMeters)\n    .sort((a, b) => a.distMeters - b.distMeters)\n    .map(s => s.name);\n}\nconsole.log(nearbyStores([{ name: 'HubA', coords: [77.6, 12.9], distMeters: 1200 }, { name: 'Bad', coords: [12.9, 130.0], distMeters: 200 }, { name: 'HubB', coords: [77.5, 13.0], distMeters: 400 }], 2000).join(','));`,
          solutionExplanation: 'Filters radius cleanly while guarding GeoJSON `[lng, lat]` order.'
        },
        mcqs: [
          { q: 'Mandatory coordinate ordering inside MongoDB GeoJSON **`Point`** documents (`coordinates: [...]`)?', opts: ['`[latitude, longitude]`', '**`[longitude, latitude]`** (`lng` first `[-180..180]`, `lat` second `[-90..90]`)!', '`[x, y, z]`', 'Either order works'], ans: 1, exp: 'Swapping them triggers `Can\'t extract geo keys` or pins wrong continents!' },
          { q: 'Units expected for `$maxDistance` when querying GeoJSON points indexed with **`2dsphere`**?', opts: ['Kilometers', '**Meters**!', 'Miles', 'Radians'], ans: 1, exp: 'Pass `5000` cleanly for 5 km!' },
          { q: 'Pipeline stage placement requirement for **`$geoNear`** in `.aggregate([...])`?', opts: ['Anywhere after `$match`', '**MUST be Stage 0 (very first stage)** — pass filter predicates directly via its `query: { ... }` option!', 'After `$sort`', 'Inside `$facet`'], ans: 1, exp: 'Put equality pre-filters cleanly inside `{ $geoNear: { ..., query: { open: true } } }`!' },
          { q: 'Which geospatial query operator does NOT automatically sort by distance and even works WITHOUT requiring a `2dsphere` index (though faster with one!)?', opts: ['`$near`', '**`$geoWithin`** (checks containment inside a Polygon/Circle)!', '`$geoNear`', '`$nearSphere`'], ans: 1, exp: 'Great for "all stores inside Austin city polygon" without distance sorting.' },
          { q: 'When storing coordinates for Earth maps vs flat 2D CAD game grids, which MongoDB index fits Earth GPS?', opts: ['`2d`', '**`2dsphere`** (spherical Earth geometry + GeoJSON support)!', '`HASH`', '`TEXT`'], ans: 1, exp: 'Handles anti-meridian wrap (`±180°`) and Earth curvature accurately!' }
        ]
      },
      {
        id: 'mongo-gridfs-binary-files',
        title: 'Handling Files > 16 MiB: `GridFS` (`fs.files` + `fs.chunks`) vs S3 Object Storage',
        chapterTitle: 'Chapter 4: Operations & Scale',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['16 MiB BSON cap workaround: GridFS 255 KB chunks', 'fs.files metadata + fs.chunks binary parts', 'Range streaming without loading entire file to RAM!', 'When S3/Cloudflare R2 + CDN vastly beats GridFS'],
        shortSummary: 'Store and stream >16 MiB files inside MongoDB via **`GridFS`** (`fs.files` + `255 KB` `fs.chunks`)—and recognize when external S3/R2 Object Storage + CDN beats DB storage.',
        whyImportant: 'Stuffing huge 50 MB PDFs/videos into MongoDB exhausts expensive database SSDs and WiredTiger RAM cache on chunk reads—knowing BOTH how GridFS works AND when to pick S3/R2 keeps architecture scalable!',
        realWorldUse: 'Air-gapped self-hosted MongoDB attachments (`GridFS`) vs web SaaS media (`S3`/`R2` + URL in MongoDB).',
        explanation: ['**GridFS** is a driver specification splitting files cleanly into two collections: `fs.files` (filename, length, metadata) and **`fs.chunks`** (`255 KiB` binary chunks), enabling arbitrary byte-range seeking and multi-gigabyte storage inside MongoDB!', 'Still, for public web apps (`Vercel`, AWS, GCP), **S3 / Cloudflare R2 / GCS** with CDN caching + storing just `{ s3Key, size }` in MongoDB is dramatically faster, cheaper, and keeps WiredTiger cache hot for queries!'],
        howItWorks: 'Driver `GridFSBucket` streams 255 KiB chunks sequentially using compound index `{ files_id: 1, n: 1 }` on `fs.chunks`.',
        syntax: 'const bucket = new GridFSBucket(db, { bucketName: "uploads" });',
        keyRules: ['Keep **`S3` / `R2` + CDN** as default for web/mobile user media; reserve **GridFS** for self-contained / air-gapped MongoDB-only environments or atomic metadata+range streaming', 'Remember GridFS stores chunks cleanly in `255 KiB` slices (`fs.chunks`) indexed on `{ files_id: 1, n: 1 }`', 'Remember GridFS writes are NOT single-operation atomic across chunks unless deleting cleanly via `bucket.delete(fileId)`'],
        commonMistakes: ['Storing base64-encoded 12 MB files directly inside a normal BSON document (~33% base64 size inflation pushing right into the 16 MiB cliff & ruining RAM cache!)', 'Serving heavy video files through GridFS over Atlas M10 instead of S3/R2 + CloudFront CDN'],
        terminology: [
          { term: 'GridFS', definition: 'MongoDB specification storing files >16 MiB across `fs.files` (metadata) and 255 KiB `fs.chunks` binary documents.' },
          { term: '255 KiB Chunk Size', definition: 'Default GridFS binary chunk size fitting comfortably inside BSON with predictable streaming seek latency.' }
        ],
        code: `function calcGridFsChunks(fileBytes, chunkBytes = 255 * 1024) {\n  return Math.ceil(fileBytes / chunkBytes);\n}\nconsole.log('Chunks for 1 MiB:', calcGridFsChunks(1024 * 1024));`,
        expectedOutput: 'Chunks for 1 MiB: 5',
        lineByLine: [
          { line: 'Math.ceil(fileBytes / chunkBytes)', explanation: 'Calculates exact 255 KiB `fs.chunks` documents produced for a file upload.' }
        ],
        exercise: {
          title: 'File Storage Architecture Router',
          question: 'Write JS `routeBinaryStorage(bytes, hasObjectStorage)` returning `"S3_R2_PRESIGNED"` if `hasObjectStorage && bytes > 64000`, `"EMBED_SMALL"` if `bytes <= 64000`, else `"GRIDFS_CHUNKS"`.',
          requirements: ['Route heavy binaries to S3/R2 when available or GridFS otherwise'],
          starterCode: `function routeBinaryStorage(bytes, hasObjectStorage) {\n  // return storage target\n}\nconsole.log(routeBinaryStorage(20000000, true), routeBinaryStorage(20000000, false), routeBinaryStorage(4096, true));`,
          hint: 'Check `bytes <= 64000` first, then branch on `hasObjectStorage`.',
          testCases: [{ input: '', expectedOutput: 'S3_R2_PRESIGNED GRIDFS_CHUNKS EMBED_SMALL' }],
          solutionCode: `function routeBinaryStorage(bytes, hasObjectStorage) {\n  if (bytes <= 64000) return 'EMBED_SMALL';\n  return hasObjectStorage ? 'S3_R2_PRESIGNED' : 'GRIDFS_CHUNKS';\n}\nconsole.log(routeBinaryStorage(20000000, true), routeBinaryStorage(20000000, false), routeBinaryStorage(4096, true));`,
          solutionExplanation: 'Prevents WiredTiger cache pollution while handling >16 MiB uploads cleanly.'
        },
        mcqs: [
          { q: 'Default binary chunk size (**`chunkSizeBytes`**) used by MongoDB **GridFS** across `fs.chunks`?', opts: ['64 KB', '**255 KiB** (`261,120` bytes)!', '16 MiB', '4 MiB'], ans: 1, exp: 'Divides >16 MiB files cleanly for partial byte-range streaming.' },
          { q: 'Two collections created internally by default in MongoDB GridFS?', opts: ['`files.meta` & `files.data`', '**`fs.files`** (metadata) and **`fs.chunks`** (binary chunks)!', '`grid.root` & `grid.blobs`', '`blobs` only'], ans: 1, exp: 'Customize prefix via `bucketName: "media"` -> `media.files` / `media.chunks`.' },
          { q: 'Why do web SaaS apps still prefer **S3 / Cloudflare R2 + CDN** over MongoDB GridFS for avatars and videos?', opts: ['GridFS caps at 100 MB', 'Avoids paying high DB SSD cost & evicting hot query working sets from **WiredTiger RAM cache**, while gaining edge CDN streaming!', 'GridFS forbids Node', 'S3 runs SQL'], ans: 1, exp: 'Store strictly `{ objectKey, size, mime }` in MongoDB docs.' },
          { q: 'Why NEVER store Base64-encoded images inside normal MongoDB documents?', opts: ['Base64 adds **+33% overhead**, bloats WiredTiger RAM, and quickly slams into the **16 MiB BSON cap**!', 'MongoDB strips `=`', 'Breaks `_id`', 'Illegal in Atlas'], ans: 0, exp: 'Either store `BinData` (<64 KB icons) or external Object Storage / GridFS.' },
          { q: 'How does GridFS allow jumping straight to 50% into a 2 GB video stream without reading chunks `0..4000`?', opts: ['Loads whole file into Node RAM', 'Reads `fs.chunks` directly via compound index **`{ files_id: 1, n: 1 }`** starting at target chunk `n`!', 'Uses `$unwind`', 'Needs `$facet`'], ans: 1, exp: 'Instant $O(\\log N)$ chunk seek cleanly.' }
        ]
      },
      {
        id: 'mongo-views-read-only-redaction',
        title: 'MongoDB Standard Views, Redaction & On-Demand Materialized Views',
        chapterTitle: 'Chapter 4: Operations & Scale',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['db.createView("publicUsers", "users", [{ $project: ... }])', 'Standard Views run underlying collection indexes (read-only!)', 'On-Demand Materialized Views via $merge', 'Redacting PII cleanly before sharing analytics'],
        shortSummary: 'Expose redacted non-PII slices using read-only **MongoDB Views**, and precompute fast dashboard rollups using **On-Demand Materialized Views (`$merge`)**.',
        whyImportant: 'Standard MongoDB Views compute lazily on read and use underlying collection indexes—remembering they are **read-only** and cannot create their *own* separate indexes avoids deployment surprises!',
        realWorldUse: 'Sharing sanitized analytics views without PII (`passwordHash`, `email`) and scheduled `$merge` KPI rollups.',
        explanation: ['`db.createView("publicProfiles", "users", [{ $project: { passwordHash: 0, email: 0 } }])` creates a lightweight non-materialized read-only view cleanly utilizing `users` indexes.', 'When heavy cross-collection `$group` dashboards take seconds, materialize results into an actual indexed collection periodically via aggregation stage **`{ $merge: { into: "daily_kpis", on: "_id", whenMatched: "replace" } }`**!'],
        howItWorks: 'Standard Views prepend their pipeline dynamically onto caller `.find()` / `.aggregate()`; `$merge` creates an ordinary collection that CAN carry its own indexes.',
        syntax: 'db.createView("publicUsers", "users", [{ $project: { name: 1, xp: 1 } }]);',
        keyRules: ['Add indexes directly onto the **source collection** (you cannot run `createIndex` on a standard MongoDB View!)', 'Remember standard MongoDB Views are **read-only** (`insert`/`update` fail cleanly)', 'Use **`$merge`** into a dedicated summary collection whenever you need Materialized View indexing & sub-millisecond reads'],
        commonMistakes: ['Trying to call `db.myView.createIndex(...)` on a standard MongoDB View (`OperationIsNotSupportedOnView`)', 'Attempting `insertOne()` through a MongoDB View'],
        terminology: [
          { term: 'MongoDB Standard View', definition: 'Read-only non-materialized aggregation definition executed dynamically using source collection indexes.' },
          { term: 'On-Demand Materialized View', definition: 'Real indexed target collection populated/refreshed periodically via aggregation **`$merge`**.' }
        ],
        code: `const raw = [{ id: 1, name: 'Maya', email: 'm@co.dev', xp: 400 }];\nconst publicView = raw.map(({ id, name, xp }) => ({ id, name, xp }));\nconsole.log(JSON.stringify(publicView));`,
        expectedOutput: '[{"id":1,"name":"Maya","xp":400}]',
        lineByLine: [
          { line: 'raw.map(({ id, name, xp }) => ({ id, name, xp }))', explanation: 'Models a redacted read-only View stripping sensitive `email` PII cleanly.' }
        ],
        exercise: {
          title: 'Redacted View + On-Demand $merge Rollup',
          question: 'Write JS `buildMaterializedSummary(docs)` excluding `secret`, grouping `xp` sum by `tier` (filtering `d.active`), and returning `JSON.stringify(summaryMap)`.',
          requirements: ['Redact sensitive fields and compute materialized tier summary cleanly'],
          starterCode: `function buildMaterializedSummary(docs) {\n  // return JSON string of { tier: sumXp } for active docs\n}\nconsole.log(buildMaterializedSummary([{ tier: 'pro', xp: 100, active: true, secret: 'x' }, { tier: 'pro', xp: 50, active: true, secret: 'y' }, { tier: 'free', xp: 20, active: false }]));`,
          hint: 'Filter `d.active` and sum `xp` per `d.tier` cleanly.',
          testCases: [{ input: '', expectedOutput: '{"pro":150}' }],
          solutionCode: `function buildMaterializedSummary(docs) {\n  const out = {};\n  for (const d of docs) {\n    if (d.active) out[d.tier] = (out[d.tier] || 0) + d.xp;\n  }\n  return JSON.stringify(out);\n}\nconsole.log(buildMaterializedSummary([{ tier: 'pro', xp: 100, active: true, secret: 'x' }, { tier: 'pro', xp: 50, active: true, secret: 'y' }, { tier: 'free', xp: 20, active: false }]));`,
          solutionExplanation: 'Produces precomputed summary objects analogous to `$merge` On-Demand Materialized Views.'
        },
        mcqs: [
          { q: 'Can you run `db.publicUsersView.createIndex({ xp: -1 })` directly on a standard MongoDB **View**?', opts: ['Yes, creates virtual index', '**No!** Standard Views are **non-materialized** and cannot hold their own indexes — index the underlying source collection (or materialize via **`$merge`**)!', 'Only in Atlas', 'Only for `_id`'], ans: 1, exp: 'Remember Views share underlying collection indexes!' },
          { q: 'Wait: are standard MongoDB Views writable (`insertOne` / `updateOne`)?', opts: ['Yes like simple SQL views', '**No!** MongoDB Views are strictly **read-only**!', 'Only `updateOne`', 'Requires `upsert`'], ans: 1, exp: 'Direct writes to views always error cleanly.' },
          { q: 'Which aggregation stage converts a heavy reporting pipeline into a true **On-Demand Materialized View** supporting custom indexes?', opts: ['**`$merge`** (e.g., `{ $merge: { into: "mv_kpis", on: "_id", whenMatched: "replace" } }`)!', '`$facet`', '`$redact`', '`$lookup`'], ans: 0, exp: 'Re-run via scheduled cron/Atlas Trigger cleanly without dropping indexes.' },
          { q: 'Built-in aggregation stage useful inside multi-level classified documents for field-level security pruning (`$$PRUNE` / `$$DESCEND`)?', opts: ['**`$redact`**!', '`$unwind`', '`$bucket`', '`$geoNear`'], ans: 0, exp: 'Prunes entire unauthorized subdocuments cleanly on the server.' },
          { q: 'How do MongoDB `find()` queries against a Standard View use indexes on the underlying source collection?', opts: ['Never use indexes', 'MongoDB **combines caller `find` `$match`/`$sort` with the View pipeline** and runs optimizer pushdown!', 'Forces `COLLSCAN` always', 'Uses GridFS'], ans: 1, exp: 'Keep View pipelines simple (`$match`/`$project`) so caller filters push down cleanly!' }
        ]
      },
      {
        id: 'mongo-bulkwrite-performance',
        title: 'High-Throughput `bulkWrite()`, Connection Pool Sizing & Driver Timeouts',
        chapterTitle: 'Chapter 4: Operations & Scale',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['collection.bulkWrite([...], { ordered: false }) batching 1000 ops in 1 RTT!', 'Tuning maxPoolSize & maxIdleTimeMS', 'Setting serverSelectionTimeoutMS & socketTimeoutMS', 'Client `maxTimeMS(2000)` runaway query kill guard'],
        shortSummary: 'Eliminate sequential `await updateOne()` loops using **`bulkWrite(..., { ordered: false })`** and harden Node/Python MongoClient drivers with **`maxTimeMS`** and sane pool sizes.',
        whyImportant: 'Updating 500 user documents one-by-one inside a `for` loop takes ~10 seconds over network RTT, whereas **`bulkWrite(..., { ordered: false })`** finishes in **15 milliseconds**!',
        realWorldUse: 'Batch sync workers, leaderboard batch score updates, and preventing runaway search scans with `maxTimeMS`.',
        explanation: ['Always batch mixed `insertOne`, `updateOne`, and `deleteOne` mutations into **`collection.bulkWrite(ops, { ordered: false })`** (`1,000` ops per batch!): `ordered: false` allows MongoDB to execute writes in parallel without halting on one duplicate error.', 'Attach **`.maxTimeMS(2000)`** onto user-triggered search/analytics queries so runaway unindexed queries abort cleanly after 2 seconds rather than piling up CPU!'],
        howItWorks: 'Drivers split `bulkWrite` batches respecting the 16 MiB / 100,000-op wire protocol caps cleanly over pooled sockets.',
        syntax: 'await users.bulkWrite([\n  { updateOne: { filter: { _id: "u1" }, update: { $inc: { xp: 10 } } } },\n  { updateOne: { filter: { _id: "u2" }, update: { $inc: { xp: 20 } } } }\n], { ordered: false });',
        keyRules: ['Replace N-iteration `await updateOne()` loops cleanly with **`bulkWrite(..., { ordered: false })`** in chunks of ~500–1000 ops', 'Attach **`.maxTimeMS(...)`** on user-facing analytics/search cursors cleanly', 'Tune `maxPoolSize` thoughtfully on serverless (`5–10`, never `100` across 200 serverless Lambdas!)'],
        commonMistakes: ['Running `for (const item of items) await db.updateOne(...)` sequentially over 1,000 items', 'Setting `maxPoolSize: 200` on 100 serverless Lambdas (`20,000` theoretical sockets crashing Atlas!)'],
        terminology: [
          { term: 'bulkWrite', definition: 'MongoDB batch mutation API bundling mixed inserts, updates, and deletes cleanly in one round-trip.' },
          { term: 'maxTimeMS', definition: 'Per-query server millisecond deadline cancelling runaway scans or heavy aggregations cleanly.' }
        ],
        code: `const ops = [{ id: 'u1', inc: 10 }, { id: 'u2', inc: 25 }, { id: 'u3', inc: 15 }];\nconst rttCount = Math.ceil(ops.length / 1000);\nconsole.log('Ops:', ops.length, 'Network RTTs:', rttCount);`,
        expectedOutput: 'Ops: 3 Network RTTs: 1',
        lineByLine: [
          { line: 'Math.ceil(ops.length / 1000)', explanation: 'Reduces `N` sequential awaits down to 1 single `bulkWrite` batch round-trip!' }
        ],
        exercise: {
          title: 'Batch BulkWrite Chunking Calculator',
          question: 'Write JS `batchRtts(totalOps, batchSize = 1000, ordered = false)` returning `"BATCHES:" + Math.ceil(totalOps / batchSize) + "|PARALLEL:" + (!ordered)`.',
          requirements: ['Compute network batch chunks cleanly and track unordered concurrency'],
          starterCode: `function batchRtts(totalOps, batchSize = 1000, ordered = false) {\n  // return formatted summary\n}\nconsole.log(batchRtts(2400, 1000, false), batchRtts(500, 1000, true));`,
          hint: 'Use `Math.ceil(totalOps / batchSize)` cleanly.',
          testCases: [{ input: '', expectedOutput: 'BATCHES:3|PARALLEL:true BATCHES:1|PARALLEL:false' }],
          solutionCode: `function batchRtts(totalOps, batchSize = 1000, ordered = false) {\n  return \`BATCHES:\${Math.ceil(totalOps / batchSize)}|PARALLEL:\${!ordered}\`;\n}\nconsole.log(batchRtts(2400, 1000, false), batchRtts(500, 1000, true));`,
          solutionExplanation: 'Demonstrates 1000-op `bulkWrite` batch sizing and unordered parallelism.'
        },
        mcqs: [
          { q: 'Speedup & error benefit of **`collection.bulkWrite(ops, { ordered: false })`** over looping 1,000 `await updateOne()` calls?', opts: ['Runs 1,000 separate commits', 'Sends ops in **1 batched wire roundtrip** (parallel execution on server) AND continues past single failed items!', 'Disables `_id`', 'Skips `$jsonSchema`'], ans: 1, exp: 'Always batch bulk updates/upserts cleanly!' },
          { q: 'Per-query MongoDB option aborting a heavy search/aggregation safely if it exceeds 2,500 milliseconds?', opts: ['`.limit(2500)`', '**`.maxTimeMS(2500)`**!', '`.skip(2500)`', '`socketTimeout: 10`'], ans: 1, exp: 'Stops runaway searches from pinning server CPU cores indefinitely.' },
          { q: 'Driver timeout controlling how long Node `MongoClient` waits to discover a Primary during failover before throwing?', opts: ['`maxTimeMS`', '**`serverSelectionTimeoutMS`** (default 30s — tune lower like `5000ms` for fast-fail web APIs)!', '`maxPoolSize`', '`ttl`'], ans: 1, exp: 'Avoid letting web endpoints hang 30s silently when DB credentials/firewall fail!' },
          { q: 'MongoDB 8.0+ **`client.bulkWrite()`** upgrade over classic `collection.bulkWrite()`?', opts: ['Supports writing across **multiple databases AND collections together** inside ONE single bulk request!', 'Deletes WiredTiger', 'Forbids `upsert`', 'Runs SQL'], ans: 0, exp: 'Handy multi-collection batch capability introduced cleanly in MongoDB 8.0!' },
          { q: 'Recommended `maxPoolSize` sizing discipline on Vercel/AWS Lambda serverless functions vs 2 dedicated EC2 API nodes?', opts: ['`500` on Lambdas, `2` on EC2', 'Keep `maxPoolSize` **small (`5–10`) on auto-scaling serverless** to avoid multiplying open sockets past Atlas limits!', 'Always `1` everywhere', '`0`'], ans: 1, exp: 'Scale pool size inversely with maximum parallel container count.' }
        ]
      },
      {
        id: 'mongo-change-streams-pipelines',
        title: 'Change Streams (`fullDocument: "updateLookup"`), Filtering & Zero-Downtime Sync',
        chapterTitle: 'Chapter 4: Operations & Scale',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Filtered Change Stream pipelines (`{ $match: { operationType: "insert" } }`)', 'fullDocument: "updateLookup" vs "whenAvailable" (PG-style Pre/Post Images!)', 'Handling resumeToken invalidation after oplog rotation', 'Syncing MongoDB changes safely to Search/Caches'],
        shortSummary: 'Stream real-time database events selectively with **filtered Change Streams**, distinguish **`updateLookup`** from MongoDB 6.0+ **`changeStreamPreAndPostImages`**, and avoid `resumeToken` oplog losses.',
        whyImportant: 'Default `update` events inside Change Streams emit ONLY modified delta fields (`updateDescription`), NOT the whole document—AND `updateLookup` reads *current* state rather than exact point-in-time state unless **Pre/Post Images** are enabled!',
        realWorldUse: 'Real-time Elasticsearch/Redis cache invalidation, live webhook triggers, and audit trails.',
        explanation: ['Pass a pipeline into `col.watch([{ $match: { operationType: { $in: ["insert", "update"] } } }])` so MongoDB filters irrelevant events BEFORE shipping them over the network!', 'Subtle detail: `{ fullDocument: "updateLookup" }` performs a separate read of the document’s *current* state (meaning subsequent edits may overwrite what caused the event!). Enabling **`changeStreamPreAndPostImages`** (MongoDB 6.0+) embeds the exact point-in-time post-image directly from the oplog cleanly!'],
        howItWorks: 'Change Streams tail the replica-set oplog cleanly; persisting `_id` (`resumeToken`) lets restarted consumers pick up without duplicates or gaps.',
        syntax: 'const stream = orders.watch([{ $match: { "fullDocument.status": "paid" } }], { fullDocument: "whenAvailable" });',
        keyRules: ['Filter Change Streams server-side via `$match` pipeline to cut network noise', 'Persist `event._id` (`resumeToken`) periodically even across quiet periods (`postBatchResumeToken`) so oplog windows don’t silently expire!', 'Enable **`changeStreamPreAndPostImages`** (MongoDB 6.0+) when you need exact historical before/after snapshots'],
        commonMistakes: ['Saving `resumeToken` ONLY when filtered events arrive (if 0 matching events fire for 24h while other collections fill the oplog, your old token expires `ChangeStreamHistoryLost`!)', 'Expecting `update` events to include `fullDocument` without `fullDocument: "updateLookup"` or `"required"`'],
        terminology: [
          { term: 'updateLookup vs PostImage', definition: '`updateLookup` reads live latest doc asynchronously (race possible); `changeStreamPreAndPostImages` (6.0+) emits exact snapshot cleanly from oplog.' },
          { term: 'Oplog Window', definition: 'Retention span of the replica-set operations log (`oplog.rs`) bounding how far back paused Change Streams can resume.' }
        ],
        code: `function extractChangeType(evt, wantFull) {\n  if (evt.operationType === 'delete') return 'DELETE:' + evt.docId;\n  return (wantFull && !evt.fullDocument) ? 'MISSING_FULL_DOC' : \`OK:\${evt.operationType}\`;\n}\nconsole.log(extractChangeType({ operationType: 'update', fullDocument: null }, true), extractChangeType({ operationType: 'delete', docId: 'd9' }, true));`,
        expectedOutput: 'MISSING_FULL_DOC DELETE:d9',
        lineByLine: [
          { line: 'wantFull && !evt.fullDocument ? \'MISSING_FULL_DOC\'', explanation: 'Catches missing `fullDocument` options on `update` events cleanly!' }
        ],
        exercise: {
          title: 'Change Stream Resume Token Selector',
          question: 'Write JS `resumeStrategy(hasSavedToken, tokenExpired)` returning `"RESUME_FROM_TOKEN"` if `hasSavedToken && !tokenExpired`, `"FULL_REBUILD_THEN_STREAM"` if `hasSavedToken && tokenExpired`, else `"START_FRESH"`.',
          requirements: ['Handle expired oplog `ChangeStreamHistoryLost` recovery gracefully'],
          starterCode: `function resumeStrategy(hasSavedToken, tokenExpired) {\n  // return strategy string\n}\nconsole.log(resumeStrategy(true, false), resumeStrategy(true, true), resumeStrategy(false, false));`,
          hint: 'Branch on `hasSavedToken` and `tokenExpired` cleanly.',
          testCases: [{ input: '', expectedOutput: 'RESUME_FROM_TOKEN FULL_REBUILD_THEN_STREAM START_FRESH' }],
          solutionCode: `function resumeStrategy(hasSavedToken, tokenExpired) {\n  if (!hasSavedToken) return 'START_FRESH';\n  return tokenExpired ? 'FULL_REBUILD_THEN_STREAM' : 'RESUME_FROM_TOKEN';\n}\nconsole.log(resumeStrategy(true, false), resumeStrategy(true, true), resumeStrategy(false, false));`,
          solutionExplanation: 'Ensures downstream search/cache workers resync cleanly if an offline pause exceeds the oplog retention window.'
        },
        mcqs: [
          { q: 'Surprise when watching MongoDB `update` events with `collection.watch()` using default options?', opts: ['Returns empty object', '`update` events include ONLY changed deltas (`updateDescription`) — **`fullDocument` is omitted** unless you pass `fullDocument: "updateLookup"` or `"whenAvailable"`!', 'Blocks writes', 'Triggers `COLLSCAN`'], ans: 1, exp: 'And remember `delete` events naturally never carry `fullDocument` (only `preImage` in 6.0+ if enabled!).' },
          { q: 'Subtle accuracy upgrade of MongoDB 6.0+ **`changeStreamPreAndPostImages`** over classic `fullDocument: "updateLookup"`?', opts: ['`updateLookup` reads *latest live doc* (racy if edited again before lookup runs!), whereas **PostImages capture the exact state at that oplog commit**!', 'Works without Replica Sets', 'Freezes CPU', 'Doubles BSON limit'], ans: 0, exp: 'Pre/Post images give exact CDC (Change Data Capture) auditability!' },
          { q: 'Why does a quiet filtered Change Stream (`$match: { rareField: 1 }`) sometimes throw **`ChangeStreamHistoryLost`** after a weekend restart?', opts: ['Only saved `resumeToken` when a rare event matched, so untouched collection traffic rotated the oplog past the stale saved token!', 'Deleted index', 'TTL purged tokens', 'Missing Zod'], ans: 0, exp: 'Periodically checkpoint latest `stream.resumeToken` even when 0 filtered events fired!' },
          { q: 'How can a microservice keep an external Redis cache cleanly updated on MongoDB writes with minimal network chatter?', opts: ['Poll `.find({})` every 1s', 'Watch a `$match`-filtered Change Stream (`{ $project: { documentKey: 1, operationType: 1 } }`) to `DEL` mutated keys in Redis!', 'Run `KEYS *`', 'Use Capped Collections'], ans: 1, exp: 'Event-driven CDC invalidation avoids polling overhead completely!' },
          { q: 'Minimum cluster topology supporting MongoDB Change Streams?', opts: ['Standalone dev `mongod`', '**Replica Set** (or Sharded Cluster)!', 'SQLite wrapper', 'Browser memory'], ans: 1, exp: 'Requires the replica-set `oplog` stream.' }
        ]
      },
      {
        id: 'mongo-vector-search-rag',
        title: 'AI Search in MongoDB: Atlas Vector Search (`$vectorSearch`) & Hybrid Pre-Filtering',
        chapterTitle: 'Chapter 4: Operations & Scale',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Embedding vectors (`number[]`) inside BSON docs alongside metadata', 'Atlas `$vectorSearch` Stage 0 HNSW nearest neighbors', 'Pre-filtering inside `$vectorSearch` `filter: { tenantId }`!', 'numCandidates tuning vs recall accuracy'],
        shortSummary: 'Power semantic AI search and RAG directly inside MongoDB Atlas using **`$vectorSearch`** (HNSW), combining vector similarity with strict **pre-filtering (`filter: { orgId }`)** in one query.',
        whyImportant: 'Vector results without tenant pre-filtering can leak zero matches (if post-filtered after `limit: 5`) or cross-tenant records—declaring `filter` fields in the Vector Index makes Atlas pre-filter *before* HNSW traversal!',
        realWorldUse: 'AI documentation RAG bots, semantic product recommendations, and hybrid keyword + vector search.',
        explanation: ['Store float embeddings (`[0.012, -0.044, ...]`) right inside `lessons.embedding` alongside `track`, `tenantId`, and `difficulty`. Define an Atlas Search **`vectorSearch`** index listing BOTH the `vector` field (`dimensions`, `similarity: "cosine"`) AND any **`filter`** fields (`tenantId`, `published`).', 'Inside `.aggregate([{ $vectorSearch: { index, path: "embedding", queryVector, numCandidates: 100, limit: 10, filter: { published: true } } }])`, Atlas filters permissions BEFORE scanning HNSW neighbors—always returning `limit` valid hits cleanly!'],
        howItWorks: 'Hierarchical Navigable Small World (HNSW) graphs skip irrelevant regions in RAM, controlled by `numCandidates` (~10–20x `limit`) trading latency for recall.',
        syntax: 'db.lessons.aggregate([{ $vectorSearch: { index: "vec_idx", path: "embedding", queryVector: vec, numCandidates: 100, limit: 5, filter: { tenantId: "t1" } } }]);',
        keyRules: ['Put **`$vectorSearch`** strictly as Stage 0 of `.aggregate([...])`', 'Index tenant/status fields as **`type: "filter"`** inside the Vector Index definition so `$vectorSearch.filter` pre-filters *before* selecting top `limit`!', 'Set **`numCandidates`** cleanly (~10x–20x `limit`, e.g., `limit: 10, numCandidates: 150`) for high recall'],
        commonMistakes: ['Putting `$match: { published: true }` *after* `$vectorSearch: { limit: 5 }` (if the top 5 semantic hits happened to be unpublished drafts, post-filtering returns **0 results**!)', 'Dropping huge `[1536 floats]` embedding arrays on normal UI list queries (omit `embedding: 0` via projection!)'],
        terminology: [
          { term: 'Vector Pre-Filtering', definition: 'Applying `filter: { ... }` *inside* `$vectorSearch` so HNSW returns `limit` neighbors guaranteed to match permissions/status.' },
          { term: 'numCandidates', definition: 'HNSW search beam size evaluated per query (`~10–20x limit`) balancing recall quality vs latency.' }
        ],
        code: `function pickSearchMode(postFilterDroppedAll, usesPreFilter) {\n  if (usesPreFilter) return 'HYBRID_PREFILTER_OK';\n  return postFilterDroppedAll ? 'ZERO_RESULTS_POSTFILTER_BUG' : 'LUCKY_POSTFILTER';\n}\nconsole.log(pickSearchMode(true, false), pickSearchMode(true, true));`,
        expectedOutput: 'ZERO_RESULTS_POSTFILTER_BUG HYBRID_PREFILTER_OK',
        lineByLine: [
          { line: 'if (usesPreFilter) return \'HYBRID_PREFILTER_OK\';', explanation: 'Pre-filtering inside `$vectorSearch` guarantees `limit` compliant hits cleanly!' }
        ],
        exercise: {
          title: 'Vector Search Config & Projection Check',
          question: 'Write JS `validateVectorQuery(cfg)` returning `"VALID_VECTOR"` ONLY if `cfg.stageIndex === 0 && cfg.numCandidates >= cfg.limit * 10 && cfg.excludesEmbeddingInList && cfg.usesPreFilter`, else `"FIX_VECTOR_QUERY"`.',
          requirements: ['Verify Stage 0 placement, candidate ratio (`>= 10x limit`), projection omission, and pre-filtering'],
          starterCode: `function validateVectorQuery(cfg) {\n  // return "VALID_VECTOR" or "FIX_VECTOR_QUERY"\n}\nconsole.log(validateVectorQuery({ stageIndex: 0, limit: 5, numCandidates: 100, excludesEmbeddingInList: true, usesPreFilter: true }), validateVectorQuery({ stageIndex: 1, limit: 5, numCandidates: 10, excludesEmbeddingInList: false, usesPreFilter: false }));`,
          hint: 'Check all 4 vector search conditions cleanly.',
          testCases: [{ input: '', expectedOutput: 'VALID_VECTOR FIX_VECTOR_QUERY' }],
          solutionCode: `function validateVectorQuery(cfg) {\n  return (cfg.stageIndex === 0 && cfg.numCandidates >= cfg.limit * 10 && cfg.excludesEmbeddingInList && cfg.usesPreFilter) ? 'VALID_VECTOR' : 'FIX_VECTOR_QUERY';\n}\nconsole.log(validateVectorQuery({ stageIndex: 0, limit: 5, numCandidates: 100, excludesEmbeddingInList: true, usesPreFilter: true }), validateVectorQuery({ stageIndex: 1, limit: 5, numCandidates: 10, excludesEmbeddingInList: false, usesPreFilter: false }));`,
          solutionExplanation: 'Prevents post-filtering zero-hit bugs and bloated embedding wire payloads.'
        },
        mcqs: [
          { q: 'Why put `{ tenantId: "acme" }` inside **`$vectorSearch.filter`** rather than adding `{ $match: { tenantId: "acme" } }` as Stage 2 AFTER `limit: 5`?', opts: ['Stage 2 forbids strings', 'Post-filtering after `limit: 5` can discard all 5 hits from other tenants and return **0 results**, whereas **`filter`** pre-filters cleanly inside HNSW!', 'Faster sorts', 'Saves `_id`'], ans: 1, exp: 'Remember to declare `"type": "filter"` fields inside your Atlas Vector Index JSON!' },
          { q: 'Recommended baseline **`numCandidates`** setting inside `$vectorSearch` when requesting `limit: 10`?', opts: ['`10` (`1x`)', '**`~100–200` (`10x–20x` `limit`)** for strong HNSW recall!', '`1`', '`50,000`'], ans: 1, exp: 'Higher `numCandidates` trades minimal extra ms for much sharper semantic recall.' },
          { q: 'Wire-payload hygiene rule whenever listing documents that contain a `1536`-dimension float `embedding` array for normal non-AI pages?', opts: ['Keep `embedding` in every response', 'Exclude `embedding: 0` cleanly via **`.project()`** (~12–24 KB saved per document)!', 'Store as string', 'Use `Capped`'], ans: 1, exp: 'Embeddings should stay strictly inside the DB unless debugging!' },
          { q: 'Which similarity metric pairs cleanly with normalized OpenAI/Gemini unit embeddings inside Atlas Vector Search?', opts: ['Euclidean only', '**Cosine** (or `dotProduct` on unit vectors — fastest CPU multiply-add!)', 'Manhattan', 'Hamming'], ans: 1, exp: '`dotProduct` avoids extra normalization division on already unit-length embeddings.' },
          { q: 'Required stage index inside `.aggregate([...])` for `$vectorSearch`?', opts: ['After `$project`', '**Stage 0 (first stage)**!', 'Inside `$lookup` only', 'After `$sort`'], ans: 1, exp: 'Identical rule to Atlas `$search`!' }
        ]
      }
    ]
  },
  {
    id: 'mongo-m5-projects-interview',
    title: 'Module 5: Projects & Senior MongoDB Engineering Interview Prep',
    description: 'Synthesize senior MongoDB architecture interviews alongside Beginner, Intermediate, and Capstone Node/JS MongoDB simulators.',
    topics: [
      {
        id: 'mongo-interview-prep',
        title: 'Top MongoDB Interview Questions (ESR, Embed vs Ref, Single-Doc ACID, Sharding, Security)',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Advanced',
        estimatedMinutes: 22,
        subtopics: ['Embed vs Reference decision checklist', 'ESR Compound Index ordering & $elemMatch', 'Single-doc Atomicity vs Multi-doc Transactions + Replica Sets', 'NoSQL $ Injection, Write Concern majority & Shard Key hotspots'],
        shortSummary: 'Synthesize senior MongoDB mastery cleanly across data modeling (Embed/Ref/Subset), **ESR compound indexing**, single-document atomicity vs `withTransaction`, sharding hotspots, and NoSQL injection prevention.',
        whyImportant: 'Technical interviewers probe whether you understand MongoDB’s core design tradeoffs rather than using it blindly as a schema-less SQL table clone.',
        realWorldUse: 'Senior backend & full-stack system design interviews and Atlas production reviews.',
        explanation: ['Remember these core MongoDB engineering pillars: (1) Model around queries—embed bounded 1:Few snapshots (`items`, `Subset Pattern`), reference unbounded feeds; (2) Put `$match`/`$sort` first in aggregations & order indexes by **ESR (`Equality -> Sort -> Range`)**; (3) Single-doc updates (`$inc`, `$addToSet`) are already ACID—use `withTransaction` + `{ session }` only across multi-doc boundaries on a Replica Set; (4) Sanitize HTTP bodies via Zod against `{ $ne }` NoSQL injection and avoid monotonic `{ _id: 1 }` ranged shard keys!'],
        howItWorks: 'Connects WiredTiger document caching and B-Tree index mechanics cleanly to distributed consistency and developer security.',
        syntax: '// Pillars: Embed Bounded | ESR (E->S->R) | w:"majority" | Zod String Guard',
        keyRules: ['Keep documents comfortably below 16 MiB (no unbounded `$push` arrays!)', 'Use Partial Indexes over Sparse indexes cleanly', 'Cache `MongoClient` globally in serverless routes'],
        commonMistakes: ['Writing SQL-style normalized tables everywhere with `$lookup` on every read OR giant unbounded single documents', 'Passing raw `req.body` into `.findOne`'],
        terminology: [
          { term: 'MongoDB Working Set', definition: 'Active indexes and hot documents accessed frequently — ideally fits inside WiredTiger RAM cache to avoid disk thrashing.' },
          { term: 'Index Selectivity', definition: 'How tightly an index key narrows matching candidates before scanning documents (`totalDocsExamined` vs `nReturned`).' }
        ],
        code: `const pillars = ['ESR_Index', 'Bounded_Arrays', 'Majority_Write', 'Zod_Sanitized'];\nconsole.log(pillars.join(' | '));`,
        expectedOutput: 'ESR_Index | Bounded_Arrays | Majority_Write | Zod_Sanitized',
        lineByLine: [
          { line: 'const pillars = ...', explanation: 'Summarizes critical production MongoDB architectural pillars cleanly.' }
        ],
        exercise: {
          title: 'MongoDB Production Audit Evaluator',
          question: 'Write JS `auditMongoSetup(cfg)` returning `"PROD_READY"` ONLY if `cfg.esrIndexed && cfg.cachedClient && cfg.majorityWrite && cfg.zodSanitized`, else `"FIX_SETUP"`.',
          requirements: ['Verify all 4 production MongoDB architecture gates cleanly'],
          starterCode: `function auditMongoSetup(cfg) {\n  // return "PROD_READY" or "FIX_SETUP"\n}\nconsole.log(auditMongoSetup({ esrIndexed: true, cachedClient: true, majorityWrite: true, zodSanitized: true }), auditMongoSetup({ esrIndexed: true, cachedClient: false, majorityWrite: true, zodSanitized: true }));`,
          hint: 'Check all 4 booleans cleanly.',
          testCases: [{ input: '', expectedOutput: 'PROD_READY FIX_SETUP' }],
          solutionCode: `function auditMongoSetup(cfg) {\n  return (cfg.esrIndexed && cfg.cachedClient && cfg.majorityWrite && cfg.zodSanitized) ? 'PROD_READY' : 'FIX_SETUP';\n}\nconsole.log(auditMongoSetup({ esrIndexed: true, cachedClient: true, majorityWrite: true, zodSanitized: true }), auditMongoSetup({ esrIndexed: true, cachedClient: false, majorityWrite: true, zodSanitized: true }));`,
          solutionExplanation: 'Verifies indexing, connection pooling, write durability, and NoSQL-injection defense together.'
        },
        mcqs: [
          { q: 'Why does MongoDB allow 1-doc writes (`{ $inc: { xp: 10 }, $addToSet: { tags: "db" } }`) cleanly without multi-doc transactions?', opts: ['Single-document mutations are **inherently atomic & isolated** in WiredTiger!', 'Uses `SERIALIZABLE` locks across whole DB', 'Skips durability', 'In-memory only'], ans: 0, exp: 'Embed tightly coupled counters/arrays when safe!' },
          { q: 'Which two fields MUST lead compound index `{ orgId: 1, sortCol: -1, price: 1 }` according to **ESR**?', opts: ['Range first', '**Equality (`orgId`)** -> **Sort (`sortCol`)** -> **Range (`price`)**!', 'Sort last', 'Random'], ans: 1, exp: 'Prevents expensive in-memory blocking `$sort` stages.' },
          { q: 'Classic mistake causing serverless Vercel + MongoDB Atlas `M0` clusters to hit "Too Many Connections"?', opts: ['Missing `await client.connect()` cache — creating fresh pools per API request!', 'Using `$match`', 'Using `ObjectId`', 'Projections'], ans: 0, exp: 'Cache `clientPromise` globally across warm invocations.' },
          { q: 'Why does `find({ email: req.body.email, token: req.body.token })` expose a critical auth bypass?', opts: ['JSON accepts `{ "$ne": "" }` objects unless validated as strict primitive strings via Zod!', 'Strings escape spaces', 'Needs `ObjectId`', 'Case sensitivity'], ans: 0, exp: 'Always type-check & schema-parse user inputs before DB queries.' },
          { q: 'Shard key choice avoiding single-shard write hotspots in multi-tenant SaaS?', opts: ['`{ _id: 1 }`', '**`{ tenantId: 1, _id: 1 }`** (targeted per-tenant routing + spread writes)!', '`{ isActive: 1 }`', '`{ createdAt: 1 }`'], ans: 1, exp: 'Combines high cardinality, balanced routing, and targeted reads.' }
        ]
      },
      {
        id: 'mongo-project-beginner',
        title: 'Project 1 (Beginner): MongoDB Aggregation & Subset Feed Simulator',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Beginner',
        estimatedMinutes: 20,
        subtopics: ['Stage-ordered pipeline simulator', 'Category `$match` + `$group` sum', 'Sorted descending output', 'Clean JS simulation'],
        shortSummary: 'Implement a runnable JavaScript MongoDB Aggregation simulator applying `$match` -> `$group` -> `$sort` over multi-track learner XP documents.',
        whyImportant: 'Visualizes exact pipeline data flow (`$match` before `$group`) directly inside the live JS workspace.',
        realWorldUse: 'Real-time XP category leaderboards and analytics aggregations.',
        explanation: ['Executes `$match` filtering first before grouping sums per track cleanly.'],
        howItWorks: 'Filters records matching criteria, reduces sums per key, and outputs ranked totals.',
        syntax: 'docs.filter(match).reduce(groupSum, {})',
        keyRules: ['Keep `$match` early before `$group`', 'Sort results descending after grouping'],
        commonMistakes: ['Running expensive grouping across unmatched records'],
        terminology: [
          { term: 'Pipeline Composition', definition: 'Chaining sequential pure document-stream transformations (`$match` -> `$group` -> `$sort`).' },
          { term: 'Accumulator', definition: 'Aggregation operator (`$sum`, `$avg`, `$max`) folding grouped documents into summary values.' }
        ],
        code: `const docs = [{ cat: 'dsa', xp: 50 }, { cat: 'dsa', xp: 30 }, { cat: 'sql', xp: 40 }];\nconst dsaSum = docs.filter(d => d.cat === 'dsa').reduce((s, d) => s + d.xp, 0);\nconsole.log(dsaSum);`,
        expectedOutput: '80',
        lineByLine: [
          { line: 'docs.filter(d => d.cat === \'dsa\').reduce(...)', explanation: 'Filters `dsa` category cleanly then computes `$sum: "$xp"`.' }
        ],
        exercise: {
          title: 'Category XP Leaderboard Aggregator',
          question: 'Write JS `topTrackXp(docs)` that sums `xp` per `cat` (skipping `d.archived === true`) and returns `"cat:sum"` of the highest-XP track.',
          requirements: ['Exclude archived items before grouping sums and sorting descending'],
          starterCode: `function topTrackXp(docs) {\n  // return "cat:sum" of top non-archived category\n}\nconsole.log(topTrackXp([{ cat: 'sql', xp: 40, archived: false }, { cat: 'mongo', xp: 90, archived: false }, { cat: 'sql', xp: 70, archived: false }, { cat: 'old', xp: 999, archived: true }]));`,
          hint: 'Filter `!d.archived`, group sums in an object, sort `Object.entries` descending.',
          testCases: [{ input: '', expectedOutput: 'sql:110' }],
          solutionCode: `function topTrackXp(docs) {\n  const sums = {};\n  for (const d of docs) {\n    if (!d.archived) sums[d.cat] = (sums[d.cat] || 0) + d.xp;\n  }\n  const [bestCat, bestXp] = Object.entries(sums).sort((a, b) => b[1] - a[1])[0];\n  return \`\${bestCat}:\${bestXp}\`;\n}\nconsole.log(topTrackXp([{ cat: 'sql', xp: 40, archived: false }, { cat: 'mongo', xp: 90, archived: false }, { cat: 'sql', xp: 70, archived: false }, { cat: 'old', xp: 999, archived: true }]));`,
          solutionExplanation: 'Executes `$match` -> `$group` -> `$sort` -> `$limit 1` cleanly.'
        },
        mcqs: [
          { q: 'Equivalent MongoDB pipeline stage for `docs.filter(d => !d.archived)` placed right at stage 0?', opts: ['**`{ $match: { archived: { $ne: true } } }`** (or `archived: false`)', '`{ $unwind: "$archived" }`', '`{ $project: ... }`', '`{ $lookup: ... }`'], ans: 0, exp: 'Early `$match` activates collection B-Tree indexes!' },
          { q: 'MongoDB pipeline order matching `.sort(...)` then `.slice(0, 1)`?', opts: ['`$group` -> `$match`', '**`{ $sort: { total: -1 } }`** followed by **`{ $limit: 1 }`** (coalesced into bounded top-K sort!)', '`$limit` before `$sort`', '`$unwind`'], ans: 1, exp: 'MongoDB optimizes `$sort + $limit` into a fast O(N log K) heap automatically!' },
          { q: 'Why avoid `$limit` BEFORE `$sort` when finding the top-1 highest earner?', opts: ['Picks any random first doc and sorts just that 1 doc!', 'Syntax fails', 'Drops `_id`', 'Converts numbers'], ans: 0, exp: 'Always `$sort` BEFORE `$limit`.' },
          { q: 'Which field name represents the grouping key inside MongoDB `$group`?', opts: ['`groupBy`', '**`_id`** (`{ _id: "$cat", ... }`)!', '`key`', '`partition`'], ans: 1, exp: 'Every `$group` output document uses `_id` cleanly as its group key.' },
          { q: 'If `$group` receives `items` from all 50 categories without a prior `$match`, what resource ceiling risks throwing error `16945`?', opts: ['Disk size', '**100 MiB** in-memory `$group`/`$sort` stage RAM limit (unless `allowDiskUse: true` or earlier `$match` narrows input)!', '1 KB doc cap', 'ObjectId overflow'], ans: 1, exp: 'Shrink datasets early with `$match` + ESR indexes cleanly!' }
        ]
      },
      {
        id: 'mongo-project-capstone',
        title: 'Project 2 (Capstone): Complete Document Store Engine (Schema + Upsert + ESR + Facet)',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Advanced',
        estimatedMinutes: 26,
        subtopics: ['$jsonSchema runtime validation', 'Atomic $inc + $addToSet + $setOnInsert engine', 'NoSQL operator injection defense', 'Match-before-Facet paginated query pipeline'],
        shortSummary: 'Build a complete mini in-memory MongoDB Collection engine supporting `$jsonSchema` validation, `$setOnInsert`/`$inc`/`$addToSet` atomic mutations, Zod-style `$`-injection blocking, and `$match -> $facet` queries.',
        whyImportant: 'Pulls every MongoDB production concept together into concrete executable JavaScript logic ready for backend Node APIs.',
        realWorldUse: 'Node/Express MongoDB service layers, domain repository patterns, and Atlas Serverless backends.',
        explanation: ['Enforces valid string types cleanly against operator injection, preserves `createdAt` during upserts (`$setOnInsert`), caps bounded arrays, and evaluates `$match` before slicing `$facet` results.'],
        howItWorks: 'Validates inputs, mutates atomic counters/sets, filters by equality + range predicates, and emits paginated metadata cleanly.',
        syntax: 'repo.upsertUser(id, { incXp, addBadge }) -> repo.queryFacet({ tier, minXp, limit })',
        keyRules: ['Sanitize all query inputs strictly before constructing filter objects', 'Keep arrays bounded cleanly via `$slice` / `$addToSet`', 'Run `$match` before `$facet` on paginated endpoints'],
        commonMistakes: ['Exposing raw client filter objects directly to `.find()`', 'Mutating `createdAt` inside `$set` during upserts'],
        terminology: [
          { term: 'Repository Abstraction', definition: 'Clean backend wrapper encapsulating MongoDB projections, `$jsonSchema` assumptions, ESR queries, and error mapping.' },
          { term: 'Idempotent Upsert Engine', definition: 'Mutation path combining `$set`, `$setOnInsert`, and `$inc`/`$addToSet` safely under retries.' }
        ],
        code: `class MiniMongo {\n  constructor() { this.docs = new Map(); }\n  upsert(id, xpDelta, badge) {\n    if (typeof id !== 'string' || id.startsWith('$')) throw new Error('Bad ID');\n    const cur = this.docs.get(id) || { id, xp: 0, badges: new Set(), ver: 0 };\n    cur.xp += xpDelta; cur.badges.add(badge); cur.ver += 1;\n    this.docs.set(id, cur);\n    return cur;\n  }\n}\nconst col = new MiniMongo();\ncol.upsert('u1', 50, 'esr'); col.upsert('u1', 30, 'esr');\nconst u1 = col.docs.get('u1');\nconsole.log(u1.id, u1.xp, u1.badges.size);`,
        expectedOutput: 'u1 80 1',
        lineByLine: [
          { line: 'if (typeof id !== \'string\' || id.startsWith(\'$\')) throw ...;', explanation: 'Blocks NoSQL `$`-operator injection upfront.' },
          { line: 'cur.xp += xpDelta; cur.badges.add(badge);', explanation: 'Executes atomic `$inc` + `$addToSet` deduplication.' }
        ],
        exercise: {
          title: 'MiniMongo Facet & Atomic Upsert',
          question: 'Implement JS `runMiniMongo()` creating `upsert(store, id, incXp, tag)` (`$inc` + `$addToSet` skipping existing tags) and `queryPaid(store, minXp)` filtering `xp >= minXp` sorted by `xp DESC`, returning `"topId:totalMatches"`.',
          requirements: ['Deduplicate tags cleanly (`$addToSet`)', 'Filter by `minXp` and sort descending cleanly'],
          starterCode: `function runMiniMongo() {\n  const store = {};\n  const upsert = (id, incXp, tag) => {\n    // implement $inc + $addToSet\n  };\n  upsert('a', 40, 'db'); upsert('a', 60, 'db'); upsert('b', 85, 'sql'); upsert('c', 20, 'css');\n  // filter xp >= 50 sorted DESC, return "topId:count"\n}\nconsole.log(runMiniMongo());`,
          hint: 'Use `Set` for `tags`, filter `u.xp >= 50`, sort `(x, y) => y.xp - x.xp`, return `` `${sorted[0].id}:${sorted.length}` ``.',
          testCases: [{ input: '', expectedOutput: 'a:2' }],
          solutionCode: `function runMiniMongo() {\n  const store = {};\n  const upsert = (id, incXp, tag) => {\n    if (!store[id]) store[id] = { id, xp: 0, tags: new Set() };\n    store[id].xp += incXp;\n    store[id].tags.add(tag);\n  };\n  upsert('a', 40, 'db'); upsert('a', 60, 'db'); upsert('b', 85, 'sql'); upsert('c', 20, 'css');\n  const sorted = Object.values(store).filter(u => u.xp >= 50).sort((x, y) => y.xp - x.xp);\n  return \`\${sorted[0].id}:\${sorted.length}\`;\n}\nconsole.log(runMiniMongo());`,
          solutionExplanation: 'Unites `$inc` accumulation, `$addToSet` deduplication, `$match`, and `$sort` cleanly.'
        },
        mcqs: [
          { q: 'Why guard all lookup/upsert inputs with `typeof id === "string"` before passing into MongoDB Node driver queries?', opts: ['Blocks `{ "$gt": "" }` **NoSQL Operator Injection** payloads sent inside JSON HTTP request bodies!', 'Turns BSON into JSON', 'Speeds `ObjectId`', 'Enables `$lookup`'], ans: 0, exp: 'Essential API-layer MongoDB defense.' },
          { q: 'If `MiniMongo` runs in a production Next.js Vercel app, how must `MongoClient` connect?', opts: ['Fresh `connect()` inside each route', 'Reuse a cached global `clientPromise` singleton across invocations!', 'Store creds in browser', 'Skip TLS'], ans: 1, exp: 'Prevents connection-pool exhaustion under traffic spikes.' },
          { q: 'Optimal compound index supporting `find({ active: true, xp: { $gte: 50 } }).sort({ xp: -1 })` (wait: Range AND Sort on `xp`!):', opts: ['`{ active: 1, xp: -1 }` (**Equality first, then Sort/Range aligned on `xp`!**)', '`{ xp: 1, active: 1 }`', '`{ tags: 1 }`', 'None'], ans: 0, exp: 'Equality `active: 1` narrows directly into the sorted `xp: -1` leaf scan!' },
          { q: 'Which write concern & read setting safely preserves acknowledged `upsert` progress across primary node failovers?', opts: ['`w: 0`', '**`w: "majority"`**!', '`w: 1` without journal', '`secondaryPreferred` reads'], ans: 1, exp: 'Guarantees majority replica durability cleanly.' },
          { q: 'What prevents `badges` array inside a user document from exploding toward 16 MiB over years of heavy use?', opts: ['Nothing needed', 'Either bounded sets / **`$slice`** caps OR referencing unlimited event logs into a separate collection!', 'Turn off `$addToSet`', 'Use `FLOAT`'], ans: 1, exp: 'Always keep embedded arrays bounded cleanly!' }
        ]
      }
    ]
  }
]);

const projects: ProjectItem[] = [
  {
    id: 'mongodb-proj-1',
    title: 'MongoDB Aggregation & ESR Pipeline Simulator (JS)',
    difficulty: 'Intermediate',
    overview: 'Simulate MongoDB `$match` before `$group` pipeline execution to compute clean category XP aggregations.',
    objectives: ['Filter matching records upfront (`$match`)', 'Reduce grouped `$sum` totals cleanly'],
    requiredConcepts: ['Aggregation Pipeline', 'Early $match Pushdown', '$group'],
    steps: ['Seed track XP documents', 'Apply early category `$match` filter', 'Sum category XP via reducer'],
    sourceCode: `const docs = [{ cat: 'dsa', xp: 50 }, { cat: 'dsa', xp: 30 }, { cat: 'sql', xp: 40 }];\nconst dsaSum = docs.filter(d => d.cat === 'dsa').reduce((s, d) => s + d.xp, 0);\nconsole.log(dsaSum);`,
    expectedResult: '80',
    explanation: 'Models index-friendly early `$match` filtering prior to `$group` aggregation.',
    extensions: ['Group multi-category totals dynamically', 'Add `$sort` descending'],
    languageLabel: 'JavaScript'
  },
  {
    id: 'mongodb-proj-subset-feed',
    title: 'Bounded Subset Pattern & $elemMatch Cart Filter',
    difficulty: 'Intermediate',
    overview: 'Combine the MongoDB Subset Pattern (capped hot arrays) with exact single-element `$elemMatch` array filtering.',
    objectives: ['Keep embedded review lists bounded via `$slice` semantics', 'Match single array elements accurately with `$elemMatch`'],
    requiredConcepts: ['Subset Pattern', 'Computed Pattern', '$elemMatch'],
    steps: ['Prepend new reviews while slicing max length', 'Increment `totalReviews` atomically', 'Filter matching cart items cleanly'],
    sourceCode: `function pushReview(doc, rev, cap) {\n  doc.latest = [rev, ...doc.latest].slice(0, cap);\n  doc.total += 1;\n  return doc;\n}\nconst item = { latest: ['r1'], total: 1 };\npushReview(item, 'r2', 2); pushReview(item, 'r3', 2);\nconsole.log(item.latest.join(',') + ':' + item.total);`,
    expectedResult: 'r3,r2:3',
    explanation: 'Avoids the unbounded-array 16 MiB pitfall cleanly while serving product pages fast.',
    extensions: ['Offload full review pages to a referenced `reviews` collection', 'Add compound `{ productId: 1, createdAt: -1 }` ESR index'],
    languageLabel: 'JavaScript'
  },
  {
    id: 'mongodb-proj-mini-engine',
    title: 'Production Document Repository & Security Sanitizer',
    difficulty: 'Advanced',
    overview: 'Implement atomic `$inc` + `$addToSet` upserts, `$`-operator injection guards, and `$match -> $sort` queries.',
    objectives: ['Reject NoSQL `$` operator injection payloads', 'Execute atomic `$inc` and `$addToSet` updates', 'Sort filtered leaderboard documents descending'],
    requiredConcepts: ['Atomic Upserts', 'NoSQL Injection Guard', 'ESR Queries'],
    steps: ['Validate string IDs strictly', 'Apply `$inc` + deduplicated `$addToSet` mutations', 'Filter and rank matching users descending'],
    sourceCode: `function runEngine() {\n  const store = {};\n  const upsert = (id, xp, tag) => {\n    if (typeof id !== 'string' || id.startsWith('$')) return;\n    if (!store[id]) store[id] = { id, xp: 0, tags: new Set() };\n    store[id].xp += xp;\n    store[id].tags.add(tag);\n  };\n  upsert('ada', 70, 'mongo'); upsert('ada', 50, 'mongo'); upsert('leo', 90, 'esr');\n  const ranked = Object.values(store).filter(u => u.xp >= 50).sort((a, b) => b.xp - a.xp);\n  console.log(ranked.map(r => \`\${r.id}:\${r.xp}\`).join(','));\n}\nrunEngine();`,
    expectedResult: 'ada:120,leo:90',
    explanation: 'Encapsulates safe MongoDB repository mutations, deduplication, and clean ranking.',
    extensions: ['Add `w: "majority"` write-concern metadata', 'Cache global `MongoClient` promise in serverless routes'],
    languageLabel: 'JavaScript'
  }
];

export const batch5MongodbCourse = {
  modules,
  projects
};
