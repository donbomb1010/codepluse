import type { ProjectItem } from '../../../types/curriculum';
import { buildRichCourseModules } from '../richTopicBuilder';

const modules = buildRichCourseModules('JavaScript', 'js', [
  {
    id: 'redis-m1-foundations',
    title: 'Module 1: In-Memory Architecture, Atomic `SET EX` & Core Data Types',
    description: 'Understand Redis single-threaded event loop performance, non-blocking SCAN vs dangerous KEYS *, and Strings/Hashes/Lists/Sets/Sorted Sets.',
    topics: [
      {
        id: 'redis-intro-architecture',
        title: 'Redis In-Memory Architecture, Single-Threaded Event Loop & Serverless HTTP',
        chapterTitle: 'Chapter 1: Redis Foundations',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['In-memory RAM structures + epoll/kqueue multiplexing', 'Why 1 thread runs ~100k+ ops/sec cleanly (no lock contention!)', 'Redis TCP vs Upstash REST HTTP for serverless edge!', 'Big-O latency rule (`KEYS *` blocks EVERYTHING!)'],
        shortSummary: 'Learn why Redis executes **100,000+ sub-millisecond operations per second** on a single event-loop thread—and why one slow $O(N)$ command (`KEYS *`) stalls the entire server!',
        whyImportant: 'Because one main thread processes every client command sequentially, a single **`KEYS *`** over 10M keys freezes every login, rate limiter, and cache read across your app for seconds!',
        realWorldUse: 'Sub-millisecond API caching, sliding-window rate limits, distributed locks, and serverless Upstash Redis.',
        explanation: ['Redis achieves blazing throughput by holding data structures directly in RAM using non-blocking multiplexed TCP I/O on **one primary command-execution thread**—eliminating mutex lock contention and context switches completely.', 'Rule #1 of Redis Ops: NEVER run $O(N)$ blocking commands (`KEYS *`, `FLUSHALL` without `ASYNC`, `HGETALL` on a 5M-field hash) on live production instances—use incremental **`SCAN`** / **`HSCAN`** cursors instead!'],
        howItWorks: 'Commands execute atomically one at a time on the event loop; Redis 6+ uses auxiliary I/O threads strictly for socket read/write parsing while keeping command state lock-free.',
        syntax: '-- Use incremental cursor SCAN, never blocking KEYS *:\nSCAN 0 MATCH user:*:session COUNT 100',
        keyRules: ['NEVER run **`KEYS *`** in production app code — ALWAYS use cursor-based **`SCAN`**!', 'Understand that **`DEL`** on a giant 5M-element key blocks the thread — use non-blocking **`UNLINK`** (async background free)!', 'Consider **HTTP REST Redis** (Upstash) in Vercel Edge / Cloudflare Workers where persistent TCP sockets fail'],
        commonMistakes: ['Calling `redis.keys("session:*")` inside an admin cleanup route and freezing production checkout latency!', 'Using synchronous `DEL` on a giant 500 MB cached list instead of `UNLINK`'],
        terminology: [
          { term: 'Event Loop Serialization', definition: 'Executing Redis commands atomically back-to-back on one thread without mutex locks (`INCR`, `SET NX`).' },
          { term: 'UNLINK vs DEL', definition: '`UNLINK` removes a key from the namespace immediately in $O(1)$ and frees huge nested memory asynchronously on a background thread.' }
        ],
        code: `function redisCmdSafety(cmd) {\n  const blocked = cmd.startsWith('KEYS ') || cmd === 'FLUSHALL';\n  return blocked ? 'DANGEROUS_BLOCKING' : 'SAFE_NONBLOCKING';\n}\nconsole.log(redisCmdSafety('SCAN 0 MATCH u:* COUNT 100'), redisCmdSafety('KEYS *'));`,
        expectedOutput: 'SAFE_NONBLOCKING DANGEROUS_BLOCKING',
        lineByLine: [
          { line: 'cmd.startsWith(\'KEYS \') || cmd === \'FLUSHALL\'', explanation: 'Flags $O(N)$ stop-the-world Redis commands cleanly before deployment.' }
        ],
        exercise: {
          title: 'Safe Redis Command Hygiene Filter',
          question: 'Write JS `auditRedisCmd(cmd)` returning `"SAFE"` for `"SCAN"`, `"UNLINK"`, `"SET"`, `"ZADD"` prefixes, and `"AVOID_BLOCKING"` for `"KEYS"` or sync `"FLUSHDB"`.',
          requirements: ['Reject stop-the-world blocking Redis commands cleanly'],
          starterCode: `function auditRedisCmd(cmd) {\n  // return "SAFE" or "AVOID_BLOCKING"\n}\nconsole.log(auditRedisCmd('SCAN 0'), auditRedisCmd('UNLINK big_list'), auditRedisCmd('KEYS user:*'));`,
          hint: 'Check uppercase command prefix cleanly.',
          testCases: [{ input: '', expectedOutput: 'SAFE SAFE AVOID_BLOCKING' }],
          solutionCode: `function auditRedisCmd(cmd) {\n  const op = cmd.trim().split(/\\s+/)[0].toUpperCase();\n  return (op === 'KEYS' || op === 'FLUSHDB' || op === 'FLUSHALL') ? 'AVOID_BLOCKING' : 'SAFE';\n}\nconsole.log(auditRedisCmd('SCAN 0'), auditRedisCmd('UNLINK big_list'), auditRedisCmd('KEYS user:*'));`,
          solutionExplanation: 'Prevents event-loop freezes by substituting `SCAN` and `UNLINK`.'
        },
        mcqs: [
          { q: 'Why does single-threaded Redis command execution hit ~100,000+ sub-millisecond ops/sec?', opts: ['Compiles SQL', 'Operates on **in-memory RAM structures** via non-blocking I/O multiplexing with **zero thread mutex lock contention**!', 'Stores only booleans', 'Skips TCP'], ans: 1, exp: 'RAM access + zero locking = microsecond p99 latency.' },
          { q: 'Which $O(N)$ command should NEVER execute against a large live production Redis instance?', opts: ['**`KEYS *`** (blocks the single event loop thread completely — use **`SCAN`** cursors instead!)', '`GET key`', '`INCR hits`', '`HGET map field`'], ans: 0, exp: 'Even `SCAN` runs incrementally in tiny batches without freezing clients.' },
          { q: 'Safer async replacement for **`DEL big_key`** when deleting a giant 2M-element Set/Hash in live Redis 4.0+?', opts: ['`DROP`', '**`UNLINK big_key`** (detaches in $O(1)$ and frees memory lazily on a background thread)!', '`TRUNCATE`', '`FLUSHALL`'], ans: 1, exp: 'Also add `ASYNC` on `FLUSHDB ASYNC` in test cleanup!' },
          { q: 'Why do serverless edge platforms (Vercel Edge / Cloudflare Workers) often use **Upstash HTTP REST Redis**?', opts: ['Communicates over stateless HTTPS REST avoiding persistent TCP socket limits & cold-start pool exhaustion!', 'Runs inside CSS', 'Stores in IndexedDB', 'Replaces JSON'], ans: 0, exp: 'Wait: inside long-lived Node/Go containers, pooled TCP (`ioredis`) gives lower per-call RTT.' },
          { q: 'Key-naming convention keeping multi-tenant Redis namespaces clean, monitorable, and `SCAN`-friendly?', opts: ['Colon-delimited hierarchy: e.g., **`user:42:bookmarks`**', 'Random MD5 strings', 'Spaces', 'Trailing commas'], ans: 0, exp: 'Enables clean `SCAN 0 MATCH user:42:*` debugging and Prometheus key-prefix metrics.' }
        ]
      },
      {
        id: 'redis-cache-ratelimit',
        title: 'Atomic `SET EX` Strings, `INCR` Counters & Key Expiration (`TTL`) Hygiene',
        chapterTitle: 'Chapter 1: Redis Foundations',
        difficulty: 'Beginner',
        estimatedMinutes: 16,
        subtopics: ['Atomic SET key val EX 60 (never separate SET + EXPIRE!)', 'Atomic INCR / DECR / INCRBY counters', 'Inspecting TTL (-1 immortal, -2 missing!)', 'MGET / MSET multi-key batching'],
        shortSummary: 'Store strings and atomic counters safely in Redis using single-command **`SET key val EX seconds`**, avoiding immortal-key crash gaps and inspecting `-1`/`-2` `TTL` states.',
        whyImportant: 'Calling `SET` and `EXPIRE` as TWO separate commands leaves keys **immortal forever (`TTL = -1`)** if the client crashes between commands—gradually filling Redis memory until OOM!',
        realWorldUse: 'Short-lived OTP tokens, API quota counters (`INCR`), and cached JSON payloads.',
        explanation: ['Always pass **`EX`** (`seconds`) or **`PX`** (`milliseconds`) atomically inside **`SET key val EX 60`** rather than separate `SET` + `EXPIRE` calls. Similarly, check `TTL key` cleanly: positive integers = remaining seconds, **`-1` = key exists with NO expiration (immortal leak hazard!)**, **`-2` = key missing/expired**.', 'When fetching 20 user cached items by key, use **`MGET k1 k2 ...`** (1 roundtrip!) instead of 20 sequential `GET` roundtrips!'],
        howItWorks: 'Redis maintains a passive lazy TTL check on read PLUS active periodic probabilistic random sampling of expiring keys in the background.',
        syntax: 'SET otp:user:42 "849201" EX 300\nINCR rate:ip:1.2.3.4',
        keyRules: ['ALWAYS use atomic **`SET key val EX ttl`** instead of `SET` + `EXPIRE`', 'Use **`MGET`** / **`MSET`** cleanly for multi-key reads/writes (note cluster mode hash-tags `{tag}` if multi-key spans slots!)', 'Audit keys returning `TTL = -1` inside cache-only Redis instances to prevent slow OOM leaks'],
        commonMistakes: ['Calling `SET` followed by `EXPIRE` in two non-atomic calls (leaves immortal leaked keys on crash/timeout)', 'Running `SET key newVal` on an expiring key WITHOUT keeping `EX` / `KEEPTTL` (overwriting a key with plain `SET` **erases its existing TTL cleanly to `-1`**!)'],
        terminology: [
          { term: 'KEEPTTL (Redis 6+)', definition: '`SET key val KEEPTTL` flag updating a cached value while preserving its remaining TTL expiration timer intact.' },
          { term: 'TTL -1 vs -2', definition: 'Redis `TTL` return codes meaning immortal/no-expiry (`-1`) vs missing/already-expired key (`-2`).' }
        ],
        code: `function setWithAtomicTtl(store, k, val, ttlSec) {\n  if (ttlSec <= 0) return 'ERR_MISSING_TTL';\n  store[k] = { val, ttlSec };\n  return 'OK_ATOMIC_EX';\n}\nconst mem = {};\nconsole.log(setWithAtomicTtl(mem, 'otp:1', '4910', 300), mem['otp:1'].ttlSec);`,
        expectedOutput: 'OK_ATOMIC_EX 300',
        lineByLine: [
          { line: 'store[k] = { val, ttlSec };', explanation: 'Attaches value and TTL atomically in one single operation without a gap window.' }
        ],
        exercise: {
          title: 'TTL Leak & KEEPTTL Guard',
          question: 'Write JS `updateKeepTtl(store, k, newVal, opts)` where existing `store[k] = { val, ttl }` updates `val = newVal` AND preserves `ttl` ONLY if `opts.keepTtl === true` or explicit `opts.ex`, else resets `ttl = -1` (immortal leak!), returning `"TTL:" + store[k].ttl`.',
          requirements: ['Demonstrate Redis `SET` overwriting TTL to `-1` unless `EX` or `KEEPTTL` is passed'],
          starterCode: `function updateKeepTtl(store, k, newVal, opts) {\n  // mutate store[k] and return "TTL:" + ttl\n}\nconst db = { s1: { val: 'a', ttl: 120 }, s2: { val: 'b', ttl: 120 } };\nconsole.log(updateKeepTtl(db, 's1', 'a2', { keepTtl: true }), updateKeepTtl(db, 's2', 'b2', {}));`,
          hint: 'Reset `ttl = opts.ex ?? (opts.keepTtl ? cur.ttl : -1)` cleanly.',
          testCases: [{ input: '', expectedOutput: 'TTL:120 TTL:-1' }],
          solutionCode: `function updateKeepTtl(store, k, newVal, opts) {\n  const curTtl = store[k]?.ttl ?? -1;\n  const nextTtl = opts.ex !== undefined ? opts.ex : (opts.keepTtl ? curTtl : -1);\n  store[k] = { val: newVal, ttl: nextTtl };\n  return 'TTL:' + nextTtl;\n}\nconst db = { s1: { val: 'a', ttl: 120 }, s2: { val: 'b', ttl: 120 } };\nconsole.log(updateKeepTtl(db, 's1', 'a2', { keepTtl: true }), updateKeepTtl(db, 's2', 'b2', {}));`,
          solutionExplanation: 'Illustrates the subtle Redis `SET` overwriting existing TTLs cleanly fixed by `EX` / `KEEPTTL`.'
        },
        mcqs: [
          { q: 'Which Redis command writes a key with atomic TTL expiration in ONE operation avoiding crash leaks?', opts: ['**`SET key val EX 60`** (never separate `SET` + `EXPIRE`!)', '`PUSH key 60`', '`CACHE key`', '`SAVE TTL`'], ans: 0, exp: 'Single atomic command prevents immortal keys if clients crash between commands.' },
          { q: 'Silent leak when you run `SET session:u1 "new_payload"` WITHOUT `EX` or `KEEPTTL` on an already-expiring key?', opts: ['Keeps old TTL', '**Erases the old TTL completely**, turning `session:u1` into an **immortal (`-1`) key forever**!', 'Deletes key', 'Throws error'], ans: 1, exp: 'Redis `SET` clears TTL unless `EX`/`PX`/`KEEPTTL` is explicitly passed!' },
          { q: 'Meaning of **`-1`** vs **`-2`** returned by `TTL some_key` in Redis?', opts: ['`-1` = **no expiration set (immortal)**; `-2` = **key does not exist / expired**!', 'Both missing', '`-1` seconds left', 'Error codes'], ans: 0, exp: 'Essential `redis-cli` debugging knowledge.' },
          { q: 'Best Redis command to read 30 cached profile strings in **1 network round-trip** instead of 30 `await redis.get()` calls?', opts: ['`SCAN 30`', '**`MGET k1 k2 ...`** (or Pipeline)!', '`HGETALL *`', '`KEYS 30`'], ans: 1, exp: 'Slashes network RTT overhead 30x cleanly.' },
          { q: 'Why does `INCR rate:u1` require zero locks or transactions to count concurrent requests accurately?', opts: ['Runs single-threaded atomically on Redis event loop (`O(1)`)!', 'Only increments locally', 'Locks OS kernel', 'Uses `ZADD`'], ans: 0, exp: 'Remember to pair initial `INCR` cleanly with TTL/Lua so rate-limit keys expire after window ends!' }
        ]
      },
      {
        id: 'redis-types-zset',
        title: 'Hashes (`HSET`), Sets (`SADD`), Sorted Sets (`ZADD` Leaderboards) & HyperLogLog',
        chapterTitle: 'Chapter 1: Redis Foundations',
        difficulty: 'Beginner',
        estimatedMinutes: 17,
        subtopics: ['Hashes (HSET / HGET / HINCRBY) vs JSON Strings', 'Sorted Sets (ZSET: ZADD / ZINCRBY / ZREVRANGE) O(log N) rankings', 'Sets (SADD / SISMEMBER / SINTER) unique membership', 'HyperLogLog (`PFADD` / `PFCOUNT`) in just ~12 KB RAM!'],
        shortSummary: 'Choose optimal Redis structures beyond Strings: **Hashes** for field-level updates, **Sorted Sets (`ZSET`)** for $O(\\log N)$ XP leaderboards, and **HyperLogLog** for 12 KB unique visitor counts.',
        whyImportant: 'Storing 50M unique user IDs in a Redis `Set` just to show "Daily Visitors" consumes gigabytes of RAM—**HyperLogLog** tracks cardinality for tens of millions in **12 KB total** (<1% error)!',
        realWorldUse: 'Real-time Top-100 XP leaderboards (`ZSET`), compact user session objects (`HSET`), and unique DAU analytics (`PFADD`).',
        explanation: ['Redis **Sorted Sets (`ZSET`)** pair unique string members with floating-point scores via dual Hash + SkipList structures—giving **$O(1)$ score lookup (`ZSCORE`) and $O(\\log N)$ rank/range updates (`ZADD`, `ZINCRBY`, `ZREVRANGE`)**!', 'Wait: remember Redis `TTL` historically expires **whole top-level keys** cleanly—though Redis 7.4+ newly added Hash field-level expiration (`HEXPIRE`), older Redis versions expire entire Hashes together!'],
        howItWorks: 'ZSET SkipLists jump logarithmically to any rank offset (`ZREVRANGE board 0 9 WITHSCORES`), while HyperLogLog hashes elements into compact 16,384-register leading-zero buckets (12 KB flat).',
        syntax: 'ZINCRBY leaderboard 50 "maya"\nZREVRANGE leaderboard 0 9 WITHSCORES',
        keyRules: ['Use **Sorted Sets (`ZSET`)** cleanly for real-time leaderboards and sliding-window timestamps', 'Use **HyperLogLog (`PFADD` / `PFCOUNT`)** cleanly when counting millions of unique visitors (`DAU`) with ~0.81% tolerance in fixed 12 KB RAM', 'Use **Hashes (`HSET`)** when updating single profile fields (`HINCRBY user:1 xp 10`) without re-serializing giant JSON blobs'],
        commonMistakes: ['Putting 10M raw IDs into a Redis `Set` just to display an approximate unique-visitor counter instead of `HyperLogLog`', 'Forgetting ZSET scores are IEEE-754 64-bit floats (safe integers up to $2^{53}$, NOT arbitrary 64-bit snowflakes without precision loss!)'],
        terminology: [
          { term: 'Sorted Set (ZSET)', definition: 'Unique member collection ordered continuously by float score via SkipList + Hash table in $O(\\log N)$.' },
          { term: 'HyperLogLog', definition: 'Probabilistic Redis counter estimating unique cardinality up to billions using a fixed **12 KB** memory footprint (~0.81% std error).' }
        ],
        code: `const zset = new Map([['ada', 900], ['leo', 750], ['maya', 980]]);\nconst top = [...zset.entries()].sort((a, b) => b[1] - a[1]);\nconsole.log(top[0][0], top[0][1]);`,
        expectedOutput: 'maya 980',
        lineByLine: [
          { line: '[...zset.entries()].sort((a, b) => b[1] - a[1])', explanation: 'Models `ZREVRANGE leaderboard 0 0 WITHSCORES` descending leaderboard ordering.' }
        ],
        exercise: {
          title: 'ZSET Leaderboard Top-K & Rank Lookup',
          question: 'Write JS `zsetTop(entries, k)` taking `[member, score]` pairs (updating duplicates via latest/additive `ZINCRBY` semantics cleanly into a `Map`), returning top `k` formatted as `"member:score"` joined by `","`.',
          requirements: ['Accumulate scores per member cleanly (`ZINCRBY`)', 'Return top `k` descending (`ZREVRANGE`)'],
          starterCode: `function zsetTop(events, k) {\n  // events: [[member, delta], ...], return top k "member:score,..."\n}\nconsole.log(zsetTop([['ada', 100], ['leo', 150], ['ada', 80], ['zoe', 90]], 2));`,
          hint: 'Accumulate deltas in a `Map`, sort entries descending by score (then member ascending on tie), slice `0..k`.',
          testCases: [{ input: '', expectedOutput: 'ada:180,leo:150' }],
          solutionCode: `function zsetTop(events, k) {\n  const scores = new Map();\n  for (const [m, delta] of events) scores.set(m, (scores.get(m) || 0) + delta);\n  return [...scores.entries()]\n    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))\n    .slice(0, k)\n    .map(([m, s]) => \`\${m}:\${s}\`)\n    .join(',');\n}\nconsole.log(zsetTop([['ada', 100], ['leo', 150], ['ada', 80], ['zoe', 90]], 2));`,
          solutionExplanation: 'Simulates `ZINCRBY` + `ZREVRANGE 0 k-1 WITHSCORES` cleanly with deterministic tie-breaking.'
        },
        mcqs: [
          { q: 'Which Redis data structure powers real-time XP Leaderboards with $O(\\log N)$ rank lookups and updates?', opts: ['**Sorted Set (`ZSET`: `ZADD` / `ZINCRBY` / `ZREVRANGE`)**', 'Plain String', 'List', 'HyperLogLog'], ans: 0, exp: 'Backed internally by a SkipList + Hash table!' },
          { q: 'Redis structure estimating unique daily visitors (`PFADD` / `PFCOUNT`) across 50M users in only **~12 KB RAM**?', opts: ['**HyperLogLog**', 'Sorted Set', 'Hash', 'Stream'], ans: 0, exp: 'Exact `Set` storage for 50M UUIDs would consume ~3+ GB RAM vs 12 KB!' },
          { q: 'Naming format keeping multi-tenant Redis keys clean, greppable, and `SCAN`-pattern ready?', opts: ['Colon namespacing: **`user:42:bookmarks`**', 'Slashes `/`', 'Spaces', 'Underscore only'], ans: 0, exp: 'Standard convention across Redis tooling and UI explorers.' },
          { q: 'Important numerical precision limit on Redis **`ZSET`** scores (`64-bit IEEE-754 double`)?', opts: ['Exact up to 128-bit', 'Exact integer precision holds up to **$2^{53}$ (~9 quadrillion)** — larger 64-bit IDs lose least-significant precision!', 'Caps at 32-bit int', 'Strings only'], ans: 1, exp: 'Never pack raw huge 64-bit hashes into ZSET scores directly without checking $2^{53}$ bounds!' },
          { q: 'Redis 7+ probabilistic/BitMap/Hash feature checking rapidly (`~1%` false positives, ZERO false negatives) if an email/URL already exists without storing huge strings?', opts: ['**Redis Bloom Filter (`BF.EXISTS` via RedisBloom)** / Bitmaps (`SETBIT`)!', '`RPOP`', '`ZREVRANGE`', '`APPEND`'], ans: 0, exp: 'Saves gigabytes checking dark-web breached passwords or crawler URLs!' }
        ]
      }
    ]
  },
  {
    id: 'redis-m2-caching-patterns',
    title: 'Module 2: Caching Architectures, Stampede Mitigation & Eviction',
    description: 'Implement Cache-Aside, Write-Through, TTL Jitter & Singleflight stampede defense, Negative Caching, and maxmemory eviction tuning.',
    topics: [
      {
        id: 'redis-caching-patterns',
        title: 'Cache-Aside, Thundering Herd Stampedes, TTL Jitter & Eviction Policies',
        chapterTitle: 'Chapter 2: Production Caching',
        difficulty: 'Intermediate',
        estimatedMinutes: 19,
        subtopics: ['Cache-Aside read/invalidate lifecycle', 'Thundering Herd / Cache Stampede + TTL Jitter & Singleflight', 'Cache Penetration (negative caching `NULL` / Bloom filters!)', 'Eviction policies: allkeys-lru / allkeys-lfu vs noeviction!'],
        shortSummary: 'Implement **Cache-Aside** properly, crush synchronized expiration **Cache Stampedes** via **TTL Jitter** and singleflight coalescing, block empty-key **Cache Penetration**, and pick **`allkeys-lru`** vs **`noeviction`**.',
        whyImportant: 'Leaving `maxmemory-policy` at **`noeviction`** on a pure cache instance rejects ALL writes with `OOM` errors when full—while using `allkeys-lru` on a durable job queue silently **evicts and loses queued jobs**!',
        realWorldUse: 'High-traffic REST API caching, product catalogs, and protecting PostgreSQL/MySQL from 10k req/s spikes.',
        explanation: ['In **Cache-Aside**: read Redis -> on miss, query DB -> `SET key val EX (baseTTL + randomJitter)` -> return! Adding **TTL Jitter** (`300 + rand(0..30)`) stops 10,000 keys hydrated together from expiring at the exact same millisecond (**Thundering Herd**).', 'Watch two subtle hazards: (1) **Cache Penetration** (bots requesting nonexistent `/users/invalid-999` bypass cache straight to SQL on EVERY call — cache `"NULL"` briefly with 30s TTL!); (2) **Eviction Policy**: pick **`allkeys-lru`** / `allkeys-lfu` for caches, **`noeviction`** strictly for durable queues/rate-limiters!'],
        howItWorks: 'LRU approximates least-recently-used key sampling across random buckets cleanly inside Redis memory bounds.',
        syntax: 'const ttl = 300 + Math.floor(Math.random() * 30);\nawait redis.set(key, JSON.stringify(val), "EX", ttl);',
        keyRules: ['Add **random TTL jitter** onto batch-warmed cache keys', 'Cache explicit empty/miss markers briefly (`"__NULL__" EX 30`) to guard SQL against nonexistent-ID **Cache Penetration** bots', 'Use **`allkeys-lru` / `allkeys-lfu`** on pure cache Redis instances — keep **`noeviction`** on durable Streams/Queues!'],
        commonMistakes: ['Warming 5,000 course keys at deploy with identical `EX 3600` (instant synchronized 60-minute stampede crash!)', 'Mixing durable BullMQ job queues AND volatile JSON caches inside one `allkeys-lru` Redis instance (LRU can evict BullMQ jobs silently!)'],
        terminology: [
          { term: 'Cache Penetration', definition: 'Traffic querying nonexistent keys (`id=-1`) continuously missing both cache AND DB unless negatively cached (`"NULL"` sentinel).' },
          { term: 'Cache Stampede (Thundering Herd)', definition: 'Massive spike hitting the backing database when a popular hot key expires and thousands of requests rebuild it concurrently.' }
        ],
        code: `function ttlWithJitter(baseSec, rand01) {\n  return baseSec + Math.floor(rand01 * 30);\n}\nconsole.log(ttlWithJitter(300, 0.5), ttlWithJitter(300, 0.9));`,
        expectedOutput: '315 327',
        lineByLine: [
          { line: 'baseSec + Math.floor(rand01 * 30)', explanation: 'Spreads synchronized expirations smoothly over a 30-second jitter window.' }
        ],
        exercise: {
          title: 'Cache-Aside with Negative Caching & Invalidation',
          question: 'Write JS `readCacheAside(cache, db, key)` returning cached value (`null` if sentinel `"__NULL__"`), else looking up `db[key]`: if missing in DB, store `"__NULL__"` in `cache[key]` and return `"MISS_CACHED_NULL"`; if found in DB, store in `cache[key]` and return `"DB:" + val`.',
          requirements: ['Prevent repeated DB hits on missing keys via negative caching'],
          starterCode: `function readCacheAside(cache, db, key) {\n  // return "HIT:...", "HIT_NULL", "MISS_CACHED_NULL", or "DB:..."\n}\nconst cache = {}; const db = { u1: 'Maya' };\nconsole.log(readCacheAside(cache, db, 'u1'), readCacheAside(cache, db, 'u1'), readCacheAside(cache, db, 'missing'), readCacheAside(cache, db, 'missing'));`,
          hint: 'Check `key in cache` first cleanly before hitting `db[key]`.',
          testCases: [{ input: '', expectedOutput: 'DB:Maya HIT:Maya MISS_CACHED_NULL HIT_NULL' }],
          solutionCode: `function readCacheAside(cache, db, key) {\n  if (key in cache) {\n    return cache[key] === '__NULL__' ? 'HIT_NULL' : 'HIT:' + cache[key];\n  }\n  if (!(key in db)) {\n    cache[key] = '__NULL__';\n    return 'MISS_CACHED_NULL';\n  }\n  cache[key] = db[key];\n  return 'DB:' + db[key];\n}\nconst cache = {}; const db = { u1: 'Maya' };\nconsole.log(readCacheAside(cache, db, 'u1'), readCacheAside(cache, db, 'u1'), readCacheAside(cache, db, 'missing'), readCacheAside(cache, db, 'missing'));`,
          solutionExplanation: 'Protects SQL databases cleanly against nonexistent-ID penetration floods.'
        },
        mcqs: [
          { q: 'Behavior when a pure Redis cache hits `maxmemory` under default **`noeviction`** vs **`allkeys-lru`**?', opts: ['**`noeviction`** fails ALL new writes with `OOM` errors; **`allkeys-lru`** smoothly evicts least-recently-used keys!', 'Scales RAM automatically', 'Restarts Redis', 'Moves keys to SQL'], ans: 0, exp: 'Conversely, NEVER set `allkeys-lru` on a Redis instance holding durable BullMQ queues!' },
          { q: 'Why add small random jitter (`300 + rand(0..30)`) onto batch-cached Redis TTLs?', opts: ['Spreads misses smoothly over time, preventing a synchronized **Thundering Herd / Stampede** against your DB!', 'Compresses values', 'Avoids Lua', 'Forces persistence'], ans: 0, exp: 'Simple 1-line fix stopping simultaneous mass-expirations.' },
          { q: 'In **Cache-Aside**, cleanest action right after updating a user row inside PostgreSQL/MySQL?', opts: ['**Invalidate (`DEL user:42`)** after DB commit rather than racing two concurrent `SET` cache writes!', 'Never update cache', 'Run `KEYS *`', 'Disable SQL'], ans: 0, exp: 'Deleting lets the next read cleanly hydrate fresh state (`Write-Through` works too when sequentialized!).' },
          { q: 'How do you stop **Cache Penetration** (attackers hammering `/api/user/fake_999999` so every request misses Redis and hits Postgres)?', opts: ['Disable Redis', 'Briefly **Negative-Cache `"__NULL__"`** (`EX 30`) or check a **Bloom Filter** cleanly before hitting SQL!', 'Remove TTLs', 'Use `allkeys-random`'], ans: 1, exp: 'Short-TTL negative caching turns DB-crushing misses into instant 0.2ms cache hits!' },
          { q: 'What pattern coalesces 500 concurrent requests hitting the *exact same expired hot key* down to **1 DB query**?', opts: ['**Singleflight / Request Coalescing** (or short mutex lock + brief stale serve)!', '`MGET`', '`PUBLISH`', '`KEYS *`'], ans: 0, exp: 'One in-flight promise/worker rebuilds the hot key while peers await it cleanly.' }
        ]
      },
      {
        id: 'redis-write-policies-singleflight',
        title: 'Write-Through vs Write-Behind, Singleflight Coalescing & Hot-Key Sharding',
        chapterTitle: 'Chapter 2: Production Caching',
        difficulty: 'Advanced',
        estimatedMinutes: 17,
        subtopics: ['Cache-Aside vs Write-Through vs Write-Back durability tradeoffs', 'In-process Singleflight promise coalescing', 'Handling celebrity hot-key reads (`key:shard_0..3`)', 'Avoiding giant (>100 KB) Redis values!'],
        shortSummary: 'Compare **Cache-Aside**, **Write-Through**, and **Write-Behind** durability tradeoffs, implement **Singleflight** coalescing, and prevent network-saturating **Big Keys** (>100 KB).',
        whyImportant: 'Caching a 2 MB JSON megablob under one Redis key (`catalog:all`) saturates Redis’s single-threaded network output buffers across ALL clients at high QPS!',
        realWorldUse: 'Coalescing viral landing-page misses (`Singleflight`), trimming oversized Redis payloads (`gzip`/split keys).',
        explanation: ['**Write-Through** updates cache & DB synchronously (fresh reads, slower writes), whereas **Write-Behind** buffers fast writes in Redis and flushes asynchronously to DB (ultra-fast writes, risk of loss if Redis crashes before flush!).', 'Also beware **Big Keys**: keep individual cached values compact (`< 50–100 KB`); huge serialized blobs tie up Redis’s single-threaded read/write serialization loop!'],
        howItWorks: 'Singleflight maps an in-progress `cacheKey -> Promise` per app server so duplicate concurrent misses await one shared DB query.',
        syntax: '// Singleflight: if (inFlight.has(k)) return inFlight.get(k);',
        keyRules: ['Use **Cache-Aside (`DEL` on write)** as default unless specialized workloads demand Write-Through/Behind', 'Keep cached Redis string values compact (`< 50 KB`) — split huge catalogs into indexed per-item hashes/keys!', 'Use **Singleflight** deduplication in Node/Go when rebuilding expensive expired dashboard aggregates'],
        commonMistakes: ['Storing one massive 4 MB JSON blob inside Redis fetched 2,000 times/second (`Big Key` network bottleneck!)', 'Choosing Write-Behind without understanding potential lost writes on sudden RAM crashes'],
        terminology: [
          { term: 'Big Key Bottleneck', definition: 'Giant multi-megabyte key or millions-element collection hogging Redis’s single command thread during serialization or deletion (`UNLINK` helps on delete).' },
          { term: 'Write-Behind (Write-Back)', definition: 'Caching pattern acknowledging writes immediately in Redis and flushing batches to SQL asynchronously later (higher throughput, crash-loss window).' }
        ],
        code: `const inFlight = new Map();\nlet dbCalls = 0;\nfunction singleflight(key, fetcher) {\n  if (inFlight.has(key)) return inFlight.get(key);\n  dbCalls += 1;\n  const res = fetcher();\n  inFlight.set(key, res);\n  return res;\n}\nsingleflight('home_stats', () => ({ ok: true }));\nsingleflight('home_stats', () => ({ ok: true }));\nconsole.log('DB queries executed:', dbCalls);`,
        expectedOutput: 'DB queries executed: 1',
        lineByLine: [
          { line: 'if (inFlight.has(key)) return inFlight.get(key);', explanation: 'Coalesces overlapping requests for the same cold key down to 1 single DB hit!' }
        ],
        exercise: {
          title: 'Singleflight Coalescer & Big-Key Guard',
          question: 'Write JS `cacheSizeGuard(byteLen, maxBytes = 65536)` returning `"CACHE_OK"` if `byteLen <= maxBytes` else `"SPLIT_BIG_KEY"`.',
          requirements: ['Enforce healthy per-key payload bounds avoiding Big Key bottlenecks'],
          starterCode: `function cacheSizeGuard(byteLen, maxBytes = 65536) {\n  // return "CACHE_OK" or "SPLIT_BIG_KEY"\n}\nconsole.log(cacheSizeGuard(12000), cacheSizeGuard(250000));`,
          hint: 'Compare `byteLen <= maxBytes` cleanly.',
          testCases: [{ input: '', expectedOutput: 'CACHE_OK SPLIT_BIG_KEY' }],
          solutionCode: `function cacheSizeGuard(byteLen, maxBytes = 65536) {\n  return byteLen <= maxBytes ? 'CACHE_OK' : 'SPLIT_BIG_KEY';\n}\nconsole.log(cacheSizeGuard(12000), cacheSizeGuard(250000));`,
          solutionExplanation: 'Prevents Big Key network saturation across single-threaded Redis instances.'
        },
        mcqs: [
          { q: 'Primary durability risk when using **Write-Behind (Write-Back)** caching vs Cache-Aside?', opts: ['Reads hit DB twice', 'Accepted writes sitting only in volatile RAM before async DB flush can be **lost** if Redis crashes abruptly!', 'Disables TTL', 'Creates Big Keys'], ans: 1, exp: 'Reserve Write-Behind for non-critical telemetry/hit-counts rather than billing ledgers!' },
          { q: 'Why does fetching one 3 MB JSON string (`SET catalog:all ...`) 2,000 times/sec stall ALL unrelated Redis clients?', opts: ['**Big Key serialization** saturates NIC bandwidth & stalls Redis’s single command thread while writing megabytes per `GET`!', 'Exceeds 16 MB BSON', 'Breaks `ZADD`', 'Deletes TTL'], ans: 0, exp: 'Cache lean slices (`page:1`, individual item hashes) or split onto app memory/CDN!' },
          { q: 'Tool identifying unusually massive keys/collections bloating RAM in Redis CLI?', opts: ['`KEYS *`', '**`redis-cli --bigkeys`** (uses non-blocking `SCAN` sampling)!', '`FLUSHDB`', '`PING`'], ans: 1, exp: 'Remember also `redis-cli --memkeys` / `--hotkeys` (under `LFU` policy)!' },
          { q: 'Which Redis `maxmemory-policy` outperforms `LRU` when tracking *true access frequency* (resisting 1-time batch scan cache pollution)?', opts: ['`volatile-ttl`', '**`allkeys-lfu` (Least Frequently Used)**!', '`noeviction`', '`allkeys-random`'], ans: 1, exp: '`LFU` tracks frequency counters cleanly (also unlocks `--hotkeys` diagnostics!).' },
          { q: 'Pattern where application memory (`Map<key, Promise>`) prevents 100 simultaneous cache misses from sending 100 identical SQL queries?', opts: ['**Singleflight / Request Coalescing**', 'Write-Behind', 'Pub/Sub', 'Pipelining'], ans: 0, exp: 'Pair short TTL jitter + Singleflight for ironclad stampede immunity.' }
        ]
      }
    ]
  },
  {
    id: 'redis-m3-locks-streams',
    title: 'Module 3: Rate Limiting, Distributed Locks (`SET NX PX`), Pub/Sub & Streams',
    description: 'Implement Lua/sliding-window rate limiters, owner-safe NX distributed locks, pipelining, Pub/Sub fanout, and durable Redis Streams.',
    topics: [
      {
        id: 'redis-ratelimit-lua',
        title: 'Atomic Rate Limiting, Lua Scripts & Distributed Locks (`SET NX PX`)',
        chapterTitle: 'Chapter 3: Locks, Lua & Rate Limiting',
        difficulty: 'Intermediate',
        estimatedMinutes: 19,
        subtopics: ['Distributed Mutex Locks (`SET lock:id token NX PX 5000`)', 'Mandatory Lua owner-token unlock check (`if GET == token then DEL`)', 'Fixed vs Sliding-Window Rate Limiting (`ZREMRANGEBYSCORE` + `ZCARD`)', 'Why Lua scripts run atomically inside Redis!'],
        shortSummary: 'Build brute-force-proof **Rate Limiters** and safe **Distributed Locks (`SET NX PX`)** in Redis—including the critical **Lua owner-token unlock script** so slow workers never unlock peers.',
        whyImportant: 'Calling plain `DEL lock:order1` after slow work finishes can accidentally **delete another worker’s newly acquired lock** after your TTL expired—corrupting mutual exclusion unless guarded by a Lua token check!',
        realWorldUse: 'Login/API rate limiters (`429 Too Many Requests`), invoice-generation mutexes, and cron leader locks.',
        explanation: ['Acquire locks safely in ONE atomic call: **`SET lock:order_1 <random_uuid> NX PX 5000`** (`NX` = only if Not eXists; `PX 5000` = auto-expire 5s on worker crash).', 'Release strictly via an atomic **Lua script** (`EVAL "if redis.call(\'get\', KEYS[1]) == ARGV[1] then return redis.call(\'del\', KEYS[1]) else return 0 end" 1 lock:order_1 <uuid>`): Lua runs atomically inside Redis so Worker A cannot delete Worker B’s lock if A stalled past TTL!'],
        howItWorks: 'Redis executes every Lua script (`EVAL` / `EVALSHA` / Redis 7 `Functions`) as one indivisible atomic unit without interleaving other clients.',
        syntax: 'SET lock:job_9 "tok_a8f" NX PX 5000\n-- Unlock ONLY via Lua matching token!',
        keyRules: ['ALWAYS attach **`PX` / `EX` expiry** on locks so crashed workers never lock resources forever', 'ALWAYS check **owner token equality inside Lua** before deleting a lock (`DEL` alone is unsafe!)', 'Keep Lua scripts fast (`O(1)`/`O(log N)`, zero unbounded loops) because Redis pauses peers during script execution!'],
        commonMistakes: ['Unlocking via bare `await redis.del(lockKey)` without comparing random owner token in Lua!', 'Rate limiting via `INCR` + separate `EXPIRE` in Node (race gap can create permanent banned-forever keys!)'],
        terminology: [
          { term: 'SET NX PX', definition: 'Atomic test-and-set command creating a key ONLY if absent (`NX`) with millisecond crash-safety timeout (`PX`).' },
          { term: 'Lua Atomic Script', definition: 'Server-side script (`EVAL` / Redis Functions) executing multi-step read-check-write Redis operations without race interleaving.' }
        ],
        code: `function unlockWithOwnerCheck(lockVal, myToken) {\n  return lockVal === myToken ? 'UNLOCK_OK' : 'SKIP_NOT_OWNER';\n}\nconsole.log(unlockWithOwnerCheck('w1', 'w1'), unlockWithOwnerCheck('w2', 'w1'));`,
        expectedOutput: 'UNLOCK_OK SKIP_NOT_OWNER',
        lineByLine: [
          { line: 'lockVal === myToken ? \'UNLOCK_OK\' : \'SKIP_NOT_OWNER\'', explanation: 'Models the exact Lua `if GET KEYS[1] == ARGV[1] then DEL ...` safety check!' }
        ],
        exercise: {
          title: 'Sliding Window Rate Limiter (`ZSET` Model)',
          question: 'Write JS `checkSlidingRateLimit(timestamps, nowMs, windowMs, limit)` purging stamps `<= nowMs - windowMs`, then if `timestamps.length < limit`, pushing `nowMs` and returning `"ALLOW:" + timestamps.length`, else returning `"429_BLOCKED"`.',
          requirements: ['Evict expired window entries (`ZREMRANGEBYSCORE`) before checking limit (`ZCARD`)'],
          starterCode: `function checkSlidingRateLimit(timestamps, nowMs, windowMs, limit) {\n  // return "ALLOW:<count>" or "429_BLOCKED"\n}\nconst win = [100, 500];\nconsole.log(checkSlidingRateLimit(win, 1200, 1000, 2), checkSlidingRateLimit(win, 1300, 1000, 2), checkSlidingRateLimit(win, 1400, 1000, 2));`,
          hint: 'Filter in-place or mutate pruned entries `> nowMs - windowMs` before comparing length `< limit`.',
          testCases: [{ input: '', expectedOutput: 'ALLOW:2 429_BLOCKED 429_BLOCKED' }],
          solutionCode: `function checkSlidingRateLimit(timestamps, nowMs, windowMs, limit) {\n  const cutoff = nowMs - windowMs;\n  while (timestamps.length > 0 && timestamps[0] <= cutoff) timestamps.shift();\n  if (timestamps.length >= limit) return '429_BLOCKED';\n  timestamps.push(nowMs);\n  return 'ALLOW:' + timestamps.length;\n}\nconst win = [100, 500];\nconsole.log(checkSlidingRateLimit(win, 1200, 1000, 2), checkSlidingRateLimit(win, 1300, 1000, 2), checkSlidingRateLimit(win, 1400, 1000, 2));`,
          solutionExplanation: 'Models exact Redis Sorted Set sliding-window rate limiting avoiding boundary double-burst loopholes.'
        },
        mcqs: [
          { q: 'Why MUST Redis lock holders verify `GET key == myUniqueToken` inside **Lua** before calling `DEL`?', opts: ['Faster RAM cleanup', 'If Worker A stalled past `PX` expiry and Worker B took the lock, blind `DEL` by A would erase Worker B’s active lock!', 'Required by TCP', 'Prevents RDB saves'], ans: 1, exp: 'Golden distributed locking invariant!' },
          { q: 'What do `NX` and `PX` flags specify inside `SET lock:order1 tok NX PX 5000`?', opts: ['**`NX` = set ONLY if key does NOT exist; `PX 5000` = auto-expire in 5000 milliseconds!**', 'No expire + persistent', 'Next value + publish', 'Numeric index'], ans: 0, exp: 'Combines atomic mutual exclusion with crash-recovery expiry.' },
          { q: 'Why does a fixed-window (`minute:12:00` `INCR`) rate limiter allow **2x burst traffic** at minute boundaries?', opts: ['Clients send 100 requests at `12:00:59` AND 100 more at `12:01:01` (200 in 2 seconds!) — solved by **Sliding Window (`ZSET` / Token Bucket Lua)**!', '`INCR` overflows', 'TTL skips seconds', 'Only in cluster mode'], ans: 0, exp: 'Token Bucket or ZSET sliding window smooths boundary bursts cleanly.' },
          { q: 'What happens if a buggy Redis Lua script runs an infinite `while true` loop?', opts: ['Runs on background thread', 'Blocks the **entire single-threaded Redis server** cleanly until `lua-time-limit` + `SCRIPT KILL` (if no writes occurred)!', 'Auto-terminates in 1ms', 'Spawns a fork'], ans: 1, exp: 'Keep Lua scripts bounded to tiny O(1) operations always!' },
          { q: 'What happens to a **Distributed Lock** on a non-majority async failover if using a single primary Redis node for strict bank-level locking?', opts: ['Failover replication lag can briefly allow two owners unless **fencing tokens** (`monotonic sequence`) guard downstream DB writes!', 'Never happens', 'Auto converts to Postgres', 'Locks disk'], ans: 0, exp: 'In banking/inventory, pair cache locks with DB `WHERE version = ?` fencing checks!' }
        ]
      },
      {
        id: 'redis-pubsub-streams',
        title: 'Redis Pub/Sub vs Durable Redis Streams (`XADD` / `XREADGROUP` / `XACK`), Pipelining',
        chapterTitle: 'Chapter 3: Locks, Lua & Rate Limiting',
        difficulty: 'Intermediate',
        estimatedMinutes: 18,
        subtopics: ['Fire-and-forget Pub/Sub (`PUBLISH` / `SUBSCRIBE`)', 'Persistent Redis Streams (`XADD`, Consumer Groups, `XACK`, PEL)', 'Redis Streams vs Apache Kafka tradeoffs', 'Pipelining (`pipeline()`) slashing RTT latency 20x'],
        shortSummary: 'Distinguish ephemeral **Pub/Sub** broadcasts from crash-resilient **Redis Streams (`XADD` / `XREADGROUP` / `XACK`)**, and bundle multi-command roundtrips cleanly via **Pipelining**.',
        whyImportant: 'Using classic Redis `PUBLISH` for webhook or order queues loses messages permanently whenever consumers restart for even 500ms—**Redis Streams** persist ordered logs with consumer groups & recovery!',
        realWorldUse: 'Real-time WebSocket chat fanout (`Pub/Sub`), reliable worker task queues (`Streams` / BullMQ), and batch pipelines.',
        explanation: ['Redis **Pub/Sub** (`PUBLISH`) delivers purely to *currently connected* subscribers—offline consumers miss messages forever! Choose **Redis Streams (`XADD` + `XREADGROUP` + `XACK`)** whenever message durability, consumer groups, and crashed-worker recovery (`XPENDING` / `XAUTOCLAIM`) matter.', 'Remember **Pipelining** buffers N independent commands over ONE TCP write instead of N sequential awaits—notice Pipelines are NOT atomic transactions (`MULTI`/`EXEC`), simply latency savers!'],
        howItWorks: 'Streams maintain an append-only radix-tree log assigning monotonic `ms-seq` IDs; un-acked deliveries stay tracked in the Consumer Group **Pending Entries List (PEL)** until `XACK`.',
        syntax: 'XADD orders:events * orderId 101 status paid\nXREADGROUP GROUP workers w1 COUNT 10 STREAMS orders:events >',
        keyRules: ['Use **Pub/Sub** strictly for ephemeral live UI fanout (typing indicators, live socket sync); use **Streams** when missed messages are unacceptable!', 'Always call **`XACK`** only AFTER finishing work cleanly — and reclaim stuck jobs via `XAUTOCLAIM`', 'Trim Redis Streams safely via **`XADD stream MAXLEN ~ 100000 * ...`** so logs don’t fill RAM endlessly!'],
        commonMistakes: ['Building critical payment/email background queues on `PUBLISH`/`SUBSCRIBE` and losing events silently on server deploys', 'Letting an uncapped Redis Stream grow endlessly (`MAXLEN ~` missing) until Redis OOMs!'],
        terminology: [
          { term: 'Pending Entries List (PEL)', definition: 'Per-consumer-group list tracking Redis Stream messages delivered (`XREADGROUP >`) not yet confirmed via `XACK`.' },
          { term: 'Pipelining', definition: 'Sending multiple commands in a single TCP batch without waiting for intermediate replies—slashing RTT latency drastically.' }
        ],
        code: `const stream = [{ id: '1-0', job: 'mail', acked: false }, { id: '2-0', job: 'pdf', acked: false }];\nstream[0].acked = true; // XACK 1-0\nconst pelPending = stream.filter(e => !e.acked);\nconsole.log('Pending PEL:', pelPending.map(e => e.id).join(','));`,
        expectedOutput: 'Pending PEL: 2-0',
        lineByLine: [
          { line: 'stream[0].acked = true; // XACK 1-0', explanation: 'Removes completed entry from Pending Entries List cleanly while `2-0` stays recoverable.' }
        ],
        exercise: {
          title: 'Redis Streams Consumer Group ACK & PEL Recovery',
          question: 'Write JS `processStreamAck(pel, ackIds)` removing any entry whose `id` is inside `ackIds` array and returning remaining pending IDs joined by `","` (or `"EMPTY"` if 0).',
          requirements: ['Acknowledge finished entries cleanly while preserving un-acked PEL jobs'],
          starterCode: `function processStreamAck(pel, ackIds) {\n  // return remaining IDs or "EMPTY"\n}\nconsole.log(processStreamAck([{ id: '1-0' }, { id: '2-0' }, { id: '3-0' }], ['1-0', '3-0']));`,
          hint: 'Filter `!ackIds.includes(e.id)` cleanly.',
          testCases: [{ input: '', expectedOutput: '2-0' }],
          solutionCode: `function processStreamAck(pel, ackIds) {\n  const rem = pel.filter(e => !ackIds.includes(e.id)).map(e => e.id);\n  return rem.length ? rem.join(',') : 'EMPTY';\n}\nconsole.log(processStreamAck([{ id: '1-0' }, { id: '2-0' }, { id: '3-0' }], ['1-0', '3-0']));`,
          solutionExplanation: 'Models Redis Streams PEL cleanup via `XACK` safely.'
        },
        mcqs: [
          { q: 'What happens to a Redis Pub/Sub `PUBLISH room:1 "hello"` message if your backend restarted for 2 seconds?', opts: ['Message is **permanently lost** — classic Pub/Sub is fire-and-forget with zero history!', 'Queued 24h in AOF', 'Saved in RDB', 'Forwarded to SQL'], ans: 0, exp: 'Use **Redis Streams (`XADD` + `XREADGROUP`)** whenever zero lost events matter!' },
          { q: 'Which Redis Stream command confirms a consumer worker finished processing an entry cleanly?', opts: ['**`XACK`**', '`DEL`', '`FLUSHDB`', '`PUBLISH`'], ans: 0, exp: 'Un-acknowledged items remain inside PEL ready for recovery via `XAUTOCLAIM`!' },
          { q: 'Which Redis technique bundles 50 independent `GET`/`INCR` commands into **1 TCP round-trip**?', opts: ['**Pipelining**', 'Forking', 'Sharding', '`KEYS *`'], ans: 0, exp: 'Slashes network latency cleanly without blocking peers (`pipeline()` != `MULTI`).' },
          { q: 'Why include **`MAXLEN ~ 100000`** inside `XADD mystream MAXLEN ~ 100000 * ...`?', opts: ['Caps stream growth roughly at 100K entries cleanly so Streams never trigger RAM OOM!', 'Faster reads', 'Enables Lua', 'Sorts descending'], ans: 0, exp: 'Approximate trimming (`~`) runs much faster than exact node trimming.' },
          { q: 'Notice in Redis `MULTI`/`EXEC` vs SQL Transactions: can a Redis `MULTI` block perform `ROLLBACK` on an application failure mid-block?', opts: ['Yes identical to SQL', '**No!** Redis `MULTI`/`EXEC` executes queued commands atomically in sequence with **NO rollback** on runtime type errors (use **Lua** or **`WATCH`** optimistic checks for conditional aborts)!', 'Rolls back only strings', 'Uses RDB'], ans: 1, exp: 'Official Redis docs explicitly explain why Redis lacks SQL-style runtime rollback!' }
        ]
      }
    ]
  },
  {
    id: 'redis-m4-durability-scale',
    title: 'Module 4: Persistence (`RDB`/`AOF`), Cluster Hash Slots & Security',
    description: 'Configure RDB & AOF persistence safely, avoid Cluster CROSSSLOT multi-key errors with Hash Tags, and lock down TLS/ACLs cleanly.',
    topics: [
      {
        id: 'redis-persistence',
        title: 'Persistence (`RDB` Snapshots vs `AOF`), Security ACLs & Port Hardening',
        chapterTitle: 'Chapter 4: Persistence & Production Ops',
        difficulty: 'Beginner',
        estimatedMinutes: 17,
        subtopics: ['RDB point-in-time fork snapshots (BGSAVE)', 'AOF Append-Only File (`appendfsync everysec` sweet spot)', 'Never expose port 6379 publicly without TLS + ACLs!', 'Redis 6+ ACL fine-grained user/command isolation'],
        shortSummary: 'Balance speed and durability via **RDB snapshots + AOF (`appendfsync everysec`)** and harden Redis against open-port cryptominer hijacks via **TLS, private VPC binding, and Redis 6+ ACLs**.',
        whyImportant: 'Unauthenticated public Redis port `6379` instances get breached within **minutes** by automated scanners overwriting SSH `authorized_keys` or wiping keys!',
        realWorldUse: 'Production Redis Cloud / Docker Compose hardening, durable BullMQ persistence, and ACL role scoping.',
        explanation: ['**RDB** creates compact binary point-in-time snapshots via `fork()` Copy-on-Write (fast restarts, loses changes since last snapshot). **AOF (`appendfsync everysec`)** logs every write command with at most ~1 second crash exposure at minimal overhead—modern Redis even supports hybrid **RDB + AOF** (`aof-use-rdb-preamble yes`)!', 'CRITICAL SECURITY: Never expose Redis port `6379` on `0.0.0.0` public internet! Bind to private VPC / `127.0.0.1`, require **TLS**, enable strong passwords / **Redis 6+ ACLs** (disabling `FLUSHALL`/`CONFIG` for regular app services!).'],
        howItWorks: '`BGSAVE` forks a child process sharing RAM pages Copy-on-Write; `appendfsync everysec` flushes OS write buffers asynchronously once per second.',
        syntax: '-- Secure ACL user in Redis 6+:\nACL SETUSER app_svc on >StrongSecret ~app:* +@read +@write -@dangerous',
        keyRules: ['Use **`AOF` (`appendfsync everysec`) + RDB** when Redis holds durable queues/sessions (`maxmemory-policy noeviction`)', 'NEVER expose port `6379` publicly — bind private VPC + require TLS + ACLs', 'Leave ~30–50% spare RAM headroom on persistent servers so `fork()` Copy-on-Write during `BGSAVE` never OOMs!'],
        commonMistakes: ['Leaving Redis open on `0.0.0.0:6379` without authentication or firewall rules', 'Running `redis` at 95% system RAM with `RDB`/`AOF` rewrite active (`fork()` Copy-on-Write crashes OS OOM killer!)'],
        terminology: [
          { term: 'Copy-on-Write (fork)', definition: 'OS mechanism letting `BGSAVE` / `BGREWRITEAOF` snapshot memory cheaply while mutations copy only modified 4 KB RAM pages.' },
          { term: 'appendfsync everysec', definition: 'Balanced Redis AOF durability mode flushing writes every 1 second for high throughput with tiny crash risk.' }
        ],
        code: `function auditRedisSecurity(cfg) {\n  return (cfg.privateVpc && cfg.tls && cfg.aclScoped) ? 'HARDENED_OK' : 'INSECURE_EXPOSURE';\n}\nconsole.log(auditRedisSecurity({ privateVpc: true, tls: true, aclScoped: true }), auditRedisSecurity({ privateVpc: false, tls: false, aclScoped: false }));`,
        expectedOutput: 'HARDENED_OK INSECURE_EXPOSURE',
        lineByLine: [
          { line: 'cfg.privateVpc && cfg.tls && cfg.aclScoped', explanation: 'Enforces VPC isolation, encrypted TLS transport, and scoped Redis ACLs.' }
        ],
        exercise: {
          title: 'Persistence & ACL Policy Evaluator',
          question: 'Write JS `chooseRedisMode(role)` returning `"allkeys-lfu|RDB_ONLY"` for `"ephemeral_cache"`, and `"noeviction|AOF_EVERYSEC"` for `"durable_queue"`.',
          requirements: ['Match Redis eviction and durability settings strictly to workload role'],
          starterCode: `function chooseRedisMode(role) {\n  // return config pair\n}\nconsole.log(chooseRedisMode('ephemeral_cache'), chooseRedisMode('durable_queue'));`,
          hint: 'Map `"ephemeral_cache"` vs `"durable_queue"` cleanly.',
          testCases: [{ input: '', expectedOutput: 'allkeys-lfu|RDB_ONLY noeviction|AOF_EVERYSEC' }],
          solutionCode: `function chooseRedisMode(role) {\n  return role === 'ephemeral_cache' ? 'allkeys-lfu|RDB_ONLY' : 'noeviction|AOF_EVERYSEC';\n}\nconsole.log(chooseRedisMode('ephemeral_cache'), chooseRedisMode('durable_queue'));`,
          solutionExplanation: 'Prevents job-loss under `allkeys-lru` and unnecessary AOF overhead on pure caches.'
        },
        mcqs: [
          { q: 'Which AOF `appendfsync` setting balances high throughput with at most ~1 second data exposure on power loss?', opts: ['**`appendfsync everysec`**', '`appendfsync no`', '`appendfsync always` (fsyncs every single write!)', 'none'], ans: 0, exp: 'Standard default durability setting in production Redis.' },
          { q: 'Why NEVER leave Redis port `6379` open unauthenticated on a public server IP?', opts: ['Slows DNS', 'Redis prioritizes nanosecond speed inside trusted networks; open unauthed instances get **hijacked in minutes** (wiping keys or injecting SSH keys via `CONFIG`)!', 'Caps RAM to 1 MB', 'Disables ZSET'], ans: 1, exp: 'Always bind private VPC + enforce TLS + strong ACLs + disable dangerous commands!' },
          { q: 'Why can running a persistent Redis server at 90%+ RAM trigger sudden OOM crashes during backups?', opts: ['`BGSAVE` / AOF rewrite **`fork()`s a child process** whose Copy-on-Write page allocations under heavy writes can double RAM usage briefly!', 'RDB compresses to 2x', 'ACL leaks memory', 'Lua clears RAM'], ans: 0, exp: 'Provision `maxmemory` safely at ~50–65% of physical host RAM on persistent write-heavy nodes.' },
          { q: 'Redis 6+ security feature allowing separate service accounts with scoped key patterns (`~cache:*`) and blocked commands (`-FLUSHALL`)?', opts: ['**Redis ACLs (`ACL SETUSER`)**', '`ROLE GRANT`', '`RLS`', '`AUTH 0`'], ans: 0, exp: 'Replaces single global shared `requirepass` cleanly.' },
          { q: 'When Redis acts PURELY as a replaceable API cache backed by PostgreSQL, why do many teams disable AOF persistence altogether?', opts: ['Saves disk I/O latency & rewrite pauses completely (Postgres remains source of truth!)', 'Enables `KEYS *`', 'Doubles key count', 'Required for ZSET'], ans: 0, exp: 'Just note cold restarts wake empty (pair with gradual traffic warm-up or RDB).' }
        ]
      },
      {
        id: 'redis-cluster-hash-tags',
        title: 'Redis Cluster Scaling, `16,384` Hash Slots & `CROSSSLOT` Hash Tags (`{...}`)',
        chapterTitle: 'Chapter 4: Persistence & Production Ops',
        difficulty: 'Advanced',
        estimatedMinutes: 17,
        subtopics: ['Sentinel (HA failover) vs Redis Cluster (horizontal sharding)', 'CRC16(key) % 16384 Hash Slot partitioning', 'CROSSSLOT error on multi-key MGET/Lua across shards!', 'Fixing CROSSSLOT via Hash Tags (`user:{42}:profile`, `user:{42}:xp`)'],
        shortSummary: 'Scale horizontally across **Redis Cluster** (`16,384` hash slots), distinguish **Sentinel HA** from **Cluster Sharding**, and solve **`CROSSSLOT` multi-key errors** using **Hash Tags `{...}`**.',
        whyImportant: 'Moving an app from single-node Redis to **Redis Cluster** suddenly crashes multi-key `MGET`, `MULTI`, and `Lua` scripts with **`CROSSSLOT Keys in request don\'t hash to the same slot`** unless related keys share a **`{hash_tag}`**!',
        realWorldUse: 'Clustered multi-tenant caches, multi-key Lua rate limiters, and high-availability Sentinel failovers.',
        explanation: ['**Redis Sentinel** provides automatic Primary-Replica failover on a single dataset, whereas **Redis Cluster** shards keys horizontally across multiple masters using **`CRC16(key) % 16384` hash slots**.', 'If a single `MGET` or Lua script touches two keys hashed to different cluster shards (`k1` on slot 100, `k2` on slot 9000), Redis Cluster rejects it with **`CROSSSLOT`**. Fix it cleanly with **Hash Tags**: wrap a shared identifier in braces `{...}` — **`org:{42}:plan` and `org:{42}:quota`** — so Redis hashes strictly `' + "'42'" + '` and guarantees both keys sit on the exact same slot!'],
        howItWorks: 'Redis hashes only the first `{...}` substring if present (`CRC16(tag) & 16383`), pinning logically grouped keys to one shard safely.',
        syntax: '// Both hash ONLY "42" so MGET & Lua work on Redis Cluster:\nMGET user:{42}:name user:{42}:xp',
        keyRules: ['Wrap common entity IDs inside **`{...}` Hash Tags** (`user:{id}:a`, `user:{id}:b`) whenever `MGET`, `RENAME`, `MULTI`, or `Lua` scripts touch multiple keys together', 'Avoid putting `{global}` on ALL keys (defeats sharding and crashes one shard!)', 'Choose **Sentinel** when single-shard RAM fits (`< 50–100 GB`) and only HA failover is needed; choose **Cluster** for multi-master RAM/write scale'],
        commonMistakes: ['Putting curly braces around a static constant like `{app}:user:1` (`app` puts 100% of your database on ONE single hash slot!)', 'Using multi-key Lua scripts or `MGET` without `{tags}` when migrating to Redis Cluster (`CROSSSLOT` runtime crashes!)'],
        terminology: [
          { term: '16,384 Hash Slots', definition: 'Fixed Redis Cluster partitioning space (`CRC16(key) mod 16384`) distributed evenly across primary shard nodes.' },
          { term: 'Hash Tag (`{tag}`)', definition: 'Curly-braced substring forcing Redis Cluster to hash only the tag text so related multi-keys co-locate on the exact same shard.' }
        ],
        code: `function extractHashTag(key) {\n  const s = key.indexOf('{');\n  const e = s >= 0 ? key.indexOf('}', s + 1) : -1;\n  return (s >= 0 && e > s + 1) ? key.slice(s + 1, e) : key;\n}\nconsole.log(extractHashTag('user:{42}:profile'), extractHashTag('user:{42}:xp'));`,
        expectedOutput: '42 42',
        lineByLine: [
          { line: 'key.slice(s + 1, e)', explanation: 'Both keys hash identical tag `"42"`, eliminating `CROSSSLOT` errors in Redis Cluster!' }
        ],
        exercise: {
          title: 'Redis Cluster Same-Slot Multi-Key Verifier',
          question: 'Write JS `checkClusterMultiKey(k1, k2)` hashing only `{...}` substring (if non-empty `{tag}`, else full key) with simple `sumCharCodes % 16384`, returning `"SAME_SLOT_OK"` if equal else `"ERR_CROSSSLOT"`.',
          requirements: ['Apply Redis Cluster `{hashTag}` slot rules accurately across two keys'],
          starterCode: `function checkClusterMultiKey(k1, k2) {\n  // return "SAME_SLOT_OK" or "ERR_CROSSSLOT"\n}\nconsole.log(checkClusterMultiKey('u:{7}:a', 'u:{7}:b'), checkClusterMultiKey('u:7:a', 'u:7:b'));`,
          hint: 'Write helper `tagOf(k)` returning `{...}` inside braces if non-empty else `k`, then compare simple slot hashes.',
          testCases: [{ input: '', expectedOutput: 'SAME_SLOT_OK ERR_CROSSSLOT' }],
          solutionCode: `function checkClusterMultiKey(k1, k2) {\n  const tagOf = (k) => {\n    const s = k.indexOf('{'); const e = s >= 0 ? k.indexOf('}', s + 1) : -1;\n    return (s >= 0 && e > s + 1) ? k.slice(s + 1, e) : k;\n  };\n  const slot = (str) => [...str].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 16384, 0);\n  return slot(tagOf(k1)) === slot(tagOf(k2)) ? 'SAME_SLOT_OK' : 'ERR_CROSSSLOT';\n}\nconsole.log(checkClusterMultiKey('u:{7}:a', 'u:{7}:b'), checkClusterMultiKey('u:7:a', 'u:7:b'));`,
          solutionExplanation: 'Explains cleanly why `{7}` fixes `CROSSSLOT` across multi-key Lua/MGET calls!'
        },
        mcqs: [
          { q: 'Runtime error raised in **Redis Cluster** if `MGET user:42:a user:42:b` hashes to two different master shards?', opts: ['`OOM`', '**`CROSSSLOT Keys in request don\'t hash to the same slot`** — fixed by **`user:{42}:a` / `user:{42}:b`**!', '`READONLY`', '`LOADING`'], ans: 1, exp: 'Hash tags `{...}` force co-location onto one shard cleanly!' },
          { q: 'Total number of Hash Slots across every **Redis Cluster** (`CRC16 % N`)?', opts: ['1,024', '**16,384**!', '65,536', 'Dynamic'], ans: 1, exp: 'Fixed 16,384-slot design keeps cluster gossip headers tiny (`2 KB` bitmap!).' },
          { q: 'Disaster if someone puts static `{global}:user:1`, `{global}:user:2` Hash Tags on EVERY key across a 6-shard Redis Cluster?', opts: ['Every key hashes identically to **`global`** — stuffing 100% of cluster data onto **1 single shard**!', 'Faster lookups', 'Randomizes slots', 'Turns off TLS'], ans: 0, exp: 'Always include high-cardinality entity IDs (`{tenantId}` / `{userId}`) inside braces!' },
          { q: 'When does **Redis Sentinel** fit better than full **Redis Cluster**?', opts: ['When dataset fits comfortably in 1 primary node’s RAM and you want **HA automated failover** WITHOUT `CROSSSLOT` multi-key restrictions!', 'For 5 TB datasets', 'To eliminate replicas', 'For serverless HTTP'], ans: 0, exp: 'Simpler client behavior whenever single-node capacity suffices.' },
          { q: 'In Redis Cluster, what happens if an app sends `{}` empty braces like `user:{}:a` and `user:{}:b`?', opts: ['Both hash empty string', 'Redis hashes the **FULL key** whenever `{}` contains zero characters — non-empty tag required inside `{...}`!', 'Throws error', 'Skips slot'], ans: 1, exp: 'Exact Redis spec: only first *non-empty* `{...}` substring overrides hashing.' }
        ]
      },
      {
        id: 'redis-hashes-sets-lists',
        title: 'Redis Hashes, Lists & Sets: Modeling Real Objects',
        chapterTitle: 'Core Aggregate Data Structures',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['HSET / HGETALL', 'LPUSH / RPOP Queues', 'SADD / SINTER'],
        shortSummary: 'Store structured objects in compact Hashes (`HSET`), FIFO queues in Lists (`LPUSH`/`BRPOP`), and unique tags in Sets (`SADD`).',
        whyImportant: 'Serializing whole JSON blobs into Strings forces rewriting the entire object just to increment one counter.',
        realWorldUse: 'Updating a user’s online score via `HINCRBY user:42 xp 10` atomically or deduping tags with `SADD`.',
        explanation: [
          '**Hashes** store flat field-value maps efficiently using listpack compact memory encodings for small objects.',
          '**Sets** (`SADD`, `SISMEMBER`, `SINTER`) perform `O(1)` membership tests and fast multi-set intersections; **Lists** implement doubly-linked quicklists for `O(1)` head/tail queue ops.'
        ],
        howItWorks: '`HSET` updates individual sub-fields in-place; `SISMEMBER` hashes member strings into the set hash table in `O(1)`.',
        syntax: 'HSET user:42 name "Ada" xp 120\nHINCRBY user:42 xp 10\nSADD tags:sql "joins" "cte"',
        keyRules: [
          'Avoid `HGETALL` on huge hashes (thousands of fields) on busy primaries — prefer `HSCAN` or `HMGET` specific fields.',
          'Never run `SMEMBERS` on million-element sets in production (`SSCAN` instead).',
          'Redis 7.4+ adds per-field expiration (`HEXPIRE`) on Hash fields!'
        ],
        commonMistakes: [
          'Calling `LRANGE myqueue 0 -1` repeatedly on massive lists (blocking `O(N)` read).',
          'Checking uniqueness in JS after `LRANGE` instead of letting `SADD` enforce set uniqueness atomically.'
        ],
        terminology: [
          { term: 'HINCRBY', definition: 'Atomic integer increment against a single field inside a Redis Hash.' },
          { term: 'SINTER', definition: 'Server-side intersection returning elements present in every listed Redis Set.' }
        ],
        code: `const userHash = { name: 'Ada', xp: 120 };
userHash.xp += 25; // HINCRBY user:42 xp 25
const tags = new Set(['sql', 'cte', 'sql']); // SADD
console.log(userHash.xp, tags.size);`,
        expectedOutput: `145 2`,
        lineByLine: [
          { line: 'userHash.xp += 25;', explanation: 'Models atomic `HINCRBY` on a single Hash field without rewriting `name`.' },
          { line: "const tags = new Set(['sql', 'cte', 'sql']);", explanation: 'Redis Sets ignore duplicate inserts (`SADD` returns count of new items).' }
        ],
        exercise: {
          title: 'Compute Redis Set Intersection',
          question: 'Find common elements of `["a","b","c"]` and `["b","c","d"]` sorted alphabetically and joined by `","`.',
          requirements: ['Emulate `SINTER` cleanly'],
          starterCode: `const s1 = new Set(['a', 'b', 'c']);\nconst s2 = new Set(['b', 'c', 'd']);`,
          hint: 'Filter `s1` keeping items where `s2.has(x)`.',
          testCases: [{ input: '', expectedOutput: 'b,c' }],
          solutionCode: `const s1 = new Set(['a', 'b', 'c']);\nconst s2 = new Set(['b', 'c', 'd']);\nconsole.log([...s1].filter((x) => s2.has(x)).sort().join(','));`,
          solutionExplanation: 'Emulates server-side `SINTER` returning elements common to both sets.'
        },
        mcqs: [
          { q: 'Best Redis data structure to represent a user profile where `xp` increments frequently without resending `name`/`email`?', opts: ['List', '**Hash (`HSET` / `HINCRBY`)**', 'HyperLogLog', 'Bitmap'], ans: 1, exp: 'Partial field updates run atomically in O(1).' },
          { q: 'Time complexity of `SISMEMBER` (Set membership check) and `LPUSH` (List head push)?', opts: ['`O(N)`', '**`O(1)`**', '`O(log N)`', '`O(N^2)`'], ans: 1, exp: 'Sets use hash tables; Lists use quicklists with head/tail pointers.' },
          { q: 'Safe cursor command to iterate a Hash with 100,000 fields without freezing the Redis event loop?', opts: ['`HGETALL`', '**`HSCAN`**', '`KEYS *`', '`DUMP`'], ans: 1, exp: '`HSCAN` yields small pages across ticks so concurrent requests never stall.' },
          { q: 'Why does Redis `SADD` return `0` when adding `"sql"` the second time?', opts: ['Error occurred', 'Sets automatically ignore duplicates; return code indicates newly inserted member count', 'Memory full', 'Key expired'], ans: 1, exp: '`1` means newly added; `0` means already present.' },
          { q: 'Queue pop command that pushes popped jobs safely onto an in-flight backup list in one atomic op?', opts: ['`GETSET`', '**`LMOVE` (replacing deprecated `RPOPLPUSH`)**', '`DEL`', '`FLUSHDB`'], ans: 1, exp: '`LMOVE` reliably prevents dropped jobs if a worker crashes mid-processing.' }
        ]
      },
      {
        id: 'redis-bitmaps-geospatial',
        title: 'HyperLogLog, Bitmaps (`SETBIT`) & Geospatial Indexes',
        chapterTitle: 'Memory-Compact Probabilistic & Spatial Types',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['PFADD / PFCOUNT (~12 KB)', 'SETBIT Streak Bitmaps', 'GEOADD / GEOSEARCH'],
        shortSummary: 'Count millions of uniques in 12 KB (`HyperLogLog`), store 365-day user streaks in 46 bytes (`Bitmaps`), and query distances (`GEOSEARCH`).',
        whyImportant: 'Tracking daily active visitors or driver radius across millions of users via raw Sets wastes gigabytes of RAM.',
        realWorldUse: 'Recording daily login streaks per user bit (`SETBIT streak:u42 180 1`) or finding couriers within 3 km.',
        explanation: [
          '**HyperLogLog (`PFADD`/`PFCOUNT`)** estimates cardinality with `< 0.81%` standard error using at most **12 KB** per key — even for 1 billion distinct items!',
          '**Bitmaps** store binary flags at bit offsets inside compact Strings; **Geospatial (`GEOADD`/`GEOSEARCH`)** encodes coordinates cleanly onto 52-bit Sorted Set Geohashes.'
        ],
        howItWorks: 'HLL hashes items to count leading zeroes across 16,384 registers; `BITCOUNT` counts `1` bits in hardware-accelerated byte chunks.',
        syntax: 'PFADD dau:2026-05-09 "u42"\nSETBIT login:u42 128 1\nGEOSEARCH drivers FROMLONLAT -122.4 37.7 BYRADIUS 5 km',
        keyRules: [
          'Use `HyperLogLog` when exact ±1% tolerance is acceptable; NEVER use it if exact billing or legal membership lists (`SISMEMBER`) are required.',
          'Never call `SETBIT key 999999999 1` blindly — zero-padding sparse huge offsets allocates ~125 MB instantly!',
          'In Redis 6.2+, prefer **`GEOSEARCH`** over legacy `GEORADIUS`.'
        ],
        commonMistakes: [
          'Passing 64-bit UUID integers as Bitmap bit offsets and OOM-crashing Redis overnight.',
          'Expecting `HyperLogLog` to return the actual list of unique user IDs (probabilistic counts only!).'
        ],
        terminology: [
          { term: 'HyperLogLog', definition: '12 KB probabilistic counter estimating set cardinality with ~0.81% error.' },
          { term: 'Geohash ZSET', definition: 'Internal Redis representation packing latitude/longitude into 52-bit Sorted Set scores.' }
        ],
        code: `const activeBits = [1, 1, 0, 1, 1, 1]; // bitmask days 0..5
const activeDays = activeBits.reduce((sum, b) => sum + b, 0); // BITCOUNT
console.log('BITCOUNT:', activeDays);`,
        expectedOutput: `BITCOUNT: 5`,
        lineByLine: [
          { line: 'const activeBits = [1, 1, 0, 1, 1, 1];', explanation: 'Each bit marks whether the student practiced on that day index.' },
          { line: 'const activeDays = activeBits.reduce(...)', explanation: 'Mirrors `BITCOUNT` summing active days cleanly.' }
        ],
        exercise: {
          title: 'Find Longest Daily Streak From Bitmap',
          question: 'Given `[1, 1, 0, 1, 1, 1, 0]`, compute the longest consecutive run of `1` bits.',
          requirements: ['Scan array once in O(N)'],
          starterCode: `const bits = [1, 1, 0, 1, 1, 1, 0];`,
          hint: 'Reset current run to 0 on `0`, increment and track `Math.max` on `1`.',
          testCases: [{ input: '', expectedOutput: '3' }],
          solutionCode: `const bits = [1, 1, 0, 1, 1, 1, 0];\nlet cur = 0, best = 0;\nfor (const b of bits) { cur = b ? cur + 1 : 0; if (cur > best) best = cur; }\nconsole.log(best);`,
          solutionExplanation: 'Streak runs longest during the second window of 3 consecutive active days.'
        },
        mcqs: [
          { q: 'Maximum memory consumed by ONE Redis **HyperLogLog** counting 100,000,000 unique page viewers?', opts: ['~1.2 GB', '**12 KB**', '400 MB', '100 MB'], ans: 1, exp: 'Fixed 16,384 x 6-bit register buffer holds up to 2^64 elements with ~0.81% standard error.' },
          { q: 'OOM trap if you pass a raw 9-digit user ID `987654321` as the offset to `SETBIT key 987654321 1`?', opts: ['Invalid syntax', 'Redis allocates & zero-pads ~123 MB of RAM just to reach bit offset `987,654,321`!', 'Drops oldest bits', 'Converts to Hash'], ans: 1, exp: 'Only use compact contiguous offsets (day-of-year, sequential IDs) in Bitmaps.' },
          { q: 'Can you extract exact original user IDs back out of a Redis `HyperLogLog`?', opts: ['Yes via `PFMEMBERS`', 'No — HyperLogLog stores hashed registers only and CANNOT enumerate individual members', 'Yes in JSON', 'Only <100 items'], ans: 1, exp: 'Use a Redis Set when exact member enumeration is needed.' },
          { q: 'Which underlying data structure stores **Redis Geospatial** (`GEOADD`) indexes internally?', opts: ['R-Tree', '**Sorted Set (`ZSET`)** using 52-bit Geohash scores', 'Bitmap', 'Stream'], ans: 1, exp: 'Allows calling `ZREM`, `ZSCORE`, and `GEOSEARCH` on the same key.' },
          { q: 'Modern Redis command superseding deprecated `GEORADIUS` for box & circle searches?', opts: ['`GEOFIND`', '**`GEOSEARCH`**', '`GSCAN`', '`SPATIAL`'], ans: 1, exp: 'Supports both circular (`BYRADIUS`) and rectangular (`BYBOX`) queries cleanly.' }
        ]
      },
      {
        id: 'redis-token-bucket-rate-limit',
        title: 'Token Bucket & Sliding Window Rate Limiters',
        chapterTitle: 'Production Traffic Shaping',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['ZREMRANGEBYSCORE Window', 'Token Bucket Refill', 'Race-Free Lua Enforcement'],
        shortSummary: 'Implement Sliding Window Logs (`ZSET`) and burst-friendly Token Buckets atomically in Redis.',
        whyImportant: 'Naive fixed-minute `INCR` counters allow double burst traffic right across minute boundaries (`00:59` + `01:00`).',
        realWorldUse: 'Protecting login endpoints and code-execution runners against API bursts cleanly.',
        explanation: [
          'A **Fixed Window** resets at clock boundaries (`:00`), permitting 2x limit bursts across `59s` -> `01s`.',
          'A **Sliding Window Log** stores timestamps in a Sorted Set (`ZREMRANGEBYSCORE` + `ZCARD`), while a **Token Bucket** tracks remaining tokens + last refill timestamp in a Hash inside one Lua script for tiny constant memory.'
        ],
        howItWorks: 'Refilling tokens lazily on demand (`elapsed * rate`) avoids running background timers per user!',
        syntax: 'ZREMRANGEBYSCORE rl:u1 0 (now - windowMs)\nZCARD rl:u1',
        keyRules: [
          'Wrap multi-step rate-limit check + consume inside a single **Lua script** so concurrent requests cannot race.',
          'Always attach `EXPIRE` / `PEXPIRE` on every limiter key so idle users disappear cleanly.',
          'Prefer **Token Bucket** or **Sliding Counter** over raw `ZSET` timestamp logs if limits permit 10,000 req/min per key.'
        ],
        commonMistakes: [
          'Running `ZCARD` and `ZADD` as two separate un-pipelined network calls (two requests race simultaneously past the cap).',
          'Forgetting TTL cleanup on dormant rate-limit keys.'
        ],
        terminology: [
          { term: 'Boundary Burst Problem', definition: 'Fixed windows allowing 2x max requests split across 59s/01s boundary edges.' },
          { term: 'Lazy Refill', definition: 'Computing newly accrued tokens mathematically from elapsed milliseconds upon request arrival.' }
        ],
        code: `function allowTokenBucket(state, nowSec, capacity, ratePerSec) {
  const refill = (nowSec - state.lastSec) * ratePerSec;
  state.tokens = Math.min(capacity, state.tokens + refill);
  state.lastSec = nowSec;
  if (state.tokens < 1) return '429_LIMIT';
  state.tokens -= 1;
  return '200_LEFT:' + Math.floor(state.tokens);
}
const b = { tokens: 2, lastSec: 100 };
console.log(allowTokenBucket(b, 100, 3, 1), allowTokenBucket(b, 100, 3, 1), allowTokenBucket(b, 100, 3, 1));`,
        expectedOutput: `200_LEFT:1 200_LEFT:0 429_LIMIT`,
        lineByLine: [
          { line: 'const refill = (nowSec - state.lastSec) * ratePerSec;', explanation: 'Refills earned capacity strictly from elapsed seconds without cron jobs.' },
          { line: "if (state.tokens < 1) return '429_LIMIT';", explanation: 'Rejects calls once bucket capacity empties.' }
        ],
        exercise: {
          title: 'Prune Sliding Window Timestamps',
          question: 'Keep timestamps strictly `> now - 60` in `[10, 45, 80, 95]` at `now = 100` and log remaining count.',
          requirements: ['Emulate `ZREMRANGEBYSCORE` at `cutoff = 40`'],
          starterCode: `const hits = [10, 45, 80, 95];\nconst now = 100, windowSec = 60;`,
          hint: 'Filter `t > now - windowSec`.',
          testCases: [{ input: '', expectedOutput: '3' }],
          solutionCode: `const hits = [10, 45, 80, 95];\nconst now = 100, windowSec = 60;\nconsole.log(hits.filter((t) => t > now - windowSec).length);`,
          solutionExplanation: 'Only timestamp `10` falls outside the `[40, 100]` 60-second sliding window.'
        },
        mcqs: [
          { q: 'Edge-case flaw in simple fixed-window `INCR rl:u1:10:05` rate limiters?', opts: ['No TTL support', 'Users can burst **2x the limit** right across `10:05:59` and `10:06:01`', 'Uses float math', 'Breaks IPv6'], ans: 1, exp: 'Sliding windows and Token Buckets smooth edge spikes.' },
          { q: 'Why does a **Token Bucket** scale to millions of active keys with way less RAM than a `ZSET` Sliding Log (`ZADD` per request)?', opts: ['No timestamps needed', 'Token Bucket stores only **2 numbers (`tokens`, `lastRefill`)** per user regardless of RPS!', 'Deletes idle CPUs', 'Uses HLL'], ans: 1, exp: 'O(1) bytes per active user even at 10,000 req/s.' },
          { q: 'How can `ZCARD` + `ZADD` in two separate client calls silently leak extra requests?', opts: ['UTF-8 conversion', 'Two parallel workers both read `count = limit - 1` before either runs `ZADD`', 'ZSET hashes collide', 'DNS timeout'], ans: 1, exp: 'Combining check+write inside **one Lua script** makes it atomic.' },
          { q: 'How does Redis **Token Bucket** refill tokens without spawning millions of background `setInterval` timers?', opts: ['Uses Sentinel', '**Lazy refill**: computes `(now - lastTs) * rate` on the next incoming request', 'Only refills hourly', 'Requires Redis Streams'], ans: 1, exp: 'Zero background overhead for inactive users.' },
          { q: 'Why always pass `PEXPIRE` on every rate limiter key?', opts: ['Faster sorting', 'Auto-evicts cold user keys once their window/bucket hits full idle state', 'Enables Cluster tags', 'Prevents Lua crashes'], ans: 1, exp: 'Prevents forgotten visitor IPs from permanently bloating RAM.' }
        ]
      },
      {
        id: 'redis-transactions-watch-multi',
        title: 'Redis Transactions: `MULTI`/`EXEC` & `WATCH` Optimistic Locks',
        chapterTitle: 'Atomic Batches & Compare-And-Swap',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['MULTI / EXEC', 'WATCH CAS Retry', 'No SQL Rollback'],
        shortSummary: 'Batch commands with `MULTI`/`EXEC` and prevent race conditions using `WATCH` optimistic compare-and-swap.',
        whyImportant: 'Misunderstanding `MULTI`/`EXEC` leads developers to expect SQL-style rollback when an inner command errors at runtime.',
        realWorldUse: 'Atomically deducting wallet balance or claiming the final seat in a workshop cleanly.',
        explanation: [
          'Inside **`MULTI` ... `EXEC`**, Redis queues commands sequentially and executes them uninterrupted back-to-back without interleaving other clients.',
          '**CRITICAL DIFFERENCE FROM SQL**: If one command inside `EXEC` fails at runtime (e.g. `INCR` on a string), Redis **continues executing the remaining commands** — there is NO rollback!',
          '**`WATCH key`** turns transactions into **Compare-And-Swap (CAS)**: if another client touches `key` before `EXEC`, `EXEC` returns `nil` cleanly so you retry.'
        ],
        howItWorks: 'Redis marks dirty watched flags inside client structs whenever any write hits watched keys.',
        syntax: 'WATCH stock:item1\nGET stock:item1\nMULTI\n  DECR stock:item1\nEXEC',
        keyRules: [
          'Remember: you CANNOT read intermediate `GET` results inside `MULTI` to branch logic in the same batch — use **`WATCH`** before `MULTI` or use a **Lua script**.',
          'Always retry cleanly when `WATCH` causes `EXEC` to abort (`null`).',
          'For complex conditional logic, **Lua scripts** replace `WATCH` loops with 0 retry round-trips.'
        ],
        commonMistakes: [
          'Assuming `MULTI`/`EXEC` rolls back earlier mutations if command #3 fails (`WRONGTYPE`).',
          'Trying `if (val > 0)` in JS between `MULTI` and `EXEC` — Redis replies `"QUEUED"`, NOT the actual value yet!'
        ],
        terminology: [
          { term: 'QUEUED', definition: 'Deferred acknowledgment returned for each command buffered between `MULTI` and `EXEC`.' },
          { term: 'WATCH CAS', definition: 'Optimistic lock aborting `EXEC` (`nil`) if a watched key mutated after `WATCH`.' }
        ],
        code: `let stock = 1, versionChangedByOther = false;
function tryReserve(watchedOk) {
  if (!watchedOk) return 'EXEC_NIL_ABORT_RETRY';
  stock -= 1;
  return 'EXEC_OK_STOCK_' + stock;
}
console.log(tryReserve(!versionChangedByOther), tryReserve(false));`,
        expectedOutput: `EXEC_OK_STOCK_0 EXEC_NIL_ABORT_RETRY`,
        lineByLine: [
          { line: "if (!watchedOk) return 'EXEC_NIL_ABORT_RETRY';", explanation: 'Simulates `WATCH` aborting `EXEC` (`null`) when another writer intervened.' },
          { line: 'stock -= 1;', explanation: 'Runs uninterrupted once no concurrent modification touched the watched key.' }
        ],
        exercise: {
          title: 'Show Non-Rollback Behavior in `MULTI/EXEC`',
          question: 'Simulate executing 3 queued ops `[ok, runtimeErr, ok]` and log total state changes applied.',
          requirements: ['Do NOT roll back previous `ok` commands when #2 fails'],
          starterCode: `const ops = ['INCR_COUNT', 'WRONGTYPE_ERR', 'SET_DONE'];`,
          hint: 'Count items NOT equal to `"WRONGTYPE_ERR"`.',
          testCases: [{ input: '', expectedOutput: '2' }],
          solutionCode: `const ops = ['INCR_COUNT', 'WRONGTYPE_ERR', 'SET_DONE'];\nconsole.log(ops.filter((o) => o !== 'WRONGTYPE_ERR').length);`,
          solutionExplanation: 'Redis `EXEC` executes every remaining command even after a runtime `WRONGTYPE` error.'
        },
        mcqs: [
          { q: 'True behavior if command #2 out of 3 inside `MULTI` ... `EXEC` hits a runtime `WRONGTYPE` error?', opts: ['Redis rolls back #1 cleanly', 'Commands #1 and #3 STILL execute and persist — Redis has **NO SQL rollback** inside `EXEC`!', 'Server shuts down', 'Aborts #3 automatically'], ans: 1, exp: 'Only queued syntax errors (before `EXEC`) abort the whole transaction.' },
          { q: 'Purpose of calling `WATCH balance:42` before reading `balance:42` and starting `MULTI`?', opts: ['Locks whole DB', 'Aborts `EXEC` (`nil`) if any other client modifies `balance:42` before `EXEC`', 'Speeds up CPU', 'Persists to disk'], ans: 1, exp: 'Implements optimistic Check-And-Set without blocking readers.' },
          { q: 'Can client code inspect the value of `GET foo` queued *inside* `MULTI` before deciding to queue `SET bar`?', opts: ['Yes', 'No — commands inside `MULTI` only return `"QUEUED"` until `EXEC` runs all at once!', 'Only with `PEXPIRE`', 'Only on replicas'], ans: 1, exp: 'Use `WATCH` before `MULTI` or run a **Lua script** for conditional server branching.' },
          { q: 'Why prefer a single **Lua script** over `WATCH` + `MULTI` loops on ultra-hot keys (10k writes/sec)?', opts: ['Lua skips RAM', '`WATCH` aborts repeatedly under high contention; Lua runs atomically in **1 round-trip with 0 retries**', 'Lua supports SQL', 'WATCH stops TTL'], ans: 1, exp: 'Zero CAS livelock retries on hot counters.' },
          { q: 'Command that discards currently buffered commands after `MULTI` without running them (and un-watches keys)?', opts: ['`ROLLBACK`', '**`DISCARD`**', '`ABORT`', '`RESET`'], ans: 1, exp: '`DISCARD` clears the transaction buffer cleanly.' }
        ]
      },
      {
        id: 'redis-pipelining-rtt',
        title: 'Redis Pipelining vs RTT Latency',
        chapterTitle: 'Network Throughput Engineering',
        difficulty: 'Intermediate',
        estimatedMinutes: 13,
        subtopics: ['Pipeline Batching', 'TCP RTT Math', 'Pipeline vs MULTI'],
        shortSummary: 'Eliminate network round-trip bottlenecks (`RTT`) by pipelining independent commands over a single socket.',
        whyImportant: 'Even if Redis handles a command in `10 microseconds`, `0.5 ms` LAN RTT caps serial awaits at 2,000 ops/sec — pipelining hits 200,000+.',
        realWorldUse: 'Hydrating 500 user score entries or batch-inserting feature values in one network round-trip.',
        explanation: [
          '**Pipelining** sends N commands consecutively down the TCP stream without waiting for reply #1 before sending #2, then reads all N responses in one batch.',
          'Unlike `MULTI`/`EXEC`, pipelined commands **CAN interleave** with other clients on the server (faster, no transaction barrier) — use `MULTI` ONLY when atomicity is required.'
        ],
        howItWorks: 'Socket write buffers flush multiple RESP frames together, saving user-space syscalls and eliminating `N * RTT` stalls.',
        syntax: 'const pipe = redis.multi(); // or .pipeline() in ioredis\nfor (const id of ids) pipe.get(`u:${id}`);\nawait pipe.exec();',
        keyRules: [
          'Keep single pipeline batches reasonably bounded (~500–2,000 commands) so server reply buffers do not bloat RAM.',
          'Never skip error inspection on individual tuple slots inside pipeline results (`[err, val]`).',
          'Use **`pipeline()`** (not `MULTI`) when commands are independent reads/writes so Redis stays nimble.'
        ],
        commonMistakes: [
          'Writing `for (const k of keys) await redis.get(k);` in an `async` loop instead of `MGET` or `pipeline()`.',
          'Pushing 500,000 huge strings in ONE pipeline burst and blowing `client-output-buffer-limit`.'
        ],
        terminology: [
          { term: 'RTT (Round-Trip Time)', definition: 'Network travel time for 1 packet client -> server -> client.' },
          { term: 'Pipelining', definition: 'Streaming multiple RESP commands without stalling between responses.' }
        ],
        code: `const commands = 100, rttMs = 0.8;
const serialMs = commands * rttMs;
const pipelinedMs = rttMs; // 1 network batch RTT
console.log('serial:', serialMs.toFixed(1) + 'ms', 'pipe:', pipelinedMs.toFixed(1) + 'ms');`,
        expectedOutput: `serial: 80.0ms pipe: 0.8ms`,
        lineByLine: [
          { line: 'const serialMs = commands * rttMs;', explanation: '100 sequential `await` calls pay the full TCP RTT 100 times.' },
          { line: 'const pipelinedMs = rttMs;', explanation: 'Pipelining collapses all 100 requests into roughly 1 RTT!' }
        ],
        exercise: {
          title: 'Prefer `MGET` / Pipeline Batching',
          question: 'Calculate total network RTT time saved when batching `40` `GET` ops at `2 ms` RTT into `1` batch.',
          requirements: ['Compute `(40 * 2) - 2` saved milliseconds'],
          starterCode: `const ops = 40, rttMs = 2;`,
          hint: 'Serial time minus single batch RTT.',
          testCases: [{ input: '', expectedOutput: '78' }],
          solutionCode: `const ops = 40, rttMs = 2;\nconsole.log(ops * rttMs - rttMs);`,
          solutionExplanation: 'Saves 78 milliseconds per request path just by removing serial round-trips.'
        },
        mcqs: [
          { q: 'Why can 1,000 sequential `await redis.get(k)` calls take ~500 ms even though Redis handles each in ~0.01 ms?', opts: ['Slow RAM', 'Each serial `await` pays a full network **TCP RTT** (~0.5 ms)', 'JS parser pauses', 'RDB locks keys'], ans: 1, exp: 'Network latency dominates fast in-memory engines unless batched.' },
          { q: 'Crucial difference between Redis **Pipelining** vs **`MULTI`/`EXEC`**?', opts: ['Pipelining runs offline', '`MULTI`/`EXEC` blocks interleaving atomically; plain pipelining allows other clients to run between batched items', 'Pipelining uses UDP', 'Identical'], ans: 1, exp: 'Plain pipelines avoid server transaction queuing overhead when atomicity is unneeded.' },
          { q: 'Even faster command than pipelining 20 separate `GET` calls when keys live on the SAME slot/node?', opts: ['`KEYS *`', '**`MGET k1 k2 ... k20`** (single RESP command)', '`SCAN`', '`HGETALL`'], ans: 1, exp: 'One command header + compact array response.' },
          { q: 'Memory hazard of sending 1,000,000 commands inside a single pipeline call?', opts: ['No hazard', 'Redis buffers **every reply in RAM** until the full batch transmits, risking `client-output-buffer-limit` drops', 'Auto-deletes keys', 'Disables TLS'], ans: 1, exp: 'Chunk huge backfills into batches of ~500–2,000 items.' },
          { q: 'Why inspect each `[err, val]` tuple returned by `ioredis` pipeline `.exec()`?', opts: ['Syntax rule', 'One failed command returns its own error slot WITHOUT rejecting the outer `exec()` Promise!', 'To speed up GC', 'Re-orders array'], ans: 1, exp: 'Partial pipeline failures only surface inside element-level error slots.' }
        ]
      },
      {
        id: 'redis-redisearch-json-stack',
        title: 'Redis Stack: RedisJSON & RediSearch Secondary Indexes',
        chapterTitle: 'Full-Text Search, JSON Paths & Vector Search',
        difficulty: 'Advanced',
        estimatedMinutes: 16,
        subtopics: ['JSON.SET / Path Updates', 'FT.CREATE / FT.SEARCH', 'Vector Similarity (HNSW)'],
        shortSummary: 'Index JSON documents by fields, run full-text/fuzzy queries, and query AI vector embeddings directly in Redis.',
        whyImportant: 'Native Redis keys look up ONLY by exact key ID; filtering by city/price or vector cosine similarity historically forced a second DB.',
        realWorldUse: 'Autocomplete catalog search (`FT.SEARCH idx:courses "@tags:{sql} @mins:[5 20]"`) in sub-millisecond RAM.',
        explanation: [
          '**RedisJSON (`JSON.SET`/`JSON.GET`)** stores parsed binary JSON trees in RAM, letting you update `$.profile.xp` without sending the whole document.',
          '**RediSearch (`FT.CREATE`)** maintains inverted full-text, numeric range, tag, and **Vector (HNSW/FLAT)** indexes over Hashes & JSON documents automatically.'
        ],
        howItWorks: 'Background index hooks synchronously/near-real-time index `FT.CREATE` fields matching key prefixes (`ON JSON PREFIX 1 course:`).',
        syntax: 'FT.CREATE idx:courses ON JSON PREFIX 1 course: SCHEMA $.title AS title TEXT $.mins AS mins NUMERIC',
        keyRules: [
          'Use **`TAG`** fields (`{sql}`) for exact categorical tokens (`-` hyphen safe) and **`TEXT`** for stemmed natural prose.',
          'Always specify strict **`PREFIX`** filters on `FT.CREATE` so unrelated keys are not scanned.',
          'Check **`FT.INFO`** memory usage — inverted + HNSW vector indexes consume significantly more RAM than raw strings.'
        ],
        commonMistakes: [
          'Indexing dash-containing IDs like `"next-js"` as `TEXT` instead of `TAG` (tokenizers split on `-`!).',
          'Using `KEYS *title*` full keyspace scans instead of `FT.SEARCH` secondary indexes.'
        ],
        terminology: [
          { term: 'JSONPath Update', definition: 'Modifying a deeply nested JSON field (`JSON.NUMINCRBY`) without full document rewrites.' },
          { term: 'TAG vs TEXT', definition: 'Exact discrete token index (`TAG`) vs language-stemmed full-text inverted index (`TEXT`).' }
        ],
        code: `const docs = [
  { key: 'course:sql', tags: ['data', 'sql'], mins: 14 },
  { key: 'course:css', tags: ['web'], mins: 25 }
];
const hits = docs.filter((d) => d.tags.includes('sql') && d.mins <= 20);
console.log(hits.map((h) => h.key).join(','));`,
        expectedOutput: `course:sql`,
        lineByLine: [
          { line: "docs.filter((d) => d.tags.includes('sql') && d.mins <= 20)", explanation: 'Mirrors RediSearch `@tags:{sql} @mins:[0 20]` hybrid tag+numeric filter.' },
          { line: 'console.log(...)', explanation: 'Returns matching primary key immediately.' }
        ],
        exercise: {
          title: 'Pick Index Type for Hyphenated IDs',
          question: 'Log `"TAG"` for exact string `"next-js"` and `"TEXT"` for prose `"learn window functions"`.',
          requirements: ['Inspect string contents cleanly'],
          starterCode: `function pickFieldType(sample) {\n  // return TAG or TEXT\n}\nconsole.log(pickFieldType('next-js'), pickFieldType('learn window functions'));`,
          hint: 'Strings without spaces map cleanly to `"TAG"`.',
          testCases: [{ input: '', expectedOutput: 'TAG TEXT' }],
          solutionCode: `function pickFieldType(sample) {\n  return sample.includes(' ') ? 'TEXT' : 'TAG';\n}\nconsole.log(pickFieldType('next-js'), pickFieldType('learn window functions'));`,
          solutionExplanation: 'TAG fields preserve punctuation tokens like `next-js` or email IDs intact.'
        },
        mcqs: [
          { q: 'Why prefer RediSearch **`TAG`** fields (`@slug:{next-js}`) over **`TEXT`** fields for exact slugs, emails, or enums?', opts: ['Smaller font', '`TEXT` tokenizes/splits on punctuation & stems words; **`TAG`** matches exact discrete values cleanly', 'No RAM cost', 'Supports floats'], ans: 1, exp: 'Prevents `next-js` from breaking into separate `next` and `js` tokens.' },
          { q: 'Core advantage of **RedisJSON** `JSON.NUMINCRBY doc:1 $.likes 1` over storing JSON strings via `SET`?', opts: ['No JSON parsing needed on increment — updates a single nested path in-place on server', 'Replaces TLS', 'Disk only', 'Free cluster'], ans: 0, exp: 'Saves network bandwidth and eliminates read-modify-write races.' },
          { q: 'Approximate Nearest Neighbor vector index algorithm built into RediSearch for AI semantic search?', opts: ['BubbleSort', '**HNSW** (Hierarchical Navigable Small World) alongside exact `FLAT`', 'B-Minus', 'XOR'], ans: 1, exp: 'Delivers fast vector KNN queries alongside scalar pre-filtering (`@tag:{sql}`).' },
          { q: 'Why set explicit `PREFIX 1 user:` inside `FT.CREATE`?', opts: ['Prettifies keys', 'Restricts indexing strictly to matching namespaces instead of parsing unrelated caches', 'Bypasses ACL', 'Mandatory TLS'], ans: 1, exp: 'Avoids pointless index overhead across unrelated keys.' },
          { q: 'Redis Stack command to inspect index doc counts, errors, and memory consumed by an active search index?', opts: ['`FT.INFO idx`', '`SHOW INDEX`', '`DESCRIBE`', '`KEYS *`'], ans: 0, exp: '`FT.INFO` surfaces inverted-index size and indexing status.' }
        ]
      },
      {
        id: 'redis-bullmq-delayed-jobs',
        title: 'Delayed Job Queues & Distributed Locks (BullMQ Pattern)',
        chapterTitle: 'Background Job Engines on Redis',
        difficulty: 'Advanced',
        estimatedMinutes: 16,
        subtopics: ['ZSET Scheduled Timestamps', 'Visibility Timeout', 'Retries & Dead-Letter'],
        shortSummary: 'Understand how Node job queues (`BullMQ`) schedule delayed jobs, prevent double execution, and handle dead-letter queues via Redis.',
        whyImportant: 'Simple `LPUSH`/`RPOP` loses jobs silently if a worker crashes and cannot schedule `send email in 24h`.',
        realWorldUse: 'Compiling user submissions asynchronously or sending delayed review-due reminders reliably.',
        explanation: [
          'Production Redis job engines (**BullMQ** / **Sidekiq**) combine **Sorted Sets (`ZSET`)** scored by `executeAtMs` for delayed jobs, **Lists** (`LMOVE`) for active/wait queues, and **Hashes** for job payloads + attempt counters.',
          'Each job lock holds a lease TTL (`stalledInterval`) so crashed workers release locks automatically for retry before moving permanently broken jobs to a **Dead-Letter / Failed** set.'
        ],
        howItWorks: 'Lua scripts atomically move due scores (`<= now`) from `delayed` ZSET into `wait` List and manage lease renewal.',
        syntax: '// Due delayed jobs:\nZRANGEBYSCORE jobs:delayed 0 <nowMs> LIMIT 0 50',
        keyRules: [
          'Never delete job data before worker processing completes — move `wait -> active -> completed/failed`.',
          'Configure bounded **exponential backoff** + `attempts: 5` so poison jobs stop retrying infinitely.',
          'Prefer **BullMQ** or **Redis Streams Consumer Groups** instead of naive `LPOP` fire-and-forget loops.'
        ],
        commonMistakes: [
          'Using `RPOP` alone without an `active` tracking list — an OOM worker crash vanishes the job forever.',
          'Storing 20 MB binary files inside Redis job payloads instead of storing an S3/GCS URL pointer.'
        ],
        terminology: [
          { term: 'Stalled Job', definition: 'Active job whose worker died before completing or renewing its lock lease.' },
          { term: 'Exponential Backoff', definition: 'Doubling retry delays (`2s -> 4s -> 8s`) so flaky external APIs recover cleanly.' }
        ],
        code: `const delayed = [{ id: 'j1', runAt: 1000 }, { id: 'j2', runAt: 1500 }, { id: 'j3', runAt: 2400 }];
const now = 1600;
const due = delayed.filter((j) => j.runAt <= now).map((j) => j.id);
console.log('PROMOTE_TO_WAIT:', due.join(','));`,
        expectedOutput: `PROMOTE_TO_WAIT: j1,j2`,
        lineByLine: [
          { line: 'delayed.filter((j) => j.runAt <= now)', explanation: 'Mirrors `ZRANGEBYSCORE delayed 0 now` promoting due timestamps atomically.' },
          { line: "console.log('PROMOTE_TO_WAIT:', ...)", explanation: 'Moves `j1` and `j2` while leaving future `j3` queued.' }
        ],
        exercise: {
          title: 'Compute Exponential Retry Delay',
          question: 'Given `baseMs = 1000` and `attempt = 3` (0-indexed retries `0 -> 1000, 1 -> 2000, 2 -> 4000, 3 -> 8000`), log delay ms.',
          requirements: ['Use `baseMs * 2 ** attempt`'],
          starterCode: `const baseMs = 1000, attempt = 3;`,
          hint: 'Power of 2 backoff multiplier.',
          testCases: [{ input: '', expectedOutput: '8000' }],
          solutionCode: `const baseMs = 1000, attempt = 3;\nconsole.log(baseMs * Math.pow(2, attempt));`,
          solutionExplanation: 'Prevents thundering-herd retries when downstream services wobble.'
        },
        mcqs: [
          { q: 'Which Redis data structure makes delayed job scheduling (`run in 15 mins`) `O(log N)` cleanly without scanning?', opts: ['HyperLogLog', '**Sorted Set (`ZSET`)** scored by target UNIX millisecond timestamp', 'Bitmap', 'Pub/Sub'], ans: 1, exp: '`ZRANGEBYSCORE delayed 0 now` fetches strictly due jobs fast.' },
          { q: 'Fatal reliability flaw of popping background tasks with bare `LPOP queue`?', opts: ['Too slow', 'If the Node/Python process crashes 1 ms after `LPOP`, the job is gone forever!', 'Breaks UTF-8', 'Locks CPU'], ans: 1, exp: 'Jobs must remain tracked in `active` until explicit worker ACK.' },
          { q: 'How does BullMQ detect a worker process that silently died (`SIGKILL`) mid-job?', opts: ['Ping HTML', 'Workers periodically renew a job lock TTL; missing renewals mark the job **stalled** for safe re-queue', 'Reboots Linux', 'Checks Git'], ans: 1, exp: 'Recovers gracefully from unexpected pod evictions.' },
          { q: 'What happens to a poison job whose payload always crashes after exhausting all `attempts: 5` retries?', opts: ['Loops forever', 'Transitions into **`failed` / Dead-Letter** inspection set so healthy jobs keep flowing', 'Crashes Redis', 'Deletes DB'], ans: 1, exp: 'Preserves payload + stacktrace for engineer debugging.' },
          { q: 'Why keep Redis job payloads compact (< 10 KB metadata + URL pointers) instead of embedding 10 MB PDFs?', opts: ['Strings ban binary', 'Large payloads blow Redis RAM budget and saturate single-threaded I/O', 'Breaks Lua', 'Stops Pub/Sub'], ans: 1, exp: 'Store blobs in object storage and pass lightweight references in Redis.' }
        ]
      },
      {
        id: 'redis-session-store-jwt',
        title: 'Session Stores vs Stateless JWT Revocation in Redis',
        chapterTitle: 'Auth Sessions & Instant Logout',
        difficulty: 'Intermediate',
        estimatedMinutes: 14,
        subtopics: ['Session Hash + TTL', 'Sliding Session Expiry', 'JWT Blocklist / Allowlist'],
        shortSummary: 'Store sliding web sessions cleanly in Redis and revoke compromised JWTs immediately with sub-millisecond lookups.',
        whyImportant: 'Pure stateless JWTs cannot be logged out remotely until expiry without a shared fast revocation state in Redis.',
        realWorldUse: '"Log out of all devices" button clearing session hashes or revoking an auth `jti` immediately.',
        explanation: [
          'Cookie-backed **Redis Sessions** (`sess:<opaqueToken>`) grant instant server revocation, tiny 32-byte cookies, and sliding TTL extension (`EXPIRE` on activity).',
          'For **JWT architectures**, keep access tokens short-lived (`5–15 min`) and store either active `refresh:<uid>:<deviceId>` tokens OR revoked `jti:<id>` blocklist keys with TTL matching remaining token lifetime!'
        ],
        howItWorks: 'Revocation keys set `EX <remainingSeconds>` automatically so the Redis blocklist stays small and self-cleaning.',
        syntax: 'SET revoke:jti:9a8b 1 EX 900  # remaining JWT lifetime\nEXPIRE sess:tok123 86400',
        keyRules: [
          'ALWAYS hash/generate cryptographically random opaque session IDs (`>= 128 bits` entropy) — never sequential integer keys.',
          'Set revocation TTL equal to **remaining token lifetime** (`exp - now`) so old entries vanish automatically.',
          'Track per-user `SADD user_sessions:<uid> <sessId>` so "Sign Out All Devices" removes every active session cleanly.'
        ],
        commonMistakes: [
          'Adding logged-out JWT `jti` entries WITHOUT `EX` expiration — leaking RAM permanently year after year.',
          'Using Redis Pub/Sub only to broadcast logout events while disconnected gateway nodes miss them.'
        ],
        terminology: [
          { term: 'jti Claim', definition: 'Unique JWT Token ID keyed inside Redis blocklists/allowlists for targeted revocation.' },
          { term: 'Sliding Expiration', definition: 'Resetting session key TTL (`EXPIRE`) on user requests to keep active users signed in.' }
        ],
        code: `const revoked = new Map([['jti-bad', { ttl: 420 }]]);
function verifyJwt(jti, expOk) {
  if (!expOk) return 'EXPIRED';
  if (revoked.has(jti)) return 'REVOKED_IN_REDIS';
  return 'AUTHORIZED';
}
console.log(verifyJwt('jti-good', true), verifyJwt('jti-bad', true));`,
        expectedOutput: `AUTHORIZED REVOKED_IN_REDIS`,
        lineByLine: [
          { line: 'if (revoked.has(jti))', explanation: 'Checks fast O(1) Redis `EXISTS revoke:jti:<id>`.' },
          { line: 'return ...', explanation: 'Blocks stolen JWTs immediately even before `exp` passes.' }
        ],
        exercise: {
          title: 'Set Exact Self-Cleaning Revocation TTL',
          question: 'Given JWT `exp = 1700001000` and `now = 1700000400`, compute exact `EX` seconds to store on the revocation key.',
          requirements: ['Compute remaining seconds > 0'],
          starterCode: `const exp = 1700001000, now = 1700000400;`,
          hint: 'Subtract `now` from `exp`.',
          testCases: [{ input: '', expectedOutput: '600' }],
          solutionCode: `const exp = 1700001000, now = 1700000400;\nconsole.log(Math.max(1, exp - now));`,
          solutionExplanation: 'Once `exp` passes, the signature itself expires cleanly so Redis can auto-drop the `600s` revocation key.'
        },
        mcqs: [
          { q: 'Core weakness solved by pairing short-lived JWTs with a Redis revocation store?', opts: ['JWTs lack JSON', 'Pure stateless JWTs CANNOT be invalidated immediately on password change or device theft until `exp` passes', 'Redis signs RSA', 'Stops HTTPS'], ans: 1, exp: 'Redis `O(1)` lookup combines stateless speed on read with instant kill capability.' },
          { q: 'Exact TTL to set on a `revoked:jti:<id>` key in Redis?', opts: ['`10 years`', '**Remaining lifetime (`exp - now`)** of that JWT so Redis auto-purges it once naturally expired', '`0 seconds`', 'No TTL'], ans: 1, exp: 'Bounds blocklist memory strictly to active token windows.' },
          { q: 'Best pattern to implement "Log out of ALL devices" cleanly for opaque Redis sessions?', opts: ['`FLUSHDB`', 'Maintain a per-user Set `user:sess:<uid>` of session IDs and delete all listed session keys cleanly', '`KEYS *`', 'Change DNS'], ans: 1, exp: 'Avoids global keyspace scans completely.' },
          { q: 'Entropy requirement for Redis opaque session IDs (`sess:<id>`)?', opts: ['Sequential integers `1, 2, 3`', 'Cryptographically random tokens (`>= 128 bits` CSPRNG) preventing brute-force guessing', 'User email', 'Timestamp'], ans: 1, exp: 'Sequential session IDs enable trivial account hijacking.' },
          { q: 'Command enabling **sliding sessions** (`30 mins` since *last* click rather than since login)?', opts: ['`HSET`', '**`EXPIRE sess:<id> 1800`** (`GETEX` in Redis 6.2+ combines fetch + refresh in 1 call!)', '`PERSIST`', '`RENAME`'], ans: 1, exp: '`GETEX key EX 1800` refreshes TTL atomically on read.' }
        ]
      },
      {
        id: 'redis-latency-slowlog-mem',
        title: 'Diagnosing Latency: `SLOWLOG`, `MEMORY USAGE` & Bigkeys',
        chapterTitle: 'Observability & Performance Tuning',
        difficulty: 'Advanced',
        estimatedMinutes: 15,
        subtopics: ['SLOWLOG GET', '--bigkeys & MEMORY USAGE', 'Avoiding O(N) Stalls'],
        shortSummary: 'Catch single-threaded Redis latency spikes using `SLOWLOG`, `LATENCY DOCTOR`, and `--bigkeys` safely.',
        whyImportant: 'One forgotten `KEYS *` or 50 MB Hash read freezes every single tenant on a Redis primary.',
        realWorldUse: 'Pinpointing why p99 API latency jumped from 1 ms to 180 ms during peak checkout.',
        explanation: [
          '`SLOWLOG GET 20` lists commands exceeding `slowlog-log-slower-than` microseconds (default **10,000 us = 10 ms** of *CPU execution time*, excluding network wait!).',
          '`redis-cli --bigkeys` uses non-blocking **`SCAN`** + type length checks to spotlight bloated Hash/List/ZSET keys, while `MEMORY USAGE key SAMPLES 5` reports actual RAM bytes.'
        ],
        howItWorks: 'Because Redis measures *execution time inside the core event loop*, even a 15 ms `SLOWLOG` entry signifies heavy blocking across ALL concurrent clients!',
        syntax: 'SLOWLOG GET 10\nMEMORY USAGE cache:catalog\nredis-cli --bigkeys',
        keyRules: [
          'Remember `SLOWLOG` times **command CPU execution ONLY**, not client network RTT — `> 10 ms` is huge in Redis!',
          'Delete massive keys (>10k fields) with **`UNLINK key`** (async background free) instead of synchronous **`DEL key`**.',
          'Configure `maxmemory` AND `maxmemory-policy` explicitly (`allkeys-lru` vs `noeviction`) matching cache vs queue roles!'
        ],
        commonMistakes: [
          'Running synchronous `DEL huge_set_1M` and locking the primary for 400 ms freeing pointers.',
          'Running cache + durable BullMQ queues inside the **same** Redis instance with `allkeys-lru` (evicting live jobs!).'
        ],
        terminology: [
          { term: 'UNLINK', definition: 'Non-blocking key removal that unlinks the key immediately and frees memory asynchronously.' },
          { term: 'noeviction vs allkeys-lru', definition: 'Return OOM errors to protect durable queues (`noeviction`) vs evict stale keys for pure caches (`allkeys-lru`).' }
        ],
        code: `const slowlog = [
  { cmd: 'GET', us: 120 },
  { cmd: 'KEYS *', us: 94000 },
  { cmd: 'SMEMBERS giant', us: 32000 }
];
const spikes = slowlog.filter((e) => e.us >= 10000).map((e) => e.cmd);
console.log('SPIKES:', spikes.join(' | '));`,
        expectedOutput: `SPIKES: KEYS * | SMEMBERS giant`,
        lineByLine: [
          { line: 'slowlog.filter((e) => e.us >= 10000)', explanation: 'Filters commands exceeding Redis’s 10 ms slowlog execution threshold.' },
          { line: "console.log('SPIKES:', ...)", explanation: 'Flags O(N) event-loop blockers immediately.' }
        ],
        exercise: {
          title: 'Choose Safe `DEL` vs `UNLINK`',
          question: 'Return `"UNLINK"` if `elements > 1000`, else `"DEL"`.',
          requirements: ['Protect event loop on large collections'],
          starterCode: `function deleteCmd(elements) {\n  // return DEL or UNLINK\n}\nconsole.log(deleteCmd(50), deleteCmd(250000));`,
          hint: 'Simple threshold check on `elements`.',
          testCases: [{ input: '', expectedOutput: 'DEL UNLINK' }],
          solutionCode: `function deleteCmd(elements) {\n  return elements > 1000 ? 'UNLINK' : 'DEL';\n}\nconsole.log(deleteCmd(50), deleteCmd(250000));`,
          solutionExplanation: '`UNLINK` prevents multi-hundred-millisecond freezes when dropping giant sets or lists.'
        },
        mcqs: [
          { q: 'Why is even a `20 ms` entry in Redis `SLOWLOG` serious whereas `20 ms` in PostgreSQL looks normal?', opts: ['Redis clocks run fast', '`SLOWLOG` excludes network latency and tracks pure **single-threaded event-loop execution time**, blocking every other client for 20 ms!', 'Postgres ignores SELECT', 'Redis drops data'], ans: 1, exp: '100% of concurrent Redis queries queue behind any slow main-thread command.' },
          { q: 'Asynchronous non-blocking command to remove a 2-million-element Hash without freezing Redis?', opts: ['`DEL key`', '**`UNLINK key`**', '`FLUSHALL`', '`EXPIRE 1`'], ans: 1, exp: '`UNLINK` unhooks the name synchronously and reclaims RAM in a background lazy-free thread.' },
          { q: 'Disaster if durable job queues (BullMQ) and a raw page cache share ONE Redis server set to `allkeys-lru`?', opts: ['Faster sorting', 'Under memory pressure, Redis starts **evicting queued jobs & locks** silently!', 'Stops Lua', 'Breaks TCP'], ans: 1, exp: 'Always run **`noeviction`** for queues/sessions and separate **`allkeys-lru`**/**`volatile-lru`** instances for disposable caches.' },
          { q: 'Safe production flag to locate oversized keys across millions of entries WITHOUT blocking Redis?', opts: ['`KEYS *`', '**`redis-cli --bigkeys`** (uses cursor `SCAN`)', '`DEBUG SEGFAULT`', '`MONITOR`'], ans: 1, exp: '`SCAN`-based sampling keeps latency flat.' },
          { q: 'Why avoid leaving `MONITOR` running on a busy production Redis instance?', opts: ['Stops backups', 'Streams every live command globally, cutting primary Redis throughput in half (~50%+ CPU spike)', 'Disables ACL', 'Clears TTL'], ans: 1, exp: 'Use targeted `SLOWLOG` or metrics instead of global `MONITOR`.' }
        ]
      },
      {
        id: 'redis-connection-pools-resp3',
        title: 'RESP3 Protocol, Connection Reuse & Serverless HTTP Drivers',
        chapterTitle: 'Client Connectivity & Protocols',
        difficulty: 'Intermediate',
        estimatedMinutes: 14,
        subtopics: ['TCP vs Multiplexing', 'RESP2 vs RESP3 Maps', 'Serverless REST (Upstash) vs Pools'],
        shortSummary: 'Avoid exhausting Redis `maxclients` using persistent multiplexed TCP connections or HTTP REST proxies in serverless functions.',
        whyImportant: 'Opening a fresh TLS Redis socket on every Edge/Lambda invocation quickly hits `ERR max number of clients reached`.',
        realWorldUse: 'Reusing a singleton `ioredis` socket in Express containers vs HTTPS REST commands on Edge workers.',
        explanation: [
          'Traditional Node/Go servers keep **one multiplexed persistent TCP connection** (`ioredis`/`go-redis`) cleanly reused across thousands of concurrent async handlers — do NOT connect/quit per HTTP request!',
          'Redis 6+ introduced **RESP3**, adding native **Maps**, **Sets**, **Booleans**, and **Out-of-Band Push Frames** (`CLIENT TRACKING`) replacing overloaded RESP2 flat arrays.'
        ],
        howItWorks: 'RESP encodes compact length-prefixed frames (`$3\\r\\nbar\\r\\n`, `%2\\r\\n...` maps in RESP3) over persistent TCP sockets.',
        syntax: '// Singleton outside request handler:\nexport const redis = new Redis(process.env.REDIS_URL);',
        keyRules: [
          'Instantiate Redis clients **outside** request handlers (`module singleton`) cleanly.',
          'In pure Edge/Serverless runtimes lacking persistent sockets, use **HTTP/REST Redis** (e.g. Upstash) or connection proxies.',
          'Always configure explicit `connectTimeout` + `maxRetriesPerRequest` so broken Redis fails fast instead of hanging HTTP handlers!'
        ],
        commonMistakes: [
          'Calling `const client = new Redis(); await client.get(...); await client.quit();` inside every Express route!',
          'Leaving infinite default retries in a route expecting fast cache fallback on Redis outage.'
        ],
        terminology: [
          { term: 'RESP3', definition: 'Redis Serialization Protocol v3 adding native Maps, Sets, Booleans, and server push.' },
          { term: 'Client Singleton', definition: 'Single long-lived multiplexed socket shared across requests inside a long-running worker.' }
        ],
        code: `let openSockets = 0;
function getSingletonClient(cache) {
  if (!cache.conn) { openSockets += 1; cache.conn = { id: openSockets }; }
  return cache.conn.id;
}
const pool = {};
console.log(getSingletonClient(pool), getSingletonClient(pool), 'sockets:', openSockets);`,
        expectedOutput: `1 1 sockets: 1`,
        lineByLine: [
          { line: 'if (!cache.conn)', explanation: 'Reuses the single existing multiplexed connection across calls.' },
          { line: "console.log(..., 'sockets:', openSockets);", explanation: 'Proves repeated calls consume only 1 persistent TCP connection.' }
        ],
        exercise: {
          title: 'Fall Back Safely on Fast Redis Timeout',
          question: 'Simulate cache fetch throwing `"ETIMEDOUT"` and falling back cleanly to `"DB_FALLBACK"`.',
          requirements: ['Use `try/catch` fail-open cache pattern'],
          starterCode: `function readCacheWithFallback(throwErr) {\n  // implement fail-open try/catch\n}\nconsole.log(readCacheWithFallback(true));`,
          hint: 'Wrap `if (throwErr) throw new Error("ETIMEDOUT")` in `try { ... } catch { return "DB_FALLBACK"; }`.',
          testCases: [{ input: '', expectedOutput: 'DB_FALLBACK' }],
          solutionCode: `function readCacheWithFallback(throwErr) {\n  try {\n    if (throwErr) throw new Error('ETIMEDOUT');\n    return 'CACHE_HIT';\n  } catch {\n    return 'DB_FALLBACK';\n  }\n}\nconsole.log(readCacheWithFallback(true));`,
          solutionExplanation: 'Caches must fail open gracefully to primary storage rather than crashing the API.'
        },
        mcqs: [
          { q: 'Why is creating `new Redis()` + `.quit()` inside every Express HTTP handler an anti-pattern?', opts: ['Syntax error', 'Pays full TCP+TLS handshake latency per request AND exhausts Redis **`maxclients`** at traffic spikes', 'Breaks JSON', 'Forces RDB'], ans: 1, exp: 'Multiplex a single long-lived module-level client instead!' },
          { q: 'Main upgrade brought by **RESP3** over RESP2 in Redis 6+?', opts: ['UDP protocol', 'Native **Maps (`%`), Sets (`~`), Booleans (`#`), and Server Push (`>`)** frames', 'SQL syntax', 'JSON encryption'], ans: 1, exp: 'Eliminates ambiguous flat-array conversions and unlocks client-side caching.' },
          { q: 'Best practice for a pure read-through **cache** when Redis momentarily becomes unreachable?', opts: ['Return 500 error', 'Set bounded short timeouts and **fail open cleanly** to the source database', 'Loop forever', 'Restart app'], ans: 1, exp: 'Outages in an auxiliary cache should not take down healthy databases.' },
          { q: 'Why do Edge / ultra-ephemeral serverless functions struggle with standard raw TCP Redis drivers?', opts: ['No TLS', 'Short-lived stateless isolates spawn thousands of concurrent TCP connections exhausting server limits', 'Redis drops IPv6', 'No async/await'], ans: 1, exp: 'Use HTTP/REST Redis endpoints or pooling proxies on Edge workers.' },
          { q: 'Default RESP string encoding for `"OK"` (Simple String) starts with which prefix byte?', opts: ['`*`', '`+` (`+OK\\r\\n`)', '`$`', '`-`'], ans: 1, exp: '`+` = Simple String, `-` = Error, `:` = Integer, `$` = Bulk String, `*` = Array.' }
        ]
      },
      {
        id: 'redis-keyspace-notifications',
        title: 'Keyspace Notifications & Expiration Event Caveats',
        chapterTitle: 'Reactive Expiration Events',
        difficulty: 'Advanced',
        estimatedMinutes: 14,
        subtopics: ['notify-keyspace-events Ex', '__keyevent@0__:expired', 'Reliability Limits'],
        shortSummary: 'Subscribe to Redis expiry notifications while knowing exact timing lag and non-guaranteed delivery constraints.',
        whyImportant: 'Developers often build mission-critical billing renewals on `__keyevent@0__:expired` and later lose events on disconnects.',
        realWorldUse: 'Triggering best-effort cache telemetry vs using Redis Streams / BullMQ when 100% reliability is mandatory.',
        explanation: [
          'Disabled by default for CPU efficiency; setting `notify-keyspace-events Ex` emits `__keyevent@0__:expired` messages via **Pub/Sub** whenever Redis actively purges an expired key.',
          '**TWO BIG CATCHES**: (1) Expiry fires when Redis *actually removes* the key (passive read OR periodic active check, NOT exact second-zero!), and (2) Pub/Sub is **fire-and-forget** — offline subscribers miss events permanently!'
        ],
        howItWorks: 'Pub/Sub fans out expiration signals strictly to currently connected subscribers at the moment key deletion runs.',
        syntax: 'CONFIG SET notify-keyspace-events Ex\nSUBSCRIBE __keyevent@0__:expired',
        keyRules: [
          'NEVER trust Keyspace Expiry Notifications for payments, invoices, or mandatory cleanup workflows.',
          'Use **BullMQ / ZSET Delayed Queues / Streams** whenever missed timers are unacceptable.',
          'Keep `notify-keyspace-events` disabled unless actually consumed (extra Pub/Sub CPU cost).'
        ],
        commonMistakes: [
          'Building order auto-cancellation solely on Redis key expiry notifications (misses during 2-second pod restarts!).',
          'Expecting expired events to contain the deleted key’s *previous value* — only the **key name** is emitted!'
        ],
        terminology: [
          { term: 'notify-keyspace-events', definition: 'Redis config bitmask enabling Pub/Sub notifications for key mutations (`K`/`E`) and expirations (`x`).' },
          { term: 'Lazy + Active Expiry', definition: 'Keys expire either on next read or during randomized 10Hz background sampling.' }
        ],
        code: `const configFlag = 'Ex'; // E = keyevent, x = expired
const channel = '__keyevent@0__:expired';
console.log(configFlag, channel);`,
        expectedOutput: `Ex __keyevent@0__:expired`,
        lineByLine: [
          { line: "const configFlag = 'Ex';", explanation: 'Enables strictly expiration keyevents without taxing CPU on all SET ops.' },
          { line: "const channel = '__keyevent@0__:expired';", explanation: 'Standard Pub/Sub topic emitted on key purge.' }
        ],
        exercise: {
          title: 'Pick Reliable Delayed Scheduler vs Pub/Sub Expiry',
          question: 'Log `"BULLMQ_ZSET"` when `mustNotDrop` is true else `"KEYEVENT_PUBSUB"`.',
          requirements: ['Handle boolean durability flag cleanly'],
          starterCode: `function pickTimer(mustNotDrop) {\n  // return tool choice\n}\nconsole.log(pickTimer(true), pickTimer(false));`,
          hint: 'Check `mustNotDrop` conditionally.',
          testCases: [{ input: '', expectedOutput: 'BULLMQ_ZSET KEYEVENT_PUBSUB' }],
          solutionCode: `function pickTimer(mustNotDrop) {\n  return mustNotDrop ? 'BULLMQ_ZSET' : 'KEYEVENT_PUBSUB';\n}\nconsole.log(pickTimer(true), pickTimer(false));`,
          solutionExplanation: 'Pub/Sub keyspace notifications drop permanently whenever listeners disconnect.'
        },
        mcqs: [
          { q: 'Two reasons senior engineers DO NOT use Redis `__keyevent@0__:expired` for mission-critical order cancellation?', opts: ['No string support', 'Delivery uses **at-most-once Pub/Sub** (dropped on disconnect) AND firing time can lag TTL slightly!', 'Breaks Sentinel', 'Requires SQL'], ans: 1, exp: 'Use ZSET/BullMQ delayed queues for durable guaranteed timers.' },
          { q: 'Does Redis `__keyevent@0__:expired` payload deliver the expired key’s old JSON value or ONLY its key name?', opts: ['Full value', '**ONLY the key name** (the value is already purged!)', 'First 100 bytes', 'Full Hash'], ans: 1, exp: 'You would lose payload context unless stored separately!' },
          { q: 'Exact `notify-keyspace-events` flag letter enabling **expired** events in keyevent channels?', opts: ['`A`', '**`Ex`** (`E` for keyevent + `x` for expired)', '`Z`', '`S`'], ans: 1, exp: 'Minimizes overhead compared to enabling `KEA` (all events).' },
          { q: 'Why are keyspace notifications **disabled (`""`) by default** in fresh Redis installs?', opts: ['Security bug', 'Emitting Pub/Sub frames for every mutation burns extra CPU & bandwidth un-needed by most apps', 'Requires Cluster', 'Uses disk'], ans: 1, exp: 'Opt in only to specific flags you genuinely consume.' },
          { q: 'Exact millisecond accuracy of key expiration in Redis?', opts: ['Exact microsecond', 'Best-effort: lazy check on read + probabilistic 10Hz background sweep', 'Guaranteed exact second', 'Hourly cron'], ans: 1, exp: 'Reads never return stale expired keys, though passive background cleanup can lag briefly.' }
        ]
      },
      {
        id: 'redis-sentinel-ha-failover',
        title: 'Replication, Redis Sentinel HA Failover & Read Scaling',
        chapterTitle: 'High Availability & Failover',
        difficulty: 'Advanced',
        estimatedMinutes: 15,
        subtopics: ['Async Replication Offset', 'Sentinel Quorum Failover', 'min-replicas-to-write'],
        shortSummary: 'Configure Redis Primary-Replica replication and Sentinel automated failover while bounding async split-brain loss.',
        whyImportant: 'Single-node Redis crashes break login/cache; naive replica promotion without split-brain guards silently drops writes.',
        realWorldUse: 'Automated sub-10-second primary promotion during data-center node failures.',
        explanation: [
          'Redis replicates Primary -> Replicas **asynchronously** for zero write-latency penalty (`REPLCONF ACK`).',
          'A **Sentinel quorum** (`>= 3` odd Sentinels) monitors health (`SDOWN` -> `ODOWN`), promotes the healthiest replica automatically, and updates smart clients (`ioredis` `sentinels` config).'
        ],
        howItWorks: 'Setting `min-replicas-to-write 1` + `min-replicas-max-lag 10` makes a partitioned old Primary refuse blind writes during network splits!',
        syntax: 'min-replicas-to-write 1\nmin-replicas-max-lag 10',
        keyRules: [
          'Run an **ODD number of Sentinels (`3` or `5`)** across separate availability zones for clean majority quorum.',
          'NEVER turn on `READONLY` replica reads if your app cannot tolerate a few milliseconds of stale replication lag.',
          'Configure `min-replicas-to-write` carefully (trading availability for strict bounded split-brain loss).'
        ],
        commonMistakes: [
          'Deploying only 2 Sentinels (`quorum = 2`) — losing 1 Sentinel makes automated failover impossible!',
          'Pointing clients at static hardcoded Primary IPs instead of Sentinel discovery (writes fail after failover).'
        ],
        terminology: [
          { term: 'SDOWN vs ODOWN', definition: 'Single Sentinel timeout suspicion (`SDOWN`) vs quorum-agreed outage triggering failover (`ODOWN`).' },
          { term: 'min-replicas-to-write', definition: 'Guard refusing Primary writes if fewer than N healthy replicas have synced recently.' }
        ],
        code: `function sentinelQuorum(totalSentinels, agreeing, quorumNeeded) {
  return agreeing >= quorumNeeded && agreeing > Math.floor(totalSentinels / 2) ? 'ODOWN_FAILOVER' : 'WAIT_QUORUM';
}
console.log(sentinelQuorum(3, 2, 2), sentinelQuorum(3, 1, 2));`,
        expectedOutput: `ODOWN_FAILOVER WAIT_QUORUM`,
        lineByLine: [
          { line: 'agreeing >= quorumNeeded && agreeing > Math.floor(totalSentinels / 2)', explanation: 'Requires quorum AND majority vote among odd Sentinels.' },
          { line: 'console.log(...)', explanation: 'Promotes replica cleanly only upon `ODOWN` agreement.' }
        ],
        exercise: {
          title: 'Check Split-Brain Write Guard',
          question: 'Return `"REJECT_WRITES"` when `healthyReplicas < 1` or `lagSec > 10`, else `"ACCEPT_WRITES"`.',
          requirements: ['Enforce `min-replicas-to-write 1` + `max-lag 10`'],
          starterCode: `function primaryWriteAllowed(healthyReplicas, lagSec) {\n  // return verdict\n}\nconsole.log(primaryWriteAllowed(1, 25));`,
          hint: 'Return reject if `healthyReplicas < 1 || lagSec > 10`.',
          testCases: [{ input: '', expectedOutput: 'REJECT_WRITES' }],
          solutionCode: `function primaryWriteAllowed(healthyReplicas, lagSec) {\n  return healthyReplicas >= 1 && lagSec <= 10 ? 'ACCEPT_WRITES' : 'REJECT_WRITES';\n}\nconsole.log(primaryWriteAllowed(1, 25));`,
          solutionExplanation: 'Stops partitioned old Primaries from accepting un-replicated writes.'
        },
        mcqs: [
          { q: 'Why does Redis use **asynchronous** replication Primary -> Replica by default?', opts: ['No TCP support', 'Avoids paying cross-AZ network RTT on every single `SET` / `INCR` command', 'Replicas ignore deletes', 'Only copies strings'], ans: 1, exp: 'Preserves Redis sub-millisecond write speed.' },
          { q: 'Minimum recommended count of **Redis Sentinels** across distinct zones for automated failover?', opts: ['1', '**3 (odd count with quorum 2)**', '2', '4'], ans: 1, exp: 'Survives 1 Sentinel crash cleanly while maintaining strict majority.' },
          { q: 'Purpose of `min-replicas-to-write 1` + `min-replicas-max-lag 10` on a Redis Primary?', opts: ['Faster sorting', 'Stops an isolated partitioned old Primary from accepting orphan writes during split-brain', 'Forces AOF rewrite', 'Doubles RAM'], ans: 1, exp: 'Caps worst-case data loss window dramatically.' },
          { q: 'Difference between Sentinel `SDOWN` and `ODOWN` states?', opts: ['Same state', '**`SDOWN`**: 1 Sentinel thinks Primary failed; **`ODOWN`**: quorum agrees -> election & failover begins', '`ODOWN` is normal state', 'SDOWN deletes keys'], ans: 1, exp: 'Prevents a single flaky monitor link from triggering unnecessary failovers.' },
          { q: 'Can async Redis replication strictly guarantee ZERO write loss if a Primary explodes cleanly before flushing sockets?', opts: ['Yes, 100%', 'No — async replication always risks tiny un-replicated tail writes unless synchronous `WAIT` is explicitly verified', 'Only with Lua', 'Only on Windows'], ans: 1, exp: '`WAIT N timeout` blocks selectively when strict durability is critical.' }
        ]
      },
      {
        id: 'redis-client-side-caching-resp3',
        title: 'Client-Side Caching (Tracking) & Multi-Tier L1+L2 Speed',
        chapterTitle: 'In-Process L1 + Redis L2 Caches',
        difficulty: 'Advanced',
        estimatedMinutes: 15,
        subtopics: ['CLIENT TRACKING ON', 'Invalidation Push Frames', 'L1 Map + L2 Redis'],
        shortSummary: 'Cache hot read keys in local app RAM (`L1`) with Redis RESP3 invalidation push messages keeping stale reads near zero.',
        whyImportant: 'Extremely hot config keys (`1M reads/sec`) can saturate even a single Redis core’s network interface.',
        realWorldUse: 'Caching immutable feature rules right in Node/Go memory while Redis invalidates instantly on edits.',
        explanation: [
          'With **Server-Assisted Client-Side Caching (`CLIENT TRACKING ON`)**, Redis remembers which client sockets recently read which keys.',
          'Whenever ANY writer modifies `key`, Redis fires an **Invalidation Push Frame** (`RESP3 >invalidate`) telling interested app nodes to drop `key` from local RAM (`L1`) immediately!'
        ],
        howItWorks: 'Hot reads hit local process `Map` (`0.001 ms`, zero network!); writes invalidate tracked clients via Redis invalidation table.',
        syntax: 'CLIENT TRACKING ON BCAST PREFIX feature:\n// On server write -> RESP3 push ["invalidate", ["feature:dark_mode"]]',
        keyRules: [
          'Put an explicit **max-keys LRU bound** on your local `L1` app `Map` so Redis tracking does not OOM Node.js.',
          'Use **`BCAST PREFIX`** mode when caching stable high-fanout namespaces to shrink Redis server tracking table size!',
          'Always measure hit ratio — low-reuse keys waste more tracking overhead than they save.'
        ],
        commonMistakes: [
          'Letting in-process Node `Map` grow unboundedly until app containers crash.',
          'Trying RESP3 push invalidations over RESP2 without a dedicated secondary Pub/Sub invalidation socket (`REDIRECT`).'
        ],
        terminology: [
          { term: 'L1 + L2 Cache', definition: 'Local process RAM (`L1`) backed by shared distributed Redis (`L2`) with push invalidations.' },
          { term: 'BCAST Mode', definition: 'Prefix-based tracking broadcasting invalidations without tracking per-client key tables.' }
        ],
        code: `const l1 = new Map([['flag:beta', 'v1']]);
function onInvalidatePush(keys) { for (const k of keys) l1.delete(k); }
onInvalidatePush(['flag:beta']);
console.log('L1 has flag:', l1.has('flag:beta'));`,
        expectedOutput: `L1 has flag: false`,
        lineByLine: [
          { line: "const l1 = new Map([['flag:beta', 'v1']]);", explanation: 'Ultra-fast in-process L1 cache entry.' },
          { line: 'onInvalidatePush([\'flag:beta\']);', explanation: 'RESP3 push callback evicts stale local copy immediately on server write.' }
        ],
        exercise: {
          title: 'Simulate L1 Hit Then Push Eviction',
          question: 'Read `"v1"` from `l1`, apply push invalidation for `"k1"`, then print `"MISS"` cleanly.',
          requirements: ['Delete from Map on push', 'Read after delete'],
          starterCode: `const l1 = new Map([['k1', 'v1']]);`,
          hint: 'Call `l1.delete("k1")` then `l1.get("k1") ?? "MISS"`.',
          testCases: [{ input: '', expectedOutput: 'v1 MISS' }],
          solutionCode: `const l1 = new Map([['k1', 'v1']]);\nconst first = l1.get('k1');\nl1.delete('k1');\nconsole.log(first, l1.get('k1') ?? 'MISS');`,
          solutionExplanation: 'Combines 0-RTT L1 reads with automatic invalidation on L2 updates.'
        },
        mcqs: [
          { q: 'Core bottleneck eliminated by adding **L1 in-process caching + Redis `CLIENT TRACKING`**?', opts: ['Disk fragmentation', 'Even 0.5 ms Redis network hops disappear on hot keys (reads serve from app RAM in nanoseconds!)', 'Removes JSON', 'Skips TTL'], ans: 1, exp: 'Saves both app p99 latency and Redis NIC bandwidth on ultra-hot keys.' },
          { q: 'How does Redis **Default Mode** (`CLIENT TRACKING ON`) notify an app when `config:home` updates?', opts: ['Polls every 5s', 'Sends an automatic **invalidation push message** to clients currently tracking `config:home`', 'Reboots client', 'Deletes L1 directly'], ans: 1, exp: 'Only interested clients receive invalidation signals.' },
          { q: 'Advantage of **`BCAST PREFIX cfg:`** mode over default per-key tracking?', opts: ['Encrypts values', 'Redis stores **0 per-key tracking state** on the server and simply broadcasts prefix matches cleanly', 'Free RAM', 'Skips TLS'], ans: 1, exp: 'Zero tracking-table memory overhead when 500 microservices cache the same catalog.' },
          { q: 'Critical guard required inside Node.js/Go when pairing Redis with an L1 in-process `Map`?', opts: ['Disable GC', 'Cap L1 with a **bounded LRU max size** so the application process cannot OOM', 'Use `var`', 'Turn off HTTPS'], ans: 1, exp: 'Process heap memory is much smaller than distributed cluster RAM.' },
          { q: 'RESP2 legacy workaround when drivers cannot receive out-of-band push frames directly on the data socket?', opts: ['SSH polling', '`CLIENT TRACKING ON REDIRECT <pubsubClientId>` routing invalidations over a separate Pub/Sub connection', 'WebSockets', 'CSV files'], ans: 1, exp: 'Separates request/reply stream cleanly from invalidation push events.' }
        ]
      },
      {
        id: 'redis-security-acl-rename',
        title: 'Redis Security: ACLs (`ACL SETUSER`), TLS & Zero Trust',
        chapterTitle: 'Hardening Production Redis',
        difficulty: 'Intermediate',
        estimatedMinutes: 14,
        subtopics: ['ACL Key Patterns', '-@dangerous Category', 'TLS & Private VPC'],
        shortSummary: 'Lock down Redis with granular Role-Based ACL users (`ACL SETUSER`), blocked dangerous commands, TLS, and private VPC binding.',
        whyImportant: 'Unauthenticated public Redis servers on port 6379 are hijacked within minutes via `FLUSHALL` / SSH key overwrites.',
        realWorldUse: 'Giving analytics workers strictly read-only prefix keys (`~stats:* +@read -@all`) while blocking `FLUSHALL` and `KEYS`.',
        explanation: [
          'Redis 6+ **ACLs (`ACL SETUSER`)** grant per-user passwords, command categories (`+@read`, `-@dangerous`), and strict key pattern prefixes (`~session:*`).',
          'Never expose Redis port `6379` to the public Internet — always enforce **private VPC peering + TLS + strong `ACL` passwords** (`requirepass` alone lacks least-privilege isolation).'
        ],
        howItWorks: 'On every `AUTH user pass`, Redis binds the active connection context to that ACL user bitmap checking allowed commands & key prefixes.',
        syntax: 'ACL SETUSER worker on >s3cr3t ~queue:* +@read +@write -FLUSHALL -KEYS',
        keyRules: [
          'Disable dangerous administrative commands (`FLUSHALL`, `FLUSHDB`, `DEBUG`, `CONFIG`) for all application ACL roles (`-@dangerous`).',
          'Scope microservice ACLs by key prefix (`~rl:*` for rate-limiter, `~sess:*` for auth) to contain breaches.',
          'Always enforce **TLS** (`rediss://`) across clouds so plaintext RESP commands never cross wires unencrypted.'
        ],
        commonMistakes: [
          'Binding `0.0.0.0:6379` on a cloud VM without firewall/SG rules — compromised almost instantly by bots.',
          'Leaving `default` ACL user active with full `+@all ~*` privileges in production.'
        ],
        terminology: [
          { term: 'ACL Key Pattern (~)', definition: 'Glob pattern restricting which Redis keys a specific ACL user may touch.' },
          { term: 'rediss://', definition: 'TLS-encrypted Redis connection URI protecting credentials and payload data in transit.' }
        ],
        code: `function checkAcl(acl, cmd, key) {
  if (acl.denied.has(cmd)) return 'NOPERM_CMD';
  if (!key.startsWith(acl.prefix)) return 'NOPERM_KEY';
  return 'OK';
}
const workerAcl = { prefix: 'queue:', denied: new Set(['FLUSHALL', 'KEYS']) };
console.log(checkAcl(workerAcl, 'LPUSH', 'queue:mail'), checkAcl(workerAcl, 'FLUSHALL', 'queue:mail'));`,
        expectedOutput: `OK NOPERM_CMD`,
        lineByLine: [
          { line: 'if (acl.denied.has(cmd))', explanation: 'Enforces `-FLUSHALL -KEYS` command exclusions.' },
          { line: 'if (!key.startsWith(acl.prefix))', explanation: 'Enforces `~queue:*` prefix isolation cleanly.' }
        ],
        exercise: {
          title: 'Detect Missing TLS & Unscoped Root Key Access',
          question: 'Log `"HARDEN_REQUIRED"` when `!tls || keyPattern === "*"`, else `"COMPLIANT"`.',
          requirements: ['Reject plaintext or wildcard key access'],
          starterCode: `function auditConfig(tls, keyPattern) {\n  // return verdict\n}\nconsole.log(auditConfig(false, 'sess:*'), auditConfig(true, 'sess:*'));`,
          hint: 'Check `!tls || keyPattern === "*"`.',
          testCases: [{ input: '', expectedOutput: 'HARDEN_REQUIRED COMPLIANT' }],
          solutionCode: `function auditConfig(tls, keyPattern) {\n  return !tls || keyPattern === '*' ? 'HARDEN_REQUIRED' : 'COMPLIANT';\n}\nconsole.log(auditConfig(false, 'sess:*'), auditConfig(true, 'sess:*'));`,
          solutionExplanation: 'Enforces least-privilege key scopes alongside encrypted `rediss://` transport.'
        },
        mcqs: [
          { q: 'Redis 6+ ACL rule allowing user `metrics` ONLY read commands on keys starting with `stats:`?', opts: ['`GRANT SELECT`', '`ACL SETUSER metrics on >pwd ~stats:* -@all +@read`', '`AUTH stats`', '`CHMOD 444`'], ans: 1, exp: '`-@all +@read ~stats:*` cleanly implements least-privilege access.' },
          { q: 'Historic reason Redis had no user accounts before Redis 6, making `FLUSHALL` disasters easy?', opts: ['Used SQL users', 'Only one shared password (`requirepass`) granted full admin powers to every app service!', 'Stored plain Linux `/etc/passwd`', 'No auth existed'], ans: 1, exp: 'ACLs isolate app keys and strip dangerous admin commands per service.' },
          { q: 'Scheme URI indicating **TLS encryption** enabled on a Redis client connection?', opts: ['`redis://`', '**`rediss://`**', '`https://`', '`rtmp://`'], ans: 1, exp: 'Just like `https://`, the trailing `s` activates TLS transport.' },
          { q: 'First security defense BEFORE passwords even matter on cloud Redis deployments?', opts: ['Long key names', 'Bind strictly inside a **private VPC/firewall** (`bind 127.0.0.1` / private SG) — never public `0.0.0.0:6379`', 'Set TTL 10s', 'Use RESP3'], ans: 1, exp: 'Blocks public Internet port scanners completely.' },
          { q: 'What prefix in `ACL SETUSER` explicitly denies a category of risky admin commands like `CONFIG` and `FLUSHDB`?', opts: ['`!dangerous`', '**`-@dangerous`**', '`NO @danger`', '`SKIP`'], ans: 1, exp: '`+@` adds categories; `-@` strips them cleanly.' }
        ]
      }
    ]
  },
  {
    id: 'redis-m5-projects-interview',
    title: 'Module 5: Projects & Senior Redis Engineering Interview Prep',
    description: 'Synthesize senior Redis systems interviews alongside Beginner, Intermediate, and Capstone Redis engine simulators.',
    topics: [
      {
        id: 'redis-interview-prep',
        title: 'Top Redis Interview Questions (Single-Thread Event Loop, ZSET, Stampedes, Lua Locks, Cluster)',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Advanced',
        estimatedMinutes: 22,
        subtopics: ['Event loop speed & avoiding KEYS * / Big Keys / DEL', 'Cache-Aside, TTL Jitter, Singleflight & Penetration defense', 'SET NX PX + Lua owner-check unlock invariants', 'Pub/Sub vs Streams & RDB/AOF + Cluster Hash Tags'],
        shortSummary: 'Synthesize senior Redis systems engineering cleanly across single-thread latency, **Cache Stampede/Penetration**, **Lua-safe NX Locks**, **Streams vs Pub/Sub**, and **Cluster `{hashTags}`**.',
        whyImportant: 'Redis appears in almost every backend system-design interview—knowing exact pitfalls (`KEYS *`, blind `DEL` unlocks, `noeviction` vs `allkeys-lru`, `CROSSSLOT`) signals deep production experience immediately.',
        realWorldUse: 'Staff/Senior system design interviews (rate limiters, leaderboards, caches, distributed locks).',
        explanation: ['Keep these high-signal Redis invariants ready: (1) Single thread stays fast via RAM + multiplexing — never block it with `KEYS *`, huge `DEL` (`UNLINK`), or MB Big Keys; (2) Defend DBs with Cache-Aside + Jitter + Singleflight + Negative Caching; (3) Lock with `SET k tok NX PX` + Lua `GET==tok -> DEL`; (4) Pick Streams (`XACK`/PEL) over ephemeral Pub/Sub when zero drops matter; (5) Use `{tag}` Hash Tags for multi-key Redis Cluster ops.'],
        howItWorks: 'Connects RAM data structures and event-loop atomicity directly to resilient distributed systems design.',
        syntax: '// Checklist: SCAN/UNLINK | Jitter+Singleflight | Lua Unlock | Streams XACK | Cluster {tag}',
        keyRules: ['Separate volatile `allkeys-lfu` cache Redis from durable `noeviction` queue Redis', 'Bind private VPC + TLS + ACLs (never open port `6379` publicly!)', 'Validate multi-key `{tags}` before migrating to Redis Cluster'],
        commonMistakes: ['Putting caches and durable queues together on one `allkeys-lru` instance', 'Running `KEYS *` or blind lock `DEL`'],
        terminology: [
          { term: 'Fencing Token', definition: 'Monotonic integer version sent alongside a distributed lock lease so stale paused workers cannot overwrite newer DB commits.' },
          { term: 'Eviction vs Expiration', definition: 'Expiration removes TTL-aged keys cleanly; Eviction deletes valid keys early under `maxmemory` policy when RAM fills.' }
        ],
        code: `const redisPillars = ['SCAN_Over_KEYS', 'Jitter_Singleflight', 'Lua_Owner_Unlock', 'Streams_XACK'];\nconsole.log(redisPillars.join(' | '));`,
        expectedOutput: 'SCAN_Over_KEYS | Jitter_Singleflight | Lua_Owner_Unlock | Streams_XACK',
        lineByLine: [
          { line: 'const redisPillars = ...', explanation: 'Recaps essential production Redis engineering safeguards.' }
        ],
        exercise: {
          title: 'Redis Production Audit Gate',
          question: 'Write JS `auditRedisProd(cfg)` returning `"PROD_OK"` ONLY when `cfg.noKeysCmd && cfg.tlsVpc && cfg.luaUnlock && cfg.evictionMatchesRole`, else `"FIX_REDIS"`.',
          requirements: ['Verify safety across commands, network security, locking, and memory policy'],
          starterCode: `function auditRedisProd(cfg) {\n  // return "PROD_OK" or "FIX_REDIS"\n}\nconsole.log(auditRedisProd({ noKeysCmd: true, tlsVpc: true, luaUnlock: true, evictionMatchesRole: true }), auditRedisProd({ noKeysCmd: false, tlsVpc: true, luaUnlock: true, evictionMatchesRole: true }));`,
          hint: 'Return `"PROD_OK"` when all 4 flags are true.',
          testCases: [{ input: '', expectedOutput: 'PROD_OK FIX_REDIS' }],
          solutionCode: `function auditRedisProd(cfg) {\n  return (cfg.noKeysCmd && cfg.tlsVpc && cfg.luaUnlock && cfg.evictionMatchesRole) ? 'PROD_OK' : 'FIX_REDIS';\n}\nconsole.log(auditRedisProd({ noKeysCmd: true, tlsVpc: true, luaUnlock: true, evictionMatchesRole: true }), auditRedisProd({ noKeysCmd: false, tlsVpc: true, luaUnlock: true, evictionMatchesRole: true }));`,
          solutionExplanation: 'Verifies end-to-end production Redis safety checks.'
        },
        mcqs: [
          { q: 'Why isolate durable **BullMQ / Redis Streams** onto a `noeviction` instance separate from volatile API cache (`allkeys-lfu`)?', opts: ['LRU/LFU eviction under memory pressure will silently **drop queued jobs or rate-limit keys**!', 'Streams forbid strings', 'Caches require Pub/Sub', 'Identical'], ans: 0, exp: 'Never share one `allkeys-lru` eviction pool with durable job state!' },
          { q: 'Why does **`UNLINK`** beat **`DEL`** cleanly when deleting a massive 1M-item Redis Set during peak traffic?', opts: ['`UNLINK` removes key lookup in $O(1)$ and frees element memory **asynchronously on a background thread** without blocking clients!', '`DEL` skips AOF', '`UNLINK` preserves TTL', 'Faster network'], ans: 0, exp: 'Zero event-loop stall on giant key cleanup.' },
          { q: 'Single best combination protecting SQL from both **Stampedes** and **Penetration** behind Redis Cache-Aside?', opts: ['**TTL Jitter + Singleflight coalescing + short Negative Caching (`__NULL__`)**!', '`KEYS *` + `allkeys-random`', 'No TTLs ever', '`PUBLISH` every read'], ans: 0, exp: 'Covers synchronized expiry, concurrent hot rebuilds, and nonexistent-ID scans together!' },
          { q: 'Why cannot Redis **`MULTI`/`EXEC`** replace **`EVAL` Lua scripts** cleanly when needing `if GET(k) == token then DEL(k)`?', opts: ['`MULTI` queues commands blindly upfront without branching on runtime values read mid-transaction (without complex `WATCH` client retries)!', 'Lua is slower', '`MULTI` disables TLS', 'Only Lua writes integers'], ans: 0, exp: 'Lua reads, branches, and writes atomically in ONE roundtrip.' },
          { q: 'If migrating a rate limiter (`ratelimit:user:42:min` + `ratelimit:user:42:day`) to **Redis Cluster**, how prevent `CROSSSLOT` in Lua?', opts: ['Rewrite keys as **`ratelimit:user:{42}:min`** and **`ratelimit:user:{42}:day`** so both share `{42}` slot!', 'Disable Lua', 'Use `KEYS *`', 'Turn off Cluster'], ans: 0, exp: 'Co-locates user keys on the exact same Cluster shard cleanly.' }
        ]
      },
      {
        id: 'redis-project-beginner',
        title: 'Project 1 (Beginner): Redis Sorted-Set Top-K Leaderboard Simulator (JS)',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Beginner',
        estimatedMinutes: 20,
        subtopics: ['ZADD / ZINCRBY score storage', 'ZREVRANGE top-N ordering', 'Deterministic tie handling', 'Live JS simulation'],
        shortSummary: 'Build a real-time XP Leaderboard engine modeling Redis **`ZADD`** / **`ZREVRANGE`** descending rankings over learner scores.',
        whyImportant: 'Leaderboards are Redis’s signature showcase structure—achieving $O(\\log N)$ ranking updates cleanly without heavy `ORDER BY` SQL scans.',
        realWorldUse: 'Weekly XP leaderboards, live contest scoreboards, and top-trending track rankings.',
        explanation: ['Stores unique player scores cleanly and emits descending rankings with `WITHSCORES` parity.'],
        howItWorks: 'Sorts member-score pairs descending and formats top leaders cleanly.',
        syntax: 'ZADD board 540 ali 410 zoe 320 maya -> ZREVRANGE board 0 2',
        keyRules: ['Keep ZSET member names compact strings', 'Remember Redis ZSET scores stay exact integers cleanly up to $2^{53}$'],
        commonMistakes: ['Re-sorting millions of SQL rows on every page refresh when a tiny Redis ZSET serves Top-10 in <1ms'],
        terminology: [
          { term: 'ZREVRANGE', definition: 'Redis Sorted Set command returning highest-scoring members descending.' },
          { term: 'WITHSCORES', definition: 'Optional modifier returning both member strings and scores together cleanly.' }
        ],
        code: `const board = [{ u: 'maya', xp: 320 }, { u: 'ali', xp: 540 }, { u: 'zoe', xp: 410 }];\nconsole.log(board.sort((a, b) => b.xp - a.xp).map(x => x.u).join(','));`,
        expectedOutput: 'ali,zoe,maya',
        lineByLine: [
          { line: 'board.sort((a, b) => b.xp - a.xp)', explanation: 'Ranks players highest XP first (`ZREVRANGE 0 -1`).' }
        ],
        exercise: {
          title: 'Weekly Contest ZSET Top-3',
          question: 'Write JS `rankTop3(entries)` accepting `[{ u, xp }, ...]`, merging duplicate `u` sums (`ZINCRBY`), sorting `xp DESC` (then `u ASC` on ties), and returning top 3 `"u:xp"` joined by `","`.',
          requirements: ['Apply `ZINCRBY` accumulation and deterministic `ZREVRANGE` top-3 slicing'],
          starterCode: `function rankTop3(entries) {\n  // return top 3 "u:xp,..."\n}\nconsole.log(rankTop3([{ u: 'zoe', xp: 100 }, { u: 'ali', xp: 200 }, { u: 'zoe', xp: 150 }, { u: 'maya', xp: 200 }, { u: 'dev', xp: 50 }]));`,
          hint: 'Sum per `u` in a `Map`, sort `b[1] - a[1] || a[0].localeCompare(b[0])`, slice `0..3`.',
          testCases: [{ input: '', expectedOutput: 'zoe:250,ali:200,maya:200' }],
          solutionCode: `function rankTop3(entries) {\n  const m = new Map();\n  for (const { u, xp } of entries) m.set(u, (m.get(u) || 0) + xp);\n  return [...m.entries()]\n    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))\n    .slice(0, 3)\n    .map(([u, xp]) => \`\${u}:\${xp}\`)\n    .join(',');\n}\nconsole.log(rankTop3([{ u: 'zoe', xp: 100 }, { u: 'ali', xp: 200 }, { u: 'zoe', xp: 150 }, { u: 'maya', xp: 200 }, { u: 'dev', xp: 50 }]));`,
          solutionExplanation: 'Executes `ZINCRBY` + `ZREVRANGE 0 2 WITHSCORES` cleanly.'
        },
        mcqs: [
          { q: 'Time complexity of updating a score via `ZINCRBY leaderboard 25 "zoe"` on a 1,000,000-user Redis leaderboard?', opts: ['$O(N)$', '**$O(\\log N)$** (~20 operations)!', '$O(N^2)$', '$O(N \\log N)$'], ans: 1, exp: 'SkipList updates run logarithmically even at million-user scale!' },
          { q: 'Command returning the exact 0-based position of `"maya"` from highest to lowest score in `leaderboard`?', opts: ['`ZSCORE`', '**`ZREVRANK leaderboard "maya"`**!', '`ZCOUNT`', '`ZCARD`'], ans: 1, exp: '`ZRANK` indexes ascending; `ZREVRANK` indexes descending (1st = `0`)!' },
          { q: 'How does Redis ZSET break ties natively when two players have identical `200` XP scores?', opts: ['Randomly', '**Lexicographically by member string** (`"ali"` before `"maya"`, or reverse in `ZREVRANGE`)!', 'By insert timestamp', 'Throws duplicate error'], ans: 1, exp: 'Keep tie-breaks predictable cleanly.' },
          { q: 'Command pruning a giant contest ZSET down to just the Top 100 players without resetting the board?', opts: ['**`ZREMRANGEBYRANK leaderboard 0 -101`**!', '`KEYS *`', '`FLUSHDB`', '`UNLINK *`'], ans: 0, exp: 'Keeps RAM bounded cleanly while retaining top leaders!' },
          { q: 'If weekly leaderboards rotate every Monday, cleanest zero-downtime key strategy?', opts: ['Overwrite same key via `ZREMRANGE`', 'Use weekly-dated keys **`lb:2026-W19`** with an automatic `EXPIRE` TTL cleanly!', 'Use `FLUSHALL`', 'Use `Set`'], ans: 1, exp: 'Historical weeks expire automatically cleanly!' }
        ]
      },
      {
        id: 'redis-project-capstone',
        title: 'Project 2 (Capstone): Complete Redis Engine (Cache-Aside + Sliding Rate Limit + Lua Lock + Streams)',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Advanced',
        estimatedMinutes: 28,
        subtopics: ['Cache-Aside with Negative Caching & Jitter', 'Sliding-window API rate limiter', 'Token-checked NX distributed lock release', 'Streams `XADD` -> `XACK` PEL queue'],
        shortSummary: 'Build a complete mini production **Redis Core Engine** in JavaScript uniting Cache-Aside + negative caching, sliding-window rate limiting, token-checked `SET NX PX` locks, and Streams `XACK` job processing.',
        whyImportant: 'Brings every high-scale Redis pattern into one unified executable sandbox.',
        realWorldUse: 'API Gateways, distributed job schedulers, and resilient database-offloading backends.',
        explanation: ['Enforces TTLs across keys, protects a simulated SQL DB with Cache-Aside + negative caching, bounds callers via sliding rate limits, prevents lock theft via owner tokens, and tracks un-acked Stream PEL entries.'],
        howItWorks: 'Runs deterministic in-memory state machines mirroring exact Redis C/Lua server semantics.',
        syntax: 'miniRedis.setEx(...) / slidingAllow(...) / acquireLock(...) / luaUnlock(...)',
        keyRules: ['Verify owner token cleanly on lock release', 'Purge expired rate-limit window entries accurately', 'Acknowledge Streams strictly after processing'],
        commonMistakes: ['Blindly deleting locks without checking owner tokens', 'Leaving cache misses un-jittered or unprotected against penetration'],
        terminology: [
          { term: 'Defense-in-Depth Gateway', definition: 'Layering Redis rate limiting, negative caching, and owner-checked locks cleanly ahead of primary SQL DBs.' },
          { term: 'Deterministic Simulation', definition: 'Testing Redis concurrency/TTL edge cases cleanly with injected timestamps (`nowMs`).' }
        ],
        code: `class MiniRedis {\n  constructor() { this.kv = new Map(); this.locks = new Map(); this.stream = []; }\n  setLock(k, tok, now, px) {\n    const cur = this.locks.get(k);\n    if (cur && cur.exp > now) return false;\n    this.locks.set(k, { tok, exp: now + px }); return true;\n  }\n  luaUnlock(k, tok) {\n    const cur = this.locks.get(k);\n    if (!cur || cur.tok !== tok) return 0;\n    this.locks.delete(k); return 1;\n  }\n}\nconst r = new MiniRedis();\nconsole.log(r.setLock('l1', 'w1', 100, 500), r.luaUnlock('l1', 'w2'), r.luaUnlock('l1', 'w1'));`,
        expectedOutput: 'true 0 1',
        lineByLine: [
          { line: 'if (!cur || cur.tok !== tok) return 0;', explanation: 'Atomic Lua owner check rejects Worker `w2` from stealing `w1`’s lock!' }
        ],
        exercise: {
          title: 'MiniRedis Rate Limit + Lock + Cache Integration',
          question: 'Implement JS `runRedisFlow()` validating: (1) `acquireLock(locks, "job", "t1", 100, 50)` succeeds, (2) wrong token `"t2"` unlock fails (`0`), (3) expired lock re-acquire at `t=200` by `"t2"` succeeds (`true`), returning `"t1_lock:true,bad_unlock:0,t2_reacquire:true"`.',
          requirements: ['Respect lock expiry (`exp <= now`) and owner-token unlock check accurately'],
          starterCode: `function runRedisFlow() {\n  const locks = new Map();\n  const acquire = (k, tok, now, px) => {\n    // implement SET k tok NX PX px\n  };\n  const unlock = (k, tok) => {\n    // implement Lua owner check unlock\n  };\n  const a = acquire('job', 't1', 100, 50);\n  const b = unlock('job', 't2');\n  const c = acquire('job', 't2', 200, 50);\n  return \`t1_lock:\${a},bad_unlock:\${b},t2_reacquire:\${c}\`;\n}\nconsole.log(runRedisFlow());`,
          hint: 'Allow acquire when `!cur || cur.exp <= now`, and return `0` on unlock unless `cur.tok === tok`.',
          testCases: [{ input: '', expectedOutput: 't1_lock:true,bad_unlock:0,t2_reacquire:true' }],
          solutionCode: `function runRedisFlow() {\n  const locks = new Map();\n  const acquire = (k, tok, now, px) => {\n    const cur = locks.get(k);\n    if (cur && cur.exp > now) return false;\n    locks.set(k, { tok, exp: now + px });\n    return true;\n  };\n  const unlock = (k, tok) => {\n    const cur = locks.get(k);\n    if (!cur || cur.tok !== tok) return 0;\n    locks.delete(k);\n    return 1;\n  };\n  const a = acquire('job', 't1', 100, 50);\n  const b = unlock('job', 't2');\n  const c = acquire('job', 't2', 200, 50);\n  return \`t1_lock:\${a},bad_unlock:\${b},t2_reacquire:\${c}\`;\n}\nconsole.log(runRedisFlow());`,
          solutionExplanation: 'Enforces exact Redis `SET NX PX` expiry and atomic Lua token release.'
        },
        mcqs: [
          { q: 'Why did `acquire("job", "t2", 200, 50)` succeed at `t=200` after `t1` acquired at `t=100` with `px=50`?', opts: ['`t2` stole an active lock', 'Because **`t1`’s 50ms TTL lease expired cleanly at `t=150`**, preventing deadlocks when a crashed holder fails to unlock!', 'Wrong token format', '`DEL` ran early'], ans: 1, exp: 'Crash-safety expiry `PX` ensures crashed workers never wedge locks indefinitely!' },
          { q: 'And why did `unlock("job", "t2")` return `0` BEFORE `t1`’s lease expired?', opts: ['Atomic token check blocked `t2` from erasing `t1`’s active lease!', 'Lua disabled deletes', 'Missing AOF', 'Needs ZSET'], ans: 0, exp: 'Prevents accidental cross-worker lock release.' },
          { q: 'Which Redis data structures combine cleanly to avoid `CROSSSLOT` on `user:{99}:cache` + `user:{99}:rate` in Cluster?', opts: ['Braced **`{99}` Hash Tags**!', 'Plain keys `u:99`', '`KEYS *`', '`FLUSHDB`'], ans: 0, exp: 'Maps both keys strictly to the identical hash slot.' },
          { q: 'Wait: if `MiniRedis` runs as an API rate limiter (`429`) AND cache, what eviction setting protects rate-limit keys from random early eviction?', opts: ['Separate cache (`allkeys-lfu`) from rate-limit/locks/Streams (`noeviction`)!', 'Use `allkeys-random` for everything', 'Disable TTL', 'Run `UNLINK *`'], ans: 0, exp: 'Evicting a brute-force IP’s rate-limit key early bypasses security throttling!' },
          { q: 'Best command to monitor Redis commands/latency spikes live only briefly during debugging (remember `MONITOR` adds CPU cost!)?', opts: ['`SLOWLOG GET 10` (lightweight ring buffer always safe in prod!)', 'Leave `MONITOR` running 24/7 in prod', 'Run `KEYS *` every second', '`FLUSHALL`'], ans: 0, exp: '`SLOWLOG GET` incurs near-zero overhead compared to `MONITOR`!' }
        ]
      }
    ]
  }
]);

