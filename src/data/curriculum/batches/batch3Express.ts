import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch3ExpressCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('JavaScript', 'js', [
    {
      id: 'exp-m1-middleware-routing',
      title: 'Module 1: Middleware Pipeline, Express 5 Routing & Request Anatomy',
      description: 'Master middleware next() onion execution, Router modularity, route/query param order, body limits, Express 5 built-in async error forwarding, and clean 404/405 responses.',
      topics: [
        {
          id: 'exp-middleware',
          title: 'Middleware Chain (`req, res, next`), Order & Onion Timing Hooks',
          chapterTitle: 'Chapter 1: Express Middleware & Routing',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['Top-to-bottom registration order', 'Calling return next() vs dangling headers', 'Measuring res.on("finish") response duration', 'Global vs path-mounted app.use'],
          shortSummary: 'Wire middleware strictly in deliberate order (`requestId -> helmet -> cors -> json -> routes -> errorHandler`) and always `return` after `res.json()` or `next()`.',
          whyImportant: 'Forgetting `return` inside `if (!ok) res.status(401).json(...); next();` throws `ERR_HTTP_HEADERS_SENT` crashes after sending responses twice!',
          realWorldUse: 'Request duration logging, correlation IDs, authentication guards, and JSON parsing.',
          explanation: [
            'Express executes `app.use(...)` middlewares strictly sequentially in exact registration order until one ends the response OR passes control via `next()`.',
            'Always subscribe to `res.on("finish", ...)` at entry middleware to measure accurate total server response duration without monkey-patching `res.end`!'
          ],
          howItWorks: 'Notice `errorMiddleware(err, req, res, next)` MUST declare ALL 4 parameters (`err, req, res, next`)—Express detects 4-arg functions explicitly as error handlers!',
          syntax: `app.use((req, res, next) => {\n  if (!req.headers.authorization) return res.status(401).json({ error: 'Unauthorized' });\n  return next();\n});`,
          keyRules: ['Register middleware strictly BEFORE routes that depend on it (e.g. `express.json()` above `POST` routes).', 'Always write `return res.json(...)` so subsequent code never accidentally calls `next()`.'],
          commonMistakes: ['Putting `app.use(express.json())` AFTER `app.post("/items", ...)` leaves `req.body === undefined` cleanly!', 'Calling `res.status(401).json(...)` WITHOUT `return`, letting execution fall through into `next()` (`ERR_HTTP_HEADERS_SENT`)!'],
          terminology: [
            { term: 'ERR_HTTP_HEADERS_SENT', definition: 'Runtime Express crash triggered when code tries sending a second response or header after already ending the response.' },
            { term: '4-Arity Error Middleware', definition: 'Express function signature `(err, req, res, next)` exclusively invoked when `next(err)` or async errors reject.' }
          ],
          code: `function runMiddlewarePipeline(middlewares, req) {\n  const trace = [];\n  let idx = 0;\n  function next(err) {\n    if (err) { trace.push('ERR:' + err); return; }\n    const fn = middlewares[idx++];\n    if (fn) fn(req, next, trace);\n  }\n  next();\n  return trace;\n}\nconst stack = [\n  (r, next, tr) => { tr.push('logger'); next(); },\n  (r, next, tr) => { if (!r.auth) { tr.push('401_STOP'); return; } next(); },\n  (r, next, tr) => { tr.push('controller'); }\n];\nconsole.log('guest:', runMiddlewarePipeline(stack, { auth: false }).join(' -> '));\nconsole.log('user:', runMiddlewarePipeline(stack, { auth: true }).join(' -> '));`,
          expectedOutput: 'guest: logger -> 401_STOP\nuser: logger -> controller',
          lineByLine: [
            { line: "if (!r.auth) { tr.push('401_STOP'); return; }", explanation: 'Early return stops pipeline cleanly without double-sending headers.' }
          ],
          exercise: {
            title: 'Short-Circuit Auth Guard Middleware',
            question: 'Simulate `[reqId -> auth -> route]` execution from `stdin` (`true` -> `reqId->auth->route`, `false` -> `reqId->401`) ensuring clean early return.',
            requirements: ['Short-circuit immediately cleanly on missing auth', 'Avoid continuing into `route` when unauthenticated'],
            starterCode: `function runPipeline(authed) {\n  // TODO\n}\nconsole.log(runPipeline((stdin || 'false').trim() === 'true'));`,
            hint: 'Return `authed ? "reqId->auth->route" : "reqId->401"`.',
            testCases: [
              { input: 'false', expectedOutput: 'reqId->401' },
              { input: 'true', expectedOutput: 'reqId->auth->route' }
            ],
            solutionCode: `function runPipeline(authed) {\n  const steps = ['reqId'];\n  if (!authed) { steps.push('401'); return steps.join('->'); }\n  steps.push('auth', 'route');\n  return steps.join('->');\n}\nconsole.log(runPipeline((stdin || 'false').trim() === 'true'));`,
            solutionExplanation: 'Prevents `ERR_HTTP_HEADERS_SENT` bugs cleanly by returning immediately after sending 401.'
          },
          mcqs: [
            { q: 'Why does omitting the unused 4th `next` parameter (`app.use((err, req, res) => ...)`) break Express global error handling?', opts: ['Syntax crash', 'Express inspects `fn.length === 4` to detect error middleware—3-arg functions execute as regular `(req, res, next)` middleware instead!', 'Slow JS', 'Drops cookies'], ans: 1, exp: 'Always include all 4 parameters `(err, req, res, _next)` even if `_next` stays unused cleanly!' },
            { q: 'Classic Express crash triggered when writing `if (!token) res.status(401).json({ err: "No" }); next();` (missing `return`)?', opts: ['404 Not Found', '`Error [ERR_HTTP_HEADERS_SENT]: Cannot set headers after they are sent to the client`!', 'Infinite loop', 'CORS fail'], ans: 1, exp: 'Write `return res.status(401)...` cleanly to exit handler execution immediately.' },
            { q: 'Why does `app.post("/items", handler)` see `req.body === undefined` when `app.use(express.json())` is placed at the bottom of `app.js`?', opts: ['Missing Helmet', 'Express matches middleware purely top-to-bottom—body parsers MUST mount BEFORE route handlers!', 'CORS error', 'Wrong port'], ans: 1, exp: 'Order matters cleanly across Express registrations.' },
            { q: 'Clean event hook on Express `res` firing accurately when response bytes finish writing—great for measuring `durationMs`?', opts: ['`req.on("data")`', '`res.on("finish", ...)`!', '`res.on("open")`', '`app.on("done")`'], ans: 1, exp: 'Zero brittle monkey-patching of `res.send` required cleanly.' },
            { q: 'Safe limit option ALWAYS recommended inside `app.use(express.json({ ... }))`?', opts: ['`limit: "100mb"`', 'Explicit small cap like `express.json({ limit: "100kb" })` (or `"1mb"`) stopping giant OOM DoS bodies cleanly!', '`strict: false`', '`inflate: false`'], ans: 1, exp: 'Remember Express default `100kb` already protects cleanly—only widen sparingly when truly required!' }
          ]
        },
        {
          id: 'exp-routers-params',
          title: '`express.Router()`, Route Precedence, `mergeParams` & Clean REST Paths',
          chapterTitle: 'Chapter 1: Express Middleware & Routing',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['Modular /api/v1/tracks Router splitting', 'Static /tracks/featured BEFORE /:slug!', 'mergeParams: true on nested child routers', 'Catch-all 404 handler placement'],
          shortSummary: 'Organize domain routes cleanly inside `express.Router()`, put specific static endpoints (`/tracks/featured`) ABOVE parameterized `:slug`, and enable `mergeParams: true` on nested routers.',
          whyImportant: 'Nesting `/tracks/:trackId/topics` into a child `topicsRouter` loses `req.params.trackId` silently (`undefined`) unless `{ mergeParams: true }` is set on the child router!',
          realWorldUse: 'Versioned `/api/v1/...` endpoints, nested resource routers (`/orgs/:orgId/members`), and clean 404 boundaries.',
          explanation: [
            'Route matching evaluates top-to-bottom: place static `router.get("/me", ...)` BEFORE dynamic `router.get("/:id", ...)`—otherwise `GET /users/me` runs `/:id` with `id = "me"`!',
            'Child routers mounted inside parent parameterized mounts (`tracksRouter.use("/:trackId/topics", topicsRouter)`) MUST specify `express.Router({ mergeParams: true })` so `req.params.trackId` stays visible!'
          ],
          howItWorks: 'Notice Express 5 drops un-escaped inline regexes and ambiguous wildcard `*` strings in path patterns in favor of explicit named wildcards (`*splat` / `{/*splat}`).',
          syntax: `const topicsRouter = express.Router({ mergeParams: true });\ntracksRouter.use('/:trackId/topics', topicsRouter);`,
          keyRules: ['Enable `{ mergeParams: true }` on every nested Express Router reading parent `:id` params.', 'Order exact static routes (`/me`, `/featured`) strictly ABOVE `:param` dynamic routes.'],
          commonMistakes: ['Putting `router.get("/:id", ...)` BEFORE `router.get("/featured", ...)` captures `"featured"` as an ID and throws 404/DB errors!', 'Forgetting `mergeParams: true` makes `req.params.trackId` silently `undefined` inside nested routes.'],
          terminology: [
            { term: 'mergeParams: true', definition: 'Router option preserving parent mount `:param` values inside nested child `express.Router()` handlers.' },
            { term: 'Route Shadowing', definition: 'Bug where an earlier `/:id` catch parameter intercepts specific static paths registered below it.' }
          ],
          code: `function matchExpressRoute(routes, method, url) {\n  for (const r of routes) {\n    if (r.method !== method) continue;\n    if (r.pattern === url) return { handler: r.name, params: {} };\n    if (r.pattern.includes(':id')) {\n      const prefix = r.pattern.split('/:id')[0];\n      if (url.startsWith(prefix + '/')) return { handler: r.name, params: { id: url.slice(prefix.length + 1) } };\n    }\n  }\n  return { handler: '404_NOT_FOUND' };\n}\nconst table = [{ method: 'GET', pattern: '/users/me', name: 'getProfile' }, { method: 'GET', pattern: '/users/:id', name: 'getUserById' }];\nconsole.log('/users/me:', JSON.stringify(matchExpressRoute(table, 'GET', '/users/me')));\nconsole.log('/users/42:', JSON.stringify(matchExpressRoute(table, 'GET', '/users/42')));`,
          expectedOutput: '/users/me: {"handler":"getProfile","params":{}}\n/users/42: {"handler":"getUserById","params":{"id":"42"}}',
          lineByLine: [
            { line: '/users/me listed FIRST before /users/:id', explanation: 'Prevents `:id` from shadowing exact `/users/me` requests cleanly.' }
          ],
          exercise: {
            title: 'Route Shadowing & mergeParams Auditor',
            question: 'Write `routeOrderOk(staticIdx, paramIdx, nestedHasMerge)` returning `"OK"` strictly when `staticIdx < paramIdx && nestedHasMerge`, else `"BUG"` (`stdin`: `0:1:true` -> `OK`).',
            requirements: ['Verify static route sits BEFORE dynamic `:param` route', 'Verify nested child router enables `mergeParams`'],
            starterCode: `function routeOrderOk(sIdx, pIdx, hasMerge) {\n  // TODO\n}\nconst [s, p, m] = (stdin || '0:1:true').trim().split(':');\nconsole.log(routeOrderOk(Number(s), Number(p), m === 'true'));`,
            hint: 'Return `sIdx < pIdx && hasMerge ? "OK" : "BUG"`.',
            testCases: [
              { input: '0:1:true', expectedOutput: 'OK' },
              { input: '2:1:true', expectedOutput: 'BUG' },
              { input: '0:1:false', expectedOutput: 'BUG' }
            ],
            solutionCode: `function routeOrderOk(sIdx, pIdx, hasMerge) {\n  return sIdx < pIdx && hasMerge ? 'OK' : 'BUG';\n}\nconst [s, p, m] = (stdin || '0:1:true').trim().split(':');\nconsole.log(routeOrderOk(Number(s), Number(p), m === 'true'));`,
            solutionExplanation: 'Prevents common dynamic route shadowing and dropped parent params.'
          },
          mcqs: [
            { q: 'Why does `GET /tracks/featured` call `getTrackBySlug("featured")` instead of the `/featured` handler if routes register `:slug` first?', opts: ['Wrong HTTP method', 'Express executes routes strictly in top-to-bottom registration order—register `/tracks/featured` BEFORE `/tracks/:slug`!', 'Case sensitive', 'Needs JSON'], ans: 1, exp: 'Specific static routes always precede dynamic param patterns.' },
            { q: 'Why is `req.params.orgId` `undefined` inside `membersRouter` mounted via `orgsRouter.use("/:orgId/members", membersRouter)`?', opts: ['No params in Router', 'Child routers isolate `req.params` by default unless created with `express.Router({ mergeParams: true })`!', 'Missing JSON', 'Express 4 only'], ans: 1, exp: '`{ mergeParams: true }` inherits parent mount params cleanly.' },
            { q: 'Breaking change in Express 5 wildcard syntax replacing old `app.get("*", ...)`?', opts: ['Uses `**`', 'Express 5 requires named path-to-regexp wildcards like `app.get("/{*splat}", ...)` cleanly avoiding anonymous ReDoS wildcards!', 'Removed wildcards completely', 'Must use regex'], ans: 1, exp: 'Check wildcard syntax before bumping Express 4 -> Express 5.' },
            { q: 'Where MUST an Express catch-all 404 middleware (`(req, res) => res.status(404).json(...)`) sit inside `app.js`?', opts: ['Line 1 at top', 'AFTER all API/static routes and strictly BEFORE the 4-argument `(err, req, res, next)` error handler!', 'After error handler', 'Inside `cors`'], ans: 1, exp: 'Notice unmatched 404s are NOT thrown errors—they simply fall past the bottom route.' },
            { q: 'Why call `router.param("trackId", loadTrack)` cleanly when 6 endpoints inside `tracksRouter` validate `:trackId`?', opts: ['Skips HTTP', 'Runs lookup/validation middleware ONCE per request cleanly whenever `:trackId` appears in that router!', 'Adds caching automatically', 'Forces GET'], ans: 1, exp: 'DRY pre-loader avoiding duplicate lookup boilerplate in every sub-route.' }
          ]
        },
        {
          id: 'exp-async-errors',
          title: 'Async Error Handling (`Express 5` Native vs `asyncHandler`), 404s & Global Responder',
          chapterTitle: 'Chapter 1: Express Middleware & Routing',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Why Express 4 hangs silently on rejected async routes!', 'Express 5 native promise rejection forwarding', 'Clean Express 4 asyncHandler wrapper', 'Central 4-arg (err, req, res, next) formatter'],
          shortSummary: 'Forward rejected async Promise errors cleanly to your central `(err, req, res, next)` handler—upgrading to Express 5 native async support or wrapping Express 4 async routes with `asyncHandler`.',
          whyImportant: 'In Express 4, `app.get("/x", async (req, res) => { await db.fail(); })` hangs forever or crashes the whole server because Express 4 ignores returned Promises!',
          realWorldUse: 'Crash-proof REST endpoints, unified 400/404/500 JSON error formatting, and Express 5 upgrades.',
          explanation: [
            'Express 5 natively detects rejected Promises returned from `async` middleware/routes and automatically passes them to `next(err)`!',
            'On Express 4, ALWAYS wrap `async` route handlers in `const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);` (or try/catch calling `next(err)`).'
          ],
          howItWorks: 'Central error handlers map explicit domain `AppError(status, code)` to clean JSON while logging unknown 500 stacks internally without leaking DB secrets.',
          syntax: `// Express 4 wrapper (automatic in Express 5!):\nconst wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);`,
          keyRules: ['Wrap every Express 4 `async` route in `asyncHandler` / `.catch(next)`—or upgrade cleanly to Express 5.', 'Place one 4-arg `(err, req, res, _next)` error middleware LAST at app bottom.'],
          commonMistakes: ['Writing raw `async (req, res)` routes in Express 4 without `try/catch` hangs client HTTP sockets cleanly until browser timeout!', 'Checking `if (res.headersSent) return next(err)` omission cleanly breaks partially flushed SSE streams!'],
          terminology: [
            { term: 'Silent Async Hang (Express 4)', definition: 'Un-caught rejection inside Express 4 `async` handlers leaving responses hanging open permanently.' },
            { term: 'res.headersSent Guard', definition: 'Checking inside error handlers whether streaming headers already went out before attempting `res.status(500).json()`.' }
          ],
          code: `function dispatchAsyncRoute(expressVer, throwsAsync, hasWrapper) {\n  if (!throwsAsync) return '200_OK';\n  if (expressVer >= 5 || hasWrapper) return 'CAUGHT_BY_ERROR_MIDDLEWARE_JSON';\n  return 'HANGS_OR_CRASHES_UNHANDLED';\n}\nconsole.log('exp4 bare:', dispatchAsyncRoute(4, true, false));\nconsole.log('exp5 native:', dispatchAsyncRoute(5, true, false));`,
          expectedOutput: 'exp4 bare: HANGS_OR_CRASHES_UNHANDLED\nexp5 native: CAUGHT_BY_ERROR_MIDDLEWARE_JSON',
          lineByLine: [
            { line: 'expressVer >= 5 || hasWrapper', explanation: 'Shows Express 5 native Promise error forwarding vs Express 4 explicit wrapper requirement.' }
          ],
          exercise: {
            title: 'Express Async Safety & headersSent Gate',
            question: 'Return `"CAUGHT_JSON"` if `(ver >= 5 || wrapped) && !headersSent`, `"STREAM_ABORT"` if `headersSent`, else `"UNHANDLED"` (`stdin`: `4:false:false`).',
            requirements: ['Check `headersSent` cleanly before formatting JSON errors', 'Distinguish Express 4 vs 5 async Promise forwarding'],
            starterCode: `function asyncSafety(ver, wrapped, headersSent) {\n  // TODO\n}\nconst [v, w, h] = (stdin || '4:false:false').trim().split(':');\nconsole.log(asyncSafety(Number(v), w === 'true', h === 'true'));`,
            hint: 'Return `"STREAM_ABORT"` first if `headersSent`; else check `ver >= 5 || wrapped`.',
            testCases: [
              { input: '4:false:false', expectedOutput: 'UNHANDLED' },
              { input: '5:false:false', expectedOutput: 'CAUGHT_JSON' },
              { input: '5:true:true', expectedOutput: 'STREAM_ABORT' }
            ],
            solutionCode: `function asyncSafety(ver, wrapped, headersSent) {\n  if (headersSent) return 'STREAM_ABORT';\n  return ver >= 5 || wrapped ? 'CAUGHT_JSON' : 'UNHANDLED';\n}\nconst [v, w, h] = (stdin || '4:false:false').trim().split(':');\nconsole.log(asyncSafety(Number(v), w === 'true', h === 'true'));`,
            solutionExplanation: 'Prevents Express 4 unhandled Promise hangs and `ERR_HTTP_HEADERS_SENT` double-write errors.'
          },
          mcqs: [
            { q: 'Big ergonomic upgrade shipping out-of-the-box in Express 5 vs Express 4?', opts: ['Added jQuery', 'Express 5 automatically catches rejected Promises from `async` route/middleware functions and calls `next(err)` cleanly!', 'Removed JSON', 'Disabled `Router`'], ans: 1, exp: 'Eliminates `express-async-errors` patches and repetitive `try { ... } catch (e) { next(e); }` wrappers!' },
            { q: 'Why write `if (res.headersSent) return next(err);` at line 1 of a custom Express error handler?', opts: ['Faster SQL', 'If a response already started streaming SSE/file chunks before throwing, calling `res.status(500).json()` crashes—delegate cleanly to Express default close cleanup!', 'Skips 404', 'Adds CORS'], ans: 1, exp: 'Official Express docs defensive error handler rule.' },
            { q: 'What Express 5 breaking change affects `req.query` (`?tag=a`) cleanly compared to Express 4?', opts: ['No query params', 'Express 5 sets `req.query` as a getter parsed strictly by `"simple"` query parser by default (blocking accidental deep nested prototype objects unless `"extended"` configured)!', 'Deletes cookies', 'Needs `body-parser`'], ans: 1, exp: 'Safer default against deeply nested query payload abuse!' },
            { q: 'What happens in Express 4 if an `async` handler writes `throw new AppError(404, "Missing")` WITHOUT `try/catch` or `asyncHandler`?', opts: ['Sends 404 JSON', 'Express 4 leaves HTTP socket hanging silently or crashes the process cleanly via `unhandledRejection`!', 'Sends 200', 'Redirects'], ans: 1, exp: 'Wrap all Express 4 async routes consistently!' },
            { q: 'Notice Express 5 `res.send(status)` removal: clean replacement for old `res.send(404)`?', opts: ['`res.code(404)`', 'Explicit chained `res.sendStatus(404)` or `res.status(404).json({ ... })`!', '`res.err(404)`', '`res.end(404)`'], ans: 1, exp: 'Makes numeric status vs integer string intent unambiguous.' }
          ]
        },
        {
          id: 'exp-security-helmet',
          title: 'Security Hardening: `helmet`, Strict `cors`, `hpp` & `trust proxy`',
          chapterTitle: 'Chapter 1: Express Middleware & Routing',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Disabling x-powered-by fingerprint', 'Allow-list CORS with credentials rule', 'Never combine origin: * with credentials: true!', 'Exact trust proxy hop counts cleanly'],
          shortSummary: 'Lock down Express HTTP headers with `helmet()`, configure explicit allow-listed CORS origins cleanly, disable `x-powered-by`, and set exact `app.set("trust proxy", 1)` behind load balancers.',
          whyImportant: 'Setting `cors({ origin: true, credentials: true })` reflects EVERY malicious website’s `Origin` back with `Access-Control-Allow-Credentials: true`, letting evil domains read authenticated API responses!',
          realWorldUse: 'Hardened SaaS APIs behind Vercel/Cloudflare/Nginx load balancers.',
          explanation: [
            'Use `app.disable("x-powered-by")` + `app.use(helmet())` early at top of `app.js` to set CSP, `nosniff`, `Referrer-Policy`, and `frame-ancestors` safely.',
            'NEVER pass `{ origin: "*", credentials: true }` OR blind `origin: (o, cb) => cb(null, true)` on credentialed APIs—validate `origin` strictly against an explicit allow-list (`["https://codepulse.dev"]`)!'
          ],
          howItWorks: 'Setting `app.set("trust proxy", 1)` behind one load balancer lets `req.ip` and `req.secure` read genuine client IP/HTTPS cleanly WITHOUT letting external users spoof arbitrary `X-Forwarded-For` hops (`trust proxy: true` blindly trusts all headers!).',
          syntax: `app.set('trust proxy', 1); // behind 1 proxy hop (Nginx/ALB)\napp.use(helmet());\napp.use(cors({ origin: ['https://codepulse.dev'], credentials: true }));`,
          keyRules: ['Set explicit `app.set("trust proxy", 1)` hop counts behind proxies—avoid blanket `trust proxy: true`.', 'Validate CORS origins strictly against allow-listed domains when `credentials: true`.'],
          commonMistakes: ['`app.set("trust proxy", true)` lets any client forge `X-Forwarded-For: 1.2.3.4` to bypass `express-rate-limit`!', 'Putting `origin: true, credentials: true` exposes authenticated cookie APIs cross-site!'],
          terminology: [
            { term: 'Reflected Origin CORS Bug', definition: 'Setting `cors({ origin: true, credentials: true })`, allowing ANY malicious domain to make credentialed cross-origin reads.' },
            { term: 'Exact trust proxy Hop', definition: 'Configuring `app.set("trust proxy", 1)` so solely the closest verified proxy hop determines `req.ip`.' }
          ],
          code: `const ALLOWED_ORIGINS = new Set(['https://codepulse.dev', 'https://app.codepulse.dev']);\nfunction evalCorsPolicy(origin, withCredentials) {\n  if (!origin) return { allow: true, header: 'none' };\n  if (!ALLOWED_ORIGINS.has(origin)) return { allow: false, status: 403 };\n  return { allow: true, allowOrigin: origin, allowCredentials: withCredentials };\n}\nconsole.log('evil:', JSON.stringify(evalCorsPolicy('https://evil.example', true)));\nconsole.log('app:', JSON.stringify(evalCorsPolicy('https://codepulse.dev', true)));`,
          expectedOutput: 'evil: {"allow":false,"status":403}\napp: {"allow":true,"allowOrigin":"https://codepulse.dev","allowCredentials":true}',
          lineByLine: [
            { line: 'ALLOWED_ORIGINS.has(origin)', explanation: 'Enforces exact origin allow-list before enabling `Access-Control-Allow-Credentials`.' }
          ],
          exercise: {
            title: 'CORS Origin Allow-List & Proxy Validator',
            question: 'Write `corsGate(origin, trustVal)` returning `"BLOCK_CORS"` if origin not `"https://codepulse.dev"`, `"BAD_PROXY"` if `trustVal === "true"`, else `"SAFE"` (`stdin`).',
            requirements: ['Allow strictly explicit production origin', 'Reject insecure blanket `trust proxy = true`'],
            starterCode: `function corsGate(origin, trust) {\n  // TODO\n}\nconst [o, t] = (stdin || 'https://codepulse.dev|1').trim().split('|');\nconsole.log(corsGate(o, t));`,
            hint: 'Reject non-matching origin first, then check `trust === "true"`.',
            testCases: [
              { input: 'https://evil.com|1', expectedOutput: 'BLOCK_CORS' },
              { input: 'https://codepulse.dev|true', expectedOutput: 'BAD_PROXY' },
              { input: 'https://codepulse.dev|1', expectedOutput: 'SAFE' }
            ],
            solutionCode: `function corsGate(origin, trust) {\n  if (origin !== 'https://codepulse.dev') return 'BLOCK_CORS';\n  if (trust === 'true') return 'BAD_PROXY';\n  return 'SAFE';\n}\nconst [o, t] = (stdin || 'https://codepulse.dev|1').trim().split('|');\nconsole.log(corsGate(o, t));`,
            solutionExplanation: 'Prevents reflected-origin credential leaks and spoofed `X-Forwarded-For` proxy rate-limit bypasses.'
          },
          mcqs: [
            { q: 'Severe security flaw in `app.use(cors({ origin: true, credentials: true }))` on an Express backend with cookie sessions?', opts: ['Blocks Safari', 'Reflects ANY attacker site’s `Origin` back with `Access-Control-Allow-Credentials: true`, letting malicious JS read user data cross-site!', 'Breaks GETs', 'Disables preflight'], ans: 1, exp: 'Explicitly allow-list exact trusted frontend origins!' },
            { q: 'Why does `express-rate-limit` warn loudly if you write `app.set("trust proxy", true)` in production?', opts: ['Slows CPU', '`true` blindly trusts spoofable client `X-Forwarded-For` headers—specify exact proxy hop count (`1` behind single Nginx/ALB) or subnet!', 'No HTTPS', 'Breaks cookies'], ans: 1, exp: 'Prevents trivial rate-limit bypass via header spoofing.' },
            { q: 'What header does `helmet()` automatically configure/strip right alongside CSP, HSTS, and `X-Content-Type-Options`?', opts: ['`Content-Type`', 'Strips `X-Powered-By: Express` cleanly!', '`Authorization`', '`Accept`'], ans: 1, exp: 'Reduces noisy server version fingerprinting cleanly.' },
            { q: 'Remember HTTP Parameter Pollution (`?sort=name&sort=email`) in Express when `req.query.sort` arrives as an ARRAY `["name", "email"]`?', opts: ['Always string', 'Calling `req.query.sort.toLowerCase()` throws `TypeError` 500 unless validated via schema (`typeof x === "string"` or Zod)!', 'Auto joins string', 'Ignored by Node'], ans: 1, exp: 'Strict Zod/Valibot query schemas prevent array-param crashes effortlessly!' },
            { q: 'Wait—does CORS block `curl`, Postman, or Python server scripts from calling your Express API?', opts: ['Yes stops curl completely', 'No! CORS is strictly a BROWSER same-origin policy—ALWAYS enforce server session/JWT/API-key auth cleanly regardless of CORS!', 'Blocks HTTPS only', 'Needs Helmet'], ans: 1, exp: 'CORS protects logged-in browsers, never acting as API authentication!' }
          ]
        },
        {
          id: 'exp-auth-jwt',
          title: 'Authentication: Signed `HttpOnly` Cookies vs JWT, Refresh Rotation & RBAC',
          chapterTitle: 'Chapter 1: Express Middleware & Routing',
          difficulty: 'Intermediate',
          estimatedMinutes: 22,
          subtopics: ['HttpOnly cookies vs localStorage JWT XSS safety', 'Explicit algorithm verify (block "none" alg!)', 'Role-Based requireRole("admin") guard', 'Refresh token reuse detection'],
          shortSummary: 'Store auth tokens inside `HttpOnly; Secure; SameSite=Lax` cookies rather than JS-readable `localStorage`, pin exact JWT verification algorithms, and compose clean `requireRole("admin")` guards.',
          whyImportant: 'Calling `jwt.verify(tok, secret)` WITHOUT pinning `{ algorithms: ["HS256"] }` historically suffered algorithm-confusion exploits—and keeping tokens in `localStorage` leaks them to any single XSS!',
          realWorldUse: 'Admin Studio auth gates, multi-role SaaS APIs, and OAuth refresh token flows.',
          explanation: [
            'Verify JWTs cleanly pinning `{ algorithms: ["HS256"] }` (or `RS256`), checking issuer (`iss`) and audience (`aud`), and keeping access tokens short-lived (`15m`).',
            'Separate authentication middleware (`requireAuth` -> 401 when missing/expired token) cleanly from authorization middleware (`requireRole("admin")` -> 403 when logged-in user lacks permission!).'
          ],
          howItWorks: 'Route composition reads crisply: `router.delete("/tracks/:id", requireAuth, requireRole("admin"), asyncHandler(deleteTrack));`!',
          syntax: `const requireRole = (...roles) => (req, res, next) => {\n  if (!req.user) return res.status(401).json({ error: 'Login required' });\n  if (!roles.includes(req.user.role)) return res.status(403).json({ error: 'Forbidden' });\n  return next();\n};`,
          keyRules: ['Separate `401 Unauthorized` (unauthenticated) from `403 Forbidden` (insufficient role/ownership).', 'Always specify explicit `{ algorithms: ["HS256"] }` in JWT verification and keep tokens in `HttpOnly` cookies where possible!'],
          commonMistakes: ['Allowing JWT `"alg": "none"` or trusting unverified `jwt.decode()` instead of `jwt.verify()`!!', 'Returning `200` on logout without clearing cookie options matching `path`/`sameSite` cleanly!'],
          terminology: [
            { term: '401 vs 403 Separation', definition: '`401` signals missing/invalid identity token; `403` signals known identity lacking permission or resource ownership.' },
            { term: 'Algorithm Pinning', definition: 'Explicitly restricting `jwt.verify` strictly to expected signing algorithms (`["HS256"]` or `["RS256"]`).' }
          ],
          code: `function authorizeExpressRoute(user, allowedRoles, alg) {\n  if (alg === 'none') return { status: 401, reason: 'REJECT_NONE_ALG' };\n  if (!user) return { status: 401, reason: 'NO_SESSION' };\n  if (!allowedRoles.includes(user.role)) return { status: 403, reason: 'INSUFFICIENT_ROLE' };\n  return { status: 200, reason: 'AUTHORIZED' };\n}\nconsole.log('alg none:', JSON.stringify(authorizeExpressRoute({ role: 'admin' }, ['admin'], 'none')));\nconsole.log('student:', JSON.stringify(authorizeExpressRoute({ role: 'student' }, ['admin'], 'HS256')));\nconsole.log('admin:', JSON.stringify(authorizeExpressRoute({ role: 'admin' }, ['admin'], 'HS256')));`,
          expectedOutput: 'alg none: {"status":401,"reason":"REJECT_NONE_ALG"}\nstudent: {"status":403,"reason":"INSUFFICIENT_ROLE"}\nadmin: {"status":200,"reason":"AUTHORIZED"}',
          lineByLine: [
            { line: "alg === 'none'", explanation: 'Blocks forged unsigned JWT payloads immediately ahead of role checks.' },
            { line: '!allowedRoles.includes(user.role) -> 403', explanation: 'Prevents normal logged-in users accessing Admin Studio mutations!' }
          ],
          exercise: {
            title: 'Express RBAC & JWT Algorithm Guard',
            question: 'Evaluate `alg|userRole|requiredRole` from `stdin` (`none|admin|admin` -> `401`, `HS256|none|admin` -> `401`, `HS256|user|admin` -> `403`, `HS256|admin|admin` -> `200`).',
            requirements: ['Reject `"none"` algorithm tokens cleanly with `401`', 'Distinguish `401` (missing user) vs `403` (role mismatch)'],
            starterCode: `function rbacCheck(alg, userRole, reqRole) {\n  // TODO\n}\nconst [a, u, r] = (stdin || 'HS256|user|admin').trim().split('|');\nconsole.log(rbacCheck(a, u, r));`,
            hint: 'Return `401` if `alg !== "HS256" || userRole === "none"`, `403` if `userRole !== reqRole`, else `200`.',
            testCases: [
              { input: 'none|admin|admin', expectedOutput: '401' },
              { input: 'HS256|user|admin', expectedOutput: '403' },
              { input: 'HS256|admin|admin', expectedOutput: '200' }
            ],
            solutionCode: `function rbacCheck(alg, userRole, reqRole) {\n  if (alg !== 'HS256' || userRole === 'none') return 401;\n  if (userRole !== reqRole) return 403;\n  return 200;\n}\nconst [a, u, r] = (stdin || 'HS256|user|admin').trim().split('|');\nconsole.log(rbacCheck(a, u, r));`,
            solutionExplanation: 'Enforces pinned cryptographic verification AND distinct 401/403 authorization status codes cleanly.'
          },
          mcqs: [
            { q: 'Deadly mistake when reading a JWT via `jwt.decode(token)` inside auth middleware instead of `jwt.verify(token, secret, { algorithms: ["HS256"] })`?', opts: ['Slower parse', '`jwt.decode()` NEVER verifies cryptographic signatures—anyone can forge `{"role":"admin"}` Base64 JSON and bypass auth completely!', 'Clears cookies', 'Fails CORS'], ans: 1, exp: 'Also pin `{ algorithms: ["HS256"] }` explicitly cleanly!' },
            { q: 'Why store JWT/session tokens in `HttpOnly; Secure; SameSite=Lax` cookies instead of `localStorage` for browser web apps?', opts: ['Smaller size', 'If a minor XSS script executes, attackers CANNOT read `HttpOnly` cookies via `document.cookie`, whereas `localStorage` leaks immediately!', 'Faster JSON', 'Needed for GET'], ans: 1, exp: 'Remember to pair cookies cleanly with `SameSite=Lax` + CSRF origin protections!' },
            { q: 'Exact HTTP status distinction: user sends NO token (`401` vs `403`) vs user sends valid Student token hitting Admin endpoint?', opts: ['Both `404`', 'Missing/bad token -> `401 Unauthorized`; valid logged-in Student lacking Admin permission -> `403 Forbidden`!', 'Both `400`', 'Reverse them'], ans: 1, exp: 'Clear REST semantics guide client refresh/redirect behavior properly.' },
            { q: 'Why does calling `res.clearCookie("cp_session")` sometimes FAIL silently to clear a cookie in Chrome?', opts: ['Chrome bug', 'If cookie was created with `{ httpOnly: true, sameSite: "lax", path: "/api" }`, `clearCookie` MUST pass matching `path` and attributes!', 'Missing restart', 'Need GET'], ans: 1, exp: 'Pass identical cookie options (excluding `maxAge`/`expires`) into `clearCookie`.' },
            { q: 'Resource ownership bug ("IDOR") in `router.delete("/notes/:id", requireAuth, deleteNote)`?', opts: ['Missing Helmet', 'Middleware checks `req.user` exists, yet handler deletes `WHERE id = req.params.id` WITHOUT scoping `AND user_id = req.user.id`!', 'Slow SQL', 'Missing `.json()`'], ans: 1, exp: 'Always scope mutations by BOTH record ID AND `req.user.id` cleanly!' }
          ]
        },
        {
          id: 'exp-testing-logging',
          title: 'Testing Express APIs with `supertest` / `fetch`, Exported `app` & Logging',
          chapterTitle: 'Chapter 1: Express Middleware & Routing',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Separating createApp() from app.listen()', 'Zero EADDRINUSE conflicts in CI tests', 'Asserting 200/400/401/403/404 paths', 'Request logging redaction'],
          shortSummary: 'Export pure `app` / `createApp()` separately from `server.ts` (`app.listen(...)`) so Supertest/Node integration tests exercise real Express middlewares & routes with zero bound port conflicts.',
          whyImportant: 'Calling `app.listen(3000)` directly inside `app.js` triggers `EADDRINUSE` crashes the instant two test files import `app` in parallel!',
          realWorldUse: 'Fast CI API integration suites verifying auth guards, validation 400s, and RBAC 403s.',
          explanation: [
            'Split `src/app.js` (builds & exports `createApp()` Express instance without listening!) from `src/server.js` (imports `app`, binds port, handles `SIGTERM`).',
            'Integration specs simply call `await request(createApp()).post("/api/tracks").send(...)`—Supertest spins up an isolated ephemeral `port 0` socket per request cleanly and tears down automatically!'
          ],
          howItWorks: 'Because `createApp({ db })` constructs fresh testable Express graphs cleanly per test, integration assertions catch middleware ordering bugs, broken CORS headers, and 401/403 leaks reliably.',
          syntax: `// app.js -> export function createApp() { const app = express(); ... return app; }\n// test.js -> await request(createApp()).get('/api/health').expect(200);`,
          keyRules: ['Keep `app.listen()` strictly out of `app.js`—export `createApp()` cleanly for Supertest / `node:test`.', 'Test BOTH happy `200/201` paths AND unhappy `400`, `401`, `403`, and `404` boundaries!'],
          commonMistakes: ['Putting `app.listen(3000)` at top level of `app.js` throws `EADDRINUSE` across parallel Vitest/`node:test` runs!', 'Writing API tests that only test `200 OK` while skipping auth rejection (`401`/`403`) assertions cleanly!'],
          terminology: [
            { term: 'Ephemeral Port 0', definition: 'Supertest binding port `0` temporarily per HTTP assertion so concurrent test suites never collide on ports.' },
            { term: 'createApp() Factory', definition: 'Pure Express app builder cleanly decoupling middleware wiring from network port startup.' }
          ],
          code: `function runExpressSuiteCheck(routeMatrix) {\n  const allPassed = routeMatrix.every((c) => c.actualStatus === c.expectedStatus);\n  return { casesRun: routeMatrix.length, passed: allPassed };\n}\nconsole.log(JSON.stringify(runExpressSuiteCheck([\n  { name: 'GET /health', expectedStatus: 200, actualStatus: 200 },\n  { name: 'POST /admin (guest)', expectedStatus: 401, actualStatus: 401 },\n  { name: 'DELETE /admin (student)', expectedStatus: 403, actualStatus: 403 }\n])));`,
          expectedOutput: '{"casesRun":3,"passed":true}',
          lineByLine: [
            { line: 'c.actualStatus === c.expectedStatus', explanation: 'Verifies happy 200 AND auth/RBAC 401/403 status boundaries together in CI.' }
          ],
          exercise: {
            title: 'Express Test Separation Guard',
            question: 'Write `canTestInParallel(callsListenOnImport, testsAuthFailures)` returning `"CI_READY"` ONLY if `!callsListenOnImport && testsAuthFailures`, else `"FIX_TESTS"` (`stdin`: `false:true`).',
            requirements: ['Ensure `app.js` avoids `app.listen` on import AND suite verifies 401/403 rejection', 'Read `bool:bool` cleanly from `stdin`'],
            starterCode: `function canTest(listensOnImport, checksAuth) {\n  // TODO\n}\nconst [l, a] = (stdin || 'false:true').trim().split(':');\nconsole.log(canTest(l === 'true', a === 'true'));`,
            hint: 'Return `!listensOnImport && checksAuth ? "CI_READY" : "FIX_TESTS"`.',
            testCases: [
              { input: 'false:true', expectedOutput: 'CI_READY' },
              { input: 'true:true', expectedOutput: 'FIX_TESTS' },
              { input: 'false:false', expectedOutput: 'FIX_TESTS' }
            ],
            solutionCode: `function canTest(listensOnImport, checksAuth) {\n  return !listensOnImport && checksAuth ? 'CI_READY' : 'FIX_TESTS';\n}\nconst [l, a] = (stdin || 'false:true').trim().split(':');\nconsole.log(canTest(l === 'true', a === 'true'));`,
            solutionExplanation: 'Prevents `EADDRINUSE` CI test failures and catches unguarded routes early.'
          },
          mcqs: [
            { q: 'Why do professional Express projects separate `src/app.js` (`export default app` or `createApp()`) from `src/server.js` (`app.listen(...)`)?', opts: ['Looks neat', 'Allows Supertest / `node:test` suites to import Express cleanly WITHOUT binding real port 3000 (`EADDRINUSE`) across parallel tests!', 'Needed for CSS', 'Faster JSON'], ans: 1, exp: 'Supertest attaches transient ephemeral ports automatically when passed un-bound `app`!' },
            { q: 'Why write explicit `401` and `403` Supertest checks on EVERY protected admin route?', opts: ['No reason', 'One missing `requireRole("admin")` line in `routes.js` still passes all happy-path `200 OK` unit tests while leaving Admin Studio wide open!', 'Slows Express', 'Drops headers'], ans: 1, exp: 'Negative security assertions protect authorization boundaries permanently.' },
            { q: 'Notice in `supertest(app).post("/api/items").send({ ... })`: if your route reads cookies, which Supertest helper persists session cookies cleanly across login -> subsequent requests?', opts: ['`request(app)`', '`const agent = request.agent(app);` (first `POST /login`, then `GET /profile`)!', '`app.cookie()`', '`fetch`'], ans: 1, exp: '`request.agent(app)` acts like a real cookie jar between API steps cleanly!' },
            { q: 'What header should integration tests assert on `GET /api/missing-id` AND unhandled 500 mocks?', opts: ['`Content-Type: text/plain`', '`Content-Type: application/json` (`404` / `500` clean JSON—NEVER raw Express default HTML `Cannot GET ...` or stack traces)!', '`text/xml`', '`X-Powered-By`'], ans: 1, exp: 'Keep API responses uniformly structured JSON even for 404/500.' },
            { q: 'Before exiting test suites running `node:test` + Supertest + Postgres Pool, cleanup hook preventing hung CI process?', opts: ['Force `kill -9`', 'Call `await pool.end()` inside root `after()` cleanup hook so open TCP connections close cleanly!', 'Sleep 5s', 'Remove exports'], ans: 1, exp: 'Open Postgres/Redis connections keep Node event loop hanging past test finish unless closed!' }
          ]
        }
      ]
    },
    {
      id: 'exp-m2-validation-uploads-db',
      title: 'Module 2: Validation, Uploads, Pagination, Cookies & API Versioning',
      description: 'Master Zod validation middleware, Multer file upload security, cursor vs offset pagination, ETag caching, API versioning, and compression.',
      topics: [
        {
          id: 'exp-zod-validation-middleware',
          title: 'Schema Validation Middleware (`req.body`, `req.query`, `req.params`)',
          chapterTitle: 'Chapter 2: Validation, Uploads & Caching',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['Reusable validate(schema) middleware factory', 'Stripping unpermitted mass-assignment fields', 'Assigning parsed req.validated cleanly', 'Consistent 400 fieldErrors JSON'],
          shortSummary: 'Build a concise reusable `validate({ body, query, params })` Express middleware parsing requests cleanly with Zod, returning consistent `400` errors while stripping unknown keys.',
          whyImportant: 'Doing manual `if (!req.body.email)` checks inside 30 controllers drifts wildly AND forgets `.trim()` or mass-assignment stripping cleanly handled by one Zod schema!',
          realWorldUse: 'Account forms, API search filter sanitization, and strict CRUD endpoints.',
          explanation: [
            'In Express 5, notice `req.query` is a READ-ONLY getter property—do NOT overwrite `req.query = parsed` directly! Assign sanitized values cleanly onto `res.locals.validated = result.data` (or `req.validated`) instead!',
            'Strict schemas reject or `.strip()` unknown extra properties cleanly so `PATCH /profile` never leaks unexpected `{ role: "admin" }` columns.'
          ],
          howItWorks: 'Higher-order middleware `const validate = (schema) => (req, res, next) => ...` validates payloads right before the controller runs cleanly.',
          syntax: `// Assign safely to res.locals.input (Express 5 req.query is readonly!)\nres.locals.input = parsed.data;`,
          keyRules: ['Store validated parsed output on `res.locals` (never reassign readonly Express 5 `req.query`).', 'Strip or reject unrecognized extra body fields cleanly to prevent Mass Assignment.'],
          commonMistakes: ['Writing `req.query = schema.parse(req.query)` throws `TypeError: Cannot set property query` cleanly in Express 5!', 'Trusting raw `req.body` into `db.users.update(req.body)` directly!'],
          terminology: [
            { term: 'Express 5 ReadOnly req.query', definition: 'Express 5 getter design disallowing direct `req.query = ...` mutation—store validated queries in `res.locals` cleanly.' },
            { term: 'Mass Assignment Strip', definition: 'Dropping unpermitted input keys like `isAdmin` cleanly via schema validation before saving to DB.' }
          ],
          code: `function validatePayload(rawBody, allowedSchema) {\n  const cleaned = {};\n  const errors = [];\n  for (const [k, rule] of Object.entries(allowedSchema)) {\n    const val = rawBody[k];\n    if (rule.required && (val === undefined || String(val).trim() === '')) errors.push(k + ':required');\n    else if (val !== undefined) cleaned[k] = typeof val === 'string' ? val.trim() : val;\n  }\n  return errors.length ? { ok: false, status: 400, errors } : { ok: true, status: 200, data: cleaned };\n}\nconsole.log('strip evil:', JSON.stringify(validatePayload({ title: '  Express  ', role: 'admin' }, { title: { required: true } })));`,
          expectedOutput: 'strip evil: {"ok":true,"status":200,"data":{"title":"Express"}}',
          lineByLine: [
            { line: 'for (const [k, rule] of Object.entries(allowedSchema))', explanation: 'Picks strictly allow-listed fields cleanly, dropping injected `role: "admin"` automatically!' }
          ],
          exercise: {
            title: 'Express 5 Allow-List Sanitizer',
            question: 'Validate `{ name, role }` against allow-listed `["name"]` (`stdin`: `  Ada  |admin` -> `{"name":"Ada"}`, blank name -> `400`).',
            requirements: ['Trim `"name"` cleanly and strip non-allowlisted `"role"`', 'Emit `400` if trimmed `name` is blank'],
            starterCode: `function sanitizeProfile(name, _role) {\n  // TODO\n}\nconst [n, r] = (stdin || '  Ada  |admin').split('|');\nconsole.log(sanitizeProfile(n, r));`,
            hint: 'Return trimmed `name.length ? JSON.stringify({ name }) : "400"`.',
            testCases: [
              { input: '  Ada  |admin', expectedOutput: '{"name":"Ada"}' },
              { input: '   |admin', expectedOutput: '400' }
            ],
            solutionCode: `function sanitizeProfile(name, _role) {\n  const clean = (name || '').trim();\n  return clean.length ? JSON.stringify({ name: clean }) : '400';\n}\nconst [n, r] = (stdin || '  Ada  |admin').split('|');\nconsole.log(sanitizeProfile(n, r));`,
            solutionExplanation: 'Prevents whitespace bugs and blocks `role` mass-assignment fields cleanly.'
          },
          mcqs: [
            { q: 'Why does `req.query = zodSchema.parse(req.query)` work in Express 4 yet THROW `TypeError` in Express 5?', opts: ['No `req.query` in v5', 'Express 5 converted `req.query` into a read-only prototype getter—store validated payloads on `res.locals` instead!', 'Zod incompatible', 'JSON only'], ans: 1, exp: 'Storing parsed DTOs in `res.locals.validated` keeps Express 4 & 5 compatible!' },
            { q: 'Security vulnerability stopped permanently when `validate` middleware strips unrecognized JSON fields cleanly?', opts: ['XSS', 'Mass Assignment (CWE-915) where users pass `"role": "admin"` or `"credits": 999999` straight into DB updates!', 'CSRF', 'Slowloris'], ans: 1, exp: 'Always whitelist strict input shapes before touching ORMs/SQL.' },
            { q: 'HTTP status code emitted cleanly by validation middleware when required payload fields fail checks?', opts: ['`500`', '`400 Bad Request` (or `422 Unprocessable Content`)!', '`401`', '`404`'], ans: 1, exp: 'Include structured `{ errors: [...] }` array cleanly so frontend forms map field errors immediately.' },
            { q: 'Best practice for validating `:id` UUID/slug route parameters across 5 sub-routes cleanly?', opts: ['Parse inside every handler 5x', 'Attach `validate({ params: z.object({ id: z.string().uuid() }) })` cleanly or `router.param(...)`!', 'Cast to `any`', 'Let SQL throw 500'], ans: 1, exp: 'Returning `400` cleanly avoids noisy `500 invalid input syntax for type uuid` Postgres exceptions!' },
            { q: 'Notice Express 5 `res.json()` + `Zod` coercion on query `?page=2`: why MUST query schemas coerce numeric strings?', opts: ['Numbers rejected', 'URL query values ALWAYS parse as strings (`"2"`)—use `z.coerce.number().int().min(1)` cleanly!', 'Arrays fail', 'Missing dots'], ans: 1, exp: 'Clamp max limits (`z.coerce.number().max(100)`) too so `?limit=9999999` never dumps entire DBs!' }
          ]
        },
        {
          id: 'exp-file-uploads-multer',
          title: 'Multipart File Uploads (`multer`), Size Limits, Magic Bytes & Isolation',
          chapterTitle: 'Chapter 2: Validation, Uploads & Caching',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Strict multer limits.fileSize caps', 'Never trust req.file.originalname or extension!', 'Inspecting real binary magic-byte signatures', 'Storing safely outside primary app origin'],
          shortSummary: 'Secure Express `multer` uploads with hard `limits: { fileSize, files }`, UUID filenames (`crypto.randomUUID()`), binary magic-byte verification, and isolated storage.',
          whyImportant: 'Saving `req.file.originalname` directly opens path-traversal overwrites (`../../app.js`) and trusting MIME headers lets `.html`/`.exe` uploads impersonate PNGs cleanly!',
          realWorldUse: 'Profile avatar uploads, PDF invoice storage, and S3 streaming pipelines.',
          explanation: [
            'NEVER pass `multer()` without `{ limits: { fileSize: 5 * 1024 * 1024, files: 3 } }`—unbounded `multer.memoryStorage()` allows one 1GB upload to crash Node RAM immediately!',
            'Ignore `file.originalname` & spoofing MIME headers (`Content-Type`); inspect real file magic bytes (`89 50 4E 47` for PNG, `25 50 44 46` for PDF) and name stored objects with safe `crypto.randomUUID()` keys.'
          ],
          howItWorks: 'Streaming directly to S3/disk rather than buffering large uploads in RAM (`memoryStorage`) preserves memory under concurrent uploads.',
          syntax: `const upload = multer({ limits: { fileSize: 2 * 1024 * 1024, files: 1 } }); // check magic bytes next!`,
          keyRules: ['Always cap `limits.fileSize` and `limits.files` inside `multer({...})` cleanly.', 'Verify magic-byte headers instead of trusting `originalname` or client MIME strings.'],
          commonMistakes: ['Saving `path.join("./uploads", file.originalname)` permits overwrite & traversal attacks cleanly!', 'Serving uploaded HTML/SVG files inline directly off your main Express cookie domain enables stored XSS!'],
          terminology: [
            { term: 'Magic-Byte Inspection', definition: 'Checking initial file binary header bytes (`PNG`, `JPEG`, `PDF`) rather than client-spoofable filenames or MIME headers.' },
            { term: 'Multer OOM Trap', definition: 'Using `multer.memoryStorage()` without strict `limits.fileSize` caps allowing multi-hundred-MB uploads to crash Node.' }
          ],
          code: `function inspectFileSignature(hexHeader, sizeBytes, maxBytes = 2000000) {\n  if (sizeBytes > maxBytes) return { ok: false, status: 413, reason: 'FILE_TOO_LARGE' };\n  if (hexHeader.startsWith('89504e47')) return { ok: true, kind: 'image/png' };\n  if (hexHeader.startsWith('25504446')) return { ok: true, kind: 'application/pdf' };\n  return { ok: false, status: 415, reason: 'INVALID_MAGIC_BYTES' };\n}\nconsole.log('fake exe:', JSON.stringify(inspectFileSignature('4d5a9000', 5000)));\nconsole.log('real png:', JSON.stringify(inspectFileSignature('89504e47', 42000)));`,
          expectedOutput: 'fake exe: {"ok":false,"status":415,"reason":"INVALID_MAGIC_BYTES"}\nreal png: {"ok":true,"kind":"image/png"}',
          lineByLine: [
            { line: "hexHeader.startsWith('89504e47')", explanation: 'Detects genuine PNG header bytes cleanly even if attacker renamed `.exe` -> `.png`!' }
          ],
          exercise: {
            title: 'Upload Magic-Byte & Size Firewall',
            question: 'Check `hex|bytes` from `stdin` (`89504e47|50000` -> `OK:PNG`, `25504446|50000` -> `OK:PDF`, `>1000000` -> `413`, unknown hex -> `415`).',
            requirements: ['Enforce byte ceiling `<= 1000000` first (`413`)', 'Verify strict PNG (`89504e47`) or PDF (`25504446`) magic bytes'],
            starterCode: `function checkUpload(hex, bytes) {\n  // TODO\n}\nconst [h, b] = (stdin || '89504e47|50000').trim().split('|');\nconsole.log(checkUpload(h, Number(b)));`,
            hint: 'Return `"413"` if `bytes > 1000000`, `"OK:PNG"` / `"OK:PDF"`, else `"415"`.',
            testCases: [
              { input: '89504e47|50000', expectedOutput: 'OK:PNG' },
              { input: '89504e47|2000000', expectedOutput: '413' },
              { input: '3c736372|500', expectedOutput: '415' }
            ],
            solutionCode: `function checkUpload(hex, bytes) {\n  if (bytes > 1000000) return '413';\n  if (hex.startsWith('89504e47')) return 'OK:PNG';\n  if (hex.startsWith('25504446')) return 'OK:PDF';\n  return '415';\n}\nconst [h, b] = (stdin || '89504e47|50000').trim().split('|');\nconsole.log(checkUpload(h, Number(b)));`,
            solutionExplanation: 'Stops oversized binary buffers AND spoofed `.png`-renamed HTML/EXE uploads safely.'
          },
          mcqs: [
            { q: 'Why NEVER trust `file.originalname` OR `file.mimetype` alone in Express `multer` upload routes?', opts: ['Slow parse', 'Attackers can rename `evil.html` -> `avatar.png` or forge `Content-Type: image/png`—verify magic bytes cleanly & rename via `crypto.randomUUID()`!', 'Breaks UTF-8', 'Only PNG fails'], ans: 1, exp: 'Client metadata is untrusted; binary magic bytes verify actual file format cleanly.' },
            { q: 'Critical DoS bug inside `const upload = multer({ storage: multer.memoryStorage() })` WITHOUT `{ limits: { fileSize } }`?', opts: ['Slow disk', 'A single giant upload fills Node process RAM and OOM-crashes the entire server!', 'Missing CSS', 'Deletes files'], ans: 1, exp: 'Always cap `fileSize`, `files`, and `fields` limits cleanly!' },
            { q: 'What happens if `multer` rejects an oversized file (>2MB) and emits `MulterError` in Express?', opts: ['Auto-sends 200', 'Passed cleanly straight into Express’s 4-arg error handler—detect `err instanceof multer.MulterError` and emit HTTP `413` / `400`!', 'Kills server', 'Saves partial file'], ans: 1, exp: 'Avoid returning noisy `500` on user file-size rejections.' },
            { q: 'Why serve downloadable user-uploaded files with `Content-Disposition: attachment` + `X-Content-Type-Options: nosniff` (or from an isolated CDN domain)?', opts: ['Bigger font', 'Prevents browsers from executing inline HTML/SVG XSS payloads in your primary app cookie origin!', 'Adds zip', 'Skips TLS'], ans: 1, exp: 'Essential stored-XSS defense for uploaded content.' },
            { q: 'Better alternative when expecting 100MB videos or heavy zip archives inside production Node APIs?', opts: ['Set 500MB `memoryStorage`', 'Sign short-lived presigned direct-to-S3/R2 PUT URLs cleanly so heavy binary uploads bypass Express completely!', 'Use `fs.writeFileSync`', 'Disable CORS'], ans: 1, exp: 'Zero Node heap/bandwidth bottleneck cleanly.' }
          ]
        },
        {
          id: 'exp-pagination-filtering-etag',
          title: 'Cursor vs Offset Pagination, Bounded Limits & Express `ETag` Caching',
          chapterTitle: 'Chapter 2: Validation, Uploads & Caching',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Why OFFSET 500000 stalls Postgres', 'Opaque keyset cursor pagination', 'Clamping max pageSize <= 100', '304 Not Modified ETag bandwidth savings'],
          shortSummary: 'Keep list endpoints fast at millions of rows using cursor (keyset) pagination, clamp `limit` safely (`<= 100`), and leverage Express ETags for `304` responses cleanly.',
          whyImportant: 'Leaving `LIMIT ?` un-clamped lets `?limit=9999999` serialize your whole table in one JSON OOM crash—and `OFFSET 100000` forces Postgres to scan & discard 100,000 rows!',
          realWorldUse: 'Course activity feeds, search APIs, and infinite-scroll notifications.',
          explanation: [
            'Clamp `limit = Math.min(100, Math.max(1, Number(q.limit) || 20))` strictly on EVERY list endpoint.',
            'Keyset/cursor pagination (`WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT $3`) stays O(log N) fast via indexes even on page 10,000 AND prevents duplicate rows when items insert mid-scroll!'
          ],
          howItWorks: 'Fetch `limit + 1` rows internally: if `rows.length > limit`, strip the trailing `+1` sentinel row cleanly and return `{ items, nextCursor, hasMore: true }`!',
          syntax: `const take = Math.min(100, Math.max(1, limit)); // fetch take + 1 to detect hasMore without COUNT(*)!`,
          keyRules: ['Clamp page `limit` strictly (`1..100`) on EVERY list endpoint cleanly.', 'Use keyset/cursor `(createdAt, id)` pagination over large `OFFSET` for feeds and sorted APIs.'],
          commonMistakes: ['Running heavy `SELECT COUNT(*)` across huge tables cleanly on every scroll tick when `limit + 1` signals `hasMore` instantly!', 'Trusting client-passed raw `?limit=1000000` directly into SQL `LIMIT`!'],
          terminology: [
            { term: 'limit + 1 HasMore Trick', definition: 'Querying 1 extra item to prove whether another page exists cleanly without slow full-table `COUNT(*)`.' },
            { term: 'Keyset (Cursor) Pagination', definition: 'Seeking directly via indexed `(sortKey, id)` condition rather than skipping N rows via `OFFSET`.' }
          ],
          code: `function paginateSlice(allRows, cursorIdx, requestedLimit) {\n  const limit = Math.min(50, Math.max(1, requestedLimit || 10));\n  const slicePlusOne = allRows.slice(cursorIdx, cursorIdx + limit + 1);\n  const hasMore = slicePlusOne.length > limit;\n  const items = hasMore ? slicePlusOne.slice(0, limit) : slicePlusOne;\n  return { items, hasMore, nextCursor: hasMore ? cursorIdx + limit : null };\n}\nconsole.log(JSON.stringify(paginateSlice(['a', 'b', 'c', 'd', 'e'], 0, 2)));`,
          expectedOutput: '{"items":["a","b"],"hasMore":true,"nextCursor":2}',
          lineByLine: [
            { line: 'allRows.slice(cursorIdx, cursorIdx + limit + 1)', explanation: 'Applies `limit + 1` probe detecting `hasMore` cleanly without extra total count query.' }
          ],
          exercise: {
            title: 'Bounded Limit + HasMore Paginator',
            question: 'Write `pageWindow(total, limitReq)` clamping `limit` between `1..25` and returning `"items=<k>,hasMore=<bool>"` (`stdin`: `30:100` -> `items=25,hasMore=true`).',
            requirements: ['Clamp `limit` strictly into `1..25`', 'Compute accurate `hasMore` when `total > clampedLimit`'],
            starterCode: `function pageWindow(total, reqLim) {\n  // TODO\n}\nconst [t, l] = (stdin || '30:100').trim().split(':').map(Number);\nconsole.log(pageWindow(t, l));`,
            hint: 'Compute `lim = Math.min(25, Math.max(1, reqLim))` and compare `total > lim`.',
            testCases: [
              { input: '30:100', expectedOutput: 'items=25,hasMore=true' },
              { input: '10:20', expectedOutput: 'items=10,hasMore=false' }
            ],
            solutionCode: `function pageWindow(total, reqLim) {\n  const lim = Math.min(25, Math.max(1, reqLim));\n  const items = Math.min(total, lim);\n  return 'items=' + items + ',hasMore=' + (total > lim);\n}\nconst [t, l] = (stdin || '30:100').trim().split(':');\nconsole.log(pageWindow(Number(t), Number(l)));`,
            solutionExplanation: 'Prevents unbounded `?limit=999999` heap crashes while reporting accurate pagination presence.'
          },
          mcqs: [
            { q: 'Two big problems solved when switching deep feeds from `OFFSET 100000` to Keyset Cursor pagination `(created_at, id) < ($1, $2)`?', opts: ['No SQL needed', 'Eliminates slow O(N) discarded scans in Postgres AND avoids duplicate rows appearing when new items insert on Page 1 mid-scroll!', 'Skips sorting', 'Adds XML'], ans: 1, exp: 'Include tie-breaker unique `id` in cursor tuple so equal timestamps never skip rows cleanly!' },
            { q: 'Clever zero-COUNT(*) trick checking whether a "Load More" button should display cleanly on Page 1?', opts: ['Guess blindly', 'Query `LIMIT pageSize + 1`; if `rows.length > pageSize`, pop extra sentinel and return `hasMore: true`!', 'Run `SELECT COUNT(*)` twice', 'Load everything'], ans: 1, exp: 'Saves huge sequential scan cost on filtered Postgres tables cleanly.' },
            { q: 'Important security step on EVERY Express list endpoint taking `?limit=` from clients?', opts: ['Ignore negative numbers', 'Clamp strictly inside `1..100` (`Math.min(100, Math.max(1, val))`) so `?limit=9999999` cannot OOM Express!', 'Pass raw string', 'Remove `LIMIT`'], ans: 1, exp: 'Basic DoS prevention on every public list API.' },
            { q: 'Notice Express generates `ETag` automatically on `res.json()` GET responses: what HTTP status saves bandwidth if client `If-None-Match` matches?', opts: ['`200` blank', '`304 Not Modified` with zero response body bytes!', '`404`', '`204`'], ans: 1, exp: 'Notice: disable ETag (`app.set("etag", false)`) ONLY on routes where dynamic tracking doesn’t want conditional caching.' },
            { q: 'Security note on Express `ETag` with private compression (`BREACH`) or multi-pod consistency?', opts: ['Weak vs strong differs', 'Keep default weak ETags (`W/"..."`) cleanly and avoid compressing dynamically interpolated secrets alongside reflected request params!', 'Never use HTTPS', 'Use MD5 always'], ans: 1, exp: 'Keep private tokens isolated from reflected inputs inside compressed HTTP bodies.' }
          ]
        },
        {
          id: 'exp-versioning-openapi-rest',
          title: 'API Versioning (`/api/v1`), Idempotent Writes & Consistent Envelopes',
          chapterTitle: 'Chapter 2: Validation, Uploads & Caching',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Clean /api/v1 URL namespace mounting', 'Consistent { data, error, meta } shapes', 'Idempotent PUT/DELETE & Idempotency-Key', 'Strict JSON 404/405 responses'],
          shortSummary: 'Mount modular routers cleanly behind `/api/v1`, enforce predictable JSON response envelopes (`{ data }` / `{ error: { code, message } }`), and make mutating endpoints cleanly repeatable.',
          whyImportant: 'Inconsistent APIs mixing raw arrays (`[...]`), `{ items: [...] }`, and plain string errors force ugly conditional branches across React/Flutter clients!',
          realWorldUse: 'Public REST APIs, multi-client (web + Android + iOS) Express backends, and SDK contracts.',
          explanation: [
            'Mount domain routers under versioned mount prefixes (`app.use("/api/v1/tracks", tracksRouter)`) so non-breaking additive updates evolve cleanly alongside future `/api/v2` compatibility.',
            'Return strict consistent JSON error envelopes `{ error: { code: "NOT_FOUND", message: "...", requestId } }` across 400, 401, 403, 404, and 500 responses uniformly.'
          ],
          howItWorks: 'Designing PUT/DELETE mutations idempotently (and guarding critical POST billing mutations via `Idempotency-Key` headers) guarantees mobile network retries remain rock-solid.',
          syntax: `app.use('/api/v1', v1Router);\napp.use('/api', (_, res) => res.status(404).json({ error: { code: 'ROUTE_NOT_FOUND' } }));`,
          keyRules: ['Keep API error JSON shape 100% consistent across validation, auth, 404, and 500 layers.', 'Never leak Express default HTML `Cannot GET /api/nope` responses on `/api` 404s!'],
          commonMistakes: ['Returning `{ msg: "bad" }` on 400 validation, `"Unauthorized"` text on 401, and `{ error: "fail" }` on 500—breaks typed frontend fetch wrappers cleanly!'],
          terminology: [
            { term: 'Canonical Error Envelope', definition: 'Single consistent `{ error: { code, message, requestId } }` structure across all API failure statuses.' },
            { term: 'Idempotency-Key Header', definition: 'Client UUID ensuring retried `POST` requests return cached original results cleanly without duplicate DB writes.' }
          ],
          code: `function buildApiEnvelope(ok, payloadOrErr, reqId) {\n  return ok\n    ? { data: payloadOrErr, meta: { requestId: reqId } }\n    : { error: { code: payloadOrErr.code, message: payloadOrErr.message, requestId: reqId } };\n}\nconsole.log('ok:', JSON.stringify(buildApiEnvelope(true, { tracks: 68 }, 'r1')));\nconsole.log('err:', JSON.stringify(buildApiEnvelope(false, { code: 'NOT_FOUND', message: 'Missing slug' }, 'r2')));`,
          expectedOutput: 'ok: {"data":{"tracks":68},"meta":{"requestId":"r1"}}\nerr: {"error":{"code":"NOT_FOUND","message":"Missing slug","requestId":"r2"}}',
          lineByLine: [
            { line: '{ error: { code, message, requestId } }', explanation: 'Guarantees frontend/mobile clients always parse a uniform error object across all HTTP statuses.' }
          ],
          exercise: {
            title: 'API Idempotency Cache Gate',
            question: 'Simulate `Idempotency-Key` store (`seenKey` boolean `true:order_9` -> `REPLAY:order_9`, `false:order_10` -> `CREATED:order_10`) cleanly from `stdin`.',
            requirements: ['Prevent duplicate creation when key was already processed', 'Read `bool:orderId` from `stdin`'],
            starterCode: `function handleIdempotentPost(alreadySeen, orderId) {\n  // TODO\n}\nconst [s, id] = (stdin || 'true:order_9').trim().split(':');\nconsole.log(handleIdempotentPost(s === 'true', id));`,
            hint: 'Return `alreadySeen ? "REPLAY:" + orderId : "CREATED:" + orderId`.',
            testCases: [
              { input: 'true:order_9', expectedOutput: 'REPLAY:order_9' },
              { input: 'false:order_10', expectedOutput: 'CREATED:order_10' }
            ],
            solutionCode: `function handleIdempotentPost(alreadySeen, orderId) {\n  return alreadySeen ? 'REPLAY:' + orderId : 'CREATED:' + orderId;\n}\nconst [s, id] = (stdin || 'true:order_9').trim().split(':');\nconsole.log(handleIdempotentPost(s === 'true', id));`,
            solutionExplanation: 'Prevents duplicate orders/charges cleanly when mobile clients auto-retry timed-out POSTs.'
          },
          mcqs: [
            { q: 'Why add explicit `app.use("/api", (req, res) => res.status(404).json(...))` at the end of Express API routers?', opts: ['No reason', 'Replaces Express’s ugly default HTML `Cannot GET /api/...` 404 text with clean parseable JSON across all HTTP methods!', 'Faster CSS', 'Adds gzip'], ans: 1, exp: 'Prevents `res.json()` crashes on frontend error handlers calling invalid `/api` paths.' },
            { q: 'Which REST HTTP verbs are cleanly IDEMPOTENT by specification (repeating 3 times has same final state as once)?', opts: ['`POST`', '`GET`, `HEAD`, `PUT`, and `DELETE`!', '`CONNECT` only', '`POST` and `PATCH` always'], ans: 1, exp: 'Only `POST` creates fresh repeated resources unless guarded with `Idempotency-Key`.' },
            { q: 'What status code signals clean success after a `DELETE /api/bookmarks/12` operation returning NO body payload?', opts: ['`200` blank HTML', '`204 No Content` (via `res.sendStatus(204)`) or `200` `{ deleted: true }` consistently!', '`404`', '`302`'], ans: 1, exp: 'Keep client wrapper parsing aligned cleanly (check `status === 204` before calling `res.json()`!).' },
            { q: 'Why should breaking REST changes (`renaming fields`, changing types) increment `/api/v2/...` rather than silently breaking `/api/v1`?', opts: ['Bigger URLs', 'Old cached mobile app versions & external webhooks continue functioning cleanly while new clients migrate onto `/api/v2`!', 'Required by Node', 'Faster SQL'], ans: 1, exp: 'Additive optional fields stay safely backwards-compatible inside `/api/v1`.' },
            { q: 'Advantage of documenting Express endpoints strictly with OpenAPI specs (`zod-to-openapi`)?', opts: ['Prints colors', 'Single schema source validates runtime Express payloads AND emits Swagger docs + typed frontend fetch SDKs automatically!', 'Removes Router', 'Skips HTTP'], ans: 1, exp: 'Zero drift between backend routes and frontend TypeScript clients cleanly.' }
          ]
        },
        {
          id: 'exp-compression-proxy-perf',
          title: 'Compression Trade-Offs, Static Assets, Slow Query Timing & Streaming Exports',
          chapterTitle: 'Chapter 2: Validation, Uploads & Caching',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Proxy Nginx/CDN gzip vs Node CPU compression', 'Skipping compression on SSE streams!', 'Streaming res.write CSV exports', 'Resolving slow middleware bottlenecks'],
          shortSummary: 'Offload gzip/brotli compression onto Nginx/Cloudflare reverse proxies when available (or disable buffering cleanly on SSE), and stream large CSV/JSON exports without buffering giant strings in RAM.',
          whyImportant: 'Enabling `compression()` unconditionally cleanly buffers Server-Sent Events (`SSE`) frames so AI chat streams stop arriving token-by-token unless filtered cleanly!',
          realWorldUse: 'CSV analytics downloads, streaming AI endpoints, and reverse-proxied Express microservices.',
          explanation: [
            'Check `if (req.headers["accept"] === "text/event-stream" || req.headers["x-no-compression"]) return false;` inside `compression({ filter })` so SSE streams flush immediately!',
            'Wait cleanly on reverse proxies (Cloudflare/Vercel/Nginx handle Brotli compression faster at CDN edge than Node JS CPU threads—skip Express `compression()` when edge already compresses).'
          ],
          howItWorks: 'Streaming NDJSON (`res.write(JSON.stringify(row) + "\\n")`) respects writable `res.write()` backpressure (`"drain"`) cleanly when exporting 100,000 rows.',
          syntax: `app.use(compression({ filter: (req, res) => req.headers['x-no-compression'] ? false : compression.filter(req, res) }));`,
          keyRules: ['Disable response compression on real-time SSE streams and already-compressed binaries (PNG/ZIP/MP4).', 'Stream large reports incrementally instead of `res.json(hundredThousandRows)`.'],
          commonMistakes: ['Compressing `.png`/`.zip`/`.mp4` wastes Node CPU with ZERO size savings!', 'Putting `compression()` globally cleanly breaks SSE streaming progress unless skipped per route/header.'],
          terminology: [
            { term: 'SSE Compression Trap', definition: 'Gzip chunk buffering holding small `text/event-stream` lines stuck instead of flushing real-time events.' },
            { term: 'NDJSON Streaming', definition: 'Writing newline-delimited JSON rows cleanly incrementally over HTTP to avoid full-array heap spikes.' }
          ],
          code: `function shouldCompressResponse(contentType, sizeBytes) {\n  if (contentType === 'text/event-stream') return false;\n  if (contentType.startsWith('image/') || contentType === 'application/zip') return false;\n  return sizeBytes >= 1024;\n}\nconsole.log('SSE stream:', shouldCompressResponse('text/event-stream', 5000));\nconsole.log('PNG:', shouldCompressResponse('image/png', 50000));\nconsole.log('JSON 8KB:', shouldCompressResponse('application/json', 8192));`,
          expectedOutput: 'SSE stream: false\nPNG: false\nJSON 8KB: true',
          lineByLine: [
            { line: "contentType === 'text/event-stream'", explanation: 'Prevents gzip buffering from stalling real-time server-sent events cleanly.' }
          ],
          exercise: {
            title: 'Express Compression Filter Rule',
            question: 'Write `compressFilter(mime, kb)` returning `"SKIP"` for `"text/event-stream"`, `"image/png"`, or `kb < 1`, else `"GZIP"` (`stdin`: `text/event-stream:5`).',
            requirements: ['Skip SSE, pre-compressed binaries, and tiny `< 1KB` payloads', 'Read `mime:kb` cleanly from `stdin`'],
            starterCode: `function compressFilter(mime, kb) {\n  // TODO\n}\nconst [m, k] = (stdin || 'text/event-stream:5').trim().split(':');\nconsole.log(compressFilter(m, Number(k)));`,
            hint: 'Return `"SKIP"` if `mime === "text/event-stream" || mime.startsWith("image/") || kb < 1`, else `"GZIP"`.',
            testCases: [
              { input: 'text/event-stream:5', expectedOutput: 'SKIP' },
              { input: 'image/png:40', expectedOutput: 'SKIP' },
              { input: 'application/json:12', expectedOutput: 'GZIP' }
            ],
            solutionCode: `function compressFilter(mime, kb) {\n  if (mime === 'text/event-stream' || mime.startsWith('image/') || kb < 1) return 'SKIP';\n  return 'GZIP';\n}\nconst [m, k] = (stdin || 'text/event-stream:5').trim().split(':');\nconsole.log(compressFilter(m, Number(k)));`,
            solutionExplanation: 'Saves CPU and stops gzip buffering delays on real-time streams cleanly.'
          },
          mcqs: [
            { q: 'Why did an Express AI streaming `text/event-stream` endpoint suddenly stop sending tokens one-by-one and dump everything at once?', opts: ['Slow DB', 'Express `compression()` middleware buffers small chunks internally to optimize deflate blocks unless bypassed on SSE routes!', 'Wrong JSON', 'HTTP/1 bug'], ans: 1, exp: 'Skip compression on `text/event-stream` AND call `res.flushHeaders()`!' },
            { q: 'Why skip `compression()` completely when running behind Cloudflare CDN or AWS CloudFront?', opts: ['CDNs forbid HTTP', 'Edge proxies compress responses in native C/Rust offloading Node JS worker CPU cleanly!', 'Breaks HTTPS', 'Drops headers'], ans: 1, exp: 'Let edge proxies handle Brotli/Gzip cleanly whenever present.' },
            { q: 'Why omit compression on `.png`, `.webp`, `.woff2`, and `.zip` responses cleanly?', opts: ['Corrupts UTF-8', 'Those binary formats are ALREADY heavily compressed—re-gzipping wastes CPU and can even slightly inflate byte size!', 'Only works GET', 'Breaks CORS'], ans: 1, exp: 'Compress text formats cleanly (`json`, `html`, `css`, `js`, `svg`).' },
            { q: 'Safe Express rule streaming 50,000 database rows cleanly as CSV download without buffering a giant 100MB string?', opts: ['`res.send(allRows)`', 'Write CSV header first, stream DB cursor chunks via `res.write(row)` honoring backpressure `drain`, and `res.end()`!', 'Put in `session`', 'Increase Node RAM'], ans: 1, exp: 'Keeps worker memory flat cleanly regardless of export size.' },
            { q: 'Why add `maxAge: "1y", immutable: true` ONLY on content-hashed static files (`/assets/app-9a8f1.js`)—never `index.html`?', opts: ['No browser support', 'Long caching `index.html` locks users onto old broken JS chunks forever; keep `index.html` cleanly at `no-cache` while caching hashed assets 1 year!', 'Breaks Express', 'Skips ETag'], ans: 1, exp: 'Universal static web deploy caching invariant.' }
          ]
        },
        {
          id: 'exp-cors-cookies-csrf-deep',
          title: 'Cookies, CSRF Defenses & Multi-Subdomain Session Architecture',
          chapterTitle: 'Chapter 2: Validation, Uploads & Caching',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['SameSite=Lax vs None+Secure', 'Origin/Referer CSRF header checks', 'Double-submit vs custom header protection', 'Clearing cookies identically'],
          shortSummary: 'Secure cookie-authenticated Express APIs cleanly with `SameSite=Lax; HttpOnly; Secure`, custom header / Origin enforcement against CSRF, and proper cross-origin `SameSite=None` caveats.',
          whyImportant: 'Using `cookie` sessions without CSRF defenses allows any malicious external page submitting hidden `<form method="POST">` requests to perform actions as logged-in users!',
          realWorldUse: 'Session auth Express APIs, single-page React frontends on matching vs separate subdomains.',
          explanation: [
            'Whenever frontend & Express API live on the exact same domain/site (`codepulse.dev` & `api.codepulse.dev`), `SameSite=Lax` + checking `Origin` header matches allow-list protects cleanly!',
            'Notice if frontend & API sit on DIFFERENT domains requiring `SameSite: "none"`, `SameSite=None` REQUIRES `secure: true` HTTPS AND explicit `Origin` / anti-CSRF token checks!'
          ],
          howItWorks: 'Plain browser `<form>` tags CANNOT attach custom headers like `X-Requested-With` or `Authorization: Bearer ...` cleanly without triggering CORS preflight rejection—giving double-layered defense!',
          syntax: `res.cookie('cp_sid', sid, { httpOnly: true, secure: !isDev, sameSite: 'lax', path: '/' });`,
          keyRules: ['Verify `Origin` (falling back to `Referer` on POST/PUT/DELETE) whenever using cookie sessions.', 'NEVER configure `SameSite: "none"` without `secure: true` AND strict CSRF Origin checks!'],
          commonMistakes: ['Setting `{ httpOnly: false }` so frontend JS can check login status leaks session secrets directly via XSS (expose `/api/me` JSON instead!).', 'Omitting `path: "/"` causes inconsistent cookie duplicates across `/login` vs `/api`.'],
          terminology: [
            { term: 'SameSite=Lax Protection', definition: 'Browser rule sending cookies on top-level GET navigations while withholding cookies on cross-site `POST` form requests.' },
            { term: 'CSRF Origin Verification', definition: 'Checking incoming mutating `Origin`/`Referer` host headers strictly against trusted frontend origins on the server.' }
          ],
          code: `function checkCookieCsrf(method, originHeader, allowedOrigin, sameSite) {\n  if (method === 'GET' || method === 'HEAD') return { ok: true, reason: 'SAFE_METHOD' };\n  if (!originHeader || originHeader !== allowedOrigin) return { ok: false, status: 403, reason: 'CSRF_ORIGIN_MISMATCH' };\n  return { ok: true, sameSite };\n}\nconsole.log('evil POST:', JSON.stringify(checkCookieCsrf('POST', 'https://attacker.site', 'https://codepulse.dev', 'lax')));\nconsole.log('valid POST:', JSON.stringify(checkCookieCsrf('POST', 'https://codepulse.dev', 'https://codepulse.dev', 'lax')));`,
          expectedOutput: 'evil POST: {"ok":false,"status":403,"reason":"CSRF_ORIGIN_MISMATCH"}\nvalid POST: {"ok":true,"sameSite":"lax"}',
          lineByLine: [
            { line: 'originHeader !== allowedOrigin', explanation: 'Blocks cross-origin forged `POST` requests immediately before controller execution.' }
          ],
          exercise: {
            title: 'Cookie Auth & CSRF Origin Guard',
            question: 'Evaluate `method|origin` from `stdin` against `"https://codepulse.dev"` (`GET|https://other.com` -> `200`, `POST|https://other.com` -> `403`, `POST|https://codepulse.dev` -> `200`).',
            requirements: ['Allow safe idempotent `GET`/`HEAD` cleanly', 'Block mutating `POST`/`DELETE` missing exact matching `Origin` with `403`'],
            starterCode: `function csrfGuard(method, origin) {\n  // TODO\n}\nconst [m, o = ''] = (stdin || 'POST|https://other.com').trim().split('|');\nconsole.log(csrfGuard(m, o));`,
            hint: 'Return `200` if `method === "GET" || method === "HEAD"`, else `origin === "https://codepulse.dev" ? 200 : 403`.',
            testCases: [
              { input: 'POST|https://other.com', expectedOutput: '403' },
              { input: 'GET|https://other.com', expectedOutput: '200' },
              { input: 'POST|https://codepulse.dev', expectedOutput: '200' }
            ],
            solutionCode: `function csrfGuard(method, origin) {\n  if (method === 'GET' || method === 'HEAD') return 200;\n  return origin === 'https://codepulse.dev' ? 200 : 403;\n}\nconst [m, o = ''] = (stdin || 'POST|https://other.com').trim().split('|');\nconsole.log(csrfGuard(m, o));`,
            solutionExplanation: 'Combines cookie `SameSite` defense with strict backend origin validation.'
          },
          mcqs: [
            { q: 'Why NEVER expose `httpOnly: false` on a session cookie just so React can check `document.cookie.includes("sid")`?', opts: ['No CSS', 'Exposes the raw session secret cleanly to any XSS script—keep cookie `HttpOnly: true` and expose a clean non-secret `GET /api/auth/me` JSON endpoint!', 'Breaks Chrome', 'Slows HTTP'], ans: 1, exp: 'Separate session secret security cleanly from UI login detection.' },
            { q: 'Mandatory rule whenever setting `{ sameSite: "none" }` cookies for a cross-domain SPA frontend?', opts: ['`httpOnly: false`', 'Must set `secure: true` (HTTPS only—browsers reject `SameSite=None` over HTTP!) AND strict CSRF origin/token checks!', '`maxAge: 0`', 'Omit `path`'], ans: 1, exp: 'Even better: deploy frontend + `/api` behind one clean domain proxy so `SameSite=Lax` suffices!' },
            { q: 'Notice Express cookie parsing (`cookie-parser`): why prefer `req.cookies` + DB/signed lookup cleanly rather than trusting raw JSON user objects stored unsigned inside cookies?', opts: ['No JSON limit', 'Anyone can edit unsigned cookies in DevTools—ALWAYS verify cryptographic HMAC signature (e.g. `signedCookies` / JWT / opaque server session ID)!', 'Too fast', 'Fails Safari'], ans: 1, exp: 'Never trust unverified client-held cookie values!' },
            { q: 'Why can `POST /api/logout` accidentally CSRF-bomb a logged-in user unless protected via `POST` + Origin check?', opts: ['No harm', 'Attacker embedding `<img src="https://api.site.com/logout">` forces logouts on every page load if Logout uses `GET`!', 'Clears cache', 'Breaks SQL'], ans: 1, exp: 'Never perform session logout or mutations over HTTP `GET`!' },
            { q: 'Cookie attribute setting `"/"` cleanly on login so sub-paths `/admin` and `/tracks` share one single clean session?', opts: ['`domain: "*"`', '`path: "/"`!', '`scope: "all"`', '`prefix: "/"`'], ans: 1, exp: 'Pass matching `path: "/"` to `res.clearCookie(...)` cleanly on logout too.' }
          ]
        }
      ]
    },
    {
      id: 'exp-m3-patterns-realtime-webhooks',
      title: 'Module 3: Webhooks, Rate Limits, Observability & Multi-Service Express',
      description: 'Master raw body verification for Stripe/GitHub webhooks, per-route express-rate-limit policies, pino-http request logging, SSE streams, and graceful server lifecycle.',
      topics: [
        {
          id: 'exp-webhooks-raw-body',
          title: 'Signed Webhooks (`express.raw`) Before `express.json()` Ordering',
          chapterTitle: 'Chapter 3: Webhooks, Rate Limits & Streams',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Mounting express.raw() ahead of express.json()', 'HMAC SHA-256 constant-time signature verify', 'Timestamp replay window (5 min)', 'Idempotent webhook event deduplication'],
          shortSummary: 'Mount `express.raw({ type: "application/json" })` strictly BEFORE global `express.json()` on `/api/webhooks/stripe` so unmodified request bytes match cryptographic HMAC signatures.',
          whyImportant: 'Global `app.use(express.json())` consumes the incoming request stream and changes JSON whitespace—making `stripe.webhooks.constructEvent(req.body, ...)` fail 100% of the time!',
          realWorldUse: 'Stripe billing webhooks, GitHub App webhooks, and Clerk/Auth sync webhooks.',
          explanation: [
            'Place `app.post("/api/webhooks/stripe", express.raw({ type: "application/json" }), stripeWebhookHandler)` ABOVE `app.use(express.json())` (or capture `req.rawBody` cleanly via `verify` option inside `express.json`).',
            'Always verify webhook timestamp freshness (rejecting captured payloads older than ~5 minutes) AND log processed `event.id` uniquely in Postgres so webhook retries never double-credit!'
          ],
          howItWorks: 'Returning HTTP `200` quickly after authenticating signature and persisting the event into DB/queue avoids webhook provider timeouts cleanly.',
          syntax: `app.post('/webhooks/stripe', express.raw({ type: 'application/json' }), verifyHmac, handleStripe);\napp.use(express.json()); // mounts AFTER raw webhook route!`,
          keyRules: ['Keep `express.raw` webhook handlers strictly BEFORE global `express.json()` (or use `express.json({ verify })` rawBuffer capture).', 'Deduplicate `event.id` cleanly in Postgres because providers retry identically on transient blips!'],
          commonMistakes: ['Putting `app.use(express.json())` at top of `app.js` breaks Stripe signature verification mysteriously in prod!', 'Processing duplicate webhook retries blindly without recording processed `event.id` unique keys!'],
          terminology: [
            { term: 'express.raw() Body Trap', definition: 'Global `express.json()` mutating request streams before webhook HMAC verification reads original raw bytes.' },
            { term: 'Webhook Replay Window', definition: 'Rejecting signed timestamps older than e.g. 300 seconds to blunt captured replay attacks.' }
          ],
          code: `function verifyWebhookEvent({ hasRawBuffer, sigMatches, ageSec, alreadyProcessed }) {\n  if (!hasRawBuffer || !sigMatches) return { status: 400, action: 'REJECT_BAD_SIG' };\n  if (ageSec > 300) return { status: 400, action: 'REJECT_EXPIRED_TIMESTAMP' };\n  if (alreadyProcessed) return { status: 200, action: 'NOOP_IDEMPOTENT_DUPLICATE' };\n  return { status: 200, action: 'PROCESS_EVENT' };\n}\nconsole.log('duplicate delivery:', JSON.stringify(verifyWebhookEvent({ hasRawBuffer: true, sigMatches: true, ageSec: 12, alreadyProcessed: true })));\nconsole.log('parsed json first:', JSON.stringify(verifyWebhookEvent({ hasRawBuffer: false, sigMatches: false, ageSec: 5, alreadyProcessed: false })));`,
          expectedOutput: 'duplicate delivery: {"status":200,"action":"NOOP_IDEMPOTENT_DUPLICATE"}\nparsed json first: {"status":400,"action":"REJECT_BAD_SIG"}',
          lineByLine: [
            { line: 'alreadyProcessed -> 200 NOOP_IDEMPOTENT_DUPLICATE', explanation: 'Acknowledges provider retries cleanly with `200` while skipping duplicate billing mutations!' }
          ],
          exercise: {
            title: 'Webhook Verification & Deduplication Gate',
            question: 'Evaluate `hasRaw|sigOk|ageSec|seen` from `stdin` (`true|true|20|false` -> `PROCESS`, `false|true|20|false` -> `400_BAD_RAW`, `true|true|400|false` -> `400_REPLAY`, `true|true|10|true` -> `200_DEDUP`).',
            requirements: ['Check raw buffer & signature -> timestamp `<= 300` -> idempotency dedup', 'Print exact action verdict'],
            starterCode: `function webhookGate(raw, sig, age, seen) {\n  // TODO\n}\nconst [r, s, a, sn] = (stdin || 'true|true|20|false').trim().split('|');\nconsole.log(webhookGate(r === 'true', s === 'true', Number(a), sn === 'true'));`,
            hint: 'Check `!raw || !sig` -> `400_BAD_RAW`, `age > 300` -> `400_REPLAY`, `seen` -> `200_DEDUP`, else `PROCESS`.',
            testCases: [
              { input: 'true|true|20|false', expectedOutput: 'PROCESS' },
              { input: 'false|true|20|false', expectedOutput: '400_BAD_RAW' },
              { input: 'true|true|400|false', expectedOutput: '400_REPLAY' },
              { input: 'true|true|10|true', expectedOutput: '200_DEDUP' }
            ],
            solutionCode: `function webhookGate(raw, sig, age, seen) {\n  if (!raw || !sig) return '400_BAD_RAW';\n  if (age > 300) return '400_REPLAY';\n  if (seen) return '200_DEDUP';\n  return 'PROCESS';\n}\nconst [r, s, a, sn] = (stdin || 'true|true|20|false').trim().split('|');\nconsole.log(webhookGate(r === 'true', s === 'true', Number(a), sn === 'true'));`,
            solutionExplanation: 'Prevents middleware ordering failures, replay attacks, and duplicate webhook processing.'
          },
          mcqs: [
            { q: 'Why does `app.use(express.json()); app.post("/webhooks/stripe", ...)` break Stripe/GitHub webhook signature checks?', opts: ['No HTTPS', '`express.json()` consumes and parses the body stream into an Object before your webhook runs, losing exact raw byte formatting required for HMAC matching!', 'Blocks POST', 'Missing CORS'], ans: 1, exp: 'Register `express.raw({ type: "application/json" })` ABOVE `express.json()` (or capture `buf` in `express.json({ verify: (req, _res, buf) => req.rawBody = buf })`)!' },
            { q: 'When receiving an already-processed duplicate Stripe `event.id` cleanly, what HTTP status stops endless retries?', opts: ['`409 Conflict` (triggers retries!)', '`200 OK` immediately after verifying signature & skipping duplicate processing!', '`500`', '`400`'], ans: 1, exp: 'Non-2xx responses make providers keep hammering retries unnecessarily.' },
            { q: 'Why verify signed timestamp (`t=...` inside signature header) stays within `<= 5 minutes`?', opts: ['Sync clocks', 'Blocks attackers from replaying validly captured old webhook HTTP requests hours later!', 'Compresses JSON', 'Avoids CORS'], ans: 1, exp: 'Always include signed timestamps inside HMAC computations.' },
            { q: 'Method verifying `expectedSig` vs `receivedSig` Buffers cleanly without timing leaks?', opts: ['`===`', '`crypto.timingSafeEqual(a, b)` (after checking identical byte length)!', '`Buffer.compare` alone', '`indexOf`'], ans: 1, exp: 'Constant-time signature equality check cleanly.' },
            { q: 'Should Express webhook handlers execute slow email/PDF jobs BEFORE returning HTTP `200` to Stripe?', opts: ['Yes wait 30s', 'No—verify HMAC, persist event atomically into DB/queue, return `200` in <100ms, and process asynchronously!', 'Skip DB save', 'Disable TLS'], ans: 1, exp: 'Prevents provider webhook timeouts triggering repeated duplicate deliveries.' }
          ]
        },
        {
          id: 'exp-rate-limit-tiered',
          title: 'Tiered `express-rate-limit`, Auth Throttling & Anti-Brute-Force',
          chapterTitle: 'Chapter 3: Webhooks, Rate Limits & Streams',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Tight limits on /login & /otp (5 req/15m)', 'Relaxed limits on /api reads (100 req/min)', 'Redis store cleanly across clusters', 'skipSuccessfulRequests on auth'],
          shortSummary: 'Mount distinct rate limiters per risk surface: tight brute-force limits on `/api/auth/login` (`5–10` failed attempts per 15m) vs comfortable quotas on read `/api/tracks`.',
          whyImportant: 'Applying one global `1000 req/min` limiter everywhere leaves `/login` wide open to credential stuffing—and applying `5 req/15m` globally blocks normal SPA catalog navigation!',
          realWorldUse: 'Brute-force login protection, forgot-password SMS/email abuse prevention, and paid API tiers.',
          explanation: [
            'Attach a strict auth limiter specifically onto `/api/auth/login`, `/api/auth/register`, and `/api/auth/forgot-password` cleanly (consider `{ skipSuccessfulRequests: true }` so successful logins don’t burn quota!).',
            'Emit `RateLimit-*` standard headers (`standardHeaders: "draft-8"`) cleanly and store counters in Redis (`rate-limit-redis`) when deploying >1 Express replica.'
          ],
          howItWorks: 'Per-route middleware stacks compose cleanly: `app.use("/api/auth/login", loginLimiter); app.use("/api", apiLimiter);`.',
          syntax: `const loginLimiter = rateLimit({ windowMs: 15 * 60_000, limit: 10, skipSuccessfulRequests: true });`,
          keyRules: ['Apply tighter explicit rate limits onto auth, OTP, and contact endpoints separately from catalog reads.', 'Configure Redis backing store and exact `trust proxy` hops cleanly across clustered containers.'],
          commonMistakes: ['Putting `app.use(rateLimit({ max: 10 }))` globally at top locks users out right after loading 11 tracks/endpoints!', 'Counting valid successful refreshes toward failed login lockouts unnecessarily.'],
          terminology: [
            { term: 'Tiered Rate Limiting', definition: 'Attaching strict brute-force ceilings to auth endpoints and broader limits to normal API reads.' },
            { term: 'skipSuccessfulRequests', definition: 'Rate-limiter option exempting successful HTTP 2xx logins while throttling repeated wrong passwords.' }
          ],
          code: `function routeRateLimitPolicy(routeGroup, failedCount) {\n  const maxLimit = routeGroup === 'auth-login' ? 5 : 120;\n  return failedCount >= maxLimit ? { status: 429, allowed: false, limit: maxLimit } : { status: 200, allowed: true, remaining: maxLimit - failedCount };\n}\nconsole.log('auth 5th fail:', JSON.stringify(routeRateLimitPolicy('auth-login', 5)));\nconsole.log('catalog 40th req:', JSON.stringify(routeRateLimitPolicy('catalog-read', 40)));`,
          expectedOutput: 'auth 5th fail: {"status":429,"allowed":false,"limit":5}\ncatalog 40th req: {"status":200,"allowed":true,"remaining":80}',
          lineByLine: [
            { line: "routeGroup === 'auth-login' ? 5 : 120", explanation: 'Applies strict anti-brute-force ceiling cleanly strictly on login surfaces.' }
          ],
          exercise: {
            title: 'Tiered Endpoint Rate Limiter',
            question: 'Enforce ceiling `5` for `"auth"` and `60` for `"api"` (`stdin`: `auth:5` -> `429`, `api:25` -> `200`).',
            requirements: ['Enforce tier-specific quota boundaries accurately', 'Print `429` or `200` status code'],
            starterCode: `function tieredLimit(tier, hits) {\n  // TODO\n}\nconst [t, h] = (stdin || 'auth:5').trim().split(':');\nconsole.log(tieredLimit(t, Number(h)));`,
            hint: 'Compute `cap = tier === "auth" ? 5 : 60`; return `hits >= cap ? 429 : 200`.',
            testCases: [
              { input: 'auth:5', expectedOutput: '429' },
              { input: 'api:25', expectedOutput: '200' }
            ],
            solutionCode: `function tieredLimit(tier, hits) {\n  const cap = tier === 'auth' ? 5 : 60;\n  return hits >= cap ? 429 : 200;\n}\nconst [t, h] = (stdin || 'auth:5').trim().split(':');\nconsole.log(tieredLimit(t, Number(h)));`,
            solutionExplanation: 'Protects credential endpoints strictly without throttling normal API browsing.'
          },
          mcqs: [
            { q: 'Why mount separate limiters (`loginLimiter` at `5/15m` vs `apiLimiter` at `100/m`) rather than one single limiter across `app.use(limiter)`?', opts: ['No reason', 'One loose global limit fails to stop password brute-forcing on `/login`, while one tight global limit breaks normal catalog browsing!', 'Shorter syntax', 'Skips Redis'], ans: 1, exp: 'Match rate ceilings strictly to abuse risk per route tier!' },
            { q: 'Nice UX flag on Express `/login` rate limiters preventing a legitimate user on shared office Wi-Fi from hitting lockouts across repeated normal sessions?', opts: ['`skipFailedRequests: true`', '`skipSuccessfulRequests: true` (counts ONLY invalid 401 login failures cleanly against brute-force)!', '`max: 1`', '`legacyHeaders`'], ans: 1, exp: 'Remember to ALSO throttle by target normalized email/account key alongside IP!' },
            { q: 'Why MUST `/api/auth/login` rate limiting ALSO key by normalized `email` cleanly in addition to client `req.ip`?', opts: ['Faster SQL', 'Distributed credential-stuffing botnets rotate thousands of IPs attacking ONE victim account cleanly stopped by per-email limits!', 'Skips CORS', 'Needed for GET'], ans: 1, exp: 'Dual IP + account keys close distributed brute-force loopholes.' },
            { q: 'What breaks rate limiting silently if deployed across 4 horizontal Express replicas behind Nginx using default in-memory stores?', opts: ['Crashes app', 'Counters split across 4 separate Node heaps cleanly allowing 4x request quota—plug in Redis/Valkey store cleanly!', 'Slows JS', 'Drops cookies'], ans: 1, exp: 'Shared Redis keeps cluster-wide counts strictly atomic.' },
            { q: 'Before deploying `express-rate-limit` on Vercel/AWS/Cloudflare proxies, required `app.set` check?', opts: ['`app.set("etag", true)`', '`app.set("trust proxy", 1)` (exact proxy hop count so `req.ip` reads genuine clients cleanly without trusting fake headers)!', '`app.set("env")`', '`app.enable("strict routing")`'], ans: 1, exp: 'Prevents all users from colliding cleanly under the load balancer’s single IP `10.0.0.1`!' }
          ]
        },
        {
          id: 'exp-pino-http-tracing',
          title: 'Structured Logging (`pino-http`), Request IDs & Performance Timing',
          chapterTitle: 'Chapter 3: Webhooks, Rate Limits & Streams',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Attaching requestId via req.id', 'Auto-skipping noisy /healthz logs cleanly', 'Redacting cookies & auth headers', 'Emitting slow-query timing logs'],
          shortSummary: 'Attach high-speed JSON request logging (`pino-http`) cleanly generating per-request `req.id`, skipping noisy health-check spam, and redacting auth secrets automatically.',
          whyImportant: 'Printing verbose multi-line logs on every 5-second Kubernetes `/healthz` poll floods disk & billing while masking genuine slow queries and user errors!',
          realWorldUse: 'CloudWatch/Datadog API observability, latency p95 alerts, and support trace IDs.',
          explanation: [
            'Assign `const reqId = sanitizeId(req.headers["x-request-id"]) ?? crypto.randomUUID()` cleanly and echo `res.setHeader("X-Request-Id", reqId)` so frontend error toasts display trace IDs!',
            'Configure `autoLogging: { ignore: (req) => req.url === "/healthz" }` and strict `redact: ["req.headers.authorization", "req.headers.cookie"]` inside `pino-http`.'
          ],
          howItWorks: 'Async non-blocking structured JSON loggers serialize `{ reqId, method, url, statusCode, responseTime }` cleanly right on `res` `"finish"` without slowing active handlers.',
          syntax: `app.use(pinoHttp({ redact: ['req.headers.authorization', 'req.headers.cookie'], autoLogging: { ignore: (req) => req.url === '/healthz' } }));`,
          keyRules: ['Always ignore/sample routine `/healthz` & `/readyz` probe logs cleanly.', 'Always redact `authorization`, `cookie`, and password fields automatically in middleware loggers.'],
          commonMistakes: ['Trusting arbitrary huge 10KB user-supplied `X-Request-Id` strings directly into logs (validate UUID/alphanumeric max 64 chars cleanly!).', 'Using heavy `morgan` un-structured text strings instead of JSON fields cleanly filterable in log UI!'],
          terminology: [
            { term: 'X-Request-Id Correlation', definition: 'Propagating validated request trace IDs across response headers, logs, and downstream microservices.' },
            { term: 'Health Probe Filtering', definition: 'Suppressing repetitive 200 `/healthz` poll entries cleanly to keep error/business logs focused.' }
          ],
          code: `function buildHttpAccessLog({ path, status, ms, reqId }) {\n  if (path === '/healthz' && status === 200) return null;\n  return { reqId, path, status, ms, level: status >= 500 ? 'error' : status >= 400 ? 'warn' : 'info' };\n}\nconsole.log('health skip:', buildHttpAccessLog({ path: '/healthz', status: 200, ms: 1, reqId: 'r1' }));\nconsole.log('api warn:', JSON.stringify(buildHttpAccessLog({ path: '/api/tracks', status: 404, ms: 8, reqId: 'r2' })));`,
          expectedOutput: 'health skip: null\napi warn: {"reqId":"r2","path":"/api/tracks","status":404,"ms":8,"level":"warn"}',
          lineByLine: [
            { line: "if (path === '/healthz' && status === 200) return null;", explanation: 'Silences noisy 200 probe spam while still logging if `/healthz` ever returns `500`!' }
          ],
          exercise: {
            title: 'Structured Access Log Level Mapper',
            question: 'Write `logPolicy(path, status)` returning `"SKIP"` if `path === "/healthz" && status === 200`, `"ERROR"` if `>= 500`, `"WARN"` if `>= 400`, else `"INFO"` (`stdin`: `/api/a:500`).',
            requirements: ['Suppress strictly healthy `200 /healthz` checks', 'Classify 5xx -> `ERROR`, 4xx -> `WARN`, 2xx/3xx -> `INFO`'],
            starterCode: `function logPolicy(path, status) {\n  // TODO\n}\nconst [p, s] = (stdin || '/api/a:500').trim().split(':');\nconsole.log(logPolicy(p, Number(s)));`,
            hint: 'Check health skip -> `>= 500` -> `>= 400` -> `"INFO"`.',
            testCases: [
              { input: '/healthz:200', expectedOutput: 'SKIP' },
              { input: '/api/a:500', expectedOutput: 'ERROR' },
              { input: '/api/a:401', expectedOutput: 'WARN' }
            ],
            solutionCode: `function logPolicy(path, status) {\n  if (path === '/healthz' && status === 200) return 'SKIP';\n  if (status >= 500) return 'ERROR';\n  if (status >= 400) return 'WARN';\n  return 'INFO';\n}\nconst [p, s] = (stdin || '/api/a:500').trim().split(':');\nconsole.log(logPolicy(p, Number(s)));`,
            solutionExplanation: 'Keeps structured observability signals crisp without drowning logs in probe noise.'
          },
          mcqs: [
            { q: 'Why skip logging HTTP `200 /healthz` checks in `pino-http` while STILL logging if `/healthz` ever returns `500`?', opts: ['No reason', 'Healthy load-balancer checks fire thousands of times/hour flooding log bills, whereas a rare failure MUST show cleanly in alerts!', 'Speeds JSON', 'Blocks 404'], ans: 1, exp: 'Filter purely by `path === "/healthz" && res.statusCode < 400`!' },
            { q: 'Why strip/validate incoming client `X-Request-Id` headers (`^[a-zA-Z0-9_-]{8,64}$`) before writing to logs?', opts: ['Looks prettier', 'Blocks log-injection newlines (`\\r\\n`) or giant multi-KB garbage strings in `req.id`!', 'Faster TCP', 'Removes CORS'], ans: 1, exp: 'Generate clean `crypto.randomUUID()` fallback on invalid headers.' },
            { q: 'Two HTTP request headers you MUST always configure `redact` for inside `pino-http` serializers?', opts: ['`User-Agent` & `Accept`', '`req.headers.authorization` and `req.headers.cookie`!', '`Host` & `Content-Type`', '`Accept-Encoding`'], ans: 1, exp: 'Never store plain session cookies or Bearer JWT tokens in plaintext log archives.' },
            { q: 'Notice Express 5: where should per-request state like `reqId` live safely across deeply nested async service layers cleanly?', opts: ['`global.reqId`', '`AsyncLocalStorage` (paired with `res.locals` in Express)!', '`process.env`', '`window`'], ans: 1, exp: 'Isolates concurrent async requests cleanly.' },
            { q: 'Which log level pairs accurately with client typos (`404` / `400`) vs server exceptions (`500`)?', opts: ['`error` for both', '`warn` / `info` cleanly for expected 4xx client errors, reserving `error` alerts strictly for 5xx server faults!', '`debug` for 500', '`silent`'], ans: 1, exp: 'Keeps PagerDuty clean of 404 typo alerts!' }
          ]
        },
        {
          id: 'exp-streaming-sse-downloads',
          title: 'Express Streaming Downloads, SSE (`res.flushHeaders`) & `req.on("close")`',
          chapterTitle: 'Chapter 3: Webhooks, Rate Limits & Streams',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Flushing SSE headers immediately', 'Handling client aborts mid-stream cleanly', 'Checking res.writableEnded before writes', 'Streaming file attachments cleanly'],
          shortSummary: 'Build leak-free Express SSE streams and file downloads calling `res.flushHeaders()`, aborting background DB/AI work on `req.on("close")`, and using `res.download` / `pipeline`.',
          whyImportant: 'Continuing an expensive OpenAI/DB loop on an Express route after the user already closed the tab wastes money and crashes on writing to closed sockets!',
          realWorldUse: 'Streaming LLM chat endpoints, live test-run consoles, and protected PDF/CSV downloads.',
          explanation: [
            'Set `Content-Type: text/event-stream`, `Cache-Control: no-cache`, and call `res.flushHeaders()` immediately so clients start receiving the open stream right away.',
            'Attach an `AbortController` wired cleanly to `req.on("close", () => ac.abort())` so upstream AI/DB generators halt immediately when the browser tab closes!'
          ],
          howItWorks: 'Checking `!res.writableEnded` before calling `res.write(...)` plus tearing down heartbeat `setInterval` handles inside `req.on("close")` stops socket write exceptions cleanly.',
          syntax: `const ac = new AbortController();\nreq.on('close', () => { clearInterval(ping); ac.abort(); });`,
          keyRules: ['Bind `req.on("close", () => ac.abort())` on EVERY Express long-lived stream/LLM call cleanly!', 'Always validate download paths before passing into `res.download(safePath)`!'],
          commonMistakes: ['Passing raw user `?file=` into `res.download(req.query.file)` exposes arbitrary OS files (`/etc/passwd`)—MUST verify `root` containment first cleanly (or `res.sendFile(rel, { root: safeDir })`)!', 'Calling `res.write()` after client disconnected cleanly throws uncaught stream errors unless guarded!'],
          terminology: [
            { term: 'res.sendFile({ root }) Containment', definition: 'Express built-in option normalizing relative filenames strictly inside `root` cleanly rejecting `../`!' },
            { term: 'Upstream Abort Bridge', definition: 'Translating Express `req.on("close")` into `AbortController.abort()` so cancelled tabs halt expensive AI/DB jobs.' }
          ],
          code: `function runStreamStep(clientConnected, chunk) {\n  if (!clientConnected) return { written: false, upstreamAborted: true };\n  return { written: true, frame: 'data: ' + chunk + '\\n\\n' };\n}\nconsole.log('active:', JSON.stringify(runStreamStep(true, 'token-1')));\nconsole.log('closed:', JSON.stringify(runStreamStep(false, 'token-2')));`,
          expectedOutput: 'active: {"written":true,"frame":"data: token-1\\n\\n"}\nclosed: {"written":false,"upstreamAborted":true}',
          lineByLine: [
            { line: '!clientConnected -> upstreamAborted: true', explanation: 'Stops upstream AI/DB streaming work cleanly upon client disconnect.' }
          ],
          exercise: {
            title: 'SSE Write & Disconnect Safety Guard',
            question: 'Return `"ABORT_UPSTREAM"` if `closed === "true"` or `ended === "true"`, else `"WRITE:" + token` (`stdin`: `false:false:chunk1`).',
            requirements: ['Guard closed requests and ended streams cleanly before writing', 'Read `closed:ended:token` from `stdin`'],
            starterCode: `function streamWrite(closed, ended, tok) {\n  // TODO\n}\nconst [c, e, t] = (stdin || 'false:false:chunk1').trim().split(':');\nconsole.log(streamWrite(c === 'true', e === 'true', t));`,
            hint: 'Return `closed || ended ? "ABORT_UPSTREAM" : "WRITE:" + tok`.',
            testCases: [
              { input: 'false:false:chunk1', expectedOutput: 'WRITE:chunk1' },
              { input: 'true:false:chunk2', expectedOutput: 'ABORT_UPSTREAM' }
            ],
            solutionCode: `function streamWrite(closed, ended, tok) {\n  return closed || ended ? 'ABORT_UPSTREAM' : 'WRITE:' + tok;\n}\nconst [c, e, t] = (stdin || 'false:false:chunk1').trim().split(':');\nconsole.log(streamWrite(c === 'true', e === 'true', t));`,
            solutionExplanation: 'Prevents wasted compute and socket write crashes on closed client streams.'
          },
          mcqs: [
            { q: 'Built-in Express method safely serving dynamic user download files WITHOUT path-traversal if given `root` option?', opts: ['`res.download(userPath)` directly', '`res.sendFile(filename, { root: SAFE_UPLOAD_DIR, dotfiles: "deny" })` (still combine with auth/UUID keys)!', '`res.send(fs.readFileSync(...))`', '`res.redirect`'], ans: 1, exp: 'Passing `{ root, dotfiles: "deny" }` blocks `../` escapes AND hidden `.env` files natively!' },
            { q: 'Why wire `req.on("close", () => ac.abort())` into Express AI/LLM streaming routes?', opts: ['CSS color', 'Stops expensive OpenAI/Claude/Postgres streams immediately the second a user navigates away or clicks Stop!', 'Adds cookies', 'Sorts JSON'], ans: 1, exp: 'Saves massive upstream API cost & database locks cleanly!' },
            { q: 'Express response method pushing initial `200 OK text/event-stream` HTTP headers across TCP BEFORE sending event #1?', opts: ['`res.send()`', '`res.flushHeaders()`!', '`res.end()`', '`res.cookie()`'], ans: 1, exp: 'Tells browser `EventSource` / `fetch` the SSE stream opened immediately cleanly.' },
            { q: 'Notice in `res.sendFile(file, { root }, (err) => { ... })`: if sending fails mid-download because client closed socket (`ECONNABORTED`), guard?', opts: ['Send `res.status(500).json()` unconditionally', 'Check `if (!res.headersSent) next(err)` cleanly so partial stream breaks do NOT trigger `ERR_HTTP_HEADERS_SENT`!', 'Crash process', 'Retry file'], ans: 1, exp: 'Safeguards partially written download callbacks.' },
            { q: 'Why configure `dotfiles: "deny"` inside `express.static("public", { dotfiles: "deny" })`?', opts: ['Speeds HTML', 'Blocks requests cleanly (`403`) if `.env`, `.htaccess`, or `.git` ever sit inside static folders!', 'Minifies JS', 'Enables CORS'], ans: 1, exp: 'Explicit defensive hardening over default `ignore` (`404`).' }
          ]
        },
        {
          id: 'exp-crud-rest-patterns',
          title: 'Designing Full REST CRUD Endpoints (`GET/POST/PATCH/DELETE`) cleanly',
          chapterTitle: 'Chapter 3: Webhooks, Rate Limits & Streams',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['PUT replace vs PATCH partial update', 'Strict userId ownership scoping', 'Clean Location header on 201 Created', 'Handling SQL 23505 / 22P02 gracefully'],
          shortSummary: 'Build clean Express CRUD endpoints using `POST` (`201 Created`), `PATCH` (partial DTO updates), `DELETE` (`204 No Content`), and strict DB ownership checks.',
          whyImportant: 'Allowing `PATCH /api/notes/42` without checking `AND owner_id = req.user.id` creates classic Insecure Direct Object Reference (IDOR) vulnerabilities cleanly exploited by altering `:id`!',
          realWorldUse: 'User notes, bookmarks, course progress, and SaaS CRUD resources.',
          explanation: [
            'Use `PATCH` for partial field edits (e.g. changing only `{ title }` without wiping `{ completed }`) and `POST` returning `201 Created` cleanly with created DTO.',
            'ALWAYS include ownership scoping directly inside SQL (`WHERE id = $1 AND user_id = $2 RETURNING ...`)—if 0 rows return cleanly, emit `404` or `403`!'
          ],
          howItWorks: 'Single atomic `UPDATE ... WHERE id = $1 AND user_id = $2 RETURNING *` avoids race conditions between ownership checking and updating.',
          syntax: `const updated = await db.updateNote({ id: req.params.id, ownerId: req.user.id, patch: res.locals.body });\nif (!updated) return res.status(404).json({ error: 'Not found' });`,
          keyRules: ['Scope EVERY private user CRUD read/update/delete cleanly by BOTH resource `:id` AND `req.user.id`.', 'Map DB constraint codes (`23505` unique -> `409 Conflict`, `23503` FK -> `400`) cleanly instead of raw 500!'],
          commonMistakes: ['`DELETE FROM notes WHERE id = $1` trusting `:id` alone lets any logged-in student delete every other student’s private notes (IDOR)!'],
          terminology: [
            { term: 'IDOR (Insecure Direct Object Ref)', definition: 'Flaw allowing an authenticated user to access/edit another user’s record merely by changing numeric/UUID `:id` in URL.' },
            { term: 'Atomic Scoped Update', definition: 'Checking ownership directly inside the `WHERE id = $1 AND owner_id = $2` clause cleanly.' }
          ],
          code: `function updateNoteAtomic(notes, targetId, callerId, patchTitle) {\n  const note = notes.find((n) => n.id === targetId && n.ownerId === callerId);\n  if (!note) return { status: 404, error: 'NOT_FOUND_OR_FORBIDDEN' };\n  return { status: 200, updated: { ...note, title: patchTitle } };\n}\nconst dbNotes = [{ id: 'n1', ownerId: 'u_ada', title: 'Old' }];\nconsole.log('attacker:', JSON.stringify(updateNoteAtomic(dbNotes, 'n1', 'u_evil', 'Hacked')));\nconsole.log('owner:', JSON.stringify(updateNoteAtomic(dbNotes, 'n1', 'u_ada', 'Renamed')));`,
          expectedOutput: 'attacker: {"status":404,"error":"NOT_FOUND_OR_FORBIDDEN"}\nowner: {"status":200,"updated":{"id":"n1","ownerId":"u_ada","title":"Renamed"}}',
          lineByLine: [
            { line: 'n.id === targetId && n.ownerId === callerId', explanation: 'Enforces atomic ID + ownership check preventing cross-user IDOR edits cleanly.' }
          ],
          exercise: {
            title: 'Atomic IDOR Ownership CRUD Guard',
            question: 'Write `editResource(recordOwner, callerId, callerRole)` allowing `200:OK` strictly when `callerId === recordOwner || callerRole === "admin"`, else `404:DENIED` (`stdin`: `u1|u2|user`).',
            requirements: ['Allow exact record owner or explicit `"admin"` role cleanly', 'Block other authenticated users (`404`/`403`)'],
            starterCode: `function editResource(owner, caller, role) {\n  // TODO\n}\nconst [o, c, r] = (stdin || 'u1|u2|user').trim().split('|');\nconsole.log(editResource(o, c, r));`,
            hint: 'Return `(caller === owner || role === "admin") ? "200:OK" : "404:DENIED"`.',
            testCases: [
              { input: 'u1|u2|user', expectedOutput: '404:DENIED' },
              { input: 'u1|u1|user', expectedOutput: '200:OK' },
              { input: 'u1|u9|admin', expectedOutput: '200:OK' }
            ],
            solutionCode: `function editResource(owner, caller, role) {\n  return caller === owner || role === 'admin' ? '200:OK' : '404:DENIED';\n}\nconst [o, c, r] = (stdin || 'u1|u2|user').trim().split('|');\nconsole.log(editResource(o, c, r));`,
            solutionExplanation: 'Stops cross-account IDOR tampering cleanly across CRUD endpoints.'
          },
          mcqs: [
            { q: 'Why does returning `404 Not Found` (rather than leaking `"403: User 42 owns this private note"`) often make private IDOR responses even safer?', opts: ['Shorter word', 'Avoids confirming to attackers whether private record ID #42 even exists cleanly!', 'Faster SQL', 'Skips JSON'], ans: 1, exp: 'Common OWASP practice on private tenant/user records.' },
            { q: 'HTTP verb & response convention updating JUST one single `{ completed: true }` field on an existing task resource?', opts: ['`GET`', '`PATCH /api/tasks/:id` returning `200` with updated DTO cleanly!', '`PUT` clearing `title`', '`POST` duplicate'], ans: 1, exp: '`PUT` implies full replacement; `PATCH` cleanly applies partial updates.' },
            { q: 'Postgres SQL error code caught cleanly inside Express error handlers to emit `409 Conflict` when unique slugs/emails collide?', opts: ['`404`', '`err.code === "23505"` (Unique Violation)!', '`22P02`', '`ECONNREFUSED`'], ans: 1, exp: 'Map `22P02` invalid UUID/integer syntax cleanly to `400 Bad Request` too!' },
            { q: 'Why add `AND user_id = $2` directly inside SQL `DELETE FROM bookmarks WHERE id = $1 AND user_id = $2` instead of fetching first?', opts: ['Shorter SQL', 'Single atomic database round-trip eliminates TOCTOU gaps and guarantees zero cross-user deletes!', 'Skips indexes', 'Adds TLS'], ans: 1, exp: 'Check `result.rowCount === 0` -> `404`.' },
            { q: 'Expected HTTP status when `POST /api/bookmarks` creates a new bookmark resource cleanly?', opts: ['`200` only', '`201 Created` (returning created record JSON and optional `Location` header)!', '`204`', '`301`'], ans: 1, exp: 'Semantic REST creation status.' }
          ]
        },
        {
          id: 'exp-graceful-shutdown-health',
          title: 'Graceful Shutdown (`server.closeConnections`), `/readyz` & Express 5 Upgrades',
          chapterTitle: 'Chapter 3: Webhooks, Rate Limits & Streams',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Express server.close() + closeIdleConnections()', 'Flipping /readyz 503 on SIGTERM', 'Migrating Express 4 -> Express 5 cleanly', 'Zero dropped deploy sockets'],
          shortSummary: 'Wire zero-downtime `SIGTERM` shutdown cleanly onto Express using `server.closeIdleConnections()`, `/readyz` `503` signaling, and prepare cleanly for Express 5 breaking shifts.',
          whyImportant: 'Notice HTTP keep-alive browsers keep Express `server.close()` hanging for 60s on deploy UNLESS `server.closeIdleConnections()` closes idle keep-alive sockets immediately cleanly!',
          realWorldUse: 'Kubernetes/Docker zero-downtime rolling deploys and Express 4 -> 5 migrations.',
          explanation: [
            'In Node 18.2+, `server.close(done)` combined with `server.closeIdleConnections()` immediately drops idle browser sockets while allowing active requests to finish gracefully before shutting DB pools!',
            'Express 5 upgrade checklist: (1) upgrade async error forwarding, (2) update wildcards `*` -> `{*splat}`, (3) don’t mutate readonly `req.query`, (4) replace `res.send(404)` -> `res.sendStatus(404)`, (5) `req.host` includes port!'
          ],
          howItWorks: 'Node’s `server.closeIdleConnections()` keeps active HTTP flights completing smoothly while severing idle pooling immediately.',
          syntax: `process.on('SIGTERM', () => {\n  isDraining = true;\n  server.close(async () => { await pool.end(); process.exit(0); });\n  server.closeIdleConnections();\n});`,
          keyRules: ['Call `server.closeIdleConnections()` alongside `server.close()` on `SIGTERM`.', 'Run official Express 5 checks on `req.query` mutations and wildcard `*` routes before upgrading.'],
          commonMistakes: ['Calling `server.close()` WITHOUT `closeIdleConnections()` waits 60+ seconds on idle keep-alive browsers until Kubernetes `SIGKILL`s active users!', 'Using old `app.del()` (removed in Express 5—use `app.delete()`!).'],
          terminology: [
            { term: 'closeIdleConnections()', definition: 'Node `http.Server` method closing idle keep-alive sockets immediately during graceful shutdown without hurting active flights.' },
            { term: 'Express 5 req.query / wildcard', definition: 'Express 5 security & spec cleanups turning `req.query` readonly and requiring named `*splat` wildcards.' }
          ],
          code: `function runExpressShutdown({ idleSockets, activeRequests }) {\n  return { droppedIdle: idleSockets, drainedActive: activeRequests, exitCode: 0 };\n}\nconsole.log(JSON.stringify(runExpressShutdown({ idleSockets: 18, activeRequests: 3 })));`,
          expectedOutput: '{"droppedIdle":18,"drainedActive":3,"exitCode":0}',
          lineByLine: [
            { line: 'droppedIdle: 18, drainedActive: 3', explanation: 'Closes idle browser pools instantly cleanly while letting 3 active transactions finish safely.' }
          ],
          exercise: {
            title: 'Express 4 -> 5 Migration Readiness Check',
            question: 'Write `exp5Check(item)` returning `"UPDATE_WILDCARD"` for `"app.get(*)"`, `"READONLY_QUERY"` for `"req.query=x"`, `"USE_DELETE"` for `"app.del"`, else `"OK"` (`stdin`).',
            requirements: ['Detect all 3 breaking Express 5 migration pitfalls cleanly', 'Read code token from `stdin`'],
            starterCode: `function exp5Check(code) {\n  // TODO\n}\nconsole.log(exp5Check((stdin || 'app.get(*)').trim()));`,
            hint: 'Check `"app.get(*)"`, `"req.query=x"`, `"app.del"` cleanly.',
            testCases: [
              { input: 'app.get(*)', expectedOutput: 'UPDATE_WILDCARD' },
              { input: 'req.query=x', expectedOutput: 'READONLY_QUERY' },
              { input: 'app.del', expectedOutput: 'USE_DELETE' }
            ],
            solutionCode: `function exp5Check(code) {\n  if (code === 'app.get(*)') return 'UPDATE_WILDCARD';\n  if (code === 'req.query=x') return 'READONLY_QUERY';\n  if (code === 'app.del') return 'USE_DELETE';\n  return 'OK';\n}\nconsole.log(exp5Check((stdin || 'app.get(*)').trim()));`,
            solutionExplanation: 'Prevents breaking crashes during Express 4 to Express 5 upgrades.'
          },
          mcqs: [
            { q: 'Why call `server.closeIdleConnections()` cleanly right after `server.close()` during Express `SIGTERM`?', opts: ['Kills active users', 'Closes idle HTTP keep-alive sockets immediately so `server.close()` completes right after active requests finish instead of hanging 60s until SIGKILL!', 'Reloads routes', 'Saves CSS'], ans: 1, exp: 'Ships built-in since Node 18.2+ cleanly.' },
            { q: 'Three Express 4 things removed or changed cleanly in Express 5 to check BEFORE bumping `package.json`?', opts: ['JSON & GET', '`app.del()` removed (`app.delete`), `req.query` made readonly getter, and unnamed `app.get("*")` replaced by named `{*splat}`!', 'Removed `res.json()`', 'Removed `Router`'], ans: 1, exp: 'Also `res.send(status)` -> `res.sendStatus(status)` cleanly!' },
            { q: 'What happens to old `res.redirect("back")` calls cleanly in Express 5?', opts: ['Same forever', 'Removed due to open-redirect pitfalls unless explicitly writing `req.get("Referrer") || "/"` validated against own host!', 'Adds 301', 'Skips GET'], ans: 1, exp: 'Eliminates subtle header-driven open redirects cleanly!' },
            { q: 'Notice Express 5 `req.host` change compared to Express 4 when incoming `Host: localhost:3000`?', opts: ['Drops host', 'Express 5 `req.host` INCLUDES `:3000` port cleanly matching standard Host headers (v4 stripped port)!', 'Turns array', 'Includes HTTP'], ans: 1, exp: 'Use `req.hostname` cleanly when you strictly want the portless hostname.' },
            { q: 'Why include a `.unref()` fallback force-exit timer (e.g. `15s`) in Express `SIGTERM` handlers?', opts: ['Loops server', 'Safety net ensuring stuck long-lived client downloads cannot leave containers frozen past Kubernetes termination deadlines!', 'Faster requests', 'Clears pool'], ans: 1, exp: 'Best practice pairing graceful drain with hard deadline upper bound.' }
          ]
        },
        {
          id: 'exp-architecture-testing-deep',
          title: 'Modular Monolith Scaling, DI Testing & Production Checklist',
          chapterTitle: 'Chapter 3: Webhooks, Rate Limits & Streams',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Feature-based Express modules', 'Injecting repositories into routers', 'Static OpenAPI contract tests', 'Zero unguarded endpoints'],
          shortSummary: 'Organize multi-domain Express APIs cleanly by feature (`modules/tracks`, `modules/auth`), inject repositories via router factories (`tracksRouter(repo)`), and run contract audits.',
          whyImportant: 'Placing 40 routes inside `routes/api.js` and importing raw DB singletons directly makes modular testing and team scaling painful.',
          realWorldUse: 'Large Express SaaS backends cleanly tested via `createApp({ trackRepo, authService })`.',
          explanation: [
            'Build router factories (`export function createTracksRouter(service) { ... }`) wired together cleanly inside `createApp(deps)` so tests pass in fast fake repositories or isolated test Postgres schemas cleanly!',
            'Group each feature’s schema, router, service, and integration test together under `src/modules/<domain>/`.'
          ],
          howItWorks: 'Router factories invert dependencies cleanly without heavy IoC container frameworks.',
          syntax: `export function createTracksRouter(service) {\n  const r = express.Router();\n  r.get('/', async (_, res) => res.json({ data: await service.list() }));\n  return r;\n}`,
          keyRules: ['Compose Express `createApp(deps)` with injectable service/repository dependencies.', 'Colocate validation schemas, services, routes, and Supertest specs per feature module.'],
          commonMistakes: ['Importing singleton DB globals deeply inside every controller makes parallel integration tests fight over shared table state!'],
          terminology: [
            { term: 'Router Factory DI', definition: 'Passing explicit dependencies cleanly into `createApp(deps)` & `createFeatureRouter(service)` with zero IoC bloat.' },
            { term: 'Feature Module Cohesion', definition: 'Grouping schema, routes, service, repository, and tests together per domain capability.' }
          ],
          code: `function bootModularExpress(modules) {\n  return modules.map((m) => '/api/v1/' + m);\n}\nconsole.log('mounted mounts:', JSON.stringify(bootModularExpress(['auth', 'tracks', 'bookmarks'])));`,
          expectedOutput: 'mounted mounts: ["/api/v1/auth","/api/v1/tracks","/api/v1/bookmarks"]',
          lineByLine: [
            { line: "'/api/v1/' + m", explanation: 'Mounts isolated modular feature routers consistently under versioned prefix.' }
          ],
          exercise: {
            title: 'Express Feature Module Registry Audit',
            question: 'Verify module readiness from `hasSchema:hasAuth:hasTest` in `stdin` (`true:true:true` -> `MOUNT_OK`, else `INCOMPLETE`).',
            requirements: ['Ensure every mounted module defines validation schema, auth policy, and tests', 'Print verdict'],
            starterCode: `function auditModule(schema, auth, test) {\n  // TODO\n}\nconst [s, a, t] = (stdin || 'true:true:true').trim().split(':');\nconsole.log(auditModule(s === 'true', a === 'true', t === 'true'));`,
            hint: 'Return `schema && auth && test ? "MOUNT_OK" : "INCOMPLETE"`.',
            testCases: [
              { input: 'true:true:true', expectedOutput: 'MOUNT_OK' },
              { input: 'true:false:true', expectedOutput: 'INCOMPLETE' }
            ],
            solutionCode: `function auditModule(schema, auth, test) {\n  return schema && auth && test ? 'MOUNT_OK' : 'INCOMPLETE';\n}\nconst [s, a, t] = (stdin || 'true:true:true').trim().split(':');\nconsole.log(auditModule(s === 'true', a === 'true', t === 'true'));`,
            solutionExplanation: 'Maintains uniform engineering quality bar across all Express feature modules cleanly.'
          },
          mcqs: [
            { q: 'Biggest testing benefit of exporting `createApp({ trackRepo })` factory rather than hardcoding DB singleton imports everywhere?', opts: ['Larger bundle', 'Tests construct completely isolated Express app instances backed by mock/per-test DBs in parallel cleanly!', 'Skips JSON', 'Removes Helmet'], ans: 1, exp: 'Zero global state bleed across parallel specs!' },
            { q: 'Why colocate `tracks.schema.js`, `tracks.service.js`, `tracks.router.js`, and `tracks.test.js` together cleanly inside `modules/tracks/`?', opts: ['Smaller CSS', 'Engineers editing one endpoint see validation, auth, business logic, and tests together in one folder!', 'Faster TCP', 'Required by Express 5'], ans: 1, exp: 'Scales smoothly cleanly across 30+ domain APIs.' },
            { q: 'Where should `helmet()`, `cors()`, and `express.json()` mount relative to `/api/webhooks` and feature routers?', opts: ['Below routers', '`express.raw` webhook first -> `helmet` / `cors` / `express.json` -> feature routers -> JSON 404 -> 4-arg errorHandler!', 'After error handler', 'Random'], ans: 1, exp: 'Strict pipeline ordering keeps webhooks, security headers, parsing, and errors rock-solid.' },
            { q: 'Single best check preventing silent unauthenticated admin endpoints from shipping cleanly?', opts: ['Read README', 'Explicit negative Supertest `401` + `403` role specs verifying every admin/protected mutation!', 'Set `trust proxy`', 'Add `compression`'], ans: 1, exp: 'Automated security assertions never forget!' },
            { q: 'Why omit default HTML stack trace pages completely in production Express apps?', opts: ['Slow HTML', 'Confirm `NODE_ENV === "production"` (or custom 4-arg error middleware) hides `err.stack` strictly behind `requestId` JSON!', 'Blocks CSS', 'Need Express 4'], ans: 1, exp: 'Protects internal file layouts cleanly.' }
          ]
        }
      ]
    },
    {
      id: 'exp-m4-capstone-prep',
      title: 'Module 4: Production Reliability, Multi-Tenant Middleware & OpenAPI',
      description: 'Master multi-tenant org context middleware, response serialization safety (no secret leak DTOs), audit trails, BFF proxying cleanly, and production hardening checklists.',
      topics: [
        {
          id: 'exp-tenant-context-dto',
          title: 'Multi-Tenant `requireTenant` Middleware & Strict DTO Output Stripping',
          chapterTitle: 'Chapter 4: Enterprise Express Patterns',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['Validating org membership before SQL', 'Never trust x-tenant-id header without membership!', 'Strict DTO response projections', 'Preventing sensitive field leakage'],
          shortSummary: 'Verify user membership cleanly inside multi-tenant `requireOrgMember` middleware before loading tenant data, and wrap DB rows in strict DTO pickers so secrets never serialize to JSON.',
          whyImportant: 'Trusting `req.headers["x-org-id"]` blindly without checking Postgres `memberships` lets any registered user read ANY company’s data cleanly!',
          realWorldUse: 'B2B team SaaS workspaces, university portals, and multi-tenant LMS dashboards.',
          explanation: [
            'Attach `requireOrgMember`: read `orgId` cleanly, query `(user_id, org_id)` membership + role, bind onto `res.locals.tenant = { orgId, role }`, and pass `next()`—returning `403` otherwise!',
            'Project explicit public DTO responses cleanly (`toUserDTO(row)` picking `{ id, email, role }`) so new sensitive DB columns (`mfaSecret`, `passwordHash`) added months later never leak automatically in `res.json(user)`!'
          ],
          howItWorks: 'Allow-list DTO mappers act as a fail-closed firewall between database columns and HTTP JSON responses.',
          syntax: `const toUserDTO = ({ id, name, role }) => ({ id, name, role }); // explicitly excludes hashes & secrets!`,
          keyRules: ['Verify caller membership on EVERY multi-tenant `:orgId` route cleanly—never trust bare headers.', 'Always project explicit DTO fields cleanly before calling `res.json(...)`.'],
          commonMistakes: ['`res.json(await db.users.findUnique(...))` leaking `passwordHash` or `resetToken` whenever someone adds a DB column!', 'Forgetting `AND org_id = res.locals.tenant.orgId` on child queries cleanly (`WHERE id = :itemId` alone permits cross-tenant IDOR!).'],
          terminology: [
            { term: 'Fail-Closed DTO Mapper', definition: 'Explicit field picker preventing newly added private DB columns from accidentally serializing into API JSON.' },
            { term: 'Tenant Membership Guard', definition: 'Middleware verifying authenticated user actually belongs to requested `:orgId` with required role.' }
          ],
          code: `function serveTenantOrgNote({ userOrgs, reqOrgId, noteRow }) {\n  if (!userOrgs.includes(reqOrgId)) return { status: 403, error: 'NOT_ORG_MEMBER' };\n  if (noteRow.orgId !== reqOrgId) return { status: 404, error: 'CROSS_TENANT_BLOCKED' };\n  return { status: 200, dto: { id: noteRow.id, title: noteRow.title } };\n}\nconsole.log('cross-tenant:', JSON.stringify(serveTenantOrgNote({ userOrgs: ['org_A'], reqOrgId: 'org_A', noteRow: { id: 'n9', orgId: 'org_B', title: 'Secret', internalSecret: 'x' } })));\nconsole.log('valid:', JSON.stringify(serveTenantOrgNote({ userOrgs: ['org_A'], reqOrgId: 'org_A', noteRow: { id: 'n1', orgId: 'org_A', title: 'Public', internalSecret: 'x' } })));`,
          expectedOutput: 'cross-tenant: {"status":404,"error":"CROSS_TENANT_BLOCKED"}\nvalid: {"status":200,"dto":{"id":"n1","title":"Public"}}',
          lineByLine: [
            { line: 'noteRow.orgId !== reqOrgId', explanation: 'Enforces tenant isolation on resource lookup even after verifying org membership!' },
            { line: '{ id: noteRow.id, title: noteRow.title }', explanation: 'Explicit DTO mapper strips `internalSecret` cleanly.' }
          ],
          exercise: {
            title: 'Multi-Tenant Membership + DTO Filter',
            question: 'Evaluate `memberOrg|reqOrg|rowOrg` from `stdin` (`org1|org1|org1` -> `200`, `org1|org2|org2` -> `403`, `org1|org1|org2` -> `404`).',
            requirements: ['Check membership (`403`) BEFORE resource org scoping (`404`)', 'Print exact HTTP status code'],
            starterCode: `function tenantGate(memberOrg, reqOrg, rowOrg) {\n  // TODO\n}\nconst [m, rq, rw] = (stdin || 'org1|org1|org2').trim().split('|');\nconsole.log(tenantGate(m, rq, rw));`,
            hint: 'Return `memberOrg !== reqOrg ? 403 : (rowOrg !== reqOrg ? 404 : 200)`.',
            testCases: [
              { input: 'org1|org2|org2', expectedOutput: '403' },
              { input: 'org1|org1|org2', expectedOutput: '404' },
              { input: 'org1|org1|org1', expectedOutput: '200' }
            ],
            solutionCode: `function tenantGate(memberOrg, reqOrg, rowOrg) {\n  if (memberOrg !== reqOrg) return 403;\n  return rowOrg === reqOrg ? 200 : 404;\n}\nconst [m, rq, rw] = (stdin || 'org1|org1|org2').trim().split('|');\nconsole.log(tenantGate(m, rq, rw));`,
            solutionExplanation: 'Prevents both spoofed header org access (`403`) and cross-tenant ID leaks (`404`).'
          },
          mcqs: [
            { q: 'Silent data-leak bug when `app.get("/api/me", (req, res) => res.json(user))` returns raw ORM entities without DTO projection?', opts: ['No issue', 'Any future private DB column (`mfaBackupCodes`, `stripeSecret`) silently starts serializing publicly to browsers!', 'Slow JSON', 'Invalid headers'], ans: 1, exp: 'Use strict explicit `toDTO(row)` mappers (or explicit SQL `SELECT` columns)!' },
            { q: 'Why MUST child resource queries like `/orgs/:orgId/docs/:docId` include BOTH `WHERE id = $1 AND org_id = $2`?', opts: ['Faster SQL', 'Prevents a member of Org A from passing Org A’s `x-org-id` paired with Org B’s `docId` to leak Org B files!', 'Skips index', 'Required by CORS'], ans: 1, exp: 'Scope EVERY tenant child query explicitly by `org_id` cleanly!' },
            { q: 'Why NEVER trust `req.headers["x-tenant-id"]` cleanly unless `requireOrgMember` verifies `(req.user.id, headerOrgId)` in DB?', opts: ['Too short header', 'Any client can edit HTTP headers in curl/DevTools to impersonate another company tenant!', 'Case sensitive', 'Drops JSON'], ans: 1, exp: 'Authenticate user -> authorize org membership cleanly on every request.' },
            { q: 'Clean pattern storing `tenantContext` so every downstream Express service doesn’t pass `(orgId, userId)` through 10 args?', opts: ['`window.org`', 'Bind `{ orgId, userId, role }` cleanly on `res.locals` (and `AsyncLocalStorage` if deep)!', 'Global variable', 'Mutation cache'], ans: 1, exp: 'Safe isolated request scope.' },
            { q: 'Remember Postgres Row-Level Security (RLS): extra Express safeguard pairing nicely with `AND org_id = $2`?', opts: ['None', 'Setting tenant session variable inside checked-out Postgres transaction (`SET LOCAL app.tenant_id = ...`) enforces tenant isolation even inside DB itself!', 'Disables JSON', 'Skips Express'], ans: 1, exp: 'Zero-trust defense-in-depth at database layer cleanly!' }
          ]
        },
        {
          id: 'exp-audit-trails-compliance',
          title: 'Immutable Audit Logs, Correlation Headers & PII Hygiene',
          chapterTitle: 'Chapter 4: Enterprise Express Patterns',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Append-only admin audit events', 'Recording actor, action, target, reqId', 'Never trust client timestamps for audits', 'PII redaction in logs'],
          shortSummary: 'Record append-only security audit trails cleanly inside Express admin/billing mutations (`actorId`, `action`, `targetId`, `ip`, `reqId`) using server authoritative clocks.',
          whyImportant: 'When someone deletes a published course or changes billing plans in Admin Studio, teams need clear forensic answers on WHO triggered it and WHEN.',
          realWorldUse: 'Admin Studio edits, role promotions, permission changes, and SOC2 audit compliance.',
          explanation: [
            'Log domain audit events (`{ actorId: req.user.id, action: "TRACK_PUBLISHED", targetId, requestId }`) inside the same DB transaction or reliable outbox right when state changes.',
            'ALWAYS use server-generated `NOW()` timestamps and verified `req.user.id`—never trust client-supplied body timestamps or actor IDs!'
          ],
          howItWorks: 'Express middleware attaches `res.locals.requestId` & sanitized `req.ip` uniformly so audit writers consume consistent metadata.',
          syntax: `await tx.auditLog.create({ actorId: req.user.id, action: 'PUBLISH_LESSON', targetId: id, reqId: res.locals.requestId });`,
          keyRules: ['Use server-authoritative `NOW()` + `req.user.id` on all audit trails.', 'Do NOT mutate or delete existing audit trail rows—keep append-only!'],
          commonMistakes: ['Recording `{ password }` diffs inside audit logs (`before` / `after` JSON blobs containing secrets!).', 'Trusting `req.body.updatedAt` in security audit columns!'],
          terminology: [
            { term: 'Append-Only Audit Trail', definition: 'Immutable log table recording who performed sensitive changes, on what target, and server timestamp.' },
            { term: 'Secret-Free Diffs', definition: 'Stripping credentials/hashes before storing `before`/`after` mutation snapshots in audit tables.' }
          ],
          code: `function createAuditRecord({ actorId, action, targetId, changes, reqId }) {\n  const sanitized = { ...changes };\n  delete sanitized.password;\n  delete sanitized.token;\n  return { actorId, action, targetId, changes: sanitized, reqId, serverTs: true };\n}\nconsole.log(JSON.stringify(createAuditRecord({ actorId: 'admin_1', action: 'USER_UPDATE', targetId: 'u_9', changes: { role: 'mentor', password: 'raw' }, reqId: 'r_99' })));`,
          expectedOutput: '{"actorId":"admin_1","action":"USER_UPDATE","targetId":"u_9","changes":{"role":"mentor"},"reqId":"r_99","serverTs":true}',
          lineByLine: [
            { line: 'delete sanitized.password; delete sanitized.token;', explanation: 'Strips secrets cleanly before writing audit diff JSON!' }
          ],
          exercise: {
            title: 'Audit Trail Sanitizer',
            question: 'Write `auditSanitize(actor, action, keysCsv)` stripping `"password"` and `"secret"` cleanly (`stdin`: `u1|UPDATE|email,password,role` -> `u1:UPDATE:[email,role]`).',
            requirements: ['Drop secret keys before persisting audit change diffs', 'Preserve order of safe changed field names'],
            starterCode: `function auditSanitize(actor, act, csv) {\n  // TODO\n}\nconst [a, ac, k] = (stdin || 'u1|UPDATE|email,password,role').trim().split('|');\nconsole.log(auditSanitize(a, ac, k));`,
            hint: 'Filter out `"password"` and `"secret"` from `csv.split(",")`.',
            testCases: [
              { input: 'u1|UPDATE|email,password,role', expectedOutput: 'u1:UPDATE:[email,role]' }
            ],
            solutionCode: `function auditSanitize(actor, act, csv) {\n  const safe = csv.split(',').filter((x) => x !== 'password' && x !== 'secret');\n  return actor + ':' + act + ':[' + safe.join(',') + ']';\n}\nconst [a, ac, k] = (stdin || 'u1|UPDATE|email,password,role').trim().split('|');\nconsole.log(auditSanitize(a, ac, k));`,
            solutionExplanation: 'Maintains compliant forensic tracking without spilling sensitive secrets into audit logs.'
          },
          mcqs: [
            { q: 'Why strip `password`, `mfaSecret`, and `token` cleanly BEFORE serializing `after` JSON snapshots into `audit_logs`?', opts: ['Smaller font', 'Anyone reviewing SOC2 / Admin Audit UI could otherwise view plaintext/hashed user credentials!', 'SQL fails JSON', 'Faster index'], ans: 1, exp: 'Record `passwordChanged: true` boolean cleanly instead of field values!' },
            { q: 'Why MUST `actorId` and `timestamp` in audit records come strictly from verified `req.user.id` + server `NOW()`, never `req.body`?', opts: ['Faster SQL', 'Prevent attackers backdating actions or spoofing another admin’s `actorId`!', 'Needs Express 5', 'Saves RAM'], ans: 1, exp: 'Security audits require tamper-proof server attribution.' },
            { q: 'Database integrity guarantee linking admin update + audit insert together cleanly?', opts: ['Two separate `await` calls with `setTimeout`', 'Execute both inside the exact same Postgres SQL `BEGIN ... COMMIT` transaction!', 'Write CSV log', 'Client retry'], ans: 1, exp: 'If mutation rolls back, phantom audit entries never appear either!' },
            { q: 'Best practice for deleting/modifying rows in an `audit_logs` table?', opts: ['Allow admin `DELETE` button', 'Append-only (grant `INSERT` & `SELECT` strictly; disallow `UPDATE`/`DELETE` on audit table role)!', 'Store in `localStorage`', 'Overwrite daily'], ans: 1, exp: 'Preserves forensic non-repudiation.' },
            { q: 'Which middleware metadata links an Express HTTP error directly to an audit action cleanly?', opts: ['CSS class', '`requestId` (`X-Request-Id` / `res.locals.requestId`)!', '`User-Agent`', '`ETag`'], ans: 1, exp: 'Enables single-query tracing across logs + audit rows.' }
          ]
        },
        {
          id: 'exp-bff-proxy-patterns',
          title: 'BFF Pattern (Backend-for-Frontend), Hop Headers & Request Timeouts',
          chapterTitle: 'Chapter 4: Enterprise Express Patterns',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Express as thin React/Next BFF layer', 'Never blindly forward ALL headers/cookies!', 'Upstream AbortSignal timeouts', 'Preventing open proxy SSRF'],
          shortSummary: 'Build safe Express BFF aggregators calling internal microservices with strict allow-listed URLs, upstream timeouts (`AbortSignal.timeout`), and stripped hop-by-hop/cookie headers.',
          whyImportant: 'Forwarding ALL incoming `req.headers` blindly inside `fetch(upstreamUrl, { headers: req.headers })` leaks user session cookies to external APIs and breaks HTTP `Host`/`Content-Length` framing!',
          realWorldUse: 'Dashboard data aggregation, auth-cookie BFF tokens, and internal API gateways.',
          explanation: [
            'Construct explicit minimal upstream headers cleanly (`{ "x-request-id": reqId, "authorization": serviceToken }`)—NEVER spread raw `...req.headers` onto downstream fetches!',
            'Always enforce `AbortSignal.timeout(ms)` AND bridge client disconnect (`req.on("close")`) with `AbortSignal.any(...)` cleanly!'
          ],
          howItWorks: 'Stripping hop-by-hop headers (`host`, `connection`, `content-length`, `cookie`) prevents subtle TLS SNI mismatches and accidental user cookie exfiltration cleanly.',
          syntax: `const sig = AbortSignal.any([AbortSignal.timeout(5000), clientDisconnectAc.signal]);`,
          keyRules: ['Whitelist explicitly forwarded headers cleanly rather than spreading `...req.headers`.', 'Combine client-disconnect abort AND upstream timeout via `AbortSignal.any([...])`.'],
          commonMistakes: ['Passing `headers: req.headers` directly into `fetch(externalThirdPartyApi)` leaks user auth cookies + breaks `Host` TLS verification!', 'Missing timeouts lets slow downstream microservices exhaust Express worker sockets.'],
          terminology: [
            { term: 'BFF (Backend for Frontend)', definition: 'Express layer aggregating microservices, hiding third-party API keys, and translating session cookies cleanly.' },
            { term: 'AbortSignal.any()', definition: 'Combines client socket abort and fixed timeout deadlines cleanly into one upstream fetch signal.' }
          ],
          code: `function buildUpstreamHeaders(incoming, allowedForwardKeys, traceId) {\n  const out = { 'x-request-id': traceId };\n  for (const k of allowedForwardKeys) {\n    if (k in incoming) out[k] = incoming[k];\n  }\n  return out;\n}\nconsole.log(JSON.stringify(buildUpstreamHeaders({ host: 'api.app.io', cookie: 'sid=secret', accept: 'application/json' }, ['accept'], 'r_77')));`,
          expectedOutput: '{"x-request-id":"r_77","accept":"application/json"}',
          lineByLine: [
            { line: "['accept'] allow-list", explanation: 'Strips sensitive `cookie` and conflicting `host` headers cleanly before upstream fetches!' }
          ],
          exercise: {
            title: 'BFF Safe Header Allow-Lister',
            question: 'Filter comma headers (`host,cookie,accept,accept-language`) keeping strictly allow-listed `["accept","x-request-id"]` cleanly from `stdin` -> `["accept"]`.',
            requirements: ['Strip `cookie`, `host`, and `authorization` by default allow-list', 'Print surviving allowed header names JSON'],
            starterCode: `const ALLOW = new Set(['accept', 'x-request-id']);\nfunction filterHeaders(csv) {\n  // TODO\n}\nconsole.log(JSON.stringify(filterHeaders((stdin || 'host,cookie,accept').trim())));`,
            hint: 'Return `csv.split(",").filter((h) => ALLOW.has(h))`.',
            testCases: [
              { input: 'host,cookie,accept', expectedOutput: '["accept"]' },
              { input: 'cookie,authorization,x-request-id', expectedOutput: '["x-request-id"]' }
            ],
            solutionCode: `const ALLOW = new Set(['accept', 'x-request-id']);\nfunction filterHeaders(csv) {\n  return csv.split(',').filter((h) => ALLOW.has(h));\n}\nconsole.log(JSON.stringify(filterHeaders((stdin || 'host,cookie,accept').trim())));`,
            solutionExplanation: 'Prevents accidental user session cookie forwarding and HTTP framing bugs inside Express BFF proxies.'
          },
          mcqs: [
            { q: 'Two serious bugs caused by passing `headers: req.headers` straight into an external `fetch("https://partner-api.com", ...)` proxy inside Express?', opts: ['No issue', 'Sends conflicting `Host` header (breaking TLS/CDN routing!) AND leaks users’ private `Cookie`/`Authorization` secrets externally!', 'Fails CORS', 'Drops status'], ans: 1, exp: 'Whitelist strictly needed headers explicitly cleanly!' },
            { q: 'Modern Node 20+ helper combining BOTH a 4-second downstream timeout AND client tab-close abort cleanly into one `fetch` signal?', opts: ['`Promise.all`', '`AbortSignal.any([AbortSignal.timeout(4000), clientAc.signal])`!', '`setTimeout`', '`express.raw`'], ans: 1, exp: 'Cancels upstream work immediately on EITHER client abort or slow timeout!' },
            { q: 'Classic BFF value proposition keeping third-party OpenAI / Stripe secret keys secure cleanly for React SPAs?', opts: ['Encode keys Base64 on client', 'React calls your Express BFF cleanly using HttpOnly auth cookies, while Express attaches server-only API keys before calling third-party APIs!', 'Put keys in `.html`', 'Skip HTTPS'], ans: 1, exp: 'API secrets never touch browser JavaScript bundles cleanly.' },
            { q: 'What status code should an Express BFF gateway emit cleanly when a required upstream microservice times out (`TimeoutError`)?', opts: ['`200` blank', '`504 Gateway Timeout` (or `502 Bad Gateway` on upstream reject)!', '`404`', '`400`'], ans: 1, exp: 'Helps frontend telemetry distinguish downstream outages from client typos.' },
            { q: 'Why NEVER build a completely generic `/proxy?url=...` Express route accepting arbitrary unvalidated user target URLs?', opts: ['Too slow', 'Turns your API into an Open Proxy + SSRF gateway accessing internal cloud metadata (`169.254.169.254`) & attacking third parties!', 'Breaks `helmet`', 'Drops JSON'], ans: 1, exp: 'Route strictly to fixed internal endpoints or strictly allow-listed public hosts!' }
          ]
        },
        {
          id: 'exp-security-production-checklist',
          title: 'Express Production Hardening & Pre-Ship Security Audit',
          chapterTitle: 'Chapter 4: Enterprise Express Patterns',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Checking Helmet + strict CORS + rate limits', 'Express 4 async wrapping / Express 5 native', 'Validating queries/params/bodies cleanly', 'Masking 500 error traces'],
          shortSummary: 'Audit Express APIs cleanly across all production hardening axes: `helmet`, non-wildcard credential CORS, `express.json({ limit })`, RBAC + IDOR scoping, and graceful shutdown.',
          whyImportant: 'One forgotten `trust proxy`, `express.raw` order bug, or leaked `err.stack` can compromise production reliability or security—running a crisp checklist catches them before launch.',
          realWorldUse: 'Express API launch readiness gates and security reviews.',
          explanation: [
            'Verify all 6 pillars cleanly before production deploy: (1) `helmet()` + disabled `x-powered-by`, (2) allow-listed CORS + exact `trust proxy` hops, (3) schema-validated params/query/body + `limit` caps, (4) RBAC + atomic user/tenant ownership checks, (5) `pino-http` redacted logs, and (6) `/readyz` + `SIGTERM` `closeIdleConnections()` drain.',
            'Run negative Supertest cases (`400`, `401`, `403`, `404`, `429`) alongside happy `200` specs in CI!'
          ],
          howItWorks: 'Consolidating security, performance, and reliability controls cleanly inside `createApp()` guarantees uniform protection across every added Express module.',
          syntax: `// Launch Gate: Helmet -> Allowlist CORS -> Tiered Limits -> Zod Validation -> RBAC/IDOR -> Error Masking -> Drain`,
          keyRules: ['Keep every protected mutation explicitly covered by negative Supertest `401`/`403` tests.', 'Ensure zero unhandled async Express 4 routes or exposed stack traces remain.'],
          commonMistakes: ['Deploying dev shortcuts (`origin: true`, `err.stack` JSON, missing rate limits) accidentally into prod builds!'],
          terminology: [
            { term: 'Express Hardening Gate', definition: 'Systematic verification of middleware ordering, auth/IDOR checks, body limits, and graceful deploy drains.' },
            { term: 'Negative Security Spec', definition: 'Automated API test proving unauthorized, cross-tenant, or oversized payloads fail cleanly (`401`/`403`/`413`).' }
          ],
          code: `function auditExpressApp(flags) {\n  const missing = Object.entries(flags).filter(([, v]) => !v).map(([k]) => k);\n  return missing.length ? 'HOLD:' + missing.join(',') : 'EXPRESS_PROD_READY';\n}\nconsole.log(auditExpressApp({ helmetEnabled: true, corsAllowListed: true, asyncErrorsHandled: true, idorScoped: true, gracefulDrain: true }));`,
          expectedOutput: 'EXPRESS_PROD_READY',
          lineByLine: [
            { line: 'helmetEnabled && corsAllowListed && asyncErrorsHandled', explanation: 'Verifies end-to-end Express hardening controls cleanly before release.' }
          ],
          exercise: {
            title: 'Express Launch Readiness Gate',
            question: 'Evaluate `helmet:corsAllow:rbacScoped:drain` from `stdin` (`true:true:true:true` -> `SHIP_IT`, else `FIX_GAPS`).',
            requirements: ['Verify all 4 launch-critical checks are `"true"`', 'Print `"SHIP_IT"` or `"FIX_GAPS"`'],
            starterCode: `function launchGate(raw) {\n  // TODO\n}\nconsole.log(launchGate((stdin || 'true:true:true:true').trim()));`,
            hint: 'Return `raw.split(":").every(x => x === "true") ? "SHIP_IT" : "FIX_GAPS"`.',
            testCases: [
              { input: 'true:true:true:true', expectedOutput: 'SHIP_IT' },
              { input: 'true:false:true:true', expectedOutput: 'FIX_GAPS' }
            ],
            solutionCode: `function launchGate(raw) {\n  return raw.split(':').every((x) => x === 'true') ? 'SHIP_IT' : 'FIX_GAPS';\n}\nconsole.log(launchGate((stdin || 'true:true:true:true').trim()));`,
            solutionExplanation: 'Enforces verified production safety gates prior to deploy.'
          },
          mcqs: [
            { q: 'Correct registration order inside `src/app.js` for: (A) `express.json()`, (B) `/webhooks/stripe` with `express.raw()`, (C) `helmet()`, (D) 4-arg `errorHandler`?', opts: ['A -> B -> C -> D', 'C (`helmet`) -> B (`/webhooks/stripe` `express.raw`) -> A (`express.json`) -> routes -> 404 -> D (`errorHandler`)!', 'D -> C -> A -> B', 'Any order'], ans: 1, exp: 'Raw webhook matching stays intact, security headers apply globally, and error middleware catches all downstream rejections cleanly!' },
            { q: 'Why verify Supertest specs test BOTH `POST /api/admin/tracks` as Student (`403`) AND Guest (`401`)?', opts: ['Slows CI nicely', 'Directly verifies `requireAuth` AND `requireRole("admin")` are genuinely wired on admin routes cleanly!', 'Adds coverage badge only', 'Tests CSS'], ans: 1, exp: 'Eliminates accidental open-admin regressions cleanly.' },
            { q: 'Two things exposing Express 5 migration pitfalls (`app.get("*")` and `req.query = ...`) fix easily ahead of time?', opts: ['No fixes needed', 'Name wildcards (`/{*splat}`) and keep parsed queries cleanly inside `res.locals` instead of mutating `req.query`!', 'Use jQuery', 'Skip middleware'], ans: 1, exp: 'Works cleanly identically on Express 4 & Express 5!' },
            { q: 'Why NEVER return `res.status(500).json(err)` directly in production Express error middleware?', opts: ['Empty JSON', 'Exposes stack traces, DB credentials/queries, and Node versions straight to clients!', 'Slower fetch', 'Breaks status'], ans: 1, exp: 'Emit sanitized `{ error: { code: "INTERNAL_ERROR", requestId } }` cleanly.' },
            { q: 'What guarantees zero lost HTTP requests during Docker rolling deploys of your Express server?', opts: ['Fast CPU', 'Flip `/readyz` `503` on `SIGTERM`, run `server.close()` + `server.closeIdleConnections()`, drain DB pool, then exit `0`!', 'Set `limit: 50mb`', 'Add `compression`'], ans: 1, exp: 'Smooth zero-downtime restarts.' }
          ]
        },
        {
          id: 'exp-openapi-swagger-contracts',
          title: 'OpenAPI 3.1 Contracts, Generated SDK Types & Swagger UI Guards',
          chapterTitle: 'Chapter 4: Enterprise Express Patterns',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Schema-first Zod-to-OpenAPI spec generation', 'Zero spec drift against Express routes', 'Protecting /docs in non-dev environments', 'Generating typed TypeScript fetch clients'],
          shortSummary: 'Derive OpenAPI 3.1 JSON specs directly from the exact validation schemas used inside your Express route middleware so API docs and frontend TypeScript SDKs never drift from live code.',
          whyImportant: 'Hand-written YAML API docs rot within two sprints—generating OpenAPI schemas from runtime Zod/TypeBox validators keeps docs, validation errors, and React clients locked in sync!',
          realWorldUse: 'Partner REST portals, generated frontend API clients, and API contract testing in CI.',
          explanation: [
            'Attach schema descriptors directly alongside route validators (`registry.registerPath({ method: "post", path: "/api/v1/tracks", request: { body }, responses: { 201: { ... } } })`) rather than maintaining disconnected comments.',
            'Gate `/docs` and `/openapi.json` cleanly via environment flags (`process.env.EXPOSE_DOCS === "true"`) or internal VPN auth if endpoints are partner-private.'
          ],
          howItWorks: 'Single-source schema validators execute runtime request parsing AND emit OpenAPI JSON ASTs identically at build/boot time.',
          syntax: `app.use('/docs', ensureInternalAccess, swaggerUi.serve, swaggerUi.setup(openApiSpec));`,
          keyRules: ['Generate OpenAPI schemas directly from runtime route validators—never double-write YAML by hand.', 'Guard interactive Swagger UI routes carefully if routes expose private internal operations.'],
          commonMistakes: ['Exposing `/api-docs` with hardcoded staging bearer tokens inside production bundles!', 'Updating controller fields in TypeScript while leaving old OpenAPI response schemas stale.'],
          terminology: [
            { term: 'OpenAPI Contract Drift', definition: 'Mismatch between documented API JSON payloads and actual Express runtime request/response behavior.' },
            { term: 'Single-Source Validator', definition: 'Runtime schema (e.g., Zod/Valibot) producing both request checks and OpenAPI spec output cleanly.' }
          ],
          code: `function buildOpenApiOperation(method, path, requiredFields, responseStatus) {\n  return {\n    method: method.toUpperCase(),\n    path,\n    requestBodyRequired: requiredFields,\n    responses: { [String(responseStatus)]: { description: 'OK' } }\n  };\n}\nconsole.log(JSON.stringify(buildOpenApiOperation('post', '/api/v1/bookmarks', ['trackId', 'topicId'], 201)));`,
          expectedOutput: '{"method":"POST","path":"/api/v1/bookmarks","requestBodyRequired":["trackId","topicId"],"responses":{"201":{"description":"OK"}}}',
          lineByLine: [
            { line: 'requestBodyRequired: requiredFields', explanation: 'Shares the same field array driving request validation directly into the generated spec object!' },
            { line: '[String(responseStatus)]', explanation: 'Maps numeric HTTP status keys into OpenAPI string response status fields cleanly.' }
          ],
          exercise: {
            title: 'OpenAPI Path Spec Builder',
            question: 'Format `METHOD|/path|status` from `stdin` (e.g., `post|/api/v1/notes|201`) into JSON `{"method":"POST","path":"/api/v1/notes","status":201}`.',
            requirements: ['Uppercase HTTP method', 'Convert HTTP status to integer cleanly'],
            starterCode: `function toOpSpec(line) {\n  // TODO\n}\nconsole.log(JSON.stringify(toOpSpec((stdin || 'post|/api/v1/notes|201').trim())));`,
            hint: 'Split on `"|"` cleanly -> `method.toUpperCase()`, `path`, `Number(status)`.',
            testCases: [
              { input: 'post|/api/v1/notes|201', expectedOutput: '{"method":"POST","path":"/api/v1/notes","status":201}' },
              { input: 'get|/api/v1/tracks|200', expectedOutput: '{"method":"GET","path":"/api/v1/tracks","status":200}' }
            ],
            solutionCode: `function toOpSpec(line) {\n  const [method, path, status] = line.split('|');\n  return { method: method.toUpperCase(), path, status: Number(status) };\n}\nconsole.log(JSON.stringify(toOpSpec((stdin || 'post|/api/v1/notes|201').trim())));`,
            solutionExplanation: 'Produces deterministic normalized OpenAPI route metadata directly from route registration config.'
          },
          mcqs: [
            { q: 'Biggest architectural advantage of generating OpenAPI JSON from Zod/TypeBox validators instead of separate hand-edited YAML?', opts: ['Smaller font size', 'Runtime input validation and API documentation come from one source of truth—impossible for docs to silently drift!', 'Faster gzip', 'Skips HTTP parsing'], ans: 1, exp: 'Changes to validation rules immediately update OpenAPI specs & client SDKs cleanly!' },
            { q: 'Why guard `/docs` (`swagger-ui-express`) carefully on internal admin or multi-tenant Express APIs?', opts: ['CSS breaks CORS', 'Public Swagger schemas expose exact internal endpoints, parameters, and admin routes cleanly to attackers!', 'Slows Node boot', 'Drops cookies'], ans: 1, exp: 'Expose docs publicly only for public developer APIs—protect internal specs behind VPN/auth.' },
            { q: 'What header should OpenAPI-driven codegen tools read to keep client TypeScript SDKs automatically versioned cleanly?', opts: ['`User-Agent`', 'The `info.version` and typed `components.schemas` exported cleanly from `/openapi.json` during CI build!', '`X-Powered-By`', '`ETag`'], ans: 1, exp: 'CI runs `openapi-typescript` whenever server schemas change.' },
            { q: 'What subtle middleware bug happens if you register `swagger-ui` AFTER a strict wildcard 404 catch-all handler?', opts: ['Duplicate JSON', 'Requests to `/docs` hit the 404 handler first and never reach Swagger UI!', 'Skips Helmet', 'Breaks PostgreSQL'], ans: 1, exp: 'Always mount docs/routes BEFORE your terminal 404 fallback cleanly.' },
            { q: 'Why strip strict CSP `unsafe-inline` warnings cleanly using a scoped CSP override ONLY on `/docs` if Swagger UI inline scripts need it?', opts: ['Global `unsafe-inline` is unsafe on app API/HTML routes; scoping docs CSP preserves strict security everywhere else!', 'Faster Express router', 'Enables HTTP/3', 'Saves RAM'], ans: 1, exp: 'Never weaken global Helmet CSP across the whole API just for a `/docs` route.' }
          ]
        },
        {
          id: 'exp-sse-background-jobs',
          title: 'Server-Sent Events (SSE) & Non-Blocking Job Dispatch in Express',
          chapterTitle: 'Chapter 4: Enterprise Express Patterns',
          difficulty: 'Advanced',
          estimatedMinutes: 18,
          subtopics: ['202 Accepted async job handoff', 'Server-Sent Events headers & flushing', 'Handling client disconnect cleanup (`req.on("close")`)', 'Heartbeat keepalives against proxy timeouts'],
          shortSummary: 'Avoid blocking Express HTTP threads on 30-second PDF/AI/export jobs—return `202 Accepted` with a job ID cleanly, and stream live progress via SSE (`text/event-stream`) with `close` cleanup.',
          whyImportant: 'Holding open normal HTTP `POST` requests for slow exports triggers 30s load-balancer `504` timeouts and holds sockets hostage—`202 Accepted` + SSE solves both cleanly!',
          realWorldUse: 'Real-time progress bars, AI token streams, bulk CSV/report generation, and CI log viewers.',
          explanation: [
            'Enqueue slow jobs onto BullMQ/worker queues cleanly and return HTTP `202 Accepted` + `{ jobId, statusUrl }` within 20ms.',
            'On SSE `GET /api/jobs/:id/events`, set `Content-Type: text/event-stream`, `Cache-Control: no-cache`, write `data: {...}\\n\\n`, emit periodic `: ping\\n\\n` heartbeats, and ALWAYS unsubscribe listeners inside `req.on("close", ...)`!'
          ],
          howItWorks: 'Express holds the lightweight chunked HTTP response open while pushing newline-delimited SSE frames asynchronously and cleaning up on socket close.',
          syntax: `res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });`,
          keyRules: ['Return `202 Accepted` immediately for long-running background jobs cleanly.', 'Always remove event listeners & clear heartbeat `setInterval` timers inside `req.on("close")` to prevent memory leaks!'],
          commonMistakes: ['Forgetting `clearInterval` / `.off(...)` when users close tabs—leaks timers and event listeners linearly on every request!', 'Putting `compression()` in front of SSE without `res.flushHeaders()` buffering chunks invisibly until timeout!'],
          terminology: [
            { term: 'HTTP 202 Accepted', definition: 'Standard status indicating Express accepted valid async work cleanly onto a background queue without blocking completion.' },
            { term: 'SSE Frame (`data: ...\\n\\n`)', definition: 'Double-newline-terminated UTF-8 event packet streamed over standard HTTP `EventSource`.' }
          ],
          code: `function formatSseFrame(eventName, payload) {\n  return \`event: \${eventName}\\ndata: \${JSON.stringify(payload)}\\n\\n\`;\n}\nconsole.log(formatSseFrame('progress', { jobId: 'j_9', pct: 75 }).trimEnd());`,
          expectedOutput: 'event: progress\ndata: {"jobId":"j_9","pct":75}',
          lineByLine: [
            { line: 'event: ${eventName}', explanation: 'Names the custom SSE event channel so browser `es.addEventListener("progress", ...)` dispatches cleanly.' },
            { line: '\\n\\n terminator', explanation: 'Blank line signals browsers immediately to dispatch the completed SSE message frame.' }
          ],
          exercise: {
            title: 'SSE Progress Frame Formatter',
            question: 'Format `eventName|step|pct` from `stdin` (e.g., `progress|compile|80`) into two-line SSE string `event: progress\\ndata: {"step":"compile","pct":80}`.',
            requirements: ['Format exact `event:` and JSON `data:` lines', 'Parse `pct` as number'],
            starterCode: `function toSse(line) {\n  // TODO\n}\nconsole.log(toSse((stdin || 'progress|compile|80').trim()));`,
            hint: 'Return `` `event: ${ev}\\ndata: ${JSON.stringify({ step, pct: Number(pct) })}` ``.',
            testCases: [
              { input: 'progress|compile|80', expectedOutput: 'event: progress\ndata: {"step":"compile","pct":80}' },
              { input: 'done|publish|100', expectedOutput: 'event: done\ndata: {"step":"publish","pct":100}' }
            ],
            solutionCode: `function toSse(line) {\n  const [ev, step, pct] = line.split('|');\n  return \`event: \${ev}\\ndata: \${JSON.stringify({ step, pct: Number(pct) })}\`;\n}\nconsole.log(toSse((stdin || 'progress|compile|80').trim()));`,
            solutionExplanation: 'Emits well-formed SSE event frames ready for browser EventSource listeners cleanly.'
          },
          mcqs: [
            { q: 'Why return HTTP `202 Accepted` instead of waiting inside Express `POST /api/reports` for a 45-second export?', opts: ['Smaller JSON', 'Load balancers/browsers time out around 30–60s (`504`); returning `202` + `jobId` lets background workers process reliably while clients poll or stream SSE!', 'Required by Helmet', 'Skips auth'], ans: 1, exp: 'Keeps Express HTTP worker latency under ~50ms regardless of export duration!' },
            { q: 'Classic Node memory leak inside Express SSE endpoints when clients repeatedly open and close browser tabs?', opts: ['No `cors`', 'Creating `setInterval` heartbeats or EventEmitter listeners per SSE request without tearing them down inside `req.on("close")`!', 'Wrong status code', 'Missing JSON'], ans: 1, exp: 'Always pair every SSE subscription with `req.on("close", cleanup)`!' },
            { q: 'What Express middleware subtly breaks streaming SSE frames by holding chunks buffered in memory?', opts: ['`helmet()`', '`compression()` buffering small writes unless bypassed (`res.setHeader("X-Accel-Buffering", "no")` / filter function)!', '`cors()`', '`express.Router()`'], ans: 1, exp: 'Disable compression buffering on `text/event-stream` responses!' },
            { q: 'Why send `: keepalive\\n\\n` SSE comments every ~15–20 seconds cleanly?', opts: ['Sends JSON data', 'Prevents Nginx/Cloudflare/ALB idle-connection timeouts from dropping quiet open streams!', 'Clears Redis', 'Stops retries'], ans: 1, exp: 'SSE lines starting with `:` are valid spec comments ignored cleanly by client handlers while resetting proxy idle timers.' },
            { q: 'What header tells Nginx reverse proxies NOT to buffer Express SSE `res.write(...)` chunks cleanly?', opts: ['`X-Frame-Options`', '`X-Accel-Buffering: no`!', '`Content-Length`', '`ETag`'], ans: 1, exp: 'Forces real-time chunk delivery through Nginx proxies.' }
          ]
        }
      ]
    },
    {
      id: 'exp-m5-projects-interview',
      title: 'Module 5: Projects & Senior Express.js API Interview Prep',
      description: 'Senior Express.js interview mastery plus Beginner, Intermediate, and Capstone Express API projects.',
      topics: [
        {
          id: 'exp-interview-prep',
          title: 'Top Express.js Interview Questions (Middleware Order, Async 4 vs 5, CORS, Webhooks)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 25,
          subtopics: ['4-arg error middleware signature', 'Express 4 async hang vs Express 5', 'express.raw() webhook ordering', 'IDOR scoping & CORS credentials'],
          shortSummary: 'Synthesize battle-tested Express engineering mastery cleanly: middleware order & `ERR_HTTP_HEADERS_SENT`, Express 5 async errors, raw webhooks, CORS credentials traps, and `mergeParams`.',
          whyImportant: 'Backend interviews test debugging instincts directly—catching missing `return`, 3-arg error handlers, `mergeParams`, and `origin: true` credentials traps immediately separates senior engineers.',
          realWorldUse: 'Node/Express backend interviews and production API reviews.',
          explanation: [
            'Explain cleanly why `fn.length === 4` matters in Express error handlers, why `express.raw` belongs above `express.json`, and why `{ mergeParams: true }` fixes nested routers.',
            'Contrast `401` vs `403`, offset vs cursor pagination, and Express 4 -> Express 5 behavioral upgrades clearly.'
          ],
          howItWorks: 'Tests diagnostic decision mapping cleanly in runnable JavaScript.',
          syntax: `// Express Mastery: Return after res.json() | 4-arg error handler | mergeParams | raw before json | RBAC + IDOR`,
          keyRules: ['Keep `req` & `res` decoupled from Services cleanly.', 'Verify CORS origin lists explicitly when `credentials: true`.'],
          commonMistakes: ['Putting `app.listen()` in `app.js` or letting Express 4 `async` handlers omit `.catch(next)`.'],
          terminology: [
            { term: 'Pipeline Diagnostic', definition: 'Tracing exact Express middleware index ordering cleanly to isolate headers-sent, empty-body, or raw-body issues.' },
            { term: 'Fail-Closed Guard', definition: 'Rejecting unauthorized/malformed/cross-tenant requests early before reaching DB calls.' }
          ],
          code: `function expressFixBank(symptom) {\n  const fixes = {\n    headersSent: 'Add return before res.status().json()',\n    errMiddlewareSkipped: 'Use all 4 args (err, req, res, next)',\n    stripeSigFail: 'Mount express.raw() BEFORE express.json()',\n    missingParentParam: 'Set express.Router({ mergeParams: true })'\n  };\n  return fixes[symptom] || 'Check middleware registration order';\n}\nconsole.log(expressFixBank('errMiddlewareSkipped'));\nconsole.log(expressFixBank('stripeSigFail'));`,
          expectedOutput: 'Use all 4 args (err, req, res, next)\nMount express.raw() BEFORE express.json()',
          lineByLine: [
            { line: 'expressFixBank(...)', explanation: 'Maps common live Express production failures directly to root-cause fixes.' }
          ],
          exercise: {
            title: 'Express Failure Diagnosis Resolver',
            question: 'Map `"missingParentParam"` -> `"mergeParams"`, `"stripeRawFail"` -> `"rawBeforeJson"`, `"threeArgErr"` -> `"fourArgHandler"` cleanly from `stdin`.',
            requirements: ['Diagnose exact Express configuration fix per failure symptom', 'Read symptom key from `stdin`'],
            starterCode: `function diagnoseExp(sym) {\n  // TODO\n}\nconsole.log(diagnoseExp((stdin || 'missingParentParam').trim()));`,
            hint: 'Map the 3 symptoms cleanly to exact keyword strings.',
            testCases: [
              { input: 'missingParentParam', expectedOutput: 'mergeParams' },
              { input: 'stripeRawFail', expectedOutput: 'rawBeforeJson' },
              { input: 'threeArgErr', expectedOutput: 'fourArgHandler' }
            ],
            solutionCode: `function diagnoseExp(sym) {\n  const m = { missingParentParam: 'mergeParams', stripeRawFail: 'rawBeforeJson', threeArgErr: 'fourArgHandler' };\n  return m[sym] || 'checkOrder';\n}\nconsole.log(diagnoseExp((stdin || 'missingParentParam').trim()));`,
            solutionExplanation: 'Locks in root diagnostics across routing, middleware arity, and raw webhooks.'
          },
          mcqs: [
            { q: 'Why does `app.use((err, req, res) => res.status(500).json(...))` NEVER run when calling `next(err)`?', opts: ['Syntax bug', 'Express requires ALL FOUR parameters `(err, req, res, next)` cleanly—3-arg callbacks register as regular middleware instead!', 'Wrong port', 'Only Express 4'], ans: 1, exp: 'Function arity (`fn.length === 4`) determines Express error middleware detection!' },
            { q: 'Why does `app.post("/webhooks", express.raw({ type: "application/json" }), ...)` FAIL if registered AFTER global `app.use(express.json())`?', opts: ['Wrong MIME', 'Global `express.json()` already read and parsed the stream into an Object before the webhook route runs!', 'Blocks CORS', 'Timeout'], ans: 1, exp: 'Register raw routes before `express.json()` (or capture `rawBody` inside `verify`).' },
            { q: 'Classic fix when nested `/orgs/:orgId/billing` router reads `req.params.orgId === undefined`?', opts: ['Query SQL directly', 'Create the child router cleanly via `express.Router({ mergeParams: true })`!', 'Use global var', 'Put `:orgId` in body'], ans: 1, exp: 'Shares parent `:orgId` route parameter cleanly.' },
            { q: 'Two checks preventing credential theft over CORS in Express cookie-auth APIs?', opts: ['Set `origin: "*"` + `credentials: true` (blocked by spec AND unsafe!)', 'Strict allow-listed `origin: ["https://trusted.app"]` + Origin CSRF header validation on mutations!', 'Remove HTTPS', 'Disable Helmet'], ans: 1, exp: 'Avoid dynamic `origin: true` reflections with credentials cleanly.' },
            { q: 'What separates `app.js` cleanly from `server.js` so CI Supertest runs never crash with `EADDRINUSE`?', opts: ['Random sleeps', 'Keep `app.listen()` out of `app.js`; export `createApp()` factory cleanly for Supertest!', 'Hardcode port 9999', 'Only test 1 file'], ans: 1, exp: 'Allows parallel Supertest suites with zero port collisions cleanly.' }
          ]
        },
        {
          id: 'exp-project-beginner',
          title: 'Project 1 (Beginner): Modular REST Router + Error Envelope Handler',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 25,
          subtopics: ['Static before :slug route order', 'Clean express.json + Zod-like validation', 'Canonical JSON 404/400 envelope'],
          shortSummary: 'Implement an Express route dispatcher ordering static `/featured` ahead of `/:slug`, validating POST payloads, and returning consistent JSON envelopes.',
          whyImportant: 'Establishes clean route ordering and error normalization before scaling endpoints.',
          realWorldUse: 'REST catalog endpoints, health routes, and validation middlewares.',
          explanation: ['Match specific routes before param wildcards, validate input body cleanly, and return unified `{ data }` or `{ error }` envelopes.'],
          howItWorks: 'Simulates an Express Router handling GET `/featured`, GET `/:slug`, and validated POST requests cleanly.',
          syntax: `router.get('/featured', getFeatured); router.get('/:slug', getBySlug); // static first!`,
          keyRules: ['Keep static routes above `:param` routes cleanly.', 'Return structured JSON consistently even on 404/400 errors.'],
          commonMistakes: ['Letting `/:slug` intercept `/featured` or crashing on missing POST fields without 400 checks.'],
          terminology: [{ term: 'Normalized REST Router', definition: 'Consistent route precedence paired with uniform `{ data }` / `{ error }` JSON formatting.' }],
          code: `const TRACKS = [{ slug: 'dsa', featured: true }, { slug: 'express', featured: false }];\nfunction handleTracksRouter(method, path, body = {}) {\n  if (method === 'GET' && path === '/featured') return { status: 200, data: TRACKS.filter((t) => t.featured) };\n  if (method === 'GET') {\n    const found = TRACKS.find((t) => '/' + t.slug === path);\n    return found ? { status: 200, data: found } : { status: 404, error: { code: 'NOT_FOUND' } };\n  }\n  if (method === 'POST') {\n    if (!body.slug) return { status: 400, error: { code: 'VALIDATION_ERROR' } };\n    return { status: 201, data: { slug: body.slug } };\n  }\n  return { status: 405, error: { code: 'METHOD_NOT_ALLOWED' } };\n}\nconsole.log('featured:', JSON.stringify(handleTracksRouter('GET', '/featured')));\nconsole.log('missing:', JSON.stringify(handleTracksRouter('GET', '/nope')));`,
          expectedOutput: 'featured: {"status":200,"data":[{"slug":"dsa","featured":true}]}\nmissing: {"status":404,"error":{"code":"NOT_FOUND"}}',
          lineByLine: [
            { line: "if (method === 'GET' && path === '/featured')", explanation: 'Checks `/featured` BEFORE `/:slug` lookup cleanly preventing route shadowing.' }
          ],
          exercise: {
            title: 'Tracks Express Router Handler',
            question: 'Route `method|path` from `stdin` (`GET|/featured` -> `200:featured`, `GET|/dsa` -> `200:slug:dsa`, `GET|/bad` -> `404:NOT_FOUND`).',
            requirements: ['Prioritize `/featured` cleanly ahead of `:slug`', 'Return `404:NOT_FOUND` on unknown slugs (`known: dsa,express`)'],
            starterCode: `function routeTracks(method, path) {\n  // TODO\n}\nconst [m, p] = (stdin || 'GET|/featured').trim().split('|');\nconsole.log(routeTracks(m, p));`,
            hint: 'Check `/featured` -> `"200:featured"`, `"/dsa"` or `"/express"` -> `"200:slug:" + p.slice(1)`, else `"404:NOT_FOUND"`.',
            testCases: [
              { input: 'GET|/featured', expectedOutput: '200:featured' },
              { input: 'GET|/dsa', expectedOutput: '200:slug:dsa' },
              { input: 'GET|/bad', expectedOutput: '404:NOT_FOUND' }
            ],
            solutionCode: `function routeTracks(method, path) {\n  if (method === 'GET' && path === '/featured') return '200:featured';\n  if (method === 'GET' && (path === '/dsa' || path === '/express')) return '200:slug:' + path.slice(1);\n  return '404:NOT_FOUND';\n}\nconst [m, p] = (stdin || 'GET|/featured').trim().split('|');\nconsole.log(routeTracks(m, p));`,
            solutionExplanation: 'Prevents param route shadowing and returns clean JSON 404 envelopes.'
          },
          mcqs: [
            { q: 'Why does `router.get("/featured", ...)` MUST register BEFORE `router.get("/:slug", ...)` inside Express?', opts: ['Faster DNS', 'Otherwise `GET /featured` matches `:slug = "featured"` cleanly and never reaches `getFeatured()`!', 'Required for POST', 'Drops headers'], ans: 1, exp: 'Express picks the first matching handler cleanly top-down.' },
            { q: 'Preferred REST status code returning from `POST /api/tracks` cleanly on success?', opts: ['`200` empty', '`201 Created` cleanly with created resource JSON!', '`204`', '`302`'], ans: 1, exp: 'Semantic status code for resource creation.' },
            { q: 'Clean fix ensuring Express returns JSON `{ error: { code: "ROUTE_NOT_FOUND" } }` rather than HTML `Cannot GET /api/xyz`?', opts: ['Enable CORS', 'Mount final `/api` catch-all middleware returning `res.status(404).json(...)` directly above your 4-arg error handler!', 'Put in Helmet', 'Disable ETag'], ans: 1, exp: 'Keeps JSON contracts reliable even on typos.' },
            { q: 'Why wrap Express 4 `async` route functions in `asyncHandler`?', opts: ['Adds JSON', 'Forwards rejected Promise errors straight to `next(err)` instead of hanging open connections silently!', 'Faster queries', 'Adds types'], ans: 1, exp: 'Or upgrade cleanly to Express 5 which forwards async rejections automatically!' },
            { q: 'What prevents unhandled `POST` payloads from having `req.body === undefined`?', opts: ['Add `helmet()`', 'Mount `app.use(express.json({ limit: "100kb" }))` strictly ABOVE your route handlers!', 'Use `mergeParams`', 'Set `trust proxy`'], ans: 1, exp: 'Middleware ordering runs strictly top-to-bottom.' }
          ]
        },
        {
          id: 'exp-project-intermediate',
          title: 'Project 2 (Intermediate): Authenticated RBAC + Scoped IDOR CRUD Middleware Engine',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 30,
          subtopics: ['Auth JWT verify + Role guard', 'CSRF origin check on cookie mutations', 'Atomic ID + ownerId scoping'],
          shortSummary: 'Chain authentication (`401`), origin CSRF validation (`403`), role/ownership verification (`403`/`404`), and stripped DTO output cleanly in one protected Express pipeline.',
          whyImportant: 'Most real Express security flaws occur in subtle interactions between auth middlewares, CORS/CSRF settings, and resource IDOR handlers.',
          realWorldUse: 'Protected SaaS API routes, Admin Studio edits, and user-owned bookmark CRUD.',
          explanation: ['Validate Origin on mutating requests cleanly, verify user JWT cleanly (`401`), check ownership OR admin role cleanly, and emit explicit sanitized DTOs!'],
          howItWorks: 'Simulates an end-to-end Express protection chain `[csrfCheck -> requireAuth -> authorizeOwnerOrAdmin -> dtoProjector]`.',
          syntax: `router.patch('/notes/:id', csrfGuard, requireAuth, updateOwnNote);`,
          keyRules: ['Verify `401` (unauthenticated) BEFORE `403`/`404` ownership checks.', 'Never return private fields (`passwordHash`, `secret`) inside DTO output.'],
          commonMistakes: ['Allowing `DELETE /notes/:id` solely with `requireAuth` without verifying `ownerId`!'],
          terminology: [{ term: 'Layered Express Auth Chain', definition: 'Ordered composition of CSRF origin -> JWT auth -> role/ownership check -> safe DTO output.' }],
          code: `function runProtectedPatch({ method, origin, trustedOrigin, user, note }) {\n  if (method !== 'GET' && origin !== trustedOrigin) return { status: 403, error: 'CSRF' };\n  if (!user) return { status: 401, error: 'UNAUTH' };\n  if (note.ownerId !== user.id && user.role !== 'admin') return { status: 403, error: 'FORBIDDEN' };\n  return { status: 200, dto: { id: note.id, title: note.title } };\n}\nconsole.log('idor attempt:', JSON.stringify(runProtectedPatch({ method: 'PATCH', origin: 'https://codepulse.dev', trustedOrigin: 'https://codepulse.dev', user: { id: 'u2', role: 'user' }, note: { id: 'n1', ownerId: 'u1', title: 'Private', hash: 'secret' } })));`,
          expectedOutput: 'idor attempt: {"status":403,"error":"FORBIDDEN"}',
          lineByLine: [
            { line: "note.ownerId !== user.id && user.role !== 'admin'", explanation: 'Blocks cross-user IDOR mutation cleanly unless explicit admin role applies.' }
          ],
          exercise: {
            title: 'Full Protected Endpoint Guard',
            question: 'Evaluate `originOk|userId|userRole|noteOwner` from `stdin` (`true|u2|user|u1` -> `403`, `false|u1|admin|u1` -> `403_CSRF`, `true|none|guest|u1` -> `401`, `true|u1|user|u1` -> `200`).',
            requirements: ['Check CSRF origin -> Authentication (`401`) -> Ownership/Admin (`403`) -> `200`', 'Print exact verdict'],
            starterCode: `function protectApi(originOk, uid, role, owner) {\n  // TODO\n}\nconst [ok, u, r, o] = (stdin || 'true|u2|user|u1').trim().split('|');\nconsole.log(protectApi(ok === 'true', u, r, o));`,
            hint: 'Return `"403_CSRF"` if `!originOk`, `"401"` if `uid === "none"`, `"403"` if `u !== o && r !== "admin"`, else `"200"`.',
            testCases: [
              { input: 'false|u1|admin|u1', expectedOutput: '403_CSRF' },
              { input: 'true|none|guest|u1', expectedOutput: '401' },
              { input: 'true|u2|user|u1', expectedOutput: '403' },
              { input: 'true|u1|user|u1', expectedOutput: '200' }
            ],
            solutionCode: `function protectApi(originOk, uid, role, owner) {\n  if (!originOk) return '403_CSRF';\n  if (uid === 'none') return '401';\n  if (uid !== owner && role !== 'admin') return '403';\n  return '200';\n}\nconst [ok, u, r, o] = (stdin || 'true|u2|user|u1').trim().split('|');\nconsole.log(protectApi(ok === 'true', u, r, o));`,
            solutionExplanation: 'Layers origin CSRF protection, identity authentication, and owner/admin authorization cleanly.'
          },
          mcqs: [
            { q: 'Why test Origin CSRF checks cleanly ahead of mutating cookie controllers in Express?', opts: ['No benefit', 'Prevents malicious external browser tabs from issuing hidden cookie-authenticated state mutations!', 'Adds gzip', 'Skips JSON'], ans: 1, exp: 'Defense-in-depth over `SameSite=Lax` cookies.' },
            { q: 'What MUST happen when pinning `{ algorithms: ["HS256"] }` inside `jwt.verify(...)`?', opts: ['Slows decode', 'Prevents attackers submitting tampered tokens claiming `"alg": "none"` or RSA/HMAC public-key confusion!', 'Breaks cookies', 'Needs HTTP'], ans: 1, exp: 'Critical JWT verification best practice.' },
            { q: 'If User A edits `:id` in `PATCH /api/notes/999` (owned by User B) cleanly returning `403`/`404`, what vulnerability did you prevent?', opts: ['XSS', 'IDOR (Insecure Direct Object Reference)!', 'CSRF', 'Slowloris'], ans: 1, exp: 'Always scope reads & mutations cleanly by authenticated owner/tenant.' },
            { q: 'Why strip fields explicitly with `{ id, title }` DTOs before `res.json(dto)`?', opts: ['Shorter word', 'Prevents accidentally exposing newly added DB columns (`passwordHash`, `mfaSecret`) cleanly in responses!', 'Required by HTTP', 'Drops arrays'], ans: 1, exp: 'Fail-closed API response serialization.' },
            { q: 'Notice `clearCookie("sid")` must match what options from `res.cookie("sid", ...)` to actually log users out reliably?', opts: ['Different name', 'Matching `path`, `httpOnly`, `sameSite`, and `secure` settings cleanly!', 'No options ever', 'Set `maxAge: 999`'], ans: 1, exp: 'Browsers treat differing path/domain cookies as distinct entries.' }
          ]
        },
        {
          id: 'exp-project-capstone',
          title: 'Project 3 (Capstone): Complete Production Express Architecture (BFF + Webhooks + Drain)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 35,
          subtopics: ['Webhook rawBody before express.json', 'Rate-limited modular BFF + redacted logging', 'Multi-tenant RBAC + graceful server.closeIdleConnections drain'],
          shortSummary: 'Synthesize a complete production-ready Express backend orchestrator covering middleware ordering (`helmet` -> `raw` webhook -> `json` -> tiered limit -> multi-tenant BFF -> JSON 404/500 -> graceful drain).',
          whyImportant: 'Validates all Express production subsystems working cleanly together in realistic sequence without middleware ordering clashes or security leaks.',
          realWorldUse: 'Full SaaS production API core handling billing webhooks, BFF endpoints, multi-tenant routes, and zero-downtime deploys.',
          explanation: ['Enforce webhook raw buffer order cleanly ahead of `express.json`, redact log headers, apply multi-tenant membership + DTO stripping, and flip `/readyz` `503` cleanly on drain.'],
          howItWorks: 'Simulates full request dispatch across ingress security headers, webhook raw verification, tenant BFF routing, and shutdown readiness.',
          syntax: `// Complete Express Core: Helmet -> Raw Webhook -> JSON Cap -> Auth/Tenant -> BFF Allowlist -> Error Mask -> Drain`,
          keyRules: ['Verify middleware registration order stays strictly conflict-free.', 'Verify Supertest integration specs cover 200, 400, 401, 403, 404, 429, and 503 cleanly.'],
          commonMistakes: ['Putting `express.json` above webhooks, binding `app.listen` inside `app.js`, or missing `closeIdleConnections()` on shutdown.'],
          terminology: [{ term: 'Production Express Stack', definition: 'End-to-end hardened middleware and router architecture ready for zero-downtime SaaS production.' }],
          code: `function runExpressProdCore({ route, rawHookOk, hits, limit, tenantOk, draining }) {\n  if (route === '/readyz') return { status: draining ? 503 : 200, route };\n  if (route === '/webhooks/stripe') return rawHookOk ? { status: 200, webhook: 'VERIFIED_RAW' } : { status: 400, error: 'RAW_REQUIRED' };\n  if (hits >= limit) return { status: 429, error: 'RATE_LIMITED' };\n  if (!tenantOk) return { status: 403, error: 'TENANT_DENIED' };\n  return { status: 200, dto: { safe: true }, logRedacted: true };\n}\nconsole.log('webhook:', JSON.stringify(runExpressProdCore({ route: '/webhooks/stripe', rawHookOk: true, hits: 1, limit: 60, tenantOk: true, draining: false })));\nconsole.log('tenant fail:', JSON.stringify(runExpressProdCore({ route: '/api/v1/orgs/2', rawHookOk: true, hits: 2, limit: 60, tenantOk: false, draining: false })));`,
          expectedOutput: 'webhook: {"status":200,"webhook":"VERIFIED_RAW"}\ntenant fail: {"status":403,"error":"TENANT_DENIED"}',
          lineByLine: [
            { line: "route === '/webhooks/stripe'", explanation: 'Verifies unmodified raw bytes cleanly ahead of JSON middleware.' },
            { line: '!tenantOk -> 403', explanation: 'Blocks unauthorized cross-tenant requests before returning DTOs.' }
          ],
          exercise: {
            title: 'End-to-End Express Stack Dispatcher',
            question: 'Evaluate `route|flag|draining` from `stdin`: `/readyz` uses `draining` (`503`/`200`), `/webhooks` checks `flag === "raw"` (`200`/`400`), `/api` checks `flag === "ok"` (`200`/`403`).',
            requirements: ['Handle all 3 core Express route behaviors cleanly', 'Print exact HTTP status integer'],
            starterCode: `function expressDispatch(route, flag, draining) {\n  // TODO\n}\nconst [r, f, d] = (stdin || '/webhooks|raw|false').trim().split('|');\nconsole.log(expressDispatch(r, f, d === 'true'));`,
            hint: 'Branch `/readyz`, `/webhooks`, and `/api` deterministically.',
            testCases: [
              { input: '/webhooks|raw|false', expectedOutput: '200' },
              { input: '/webhooks|parsed|false', expectedOutput: '400' },
              { input: '/readyz|ok|true', expectedOutput: '503' },
              { input: '/api|bad|false', expectedOutput: '403' }
            ],
            solutionCode: `function expressDispatch(route, flag, draining) {\n  if (route === '/readyz') return draining ? 503 : 200;\n  if (route === '/webhooks') return flag === 'raw' ? 200 : 400;\n  return flag === 'ok' ? 200 : 403;\n}\nconst [r, f, d] = (stdin || '/webhooks|raw|false').trim().split('|');\nconsole.log(expressDispatch(r, f, d === 'true'));`,
            solutionExplanation: 'Verifies readiness draining, raw webhook matching, and strict tenant/auth protection.'
          },
          mcqs: [
            { q: 'Why does the Capstone put `express.raw` webhook middleware strictly ABOVE global `app.use(express.json())`?', opts: ['Faster routing', 'Preserves exact unmodified TCP payload bytes required for Stripe/GitHub HMAC cryptographic verification!', 'Skips Helmet', 'Needs CORS'], ans: 1, exp: 'Parsing JSON first alters whitespace and breaks HMAC checks silently.' },
            { q: 'How does the Capstone keep `src/app.js` cleanly integration-testable in parallel Supertest suites?', opts: ['Binds port 3000 inside `app.js`', 'Exports `createApp(deps)` WITHOUT calling `app.listen()`, leaving startup solely inside `src/server.js`!', 'Mocks Express', 'Uses global vars'], ans: 1, exp: 'Avoids `EADDRINUSE` port collisions in CI completely.' },
            { q: 'Two headers ALWAYS stripped cleanly by our Express BFF allow-list AND redacted inside `pino-http` JSON logs?', opts: ['`Accept` & `User-Agent`', '`cookie` and `authorization`!', '`Content-Type`', '`Accept-Language`'], ans: 1, exp: 'Never expose credentials externally or inside log files!' },
            { q: 'Why call BOTH `server.close(...)` AND `server.closeIdleConnections()` inside `SIGTERM` shutdown?', opts: ['Faster boot', 'Allows active in-flight handlers to finish cleanly while immediately closing idle browser keep-alive sockets!', 'Drops DB pool', 'Clears rate limit'], ans: 1, exp: 'Eliminates 60-second deploy hang delays gracefully.' },
            { q: 'What MUST Express 4 error middleware (`(err, req, res, next)`) include cleanly if upgrading smoothly onto Express 5?', opts: ['Delete `next` arg cleanly', 'Keep ALL 4 parameters `(err, req, res, next)` cleanly AND guard `if (res.headersSent) return next(err);`!', 'Use `res.send(500)`', 'Remove `helmet`'], ans: 1, exp: 'Error middleware arity 4 + `headersSent` guard remain essential in both Express 4 and 5!' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'exp-proj-rest-router',
      title: 'Project 1: Precedence-Safe Modular Express REST Router',
      difficulty: 'Beginner',
      languageLabel: 'JavaScript',
      overview: 'Build an Express REST router placing exact static endpoints above `:slug`, validating POST payloads, and returning consistent JSON envelopes.',
      objectives: ['Prevent dynamic `:slug` shadowing `/featured`', 'Format uniform `{ data }` and `{ error }` JSON envelopes'],
      requiredConcepts: ['express.Router()', 'Route precedence', 'Canonical JSON errors'],
      steps: ['Match `/featured` before `:slug`', 'Validate required POST `slug` input (`400`)', 'Return clean JSON `404` on unknown slugs'],
      sourceCode: `function routeTracks(method, path, body = {}) {\n  if (method === 'GET' && path === '/featured') return { status: 200, data: ['dsa'] };\n  if (method === 'GET') return path === '/express' ? { status: 200, data: { slug: 'express' } } : { status: 404, error: 'NOT_FOUND' };\n  return body.slug ? { status: 201, data: body } : { status: 400, error: 'BAD_INPUT' };\n}\nconsole.log(JSON.stringify(routeTracks('GET', '/featured')));`,
      expectedResult: '{"status":200,"data":["dsa"]}',
      explanation: 'Eliminates route shadowing and erratic HTML 404 payloads cleanly.',
      extensions: ['Mount under `/api/v1/tracks` cleanly', 'Enable `{ mergeParams: true }` for nested child `/topics` router']
    },
    {
      id: 'exp-proj-rbac-idor',
      title: 'Project 2: Pinned-JWT RBAC & Scoped IDOR Guard Pipeline',
      difficulty: 'Intermediate',
      languageLabel: 'JavaScript',
      overview: 'Chain Origin CSRF defense, pinned-algorithm JWT checks (`401`), ownership/admin checks (`403`), and DTO stripping cleanly.',
      objectives: ['Separate `401` identity checks cleanly from `403` permission/ownership checks', 'Prevent mass assignment and IDOR leaks cleanly'],
      requiredConcepts: ['JWT algorithm pinning', 'IDOR atomic ownership', 'DTO output stripping'],
      steps: ['Validate Origin on mutating HTTP methods', 'Reject missing/alg-none JWTs (`401`)', 'Verify `ownerId === user.id` or `admin` role and return safe DTO'],
      sourceCode: `function guardPatch(originOk, user, ownerId, row) {\n  if (!originOk) return { status: 403, err: 'CSRF' };\n  if (!user) return { status: 401, err: 'UNAUTH' };\n  if (user.id !== ownerId && user.role !== 'admin') return { status: 403, err: 'IDOR' };\n  return { status: 200, dto: { id: row.id, title: row.title } };\n}\nconsole.log(JSON.stringify(guardPatch(true, { id: 'u1', role: 'user' }, 'u1', { id: 'n1', title: 'Express', secret: 'x' })));`,
      expectedResult: '{"status":200,"dto":{"id":"n1","title":"Express"}}',
      explanation: 'Blocks CSRF, alg-none forgery, IDOR edits, and sensitive field leaks in one pipeline.',
      extensions: ['Attach `express-rate-limit` tiered auth ceiling cleanly', 'Add negative Supertest assertions for `401`/`403`']
    },
    {
      id: 'exp-proj-prod-stack',
      title: 'Project 3: Hardened Express Core (Raw Webhooks, Tenant BFF & Drain)',
      difficulty: 'Advanced',
      languageLabel: 'JavaScript',
      overview: 'Integrate raw webhook signature verification, multi-tenant isolation, header-filtered BFF forwarding, redacted logs, and graceful `SIGTERM` shutdown.',
      objectives: ['Order `express.raw` ahead of `express.json` cleanly', 'Enforce `/readyz` `503` drain & tenant membership boundaries'],
      requiredConcepts: ['Raw webhooks', 'Multi-tenant RBAC & DTO', 'Graceful SIGTERM & closeIdleConnections'],
      steps: ['Check `/readyz` draining status', 'Verify raw byte availability on webhook paths', 'Validate tenant membership and emit redacted logs'],
      sourceCode: `function prodCore(route, rawOk, tenantOk, draining) {\n  if (route === '/readyz') return { status: draining ? 503 : 200 };\n  if (route === '/webhooks') return { status: rawOk ? 200 : 400 };\n  return { status: tenantOk ? 200 : 403, logRedacted: true };\n}\nconsole.log(JSON.stringify(prodCore('/webhooks', true, true, false)));`,
      expectedResult: '{"status":200}',
      explanation: 'Models complete Express production middleware ordering cleanly without side-effect leaks.',
      extensions: ['Export `createApp(deps)` factory cleanly separate from `server.js`', 'Skip `compression()` cleanly on real-time SSE routes']
    }
  ]
};
