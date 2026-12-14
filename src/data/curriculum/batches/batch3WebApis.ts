import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch3WebApisCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('JavaScript', 'js', [
    {
      id: 'wapi-m1-urls-fetch-events',
      title: 'Module 1: URL, URLSearchParams, Events & AbortController',
      description: 'URL parsing, URLSearchParams query building, AbortController cancellation/timeouts, EventTarget & custom events, FormData, and TextEncoder/Decoder.',
      topics: [
        {
          id: 'wapi-url-abort',
          title: 'Safe `URL`, `URLSearchParams`, Relative Bases & `AbortController` Timeouts',
          chapterTitle: 'Chapter 1: Core Web APIs',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['new URL(path, base) safe normalization', 'URLSearchParams auto-escaping query parameters', 'AbortController + AbortSignal.timeout(ms)', 'Checking URL protocol === "https:" against javascript: XSS'],
          shortSummary: 'Build and parse URLs safely with **`new URL()`** and **`URLSearchParams`**, validate `protocol` against `javascript:` XSS, and enforce request deadlines cleanly with `AbortController` / `AbortSignal.timeout()`.',
          whyImportant: 'String-concatenating `"?q=" + input` breaks on `&`, `#`, and spaces—while open `fetch()` without timeouts hangs slow mobile requests forever!',
          realWorldUse: 'Safe search query builders, OAuth redirect URL guards, and aborting stale autocomplete requests on rapid typing.',
          explanation: [
            'Always construct query strings with `URL` + `URLSearchParams`: special characters (`&`, `?`, spaces, Unicode) escape automatically cleanly!',
            'Verify external link URLs strictly with `const u = new URL(raw); if (u.protocol !== "https:" && u.protocol !== "http:") throw ...;` so `javascript:alert(1)` XSS URIs never sneak into `<a href>`!'
          ],
          howItWorks: '`AbortController.abort()` signals pending `fetch()` promises and `addEventListener(..., { signal })` listeners simultaneously to clean up in 1 call!',
          syntax: 'const u = new URL("/search", "https://api.dev");\nu.searchParams.set("q", "c++ & web");\nconst ac = new AbortController(); ac.abort("stale");',
          keyRules: ['Never string-concatenate query params—use `URLSearchParams`.', 'Reject non-HTTP/HTTPS schemes (`javascript:`, `data:`) on user-provided URLs via `new URL()`.', 'Pass `{ signal }` to `addEventListener` and `fetch` for deterministic cleanup!'],
          commonMistakes: ['Writing `new URL("/relative")` without a second `base` argument (throws `TypeError: Invalid URL`!).', 'Assuming `AbortController.abort()` throws only on network fetch—it also unregisters DOM event listeners automatically when passed `{ signal }`!'],
          terminology: [{ term: 'AbortSignal', definition: 'Read-only cancellation token attached to `fetch`, streams, and DOM listeners triggered via `AbortController.abort()`.' }],
          code: 'const u = new URL("/v1/tracks", "https://codepulse.dev");\nu.searchParams.set("tag", "web & a11y");\nconst ac = new AbortController();\nconst before = ac.signal.aborted;\nac.abort();\nconsole.log(u.href, before, ac.signal.aborted);',
          expectedOutput: 'https://codepulse.dev/v1/tracks?tag=web+%26+a11y false true',
          lineByLine: [
            { line: 'new URL("/v1/tracks", "https://codepulse.dev")', explanation: 'Resolves clean origin + path safely.' },
            { line: 'u.searchParams.set("tag", "web & a11y")', explanation: 'Percent-encodes `&` safely so query parsing never splits unexpectedly.' }
          ],
          exercise: {
            title: 'URL Protocol Guard & Search Builder',
            question: 'Write `buildUrl(base, key, val)` returning valid `https:` URL string with encoded param (`"INVALID"` if protocol isn\'t `https:`), and print `buildUrl("https://api.dev/tracks", "q", "js 101")` -> `"https://api.dev/tracks?q=js+101"`.',
            requirements: ['Validate protocol === "https:" using URL and URLSearchParams'],
            starterCode: 'function buildUrl(base, key, val) {\n  // Parse URL, check protocol === "https:", set param, return href\n  return "INVALID";\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "https://api.dev/tracks|q|js 101";\nconst [b, k, v] = inp.split("|");\nconsole.log(buildUrl(b, k, v));',
            hint: 'const u = new URL(base); if (u.protocol !== "https:") return "INVALID"; u.searchParams.set(key, val); return u.href;',
            testCases: [
              { input: 'https://api.dev/tracks|q|js 101', expectedOutput: 'https://api.dev/tracks?q=js+101' },
              { input: 'javascript:alert(1)|q|x', expectedOutput: 'INVALID' }
            ],
            solutionCode: 'function buildUrl(base, key, val) {\n  try {\n    const u = new URL(base);\n    if (u.protocol !== "https:") return "INVALID";\n    u.searchParams.set(key, val);\n    return u.href;\n  } catch {\n    return "INVALID";\n  }\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "https://api.dev/tracks|q|js 101";\nconst [b, k, v] = inp.split("|");\nconsole.log(buildUrl(b, k, v));',
            solutionExplanation: 'Uses `new URL()` validation to block `javascript:` XSS schemes while safely encoding parameters.'
          },
          mcqs: [
            { q: 'Why does `new URL("/pricing")` throw `TypeError: Invalid URL` in browsers and Node?', opts: ['HTTPS missing', 'Relative paths MUST pass a second `base` argument (`new URL("/pricing", "https://site.com")`)!', 'Leading slash ban', 'Lowercase only'], ans: 1, exp: '`URL` constructor always resolves relative paths against explicit `base`.' },
            { q: 'What security vulnerability arises when passing untrusted user links straight into `<a href={userUrl}>` without checking `new URL(u).protocol`?', opts: ['CSS overflow', '`javascript:alert(document.cookie)` XSS executes code when users click the link!', 'CORS error', 'Slow redirect'], ans: 1, exp: 'Whitelist strictly `protocol === "https:" || protocol === "http:"`!' },
            { q: 'Besides cancelling `fetch()`, where else does passing `{ signal: ac.signal }` eliminate memory-leak boilerplate?', opts: ['`localStorage`', '`element.addEventListener("scroll", fn, { signal })`—one `ac.abort()` removes ALL bound listeners cleanly!', '`JSON.parse`', '`Math`'], ans: 1, exp: 'Replaces dozens of manual `removeEventListener` references cleanly!' },
            { q: 'What static factory builds an auto-cancelling `AbortSignal` in one line without `setTimeout` boilerplate?', opts: ['`AbortSignal.after(5000)`', '`AbortSignal.timeout(5000)`', '`AbortController.timer(5000)`', '`fetch.timeout(5000)`'], ans: 1, exp: 'Ships across modern Chrome, Firefox, Safari, and Node 18+.' },
            { q: 'Why prefer `u.searchParams.set("q", val)` over `` `${url}?q=${val}` ``?', opts: ['Shorter', 'Auto-encodes `&`, `=`, `#`, spaces cleanly AND preserves existing query keys cleanly without duplicating `?`!', 'Faster JSON', 'Syncs cookies'], ans: 1, exp: 'Prevents malformed `?a=1?q=2` double-question-mark URLs.' }
          ]
        },
        {
          id: 'wapi-fetch-errors',
          title: '`fetch()` Response Contracts, HTTP 4xx/5xx Traps & Retry Discipline',
          chapterTitle: 'Chapter 1: Core Web APIs',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['fetch() ONLY rejects on network failure—NOT HTTP 404/500!!', 'Checking response.ok + response.status before response.json()', 'Idempotent GET retries vs unsafe duplicate POST writes', 'Content-Type checks against HTML error responses'],
          shortSummary: 'Avoid the #1 `fetch()` production bug: **`fetch()` resolves normally on HTTP 404 and 500!** Always inspect **`res.ok`** (and `Content-Type`) before parsing JSON, and check `err.name === "AbortError"` cleanly.',
          whyImportant: 'Calling `await res.json()` directly on an HTTP `502 Bad Gateway` HTML page throws confusing `"Unexpected token <"` instead of handling status 502 cleanly!',
          realWorldUse: 'Typed API SDKs, optimistic UI mutations, and resilient frontend data fetchers.',
          explanation: [
            '**Critical `fetch()` Trap**: a `404 Not Found` or `500 Internal Server Error` **DOES NOT reject** the `fetch()` Promise! Your `try { const r = await fetch(...); } catch` NEVER catches HTTP 404/500 unless you check `if (!res.ok) throw new Error("HTTP " + res.status);`!',
            'Check `res.headers.get("content-type")?.includes("application/json")` (or guard `204 No Content`) before calling `.json()`, and NEVER auto-retry non-idempotent `POST` payments without an `Idempotency-Key`!'
          ],
          howItWorks: '`fetch()` returns a streaming `Response` whose body `.json()`/`.text()` can ONLY be consumed ONCE (`bodyUsed`).',
          syntax: 'if (!res.ok) throw new Error(`HTTP ${res.status}`);\nconst data = await res.json();',
          keyRules: ['ALWAYS check `if (!res.ok)` before parsing `fetch` body!', 'Notice `Response` body streams can be read strictly ONCE (`res.clone()` needed if logging + parsing!).', 'Only retry transient `502/503/network` failures on idempotent `GET`/`PUT` (never blind `POST`!).'],
          commonMistakes: ['Assuming `try { await fetch(url); } catch` catches 404/401/500 errors (it doesn\'t—`res.ok` is `false`!).', 'Calling `res.text()` then `res.json()` on the same `Response` (`TypeError: body stream already read`!).'],
          terminology: [{ term: 'res.ok', definition: 'Boolean true solely when HTTP status sits in `200..299`.' }],
          code: 'function parseHttpPayload(status, ok, bodyText) {\n  if (!ok || status < 200 || status >= 300) return "ERR_HTTP_" + status;\n  try {\n    const data = JSON.parse(bodyText);\n    return "OK:" + String(data.id ?? "none");\n  } catch {\n    return "ERR_BAD_JSON";\n  }\n}\nconsole.log(parseHttpPayload(404, false, "<html>"), parseHttpPayload(200, true, "{\\"id\\":7}"));',
          expectedOutput: 'ERR_HTTP_404 OK:7',
          lineByLine: [
            { line: 'if (!ok || status < 200 || status >= 300)', explanation: 'Rejects 4xx/5xx responses cleanly BEFORE attempting `JSON.parse`.' }
          ],
          exercise: {
            title: 'Safe Fetch Status & Body Gate',
            question: 'Write `handleResponse(status, contentType, body)` returning `"HTTP_" + status` if `status < 200 || status >= 300`, `"EMPTY"` if `status === 204`, `"NOT_JSON"` unless contentType contains `"application/json"`, else `JSON.parse(body).msg`.',
            requirements: ['Check status range, 204 empty, and JSON content-type before parse'],
            starterCode: 'function handleResponse(status, contentType, body) {\n  // Guard HTTP status, 204, content-type, then JSON.parse\n  return "";\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "200|application/json|{\\"msg\\":\\"ready\\"}";\nconst [s, ct, b] = inp.split("|");\nconsole.log(handleResponse(Number(s), ct, b));',
            hint: 'if (status === 204) return "EMPTY"; if (status < 200 || status >= 300) return "HTTP_" + status; if (!contentType.includes("application/json")) return "NOT_JSON"; return JSON.parse(body).msg;',
            testCases: [
              { input: '200|application/json|{"msg":"ready"}', expectedOutput: 'ready' },
              { input: '502|text/html|<html>', expectedOutput: 'HTTP_502' },
              { input: '204|text/plain|', expectedOutput: 'EMPTY' }
            ],
            solutionCode: 'function handleResponse(status, contentType, body) {\n  if (status === 204) return "EMPTY";\n  if (status < 200 || status >= 300) return "HTTP_" + status;\n  if (!contentType.includes("application/json")) return "NOT_JSON";\n  return JSON.parse(body).msg;\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "200|application/json|{\\"msg\\":\\"ready\\"}";\nconst [s, ct, b] = inp.split("|");\nconsole.log(handleResponse(Number(s), ct, b));',
            solutionExplanation: 'Prevents runtime JSON crashes cleanly on HTTP 502 HTML and 204 empty bodies.'
          },
          mcqs: [
            { q: 'When `await fetch("/api/missing")` receives an HTTP **404 Not Found** or **500** from the server, what happens?', opts: ['Enters `catch` immediately', 'Promise RESOLVES normally with `res.ok === false` and `res.status === 404`!', 'Retries 3 times', 'Returns null'], ans: 1, exp: '`fetch` only rejects on network loss, DNS errors, CORS blocks, or `AbortController` abort.' },
            { q: 'What happens if code logs `console.log(await res.text())` and then calls `return await res.json()` on the same `Response`?', opts: ['Works cleanly', 'Throws `TypeError: Body has already been used` (consume a stream once or call `res.clone()` first!)', 'Caches body', 'Re-fetches automatically'], ans: 1, exp: 'ReadableStream responses drain on first consumption.' },
            { q: 'Why guard `if (res.status === 204)` before calling `await res.json()` on `DELETE` endpoints?', opts: ['Slow', '204 No Content has an empty 0-byte body, so `.json()` crashes with `SyntaxError: Unexpected end of JSON input`!', 'Forbidden', 'Needs POST'], ans: 1, exp: 'Return `null` / `undefined` cleanly on `204`.' },
            { q: 'Why NEVER blindly auto-retry failed timed-out `POST /payments` requests without an Idempotency Key?', opts: ['Browser blocks POST', 'Original request may have succeeded right before network dropped, causing **double-charging** on retry!', 'Slows TLS', 'Modifies CORS'], ans: 1, exp: 'Retries belong on safe idempotent reads (`GET`) or keyed mutations (`Idempotency-Key`).' },
            { q: 'How do you identify a user/component-cancelled `fetch` inside `catch (err)` cleanly?', opts: ['`err.status === 0`', '`err instanceof DOMException && err.name === "AbortError"` (or `signal.aborted`)', '`err.code === 499`', '`typeof err === "string"`'], ans: 1, exp: 'Suppress aborted error UI toasts cleanly so stale navigations don’t flash fake errors!' }
          ]
        },
        {
          id: 'wapi-eventtarget-custom-events',
          title: 'DOM Events, Event Delegation, Passive Listeners & `EventTarget` / `CustomEvent`',
          chapterTitle: 'Chapter 1: Core Web APIs',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Event delegation with e.target.closest("[data-action]")', '{ passive: true } eliminating mobile scroll jank!', '{ once: true } & { signal } cleanup', 'Browser native EventTarget & CustomEvent'],
          shortSummary: 'Attach one delegated listener cleanly (`e.target.closest("button")`) instead of 500 per-row listeners, pass `{ passive: true }` on touch/wheel handlers, and build typed decoupled pub-sub via native **`EventTarget`**.',
          whyImportant: 'Non-passive `touchstart`/`wheel` listeners freeze browser scroll compositor threads waiting to see if JS calls `preventDefault()`!',
          realWorldUse: 'High-speed virtualized tables, smooth mobile scrolling (`passive: true`), and lightweight zero-dependency event buses.',
          explanation: [
            '**Event Delegation**: listen on `list.addEventListener("click", (e) => { const btn = e.target.closest("button[data-id]"); ... })`—CRITICAL: use `.closest(...)`, NOT raw `e.target` directly, because clicking an `<img>` or `<span>` *inside* `<button>` makes `e.target` the child `<span>`!!',
            '**`{ passive: true }`**: informs scroll threads you won\'t call `e.preventDefault()`, unlocking buttery scroll FPS!'
          ],
          howItWorks: 'Events Capture root->target (`capture: true`), invoke target, then Bubble target->root (`stopPropagation()` halts parent bubbling).',
          syntax: 'const bus = new EventTarget();\nbus.addEventListener("sync", (e) => console.log(e.detail));\nbus.dispatchEvent(new CustomEvent("sync", { detail: 42 }));',
          keyRules: ['In delegated handlers, ALWAYS find interactive controls using `e.target.closest("button")` (never raw `e.target.matches`!).', 'Never call `e.preventDefault()` inside `{ passive: true }` listeners (ignored with console warning).', 'Use built-in `EventTarget` + `CustomEvent` before importing external tiny emitter packages!'],
          commonMistakes: ['Checking `if (e.target.tagName === "BUTTON")` when clicking an `<svg>` icon *inside* the button (`e.target` is `<svg>`, breaking clicks!).', 'Calling `e.stopPropagation()` casually breaking outer analytics or modal click-outside handlers.'],
          terminology: [{ term: 'e.target vs e.currentTarget', definition: '`e.target` is the deepest clicked element; `e.currentTarget` is the element holding the listener.' }],
          code: 'const bus = new EventTarget();\nlet seen = "";\nbus.addEventListener("ping", (e) => { seen = String(e.detail.id); });\nbus.dispatchEvent(new CustomEvent("ping", { detail: { id: 99 } }));\nconsole.log("event=" + seen);',
          expectedOutput: 'event=99',
          lineByLine: [
            { line: 'new EventTarget() + new CustomEvent("ping", { detail: { id: 99 } })', explanation: 'Native zero-dependency browser/Node event bus.' }
          ],
          exercise: {
            title: 'Native `EventTarget` Pub-Sub Bus',
            question: 'Create an `EventTarget` listening to `"order"` events (`CustomEvent`) that pushes `e.detail.item` into an array and prints comma-joined results for inputs (default `"book,pen"`).',
            requirements: ['Use native EventTarget and CustomEvent with detail payload'],
            starterCode: 'const bus = new EventTarget();\nconst log = [];\n// Add listener for "order" pushing e.detail.item\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "book,pen";\nfor (const item of raw.split(",")) {\n  bus.dispatchEvent(new CustomEvent("order", { detail: { item } }));\n}\nconsole.log(log.join(","));',
            hint: 'bus.addEventListener("order", (e) => log.push(e.detail.item));',
            testCases: [
              { input: 'book,pen', expectedOutput: 'book,pen' },
              { input: 'a,b,c', expectedOutput: 'a,b,c' }
            ],
            solutionCode: 'const bus = new EventTarget();\nconst log = [];\nbus.addEventListener("order", (e) => log.push(e.detail.item));\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "book,pen";\nfor (const item of raw.split(",")) {\n  bus.dispatchEvent(new CustomEvent("order", { detail: { item } }));\n}\nconsole.log(log.join(","));',
            solutionExplanation: 'Built-in `EventTarget` + `CustomEvent` decouples producers and subscribers cleanly.'
          },
          mcqs: [
            { q: 'Why does `if (e.target.tagName === "BUTTON")` inside a delegated click handler fail when clicking an icon inside `<button><svg/><span>Save</span></button>`?', opts: ['No bubbling', '`e.target` is `<svg>` or `<span>`, NOT `<button>`! Always use `e.target.closest("button")` instead!', 'Wrong case', 'Needs capture'], ans: 1, exp: '`.closest()` climbs cleanly up to the enclosing `<button>`.' },
            { q: 'Difference between `e.target` and `e.currentTarget` inside a delegated `<ul>` listener?', opts: ['Identical', '`e.target` is the exact element clicked (e.g. `<span>`); `e.currentTarget` is the `<ul>` where `addEventListener` is attached!', 'Reversed', 'Only on forms'], ans: 1, exp: 'Crucial distinction when inspecting `data-*` attributes cleanly.' },
            { q: 'Why add `{ passive: true }` on `wheel` and `touchmove` scroll listeners?', opts: ['Disables click', 'Assures browser compositor it doesn’t need to wait on JS `preventDefault()` before starting smooth native scroll!', 'Runs on worker', 'Fires once'], ans: 1, exp: 'Eliminates scroll jank on mobile and laptops.' },
            { q: 'Can native `new EventTarget()` + `new CustomEvent()` run identically inside BOTH browsers AND Node.js 19+?', opts: ['Browsers only', 'Yes—`EventTarget` and `CustomEvent` are standard Web-interop globals built cleanly into both!', 'Needs polyfill', 'No detail support'], ans: 1, exp: 'Portable cross-runtime event messaging with zero libraries.' },
            { q: 'What happens if `{ once: true }` is passed in `el.addEventListener("click", fn, { once: true })`?', opts: ['Fires synchronously', 'Listener auto-removes itself cleanly immediately after executing once', 'Ignores bubbles', 'Blocks keyboard'], ans: 1, exp: 'Great for single-shot initialization or transition-end cleanup.' }
          ]
        },
        {
          id: 'wapi-formdata-encoding',
          title: '`FormData`, `TextEncoder`/`TextDecoder` & `structuredClone`',
          chapterTitle: 'Chapter 1: Core Web APIs',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          subtopics: ['FormData multi-value get vs getAll()', 'TextEncoder / TextDecoder UTF-8 bytes & fatal flag', 'structuredClone() deep cloning Map/Set/Date cleanly!', 'Why JSON.parse(JSON.stringify) corrupts Date/Set/Infinity'],
          shortSummary: 'Serialize forms via `FormData` (remember `.getAll()` for multi-checkboxes!), convert UTF-8 bytes safely with **`TextEncoder`/`TextDecoder`**, and deep-copy complex graphs with **`structuredClone()`**.',
          whyImportant: 'Using `JSON.parse(JSON.stringify(obj))` silently destroys `Date`, `Set`, `Map`, `undefined`, `NaN`, and crashes on circular objects—`structuredClone()` handles them natively!',
          realWorldUse: 'State Redux/reducer deep copies, WebSocket UTF-8 frame decoding, and multipart file upload forms.',
          explanation: [
            '**`structuredClone(val)`**: deep-clones nested objects, arrays, `Date`, `Map`, `Set`, `RegExp`, `Uint8Array`, and circular references natively (`throws DataCloneError` on Functions/DOM nodes!).',
            '**`TextDecoder("utf-8", { fatal: true })`**: throws cleanly on malformed UTF-8 byte sequences instead of quietly substituting broken `` replacement glyphs!'
          ],
          howItWorks: '`TextEncoder` always outputs UTF-8 `Uint8Array`; `Object.fromEntries(formData)` drops duplicate checkbox values unless handled via `.getAll()`.',
          syntax: 'const copy = structuredClone(state);\nconst bytes = new TextEncoder().encode("hi");',
          keyRules: ['Use `structuredClone(val)` for deep copies instead of `JSON.parse(JSON.stringify())` (never pass functions inside!).', 'Use `formData.getAll("tags")` for multi-select/multi-checkbox inputs (`.get()` returns only the FIRST!).', 'Pass `{ fatal: true }` to `new TextDecoder("utf-8", { fatal: true })` when validating untrusted binary inputs.'],
          commonMistakes: ['Calling `Object.fromEntries(new FormData(form))` with multi-select checkboxes (`Object.fromEntries` silently keeps ONLY the last value!).', 'Passing closures/class methods inside `structuredClone()` (throws `DataCloneError`!).'],
          terminology: [{ term: 'structuredClone()', definition: 'Standard deep-clone Web API supporting circular refs, Map, Set, Date, and TypedArrays.' }],
          code: 'const orig = { when: new Date("2026-01-01T00:00:00Z"), tags: new Set(["a", "b"]) };\nconst cloned = structuredClone(orig);\ncloned.tags.add("c");\nconst byteLen = new TextEncoder().encode("Go€").length;\nconsole.log(orig.tags.size, cloned.tags.size, byteLen);',
          expectedOutput: '2 3 5',
          lineByLine: [
            { line: 'structuredClone(orig)', explanation: 'Clones `Set` cleanly so adding `"c"` leaves `orig.tags` untouched (`size === 2`).' },
            { line: 'new TextEncoder().encode("Go€").length', explanation: '`G`(1) + `o`(1) + `€`(3 UTF-8 bytes) = `5` bytes (`"Go€".length === 3` UTF-16 code units!).' }
          ],
          exercise: {
            title: 'UTF-8 Byte Count & Deep Clone Isolate',
            question: 'Write `inspectPayload(text)` returning `byteLen + ":" + clonedSize`: deep-clone a `Map` with 1 entry via `structuredClone`, add a 2nd entry to clone only, verify original stays `1`, and compute `new TextEncoder().encode(text).length`.',
            requirements: ['Use TextEncoder and structuredClone'],
            starterCode: 'function inspectPayload(text) {\n  const m = new Map([["init", 1]]);\n  // Clone m via structuredClone, mutate clone, compute UTF-8 byte length of text\n  return "";\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "ok€";\nconsole.log(inspectPayload(inp));',
            hint: 'const c = structuredClone(m); c.set("x", 2); return new TextEncoder().encode(text).length + ":" + m.size + ":" + c.size;',
            testCases: [
              { input: 'ok€', expectedOutput: '5:1:2' },
              { input: 'hi', expectedOutput: '2:1:2' }
            ],
            solutionCode: 'function inspectPayload(text) {\n  const m = new Map([["init", 1]]);\n  const c = structuredClone(m);\n  c.set("next", 2);\n  const bytes = new TextEncoder().encode(text).length;\n  return bytes + ":" + m.size + ":" + c.size;\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "ok€";\nconsole.log(inspectPayload(inp));',
            solutionExplanation: 'Measures true UTF-8 wire bytes cleanly while proving independent deep cloning of `Map`.'
          },
          mcqs: [
            { q: 'Why does `JSON.parse(JSON.stringify(obj))` corrupt `{ tags: new Set([1]), dt: new Date(), fn: () => 1 }` while `structuredClone` behaves predictably?', opts: ['Same result', '`JSON` turns `Set` into `{}` empty object and `Date` into `string`, while `structuredClone` preserves `Set`/`Date` natively (and errors loudly if `fn` cannot be cloned!)', 'Slower only', 'JSON preserves Set'], ans: 1, exp: '`structuredClone` preserves rich built-in JS structures cleanly.' },
            { q: 'What bug hits `Object.fromEntries(new FormData(form))` when a `<select multiple>` or multi-checkbox group has 3 checked items named `"tag"`?', opts: ['Crash', 'Only ONE value survives (`get`), silently losing the other 2 checkboxes—use `formData.getAll("tag")`!', 'Encodes JSON', 'Joins with commas'], ans: 1, exp: 'Handle repeated form keys via `.getAll(name)`.' },
            { q: 'Why can `"€".length` (`1`) differ from `new TextEncoder().encode("€").length` (`3`)?', opts: ['Bug', 'JS `.length` counts UTF-16 code units, whereas `TextEncoder` outputs exact UTF-8 byte count (`€` = 3 bytes)!', 'Includes null terminator', 'Base64 size'], ans: 1, exp: 'Always measure `Content-Length` / wire limits using `TextEncoder`, never `.length`!' },
            { q: 'Which types throw `DataCloneError` when passed to `structuredClone()`?', opts: ['Circular objects', 'Functions/Closures, `Error` stacks in old specs, and DOM Elements!', '`Map` and `Set`', '`Uint8Array`'], ans: 1, exp: 'Strip callbacks and DOM refs before structured cloning.' },
            { q: 'When submitting `new FormData(form)` via `fetch(url, { method: "POST", body: fd })`, should you manually set `"Content-Type": "multipart/form-data"`?', opts: ['Yes mandatory', 'NO! Setting it manually omits the multipart `--boundary=...`, breaking server parsing—let the browser set `Content-Type` automatically!', 'Use JSON header', 'Form-urlencoded'], ans: 1, exp: 'Browser attaches exact boundary token cleanly when header isn’t manually set.' }
          ]
        },
        {
          id: 'wapi-timers-raf-microtasks',
          title: 'Event Loop, Microtasks (`queueMicrotask`), `requestAnimationFrame` & `requestIdleCallback`',
          chapterTitle: 'Chapter 1: Core Web APIs',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Macrotasks (setTimeout) vs Microtasks (Promise / queueMicrotask)', 'Why setTimeout(fn, 0) clamps >= 4ms on nested timers!', 'requestAnimationFrame syncing with 60/120Hz display VSync', 'Avoid blocking main thread INP > 200ms'],
          shortSummary: 'Order async callbacks predictably across Microtasks (`queueMicrotask`/Promises run before next paint!) vs Macrotasks (`setTimeout`), and run smooth canvas/UI frames cleanly inside `requestAnimationFrame`.',
          whyImportant: 'An infinite `queueMicrotask` loop freezes browser painting and clicks completely forever, whereas `setInterval` animations drift out of sync with display refresh rates!',
          realWorldUse: 'Batching DOM writes inside `requestAnimationFrame`, state flush batching (`queueMicrotask`), and responsive INP tuning.',
          explanation: [
            '**Execution Order**: Synchronous JS -> **ALL** Microtasks (`Promise.then`, `queueMicrotask`) drain completely -> Browser Layout/Paint (`requestAnimationFrame` runs *before* paint!) -> Next Macrotask (`setTimeout`, click event).',
            'Never use `setInterval(..., 16)` for smooth animation—use **`requestAnimationFrame`** passing a high-res delta `timestamp` (auto-pauses cleanly in hidden background tabs saving battery!).'
          ],
          howItWorks: '`requestAnimationFrame` callbacks align directly before browser frame composite while `queueMicrotask` executes immediately after current call stack clears.',
          syntax: 'queueMicrotask(() => console.log("micro"));\nconst r = requestAnimationFrame((ts) => { ... });',
          keyRules: ['Do NOT use `setInterval` for UI animations (`requestAnimationFrame` adapts to 60Hz/120Hz displays and background tabs cleanly!).', 'Always pair `requestAnimationFrame` loops with `cancelAnimationFrame(id)` cleanup.', 'Keep main-thread event handlers under ~50ms to maintain snappy Interaction to Next Paint (INP < 200ms!).'],
          commonMistakes: ['Recursively calling `queueMicrotask` without exit (starves rendering completely!).', 'Setting `animate(dx)` fixed pixel steps per `requestAnimationFrame` call (runs **2x faster** on 120Hz ProMotion Mac/iPhones!! Use elapsed `dt` seconds!).'],
          terminology: [{ term: 'Delta-Time Animation', definition: 'Scaling animation step size by `(now - prevTime) / 1000` inside `requestAnimationFrame` so 60Hz and 120Hz screens move at identical speed.' }],
          code: 'const order = [];\nconst microQueue = [];\nfunction stepEventLoop() {\n  order.push("sync");\n  microQueue.push(() => order.push("promise"));\n  microQueue.push(() => order.push("micro"));\n  order.push("end-sync");\n  while (microQueue.length) microQueue.shift()();\n}\nstepEventLoop();\nconsole.log(order.join(">"));',
          expectedOutput: 'sync>end-sync>promise>micro',
          lineByLine: [
            { line: 'stepSync(); console.log(order)', explanation: 'Notice synchronous `console.log` prints BEFORE queued microtasks (`Promise` & `queueMicrotask`) drain right after current task finishes!' }
          ],
          exercise: {
            title: 'Frame-Rate Independent Delta Stepper',
            question: 'Write `advancePos(pos, speedPerSec, prevTs, currTs)` updating `pos + speedPerSec * ((currTs - prevTs) / 1000)` cleanly so 60Hz (`16ms`) and 120Hz (`8ms`) advance identically over 1 second!',
            requirements: ['Scale displacement by elapsed delta seconds (currTs - prevTs) / 1000'],
            starterCode: 'function advancePos(pos, speedPerSec, prevTs, currTs) {\n  // Compute rate-independent new rounded integer position\n  return pos;\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "0,200,1000,1500";\nconst [p, v, t0, t1] = raw.split(",").map(Number);\nconsole.log(advancePos(p, v, t0, t1));',
            hint: 'return Math.round(pos + speedPerSec * ((currTs - prevTs) / 1000));',
            testCases: [
              { input: '0,200,1000,1500', expectedOutput: '100' },
              { input: '50,100,0,250', expectedOutput: '75' }
            ],
            solutionCode: 'function advancePos(pos, speedPerSec, prevTs, currTs) {\n  return Math.round(pos + speedPerSec * ((currTs - prevTs) / 1000));\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "0,200,1000,1500";\nconst [p, v, t0, t1] = raw.split(",").map(Number);\nconsole.log(advancePos(p, v, t0, t1));',
            solutionExplanation: 'Normalized `(dt / 1000)` decouples visual motion velocity from monitor refresh rate.'
          },
          mcqs: [
            { q: 'Why does a hardcoded `x += 4` per `requestAnimationFrame` callback move TWICE as fast on a 120Hz phone/MacBook?', opts: ['Safari speed boost', '120Hz displays fire `requestAnimationFrame` 120 times/sec instead of 60—always multiply velocity by elapsed `dt = (now - prev) / 1000`!', 'CSS zoom', 'GPU overclock'], ans: 1, exp: 'Frame-delta math guarantees uniform speed across 60Hz/120Hz/144Hz monitors.' },
            { q: 'In a browser task, which runs BEFORE the next visual repaint (`render` phase)?', opts: ['`setTimeout(fn, 0)`', '`Promise.then()` / `queueMicrotask()` AND `requestAnimationFrame`', '`setTimeout(fn, 16)`', '`setInterval`'], ans: 1, exp: 'Microtasks flush right after current JS task; `rAF` runs directly before layout/paint!' },
            { q: 'What happens if `queueMicrotask(fn)` schedules another `queueMicrotask(fn)` endlessly?', opts: ['Runs 4ms delay', 'Completely starves browser rendering, clicks, and macrotasks (infinite freeze!)', 'Auto-cancels at 1000', 'Pauses in tab'], ans: 1, exp: 'Microtask queue must empty completely before yielding to render/input.' },
            { q: 'Why do hidden background tabs throttle `setInterval` timers to ~1000ms AND pause `requestAnimationFrame` completely?', opts: ['Bug', 'Browsers conserve battery and CPU on invisible tabs', 'Security lock', 'CORS limit'], ans: 1, exp: 'Track wall-clock `performance.now()` / `Date.now()` deltas across tab backgrounding!' },
            { q: 'Why use `performance.now()` rather than `Date.now()` for measuring animation/UI timings?', opts: ['Includes timezone', 'Monotonic high-resolution float milliseconds unaffected by OS NTP clock jumps or DST shifts!', 'UTC string', 'Saves RAM'], ans: 1, exp: 'Elapsed durations always belong on monotonic `performance.now()`.' }
          ]
        },
        {
          id: 'wapi-streams-blobs',
          title: '`ReadableStream`, `Blob`, `File` & Streaming Large Payloads',
          chapterTitle: 'Chapter 1: Core Web APIs',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['ReadableStream chunk iteration (`res.body.getReader()`)', 'Blob & URL.createObjectURL memory leak trap (revokeObjectURL!)', 'FileReader vs modern await blob.text() / arrayBuffer()', 'CompressionStream / DecompressionStream native gzip'],
          shortSummary: 'Process large HTTP/file payloads chunk-by-chunk via **`ReadableStream`**, read files concisely using `await file.text()` (no `FileReader` callback hell!), and always **`URL.revokeObjectURL()`** temporary URLs.',
          whyImportant: 'Loading a 500MB file with `res.text()` crashes mobile tabs (`OOM`), while calling `URL.createObjectURL(blob)` without `revokeObjectURL()` leaks the entire binary permanently in RAM until tab close!',
          realWorldUse: 'Streaming AI SSE/NDJSON responses, CSV download buttons (`Blob`), and client-side gzip (`CompressionStream`).',
          explanation: [
            '**Modern File Reading**: skip verbose legacy `new FileReader()` events—`Blob` and `File` expose crisp promises directly: `await file.text()`, `await file.arrayBuffer()`, and `file.stream()`!',
            '**Object URL Leak**: `const url = URL.createObjectURL(blob)` pins `blob` strongly in browser memory until the document unloads OR you call **`URL.revokeObjectURL(url)`** cleanly right after initiating download/image load!'
          ],
          howItWorks: 'Streaming chunks (`ReadableStream`) process incoming bytes cleanly in O(1) memory with backpressure.',
          syntax: 'const txt = await file.text();\nconst href = URL.createObjectURL(blob);\n// ... anchor.click(); URL.revokeObjectURL(href);',
          keyRules: ['Prefer `await blob.text()` / `blob.arrayBuffer()` / `blob.stream()` over legacy `FileReader`.', 'ALWAYS call `URL.revokeObjectURL(url)` after download clicks or `img.onload`!', 'Inspect UTF-8 stream chunks via `new TextDecoderStream()` (`stream: true`!) so split multi-byte emojis aren’t corrupted across chunk boundaries!!'],
          commonMistakes: ['Decoding chunked `ReadableStream` bytes with fresh `new TextDecoder().decode(chunk)` WITHOUT `{ stream: true }`—breaks multi-byte UTF-8 emojis split right down the middle across network packets!', 'Forgetting `URL.revokeObjectURL` after triggering export downloads.'],
          terminology: [{ term: 'URL.revokeObjectURL', definition: 'Releases browser in-memory reference created by `createObjectURL(blob)` so GC can reclaim the binary.' }],
          code: 'function joinChunksSafe(chunks) {\n  const dec = new TextDecoder("utf-8");\n  let out = "";\n  for (let i = 0; i < chunks.length; i++) {\n    out += dec.decode(chunks[i], { stream: i < chunks.length - 1 });\n  }\n  return out;\n}\nconst full = new TextEncoder().encode("Hi€!");\nconsole.log(joinChunksSafe([full.slice(0, 3), full.slice(3)]));',
          expectedOutput: 'Hi€!',
          lineByLine: [
            { line: 'full.slice(0, 3), full.slice(3)', explanation: 'Splits the 3-byte `€` character RIGHT across chunk boundary!' },
            { line: 'dec.decode(chunk, { stream: i < chunks.length - 1 })', explanation: 'Buffers incomplete leading UTF-8 bytes safely into next chunk -> renders `"Hi€!"` with zero  corruption!' }
          ],
          exercise: {
            title: 'Split Multi-Byte UTF-8 Stream Decoder',
            question: 'Write `decodeSplit(bytes, splitAt)` splitting `bytes` (`Uint8Array`) at `splitAt` and decoding with `new TextDecoder("utf-8")` `{ stream: true }` on first half and `stream: false` (flush) on second half cleanly.',
            requirements: ['Use TextDecoder { stream: true } on first chunk and flush on final chunk'],
            starterCode: 'function decodeSplit(bytes, splitAt) {\n  const dec = new TextDecoder("utf-8");\n  // Decode bytes.slice(0, splitAt) with stream: true then remaining\n  return "";\n}\nconst b = new TextEncoder().encode("Go€JS");\nconst idx = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "3");\nconsole.log(decodeSplit(b, idx));',
            hint: 'return dec.decode(bytes.slice(0, splitAt), { stream: true }) + dec.decode(bytes.slice(splitAt));',
            testCases: [
              { input: '3', expectedOutput: 'Go€JS' },
              { input: '4', expectedOutput: 'Go€JS' }
            ],
            solutionCode: 'function decodeSplit(bytes, splitAt) {\n  const dec = new TextDecoder("utf-8");\n  return dec.decode(bytes.slice(0, splitAt), { stream: true }) + dec.decode(bytes.slice(splitAt));\n}\nconst b = new TextEncoder().encode("Go€JS");\nconst idx = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "3");\nconsole.log(decodeSplit(b, idx));',
            solutionExplanation: 'Reassembles split multi-byte UTF-8 sequences cleanly across stream chunks.'
          },
          mcqs: [
            { q: 'Why does decoding SSE/fetch `ReadableStream` chunks using `dec.decode(chunk)` WITHOUT `{ stream: true }` occasionally produce corrupt `` characters?', opts: ['Gzip error', 'A 3/4-byte UTF-8 emoji or `€` can split across two TCP packets; `{ stream: true }` buffers trailing partial bytes cleanly!', 'CORS mismatch', 'Big-endian'], ans: 1, exp: 'Or pipe cleanly through `.pipeThrough(new TextDecoderStream())`!' },
            { q: 'What memory leak arises after `const url = URL.createObjectURL(bigBlob);` for client CSV downloads?', opts: ['Cookie overflow', 'Browser keeps `bigBlob` pinned in RAM until document close unless **`URL.revokeObjectURL(url)`** is called!', 'Disk lock', 'CORS block'], ans: 1, exp: 'Revoke immediately right after use (tick after `a.click()` or `img.onload`).' },
            { q: 'Modern cleaner Promise replacement for verbose `new FileReader()` callbacks (`fr.onload = ...; fr.readAsText(file)`)?', opts: ['`JSON.parse(file)`', '`await file.text()` / `await file.arrayBuffer()` / `file.stream()`', '`fetch(file)`', '`eval(file)`'], ans: 1, exp: '`Blob`/`File` natively inherit promise/stream readers.' },
            { q: 'How does browsers\' native `CompressionStream("gzip")` help large client uploads cleanly?', opts: ['Minifies JS', 'Compresses `ReadableStream` payloads in-browser using native OS zlib without heavy JS libraries!', 'Encrypts passwords', 'Creates ZIP archives'], ans: 1, exp: 'Handles streaming gzip/deflate natively cleanly.' },
            { q: 'Why stream AI responses / 100MB logs via `res.body.getReader()` instead of `await res.text()`?', opts: ['Slower JSON', 'Processes tokens immediately on first chunk and keeps peak RAM tiny in O(chunk) rather than buffering 100MB string!', 'Avoids HTTPS', 'Requires WebWorker'], ans: 1, exp: 'Essential for streaming UIs and large exports.' }
          ]
        }
      ]
    },
    {
      id: 'wapi-m2-storage-observers',
      title: 'Module 2: Storage, Observers & Rich Clipboard/History APIs',
      description: 'localStorage/sessionStorage/IndexedDB quotas, IntersectionObserver & ResizeObserver, Clipboard/Web Share, History API, BroadcastChannel, and Web Crypto.',
      topics: [
        {
          id: 'wapi-storage-sync',
          title: 'Storage APIs (`localStorage`, `sessionStorage`, `IndexedDB`, `storage` Event & Quota)',
          chapterTitle: 'Chapter 2: Storage & Observers',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['localStorage ~5MB synchronous JSON trap + QuotaExceededError', 'sessionStorage per-tab isolation', 'IndexedDB async structured store for large data', 'Cross-tab sync via window "storage" event / BroadcastChannel'],
          shortSummary: 'Store small preferences safely in **`localStorage`** wrapped in `try/catch` (`QuotaExceededError`/Private Mode!), understand per-tab `sessionStorage`, and move structured/large caches cleanly to `IndexedDB`.',
          whyImportant: 'Calling `localStorage.setItem()` unguarded throws `QuotaExceededError` or `SecurityError` in strict sandboxed frames, crashing your app at startup unless wrapped safely!',
          realWorldUse: 'Theme/draft persistence, multi-tab logout sync (`BroadcastChannel`), and offline IndexedDB caches.',
          explanation: [
            '**`localStorage` Limits**: purely synchronous strings (~5MB cap) blocking main thread on massive blobs—NEVER store JWTs/sensitive tokens in `localStorage` if XSS defense matters (use `HttpOnly` cookies!), NEVER store MBs of cache (use **IndexedDB**)!',
            '**Cross-Tab `storage` Quirk**: the `window.addEventListener("storage", ...)` event ONLY fires in **OTHER** tabs of the same origin—it does NOT fire inside the tab that called `setItem()`!!'
          ],
          howItWorks: 'Wrapping storage behind safe `safeGet`/`safeSet` helpers keeps private/full/disabled storage graceful.',
          syntax: 'try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* QuotaExceededError fallback */ }',
          keyRules: ['ALWAYS wrap `localStorage`/`sessionStorage` access in `try/catch` (`SecurityError` / `QuotaExceededError`).', 'Use **IndexedDB** for large (>100KB) or structured offline datasets.', 'Use **`BroadcastChannel`** (or `storage` event) to sync logout/state across open tabs cleanly.'],
          commonMistakes: ['Listening for `"storage"` expecting it to trigger in the SAME tab that just wrote to `localStorage`!', 'Keeping large 4MB JSON catalogs in `localStorage` freezing startup on `JSON.parse(localStorage.getItem(...))`.'],
          terminology: [{ term: 'BroadcastChannel', definition: 'Simple same-origin cross-tab/worker pub-sub messaging API.' }],
          code: 'function createSafeStore(initial = {}) {\n  const mem = new Map(Object.entries(initial));\n  return {\n    get(k, fallback = null) {\n      const raw = mem.get(k);\n      if (!raw) return fallback;\n      try { return JSON.parse(raw); } catch { return fallback; }\n    },\n    set(k, val) {\n      try { mem.set(k, JSON.stringify(val)); return true; } catch { return false; }\n    }\n  };\n}\nconst st = createSafeStore();\nst.set("prefs", { dark: true });\nconsole.log(JSON.stringify(st.get("prefs")));',
          expectedOutput: '{"dark":true}',
          lineByLine: [
            { line: 'try { return JSON.parse(raw); } catch { return fallback; }', explanation: 'Defends cleanly against corrupted/truncated JSON values without throwing on boot.' }
          ],
          exercise: {
            title: 'Fault-Tolerant JSON Storage Adapter',
            question: 'Write `readSafeJson(raw, fallback)` returning parsed JSON or `fallback` safely on invalid/empty strings cleanly (`"BAD"` / `null`).',
            requirements: ['Handle empty, malformed JSON, and valid JSON cleanly inside try/catch'],
            starterCode: 'function readSafeJson(raw, fallback) {\n  // Parse safely returning fallback on empty or malformed JSON\n  return fallback;\n}\nconst inp = (typeof stdin === "string") ? stdin.trim() : "{\\"xp\\":50}";\nconst res = readSafeJson(inp, { xp: 0 });\nconsole.log(res.xp);',
            hint: 'if (!raw) return fallback; try { const v = JSON.parse(raw); return v ?? fallback; } catch { return fallback; }',
            testCases: [
              { input: '{"xp":50}', expectedOutput: '50' },
              { input: '{bad json', expectedOutput: '0' }
            ],
            solutionCode: 'function readSafeJson(raw, fallback) {\n  if (!raw) return fallback;\n  try {\n    const parsed = JSON.parse(raw);\n    return parsed ?? fallback;\n  } catch {\n    return fallback;\n  }\n}\nconst inp = (typeof stdin === "string") ? stdin.trim() : "{\\"xp\\":50}";\nconst res = readSafeJson(inp, { xp: 0 });\nconsole.log(res.xp);',
            solutionExplanation: 'Prevents corrupted storage entries from crashing initial page render.'
          },
          mcqs: [
            { q: 'Why does `window.addEventListener("storage", fn)` appear broken when testing inside ONE single browser tab?', opts: ['Need capture', 'The `"storage"` event ONLY fires in **OTHER** same-origin tabs/windows—never in the tab that executed `setItem()`!', 'Deprecated', 'Needs sessionStorage'], ans: 1, exp: 'Dispatch custom in-tab updates directly + sync siblings via `"storage"` or `BroadcastChannel`.' },
            { q: 'When clicking `"Duplicate Tab"` or opening a new tab on the same origin, what happens to `sessionStorage` vs `localStorage`?', opts: ['Both empty', '`sessionStorage` stays strictly isolated per tab (cleared when tab closes), while `localStorage` persists across tabs and restarts!', 'Both cleared', 'Session syncs across tabs'], ans: 1, exp: 'Keep multi-tab shared state out of `sessionStorage`.' },
            { q: 'Why MUST every `localStorage.setItem` / `getItem` call sit inside `try/catch`?', opts: ['Syntax rule', 'Throws `QuotaExceededError` when full AND `SecurityError` in strict third-party iframes or locked storage policies!', 'Async only', 'Breaks Safari'], ans: 1, exp: 'Fall back cleanly to an in-memory `Map` when blocked.' },
            { q: 'Which browser storage API supports gigabytes of structured async binary/indexed objects without blocking the UI thread?', opts: ['`localStorage`', '`IndexedDB`', '`document.cookie`', '`window.name`'], ans: 1, exp: 'IndexedDB runs asynchronously with typed indexes and generous quotas.' },
            { q: 'Why avoid storing sensitive long-lived auth sessions in `localStorage` whenever possible?', opts: ['Too small', 'Any third-party script or XSS bug in the page can read `localStorage`, whereas `HttpOnly; Secure; SameSite` cookies stay invisible to JS!', 'Lost on reload', 'No CORS'], ans: 1, exp: 'Protect credentials via `HttpOnly` cookies where architecture allows.' }
          ]
        },
        {
          id: 'wapi-intersection-resize',
          title: '`IntersectionObserver`, `ResizeObserver` & `MutationObserver`',
          chapterTitle: 'Chapter 2: Storage & Observers',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['IntersectionObserver off-main-thread lazy loads & infinite scroll', 'ALWAYS observer.disconnect() on unmount!', 'ResizeObserver cleanly reacting to element box size without scroll listeners', 'Avoiding infinite resize observer loop errors'],
          shortSummary: 'Replace laggy `window.onscroll` `getBoundingClientRect()` polling cleanly with async **`IntersectionObserver`**, size containers with **`ResizeObserver`**, and always **`disconnect()`** on unmount.',
          whyImportant: 'Calling `getBoundingClientRect()` inside `scroll` listeners forces synchronous Layout Thrashing at 60fps—Observers notify you asynchronously only when thresholds actually cross!',
          realWorldUse: 'Infinite feeds, lazy images/analytics impressions, active Table-of-Contents highlighting, and adaptive canvas charts.',
          explanation: [
            '**`IntersectionObserver`**: tracks element visibility against viewport or scroll container (`rootMargin: "200px"` preloads smoothly *before* entering screen!)—remember `IntersectionObserver` fires **once immediately** on `.observe()` with initial status!',
            '**`ResizeObserver`**: tracks element dimensions cleanly when sidebars collapse or CSS changes—NEVER mutate the exact observed element\'s own size synchronously inside its callback without guarding against infinite resize loops!'
          ],
          howItWorks: 'Observers batch DOM/layout measurements cleanly right after layout without triggering repeated forced reflows.',
          syntax: 'const io = new IntersectionObserver(entries => { ... }, { rootMargin: "150px" });\nio.observe(el);\n// Cleanup: io.disconnect();',
          keyRules: ['ALWAYS call `observer.disconnect()` when components unmount (React `useEffect` return!).', 'Prefer `rootMargin: "200px"` on lazy-load observers so assets finish loading right before scrolling into view.', 'Avoid synchronous layout reads inside scroll handlers when `IntersectionObserver` solves it.'],
          commonMistakes: ['Writing `useEffect(() => { io.observe(ref); }, [])` WITHOUT `return () => io.disconnect();` (memory leaks!).', 'Ignoring the initial callback fired immediately by `IntersectionObserver` on attach when `isIntersecting === false`!'],
          terminology: [{ term: 'rootMargin', definition: 'CSS-margin-like buffer expanding or shrinking `IntersectionObserver` intersection box (e.g. `"200px 0px"`).' }],
          code: 'function evaluateThresholds(ratios, threshold = 0.5) {\n  return ratios.filter((r) => r.ratio >= threshold).map((r) => r.id).join(",");\n}\nconsole.log(evaluateThresholds([{ id: "sec1", ratio: 0.8 }, { id: "sec2", ratio: 0.2 }, { id: "sec3", ratio: 0.5 }]));',
          expectedOutput: 'sec1,sec3',
          lineByLine: [
            { line: 'r.ratio >= threshold', explanation: 'Models `IntersectionObserverEntry.intersectionRatio` visibility threshold filtering cleanly.' }
          ],
          exercise: {
            title: 'Active Heading Tracker (Intersection Simulation)',
            question: 'Write `pickActiveHeading(entries)` given `{ id, isIntersecting, ratio }[]`: return the `id` of the intersecting entry with the highest `ratio` (or `"none"` if none intersect).',
            requirements: ['Filter isIntersecting === true and choose max intersectionRatio cleanly'],
            starterCode: 'function pickActiveHeading(entries) {\n  // Filter intersecting entries and find highest ratio id or "none"\n  return "none";\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "[{\\"id\\":\\"h1\\",\\"isIntersecting\\":true,\\"ratio\\":0.3},{\\"id\\":\\"h2\\",\\"isIntersecting\\":true,\\"ratio\\":0.9}]";\nconsole.log(pickActiveHeading(JSON.parse(inp)));',
            hint: 'const vis = entries.filter(e => e.isIntersecting); if (!vis.length) return "none"; return vis.reduce((best, cur) => cur.ratio > best.ratio ? cur : best).id;',
            testCases: [
              { input: '[{"id":"h1","isIntersecting":true,"ratio":0.3},{"id":"h2","isIntersecting":true,"ratio":0.9}]', expectedOutput: 'h2' },
              { input: '[{"id":"h1","isIntersecting":false,"ratio":0}]', expectedOutput: 'none' }
            ],
            solutionCode: 'function pickActiveHeading(entries) {\n  const visible = entries.filter((e) => e.isIntersecting);\n  if (visible.length === 0) return "none";\n  return visible.reduce((best, cur) => (cur.ratio > best.ratio ? cur : best)).id;\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "[{\\"id\\":\\"h1\\",\\"isIntersecting\\":true,\\"ratio\\":0.3},{\\"id\\":\\"h2\\",\\"isIntersecting\\":true,\\"ratio\\":0.9}]";\nconsole.log(pickActiveHeading(JSON.parse(inp)));',
            solutionExplanation: 'Mirrors real `IntersectionObserver` scroll-spy TOC highlighting cleanly.'
          },
          mcqs: [
            { q: 'Why does `IntersectionObserver` outperform `window.addEventListener("scroll", () => el.getBoundingClientRect())` cleanly?', opts: ['Runs on server', 'Avoids synchronous forced Layout Thrashing every scroll pixel—notifying asynchronously only at threshold crossings!', 'Works without DOM', 'Skips CSS'], ans: 1, exp: 'Keeps mobile scroll compositor at steady 60–120fps.' },
            { q: 'What bug happens if you pass NO `rootMargin` vs `rootMargin: "250px"` on lazy image preloading?', opts: ['Image flips', 'Zero margin waits until the pixel ALREADY touches viewport edge (visible flash!); `"250px"` preloads slightly ahead seamlessly!', 'Memory leak', 'Blocks fetch'], ans: 1, exp: 'Preload smoothly ahead of user scroll position.' },
            { q: 'Wait—always remember what initial timing `new IntersectionObserver(cb).observe(el)` triggers right away?', opts: ['Waits for first scroll', 'Fires `cb` **once immediately** reporting `el`’s initial visibility (`isIntersecting: false` or `true`), so guard negative paths cleanly!', 'Fires twice', 'Waits 1s'], ans: 1, exp: 'Always inspect `entry.isIntersecting` cleanly instead of toggling blindly!' },
            { q: 'Why must `ResizeObserver` callbacks avoid synchronously changing the observed box\'s own height in the same turn?', opts: ['Throws syntax error', 'Triggers `"ResizeObserver loop completed with undelivered notifications"` warnings/infinite loop—batch via `requestAnimationFrame` if mutating!', 'Hides box', 'Disconnects observer'], ans: 1, exp: 'Separate observation reads cleanly from layout writes.' },
            { q: 'Which cleanup method releases ALL observed targets inside a React `useEffect` return function cleanly?', opts: ['`io.clear()`', '`io.disconnect()` (faster than tracking every `unobserve(el)`)', '`io.abort()`', '`delete io`'], ans: 1, exp: '`disconnect()` cleans up all subscriptions immediately.' }
          ]
        },
        {
          id: 'wapi-clipboard-share',
          title: 'Async `navigator.clipboard`, `navigator.share` & Permissions Model',
          chapterTitle: 'Chapter 2: Storage & Observers',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          subtopics: ['navigator.clipboard.writeText() requires HTTPS + User Gesture!', 'Async try/catch + fallback feedback', 'navigator.share() + navigator.canShare() feature checks', 'Why never read clipboard unprompted (`readText()` prompt)'],
          shortSummary: 'Implement reliable Copy-to-Clipboard (`navigator.clipboard.writeText`) and mobile Web Share (`navigator.share`), guarding HTTPS/feature availability with explicit `try/catch` UI feedback.',
          whyImportant: '`navigator.clipboard` is `undefined` on insecure HTTP domains (`http://192.168...`), and `navigator.share` throws on unsupported desktop browsers unless feature-checked cleanly!',
          realWorldUse: 'Copy-code snippet buttons, share-lesson sheets, and invite links.',
          explanation: [
            '**User Gesture & Secure Context**: `navigator.clipboard.writeText(str)` requires HTTPS (`localhost` exempted) AND works reliably only inside user-click gestures—always wrap in `try { await navigator.clipboard.writeText(txt); } catch { ... }`!',
            '**Web Share Feature Check**: test `if (typeof navigator.share === "function")` (and `navigator.canShare?.(payload)`) and fall back gracefully to copying the link when desktop lacks native OS sharing!'
          ],
          howItWorks: 'Async Permissions API separates secure `writeText` (usually smooth on click) from sensitive `readText` (explicit permission prompt).',
          syntax: 'if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(url); }',
          keyRules: ['Always check `navigator.clipboard?.writeText` + `try/catch` (fails on plain HTTP or denied iframes!).', 'Never call `navigator.clipboard.writeText` inside `useEffect` unprompted—run on explicit button `click`.', 'Fall back to copy-link cleanly whenever `navigator.share` is unavailable.'],
          commonMistakes: ['Calling `navigator.clipboard.writeText(...)` unguarded on local `http://192.168.1.5:5173` IP testing (crashes with `Cannot read properties of undefined (reading "writeText")`!).', 'Calling `navigator.share()` without catching `AbortError` when the user cancels the native mobile share sheet!'],
          terminology: [{ term: 'Secure Context', definition: 'HTTPS (or `localhost` / `127.0.0.1`) requirement gating sensitive Web APIs like Clipboard, Crypto, and Service Workers.' }],
          code: 'function shareOrCopy(payload, deps) {\n  if (deps.canShare && payload.url.startsWith("https://")) return "SHARED:" + payload.title;\n  if (deps.hasClipboard) return "COPIED:" + payload.url;\n  return "MANUAL_COPY";\n}\nconsole.log(shareOrCopy({ title: "Track", url: "https://codepulse.dev/web" }, { canShare: false, hasClipboard: true }));',
          expectedOutput: 'COPIED:https://codepulse.dev/web',
          lineByLine: [
            { line: 'if (deps.canShare ...)', explanation: 'Tries native OS Share first, falling back gracefully to Clipboard Copy.' }
          ],
          exercise: {
            title: 'Resilient Share-to-Copy Fallback Router',
            question: 'Write `chooseShareStrategy(hasShare, shareCancelled, hasClipboard)` returning `"SHARED"` if share succeeds, `"CANCELLED"` if `shareCancelled`, `"COPIED"` if clipboard exists, else `"PROMPT"`.',
            requirements: ['Handle Share success, AbortError cancellation, Clipboard fallback, and Manual prompt'],
            starterCode: 'function chooseShareStrategy(hasShare, shareCancelled, hasClipboard) {\n  // Return SHARED, CANCELLED, COPIED, or PROMPT\n  return "";\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "false,false,true";\nconst [s, c, cb] = raw.split(",").map((x) => x === "true");\nconsole.log(chooseShareStrategy(s, c, cb));',
            hint: 'if (hasShare) return shareCancelled ? "CANCELLED" : "SHARED"; return hasClipboard ? "COPIED" : "PROMPT";',
            testCases: [
              { input: 'false,false,true', expectedOutput: 'COPIED' },
              { input: 'true,true,true', expectedOutput: 'CANCELLED' },
              { input: 'false,false,false', expectedOutput: 'PROMPT' }
            ],
            solutionCode: 'function chooseShareStrategy(hasShare, shareCancelled, hasClipboard) {\n  if (hasShare) return shareCancelled ? "CANCELLED" : "SHARED";\n  return hasClipboard ? "COPIED" : "PROMPT";\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "false,false,true";\nconst [s, c, cb] = raw.split(",").map((x) => x === "true");\nconsole.log(chooseShareStrategy(s, c, cb));',
            solutionExplanation: 'Models progressive enhancement gracefully without falsely crashing on canceled sheets.'
          },
          mcqs: [
            { q: 'Why is `navigator.clipboard` `undefined` when previewing your dev app via `http://192.168.1.42:5173` on a phone?', opts: ['Broken Chrome', 'Clipboard API requires a **Secure Context** (HTTPS or exact `localhost`/`127.0.0.1`)!', 'Only Safari supports', 'Requires cookie'], ans: 1, exp: 'Serve LAN mobile tests over HTTPS or use feature guard `navigator.clipboard?.writeText`.' },
            { q: 'When a user opens iOS/Android `navigator.share(...)` and taps X/Cancel without sharing, what does `navigator.share()` do?', opts: ['Returns `false`', 'Rejects with **`AbortError`** (`try/catch` and ignore `AbortError` silently without showing a scary red Error toast!)', 'Returns null', 'Copies URL automatically'], ans: 1, exp: 'User dismissal raises `AbortError` intentionally.' },
            { q: 'Why avoid legacy `document.execCommand("copy")` as the *primary* method?', opts: ['Slow', 'Deprecated synchronous hack requiring temporary hidden `<textarea>` focus jumps (`navigator.clipboard.writeText` is clean primary)', 'Works IE11 only', 'Breaks CSS'], ans: 1, exp: 'Use async Clipboard API first.' },
            { q: 'Which Web API checks whether a payload containing `{ files: [...] }` can be shared natively BEFORE calling `.share()`?', opts: ['`navigator.supportsShare`', '`navigator.canShare(data)`', '`Clipboard.supports`', '`File.shareable`'], ans: 1, exp: 'Desktop Chrome may support URL sharing or fail on specific MIME files unless tested via `canShare`.' },
            { q: 'Why does calling `navigator.clipboard.readText()` prompt users sharply unlike `writeText()`?', opts: ['Slow RAM', 'Reading clipboard silently could steal copied passwords, 2FA OTPs, or crypto addresses from other apps!', 'Not encrypted', 'Only reads HTML'], ans: 1, exp: 'Never request `readText()` unless the user explicitly clicks a Paste tool.' }
          ]
        },
        {
          id: 'wapi-history-workers',
          title: 'History API (`pushState`/`popstate`), `Web Workers` & Cross-Thread Messaging',
          chapterTitle: 'Chapter 2: Storage & Observers',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['history.pushState vs replaceState & popstate listener', 'Warning: pushState does NOT fire popstate automatically!', 'Offloading heavy JSON/crypto/WASM work to Web Workers', 'Transferable ArrayBuffers (`postMessage(buf, [buf])`) zero-copy'],
          shortSummary: 'Manage SPA routing cleanly via `pushState`/`replaceState` + `popstate`, move heavy CPU crunching off the UI thread with **Web Workers**, and transfer huge binary buffers cleanly with zero copies.',
          whyImportant: 'Notice `history.pushState()` NEVER fires `"popstate"` automatically (only browser Back/Forward or `history.back()` does!), and running heavy loops on the main thread freezes typing and scrolling completely!',
          realWorldUse: 'Client-side routers, browser code compilers/parsers, and image/CSV background workers.',
          explanation: [
            '**History API Gotcha**: `pushState` updates the URL silently without triggering `popstate`—your router MUST call its render/update handler right alongside `pushState`, while reserving `popstate` strictly for Back/Forward navigation!',
            '**Zero-Copy Worker Transfer**: `worker.postMessage(bigUint8.buffer, [bigUint8.buffer])` transfers ownership instantaneously in O(1) without cloning 100MB across threads!'
          ],
          howItWorks: 'Web Workers run on separate OS threads with zero access to `window`/`document` (communicating asynchronously via message passing).',
          syntax: 'window.history.pushState({ page: 2 }, "", "/tracks/web");\nworker.postMessage({ buf }, [buf]);',
          keyRules: ['Remember `history.pushState` / `replaceState` do NOT fire `"popstate"`—trigger route updates explicitly on push!', 'Use `replaceState` for filter/tab query params so users don’t have to mash Back 15 times to leave a page!', 'Transfer large `ArrayBuffer`s to Workers via transfer list (`[buf]`) cleanly when original caller no longer needs `buf`.'],
          commonMistakes: ['Calling `history.pushState` on every search keystroke instead of `replaceState` (pollutes Back history hopelessly!).', 'Expecting `window.addEventListener("popstate")` to run right after calling `pushState()`.'],
          terminology: [{ term: 'Transferable Object', definition: '`ArrayBuffer`/`MessagePort`/`ImageBitmap` whose memory ownership moves to a Worker in O(1) zero-copy, detaching the sender buffer.' }],
          code: 'function simulateRouteStack() {\n  const hist = ["/home"];\n  let idx = 0;\n  const push = (url) => { hist.splice(idx + 1); hist.push(url); idx = hist.length - 1; };\n  const replace = (url) => { hist[idx] = url; };\n  push("/tracks");\n  replace("/tracks?sort=az");\n  return hist.join(" -> ");\n}\nconsole.log(simulateRouteStack());',
          expectedOutput: '/home -> /tracks?sort=az',
          lineByLine: [
            { line: 'replace("/tracks?sort=az")', explanation: 'Updates current entry in-place without bloating Back-button history.' }
          ],
          exercise: {
            title: 'Filter-Clean History Stack Simulator',
            question: 'Write `routeTrace(ops)` processing `"push:/a"`, `"replace:/a?q=1"`, `"back"` steps from `["/"]` cleanly (`idx`), returning the current route string (default `"push:/tracks,replace:/tracks?q=js,back"` -> `"/"`).',
            requirements: ['Differentiate push (new entry), replace (overwrite current), and back (idx - 1 clamped >= 0)'],
            starterCode: 'function routeTrace(ops) {\n  const stack = ["/"]; let i = 0;\n  // Handle push:, replace:, back cleanly\n  return stack[i];\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "push:/tracks,replace:/tracks?q=js,back";\nconsole.log(routeTrace(inp.split(",")));',
            hint: 'for (const op of ops) { if (op.startsWith("push:")) { stack.splice(i+1); stack.push(op.slice(5)); i++; } else if (op.startsWith("replace:")) { stack[i] = op.slice(8); } else if (op === "back" && i > 0) i--; } return stack[i];',
            testCases: [
              { input: 'push:/tracks,replace:/tracks?q=js,back', expectedOutput: '/' },
              { input: 'push:/a,push:/b,back', expectedOutput: '/a' }
            ],
            solutionCode: 'function routeTrace(ops) {\n  const stack = ["/"];\n  let i = 0;\n  for (const op of ops) {\n    if (op.startsWith("push:")) {\n      stack.splice(i + 1);\n      stack.push(op.slice(5));\n      i = stack.length - 1;\n    } else if (op.startsWith("replace:")) {\n      stack[i] = op.slice(8);\n    } else if (op === "back" && i > 0) {\n      i--;\n    }\n  }\n  return stack[i];\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "push:/tracks,replace:/tracks?q=js,back";\nconsole.log(routeTrace(inp.split(",")));',
            solutionExplanation: 'Models real `pushState`/`replaceState`/`history.back()` stack invariants.'
          },
          mcqs: [
            { q: 'Does calling `history.pushState(null, "", "/next")` fire `window`’s `"popstate"` event automatically?', opts: ['Yes immediately', 'No! `"popstate"` ONLY fires on active history traversal (Back/Forward button, `history.back()/.go()`)!', 'Only in React', 'Fires twice'], ans: 1, exp: 'Trigger SPA route re-renders explicitly inside your `navigate()` wrapper.' },
            { q: 'Why prefer `history.replaceState` over `pushState` when updating `?filter=...` search params while typing?', opts: ['No reload', 'Prevents spamming dozens of micro-steps onto the Back button stack so 1 Back click cleanly exits!', 'Faster TLS', 'Updates title'], ans: 1, exp: 'Reserve `pushState` for distinct logical screen transitions.' },
            { q: 'Which global object CANNOT be accessed directly from inside a Dedicated Web Worker?', opts: ['`fetch`', '`document` / `window` DOM manipulation', '`crypto`', '`URL`'], ans: 1, exp: 'Workers lack direct DOM access; post small UI diffs back to main thread cleanly.' },
            { q: 'What happens to `buf` in the sending thread after `worker.postMessage(buf, [buf])`?', opts: ['Copied in O(n)', 'Detached (`buf.byteLength === 0`) immediately because ownership transferred cleanly in O(1)!', 'Locked read-only', 'Garbage collected later'], ans: 1, exp: 'Zero-copy ownership transfer prevents data races completely!' },
            { q: 'Remember server routing for `pushState` SPAs (`vercel.json` / Nginx): what happens if users reload `/tracks/dsa` on a static host without SPA fallback?', opts: ['Works natively', 'Returns raw **404 Not Found** unless server rewrites clean routes back to `/index.html`!', 'Strips query', 'Reloads home'], ans: 1, exp: 'Always configure SPA fallback rewrites cleanly alongside client-side 404 routes.' }
          ]
        },
        {
          id: 'wapi-crypto-intl',
          title: 'Web Crypto API (`crypto.randomUUID`, SHA-256 Digest) & `Intl` Formatting',
          chapterTitle: 'Chapter 2: Storage & Observers',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['crypto.randomUUID() & getRandomValues() vs weak Math.random()', 'crypto.subtle.digest("SHA-256", bytes) async hashing', 'Intl.NumberFormat / DateTimeFormat / RelativeTimeFormat', 'Reusing Intl formatters for loop speed'],
          shortSummary: 'Generate cryptographically secure tokens via **`crypto.randomUUID()`** / `getRandomValues()` (NEVER `Math.random()` for tokens/IDs!), and localize currencies, dates, and relative times cleanly via native **`Intl`** with zero Moment.js bloat!',
          whyImportant: '`Math.random()` is NOT cryptographically random and easily predictable—meanwhile caching `Intl.NumberFormat` instances replaces ~70KB localization dependencies cleanly!',
          realWorldUse: 'Unique client session/idempotency keys, SHA-256 file integrity checks, and localized pricing/timestamps.',
          explanation: [
            '**Web Crypto (`crypto.randomUUID()`, `crypto.getRandomValues`)**: built straight into Secure Contexts & Node! Remember `crypto.subtle.digest` returns an async `Promise<ArrayBuffer>` requiring HTTPS/localhost.',
            '**`Intl` Formatters**: cache `const fmt = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })` ONCE outside loops (`new Intl...` per table row is 10x slower than reusing `fmt.format(price)`!).'
          ],
          howItWorks: '`Intl.*` wraps OS/Chromium ICU localization tables natively at 0KB bundle cost.',
          syntax: 'const id = crypto.randomUUID();\nconst usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });',
          keyRules: ['Never generate tokens, nonces, or verification codes with `Math.random()`—use `crypto.randomUUID()` or `crypto.getRandomValues()`.', 'Instantiate `Intl.NumberFormat`/`DateTimeFormat` ONCE and reuse `.format()`, not inside 1,000-row loops!', 'Note `Intl.DateTimeFormat` accepts explicit `timeZone: "UTC"` cleanly.'],
          commonMistakes: ['Calling `Math.random().toString(36)` for auth/CSRF tokens (predictable PRNG!).', 'Constructing `new Intl.NumberFormat(...)` inside every iteration of a table render loop.'],
          terminology: [{ term: 'CSPRNG', definition: 'Cryptographically Secure Pseudo-Random Number Generator (`crypto.getRandomValues`/`randomUUID`), unpredictable even after observing outputs.' }],
          code: 'const moneyFmt = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });\nconst relFmt = new Intl.RelativeTimeFormat("en", { numeric: "auto" });\nconsole.log(moneyFmt.format(19.5), "|", relFmt.format(-1, "day"));',
          expectedOutput: '$19.50 | yesterday',
          lineByLine: [
            { line: 'new Intl.NumberFormat(...).format(19.5)', explanation: 'Formats exact currency symbol and 2 decimal places natively.' },
            { line: 'new Intl.RelativeTimeFormat("en", { numeric: "auto" }).format(-1, "day")', explanation: 'Formats `-1` day naturally as `"yesterday"` cleanly!' }
          ],
          exercise: {
            title: 'Cached Intl Currency & Relative Time',
            question: 'Format input cents (default `2450`) into USD currency using cached `Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })` (`"$24.50"`).',
            requirements: ['Divide cents by 100 and format via Intl.NumberFormat currency USD'],
            starterCode: 'const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });\nfunction formatCents(cents) {\n  // Format cents cleanly as USD\n  return "";\n}\nconst inp = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "2450");\nconsole.log(formatCents(inp));',
            hint: 'return usd.format(cents / 100);',
            testCases: [
              { input: '2450', expectedOutput: '$24.50' },
              { input: '900', expectedOutput: '$9.00' }
            ],
            solutionCode: 'const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });\nfunction formatCents(cents) {\n  return usd.format(cents / 100);\n}\nconst inp = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "2450");\nconsole.log(formatCents(inp));',
            solutionExplanation: 'Avoids external formatting bundles while keeping math exact in integer cents.'
          },
          mcqs: [
            { q: 'Why NEVER use `Math.random().toString(36)` to generate session IDs, invite codes, or verification tokens?', opts: ['Returns NaN', '`Math.random()` uses a non-cryptographic predictable PRNG—use **`crypto.randomUUID()`** or `crypto.getRandomValues()`!', 'Too short only', 'Uppercase errors'], ans: 1, exp: 'CSPRNG protects unpredictable identifiers cleanly.' },
            { q: 'Why cache `const fmt = new Intl.NumberFormat(...)` once outside loops instead of calling `val.toLocaleString(...)` 2,000 times inside a grid?', opts: ['No diff', 'Constructing locale formatter tables on every `.toLocaleString()` call is ~10x slower than calling `.format(val)` on a cached formatter!', 'Breaks Safari', 'Truncates cents'], ans: 1, exp: 'Reuse formatter instances across rows for instant tables.' },
            { q: 'What zero-dependency Web API outputs `"yesterday"`, `"in 2 days"`, or `"3 hours ago"` in localized languages?', opts: ['`Date.relative`', '`Intl.RelativeTimeFormat`', '`Temporal.Ago`', '`URL`'], ans: 1, exp: 'Natively localized relative timestamps with 0KB bundle weight.' },
            { q: 'What return value does `await crypto.subtle.digest("SHA-256", uint8Bytes)` resolve to?', opts: ['Hex string automatically', 'Raw `ArrayBuffer` (convert cleanly with `Uint8Array` + `.toString(16).padStart(2, "0")`)', 'Base64 object', 'Number'], ans: 1, exp: 'Always zero-pad hex bytes (`padStart(2, "0")`) when formatting digests!' },
            { q: 'Remember: why is client-side `crypto.subtle` NOT enough to password-hash user credentials alone before skipping server Argon2?', opts: ['Throws syntax error', 'Browser client logic runs on untrusted machines (`HTTPS` + server-side salted Argon2id/scrypt hashing is always mandatory!)', 'Too fast only', 'No SHA support'], ans: 1, exp: 'Never replace server-side salted password KDFs with browser hashing.' }
          ]
        },
        {
          id: 'wapi-selection-dom-perf',
          title: 'Safe DOM Manipulation, `DocumentFragment`, `DOMParser` & Reflow Avoidance',
          chapterTitle: 'Chapter 2: Storage & Observers',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['textContent vs innerHTML XSS guard & Sanitizer/escape rules', 'Element.closest / matches / replaceChildren()', 'Batching appends via DocumentFragment (and avoiding read/write layout thrash!)', 'Node/Browser DOM insertion performance'],
          shortSummary: 'Mutate DOM trees cleanly with `el.replaceChildren(...)`, `DocumentFragment`, and **`textContent`** (avoiding raw `innerHTML` XSS), and eliminate Layout Thrashing by separating DOM reads from writes.',
          whyImportant: 'Alternating `el.offsetHeight` (read) then `el.style.height = ...` (write) inside a 100-item loop forces the browser to recompute full page layout 100 separate times!',
          realWorldUse: 'Smooth virtual scrolling, high-frequency canvas resizing, and framework-free widget building.',
          explanation: [
            '**Layout Thrashing**: reading geometric layout metrics (`offsetWidth`, `getBoundingClientRect()`) immediately after writing layout styles forces synchronous reflow! Fix: **batch ALL reads first, then batch ALL writes**!',
            '**Clean Clear & Replace**: `container.replaceChildren(...newNodes)` clears old children and appends new ones in a single atomic call without `container.innerHTML = ""`!'
          ],
          howItWorks: '`DocumentFragment` builds subtrees off-DOM cleanly, inserting all children in ONE layout pass.',
          syntax: 'parent.replaceChildren(...items);\n// Read batch first -> Write batch second!',
          keyRules: ['Never feed untrusted strings to `innerHTML`, `outerHTML`, or `insertAdjacentHTML`—use `textContent`.', 'Batch DOM measurements *before* style mutations cleanly.', 'Prefer `parent.replaceChildren()` over `parent.innerHTML = ""`.'],
          commonMistakes: ['Writing `for (const el of boxes) { el.style.width = el.offsetHeight + "px"; }` (read + write inside loop triggers N synchronous reflows!).', 'Appending 500 `<li>` elements one by one without a `DocumentFragment` or batching.'],
          terminology: [{ term: 'Forced Synchronous Layout (Thrashing)', definition: 'Performance stall caused by reading layout geometry right after mutating DOM styles.' }],
          code: 'function batchComputeHeights(items) {\n  // 1. Read phase (all reads together)\n  const heights = items.map((x) => x.measuredH);\n  // 2. Write phase (apply derived styles cleanly)\n  return heights.map((h, i) => "box" + i + ":" + (h * 2) + "px").join(",");\n}\nconsole.log(batchComputeHeights([{ measuredH: 10 }, { measuredH: 15 }]));',
          expectedOutput: 'box0:20px,box1:30px',
          lineByLine: [
            { line: 'const heights = items.map(...); // Read phase', explanation: 'Gathers all geometric reads first before issuing any style writes.' }
          ],
          exercise: {
            title: 'HTML Escaper & Batch Formatter',
            question: 'Write `escapeHtml(s)` converting `&`, `<`, `>`, `"`, `\'` cleanly into safe HTML entities (testing `<b>A&B</b>` -> `"&lt;b&gt;A&amp;B&lt;/b&gt;"`).',
            requirements: ['Escape &, <, >, quotes cleanly in one safe pass'],
            starterCode: 'function escapeHtml(s) {\n  const MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", \'"\': "&quot;", "\'": "&#39;" };\n  // Replace [ & < > " \' ] cleanly\n  return s;\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "<b>A&B</b>";\nconsole.log(escapeHtml(inp));',
            hint: 'return s.replace(/[&<>"\']/g, (ch) => MAP[ch]);',
            testCases: [
              { input: '<b>A&B</b>', expectedOutput: '&lt;b&gt;A&amp;B&lt;/b&gt;' },
              { input: '"hi"', expectedOutput: '&quot;hi&quot;' }
            ],
            solutionCode: 'function escapeHtml(s) {\n  const MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", \'"\': "&quot;", "\'": "&#39;" };\n  return s.replace(/[&<>"\']/g, (ch) => MAP[ch]);\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "<b>A&B</b>";\nconsole.log(escapeHtml(inp));',
            solutionExplanation: 'Single-pass entity escaping prevents double-escaping `&lt;` -> `&amp;lt;` bugs!'
          },
          mcqs: [
            { q: 'Why does `for (let el of els) { const w = el.offsetWidth; el.style.height = w + "px"; }` cause severe browser jank?', opts: ['Too many styles', '**Layout Thrashing**: writing `el.style.height` invalidates layout so the next `el.offsetWidth` read forces synchronous recalculation every iteration!', 'Blocks network', 'Triggers GC'], ans: 1, exp: 'Batch all `offsetWidth` reads into an array FIRST, then loop writing `style.height`!' },
            { q: 'Cleaner modern DOM replacement for `list.innerHTML = ""` followed by appends?', opts: ['`list.remove()`', '`list.replaceChildren(...nodes)` (single call clears + attaches nodes safely with zero HTML parsing!)', '`list.textContent = null`', '`list.delete()`'], ans: 1, exp: 'Modern Baseline DOM utility.' },
            { q: 'Why does single-pass `.replace(/[&<>"\']/g, ch => MAP[ch])` beat chained `.replace(/</g, ...).replace(/&/g, ...)`?', opts: ['Shorter only', 'If `&` runs *after* `<`, it double-escapes `&lt;` into `&amp;lt;`! Single regex pass escapes every char once cleanly!', 'Supports CSS', 'Async'], ans: 1, exp: 'Never chain multi-pass escapes where later rules match earlier outputs!' },
            { q: 'What lightweight container aggregates 200 DOM rows in memory so attaching them triggers just ONE document reflow?', opts: ['`Array`', '`document.createDocumentFragment()` (or `replaceChildren(...arr)`)', '`<div>` hidden', '`localStorage`'], ans: 1, exp: 'Appending a `DocumentFragment` transfers its children cleanly in one shot.' },
            { q: 'Safest native DOM property when inserting untrusted chat messages directly without HTML interpretation?', opts: ['`innerHTML`', '`textContent`', '`innerText` (note `innerText` forces synchronous style layout checks too!)', '`insertAdjacentHTML`'], ans: 1, exp: '`textContent` is both XSS-safe AND faster than layout-aware `innerText`!' }
          ]
        }
      ]
    },
    {
      id: 'wapi-m3-network-workers-audio',
      title: 'Module 3: Realtime Sockets, Service Workers, Caching & Notifications',
      description: 'WebSockets & SSE, Service Workers & Cache API, Geolocation/Permissions API, Drag-Drop & File System, Performance/Web Vitals, and Security APIs.',
      topics: [
        {
          id: 'wapi-websockets-sse',
          title: 'WebSockets, Server-Sent Events (`EventSource`) & Exponential Reconnect',
          chapterTitle: 'Chapter 3: Realtime & Background APIs',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['WebSocket duplex vs EventSource (SSE) auto-reconnect', 'Exponential backoff + jitter preventing thundering herd!', 'Guarding ws.readyState === WebSocket.OPEN before send()', 'Heartbeat ping/pong stale socket detection'],
          shortSummary: 'Choose **`EventSource` (SSE)** for unidirectional server streams (AI tokens/feeds with automatic built-in reconnect!), use **`WebSocket`** for bidirectional low-latency apps, and reconnect with **exponential backoff + jitter**.',
          whyImportant: 'Reconnecting 50,000 dropped WebSocket clients every 1s synchronously creates a self-inflicted DDoS ("thundering herd")—jitter spreads reconnect storms cleanly!',
          realWorldUse: 'Chat apps, live collaborative docs, stock tickers, and AI token SSE streams.',
          explanation: [
            '**SSE vs WebSocket**: SSE runs over plain HTTP (`EventSource`) with automatic reconnect + `Last-Event-ID` resume natively; `WebSocket` upgrades via `wss://` for binary or high-frequency two-way frames.',
            '**Backoff Formula**: `min(maxDelay, base * 2^attempt) * (0.5 + Math.random())` spreads disconnected users safely across time.'
          ],
          howItWorks: '`EventSource` handles reconnection cleanly out of the box; `WebSocket` requires manual reconnect state machines and `readyState === 1` (`OPEN`) checks.',
          syntax: 'if (ws.readyState === WebSocket.OPEN) ws.send(msg);',
          keyRules: ['Verify `ws.readyState === WebSocket.OPEN` before calling `ws.send()`.', 'Always apply exponential backoff WITH random jitter on reconnects.', 'Cleanly close connections (`ws.close(1000)`) and cancel timers on component unmount.'],
          commonMistakes: ['Calling `ws.send()` while `readyState === 0` (`CONNECTING`) -> `InvalidStateError` crash!', 'Retrying dropped WebSockets at fixed 500ms intervals causing server outage on deploy restarts.'],
          terminology: [{ term: 'Thundering Herd', definition: 'Simultaneous massive retry spike from disconnected clients crashing recovering servers unless spread with jitter.' }],
          code: 'function nextRetryMs(attempt, baseMs = 500, capMs = 16000, randUnit = 0.5) {\n  const exp = Math.min(capMs, baseMs * (2 ** attempt));\n  return Math.round(exp * (0.5 + randUnit * 0.5));\n}\nconsole.log(nextRetryMs(0), nextRetryMs(2), nextRetryMs(6));',
          expectedOutput: '375 1500 12000',
          lineByLine: [
            { line: 'Math.min(capMs, baseMs * (2 ** attempt))', explanation: 'Grows exponentially yet caps cleanly at `16000ms` max interval.' }
          ],
          exercise: {
            title: 'WebSocket ReadyState & Bounded Backoff Gate',
            question: 'Write `sendOrQueue(readyState, msg, queue)` sending directly (`"SENT:" + msg`) only when `readyState === 1`, otherwise pushing to `queue` and returning `"QUEUED:" + queue.length`.',
            requirements: ['Guard readyState === 1 (OPEN) before send'],
            starterCode: 'function sendOrQueue(readyState, msg, queue) {\n  // Send cleanly if readyState === 1 else push to queue\n  return "";\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "0|hello";\nconst [rs, m] = inp.split("|");\nconsole.log(sendOrQueue(Number(rs), m, []));',
            hint: 'if (readyState === 1) return "SENT:" + msg; queue.push(msg); return "QUEUED:" + queue.length;',
            testCases: [
              { input: '0|hello', expectedOutput: 'QUEUED:1' },
              { input: '1|ping', expectedOutput: 'SENT:ping' }
            ],
            solutionCode: 'function sendOrQueue(readyState, msg, queue) {\n  if (readyState === 1) return "SENT:" + msg;\n  queue.push(msg);\n  return "QUEUED:" + queue.length;\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "0|hello";\nconst [rs, m] = inp.split("|");\nconsole.log(sendOrQueue(Number(rs), m, []));',
            solutionExplanation: 'Queues outbound payloads cleanly until `WebSocket.OPEN` (`1`) fires.'
          },
          mcqs: [
            { q: 'When is `EventSource` (SSE) cleanly simpler than `WebSocket`?', opts: ['Binary voice streaming', 'Unidirectional server-to-client feeds (AI token streams, notifications) wanting automatic built-in reconnect over plain HTTP!', 'Two-player games', 'P2P WebRTC'], ans: 1, exp: 'SSE provides built-in `Last-Event-ID` resume and retry natively.' },
            { q: 'What crash triggers if `ws.send("hi")` runs while `ws.readyState === 0` (`CONNECTING`)?', opts: ['Queues silently', 'Throws `InvalidStateError` DOMException!', 'Closes tab', 'Sends HTTP POST'], ans: 1, exp: 'Check `ws.readyState === WebSocket.OPEN` (`1`) or buffer until `"open"`.' },
            { q: 'Why multiply exponential backoff delays by random jitter instead of exact `500, 1000, 2000ms`?', opts: ['Faster DNS', 'Spreads thousands of simultaneously disconnected clients evenly over time instead of hammering recovering servers in lockstep!', 'Saves battery only', 'Encrypts socket'], ans: 1, exp: 'Prevent synchronized thundering-herd retries.' },
            { q: 'Important browser `EventSource` header limitation compared to `fetch`?', opts: ['HTTPS broken', 'Standard `new EventSource(url)` sends fixed `GET` requests without arbitrary custom `Authorization` headers (use cookies or `@microsoft/fetch-event-source` on `fetch` when Bearer headers are needed!)', 'No UTF-8', 'Only JSON'], ans: 1, exp: 'Crucial architectural constraint when integrating authenticated SSE!' },
            { q: 'What WebSocket close code represents normal clean intentional shutdown?', opts: ['`0`', '`1000` (`ws.close(1000)`)', '`404`', '`500`'], ans: 1, exp: '`1000` = Normal Closure (`1006` = Abnormal Drop without close frame!).' }
          ]
        },
        {
          id: 'wapi-service-workers-cache',
          title: 'Service Workers, Cache Storage Strategies & Offline Hygiene',
          chapterTitle: 'Chapter 3: Realtime & Background APIs',
          difficulty: 'Advanced',
          estimatedMinutes: 6,
          subtopics: ['Service Worker lifecycle (install -> waiting -> activate)', 'Network-First (HTML/APIs) vs Cache-First (immutable hashed assets)', 'Deleting stale versioned caches during activate!', 'CRITICAL: NEVER cache non-GET requests or dynamic user API PII carelessly'],
          shortSummary: 'Intercept offline requests safely via **Service Workers**: serve hashed immutable bundles **Cache-First**, keep HTML/APIs **Network-First** (never caching user PII indiscriminately!), and purge stale caches during `activate`.',
          whyImportant: 'Caching `index.html` Cache-First traps returning users permanently on stale JS chunk names after a deploy (`404 ChunkLoadError`!)!',
          realWorldUse: 'PWAs, offline documentation caches (`Workbox`), and push notifications.',
          explanation: [
            '**Golden PWA Caching Split**: hashed Vite assets (`/assets/index-D2m7H.js`) are immutable (**Cache-First**!), whereas `index.html` MUST use **Network-First** (or fast revalidate) so new builds resolve fresh chunk hashes immediately!',
            '**`activate` Cache Cleanup**: always delete old versioned cache keys inside `activate` (`caches.keys()`) cleanly, and guard `if (req.method !== "GET")` before calling `cache.put()` (Cache API throws on `POST`!).'
          ],
          howItWorks: 'Wait for `e.waitUntil(caches.open("v2").then(...))` so browser keeps the worker alive until cache writes complete.',
          syntax: 'if (req.method !== "GET") return;\n// Network-first for HTML documents, Cache-first for /assets/*',
          keyRules: ['ALWAYS purge old cache prefixes in the `activate` event via `caches.delete(oldKey)`.', 'Keep `index.html` Network-First (`navigate`) so deploys never mismatch old JS chunk hashes!', 'NEVER cache sensitive authenticated `/api/user` payloads on shared public kiosks.'],
          commonMistakes: ['Serving `index.html` strictly Cache-First forever (users stuck on broken version across deploys!).', 'Calling `cache.put(req, res)` unconditionally when `req.method === "POST"` or `!res.ok` (throws or caches 500 error pages!).'],
          terminology: [{ term: 'Stale-While-Revalidate', definition: 'Strategy returning cached response immediately for speed while fetching a fresh update in the background cleanly.' }],
          code: 'function selectCacheStrategy(urlPath, method) {\n  if (method !== "GET") return "network-only";\n  if (urlPath.startsWith("/assets/")) return "cache-first";\n  if (urlPath.startsWith("/api/")) return "network-first";\n  return "network-first";\n}\nconsole.log(selectCacheStrategy("/assets/app-123.js", "GET"), selectCacheStrategy("/api/me", "POST"));',
          expectedOutput: 'cache-first network-only',
          lineByLine: [
            { line: 'if (method !== "GET") return "network-only";', explanation: 'Never feeds mutations or Cache-API-unsupported `POST`s into Cache Storage.' }
          ],
          exercise: {
            title: 'PWA Route Cache Strategy Classifier',
            question: 'Write `routePolicy(path, method, isOkCacheable)`: return `"SKIP"` if `method !== "GET"` or `path.startsWith("/auth/")`, `"IMMUTABLE_CACHE"` if `path.startsWith("/assets/")`, else `"NETWORK_FIRST"`.',
            requirements: ['Exclude non-GET and /auth/ endpoints from cache cleanly'],
            starterCode: 'function routePolicy(path, method) {\n  // Return SKIP, IMMUTABLE_CACHE, or NETWORK_FIRST\n  return "";\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "GET|/assets/main.js";\nconst [m, p] = raw.split("|");\nconsole.log(routePolicy(p, m));',
            hint: 'if (method !== "GET" || path.startsWith("/auth/")) return "SKIP"; return path.startsWith("/assets/") ? "IMMUTABLE_CACHE" : "NETWORK_FIRST";',
            testCases: [
              { input: 'GET|/assets/main.js', expectedOutput: 'IMMUTABLE_CACHE' },
              { input: 'GET|/auth/token', expectedOutput: 'SKIP' },
              { input: 'POST|/api/save', expectedOutput: 'SKIP' }
            ],
            solutionCode: 'function routePolicy(path, method) {\n  if (method !== "GET" || path.startsWith("/auth/")) return "SKIP";\n  return path.startsWith("/assets/") ? "IMMUTABLE_CACHE" : "NETWORK_FIRST";\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "GET|/assets/main.js";\nconst [m, p] = raw.split("|");\nconsole.log(routePolicy(p, m));',
            solutionExplanation: 'Protects auth routes and mutations while speeding static hashed assets.'
          },
          mcqs: [
            { q: 'Why does serving `index.html` strictly Cache-First break SPAs after deploying a new Vite release?', opts: ['CSS resets', 'Cached `index.html` keeps requesting deleted old `/assets/index-OLDHASH.js` chunks, failing with 404!', 'Invalidates cookies', 'Disables HTTPS'], ans: 1, exp: 'Use Network-First for HTML shells and Cache-First strictly for content-hashed `/assets/*`.' },
            { q: 'What happens if a Service Worker calls `cache.put(req, res)` without checking `res.ok` (or `method === "GET"`)?', opts: ['Skips silently', 'Throws `TypeError` on `POST` OR caches an HTTP `502` server outage page permanently!', 'Auto-retries', 'Deletes old cache'], ans: 1, exp: 'Only cache `method === "GET" && res.ok && res.type === "basic"`!' },
            { q: 'Where should outdated `"cache-v1"` caches be deleted cleanly when `"cache-v2"` deploys?', opts: ['Inside `install` immediately (breaks currently open tabs still reading v1!)', 'Inside **`activate`** wrapped in `event.waitUntil(...)`!', 'On window click', 'Inside manifest.json'], ans: 1, exp: '`activate` fires strictly after old worker releases its controlled pages cleanly.' },
            { q: 'Why must Service Worker files NOT be cached forever by HTTP `Cache-Control: max-age=31536000`?', opts: ['Larger SW', 'Browsers check `/sw.js` for updates cleanly ONLY if `sw.js` itself uses `Cache-Control: no-cache` / short TTL!', 'TLS fails', 'Breaks icons'], ans: 1, exp: 'Ensure `/sw.js` always checks fresh server bytes.' },
            { q: 'When does calling `self.skipWaiting()` carelessly cause subtle broken page bugs?', opts: ['Always fine', 'Forces new v2 worker to hijack open tabs still running old v1 HTML/JS mid-session unless page reloads!', 'Breaks HTTPS', 'Clears IndexedDB'], ans: 1, exp: 'Prompt `"New version available — Refresh"` before calling `skipWaiting()` + reload cleanly!' }
          ]
        },
        {
          id: 'wapi-performance-vitals',
          title: '`PerformanceObserver`, Core Web Vitals (LCP, INP, CLS) & Page Visibility',
          chapterTitle: 'Chapter 3: Realtime & Background APIs',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Core Web Vitals targets (LCP <= 2.5s, INP <= 200ms, CLS <= 0.1)', 'PerformanceObserver telemetry streaming', 'document.visibilityState & navigator.sendBeacon() flush!', 'Breaking up long tasks > 50ms'],
          shortSummary: 'Track real user metrics (RUM) cleanly with `PerformanceObserver`, measure Core Web Vitals (**LCP**, **INP**, **CLS**), and send analytics reliably on tab close via **`navigator.sendBeacon()`** inside `visibilitychange`.',
          whyImportant: 'Classic `window.onunload` + `fetch()` gets cancelled silently on mobile when users close/switch tabs (`visibilitychange` -> `document.visibilityState === "hidden"` + `sendBeacon` is the reliable spec!).',
          realWorldUse: 'Real User Monitoring (Sentry/Datadog/GA4), analytics flushers, and pausing polling in hidden tabs.',
          explanation: [
            '**`visibilitychange` + `navigator.sendBeacon`**: NEVER rely on `unload` or `beforeunload` (breaks browser **bfcache** Back-Forward Instant Cache AND fails on mobile app-switch!). Listen to **`visibilitychange`** and flush via **`navigator.sendBeacon(url, payload)`** when `document.visibilityState === "hidden"`!',
            '**INP (Interaction to Next Paint <= 200ms)**: break > 50ms JS loops cleanly (`await new Promise(r => setTimeout(r))` or `scheduler.yield()`) so user clicks repaint rapidly.'
          ],
          howItWorks: '`sendBeacon` queues tiny POST telemetry payloads asynchronously cleanly outliving tab navigation.',
          syntax: 'document.addEventListener("visibilitychange", () => {\n  if (document.visibilityState === "hidden") navigator.sendBeacon("/metrics", data);\n});',
          keyRules: ['Flush telemetry on `visibilitychange` (`hidden`) via `navigator.sendBeacon` (or `fetch(..., { keepalive: true })`), NOT `unload`!', 'Keep `beforeunload` free of listeners unless unsaved form prompt is strictly required (so bfcache stays blazing instant!).', 'Target Core Web Vitals: `LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`.'],
          commonMistakes: ['Attaching empty `window.addEventListener("unload", ...)` listeners, destroying instant Back/Forward `bfcache` across Chrome/Safari!', 'Using normal `fetch()` in tab-close hooks (browser aborts the request immediately as tab tears down!).'],
          terminology: [{ term: 'bfcache (Back/Forward Cache)', definition: 'In-memory instant snapshot of visited pages broken by `unload` handlers or open locks.' }],
          code: 'function scoreVitals({ lcpMs, inpMs, cls }) {\n  const pass = lcpMs <= 2500 && inpMs <= 200 && cls <= 0.1;\n  return pass ? "GOOD" : "NEEDS_WORK";\n}\nconsole.log(scoreVitals({ lcpMs: 1800, inpMs: 120, cls: 0.04 }), scoreVitals({ lcpMs: 3100, inpMs: 120, cls: 0.04 }));',
          expectedOutput: 'GOOD NEEDS_WORK',
          lineByLine: [
            { line: 'lcpMs <= 2500 && inpMs <= 200 && cls <= 0.1', explanation: 'Enforces Google Core Web Vitals "Good" thresholds cleanly.' }
          ],
          exercise: {
            title: 'Core Web Vitals Threshold Evaluator',
            question: 'Write `vitalsReport(lcpMs, inpMs, cls)` returning `"PASS"` if all 3 meet Good targets (`<=2500`, `<=200`, `<=0.1`), else comma-joined failing metric names (`"LCP"`, `"INP"`, `"CLS"`).',
            requirements: ['Check LCP <= 2500, INP <= 200, CLS <= 0.1 accurately'],
            starterCode: 'function vitalsReport(lcpMs, inpMs, cls) {\n  // Return PASS or failing names joined by ","\n  return "";\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "2800,250,0.05";\nconst [l, i, c] = raw.split(",").map(Number);\nconsole.log(vitalsReport(l, i, c));',
            hint: 'const bad = []; if (lcpMs > 2500) bad.push("LCP"); if (inpMs > 200) bad.push("INP"); if (cls > 0.1) bad.push("CLS"); return bad.length ? bad.join(",") : "PASS";',
            testCases: [
              { input: '2800,250,0.05', expectedOutput: 'LCP,INP' },
              { input: '1900,90,0.02', expectedOutput: 'PASS' }
            ],
            solutionCode: 'function vitalsReport(lcpMs, inpMs, cls) {\n  const bad = [];\n  if (lcpMs > 2500) bad.push("LCP");\n  if (inpMs > 200) bad.push("INP");\n  if (cls > 0.1) bad.push("CLS");\n  return bad.length ? bad.join(",") : "PASS";\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "2800,250,0.05";\nconst [l, i, c] = raw.split(",").map(Number);\nconsole.log(vitalsReport(l, i, c));',
            solutionExplanation: 'Pinpoints exact Core Web Vital regressions cleanly.'
          },
          mcqs: [
            { q: 'Why NEVER attach `window.addEventListener("unload", ...)` in modern analytics scripts?', opts: ['Syntax deprecated error', 'Breaks browser **bfcache** (instant Back/Forward cache) AND fires unreliably on mobile background kills—use `visibilitychange` + `sendBeacon`!', 'Blocks CSS', 'Clears localStorage'], ans: 1, exp: '`visibilitychange` -> `document.visibilityState === "hidden"` works consistently everywhere!' },
            { q: 'Which replacement metric officially superseded FID (First Input Delay) to measure visual responsiveness across ALL taps/clicks?', opts: ['TTFB', '**INP** (Interaction to Next Paint, target `<= 200ms`)', 'FCP', 'CLS'], ans: 1, exp: 'INP captures full event processing + visual frame paint latency.' },
            { q: 'Why does `navigator.sendBeacon("/analytics", blob)` beat plain `fetch()` when a user closes or navigates away?', opts: ['No CORS needed', 'Browser hands beacon dispatch cleanly to OS background networking so closing the tab does not cancel the upload!', 'Synchronous', 'Unbounded GB payload'], ans: 1, exp: 'Or pass `{ keepalive: true }` inside `fetch` (both cap payload size around ~64KB!).' },
            { q: 'Notice payload cap on `sendBeacon` / `fetch({ keepalive: true })`: roughly what limit applies across tabs?', opts: ['10 MB', '`~64 KB` small telemetry/audit payloads (keep metrics compact!)', '1 KB', 'Unlimited'], ans: 1, exp: 'Don’t send multi-megabyte JSON dumps inside `sendBeacon`.' },
            { q: 'Which API replaced `setTimeout(fn, 0)` specifically for yielding long CPU work cooperatively back to urgent user clicks cleanly?', opts: ['`queueMicrotask`', '`scheduler.yield()` (with `setTimeout` fallback)', '`eval`', '`requestAnimationFrame`'], ans: 1, exp: '`scheduler.yield()` prioritizes resuming the yielded task ahead of unrelated queued scripts cleanly.' }
          ]
        },
        {
          id: 'wapi-permissions-media-geo',
          title: 'Permissions API, Geolocation, Battery-Safe Polling & Notifications',
          chapterTitle: 'Chapter 3: Realtime & Background APIs',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          subtopics: ['navigator.permissions.query() checking state WITHOUT prompting prematurely!', 'Permission prompts STRICTLY on user click (never page load!)', 'Geolocation error/timeout handling', 'Notification API restraint'],
          shortSummary: 'Query permission states silently via `navigator.permissions.query()`, request Camera/Location/Notifications ONLY after explicit user button clicks (with context UI!), and configure Geolocation timeouts cleanly.',
          whyImportant: 'Popping a Notification or Geolocation permission dialog immediately on page load gets auto-blocked permanently by Safari/Chrome and annoys 90% of users!',
          realWorldUse: 'Delivery address "Use current location" buttons and opt-in push alerts.',
          explanation: [
            '**Contextual Permission Rule**: NEVER trigger `Notification.requestPermission()` or `navigator.geolocation.getCurrentPosition()` on page mount! Wait until the user taps `"Enable Alerts"` or `"Detect City"`, explaining why first.',
            'Always pass `{ timeout: 8000, maximumAge: 60000 }` into Geolocation calls so slow indoor GPS locks don’t stall UI spinners forever.'
          ],
          howItWorks: '`navigator.permissions.query({ name: "geolocation" })` reveals `"granted"`, `"prompt"`, or `"denied"` silently without showing any popup.',
          syntax: 'navigator.geolocation.getCurrentPosition(ok, err, { timeout: 8000, maximumAge: 60000 });',
          keyRules: ['Request permissions strictly inside user-initiated button clicks.', 'Show clear recovery instructions when `state === "denied"` (browsers forbid re-prompting via JS once denied!).', 'Set explicit `timeout` options on Geolocation calls.'],
          commonMistakes: ['Calling `requestPermission()` automatically inside `useEffect(() => ..., [])` (auto-denied silently by modern Chrome/Firefox!).', 'Re-calling `requestPermission()` after `denied` expecting the browser prompt to pop up again (ignored permanently until user flips Browser Settings!).'],
          terminology: [{ term: 'Double-Permission Pattern', definition: 'Showing an informative custom in-UI rationale card before invoking the native OS browser permission dialog cleanly on confirmation.' }],
          code: 'function nextPromptStep(permState, userClicked) {\n  if (permState === "granted") return "RUN_NOW";\n  if (permState === "denied") return "SHOW_SETTINGS_HELP";\n  return userClicked ? "INVOKE_OS_PROMPT" : "SHOW_SOFT_CTA";\n}\nconsole.log(nextPromptStep("prompt", false), nextPromptStep("denied", true));',
          expectedOutput: 'SHOW_SOFT_CTA SHOW_SETTINGS_HELP',
          lineByLine: [
            { line: 'if (permState === "denied") return "SHOW_SETTINGS_HELP";', explanation: 'Honors blocked state gracefully without silently calling ignored prompts.' }
          ],
          exercise: {
            title: 'Permission Flow Decision Guard',
            question: 'Write `permissionFlow(state, hasUserGesture)` returning `"READY"` if `"granted"`, `"GUIDE_SETTINGS"` if `"denied"`, `"REQUEST_NATIVE"` if `"prompt" && hasUserGesture`, else `"WAIT_CLICK"`.',
            requirements: ['Check granted, denied, prompt+gesture, and wait cleanly'],
            starterCode: 'function permissionFlow(state, hasUserGesture) {\n  // Return READY, GUIDE_SETTINGS, REQUEST_NATIVE, or WAIT_CLICK\n  return "";\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "prompt|true";\nconst [s, g] = raw.split("|");\nconsole.log(permissionFlow(s, g === "true"));',
            hint: 'if (state === "granted") return "READY"; if (state === "denied") return "GUIDE_SETTINGS"; return hasUserGesture ? "REQUEST_NATIVE" : "WAIT_CLICK";',
            testCases: [
              { input: 'prompt|true', expectedOutput: 'REQUEST_NATIVE' },
              { input: 'prompt|false', expectedOutput: 'WAIT_CLICK' },
              { input: 'denied|true', expectedOutput: 'GUIDE_SETTINGS' }
            ],
            solutionCode: 'function permissionFlow(state, hasUserGesture) {\n  if (state === "granted") return "READY";\n  if (state === "denied") return "GUIDE_SETTINGS";\n  return hasUserGesture ? "REQUEST_NATIVE" : "WAIT_CLICK";\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "prompt|true";\nconst [s, g] = raw.split("|");\nconsole.log(permissionFlow(s, g === "true"));',
            solutionExplanation: 'Respects user-gesture constraints and denied-state UI guidance.'
          },
          mcqs: [
            { q: 'What happens in modern Safari/Chrome if your script calls `Notification.requestPermission()` immediately inside page-load `useEffect`?', opts: ['Shows nicely', 'Automatically blocked/suppressed by browser anti-spam policies—request strictly inside explicit user click!', 'Slows paint', 'Clears localStorage'], ans: 1, exp: 'User gesture + clear value explanation yields 3–5x higher opt-in.' },
            { q: 'Once a user clicks "Block" (`"denied"`), can JavaScript force the native browser Geolocation dialog to re-open on click?', opts: ['Yes 3 times', 'No—browsers permanently block programmatic re-prompting until the user changes site permissions in browser settings!', 'Only HTTPS', 'In incognito only'], ans: 1, exp: 'Detect `"denied"` via `permissions.query` and show manual address-bar instructions.' },
            { q: 'Why pass `{ maximumAge: 60000, timeout: 8000 }` into `navigator.geolocation.getCurrentPosition()`?', opts: ['Saves battery + avoids hung infinite spinners when GPS signal fails indoors!', 'Better CSS', 'Enables compass', 'Fewer decimal digits'], ans: 1, exp: 'Always include bounded `timeout` and handle error callback.' },
            { q: 'How do you inspect whether `"notifications"` or `"geolocation"` is already `"granted"` or `"denied"` WITHOUT showing any prompt?', opts: ['`Notification.check()`', '`await navigator.permissions.query({ name: "geolocation" })`', '`localStorage`', '`window.prompt`'], ans: 1, exp: 'Silent permission status check.' },
            { q: 'Why stop polling network endpoints when `document.visibilityState === "hidden"`?', opts: ['Syntax rule', 'Saves user mobile battery and eliminates useless server traffic from 50 backgrounded browser tabs!', 'Avoids CORS', 'Clears cookies'], ans: 1, exp: 'Pause polling on `hidden`, refresh cleanly when returning to `visible`.' }
          ]
        },
        {
          id: 'wapi-dnd-filepicker-canvas',
          title: 'Drag & Drop (`DataTransfer`), File Input Safety & Media Capture',
          chapterTitle: 'Chapter 3: Realtime & Background APIs',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          subtopics: ['e.preventDefault() inside dragover required to enable drop!', 'Checking MIME allowlists & byte limits client + server', 'Accessible keyboard fallback for drag-drop uploads (`<label><input type="file">`)', 'Re-picking identical file fix (e.target.value = "")'],
          shortSummary: 'Build reliable drag-and-drop file zones cleanly (`e.preventDefault()` on **both** `dragover` and `drop`!), reset `input.value = ""` so re-selecting a deleted file fires `change`, and pair every dropzone with an accessible `<input type="file">`.',
          whyImportant: 'Forgetting `e.preventDefault()` inside `dragover` causes browser drop events NEVER to fire (and opens dropped PDFs/images directly over your tab!!).',
          realWorldUse: 'Avatar uploaders, CSV importers, and attachment dropzones.',
          explanation: [
            '**Drag & Drop Rules**: browsers reject drops completely unless **`dragover`** calls `e.preventDefault()`, AND `drop` MUST ALSO call `e.preventDefault()` so the browser doesn’t navigate straight to the dropped file!',
            '**Re-Upload Same File Bug**: if a user picks `resume.pdf`, clicks Remove, and picks `resume.pdf` again, `<input type="file">` does NOT fire `change` unless you cleared `input.value = ""` right after reading `input.files`!'
          ],
          howItWorks: 'Validates both `file.size` and MIME/magic-header checks locally for fast feedback while enforcing real validation on backend.',
          syntax: 'zone.addEventListener("dragover", (e) => e.preventDefault());',
          keyRules: ['Call `e.preventDefault()` on BOTH `dragover` AND `drop` listeners cleanly.', 'Clear `input.value = ""` after reading `files` so re-picking the same filename triggers `change`.', 'Always keep a visible keyboard-accessible `<input type="file">` trigger—never rely strictly on drag-drop!'],
          commonMistakes: ['Handling `drop` without `dragover` `preventDefault()` (drop never triggers!).', 'Trusting `file.type` MIME extension alone on server (`evil.exe` renamed to `.png` fakes `file.type`!).'],
          terminology: [{ term: 'Re-Selection Change Trap', definition: 'DOM `<input type="file">` skipping `change` event when the user selects an identical file path unless `.value = ""` was reset.' }],
          code: 'function validateUpload(name, sizeBytes, maxBytes = 2_000_000) {\n  const ext = name.split(".").pop()?.toLowerCase() || "";\n  if (!["png", "jpg", "pdf"].includes(ext)) return "BAD_TYPE";\n  if (sizeBytes <= 0 || sizeBytes > maxBytes) return "BAD_SIZE";\n  return "OK:" + ext;\n}\nconsole.log(validateUpload("report.PDF", 50000), validateUpload("hack.exe", 500));',
          expectedOutput: 'OK:pdf BAD_TYPE',
          lineByLine: [
            { line: 'name.split(".").pop()?.toLowerCase()', explanation: 'Normalizes uppercase extensions cleanly before allowlist verification.' }
          ],
          exercise: {
            title: 'Safe Upload File Filter',
            question: 'Write `filterUpload(name, sizeMb)` returning `"ACCEPT"` if extension is `"png"` or `"webp"` (case-insensitive) AND `sizeMb > 0 && sizeMb <= 5`, else `"REJECT"`.',
            requirements: ['Validate extension allowlist cleanly with case normalization and max 5MB bound'],
            starterCode: 'function filterUpload(name, sizeMb) {\n  // Check extension png/webp and 0 < sizeMb <= 5\n  return "REJECT";\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "avatar.PNG|2";\nconst [n, s] = raw.split("|");\nconsole.log(filterUpload(n, Number(s)));',
            hint: 'const ext = name.split(".").pop()?.toLowerCase(); return (ext === "png" || ext === "webp") && sizeMb > 0 && sizeMb <= 5 ? "ACCEPT" : "REJECT";',
            testCases: [
              { input: 'avatar.PNG|2', expectedOutput: 'ACCEPT' },
              { input: 'big.webp|8', expectedOutput: 'REJECT' },
              { input: 'bad.svg|1', expectedOutput: 'REJECT' }
            ],
            solutionCode: 'function filterUpload(name, sizeMb) {\n  const ext = name.split(".").pop()?.toLowerCase();\n  return (ext === "png" || ext === "webp") && sizeMb > 0 && sizeMb <= 5 ? "ACCEPT" : "REJECT";\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "avatar.PNG|2";\nconst [n, s] = raw.split("|");\nconsole.log(filterUpload(n, Number(s)));',
            solutionExplanation: 'Rejects dangerous SVG scripts and oversized payloads before network upload.'
          },
          mcqs: [
            { q: 'Why does a `drop` listener NEVER fire when users drag a file onto a zone unless `dragover` ALSO handles one line?', opts: ['Missing cursor CSS', 'Browser default `dragover` rejects drops—you MUST call **`e.preventDefault()` inside `dragover`** (and `drop`)!', 'Wrong element', 'Needs Worker'], ans: 1, exp: 'Both `dragover` and `drop` require `e.preventDefault()`.' },
            { q: 'Why does re-uploading the exact same filename after clicking "Remove" silently ignore the `<input type="file">` selection unless fixed?', opts: ['Browser bug', 'DOM `.value` still equals that path string; reset **`e.target.value = ""`** after capturing `files` cleanly!', 'Blocked by CSP', 'Cached Blob'], ans: 1, exp: 'Reset `.value = ""` cleanly after every file read.' },
            { q: 'Why should user-uploaded `.svg` files NEVER be served inline on your app\'s primary origin?', opts: ['Large files', 'SVG files are XML documents capable of embedding executable `<script>` tags causing Stored XSS unless sanitized or served on an isolated sandboxed domain with `Content-Disposition: attachment`!', 'Not crisp', 'Slow decode'], ans: 1, exp: 'Always treat arbitrary uploaded SVGs as active code risks!' },
            { q: 'Why MUST drag-and-drop upload zones always include a focusable `<input type="file">` / button?', opts: ['Mobile lacks drag-and-drop!', 'Keyboard-only and mobile touch users cannot drag desktop files onto a dropzone cleanly!', 'Both A and B!', 'Styling'], ans: 2, exp: 'Required for mobile UX AND WCAG 2.1.1.' },
            { q: 'Why can’t a backend trust browser `file.type` (`"image/png"`) alone without inspecting uploaded magic bytes?', opts: ['Windows omits it', 'Uploaders or browsers infer `file.type` purely from filename extension, easily spoofed!', 'Size mismatch', 'Utf-8 issue'], ans: 1, exp: 'Always verify file signatures (magic headers) server-side.' }
          ]
        },
        {
          id: 'wapi-webcomponents-shadow',
          title: 'Web Components Foundations: Custom Elements, Shadow DOM & Slots',
          chapterTitle: 'Chapter 3: Realtime & Background APIs',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['customElements.define("x-badge", ...) hyphenated naming rule!', 'connectedCallback & disconnectedCallback lifecycles', 'Shadow DOM style encapsulation vs ::part / CSS variables', 'Slot composition (<slot>) cleanly in frameworks'],
          shortSummary: 'Build portable zero-framework **Web Components** (`HTMLElement`), obey the mandatory **`my-tag` hyphenated naming rule**, clean up inside `disconnectedCallback`, and expose theme hooks through Shadow DOM via CSS `--tokens` & `::part`.',
          whyImportant: 'Web Components ship across React 19, Vue, Svelte, and plain HTML widgets identically—ideal for embeddable widgets like Stripe Elements or analytics chat badges!',
          realWorldUse: 'Embeddable checkout widgets, reusable company UI primitives, and CMS micro-frontends.',
          explanation: [
            '**Custom Element Rules**: tag name MUST include a hyphen (`cp-card`, NOT `card`) so browsers never collide with future HTML5 tags (`<dialog>`, `<search>`!).',
            '**Shadow DOM Encapsulation**: `this.attachShadow({ mode: "open" })` isolates internal CSS from page stylesheets cleanly—CSS `--custom-properties` AND explicit `part="btn"` (`::part(btn)`) pierce Shadow boundaries cleanly without leaking global rules!'
          ],
          howItWorks: 'Constructor sets up inert Shadow root; DOM work and listeners attach cleanly in `connectedCallback()` and detach in `disconnectedCallback()`.',
          syntax: 'class MyBadge extends HTMLElement { connectedCallback() { ... } }\ncustomElements.define("my-badge", MyBadge);',
          keyRules: ['Custom element names MUST contain a lowercase hyphen (`cp-badge`).', 'Avoid reading attributes/children inside `constructor()` (use `connectedCallback()`!).', 'Always detach global listeners/timers in `disconnectedCallback()`.'],
          commonMistakes: ['Reading `this.innerHTML` or calling `this.setAttribute()` inside `constructor()` (throws `NotSupportedError` or misses parsed children!).', 'Registering single-word names like `customElements.define("badge", ...)` (`SyntaxError`!).'],
          terminology: [{ term: 'Shadow DOM', definition: 'Encapsulated scoped DOM & CSS tree attached cleanly inside a custom host element.' }],
          code: 'function isValidCustomTag(name) {\n  return /^[a-z][a-z0-9._-]*-[a-z0-9._-]*$/.test(name);\n}\nconsole.log(isValidCustomTag("cp-badge"), isValidCustomTag("badge"));',
          expectedOutput: 'true false',
          lineByLine: [
            { line: '/^[a-z][a-z0-9._-]*-[a-z0-9._-]*$/', explanation: 'Verifies mandatory lowercase hyphenated Web Component tag name rule.' }
          ],
          exercise: {
            title: 'Custom Element Tag Name Validator',
            question: 'Write `validateElementName(tag)` returning `"VALID"` only if lowercase starting with `[a-z]`, containing `-`, and NOT in reserved SVG/MathML names (`annotation-xml`, `font-face`), else `"INVALID"`.',
            requirements: ['Check lowercase hyphen rule and exclude forbidden built-in hyphenated names'],
            starterCode: 'const RESERVED = new Set(["annotation-xml", "color-profile", "font-face", "missing-glyph"]);\nfunction validateElementName(tag) {\n  // Check reserved set and /^[a-z][a-z0-9-]*-[a-z0-9-]*$/\n  return "INVALID";\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "cp-card";\nconsole.log(validateElementName(inp));',
            hint: 'if (RESERVED.has(tag)) return "INVALID"; return /^[a-z][a-z0-9-]*-[a-z0-9-]*$/.test(tag) ? "VALID" : "INVALID";',
            testCases: [
              { input: 'cp-card', expectedOutput: 'VALID' },
              { input: 'card', expectedOutput: 'INVALID' },
              { input: 'font-face', expectedOutput: 'INVALID' }
            ],
            solutionCode: 'const RESERVED = new Set(["annotation-xml", "color-profile", "font-face", "missing-glyph"]);\nfunction validateElementName(tag) {\n  if (RESERVED.has(tag)) return "INVALID";\n  return /^[a-z][a-z0-9-]*-[a-z0-9-]*$/.test(tag) ? "VALID" : "INVALID";\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "cp-card";\nconsole.log(validateElementName(inp));',
            solutionExplanation: 'Matches HTML Custom Elements naming specification cleanly.'
          },
          mcqs: [
            { q: 'Why MUST `customElements.define(tagName, Cls)` always contain a hyphen `-` (like `cp-card`)?', opts: ['Parser limit', 'Guarantees future official single-word HTML elements (`<dialog>`, `<search>`) can never collide with custom apps!', 'Enables Shadow DOM', 'Required by CSS'], ans: 1, exp: 'Spec reserves single-word tags strictly for native browser elements.' },
            { q: 'Why avoid reading attributes (`this.getAttribute(...)`) or mutating `innerHTML` inside a Web Component `constructor()`?', opts: ['No `this`', 'During `document.createElement("cp-card")`, attributes & children aren’t parsed/attached yet—do setup in **`connectedCallback()`**!', 'Only Safari fails', 'Clears shadow'], ans: 1, exp: 'Keep `constructor` purely for calling `super()` and `attachShadow()`.' },
            { q: 'What pierces Shadow DOM style encapsulation cleanly so parent themes customize a component?', opts: ['Descendant `.outer .inner`', 'Inherited **CSS Custom Properties (`--var`)** and explicit `::part(button)` exports!', 'Unscoped tag selectors', '`!important`'], ans: 1, exp: 'Keeps component internals safe from accidental outside overrides.' },
            { q: 'Which lifecycle hook cleans up `window` listeners or timers when `<cp-card>` leaves the DOM?', opts: ['`unmounted()`', '`disconnectedCallback()`', '`attributeChangedCallback()`', '`destroy()`'], ans: 1, exp: 'Symmetric pair to `connectedCallback()`.' },
            { q: 'Do custom elements support void self-closing tags like `<cp-badge />` in plain HTML5?', opts: ['Yes cleanly', 'NO! Plain HTML always treats non-void tags as needing explicit `</cp-badge>`, swallowing siblings if omitted!', 'Only inside `<template>`', 'Only mode=closed'], ans: 1, exp: 'Always write `<cp-badge></cp-badge>` in raw HTML.' }
          ]
        }
      ]
    },
    {
      id: 'wapi-m4-architecture-testing',
      title: 'Module 4: Cross-Origin Security, Testing & Web API Craft',
      description: 'CORS & postMessage origin verification, progressive polyfills & feature detection, mocking Web APIs in Vitest, structured clean JS patterns.',
      topics: [
        {
          id: 'wapi-postmessage-cors-security',
          title: 'Cross-Origin Messaging (`postMessage`), CORS Preflights & Origin Verification',
          chapterTitle: 'Chapter 4: Security & Craft',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['ALWAYS check e.origin === "https://trusted.com" in window "message"!', 'Never send sensitive tokens with targetOrigin "*"!', 'Simple CORS requests vs OPTIONS preflight triggers', 'credentials: "include" requires exact origin (never Access-Control-Allow-Origin: *)!'],
          shortSummary: 'Secure cross-window communication by checking strict **`e.origin`** on receipt and pinning **`targetOrigin`** on send (NEVER `"*"` for secrets!), and understand exact CORS `OPTIONS` preflights.',
          whyImportant: 'Receiving `"message"` events without checking `e.origin` allows ANY malicious popup/iframe on the web to inject fake auth messages into your app!',
          realWorldUse: 'OAuth popup callbacks, payment widget `<iframe>` messaging, and cross-origin REST API integration.',
          explanation: [
            '**Strict `postMessage` Contract**: (1) When *receiving*: `if (e.origin !== "https://auth.codepulse.dev") return;` (exact equality, NEVER `.includes("codepulse.dev")` — `https://codepulse.dev.evil.com` passes `.includes()`!!), (2) When *sending*: specify explicit `"https://app.codepulse.dev"` instead of wildcard `"*"`!',
            '**CORS Credential Rule**: `fetch(url, { credentials: "include" })` (sending cookies) REQUIRES the server to respond with an exact `Access-Control-Allow-Origin: https://app.example.com` AND `Access-Control-Allow-Credentials: true` (wildcard `*` is REJECTED by browsers!).'
          ],
          howItWorks: 'CORS enforces server opt-in before JS reads cross-origin response bodies (note: simple GET/POST without preflight still *reaches* servers unless blocked by `SameSite`/CSRF tokens!).',
          syntax: 'window.addEventListener("message", (e) => {\n  if (e.origin !== ALLOWED_ORIGIN) return;\n});',
          keyRules: ['Verify `e.origin === EXACT_ORIGIN` (never `.includes()` or `.endsWith()` without origin normalization!).', 'Never use `targetOrigin: "*"` when posting auth/PII via `postMessage`.', 'Remember `CORS` is enforced by the browser—never rely on CORS alone as server authentication!'],
          commonMistakes: ['Writing `if (e.origin.includes("myapp.com"))` (bypassed easily by `https://myapp.com.attacker.io`!!).', 'Combining `credentials: "include"` on client with `Access-Control-Allow-Origin: *` on backend (blocked immediately by browser CORS!).'],
          terminology: [{ term: 'Preflight Request (OPTIONS)', definition: 'Automatic CORS `OPTIONS` check sent before non-simple cross-origin requests (`Authorization` header, `application/json`, `PUT`/`DELETE`).' }],
          code: 'const TRUSTED = new Set(["https://app.codepulse.dev"]);\nfunction verifyOrigin(origin) {\n  return TRUSTED.has(origin) ? "ALLOW" : "DROP";\n}\nconsole.log(verifyOrigin("https://app.codepulse.dev"), verifyOrigin("https://app.codepulse.dev.evil.io"));',
          expectedOutput: 'ALLOW DROP',
          lineByLine: [
            { line: 'TRUSTED.has(origin)', explanation: 'Exact string set match blocks deceptive subdomain/suffix spoofing completely.' }
          ],
          exercise: {
            title: 'Exact Origin & Subdomain Guard',
            question: 'Write `acceptMessage(origin, msgType)` returning `"PROCESS"` ONLY when `origin === "https://checkout.acme.dev"` AND `["READY", "PAID"].includes(msgType)`, else `"REJECT"`.',
            requirements: ['Check strict origin equality and allowlisted payload message type'],
            starterCode: 'function acceptMessage(origin, msgType) {\n  // Check exact origin === "https://checkout.acme.dev" and type\n  return "REJECT";\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "https://checkout.acme.dev|PAID";\nconst [o, t] = raw.split("|");\nconsole.log(acceptMessage(o, t));',
            hint: 'if (origin !== "https://checkout.acme.dev") return "REJECT"; return (msgType === "READY" || msgType === "PAID") ? "PROCESS" : "REJECT";',
            testCases: [
              { input: 'https://checkout.acme.dev|PAID', expectedOutput: 'PROCESS' },
              { input: 'https://checkout.acme.dev.evil.io|PAID', expectedOutput: 'REJECT' }
            ],
            solutionCode: 'function acceptMessage(origin, msgType) {\n  if (origin !== "https://checkout.acme.dev") return "REJECT";\n  return msgType === "READY" || msgType === "PAID" ? "PROCESS" : "REJECT";\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "https://checkout.acme.dev|PAID";\nconst [o, t] = raw.split("|");\nconsole.log(acceptMessage(o, t));',
            solutionExplanation: 'Prevents malicious cross-origin window messages via exact string matching.'
          },
          mcqs: [
            { q: 'Why does `if (e.origin.startsWith("https://myapp.com"))` STILL contain a critical `postMessage` bypass?!', opts: ['Needs regex', 'An attacker origin `https://myapp.com.evil.io` STILL passes `startsWith("https://myapp.com")`—always check exact `e.origin === "https://myapp.com"`!', 'Slow check', 'Browser lowercases'], ans: 1, exp: 'Never use prefix/substring matches on origins!' },
            { q: 'What happens when client `fetch(url, { credentials: "include" })` talks to an API returning `Access-Control-Allow-Origin: *`?', opts: ['Sends cookies safely', 'Browser REJECTS the response—credentialed CORS MUST specify an exact explicit origin (plus `Access-Control-Allow-Credentials: true`)!', 'Strips headers', 'Only PUT fails'], ans: 1, exp: 'Wildcard `*` is forbidden with credentials.' },
            { q: 'Which header triggers an automatic `OPTIONS` CORS preflight when added to a cross-origin `GET`?', opts: ['`Accept: */*`', '`Authorization: Bearer ...` or custom `X-Request-Id` header', '`Accept-Language`', 'No headers'], ans: 1, exp: 'Non-safelisted headers trigger CORS preflight verification.' },
            { q: 'Why pass an explicit `targetOrigin` (`win.postMessage(token, "https://app.dev")`) instead of `"*"`?', opts: ['Faster', 'If popup/iframe navigated elsewhere before posting, `"*"` would leak `token` straight to the attacker page!', 'Required on Safari', 'Compresses JSON'], ans: 1, exp: 'Pin `targetOrigin` strictly when sending any sensitive message.' },
            { q: 'Does CORS stop `curl` or a malicious Python script from hitting your backend API directly?', opts: ['Yes blocks completely', 'No! CORS is strictly a browser same-origin restriction; backends must ALWAYS enforce authentication & rate limits!', 'Only on POST', 'Depends on TLS'], ans: 1, exp: 'Never mistake CORS headers for server security.' }
          ]
        },
        {
          id: 'wapi-feature-detect-polyfills',
          title: 'Progressive Feature Detection, Fallbacks & Clean Web API Testing',
          chapterTitle: 'Chapter 4: Security & Craft',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          subtopics: ['Feature checks ("IntersectionObserver" in window) over brittle User-Agent sniffing!', 'Testing Web APIs cleanly via Dependency Injection / Vitest spies', 'Graceful offline/degraded behavior', 'Avoid polluting global Object.prototype'],
          shortSummary: 'Test capabilities directly (`typeof navigator.share === "function"`) instead of fragile `navigator.userAgent` parsing, inject browser adapters for deterministic unit tests, and fail gracefully.',
          whyImportant: 'User-Agent strings are frozen/spoofed and break when Chromium/Safari hit version 100+—runtime feature detection works reliably forever!',
          realWorldUse: 'SSR-safe `typeof window !== "undefined"` guards, portable Next.js/Remix utilities, and fast offline tests.',
          explanation: [
            '**SSR + Progressive Guards**: in Next.js/SSR environments `window`, `document`, `navigator`, and `localStorage` do NOT exist cleanly at module import time—check capabilities inside event handlers/effects or check `typeof window !== "undefined"`.',
            '**Feature Detection**: check `if ("ResizeObserver" in globalThis)` rather than parsing Safari version regexes!'
          ],
          howItWorks: 'Dependency-injecting `fetchImpl`, `clock`, or `storageImpl` makes browser wrapper modules 100% testable in Node/Vitest.',
          syntax: 'const canShare = typeof navigator !== "undefined" && typeof navigator.share === "function";',
          keyRules: ['Never gate features via `navigator.userAgent` browser-name sniffing.', 'Guard global browser APIs (`window`/`localStorage`) cleanly before accessing inside SSR-shared modules.', 'Inject `fetch`/`now`/`storage` dependencies in helpers so tests run fast cleanly offline.'],
          commonMistakes: ['Accessing `window.localStorage` at top level of shared utility modules (crashes Node/Next.js SSR immediately!).', 'Blocking the entire app if a non-critical Web API (`Clipboard`, `Vibration`) is missing!'],
          terminology: [{ term: 'Feature Detection', definition: 'Checking runtime existence (`"share" in navigator`) of a capability rather than guessing from User-Agent strings.' }],
          code: 'function createEnvCapabilities(g = globalThis) {\n  return {\n    hasFetch: typeof g.fetch === "function",\n    hasCryptoUuid: typeof g.crypto?.randomUUID === "function",\n    hasUrl: typeof g.URL === "function"\n  };\n}\nconsole.log(JSON.stringify(createEnvCapabilities()));',
          expectedOutput: '{"hasFetch":true,"hasCryptoUuid":true,"hasUrl":true}',
          lineByLine: [
            { line: 'typeof g.crypto?.randomUUID === "function"', explanation: 'Checks runtime capability safely even if `crypto` is absent.' }
          ],
          exercise: {
            title: 'SSR-Safe Capability Probe',
            question: 'Write `detectApis(env)` taking a mock global object and returning `fetch:` + boolean + `,storage:` + boolean (`typeof env.localStorage?.getItem === "function"`).',
            requirements: ['Probe optional object methods safely without throwing on empty object {}'],
            starterCode: 'function detectApis(env) {\n  // Check fetch and localStorage.getItem safely\n  return "";\n}\nconst hasS = (typeof stdin === "string" && stdin.trim() === "with-storage");\nconst mockEnv = hasS ? { fetch: () => {}, localStorage: { getItem: () => null } } : {};\nconsole.log(detectApis(mockEnv));',
            hint: 'return "fetch:" + (typeof env?.fetch === "function") + ",storage:" + (typeof env?.localStorage?.getItem === "function");',
            testCases: [
              { input: 'empty', expectedOutput: 'fetch:false,storage:false' },
              { input: 'with-storage', expectedOutput: 'fetch:true,storage:true' }
            ],
            solutionCode: 'function detectApis(env) {\n  return "fetch:" + (typeof env?.fetch === "function") + ",storage:" + (typeof env?.localStorage?.getItem === "function");\n}\nconst hasS = (typeof stdin === "string" && stdin.trim() === "with-storage");\nconst mockEnv = hasS ? { fetch: () => {}, localStorage: { getItem: () => null } } : {};\nconsole.log(detectApis(mockEnv));',
            solutionExplanation: 'Safe capability detection survives SSR and restricted iframe environments cleanly.'
          },
          mcqs: [
            { q: 'Why does feature detection (`typeof navigator?.clipboard?.writeText === "function"`) beat User-Agent sniffing cleanly?', opts: ['Shorter regex', 'User-Agent strings get spoofed/frozen cleanly and don’t capture enterprise policies blocking Clipboard inside iframes!', 'Works only IE', 'Faster DOM'], ans: 1, exp: 'Directly probing the function proves actual availability.' },
            { q: 'Why do top-level calls like `const cached = localStorage.getItem("k")` crash Next.js / Remix apps?', opts: ['Too fast', 'Server-side rendering runs on Node where `localStorage`/`window` don’t exist—access inside client effects or guard `typeof window !== "undefined"`!', 'Invalid key', 'Strict mode error'], ans: 1, exp: 'Keep module top-level pure across SSR and browser.' },
            { q: 'Why accept optional `{ fetchFn = globalThis.fetch }` inside frontend API client factories?', opts: ['Overrides CORS', 'Lets unit tests inject fast deterministic stub responses cleanly without spinning real HTTP servers!', 'Required by TypeScript', 'Faster JSON'], ans: 1, exp: 'Clean dependency injection improves test isolation.' },
            { q: 'What happens if an internal widget extends `Array.prototype.myHelper = ...` globally?', opts: ['Good utility', 'Pollutes shared globals risking collisions across browser upgrades and breaking naive `for..in` loops!', 'Speeds loops', 'Ignored in strict'], ans: 1, exp: 'Never mutate built-in Web or JS prototypes.' },
            { q: 'Wait—when `window` DOES exist in `jsdom` tests, why might `IntersectionObserver` still throw `ReferenceError` in Vitest unless stubbed?', opts: ['No DOM', 'JSDOM omits browser layout engines (`IntersectionObserver` / `ResizeObserver`), requiring lightweight mocks in test setup!', 'Broken ESM', 'CORS error'], ans: 1, exp: 'Mock missing browser observers explicitly in test setup files cleanly.' }
          ]
        },
        {
          id: 'wapi-clean-patterns-debounce',
          title: 'Web API Craft: Debounce, Throttle, Single-Flight Fetches & Clean Leaks',
          chapterTitle: 'Chapter 4: Security & Craft',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Debouncing search inputs + AbortController stale race protection!', 'Preventing out-of-order fetch races (latest query wins)', 'Single-flight request deduplication (in-flight Map)', 'AbortSignal cleanup on unmount'],
          shortSummary: 'Prevent stale search-result race bugs (`req1` arrives AFTER `req2`!) cleanly using **`AbortController`** per keystroke, debounce input events cleanly, and deduplicate concurrent identical fetches in a single-flight `Map`.',
          whyImportant: 'Typing `"re"` then `"react"` sends 2 requests—if slow `"re"` finishes AFTER `"react"`, your dropdown overwrites `"react"` results with stale `"re"` items unless aborted or sequence-checked!!',
          realWorldUse: 'Typeahead search bars, rate-limited resize recalculations, and token-refresh single-flight locks.',
          explanation: [
            '**Stale Async Race Bug**: debouncing reduces request volume cleanly, YET slow network responses can STILL resolve out of order unless every new query calls `prevController.abort()` (or checks `reqId === latestReqId`)!',
            '**Single-Flight Token Refresh**: store the active refresh `Promise` in `let refreshPromise = null;` cleanly so 5 simultaneous `401` calls share ONE single `/auth/refresh` request!'
          ],
          howItWorks: 'Combining `setTimeout` debounce + `AbortController` guarantees both minimal requests and strict chronological consistency.',
          syntax: 'prevAc?.abort();\nprevAc = new AbortController();\nfetch(url, { signal: prevAc.signal });',
          keyRules: ['ALWAYS abort or discard out-of-order stale async responses (`AbortController` / request ID counter!).', 'Share concurrent `/auth/refresh` calls via one single-flight in-flight Promise cleared in `.finally()`.', 'Expose `.cancel()` on debounce utilities so unmounted components drop pending timers cleanly.'],
          commonMistakes: ['Thinking `debounce(300ms)` alone eliminates stale out-of-order network responses (slow responses >300ms still cross in flight!).', 'Launching 8 parallel `refreshToken()` calls when 8 API endpoints hit `401` simultaneously (triggers refresh-token reuse revocation!).'],
          terminology: [{ term: 'Single-Flight Deduplication', definition: 'Coalescing concurrent identical async requests into one shared in-flight `Promise` cleared upon completion.' }],
          code: 'function createSingleFlight(run) {\n  let runs = 0;\n  let activeResult = null;\n  return () => {\n    if (activeResult === null) {\n      runs++;\n      activeResult = run(runs);\n    }\n    return activeResult;\n  };\n}\nconst fetchTok = createSingleFlight((n) => "tok#" + n);\nconsole.log([fetchTok(), fetchTok()].join(","));',
          expectedOutput: 'tok#1,tok#1',
          lineByLine: [
            { line: 'if (!inFlight) inFlight = ... .finally(() => { inFlight = null; })', explanation: 'Shares one single execution across concurrent callers and resets safely in `.finally()`.' }
          ],
          exercise: {
            title: 'Sequence-Guarded Latest-Wins Async Filter',
            question: 'Write `resolveLatest(responses)` given an array of `{ seq, data }`: process sequentially tracking `latest = 0` and apply only if `item.seq >= maxIssued`? Simpler: write `shouldAccept(issuedSeq, latestSeq)` returning `"APPLY"` if `issuedSeq === latestSeq` else `"STALE_DROP"`, testing `2,3` -> `"STALE_DROP"`.',
            requirements: ['Discard out-of-order stale responses cleanly'],
            starterCode: 'function shouldAccept(issuedSeq, latestSeq) {\n  // Return APPLY if exact match else STALE_DROP\n  return "";\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "2,3";\nconst [a, b] = raw.split(",").map(Number);\nconsole.log(shouldAccept(a, b));',
            hint: 'return issuedSeq === latestSeq ? "APPLY" : "STALE_DROP";',
            testCases: [
              { input: '2,3', expectedOutput: 'STALE_DROP' },
              { input: '3,3', expectedOutput: 'APPLY' }
            ],
            solutionCode: 'function shouldAccept(issuedSeq, latestSeq) {\n  return issuedSeq === latestSeq ? "APPLY" : "STALE_DROP";\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "2,3";\nconst [a, b] = raw.split(",").map(Number);\nconsole.log(shouldAccept(a, b));',
            solutionExplanation: 'Prevents slower earlier API responses from overwriting newer UI queries.'
          },
          mcqs: [
            { q: 'If autocomplete debounces 300ms, why can slow response #1 ("jav") STILL overwrite faster response #2 ("javascript") in the UI?', opts: ['Debouncing fails locally', 'If network latency on #1 exceeds #2, both resolve out of order unless #1 was cancelled with **`AbortController`** or guarded by sequence ID!', 'Promises reverse', 'Browser caches wrong'], ans: 1, exp: 'Debounce controls send timing; `AbortController` guarantees response ordering!' },
            { q: 'What happens in `.finally(() => { inFlight = null; })` inside a single-flight token refresher when the refresh FAILS?', opts: ['Stays stuck forever', '`.finally()` clears `inFlight` cleanly even on rejection so future attempts can retry instead of caching a rejected Promise forever!', 'Swallows error', 'Logs twice'], ans: 1, exp: 'Always clear shared in-flight locks inside `.finally()`!' },
            { q: 'Difference between `debounce` and `throttle`?', opts: ['Identical', '`debounce` waits for quiet pause after last burst (search box); `throttle` emits steadily at max 1 call per N ms during continuous events (scroll/resize)!', 'Throttle is async', 'Debounce blocks'], ans: 1, exp: 'Choose debounce for input settles, throttle for steady progress.' },
            { q: 'Why include a `.cancel()` cleanup method on debounced timers inside UI components?', opts: ['Clears text', 'Prevents pending `setTimeout` from calling state updates or fetches after user already left the page!', 'Speeds JS', 'Avoids CORS'], ans: 1, exp: 'Cancel timers cleanly on unmount/navigation.' },
            { q: 'How do modern browsers make cancelling a `fetch` AND 3 window listeners together cleanly in 1 line?', opts: ['Manual flags', 'Share one `ac.signal` across `fetch(..., { signal })` and `addEventListener(..., { signal })` -> `ac.abort()` cancels ALL!', 'ClearInterval', 'Try/catch'], ans: 1, exp: 'Unified `AbortSignal` cleanup.' }
          ]
        },
        {
          id: 'wapi-beacon-visibility',
          title: 'Page Lifecycle (`visibilitychange`) & `navigator.sendBeacon`',
          chapterTitle: 'Chapter 4: Browser Architecture & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Why unload/beforeunload are broken', 'visibilitychange hidden hook', 'sendBeacon queue reliability', 'Testing payload flushing'],
          shortSummary: 'Flush analytics and session telemetry cleanly on `visibilitychange === "hidden"` instead of brittle `unload` handlers, simulating reliable beacon dispatch.',
          whyImportant: 'Mobile browsers routinely kill tabs without firing `unload`, and blocking XHR is banned on page exit—`sendBeacon` queues async background POSTs reliably.',
          realWorldUse: 'Web vitals beacons, lesson progress check-ins, and graceful session telemetry.',
          explanation: [
            '`unload` disables browser back-forward cache (`bfcache`) and frequently drops async `fetch()` calls when tabs close.',
            'Subscribing to `visibilitychange` when `document.visibilityState === "hidden"` + calling `navigator.sendBeacon(url, payload)` preserves bfcache while flushing telemetry reliably.'
          ],
          howItWorks: 'The browser copies small beacon payloads (`<= 64KB`) into its network process queue and dispatches them asynchronously even after the tab closes.',
          syntax: `// if (docState === 'hidden') navigator.sendBeacon('/metrics', JSON.stringify(payload));`,
          keyRules: ['Avoid `unload` listeners completely—use `visibilitychange` + `pagehide` cleanly.', 'Check `sendBeacon` boolean return for queue-quota exhaustion handling.'],
          commonMistakes: ['Calling synchronous XHR during tab close (blocked by modern browsers).', 'Assuming `unload` fires reliably on mobile iOS/Android backgrounded tabs.'],
          terminology: [
            { term: 'bfcache', definition: 'Back/Forward Cache keeping full page snapshot in RAM for instant navigation.' },
            { term: 'sendBeacon', definition: 'Browser API queuing small asynchronous POST analytics payloads across page exits.' }
          ],
          code: `function flushTelemetry(docState, payload, maxBytes = 65536) {\n  if (docState !== 'hidden') return { sent: false, reason: 'still-visible' };\n  const json = JSON.stringify(payload);\n  if (json.length > maxBytes) return { sent: false, reason: 'quota-exceeded' };\n  return { sent: true, bytes: json.length };\n}\nconsole.log('vis:', JSON.stringify(flushTelemetry('visible', { step: 2 })));\nconsole.log('hid:', JSON.stringify(flushTelemetry('hidden', { step: 2, ms: 420 })));`,
          expectedOutput: `vis: {"sent":false,"reason":"still-visible"}\nhid: {"sent":true,"bytes":19}`,
          lineByLine: [
            { line: "if (docState !== 'hidden')", explanation: 'Only flushes analytics cleanly when user switches tabs or backgrounds page.' },
            { line: 'if (json.length > maxBytes)', explanation: 'Enforces the 64KB beacon payload limit explicitly.' }
          ],
          exercise: {
            title: 'Safe Telemetry Beacon Dispatcher',
            question: 'Write `dispatchBeacon(state, eventName)` reading `stdin` (`hidden,view` or `visible,view`), returning `"queued"` only when `state === "hidden"` else `"skipped"`.',
            requirements: ['Check `state === "hidden"` cleanly', 'Handle both states accurately'],
            starterCode: `function dispatchBeacon(state, eventName) {\n  // TODO\n}\nconst [s, ev] = (stdin || 'hidden,view').trim().split(',');\nconsole.log(dispatchBeacon(s, ev));`,
            hint: "Return `state === 'hidden' ? 'queued:' + eventName : 'skipped:' + eventName`.",
            testCases: [
              { input: 'hidden,scroll', expectedOutput: 'queued:scroll' },
              { input: 'visible,scroll', expectedOutput: 'skipped:scroll' }
            ],
            solutionCode: `function dispatchBeacon(state, eventName) {\n  return state === 'hidden' ? 'queued:' + eventName : 'skipped:' + eventName;\n}\nconst [s, ev] = (stdin || 'hidden,view').trim().split(',');\nconsole.log(dispatchBeacon(s, ev));`,
            solutionExplanation: 'Models visibility-triggered analytics dispatch cleanly without leaking `unload` handlers.'
          },
          mcqs: [
            { q: 'Why do Google Core Web Vitals guidelines warn strongly against adding `unload` listeners?', opts: ['Uses too much RAM', '`unload` disqualifies pages from instant Back/Forward Cache (`bfcache`) AND fails to fire reliably on mobile tabs!', 'Blocks cookies', 'Disables CSS'], ans: 1, exp: 'Use `visibilitychange` + `pagehide` cleanly.' },
            { q: 'Why does standard `fetch()` inside a closing tab often fail without `{ keepalive: true }` or `sendBeacon`?', opts: ['CORS error', 'Browser tears down the document execution context cleanly before the TCP/HTTP request completes!', 'JSON parse fail', 'Invalid header'], ans: 1, exp: 'Beacon/keepalive hands delivery off to the browser network process.' },
            { q: 'Approximate total pending payload quota shared across `sendBeacon()` / `keepalive` calls per origin?', opts: ['10 MB', '~64 KB (`65536` bytes)!', '512 bytes', 'Unlimited'], ans: 1, exp: 'Keep telemetry beacons small and batched cleanly under 64KB.' },
            { q: 'What does `navigator.sendBeacon(...)` return to callers?', opts: ['HTTP status 200 JSON', 'Synchronous boolean `true` if queued cleanly by browser, or `false` if queue size limit was exceeded!', 'A Promise', 'Response object'], ans: 1, exp: 'Fire-and-forget returns enqueue boolean synchronously.' },
            { q: 'Which event fires reliably across mobile Safari and Chrome when switching apps without killing the tab?', opts: ['`beforeunload`', '`visibilitychange` (`document.visibilityState === "hidden"`)', '`hashchange`', '`DOMContentLoaded`'], ans: 1, exp: '`visibilitychange` is the canonical mobile-safe signal.' }
          ]
        },
        {
          id: 'wapi-indexeddb-async',
          title: 'IndexedDB Offline Store Patterns & Version Upgrades',
          chapterTitle: 'Chapter 4: Browser Architecture & Testing',
          difficulty: 'Advanced',
          estimatedMinutes: 22,
          subtopics: ['IndexedDB vs localStorage', 'onupgradeneeded schema versioning', 'Readwrite objectStore transactions', 'Structured clone keys & indexes'],
          shortSummary: 'Store structured objects, blobs, and offline sync queues asynchronously using IndexedDB schema versions, object stores, and indexed queries.',
          whyImportant: '`localStorage` is synchronous, string-only, and capped ~5MB—IndexedDB stores large structured datasets off the main UI thread smoothly.',
          realWorldUse: 'Offline note sync queues, local media caches, and client-side search indexes.',
          explanation: [
            'IndexedDB models asynchronous versioned object stores cleanly: incrementing DB version triggers `onupgradeneeded` once to create stores and secondary indexes.',
            'Every read/write runs inside an explicit `transaction(["notes"], "readwrite")` ensuring atomic commit or rollback across keys.'
          ],
          howItWorks: 'Keys/values serialize natively with the Structured Clone algorithm (preserving Dates, Maps, Blobs, and TypedArrays cleanly without manual `JSON.stringify`).',
          syntax: `// db.transaction(['notes'], 'readwrite').objectStore('notes').put(record);`,
          keyRules: ['Wrap structural `createObjectStore` calls strictly inside `onupgradeneeded`.', 'Index searchable attributes cleanly rather than scanning entire stores.'],
          commonMistakes: ['Attempting `createObjectStore` outside `onupgradeneeded` throws `InvalidStateError`.', 'Awaiting external async `fetch()` inside an active IDB transaction auto-closes the transaction cleanly before resolution!'],
          terminology: [
            { term: 'Object Store', definition: 'IndexedDB equivalent of a NoSQL/SQL table storing structured records by primary `keyPath`.' },
            { term: 'onupgradeneeded', definition: 'Lifecycle event fired solely when `open(name, version)` specifies a newer schema version.' }
          ],
          code: `class MiniIDB {\n  constructor(version) { this.version = version; this.stores = new Map(); }\n  upgrade(storeName, items = []) {\n    if (!this.stores.has(storeName)) this.stores.set(storeName, new Map());\n    const s = this.stores.get(storeName);\n    for (const item of items) s.set(item.id, structuredClone(item));\n  }\n  get(storeName, id) { return this.stores.get(storeName)?.get(id) ?? null; }\n}\nconst db = new MiniIDB(1);\ndb.upgrade('notes', [{ id: 'n1', title: 'Offline Draft', ts: 100 }]);\nconsole.log('note:', JSON.stringify(db.get('notes', 'n1')));`,
          expectedOutput: `note: {"id":"n1","title":"Offline Draft","ts":100}`,
          lineByLine: [
            { line: 'structuredClone(item)', explanation: 'Mirrors IndexedDB Structured Clone serialization preserving nested values safely.' },
            { line: 'db.get(\'notes\', \'n1\')', explanation: 'Fetches stored structured record cleanly by key.' }
          ],
          exercise: {
            title: 'Versioned Object Store Put/Get',
            question: 'Write `upsertRecord(id, title)` updating an in-memory IndexedDB-like store cleanly from `stdin` (`k1:Draft`), returning sorted keys JSON.',
            requirements: ['Store cloned record by `id`', 'Print key-value JSON deterministically'],
            starterCode: `const store = new Map();\nfunction upsertRecord(id, title) {\n  // TODO\n}\nconst [id, title] = (stdin || 'k1:Notes').trim().split(':');\nupsertRecord(id, title);\nconsole.log(JSON.stringify(store.get(id)));`,
            hint: 'Call `store.set(id, { id, title });`.',
            testCases: [{ input: 'p9:Synced', expectedOutput: '{"id":"p9","title":"Synced"}' }],
            solutionCode: `const store = new Map();\nfunction upsertRecord(id, title) {\n  store.set(id, { id, title });\n}\nconst [id, title] = (stdin || 'k1:Notes').trim().split(':');\nupsertRecord(id, title);\nconsole.log(JSON.stringify(store.get(id)));`,
            solutionExplanation: 'Models keyPath objectStore insertion cleanly for offline key-value storage.'
          },
          mcqs: [
            { q: 'Why does awaiting `await fetch("/api")` in the middle of an active IndexedDB transaction throw `TransactionInactiveError`?', opts: ['Fetch disabled', 'IDB transactions auto-commit when the event-loop microtask queue empties without new IDB requests—never perform network awaits inside open transactions!', 'Needs Blob', 'Wrong version'], ans: 1, exp: 'Fetch first cleanly, then open an IDB transaction to persist results!' },
            { q: 'Advantage of IndexedDB over `localStorage` for storing 25 MB of offline cached articles?', opts: ['Sync access', 'IndexedDB is async (never blocks main UI clicks) and supports gigabyte-scale structured objects, indexes, and Blobs!', 'Works in SQL only', 'Clearable'], ans: 1, exp: '`localStorage` blocks the main thread synchronously and caps at ~5MB strings.' },
            { q: 'Where MUST `db.createObjectStore(...)` and `store.createIndex(...)` calls occur in IndexedDB?', opts: ['Inside click handlers', 'Strictly inside the `onupgradeneeded` version-change transaction!', 'Inside `onsuccess`', 'After `db.close()`'], ans: 1, exp: 'Schema mutations only run cleanly during version upgrades.' },
            { q: 'Why can you save `Date`, `Uint8Array`, and `Blob` values directly into IndexedDB without `JSON.stringify`?', opts: ['Compresses strings', 'IndexedDB uses the browser Structured Clone algorithm natively!', 'Converts to XML', 'Uses `localStorage`'], ans: 1, exp: 'Preserves binary typed arrays and Dates automatically.' },
            { q: 'Why do developers wrap IndexedDB in clean small libraries (`idb` or Dexie) in production?', opts: ['IDB removed `Promise`', 'Raw IndexedDB uses legacy `IDBRequest` `.onsuccess/.onerror` event callbacks—tiny wrappers promisify transactions cleanly!', 'Bypasses quota', 'Adds CSS'], ans: 1, exp: 'Provides clean `await store.put(...)` ergonomics over native IDB.' }
          ]
        },
        {
          id: 'wapi-workers-channels',
          title: 'Web Workers, `MessageChannel` & Off-Main-Thread Compute',
          chapterTitle: 'Chapter 4: Browser Architecture & Testing',
          difficulty: 'Advanced',
          estimatedMinutes: 22,
          subtopics: ['Off-thread worker isolation', 'Structured Clone vs Transferable buffers', 'BroadcastChannel cross-tab sync', 'Clean worker termination'],
          shortSummary: 'Offload heavy parsing and computations cleanly off the UI thread with Web Workers, Transferable ownership moves, and cross-tab messaging.',
          whyImportant: 'Heavy JSON parsing or sorting >50ms on the main thread drops animation frames (`INP`/`FPS`); Workers isolate compute cleanly.',
          realWorldUse: 'Code syntax highlighters, CSV/JSON exporters, local search indexes, and image compression.',
          explanation: [
            'Web Workers have NO `document`/`window` DOM access—they communicate strictly by passing messages (`postMessage`) with Structured Clone or zero-copy `Transferable` ArrayBuffers.',
            'Calling `postMessage(buf, [buf])` transfers memory ownership instantaneously in $O(1)$ time—afterward `buf.byteLength` in the sender becomes `0`.'
          ],
          howItWorks: 'Separate OS worker threads process message queues cleanly while main-thread frames continue painting smoothly at 60-120Hz.',
          syntax: `// worker.postMessage({ type: 'SORT', buffer }, [buffer]);`,
          keyRules: ['Move large `ArrayBuffer` payloads via Transferable list `[buf]` instead of cloning copies.', 'Call `worker.terminate()` cleanly on component unmount.'],
          commonMistakes: ['Accessing `document.querySelector` inside a Worker throws `ReferenceError`.', 'Sending 100MB typed arrays without `[buffer]` Transferable freezes main thread during cloning!'],
          terminology: [
            { term: 'Transferable Object', definition: 'Objects (`ArrayBuffer`, `MessagePort`) whose ownership moves zero-copy between threads.' },
            { term: 'BroadcastChannel', definition: 'Native pub/sub channel synchronizing logout/theme state across open same-origin browser tabs.' }
          ],
          code: `function simulateWorkerSum(numbers) {\n  const req = { type: 'SUM', payload: structuredClone(numbers) };\n  const total = req.payload.reduce((a, b) => a + b, 0);\n  return { type: 'RESULT', total };\n}\nconsole.log('msg:', JSON.stringify(simulateWorkerSum([10, 25, 15])));\nconst buf = new ArrayBuffer(16);\nconsole.log('pre-transfer:', buf.byteLength);`,
          expectedOutput: `msg: {"type":"RESULT","total":50}\npre-transfer: 16`,
          lineByLine: [
            { line: 'structuredClone(numbers)', explanation: 'Models message-boundary serialization across threads.' },
            { line: 'new ArrayBuffer(16)', explanation: 'Creates raw binary buffer transferable across Worker ports cleanly.' }
          ],
          exercise: {
            title: 'Worker Request/Response Protocol Router',
            question: 'Write `handleWorkerMessage({ op, nums })` returning `{ ok: true, result }` supporting `"sum"` and `"max"`, reading CSV from `stdin` (`sum:4,9,2`).',
            requirements: ['Clone/process message purely without mutating sender', 'Handle `"sum"` and `"max"` cleanly'],
            starterCode: `function handleWorkerMessage({ op, nums }) {\n  // TODO\n}\nconst [op, raw] = (stdin || 'sum:2,5,3').trim().split(':');\nconst nums = raw.split(',').map(Number);\nconsole.log(JSON.stringify(handleWorkerMessage({ op, nums })));`,
            hint: "Compute `nums.reduce((a, b) => a + b, 0)` or `Math.max(...nums)` cleanly.",
            testCases: [
              { input: 'sum:4,9,2', expectedOutput: '{"ok":true,"result":15}' },
              { input: 'max:4,9,2', expectedOutput: '{"ok":true,"result":9}' }
            ],
            solutionCode: `function handleWorkerMessage({ op, nums }) {\n  const result = op === 'max' ? Math.max(...nums) : nums.reduce((a, b) => a + b, 0);\n  return { ok: true, result };\n}\nconst [op, raw] = (stdin || 'sum:2,5,3').trim().split(':');\nconst nums = raw.split(',').map(Number);\nconsole.log(JSON.stringify(handleWorkerMessage({ op, nums })));`,
            solutionExplanation: 'Models typed Worker message dispatch and deterministic return envelope.'
          },
          mcqs: [
            { q: 'Why does attempting `document.getElementById("app")` inside a Web Worker throw `ReferenceError`?', opts: ['Needs CORS', 'Web Workers execute in an isolated off-main-thread global scope with zero direct access to `window` or the DOM!', 'Missing module', 'Blocked by CSP'], ans: 1, exp: 'Workers return data via `postMessage` for the main thread to render.' },
            { q: 'What happens to `senderBuffer.byteLength` immediately AFTER `worker.postMessage(senderBuffer, [senderBuffer])`?', opts: ['Doubles cleanly', 'Becomes `0` (neutered) because zero-copy ownership transferred completely to the Worker thread!', 'Throws error', 'Stays 1024'], ans: 1, exp: 'Ownership transfer avoids duplicating megabytes in RAM.' },
            { q: 'Which lightweight browser API syncs dark-mode toggles or logout clicks across 4 open tabs on the same origin cleanly?', opts: ['WebGL', '`new BroadcastChannel("auth")`', '`IntersectionObserver`', '`Clipboard`'], ans: 1, exp: 'All same-origin tabs subscribed to `"auth"` receive posted messages instantly.' },
            { q: 'How do you stop a hung Web Worker immediately from the main thread?', opts: ['`worker.stop()`', '`worker.terminate()`', '`delete worker`', '`clearTimeout(worker)`'], ans: 1, exp: 'Immediately aborts worker thread execution.' },
            { q: 'When should you AVOID moving tiny 5ms operations into a Web Worker?', opts: ['Always use workers', 'Message serialization (`postMessage`) + thread wakeups add ~0.2-1ms overhead; move heavy CPU work (>16-50ms) off-thread!', 'Workers cannot sort', 'Workers block CSS'], ans: 1, exp: 'Batch or offload genuinely heavy compute cleanly.' }
          ]
        },
        {
          id: 'wapi-mutation-observer',
          title: '`MutationObserver` & Reactive DOM Change Streams',
          chapterTitle: 'Chapter 4: Browser Architecture & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Batching DOM mutation records', 'childList / attributes / subtree', 'Disconnecting observers cleanly', 'Avoiding infinite mutation loops'],
          shortSummary: 'React efficiently to dynamic third-party DOM insertions or attribute flips using batched `MutationObserver` callbacks without polling.',
          whyImportant: 'Deprecated `DOMNodeInserted` listeners crushed browser frame budgets synchronously; `MutationObserver` batches edits cleanly in microtasks.',
          realWorldUse: 'Third-party embed resizing, theme attribute listeners, and UI test harnesses.',
          explanation: [
            'Never mutate observed attributes unconditionally inside a `MutationObserver` callback—that triggers an infinite microtask loop!',
            'Specify narrow `attributeFilter: ["data-theme"]` options instead of observing every DOM attribute change cleanly.'
          ],
          howItWorks: 'The browser aggregates all synchronous DOM mutations across a frame turn into one `MutationRecord[]` array delivered asynchronously via microtask.',
          syntax: `// observer.observe(el, { attributes: true, attributeFilter: ['data-theme'] });`,
          keyRules: ['Use `attributeFilter` cleanly to avoid noisy callback floods.', 'Call `observer.disconnect()` cleanly on cleanup.'],
          commonMistakes: ['Setting `subtree: true, attributes: true` on `document.body` without filtering burns CPU.', 'Writing back to the observed attribute inside the callback without checking if value actually changed!'],
          terminology: [
            { term: 'MutationRecord', definition: 'Batched summary describing type (`attributes` | `childList`), `attributeName`, and `oldValue`.' },
            { term: 'attributeFilter', definition: 'Whitelist restricting `MutationObserver` notifications strictly to named attributes.' }
          ],
          code: `function runBatchedMutationCheck(changes, filterAttr) {\n  const relevant = changes.filter((c) => c.type === 'attributes' && c.attr === filterAttr);\n  return relevant.map((c) => c.attr + '=' + c.next);\n}\nconst batch = [\n  { type: 'attributes', attr: 'class', next: 'active' },\n  { type: 'attributes', attr: 'data-theme', next: 'dark' }\n];\nconsole.log('filtered:', JSON.stringify(runBatchedMutationCheck(batch, 'data-theme')));`,
          expectedOutput: `filtered: ["data-theme=dark"]`,
          lineByLine: [
            { line: "c.attr === filterAttr", explanation: 'Simulates `attributeFilter` isolating theme changes cleanly.' },
            { line: "relevant.map(...)", explanation: 'Processes batched mutation records in one clean pass.' }
          ],
          exercise: {
            title: 'Guarded Theme Attribute Observer',
            question: 'Write `syncTheme(current, next)` returning `"noop"` if `current === next` (preventing infinite observer loops), else `"apply:" + next`.',
            requirements: ['Guard against same-value re-writes', 'Parse `current:next` from `stdin`'],
            starterCode: `function syncTheme(current, next) {\n  // TODO\n}\nconst [cur, nxt] = (stdin || 'dark:dark').trim().split(':');\nconsole.log(syncTheme(cur, nxt));`,
            hint: "If `current === next` return `'noop'`, else return `'apply:' + next`.",
            testCases: [
              { input: 'dark:dark', expectedOutput: 'noop' },
              { input: 'light:dark', expectedOutput: 'apply:dark' }
            ],
            solutionCode: `function syncTheme(current, next) {\n  if (current === next) return 'noop';\n  return 'apply:' + next;\n}\nconst [cur, nxt] = (stdin || 'dark:dark').trim().split(':');\nconsole.log(syncTheme(cur, nxt));`,
            solutionExplanation: 'Prevents recursive DOM attribute writes inside `MutationObserver` loops.'
          },
          mcqs: [
            { q: 'Why did modern Web standards replace `DOMNodeInserted` with `MutationObserver`?', opts: ['No reason', 'Legacy mutation events fired synchronously on every single node change (killing performance), whereas `MutationObserver` batches changes asynchronously!', 'Only works for SVG', 'Faster CSS'], ans: 1, exp: 'Microtask batching keeps complex DOM updates fast.' },
            { q: 'How do you prevent an infinite loop when a `MutationObserver` callback updates a DOM attribute on the observed target?', opts: ['Add `setTimeout`', 'Use `attributeFilter` AND check `if (el.getAttribute(attr) !== next)` before writing, or `.disconnect()` around edits!', 'Skip `childList`', 'Use `var`'], ans: 1, exp: 'Always guard writes on observed DOM nodes.' },
            { q: 'Which option restricts attribute mutation notifications strictly to `aria-expanded`?', opts: ['`watch: ["aria-expanded"]`', '`attributeFilter: ["aria-expanded"]`', '`only: "aria-expanded"`', '`subtree: false`'], ans: 1, exp: 'Reduces noisy callback noise cleanly.' },
            { q: 'What cleanup method stops all queued observations on unmount?', opts: ['`observer.stop()`', '`observer.disconnect()`', '`observer.clear()`', '`observer.close()`'], ans: 1, exp: 'Standard cleanup on `MutationObserver`, `ResizeObserver`, and `IntersectionObserver` alike!' },
            { q: 'When should you prefer `ResizeObserver` instead of `MutationObserver` to track responsive box dimensions?', opts: ['Never', '`MutationObserver` only sees DOM/attribute edits—ONLY `ResizeObserver` detects layout/CSS/font-driven dimension changes cleanly!', 'They are identical', 'Use `window.scroll`'], ans: 1, exp: 'Viewport/CSS media query changes do not emit DOM mutations!' }
          ]
        }
      ]
    },
    {
      id: 'wapi-m5-projects-interview',
      title: 'Module 5: Projects & Web APIs Interview Prep',
      description: 'Senior Browser Platform Interview Prep plus Beginner, Intermediate, and Capstone Web API projects.',
      topics: [
        {
          id: 'wapi-interview-prep',
          title: 'Top Web APIs Interview Questions (Event Loop, fetch vs HTTP errors, CORS, Observers)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['Microtask vs rAF vs setTimeout execution order', 'fetch() 404/500 trap & ReadableStream clone()', 'e.origin === exact check & CORS credentials rule', 'IntersectionObserver vs scroll & localStorage cross-tab quirk'],
          shortSummary: 'Review core Browser Runtime engineering topics cleanly: Event Loop task phases, `fetch()` error contracts, `AbortController` race cancellation, Observers, `structuredClone`, and CORS security.',
          whyImportant: 'Frontend engineering rounds test native Web Platform fundamentals directly—without leaning on giant frameworks.',
          realWorldUse: 'Senior frontend technical interviews, SDK design rounds, and browser debugging.',
          explanation: [
            'Top platform facts tested regularly: `fetch` resolves `404`/`500` (`!res.ok`), `"storage"` event skips the writing tab, `pushState` skips `"popstate"`, `URLSearchParams` encodes safely, and `postMessage` requires exact `e.origin` checks!'
          ],
          howItWorks: 'Understanding browser specs cleanly prevents framework misuse and subtle security flaws.',
          syntax: '// Fetch -> Check res.ok -> Parse once -> Cancel with AbortSignal -> Store safely',
          keyRules: ['Check `res.ok` on every `fetch`.', 'Always `abort()` stale async search requests and `disconnect()` observers.', 'Validate URLs (`https:`/`http:`) and `postMessage` origins (`===`) strictly.'],
          commonMistakes: ['Expecting `try/catch` around `fetch` to catch HTTP 500 without `if (!res.ok) throw ...`.', 'Using `JSON.parse(JSON.stringify)` instead of `structuredClone()` when `Map`/`Set`/`Date` exist.'],
          terminology: [{ term: 'Same-Origin Policy', definition: 'Security boundary isolating scripts/cookies between distinct `(scheme, host, port)` triples.' }],
          code: 'const orig = new URL("https://api.dev:443/v1");\nconst other = new URL("https://api.dev/v2");\nconsole.log(orig.origin === other.origin, orig.pathname);',
          expectedOutput: 'true /v1',
          lineByLine: [
            { line: 'orig.origin === other.origin', explanation: 'Default HTTPS port `:443` normalizes cleanly so both origins match identically (`https://api.dev`)!' }
          ],
          exercise: {
            title: 'Same-Origin Normalized Comparator',
            question: 'Write `isSameOrigin(urlA, urlB)` parsing both with `new URL()` (catching invalid -> `false`) and returning `"SAME"` if `.origin` matches else `"CROSS"`. Test `"https://site.dev:443/a|https://site.dev/b"` -> `"SAME"`.',
            requirements: ['Compare parsed URL().origin safely handling invalid URLs'],
            starterCode: 'function isSameOrigin(urlA, urlB) {\n  // Compare new URL(urlA).origin === new URL(urlB).origin cleanly\n  return "CROSS";\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "https://site.dev:443/a|https://site.dev/b";\nconst [a, b] = raw.split("|");\nconsole.log(isSameOrigin(a, b));',
            hint: 'try { return new URL(urlA).origin === new URL(urlB).origin ? "SAME" : "CROSS"; } catch { return "CROSS"; }',
            testCases: [
              { input: 'https://site.dev:443/a|https://site.dev/b', expectedOutput: 'SAME' },
              { input: 'http://site.dev/a|https://site.dev/a', expectedOutput: 'CROSS' }
            ],
            solutionCode: 'function isSameOrigin(urlA, urlB) {\n  try {\n    return new URL(urlA).origin === new URL(urlB).origin ? "SAME" : "CROSS";\n  } catch {\n    return "CROSS";\n  }\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "https://site.dev:443/a|https://site.dev/b";\nconst [a, b] = raw.split("|");\nconsole.log(isSameOrigin(a, b));',
            solutionExplanation: 'URL normalization handles default ports (`:443`/`:80`) and scheme distinctions accurately.'
          },
          mcqs: [
            { q: 'Are `https://site.com/a` and `http://site.com/a` considered Same-Origin?', opts: ['Yes, same host', 'NO—origins match ONLY when `(scheme, host, port)` all match (`https` != `http`)!', 'Only with CORS', 'Yes on localhost'], ans: 1, exp: 'Scheme downgrade (`http` vs `https`) is cross-origin.' },
            { q: 'Wait: why did `new URL("https://site.com:443/a").origin === new URL("https://site.com/b").origin` return `true`?', opts: ['Stripped string blindly', 'Port `443` is default HTTPS port, normalized automatically in `.origin`!', 'HTTP ignores ports', 'Throws warning'], ans: 1, exp: 'Default ports (`80` HTTP, `443` HTTPS) omit cleanly from canonical `.origin`.' },
            { q: 'What order logs in: `console.log(1); setTimeout(() => console.log(2), 0); Promise.resolve().then(() => console.log(3)); console.log(4);`?', opts: ['1, 2, 3, 4', '`1, 4, 3, 2` (sync -> microtask -> macrotask)', '1, 3, 4, 2', '1, 4, 2, 3'], ans: 1, exp: 'Microtasks (`3`) flush immediately after sync stack (`1`, `4`) ahead of `setTimeout` (`2`).' },
            { q: 'Why does `navigator.sendBeacon` succeed more reliably than bare `fetch()` inside `visibilitychange` when closing tabs?', opts: ['No payload limit', 'Browsers keep `sendBeacon` transfers alive in background networking even after the tab unloads!', 'Uses WebSocket', 'Synchronous block'], ans: 1, exp: 'Ideal for exit/vitals telemetry.' },
            { q: 'Why put `{ passive: true }` on `touchmove`/`wheel` listeners?', opts: ['Ignores clicks', 'Tells compositor scrolling can start instantly without blocking for JS `preventDefault()`', 'Enables bubbling', 'Freezes scroll'], ans: 1, exp: 'Eliminates touch scroll stutter.' }
          ]
        },
        {
          id: 'wapi-project-beginner',
          title: 'Project 1 (Beginner): Safe Search Query Builder & URL Sanitizing Utility',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['URL + URLSearchParams composition', 'Sorting canonical query keys for cache hits', 'Blocking non-HTTP(S) schemes cleanly', 'Escaping unsafe link labels cleanly'],
          shortSummary: 'Build a reusable URL query sanitizer utility: parse base/query parameters cleanly via `URL`, sort search keys deterministically for CDN caching, drop empty filters, and block `javascript:`/`data:` links.',
          whyImportant: 'Deterministic query key ordering boosts CDN & React Query cache hit rates while blocking XSS scheme injection.',
          realWorldUse: 'Catalog search URLs, shareable filter links, and safe outbound redirect checkers.',
          explanation: [
            'Construct `const u = new URL(base)`, append only non-empty filter keys cleanly, call `u.searchParams.sort()` so `?a=1&b=2` and `?b=2&a=1` normalize cleanly to the same CDN cache URL, and enforce `https:`/' + '`http:`.'
          ],
          howItWorks: '`URLSearchParams.sort()` normalizes query key order deterministically in native code.',
          syntax: 'u.searchParams.sort();\nreturn u.href;',
          keyRules: ['Drop empty/undefined query params instead of emitting `?q=&tag=`.', 'Sort query params via `u.searchParams.sort()` for cache uniformity.', 'Enforce `https:`/`http:` protocol checks before exposing outbound links.'],
          commonMistakes: ['Leaving trailing `?` or `?q=` empty params in shared links.', 'Matching `startsWith("https")` strings (e.g. `httpsbad://...`) instead of `new URL().protocol === "https:"`!'],
          terminology: [{ term: 'Canonical Query Sorting', definition: 'Sorting `URLSearchParams` alphabetically via `.sort()` so equivalent parameter permutations share one cache key.' }],
          code: 'function buildCanonicalSearch(base, params) {\n  const u = new URL(base);\n  if (u.protocol !== "https:") throw new Error("HTTPS required");\n  for (const [k, v] of Object.entries(params)) {\n    const trimmed = String(v ?? "").trim();\n    if (trimmed) u.searchParams.set(k, trimmed);\n  }\n  u.searchParams.sort();\n  return u.href;\n}\nconsole.log(buildCanonicalSearch("https://codepulse.dev/tracks", { sort: "az", q: " web & api ", empty: "" }));',
          expectedOutput: 'https://codepulse.dev/tracks?q=web+%26+api&sort=az',
          lineByLine: [
            { line: 'if (trimmed) u.searchParams.set(...); u.searchParams.sort();', explanation: 'Drops blank filters and canonicalizes parameter order cleanly.' }
          ],
          exercise: {
            title: 'Canonical Search URL Normalizer',
            question: 'Write `normalizeQuery(urlStr)` using `new URL()`: if `protocol !== "https:"` return `"UNSAFE"`, delete any param whose trimmed value is `""`, call `.searchParams.sort()`, and return `.href`.',
            requirements: ['Verify protocol === "https:", prune empty query params, and sort'],
            starterCode: 'function normalizeQuery(urlStr) {\n  // Parse URL, check https:, remove empty params, sort, return href\n  return "UNSAFE";\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "https://app.dev/list?z=1&a=&b=go";\nconsole.log(normalizeQuery(inp));',
            hint: 'const u = new URL(urlStr); if (u.protocol !== "https:") return "UNSAFE"; for (const [k, v] of [...u.searchParams.entries()]) if (!v.trim()) u.searchParams.delete(k); u.searchParams.sort(); return u.href;',
            testCases: [
              { input: 'https://app.dev/list?z=1&a=&b=go', expectedOutput: 'https://app.dev/list?b=go&z=1' },
              { input: 'http://app.dev/list?a=1', expectedOutput: 'UNSAFE' }
            ],
            solutionCode: 'function normalizeQuery(urlStr) {\n  try {\n    const u = new URL(urlStr);\n    if (u.protocol !== "https:") return "UNSAFE";\n    for (const [k, v] of [...u.searchParams.entries()]) {\n      if (!v.trim()) u.searchParams.delete(k);\n    }\n    u.searchParams.sort();\n    return u.href;\n  } catch {\n    return "UNSAFE";\n  }\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "https://app.dev/list?z=1&a=&b=go";\nconsole.log(normalizeQuery(inp));',
            solutionExplanation: 'Copies `.entries()` before deleting so live map iteration doesn’t skip keys, then sorts cleanly!'
          },
          mcqs: [
            { q: 'Why snapshot `[...u.searchParams.entries()]` BEFORE deleting empty keys in a loop?', opts: ['Sorts faster', 'Deleting keys directly during live iterator traversal can skip adjacent entries cleanly (`snapshot` avoids mutation bugs)!', 'Immutable rule', 'Needed for CSS'], ans: 1, exp: 'Never mutate a collection while iterating its live view.' },
            { q: 'Why does `url.startsWith("https")` fail as a security check compared to `new URL(url).protocol === "https:"`?', opts: ['No diff', '`httpsbad://x` or whitespace-padded `" javascript:..."` can trick naïve string prefix checks; `URL()` parses canonical `.protocol` cleanly!', 'Too slow', 'Drops port'], ans: 1, exp: 'Always delegate URI parsing to `new URL()`.' },
            { q: 'How does `u.searchParams.sort()` boost CDN / API cache hit rates?', opts: ['Compresses gzip', 'Guarantees `?sort=az&q=ts` and `?q=ts&sort=az` hit the exact same canonical cache key URL!', 'Removes auth', 'Uses HTTP/3'], ans: 1, exp: 'Eliminates cache fragmentation from varied parameter order.' },
            { q: 'What happens if `urlStr` contains `"javascript:alert(1)"` when passed to `new URL()`?', opts: ['Throws error', 'Parses cleanly with `protocol === "javascript:"` — that is WHY checking `u.protocol === "https:"` explicitly is mandatory!', 'Strips javascript:', 'Blocks click'], ans: 1, exp: '`new URL()` parses valid URIs including `javascript:` and `data:`—always whitelist `https:`/`http:`!' },
            { q: 'How does `URLSearchParams` encode spaces in query values by default?', opts: ['`%20` always', '`+` (`application/x-www-form-urlencoded` spec)', '`%2B`', 'Unescaped space'], ans: 1, exp: 'Use `encodeURIComponent` when building raw path segments vs `+` in `URLSearchParams`.' }
          ]
        },
        {
          id: 'wapi-project-intermediate',
          title: 'Project 2 (Intermediate): Offline-Resilient Storage + EventTarget State Store',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['EventTarget pub-sub reactivity with CustomEvent', 'try/catch QuotaExceededError storage wrapper', 'structuredClone immutable snapshot returns', 'BroadcastChannel cross-tab sync concept'],
          shortSummary: 'Build a framework-free reactive persistence store uniting **`EventTarget`** state notifications, **`structuredClone()`** isolation so subscribers cannot accidentally mutate store internals, and `try/catch` storage resilience.',
          whyImportant: 'Proves you can engineer Redux/Zustand-style reactive state + storage sync purely with clean standard Web APIs (~30 lines, 0KB deps!).',
          realWorldUse: 'Embeddable SDK state containers, shared theme/cart persistence across multi-framework widgets.',
          explanation: [
            'Wrap `let state = structuredClone(init)` privately behind `get()`, `set(next)` (cloning before emit cleanly), and `subscribe(fn)` using `EventTarget` + `CustomEvent("change", { detail })` plus `try/catch` storage persistence.'
          ],
          howItWorks: '`structuredClone` prevents external caller mutations from corrupting internal state while `EventTarget` handles listener cleanup via `{ signal }`.',
          syntax: 'bus.dispatchEvent(new CustomEvent("change", { detail: structuredClone(state) }));',
          keyRules: ['Clone state on `get()`/`emit()` via `structuredClone` so listeners can’t mutate shared references accidentally.', 'Wrap storage writes in `try/catch`.', 'Support `{ signal }` option on `.subscribe(fn, { signal })` forwarding straight to `EventTarget`!'],
          commonMistakes: ['Returning raw mutable `state` reference cleanly from `get()`, letting callers mutate internal state without notifying listeners.', 'Omitting `try/catch` around `JSON.stringify` / `localStorage.setItem`.'],
          terminology: [{ term: 'Defensive Snapshot Store', definition: 'Reactive store emitting cloned snapshots over `EventTarget` so state changes happen strictly via controlled setters.' }],
          code: 'function createWebStore(initial) {\n  let state = structuredClone(initial);\n  const bus = new EventTarget();\n  return {\n    get: () => structuredClone(state),\n    update(patch) {\n      state = { ...state, ...structuredClone(patch) };\n      bus.dispatchEvent(new CustomEvent("change", { detail: structuredClone(state) }));\n    },\n    onChange: (fn, opts) => bus.addEventListener("change", (e) => fn(e.detail), opts)\n  };\n}\nconst s = createWebStore({ count: 1, tags: ["web"] });\nlet log = "";\ns.onChange((st) => { log = st.count + ":" + st.tags.join(","); });\ns.update({ count: 5 });\nconsole.log(log);',
          expectedOutput: '5:web',
          lineByLine: [
            { line: 'bus.addEventListener("change", (e) => fn(e.detail), opts)', explanation: 'Supports `{ once: true }` and `{ signal }` natively out of the box!' }
          ],
          exercise: {
            title: 'Scoped EventTarget Reactive Counter Store',
            question: 'Write `runStore(delta)` using `EventTarget` + `CustomEvent("inc")` storing `{ total: 10 }` cloned cleanly with `structuredClone`, updating by `delta`, and printing `"total=" + nextTotal` for `delta` (default `7` -> `"total=17"`).',
            requirements: ['Use EventTarget, CustomEvent, and structuredClone snapshot'],
            starterCode: 'function runStore(delta) {\n  let state = structuredClone({ total: 10 });\n  const bus = new EventTarget();\n  let out = "";\n  // Listen on bus for "inc", update state, dispatch CustomEvent\n  return out;\n}\nconst d = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "7");\nconsole.log(runStore(d));',
            hint: 'bus.addEventListener("inc", (e) => { state = { total: state.total + e.detail }; out = "total=" + state.total; }); bus.dispatchEvent(new CustomEvent("inc", { detail: delta }));',
            testCases: [
              { input: '7', expectedOutput: 'total=17' },
              { input: '25', expectedOutput: 'total=35' }
            ],
            solutionCode: 'function runStore(delta) {\n  let state = structuredClone({ total: 10 });\n  const bus = new EventTarget();\n  let out = "";\n  bus.addEventListener("inc", (e) => {\n    state = structuredClone({ total: state.total + e.detail });\n    out = "total=" + state.total;\n  });\n  bus.dispatchEvent(new CustomEvent("inc", { detail: delta }));\n  return out;\n}\nconst d = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "7");\nconsole.log(runStore(d));',
            solutionExplanation: 'Demonstrates isolated state updates driven by standard Web Events.'
          },
          mcqs: [
            { q: 'Why wrap both `get()` return values and emitted `CustomEvent` details in `structuredClone(state)`?', opts: ['Compresses strings', 'Prevents careless listener code like `state.tags.push("x")` from silently mutating internal store arrays!', 'Fixes Safari dates', 'Faster JSON'], ans: 1, exp: 'Defensive copies enforce strict one-way data flow cleanly.' },
            { q: 'What zero-boilerplate cleanup feature does passing `{ signal: controller.signal }` through to `bus.addEventListener(...)` unlock?', opts: ['Debouncing', 'Unmounted widgets cancel all store subscriptions + fetches simultaneously in ONE `controller.abort()` call!', 'Broadcasts to tabs', 'Saves to IndexedDB'], ans: 1, exp: 'Modern native `AbortSignal` eliminates forgotten `off()` callbacks.' },
            { q: 'How would this store broadcast logout/state resets cleanly across 4 open browser tabs on the same origin?', opts: ['`sessionStorage`', 'Post state/action updates onto **`new BroadcastChannel("auth-sync")`**!', 'WebSocket only', 'URL hash'], ans: 1, exp: '`BroadcastChannel` delivers messages cleanly across tabs/iframes/workers of identical origin.' },
            { q: 'What happens if `localStorage.setItem` throws `QuotaExceededError` during `update()`?', opts: ['Always crash store', 'With `try/catch`, the store keeps working smoothly in-memory without breaking the user\'s session!', 'Deletes cookies', 'Resets state'], ans: 1, exp: 'Graceful degradation keeps apps resilient even under restricted storage quotas.' },
            { q: 'Can `structuredClone()` clone `{ updatedAt: new Date(), ids: new Set([1, 2]) }` cleanly inside our store?', opts: ['No, drops Set like JSON', 'Yes—`structuredClone` preserves `Date`, `Set`, `Map`, and `RegExp` types natively!', 'Turns Date to string', 'Only primitives'], ans: 1, exp: 'Massive upgrade over `JSON.parse(JSON.stringify(...))`.' }
          ]
        },
        {
          id: 'wapi-project-capstone',
          title: 'Project 3 (Capstone): Abort-Safe Fetch Client with Single-Flight & Exponential Backoff',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 10,
          subtopics: ['Injected fetch + AbortSignal cancellation + timeout guard', 'HTTP ok & Content-Type JSON validation', 'Single-flight request deduplication + safe GET retries', 'Intl telemetry formatting cleanly integrated'],
          shortSummary: 'Build a complete production Web API data layer: validated HTTPS URL + query params, HTTP status/Content-Type checks, `AbortController` cancellation, single-flight in-flight deduplication, and `Intl` metrics.',
          whyImportant: 'Unites real-world HTTP edge-case defense, async race cancellation, and zero-dependency browser standards into one clean client.',
          realWorldUse: 'Production frontend API clients (`createApiClient`) replacing heavy third-party HTTP wrappers.',
          explanation: [
            'Chains URL validation (`https:` + `URLSearchParams.sort()`), `res.ok` + `application/json` validation (`204` safe), `AbortError` isolation, exponential retry on `503`/`GET`, and single-flight in-flight deduplication.'
          ],
          howItWorks: 'Every request runs safely inside clear error boundaries with deterministic cleanup.',
          syntax: 'createApiClient({ baseUrl, fetchFn, timeoutMs })',
          keyRules: ['Check `res.ok` BEFORE `.json()`; never retry `POST` without idempotency keys.', 'Abort cleanly when caller signal aborts (never treat user abort as server outage retry!).', 'Clear single-flight promise cache in `.finally()`.'],
          commonMistakes: ['Retrying when `signal.aborted === true` (wasting network after user left page!).', 'Ignoring `status === 204` or HTML `502` responses when calling `.json()`.'],
          terminology: [{ term: 'Hardened Fetch Wrapper', definition: 'Reusable client enforcing URL validation, HTTP status checks, timeouts, safe retries, and request deduplication.' }],
          code: 'function fetchJsonSafe(mockStatus, mockCt, mockBody, aborted = false) {\n  if (aborted) return "ABORTED";\n  if (mockStatus === 204) return "EMPTY_204";\n  if (mockStatus < 200 || mockStatus >= 300) return "HTTP_" + mockStatus;\n  if (!mockCt.includes("application/json")) return "BAD_CT";\n  return "OK:" + JSON.parse(mockBody).item;\n}\nconst results = [\n  fetchJsonSafe(200, "application/json", "{\\"item\\":\\"web-api\\"}"),\n  fetchJsonSafe(503, "text/html", "<html>"),\n  fetchJsonSafe(200, "application/json", "{}", true)\n];\nconsole.log(results.join("|"));',
          expectedOutput: 'OK:web-api|HTTP_503|ABORTED',
          lineByLine: [
            { line: 'if (aborted) return "ABORTED"; if (mockStatus === 204) ...', explanation: 'Handles abort cancellation, empty 204s, HTTP errors, and MIME guards cleanly.' }
          ],
          exercise: {
            title: 'Resilient API Request Pipeline',
            question: 'Write `apiStep(method, status, aborted)` returning `"ABORTED"` if aborted, `"RETRY"` if `method === "GET" && (status === 502 || status === 503)`, `"FAIL_" + status` if `status >= 400`, else `"OK"`.',
            requirements: ['Short-circuit aborts before retry/error checks and retry idempotent GET 502/503 only'],
            starterCode: 'function apiStep(method, status, aborted) {\n  // Return ABORTED, RETRY, FAIL_status, or OK\n  return "";\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "GET|503|false";\nconst [m, s, ab] = raw.split("|");\nconsole.log(apiStep(m, Number(s), ab === "true"));',
            hint: 'if (aborted) return "ABORTED"; if (method === "GET" && (status === 502 || status === 503)) return "RETRY"; if (status >= 400) return "FAIL_" + status; return "OK";',
            testCases: [
              { input: 'GET|503|false', expectedOutput: 'RETRY' },
              { input: 'POST|503|false', expectedOutput: 'FAIL_503' },
              { input: 'GET|503|true', expectedOutput: 'ABORTED' }
            ],
            solutionCode: 'function apiStep(method, status, aborted) {\n  if (aborted) return "ABORTED";\n  if (method === "GET" && (status === 502 || status === 503)) return "RETRY";\n  if (status >= 400) return "FAIL_" + status;\n  return "OK";\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "GET|503|false";\nconst [m, s, ab] = raw.split("|");\nconsole.log(apiStep(m, Number(s), ab === "true"));',
            solutionExplanation: 'Prevents retrying user aborts or non-idempotent POST writes.'
          },
          mcqs: [
            { q: 'Why MUST a retry wrapper check `if (signal.aborted)` BEFORE retrying a failed `fetch`?', opts: ['Faster JSON', 'If the user navigated away (`AbortError`), retrying keeps firing wasted background network calls!', 'Preserves cookies', 'Prevents CORS'], ans: 1, exp: 'Aborts and 4xx client errors (`400`/`401`/`404`) must NEVER retry!' },
            { q: 'Why NOT retry HTTP `400 Bad Request` or `404 Not Found` automatically?', opts: ['No body', '4xx indicates deterministic client/validation/missing-resource errors that will keep failing identically!', 'Only GETs fail 404', 'CORS blocks'], ans: 1, exp: 'Retry strictly transient `502`/`503`/`504`/network timeouts or `429` obeying `Retry-After`.' },
            { q: 'What header tells a `429 Too Many Requests` retry handler exactly how long to wait?', opts: ['`X-Wait`', '`Retry-After` response header (seconds integer or HTTP date)', '`Cache-Control`', '`ETag`'], ans: 1, exp: 'Honor `Retry-After` respectfully before backing off.' },
            { q: 'Why check `method === "GET"` before automatically retrying a `503` timeout?', opts: ['POST has no body', 'Non-idempotent `POST` creations without an `Idempotency-Key` risk creating duplicate orders/charges!', 'GET skips TLS', 'Caches POST'], ans: 1, exp: 'Idempotency guarantees retry safety cleanly.' },
            { q: 'How does passing an injected `fetchImpl` to `createApiClient({ fetchImpl })` help QA?', opts: ['Runs offline', 'Unit tests run deterministically simulating `204`, `503`, `AbortError`, and slow JSON cleanly in milliseconds!', 'Disables CORS', 'Both A and B!'], ans: 3, exp: 'Clean decoupling yields fast, rock-solid platform tests.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'wapi-proj-url',
      title: 'Canonical HTTPS URL & Filter Normalizer',
      difficulty: 'Beginner',
      overview: 'Build a safe URL builder & validator using `URL`, `URLSearchParams.sort()`, empty-param pruning, and protocol checks against `javascript:` XSS.',
      objectives: ['Reject non-HTTPS/HTTP URIs reliably', 'Normalize query key permutations for high cache hit rates'],
      requiredConcepts: ['new URL()', 'URLSearchParams.sort()', 'Protocol whitelist'],
      steps: ['Parse input safely inside `try/catch`.', 'Verify `protocol === "https:"`.', 'Strip blank values, sort params, and return `.href`.'],
      sourceCode: 'const u = new URL("https://codepulse.dev/tracks"); u.searchParams.set("q", "web apis"); u.searchParams.set("sort", "az"); u.searchParams.sort(); console.log(u.href);',
      expectedResult: 'https://codepulse.dev/tracks?q=web+apis&sort=az',
      explanation: 'Zero-dependency URL normalization blocking scheme injection and cache misses cleanly.',
      extensions: ['Support relative `/path` resolution cleanly against explicit trusted base origin.', 'Strip UTM tracking query params automatically cleanly.'],
      languageLabel: 'JavaScript'
    },
    {
      id: 'wapi-proj-store',
      title: 'StructuredClone + EventTarget Reactive Store',
      difficulty: 'Intermediate',
      overview: 'Create a lightweight zero-dependency reactive state container backed by `EventTarget`, `CustomEvent`, `structuredClone`, and safe storage error handling.',
      objectives: ['Prevent accidental reference mutation with `structuredClone`', 'Clean up listeners in 1 call via `AbortSignal`'],
      requiredConcepts: ['EventTarget', 'CustomEvent', 'structuredClone', 'try/catch QuotaExceededError'],
      steps: ['Hold private `state` initialized via `structuredClone`.', 'Dispatch `CustomEvent("change", { detail })` on updates.', 'Forward `{ signal }` listener options cleanly for automatic cleanup.'],
      sourceCode: 'const bus = new EventTarget(); let st = structuredClone({ count: 0 }); bus.addEventListener("inc", (e) => { st = structuredClone({ count: st.count + e.detail }); }); bus.dispatchEvent(new CustomEvent("inc", { detail: 4 })); console.log(st.count);',
      expectedResult: '4',
      explanation: 'Reactive pub-sub state built strictly with portable Web Platform primitives.',
      extensions: ['Bridge multi-tab updates via `BroadcastChannel`.', 'Persist safely into `localStorage` inside `try/catch`.'],
      languageLabel: 'JavaScript'
    },
    {
      id: 'wapi-proj-client',
      title: 'Hardened Fetch Client with Single-Flight & Abort Guard',
      difficulty: 'Advanced',
      overview: 'Build a resilient HTTP helper validating `res.ok`, `204` empty bodies, `Content-Type`, `AbortError` cancellation, single-flight deduplication, and `GET` retries.',
      objectives: ['Handle HTTP 4xx/5xx & HTML `502` pages cleanly', 'Never duplicate concurrent refreshes or retry user aborts'],
      requiredConcepts: ['res.ok', 'AbortController', 'Single-flight Promise', 'Idempotent Retry'],
      steps: ['Reject HTTP `!res.ok` cleanly before calling `.json()`.', 'Handle `204` and non-JSON Content-Types safely.', 'Share single-flight lock cleared in `.finally()` and honor `AbortSignal`.'],
      sourceCode: 'let cached = null; function dedupe(fn) { if (!cached) cached = fn(); return cached; } console.log(dedupe(() => "OK") + ":" + dedupe(() => "OK"));',
      expectedResult: 'OK:OK',
      explanation: 'Production Web API client architecture avoiding common fetch & race traps.',
      extensions: ['Respect `Retry-After` headers cleanly on `429` responses.', 'Record latency timings into `PerformanceObserver` / `sendBeacon`.'],
      languageLabel: 'JavaScript'
    }
  ]
};