const projects: ProjectItem[] = [
  {
    id: 'redis-proj-1',
    title: 'Redis Sorted-Set Top-K Leaderboard Simulator (JS)',
    difficulty: 'Beginner',
    overview: 'Simulate Redis `ZADD` and `ZREVRANGE` Sorted Set rankings for real-time learner XP leaderboards.',
    objectives: ['Sort unique member scores descending', 'Emit clean Top-K leaderboard output'],
    requiredConcepts: ['Redis ZSET', 'ZREVRANGE', 'O(log N) SkipList Ranking'],
    steps: ['Seed member XP scores', 'Sort descending by score', 'Join ordered top members'],
    sourceCode: `const board = [{ u: 'maya', xp: 320 }, { u: 'ali', xp: 540 }, { u: 'zoe', xp: 410 }];\nconsole.log(board.sort((a, b) => b.xp - a.xp).map(x => x.u).join(','));`,
    expectedResult: 'ali,zoe,maya',
    explanation: 'Models $O(\\log N)$ Redis Sorted Set rankings avoiding SQL table scans.',
    extensions: ['Use weekly keys (`lb:2026-W19`) with auto TTL', 'Compute exact `ZREVRANK` ties'],
    languageLabel: 'JavaScript'
  },
  {
    id: 'redis-proj-cache-ratelimit',
    title: 'Stampede-Safe Cache-Aside & Sliding Window Limiter',
    difficulty: 'Intermediate',
    overview: 'Combine TTL jitter + negative caching (`__NULL__`) with ZSET sliding-window rate limiting.',
    objectives: ['Add jittered TTLs and negative caching', 'Enforce sliding-window API rate limits'],
    requiredConcepts: ['Cache-Aside', 'Cache Penetration Defense', 'Sliding Window Rate Limit'],
    steps: ['Purge expired window entries', 'Block requests over threshold (`429`)', 'Negative-cache missing DB records cleanly'],
    sourceCode: `function checkWindow(stamps, now, winMs, limit) {\n  while (stamps.length && stamps[0] <= now - winMs) stamps.shift();\n  if (stamps.length >= limit) return '429';\n  stamps.push(now);\n  return 'OK:' + stamps.length;\n}\nconst s = [100, 200];\nconsole.log(checkWindow(s, 300, 500, 2), checkWindow(s, 650, 500, 2));`,
    expectedResult: '429 OK:2',
    explanation: 'Eliminates fixed-window boundary burst loopholes and database penetration.',
    extensions: ['Wrap inside atomic Redis Lua script', 'Add `{tenantId}` hash tags for Cluster'],
    languageLabel: 'JavaScript'
  },
  {
    id: 'redis-proj-lock-streams',
    title: 'Distributed Lua Lock & Streams PEL Engine',
    difficulty: 'Advanced',
    overview: 'Simulate `SET NX PX` mutex leases, atomic owner-token Lua unlocks, and Streams Pending Entries List cleanup.',
    objectives: ['Prevent non-owner workers from releasing foreign locks', 'Track & acknowledge Streams PEL tasks cleanly'],
    requiredConcepts: ['SET NX PX', 'Lua Owner Unlock', 'Redis Streams PEL & XACK'],
    steps: ['Acquire TTL-bounded lease', 'Verify wrong-token unlock returns `0`', 'Acknowledge Streams work via `XACK`'],
    sourceCode: `function runLock() {\n  const locks = new Map();\n  locks.set('job', { tok: 't1', exp: 150 });\n  const unlock = (k, tok) => (locks.get(k)?.tok === tok ? (locks.delete(k), 1) : 0);\n  console.log('bad:', unlock('job', 't2'), 'good:', unlock('job', 't1'));\n}\nrunLock();`,
    expectedResult: 'bad: 0 good: 1',
    explanation: 'Guarantees safe mutual exclusion and crash-resilient job delivery.',
    extensions: ['Separate `noeviction` AOF instance from `allkeys-lfu` cache', 'Add `XAUTOCLAIM` stale worker recovery'],
    languageLabel: 'JavaScript'
  }
];

export const batch5RedisCourse = {
  modules,
  projects
};
