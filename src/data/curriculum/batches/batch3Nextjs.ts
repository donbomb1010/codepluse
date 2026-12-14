import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch3NextjsCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('TypeScript', 'ts', [
    {
      id: 'next-m1-app-router',
      title: 'Module 1: App Router Foundations, Layouts & RSC Model',
      description: 'Understand App Router segment matching, nested Layouts vs Templates, Server Components, Links, and loading/error boundaries.',
      topics: [
        {
          id: 'next-routing-rsc',
          title: 'App Router Architecture & Server Component Defaults',
          chapterTitle: 'Chapter 1: App Router Core',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['app/ folder vs legacy pages/', 'Default Server Components', 'Zero-JS DB reads cleanly on server', 'Co-located private files'],
          shortSummary: 'In `app/`, every `page.tsx` and `layout.tsx` defaults to a React Server Component—reading data safely without adding JS to the browser bundle.',
          whyImportant: 'Treating App Router pages as giant `"use client"` wrappers forfeits server streaming, direct secret safety, and fast FCP.',
          realWorldUse: 'Authenticated dashboards, CMS article pages, and fast SEO storefronts.',
          explanation: [
            'Only files exposing a special leaf (`page.tsx`, `route.ts`) become publicly reachable URLs, letting you colocate helpers and tests safely right beside routes.',
            'Server Components access `process.env.DATABASE_URL` and async loaders directly inside `async function Page()` without exposing secrets to client code.'
          ],
          howItWorks: 'Next.js renders Server Components on Node/Edge into lightweight RSC Wire payloads + initial HTML while hydrating solely tagged `"use client"` interactive leaves.',
          syntax: `export default async function DashboardPage() {\n  const stats = await loadStatsOnServer();\n  return <main><h1>{stats.total}</h1><ClientButton /></main>;\n}`,
          keyRules: ['Keep pages as Server Components; drop `"use client"` strictly onto interactive leaves.', 'Never import secret server env variables inside `"use client"` files.'],
          commonMistakes: ['Putting `"use client"` in `app/layout.tsx`, downgrading the entire app bundle.', 'Assuming `app/components/Card.tsx` becomes a public route (only `page.tsx` or `route.ts` creates routes!).'],
          terminology: [
            { term: 'RSC Payload', definition: 'Compact streamed wire representation containing rendered Server Component trees and Client boundary placeholders.' },
            { term: 'Private Colocation', definition: 'Putting components, tests, and schemas safely inside `app/dashboard/` because only `page.tsx` exposes HTTP routes.' }
          ],
          code: `function classifyAppFile(file: string) {\n  const isPage = file.endsWith('/page.tsx') || file === 'app/page.tsx';\n  const isApi = file.endsWith('/route.ts');\n  if (!isPage && !isApi) {\n    const publicUrl = null;\n    return { file, publicUrl };\n  }\n  const publicUrl = file.replace(/^app/, '').replace(/\\/(page\\.tsx|route\\.ts)$/, '') || '/';\n  return { file, publicUrl };\n}\nconsole.log(JSON.stringify(classifyAppFile('app/tracks/page.tsx')));\nconsole.log(JSON.stringify(classifyAppFile('app/tracks/Card.tsx')));`,
          expectedOutput: '{"file":"app/tracks/page.tsx","publicUrl":"/tracks"}\n{"file":"app/tracks/Card.tsx","publicUrl":null}',
          lineByLine: [
            { line: "path.endsWith('/page.tsx')", explanation: 'Only `page.tsx` and `route.ts` expose public HTTP routes in Next.js App Router.' },
            { line: 'Card.tsx -> publicUrl: null', explanation: 'Co-located UI components stay safely non-routable inside `app/`.' }
          ],
          exercise: {
            title: 'App Router Segment Path Resolver',
            question: 'Write `resolveAppRoute(filePath)` converting `app/docs/getting-started/page.tsx` -> `/docs/getting-started`, or `"NON_ROUTE"` for helper files (`stdin`).',
            requirements: ['Handle root `app/page.tsx` -> `/`', 'Return `"NON_ROUTE"` for non-page/non-route files'],
            starterCode: `function resolveAppRoute(file: string): string {\n  // TODO\n}\nconsole.log(resolveAppRoute((stdin || 'app/docs/page.tsx').trim()));`,
            hint: 'Check `.endsWith("/page.tsx")` or `.endsWith("/route.ts")`.',
            testCases: [
              { input: 'app/docs/page.tsx', expectedOutput: '/docs' },
              { input: 'app/docs/Nav.tsx', expectedOutput: 'NON_ROUTE' }
            ],
            solutionCode: `function resolveAppRoute(file: string): string {\n  if (!file.endsWith('/page.tsx') && !file.endsWith('/route.ts')) return 'NON_ROUTE';\n  return file.replace(/^app/, '').replace(/\\/(page\\.tsx|route\\.ts)$/, '') || '/';\n}\nconsole.log(resolveAppRoute((stdin || 'app/docs/page.tsx').trim()));`,
            solutionExplanation: 'Models exact Next.js App Router colocation rules where only special leaf files create routes.'
          },
          mcqs: [
            { q: 'If you place `app/pricing/PriceTable.tsx` inside `app/pricing/`, can users navigate to `/pricing/PriceTable`?', opts: ['Yes', 'No—only `page.tsx` (or `route.ts`) exposes a route publicly, making colocation safe!', 'Only in dev', 'Throws 500'], ans: 1, exp: 'Colocate route-specific helpers safely inside `app/`.' },
            { q: 'What breaks performance if `app/layout.tsx` includes `"use client"` at line 1?', opts: ['CSS fails', 'Every nested page & child tree underneath turns client-bundled unless carefully passed via slots!', 'Database stops', 'Images vanish'], ans: 1, exp: 'Keep root layouts as Server Components.' },
            { q: 'What happens to a `page.tsx` that defines BOTH `export async function GET` AND a `route.ts` sibling in the exact same directory?', opts: ['Both run', 'Build error—a single folder segment cannot expose both `page.tsx` AND `route.ts` on the same path!', 'Merges JSON', 'Redirects'], ans: 1, exp: 'Put API handlers in `/api/.../route.ts` cleanly separate from UI routes.' },
            { q: 'Can you safely `import "server-only"` inside database query utilities?', opts: ['Runtime error', 'Yes! The `server-only` package guarantees a loud compile-time build error if any `"use client"` module ever accidentally imports secrets!', 'Disabled in TS', 'Only CSS'], ans: 1, exp: 'Protects DB credentials cleanly at build time.' },
            { q: 'Default component execution model in `app/` without directives?', opts: ['Client Component', 'React Server Component (RSC)!', 'Web Worker', 'Static XML'], ans: 1, exp: 'Opt into client interactivity explicitly only when state/hooks are needed.' }
          ]
        },
        {
          id: 'next-app-routing',
          title: 'Dynamic Segments `[slug]`, Catch-All `[...slug]` & Group `(group)`',
          chapterTitle: 'Chapter 1: App Router Core',
          difficulty: 'Beginner',
          estimatedMinutes: 20,
          subtopics: ['[id] dynamic params', '[...slug] & [[...slug]] catch-all', '(marketing) URL-invisible groups', 'Async params in Next.js 15+'],
          shortSummary: 'Build nested dynamic paths (`[track]/[topic]`), optional catch-all docs routes (`[[...slug]]`), and URL-invisible `(auth)` layout groups.',
          whyImportant: 'Route groups `(marketing)` let completely different navbar/footer shells share clean root URLs without cluttering URL segments.',
          realWorldUse: 'Course track/lesson URLs, docs trees, multi-layout marketing vs app shells.',
          explanation: [
            'Folder names wrapped in parentheses `(auth)` organize shared `layout.tsx` files WITHOUT adding `(auth)` to the public browser URL.',
            'Notice Next.js 15+: route `params` and `searchParams` are passed as async Promises (`const { slug } = await params`).'
          ],
          howItWorks: 'Segment matching prefers static segments (`/tracks/new`) strictly before dynamic (`[slug]`) and catch-all (`[...slug]`) folders.',
          syntax: `export default async function LessonPage({ params }: { params: Promise<{ track: string }> }) {\n  const { track } = await params;\n  return <h1>{track}</h1>;\n}`,
          keyRules: ['Always `await params` in Next.js 15+ page & metadata functions.', 'Use `(group)` folders for distinct layout shells on `/login` vs `/dashboard`.'],
          commonMistakes: ['Putting shared URL segments inside `[id]` alongside `route.ts` conflicts.', 'Forgetting optional double brackets `[[...slug]]` when index `/docs` AND `/docs/a/b` share one handler.'],
          terminology: [
            { term: 'Route Group (folder)', definition: 'Parenthesized folder organizing layouts cleanly without changing public URL paths.' },
            { term: 'Optional Catch-All [[...slug]]', definition: 'Matches both parent index (`/docs`) cleanly AND arbitrary deeper nested paths (`/docs/a/b`).' }
          ],
          code: `function matchNextSegment(patternParts: string[], urlParts: string[]): boolean {\n  for (let i = 0; i < patternParts.length; i++) {\n    const p = patternParts[i];\n    if (p.startsWith('[[...')) return true;\n    if (p.startsWith('[...')) return urlParts.length > i;\n    if (p.startsWith('[')) { if (i >= urlParts.length) return false; continue; }\n    if (urlParts[i] !== p) return false;\n  }\n  return patternParts.length === urlParts.length;\n}\nconsole.log('exact:', matchNextSegment(['tracks', '[slug]'], ['tracks', 'dsa']));\nconsole.log('catch:', matchNextSegment(['docs', '[...p]'], ['docs', 'v2', 'hooks']));`,
          expectedOutput: 'exact: true\ncatch: true',
          lineByLine: [
            { line: "p.startsWith('[[...')", explanation: 'Optional catch-all matches even zero trailing sub-segments.' },
            { line: "p.startsWith('[...')", explanation: 'Required catch-all requires at least 1 segment.' }
          ],
          exercise: {
            title: 'Route Group URL Stripper',
            question: 'Write `toPublicPath(fsDir)` removing `(group)` folders from `app/(app)/tracks/[slug]` -> `/tracks/[slug]` cleanly (`stdin`).',
            requirements: ['Strip leading `app` and any `(name)` folder segments', 'Preserve `[param]` and root `/` cleanly'],
            starterCode: `function toPublicPath(dir: string): string {\n  // TODO\n}\nconsole.log(toPublicPath((stdin || 'app/(app)/tracks/[slug]').trim()));`,
            hint: 'Split on `/`, filter out `"app"` and `/^\\(.+\\)$/` groups, join with `/`.',
            testCases: [
              { input: 'app/(app)/tracks/[slug]', expectedOutput: '/tracks/[slug]' },
              { input: 'app/(marketing)', expectedOutput: '/' }
            ],
            solutionCode: `function toPublicPath(dir: string): string {\n  const parts = dir.split('/').filter((s) => s && s !== 'app' && !(s.startsWith('(') && s.endsWith(')')));\n  return '/' + parts.join('/');\n}\nconsole.log(toPublicPath((stdin || 'app/(app)/tracks/[slug]').trim()));`,
            solutionExplanation: 'Demonstrates how Next.js route groups apply distinct layouts with clean URLs.'
          },
          mcqs: [
            { q: 'Public URL for `app/(auth)/login/page.tsx`?', opts: ['`/(auth)/login`', '`/login` — parentheses route groups omit themselves from URLs!', '`/auth/login`', '404'], ans: 1, exp: 'Enables multiple root layouts without polluting URL structure.' },
            { q: 'Difference between `[...slug]` vs `[[...slug]]` inside `app/docs/`?', opts: ['Identical', '`[...slug]` requires `/docs/a` (404 on bare `/docs`), whereas `[[...slug]]` matches BOTH `/docs` AND `/docs/a/b`!', 'Only TS works', 'Skips layout'], ans: 1, exp: 'Double brackets make catch-all params optional.' },
            { q: 'If BOTH `app/tracks/featured/page.tsx` AND `app/tracks/[slug]/page.tsx` exist, what opens `/tracks/featured`?', opts: ['Randomly selected', 'Static route `featured/page.tsx` ALWAYS wins over dynamic `[slug]`!', '404 conflict', 'Throws TypeError'], ans: 1, exp: 'Static segments take precedence over dynamic brackets cleanly.' },
            { q: 'In Next.js 15+, how do Server Component pages read `params.slug` safely?', opts: ['`props.params.slug` synchronously', '`const { slug } = await props.params;` cleanly because route params are async!', 'From `window.location`', '`useRef`'], ans: 1, exp: 'Future-proof dynamic request API design in Next 15+.' },
            { q: 'How do you preserve a persistent Music/Player UI smoothly across route switches?', opts: ['Put inside `page.tsx`', 'Mount inside shared parent `layout.tsx` (layouts stay mounted without re-creating state across child pages)!', 'Use `template.tsx`', 'Save cookies only'], ans: 1, exp: 'Use `template.tsx` strictly when you DO want fresh remount on every route swap.' }
          ]
        },
        {
          id: 'next-layouts-templates-link',
          title: 'Persistent `layout.tsx` vs Remounting `template.tsx` & `<Link>`',
          chapterTitle: 'Chapter 1: App Router Core',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['Layout preservation across navigation', 'When template.tsx remounts', 'Prefetching with next/link', 'programmatic useRouter'],
          shortSummary: 'Keep shared sidebars mounted cleanly across child routes with `layout.tsx`, reset animations cleanly per navigation via `template.tsx`, and navigate seamlessly with `<Link>`.',
          whyImportant: 'Replacing `<Link href>` with plain `<a href>` triggers full-page browser reloads, destroying sidebar scroll and client state!',
          realWorldUse: 'Docs sidebars, persistent audio/video bars, and page entry transitions.',
          explanation: [
            '`layout.tsx` persists state, DOM focus, and scroll position when navigating between sibling sub-routes like `/tracks/c` -> `/tracks/go`.',
            '`template.tsx` wraps children in a fresh instance key on every route transition—ideal ONLY for per-page enter animations or analytics hooks.'
          ],
          howItWorks: 'Production builds prefetch `<Link>` RSC payloads automatically when links scroll into viewport—making clicks render nearly instantaneously.',
          syntax: `<Link href="/tracks/dsa" prefetch={true}>Open DSA</Link>`,
          keyRules: ['Use `layout.tsx` by default; reserve `template.tsx` solely when per-navigation state resets are desired.', 'Always wrap internal links in `<Link>` from `next/link`, not `<a>`.'],
          commonMistakes: ['Attempting to share mutable state down from `layout.tsx` directly as props onto `{children}` (use Context or URL params cleanly!).', 'Omitting `prefetch={false}` on huge 200-link catalog tables when server load matters.'],
          terminology: [
            { term: 'Soft Navigation', definition: 'Client-side App Router transition swapping only changed route segments while keeping shared layouts mounted.' },
            { term: 'Route Prefetching', definition: 'Background loading of linked RSC route trees when `<Link>` becomes visible.' }
          ],
          code: `function compareShellBehavior(kind: 'layout' | 'template', hops: number): number {\n  return kind === 'layout' ? 1 : hops;\n}\nconsole.log('layout mounts:', compareShellBehavior('layout', 5));\nconsole.log('template mounts:', compareShellBehavior('template', 5));`,
          expectedOutput: 'layout mounts: 1\ntemplate mounts: 5',
          lineByLine: [
            { line: "kind === 'layout' ? 1 : hops", explanation: 'Layouts stay mounted once across sibling route hops; templates remount on every route switch.' }
          ],
          exercise: {
            title: 'Link Navigation Strategy Selector',
            question: 'Write `chooseNav(target)` returning `"NEXT_LINK"` for internal `/...` paths and `"ANCHOR_TAG"` for external `http` URLs (`stdin`: `/tracks/dsa`).',
            requirements: ['Recognize internal leading slash routes vs external links', 'Output exact strategy constant'],
            starterCode: `function chooseNav(href: string): string {\n  // TODO\n}\nconsole.log(chooseNav((stdin || '/tracks/dsa').trim()));`,
            hint: 'Check `href.startsWith("/") && !href.startsWith("//")`.',
            testCases: [
              { input: '/tracks/dsa', expectedOutput: 'NEXT_LINK' },
              { input: 'https://github.com', expectedOutput: 'ANCHOR_TAG' }
            ],
            solutionCode: `function chooseNav(href: string): string {\n  return href.startsWith('/') && !href.startsWith('//') ? 'NEXT_LINK' : 'ANCHOR_TAG';\n}\nconsole.log(chooseNav((stdin || '/tracks/dsa').trim()));`,
            solutionExplanation: 'Preserves soft SPA routing internally while letting external URLs open cleanly.'
          },
          mcqs: [
            { q: 'Core behavioral difference between `layout.tsx` and `template.tsx` during sibling navigation?', opts: ['CSS color', '`layout.tsx` persists DOM & state across hops; `template.tsx` mounts a fresh component instance per navigation!', 'Only templates take `{children}`', 'Templates disable SSR'], ans: 1, exp: 'Use `layout.tsx` for persistent navs and `template.tsx` when per-view resets are required.' },
            { q: 'Why does `<a href="/tracks">` hurt UX inside a Next.js app compared to `<Link href="/tracks">`?', opts: ['Throws 404', 'Forces a full hard browser document reload, wiping client state and skipping RSC prefetching!', 'Disabled in Safari', 'Blocks Tailwind'], ans: 1, exp: 'Always use `next/link` for internal transitions.' },
            { q: 'What does `router.push("/dashboard")` vs `router.replace("/dashboard")` change?', opts: ['No difference', '`replace` overwrites the current history entry cleanly (great after login/checkout so Back doesn’t loop back into forms)!', 'Reloads CSS', 'Opens new tab'], ans: 1, exp: 'Use `.replace()` post-auth/redirects cleanly.' },
            { q: 'Can `layout.tsx` read live updated URL search parameters (`?q=...`) reliably on client navigations?', opts: ['Yes as props', 'No—`layout.tsx` does NOT receive `searchParams` props; read search params inside `page.tsx` or client `useSearchParams()`!', 'Only in dev', 'Throws compile error'], ans: 1, exp: 'Layouts avoid coupling to query-string thrashing cleanly.' },
            { q: 'When might you intentionally pass `<Link prefetch={false}>`?', opts: ['Home logo', 'On massive footer/table lists holding hundreds of seldom-clicked archive links cleanly to save bandwidth!', 'Primary nav', 'Main CTA'], ans: 1, exp: 'Still prefetches cleanly on hover without hammering initial viewport fetches.' }
          ]
        },
        {
          id: 'next-loading-error-notfound',
          title: 'Streaming `loading.tsx`, `error.tsx`, `global-error.tsx` & `not-found.tsx`',
          chapterTitle: 'Chapter 1: App Router Core',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['Suspense wrapping loading.tsx', 'Client directive requirement on error.tsx', 'Triggering notFound() 404s', 'Graceful reset() retry'],
          shortSummary: 'Provide instant route skeleton frames via `loading.tsx`, crash-proof `"use client"` `error.tsx` recovery cards, and real HTTP 404 status via `notFound()`.',
          whyImportant: 'Without `notFound()` returning HTTP 404, broken dynamic track slugs like `/tracks/nope` render soft-200 errors harming SEO.',
          realWorldUse: 'Branded 404 pages, resilient dashboard widgets, and immediate skeleton loading routes.',
          explanation: [
            '`loading.tsx` wraps nested `page.tsx` cleanly inside `<Suspense fallback={<Loading />}>`, letting the static outer `layout.tsx` paint right away!',
            '`error.tsx` MUST carry `"use client"` at line 1 so interactive `reset()` retry handlers can recover gracefully.'
          ],
          howItWorks: 'Calling `notFound()` from `next/navigation` breaks execution inside Server Components, emits HTTP status `404`, and displays the closest `not-found.tsx` file.',
          syntax: `if (!track) notFound();\n// error.tsx MUST include 'use client'; at top line`,
          keyRules: ['Always put `"use client"` at top of `error.tsx` and `global-error.tsx`.', 'Call `notFound()` whenever dynamic DB/slug lookups miss instead of rendering empty `<div>`s.'],
          commonMistakes: ['Forgetting `"use client"` in `error.tsx` fails build immediately.', 'Remember `error.tsx` sits INSIDE `layout.tsx`—errors thrown BY `layout.tsx` require `global-error.tsx` (or parent error file)!'],
          terminology: [
            { term: 'notFound()', definition: 'Next.js server throw helper emitting HTTP 404 and rendering the nearest `not-found.tsx`.' },
            { term: 'reset() callback', definition: 'Prop handed to `error.tsx` allowing users to re-attempt rendering the failed segment.' }
          ],
          code: `function handleTrackSegment(slug: string, exists: boolean) {\n  if (!exists) {\n    const view = 'not-found.tsx';\n    return { status: 404, view };\n  }\n  const view = 'TrackPage:' + slug;\n  return { status: 200, view };\n}\nconsole.log(JSON.stringify(handleTrackSegment('rust', true)));\nconsole.log(JSON.stringify(handleTrackSegment('unknown', false)));`,
          expectedOutput: '{"status":200,"view":"TrackPage:rust"}\n{"status":404,"view":"not-found.tsx"}',
          lineByLine: [
            { line: 'if (!req.exists) return { status: 404', explanation: 'Prevents soft-200 dead pages on unknown slugs cleanly.' },
            { line: "view: 'not-found.tsx'", explanation: 'Shows branded 404 UI with HTTP 404 header.' }
          ],
          exercise: {
            title: 'Dynamic Track 404 Dispatcher',
            question: 'Write `resolveSlug(slug)` returning `"200:" + slug` if `slug` is in `["dsa","nextjs","react"]`, else `"404:not-found"`.',
            requirements: ['Validate dynamic slug strictly', 'Read slug from `stdin`'],
            starterCode: `const VALID = new Set(['dsa', 'nextjs', 'react']);\nfunction resolveSlug(slug: string): string {\n  // TODO\n}\nconsole.log(resolveSlug((stdin || 'missing').trim()));`,
            hint: 'Return `VALID.has(slug) ? "200:" + slug : "404:not-found"`.',
            testCases: [
              { input: 'missing', expectedOutput: '404:not-found' },
              { input: 'nextjs', expectedOutput: '200:nextjs' }
            ],
            solutionCode: `const VALID = new Set(['dsa', 'nextjs', 'react']);\nfunction resolveSlug(slug: string): string {\n  return VALID.has(slug) ? '200:' + slug : '404:not-found';\n}\nconsole.log(resolveSlug((stdin || 'missing').trim()));`,
            solutionExplanation: 'Emits honest 404 status instead of soft blank error pages on invalid dynamic routes.'
          },
          mcqs: [
            { q: 'Mandatory directive at the top of every Next.js `error.tsx` file?', opts: ['`"use server"`', '`"use client"` cleanly because Error Boundaries are client boundaries with `reset()` handlers!', '`"use cache"`', 'None needed'], ans: 1, exp: 'Next.js fails compilation if `error.tsx` omits `"use client"`.' },
            { q: 'If `app/dashboard/layout.tsx` throws an error, which file catches it?', opts: ['`app/dashboard/error.tsx`', 'Its PARENT `error.tsx` (or root `app/global-error.tsx`)—because siblings wrap AFTER layout!', 'Automatic redirect', 'Shows `loading.tsx`'], ans: 1, exp: 'Remember the segment nesting hierarchy: Layout -> Error -> Suspense -> Page.' },
            { q: 'What HTTP status code does calling `notFound()` in a Server Component return to crawlers?', opts: ['200 OK', '404 Not Found!', '500 Internal Error', '302 Redirect'], ans: 1, exp: 'Crucial for clean SEO indexing of missing slugs.' },
            { q: 'Why does `app/tracks/loading.tsx` allow sidebar navigation to stay clickable while DB queries run?', opts: ['Disables JS', '`loading.tsx` streams a `<Suspense>` skeleton purely inside the page slot while parent `layout.tsx` remains live!', 'Caches cookies', 'Forks browser'], ans: 1, exp: 'Granular streaming eliminates full-page navigation freezes.' },
            { q: 'What MUST `app/global-error.tsx` render that regular `error.tsx` files do NOT?', opts: ['Navbar', 'Own outer `<html>` and `<body>` tags because it replaces the entire root layout cleanly on top-level crashes!', 'SVG icons', 'Middleware'], ans: 1, exp: 'Root error boundaries replace `app/layout.tsx` safely.' }
          ]
        },
        {
          id: 'next-client-hooks-url',
          title: 'Client Navigation Hooks (`usePathname`, `useSearchParams`, `Suspense`)',
          chapterTitle: 'Chapter 1: App Router Core',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['Highlighting active nav with usePathname', 'Reading query strings via useSearchParams', 'Mandatory Suspense wrap for CSR bailout', 'Shallow URL replacement'],
          shortSummary: 'Build active nav bars with `usePathname()`, filter catalogs cleanly via `useSearchParams()`, and wrap `useSearchParams()` consumers in `<Suspense>`.',
          whyImportant: 'Calling `useSearchParams()` inside a statically rendered page without a `<Suspense>` boundary fails production `next build`!',
          realWorldUse: 'Active sidebar pills, shareable catalog query filters, and pagination bars.',
          explanation: [
            '`usePathname()` inspects the current active route (`/tracks/dsa`) cleanly to style `aria-current="page"` navigation links.',
            'Because query parameters are dynamic at request time, wrap client components calling `useSearchParams()` inside `<Suspense fallback={...}>` so static outer shells still build fast!'
          ],
          howItWorks: 'Updating URLSearchParams via `router.replace(`${pathname}?${params.toString()}`, { scroll: false })` updates URL filters cleanly without scrolling to top.',
          syntax: `const params = new URLSearchParams(searchParams.toString());\nparams.set('level', 'beginner');\nrouter.replace(pathname + '?' + params.toString(), { scroll: false });`,
          keyRules: ['Wrap components calling `useSearchParams()` cleanly inside `<Suspense>`.', 'Pass `{ scroll: false }` when updating filter searchParams so viewport does not jump upward.'],
          commonMistakes: ['Calling `searchParams.set(...)` directly on the readonly hook return without cloning `new URLSearchParams(searchParams)`.', 'Skipping `<Suspense>` around search filter bars, causing static build failure in Next 14/15.'],
          terminology: [
            { term: 'ReadonlyURLSearchParams', definition: 'Immutable query object returned by `useSearchParams()` requiring cloning before edits.' },
            { term: '{ scroll: false }', definition: 'Router option preserving exact vertical scroll position across query-filter transitions.' }
          ],
          code: `function patchQuery(currentQuery: string, key: string, val: string): string {\n  const params = new URLSearchParams(currentQuery);\n  if (!val) params.delete(key); else params.set(key, val);\n  const str = params.toString();\n  return str ? '?' + str : '';\n}\nconsole.log('set:', patchQuery('category=web', 'sort', 'az'));\nconsole.log('clear:', patchQuery('category=web&sort=az', 'sort', ''));`,
          expectedOutput: 'set: ?category=web&sort=az\nclear: ?category=web',
          lineByLine: [
            { line: 'new URLSearchParams(currentQuery)', explanation: 'Clones readonly search params safely before updating.' },
            { line: 'if (!val) params.delete(key)', explanation: 'Removes empty filter params cleanly to keep URLs neat.' }
          ],
          exercise: {
            title: 'Clean URL Query Patch Helper',
            question: 'Write `updateFilter(qs, key, val)` parsing `qs|key|val` from `stdin` (`page=2|level|pro` -> `?page=2&level=pro`).',
            requirements: ['Delete key cleanly when `val` is empty string `""`', 'Prefix with `?` when non-empty else `""`'],
            starterCode: `function updateFilter(qs: string, k: string, v: string): string {\n  // TODO\n}\nconst [q, k, v = ''] = (stdin || 'page=2|level|pro').trim().split('|');\nconsole.log(updateFilter(q, k, v));`,
            hint: 'Use `new URLSearchParams(qs)` and `.set`/`.delete`.',
            testCases: [
              { input: 'page=2|level|pro', expectedOutput: '?page=2&level=pro' },
              { input: 'page=2&level=pro|level|', expectedOutput: '?page=2' }
            ],
            solutionCode: `function updateFilter(qs: string, k: string, v: string): string {\n  const p = new URLSearchParams(qs);\n  if (!v) p.delete(k); else p.set(k, v);\n  const s = p.toString();\n  return s ? '?' + s : '';\n}\nconst [q, k, v = ''] = (stdin || 'page=2|level|pro').trim().split('|');\nconsole.log(updateFilter(q, k, v));`,
            solutionExplanation: 'Clones and cleans query parameters cleanly without mutating readonly hooks.'
          },
          mcqs: [
            { q: 'Why does `next build` fail if a static route uses `useSearchParams()` without wrapping that child in `<Suspense>`?', opts: ['CSS error', 'Query parameters are only known at request/client runtime—`<Suspense>` isolates the bailout so static outer HTML still prerenders!', 'Blocks TypeScript', 'Requires cookies'], ans: 1, exp: 'Wrap only the client query reader subtree cleanly in `<Suspense>`.' },
            { q: 'Why pass `{ scroll: false }` to `router.replace(url, { scroll: false })` when toggling catalog filters?', opts: ['Disables scrollbars', 'Prevents the browser from jumping unexpectedly back up to the top of the page on every filter click!', 'Speeds network', 'Clears query'], ans: 1, exp: 'Preserves user scroll context seamlessly.' },
            { q: 'What happens if you call `searchParams.set("sort", "asc")` directly on `const searchParams = useSearchParams()`?', opts: ['Works fine', 'Throws/fails because the hook returns a READONLY `URLSearchParams`—clone via `new URLSearchParams(searchParams.toString())` first!', 'Deletes route', 'Reloads app'], ans: 1, exp: 'Always clone cleanly prior to mutating.' },
            { q: 'Which hook returns strictly the route path (`"/tracks/dsa"`) WITHOUT domain or query parameters?', opts: ['`useRouter().host`', '`usePathname()`!', '`useParams()`', '`useSelectedLayoutSegments()`'], ans: 1, exp: 'Ideal for active nav-link highlighting.' },
            { q: 'Cleanest way to read `userId` dynamically inside a deeply nested Server Component?', opts: ['`useSearchParams()`', 'Read `params` / `searchParams` passed cleanly at `page.tsx` and forward props—client hooks cannot run in RSC!', 'Global window', 'Fetch `/api/me` unnecessarily'], ans: 1, exp: 'Keep RSCs hook-free cleanly.' }
          ]
        },
        {
          id: 'next-static-dynamic-render',
          title: 'Static Rendering (`SSG`), `generateStaticParams` & Dynamic Bailouts',
          chapterTitle: 'Chapter 1: App Router Core',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Pre-built static HTML at build', 'generateStaticParams for dynamic slugs', 'Dynamic cookies()/headers() bailouts', 'Per-route dynamic export controls'],
          shortSummary: 'Pre-render high-traffic track & blog slugs cleanly at build time via `generateStaticParams`, understanding exactly which calls switch a route to on-demand dynamic SSR.',
          whyImportant: 'Reading `cookies()` or `headers()` anywhere inside a Server tree switches the route to request-time dynamic rendering cleanly—so isolate auth checks carefully.',
          realWorldUse: 'Instant CDN-cached course pages (`codepulse.dev/tracks/python`) vs private user dashboards.',
          explanation: [
            'By default in Next.js, static Server pages with deterministic data compile into ultra-fast HTML + RSC payloads at `next build` time.',
            'Calling `cookies()`, `headers()`, `connection()`, or reading `searchParams` automatically opts that route cleanly into dynamic server rendering per request.'
          ],
          howItWorks: '`generateStaticParams()` returns `[{ slug: "dsa" }, { slug: "python" }]` so `next build` pre-generates each popular page ahead of user traffic.',
          syntax: `export async function generateStaticParams() {\n  return TRACKS.map((t) => ({ slug: t.slug }));\n}`,
          keyRules: ['Add `generateStaticParams` on static docs/tracks/blog routes for instant CDN hits.', 'Do not read `cookies()` inside public catalog pages unintentionally.'],
          commonMistakes: ['Calling `cookies()` inside a root `layout.tsx` accidentally makes EVERY nested route in the entire site dynamic!', 'Using `export const dynamic = "force-dynamic"` blindly on static marketing/docs pages.'],
          terminology: [
            { term: 'generateStaticParams', definition: 'Build-time hook listing dynamic `[param]` combinations to pre-render statically.' },
            { term: 'Dynamic Bailout', definition: 'Automatic switch from static pre-rendering to per-request server rendering when calling `cookies()` or `headers()`.' }
          ],
          code: `function predictRenderMode(usesCookies: boolean, usesHeaders: boolean, hasDynamicParams: boolean, hasGenerateStatic: boolean): string {\n  if (usesCookies || usesHeaders) return 'DYNAMIC';\n  if (hasDynamicParams && !hasGenerateStatic) return 'DYNAMIC';\n  return 'STATIC';\n}\nconsole.log('track page:', predictRenderMode(false, false, true, true));\nconsole.log('dashboard:', predictRenderMode(true, false, false, false));`,
          expectedOutput: 'track page: STATIC\ndashboard: DYNAMIC',
          lineByLine: [
            { line: 'sig.usesCookies || sig.usesHeaders', explanation: 'Per-user headers opt routes cleanly into request-time SSR.' },
            { line: 'hasDynamicParams && hasGenerateStatic', explanation: 'Pre-generates catalog slugs statically at build time.' }
          ],
          exercise: {
            title: 'Static vs Dynamic Route Classifier',
            question: 'Write `classifyRoute(cookiesUsed, staticParams)` returning `"DYNAMIC"` if `cookiesUsed === "true"` else (`staticParams === "true" ? "PRERENDER_SSG" : "ON_DEMAND_SSR"`).',
            requirements: ['Parse `bool:bool` from `stdin` cleanly', 'Match exact classification labels'],
            starterCode: `function classifyRoute(cookies: string, staticP: string): string {\n  // TODO\n}\nconst [c, sp] = (stdin || 'false:true').trim().split(':');\nconsole.log(classifyRoute(c, sp));`,
            hint: 'Return `"DYNAMIC"` first if cookies are read cleanly.',
            testCases: [
              { input: 'false:true', expectedOutput: 'PRERENDER_SSG' },
              { input: 'true:true', expectedOutput: 'DYNAMIC' }
            ],
            solutionCode: `function classifyRoute(cookies: string, staticP: string): string {\n  if (cookies === 'true') return 'DYNAMIC';\n  return staticP === 'true' ? 'PRERENDER_SSG' : 'ON_DEMAND_SSR';\n}\nconst [c, sp] = (stdin || 'false:true').trim().split(':');\nconsole.log(classifyRoute(c, sp));`,
            solutionExplanation: 'Correctly identifies when build-time SSG switches to dynamic request rendering.'
          },
          mcqs: [
            { q: 'Why does calling `cookies()` inside `app/layout.tsx` slow down unrelated public `/tracks/python` pages?', opts: ['Blocks fonts', 'Root layout wraps every route—calling dynamic request APIs there opts the entire site out of static pre-rendering!', 'Throws CSS error', 'Disables `<Link>`'], ans: 1, exp: 'Read `cookies()` cleanly inside private leaf pages or auth-only route groups.' },
            { q: 'Role of `export async function generateStaticParams()` in `app/tracks/[slug]/page.tsx`?', opts: ['Fetches CSS', 'Tells Next.js which `[slug]` routes to pre-build statically as instant HTML at build time!', 'Creates cookies', 'Enables CORS'], ans: 1, exp: 'Generates static CDN-ready pages cleanly for known catalog slugs.' },
            { q: 'With `export const dynamicParams = false;` + `generateStaticParams`, what happens if someone requests `/tracks/invalid`?', opts: ['Builds on demand', 'Immediately returns clean 404 without hitting dynamic backend functions!', 'Shows blank white', 'Redirects home'], ans: 1, exp: 'Protects closed/fixed route catalogs cleanly from needless server hits.' },
            { q: 'Did Next.js 15 change the default `fetch()` cache policy in Server Components?', opts: ['Always cache forever', 'Yes—Next.js 15 defaults `fetch()` cleanly to `no-store` (uncached unless `{ cache: "force-cache" }` or `revalidate` is opted in)!', 'Removed `fetch`', 'Only works client-side'], ans: 1, exp: 'Opt-in caching eliminates surprising stale builds in Next 15+.' },
            { q: 'Which route signal keeps personal profile views safely isolated per request user?', opts: ['Static JSON', 'Dynamic rendering (`cookies()` / session check) guaranteeing zero cross-user cache leaks!', '`generateStaticParams`', '`force-static`'], ans: 1, exp: 'Never statically cache authenticated per-user responses.' }
          ]
        }
      ]
    },
    {
      id: 'next-m2-data-caching-actions',
      title: 'Module 2: Data Fetching, Caching, Streaming & Server Actions',
      description: 'Master ISR/on-demand revalidation, parallel Promise fetches, Suspense streaming, Route Handlers, and type-safe Server Actions.',
      topics: [
        {
          id: 'next-data-caching',
          title: 'Caching Layers, `revalidatePath`, `revalidateTag` & Request Memoization',
          chapterTitle: 'Chapter 2: Data & Caching',
          difficulty: 'Intermediate',
          estimatedMinutes: 22,
          subtopics: ['Request memoization vs Data Cache', 'Time-based ISR (next: { revalidate })', 'Tag invalidation revalidateTag', 'Avoiding stale admin edits'],
          shortSummary: 'Distinguish per-request `cache()` deduplication from cross-request Data Cache, invalidating tagged pages immediately upon mutations with `revalidateTag`.',
          whyImportant: 'Confusing React `cache()` with persistent Data Cache causes either repeated DB queries in one render OR stale cached articles after edits!',
          realWorldUse: 'Blog CMS updates, instant product price invalidations, and deduplicated user lookups across layouts and pages.',
          explanation: [
            'Per-request memoization (React `cache(fn)`) deduplicates identical DB calls within ONE single page render and throws the cache away right after.',
            'Persistent caching (`next: { tags: ["tracks"], revalidate: 3600 }`) persists across visitors until `revalidateTag("tracks")` invalidates it after admin saves.'
          ],
          howItWorks: 'When an admin edits a lesson and calls `revalidateTag("track-dsa")`, only matching cache entries refresh smoothly on the next visit without rebuilding the entire site.',
          syntax: `const getTrack = cache(async (slug: string) => db.track.findUnique({ where: { slug } }));\n// After edit: revalidateTag('tracks');`,
          keyRules: ['Wrap reusable Prisma/SQL server helpers in React `cache()` for single-request deduplication.', 'Tag fetch caches and invalidate explicitly with `revalidateTag` after mutations.'],
          commonMistakes: ['Putting user-specific `Authorization` headers inside shared `force-cache` requests.', 'Using global `revalidatePath("/")` unnecessarily when scoped `revalidateTag("lesson-12")` invalidates just 1 item!'],
          terminology: [
            { term: 'React cache(fn)', definition: 'Per-request server memoization scoped strictly to one single incoming HTTP render pass.' },
            { term: 'revalidateTag', definition: 'Purges persisted Next.js Data Cache entries tagged with a specific semantic identifier.' }
          ],
          code: `function evaluateCache(tags: string[], ageSec: number, ttlSec: number, purged: boolean, invalidatedTag: string): string {\n  if (purged || tags.includes(invalidatedTag) || ageSec >= ttlSec) return 'MISS';\n  return 'HIT';\n}\nconsole.log('hit:', evaluateCache(['tracks'], 120, 3600, false, 'users'));\nconsole.log('purged:', evaluateCache(['tracks', 'dsa'], 10, 3600, false, 'dsa'));`,
          expectedOutput: 'hit: HIT\npurged: MISS',
          lineByLine: [
            { line: 'entry.tags.includes(invalidatedTag)', explanation: 'Tag-based purge invalidates all tagged views immediately without TTL waiting.' },
            { line: 'entry.ageSec >= entry.ttlSec', explanation: 'Time-based ISR expires cleanly once `revalidate` window passes.' }
          ],
          exercise: {
            title: 'Cache Entry TTL + Tag Evaluator',
            question: 'Write `cacheStatus(age, ttl, hasTag)` returning `"HIT"` only if `age < ttl` AND `hasTag === "false"` (`stdin`: `50:60:false` -> `HIT`).',
            requirements: ['Check both TTL expiry and tag purge cleanly', 'Print `"HIT"` or `"STALE"`'],
            starterCode: `function cacheStatus(age: number, ttl: number, purgedTag: string): string {\n  // TODO\n}\nconst [a, t, p] = (stdin || '50:60:false').trim().split(':');\nconsole.log(cacheStatus(Number(a), Number(t), p));`,
            hint: 'Return `purgedTag === "false" && age < ttl ? "HIT" : "STALE"`.',
            testCases: [
              { input: '50:60:false', expectedOutput: 'HIT' },
              { input: '20:60:true', expectedOutput: 'STALE' }
            ],
            solutionCode: `function cacheStatus(age: number, ttl: number, purgedTag: string): string {\n  return purgedTag === 'false' && age < ttl ? 'HIT' : 'STALE';\n}\nconst [a, t, p] = (stdin || '50:60:false').trim().split(':');\nconsole.log(cacheStatus(Number(a), Number(t), p));`,
            solutionExplanation: 'Models exact Next.js ISR TTL + instant `revalidateTag` purge semantics.'
          },
          mcqs: [
            { q: 'If both `layout.tsx` AND nested `page.tsx` call `await getCourse("dsa")` wrapped with React `cache()`, how many DB queries fire per user request?', opts: ['2 queries', '1 query — React `cache()` deduplicates identical calls within a single render pass without leaking across users!', '0 forever', 'Cached 1 year'], ans: 1, exp: 'Safe per-request memoization clears automatically once response finishes.' },
            { q: 'Fastest way to update a public course page the millisecond an admin edits it in CMS?', opts: ['Rebuild entire Vercel deployment', 'Tag the data (`next: { tags: ["course-dsa"] }`) and call `revalidateTag("course-dsa")` in the save action!', 'Set TTL to 1s', 'Disable CDN'], ans: 1, exp: 'Zero rebuild delay with full CDN caching speed cleanly between edits.' },
            { q: 'Security bug if a public `fetch(..., { cache: "force-cache" })` embeds a user cookie/JWT inside headers?', opts: ['Too fast', 'Shared Data Cache could leak User A’s response to User B!', 'Syntax error', '404'], ans: 1, exp: 'Per-user authenticated fetches must remain dynamic (`no-store`).' },
            { q: 'Difference between `revalidatePath("/tracks")` vs `revalidateTag("track-5")`?', opts: ['Identical', '`revalidatePath` invalidates a URL route cleanly; `revalidateTag` purges tagged data wherever across ANY route displaying that item!', 'Tag deletes DB', 'Path disables JS'], ans: 1, exp: 'Tag invalidation handles shared widgets across multiple URLs effortlessly.' },
            { q: 'What does `React cache()` NOT help with on ORM queries?', opts: ['Repeated per-render queries', 'Persisting cache AFTER the HTTP response ends across multiple separate visitors!', 'TypeScript', 'Deduplicating `page` + `generateMetadata`'], ans: 1, exp: '`generateMetadata` + `page.tsx` share React `cache()` nicely during one request!' }
          ]
        },
        {
          id: 'next-route-actions',
          title: 'Server Actions (`"use server"`) vs Route Handlers (`route.ts`)',
          chapterTitle: 'Chapter 2: Data & Caching',
          difficulty: 'Intermediate',
          estimatedMinutes: 22,
          subtopics: ['When to pick Server Actions vs route.ts', 'Always authorize INSIDE every Action!', 'Zod payload validation', 'Returning typed action errors'],
          shortSummary: 'Use `"use server"` Actions for internal form/UI mutations with automatic revalidation—and `app/api/.../route.ts` for webhooks, public APIs, and third-party consumers.',
          whyImportant: 'Next.js exposes every exported `"use server"` function as a public HTTP POST endpoint—skipping auth checks inside the Action is a critical security hole!',
          realWorldUse: 'Bookmarking lessons, saving notes, Stripe payment webhooks (`route.ts`), and mobile app API endpoints.',
          explanation: [
            'Server Actions are simply public RPC HTTP POST endpoints generated at build time: NEVER trust client-passed `userId` arguments—verify session + role inside EVERY Action body!',
            'Validate inputs cleanly with Zod and return `{ error: "..." }` cleanly instead of throwing uncaught runtime exceptions on normal validation failures.'
          ],
          howItWorks: 'When a form triggers a Server Action, Next.js executes the server mutation, updates `revalidateTag`/`revalidatePath`, and returns the updated RSC tree in one round-trip.',
          syntax: `// 'use server' at top of file\nexport async function bookmarkTopic(topicId: string) {\n  const session = await requireUser();\n  await db.bookmark.create({ data: { userId: session.id, topicId } });\n}`,
          keyRules: ['Verify `session` / authorization inside EVERY `"use server"` function.', 'Use `route.ts` (not Server Actions) for webhooks, CORS-enabled endpoints, or `GET` caching APIs.'],
          commonMistakes: ['Trusting `action(userId)` without checking authenticated session cookie on the server.', 'Returning raw `new Error(dbStackTrace)` straight back to the client!'],
          terminology: [
            { term: 'Server Action', definition: 'Server-side async function invocable cleanly from forms or client handlers via auto-generated POST endpoint.' },
            { term: 'Route Handler', definition: 'Explicit HTTP endpoint (`GET`/`POST`/`DELETE`) defined in `route.ts` returning standard Web `Response`.' }
          ],
          code: `function authorizeAction(sessionUserId: string, targetUserId: string, title: string) {\n  const fail = !1;\n  const pass = !0;\n  if (!sessionUserId) return { ok: fail, status: 401 };\n  if (sessionUserId !== targetUserId) return { ok: fail, status: 403 };\n  if (title.trim().length < 2) return { ok: fail, status: 400 };\n  return { ok: pass, status: 200 };\n}\nconsole.log(JSON.stringify(authorizeAction('', 'u1', 'Hi')));\nconsole.log(JSON.stringify(authorizeAction('u1', 'u1', 'Hi')));`,
          expectedOutput: '{"ok":false,"status":401}\n{"ok":true,"status":200}',
          lineByLine: [
            { line: 'if (!inp.sessionUserId) return { ok: false, status: 401 }', explanation: 'Re-validates authentication directly inside every Server Action call.' },
            { line: 'inp.sessionUserId !== inp.targetUserId', explanation: 'Enforces resource ownership against forged client IDs.' }
          ],
          exercise: {
            title: 'Server Action vs Route Handler Selector',
            question: 'Write `pickEndpoint(useCase)` returning `"ROUTE_HANDLER"` for `"stripe-webhook"` or `"public-get"`, else `"SERVER_ACTION"` (`stdin`).',
            requirements: ['Separate external webhooks/GETs from internal UI mutations', 'Output clean strategy name'],
            starterCode: `function pickEndpoint(useCase: string): string {\n  // TODO\n}\nconsole.log(pickEndpoint((stdin || 'stripe-webhook').trim()));`,
            hint: 'Check `useCase === "stripe-webhook" || useCase === "public-get"`.',
            testCases: [
              { input: 'stripe-webhook', expectedOutput: 'ROUTE_HANDLER' },
              { input: 'save-note', expectedOutput: 'SERVER_ACTION' }
            ],
            solutionCode: `function pickEndpoint(useCase: string): string {\n  return (useCase === 'stripe-webhook' || useCase === 'public-get') ? 'ROUTE_HANDLER' : 'SERVER_ACTION';\n}\nconsole.log(pickEndpoint((stdin || 'stripe-webhook').trim()));`,
            solutionExplanation: 'Uses Route Handlers for public/webhook HTTP endpoints and Actions for UI mutations.'
          },
          mcqs: [
            { q: 'Most dangerous security mistake made with Next.js `"use server"` Actions?', opts: ['Using async/await', 'Assuming only UI buttons call them—skipping auth/ownership checks inside the Action even though any HTTP POST client can invoke it!', 'Missing Tailwind', 'Using Zod'], ans: 1, exp: 'Treat EVERY Server Action strictly like a public POST API route.' },
            { q: 'Why pick `app/api/webhooks/stripe/route.ts` instead of a `"use server"` Action for third-party webhooks?', opts: ['Actions have no types', 'External services send signed standard HTTP POST JSON/raw payloads directly to REST `route.ts` URLs!', 'Actions block HTTPS', 'Routes run faster CSS'], ans: 1, exp: 'Route Handlers expose clean standard Web `Request` / `Response` signatures.' },
            { q: 'How should expected validation errors (`"Email taken"`) return from a Server Action?', opts: ['`throw new Error()` unconditionally', 'Return plain serializable data `{ success: false, fieldErrors: {...} }` cleanly read by `useActionState`!', 'Call `window.alert`', 'Return HTTP 500'], ans: 1, exp: 'Avoid triggering full-screen `error.tsx` fallbacks for normal user typos!' },
            { q: 'If you need an endpoint cached on CDN via HTTP `GET`, which Next.js primitive fits?', opts: ['Server Action', '`export async function GET()` inside `route.ts`!', 'Client `useEffect`', '`middleware.ts`'], ans: 1, exp: 'Server Actions execute strictly over POST and do not cache cleanly as GET endpoints.' },
            { q: 'How does `redirect("/tracks")` work inside a Server Action?', opts: ['Returns URL string', 'Throws a special internal Next.js redirect control signal—never call `redirect()` inside a `try/catch` block that swallows it!', 'Writes cookie', 'Needs `window`'], ans: 1, exp: 'Call `redirect()` safely outside `try/catch` cleanly.' }
          ]
        },
        {
          id: 'next-parallel-streaming',
          title: 'Parallel `Promise.all` Fetches, Streaming `<Suspense>` & Waterfall Fixes',
          chapterTitle: 'Chapter 2: Data & Caching',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Eliminating sequential await waterfalls', 'Parallel Promise.all fetches', 'Granular <Suspense> streaming slots', 'Dynamic independent DB widgets'],
          shortSummary: 'Eliminate serial async waterfalls by kicking off independent Server fetches in parallel or wrapping slow panels cleanly in independent `<Suspense>` boundaries.',
          whyImportant: 'Three sequential `await` statements taking 200ms each stall TTFB for 600ms+, whereas streaming splits slow panels without holding fast page headers hostage!',
          realWorldUse: 'Dashboard analytics cards, course recommendations, and live comment streams alongside instant lesson bodies.',
          explanation: [
            'Sequential awaits (`await a(); await b();`) block unnecessarily when `b` does not depend on `a`—launch them concurrently with `await Promise.all([a(), b()])`.',
            'Even better for slow widgets (`RecommendedTracks`): make `RecommendedTracks` its own async Server Component wrapped in `<Suspense fallback={<Skeleton />}>` so fast main UI streams first!'
          ],
          howItWorks: 'HTTP chunked transfer encoding streams `<Layout />` + fast content right away and sends trailing `<script>` swap chunks when nested `<Suspense>` promises resolve.',
          syntax: `<main>\n  <LessonBody data={lesson} />\n  <Suspense fallback={<CardSkeleton />}><SlowRelatedTracks /></Suspense>\n</main>`,
          keyRules: ['Move slow secondary fetches into separate async child components under `<Suspense>`.', 'Use `Promise.all` when multiple fast dependencies are needed together cleanly.'],
          commonMistakes: ['Putting `await slowRecommended()` at top of `page.tsx`, blocking fast `LessonBody` unnecessarily.', 'Ignoring `Promise.allSettled` when one optional widget failing should NOT crash the entire `Promise.all` page!'],
          terminology: [
            { term: 'Request Waterfall', definition: 'Serial chain where fetch #2 waits idly for fetch #1 even though inputs are independent.' },
            { term: 'Component Streaming', definition: 'Flushing ready HTML/RSC chunks early while suspended async subtrees fill in upon resolution.' }
          ],
          code: `function totalLatency(mode: 'serial' | 'parallel', durations: number[]): number {\n  return mode === 'serial' ? durations.reduce((a, b) => a + b, 0) : Math.max(...durations);\n}\nconst dbCalls = [120, 350, 90];\nconsole.log('serial ms:', totalLatency('serial', dbCalls));\nconsole.log('parallel ms:', totalLatency('parallel', dbCalls));`,
          expectedOutput: 'serial ms: 560\nparallel ms: 350',
          lineByLine: [
            { line: 'durations.reduce(...)', explanation: 'Sequential `await` stacks latencies cumulatively (`560ms`).' },
            { line: 'Math.max(...durations)', explanation: '`Promise.all` settles in the slowest single branch (`350ms`).' }
          ],
          exercise: {
            title: 'TTFB Bottleneck Reduction Calculator',
            question: 'Compute `savedMs = serial - parallel` from comma-separated ms latencies in `stdin` (`100,400,150` -> `250`).',
            requirements: ['Sum for serial, take max for parallel', 'Print `serial-parallel` savings cleanly'],
            starterCode: `function timeSaved(ms: number[]): number {\n  // TODO\n}\nconsole.log(timeSaved((stdin || '100,400,150').trim().split(',').map(Number)));`,
            hint: 'Return `sum - Math.max(...ms)` cleanly.',
            testCases: [
              { input: '100,400,150', expectedOutput: '250' },
              { input: '50,50', expectedOutput: '50' }
            ],
            solutionCode: `function timeSaved(ms: number[]): number {\n  return ms.reduce((a, b) => a + b, 0) - Math.max(...ms);\n}\nconsole.log(timeSaved((stdin || '100,400,150').trim().split(',').map(Number)));`,
            solutionExplanation: 'Quantifies direct TTFB reduction gained via concurrent `Promise.all` or Suspense streaming.'
          },
          mcqs: [
            { q: 'Why does `<Suspense fallback={<Skeleton />}><SlowRecommendations /></Suspense>` beat `await Promise.all([main, slowRecs])` at page top?', opts: ['No change', 'Fast `<MainLesson />` renders and streams to the user IMMEDIATELY instead of waiting for `SlowRecommendations`!', 'Skips DB query', 'Caches cookies'], ans: 1, exp: 'Granular Suspense boundaries decouple fast primary UX from slow secondary widgets.' },
            { q: 'Risk of `await Promise.all([getUser(), getOptionalAds()])` without fallback handling if `getOptionalAds()` throws?', opts: ['Ads disappear nicely', 'The ENTIRE `Promise.all` rejects cleanly, crashing the whole page into `error.tsx` unless `Promise.allSettled` or `.catch()` isolates optional calls!', 'Runs serial', 'Returns empty string'], ans: 1, exp: 'Isolate non-critical queries with `Promise.allSettled` or child Error Boundaries.' },
            { q: 'How can you kick off a DB fetch early in `page.tsx` while resolving it only inside a deeper child `<Suspense>`?', opts: ['Not possible', 'Start `const promise = getData()` without `await`, and pass `promise` into `<Child dataPromise={promise} />` using React 19 `use(dataPromise)`!', 'Copy to window', 'Put in `useEffect`'], ans: 1, exp: 'Eliminates network start delay while still keeping fast parent shell unblocked.' },
            { q: 'Why should Server Components query Prisma/SQL directly instead of calling `fetch("https://mysite.com/api/tracks")` internally?', opts: ['HTTPS broken', 'Calling your own `/api` from RSC adds unnecessary HTTP loopbacks, double JSON serialization, and risks failing at build time!', 'Fails CORS', 'No cookies'], ans: 1, exp: 'Share server repository helpers directly inside RSC + Route Handlers.' },
            { q: 'What happens to a `<Suspense>` boundary if its child resolves in 5ms before initial shell flush?', opts: ['Shows skeleton flash', 'Next.js omits the fallback completely and includes resolved UI straight in the first HTML chunk!', 'Delays 500ms', 'Throws error'], ans: 1, exp: 'No wasteful spinner flashes on fast cache hits.' }
          ]
        },
        {
          id: 'next-forms-progressive',
          title: 'Progressive Forms, Validation & Revalidation Pipelines',
          chapterTitle: 'Chapter 2: Data & Caching',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Next <Form> search navigation', 'useActionState error mapping', 'Field-level feedback preservation', 'Disable double-submits cleanly'],
          shortSummary: 'Build progressive `<form action={serverAction}>` endpoints returning field-level validation feedback smoothly via `useActionState`.',
          whyImportant: 'Returning structured `{ fieldErrors }` keeps valid fields intact cleanly while highlighting exact invalid inputs without losing user text.',
          realWorldUse: 'Profile settings forms, comment composers, and checkout shipping addresses.',
          explanation: [
            'Combine `<form action={action}>` with `useActionState(serverAction, initial)` so server validation maps right back onto UI inputs.',
            'Preserve submitted `values` alongside `errors` cleanly when validation fails so fields never wipe blank!'
          ],
          howItWorks: 'The action inspects `formData.get("email")`, checks domain rules, writes DB + calls `revalidatePath`, or returns structured errors cleanly.',
          syntax: `return { errors: { email: ['Invalid domain'] }, values: { email: rawEmail } };`,
          keyRules: ['Preserve non-sensitive submitted field values cleanly on validation failure.', 'Pair disabled button state with `aria-describedby` input error messages.'],
          commonMistakes: ['Returning sensitive password fields inside fallback error `values` payloads!', 'Leaving buttons active during pending async submission, allowing double-writes.'],
          terminology: [
            { term: 'Field Error Map', definition: 'Structured `{ [field]: string[] }` object associating server validation failures to form inputs.' },
            { term: 'Progressive Enhancement', definition: 'HTML `<form action>` behavior remaining structurally functional even during early client JS hydration.' }
          ],
          code: `interface FormState { ok: boolean; errors: Record<string, string> }\nfunction validateContact(email: string, msg: string): FormState {\n  const errors: Record<string, string> = {};\n  if (!email.includes('@')) errors.email = 'Valid email required';\n  if (msg.trim().length < 5) errors.msg = 'Min 5 characters';\n  return { ok: Object.keys(errors).length === 0, errors };\n}\nconsole.log(JSON.stringify(validateContact('bad', 'hi')));\nconsole.log(JSON.stringify(validateContact('a@b.co', 'Hello team')));`,
          expectedOutput: '{"ok":false,"errors":{"email":"Valid email required","msg":"Min 5 characters"}}\n{"ok":true,"errors":{}}',
          lineByLine: [
            { line: 'Record<string, string>', explanation: 'Maps cleanly to React field error labels per input.' },
            { line: 'Object.keys(errors).length === 0', explanation: 'Signals safe DB mutation & `revalidatePath` execution.' }
          ],
          exercise: {
            title: 'Action Payload Schema Guard',
            question: 'Write `checkTitle(raw)` returning `"OK:" + trimmed` if length `>= 4` else `"ERR_LEN"` (`stdin`).',
            requirements: ['Trim leading/trailing spaces before checking length', 'Output exact response label'],
            starterCode: `function checkTitle(raw: string): string {\n  // TODO\n}\nconsole.log(checkTitle((stdin || '   Hi  ').trim()));`,
            hint: 'Compare `raw.trim().length >= 4`.',
            testCases: [
              { input: '   Hi  ', expectedOutput: 'ERR_LEN' },
              { input: 'NextJS', expectedOutput: 'OK:NextJS' }
            ],
            solutionCode: `function checkTitle(raw: string): string {\n  const clean = raw.trim();\n  return clean.length >= 4 ? 'OK:' + clean : 'ERR_LEN';\n}\nconsole.log(checkTitle((stdin || '   Hi  ').trim()));`,
            solutionExplanation: 'Prevents whitespace-only submissions cleanly before mutating database tables.'
          },
          mcqs: [
            { q: 'Security bug if a sign-up Server Action returns `{ values: Object.fromEntries(formData) }` on validation errors?', opts: ['Slow JSON', 'It echoes the user’s plaintext `password` back over the wire into client React state—always strip password fields before echoing values!', 'Fails CORS', 'Deletes cookies'], ans: 1, exp: 'Never serialize submitted secrets back to client state.' },
            { q: 'Advantage of Next.js 15 `<Form action="/tracks">` from `next/form` for search inputs?', opts: ['Runs SQL', 'Automatically turns `<form>` GET searches into soft client-side SPA navigations while prefetching `/tracks`!', 'Disables JS', 'Adds border'], ans: 1, exp: 'Progressive enhancement + instant search routing with zero boilerplate.' },
            { q: 'Why should interactive submit buttons call `useFormStatus()` inside a nested `<SubmitButton />`?', opts: ['Larger text', '`useFormStatus()` reads pending status strictly from a PARENT `<form>`, never from the component calling `useFormStatus` directly!', 'Required by CSS', 'Fixes keys'], ans: 1, exp: 'Render `<SubmitButton />` as a child inside `<form>`.' },
            { q: 'When validation fails cleanly inside a Server Action, what Next.js cache call should you SKIP?', opts: ['Return error object', 'Skip `revalidatePath` / `revalidateTag` since no database state changed!', 'Keep inputs', 'Clear spinner'], ans: 1, exp: 'Only invalidate caches on successful mutations.' },
            { q: 'How do you prevent double-click database duplicates on slow networks cleanly?', opts: ['Set 5s timeout', 'Disable `<button disabled={isPending}>` via `useActionState`/`useFormStatus` AND add server idempotency keys where critical!', 'Remove label', 'Reload tab'], ans: 1, exp: 'Combines smooth UI lockout with backend integrity.' }
          ]
        },
        {
          id: 'next-route-handlers-webhooks',
          title: 'Route Handlers: Cookies, Headers, Streaming & Webhooks',
          chapterTitle: 'Chapter 2: Data & Caching',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Web Request & NextResponse APIs', 'Reading raw body for HMAC webhooks', 'Setting HttpOnly auth cookies', 'Method 405 rejections'],
          shortSummary: 'Author clean `route.ts` HTTP endpoints verifying HMAC webhook signatures against raw text payloads and setting secure `HttpOnly` response cookies.',
          whyImportant: 'Calling `await req.json()` before HMAC verification alters whitespace formatting and breaks Stripe/GitHub webhook signature checks!',
          realWorldUse: 'Billing webhooks, `/api/health`, OAuth callbacks, and sitemap/CSV downloads.',
          explanation: [
            'Verify webhooks strictly against raw string bytes (`const raw = await req.text()`) before parsing JSON cleanly.',
            'Attach session cookies via `HttpOnly`, `Secure` (in production), and `SameSite=Lax` flags so browser JS XSS can never steal tokens.'
          ],
          howItWorks: 'Route Handlers expose HTTP verbs (`export async function POST(req: Request)`) returning standard Web `Response` / `NextResponse.json(..., { status })`.',
          syntax: `export async function POST(req: Request) {\n  const raw = await req.text();\n  if (!verifySig(raw, req.headers.get('x-signature'))) return Response.json({ err: 'Bad sig' }, { status: 401 });\n  return Response.json({ ok: true });\n}`,
          keyRules: ['Read raw `req.text()` first for signed webhook payloads.', 'Export strictly needed HTTP verb functions—Next.js emits `405` automatically for unsupported verbs.'],
          commonMistakes: ['Putting `req.json()` before signature verification.', 'Forgetting `httpOnly: true` on session cookies exposes tokens cleanly to third-party scripts.'],
          terminology: [
            { term: 'HttpOnly Cookie', definition: 'Cookie inaccessible to `document.cookie` JS scripts, protecting auth tokens from XSS theft.' },
            { term: 'Raw Webhook Body', definition: 'Exact unmodified HTTP request string hashed for cryptographic HMAC verification.' }
          ],
          code: `function serializeSafeCookie(name: string, httpOnly: boolean, sameSite: string, secure: boolean): string {\n  const parts = [name + '=token'];\n  if (httpOnly) parts.push('HttpOnly');\n  if (secure) parts.push('Secure');\n  parts.push('SameSite=' + sameSite);\n  return parts.join('; ');\n}\nconsole.log(serializeSafeCookie('cp_session', true, 'lax', true));`,
          expectedOutput: 'cp_session=token; HttpOnly; Secure; SameSite=lax',
          lineByLine: [
            { line: 'HttpOnly; Secure; SameSite=lax', explanation: 'Standard hardened cookie attributes protecting auth tokens in production.' }
          ],
          exercise: {
            title: 'Webhook Header Signature Guard',
            question: 'Write `verifyWebhook(body, sig, expectedPrefix)` returning `200` if `sig` starts with `expectedPrefix` and `body.length > 0`, else `401`.',
            requirements: ['Parse `body|sig` from `stdin` (`{"ok":1}|v1=abc` -> `200`)', 'Reject missing signature with `401`'],
            starterCode: `function verifyWebhook(body: string, sig: string): number {\n  // TODO\n}\nconst [b, s = ''] = (stdin || '{"ok":1}|v1=abc').trim().split('|');\nconsole.log(verifyWebhook(b, s));`,
            hint: 'Return `body.length > 0 && sig.startsWith("v1=") ? 200 : 401`.',
            testCases: [
              { input: '{"ok":1}|v1=abc', expectedOutput: '200' },
              { input: '{"ok":1}|bad', expectedOutput: '401' }
            ],
            solutionCode: `function verifyWebhook(body: string, sig: string): number {\n  return body.length > 0 && sig.startsWith('v1=') ? 200 : 401;\n}\nconst [b, s = ''] = (stdin || '{"ok":1}|v1=abc').trim().split('|');\nconsole.log(verifyWebhook(b, s));`,
            solutionExplanation: 'Guards webhook routes cleanly before processing billing/state mutations.'
          },
          mcqs: [
            { q: 'Why call `await req.text()` instead of `await req.json()` before verifying Stripe/GitHub webhook signatures?', opts: ['Faster loop', '`JSON.parse` + re-stringify loses original key spacing/order, breaking cryptographic byte HMAC matching!', 'Blocks POST', 'Clears headers'], ans: 1, exp: 'Hash the exact raw string bytes sent over TCP.' },
            { q: 'Why add `httpOnly: true` on session cookies set from `/api/auth/login`?', opts: ['Compresses cookie', 'Prevents malicious JS (`document.cookie`) from reading session secrets cleanly if an XSS exists!', 'Auto-refreshes page', 'Works offline'], ans: 1, exp: 'Mandatory web auth baseline.' },
            { q: 'What happens in Next.js `route.ts` if a client sends `DELETE /api/health` when only `GET` is exported?', opts: ['Runs `GET`', 'Returns HTTP `405 Method Not Allowed` automatically!', 'Returns 200 empty', 'Crashes server'], ans: 1, exp: 'Strict per-method exports simplify routing safety.' },
            { q: 'How do Next.js `GET` Route Handlers opt INTO CDN caching explicitly in Next 15+?', opts: ['Default always', 'Add `export const dynamic = "force-static";` cleanly when safe and cookie-free!', 'Call `useMemo`', 'Set header `X-Static`'], ans: 1, exp: 'Only cache genuinely public non-personalized GET outputs.' },
            { q: 'Status code convention for valid creation endpoints like `POST /api/bookmarks`?', opts: ['`200` or `201 Created` cleanly with created JSON payload!', '`404`', '`301`', '`503`'], ans: 1, exp: 'Clear REST responses aid frontend integration and testing.' }
          ]
        },
        {
          id: 'next-parallel-intercepting',
          title: 'Parallel `@slots` & Intercepting Routes `(.)modal`',
          chapterTitle: 'Chapter 2: Data & Caching',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['Named @modal/@panel layout slots', 'default.tsx fallback rule', 'Instagram-style (.)photo route modal', 'Hard refresh direct page fallback'],
          shortSummary: 'Open shareable URL-backed modals smoothly on soft navigation using Parallel `@modal` + Intercepting `(.)` routes—while showing full pages on direct refresh.',
          whyImportant: 'Standard React modal state disappears on refresh or link-sharing; intercepting routes give shareable URLs AND seamless overlays together.',
          realWorldUse: 'Photo lightboxes, quick lesson preview modals, and multi-pane email/dashboard drawers.',
          explanation: [
            'Parallel `@slot` folders render independently alongside `{children}` inside shared `layout.tsx`, each managing its own `loading.tsx` and `error.tsx`.',
            'Always add a `default.tsx` returning `null` inside `@modal` so unmatched routes or hard refreshes render cleanly instead of 404ing!'
          ],
          howItWorks: 'Clicking `<Link href="/tracks/dsa/preview">` softly intercepts into `@modal/(.)preview/page.tsx` overlay; hitting browser Refresh loads full `/tracks/dsa/preview/page.tsx`.',
          syntax: `// app/tracks/layout.tsx -> receives { children, modal }: { children: ReactNode; modal: ReactNode }`,
          keyRules: ['Include `default.tsx` (`export default () => null`) in every Parallel `@slot`.', 'Remember `(.)` matches same sibling level cleanly while `(..)` goes one URL segment up.'],
          commonMistakes: ['Forgetting `@modal/default.tsx` triggers clean 404s when reloading deep sibling routes!', 'Confusing folder nesting `@modal` as a URL segment when calculating `(..)` relative depth.'],
          terminology: [
            { term: 'Parallel Route (@slot)', definition: 'Named child slot injected independently into its parent layout (`@analytics`, `@modal`).' },
            { term: 'Intercepting Route (.)', definition: 'Soft-navigation override rendering a modal overlay while hard URL refreshes render the standalone full page.' }
          ],
          code: `function routeIntercept(navType: 'soft' | 'hard', slug: string): string {\n  return navType === 'soft' ? '@modal/(.)' + slug : 'full-page:' + slug;\n}\nconsole.log('click:', routeIntercept('soft', 'preview'));\nconsole.log('reload:', routeIntercept('hard', 'preview'));`,
          expectedOutput: 'click: @modal/(.)preview\nreload: full-page:preview',
          lineByLine: [
            { line: "navType === 'soft'", explanation: 'Soft `<Link>` click mounts overlay modal cleanly while updating URL.' },
            { line: 'full-page:preview', explanation: 'Direct URL refresh or shared link mounts full standalone route.' }
          ],
          exercise: {
            title: 'Parallel Slot Fallback Resolver',
            question: 'Write `resolveSlot(matched, hasDefault)` returning `"ACTIVE"` if matched, `"FALLBACK_NULL"` if unmatched with `default.tsx`, else `"404_ERROR"` (`stdin`: `false:false`).',
            requirements: ['Guard missing `default.tsx` 404 trap clearly', 'Read `bool:bool` from `stdin`'],
            starterCode: `function resolveSlot(matched: boolean, hasDef: boolean): string {\n  // TODO\n}\nconst [m, d] = (stdin || 'false:false').trim().split(':');\nconsole.log(resolveSlot(m === 'true', d === 'true'));`,
            hint: 'Check `matched` first, then `hasDef ? "FALLBACK_NULL" : "404_ERROR"`.',
            testCases: [
              { input: 'false:false', expectedOutput: '404_ERROR' },
              { input: 'false:true', expectedOutput: 'FALLBACK_NULL' }
            ],
            solutionCode: `function resolveSlot(matched: boolean, hasDef: boolean): string {\n  if (matched) return 'ACTIVE';\n  return hasDef ? 'FALLBACK_NULL' : '404_ERROR';\n}\nconst [m, d] = (stdin || 'false:false').trim().split(':');\nconsole.log(resolveSlot(m === 'true', d === 'true'));`,
            solutionExplanation: 'Explains why every Parallel `@slot` directory requires a fallback `default.tsx`.'
          },
          mcqs: [
            { q: 'Why does Next.js throw a 404 on hard browser refresh of a sibling route if `@modal/default.tsx` is missing?', opts: ['CSS mismatch', 'Parallel slots without an active match fall back to `default.tsx`; without it, Next.js cannot reconstruct the active slot on hard loads!', 'Missing Link', 'Bad cookie'], ans: 1, exp: 'Export `export default function Default() { return null; }` inside `@modal/default.tsx`.' },
            { q: 'UX magic unlocked by combining `@modal` + `(.)item` intercepting routes?', opts: ['No JS needed', 'Clicking opens a context-preserving modal overlay WITH a real shareable URL—and refreshing opens the full standalone page!', 'Auto-scrolls', 'Enables SQL'], ans: 1, exp: 'Best of both worlds: modal ergonomics + shareable deep URLs.' },
            { q: 'Does `@analytics` inside `app/dashboard/@analytics/page.tsx` add `/analytics` to the public URL?', opts: ['Yes', 'No—leading `@slot` folders never alter public URL paths cleanly!', 'Only in dev', 'Throws 500'], ans: 1, exp: 'Only inject props into the parent `layout.tsx` cleanly.' },
            { q: 'Independent benefit of giving `@revenue` and `@orders` separate `loading.tsx` and `error.tsx` inside a dashboard?', opts: ['Uses less RAM', 'Slow queries or crashes in `@orders` show isolated retries without wiping `@revenue` off screen!', 'Forces synchronous DB', 'Skips SSR'], ans: 1, exp: 'Fault-isolated parallel dashboard panels cleanly.' },
            { q: 'When closing an intercepted `@modal` via Close button, how should you return cleanly?', opts: ['`window.close()`', '`router.back()` (or explicit Link) so the URL cleanly pops back out of the modal segment!', 'Reload page', 'Mutate DOM'], ans: 1, exp: 'Respects browser Back button parity seamlessly.' }
          ]
        }
      ]
    },
    {
      id: 'next-m3-seo-middleware-edge',
      title: 'Module 3: SEO Metadata, Images, Middleware & Edge Security',
      description: 'Generate dynamic OpenGraph metadata, sitemaps, LCP images, fonts, Next.js Middleware auth redirects, and Edge vs Node runtime choices.',
      topics: [
        {
          id: 'next-seo-images',
          title: 'Dynamic `generateMetadata`, Sitemaps, `next/image` & `next/font`',
          chapterTitle: 'Chapter 3: SEO, Assets & Edge',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['generateMetadata + title templates', 'sitemap.ts & robots.ts', 'next/image priority on LCP hero', 'Zero-CLS next/font self-hosting'],
          shortSummary: 'Export dynamic `generateMetadata` per slug, dynamic `sitemap.ts` routes, zero-CLS `next/font` typography, and responsive `next/image` assets.',
          whyImportant: 'Missing `generateMetadata` leaves shared links looking blank; slapping `loading="lazy"` or forgetting `priority` on hero images slows LCP scores.',
          realWorldUse: 'Social share previews (`og:title`), search indexing sitemaps, and high Core Web Vitals scores.',
          explanation: [
            'Define `title: { template: "%s | CodePulse", default: "CodePulse" }` in root `layout.tsx`, then override clean titles in leaf `generateMetadata()`.',
            '`next/image` enforces width/height (preventing CLS), converts to AVIF/WebP automatically, and sets `priority` exclusively on above-the-fold LCP heroes.'
          ],
          howItWorks: 'Because Next.js resolves `generateMetadata` inside React `cache()` deduplication alongside `page.tsx`, fetching track details shares one query seamlessly.',
          syntax: `export async function generateMetadata({ params }: Props) {\n  const { slug } = await params;\n  return { title: slug.toUpperCase() + ' Course' };\n}`,
          keyRules: ['Mark ONLY above-the-fold hero `<Image priority />`—lazy-load everything below.', 'Serve self-hosted fonts cleanly via `next/font/google` instead of blocking `<link>` CDN stylesheets.'],
          commonMistakes: ['Putting `priority` on 20 grid thumbnails (delays critical hero LCP fetch!).', 'Using `<Image fill />` without `position: relative` and sized aspect ratio on its parent container!'],
          terminology: [
            { term: 'next/font', definition: 'Build-time self-hosted font loader adjusting fallback size metrics so webfont swaps trigger zero CLS.' },
            { term: 'Title Template', definition: 'Root `metadata.title.template` (`"%s | CodePulse"`) consistently branding nested dynamic pages.' }
          ],
          code: `function buildSeoTitle(template: string, pageTitle: string | null): string {\n  return pageTitle ? template.replace('%s', pageTitle) : 'CodePulse — Interactive Programming Platform';\n}\nconsole.log(buildSeoTitle('%s | CodePulse', 'TypeScript Track'));\nconsole.log(buildSeoTitle('%s | CodePulse', null));`,
          expectedOutput: 'TypeScript Track | CodePulse\nCodePulse — Interactive Programming Platform',
          lineByLine: [
            { line: "template.replace('%s', pageTitle)", explanation: 'Applies parent layout title template seamlessly onto leaf page metadata.' },
            { line: 'null -> default', explanation: 'Uses root default title cleanly when pages omit nested overrides.' }
          ],
          exercise: {
            title: 'Dynamic OpenGraph Metadata Builder',
            question: 'Write `buildOg(slug, title)` returning `{ title: title + " | CodePulse", url: "/tracks/" + slug }` JSON from `stdin` (`dsa|DSA Track`).',
            requirements: ['Append `| CodePulse` suffix cleanly', 'Construct deterministic canonical path'],
            starterCode: `function buildOg(slug: string, rawTitle: string) {\n  // TODO\n}\nconst [s, t] = (stdin || 'dsa|DSA Track').trim().split('|');\nconsole.log(JSON.stringify(buildOg(s, t)));`,
            hint: 'Return `{ title: `${t} | CodePulse`, url: `/tracks/${s}` }`.',
            testCases: [
              { input: 'dsa|DSA Track', expectedOutput: '{"title":"DSA Track | CodePulse","url":"/tracks/dsa"}' }
            ],
            solutionCode: `function buildOg(slug: string, rawTitle: string) {\n  const title = rawTitle + ' | CodePulse';\n  const url = '/tracks/' + slug;\n  return { title, url };\n}\nconst [s, t] = (stdin || 'dsa|DSA Track').trim().split('|');\nconsole.log(JSON.stringify(buildOg(s, t)));`,
            solutionExplanation: 'Produces clean per-route titles and canonical links inside `generateMetadata`.'
          },
          mcqs: [
            { q: 'Why does `next/font` improve Core Web Vitals (CLS & FCP) over standard Google Fonts `<link>` tags?', opts: ['No CSS', 'Next.js downloads font files at BUILD TIME onto your own origin and generates metric-matched fallback adjustments with zero external round-trips!', 'Loads Comic Sans', 'Skips SSR'], ans: 1, exp: 'Zero render-blocking third-party requests and near-zero font swap jumps.' },
            { q: 'Which single image on a landing page should receive `<Image priority />`?', opts: ['Every footer icon', 'Strictly the above-the-fold Hero/LCP image so the browser preloads it immediately without starving network bandwidth!', 'Hidden modal avatar', 'Bottom carousel #8'], ans: 1, exp: 'Overusing `priority` hurts rather than helps initial paint.' },
            { q: 'Why does `<Image src="/hero.jpg" fill />` collapse to `0px` height or fill the whole window unexpectedly?', opts: ['Missing `alt`', '`fill` uses CSS `position: absolute`—its direct parent MUST have `position: relative` and explicit width/height or `aspect-ratio`!', 'Wrong extension', 'Missing PNG'], ans: 1, exp: 'Add `className="relative aspect-video w-full"` on the wrapper.' },
            { q: 'Does calling `await getTrack(slug)` inside BOTH `generateMetadata` AND `page.tsx` double-hit the database?', opts: ['Always doubles', 'Not if wrapped cleanly in React `cache()` / memoized `fetch`—they deduplicate inside the exact same request pass!', 'Skips metadata', 'Blocks static'], ans: 1, exp: 'Per-request deduplication spans metadata + page cleanly.' },
            { q: 'File name in `app/` that generates a dynamic `/sitemap.xml` directly from database tracks?', opts: ['`app/seo.json`', '`app/sitemap.ts` (exporting default async `MetadataRoute.Sitemap` function)!', '`app/urls.txt`', '`public/map.ts`'], ans: 1, exp: 'Generates live search-indexable `<urlset>` XML automatically.' }
          ]
        },
        {
          id: 'next-middleware-edge',
          title: 'Next.js Middleware, `matcher`, Redirects & Edge Guardrails',
          chapterTitle: 'Chapter 3: SEO, Assets & Edge',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Root middleware.ts lifecycle', 'Tight config.matcher filtering', 'Redirect vs rewrite URL difference', 'Why middleware MUST NOT replace DAL auth!'],
          shortSummary: 'Use `middleware.ts` with tight `config.matcher` rules solely for lightweight redirects, geolocation rewrites, and optimistic session checks—never heavy DB auth alone.',
          whyImportant: 'Relying SOLELY on `middleware.ts` for authentication proved vulnerable to header-spoofing/bypass advisories—ALWAYS verify auth inside your Server Component/Action Data Access Layer (DAL)!',
          realWorldUse: 'Admin route guards, legacy URL redirects, A/B rewrites, and locale detection.',
          explanation: [
            'Always narrow `export const config = { matcher: ["/admin/:path*", "/dashboard/:path*"] }` so static images, fonts, and CSS do not pay Edge Middleware latency.',
            'Security golden rule: `middleware.ts` performs fast optimistic redirects cleanly for UX, while actual database reads/mutations ALWAYS verify real signed sessions inside the Server Data Access Layer (`requireSession()`).'
          ],
          howItWorks: '`NextResponse.redirect(new URL("/login", req.url))` alters the browser URL bar; `NextResponse.rewrite(...)` serves another internal route transparently while keeping the user URL intact.',
          syntax: `export function middleware(req: NextRequest) {\n  if (!req.cookies.get('cp_session')) return NextResponse.redirect(new URL('/login', req.url));\n  return NextResponse.next();\n}\nexport const config = { matcher: ['/admin/:path*', '/dashboard/:path*'] };`,
          keyRules: ['Always exclude `_next/static`, `_next/image`, and `favicon.ico` in `matcher`.', 'NEVER treat `middleware.ts` as your sole auth check—enforce real authorization at every Server Action & DB query!'],
          commonMistakes: ['Importing heavyweight Node ORMs (`prisma` / `pg` native drivers) into Edge Middleware cleanly crashes builds.', 'Running Middleware on ALL routes (`/*`) without matcher exclusions slows static files.'],
          terminology: [
            { term: 'NextResponse.rewrite', definition: 'Internally proxies request to a different App Router path while keeping original URL untouched.' },
            { term: 'Defense-in-Depth Auth', definition: 'Using Middleware for UX redirects while enforcing cryptographic session checks directly at the Server Data Access Layer.' }
          ],
          code: `function runMiddlewareGuard(path: string, hasSessionCookie: boolean) {\n  const protectedPrefix = path.startsWith('/admin') || path.startsWith('/dashboard');\n  if (!protectedPrefix) { const action = 'PASS_PUBLIC'; return { action }; }\n  if (hasSessionCookie) { const action = 'ALLOW_PASS_AND_VERIFY_IN_DAL'; return { action }; }\n  const action = 'REDIRECT';\n  const target = '/login';\n  return { action, target };\n}\nconsole.log(JSON.stringify(runMiddlewareGuard('/admin/studio', false)));\nconsole.log(JSON.stringify(runMiddlewareGuard('/tracks/python', false)));`,
          expectedOutput: '{"action":"REDIRECT","target":"/login"}\n{"action":"PASS_PUBLIC"}',
          lineByLine: [
            { line: "path.startsWith('/admin')", explanation: 'Mirrors `config.matcher` shielding private segments without touching public assets.' },
            { line: 'ALLOW_PASS_AND_VERIFY_IN_DAL', explanation: 'Reminds handlers to still authenticate cleanly inside Server Components/Actions!' }
          ],
          exercise: {
            title: 'Middleware Matcher & Redirect Decision Engine',
            question: 'Write `routeGuard(path, loggedIn)` matching `/admin` or `/profile`, skipping `/_next/static`, returning `"REDIRECT:/login"` or `"NEXT"` (`stdin`: `/admin:false`).',
            requirements: ['Skip static `/_next` paths immediately', 'Redirect unauthenticated `/admin` / `/profile` requests'],
            starterCode: `function routeGuard(path: string, loggedIn: boolean): string {\n  // TODO\n}\nconst [p, ok] = (stdin || '/admin:false').trim().split(':');\nconsole.log(routeGuard(p, ok === 'true'));`,
            hint: 'Check static prefix first, then protected prefixes when `!loggedIn`.',
            testCases: [
              { input: '/admin:false', expectedOutput: 'REDIRECT:/login' },
              { input: '/_next/static/app.js:false', expectedOutput: 'NEXT' }
            ],
            solutionCode: `function routeGuard(path: string, loggedIn: boolean): string {\n  if (path.startsWith('/_next')) return 'NEXT';\n  if ((path.startsWith('/admin') || path.startsWith('/profile')) && !loggedIn) return 'REDIRECT:/login';\n  return 'NEXT';\n}\nconst [p, ok] = (stdin || '/admin:false').trim().split(':');\nconsole.log(routeGuard(p, ok === 'true'));`,
            solutionExplanation: 'Skips static assets cleanly and redirects missing sessions to `/login`.'
          },
          mcqs: [
            { q: 'Critical security reason NEVER to rely SOLELY on `middleware.ts` for authentication in Next.js?', opts: ['Middleware is slow', 'Defense-in-depth requires EVERY Server Component, Route Handler, and `"use server"` Action to verify real sessions right where sensitive data is read/mutated!', 'No cookies in Edge', 'Breaks CSS'], ans: 1, exp: 'Never assume a router layer guarantees Data Access Layer authorization!' },
            { q: 'Difference between `NextResponse.redirect()` and `NextResponse.rewrite()`?', opts: ['Identical', '`redirect` emits HTTP 307/308 changing the browser URL bar; `rewrite` serves another route internally while keeping the original URL visible!', 'Rewrite uses GET only', 'Redirect caches SQL'], ans: 1, exp: 'Great for custom subdomains or legacy slug migrations.' },
            { q: 'Why omit `/api` or `/_next/static` from `config.matcher` in `middleware.ts` cleanly?', opts: ['Fails build', 'Prevents unnecessary Middleware runs on CSS chunks, images, and static files!', 'Breaks `<Link>`', 'Drops headers'], ans: 1, exp: 'Tight matchers minimize Edge compute cost and TTFB overhead.' },
            { q: 'Why does importing `fs` or Node-only native bindings straight inside Edge Middleware fail compilation?', opts: ['Missing npm', 'Edge Runtime lacks Node OS `fs`/`net` APIs—use Web `crypto` / `fetch` or Node runtime cleanly when needed!', 'Blocked CORS', 'Bad syntax'], ans: 1, exp: 'Inspect cookie/JWT verification strictly via lightweight Web Crypto (`jose`).' },
            { q: 'What happens if Middleware checks `req.cookies.get("session")?.value` without verifying its cryptographic signature in DAL?', opts: ['Secure', 'Any visitor can manually set `document.cookie = "session=anything"` unless verified cryptographically on the server!', 'Encrypts auto', 'Returns 404'], ans: 1, exp: 'Always verify HMAC/JWT signatures or opaque DB session IDs!' }
          ]
        },
        {
          id: 'next-auth-dal-patterns',
          title: 'Authentication Flows, Data Access Layer (DAL) & DTO Stripping',
          chapterTitle: 'Chapter 3: SEO, Assets & Edge',
          difficulty: 'Advanced',
          estimatedMinutes: 22,
          subtopics: ['Centralized verifySession() DAL', 'Stripping passwordHash into safe DTOs', 'Role checks (admin vs user)', 'Avoid passing whole DB rows into RSC Client props'],
          shortSummary: 'Centralize session checks in an explicit `verifySession()` Data Access Layer and project explicit DTOs so raw database columns (`passwordHash`) never serialize into client RSC HTML!',
          whyImportant: 'Passing raw Prisma/SQL `user` objects directly into `<ProfileClient user={dbUser} />` embeds hidden fields straight into browser `<script>self.__next_f.push(...)</script>` HTML payloads!',
          realWorldUse: 'Account settings, admin studio security, subscription status, and role-based gates.',
          explanation: [
            'Never pass raw ORM entities cleanly across Server-to-Client boundaries—map strictly required fields (`{ id, name, role }`) inside your Data Access Layer (DTO pattern).',
            'Annotate DAL files with `import "server-only"` cleanly so importing database logic into `"use client"` breaks compilation loudly at build time.'
          ],
          howItWorks: 'Cached per-request `getCurrentUser()` returns a strict minimal `PublicUserDTO | null`, protecting secret columns even during RSC serialization.',
          syntax: `export async function getSafeProfile() {\n  const s = await verifySession();\n  return s ? { id: s.id, name: s.name, role: s.role } : null;\n}`,
          keyRules: ['Project explicit safe DTO objects before crossing into `"use client"` props.', 'Keep `verifySession()` per-request memoized via React `cache()`.'],
          commonMistakes: ['Passing `{ ...rawUserRow }` from DB directly into a Client Component.', 'Forgetting explicit `role === "admin"` check inside admin Server Actions (testing `loggedIn` alone!).'],
          terminology: [
            { term: 'DTO (Data Transfer Object)', definition: 'Explicit minimal subset of fields projected safely for client transport, omitting secret columns.' },
            { term: 'DAL (Data Access Layer)', definition: 'Server-only module encapsulating DB queries, session verification, and DTO mapping.' }
          ],
          code: `function toSafeUserDTO(id: string, email: string, role: string, _passwordHash: string, _apiSecret: string) {\n  return { id, email, role };\n}\nconsole.log('client safe DTO:', JSON.stringify(toSafeUserDTO('u7', 'ada@dev.io', 'admin', '$2b$secret', 'sk_live_999')));`,
          expectedOutput: 'client safe DTO: {"id":"u7","email":"ada@dev.io","role":"admin"}',
          lineByLine: [
            { line: '{ id: row.id, email: row.email, role: row.role }', explanation: 'Explicit allow-list DTO omits `passwordHash` and `apiSecret` cleanly from RSC wire stream.' }
          ],
          exercise: {
            title: 'Role & DTO Boundary Sanitizer',
            question: 'Write `requireAdminDTO(role, hasSecret)` returning `"ALLOW_ADMIN"` strictly when `role === "admin"`, `"FORBIDDEN"` for `"user"`, and never leaking `passwordHash` (`stdin`: `user` -> `FORBIDDEN`).',
            requirements: ['Check explicit `"admin"` role strictly (authenticated `"user"` must return `"FORBIDDEN"`)', 'Print exact status'],
            starterCode: `function requireAdminDTO(role: string): string {\n  // TODO\n}\nconsole.log(requireAdminDTO((stdin || 'user').trim()));`,
            hint: 'Return `role === "admin" ? "ALLOW_ADMIN" : "FORBIDDEN"`.',
            testCases: [
              { input: 'user', expectedOutput: 'FORBIDDEN' },
              { input: 'admin', expectedOutput: 'ALLOW_ADMIN' }
            ],
            solutionCode: `function requireAdminDTO(role: string): string {\n  return role === 'admin' ? 'ALLOW_ADMIN' : 'FORBIDDEN';\n}\nconsole.log(requireAdminDTO((stdin || 'user').trim()));`,
            solutionExplanation: 'Enforces least-privilege RBAC cleanly instead of checking `if (session)` alone.'
          },
          mcqs: [
            { q: 'Why does passing `<ClientProfile user={dbUser} />` directly from an RSC Page risk a data leak even if `<ClientProfile>` only displays `user.name`?', opts: ['CSS hides it', 'ALL enumerable properties on `user` get serialized verbatim into public HTML RSC payload scripts readable via View Source!', 'Browser encrypts it', 'Slow query'], ans: 1, exp: 'Map explicit safe DTOs in your DAL before passing into Client Components!' },
            { q: 'What vulnerability occurs when an Admin Server Action checks `if (!session) throw` WITHOUT checking `session.role === "admin"`?', opts: ['CORS error', 'Privilege escalation (Broken Function Level Auth): ANY normal registered learner can call admin mutations!', '404', 'Hydration bug'], ans: 1, exp: 'Always verify both Authentication AND Authorization role/ownership.' },
            { q: 'Compile-time package ensuring `src/server/db.ts` can NEVER be bundled into browser JS by mistake?', opts: ['`dotenv`', '`import "server-only";`!', '`next/font`', '`use-client`'], ans: 1, exp: 'Triggers a clean build failure if imported across a client boundary.' },
            { q: 'Why wrap `verifySession()` in React `cache()`?', opts: ['Caches across all users dangerously', 'Deduplicates DB/JWT session lookups strictly within ONE incoming HTTP request cleanly!', 'Saves localStorage', 'Skips cookies'], ans: 1, exp: 'Zero cross-user leaks because React `cache()` lasts strictly one server request.' },
            { q: 'Safe rule when exposing `NEXT_PUBLIC_*` environment variables in Next.js?', opts: ['Put Stripe secrets in `NEXT_PUBLIC_`', '`NEXT_PUBLIC_*` gets inlined literally into public browser JS—NEVER store database URLs, JWT secrets, or admin keys with that prefix!', 'Only works on Linux', 'Needs cookie'], ans: 1, exp: 'Keep private secrets strictly un-prefixed (`DATABASE_URL`, `AUTH_SECRET`) on server only.' }
          ]
        },
        {
          id: 'next-fonts-scripts-vitals',
          title: 'Third-Party Scripts (`next/script`), Streaming CSS & Core Web Vitals',
          chapterTitle: 'Chapter 3: SEO, Assets & Edge',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['next/script loading strategies', 'afterInteractive vs lazyOnload', 'Zero blocking external <script> tags', 'Bundle Analyzer pruning'],
          shortSummary: 'Defer third-party analytics and widgets cleanly with `next/script` (`afterInteractive` / `lazyOnload`) so hero paint (LCP) and input readiness (INP) stay snappy.',
          whyImportant: 'Raw synchronous `<script src="...">` inside HTML blocks parsing and wrecks Time to Interactive & Lighthouse scores.',
          realWorldUse: 'Analytics tags, chat widgets, embeddable payment SDKs, and bundle optimization.',
          explanation: [
            '`beforeInteractive` blocks hydration strictly for essential pre-paint polyfills; `afterInteractive` (default) loads non-blocking right after hydration; `lazyOnload` waits for idle browser time.',
            'Monitor JS client size continuously via `@next/bundle-analyzer` so giant date/icon/syntax libraries never accidentally sneak into client chunks.'
          ],
          howItWorks: 'Using `lazyOnload` pushes non-essential chat/widget scripts completely off the critical rendering path.',
          syntax: `<Script src="https://analytics.example.com/tag.js" strategy="afterInteractive" />`,
          keyRules: ['Use `afterInteractive` or `lazyOnload` for analytics/chat scripts—never block initial HTML.', 'Inspect `@next/bundle-analyzer` client chunks cleanly before shipping heavy libraries.'],
          commonMistakes: ['Putting raw `<script>` tags inside `app/layout.tsx` `<head>` manually.', 'Importing 800KB heavy libraries inside `"use client"` when dynamic `next/dynamic(() => import(...), { ssr: false })` loads modals strictly on demand.'],
          terminology: [
            { term: 'afterInteractive', definition: 'Default `next/script` strategy loading scripts promptly after page hydration.' },
            { term: 'next/dynamic', definition: 'Client bundle code-splitting wrapper loading heavy widgets (charts/editors) lazily on demand.' }
          ],
          code: `type ScriptStrategy = 'beforeInteractive' | 'afterInteractive' | 'lazyOnload';\nfunction chooseScriptStrategy(purpose: string): ScriptStrategy {\n  if (purpose === 'consent-banner-blocker') return 'beforeInteractive';\n  if (purpose === 'chat-support-widget') return 'lazyOnload';\n  return 'afterInteractive';\n}\nconsole.log('chat:', chooseScriptStrategy('chat-support-widget'));\nconsole.log('analytics:', chooseScriptStrategy('metrics'));`,
          expectedOutput: 'chat: lazyOnload\nanalytics: afterInteractive',
          lineByLine: [
            { line: "'chat-support-widget' -> 'lazyOnload'", explanation: 'Delays optional support widgets cleanly until browser idle time.' },
            { line: "'metrics' -> 'afterInteractive'", explanation: 'Starts telemetry cleanly right after React hydration completes.' }
          ],
          exercise: {
            title: 'Dynamic Bundle Split Savings',
            question: 'Compute `initialBundleKB` summing ONLY eagerly loaded components (`eager=true`) cleanly from `stdin` (`Header:true:12,Editor:false:180,Chart:false:95`).',
            requirements: ['Sum strictly `eager === "true"` sizes', 'Return exact numeric initial KB'],
            starterCode: `function eagerKB(raw: string): number {\n  // TODO\n}\nconsole.log(eagerKB((stdin || 'Header:true:12,Editor:false:180,Chart:false:95').trim()));`,
            hint: 'Split items on `,`, split fields on `:`, add `Number(kb)` if `flag === "true"`.',
            testCases: [
              { input: 'Header:true:12,Editor:false:180,Chart:false:95', expectedOutput: '12' }
            ],
            solutionCode: `function eagerKB(raw: string): number {\n  return raw.split(',').map((r) => r.split(':')).filter(([, eager]) => eager === 'true').reduce((s, [, , kb]) => s + Number(kb), 0);\n}\nconsole.log(eagerKB((stdin || 'Header:true:12,Editor:false:180,Chart:false:95').trim()));`,
            solutionExplanation: 'Quantifies immediate FCP/INP savings from `next/dynamic` code splitting.'
          },
          mcqs: [
            { q: 'Best `next/script` strategy for an optional live-chat support widget sitting in the bottom corner?', opts: ['`beforeInteractive`', '`lazyOnload` (defers cleanly until browser idle time with zero impact on LCP/INP)!', 'Inline sync `<script>`', '`afterInteractive` blocked'], ans: 1, exp: 'Reserve `beforeInteractive` strictly for critical pre-render blockers.' },
            { q: 'Cleanest way in Next.js to keep a 300KB heavy interactive code-editor / chart library out of initial route JS until clicked?', opts: ['Put in Server Component', 'Wrap client import cleanly with `next/dynamic(() => import("./HeavyChart"), { ssr: false, loading: () => <Skeleton /> })`!', 'Global CSS', 'Put in `middleware.ts`'], ans: 1, exp: 'Splits the heavy chunk lazily with automatic loading fallback.' },
            { q: 'Core Web Vital directly ruined by un-sized `<img>` tags or late non-metric webfont swaps?', opts: ['TTFB', 'CLS (Cumulative Layout Shift)!', 'DNS lookup', 'SSL'], ans: 1, exp: '`next/image` width/height & `next/font` eliminate CLS spikes.' },
            { q: 'Core Web Vital directly improved by Server Components eliminating unnecessary client JS hydration work?', opts: ['Cookie TTL', 'INP (Interaction to Next Paint) & TBT!', 'Font height', 'Cache headers'], ans: 1, exp: 'Less JS parsed on main thread equals snappy interactive responses.' },
            { q: 'Which Next.js plugin visualizes client vs server bundle chunks interactively?', opts: ['`eslint`', '`@next/bundle-analyzer`!', '`postcss`', '`prettier`'], ans: 1, exp: 'Spots accidental moment.js/lodash full imports in client bundles immediately.' }
          ]
        },
        {
          id: 'next-edge-vs-node-runtime',
          title: 'Node.js vs Edge Runtime, `serverExternalPackages` & Scaling',
          chapterTitle: 'Chapter 3: SEO, Assets & Edge',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Node runtime default advantages', 'When Edge fits (low-latency rewrites)', 'Native addon compatibility', 'Regional DB latency trap'],
          shortSummary: 'Choose Node.js runtime cleanly by default for full library compatibility and co-located DB queries—reserving Edge runtime strictly for stateless middleware and fast geo-routing.',
          whyImportant: 'Moving database-heavy RSC pages onto distributed Edge regions WITHOUT globally replicated DBs multiplies TCP round-trip waterfalls around the world!',
          realWorldUse: 'Serverless function tuning, heavy PDF/image binary generation (`sharp`), and geo redirects.',
          explanation: [
            'Default `runtime = "nodejs"` supports full `fs`, native C++ bindings, and pooled PostgreSQL/TCP sockets co-located beside your primary DB region.',
            'Global Edge execution hurts when an Edge worker in Tokyo makes 6 sequential TCP queries back to a US-East Postgres instance—keep DB pages near your DB region!'
          ],
          howItWorks: 'Configuring `export const runtime = "nodejs"` keeps heavy native SDKs (`pdfkit`, `bcrypt`, `prisma`) fast cleanly without Web-API shims.',
          syntax: `export const runtime = 'nodejs'; // co-located near primary DB for single-region fast queries`,
          keyRules: ['Keep DB-intensive pages cleanly in Node runtime co-located with the database.', 'Do not force Edge runtime globally across DB-backed App Router segments.'],
          commonMistakes: ['Putting Edge runtime on pages making multi-roundtrip SQL queries.', 'Installing heavy native packages inside Edge routes without checking Node vs Edge compatibility.'],
          terminology: [
            { term: 'Node.js Runtime', definition: 'Full Next.js serverless runtime supporting OS APIs, native libraries, and pooled DB TCP connections.' },
            { term: 'Co-location Latency', definition: 'Matching compute region directly next to primary database region to keep query RTT under ~2ms.' }
          ],
          code: `function estimateRegionRTT(queries: number, rttMs: number): number {\n  return queries * rttMs;\n}\nconsole.log('co-located node (2ms RTT):', estimateRegionRTT(4, 2) + 'ms');\nconsole.log('distant edge (140ms RTT):', estimateRegionRTT(4, 140) + 'ms');`,
          expectedOutput: 'co-located node (2ms RTT): 8ms\ndistant edge (140ms RTT): 560ms',
          lineByLine: [
            { line: 'queries * rttMs', explanation: 'Illustrates why cross-region DB calls wipe out global Edge startup gains.' }
          ],
          exercise: {
            title: 'Runtime Selector Guard',
            question: 'Write `pickRuntime(needsNativeOrDb)` returning `"nodejs"` when `"true"` else `"edge"` (`stdin`: `true`).',
            requirements: ['Default DB & native dependencies cleanly to `"nodejs"`', 'Use `"edge"` only for stateless lightweight needs'],
            starterCode: `function pickRuntime(needsDb: string): string {\n  // TODO\n}\nconsole.log(pickRuntime((stdin || 'true').trim()));`,
            hint: 'Return `needsDb === "true" ? "nodejs" : "edge"`.',
            testCases: [
              { input: 'true', expectedOutput: 'nodejs' },
              { input: 'false', expectedOutput: 'edge' }
            ],
            solutionCode: `function pickRuntime(needsDb: string): string {\n  return needsDb === 'true' ? 'nodejs' : 'edge';\n}\nconsole.log(pickRuntime((stdin || 'true').trim()));`,
            solutionExplanation: 'Aligns DB compute near database servers cleanly.'
          },
          mcqs: [
            { q: 'Why can deploying a Postgres-heavy Next.js SSR page to global Edge regions be SLOWER than a single regional Node server next to Postgres?', opts: ['No CSS', 'Cross-ocean round-trips (`~150ms` each) between distant Edge PoPs and a centralized DB multiply DB waterfall latency dramatically!', 'Edge runs slower JS', 'Breaks TypeScript'], ans: 1, exp: 'Co-locate DB-querying compute directly beside the database!' },
            { q: 'When does Edge runtime shine genuinely in Next.js?', opts: ['Generating heavy PDFs', 'Lightweight `middleware.ts` auth/geo redirects, A/B header rewrites, or regional Redis/KV lookups!', 'Uploading 2GB streams', 'Running `sharp`'], ans: 1, exp: 'Ultra-fast cold starts for stateless edge routing decisions.' },
            { q: 'Default Next.js App Router runtime if no `export const runtime` is written?', opts: ['Edge', 'Node.js (`"nodejs"`)!', 'Deno', 'WebAssembly'], ans: 1, exp: 'Full ecosystem compatibility by default.' },
            { q: 'Which Next.js config option tells builds NOT to bundle native C++/Prisma server packages weirdly inside RSC builds?', opts: ['`images.unoptimized`', '`serverExternalPackages: ["..."]` in `next.config.ts`!', '`reactStrictMode`', '`trailingSlash`'], ans: 1, exp: 'Keeps native `.node` addons resolved cleanly at runtime.' },
            { q: 'Before switching `runtime = "edge"` for speed, first metric to inspect?', opts: ['DOM count', 'Whether `useCache` / static `generateStaticParams` + CDN caching already makes TTFB <20ms cleanly on Node!', 'Package.json version', 'Favicon size'], ans: 1, exp: 'Static CDN caching beats live compute everywhere.' }
          ]
        },
        {
          id: 'next-internationalization-ppr',
          title: 'i18n Routing `[locale]`, Draft Mode & Hybrid Rendering Architecture',
          chapterTitle: 'Chapter 3: SEO, Assets & Edge',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['Subpath locale segments /[lang]/...', 'Negotiating Accept-Language cleanly', 'CMS Draft Mode cookie preview', 'Combining static shell + dynamic Suspense'],
          shortSummary: 'Support localized `/[lang]/tracks` routes cleanly with validated locale allow-lists and build hybrid shells combining static CDN content with streaming personalized slots.',
          whyImportant: 'Using an unvalidated `[lang]` parameter lets unknown paths trigger crashes unless guarded by `notFound()`; hybrid `<Suspense>` unlocks fast shells for personalized navbars.',
          realWorldUse: 'Multilingual SaaS docs, headless CMS draft previews, and personalized storefront homepages.',
          explanation: [
            'Inspect supported locales (`["en", "es", "hi"]`) inside `generateStaticParams` + validate incoming `const { lang } = await params` cleanly calling `notFound()` on unsupported codes.',
            'Wrap personalized `<UserAvatar />` cleanly inside `<Suspense>` inside an otherwise static page so the public catalog shell caches swiftly while user pills stream.'
          ],
          howItWorks: 'Middleware redirects bare `/` -> `/en` via negotiated headers while keeping static dictionaries cleanly isolated to Server Components so zero extra translation JSON ships to browsers.',
          syntax: `if (!LOCALES.includes(lang)) notFound();\nconst dict = await getDictionary(lang); // runs 100% on server!`,
          keyRules: ['Keep large translation JSON dictionaries in Server Components whenever possible.', 'Always check locale allow-lists before dynamic dictionary imports!'],
          commonMistakes: ['Allowing dynamic `import(`./dict/${lang}.json`)` without validating `lang` against an allow-list first.', 'Shipping 500KB of 12 unused languages straight into client components!'],
          terminology: [
            { term: 'Locale Subpath Routing', definition: 'Structuring `app/[lang]/...` so every localized route owns clean SEO URLs and canonicals.' },
            { term: 'Hybrid Shell + Streaming', definition: 'Serving static layout/hero immediately while streaming per-user personalized `<Suspense>` slots.' }
          ],
          code: `const SUPPORTED_LOCALES = new Set(['en', 'es', 'fr', 'de']);\nfunction negotiateLocale(headerLang: string): string {\n  const code = headerLang.split(',')[0].slice(0, 2).toLowerCase();\n  return SUPPORTED_LOCALES.has(code) ? code : 'en';\n}\nconsole.log('es-MX:', negotiateLocale('es-MX,es;q=0.9,en;q=0.8'));\nconsole.log('xx-ZZ:', negotiateLocale('xx-ZZ'));`,
          expectedOutput: 'es-MX: es\nxx-ZZ: en',
          lineByLine: [
            { line: 'SUPPORTED_LOCALES.has(code)', explanation: 'Strictly allow-lists locale keys before reading translation dictionaries.' },
            { line: "return ... : 'en'", explanation: 'Falls back deterministically to English default cleanly.' }
          ],
          exercise: {
            title: 'Allow-Listed Locale URL Negotiator',
            question: 'Write `resolveLocaleUrl(accept, path)` prefixing supported (`en,hi,ja`) 2-letter locale cleanly, defaulting `"en"`, (`stdin`: `hi-IN|/tracks` -> `/hi/tracks`).',
            requirements: ['Extract 2-char primary subtag safely', 'Allow strictly `["en", "hi", "ja"]`, else default `"en"`'],
            starterCode: `const ALLOWED = new Set(['en', 'hi', 'ja']);\nfunction resolveLocaleUrl(lang: string, path: string): string {\n  // TODO\n}\nconst [l, p] = (stdin || 'hi-IN|/tracks').trim().split('|');\nconsole.log(resolveLocaleUrl(l, p));`,
            hint: 'Take `lang.slice(0, 2).toLowerCase()`, check `ALLOWED.has`, prepend `/` + code + path.',
            testCases: [
              { input: 'hi-IN|/tracks', expectedOutput: '/hi/tracks' },
              { input: 'pt-BR|/about', expectedOutput: '/en/about' }
            ],
            solutionCode: `const ALLOWED = new Set(['en', 'hi', 'ja']);\nfunction resolveLocaleUrl(lang: string, path: string): string {\n  const code = lang.slice(0, 2).toLowerCase();\n  const safe = ALLOWED.has(code) ? code : 'en';\n  return '/' + safe + path;\n}\nconst [l, p] = (stdin || 'hi-IN|/tracks').trim().split('|');\nconsole.log(resolveLocaleUrl(l, p));`,
            solutionExplanation: 'Prevents unvalidated path segment injection into localized dynamic routes.'
          },
          mcqs: [
            { q: 'Why load translation JSON dictionaries inside Next.js Server Components instead of Client Components?', opts: ['No JSON on client', 'Server Components format strings cleanly on the server, sending zero raw unused language bundles to the client browser!', 'Faster CSS', 'Supports emojis'], ans: 1, exp: 'Keeps browser JS bundles ultra-lightweight.' },
            { q: 'What MUST happen inside `[lang]/page.tsx` before doing `await getDictionary(lang)`?', opts: ['Reload page', 'Validate `lang` strictly against an explicit allow-list (`["en", "es"]`) and call `notFound()` otherwise!', 'Ignore validation', 'Set cookie'], ans: 1, exp: 'Stops path-traversal or build-chunk runtime errors on bogus URL segments.' },
            { q: 'How does CMS `draftMode().enable()` work safely in Next.js?', opts: ['Publicizes drafts globally', 'Sets an encrypted bypass preview cookie exclusively for that editor’s browser session so public visitors still see published static pages!', 'Deletes cache', 'Disables SSR'], ans: 1, exp: 'Lets writers preview unpublished CMS entries cleanly on live URLs.' },
            { q: 'What SEO tag helps search engines understand `/en/tracks` and `/es/tracks` are localized versions of the same page?', opts: ['`<meta keywords>`', '`metadata.alternates.languages` (`hreflang` tags)!', '`robots: noindex`', '`<link rel="icon">`'], ans: 1, exp: 'Avoids duplicate-content penalties across languages.' },
            { q: 'Why wrap an auth-dependent `<UserHeaderPill />` inside `<Suspense>` rather than reading `cookies()` in root `layout.tsx`?', opts: ['Larger CSS', 'Isolates cookie dynamism strictly to the `<Suspense>` subtree cleanly instead of forcing the entire route dynamic!', 'Skips `<head>`', 'Required in JSX'], ans: 1, exp: 'Enables fast static shells alongside personalized corners.' }
          ]
        }
      ]
    },
    {
      id: 'next-m4-production-testing',
      title: 'Module 4: Production Engineering, Testing & Deployment',
      description: 'Master testing App Router & Actions, security headers/CSP, TypeScript strictness, production error logging, and deployment checklists.',
      topics: [
        {
          id: 'next-testing-playwright-vitest',
          title: 'Testing Next.js: Unit Actions, Async RSC & Playwright E2E',
          chapterTitle: 'Chapter 4: Production & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Testing pure DAL & Zod schemas in Vitest', 'Testing async RSC workflows via Playwright', 'Verifying real HTTP status 404/307', 'Never trust shallow mocks alone'],
          shortSummary: 'Combine fast Vitest unit tests on pure DAL/validators with Playwright E2E browser journeys that verify real streaming RSC HTML, redirects, and Server Actions.',
          whyImportant: 'Testing async Server Components (`async function Page()`) in old jsdom unit runners breaks or requires heavy mocks—Playwright tests the real Next.js server directly!',
          realWorldUse: 'PR CI pipelines blocking broken dynamic routes, 404 regressions, and form validation errors.',
          explanation: [
            'Separate pure validation & domain logic into plain TypeScript functions tested instantly in Vitest.',
            'Run Playwright against `next build && next start` (production output!) cleanly to verify real HTTP 404 status, middleware redirects, dark-mode persistence, and Server Actions.'
          ],
          howItWorks: 'Production build + Playwright catches build-only errors (`useSearchParams` missing Suspense, Node vs Edge conflicts) that `next dev` sometimes hides.',
          syntax: `// CI order: tsc --noEmit -> lint -> vitest run -> next build -> playwright test`,
          keyRules: ['Test against production `next build`, not solely dev mode.', 'Unit-test pure domain rules & DAL mappers; E2E-test full Server Component + Action routes with Playwright.'],
          commonMistakes: ['Mocking `next/navigation` + `fetch` so heavily in unit tests that broken live routes pass CI undetected.', 'Skipping `tsc --noEmit` alongside builds.'],
          terminology: [
            { term: 'Test Pyramid Fit', definition: 'Fast Vitest tests on pure logic/validators paired cleanly with Playwright end-to-end tests on real built Next.js routes.' },
            { term: 'CI Production Gate', definition: 'Running typecheck, lint, `next build`, and E2E checks automatically before merging PRs.' }
          ],
          code: `function summarizeCi(names: string[], results: boolean[]): string {\n  const idx = results.findIndex((p) => !p);\n  return idx !== -1 ? 'BLOCKED_AT:' + names[idx] : 'DEPLOY_READY';\n}\nconsole.log(summarizeCi(['typecheck', 'next-build', 'playwright'], [true, true, true]));`,
          expectedOutput: 'DEPLOY_READY',
          lineByLine: [
            { line: 'steps.find((s) => !s.passed)', explanation: 'Stops deploy pipeline cleanly at first failing type, build, or E2E assertion.' }
          ],
          exercise: {
            title: 'Production Route Smoke Evaluator',
            question: 'Write `verifyHttpSmoke(path, status)` returning `"PASS"` if `(/tracks/` + `200)` OR `(/missing` + `404)` OR `(/admin` + `307)`, else `"FAIL"` (`stdin`).',
            requirements: ['Check exact expected production status codes per route', 'Parse `path:status` from `stdin`'],
            starterCode: `function verifyHttpSmoke(path: string, code: number): string {\n  // TODO\n}\nconst [p, c] = (stdin || '/missing:404').trim().split(':');\nconsole.log(verifyHttpSmoke(p, Number(c)));`,
            hint: 'Match `/missing`->404, `/admin`->307, `/tracks/`->200.',
            testCases: [
              { input: '/missing:404', expectedOutput: 'PASS' },
              { input: '/missing:200', expectedOutput: 'FAIL' }
            ],
            solutionCode: `function verifyHttpSmoke(path: string, code: number): string {\n  if (path === '/missing' && code === 404) return 'PASS';\n  if (path === '/admin' && code === 307) return 'PASS';\n  if (path.startsWith('/tracks/') && code === 200) return 'PASS';\n  return 'FAIL';\n}\nconst [p, c] = (stdin || '/missing:404').trim().split(':');\nconsole.log(verifyHttpSmoke(p, Number(c)));`,
            solutionExplanation: 'Verifies real HTTP semantics across SSR pages, 404 boundaries, and auth redirects.'
          },
          mcqs: [
            { q: 'Best automated tool to test full async Server Components (`page.tsx`) + Middleware redirects + Server Actions together honestly?', opts: ['CSS linter', 'Playwright E2E tests against `next build && next start`!', 'Shallow Enzyme', 'HTML validator'], ans: 1, exp: 'Tests real Next.js server streaming, cookies, and status codes without fragile mocks.' },
            { q: 'Why always test `next build` in CI even when `npm run dev` runs cleanly locally?', opts: ['Faster laptop', '`next build` enforces strict TypeScript checks, static prerender rules (`useSearchParams` in Suspense), and server/client boundary constraints that `dev` skips!', 'Changes CSS', 'Saves RAM'], ans: 1, exp: 'Never wait for production Vercel deploys to discover build errors.' },
            { q: 'What part of a Next.js app belongs cleanly inside millisecond Vitest unit tests?', opts: ['CSS grid spacing', 'Pure helper calculators, Zod validation schemas, DTO mappers, and reducer logic!', 'Real Chrome PDF print', 'Vercel DNS'], ans: 1, exp: 'Zero DOM setup required; tests run in <50ms.' },
            { q: 'HTTP check confirming a branded Next.js `not-found.tsx` actually works for SEO?', opts: ['Inspect font', 'Confirm the HTTP status header is genuinely `404` (not `200 OK` rendering an error div)!', 'Click footer', 'Check favicon'], ans: 1, exp: 'Prevents soft-404 crawl pollution cleanly.' },
            { q: 'Before shipping a PR touching React Hooks or Next caching, essential 3-command check?', opts: ['Check dark mode only', 'Typecheck (`tsc --noEmit`), Lint, and `next build` (plus targeted unit/E2E suite)!', 'Clear node_modules', 'Minify PNGs'], ans: 1, exp: 'Catches regressions systematically across every layer.' }
          ]
        },
        {
          id: 'next-security-headers-csp',
          title: 'Security Headers, CSRF Origin Checks & Hardening `next.config`',
          chapterTitle: 'Chapter 4: Production & Testing',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['Strict response headers in next.config', 'Built-in Server Action Origin/Host check', 'Disabling poweredByHeader', 'Safe external image remotePatterns'],
          shortSummary: 'Configure `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` / CSP `frame-ancestors`, and strict `images.remotePatterns` inside `next.config.ts`.',
          whyImportant: 'Allowing wildcard `**` remote image hosts lets attackers abuse your `/_next/image` proxy to fetch arbitrary remote SVGs or DoS external URLs!',
          realWorldUse: 'Production Next.js security audits, clickjacking defense, and SSRF image-proxy protection.',
          explanation: [
            'Restrict `images.remotePatterns` strictly to specific CDN hostnames (`images.unsplash.com`, your S3 bucket)—never wildcard `hostname: "**"`!',
            'Disable `poweredByHeader: false` and attach baseline headers (`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `frame-ancestors`).'
          ],
          howItWorks: 'Next.js Server Actions already compare `Origin` vs `Host` headers automatically to guard against cross-site form POST CSRF attacks—and never expose secret endpoints on `GET` state mutations!',
          syntax: `images: { remotePatterns: [{ protocol: 'https', hostname: 'cdn.codepulse.dev' }] },\npoweredByHeader: false`,
          keyRules: ['Lock `images.remotePatterns` strictly to trusted HTTPS hostnames.', 'Never mutate database state inside `GET` Route Handlers!'],
          commonMistakes: ['Setting `dangerouslyAllowSVG: true` on `next/image` without strict `contentSecurityPolicy` sandbox.', 'Putting `Access-Control-Allow-Origin: *` alongside `Allow-Credentials: true` on API routes.'],
          terminology: [
            { term: 'remotePatterns', definition: 'Strict allow-list configuring which external HTTPS image hosts `/_next/image` is permitted to optimize.' },
            { term: 'X-Content-Type-Options: nosniff', definition: 'Stops browsers from MIME-sniffing arbitrary uploaded bytes as executable scripts.' }
          ],
          code: `function isAllowedImageHost(urlStr: string, allowedHosts: string[]): boolean {\n  try {\n    const u = new URL(urlStr);\n    return u.protocol === 'https:' && allowedHosts.includes(u.hostname);\n  } catch { return false; }\n}\nconsole.log('trusted:', isAllowedImageHost('https://cdn.codepulse.dev/logo.png', ['cdn.codepulse.dev']));\nconsole.log('ssrf:', isAllowedImageHost('http://169.254.169.254/latest', ['cdn.codepulse.dev']));`,
          expectedOutput: 'trusted: true\nssrf: false',
          lineByLine: [
            { line: "u.protocol === 'https:' && allowedHosts.includes(u.hostname)", explanation: 'Prevents SSRF and insecure image proxy abuse.' }
          ],
          exercise: {
            title: 'Strict Origin Header CSRF Validator',
            question: 'Write `verifyOrigin(origin, expectedHost)` returning `"ALLOW"` only if parsed `new URL(origin).host === expectedHost`, else `"BLOCK_CSRF"` (`stdin`: `https://codepulse.dev|codepulse.dev`).',
            requirements: ['Validate exact hostname/port equality cleanly', 'Catch malformed URL strings as `"BLOCK_CSRF"`'],
            starterCode: `function verifyOrigin(origin: string, host: string): string {\n  // TODO\n}\nconst [o, h] = (stdin || 'https://codepulse.dev|codepulse.dev').trim().split('|');\nconsole.log(verifyOrigin(o, h));`,
            hint: 'Parse `new URL(origin).host === host` inside `try/catch`.',
            testCases: [
              { input: 'https://codepulse.dev|codepulse.dev', expectedOutput: 'ALLOW' },
              { input: 'https://evil.example|codepulse.dev', expectedOutput: 'BLOCK_CSRF' }
            ],
            solutionCode: `function verifyOrigin(origin: string, host: string): string {\n  try {\n    return new URL(origin).host === host ? 'ALLOW' : 'BLOCK_CSRF';\n  } catch {\n    return 'BLOCK_CSRF';\n  }\n}\nconst [o, h] = (stdin || 'https://codepulse.dev|codepulse.dev').trim().split('|');\nconsole.log(verifyOrigin(o, h));`,
            solutionExplanation: 'Enforces exact same-origin parity on sensitive state-changing POST requests.'
          },
          mcqs: [
            { q: 'Security risk of configuring `images: { remotePatterns: [{ protocol: "https", hostname: "**" }] }` in `next.config`?', opts: ['CSS breaks', 'Lets any external URL abuse your `/_next/image` endpoint as an image/SSRF proxy or bandwidth sink!', 'Stops fonts', 'Breaks `<Link>`'], ans: 1, exp: 'Whitelist exact trusted image CDN domain names strictly.' },
            { q: 'How do Next.js Server Actions defend against Cross-Site Request Forgery (CSRF) natively?', opts: ['Captchas', 'Automatically compares request `Origin` against allowed `Host` (plus `SameSite=Lax` cookies)!', 'Disables POST', 'Forces `GET`'], ans: 1, exp: 'Complement by ensuring state mutations never happen on `GET` requests.' },
            { q: 'Why set `X-Content-Type-Options: nosniff` cleanly in response headers?', opts: ['Speeds JS', 'Stops browsers from executing disguised HTML/JS files sniffed inside innocent `.txt`/image responses!', 'Compresses PNG', 'Hides status'], ans: 1, exp: 'Baseline OWASP header protection.' },
            { q: 'Which CSP directive replaces legacy `X-Frame-Options: DENY` reliably in modern browsers to block clickjacking?', opts: ['`img-src`', '`frame-ancestors \'none\';` (or `\'self\'`)!', '`script-src`', '`default-src`'], ans: 1, exp: 'Stops malicious sites from embedding your dashboard inside hidden `<iframe>` layers.' },
            { q: 'If `next/image` enables `dangerouslyAllowSVG: true`, what mandatory companion setting prevents inline `<script>` inside SVGs?', opts: ['`priority`', 'Strict `contentDispositionType: "attachment"` + `contentSecurityPolicy` blocking scripts!', 'Dark mode', '`unoptimized`'], ans: 1, exp: 'Sandboxes user-uploaded SVG vectors cleanly.' }
          ]
        },
        {
          id: 'next-observability-deployment',
          title: 'Observability, `instrumentation.ts`, Health Checks & Standalone Builds',
          chapterTitle: 'Chapter 4: Production & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['instrumentation.ts boot hook', 'onRequestError central telemetry', 'output: "standalone" Docker images', 'Graceful /api/health probes'],
          shortSummary: 'Hook structured boot & error capture via `instrumentation.ts`, build tiny Docker containers using `output: "standalone"`, and add lightweight `/api/health` readiness probes.',
          whyImportant: 'Standard `next start` Docker images bundle 600MB+ of `node_modules`—`output: "standalone"` shrinks production runtime containers cleanly down below ~100MB!',
          realWorldUse: 'Vercel observability, Docker/Kubernetes deployments, Sentry server capture, and uptime monitors.',
          explanation: [
            'Next.js `instrumentation.ts` runs `register()` cleanly once on server boot (great for tracing SDKs) and `onRequestError` captures uncaught RSC/Route errors systematically.',
            'Expose a minimal `GET /api/health` route checking light readiness without exposing raw internal error stacks publicly.'
          ],
          howItWorks: 'Setting `output: "standalone"` emits `.next/standalone` containing strictly traced runtime dependencies so containers boot fast without full devDependencies.',
          syntax: `// next.config.ts -> output: 'standalone'\nexport function register() { /* init OpenTelemetry / error tracer once at boot */ }`,
          keyRules: ['Do NOT ship raw DB exception messages to client responses—log request ID + message safely on server.', 'Keep `/api/health` crisp and non-cached (`force-dynamic`).'],
          commonMistakes: ['Returning `err.stack` in JSON API 500 responses (leaks file paths and SQL schema info!).', 'Forgetting to copy `public/` and `.next/static` when packaging `.next/standalone` in Docker!'],
          terminology: [
            { term: 'output: "standalone"', definition: 'Next.js trace build outputting a minimal self-contained `server.js` bundle ideal for Docker.' },
            { term: 'instrumentation.ts', definition: 'Root hook file executing startup telemetry (`register`) and central error hooks (`onRequestError`).' }
          ],
          code: `function formatSafeServerError(requestId: string, errMessage: string, isProd: boolean) {\n  const ok = !1;\n  const message = isProd ? 'Internal server error' : errMessage;\n  return { ok, requestId, message };\n}\nconsole.log(JSON.stringify(formatSafeServerError('req_9f2', 'ECONNREFUSED 10.0.1.5:5432', true)));`,
          expectedOutput: '{"ok":false,"requestId":"req_9f2","message":"Internal server error"}',
          lineByLine: [
            { line: "isProd ? 'Internal server error' : errMessage", explanation: 'Masks sensitive internal IPs/schemas in production while logging `requestId` for trace correlation.' }
          ],
          exercise: {
            title: 'Health Probe Response Evaluator',
            question: 'Write `healthCheck(dbUp)` returning HTTP status `200` + `"ok"` when `"up"`, or `503` + `"degraded"` when `"down"` (`stdin`: `down` -> `503:degraded`).',
            requirements: ['Return `503` on unhealthy dependency state', 'Parse `"up"` or `"down"` cleanly from `stdin`'],
            starterCode: `function healthCheck(db: string): string {\n  // TODO\n}\nconsole.log(healthCheck((stdin || 'down').trim()));`,
            hint: 'Return `db === "up" ? "200:ok" : "503:degraded"`.',
            testCases: [
              { input: 'down', expectedOutput: '503:degraded' },
              { input: 'up', expectedOutput: '200:ok' }
            ],
            solutionCode: `function healthCheck(db: string): string {\n  return db === 'up' ? '200:ok' : '503:degraded';\n}\nconsole.log(healthCheck((stdin || 'down').trim()));`,
            solutionExplanation: 'Emits honest 503 readiness status for load balancers without leaking connection strings.'
          },
          mcqs: [
            { q: 'Docker benefit of `output: "standalone"` in `next.config.ts`?', opts: ['Disables CSS', 'Next.js traces ONLY needed runtime dependencies into a compact `.next/standalone/server.js`, slashing Docker image size cleanly!', 'Adds Apache', 'Removes React'], ans: 1, exp: 'Remember to copy `.next/static` and `public/` beside `.next/standalone`!' },
            { q: 'Why NEVER return raw `error.message` from SQL/Prisma catches straight in public `route.ts` 500 JSON?', opts: ['Too slow', 'Leaks internal table names, file paths, and internal IP hosts to attackers!', 'Breaks fetch', 'Invalid JSON'], ans: 1, exp: 'Log full trace internally paired with a clean `requestId` returned safely to callers.' },
            { q: 'Purpose of root `src/instrumentation.ts` (`register()` / `onRequestError()`) in Next.js 15?', opts: ['Style fonts', 'Single official hook for OpenTelemetry tracing init and centralized server error reporting across RSC, Actions, and Routes!', 'Run client loops', 'Optimize PNG'], ans: 1, exp: 'Replaces brittle global monkey-patching.' },
            { q: 'What status code should `/api/health` return if a readiness dependency check fails?', opts: ['`200 OK`', '`503 Service Unavailable` cleanly so load balancers stop routing new traffic to that instance!', '`301 Moved`', '`404`'], ans: 1, exp: 'Standard Kubernetes/load-balancer readiness contract.' },
            { q: 'Rule for Vercel / multi-instance Next.js `revalidateTag` vs in-memory `new Map()` caches?', opts: ['Global `Map` syncs magically', 'Process-local `new Map()` diverges across serverless lambdas—use shared Next Data Cache or Redis!', 'Use `localStorage`', 'Disabled in Node'], ans: 1, exp: 'Shared cache backends stay coherent across auto-scaled replicas.' }
          ]
        },
        {
          id: 'next-typed-links-env-hygiene',
          title: 'Strict Typed Routes, Env Validation (`env.ts`) & Architecture Hygiene',
          chapterTitle: 'Chapter 4: Production & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Startup env schema validation', 'Clean client/server split modules', 'Typed navigation builders', 'Zero dead links check'],
          shortSummary: 'Fail fast at startup on missing environment variables using an explicit `env` schema validator and build single-source route helpers cleanly eliminating broken hardcoded URL strings.',
          whyImportant: 'Discovering a typo like `DATABSE_URL` lazily 2 hours after deploy inside one admin form is painful; validating env config upfront catches misconfigurations instantaneously.',
          realWorldUse: 'T3-style typed `env.ts`, centralized `routes.ts` builders, and multi-environment CI parity.',
          explanation: [
            'Validate required environment variables once cleanly at server boot (except conditionally skipped during static build steps when needed via schema flags).',
            'Centralize dynamic route patterns (`routes.track(slug)`, `routes.lesson(track, slug)`) so renaming URL paths updates `<Link>`, `redirect()`, and `sitemap.ts` uniformly.'
          ],
          howItWorks: 'Single canonical route helpers guarantee links, canonical URLs, and OpenGraph metadata stay 100% consistent across App Router folders.',
          syntax: `export const routes = {\n  track: (slug: string) => \`/tracks/\${encodeURIComponent(slug)}\`,\n  lesson: (track: string, topic: string) => \`/tracks/\${track}/\${topic}\`\n};`,
          keyRules: ['Never read scattered `process.env.FOO!` non-null assertions across 30 files—centralize validated `env`.', 'URL-encode dynamic segments cleanly with `encodeURIComponent` when constructing paths programmatically.'],
          commonMistakes: ['Exposing server secrets inside client env validation schemas.', 'Hardcoding `/track/` (singular) on one card while real route folder is `/tracks/` (plural)!'],
          terminology: [
            { term: 'Canonical Route Helpers', definition: 'Pure builder functions ensuring links, redirects, and sitemaps never drift on URL typos.' },
            { term: 'Fail-Fast Env Schema', definition: 'Boot-time config validation surfacing missing API keys/secrets with explicit names immediately.' }
          ],
          code: `function checkEnv(presentKeys: string[], required: string[]): string[] {\n  const set = new Set(presentKeys);\n  return required.filter((k) => !set.has(k));\n}\nconst missing = checkEnv(['AUTH_SECRET'], ['AUTH_SECRET', 'DATABASE_URL']);\nconsole.log('missing keys:', JSON.stringify(missing));`,
          expectedOutput: 'missing keys: ["DATABASE_URL"]',
          lineByLine: [
            { line: "!raw[k] || raw[k]!.trim() === ''", explanation: 'Catches missing OR empty-string environment configs before handling user traffic.' }
          ],
          exercise: {
            title: 'Canonical Next.js URL Path Builder',
            question: 'Write `lessonHref(track, topic)` safely encoding both parameters (`track/topic` from `stdin`, e.g. `cpp|c++ basics` -> `/tracks/cpp/c%2B%2B%20basics`).',
            requirements: ['Encode segments cleanly via `encodeURIComponent`', 'Format `/tracks/<track>/<topic>`'],
            starterCode: `function lessonHref(track: string, topic: string): string {\n  // TODO\n}\nconst [tr, tp] = (stdin || 'cpp|c++ basics').trim().split('|');\nconsole.log(lessonHref(tr, tp));`,
            hint: 'Return `` `/tracks/${encodeURIComponent(track)}/${encodeURIComponent(topic)}` ``.',
            testCases: [
              { input: 'cpp|c++ basics', expectedOutput: '/tracks/cpp/c%2B%2B%20basics' },
              { input: 'nextjs|rsc', expectedOutput: '/tracks/nextjs/rsc' }
            ],
            solutionCode: `function lessonHref(track: string, topic: string): string {\n  return '/tracks/' + encodeURIComponent(track) + '/' + encodeURIComponent(topic);\n}\nconst [tr, tp] = (stdin || 'cpp|c++ basics').trim().split('|');\nconsole.log(lessonHref(tr, tp));`,
            solutionExplanation: 'Guarantees safe URL-encoded paths across Next.js Links, redirects, and sitemaps.'
          },
          mcqs: [
            { q: 'Why centralize validated environment variables in one `env.ts` file instead of scattering `process.env.KEY!` everywhere?', opts: ['Smaller JS', 'Surfaces missing/empty secrets loudly with exact key names immediately instead of random undefined crashes later!', 'Encrypts keys', 'Enables CORS'], ans: 1, exp: 'Fail-fast validation prevents silent deployment misconfigurations.' },
            { q: 'Bug solved permanently by centralized `routes.lesson(track, topic)` URL helpers?', opts: ['CSS mismatch', 'Broken links / 404s when one button links `/track/dsa` while the real folder is `/tracks/dsa`!', 'Slow DB', 'Hydration mismatch'], ans: 1, exp: 'One canonical helper drives Links, `redirect()`, and `sitemap.ts`.' },
            { q: 'Why pass dynamic route strings through `encodeURIComponent(slug)` before navigating?', opts: ['Adds spaces', 'Characters like `+`, `?`, `#`, or spaces in raw strings (`c++`) break URL routing paths otherwise!', 'Shortens URL', 'Skips SSR'], ans: 1, exp: 'Preserves safe unambiguous segment boundaries.' },
            { q: 'Rule when putting API keys into `vercel` / Next env settings needed ONLY by Route Handlers?', opts: ['Prefix `NEXT_PUBLIC_`', 'Do NOT prefix with `NEXT_PUBLIC_` cleanly—only non-prefixed vars stay hidden from browser JS bundles!', 'Put in `public/`', 'Store in HTML'], ans: 1, exp: 'Only public publishable keys (`NEXT_PUBLIC_SITE_URL`) belong in client bundles.' },
            { q: 'Optional Next.js TypeScript flag enabling compile-time checking of `<Link href="...">` strings cleanly?', opts: ['`strictNullChecks`', '`typedRoutes: true` in `next.config`!', '`allowJs`', '`declaration`'], ans: 1, exp: 'Flags non-existent static route `<Link>` typos directly in TS IDE!' }
          ]
        },
        {
          id: 'next-monorepo-server-actions-perf',
          title: 'Avoiding Waterfalls in Layouts, Edge Caching Headers & Cold-Start Polish',
          chapterTitle: 'Chapter 4: Production & Testing',
          difficulty: 'Advanced',
          estimatedMinutes: 18,
          subtopics: ['Lean root layouts', 'Cache-Control on public Route GETs', 'Minimal RSC serialization payloads', 'Tree-shaking shared UI libs'],
          shortSummary: 'Keep `app/layout.tsx` ultra-lean without slow data awaits, pass minimal serialized props across RSC boundaries, and configure proper CDN `Cache-Control` headers cleanly.',
          whyImportant: 'An un-awaited slow query or bloated 1MB JSON payload passed from Server into Client Component slows HTML download AND doubles client hydration payload in `<script>`!',
          realWorldUse: 'Fast SaaS landing + catalog routes, high-traffic docs sites, and lean mobile web loads.',
          explanation: [
            'Remember RSC Serialization Weight: passing a full 200-field CMS/DB record array into a Client Component embeds BOTH the rendered HTML AND the raw JSON props array in page HTML!',
            'Project strictly needed fields on the server (or render static content as HTML inside Server Components without copying raw bodies into Client props).'
          ],
          howItWorks: 'Selecting minimal DTO fields cuts HTML document weight dramatically on content-heavy tracks and catalogs.',
          syntax: `const lightCards = tracks.map(({ id, slug, title, count }) => ({ id, slug, title, count })); // strips massive markdown bodies!`,
          keyRules: ['Strip massive prose/code markdown bodies before passing list arrays into Client catalog components.', 'Keep `app/layout.tsx` lightweight—never await slow personalized fetches blocking every page.'],
          commonMistakes: ['Passing all 68 full courses (with 2,000 lessons markdown!) directly from RSC page into a small `<SearchModal />` Client prop!', 'Using generic `SELECT *` queries straight into `<ClientGrid items={rows} />`.'],
          terminology: [
            { term: 'RSC Payload Duplication', definition: 'Sending oversized JSON arrays across `"use client"` boundaries inflates initial HTML size noticeably.' },
            { term: 'Projection / DTO Slimming', definition: 'Selecting solely IDs/titles/badges needed by the interactive client widget before boundary serialization.' }
          ],
          code: `function projectCatalogIndex(id: string, title: string, _markdownBody: string) {\n  return [{ id, title }];\n}\nconst id = 't1';\nconst title = 'RSC';\nconst markdownBody = 'A'.repeat(2000);\nconst heavy = [{ id, title, markdownBody }];\nconsole.log('raw len:', JSON.stringify(heavy).length, 'slim len:', JSON.stringify(projectCatalogIndex(id, title, markdownBody)).length);`,
          expectedOutput: 'raw len: 2045 slim len: 27',
          lineByLine: [
            { line: 'topics.map(({ id, title }) => ({ id, title }))', explanation: 'Drops heavy lesson prose cleanly before crossing into Client Component props (`2046 -> 27 bytes`!).' }
          ],
          exercise: {
            title: 'RSC Boundary Payload Slimmer',
            question: 'Write `slimProps(item)` given `id|title|body` from `stdin` returning `{ id, title }` JSON cleanly without `body` (`1|Intro|HugeBody...`).',
            requirements: ['Drop bulky `body` cleanly before Client hydration', 'Output compact `{ id, title }` JSON'],
            starterCode: `function slimProps(id: string, title: string, _body: string) {\n  // TODO\n}\nconst [i, t, b] = (stdin || '1|Intro|HugeBody').trim().split('|');\nconsole.log(JSON.stringify(slimProps(i, t, b)));`,
            hint: 'Return `{ id, title }` ignoring `_body`.',
            testCases: [
              { input: '1|Intro|HugeBody', expectedOutput: '{"id":"1","title":"Intro"}' }
            ],
            solutionCode: `function slimProps(id: string, title: string, _body: string) {\n  return { id, title };\n}\nconst [i, t, b] = (stdin || '1|Intro|HugeBody').trim().split('|');\nconsole.log(JSON.stringify(slimProps(i, t, b)));`,
            solutionExplanation: 'Dramatically reduces serialized Next.js RSC HTML script weight on catalog and search routes.'
          },
          mcqs: [
            { q: 'Why did `<SearchClientModal allTracks={ALL_TRACKS} />` jump Next.js HTML document size from 40 KB to 1.4 MB?', opts: ['Too much CSS', 'Passing giant rich lesson objects straight across `"use client"` serializes the entire `ALL_TRACKS` JSON tree into the SSR HTML payload!', 'Too many fonts', 'Large favicon'], ans: 1, exp: 'Project strictly `{ id, slug, title, tags }` summaries before crossing to client!' },
            { q: 'Best place to format heavy Markdown into HTML in Next.js App Router?', opts: ['Inside `"use client"` modal', 'Inside a pure Server Component—zero Markdown parser KB ships to the browser and only clean HTML crosses!', 'Inside `middleware.ts`', 'Inside `useEffect`'], ans: 1, exp: 'Zero client bundle bloat and cleaner SEO output.' },
            { q: 'Why avoid slow `await fetchRecentActivity()` inside top root `app/layout.tsx`?', opts: ['Missing keys', 'Root layout runs on EVERY route—blocking it stalls public `/` and `/about` unless deferred cleanly in `<Suspense>`!', 'Breaks CSS', 'Fails TS'], ans: 1, exp: 'Keep root layouts fast and lean.' },
            { q: 'Correct HTTP header for a public `GET /api/catalog-meta` Route Handler CDN-cached 5 minutes with stale-while-revalidate?', opts: ['`Cache-Control: no-store`', '`Cache-Control: public, s-maxage=300, stale-while-revalidate=60`!', '`Pragma: no-cache`', '`Vary: *`'], ans: 1, exp: 'Lets CDN serve fast edges while refreshing quietly in the background.' },
            { q: 'If you forget `export const dynamic = "force-dynamic"` on a time-sensitive health `GET` Route Handler (Next 14) without reading `req`, what happened?', opts: ['Ran dynamically always', 'Static caching served stale cached health JSON from build time until revalidated!', 'Crashed server', 'Returned 404'], ans: 1, exp: 'Explicitly opt dynamic endpoints cleanly (Next 15 defaults uncached cleanly).' }
          ]
        },
        {
          id: 'next-streaming-ppr-shell',
          title: 'Hybrid Static Shells, `<Suspense>` Slots & Route Segment Configs',
          chapterTitle: 'Chapter 4: Production & Testing',
          difficulty: 'Advanced',
          estimatedMinutes: 18,
          subtopics: ['Static nav/chrome + dynamic user pill', 'Avoiding accidental root cookies()', 'experimental_ppr mental model', 'Fast streaming TTFB'],
          shortSummary: 'Keep static outer page shells instant on CDN edge caches while isolating per-user or live metrics strictly inside granular `<Suspense>` Server slots.',
          whyImportant: 'Reading cookies in outer page layouts destroys edge caching cleanly across the entire layout hierarchy; isolating dynamic children preserves instant TTFB.',
          realWorldUse: 'Course homepages mixing public hero/syllabus with logged-in completion badges.',
          explanation: [
            'Wrap dynamic `<UserStreakPill />` inside `<Suspense fallback={<PillSkeleton />}>` so outer static marketing/track sections flush immediately.',
            'Configure segment exports cleanly (`maxDuration`, `dynamic`, `revalidate`) only on routes requiring overrides.'
          ],
          howItWorks: 'Streaming chunks push resolved dynamic HTML blocks seamlessly into placeholder comments without full-page blocking.',
          syntax: `export const maxDuration = 30;\n// Static outer Page + <Suspense fallback={...}><PersonalizedUserBadge /></Suspense>`,
          keyRules: ['Keep dynamic APIs (`cookies()`, `headers()`) isolated inside deep async child Server Components.', 'Configure generous `maxDuration` explicitly on long AI/export route handlers.'],
          commonMistakes: ['Putting `cookies()` cleanly at top of `app/layout.tsx` instead of a nested `<UserNav />` inside `<Suspense>`.'],
          terminology: [
            { term: 'Static Outer Shell', definition: 'Pre-rendered public HTML portions delivered instantaneously before dynamic personalized Suspense holes resolve.' },
            { term: 'maxDuration', definition: 'Route segment export overriding serverless timeout budget for heavy jobs.' }
          ],
          code: `function evalHybridTtfb(shellStatic: boolean, staticMs: number, userMs: number) {\n  return { firstByteMs: shellStatic ? staticMs : staticMs + userMs, personalizedMs: Math.max(staticMs, userMs) };\n}\nconsole.log('hybrid shell:', JSON.stringify(evalHybridTtfb(true, 18, 220)));`,
          expectedOutput: 'hybrid shell: {"firstByteMs":18,"personalizedMs":220}',
          lineByLine: [
            { line: 'shellStatic ? staticMs : ...', explanation: 'Static outer chrome streams at 18ms instead of blocking behind 220ms user session queries.' }
          ],
          exercise: {
            title: 'Hybrid Shell Placement Check',
            question: 'Return `"ISOLATED_OK"` if `cookieScope === "leafSuspense"`, else `"BLOCKS_SHELL"` (`stdin`: `leafSuspense`).',
            requirements: ['Verify cookies stay isolated cleanly in Suspense child', 'Print exact status'],
            starterCode: `function checkCookieScope(scope: string): string {\n  // TODO\n}\nconsole.log(checkCookieScope((stdin || 'leafSuspense').trim()));`,
            hint: 'Return `scope === "leafSuspense" ? "ISOLATED_OK" : "BLOCKS_SHELL"`.',
            testCases: [
              { input: 'leafSuspense', expectedOutput: 'ISOLATED_OK' },
              { input: 'rootLayout', expectedOutput: 'BLOCKS_SHELL' }
            ],
            solutionCode: `function checkCookieScope(scope: string): string {\n  return scope === 'leafSuspense' ? 'ISOLATED_OK' : 'BLOCKS_SHELL';\n}\nconsole.log(checkCookieScope((stdin || 'leafSuspense').trim()));`,
            solutionExplanation: 'Preserves instant outer page shell flushing ahead of personalized user widgets.'
          },
          mcqs: [
            { q: 'Why wrap `<NavbarUserMenu />` (which calls `cookies()`) inside `<Suspense>` inside a static page?', opts: ['No reason', 'Prevents `cookies()` from blocking the static outer page shell cleanly—static HTML flushes immediately while user UI streams!', 'Hides user menu', 'Skips CSS'], ans: 1, exp: 'Key pattern behind instant Next.js hybrid shells.' },
            { q: 'What route segment export caps timeout duration cleanly for a heavy CSV/PDF route handler on Vercel?', opts: ['`revalidate`', '`export const maxDuration = 60;`!', '`dynamicParams`', '`preferredRegion`'], ans: 1, exp: 'Prevents premature 10s serverless termination on heavy report exports.' },
            { q: 'Which `<Suspense>` fallback matches high UX polish without CLS layout shifts?', opts: ['Blank string `""`', 'Dimension-matched `<Skeleton />` holding the exact height/width of the streaming widget!', 'Full screen overlay', 'Alert box'], ans: 1, exp: 'Zero layout shift when streamed markup swaps cleanly in.' },
            { q: 'What happens if `fetch()` inside a dynamic Suspense child forgets `{ cache: "no-store" }` or expects fresh user data cleanly?', opts: ['Next 15 stays uncached cleanly by default!', 'Crashes app', 'Always caches forever', 'Fails CORS'], ans: 0, exp: 'Remember Next 15 defaults `fetch` cleanly to dynamic per request unless cached explicitly.' },
            { q: 'Where should error fallback isolation sit around a streaming non-critical `<RelatedCourses />` slot?', opts: ['Skip error handling', 'Pair `<ErrorBoundary fallback={<SmallNotice />}>` cleanly around `<Suspense>` so one widget error never breaks main content!', 'Use `global-error`', 'Reload route'], ans: 1, exp: 'Fault tolerance per streaming slot.' }
          ]
        },
        {
          id: 'next-file-uploads-presigned',
          title: 'Direct Presigned Object Uploads & Serverless Body Size Limits',
          chapterTitle: 'Chapter 4: Production & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['4.5MB serverless payload limit', 'Presigned S3/R2 upload URLs', 'Server Action size & extension checks', 'Never buffer 100MB videos via Node'],
          shortSummary: 'Bypass serverless 4.5MB request body limits cleanly by issuing short-lived presigned upload URLs from authenticated Server Actions directly to S3/R2.',
          whyImportant: 'Proxying 50MB video/PDF uploads directly through Next.js Route Handlers/Server Actions hits Vercel payload caps (`413 Content Too Large`) and wastes serverless RAM!',
          realWorldUse: 'User avatars, student project ZIP uploads, and video lesson pipelines.',
          explanation: [
            'Authenticate user + validate MIME/extension + file byte ceiling inside a lightweight Server Action, mint a 60-second S3/R2 presigned PUT URL, and let the browser PUT bytes straight to object storage!',
            'Wait cleanly on server confirmation webhook or save resulting object key cleanly back to DB afterward.'
          ],
          howItWorks: 'Serverless function handles tiny ~200-byte JSON signing metadata instead of buffering multi-megabyte binary streams.',
          syntax: `// 1) Action validates size/mime -> returns { uploadUrl, key }\n// 2) Client fetches PUT uploadUrl with File bytes directly to storage!`,
          keyRules: ['Always validate allowed MIME types & max file size cleanly BEFORE signing upload URLs.', 'Set short presigned URL expiry (`<= 120` seconds) and Content-Length conditions.'],
          commonMistakes: ['Uploading large binaries directly into Server Actions crashes with `413 Payload Too Large` on serverless platforms!', 'Trusting uploaded file extensions blindly without server/CDN Content-Type enforcement.'],
          terminology: [
            { term: 'Presigned PUT URL', definition: 'Short-lived cryptographically signed object-storage URL authorizing one browser upload directly to S3/R2.' },
            { term: '413 Payload Too Large', definition: 'HTTP error triggered when serverless request bodies exceed platform limits (~4.5MB).' }
          ],
          code: `function selectUploadTransport(sizeMB: number) {\n  if (sizeMB > 100) { const method = 'REJECT_MAX_SIZE'; const status = '413'; return { method, status }; }\n  if (sizeMB > 4) { const method = 'PRESIGNED_DIRECT_PUT'; const status = '200'; return { method, status }; }\n  const method = 'PRESIGNED_OR_ACTION';\n  const status = '200';\n  return { method, status };\n}\nconsole.log(JSON.stringify(selectUploadTransport(25)));\nconsole.log(JSON.stringify(selectUploadTransport(250)));`,
          expectedOutput: '{"method":"PRESIGNED_DIRECT_PUT","status":"200"}\n{"method":"REJECT_MAX_SIZE","status":"413"}',
          lineByLine: [
            { line: 'sizeMB > 4 -> PRESIGNED_DIRECT_PUT', explanation: 'Avoids Vercel/Lambda 4.5MB payload limit cleanly via browser-to-S3 direct upload.' }
          ],
          exercise: {
            title: 'Upload MIME & Size Gate',
            question: 'Write `checkUpload(mime, mb)` returning `"SIGN_OK"` strictly for `"image/png"` or `"application/pdf"` with `mb <= 10`, else `"REJECT"` (`stdin`: `image/png:8`).',
            requirements: ['Allow only explicit safe MIME list and `<= 10` MB', 'Print `"SIGN_OK"` or `"REJECT"`'],
            starterCode: `const SAFE_MIME = new Set(['image/png', 'application/pdf']);\nfunction checkUpload(mime: string, mb: number): string {\n  // TODO\n}\nconst [m, sz] = (stdin || 'image/png:8').trim().split(':');\nconsole.log(checkUpload(m, Number(sz)));`,
            hint: 'Return `SAFE_MIME.has(mime) && mb > 0 && mb <= 10 ? "SIGN_OK" : "REJECT"`.',
            testCases: [
              { input: 'image/png:8', expectedOutput: 'SIGN_OK' },
              { input: 'text/html:1', expectedOutput: 'REJECT' },
              { input: 'application/pdf:25', expectedOutput: 'REJECT' }
            ],
            solutionCode: `const SAFE_MIME = new Set(['image/png', 'application/pdf']);\nfunction checkUpload(mime: string, mb: number): string {\n  return SAFE_MIME.has(mime) && mb > 0 && mb <= 10 ? 'SIGN_OK' : 'REJECT';\n}\nconst [m, sz] = (stdin || 'image/png:8').trim().split(':');\nconsole.log(checkUpload(m, Number(sz)));`,
            solutionExplanation: 'Prevents dangerous `.html`/executable uploads and oversized payloads cleanly before signing.'
          },
          mcqs: [
            { q: 'Why do serverless platforms fail when uploading a 25MB video through a Next.js `"use server"` FormData Action directly?', opts: ['Slow React', 'Serverless HTTP request limits (~4.5MB on Vercel) reject payloads with `413 Payload Too Large`—use presigned direct S3/R2 URLs!', 'Needs JPEG', 'Blocked CORS'], ans: 1, exp: 'Client PUTs bytes straight to cloud storage cleanly while Next signs auth + saves metadata.' },
            { q: 'Why NEVER allow users to upload arbitrary `text/html` or unsigned `.svg` files straight back onto your primary app origin?', opts: ['Uses RAM', 'Uploaded HTML/SVG served inline on the primary domain executes same-origin stored XSS stealing cookies!', 'Slower DNS', 'CSS clips'], ans: 1, exp: 'Serve user uploads strictly from an isolated CDN domain (`cdn-usercontent.com`) with `Content-Disposition` headers.' },
            { q: 'Why mint presigned S3 upload URLs strictly with short expiration (`60s`) AND signed `Content-Length` / `Content-Type` constraints?', opts: ['Saves URL text', 'Prevents attackers from reusing URLs days later or uploading 5GB garbage blobs under your account!', 'Faster CSS', 'Enables Edge'], ans: 1, exp: 'Enforces exact policy parity directly at storage provider.' },
            { q: 'By default in Next.js 14/15, what is the default `serverActions.bodySizeLimit` cap?', opts: ['50 MB', '`1 MB` cleanly configurable via `next.config` (still use presigned URLs for larger media)!', 'Unlimited', '100 KB'], ans: 1, exp: 'Small JSON limits protect server memory cleanly.' },
            { q: 'Where should cleanup happen if a user uploads an avatar to S3 cleanly then abandons closing the browser before clicking "Save Profile"?', opts: ['Never mind', 'Store `pending` prefix / lifecycle bucket rule auto-purging unconfirmed temp keys after 24h!', 'Delete DB', 'Block clicks'], ans: 1, exp: 'Avoids orphaned unreferenced S3 billing clutter cleanly.' }
          ]
        }
      ]
    },
    {
      id: 'next-m5-projects-interview',
      title: 'Module 5: Projects & Senior Next.js Interview Prep',
      description: 'Senior App Router interview prep plus Beginner, Intermediate, and Capstone Next.js TypeScript projects.',
      topics: [
        {
          id: 'next-interview-prep',
          title: 'Top Next.js App Router Interview Questions (RSC, Caching, Actions, Middleware)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 25,
          subtopics: ['Server vs Client boundary rules', 'Request Memoization vs Data Cache', 'Action authorization & DAL DTOs', 'Streaming & SEO metadata'],
          shortSummary: 'Synthesize App Router architecture for senior interviews: RSC wire serialization, cache invalidation tags, Middleware defense-in-depth, and streaming.',
          whyImportant: 'Staff/senior full-stack interviews drill directly on Next.js caching nuances, RSC security boundaries, and SSR waterfall fixes.',
          realWorldUse: 'Senior Next.js technical interviews and architecture audits.',
          explanation: [
            'Be ready to trace exactly when a Server Component is bundled cleanly vs leaked across `"use client"`, and why Middleware redirects NEVER replace DAL authorization.',
            'Explain caching cleanly across React `cache()` (single-request deduplication) vs Data Cache (`revalidateTag` persistence).'
          ],
          howItWorks: 'Verify route classification, boundary serialization, and authorization invariants cleanly in code.',
          syntax: `// Interview Golden Rule: Server by default -> Push 'use client' to leaves -> Auth inside EVERY Action/DAL -> Tag-based invalidation`,
          keyRules: ['Keep DB & secrets guarded cleanly by `server-only` DAL modules.', 'Deduplicate repeated request queries cleanly via React `cache()`.'],
          commonMistakes: ['Explaining `useEffect` data fetching as primary Next App Router data loading instead of Server Components + Suspense!'],
          terminology: [
            { term: 'Serialization Seam', definition: 'Boundary at `"use client"` where cross-boundary props must be plain JSON-compatible structures or Server JSX slots.' },
            { term: 'Soft vs Hard Navigation', definition: 'Client `<Link>` RSC swap keeping layouts mounted vs full HTTP URL load.' }
          ],
          code: `function auditNextEndpoint(hasAuthCheckInAction: boolean, stripsSecretsInDto: boolean, usesSuspenseForSlowPanel: boolean): string {\n  return hasAuthCheckInAction && stripsSecretsInDto && usesSuspenseForSlowPanel ? 'PROD_READY' : 'NEEDS_FIX';\n}\nconsole.log(auditNextEndpoint(true, true, true));`,
          expectedOutput: 'PROD_READY',
          lineByLine: [
            { line: 'hasAuthCheckInAction && stripsSecretsInDto', explanation: 'Verifies core App Router security & boundary hygiene checks.' }
          ],
          exercise: {
            title: 'App Router Security & Perf Gate',
            question: 'Write `auditRoute(flags)` reading `auth:dto:parallel` (`true:true:true`) from `stdin`, printing `"PASS"` only when all 3 are `"true"`, else `"FIX"`.',
            requirements: ['Check all three flags cleanly', 'Print `"PASS"` or `"FAIL"`? Print `"PASS"` or `"FIX"` per exact spec'],
            starterCode: `function auditRoute(raw: string): string {\n  // TODO\n}\nconsole.log(auditRoute((stdin || 'true:true:true').trim()));`,
            hint: 'Split on `:` and check `.every((x) => x === "true") ? "PASS" : "FIX"`.',
            testCases: [
              { input: 'true:true:true', expectedOutput: 'PASS' },
              { input: 'false:true:true', expectedOutput: 'FIX' }
            ],
            solutionCode: `function auditRoute(raw: string): string {\n  return raw.split(':').every((x) => x === 'true') ? 'PASS' : 'FIX';\n}\nconsole.log(auditRoute((stdin || 'true:true:true').trim()));`,
            solutionExplanation: 'Enforces Action auth, DTO minimization, and waterfall elimination.'
          },
          mcqs: [
            { q: 'Why CANNOT a `"use client"` component import and render an `async function ServerUserList()` directly inside itself?', opts: ['No async in browser', 'Importing a file inside `"use client"` pulls it into the browser JS bundle; pass `<ServerUserList />` as `{children}` from a parent Server Component instead!', 'CSS fails', 'Missing key'], ans: 1, exp: 'Composition pattern solves Server-inside-Client cleanly.' },
            { q: 'What happens in Next.js App Router if you only verify user authentication inside `middleware.ts` and skip checks inside `route.ts` / Server Actions?', opts: ['Completely secure', 'Vulnerable if middleware matchers miss a path or edge bypass occurs—ALWAYS verify session + role right in the Action/DAL!', 'Faster load', 'Auto-logs out'], ans: 1, exp: 'Defense-in-depth stops broken auth advisories completely.' },
            { q: 'How can `generateMetadata()` and `Page()` share the exact same database track lookup without running 2 SQL queries?', opts: ['Store in `localStorage`', 'Wrap the DB getter inside React `cache(async (slug) => ...)`!', 'Use `useMemo`', 'Put in `middleware`'], ans: 1, exp: 'Automatically deduplicates per single incoming HTTP render request.' },
            { q: 'Which file fixes HTTP status `200` soft-404s when `/tracks/does-not-exist` is requested?', opts: ['`404.html`', 'Call `notFound()` inside `page.tsx` paired with `not-found.tsx` (emits real HTTP `404` status)!', '`error.tsx`', '`default.tsx`'], ans: 1, exp: 'Real 404 prevents thin pages from polluting search indexes.' },
            { q: 'Core Web Vitals bug fixed directly by wrapping `<CatalogSearchFilters />` (`useSearchParams`) cleanly in `<Suspense>`?', opts: ['Font flicker', 'Allows `next build` to prerender the surrounding static HTML shell instantaneously rather than failing build!', 'Adds cookies', 'Removes alt'], ans: 1, exp: 'Required boundary around `useSearchParams()` in Next App Router.' }
          ]
        },
        {
          id: 'next-project-beginner',
          title: 'Project 1 (Beginner): Dynamic Track Slug & Metadata Resolver',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 25,
          subtopics: ['Slug validation + 404 emit', 'Dynamic OpenGraph title template', 'Canonical track path formatting'],
          shortSummary: 'Build the typed Next.js route resolver and `generateMetadata` helper validating track slugs cleanly, generating branded titles, and returning HTTP 404 on unknown slugs.',
          whyImportant: 'Dynamic App Router tracks need exact 404 guards and clean SEO titles per route.',
          realWorldUse: 'Learning platform catalogs, docs portals, and product detail pages.',
          explanation: ['Validate slug lookup cleanly, fall back to 404 cleanly when absent, and emit title + canonical metadata.'],
          howItWorks: 'Resolves static track metadata cleanly into typed SEO descriptors.',
          syntax: `return found ? { status: 200, title: found.title + ' | CodePulse' } : { status: 404, title: 'Not Found | CodePulse' };`,
          keyRules: ['Always emit `404` status on missing dynamic entries.', 'Keep metadata helper side-effect free and `cache()` friendly.'],
          commonMistakes: ['Returning 200 OK empty HTML for invalid slugs cleanly hurt search rankings.'],
          terminology: [{ term: 'Dynamic Metadata', definition: 'Per-route OpenGraph and page title generation keyed from async URL `params`.' }],
          code: `const DB = new Map([['nextjs', 'Next.js App Router'], ['dsa', 'DSA Track']]);\nfunction resolveTrackPage(slug: string) {\n  const matched = DB.get(slug);\n  const title = matched ? matched + ' | CodePulse' : '404 | CodePulse';\n  return matched ? { status: 200, title } : { status: 404, title };\n}\nconsole.log(JSON.stringify(resolveTrackPage('nextjs')));\nconsole.log(JSON.stringify(resolveTrackPage('unknown')));`,
          expectedOutput: '{"status":200,"title":"Next.js App Router | CodePulse"}\n{"status":404,"title":"404 | CodePulse"}',
          lineByLine: [
            { line: 'const title = DB[slug]', explanation: 'Resolves track title cleanly on server prior to rendering.' },
            { line: 'status: 404', explanation: 'Triggers `notFound()` equivalent honestly for nonexistent paths.' }
          ],
          exercise: {
            title: 'Track SEO & Status Resolver',
            question: 'Write `seoMeta(slug)` matching `dsa` -> `"200:DSA | CodePulse"` or unknown -> `"404:Missing | CodePulse"` (`stdin`).',
            requirements: ['Handle known vs unknown slugs deterministically', 'Format status + title cleanly'],
            starterCode: `const TRACKS = new Map([['dsa', 'DSA'], ['react', 'React']]);\nfunction seoMeta(slug: string): string {\n  // TODO\n}\nconsole.log(seoMeta((stdin || 'dsa').trim()));`,
            hint: 'Look up `TRACKS.get(slug)` and format `"200:" + title + " | CodePulse"` or `"404:Missing | CodePulse"`.',
            testCases: [
              { input: 'dsa', expectedOutput: '200:DSA | CodePulse' },
              { input: 'nope', expectedOutput: '404:Missing | CodePulse' }
            ],
            solutionCode: `const TRACKS = new Map([['dsa', 'DSA'], ['react', 'React']]);\nfunction seoMeta(slug: string): string {\n  const t = TRACKS.get(slug);\n  return t ? '200:' + t + ' | CodePulse' : '404:Missing | CodePulse';\n}\nconsole.log(seoMeta((stdin || 'dsa').trim()));`,
            solutionExplanation: 'Combines strict 404 slug checks with unified branded OpenGraph titles.'
          },
          mcqs: [
            { q: 'Which Next.js navigation helper triggers `not-found.tsx` with true HTTP 404 status inside `page.tsx`?', opts: ['`throw Error`', '`notFound()` from `next/navigation`!', '`redirect("/404")`', '`return null`'], ans: 1, exp: 'Avoid redirecting to `/404` which emits HTTP 307 instead of clean 404!' },
            { q: 'Why wrap `TRACKS` lookup cleanly in React `cache()` when used in both `generateMetadata` and `Page`?', opts: ['Saves RAM', 'Deduplicates database reads within the exact same request pass!', 'Auto-indexes SEO', 'Enables CORS'], ans: 1, exp: 'Single DB round-trip powers metadata + HTML.' },
            { q: 'Best filename for a custom 404 component inside `app/`?', opts: ['`app/404.tsx`', '`app/not-found.tsx`!', '`app/missing.tsx`', '`app/error.tsx`'], ans: 1, exp: 'App Router reserves `not-found.tsx` explicitly.' },
            { q: 'What Next 15+ prop change affects BOTH `Page` and `generateMetadata` on `[slug]`?', opts: ['No JSX', '`params` and `searchParams` must be `await`ed as Promises!', 'Removed `slug`', 'Sync cookies'], ans: 1, exp: '`const { slug } = await params;` cleanly.' },
            { q: 'Why include canonical OpenGraph `url` inside `generateMetadata`?', opts: ['Faster build', 'Produces crisp link preview cards across X/LinkedIn/WhatsApp and consolidates duplicate URL signals!', 'Skips CSS', 'Enables Edge'], ans: 1, exp: 'Essential production sharing polish.' }
          ]
        },
        {
          id: 'next-project-intermediate',
          title: 'Project 2 (Intermediate): Tagged Cache + Validated Server Action Pipeline',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 30,
          subtopics: ['Authenticated Server Action guard', 'Zod-style input validation', 'Scoped revalidateTag cache busting'],
          shortSummary: 'Implement a production bookmark mutation Action verifying caller auth session, rejecting invalid topic slugs cleanly, and invalidating ONLY the affected user/track cache tag.',
          whyImportant: 'Combines secure backend Server Action validation with surgical `revalidateTag` freshness.',
          realWorldUse: 'Bookmarking, user notes saving, and CMS course publishing.',
          explanation: ['Enforce session check first, validate payload next, execute write cleanly, and bust scoped tag cleanly.'],
          howItWorks: 'Returns `{ ok, invalidatedTag, error }` envelope deterministically.',
          syntax: `if (!session) return { ok: false, error: 'UNAUTHORIZED' };\nrevalidateTag('bookmarks:' + session.userId);`,
          keyRules: ['Verify session before DB write.', 'Never revalidate `"/"` globally when scoped tag invalidation works.'],
          commonMistakes: ['Invalidating global caches or ignoring missing session in Actions.'],
          terminology: [{ term: 'Scoped Tag Invalidation', definition: 'Purging `bookmarks:<userId>` cleanly so other users stay warm in cache.' }],
          code: `function saveBookmarkAction(userId: string, topicId: string) {\n  if (!userId || !/^[a-z0-9-]+$/.test(topicId)) {\n    const ok = !1;\n    const purgedTag = null;\n    return { ok, status: !userId ? 401 : 400, purgedTag };\n  }\n  const ok = !0;\n  const purgedTag = 'bookmarks:' + userId;\n  return { ok, status: 200, purgedTag };\n}\nconsole.log(JSON.stringify(saveBookmarkAction('u42', 'next-routing-rsc')));`,
          expectedOutput: '{"ok":true,"status":200,"purgedTag":"bookmarks:u42"}',
          lineByLine: [
            { line: 'if (!req.userId) return { ok: false, status: 401', explanation: 'Blocks unauthenticated Server Action POST calls immediately.' },
            { line: "purgedTag: 'bookmarks:' + req.userId", explanation: 'Purges strictly that single user’s bookmark cache cleanly.' }
          ],
          exercise: {
            title: 'Action Auth & Tag Pipeline',
            question: 'Write `runBookmarkAction(userId, topicSlug)` reading `user|slug` from `stdin` (`none|dsa` -> `401`, `u1|BAD!` -> `400`, `u1|dsa` -> `200:bookmarks:u1`).',
            requirements: ['Check non-`"none"` `userId` first, then `^[a-z0-9-]+$` slug regex', 'Print status + optional tag'],
            starterCode: `function runBookmarkAction(uid: string, slug: string): string {\n  // TODO\n}\nconst [u, s] = (stdin || 'u1|dsa').trim().split('|');\nconsole.log(runBookmarkAction(u, s));`,
            hint: 'Return `"401"` if `!uid || uid === "none"`, `"400"` on bad slug, else `"200:bookmarks:" + uid`.',
            testCases: [
              { input: 'none|dsa', expectedOutput: '401' },
              { input: 'u1|dsa', expectedOutput: '200:bookmarks:u1' }
            ],
            solutionCode: `function runBookmarkAction(uid: string, slug: string): string {\n  if (!uid || uid === 'none') return '401';\n  if (!/^[a-z0-9-]+$/.test(slug)) return '400';\n  return '200:bookmarks:' + uid;\n}\nconst [u, s] = (stdin || 'u1|dsa').trim().split('|');\nconsole.log(runBookmarkAction(u, s));`,
            solutionExplanation: 'Enforces real authentication, payload validation, and scoped per-user tag invalidation.'
          },
          mcqs: [
            { q: 'Why derive `userId` cleanly from the verified server session cookie instead of accepting `formData.get("userId")`?', opts: ['Shorter code', 'Any client can forge form inputs (`userId=admin`)—session tokens on the server guarantee real identity!', 'Faster regex', 'Saves CSS'], ans: 1, exp: 'Never trust client-supplied identity fields.' },
            { q: 'Why purge `bookmarks:${userId}` instead of `revalidatePath("/", "layout")` on every bookmark click?', opts: ['Simpler word', 'Preserves shared public catalog caches for all other users cleanly without redundant origin load!', 'Uses Edge', 'Clears cookies'], ans: 1, exp: 'Surgical tag invalidation scales smoothly.' },
            { q: 'Expected return convention for user input typo errors (`400`) inside Actions?', opts: ['Crash app', 'Return `{ ok: false, error }` data cleanly without hitting uncaught `error.tsx`!', 'Reload tab', 'Delete session'], ans: 1, exp: 'Keeps user input intact for immediate fix.' },
            { q: 'Wait—can a malicious site POST cross-origin form requests into a Server Action?', opts: ['Yes without checks', 'Next.js checks matching `Origin` vs `Host` headers cleanly automatically on Server Actions!', 'Only GETs fail', 'No POST exists'], ans: 1, exp: 'Built-in origin validation blocks cross-site CSRF tricks.' },
            { q: 'If bookmark status also updates a user profile client list, what Next hook reflects the change immediately while the Action runs?', opts: ['`useId`', '`useOptimistic`!', '`useLayoutEffect`', '`useRef`'], ans: 1, exp: 'Updates button UI instantaneously and settles on real server response.' }
          ]
        },
        {
          id: 'next-project-capstone',
          title: 'Project 3 (Capstone): Multi-Tenant Hybrid Dashboard DAL + Streaming Router',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 35,
          subtopics: ['Middleware guard + DAL RBAC verification', 'Safe DTO boundary projection', 'Parallel widget timing & fallback'],
          shortSummary: 'Unify Edge Middleware redirects, Defense-in-Depth DAL role verification, safe DTO stripping, and parallel streaming widget resolution in one Next.js capstone.',
          whyImportant: 'Demonstrates complete production App Router engineering cleanly across auth, speed, and security boundaries.',
          realWorldUse: 'Multi-tenant SaaS admin/org dashboards and enterprise analytics portals.',
          explanation: ['Gate access both optimistically via redirect and strictly inside DAL with DTO projection before streaming independent panels concurrently.'],
          howItWorks: 'Simulates an end-to-end authenticated dashboard load tracking status, RBAC role, sanitized DTO keys, and streaming panel completion.',
          syntax: `// Middleware redirect -> Verify Session in DAL -> Strip passwordHash DTO -> Stream parallel panels`,
          keyRules: ['Verify role strictly in DAL even after Middleware passes.', 'Project safe DTO fields strictly before crossing `"use client"` boundaries.'],
          commonMistakes: ['Returning full DB user objects or crashing entire page if one optional widget fails.'],
          terminology: [{ term: 'Multi-Layer Guard', definition: 'Middleware UX redirect backed by authoritative server DAL verification and DTO stripping.' }],
          code: `function serveDashboard(cookieOk: boolean, role: string, email: string, _secretHash: string, metricsMs: number, feedMs: number) {\n  if (!cookieOk) { const redirect = '/login'; return { status: 307, redirect }; }\n  if (role !== 'admin' && role !== 'member') { const error = 'FORBIDDEN'; return { status: 403, error }; }\n  const safeUser = { email, role };\n  const leakedSecret = !1;\n  const firstPaintMs = Math.min(metricsMs, feedMs);\n  return { status: 200, safeUser, leakedSecret, firstPaintMs };\n}\nconsole.log(JSON.stringify(serveDashboard(true, 'admin', 'lead@app.io', 'hash', 45, 280)));`,
          expectedOutput: '{"status":200,"safeUser":{"email":"lead@app.io","role":"admin"},"leakedSecret":false,"firstPaintMs":45}',
          lineByLine: [
            { line: 'safeUser = { email, role }', explanation: 'DTO stripping guarantees `secretHash` never serializes into RSC payload.' },
            { line: 'firstPaintMs: Math.min(...)', explanation: 'Independent Suspense streaming allows fast panels to appear immediately (`45ms`).' }
          ],
          exercise: {
            title: 'End-to-End Tenant Dashboard Gate',
            question: 'Evaluate `cookie|role|fastMs|slowMs` from `stdin` (`true|admin|30|250` -> `200:admin:30`, `false|admin|30|250` -> `307:/login`, `true|guest|30|250` -> `403`).',
            requirements: ['Enforce cookie -> RBAC role -> earliest streamed ms cleanly', 'Handle `"admin"` and `"member"` as authorized roles'],
            starterCode: `function gateDashboard(cookie: boolean, role: string, a: number, b: number): string {\n  // TODO\n}\nconst [ck, rl, m1, m2] = (stdin || 'true|admin|30|250').trim().split('|');\nconsole.log(gateDashboard(ck === 'true', rl, Number(m1), Number(m2)));`,
            hint: 'Check `!cookie` -> `307:/login`, then `role !== "admin" && role !== "member"` -> `403`, else `200:${role}:${Math.min(a, b)}`.',
            testCases: [
              { input: 'true|admin|30|250', expectedOutput: '200:admin:30' },
              { input: 'false|admin|30|250', expectedOutput: '307:/login' },
              { input: 'true|guest|30|250', expectedOutput: '403' }
            ],
            solutionCode: `function gateDashboard(cookie: boolean, role: string, a: number, b: number): string {\n  if (!cookie) return '307:/login';\n  if (role !== 'admin' && role !== 'member') return '403';\n  return '200:' + role + ':' + Math.min(a, b);\n}\nconst [ck, rl, m1, m2] = (stdin || 'true|admin|30|250').trim().split('|');\nconsole.log(gateDashboard(ck === 'true', rl, Number(m1), Number(m2)));`,
            solutionExplanation: 'Combines fast auth redirects, strict RBAC verification, and Suspense non-blocking latency.'
          },
          mcqs: [
            { q: 'Why does the Capstone dashboard pass `safeUser = { email, role }` instead of the raw SQL user row into client components?', opts: ['Cleaner syntax', 'Strips internal secrets/hashes so zero private fields leak into Next.js SSR HTML payload strings!', 'Faster font', 'Needs Tailwind'], ans: 1, exp: 'Mandatory DTO sanitization across RSC boundaries.' },
            { q: 'What happens to first-paint speed when `SlowActivityFeed (280ms)` sits inside `<Suspense fallback={<Skeleton />} />` cleanly beside `FastMetrics (45ms)`?', opts: ['Waits 325ms', 'Shell + FastMetrics stream right away at ~45ms without blocking on SlowActivityFeed!', 'Crashes metrics', 'Hides header'], ans: 1, exp: 'Independent streaming boundaries stop slow widgets from blocking quick views.' },
            { q: 'How should tenant data isolation enforce multi-tenancy inside PostgreSQL queries cleanly?', opts: ['Filter in client JS array', 'Include `WHERE tenant_id = session.tenantId` inside every DAL server query!', 'Trust URL `?tenant=` alone', 'Use CSS'], ans: 1, exp: 'Always scope queries directly by authenticated session tenant.' },
            { q: 'Why keep `import "server-only"` cleanly inside every DAL query file?', opts: ['Enables SSR', 'Makes build fail loudly if a `"use client"` component ever tries importing server query helpers!', 'Speeds loops', 'Adds headers'], ans: 1, exp: 'Prevents accidental secret exposure in client bundles.' },
            { q: 'What clean HTTP code + redirect protects unauthenticated users hitting `/dashboard` cleanly at Middleware UX layer?', opts: ['500 crash', '307 temporary redirect to `/login` (with optional `next=/dashboard` return URL)!', '200 empty', '404'], ans: 1, exp: 'Standard smooth Next.js UX redirect backed by real DAL verification.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'next-proj-seo-resolver',
      title: 'Project 1: Dynamic App Router Slug & `generateMetadata` Builder',
      difficulty: 'Beginner',
      languageLabel: 'TypeScript',
      overview: 'Build Next.js dynamic `[slug]` track lookup logic emitting real HTTP 404 flags on misses and branded OpenGraph titles cleanly.',
      objectives: ['Validate dynamic params deterministically', 'Generate OpenGraph title & canonical URL per track'],
      requiredConcepts: ['Dynamic [slug] params', 'notFound() 404 parity', 'generateMetadata'],
      steps: ['Match requested slug against catalog dictionary', 'Emit 404 status when missing', 'Format canonical OpenGraph metadata'],
      sourceCode: `const CATALOG = new Map([['nextjs', 'Next.js App Router'], ['dsa', 'DSA']]);\nfunction metaFor(slug: string) {\n  const name = CATALOG.get(slug);\n  if (!name) { const title = 'Not Found'; const url = null; return { status: 404, title, url }; }\n  const title = name + ' | CodePulse';\n  const url = '/tracks/' + slug;\n  return { status: 200, title, url };\n}\nconsole.log(JSON.stringify(metaFor('nextjs')));`,
      expectedResult: '{"status":200,"title":"Next.js App Router | CodePulse","url":"/tracks/nextjs"}',
      explanation: 'Eliminates soft-404 crawl bugs while sharing clean SEO branding across routes.',
      extensions: ['Generate sitemap XML URL array automatically', 'Add React `cache()` request deduplication wrapper']
    },
    {
      id: 'next-proj-action-cache',
      title: 'Project 2: Authorized Server Action + `revalidateTag` Cache Invalidator',
      difficulty: 'Intermediate',
      languageLabel: 'TypeScript',
      overview: 'Implement an authenticated Server Action pipeline checking caller session identity, validating slugs, and purging scoped cache tags cleanly.',
      objectives: ['Verify session before executing mutations', 'Purge surgical per-user/topic cache tags'],
      requiredConcepts: ['Server Actions', 'Session Verification', 'revalidateTag'],
      steps: ['Reject missing session (`401`)', 'Validate target slug format (`400`)', 'Commit and emit exact `revalidateTag` key'],
      sourceCode: `function mutateBookmark(sessionUser: string, slug: string) {\n  const bad = !1;\n  if (!sessionUser) return { ok: bad, status: 401 };\n  if (!/^[a-z0-9-]+$/.test(slug)) return { ok: bad, status: 400 };\n  const ok = !0;\n  const invalidated = 'user-bookmarks:' + sessionUser;\n  return { ok, status: 200, invalidated };\n}\nconsole.log(JSON.stringify(mutateBookmark('u_12', 'react-web')));`,
      expectedResult: '{"ok":true,"status":200,"invalidated":"user-bookmarks:u_12"}',
      explanation: 'Secures Server Actions as hardened POST boundaries while preserving fast public caches.',
      extensions: ['Add role ownership verification', 'Return preserved `fieldErrors` cleanly for `useActionState`']
    },
    {
      id: 'next-proj-hybrid-dal',
      title: 'Project 3: Multi-Tenant Hybrid Dashboard DAL & Streaming Guard',
      difficulty: 'Advanced',
      languageLabel: 'TypeScript',
      overview: 'Combine Middleware route redirection, Data Access Layer RBAC verification, safe DTO stripping, and independent `<Suspense>` streaming latencies.',
      objectives: ['Enforce defense-in-depth auth beyond Middleware', 'Strip secret columns via DTO projection cleanly'],
      requiredConcepts: ['Middleware vs DAL auth', 'RSC DTO Sanitization', 'Suspense Streaming'],
      steps: ['Check cookie presence for fast redirect', 'Verify RBAC role strictly inside DAL', 'Strip hashes cleanly and stream fastest panel first'],
      sourceCode: `function resolveTenantView(hasSession: boolean, role: string, panelsMs: number[]) {\n  if (!hasSession) { const to = '/login'; return { status: 307, to }; }\n  if (role !== 'admin') { const error = 'FORBIDDEN'; return { status: 403, error }; }\n  const dto = { role };\n  const streamedFirstMs = Math.min(...panelsMs);\n  return { status: 200, dto, streamedFirstMs };\n}\nconsole.log(JSON.stringify(resolveTenantView(true, 'admin', [40, 290])));`,
      expectedResult: '{"status":200,"dto":{"role":"admin"},"streamedFirstMs":40}',
      explanation: 'Brings together fast edge UX, zero secret leakage across RSC boundaries, and instant panel streaming.',
      extensions: ['Attach `requestId` error masking for prod 500 responses', 'Validate CORS Origin/Host on mutation handlers']
    }
  ]
};
