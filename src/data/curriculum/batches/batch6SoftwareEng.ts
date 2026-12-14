import type { CurriculumModule, ProjectItem } from '../../../types/curriculum';
import { buildRichCourseModules } from '../richTopicBuilder';

export const batch6SoftwareEngCourse: { modules: CurriculumModule[]; projects: ProjectItem[] } = {
  modules: buildRichCourseModules('JavaScript', 'js', [
    {
      id: 'se-m1-foundations',
      title: 'Module 1: SDLC, Git Workflows & Semantic Versioning',
      description: 'Establish professional software engineering fundamentals: SDLC models, testing pyramids, SemVer contracts, and collaborative Git branching.',
      topics: [
        {
          id: 'se-testing-semver',
          title: 'Testing Pyramid, SemVer & Release Discipline',
          chapterTitle: 'Testing Strategy & Semantic Versioning',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['Unit / Integration / E2E Layers', 'MAJOR.MINOR.PATCH Rules', 'Regression Safety Nets'],
          shortSummary: 'Balance fast unit tests, contract integration suites, and focused E2E journeys while communicating API changes cleanly via SemVer.',
          whyImportant: 'Over-indexing on slow flaky UI tests stalls CI pipelines, while undocumented breaking changes break downstream package consumers.',
          realWorldUse: 'Publishing shared SDK packages (`2.4.1`) with predictable backwards-compatibility guarantees.',
          explanation: [
            'The Testing Pyramid stacks fast, isolated unit tests at the base, module/API integration tests in the middle, and sparse critical-path end-to-end tests at the top.',
            'Semantic Versioning (`MAJOR.MINOR.PATCH`) encodes compatibility expectations: breaking changes increment MAJOR, additive backwards-compatible features increment MINOR, and bug fixes increment PATCH.'
          ],
          howItWorks: 'CI executes fast unit suites on every commit to give sub-minute feedback, while package managers resolve `^2.1.0` upgrades safely whenever SemVer rules are honored.',
          syntax: 'MAJOR.MINOR.PATCH  // e.g. 3.2.1\n^2.1.0 -> >=2.1.0 and <3.0.0',
          keyRules: [
            'Never introduce breaking signature or behavior deletions inside a `MINOR` or `PATCH` release.',
            'Keep unit tests deterministic (no real wall-clock waits or external HTTP networks).',
            'Test observable behavior and public contracts rather than private internal helper names.'
          ],
          commonMistakes: [
            'Inverting the pyramid (hundreds of brittle E2E tests and zero unit tests) causing 40-minute flaky CI queues.',
            'Bumping `PATCH` after renaming a required JSON field.'
          ],
          terminology: [
            { term: 'Semantic Versioning', definition: 'Versioning standard (`MAJOR.MINOR.PATCH`) communicating breaking changes, additive features, and bug fixes.' },
            { term: 'Test Flakiness', definition: 'Non-deterministic test failures driven by timing races, shared global state, or live network calls.' },
            { term: 'Contract Test', definition: 'Automated verification checking producer API responses match consumer schema expectations.' }
          ],
          code: `function bumpVersion(ver, changeType) {
  let [maj, min, pat] = ver.split('.').map(Number);
  if (changeType === 'breaking') return \`\${maj + 1}.0.0\`;
  if (changeType === 'feature') return \`\${maj}.\${min + 1}.0\`;
  return \`\${maj}.\${min}.\${pat + 1}\`;
}
console.log(bumpVersion('1.4.2', 'feature'), bumpVersion('1.4.2', 'breaking'));`,
          expectedOutput: `1.5.0 2.0.0`,
          lineByLine: [
            { line: "if (changeType === 'breaking') return `${maj + 1}.0.0`;", explanation: 'Resets minor and patch to zero whenever MAJOR advances.' },
            { line: "if (changeType === 'feature') return `${maj}.${min + 1}.0`;", explanation: 'Resets patch to zero when introducing backwards-compatible features.' }
          ],
          exercise: {
            title: 'SemVer Caret Compatibility Check',
            question: 'Write `satisfiesCaret(base, candidate)` returning `true` if `candidate` shares the exact same non-zero `MAJOR` and is `>= base` lexicographically per tuple.',
            requirements: ['Split `MAJOR.MINOR.PATCH` into numbers', 'Enforce `cMaj === bMaj` and tuple order'],
            starterCode: `function satisfiesCaret(base, cand) {
  // Return boolean
}
console.log(satisfiesCaret('2.1.0', '2.5.3'), satisfiesCaret('2.1.0', '3.0.0'));`,
            hint: 'Compare `[a,b,c]` vs `[x,y,z]`: `x === a && (y > b || (y === b && z >= c))`.',
            testCases: [
              { input: '', expectedOutput: 'true false' }
            ],
            solutionCode: `function satisfiesCaret(base, cand) {
  const [a, b, c] = base.split('.').map(Number);
  const [x, y, z] = cand.split('.').map(Number);
  return x === a && (y > b || (y === b && z >= c));
}
console.log(satisfiesCaret('2.1.0', '2.5.3'), satisfiesCaret('2.1.0', '3.0.0'));`,
            solutionExplanation: 'Verifies caret compatibility constraints so unexpected MAJOR breaks are rejected.'
          },
          mcqs: [
            { q: 'Which SemVer segment must increment when removing a required API endpoint field?', opts: ['PATCH', 'MINOR', 'MAJOR', 'BUILD'], ans: 2, exp: 'Breaking changes require incrementing the MAJOR version.' },
            { q: 'Why does the Testing Pyramid keep more unit tests than UI E2E tests?', opts: ['Unit tests cost more', 'Unit tests run milliseconds fast and isolate failures cleanly compared to slow brittle UI suites', 'E2E tests cannot test forms', 'Unit tests replace integration tests completely'], ans: 1, exp: 'Fast local unit checks give rapid feedback; fewer E2E tests cover full wiring.' },
            { q: 'Under `1.x.y`, bumping `1.2.4` for a backwards-compatible new optional parameter yields:', opts: ['`2.0.0`', '`1.3.0`', '`1.2.5`', '`1.3.4`'], ans: 1, exp: 'Adding features resets PATCH to zero and increments MINOR.' },
            { q: 'What most frequently creates flaky tests in CI?', opts: ['Pure functions', 'Unmocked wall-clock sleeps, random unsorted outputs, and shared database rows across tests', 'Strict TypeScript', 'Small helper methods'], ans: 1, exp: 'Determinism requires isolated state and controlled clocks.' },
            { q: 'What happens if every bugfix bumps `MAJOR` unnecessarily?', opts: ['Faster bundling', 'Downstream consumers block updates with dependency conflicts (`^` locks fail)', 'Better TypeScript types', 'Lower latency'], ans: 1, exp: 'Unneeded major bumps force ecosystem churn.' }
          ]
        },
        {
          id: 'se-git-cicd',
          title: 'Git Branching Models & Automated CI/CD Pipelines',
          chapterTitle: 'Trunk-Based Git & CI/CD Gates',
          difficulty: 'Beginner',
          estimatedMinutes: 17,
          subtopics: ['Trunk-Based Development', 'Short-Lived Feature Branches', 'Lint -> Test -> Build Stages', 'Feature Flags'],
          shortSummary: 'Eliminate merge-hell using short-lived branches merged into `main`, automated CI quality gates, and decoupled feature flag rollouts.',
          whyImportant: 'Long-lived diverging branches accumulate painful merge conflicts and hide integration bugs until right before release.',
          realWorldUse: 'Running GitHub Actions pipelines verifying lint, unit tests, typecheck, and container build before merging pull requests.',
          explanation: [
            'Trunk-Based Development keeps `main` continuously releasable. Engineers open short-lived 1–2 day branches gated by automated pull-request CI pipelines.',
            'Feature flags decouple code deployment from feature launch: incomplete work merges behind `if (flags.newCheckout)` off by default, avoiding massive unmerged PRs.'
          ],
          howItWorks: 'Every push triggers deterministic pipeline stages (`lint -> typecheck -> test -> artifact build -> deploy staging`), blocking merges automatically on any non-zero exit code.',
          syntax: 'on: [pull_request]\njobs:\n  verify: lint && typecheck && test && build',
          keyRules: [
            'Keep PRs focused and small (<300 changed lines) for rapid thorough reviews.',
            'Protect `main` so direct force pushes bypasses are blocked and green CI is mandatory.',
            'Never commit `.env` secrets or build artifacts (`dist/`) into Git history.'
          ],
          commonMistakes: [
            'Holding 3-week feature branches causing multi-day merge conflicts.',
            'Deploying manual local `dist` bundles straight from a developer laptop bypassing CI.'
          ],
          terminology: [
            { term: 'Trunk-Based Development', definition: 'Workflow where developers merge small frequent increments continuously into a single protected `main` branch.' },
            { term: 'Feature Flag', definition: 'Runtime configuration toggle separating code deployment from feature activation.' },
            { term: 'Continuous Integration (CI)', definition: 'Automated running of build, lint, and test checks on every code integration.' }
          ],
          code: `function runPipeline(stages) {
  for (const s of stages) {
    if (!s.ok) return \`FAILED:\${s.name}\`;
  }
  return 'DEPLOY_READY';
}
console.log(runPipeline([{ name: 'lint', ok: true }, { name: 'test', ok: false }, { name: 'build', ok: true }]));`,
          expectedOutput: `FAILED:test`,
          lineByLine: [
            { line: "if (!s.ok) return `FAILED:${s.name}`;", explanation: 'Fails fast at the first broken quality gate before wasting build minutes downstream.' }
          ],
          exercise: {
            title: 'PR Merge Gate Evaluator',
            question: 'Return `"MERGE"` only when `ciPassed === true`, `approvals >= 1`, and `hasConflicts === false`; else `"BLOCKED"`.',
            requirements: ['Check all three branch protection invariants'],
            starterCode: `function canMerge(ciPassed, approvals, hasConflicts) {
  // Return 'MERGE' or 'BLOCKED'
}
console.log(canMerge(true, 1, false), canMerge(true, 0, false));`,
            hint: 'Return `ciPassed && approvals >= 1 && !hasConflicts ? "MERGE" : "BLOCKED"`.',
            testCases: [
              { input: '', expectedOutput: 'MERGE BLOCKED' }
            ],
            solutionCode: `function canMerge(ciPassed, approvals, hasConflicts) {
  return ciPassed && approvals >= 1 && !hasConflicts ? 'MERGE' : 'BLOCKED';
}
console.log(canMerge(true, 1, false), canMerge(true, 0, false));`,
            solutionExplanation: 'Enforces branch protection policies consistently across pull requests.'
          },
          mcqs: [
            { q: 'How do Feature Flags enable Trunk-Based Development on multi-week features?', opts: ['Skip tests entirely', 'Allow small finished slices to merge behind disabled runtime flags without exposing unfinished UX', 'Replace Git branches with ZIP files', 'Freeze `main` branch'], ans: 1, exp: 'Dark-launched code stays integrated safely with main while hidden from end users.' },
            { q: 'Why fail fast in CI by placing `lint` and `typecheck` before heavy Docker/E2E builds?', opts: ['Saves compute time and notifies authors within seconds on syntax/type errors', 'Disables unit tests', 'Bypasses code review', 'Shrinks HTML'], ans: 0, exp: 'Cheapest checks run first so obvious breaks don’t burn slow integration runners.' },
            { q: 'What risk comes from long-lived unmerged feature branches?', opts: ['Zero diffs', 'Divergent architecture and painful integration conflicts right before launch', 'Faster builds', 'Higher test coverage'], ans: 1, exp: 'Delayed integration compounds conflict cost exponentially.' },
            { q: 'Why should `npm ci` replace `npm install` inside CI runners?', opts: ['Upgrades packages silently', 'Installs exact pinned versions strictly from `package-lock.json` reproducibly', 'Skips devDependencies always', 'Deletes lockfiles'], ans: 1, exp: '`npm ci` guarantees bit-reproducible dependency trees.' },
            { q: 'Which branch setting prevents accidental rewriting of shared trunk history?', opts: ['Allow force push on `main`', 'Require pull requests + block force pushes on `main`', 'Commit `.env` files', 'Disable CI'], ans: 1, exp: 'Protecting main guards shared commit history.' }
          ]
        },
        {
          id: 'se-sdlc-agile-estimation',
          title: 'SDLC Models, Agile Delivery & Scope Management',
          chapterTitle: 'Iterative Delivery & Scope Tradeoffs',
          difficulty: 'Beginner',
          estimatedMinutes: 15,
          subtopics: ['Waterfall vs Iterative Delivery', 'Timebox / Scope / Quality Triangle', 'MVP Slicing', 'Definition of Done'],
          shortSummary: 'Slice large initiatives into deliverable vertical increments with explicit Definition of Done criteria instead of half-finished horizontal layers.',
          whyImportant: 'Building 100% of backend tables before one screen works hides UX and integration flaws until too late.',
          realWorldUse: 'Planning two-week sprints around vertical user slices (API + UI + test) ready for staging inspection.',
          explanation: [
            'Waterfall assumes requirements never change between design and final launch. Iterative Agile loops shorten feedback cycles by shipping usable vertical slices early and adjusting from real usage.',
            'Every engineering team balances Scope, Time, and Quality: fixing deadline and quality leaves Scope as the healthy negotiation lever (`MVP vs v2`).'
          ],
          howItWorks: 'Features slice vertically end-to-end (DB -> API -> UI -> automated check) and meet an agreed Definition of Done before counting as shipped.',
          syntax: 'Vertical Slice = Migration + Endpoint + Minimal UI + Tests (Shippable)',
          keyRules: [
            'Never trade away automated tests or security checks as a "shortcut" — hidden rework costs more later.',
            'Deliver vertical thin slices early so stakeholders test real workflows in staging.',
            'Include monitoring, error states, and docs in the Definition of Done.'
          ],
          commonMistakes: [
            'Declaring a task "90% done" when nothing is tested, documented, or deployed.',
            'Slicing horizontally ("Week 1: all DB tables; Week 4: hook everything up").'
          ],
          terminology: [
            { term: 'Vertical Slice', definition: 'Smallest end-to-end increment passing across UI, backend, and persistence with working tests.' },
            { term: 'Definition of Done (DoD)', definition: 'Shared team checklist (tests, review, telemetry, docs) required before closing work.' },
            { term: 'Scope Creep', definition: 'Uncontrolled expansion of unestimated requirements mid-iteration without adjusting timeline.' }
          ],
          code: `function isStoryComplete(checks) {
  const required = ['code', 'tests', 'review', 'docs'];
  const missing = required.filter(k => !checks[k]);
  return missing.length === 0 ? 'DONE' : \`MISSING:\${missing.join(',')}\`;
}
console.log(isStoryComplete({ code: true, tests: true, review: false, docs: true }));`,
          expectedOutput: `MISSING:review`,
          lineByLine: [
            { line: 'const missing = required.filter(k => !checks[k]);', explanation: 'Audits every Definition of Done gate explicitly before closing the ticket.' }
          ],
          exercise: {
            title: 'Sprint Capacity Planner',
            question: 'Given array of task estimates `[3, 5, 8, 2]` and sprint `capacity`, greedily count how many tasks fit sequentially before exceeding `capacity`.',
            requirements: ['Sum tasks in priority order without exceeding capacity'],
            starterCode: `function countPlanned(tasks, capacity) {
  // Return number of tasks fitting sequentially
}
console.log(countPlanned([3, 5, 8, 2], 10));`,
            hint: 'Accumulate `used += t`; break if `used > capacity`.',
            testCases: [
              { input: '', expectedOutput: '2' }
            ],
            solutionCode: `function countPlanned(tasks, capacity) {
  let used = 0, count = 0;
  for (const t of tasks) {
    if (used + t > capacity) break;
    used += t;
    count++;
  }
  return count;
}
console.log(countPlanned([3, 5, 8, 2], 10));`,
            solutionExplanation: 'Prevents over-committing sprints beyond validated velocity capacity.'
          },
          mcqs: [
            { q: 'Why do vertical slices beat horizontal database-only milestones?', opts: ['More SQL joins', 'Exposes real integration, UX, and API mismatches within days rather than weeks later', 'Avoids UI work', 'Eliminates code reviews'], ans: 1, exp: 'End-to-end working slices surface real assumptions immediately.' },
            { q: 'Under a fixed launch date where quality must stay high, what adjusts safely?', opts: ['Cut all tests', 'Prioritized Scope (ship MVP first, defer extras)', 'Remove logging', 'Skip TLS'], ans: 1, exp: 'Cutting non-essential scope preserves reliability and schedule.' },
            { q: 'What belongs in a production Definition of Done?', opts: ['Works on author laptop only', 'Automated tests passing, peer reviewed, error handling verified, telemetry/docs updated', 'ZIP uploaded to chat', 'CSS commented out'], ans: 1, exp: 'DoD ensures production readiness.' },
            { q: 'What is scope creep?', opts: ['Deleting dead code', 'Adding unbudgeted features mid-sprint without adjusting timelines or removing lower-priority items', 'Writing unit tests', 'Rebasing branches'], ans: 1, exp: 'Unmanaged additions silently derail delivery dates.' },
            { q: 'When does Waterfall remain reasonable compared to Agile?', opts: ['Uncertain consumer UX', 'Fixed regulatory specs or hardware firmware with rigid physical manufacturing freezes', 'Startup MVPs', 'Weekly SaaS tuning'], ans: 1, exp: 'Predictable regulated/hardware specs benefit from upfront phased verification.' }
          ]
        },
        {
          id: 'se-requirements-api-contracts',
          title: 'Technical Specs, API Contracts & Schema Evolution',
          chapterTitle: 'Specs, Backwards Compatibility & API Design',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['OpenAPI / Schema-First Design', 'Additive vs Breaking Changes', 'Idempotent Endpoints', 'Error Payload Standards'],
          shortSummary: 'Specify API inputs, edge-case errors, and backwards-compatible schema changes before coding so frontend and backend build cleanly in parallel.',
          whyImportant: 'Ambiguous requirements ("return user info") cause late integration bugs when frontend expects arrays and backend sends `{ items: [] }`.',
          realWorldUse: 'Writing RFC-7807 Problem Details errors and expanding JSON payloads additively without breaking mobile clients on older app versions.',
          explanation: [
            'Schema-first contracts (OpenAPI, TypeScript shared interfaces, Protobuf) align teams around exact field names, nullability, status codes, and pagination shape prior to implementation.',
            'Mobile apps stay installed on older versions for months; backend APIs must evolve via Expand-and-Contract (add new fields alongside old ones, migrate callers, deprecate safely later).'
          ],
          howItWorks: 'Validate request DTOs at the API boundary, use additive optional fields for expansion, and distinguish `400 Bad Request` vs `404 Not Found` vs `409 Conflict`.',
          syntax: '// Breaking: renaming `price` -> `amountCents`\n// Compatible: keep `price`, add `amountCents`, sunset `price` in v2',
          keyRules: [
            'Adding an optional field to a response is backwards-compatible; removing or renaming existing fields breaks clients.',
            'Never require a newly added input field on existing endpoint versions.',
            'Return structured machine-readable error codes (`error.code`) alongside human messages.'
          ],
          commonMistakes: [
            'Returning `200 OK` with `{ error: "Failed" }` instead of proper HTTP status semantics.',
            'Changing string IDs to integers silently in an existing API endpoint.'
          ],
          terminology: [
            { term: 'Expand and Contract', definition: 'Zero-downtime migration adding new schema structures alongside old ones before removing deprecated fields later.' },
            { term: 'Contract-First Development', definition: 'Agreeing on machine-checked request/response schemas before parallel backend/frontend coding.' },
            { term: 'Additive Change', definition: 'Backwards-compatible change introducing optional fields without removing or retyping existing properties.' }
          ],
          code: `function checkBreakingChange(oldFields, newFields) {
  const removed = oldFields.filter(f => !newFields.includes(f));
  return removed.length ? \`BREAKING:\${removed.join(',')}\` : 'COMPATIBLE';
}
console.log(checkBreakingChange(['id', 'name'], ['id', 'name', 'role']));
console.log(checkBreakingChange(['id', 'name'], ['id', 'fullName']));`,
          expectedOutput: `COMPATIBLE
BREAKING:name`,
          lineByLine: [
            { line: 'const removed = oldFields.filter(f => !newFields.includes(f));', explanation: 'Flags any previously promised response keys missing from the new contract.' }
          ],
          exercise: {
            title: 'Structured API Error Formatter',
            question: 'Implement `formatProblem(status, code, detail)` returning standardized JSON `{ status, code, detail }`.',
            requirements: ['Produce uniform machine-readable error payload'],
            starterCode: `function formatProblem(status, code, detail) {
  // Return JSON string
}
console.log(formatProblem(409, 'DUPLICATE_EMAIL', 'Email already registered'));`,
            hint: '`return JSON.stringify({ status, code, detail });`',
            testCases: [
              { input: '', expectedOutput: '{"status":409,"code":"DUPLICATE_EMAIL","detail":"Email already registered"}' }
            ],
            solutionCode: `function formatProblem(status, code, detail) {
  return JSON.stringify({ status, code, detail });
}
console.log(formatProblem(409, 'DUPLICATE_EMAIL', 'Email already registered'));`,
            solutionExplanation: 'Standardizes API error formats so client UIs switch cleanly on stable `code` fields.'
          },
          mcqs: [
            { q: 'Which REST API change breaks older installed mobile apps immediately?', opts: ['Adding optional `avatarUrl` field to response', 'Renaming `userId` to `accountId` in existing `/v1/me` response', 'Supporting gzip compression', 'Improving query speed'], ans: 1, exp: 'Removing or renaming consumed response keys breaks old clients parsing `userId`.' },
            { q: 'What is the safe migration pattern for renaming a JSON field in production?', opts: ['Deploy breaking change on Friday', 'Expand-and-Contract: return both old and new fields until old clients sunset', 'Return HTTP 500 to old apps', 'Ask users to clear DNS'], ans: 1, exp: 'Dual-writing/emitting protects old versions during rollout.' },
            { q: 'Why prefer `error.code = "INSUFFICIENT_FUNDS"` over matching raw English error strings on frontend?', opts: ['Saves 2 bytes', 'Wordings can change or localize safely without breaking frontend UI logic', 'Bypasses HTTPS', 'Avoids JSON parsing'], ans: 1, exp: 'Stable machine error codes decouple UX logic from prose tweaks.' },
            { q: 'Adding a new mandatory body parameter on an existing `POST /orders` route is:', opts: ['Backwards-compatible', 'A breaking API change for existing callers', 'CSS change', 'No-op'], ans: 1, exp: 'Existing callers omitting the new field will fail validation.' },
            { q: 'Returning HTTP `200 OK` wrapping `{ success: false }` harms APIs because:', opts: ['HTTP monitors, caches, and fetch clients interpret 200 as success unless custom-checked', '200 blocks TLS', '200 drops headers', 'Browsers reject JSON'], ans: 0, exp: 'Standard HTTP 4xx/5xx status codes integrate seamlessly with proxies and observability tools.' }
          ]
        },
        {
          id: 'se-documentation-readme',
          title: 'Developer Experience, Documentation & Runbooks',
          chapterTitle: 'READMEs, Runbooks & Code Documentation',
          difficulty: 'Beginner',
          estimatedMinutes: 15,
          subtopics: ['Why Comments Explain WHY not WHAT', 'Local Onboarding Speed', 'Operational Runbooks', 'Self-Documenting Names'],
          shortSummary: 'Write concise developer docs, incident runbooks, and WHY-focused code comments that keep onboarding fast without going stale.',
          whyImportant: 'Tribal knowledge locked inside one engineer’s head slows incident recovery at 3 AM and stalls new hires for days.',
          realWorldUse: 'Writing copy-pasteable 3-command quickstarts in `README.md` and step-by-step DB failover runbooks.',
          explanation: [
            'Good code documents *what* it does via clear variable and function names (`calculateProratedRefund`); comments document *why* non-obvious workarounds or constraints exist (e.g., third-party rate-limit quirk).',
            'Operational runbooks capture alert -> diagnosis -> safe remediation commands so on-call responders don’t invent risky production fixes under stress.'
          ],
          howItWorks: 'Keep documentation close to code in Markdown alongside tests/examples so PR reviewers catch doc drift during changes.',
          syntax: '// WHY: API silently truncates arrays > 100 items, so chunk batches cleanly.\nconst BATCH_SIZE = 100;',
          keyRules: [
            'Delete or replace misleading stale comments immediately when editing code.',
            'Document non-obvious edge constraints, magic constants, and concurrency invariants (`WHY`).',
            'Keep `README.md` accurate: exact runtime versions, required env vars, and one-line dev/test commands.'
          ],
          commonMistakes: [
            'Writing noisy comments repeating syntax (`i++; // increment i`).',
            'Maintaining separate external wikis that drift out of sync within two weeks.'
          ],
          terminology: [
            { term: 'Operational Runbook', definition: 'Step-by-step alert remediation guide linking metrics, logs, and verified recovery commands.' },
            { term: 'Self-Documenting Code', definition: 'Readable structure and domain-accurate naming reducing need for prose translation.' },
            { term: 'Env Template (`.env.example`)', definition: 'Committed checklist showing required environment keys without exposing secret values.' }
          ],
          code: `function auditDocs(files) {
  return files.filter(f => !f.hasEnvExample || !f.hasTestCmd).map(f => f.repo);
}
console.log(JSON.stringify(auditDocs([
  { repo: 'api', hasEnvExample: true, hasTestCmd: true },
  { repo: 'worker', hasEnvExample: false, hasTestCmd: true }
])));`,
          expectedOutput: `["worker"]`,
          lineByLine: [
            { line: 'files.filter(f => !f.hasEnvExample || !f.hasTestCmd)', explanation: 'Flags repositories missing essential setup reproducibility instructions.' }
          ],
          exercise: {
            title: 'Env Key Redactor for Docs',
            question: 'Given array of `KEY=secret` lines, output `.env.example` lines stripping secret values (`KEY=`).',
            requirements: ['Split on first `=` and strip value cleanly'],
            starterCode: `function toEnvExample(lines) {
  // Return lines with values stripped after '='
}
console.log(toEnvExample(['DB_URL=postgres://user:pass@h', 'PORT=8080']).join('|'));`,
            hint: 'Map `line.slice(0, line.indexOf("=") + 1)`.',
            testCases: [
              { input: '', expectedOutput: 'DB_URL=|PORT=' }
            ],
            solutionCode: `function toEnvExample(lines) {
  return lines.map(l => l.slice(0, l.indexOf('=') + 1));
}
console.log(toEnvExample(['DB_URL=postgres://user:pass@h', 'PORT=8080']).join('|'));`,
            solutionExplanation: 'Preserves required config keys for onboarding while ensuring secrets never hit docs.'
          },
          mcqs: [
            { q: 'What makes a code comment genuinely valuable to future maintainers?', opts: ['Translating `x = x + 1` into English', 'Explaining WHY a non-obvious workaround, constraint, or business rule exists', 'Pasting old commented-out code', 'Repeating parameter types'], ans: 1, exp: 'Syntax shows WHAT; comments preserve WHY and historical context.' },
            { q: 'Why keep operational runbooks alongside code in the repository?', opts: ['Makes repo bigger', 'Reviewers update runbooks in the same PR that changes service flags or alerts', 'Required by HTTP', 'Replaces unit tests'], ans: 1, exp: 'Co-locating docs with code prevents silent doc drift.' },
            { q: 'What is the purpose of `.env.example`?', opts: ['Commit live prod keys', 'Document required environment keys and formats safely without secrets', 'Configure Nginx', 'Bypass CI'], ans: 1, exp: 'Accelerates local setup without risking credential leaks.' },
            { q: 'What should you do with old commented-out blocks of deleted logic?', opts: ['Keep forever just in case', 'Delete them — Git history already preserves deleted versions cleanly', 'Copy into README', 'Rename file'], ans: 1, exp: 'Dead commented code confuses readers; Git tracks history.' },
            { q: 'An effective on-call runbook includes:', opts: ['Only marketing slogans', 'Alert trigger meaning, dashboard link, diagnostic commands, and safe rollback steps', 'Raw encrypted database dumps', 'Personal passwords'], ans: 1, exp: 'Structured diagnostics cut Mean Time to Recovery (MTTR).' }
          ]
        }
      ]
    },
    {
      id: 'se-m2-quality-review',
      title: 'Module 2: Code Review, Refactoring & Clean Architecture',
      description: 'Elevate team quality through constructive code reviews, spotting code smells, applying clean refactoring, and managing technical debt.',
      topics: [
        {
          id: 'se-code-review',
          title: 'Constructive Code Reviews & Defect Catching',
          chapterTitle: 'PR Review Mechanics & Nitpick Boundaries',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['Reviewing Architecture vs Style', 'Automated Linting vs Human Focus', 'Actionable Feedback', 'Author PR Hygiene'],
          shortSummary: 'Focus human code reviews on correctness, edge cases, security, and maintainability — letting linters settle formatting automatically.',
          whyImportant: 'Unstructured reviews bikeshedding spacing miss race conditions, null bugs, and missing authorization checks.',
          realWorldUse: 'Writing PR descriptions with verification notes and flagging subtle off-by-one or missing-auth gaps during peer review.',
          explanation: [
            'Peer review catches logic bugs, concurrency hazards, missing authorization guards, and design coupling before code hits production — while spreading codebase familiarity across the team.',
            'Offload indentation, quotes, and import ordering to Prettier/ESLint in CI so human attention stays strictly on semantics, edge cases, and clarity.'
          ],
          howItWorks: 'Authors keep PRs self-reviewed and well-scoped; reviewers verify edge cases, tests, failure modes, and mark optional styling opinions clearly as `[nit]`.',
          syntax: '// Effective review comment:\n// "[blocking] If orders.length === 0, division below yields NaN. Add early guard."',
          keyRules: [
            'Critique the code (`This query lacks tenant_id filter`), never the author (`You forgot...`).',
            'Separate blocking correctness/security defects from optional `[nit]` suggestions.',
            'PR authors should self-review their own diff before requesting team attention.'
          ],
          commonMistakes: [
            'Rubber-stamping 2,000-line PRs with `LGTM` after scrolling for 10 seconds.',
            'Blocking a critical bugfix PR for 2 days over personal variable naming preference.'
          ],
          terminology: [
            { term: 'Blocking Comment', definition: 'Correctness, security, data-loss, or test-gap issue that must resolve before merging.' },
            { term: 'Nit (`[nit]`)', definition: 'Minor non-blocking polish idea left at author discretion to avoid slowing velocity.' },
            { term: 'Bikeshedding', definition: 'Spending disproportionate review energy debating trivial style details instead of core logic.' }
          ],
          code: `function summarizeReview(comments) {
  const blocking = comments.filter(c => c.severity === 'blocking').length;
  return blocking > 0 ? \`CHANGES_REQUESTED(\${blocking})\` : 'APPROVED';
}
console.log(summarizeReview([{ severity: 'nit' }, { severity: 'blocking' }]));`,
          expectedOutput: `CHANGES_REQUESTED(1)`,
          lineByLine: [
            { line: "const blocking = comments.filter(c => c.severity === 'blocking').length;", explanation: 'Separates hard merge blockers from optional polish nits.' }
          ],
          exercise: {
            title: 'PR Diff Size Alert',
            question: 'Flag diffs `> 400` lines as `"SPLIT_PR"`, `> 150` as `"MEDIUM"`, else `"SMALL_IDEAL"`.',
            requirements: ['Categorize PR diff size buckets accurately'],
            starterCode: `function classifyPrSize(lines) {
  // Return size label
}
console.log(classifyPrSize(120), classifyPrSize(250), classifyPrSize(600));`,
            hint: 'Return `lines > 400 ? "SPLIT_PR" : lines > 150 ? "MEDIUM" : "SMALL_IDEAL"`.',
            testCases: [
              { input: '', expectedOutput: 'SMALL_IDEAL MEDIUM SPLIT_PR' }
            ],
            solutionCode: `function classifyPrSize(lines) {
  return lines > 400 ? 'SPLIT_PR' : lines > 150 ? 'MEDIUM' : 'SMALL_IDEAL';
}
console.log(classifyPrSize(120), classifyPrSize(250), classifyPrSize(600));`,
            solutionExplanation: 'Small diffs receive faster, deeper bug-catching reviews.'
          },
          mcqs: [
            { q: 'What should automated linters/formatters handle instead of human code reviewers?', opts: ['Authorization edge cases', 'Semicolons, indentation, and import sorting', 'SQL injection flaws', 'Concurrency deadlocks'], ans: 1, exp: 'CI formatting automation frees human energy for semantics and bugs.' },
            { q: 'Why do >1,500-line PRs fail to catch bugs?', opts: ['Git rejects them', 'Reviewer fatigue leads to skimming and rubber-stamping', 'Too many tests', 'Linters crash'], ans: 1, exp: 'Defect detection rate drops sharply above ~400 lines per PR.' },
            { q: 'How should optional polish suggestions be tagged in review?', opts: ['As P0 incidents', 'Clearly prefixed `[nit]` so the author is not needlessly blocked', 'Reject repository', 'Email CEO'], ans: 1, exp: 'Distinguishing blocking vs non-blocking accelerates safe delivery.' },
            { q: 'Who benefits from reviewing code besides the author?', opts: ['No one', 'The reviewer learns module internals and catches shared edge patterns', 'Only QA', 'Only CI runners'], ans: 1, exp: 'Code review distributes architectural ownership across the whole team.' },
            { q: 'First step before requesting team review on your PR?', opts: ['Delete unit tests', 'Self-review the full diff, explain WHY in the description, and confirm green CI', 'Ping every engineer hourly', 'Squash without testing'], ans: 1, exp: 'Self-review catches stray debug logs and unclear diffs early.' }
          ]
        },
        {
          id: 'se-refactoring-smells',
          title: 'Code Smells, Cyclomatic Complexity & Refactoring Safety',
          chapterTitle: 'Identifying Smells & Safe Refactoring',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Long Parameter Lists', 'Deep Arrow Nesting', 'Guard Clauses', 'Technical Debt Triage'],
          shortSummary: 'Spot maintainability smells like deep nesting, shotgun surgery, and duplicated validation, then simplify cleanly using early returns and extracted pure helpers.',
          whyImportant: 'Unchecked code smells compound every future feature estimate until simple two-line changes trigger unexpected regressions.',
          realWorldUse: 'Flattening a 5-level `if` pyramid into crisp guard clauses with unit-tested pure calculation functions.',
          explanation: [
            'A Code Smell is a structural symptom signaling deeper maintainability risk — such as Long Method, Primitive Obsession, Shotgun Surgery (one rule change edits 9 files), or Divergent Change.',
            'Refactoring strictly changes internal structure WITHOUT altering externally observable behavior. Always ensure tests pass before and after each cleanup step.'
          ],
          howItWorks: 'Flatten conditionals via Guard Clauses (`if (!valid) return;`), replace positional parameter lists `(a, b, c, d, e)` with options objects, and extract cohesive helpers.',
          syntax: '// Smell: nested if pyramid -> Clean: Guard Clauses\nif (!user) return null;\nif (!user.active) return null;\nreturn processUser(user);',
          keyRules: [
            'Never mix huge structural refactoring and complex new feature edits in the exact same commit — separate them cleanly.',
            'Guard clauses keep the happy path at the top indentation level.',
            'Duplicated logic copied 3+ times (`Rule of Three`) merits extraction into a clear shared helper.'
          ],
          commonMistakes: [
            'Dry-ing two unrelated functions prematurely (`wrong abstraction`) just because 3 lines looked briefly similar.',
            'Refactoring legacy code without characterization tests verifying existing behavior.'
          ],
          terminology: [
            { term: 'Guard Clause', definition: 'Early return handling invalid/edge inputs immediately at the top of a function to flatten nesting.' },
            { term: 'Shotgun Surgery', definition: 'Code smell where adding one variant forces scattered edits across many unrelated modules.' },
            { term: 'Characterization Test', definition: 'Test written to lock down actual current behavior of legacy code before refactoring it.' }
          ],
          code: `function calculateShipping(order) {
  if (!order) return 0;
  if (order.isVip) return 0;
  if (order.total >= 50) return 0;
  return 7;
}
console.log(calculateShipping(null), calculateShipping({ total: 20 }), calculateShipping({ total: 60 }));`,
          expectedOutput: `0 7 0`,
          lineByLine: [
            { line: 'if (!order) return 0;', explanation: 'Handles missing input immediately with zero nesting.' },
            { line: 'if (order.total >= 50) return 0;', explanation: 'Each business rule reads linearly down to the default fallback.' }
          ],
          exercise: {
            title: 'Flatten Nested Approval Check',
            question: 'Implement `approveLoan(user)` using clean guard clauses: return `"REJECT_AGE"` if `< 18`, `"REJECT_SCORE"` if `score < 650`, `"REJECT_DEBT"` if `debt > 10000`, else `"APPROVED"`.',
            requirements: ['Check rules sequentially with early returns'],
            starterCode: `function approveLoan(u) {
  // Use flat guard clauses
}
console.log(approveLoan({ age: 25, score: 620, debt: 0 }), approveLoan({ age: 25, score: 720, debt: 500 }));`,
            hint: 'Return each rejection string immediately when its failing condition hits.',
            testCases: [
              { input: '', expectedOutput: 'REJECT_SCORE APPROVED' }
            ],
            solutionCode: `function approveLoan(u) {
  if (u.age < 18) return 'REJECT_AGE';
  if (u.score < 650) return 'REJECT_SCORE';
  if (u.debt > 10000) return 'REJECT_DEBT';
  return 'APPROVED';
}
console.log(approveLoan({ age: 25, score: 620, debt: 0 }), approveLoan({ age: 25, score: 720, debt: 500 }));`,
            solutionExplanation: 'Guard clauses remove deep nested braces and make branch precedence immediately visible.'
          },
          mcqs: [
            { q: 'What distinguishes true Refactoring from rewriting or feature work?', opts: ['Deletes all comments', 'Improves internal code structure without changing external behavior', 'Adds new database columns', 'Skips unit tests'], ans: 1, exp: 'Refactoring preserves observable behavior while improving clarity/modularity.' },
            { q: 'Which refactoring replaces 5 nested `if { if { if { ... } } }` blocks cleanly?', opts: ['Singleton', 'Early-return Guard Clauses', 'Global flags', 'Eval strings'], ans: 1, exp: 'Early returns flatten pyramids and improve readability.' },
            { q: 'What is "Shotgun Surgery"?', opts: ['Single method >100 lines', 'Making one logical change forces small edits across 10 different files', 'Deleting dead CSS', 'Short variable names'], ans: 1, exp: 'Scattered tightly coupled logic multiplies edit risk.' },
            { q: 'Before refactoring messy untested legacy logic, first write:', opts: ['A blog post', 'Characterization tests capturing existing behavior', 'CSS animations', 'SQL views'], ans: 1, exp: 'Regression tests catch accidental behavior shifts.' },
            { q: 'When should you pause before merging two functions into one shared abstraction?', opts: ['Never pause', 'When they only coincide structurally today yet serve unrelated domains likely to diverge', 'When they have 5 tests', 'When inside same file'], ans: 1, exp: 'Prefer duplication over the wrong premature abstraction.' }
          ]
        },
        {
          id: 'se-tdd-mocking-doubles',
          title: 'TDD, Test Doubles (Stubs, Fakes, Spies) & Isolation',
          chapterTitle: 'Test Doubles, Fakes & Deterministic Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Stub vs Mock vs In-Memory Fake', 'Red-Green-Refactor Loop', 'Dependency Injection for Tests', 'Avoiding Over-Mocking'],
          shortSummary: 'Test complex workflows reliably using dependency injection, lightweight in-memory Fakes, and spies without coupling tests tightly to private implementation details.',
          whyImportant: 'Over-mocking every method causes tests to pass even while real SQL queries or serialization fail — whereas zero isolation turns tests slow and brittle.',
          realWorldUse: 'Injecting an `InMemoryMailer` fake into signup services instead of firing real SMTP emails during tests.',
          explanation: [
            'Test Doubles replace slow or side-effecting collaborators (payment APIs, clocks, queues). **Stubs** return canned data; **Spies** record calls for assertions; **Fakes** implement lightweight working versions (e.g., an in-memory map repository).',
            'Prefer Fakes over brittle Mocks asserting exact internal call counts (`verify(repo).find(x).times(1)`), which break whenever valid refactoring optimizes a loop into batch reads.'
          ],
          howItWorks: 'Accept external ports (`clock`, `gateway`) as constructor/function parameters defaulting to production adapters in runtime and simple Fakes in tests.',
          syntax: 'function charge(order, gateway = realStripe, now = Date.now) { ... }',
          keyRules: [
            'Inject `now()` / clock functions instead of testing against live wall-clock timestamps.',
            'Assert outcomes (`user.isVerified === true`, fake outbox contains 1 email) rather than private helper call order.',
            'Keep integration tests running against real containers for SQL/framework boundaries.'
          ],
          commonMistakes: [
            'Mocking the exact module under test — proving zero real logic works.',
            'Testing fragile mock call sequences (`expect(fn).toHaveBeenNthCalledWith(2, ...)`).'
          ],
          terminology: [
            { term: 'In-Memory Fake', definition: 'Working simplified implementation (e.g., Map-backed repo) honoring real interface contracts for tests.' },
            { term: 'Stub', definition: 'Test double returning fixed predetermined responses without real logic.' },
            { term: 'Spy', definition: 'Wrapper capturing arguments and invocation counts to inspect side effects.' }
          ],
          code: `function createFakeMailer() {
  const sent = [];
  return {
    send: (to, sub) => sent.push({ to, sub }),
    count: () => sent.length
  };
}
function registerUser(email, mailer) {
  mailer.send(email, 'Welcome');
  return { email, active: true };
}
const mailer = createFakeMailer();
registerUser('a@b.com', mailer);
console.log('Emails sent:', mailer.count());`,
          expectedOutput: `Emails sent: 1`,
          lineByLine: [
            { line: 'const sent = [];', explanation: 'Captures outbound messages cleanly in memory without touching SMTP networks.' },
            { line: 'function registerUser(email, mailer)', explanation: 'Accepts injected collaboration port so tests verify behavior deterministically.' }
          ],
          exercise: {
            title: 'Clock-Injected Expiry Checker',
            question: 'Write `isTokenExpired(expiresAt, nowFn)` returning `nowFn() >= expiresAt` so tests control time deterministically.',
            requirements: ['Invoke `nowFn` instead of `Date.now()`'],
            starterCode: `function isTokenExpired(expiresAt, nowFn) {
  // Compare nowFn() against expiresAt
}
console.log(isTokenExpired(1000, () => 900), isTokenExpired(1000, () => 1000));`,
            hint: 'Return `nowFn() >= expiresAt`.',
            testCases: [
              { input: '', expectedOutput: 'false true' }
            ],
            solutionCode: `function isTokenExpired(expiresAt, nowFn) {
  return nowFn() >= expiresAt;
}
console.log(isTokenExpired(1000, () => 900), isTokenExpired(1000, () => 1000));`,
            solutionExplanation: 'Clock injection removes `sleep()` delays and midnight flaky failures.'
          },
          mcqs: [
            { q: 'Why prefer lightweight In-Memory Fakes over strict mock call-order assertions?', opts: ['Fakes delete databases', 'Tests assert contract outcomes and keep passing across valid internal refactoring', 'Fakes bypass TypeScript', 'Mocks cannot return booleans'], ans: 1, exp: 'Fakes honor full behavioral contracts without tying tests to private call details.' },
            { q: 'What problem does injecting a `clock` function solve?', opts: ['Makes code run slower', 'Prevents flakiness across timezones, leap years, and `setTimeout` delays in expiry tests', 'Eliminates RAM', 'Disables HTTPS'], ans: 1, exp: 'Controllable timestamps test exact millisecond boundaries instantly.' },
            { q: 'Which double records call arguments while keeping behavior lightweight?', opts: ['Singleton', 'Spy', 'Schema', 'Linter'], ans: 1, exp: 'Spies log invocations for post-action verification.' },
            { q: 'What are the three phases of TDD?', opts: ['Plan-Build-Ship', 'Red (failing test) -> Green (minimal passing code) -> Refactor (clean up)', 'Lint-Deploy-Sleep', 'Write-Commit-Revert'], ans: 1, exp: 'Red-Green-Refactor iterates specification, implementation, and design.' },
            { q: 'What risk occurs if 100% of unit tests mock the DB layer yet zero integration tests exist?', opts: ['CI runs too fast', 'Invalid SQL syntax or missing migrations ship silently to production', 'Code shrinks', 'More types'], ans: 1, exp: 'Real DB integration tests verify actual query execution and constraints.' }
          ]
        },
        {
          id: 'se-clean-architecture-layers',
          title: 'Modular Design, Hexagonal Boundaries & Coupling',
          chapterTitle: 'Hexagonal Ports & Adapters Architecture',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Core Domain Independence', 'Inbound/Outbound Ports', 'Adapter Swappability', 'Circular Dependency Prevention'],
          shortSummary: 'Keep pure business rules isolated from HTTP frameworks, ORMs, and vendor SDKs using Ports & Adapters (Hexagonal Architecture).',
          whyImportant: 'Mixing Express `req`/`res`, Stripe SDK types, and raw SQL inside business rules locks the codebase to one framework and breaks unit tests.',
          realWorldUse: 'Writing a pure `PricingService` receiving plain `Order` objects instead of Express HTTP Request parameters.',
          explanation: [
            'Hexagonal Architecture (Ports & Adapters) puts core domain rules in the center with zero imports from web frameworks, databases, or external SDKs.',
            'Primary Adapters (HTTP routes, CLI commands, Queue consumers) convert incoming transport formats into clean domain calls; Secondary Adapters (PostgresRepo, StripeClient) implement core Port interfaces.'
          ],
          howItWorks: 'Dependencies point strictly INWARD: adapters import core types, while core never imports `express`, `prisma`, or `pg`.',
          syntax: 'HTTP Adapter -> Core UseCase(Port Interface) <- Postgres Adapter',
          keyRules: [
            'Domain use cases must never accept HTTP `req`/`res` objects or return HTTP status codes directly.',
            'Eliminate circular imports (`A -> B -> A`) by extracting shared events or interfaces.',
            'Validate and normalize external payload shapes at the adapter boundary.'
          ],
          commonMistakes: [
            'Passing ORM database models directly out of REST endpoints — exposing password hashes or internal columns.',
            'Over-abstracting single-file scripts into 12 adapter folders with zero complexity.'
          ],
          terminology: [
            { term: 'Hexagonal Architecture', definition: 'Pattern isolating core domain logic behind abstract Port interfaces wired to swappable transport/storage Adapters.' },
            { term: 'Port', definition: 'Interface defined by core business logic specifying what capability it needs (e.g., `SaveOrder`).' },
            { term: 'Circular Dependency', definition: 'Cycle where Module A imports B and B imports A, producing partial initialization bugs.' }
          ],
          code: `// Core Use Case: pure, zero HTTP/SQL dependencies
function completeOrder(orderRepo, orderId) {
  const order = orderRepo.find(orderId);
  if (!order) throw new Error('Missing');
  order.paid = true;
  orderRepo.save(order);
  return order.id;
}
const store = { data: { o1: { id: 'o1', paid: false } }, find(id) { return this.data[id]; }, save(o) { this.data[o.id] = o; } };
console.log(completeOrder(store, 'o1'), store.data.o1.paid);`,
          expectedOutput: `o1 true`,
          lineByLine: [
            { line: 'function completeOrder(orderRepo, orderId)', explanation: 'Core logic accepts an abstract `orderRepo` port regardless of SQL or Map backing.' }
          ],
          exercise: {
            title: 'Detect Circular Module Imports',
            question: 'Given adjacency map `{ A: ["B"], B: ["A"] }`, write `hasCycle(deps)` returning `true` if a cycle exists.',
            requirements: ['Run 3-color DFS (`unvisited=0, visiting=1, done=2`)'],
            starterCode: `function hasCycle(graph) {
  // Return boolean
}
console.log(hasCycle({ A: ['B'], B: ['C'], C: [] }), hasCycle({ A: ['B'], B: ['A'] }));`,
            hint: 'If DFS encounters a neighbor already marked `visiting (1)`, return `true`.',
            testCases: [
              { input: '', expectedOutput: 'false true' }
            ],
            solutionCode: `function hasCycle(graph) {
  const state = {};
  const dfs = u => {
    state[u] = 1;
    for (const v of (graph[u] || [])) {
      if (state[v] === 1) return true;
      if (!state[v] && dfs(v)) return true;
    }
    state[u] = 2;
    return false;
  };
  return Object.keys(graph).some(k => !state[k] && dfs(k));
}
console.log(hasCycle({ A: ['B'], B: ['C'], C: [] }), hasCycle({ A: ['B'], B: ['A'] }));`,
            solutionExplanation: 'Matches CI dependency-cruiser checks detecting module import cycles early.'
          },
          mcqs: [
            { q: 'Which direction must dependencies always point in Hexagonal Architecture?', opts: ['Core imports HTTP frameworks', 'Outer Adapters depend on inner Core Ports; Core stays framework-agnostic', 'SQL depends on CSS', 'Circular imports everywhere'], ans: 1, exp: 'Keeping Core pure preserves testability and framework portability.' },
            { q: 'Why convert raw ORM records into explicit response DTOs at the boundary?', opts: ['Slower queries', 'Prevents leaking internal/sensitive fields (`passwordHash`) or coupling DB schema directly to public APIs', 'Required by HTML5', 'Reduces RAM'], ans: 1, exp: 'Explicit boundary mapping protects security and API evolution.' },
            { q: 'How do circular imports hurt JavaScript/TypeScript bundles?', opts: ['Improves caching', 'Can export `undefined` during module evaluation and block tree-shaking', 'Faster startup', 'Fixes ESLint'], ans: 1, exp: 'Cycles produce subtle partial-initialization errors.' },
            { q: 'Which is a Secondary (Driven) Adapter?', opts: ['CLI command parser', 'PostgreSQL repository implementing `UserStore` port', 'React `<Button>`', 'CSS stylesheet'], ans: 1, exp: 'Driven adapters fulfill backend persistence/notification ports invoked by core.' },
            { q: 'Why avoid over-applying 5 layers of Ports/Adapters to tiny 200-line utilities?', opts: ['Accidental complexity and boilerplate slow simple tools with no swappable seams', 'Breaks Node', 'Forbidden by SemVer', 'Costs CPU'], ans: 0, exp: 'Architectural ceremony must match domain complexity.' }
          ]
        },
        {
          id: 'se-dependency-supply-chain',
          title: 'Dependency Management, Lockfiles & Supply Chain Hygiene',
          chapterTitle: 'Package Management & Supply Chain Safety',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Lockfile Determinism', 'Transitive Dependencies', 'Vulnerability Audits', 'Minimizing Dependency Bloat'],
          shortSummary: 'Manage external dependencies deliberately with lockfiles, minimal transitive footprint, and automated CVE scanning.',
          whyImportant: 'Installing unvetted micro-packages pulls hundreds of transitive dependencies, inflating bundle sizes and exposing build pipelines to supply-chain attacks.',
          realWorldUse: 'Auditing `npm audit`, pinning `package-lock.json` commits, and replacing heavy utility packages with 10-line native JS functions.',
          explanation: [
            'Adding one top-level dependency often installs dozens of hidden transitive packages maintained by unrelated authors. Each adds bundle weight, upgrade friction, and attack surface.',
            'Lockfiles (`package-lock.json`, `pnpm-lock.yaml`, `Cargo.lock`) pin exact cryptographic integrity hashes (`sha512`) so CI, production containers, and teammate laptops install identical bits.'
          ],
          howItWorks: 'Package managers verify tarball SHA hashes stored inside the committed lockfile; CI audits known CVEs and outdated licenses automatically.',
          syntax: 'npm ci   # installs strictly from package-lock.json hashes',
          keyRules: [
            'Always commit lockfiles (`package-lock.json`) for applications.',
            'Never install trivial 5-line helpers (`is-odd`, `left-pad`) as external npm dependencies.',
            'Inspect download stats, maintenance activity, and transitive dependency count before adopting a library.'
          ],
          commonMistakes: [
            'Adding `package-lock.json` to `.gitignore` — builds break unpredictably weeks later.',
            'Running post-install scripts blindly from untrusted registries.'
          ],
          terminology: [
            { term: 'Transitive Dependency', definition: 'Indirect sub-package pulled in automatically by a library you installed.' },
            { term: 'Lockfile Integrity Hash', definition: 'Cryptographic digest verifying downloaded package contents match expected published bytes.' },
            { term: 'Typosquatting', definition: 'Publishing malicious packages named nearly identically to popular libraries (`reqeusts`).' }
          ],
          code: `function countTransitive(tree, root) {
  const seen = new Set();
  const stack = [...(tree[root] || [])];
  while (stack.length) {
    const pkg = stack.pop();
    if (seen.has(pkg)) continue;
    seen.add(pkg);
    stack.push(...(tree[pkg] || []));
  }
  return seen.size;
}
console.log(countTransitive({ app: ['web'], web: ['http', 'mime'], http: ['mime'] }, 'app'));`,
          expectedOutput: `3`,
          lineByLine: [
            { line: 'if (seen.has(pkg)) continue;', explanation: 'Deduplicates shared transitive sub-packages cleanly during traversal.' }
          ],
          exercise: {
            title: 'Block High-Risk CVEs in CI',
            question: 'Return `"BLOCK"` if any dependency report entry has `severity === "critical"` or `severity === "high"`, else `"PASS"`.',
            requirements: ['Scan advisory array severity flags'],
            starterCode: `function auditGate(advisories) {
  // Return 'BLOCK' or 'PASS'
}
console.log(auditGate([{ pkg: 'x', severity: 'low' }]), auditGate([{ pkg: 'y', severity: 'critical' }]));`,
            hint: 'Use `advisories.some(a => a.severity === "critical" || a.severity === "high")`.',
            testCases: [
              { input: '', expectedOutput: 'PASS BLOCK' }
            ],
            solutionCode: `function auditGate(advisories) {
  const fail = advisories.some(a => a.severity === 'critical' || a.severity === 'high');
  return fail ? 'BLOCK' : 'PASS';
}
console.log(auditGate([{ pkg: 'x', severity: 'low' }]), auditGate([{ pkg: 'y', severity: 'critical' }]));`,
            solutionExplanation: 'Prevents known high/critical vulnerability packages from silently shipping.'
          },
          mcqs: [
            { q: 'Why must applications always commit `package-lock.json` / `pnpm-lock.yaml`?', opts: ['Hides bugs', 'Guarantees reproducible builds and exact integrity hashes across all machines and CI', 'Doubles execution speed', 'Removes Node modules'], ans: 1, exp: 'Pinned lockfiles prevent surprise breaking sub-dependency upgrades.' },
            { q: 'What security risk targets developers who mistype package names (`loadsh` instead of `lodash`)?', opts: ['XSS', 'Typosquatting supply-chain attack', 'ARP poisoning', 'Bufferbloat'], ans: 1, exp: 'Attackers register common typos executing malicious install scripts.' },
            { q: 'Why write 8 lines of native `Intl.DateTimeFormat` instead of importing a 60KB legacy date utility?', opts: ['More dependencies look cool', 'Smaller browser bundles, zero transitive CVEs, and native maintenance', 'Slower execution', 'Breaks SemVer'], ans: 1, exp: 'Platform APIs avoid unneeded third-party liability.' },
            { q: 'What is a transitive dependency?', opts: ['A dev-only linter', 'A sub-dependency installed automatically because a library you chose depends on it', 'A deleted branch', 'A database trigger'], ans: 1, exp: 'Each top-level package can drag in dozens of transitive packages.' },
            { q: 'Which flag prevents arbitrary npm lifecycle install scripts during untrusted security audits?', opts: ['`--force`', '`--ignore-scripts`', '`--global`', '`--silent`'], ans: 1, exp: '`--ignore-scripts` stops preinstall/postinstall payloads from running uninspected.' }
          ]
        }
      ]
    },
    {
      id: 'se-m3-observability-ops',
      title: 'Module 3: Observability, Migrations & Release Engineering',
      description: 'Monitor production health with structured logs, distributed traces, SLIs/SLOs, safe database migrations, and canary releases.',
      topics: [
        {
          id: 'se-observability',
          title: 'Structured Logging, Metrics, Traces & SLOs',
          chapterTitle: 'Three Pillars of Observability & Error Budgets',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Logs vs Metrics vs Traces', 'Correlation Request IDs', 'SLI / SLO / Error Budget', 'PII Log Scrubbing'],
          shortSummary: 'Debug distributed failures quickly using JSON structured logs with `requestId` correlation, percentile latency metrics, traces, and SLO alerts.',
          whyImportant: 'Unstructured `console.log("err")` messages without request IDs or latency histograms leave teams blind during partial production slowdowns.',
          realWorldUse: 'Propagating `traceparent` across API -> Worker -> DB and alerting on SLO error-budget burn rate rather than CPU noise.',
          explanation: [
            'Metrics track fast numeric aggregates over time (p99 latency, 5xx error rate); Logs record discrete rich structured events; Distributed Traces stitch spans across services for one end-to-end request.',
            'An SLI (Service Level Indicator) measures real user health (e.g., % requests `<300ms`). An SLO sets the reliability target (`99.9%`), creating a healthy Error Budget before blocking risky feature rollouts.'
          ],
          howItWorks: 'Middleware assigns a correlation ID at ingress, injects it into structured JSON log entries and downstream trace headers, and strips passwords/tokens cleanly.',
          syntax: 'logger.info({ event: "order_created", reqId, userId, durationMs: 42 });',
          keyRules: [
            'Always alert on user-facing symptoms (error budget burn, p99 latency) rather than benign internal CPU spikes.',
            'Scrub tokens, passwords, and raw credit cards BEFORE emitting logs.',
            'Keep metric label cardinality bounded — never put unbounded `userId` or raw `url` paths as Prometheus metric labels!'
          ],
          commonMistakes: [
            'Logging `userId` inside Prometheus metric labels — millions of series crash your time-series database!',
            'Printing unstructured multi-line strings with no `requestId` or duration.'
          ],
          terminology: [
            { term: 'Cardinality Explosion', definition: 'Putting high-uniqueness IDs into metric labels, spawning millions of time series that exhaust monitoring memory.' },
            { term: 'SLI vs SLO', definition: 'SLI is the measured metric (success rate); SLO is the reliability goal (`99.9%` over 30 days).' },
            { term: 'Correlation ID', definition: 'Unique trace token propagated across network boundaries to group all logs of one user request.' }
          ],
          code: `function errorBudgetRemaining(totalReqs, failedReqs, sloTarget = 0.999) {
  const allowedFails = totalReqs * (1 - sloTarget);
  return Math.max(0, Math.round(allowedFails - failedReqs));
}
console.log('Budget left:', errorBudgetRemaining(100000, 35, 0.999));`,
          expectedOutput: `Budget left: 65`,
          lineByLine: [
            { line: 'const allowedFails = totalReqs * (1 - sloTarget);', explanation: 'Calculates total permissible failed requests under a 99.9% reliability target (100 out of 100k).' }
          ],
          exercise: {
            title: 'Log PII Redactor',
            question: 'Clone log object `entry` replacing keys `password` or `token` with `"[REDACTED]"` before JSON serialization.',
            requirements: ['Do not mutate input object', 'Redact secret fields safely'],
            starterCode: `function safeLog(entry) {
  // Return JSON string with password/token redacted
}
console.log(safeLog({ reqId: 'r1', token: 'secret123', status: 200 }));`,
            hint: 'Copy object keys and override `password` / `token` if present.',
            testCases: [
              { input: '', expectedOutput: '{"reqId":"r1","token":"[REDACTED]","status":200}' }
            ],
            solutionCode: `function safeLog(entry) {
  const copy = { ...entry };
  if ('password' in copy) copy.password = '[REDACTED]';
  if ('token' in copy) copy.token = '[REDACTED]';
  return JSON.stringify(copy);
}
console.log(safeLog({ reqId: 'r1', token: 'secret123', status: 200 }));`,
            solutionExplanation: 'Centralized redaction safeguards credentials from leaking into external log aggregators.'
          },
          mcqs: [
            { q: 'Why must unbounded `userId` values NEVER be used as Prometheus metric labels?', opts: ['Violates JSON syntax', 'Causes cardinality explosion generating millions of time series and OOM crashes', 'Breaks TLS', 'Slows DNS'], ans: 1, exp: 'Put `userId` inside structured logs/traces; keep metric labels low-cardinality (`status_class`, `route`).' },
            { q: 'What are the three pillars of observability?', opts: ['HTML, CSS, JS', 'Logs, Metrics, and Distributed Traces', 'Unit, Mock, Spy', 'Git, Docker, SSH'], ans: 1, exp: 'Logs record events, metrics track aggregates, traces follow cross-service spans.' },
            { q: 'With a `99.9%` monthly SLO over 1,000,000 requests, how many failed requests sit in your Error Budget?', opts: ['100', '1,000', '10,000', 'Zero'], ans: 1, exp: '`0.1%` of 1,000,000 allows 1,000 errors.' },
            { q: 'Why track `p95`/`p99` latency instead of only average latency?', opts: ['Means use more memory', 'Averages hide catastrophic slow tail responses experienced by 1–5% of users', 'Faster division', 'Required by SQL'], ans: 1, exp: 'Tail percentiles reveal slow database outliers hidden by fast healthchecks.' },
            { q: 'How do you connect logs from API Gateway -> Worker -> DB for one customer action?', opts: ['Match timestamps manually', 'Propagate a shared `requestId` / `traceparent` header across every hop', 'Restart servers', 'Use global mutex'], ans: 1, exp: 'Correlation IDs filter every span of a request instantly.' }
          ]
        },
        {
          id: 'se-zero-downtime-migrations',
          title: 'Zero-Downtime Database Migrations & Canary Releases',
          chapterTitle: 'Safe Schema Rollouts & Canary Deployments',
          difficulty: 'Advanced',
          estimatedMinutes: 19,
          subtopics: ['Rolling Deploy Compatibility', 'Lock-Free Index Creation', 'Canary Traffic Splitting', 'Instant Rollback Safety'],
          shortSummary: 'Run schema updates and service deploys independently without locking tables or crashing old pods during rolling restarts.',
          whyImportant: 'Dropping a column or acquiring an exclusive table lock mid-deploy crashes active application nodes serving live traffic.',
          realWorldUse: 'Expanding a new column nullable first (`Deploy 1`), dual-writing & backfilling (`Deploy 2`), and dropping old code cleanly (`Deploy 3`).',
          explanation: [
            'During a rolling deployment, Version N and Version N+1 servers talk to the exact same database simultaneously. Every migration must stay backwards-compatible with Version N!',
            'Canary deployments route 1–5% of live traffic onto the new build, checking error rate and p99 latency automatically before shifting 100%.'
          ],
          howItWorks: 'Separate additive schema migrations from code deployments, build indexes `CONCURRENTLY` to avoid locking writes, and revert traffic instantly without destructive rollback scripts.',
          syntax: 'Step 1: ADD COLUMN new_col (nullable) -> Step 2: Dual-write + Backfill -> Step 3: Cutover reads -> Step 4: DROP old_col',
          keyRules: [
            'Never rename or drop an actively read column inside the same deploy that stops reading it.',
            'Keep migrations decoupled from application boot scripts when tables hold millions of rows.',
            'Ensure every deployed build remains cleanly rollback-safe to Version N-1.'
          ],
          commonMistakes: [
            'Running `ALTER TABLE big_users ADD COLUMN tier TEXT NOT NULL` on older DB engines holding full table locks for minutes.',
            'Adding an immediate `DROP COLUMN` causing rolling old pods to crash with `column does not exist`.'
          ],
          terminology: [
            { term: 'Canary Release', definition: 'Shifting a tiny slice of live traffic to a new release to detect errors early before full rollout.' },
            { term: 'Rolling Deployment', definition: 'Replacing server instances sequentially so old and new versions run briefly side by side.' },
            { term: 'Blue-Green Deployment', definition: 'Running two complete idle/active environments and switching router traffic cleanly.' }
          ],
          code: `function canaryDecision(canaryErrRate, baselineErrRate) {
  if (canaryErrRate > baselineErrRate * 2 && canaryErrRate > 0.01) return 'AUTO_ROLLBACK';
  return 'PROMOTE';
}
console.log(canaryDecision(0.004, 0.003), canaryDecision(0.05, 0.005));`,
          expectedOutput: `PROMOTE AUTO_ROLLBACK`,
          lineByLine: [
            { line: 'if (canaryErrRate > baselineErrRate * 2 && canaryErrRate > 0.01)', explanation: 'Triggers automatic rollback when error rate spikes well above stable baseline.' }
          ],
          exercise: {
            title: 'Migration Compatibility Guard',
            question: 'Flag destructive SQL statements containing `DROP COLUMN` or `RENAME COLUMN` as `"UNSAFE_ROLLING"`, else `"SAFE_ADDITIVE"`.',
            requirements: ['Case-insensitive inspection of migration SQL'],
            starterCode: `function lintMigration(sql) {
  // Return 'UNSAFE_ROLLING' or 'SAFE_ADDITIVE'
}
console.log(lintMigration('ALTER TABLE u ADD COLUMN bio TEXT;'), lintMigration('ALTER TABLE u DROP COLUMN age;'));`,
            hint: 'Check `/\\b(DROP|RENAME)\\s+COLUMN\\b/i.test(sql)`.',
            testCases: [
              { input: '', expectedOutput: 'SAFE_ADDITIVE UNSAFE_ROLLING' }
            ],
            solutionCode: `function lintMigration(sql) {
  return /\\b(DROP|RENAME)\\s+COLUMN\\b/i.test(sql) ? 'UNSAFE_ROLLING' : 'SAFE_ADDITIVE';
}
console.log(lintMigration('ALTER TABLE u ADD COLUMN bio TEXT;'), lintMigration('ALTER TABLE u DROP COLUMN age;'));`,
            solutionExplanation: 'Automated CI migration linters catch breaking column drops before production rollouts.'
          },
          mcqs: [
            { q: 'During a rolling deployment, which versions share the live database at the same moment?', opts: ['Only v1', 'Both outgoing vN and incoming vN+1 pods simultaneously', 'Zero pods', 'Only staging pods'], ans: 1, exp: 'Any breaking column drop crashes outgoing vN pods still finishing in-flight requests.' },
            { q: 'Safe multi-step workflow to rename a production column with zero downtime:', opts: ['Single `RENAME COLUMN` deploy', 'Add new column -> Dual-write & backfill -> Switch reads -> Drop old column in final release', 'Truncate table', 'Shut down API 1 hour'], ans: 1, exp: 'Expand-and-Contract keeps both releases compatible cleanly.' },
            { q: 'What is the main advantage of Canary Deployment over all-at-once replacement?', opts: ['No DNS needed', 'Limits initial blast radius to a tiny % of traffic with fast rollback', 'Avoids CI tests', 'Halves database disk usage'], ans: 1, exp: 'Regressions impact 1–5% instead of 100% before automated halt.' },
            { q: 'Why create large PostgreSQL indexes using `CONCURRENTLY`?', opts: ['Skips disk writes', 'Allows ongoing `INSERT`/`UPDATE` writes without holding table locks', 'Ignores NULLs', 'Compresses JSON'], ans: 1, exp: 'Standard `CREATE INDEX` locks writes across the table.' },
            { q: 'Blue-Green deployment achieves instant rollback by:', opts: ['Rebuilding containers', 'Flipping the load balancer route back to the standby Blue environment', 'Dropping schemas', 'Clearing Redis'], ans: 1, exp: 'Standby instances remain warm for sub-second switchback.' }
          ]
        },
        {
          id: 'se-feature-toggles-rollbacks',
          title: 'Resilience Engineering, Graceful Degradation & Kill Switches',
          chapterTitle: 'Kill Switches, Fallbacks & Circuit Safety',
          difficulty: 'Intermediate',
          estimatedMinutes: 17,
          subtopics: ['Dynamic Kill Switches', 'Graceful Feature Shedding', 'Dependency Fallbacks', 'Chaos / Game Days'],
          shortSummary: 'Design non-critical subsystems (recommendations, analytics banners) with instant kill switches so core checkout survives partial outages.',
          whyImportant: 'Treating optional personalization widgets as hard runtime dependencies lets a minor ML outage crash your entire landing page.',
          realWorldUse: 'Turning off expensive recommendation panels via runtime config during Black Friday load spikes.',
          explanation: [
            'Resilience accepts that downstream services eventually fail. **Kill Switches** shut off optional CPU/DB-heavy features immediately in seconds without waiting for a full code redeploy.',
            '**Graceful Degradation** falls back to cached defaults or skips non-essential panels (`recommendations = []`) so primary critical workflows (`Login`, `Checkout`) stay 100% healthy.'
          ],
          howItWorks: 'Wrap non-critical external calls with strict timeouts and fallback handlers gated by dynamic runtime flags.',
          syntax: 'const recs = flags.enableRecs ? await safeWithTimeout(fetchRecs(), []) : [];',
          keyRules: [
            'Never fail primary user login or checkout because an optional analytics/recommendation call threw an error.',
            'Test kill switches and fallbacks regularly — untested fallbacks fail during real emergencies.',
            'Apply strict timeouts (`500ms`) around non-essential downstream requests.'
          ],
          commonMistakes: [
            'Letting an unhandled promise rejection inside non-critical recommendations return HTTP 500 for the whole page.',
            'Hardcoding timeouts of `60s` on secondary widgets, exhausting server worker pools.'
          ],
          terminology: [
            { term: 'Kill Switch', definition: 'Dynamic config toggle disabling non-critical or faulty features immediately at runtime without redeploy.' },
            { term: 'Graceful Degradation', definition: 'Dropping secondary UX features cleanly under failure or overload while keeping core flows alive.' },
            { term: 'Blast Radius', definition: 'Maximum scope of users or subsystems impacted when a single component fails.' }
          ],
          code: `function loadDashboard(flags, fetchRecs) {
  const core = 'ACCOUNT_OK';
  let recs = 'FALLBACK_EMPTY';
  if (flags.recsEnabled) {
    try { recs = fetchRecs(); } catch { recs = 'FALLBACK_DEGRADED'; }
  }
  return \`\${core}|\${recs}\`;
}
console.log(loadDashboard({ recsEnabled: true }, () => { throw new Error('ML down'); }));`,
          expectedOutput: `ACCOUNT_OK|FALLBACK_DEGRADED`,
          lineByLine: [
            { line: "try { recs = fetchRecs(); } catch { recs = 'FALLBACK_DEGRADED'; }", explanation: 'Isolates secondary widget failure so primary dashboard stays online.' }
          ],
          exercise: {
            title: 'Fallback Cascade Resolver',
            question: 'Implement `getPriceWithFallback(liveFn, cachePrice)`: try `liveFn()`, if it throws return `cachePrice`.',
            requirements: ['Catch errors cleanly and serve stale/safe default'],
            starterCode: `function getPriceWithFallback(liveFn, cachePrice) {
  // Return live price or safe fallback
}
console.log(getPriceWithFallback(() => { throw new Error('timeout'); }, 19.99));`,
            hint: 'Wrap `return liveFn();` in `try { ... } catch { return cachePrice; }`.',
            testCases: [
              { input: '', expectedOutput: '19.99' }
            ],
            solutionCode: `function getPriceWithFallback(liveFn, cachePrice) {
  try {
    return liveFn();
  } catch {
    return cachePrice;
  }
}
console.log(getPriceWithFallback(() => { throw new Error('timeout'); }, 19.99));`,
            solutionExplanation: 'Protects storefront availability by falling back gracefully when upstream pricing blips.'
          },
          mcqs: [
            { q: 'Why add runtime Kill Switches around expensive secondary features like live recommendations?', opts: ['Avoids writing CSS', 'Allows instant load shedding in seconds without rebuilding/redeploying code', 'Deletes SQL schemas', 'Bypasses authentication'], ans: 1, exp: 'Runtime toggles rescue overloaded databases within seconds.' },
            { q: 'If the Recommendation Engine times out on a product page, Graceful Degradation means:', opts: ['Return HTTP 500 error page', 'Render product details & Add-to-Cart cleanly using empty or cached recommendations', 'Shutdown the server', 'Clear cookies'], ans: 1, exp: 'Core purchasing must remain isolated from auxiliary failures.' },
            { q: 'What happens to untested emergency fallback paths during a real outage?', opts: ['Always pass', 'Often throw unnoticed bugs because real integration drifted months ago', 'Auto-compile CSS', 'Doubles RPS'], ans: 1, exp: 'Periodic staging fault-injection proves fallbacks actually work.' },
            { q: 'Blast radius refers to:', opts: ['Firewall size', 'How broadly an isolated fault spreads across features or tenants', 'CPU clock speed', 'Disk sector size'], ans: 1, exp: 'Bulkheads and try/catch boundaries shrink blast radius.' },
            { q: 'What timeout suits a secondary non-essential UI badge inside a 300ms target API?', opts: ['30,000ms', 'Tight 100–250ms deadline with immediate fallback', 'Infinite', '10 minutes'], ans: 1, exp: 'Long timeouts on optional calls sabotage overall endpoint latency.' }
          ]
        },
        {
          id: 'se-configuration-secrets',
          title: 'Twelve-Factor Config, Secret Hygiene & Key Rotation',
          chapterTitle: 'Config Management & Zero-Downtime Secret Rotation',
          difficulty: 'Intermediate',
          estimatedMinutes: 17,
          subtopics: ['Code vs Environment Config', 'Fail-Fast Startup Validation', 'Dual-Key Rotation', 'Never Baking Secrets in Images'],
          shortSummary: 'Keep environment settings strictly outside source code, validate required variables on boot, and rotate JWT/API keys with zero user logouts.',
          whyImportant: 'Hardcoding environment hosts or API tokens inside Git repos or Docker image layers turns any repo leak into full compromise.',
          realWorldUse: 'Validating `process.env` schema on startup and accepting both `current` and `previous` verification keys during key rotation.',
          explanation: [
            'The Twelve-Factor App stores environment-varying configuration (`DB_URL`, `STRIPE_KEY`) cleanly in environment variables or secret managers — never inside committed config files or compiled frontend bundles.',
            'Zero-downtime secret rotation uses an overlapping **dual-key window**: add the new verification key first, roll new signatures onto it, wait for old TTLs to drain, then retire the previous key.'
          ],
          howItWorks: 'Validate all env schemas immediately at server boot (`fail-fast`), and support `validKeys = [NEW_KEY, OLD_KEY]` arrays when verifying incoming tokens/webhooks.',
          syntax: 'const validSecrets = [env.NEW_KEY, env.OLD_KEY].filter(Boolean);\nconst ok = validSecrets.some(k => verifyHmac(payload, sig, k));',
          keyRules: [
            'Fail fast at startup if any mandatory secret or invalid URL is missing — never fall back silently to `"dev-secret"` in production!',
            'Never put secret API keys inside `VITE_` or `NEXT_PUBLIC_` browser variables.',
            'Keep overlapping key verification during rotations so valid active sessions do not drop.'
          ],
          commonMistakes: [
            'Writing `const JWT_SECRET = process.env.JWT_SECRET || "default123"` — silent insecure fallback!',
            'Baking `.env` inside `COPY . .` of a production Dockerfile.'
          ],
          terminology: [
            { term: 'Fail-Fast Config Validation', definition: 'Abruptly aborting process startup with a clear error when required env keys are missing or malformed.' },
            { term: 'Dual-Key Rotation', definition: 'Temporarily validating both old and new signing secrets concurrently so live tokens transition without outage.' },
            { term: 'Twelve-Factor Config', definition: 'Principle isolating environment-dependent deployment configuration from immutable application artifacts.' }
          ],
          code: `function verifyWebhook(token, keys) {
  return keys.filter(Boolean).includes(token);
}
console.log(verifyWebhook('key_v1', ['key_v2', 'key_v1']), verifyWebhook('bad', ['key_v2', 'key_v1']));`,
          expectedOutput: `true false`,
          lineByLine: [
            { line: 'keys.filter(Boolean).includes(token)', explanation: 'Accepts either active rotated key seamlessly while ignoring empty slots.' }
          ],
          exercise: {
            title: 'Fail-Fast Env Validator',
            question: 'Write `requireEnv(env, keys)` returning `"READY"` if all keys exist and are non-empty, or throwing `"Missing env: <firstMissing>"`.',
            requirements: ['Check every required key cleanly at boot'],
            starterCode: `function requireEnv(env, keys) {
  // Throw or return 'READY'
}
console.log(requireEnv({ DB_URL: 'pg://', PORT: '80' }, ['DB_URL', 'PORT']));`,
            hint: 'Loop over `keys`; if `!env[k]` throw `new Error("Missing env: " + k)`.',
            testCases: [
              { input: '', expectedOutput: 'READY' }
            ],
            solutionCode: `function requireEnv(env, keys) {
  for (const k of keys) {
    if (!env[k]) throw new Error(\`Missing env: \${k}\`);
  }
  return 'READY';
}
console.log(requireEnv({ DB_URL: 'pg://', PORT: '80' }, ['DB_URL', 'PORT']));`,
            solutionExplanation: 'Prevents misconfigured containers from starting half-broken in production.'
          },
          mcqs: [
            { q: 'Why is `process.env.JWT_SECRET || "secret123"` dangerous in production?', opts: ['Runs slower', 'If ops forgets setting `JWT_SECRET`, the server boots silently signing tokens with a publicly known string', 'Blocks CSS', 'Breaks UTF-8'], ans: 1, exp: 'Production must fail fast rather than silently defaulting to weak credentials.' },
            { q: 'How do you rotate a signing key without instantly invalidating valid in-flight webhooks?', opts: ['Delete old key first', 'Support `[NEW_KEY, OLD_KEY]` verification simultaneously during migration before removing `OLD_KEY`', 'Restart DB', 'Hardcode key in HTML'], ans: 1, exp: 'Dual-key windows bridge active traffic smoothly.' },
            { q: 'Where must `.env` never appear inside a Docker workflow?', opts: ['Runtime host injection', 'Copied inside committed Docker image layers (`COPY . .`)', 'Local dev ignored via `.gitignore`', 'Secret manager'], ans: 1, exp: 'Any layer inside an image registry exposes secrets to anyone pulling the image.' },
            { q: 'Why can browser `VITE_*` / `NEXT_PUBLIC_*` env vars NEVER hold private database credentials?', opts: ['Too short', 'Every public frontend variable is bundled into readable client JavaScript', 'Requires IPv6', 'Deletes localStorage'], ans: 1, exp: 'Frontend JS runs on user devices where secrets are fully inspectable.' },
            { q: 'Twelve-Factor config means the same built artifact can deploy to staging and prod simply by:', opts: ['Rewriting code per server', 'Swapping injected environment variables at runtime', 'Renaming classes', 'Deleting logs'], ans: 1, exp: 'Build once, run across environments via external configuration.' }
          ]
        },
        {
          id: 'se-build-packaging-repro',
          title: 'Reproducible Builds, Containers & Artifact Traceability',
          chapterTitle: 'Immutable Artifacts & Build Provenance',
          difficulty: 'Intermediate',
          estimatedMinutes: 17,
          subtopics: ['Build Once Deploy Many', 'Tagging by Git SHA', 'Immutable Image Digests', 'Source Map Privacy'],
          shortSummary: 'Build one immutable artifact per commit tagged with its Git SHA so staging and production run identical tested bytes.',
          whyImportant: 'Re-running `npm run build` differently for staging vs production risks dependency drift or differing optimization flags breaking live prod.',
          realWorldUse: 'Tagging container builds `registry/app:<git-sha>` and rolling back cleanly to exact immutable SHA digests.',
          explanation: [
            'If QA verifies a staging build and ops compiles production separately later, minor timestamp or transitive differences break parity. Build one tested artifact per Git commit and promote that exact artifact across environments.',
            'Upload production source maps privately to Sentry/error trackers rather than leaving unauthenticated `.map` files open on public CDNs if source privacy matters.'
          ],
          howItWorks: 'CI tags build artifacts with commit SHA + provenance metadata, runs smoke tests against the exact container image, and promotes by digest rather than mutable `:latest` tags.',
          syntax: 'docker build -t app:${GIT_SHA} .\n# Promote app@sha256:abc... from staging -> prod',
          keyRules: [
            'Deploy containers by immutable commit SHA or digest rather than mutable `:latest`.',
            'Keep staging and production builds identical; vary only runtime env configuration.',
            'Generate SBOM / commit version endpoints (`/healthz -> sha`) for rapid release verification.'
          ],
          commonMistakes: [
            'Tagging every release `:latest` and losing track of which commit is currently broken in production.',
            'Compiling TypeScript separately per region instead of promoting one verified bundle.'
          ],
          terminology: [
            { term: 'Immutable Artifact', definition: 'Compiled bundle/container locked by content hash, never edited post-build across deployment stages.' },
            { term: 'Build-Once-Promote', definition: 'Promoting the exact artifact validated in staging into production without rebuilding.' },
            { term: 'Source Map', definition: 'Debug mapping linking minified production stack traces back to original source lines.' }
          ],
          code: `function selectReleaseTag(sha, latestTag = 'latest') {
  return sha && sha.length >= 7 ? \`sha-\${sha.slice(0, 7)}\` : latestTag;
}
console.log(selectReleaseTag('9f3c2a1b8e'));`,
          expectedOutput: `sha-9f3c2a1`,
          lineByLine: [
            { line: '`sha-${sha.slice(0, 7)}`', explanation: 'Binds every deployment artifact deterministically back to the exact tested Git commit.' }
          ],
          exercise: {
            title: 'Artifact Parity Verifier',
            question: 'Write `verifyPromotion(stagingDigest, prodDigest)` returning `"PARITY_OK"` only when both non-empty digests strictly match.',
            requirements: ['Prevent rebuilding mismatch between environments'],
            starterCode: `function verifyPromotion(stagingDigest, prodDigest) {
  // Return 'PARITY_OK' or 'DRIFT_ALERT'
}
console.log(verifyPromotion('sha256:11a', 'sha256:11a'), verifyPromotion('sha256:11a', 'sha256:99b'));`,
            hint: 'Return `stagingDigest && stagingDigest === prodDigest ? "PARITY_OK" : "DRIFT_ALERT"`.',
            testCases: [
              { input: '', expectedOutput: 'PARITY_OK DRIFT_ALERT' }
            ],
            solutionCode: `function verifyPromotion(stagingDigest, prodDigest) {
  return stagingDigest && stagingDigest === prodDigest ? 'PARITY_OK' : 'DRIFT_ALERT';
}
console.log(verifyPromotion('sha256:11a', 'sha256:11a'), verifyPromotion('sha256:11a', 'sha256:99b'));`,
            solutionExplanation: 'Ensures staging-verified bits match live production images.'
          },
          mcqs: [
            { q: 'Why avoid deploying production Kubernetes manifests with image `:latest`?', opts: ['Kubernetes blocks `:latest`', 'Mutable tags hide which commit is running and break predictable rollbacks', 'Uses extra RAM', 'Prevents CSS caching'], ans: 1, exp: 'Git SHAs / SHA256 digests guarantee traceability and clean rollback.' },
            { q: 'What guarantees Build-Once-Promote?', opts: ['Compiling again for prod', 'Promoting the exact tested staging artifact digest to production unchanged', 'Running `git pull` on servers', 'Skipping staging'], ans: 1, exp: 'Identical bytes eliminate build-drift regressions.' },
            { q: 'Why expose `{ version: GIT_SHA }` on `/healthz`?', opts: ['Reveals secrets', 'Lets on-call confirm immediately whether an automated rollout actually landed on live pods', 'Speeds up DB queries', 'Compresses HTML'], ans: 1, exp: 'Fast deployment verification narrows triage time instantly.' },
            { q: 'Where should proprietary production JS source maps be uploaded instead of open public CDNs?', opts: ['Deleted entirely', 'Private authenticated error-tracking storage (Sentry/Datadog) matched by release SHA', 'HTML comments', 'Cookies'], ans: 1, exp: 'Provides readable stack traces cleanly without publishing full source trees.' },
            { q: 'Running `git pull && npm install` directly on live prod VMs violates:', opts: ['JSON schema', 'Immutable artifact builds and reproducible rollbacks', 'SemVer', 'HTTP/2'], ans: 1, exp: 'Builds can diverge per VM and break cleanly mid-deploy.' }
          ]
        }
      ]
    },
    {
      id: 'se-m4-architecture-incidents',
      title: 'Module 4: ADRs, Incident Response & Postmortems',
      description: 'Document key architectural decisions, run calm incident command workflows, author blameless postmortems, and balance tech debt pragmatically.',
      topics: [
        {
          id: 'se-adrs-postmortems',
          title: 'ADRs, Blameless Postmortems & Root-Cause Action Items',
          chapterTitle: 'ADRs & Blameless Postmortems',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Architecture Decision Records', '5-Whys System Focus', 'Blameless Culture', 'Timebound Follow-Up Actions'],
          shortSummary: 'Capture architectural tradeoffs in lightweight ADRs and turn production outages into systemic safeguards via blameless postmortems.',
          whyImportant: 'Blaming individuals during incidents drives engineers to hide mistakes — whereas fixing missing guardrails prevents entire failure classes permanently.',
          realWorldUse: 'Writing a 1-page ADR for choosing Redis Streams over Kafka and turning a bad migration outage into a CI lint rule.',
          explanation: [
            'An Architecture Decision Record (ADR) documents one significant technical choice in 1 page: Context, Options Considered, Decision, and Tradeoffs/Consequences. Future engineers learn *why* constraints exist before blindly undoing them.',
            'Blameless Postmortems dissect timeline events and contributing systemic gaps ("Why did CI allow an unsafe migration?") instead of blaming the person who pressed deploy.'
          ],
          howItWorks: 'During incidents: Mitigate user pain FIRST (`rollback/kill switch`), record timeline objectively, then write specific owner-assigned action items preventing recurrence.',
          syntax: '# ADR-014: Queue Choice\nStatus: Accepted\nContext: 500 jobs/s peak...\nDecision: Redis Streams\nConsequences: Simpler ops; revisit >20k/s.',
          keyRules: [
            'Mitigate first during active outages; conduct deep forensic analysis AFTER traffic stabilizes.',
            'Action items must fix processes/automation ("add CI lint check"), never "be more careful next time".',
            'Keep ADRs immutable once superseded — append a new ADR referencing the old one.'
          ],
          commonMistakes: [
            'Ending postmortems with vague advice like "Remind devs to test carefully" with zero automation.',
            'Editing old accepted ADRs secretly instead of adding an updated superseding ADR.'
          ],
          terminology: [
            { term: 'ADR (Architecture Decision Record)', definition: 'Short Markdown doc capturing context, decision, alternatives, and consequences of a key architecture choice.' },
            { term: 'Blameless Postmortem', definition: 'Structured incident analysis improving automated guardrails and system design without punishing good-faith engineers.' },
            { term: 'MTTR (Mean Time to Recovery)', definition: 'Average elapsed time from incident detection until healthy service restoration.' }
          ],
          code: `function validateActionItems(items) {
  return items.filter(it => !it.owner || !it.preventiveFix).map(it => it.title);
}
console.log(JSON.stringify(validateActionItems([
  { title: 'Add CI migration check', owner: 'alex', preventiveFix: true },
  { title: 'Be more careful', owner: '', preventiveFix: false }
])));`,
          expectedOutput: `["Be more careful"]`,
          lineByLine: [
            { line: 'items.filter(it => !it.owner || !it.preventiveFix)', explanation: 'Rejects unowned vague promises in favor of concrete technical guardrails.' }
          ],
          exercise: {
            title: 'Incident MTTR Calculator',
            question: 'Given `incidents = [{ detectMin: 10, resolveMin: 25 }, { detectMin: 50, resolveMin: 65 }]`, return integer average MTTR in minutes (`15`).',
            requirements: ['Compute average `(resolveMin - detectMin)` across incidents'],
            starterCode: `function avgMttr(incidents) {
  // Return integer mean recovery minutes
}
console.log(avgMttr([{ detectMin: 10, resolveMin: 25 }, { detectMin: 50, resolveMin: 65 }]));`,
            hint: 'Sum `(i.resolveMin - i.detectMin)` and divide by `incidents.length`.',
            testCases: [
              { input: '', expectedOutput: '15' }
            ],
            solutionCode: `function avgMttr(incidents) {
  const total = incidents.reduce((s, i) => s + (i.resolveMin - i.detectMin), 0);
  return Math.round(total / incidents.length);
}
console.log(avgMttr([{ detectMin: 10, resolveMin: 25 }, { detectMin: 50, resolveMin: 65 }]));`,
            solutionExplanation: 'Tracks recovery speed gains from better runbooks and automated rollbacks.'
          },
          mcqs: [
            { q: 'Why must postmortems be strictly blameless toward good-faith engineers?', opts: ['Skips action items', 'Psychological safety surfaces true root causes while fixing system/CI gaps so mistakes cannot repeat', 'Hides outage metrics', 'Avoids writing tests'], ans: 1, exp: 'Fixing system guardrails scales reliability; blaming hides signals.' },
            { q: 'What is the #1 priority in minute 1 of a P0 outage?', opts: ['Write the postmortem first', 'Mitigate customer impact cleanly (rollback, kill switch, failover)', 'Refactor clean architecture', 'Hold a sprint retro'], ans: 1, exp: 'Restore user health first before deep forensic investigation.' },
            { q: 'Which postmortem action item actually reduces future outages?', opts: ['"Dev team should try harder"', 'Add automated CI guard preventing unindexed `DROP COLUMN` and assign an owner/due date', 'Delete Slack channel', 'Turn off monitoring'], ans: 1, exp: 'Systemic automation beats human memory under fatigue.' },
            { q: 'What does an Architecture Decision Record (ADR) preserve?', opts: ['SQL passwords', 'Context, rejected alternatives, final choice, and expected tradeoffs at decision time', 'CSS colors', 'Unit test outputs'], ans: 1, exp: 'Prevents future teams from blindly repeating rejected designs.' },
            { q: 'When a later architecture supersedes an older ADR, best practice is:', opts: ['Delete old file silently', 'Mark old ADR `Superseded by ADR-025` and write the new ADR', 'Rename variables', 'Comment out code'], ans: 1, exp: 'Preserves full architectural reasoning history.' }
          ]
        },
        {
          id: 'se-technical-debt-triage',
          title: 'Technical Debt Economics, Boy Scout Rule & Rewrites',
          chapterTitle: 'Managing Tech Debt & Incremental Cleanup',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Intentional vs Reckless Debt', 'Interest Rate by Touch Frequency', 'Why Big-Bang Rewrites Fail'],
          shortSummary: 'Prioritize paying down technical debt strictly in high-churn revenue paths instead of wasting sprints polishing static untouched code — and avoid big-bang rewrites.',
          whyImportant: 'Messy code inside a module modified daily incurs crippling interest, whereas legacy code touched once every two years costs almost zero.',
          realWorldUse: 'Intersecting Git file-change frequency (`hotspots`) against cyclomatic complexity to rank quarterly refactoring targets.',
          explanation: [
            'Not all messy code deserves refactoring today: Technical Debt only compounds interest when engineers repeatedly modify, debug, or trip over that file (`change frequency * friction`).',
            'Big-bang "throw everything away and rewrite from scratch" projects consistently underestimate hidden legacy edge cases and stall feature delivery for a year. Incremental Strangler upgrades win reliably.'
          ],
          howItWorks: 'Rank cleanup candidates by `(commitsPerMonth * bugFixCount)`, applying small incremental improvements (Boy Scout Rule) whenever touching high-churn modules.',
          syntax: 'TechDebtPriority = ChurnFrequency * DefectDensity',
          keyRules: [
            'Spend refactoring budget on high-churn active modules, not stable legacy folders nobody edits.',
            'Leave touched files slightly cleaner than you found them (`Boy Scout Rule`) with safe tests.',
            'Replace legacy engines via incremental Strangler boundaries rather than multi-month freeze rewrites.'
          ],
          commonMistakes: [
            'Spending two sprints refactoring an isolated internal tool with zero upcoming feature work.',
            'Attempting a complete greenfield rewrite while still patching bugs in the live legacy app.'
          ],
          terminology: [
            { term: 'Code Hotspot', definition: 'Module exhibiting both high complexity and frequent recent commits/bugfixes.' },
            { term: 'Boy Scout Rule', definition: 'Habit of making tiny local clarity/test improvements whenever editing a file for scheduled work.' },
            { term: 'Second-System Effect', definition: 'Over-engineering a rewrite trying to fix every minor flaw at once, stalling delivery.' }
          ],
          code: `function rankHotspots(files) {
  return [...files]
    .map(f => ({ name: f.name, score: f.commits * f.bugs }))
    .sort((a, b) => b.score - a.score)
    .map(x => \`\${x.name}:\${x.score}\`);
}
console.log(rankHotspots([{ name: 'billing.ts', commits: 12, bugs: 4 }, { name: 'footer.tsx', commits: 1, bugs: 1 }]).join(','));`,
          expectedOutput: `billing.ts:48,footer.tsx:1`,
          lineByLine: [
            { line: 'score: f.commits * f.bugs', explanation: 'Targets refactoring strictly where churn and defects intersect.' }
          ],
          exercise: {
            title: 'Debt Paydown Filter',
            question: 'Return sorted names of modules where `monthlyEdits >= 5` AND `complexity >= 10`.',
            requirements: ['Filter active high-complexity hotspots only'],
            starterCode: `function pickTargets(modules) {
  // Return sorted module names matching criteria
}
console.log(pickTargets([{ name: 'auth', monthlyEdits: 8, complexity: 14 }, { name: 'legacyPrint', monthlyEdits: 0, complexity: 30 }]).join(','));`,
            hint: 'Filter `m.monthlyEdits >= 5 && m.complexity >= 10` and map names sorted.',
            testCases: [
              { input: '', expectedOutput: 'auth' }
            ],
            solutionCode: `function pickTargets(modules) {
  return modules
    .filter(m => m.monthlyEdits >= 5 && m.complexity >= 10)
    .map(m => m.name)
    .sort();
}
console.log(pickTargets([{ name: 'auth', monthlyEdits: 8, complexity: 14 }, { name: 'legacyPrint', monthlyEdits: 0, complexity: 30 }]).join(','));`,
            solutionExplanation: 'Demonstrates prioritizing cleanup by real edit interest instead of static code complexity alone.'
          },
          mcqs: [
            { q: 'Between two messy 500-line files, which one should be refactored FIRST?', opts: ['One untouched for 3 years', 'The billing module edited 15 times this quarter with frequent regressions (Hotspot)', 'Alphabetically first file', 'Smallest CSS file'], ans: 1, exp: 'Tech debt interest accrues proportionally to how often teams edit and trip over it.' },
            { q: 'Why do big-bang rewrites ("stop everything for 9 months") frequently fail?', opts: ['Too fast', 'Old production holds undocumented bugfixes/edge cases while new specs drift mid-flight', 'Git forbids new repos', 'Browsers crash'], ans: 1, exp: 'Incremental Strangler migration avoids missing implicit production rules.' },
            { q: 'What is "deliberate, prudent technical debt"?', opts: ['No tests forever', 'Shipping an MVP behind clean isolated boundaries knowing exact follow-up cleanup scope', 'Committing secrets', 'Disabling TLS'], ans: 1, exp: 'Conscious short-term trade-offs with containment plans support speed safely.' },
            { q: 'How does the Boy Scout Rule keep codebases healthy without huge rewrite sprints?', opts: ['Deletes docs', 'Small steady clarity & test additions whenever touching active files', 'Rewrites CSS weekly', 'Forces pair programming 100%'], ans: 1, exp: 'Continuous micro-maintenance keeps entropy low.' },
            { q: 'Which metric combination reliably highlights refactoring ROI in Git repositories?', opts: ['Author age * line color', 'File churn frequency * complexity/bug count', 'File creation year', 'Tab size'], ans: 1, exp: 'Hotspots combine churn and complexity.' }
          ]
        },
        {
          id: 'se-security-sdlc-practices',
          title: 'Secure SDLC: Threat Modeling, Static Analysis & Audits',
          chapterTitle: 'Shift-Left Security in Engineering Workflows',
          difficulty: 'Intermediate',
          estimatedMinutes: 17,
          subtopics: ['STRIDE Threat Modeling', 'SAST vs DAST Scanners', 'Least-Privilege CI Tokens', 'Dependency Review'],
          shortSummary: 'Catch security flaws during design reviews and CI pipelines using lightweight STRIDE threat modeling, SAST checks, and least-privilege permissions.',
          whyImportant: 'Finding an IDOR or SQL injection vulnerability after production launch costs vastly more than catching it in PR review.',
          realWorldUse: 'Running Semgrep/CodeQL checks on pull requests and restricting GitHub Actions `GITHUB_TOKEN` permissions to read-only.',
          explanation: [
            'Shift-Left Security integrates threat review right into technical specs rather than treating security as a final pre-launch gate. Ask four questions: What are we building? What can go wrong (STRIDE)? How do we mitigate it? Did our checks pass?',
            'Combine SAST (static AST scanning source code in PRs) with DAST (probing running staging endpoints) and tightly scoped CI runner tokens.'
          ],
          howItWorks: 'Add minimal threat sections to design docs, enforce `permissions: contents: read` on workflows, and verify auth boundaries with automated negative unit tests.',
          syntax: '# GitHub Actions Least Privilege\npermissions:\n  contents: read\n  pull-requests: write',
          keyRules: [
            'Every protected endpoint needs an automated negative test proving unauthorized users get `401`/`403`.',
            'Scope CI runner credentials strictly to minimum required actions.',
            'Run threat modeling whenever adding auth flows, file uploads, payments, or webhook parsers.'
          ],
          commonMistakes: [
            'Testing only happy-path `200 OK` calls on API endpoints and forgetting negative authorization tests.',
            'Granting admin deploy keys to third-party PR preview workflows triggered by external forks.'
          ],
          terminology: [
            { term: 'STRIDE', definition: 'Threat categories: Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege.' },
            { term: 'SAST', definition: 'Static Application Security Testing scanning source/AST patterns without executing code.' },
            { term: 'Shift-Left', definition: 'Detecting defects and security gaps early in design and PR pipelines rather than post-deploy.' }
          ],
          code: `function runAuthzTestSuite(cases) {
  const failed = cases.filter(c => c.expected !== c.actual);
  return failed.length === 0 ? 'AUTHZ_VERIFIED' : \`VULNERABLE:\${failed.map(f => f.name).join(',')}\`;
}
console.log(runAuthzTestSuite([
  { name: 'adminRouteAsGuest', expected: 403, actual: 403 },
  { name: 'deleteOtherOrder', expected: 403, actual: 200 }
]));`,
          expectedOutput: `VULNERABLE:deleteOtherOrder`,
          lineByLine: [
            { line: 'cases.filter(c => c.expected !== c.actual)', explanation: 'Automated negative tests verify horizontal and vertical access controls on every build.' }
          ],
          exercise: {
            title: 'CI Least-Privilege Linter',
            question: 'Flag CI workflows whose `permissions` equal `"write-all"` or expose `"secrets"` on `pull_request_target` as `"RISKY_CI"`, else `"SAFE_CI"`.',
            requirements: ['Detect overly permissive CI patterns'],
            starterCode: `function checkCiRisk(cfg) {
  // Return 'RISKY_CI' or 'SAFE_CI'
}
console.log(checkCiRisk({ perms: 'read', event: 'pull_request' }), checkCiRisk({ perms: 'write-all', event: 'push' }));`,
            hint: 'Return `(cfg.perms === "write-all" || cfg.event === "pull_request_target") ? "RISKY_CI" : "SAFE_CI"`.',
            testCases: [
              { input: '', expectedOutput: 'SAFE_CI RISKY_CI' }
            ],
            solutionCode: `function checkCiRisk(cfg) {
  return cfg.perms === 'write-all' || cfg.event === 'pull_request_target' ? 'RISKY_CI' : 'SAFE_CI';
}
console.log(checkCiRisk({ perms: 'read', event: 'pull_request' }), checkCiRisk({ perms: 'write-all', event: 'push' }));`,
            solutionExplanation: 'Prevents external pull requests from abusing elevated workflow permissions.'
          },
          mcqs: [
            { q: 'What is the most reliable automated way to prevent IDOR/authorization regressions?', opts: ['Add HTML comments', 'Automated negative integration tests verifying User B gets 403 accessing User A resources', 'Shrink CSS', 'Disable cookies'], ans: 1, exp: 'Negative access tests break CI immediately if someone drops an ownership check.' },
            { q: 'What does SAST analyze?', opts: ['Live encrypted TLS traffic', 'Source code and syntax trees statically before deployment', 'Database CPU metrics', 'Firewall ARP tables'], ans: 1, exp: 'SAST inspects static source patterns for taint flows and risky sinks.' },
            { q: 'Which letter in STRIDE stands for unauthorized privilege escalation?', opts: ['S (Spoofing)', 'E (Elevation of Privilege)', 'T (Tampering)', 'R (Repudiation)'], ans: 1, exp: 'E stands for gaining higher permissions than authorized.' },
            { q: 'Why restrict CI `GITHUB_TOKEN` default permissions to `read`?', opts: ['Makes builds faster', 'Limits blast radius if a dependency or third-party action is compromised', 'Enables force push', 'Deletes cache'], ans: 1, exp: 'Least-privilege CI tokens cannot silently push malicious tags or alter releases.' },
            { q: 'When should lightweight threat modeling happen?', opts: ['Only after an incident', 'During design review before coding new auth, upload, or payment surfaces', 'Never', 'In CSS files'], ans: 1, exp: 'Early threat discovery fixes root assumptions cleanly.' }
          ]
        },
        {
          id: 'se-performance-profiling',
          title: 'Empirical Performance Profiling, Flamegraphs & SLAs',
          chapterTitle: 'Measure Before Optimizing & Flamegraphs',
          difficulty: 'Intermediate',
          estimatedMinutes: 17,
          subtopics: ['Measure First Rule', 'CPU Flamegraphs', 'Memory Leak Heap Snapshots', 'N+1 Latency Budgets'],
          shortSummary: 'Eliminate guesswork performance tuning by capturing CPU flamegraphs and heap diffs under realistic workloads before optimizing hot paths.',
          whyImportant: 'Developers waste days micro-optimizing code accounting for 0.2% of runtime while an unindexed DB query or redundant re-render consumes 85%.',
          realWorldUse: 'Reading Node/browser flamegraphs to spot wide `JSON.parse` or synchronous regex backtracking towers.',
          explanation: [
            'Intuition often misses real bottlenecks (Amdahl’s Law: speeding up a 5% step by 10x improves total latency by <5%). Always capture profiles under representative payloads first.',
            'Flamegraphs stack function call frames vertically (`depth`) while bar **width** shows total CPU time spent inside that frame and its children — wide flat plateaus spotlight real hotspots immediately.'
          ],
          howItWorks: 'Sample call stacks cleanly in staging, identify top self-time frames, apply targeted fixes (index, batch, cache), and verify p95 regression delta before/after.',
          syntax: '// Flamegraph reading: width = CPU time, plateau = leaf bottleneck',
          keyRules: [
            'Optimize strictly with before/after benchmarks under identical realistic input sizes.',
            'Compare two memory heap snapshots taken between repeated iterations to confirm garbage-collection leaks.',
            'Avoid premature micro-optimizations that destroy code clarity for sub-microsecond gains.'
          ],
          commonMistakes: [
            'Benchmarking V8 JS loops using tiny fixed constants that the JIT compiler optimizes completely away.',
            'Ignoring wide I/O wait stalls while obsessing over array map vs `for` loop.'
          ],
          terminology: [
            { term: 'Flamegraph', definition: 'Hierarchical CPU/allocation profile chart where horizontal bar width represents sampled time share.' },
            { term: 'Amdahl’s Law', definition: 'Maximum overall speedup from optimizing one part is bounded by the fraction of total time that part originally took.' },
            { term: 'Heap Retention', definition: 'Unreachable-to-domain objects still held alive by forgotten closures, listeners, or unbounded caches.' }
          ],
          code: `function amdahlsSpeedup(fractionOptimized, factor) {
  const overall = 1 / ((1 - fractionOptimized) + fractionOptimized / factor);
  return Number(overall.toFixed(2));
}
console.log('Optimize 10% x10:', amdahlsSpeedup(0.1, 10), 'Optimize 80% x5:', amdahlsSpeedup(0.8, 5));`,
          expectedOutput: `Optimize 10% x10: 1.1 Optimize 80% x5: 2.78`,
          lineByLine: [
            { line: '1 / ((1 - fractionOptimized) + fractionOptimized / factor)', explanation: 'Applies Amdahl’s Law showing why profiling finds high-leverage bottlenecks first.' }
          ],
          exercise: {
            title: 'Detect Heap Leak Trend',
            question: 'Given post-GC heap snapshots in MB (`[40, 52, 65, 79]`), return `"LEAK_SUSPECTED"` if strictly increasing every step and growth `>= 20` MB, else `"STABLE"`.',
            requirements: ['Check monotonic growth and threshold across GC cycles'],
            starterCode: `function detectLeak(snapshots) {
  // Return 'LEAK_SUSPECTED' or 'STABLE'
}
console.log(detectLeak([40, 52, 65, 79]), detectLeak([40, 48, 41, 43]));`,
            hint: 'Verify `s[i] > s[i-1]` for all `i` and `last - first >= 20`.',
            testCases: [
              { input: '', expectedOutput: 'LEAK_SUSPECTED STABLE' }
            ],
            solutionCode: `function detectLeak(snapshots) {
  let inc = true;
  for (let i = 1; i < snapshots.length; i++) {
    if (snapshots[i] <= snapshots[i - 1]) inc = false;
  }
  return inc && snapshots[snapshots.length - 1] - snapshots[0] >= 20 ? 'LEAK_SUSPECTED' : 'STABLE';
}
console.log(detectLeak([40, 52, 65, 79]), detectLeak([40, 48, 41, 43]));`,
            solutionExplanation: 'Sawtooth post-GC memory is normal; monotonically rising post-GC baselines expose real leaks.'
          },
          mcqs: [
            { q: 'On a CPU flamegraph, what does a very wide horizontal bar plateau indicate?', opts: ['High recursion only', 'A hot function spending large aggregate CPU time on the sampled stack', 'Low RAM', 'Network DNS cache'], ans: 1, exp: 'Bar width directly encodes total sampled time share.' },
            { q: 'According to Amdahl’s Law, making a helper that takes 5% of total runtime infinitely fast yields at best:', opts: ['50x speedup', '~5.3% overall improvement', '2x speedup', 'Zero latency'], ans: 1, exp: '95% of runtime remains untouched in unoptimized paths.' },
            { q: 'Why verify memory leaks using THREE post-GC heap snapshots (`Run1 -> GC -> Snap1 -> Run2 -> GC -> Snap2`)?', opts: ['Looks prettier', 'Normal sawtooth allocations clear on GC; true leaks grow monotonically across post-GC baselines', 'Skips V8 JIT', 'Halves file size'], ans: 1, exp: 'Post-GC deltas isolate genuinely retained objects.' },
            { q: 'First rule of engineering performance work:', opts: ['Rewrite everything in C immediately', 'Profile realistic workloads first to locate true bottlenecks before optimizing', 'Remove comments', 'Delete error checks'], ans: 1, exp: 'Empirical measurement focuses effort where impact lives.' },
            { q: 'What commonly causes JavaScript memory leaks in long-lived servers?', opts: ['Pure functions', 'Global event listeners or unbounded module Maps caching every user request forever', 'Small const strings', 'Early returns'], ans: 1, exp: 'Missing TTLs/unsubscribes retain closures indefinitely.' }
          ]
        }
      ]
    },
    {
      id: 'se-m5-projects-interview',
      title: 'Module 5: Engineering Projects & Senior Interview Readiness',
      description: 'Apply software engineering discipline to end-to-end engineering workflows, release checklists, and behavioral architecture interviews.',
      topics: [
        {
          id: 'se-proj-release-gate',
          title: 'Project: Automated Release Readiness Auditor',
          chapterTitle: 'Capstone: Multi-Gate Release Evaluator',
          difficulty: 'Intermediate',
          estimatedMinutes: 22,
          subtopics: ['Combined Quality Gates', 'Canary + Rollback Policy', 'Audit Scorecards'],
          shortSummary: 'Build a release readiness evaluator scoring CI tests, SemVer compatibility, migration safety, and SLO error budgets before promoting code.',
          whyImportant: 'Automating release governance prevents fatigued Friday human errors from bypassing critical staging checks.',
          realWorldUse: 'Go/no-go deployment gates inside enterprise GitHub Actions release workflows.',
          explanation: [
            'Production teams combine multiple independent signals before cutting a release: unit/integration pass status, clean migration lints, valid error budget availability, and clean dependency CVE scans.',
            'Codifying these checks inside one auditable gate keeps shipping fast on healthy days while halting risky pushes automatically.'
          ],
          howItWorks: 'Collect structured gate outcomes, accumulate concrete blocking reasons for developer actionability, and return either `RELEASE_GO` or exact blocker diagnostics.',
          syntax: 'evaluateRelease({ ciOk, cveFree, migrationSafe, budgetOk })',
          keyRules: [
            'Output explicit human-readable reasons for every rejected gate so authors know exact fixes immediately.',
            'Never silently swallow partial failures.'
          ],
          commonMistakes: [
            'Returning boolean `false` with zero explanation telling developers which gate failed.'
          ],
          terminology: [
            { term: 'Deployment Gate', definition: 'Automated multi-signal verification blocking unsafe releases from reaching production.' },
            { term: 'Release Audit Log', definition: 'Immutable check record linking who promoted which SHA when.' }
          ],
          code: `function evaluateRelease(g) {
  const blockers = [];
  if (!g.ciOk) blockers.push('ci');
  if (!g.cveFree) blockers.push('security');
  if (!g.migrationSafe) blockers.push('migration');
  if (!g.budgetOk) blockers.push('error_budget');
  return blockers.length ? \`BLOCKED:\${blockers.join(',')}\` : 'RELEASE_GO';
}
console.log(evaluateRelease({ ciOk: true, cveFree: true, migrationSafe: true, budgetOk: true }));
console.log(evaluateRelease({ ciOk: true, cveFree: false, migrationSafe: true, budgetOk: false }));`,
          expectedOutput: `RELEASE_GO
BLOCKED:security,error_budget`,
          lineByLine: [
            { line: 'return blockers.length ? `BLOCKED:${blockers.join(",")}` : "RELEASE_GO";', explanation: 'Aggregates every failing gate cleanly instead of hiding downstream failures.' }
          ],
          exercise: {
            title: 'SLO Freeze Enforcer',
            question: 'Allow `"FEATURE"` releases only if `budgetPct > 0`, while `"HOTFIX"` or `"ROLLBACK"` deploy anytime.',
            requirements: ['Protect reliability while keeping emergency fixes unblocked'],
            starterCode: `function gateByType(deployType, budgetPct) {
  // Return 'ALLOW' or 'FREEZE'
}
console.log(gateByType('FEATURE', 0), gateByType('HOTFIX', 0));`,
            hint: 'Return `(deployType === "FEATURE" && budgetPct <= 0) ? "FREEZE" : "ALLOW"`.',
            testCases: [
              { input: '', expectedOutput: 'FREEZE ALLOW' }
            ],
            solutionCode: `function gateByType(deployType, budgetPct) {
  return deployType === 'FEATURE' && budgetPct <= 0 ? 'FREEZE' : 'ALLOW';
}
console.log(gateByType('FEATURE', 0), gateByType('HOTFIX', 0));`,
            solutionExplanation: 'Preserves incident mitigation speed when error budgets freeze risky features.'
          },
          mcqs: [
            { q: 'When an SLO error budget hits 0%, what type of deploy must STILL remain unblocked?', opts: ['New experimental UI banners', 'Critical security hotfixes and rollbacks restoring stability', 'Big-bang rewrites', 'Schema drops'], ans: 1, exp: 'Freezes halt new feature risk, never reliability repairs.' },
            { q: 'Why collect ALL failing gate names instead of throwing at the very first gate inside a release summary?', opts: ['Uses more CPU', 'Gives developers the full blocker checklist in one CI run', 'Bypasses SemVer', 'Skips logging'], ans: 1, exp: 'Saves extra round-trips re-running pipelines one error at a time.' },
            { q: 'Which artifact makes post-deploy auditability bulletproof?', opts: ['Anonymous FTP zip', 'Immutable SHA digest + signed CI gate log', 'Manual Slack message', 'Local timestamp'], ans: 1, exp: 'Ties live bits directly back to verified commits.' },
            { q: 'Why separate rollback paths from normal feature build steps?', opts: ['Doubles CI cost', 'Rollbacks must re-point traffic within seconds using pre-built artifacts, not wait 15 minutes for fresh compiles', 'Blocks DNS', 'Requires NoSQL'], ans: 1, exp: 'Fast rollback minimizes MTTR.' },
            { q: 'Automated deployment gates improve developer speed by:', opts: ['Removing manual checklist anxiety and catching defects before users see them', 'Making PRs 2,000 lines', 'Skipping unit tests', 'Hiding logs'], ans: 0, exp: 'Confidence accelerates routine shipping.' }
          ]
        },
        {
          id: 'se-proj-feature-flag-evaluator',
          title: 'Project: Deterministic Percentage Rollout & Kill-Switch Engine',
          chapterTitle: 'Capstone: Deterministic Flag Evaluator',
          difficulty: 'Intermediate',
          estimatedMinutes: 22,
          subtopics: ['Deterministic Bucketing', 'Sticky Cohort Hashing', 'Kill-Switch Override'],
          shortSummary: 'Implement a production-grade feature flag evaluator guaranteeing sticky deterministic % rollouts per `userId` with instant global kill switches.',
          whyImportant: 'Random `Math.random() < 0.1` flags flicker users in and out of UI experiences on every page refresh.',
          realWorldUse: 'Rolling out redesigned checkout pages cleanly to 10% -> 50% -> 100% of logged-in users.',
          explanation: [
            'Sticky deterministic bucketing hashes `flagName + ":" + userId` modulo 100 (`0..99`). Because the hash never changes between page reloads, the user consistently stays inside their cohort while bumping rollout from 10% to 50% monotonically keeps early users enabled.',
            'Including an explicit `killed` override lets ops halt a buggy feature for 100% of users instantaneously.'
          ],
          howItWorks: 'Check `killed` first, explicit `allowList` second, then compute stable hash modulo 100 compared strictly `< rolloutPct`.',
          syntax: 'bucket = hash(flag + ":" + userId) % 100;\nenabled = !killed && (allowList.has(userId) || bucket < rolloutPct);',
          keyRules: [
            'Salt hashes with `flagName` so identical users do not fall into the same bucket across unrelated experiments.',
            'Kill switches override allowlists and percentages cleanly.'
          ],
          commonMistakes: [
            'Using `Math.random()` causing flickering features across browser reloads.'
          ],
          terminology: [
            { term: 'Deterministic Bucketing', definition: 'Hashing `flagName:userId` modulo 100 so cohorts persist stably across sessions.' },
            { term: 'Salted Flag Hash', definition: 'Prefixing `flagName` before user ID so experiments stay statistically independent.' }
          ],
          code: `function bucketUser(flag, userId) {
  const s = \`\${flag}:\${userId}\`;
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 1000003;
  return h % 100;
}
function isEnabled(cfg, userId) {
  if (cfg.killed) return false;
  if (cfg.allow.includes(userId)) return true;
  return bucketUser(cfg.name, userId) < cfg.pct;
}
console.log(isEnabled({ name: 'v2', killed: false, allow: ['u99'], pct: 10 }, 'u99'));
console.log(isEnabled({ name: 'v2', killed: true, allow: ['u99'], pct: 100 }, 'u99'));`,
          expectedOutput: `true
false`,
          lineByLine: [
            { line: 'if (cfg.killed) return false;', explanation: 'Kill switch supersedes allowlists and percentage rollouts immediately.' },
            { line: 'bucketUser(cfg.name, userId) < cfg.pct', explanation: 'Guarantees monotonic stable expansion as `pct` rises from 10 to 50.' }
          ],
          exercise: {
            title: 'Stable Bucket Percentage Simulator',
            question: 'Given array of buckets `[5, 22, 61, 89]` and `pct = 30`, count how many users receive the feature.',
            requirements: ['Count entries strictly `< pct`'],
            starterCode: `function countEnabled(buckets, pct) {
  // Count buckets < pct
}
console.log(countEnabled([5, 22, 61, 89], 30));`,
            hint: 'Return `buckets.filter(b => b < pct).length`.',
            testCases: [
              { input: '', expectedOutput: '2' }
            ],
            solutionCode: `function countEnabled(buckets, pct) {
  return buckets.filter(b => b < pct).length;
}
console.log(countEnabled([5, 22, 61, 89], 30));`,
            solutionExplanation: 'Buckets `0..29` represent exact 30% rollout slices.'
          },
          mcqs: [
            { q: 'Why hash `flagName + ":" + userId` rather than `userId` alone?', opts: ['Faster modulus', 'Prevents the exact same 10% of users from testing every unrelated feature simultaneously', 'Saves UTF-8', 'Blocks kill switches'], ans: 1, exp: 'Flag salting distributes users independently across different rollouts.' },
            { q: 'Why is `Math.random() < 0.25` broken for UI feature flags?', opts: ['Syntax error', 'Users flip randomly between old and new UIs on every page refresh', 'Requires IPv6', 'Breaks JSON'], ans: 1, exp: 'Sticky deterministic hashing keeps UX consistent.' },
            { q: 'With monotonic bucketing `bucket < pct`, bumping `pct` from `10` to `25`:', opts: ['Drops the first 10%', 'Keeps everyone from `0..9` enabled and adds `10..24` cleanly', 'Restarts Node', 'Clears localStorage'], ans: 1, exp: 'Cohort continuity prevents losing early-adopter access.' },
            { q: 'Which flag priority order is safest in production?', opts: ['`allowList` -> `killed`', '`killed` -> `allowList` -> `percentage`', '`percentage` -> `killed`', 'Random'], ans: 1, exp: 'An emergency kill switch must disable all users immediately.' },
            { q: 'Once a feature settles stably at `100%` rollout across weeks, teams should:', opts: ['Keep dead `if (flag)` branches forever', 'Clean up the flag and delete obsolete old-code branches cleanly', 'Rename user IDs', 'Disable CI'], ans: 1, exp: 'Stale flags accumulate dead branches and test combinations.' }
          ]
        },
        {
          id: 'se-interview-system-tradeoffs',
          title: 'Engineering Tradeoffs & Senior Behavioral Interview Prep',
          chapterTitle: 'PR Hygiene, Tech Debt & Incident Interviews',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['STAR Behavioral Framing', 'Debugging Unknown Production Issues', 'Consensus & Disagreement', 'Quality vs Speed Decisions'],
          shortSummary: 'Prepare sharp, honest engineering answers explaining real debugging stories, tradeoffs between polish and shipping, and cross-team technical disagreements.',
          whyImportant: 'Senior software engineering interviews test judgment under ambiguity, ownership during failures, and pragmatic architecture communication.',
          realWorldUse: 'Walkthrough of how you isolated an N+1 slowdown or reversed an architectural bottleneck measurably.',
          explanation: [
            'Strong interview answers follow **STAR + Metrics**: Situation, Task/Constraint, Action you drove personally (with tradeoff reasoning), and Measurable Result (p95 dropped 70%, zero downtime).',
            'When discussing technical disagreements, emphasize shared evaluation criteria (latency, complexity, migration risk) and clean prototypes rather than ego battles.'
          ],
          howItWorks: 'Frame every answer around explicit constraints ("Why we skipped Kafka initially and picked Postgres job queue first, with an exit threshold metric").',
          syntax: 'Answer Arc: Constraint -> Options + Tradeoffs -> Chosen Decision -> Measurable Outcome -> Retro Learning',
          keyRules: [
            'Own engineering mistakes candidly and emphasize systemic fixes added afterward.',
            'Discuss concrete metrics (`p99 latency`, `CI time`, `MTTR`) rather than vague adjectives.',
            'Show willingness to defer over-engineering until measurable thresholds justify complexity.'
          ],
          commonMistakes: [
            'Claiming "we never had any bugs" or blaming teammates for outages.',
            'Pitching maximal microservices/Kafka for a 10-req/min internal admin tool.'
          ],
          terminology: [
            { term: 'STAR Method', definition: 'Structured interview narrative framework: Situation, Task, Action, Result.' },
            { term: 'Pragmatic Tradeoff', definition: 'Choosing the simplest design meeting current SLAs while leaving clear modular upgrade paths.' }
          ],
          code: `function scoreInterviewStory(story) {
  const keys = ['constraint', 'tradeoff', 'action', 'metric'];
  const hits = keys.filter(k => Boolean(story[k])).length;
  return \`\${hits}/4\`;
}
console.log(scoreInterviewStory({ constraint: 'p99 2s', tradeoff: 'index vs cache', action: 'added composite idx', metric: 'p99 45ms' }));`,
          expectedOutput: `4/4`,
          lineByLine: [
            { line: "const keys = ['constraint', 'tradeoff', 'action', 'metric'];", explanation: 'Checks that engineering stories articulate real tradeoffs and verified outcomes.' }
          ],
          exercise: {
            title: 'Postmortem Action Classifier',
            question: 'Classify action description containing `"automate"` or `"ci"` or `"alert"` as `"SYSTEMIC"`, else `"MANUAL"`.',
            requirements: ['Case-insensitive substring check'],
            starterCode: `function classifyAction(text) {
  // Return 'SYSTEMIC' or 'MANUAL'
}
console.log(classifyAction('Automate schema lint in CI'), classifyAction('Remind team in chat'));`,
            hint: 'Return `/automate|ci|alert/i.test(text) ? "SYSTEMIC" : "MANUAL"`.',
            testCases: [
              { input: '', expectedOutput: 'SYSTEMIC MANUAL' }
            ],
            solutionCode: `function classifyAction(text) {
  return /automate|ci|alert/i.test(text) ? 'SYSTEMIC' : 'MANUAL';
}
console.log(classifyAction('Automate schema lint in CI'), classifyAction('Remind team in chat'));`,
            solutionExplanation: 'Strong incident stories highlight systemic automation over manual reminders.'
          },
          mcqs: [
            { q: 'Best response when an interviewer asks how you resolved an engineering architecture disagreement?', opts: ['Insist you were right immediately', 'Define shared objective metrics/constraints, compare prototypes, and agree on measurable revisit triggers', 'Escalate straight to HR', 'Write both solutions in production'], ans: 1, exp: 'Objective criteria and small experiments align teams productively.' },
            { q: 'What separates senior system choices from premature over-engineering?', opts: ['More YAML files', 'Matching simplicity cleanly to real traffic constraints while documenting safe evolution seams', '12 databases per service', 'Zero tests'], ans: 1, exp: 'Choosing the simplest maintainable design with clear growth exits demonstrates mastery.' },
            { q: 'How should you discuss a past production outage you caused in an interview?', opts: ['Blame QA', 'State context honestly, how fast you mitigated, root gap, and automated guard added afterward', 'Deny any mistakes ever', 'Skip timeline'], ans: 1, exp: 'Accountability and systemic learning demonstrate mature ownership.' },
            { q: 'Strongest evidence of performance optimization in STAR stories:', opts: ['"It felt faster"', 'Before/after measurements (e.g., p95 latency cut from 900ms to 65ms, DB CPU -40%)', '"Added more threads"', '"Deleted logs"'], ans: 1, exp: 'Quantified outcomes prove real engineering impact.' },
            { q: 'When trading speed vs code perfection ahead of a hard deadline, healthy teams choose:', opts: ['Skip authorization checks', 'Narrow MVP scope cleanly while keeping core tests and isolation intact', 'Delete backups', 'Commit hardcoded secrets'], ans: 1, exp: 'Never sacrifice security or core test safety for temporary convenience.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'software-engineering-proj-1',
      title: 'Release Gate CLI & SemVer Compliance Engine',
      difficulty: 'Intermediate',
      overview: 'Automate pull-request release checks combining SemVer compatibility, CVE scanning, and SLO error-budget policies.',
      objectives: ['Validate SemVer transitions cleanly', 'Enforce automated CVE and SLO error-budget merge blocks'],
      requiredConcepts: ['SemVer Verification', 'CI Quality Gates', 'SLO Error Budgets'],
      steps: [
        'Parse and validate MAJOR.MINOR.PATCH version transitions.',
        'Scan advisories for high/critical CVEs and enforce zero blocking alerts.',
        'Gate feature releases on positive remaining error budget while allowing urgent hotfixes.'
      ],
      sourceCode: `function evaluateDeployment(verTransition, advisories, deployType, budget) {
  const highRisk = advisories.some(a => a === 'critical' || a === 'high');
  if (highRisk) return 'BLOCKED:CVE';
  if (deployType === 'FEATURE' && budget <= 0) return 'BLOCKED:SLO';
  return \`APPROVED:\${verTransition}\`;
}
console.log(evaluateDeployment('2.4.0', ['low'], 'FEATURE', 12));
console.log(evaluateDeployment('2.4.1', ['low'], 'HOTFIX', 0));`,
      expectedResult: `APPROVED:2.4.0
APPROVED:2.4.1`,
      explanation: 'Models deterministic CI/CD release governance separating low-risk feature pushes from emergency mitigations.',
      extensions: ['Emit markdown PR summary comments', 'Integrate webhook rollback hooks'],
      languageLabel: 'JavaScript'
    },
    {
      id: 'se-proj-feature-flags',
      title: 'Deterministic Cohort Feature Flag Service',
      difficulty: 'Intermediate',
      overview: 'Implement sticky hash-based percentage rollouts, allowlist overrides, and global emergency kill switches.',
      objectives: ['Hash cohorts deterministically across sessions', 'Prioritize emergency kill switches globally'],
      requiredConcepts: ['Deterministic Hashing', 'Progressive Delivery', 'Kill Switches'],
      steps: [
        'Salted hash maps `flagName:userId` cleanly into buckets `0..99`.',
        'Enforce precedence: `killed` -> `allowList` -> `bucket < rolloutPct`.',
        'Verify cohort stability across simulated rollout increments.'
      ],
      sourceCode: `function hashBucket(flag, user) {
  const key = \`\${flag}:\${user}\`;
  let h = 7;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) % 10007;
  return h % 100;
}
function evalFlag(flag, user, pct, killed = false) {
  if (killed) return false;
  return hashBucket(flag, user) < pct;
}
console.log('User u1 at 99%:', evalFlag('checkoutV2', 'u1', 99));
console.log('Killed state:', evalFlag('checkoutV2', 'u1', 100, true));`,
      expectedResult: `User u1 at 99%: true
Killed state: false`,
      explanation: 'Prevents flickering feature flags across requests while granting instant kill-switch safety.',
      extensions: ['Stream dynamic JSON configs over SSE', 'Track exposure impressions cleanly'],
      languageLabel: 'JavaScript'
    },
    {
      id: 'se-proj-adr-hotspot',
      title: 'Git Churn Hotspot & Postmortem Action Auditor',
      difficulty: 'Advanced',
      overview: 'Prioritize engineering refactoring targets by multiplying module churn against defect frequency and auditing postmortem actions.',
      objectives: ['Rank module tech-debt ROI empirically', 'Flag vague non-systemic postmortem follow-ups'],
      requiredConcepts: ['Technical Debt Economics', 'Observability', 'Postmortem Guardrails'],
      steps: [
        'Compute weighted hotspot scores (`commits * bugs`) per repository module.',
        'Rank highest-ROI refactoring candidates cleanly.',
        'Reject non-systemic postmortem follow-up actions lacking automation or owners.'
      ],
      sourceCode: `function auditEngineeringHealth(modules, actions) {
  const topHotspot = [...modules].sort((a, b) => (b.commits * b.bugs) - (a.commits * a.bugs))[0];
  const weakActions = actions.filter(a => !a.owner || !/ci|test|alert/i.test(a.title)).length;
  return \`TopHotspot:\${topHotspot.file}|WeakActions:\${weakActions}\`;
}
console.log(auditEngineeringHealth(
  [{ file: 'orders.ts', commits: 20, bugs: 5 }, { file: 'about.tsx', commits: 2, bugs: 0 }],
  [{ title: 'Add CI migration guard', owner: 'sam' }, { title: 'Be careful', owner: '' }]
));`,
      expectedResult: `TopHotspot:orders.ts|WeakActions:1`,
      explanation: 'Combines empirical code-churn triage with blameless systemic incident governance.',
      extensions: ['Parse live `git log --numstat` commits', 'Export quarterly roadmap scorecards'],
      languageLabel: 'JavaScript'
    }
  ]
};
