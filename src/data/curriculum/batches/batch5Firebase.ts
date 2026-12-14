import type { ProjectItem } from '../../../types/curriculum';
import { buildRichCourseModules } from '../richTopicBuilder';

const modules = buildRichCourseModules('JavaScript', 'js', [
  {
    id: 'fb-m1-foundations',
    title: 'Module 1: Firebase Architecture, Firestore Modeling & Auth Basics',
    description: 'Understand Firebase serverless architecture, Cloud Firestore shallow documents & subcollections, Firebase Auth sessions, and anonymous account merging.',
    topics: [
      {
        id: 'fb-intro-architecture',
        title: 'Firebase Platform, Client-Direct Security Model & SDK Modular Tree-Shaking',
        chapterTitle: 'Chapter 1: Firebase Foundations',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['Firebase vs traditional REST+SQL servers', 'Public firebaseConfig apiKey vs Secret Service Account JSON!', 'Modular v9+/v11 SDK tree-shaking (`getDoc`, `doc`)', 'Firestore vs Realtime Database (RTDB) selection'],
        shortSummary: 'Learn how Firebase lets web/mobile clients query **Cloud Firestore** directly using signed JWTs protected by edge **Security Rules**, and separate public `firebaseConfig` from private **Service Account** keys.',
        whyImportant: 'Beginners either try to hide public `firebaseConfig.apiKey` futilely OR disastrously commit private **Admin SDK Service Account JSON** files straight into frontend GitHub repos!',
        realWorldUse: 'Serverless React/Flutter apps, real-time collaborative notes, and rapid MVP auth + DB.',
        explanation: ['Unlike traditional backends where Express hides DB ports behind REST routes, Firebase apps talk directly to Firestore from browsers/phones using short-lived Auth ID tokens, guarded strictly on Google servers by **Firestore Security Rules** and **Firebase App Check**.', 'Know the difference cleanly: `firebaseConfig` (`apiKey`, `projectId`) identifies your project publicly (never grants Admin powers!); **Service Account JSON private keys** bypass ALL Security Rules and MUST live strictly on trusted backend servers!'],
        howItWorks: 'Modular Firebase SDK v9+ exposes pure tree-shakeable functions (`getFirestore`, `doc`, `getDoc`), slashing client JS bundles by 50–80% over legacy namespaced `firebase.firestore()`.',
        syntax: '// Modular v11+ tree-shaken import:\nimport { doc, getDoc } from "firebase/firestore";',
        keyRules: ['NEVER commit or ship Admin SDK Service Account JSON credentials into frontend React/Flutter code!', 'Enforce **Firestore Security Rules** + **Firebase App Check** to protect `firebaseConfig` public endpoints cleanly', 'Pick **Cloud Firestore** cleanly for structured/indexed queries; pick **RTDB** solely for ultra-low-latency tiny ephemeral cursor/presence streams'],
        commonMistakes: ['Deploying `allow read, write: if true;` ("Test Mode") to production leaving all user records publicly scrapeable!', 'Checking `firebaseConfig` into `src/` thinking `apiKey` alone keeps an unsecured database private'],
        terminology: [
          { term: 'firebaseConfig vs Service Account', definition: '`firebaseConfig` is public project routing metadata protected by Security Rules; Service Account JSON holds full Admin privileges strictly for backend servers.' },
          { term: 'Modular v9+ SDK', definition: 'Functional tree-shakeable Firebase JS API replacing legacy chained `firebase.firestore().collection()` imports.' }
        ],
        code: `function auditCredentials(hasPublicConfig, leakedServiceAccount, rulesOpen) {\n  if (leakedServiceAccount || rulesOpen) return 'CRITICAL_EXPOSURE';\n  return hasPublicConfig ? 'SAFE_CLIENT_SETUP' : 'MISSING_CONFIG';\n}\nconsole.log(auditCredentials(true, false, false), auditCredentials(true, true, false));`,
        expectedOutput: 'SAFE_CLIENT_SETUP CRITICAL_EXPOSURE',
        lineByLine: [
          { line: 'if (leakedServiceAccount || rulesOpen) return \'CRITICAL_EXPOSURE\';', explanation: 'Flags leaked Admin private keys or open test-mode Security Rules immediately.' }
        ],
        exercise: {
          title: 'Firebase Deployment Security Audit',
          question: 'Write JS `checkFirebaseProd(cfg)` returning `"PROD_SAFE"` ONLY if `!cfg.testModeRules && cfg.appCheckEnabled && !cfg.adminKeyInClient`, else `"FIX_SECURITY"`.',
          requirements: ['Verify zero open test rules, App Check active, and zero Admin keys in client bundle'],
          starterCode: `function checkFirebaseProd(cfg) {\n  // return "PROD_SAFE" or "FIX_SECURITY"\n}\nconsole.log(checkFirebaseProd({ testModeRules: false, appCheckEnabled: true, adminKeyInClient: false }), checkFirebaseProd({ testModeRules: true, appCheckEnabled: true, adminKeyInClient: false }));`,
          hint: 'Combine all 3 boolean gates cleanly.',
          testCases: [{ input: '', expectedOutput: 'PROD_SAFE FIX_SECURITY' }],
          solutionCode: `function checkFirebaseProd(cfg) {\n  return (!cfg.testModeRules && cfg.appCheckEnabled && !cfg.adminKeyInClient) ? 'PROD_SAFE' : 'FIX_SECURITY';\n}\nconsole.log(checkFirebaseProd({ testModeRules: false, appCheckEnabled: true, adminKeyInClient: false }), checkFirebaseProd({ testModeRules: true, appCheckEnabled: true, adminKeyInClient: false }));`,
          solutionExplanation: 'Enforces baseline Firebase client-direct production security posture.'
        },
        mcqs: [
          { q: 'Important security distinction between client **`firebaseConfig`** (`apiKey`, `authDomain`) and a Firebase **Service Account JSON** file?', opts: ['Both must stay hidden in backend', '`firebaseConfig` is **public project metadata** secured by Security Rules + App Check; **Service Account JSON has full Admin bypass** and MUST stay strictly server-side!', 'Service Account works only in React', 'Both identical'], ans: 1, exp: 'Never bundle Service Account private keys into Vite/Next client JS or mobile APKs!' },
          { q: 'Why did Firebase JS SDK v9+ move from `firebase.firestore().collection(...)` to `collection(db, ...)` functional imports?', opts: ['Enables **tree-shaking** unused Firebase methods, dramatically cutting browser JS bundle size!', 'Required by Google Fonts', 'Turns off TypeScript', 'Adds SQL joins'], ans: 0, exp: 'Only bundled functions ship to production clients.' },
          { q: 'When should teams prefer **Realtime Database (RTDB)** over **Cloud Firestore**?', opts: ['Complex multi-field filtered catalogs', 'Ultra-high-frequency tiny ephemeral **online/offline presence pings (`onDisconnect`)** or millisecond cursor sync!', 'Strict multi-region ACID transactions', 'Structured reporting'], ans: 1, exp: 'Firestore scales structured indexed collections far better; RTDB excels at `onDisconnect()` presence.' },
          { q: 'What happens cleanly when a new Firestore database stays in 30-day "Test Mode" (`allow read, write: if request.time < ...`)?', opts: ['Auto-secures after 30 days', 'Any anonymous internet script can read, scrape, or **wipe your entire database** until Test Mode expires — then locks out real users completely!', 'Only allows Admin reads', 'Encrypts payloads'], ans: 1, exp: 'Write explicit `request.auth` Security Rules on Day 1!' },
          { q: 'Role of **Firebase App Check** (reCAPTCHA Enterprise / DeviceCheck / Play Integrity) in Firebase architectures?', opts: ['Replaces user login passwords', 'Helps attest that incoming Firestore/Functions calls originate from **your authentic app binary/domain** rather than abusive bots!', 'Replaces Security Rules', 'Caches images'], ans: 1, exp: 'App Check complements (never replaces!) user Security Rules.' }
        ]
      },
      {
        id: 'fb-collections-sub',
        title: 'Collections, Documents, Subcollections & Real-Time `onSnapshot` Lifecycle',
        chapterTitle: 'Chapter 1: Firebase Foundations',
        difficulty: 'Beginner',
        estimatedMinutes: 17,
        subtopics: ['Alternating Collection/Doc/Subcollection path parity (even vs odd!)', 'Shallow queries (parent read NEVER fetches subcollections!)', '1 MiB document size cap & 1 write/sec sustained hot-doc rule', 'Unsubscribing `onSnapshot` listeners cleanly on unmount'],
        shortSummary: 'Design scalable **Firestore** paths respecting even/odd path parity, shallow reads, the **1 MiB document limit**, and zero-leak **`onSnapshot`** unsubscribe hygiene.',
        whyImportant: 'Forgetting to call `unsubscribe()` on `onSnapshot` when React/Flutter views unmount leaks memory AND drains Firebase read billing quota silently in the background!',
        realWorldUse: 'Real-time chat rooms (`/rooms/{id}/messages`), live study progress listeners, and notification feeds.',
        explanation: ['Firestore strictly alternates **Collection -> Document -> Collection -> Document**: collections hold **odd** segments (`users` = 1, `users/u1/notes` = 3), while documents hold **even** segments (`users/u1` = 2, `users/u1/notes/n1` = 4).', 'Firestore reads are **shallow**: reading `users/u1` does NOT download subcollection `users/u1/notes`! Also stay under **1 MiB per document** and avoid updating one hot counter document faster than ~1 write/sec sustained (use **Distributed Counters** across 10 shards if needed!).'],
        howItWorks: 'WebSocket/gRPC persistent channels push compact document diffs whenever watched query results mutate, billed per changed/initial document read.',
        syntax: 'useEffect(() => {\n  const unsub = onSnapshot(q, snap => setItems(snap.docs));\n  return () => unsub();\n}, []);',
        keyRules: ['Verify path segment parity: Collection paths are **ODD** (`1, 3, 5`); Document paths are **EVEN** (`2, 4, 6`)', 'ALWAYS return `unsubscribe()` cleanly inside React `useEffect` cleanup / Flutter `dispose()` for every `onSnapshot` listener', 'Place unbounded child streams (`messages`, `logs`) inside **Subcollections** or top-level collections — never 1-doc arrays > 1 MiB!'],
        commonMistakes: ['Leaking active `onSnapshot` listeners on tab switches causing duplicate callbacks and multiplied Firebase read bills', 'Hammering a single global `stats/visitors` doc at 500 writes/sec hitting Firestore’s ~1 write/sec sustained single-doc contention limit!'],
        terminology: [
          { term: 'Shallow Query', definition: 'Firestore guarantee that reading a parent document never recursively downloads its nested subcollections.' },
          { term: 'Distributed Counter', definition: 'Sharding hot high-frequency Firestore counters cleanly across N sub-documents (`shards/0..9`) summed cleanly on read.' }
        ],
        code: `const segments = ['users', 'u1', 'notes', 'n1'];\nconst kind = segments.length % 2 === 0 ? 'DocumentReference' : 'CollectionReference';\nconsole.log(segments.join('/'), kind);`,
        expectedOutput: 'users/u1/notes/n1 DocumentReference',
        lineByLine: [
          { line: 'segments.length % 2 === 0 ? \'DocumentReference\' : \'CollectionReference\'', explanation: 'Even segment counts (2, 4) ALWAYS point to documents; odd counts (1, 3) point to collections!' }
        ],
        exercise: {
          title: 'Firestore Path & Listener Lifecycle Guard',
          question: 'Write JS `classifyPath(pathStr)` splitting by `"/"` (ignoring empty edge slashes) and returning `"DOC"` if even length (`>0`), `"COLLECTION"` if odd length, else `"INVALID"`.',
          requirements: ['Verify Firestore alternating Collection/Document segment parity'],
          starterCode: `function classifyPath(pathStr) {\n  // return "DOC", "COLLECTION", or "INVALID"\n}\nconsole.log(classifyPath('tracks/sql'), classifyPath('users/u1/bookmarks'), classifyPath(''));`,
          hint: 'Filter non-empty segments and check `segs.length % 2 === 0`.',
          testCases: [{ input: '', expectedOutput: 'DOC COLLECTION INVALID' }],
          solutionCode: `function classifyPath(pathStr) {\n  const segs = pathStr.split('/').filter(Boolean);\n  if (segs.length === 0) return 'INVALID';\n  return segs.length % 2 === 0 ? 'DOC' : 'COLLECTION';\n}\nconsole.log(classifyPath('tracks/sql'), classifyPath('users/u1/bookmarks'), classifyPath(''));`,
          solutionExplanation: 'Prevents classic Firestore path-parity SDK crashes cleanly.'
        },
        mcqs: [
          { q: 'Maximum size of a single Cloud Firestore document?', opts: ['**1 MiB** (`1,048,576` bytes)', '16 MB', '64 KB', '100 MB'], ans: 0, exp: 'Move unbounded lists like chat messages into subcollections or separate collections!' },
          { q: 'When listening with `const unsub = onSnapshot(query, cb)` inside React or Flutter, what MUST run on unmount/dispose?', opts: ['Call **`unsub()`** to close the listener cleanly and stop background billing reads!', 'Call `deleteDoc()`', 'Clear `localStorage`', 'Nothing'], ans: 0, exp: 'Detaching listeners prevents silent memory & quota leaks!' },
          { q: 'How many slash-separated segments form a valid Firestore **DocumentReference** path?', opts: ['Odd (`1, 3, 5...`)', '**Even (`2, 4, 6...`)**: e.g., `users/u1` (2) or `users/u1/notes/n1` (4)!', 'Exactly 2 only', 'Any count'], ans: 1, exp: 'Odd counts always address Collections (`doc()` throws if given odd segments!).' },
          { q: 'What happens cleanly if you write 200 times/second to ONE single Firestore doc (`counters/globalViews`)?', opts: ['Scales effortlessly forever', 'Hits Firestore’s ~**1 write/sec sustained single-document contention ceiling**, causing write failures/timeouts — use **Distributed Counter shards**!', 'Spawns 200 subcollections', 'Compresses to 0 reads'], ans: 1, exp: 'Spread writes across e.g. 20 shard documents cleanly!' },
          { q: 'When a user loads `doc(db, "users/u1")`, do all docs inside nested subcollection `users/u1/orders` download too?', opts: ['Yes recursively', '**No!** Firestore queries are strictly **shallow** — subcollections stay un-fetched unless queried explicitly!', 'Only first 5 subdocs', 'Deletes subcollection'], ans: 1, exp: 'Keeps parent document reads crisp and fast.' }
        ]
      },
      {
        id: 'fb-auth-merge',
        title: 'Firebase Auth, `onAuthStateChanged`, Custom Claims & Guest Account Linking',
        chapterTitle: 'Chapter 1: Firebase Foundations',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['Async onAuthStateChanged hydration vs null auth.currentUser!', 'Upgrading anonymous guest accounts cleanly via linkWithCredential', 'Tamper-proof Admin Custom Claims via Admin SDK!', 'Email verification & token refresh awareness'],
        shortSummary: 'Restore sessions reliably with **`onAuthStateChanged`**, upgrade anonymous guest learners seamlessly via **`linkWithCredential`**, and enforce admin privileges via signed **Custom Claims**.',
        whyImportant: 'Reading `auth.currentUser` synchronously on page load returns `null` while Firebase restores IndexedDB tokens asynchronously—causing false logouts unless wrapped in `onAuthStateChanged`!',
        realWorldUse: 'Guest-to-Google/Email onboarding preserving local progress, locked Admin Studio access, and multi-provider sign-in.',
        explanation: ['Wait cleanly for `onAuthStateChanged(auth, user => ...)` at startup instead of checking `auth.currentUser` synchronously on mount.', 'To preserve guest user progress when they sign up, start them as an anonymous Firebase session (`signInAnonymously`) and call **`linkWithCredential` / `linkWithPopup`** so their exact `uid` persists seamlessly! Never store `isAdmin: true` in a client-writable Firestore user doc—set **`admin.auth().setCustomUserClaims(uid, { admin: true })`** strictly from a trusted backend!'],
        howItWorks: 'Custom Claims embed inside signed RS256 Firebase ID JWT tokens refreshed hourly (`getIdTokenResult(true)` to force immediate claim refresh).',
        syntax: 'onAuthStateChanged(auth, async (user) => { const token = user ? await user.getIdTokenResult() : null; });',
        keyRules: ['Wait for `onAuthStateChanged` initialization before rendering logged-out redirects', 'Use **`linkWithPopup` / `linkWithCredential`** when upgrading anonymous guests cleanly (handle `auth/credential-already-in-use` fallback merge cleanly!)', 'Set privilege flags ONLY via Admin SDK **Custom Claims** checked in Rules (`request.auth.token.admin == true`)'],
        commonMistakes: ['Putting `isAdmin: true` inside `/users/{uid}` without blocking client writes to `isAdmin` in Security Rules!', 'Checking `auth.currentUser` synchronously on initial render and redirecting signed-in users back to `/login`'],
        terminology: [
          { term: 'Custom Claims', definition: 'Tamper-proof key-value roles (`admin: true`) signed into Firebase Auth JWT tokens strictly by backend Admin SDK.' },
          { term: 'linkWithCredential', definition: 'Firebase Auth method converting an anonymous guest UID into a permanent Email/Google/GitHub login without changing UID.' }
        ],
        code: `function isAuthedAdmin(claims) {\n  return Boolean(claims && claims.admin === true);\n}\nconsole.log(isAuthedAdmin({ admin: true }), isAuthedAdmin({ role: 'user' }));`,
        expectedOutput: 'true false',
        lineByLine: [
          { line: 'Boolean(claims && claims.admin === true);', explanation: 'Verifies cryptographically signed Admin SDK JWT custom claim rather than client-mutable fields.' }
        ],
        exercise: {
          title: 'Guest Account Link & Fallback Merge Router',
          question: 'Write JS `resolveLinkAction(errCode)` returning `"UID_PRESERVED"` when `errCode === "NONE"`, `"MERGE_EXISTING_UID"` when `errCode === "auth/credential-already-in-use"`, else `"FAIL"`.',
          requirements: ['Handle seamless anonymous link AND existing-account collision merge gracefully'],
          starterCode: `function resolveLinkAction(errCode) {\n  // return "UID_PRESERVED", "MERGE_EXISTING_UID", or "FAIL"\n}\nconsole.log(resolveLinkAction('NONE'), resolveLinkAction('auth/credential-already-in-use'), resolveLinkAction('auth/network-request-failed'));`,
          hint: 'Branch cleanly on exact string error codes.',
          testCases: [{ input: '', expectedOutput: 'UID_PRESERVED MERGE_EXISTING_UID FAIL' }],
          solutionCode: `function resolveLinkAction(errCode) {\n  if (errCode === 'NONE') return 'UID_PRESERVED';\n  if (errCode === 'auth/credential-already-in-use') return 'MERGE_EXISTING_UID';\n  return 'FAIL';\n}\nconsole.log(resolveLinkAction('NONE'), resolveLinkAction('auth/credential-already-in-use'), resolveLinkAction('auth/network-request-failed'));`,
          solutionExplanation: 'Handles both fresh Google/Email links and pre-existing user account merges cleanly.'
        },
        mcqs: [
          { q: 'Safe place to enforce `admin` privileges so normal users CANNOT promote themselves Admin in dev tools?', opts: ['Plain writable `users/{uid}.isAdmin` field', '**Signed Custom Claims via backend Admin SDK** + Security Rules (`request.auth.token.admin == true`)!', '`localStorage` boolean', 'Frontend JS constant'], ans: 1, exp: 'Custom claims live inside signed JWT tokens untouchable by client browsers!' },
          { q: 'Why does reading `auth.currentUser` immediately after browser refresh often return `null` momentarily?', opts: ['Token deleted on refresh', 'Firebase restores persisted Auth session tokens **asynchronously** — subscribe via **`onAuthStateChanged`**!', 'Only works on mobile', 'Needs App Check first'], ans: 1, exp: 'Render loading skeleton until the first `onAuthStateChanged` callback resolves.' },
          { q: 'Method upgrading an anonymous guest account cleanly to Email/Google while preserving their exact `uid`?', opts: ['**`linkWithPopup` / `linkWithCredential`**', '`signOut()` then `createUser()`', '`deleteUser()`', '`resetPassword()`'], ans: 0, exp: 'If Google account ALREADY existed separately, catch `auth/credential-already-in-use` to merge guest data cleanly!' },
          { q: 'After a backend script calls `setCustomUserClaims(uid, { admin: true })`, why might the user’s open browser STILL fail admin checks for up to 1 hour?', opts: ['Custom claims cache in the browser’s current ID JWT until refresh — pass `getIdToken(true)` (`forceRefresh`) cleanly!', 'Must clear cookies', 'Claims expire permanently', 'Requires SQL'], ans: 0, exp: 'Calling `user.getIdToken(true)` pulls fresh claims right away.' },
          { q: 'Critical check inside Security Rules if using Email/Password or unverified OAuth providers for sensitive actions?', opts: ['Check `request.auth.token.email_verified == true` when trusting email ownership!', 'Check `password.length` in Rules', 'Skip `request.auth`', 'Allow `null`'], ans: 0, exp: 'Prevents unverified-email account pre-hijacking!' }
        ]
      },
      {
        id: 'fb-firestore-rules',
        title: 'Firestore Security Rules: Zero-Trust Access & "Rules Are Not Filters"',
        chapterTitle: 'Chapter 1: Firebase Foundations',
        difficulty: 'Intermediate',
        estimatedMinutes: 18,
        subtopics: ['match /users/{uid} owner-only read/write guards', 'CRUCIAL LAW: Security Rules are NOT query filters!', 'request.auth vs resource.data vs request.resource.data', 'Testing Rules deterministically via Local Emulator Suite'],
        shortSummary: 'Author airtight **Firestore Security Rules** protecting user data at the database edge and avoid the #1 Firestore runtime error: violating **"Rules Are Not Filters"**.',
        whyImportant: 'Writing `getDocs(collection(db, "notes"))` fails completely (`Missing or insufficient permissions`) even if 99 of 100 docs belong to you—because Firestore rejects any query whose `.where()` doesn’t prove every returned doc passes Rules!',
        realWorldUse: 'Owner-only `/users/{uid}`, public-read/owner-write posts, and multi-role RBAC rules.',
        explanation: ['Firestore evaluates queries **statically against Rules before inspecting individual documents**: if your Rule says `allow read: if request.auth.uid == resource.data.ownerId;`, the client query **MUST include `.where("ownerId", "==", uid)`**! Rules will NOT silently strip unauthorized documents for you.', 'Distinguish `resource.data` (existing stored fields on disk — `null` on `create`!) from `request.resource.data` (new incoming fields — `null` on `delete`!).'],
        howItWorks: 'Rules compile into CEL expressions checked at Google edge servers prior to executing index scans.',
        syntax: 'match /notes/{noteId} {\n  allow read: if request.auth != null && resource.data.ownerId == request.auth.uid;\n}',
        keyRules: ['Mirror Rule constraints explicitly inside client `.where(...)` clauses ("Rules are NOT filters!")', 'Split `allow write` cleanly into granular `create`, `update`, `delete` when checks differ (`resource` exists on update/delete; not on create!)', 'Test every allow/deny Security Rule path in CI using **Firebase Emulator Suite**'],
        commonMistakes: ['Writing `allow read: if resource.data.public == true;` and calling `getDocs(collection(db, "posts"))` without `.where("public", "==", true)` (fails with permission denied!)', 'Checking `resource.data` inside an `allow create:` rule (it’s `null` on create — use `request.resource.data`!)'],
        terminology: [
          { term: 'Rules Are Not Filters', definition: 'Firestore law requiring client query predicates to constrain reads strictly to allowed documents rather than letting Rules filter results dynamically.' },
          { term: 'request.resource vs resource', definition: '`request.resource.data` represents proposed incoming doc data; `resource.data` represents the currently stored existing doc.' }
        ],
        code: `function evaluateQueryAgainstRule(queryOwnerFilter, authUid) {\n  if (!authUid) return 'PERMISSION_DENIED';\n  return queryOwnerFilter === authUid ? 'ALLOWED_QUERY' : 'PERMISSION_DENIED_RULES_NOT_FILTERS';\n}\nconsole.log(evaluateQueryAgainstRule('u1', 'u1'), evaluateQueryAgainstRule(null, 'u1'));`,
        expectedOutput: 'ALLOWED_QUERY PERMISSION_DENIED_RULES_NOT_FILTERS',
        lineByLine: [
          { line: 'queryOwnerFilter === authUid', explanation: 'Enforces matching `.where("ownerId", "==", uid)` in client query so Firestore statically proves Rule compliance.' }
        ],
        exercise: {
          title: 'Firestore Rules Static Query Validator',
          question: 'Write JS `canRunQuery(authUid, filterOwner, filterPublished)` returning `"PASS"` only if `filterPublished === true || (authUid && filterOwner === authUid)`, else `"DENY"`.',
          requirements: ['Require client queries to statically prove either public visibility or owner match'],
          starterCode: `function canRunQuery(authUid, filterOwner, filterPublished) {\n  // return "PASS" or "DENY"\n}\nconsole.log(canRunQuery(null, null, true), canRunQuery('u1', 'u1', false), canRunQuery('u1', null, false));`,
          hint: 'Return `"PASS"` cleanly on `filterPublished === true || (Boolean(authUid) && filterOwner === authUid)`.',
          testCases: [{ input: '', expectedOutput: 'PASS PASS DENY' }],
          solutionCode: `function canRunQuery(authUid, filterOwner, filterPublished) {\n  if (filterPublished === true) return 'PASS';\n  if (authUid && filterOwner === authUid) return 'PASS';\n  return 'DENY';\n}\nconsole.log(canRunQuery(null, null, true), canRunQuery('u1', 'u1', false), canRunQuery('u1', null, false));`,
          solutionExplanation: 'Demonstrates exact Firestore "Rules are NOT filters" query proof checking.'
        },
        mcqs: [
          { q: 'Security Rule guaranteeing strictly the logged-in owner can read or write `/users/{uid}`?', opts: ['`allow read, write: if true;`', '**`allow read, write: if request.auth != null && request.auth.uid == uid;`**', '`allow if resource.public;`', '`checkClientHeader()`'], ans: 1, exp: 'Zero-trust per-user isolation on path parameter `{uid}`.' },
          { q: 'Meaning of Firestore’s rule **"Security Rules are NOT filters"**?', opts: ['Rules run offline only', 'If a query lacks `.where(...)` proving ALL possible returned docs satisfy the Rule, Firestore **fails the entire query with `PERMISSION_DENIED`** rather than omitting disallowed docs!', 'Rules filter client RAM', 'Rules silently omit blocked docs'], ans: 1, exp: 'Always include matching `.where("ownerId", "==", uid)` or `.where("published", "==", true)`!' },
          { q: 'Distinction between `request.resource.data` and `resource.data` in Firestore Security Rules?', opts: ['Identical', '**`request.resource.data`** is the incoming submitted payload; **`resource.data`** is the already stored document on disk!', 'Reversed', '`resource` is client IP'], ans: 1, exp: 'Check invariants on `request.resource.data` during `create` and `update`!' },
          { q: 'Why split `allow write:` into separate `allow create, update, delete:` rules in production?', opts: ['Smaller files', '`delete` has NO `request.resource`, and `create` has NO pre-existing `resource` (`resource == null`)!', 'Faster network', 'Required by SDK'], ans: 1, exp: 'Explicit split avoids subtle `null` rule evaluation errors cleanly.' },
          { q: 'Does a Cloud Function / Node backend using `firebase-admin` obey Firestore Security Rules?', opts: ['Yes always', '**No!** Admin SDK requests **bypass ALL Security Rules completely** — validate authorization explicitly in your server endpoint code!', 'Only on deletes', 'Only in emulator'], ans: 1, exp: 'Admin SDK runs with privileged service credentials cleanly.' }
        ]
      }
    ]
  },
  {
    id: 'fb-m2-queries-rules',
    title: 'Module 2: Firestore Queries, Composite Indexes & Strict Field Validation',
    description: 'Master cursor pagination (startAfter), getCountFromServer cost savings, Composite Indexes, transactions/batches, and diff().affectedKeys() validation.',
    topics: [
      {
        id: 'fb-queries-indexes',
        title: 'Composite Indexes, Cursors (`startAfter`), `OR` Queries & `getCountFromServer`',
        chapterTitle: 'Chapter 2: Firestore Queries & Cost',
        difficulty: 'Intermediate',
        estimatedMinutes: 18,
        subtopics: ['Cursor pagination via startAfter(lastDoc) instead of offset()', 'Cheap aggregation queries (`getCountFromServer`, `getAggregateFromServer`)', 'Auto-generated Composite Indexes in firestore.indexes.json', 'Multiple inequality query rules (`in` / `array-contains`)'],
        shortSummary: 'Paginate feeds cursor-by-cursor with **`startAfter()`**, eliminate bloated read bills via **`getCountFromServer()`**, and track composite indexes cleanly inside **`firestore.indexes.json`**.',
        whyImportant: 'Calling `getDocs(q).size` just to render a `"12,400 topics"` badge charges **12,400 document reads**! **`getCountFromServer(q)`** aggregates over index entries cleanly for up to **1000x lower cost**!',
        realWorldUse: 'Cost-optimized leaderboards, paginated course directories, and `sum()`/`count()` badge counters.',
        explanation: ['Always paginate with **`.limit(20)`** + **`.startAfter(lastVisibleSnapshot)`** rather than `.offset(500)`—Firestore actually bills skipped `offset()` documents as read operations cleanly!', 'Whenever combining `.where("cat", "==", "web")` with `.orderBy("xp", "desc")`, Firestore throws a console link to create a **Composite Index**—commit those definitions in `firestore.indexes.json` cleanly via Firebase CLI!'],
        howItWorks: 'Every Firestore query relies on sorted single-field or composite index merges—giving $O(\\text{returned docs})$ guaranteed latency regardless of total collection billions!',
        syntax: 'const snap = await getCountFromServer(query(collection(db, "topics"), where("cat", "==", "web")));',
        keyRules: ['Use **`getCountFromServer(q)`** / **`getAggregateFromServer`** instead of fetching full docs just to count or sum', 'Use **`startAfter(lastDoc)`** cursors + `.limit(N)` — NEVER `.offset(N)` (Firestore bills skipped offset docs!)', 'Version-control composite indexes cleanly in `firestore.indexes.json`'],
        commonMistakes: ['Calling `getDocs(collection(db, "users")).size` on every page load costing thousands of paid reads!', 'Using `offset(1000)` thinking it’s free (still billed ~1000 reads in Firestore!)'],
        terminology: [
          { term: 'getCountFromServer', definition: 'Firestore server-side index aggregation billed at 1 read per up-to-1,000 index entries instead of N full document reads.' },
          { term: 'startAfter Cursor', definition: 'Firestore query cursor seeking directly after a previously fetched `DocumentSnapshot` cleanly avoiding offset read charges.' }
        ],
        code: `const docs = [{ id: 1, xp: 90 }, { id: 2, xp: 80 }, { id: 3, xp: 70 }, { id: 4, xp: 60 }];\nconst lastSeenIdx = 1; // cursor after id=2\nconst page2 = docs.slice(lastSeenIdx + 1, lastSeenIdx + 3);\nconsole.log(page2.map(d => d.id).join(','));`,
        expectedOutput: '3,4',
        lineByLine: [
          { line: 'docs.slice(lastSeenIdx + 1, lastSeenIdx + 3)', explanation: 'Models `startAfter(doc2)` + `limit(2)` cleanly jumping straight to items 3 & 4.' }
        ],
        exercise: {
          title: 'Cursor Pagination Cost Optimizer',
          question: 'Write JS `firestoreReadCost(useAggCount, totalDocs)` returning `Math.ceil(totalDocs / 1000)` when `useAggCount` is `true`, else `totalDocs`.',
          requirements: ['Compute Firestore aggregation read cost (`1 per 1000 entries`) vs naive full fetch'],
          starterCode: `function firestoreReadCost(useAggCount, totalDocs) {\n  // return integer billable reads\n}\nconsole.log(firestoreReadCost(false, 2500), firestoreReadCost(true, 2500));`,
          hint: 'Return `Math.ceil(totalDocs / 1000)` when `useAggCount` is true.',
          testCases: [{ input: '', expectedOutput: '2500 3' }],
          solutionCode: `function firestoreReadCost(useAggCount, totalDocs) {\n  return useAggCount ? Math.max(1, Math.ceil(totalDocs / 1000)) : totalDocs;\n}\nconsole.log(firestoreReadCost(false, 2500), firestoreReadCost(true, 2500));`,
          solutionExplanation: 'Shows massive billing savings (`3` vs `2500` reads!) via `getCountFromServer`.'
        },
        mcqs: [
          { q: 'Why does **`getCountFromServer(q)`** cut Firestore bills dramatically vs `getDocs(q).size`?', opts: ['Runs locally in IndexedDB', 'Aggregates server-side index entries (billing ~1 read per 1,000 entries) without downloading full documents!', 'Free unlimited CPU', 'Caches 30 days automatically'], ans: 1, exp: 'Saves both egress bandwidth and document read costs cleanly!' },
          { q: 'How do you paginate cleanly to Page 2 in Firestore without paying read fees for skipped Page 1 docs?', opts: ['`.offset(20)`', '**`.startAfter(lastDocSnapshot).limit(20)`**!', '`.skip(20)`', '`.slice(20)`'], ans: 1, exp: 'Firestore bills `.offset()` skipped documents! Always use `startAfter` cursors.' },
          { q: 'What does Firestore require when pairing `.where("category", "==", "db").orderBy("xp", "desc")`?', opts: ['Removing `orderBy`', 'A **Composite Index** (`category ASC, xp DESC`) deployed cleanly via `firestore.indexes.json`!', 'NoSQL `$lookup`', 'Admin SDK only'], ans: 1, exp: 'Single-field indexes are auto-created; multi-field filter+sort combinations need composite indexes.' },
          { q: 'Maximum elements allowed inside a Firestore **`in`** or **`array-contains-any`** query array?', opts: ['10 (raised cleanly to **30** in modern Firestore!)', '1,000', '5', 'Unlimited'], ans: 0, exp: 'Split huge `in` lookups into batches of 30 (`Promise.all`) cleanly.' },
          { q: 'How does Firestore keep read latency fast (`< 50ms`) whether a collection holds 1,000 or 100,000,000 documents?', opts: ['Loads all docs into browser RAM', 'Every Firestore query is strictly backed by **pre-maintained indexes**, scaling purely with *result set size*, not total collection size!', 'Uses `COLLSCAN` caches', 'Drops unused docs'], ans: 1, exp: 'Firestore simply refuses unindexed slow queries cleanly at design time.' }
        ]
      },
      {
        id: 'fb-rules-validation',
        title: 'Strict Field Validation in Rules, `diff().affectedKeys()` & `serverTimestamp()`',
        chapterTitle: 'Chapter 2: Firestore Queries & Cost',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['diff(resource.data).affectedKeys().hasOnly(["note"])', 'Type/range checks (`is string && size() <= 500`)', 'serverTimestamp() authoritative clock vs client Date', 'Guarding against privilege/XP tampering'],
        shortSummary: 'Lock down exactly which fields a client can mutate via **`diff().affectedKeys().hasOnly(...)`**, enforce strict field types & max lengths, and trust only **`serverTimestamp()`**.',
        whyImportant: 'Writing `allow update: if request.auth.uid == uid;` WITHOUT checking `affectedKeys()` lets ANY logged-in user open DevTools and write `{ xp: 9999999, isPro: true }` directly into their `/users/{uid}` document!',
        realWorldUse: 'Tamper-resistant user profiles, study notes, bookmarks, and leaderboard protection.',
        explanation: ['Never let `allow update` stop at checking ownership (`request.auth.uid == uid`)! Lock down mutable keys strictly with **`request.resource.data.diff(resource.data).affectedKeys().hasOnly([\'displayName\', \'updatedAt\'])`** so attackers cannot modify `xp`, `plan`, or `isAdmin`!', 'And require `request.resource.data.updatedAt == request.time` paired with client **`serverTimestamp()`** so users cannot fake backdated/future timestamps!'],
        howItWorks: '`diff(resource.data).affectedKeys()` computes the exact Set of fields changed, added, or removed relative to the existing stored doc.',
        syntax: 'allow update: if isOwner(uid)\n  && request.resource.data.diff(resource.data).affectedKeys().hasOnly(["note", "updatedAt"])\n  && request.resource.data.updatedAt == request.time;',
        keyRules: ['ALWAYS restrict writable fields via **`affectedKeys().hasOnly([...])`** on user-editable docs containing server-managed fields (`xp`, `plan`, `verified`)', 'Validate string lengths (`size() <= 2000`) & types (`is int`, `is string`) cleanly inside Rules to stop 900 KB garbage-payload DoS writes', 'Enforce **`== request.time`** paired with **`serverTimestamp()`** on audit timestamps'],
        commonMistakes: ['Allowing `users/{uid}` updates with `if request.auth.uid == uid` while storing `xp` or `tier` on that exact same document!', 'Forgetting `size()` caps on user text fields in Security Rules'],
        terminology: [
          { term: 'affectedKeys().hasOnly()', definition: 'Firestore Rules check verifying a client update only modified an explicit allowlist of keys.' },
          { term: 'serverTimestamp() / request.time', definition: 'Sentinel replaced atomically on Google servers with authoritative timestamp verified in Rules via `== request.time`.' }
        ],
        code: `const allowed = new Set(['note', 'updatedAt']);\nconst touched = ['note'];\nconsole.log(touched.every(k => allowed.has(k)));`,
        expectedOutput: 'true',
        lineByLine: [
          { line: 'touched.every(k => allowed.has(k))', explanation: 'Models `diff(resource.data).affectedKeys().hasOnly(["note", "updatedAt"])` cleanly!' }
        ],
        exercise: {
          title: 'Firestore Rule affectedKeys & Type Validator',
          question: 'Write JS `validateRuleUpdate(existing, incoming, allowedKeys)` finding all keys where `existing[k] !== incoming[k]` (or added), returning `"ALLOW"` ONLY if every changed key is in `allowedKeys` and `(typeof incoming.note !== "string" || incoming.note.length <= 100)`, else `"DENY"`.',
          requirements: ['Compute changed keys diff and validate field allowlist + length cap'],
          starterCode: `function validateRuleUpdate(existing, incoming, allowedKeys) {\n  // return "ALLOW" or "DENY"\n}\nconst prev = { note: 'hi', xp: 50 };\nconsole.log(validateRuleUpdate(prev, { note: 'ok', xp: 50 }, ['note']), validateRuleUpdate(prev, { note: 'ok', xp: 9999 }, ['note']));`,
          hint: 'Collect keys from `Object.keys({...existing, ...incoming})` where values differ and check `allowedKeys.includes(k)`.',
          testCases: [{ input: '', expectedOutput: 'ALLOW DENY' }],
          solutionCode: `function validateRuleUpdate(existing, incoming, allowedKeys) {\n  const keys = new Set([...Object.keys(existing), ...Object.keys(incoming)]);\n  for (const k of keys) {\n    if (existing[k] !== incoming[k] && !allowedKeys.includes(k)) return 'DENY';\n  }\n  if (typeof incoming.note === 'string' && incoming.note.length > 100) return 'DENY';\n  return 'ALLOW';\n}\nconst prev = { note: 'hi', xp: 50 };\nconsole.log(validateRuleUpdate(prev, { note: 'ok', xp: 50 }, ['note']), validateRuleUpdate(prev, { note: 'ok', xp: 9999 }, ['note']));`,
          solutionExplanation: 'Prevents clients from escalating `xp` or protected fields on owned user documents.'
        },
        mcqs: [
          { q: 'Which Security Rule expression restricts a user update ONLY to `["note"]`, blocking malicious tampering with `xp` on the same doc?', opts: ['**`request.resource.data.diff(resource.data).affectedKeys().hasOnly(["note"])`**', '`request.auth != null` alone', '`resource.size < 10`', '`allow update: if true`'], ans: 0, exp: 'Locks down server-controlled fields cleanly at the edge!' },
          { q: 'Why pass `updatedAt: serverTimestamp()` from the app AND check `== request.time` in Rules instead of `new Date()`?', opts: ['Uses authoritative Google server clock preventing device clock skew or intentional cheating!', 'Compresses bytes', 'Runs offline only', 'Formats dates'], ans: 0, exp: 'Device clocks can be skewed years into the past or future cleanly.' },
          { q: 'Right tool to unit-test complex Firestore Security Rules deterministically in CI before shipping?', opts: ['Deploy to prod then revert', '**Firebase Local Emulator Suite (`@firebase/rules-unit-testing`)**!', 'Manual browser guesses', 'Check TypeScript types only'], ans: 1, exp: 'Assert `assertFails` and `assertSucceeds` cleanly offline in milliseconds!' },
          { q: 'Why enforce `request.resource.data.bio.size() <= 500` right inside Security Rules?', opts: ['Stops attackers bypassing frontend form `maxLength` to bloat single documents toward 1 MiB!', 'Enables full-text search', 'Fixes encoding', 'Converts strings to numbers'], ans: 0, exp: 'Frontend UI `maxLength` attributes are trivial to bypass cleanly.' },
          { q: 'Better document separation practice if `xp`, `tier`, and `stripeCustomerId` shouldn’t even live next to editable `bio` / `theme`?', opts: ['Store public/server-managed entitlements cleanly in a read-only `/users/{uid}/private/billing` sub-doc (`allow write: if false;`!) or separate collection!', 'Put everything in `localStorage`', 'Mix into 1 doc without checks', 'Store inside URL'], ans: 0, exp: 'Structural isolation (`allow write: if false;` on `private/billing`) makes accidental write rules nearly impossible!' }
        ]
      },
      {
        id: 'fb-transactions-batches-counters',
        title: 'Firestore Atomic Transactions (`runTransaction`), Write Batches (`500` Cap) & `increment()`',
        chapterTitle: 'Chapter 2: Firestore Queries & Cost',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['FieldValue.increment(n) & arrayUnion() atomic transforms', 'writeBatch() atomic multi-doc writes (500-op ceiling!)', 'runTransaction() optimistic concurrency retries (reads BEFORE writes!)', 'Distributed Sharded Counters scaling past 1 write/sec'],
        shortSummary: 'Mutate multiple Firestore documents atomically using **`writeBatch`** (respecting its 500-op limit) and **`runTransaction`** (respecting mandatory reads-before-writes ordering).',
        whyImportant: 'Writing inside `runTransaction` BEFORE executing a `tx.get()` throws a hard SDK error—AND trying to commit 800 batch updates in one `writeBatch()` crashes past Firestore’s strict **500-operation batch limit**!',
        realWorldUse: 'Multi-doc seat reservations, chunked batch migrations (`chunk(500)`), and distributed like counters.',
        explanation: ['For standalone counters or unique arrays, **`increment(1)`** and **`arrayUnion("sql")`** run atomically on Google servers with zero transaction reads! When modifying up to **500** documents together with no conditional read logic, use **`writeBatch()`**.', 'Whenever logic reads state first (`check seatsLeft > 0, then decrement`), use **`runTransaction(db, async (tx) => ...)`**: ALWAYS place ALL `tx.get()` calls BEFORE ALL `tx.set()/update()/delete()` calls, and avoid mutating React state directly inside the callback because transactions retry cleanly on contention!'],
        howItWorks: '`runTransaction` tracks optimistic read timestamps and automatically re-runs the callback cleanly if another client modifies any read document before commit.',
        syntax: 'await runTransaction(db, async (tx) => {\n  const snap = await tx.get(ref);\n  tx.update(ref, { bal: snap.data().bal - 10 });\n});',
        keyRules: ['Keep ALL **`tx.get()` reads STRICTLY BEFORE ALL writes** inside `runTransaction`', 'Chunk bulk `writeBatch()` jobs cleanly to **`<= 500` operations** per commit (`250–400` if documents have many indexed fields!)', 'Keep `runTransaction` callbacks pure/idempotent without mutating UI React state mid-retry'],
        commonMistakes: ['Calling `tx.update(...)` and then `tx.get(...)` inside `runTransaction` (`Firestore transactions require all reads to be executed before all writes`)', 'Stuffing 1,500 batch operations into one `writeBatch()` hitting the 500-op limit'],
        terminology: [
          { term: 'Reads-Before-Writes Rule', definition: 'Strict Firestore `runTransaction` requirement that every `tx.get()` executes before any `tx.set()`/`update()`/`delete()`.' },
          { term: 'writeBatch 500-Op Cap', definition: 'Firestore atomic batch limit permitting at most 500 writes (or ~10 MiB total payload) per commit.' }
        ],
        code: `function chunkBatches(items, maxPerBatch = 500) {\n  const chunks = [];\n  for (let i = 0; i < items.length; i += maxPerBatch) chunks.push(items.slice(i, i + maxPerBatch));\n  return chunks.map(c => c.length);\n}\nconsole.log(chunkBatches(new Array(1200).fill(1), 500).join(','));`,
        expectedOutput: '500,500,200',
        lineByLine: [
          { line: 'for (let i = 0; i < items.length; i += maxPerBatch)', explanation: 'Splits bulk Firestore mutations safely into `<= 500`-op commits.' }
        ],
        exercise: {
          title: 'Ordered Transaction & Chunked Batch Guard',
          question: 'Write JS `runTxSafe(ops)` inspecting an ordered array of `"READ"` and `"WRITE"` strings, returning `"VALID_TX"` ONLY if zero `"READ"` appears AFTER any `"WRITE"` (and `ops.length <= 500`), else `"INVALID_TX"`.',
          requirements: ['Enforce Firestore reads-before-writes and batch-size invariants'],
          starterCode: `function runTxSafe(ops) {\n  // return "VALID_TX" or "INVALID_TX"\n}\nconsole.log(runTxSafe(['READ', 'READ', 'WRITE']), runTxSafe(['READ', 'WRITE', 'READ']));`,
          hint: 'Track `seenWrite` boolean cleanly and fail if `op === "READ" && seenWrite`.',
          testCases: [{ input: '', expectedOutput: 'VALID_TX INVALID_TX' }],
          solutionCode: `function runTxSafe(ops) {\n  if (ops.length > 500) return 'INVALID_TX';\n  let seenWrite = false;\n  for (const op of ops) {\n    if (op === 'WRITE') seenWrite = true;\n    else if (seenWrite) return 'INVALID_TX';\n  }\n  return 'VALID_TX';\n}\nconsole.log(runTxSafe(['READ', 'READ', 'WRITE']), runTxSafe(['READ', 'WRITE', 'READ']));`,
          solutionExplanation: 'Prevents classic `Firestore transactions require all reads before writes` runtime errors.'
        },
        mcqs: [
          { q: 'Mandatory execution ordering rule inside a client **`runTransaction(db, async (tx) => ...)`** callback?', opts: ['Writes before reads', '**ALL `tx.get()` reads MUST run BEFORE ANY `tx.set()` / `tx.update()` / `tx.delete()`!**', 'Alphabetical collection order', 'Deletes first'], ans: 1, exp: 'Breaking reads-before-writes throws an immediate SDK error cleanly!' },
          { q: 'Maximum write operations permitted inside a single Firestore **`writeBatch()`** commit?', opts: ['100', '**500** operations!', '10,000', 'Unlimited'], ans: 1, exp: 'Chunk large batch imports cleanly into `<= 500` items (or use Admin SDK `BulkWriter` for server migrations!).' },
          { q: 'Why NEVER show a toast or mutate local React state *inside* the `runTransaction` callback body?', opts: ['React blocks async', 'Firestore **automatically retries** transaction callbacks on contention — put side effects STRICTLY AFTER `await runTransaction(...)` resolves!', 'Transactions drop props', 'Only affects RTDB'], ans: 1, exp: 'Keep transaction callbacks pure DB operations cleanly.' },
          { q: 'Server-atomic Firestore helper incrementing an integer counter (`xp`) without reading the document first?', opts: ['`tx.set`', '**`increment(50)`** (`FieldValue.increment`)!', '`plusOne()`', '`updateCount()`'], ans: 1, exp: 'Remember `arrayUnion()` and `arrayRemove()` provide atomic set-array updates cleanly too!' },
          { q: 'Notice: in client vs server SDKs, can you run a collection `query` directly inside a client JS `runTransaction`?', opts: ['No! Client `runTransaction` only supports `tx.get(docRef)` (whereas **Admin SDK server transactions** support `tx.get(query)` cleanly)!', 'Yes everywhere', 'Only in Flutter', 'Only on subcollections'], ans: 0, exp: 'Important difference between Web/Mobile client SDKs and Backend Admin SDK!' }
        ]
      }
    ]
  },
  {
    id: 'fb-m3-serverless-offline',
    title: 'Module 3: Cloud Functions v2, Offline Sync & Firebase Storage',
    description: 'Build idempotent Cloud Functions v2 triggers, leverage IndexedDB/SQLite offline queues safely, secure Cloud Storage files, and optimize reads.',
    topics: [
      {
        id: 'fb-functions-offline',
        title: 'Cloud Functions v2 Triggers, Idempotency & Offline Persistence',
        chapterTitle: 'Chapter 3: Serverless & Offline',
        difficulty: 'Intermediate',
        estimatedMinutes: 18,
        subtopics: ['Cloud Functions v2 (`onCall`, `onDocumentCreated`)', 'At-least-once event retries & mandatory idempotency (`event.id`)', 'Offline persistence IndexedDB / SQLite write queues', 'Trusted Admin XP & Stripe webhook handling'],
        shortSummary: 'Run privileged server mutations safely inside idempotent **Cloud Functions v2** triggers while letting Firestore clients queue reads and writes offline seamlessly.',
        whyImportant: 'Firestore/PubSub triggers execute with **at-least-once** delivery—meaning non-idempotent reward triggers (`increment(100)` without deduping `event.id`) can award double XP or double emails on runtime retries!',
        realWorldUse: 'Verified certificate issuance, Stripe subscription webhooks, and airplane-mode offline sync.',
        explanation: ['Put trusted awards, email notifications, and payment verification exclusively in **Cloud Functions v2** (or backend APIs using Admin SDK)—never let client browsers compute official XP or issue certificates!', 'Always design background event triggers **idempotently**: record `processedEvents/{event.id}` inside a transaction so duplicate retries exit early! Meanwhile on clients, Firestore’s local cache serves reads instantaneously and replays queued offline writes smoothly upon reconnection (`hasPendingWrites`).'],
        howItWorks: 'Cloud Functions v2 run atop Cloud Run supporting higher concurrency (`concurrency: 80`), minInstances cold-start reduction, and Eventarc retries.',
        syntax: 'export const onCertClaim = onCall({ enforceAppCheck: true }, async (req) => { ... });',
        keyRules: ['Make every Firestore/PubSub trigger **idempotent** (`event.id` dedupe ledger)', 'Verify `request.auth` (and `enforceAppCheck: true`) on every `onCall` callable Cloud Function!', 'Remember **`runTransaction` FAILS when offline** (requires live server confirmation!), whereas normal `setDoc`/`updateDoc` queue offline cleanly!'],
        commonMistakes: ['Writing non-idempotent reward triggers (`increment(50)`) that double-credit on transient Cloud Function retries', 'Calling `runTransaction` offline expecting IndexedDB queuing (transactions require online server lock checks!)'],
        terminology: [
          { term: 'Idempotent Trigger', definition: 'Event handler deduplicating `event.id` so 1 or 5 duplicate Eventarc invocations produce identical end DB state.' },
          { term: 'hasPendingWrites', definition: 'Firestore `SnapshotMetadata` boolean distinguishing locally queued un-synced offline writes from server-confirmed docs.' }
        ],
        code: `const queue = ['saveNote(t1)', 'bookmark(t2)'];\nconsole.log('Synced pending writes:', queue.length);`,
        expectedOutput: 'Synced pending writes: 2',
        lineByLine: [
          { line: 'const queue = [\'saveNote(t1)\', \'bookmark(t2)\'];', explanation: 'Models Firestore offline persistence queuing local mutations until connectivity returns.' }
        ],
        exercise: {
          title: 'Idempotent Cloud Function Event Deduplicator',
          question: 'Write JS `processEventOnce(processedSet, eventId, state, reward)` that increments `state.xp += reward` ONLY if `!processedSet.has(eventId)` (adding `eventId` to `processedSet`), returning `"APPLIED"` vs `"DUPLICATE_SKIPPED"`.',
          requirements: ['Deduplicate at-least-once Cloud Function retries safely via `eventId`'],
          starterCode: `function processEventOnce(processedSet, eventId, state, reward) {\n  // return "APPLIED" or "DUPLICATE_SKIPPED"\n}\nconst seen = new Set(); const st = { xp: 0 };\nconsole.log(processEventOnce(seen, 'evt_1', st, 50), processEventOnce(seen, 'evt_1', st, 50), st.xp);`,
          hint: 'Check `if (processedSet.has(eventId)) return "DUPLICATE_SKIPPED";` first.',
          testCases: [{ input: '', expectedOutput: 'APPLIED DUPLICATE_SKIPPED 50' }],
          solutionCode: `function processEventOnce(processedSet, eventId, state, reward) {\n  if (processedSet.has(eventId)) return 'DUPLICATE_SKIPPED';\n  processedSet.add(eventId);\n  state.xp += reward;\n  return 'APPLIED';\n}\nconst seen = new Set(); const st = { xp: 0 };\nconsole.log(processEventOnce(seen, 'evt_1', st, 50), processEventOnce(seen, 'evt_1', st, 50), st.xp);`,
          solutionExplanation: 'Prevents duplicate XP/email bugs across Cloud Functions at-least-once retries.'
        },
        mcqs: [
          { q: 'Why MUST Firebase Cloud Functions (Firestore triggers, Pub/Sub) be implemented **idempotently**?', opts: ['Triggers run backwards', '**At-least-once delivery** means transient network/runtime retries can invoke the exact same event multiple times!', 'SDK deletes data', 'Functions run every minute'], ans: 1, exp: 'Track processed `event.id` cleanly inside a Firestore transaction or idempotent `setDoc`!' },
          { q: 'Where should official Track Certificates & verified XP rewards be computed and written?', opts: ['Client browser JS writing `xp: 999999` directly', '**Server-side Cloud Function / Admin API** checking completed progress safely!', 'Public URL hash', 'CSS rules'], ans: 1, exp: 'Never trust client score writes on competitive boards.' },
          { q: 'Surprise behavior if a mobile/web client calls **`runTransaction`** while the device is offline in Airplane Mode?', opts: ['Queues offline like `setDoc`', '**Throws unavailable/offline error immediately** — Firestore transactions require live server coordination (unlike normal `setDoc`/`updateDoc` writes)!', 'Deletes IndexedDB', 'Switches to SQLite'], ans: 1, exp: 'Use normal queued writes cleanly when offline UX matters.' },
          { q: 'Cloud Functions v2 advantage (`concurrency: 80` on Cloud Run) over legacy v1?', opts: ['One instance handles **multiple concurrent requests cleanly**, slashing cold starts and cost!', 'Needs zero IAM', 'Runs inside browser', 'Skips App Check'], ans: 0, exp: 'Ensure global variables in v2 functions stay stateless/safe across concurrent requests!' },
          { q: 'Option inside `onCall({ ... }, handler)` rejecting spoofed script requests lacking valid Firebase App Check tokens?', opts: ['`strict: true`', '**`enforceAppCheck: true`**!', '`authOnly: true`', '`rules: true`'], ans: 1, exp: 'Combined with `if (!req.auth)` guards inside your callable handler.' }
        ]
      },
      {
        id: 'fb-storage-hosting-extensions',
        title: 'Firebase Storage Security Rules, Signed URLs & Cost Control',
        chapterTitle: 'Chapter 3: Serverless & Offline',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Firebase Cloud Storage Rules (`request.resource.size`, `contentType`)', 'Blocking 500 MB abuse uploads & HTML XSS files at the bucket edge!', 'Scoped `/uploads/{uid}/...` path ownership', 'Avoiding circular Firestore trigger write loops (`onDocumentUpdated`)'],
        shortSummary: 'Lock down **Cloud Storage** upload buckets against giant-file abuse and stored XSS (`contentType.matches("image/.*")`), and eliminate infinite **`onDocumentUpdated`** trigger billing loops.',
        whyImportant: 'An **`onDocumentUpdated`** Cloud Function that calls `snap.after.ref.update({ ... })` unconditionally triggers ITSELF forever in an exponential billing nightmare unless guarded with early-exit checks!',
        realWorldUse: 'Safe user avatar uploads, PDF certificate downloads, and cost-safe trigger guards.',
        explanation: ['In Cloud Storage Security Rules, ALWAYS enforce **both file size caps** (`request.resource.size < 5 * 1024 * 1024`) **and MIME checks** (`request.resource.contentType.matches(\'image/.*\')`) on `/avatars/{uid}/...`—otherwise attackers can upload gigabytes or malicious `text/html` phishing scripts hosted on your bucket domain!', 'Inside `onDocumentUpdated`, compare `before.data()` vs `after.data()` FIRST (`if (before.status === after.status) return;`) so touching unrelated fields or writing back to the same doc never loops infinitely!'],
        howItWorks: 'Storage Rules validate multipart upload metadata before storing objects; comparing `before`/`after` inside Cloud Functions cuts infinite self-trigger loops.',
        syntax: 'allow write: if request.auth.uid == uid\n  && request.resource.size < 5 * 1024 * 1024\n  && request.resource.contentType.matches(\'image/.*\');',
        keyRules: ['ALWAYS cap `request.resource.size` and verify `contentType` on Firebase Storage `allow write` Rules', 'ALWAYS add an early-exit field-change check inside `onDocumentUpdated` / `onDocumentWritten` triggers to kill infinite write loops!', 'Store private sensitive files (`invoices.pdf`) behind short-lived backend signed URLs rather than public unguessable download tokens'],
        commonMistakes: ['Writing an `onDocumentUpdated` trigger updating `updatedAt` on the exact same document without checking if only `updatedAt` changed (infinite runaway cloud bill!)', 'Allowing un-capped uploads (`allow write: if request.auth != null;`) without size or contentType checks'],
        terminology: [
          { term: 'Infinite Trigger Loop', definition: 'Runaway billing cycle where an `onDocumentUpdated` Cloud Function writes back to the same document unconditionally, re-triggering itself forever.' },
          { term: 'Storage Rule MIME Guard', definition: 'Checking `request.resource.contentType.matches("image/.*")` inside Cloud Storage Rules to block dangerous HTML/executable uploads.' }
        ],
        code: `function storageRuleCheck(uid, pathOwner, bytes, mime) {\n  if (uid !== pathOwner) return 'DENY_OWNER';\n  if (bytes > 5 * 1024 * 1024) return 'DENY_TOO_LARGE';\n  return mime.startsWith('image/') ? 'ALLOW_UPLOAD' : 'DENY_MIME';\n}\nconsole.log(storageRuleCheck('u1', 'u1', 400000, 'image/png'), storageRuleCheck('u1', 'u1', 4000, 'text/html'));`,
        expectedOutput: 'ALLOW_UPLOAD DENY_MIME',
        lineByLine: [
          { line: 'mime.startsWith(\'image/\') ? \'ALLOW_UPLOAD\' : \'DENY_MIME\'', explanation: 'Rejects dangerous `text/html` XSS payloads on avatar upload paths.' }
        ],
        exercise: {
          title: 'Infinite Trigger Loop Early-Exit Guard',
          question: 'Write JS `onDocUpdateSafe(before, after)` returning `"NO_OP_EXIT"` if `before.title === after.title`, else returning `"RUN_INDEX_SYNC"` — preventing infinite self-update loops.',
          requirements: ['Compare relevant fields between `before` and `after` snapshots upfront'],
          starterCode: `function onDocUpdateSafe(before, after) {\n  // return "NO_OP_EXIT" or "RUN_INDEX_SYNC"\n}\nconsole.log(onDocUpdateSafe({ title: 'SQL', views: 1 }, { title: 'SQL', views: 2 }), onDocUpdateSafe({ title: 'SQL', views: 1 }, { title: 'SQL 2', views: 1 }));`,
          hint: 'Return `"NO_OP_EXIT"` whenever `before.title === after.title`.',
          testCases: [{ input: '', expectedOutput: 'NO_OP_EXIT RUN_INDEX_SYNC' }],
          solutionCode: `function onDocUpdateSafe(before, after) {\n  if (before.title === after.title) return 'NO_OP_EXIT';\n  return 'RUN_INDEX_SYNC';\n}\nconsole.log(onDocUpdateSafe({ title: 'SQL', views: 1 }, { title: 'SQL', views: 2 }), onDocUpdateSafe({ title: 'SQL', views: 1 }, { title: 'SQL 2', views: 1 }));`,
          solutionExplanation: 'Stops irrelevant field writes or self-writes from cycling triggers endlessly.'
        },
        mcqs: [
          { q: 'Emergency runaway-cost bug inside `onDocumentUpdated("users/{id}", event => event.data.after.ref.update({ slug: ... }))`?', opts: ['Syntax error', '**Infinite self-trigger loop**: updating the same document triggers `onDocumentUpdated` again forever unless guarded with `if (before.slug === after.slug) return;`!', 'Stops Firestore', 'Blocks Auth'], ans: 1, exp: 'Compare `before` vs `after` first cleanly on EVERY update trigger!' },
          { q: 'Two mandatory safeguards inside Firebase Storage `allow write` rules for user avatar uploads?', opts: ['Check filename `.png` only', 'Enforce **`request.resource.size < maxBytes`** AND **`request.resource.contentType.matches(\'image/.*\')`**!', 'Disable auth', 'Allow `text/html`'], ans: 1, exp: 'Protects storage bills AND stops hosted HTML XSS payloads!' },
          { q: 'Why check `if (event.data?.after.exists)` or use `onDocumentCreated` vs `onDocumentWritten` carefully?', opts: ['Deleting a document fires `onDocumentWritten` with `after.exists === false` (`after.data()` is `undefined`)!', 'Deletes never trigger', 'Only works in RTDB', 'Skips security'], ans: 0, exp: 'Guard against `undefined` after-snapshots on deletes cleanly.' },
          { q: 'Security risk of storing sensitive legal tax PDFs behind plain Firestore Storage `getDownloadURL()` tokens?', opts: ['Tokens expire in 1s', 'Download URLs stay **permanently public** to anyone who sees/forwards the URL unless revoked; generate short-lived **Signed URLs** via backend Admin SDK for private docs!', 'Files delete automatically', 'Blocked on iOS'], ans: 1, exp: 'Reserve `getDownloadURL` for public/semi-public assets; use timed Signed URLs for sensitive PDFs.' },
          { q: 'How do you restrict a user upload bucket strictly to `/avatars/{uid}/...` without letting `u1` overwrite `u2`’s avatar?', opts: ['`match /avatars/{uid}/{file=**} { allow write: if request.auth != null && request.auth.uid == uid; }`', '`allow write: if request.auth != null;`', 'Check filename in React only', 'Put files in `localStorage`'], ans: 0, exp: 'Path wildcard `{uid}` enforces user ownership directly at the bucket.' }
        ]
      }
    ]
  },
  {
    id: 'fb-m4-architecture-scale',
    title: 'Module 4: Data Modeling, Data Connect/Backups, Multi-Region & Cost Tuning',
    description: 'Model denormalization vs fanout, configure point-in-time Firestore backups, run Emulator CI tests, and audit billing quotas.',
    topics: [
      {
        id: 'fb-modeling-denormalization',
        title: 'Firestore Denormalization, Map Lookups & Collection Group Queries',
        chapterTitle: 'Chapter 4: Scale, Backups & Modeling',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['Denormalizing author display names onto feed cards', 'Role maps (`roles: { uid1: "editor" }`) for Rule checks cleanly!', 'Collection Group Queries (`collectionGroup(db, "lessons")`) across nested paths', 'Fanout writes when author names change'],
        shortSummary: 'Avoid Firestore’s missing SQL `JOIN` via smart **Denormalization**, store collaborator permissions cleanly in **Role Maps** for Security Rules, and query across nested subcollections using **`collectionGroup`**.',
        whyImportant: 'Because Security Rules cannot run dynamic `WHERE` lookups—only fixed-path **`get()`** calls (`max 10` per rule!)—storing `{ roles: { u1: "admin" } }` right on shared workspace documents makes Security Rules fast and trivial!',
        realWorldUse: 'Shared multi-user workspaces, course authoring teams, and querying across `/users/{uid}/orders` via `collectionGroup`.',
        explanation: ['Keep Security Rules simple and billing-free (`get()` calls inside Rules actually bill extra reads!): store shared team memberships cleanly as a map (`members: { uidA: "editor", uidB: "viewer" }`) right on `/workspaces/{wsId}` so Rules simply check **`request.auth.uid in resource.data.members`**!', 'And when an admin dashboard needs to list orders across *all* users’ `/users/{uid}/orders` subcollections at once, use **`collectionGroup(db, "orders")`** (requires a Collection Group index!).'],
        howItWorks: 'Collection Group indexes aggregate identical subcollection IDs globally; inline `members` maps avoid extra `get()` rule reads per query.',
        syntax: 'const q = query(collectionGroup(db, "orders"), where("status", "==", "paid"));',
        keyRules: ['Keep Security Rule **`get()` / `exists()`** calls minimal (`<= 10` limit, each counts toward read billing!)', 'Store shared team access inside **`members: { [uid]: role }`** maps on documents cleanly for zero-`get()` Security Rules', 'Remember **Collection Group** queries hit EVERY subcollection sharing that exact name (`orders`) across the DB!'],
        commonMistakes: ['Nesting 5 `get()` calls inside a list-query Security Rule (fails or spikes billing quota quickly!)', 'Giving unrelated nested subcollections identical generic names (`items`) and accidentally querying all of them via `collectionGroup(db, "items")`'],
        terminology: [
          { term: 'Collection Group Query', definition: 'Firestore query reading across ALL subcollections sharing the same collection name regardless of parent document.' },
          { term: 'ACL Role Map', definition: 'Embedded `{ members: { [uid]: "owner" | "editor" } }` map letting Firestore Rules verify access without extra `get()` calls.' }
        ],
        code: `const workspace = { id: 'ws1', members: { u1: 'owner', u2: 'editor' } };\nconst canEdit = (ws, uid) => ['owner', 'editor'].includes(ws.members[uid]);\nconsole.log(canEdit(workspace, 'u2'), canEdit(workspace, 'u3'));`,
        expectedOutput: 'true false',
        lineByLine: [
          { line: '[\'owner\', \'editor\'].includes(ws.members[uid])', explanation: 'Mirrors zero-`get()` ACL Security Rule check directly on `resource.data.members[request.auth.uid]`!' }
        ],
        exercise: {
          title: 'Firestore ACL Role Map Check',
          question: 'Write JS `checkAclAccess(doc, uid, action)` where `"read"` permits any key present in `doc.members`, `"write"` permits `"owner"` or `"editor"`, and `"delete"` permits `"owner"` ONLY.',
          requirements: ['Evaluate tiered role map permissions accurately per operation'],
          starterCode: `function checkAclAccess(doc, uid, action) {\n  // return boolean\n}\nconst d = { members: { a: 'owner', b: 'viewer' } };\nconsole.log(checkAclAccess(d, 'b', 'read'), checkAclAccess(d, 'b', 'write'), checkAclAccess(d, 'a', 'delete'));`,
          hint: 'Look up `const role = doc.members?.[uid];` first, then branch on `action`.',
          testCases: [{ input: '', expectedOutput: 'true false true' }],
          solutionCode: `function checkAclAccess(doc, uid, action) {\n  const role = doc.members?.[uid];\n  if (!role) return false;\n  if (action === 'read') return true;\n  if (action === 'write') return role === 'owner' || role === 'editor';\n  if (action === 'delete') return role === 'owner';\n  return false;\n}\nconst d = { members: { a: 'owner', b: 'viewer' } };\nconsole.log(checkAclAccess(d, 'b', 'read'), checkAclAccess(d, 'b', 'write'), checkAclAccess(d, 'a', 'delete'));`,
          solutionExplanation: 'Clean single-doc RBAC pattern requiring zero extra Security Rule `get()` reads.'
        },
        mcqs: [
          { q: 'Why embed a **`members: { [uid]: "editor" }`** role map directly on a shared `/docs/{docId}` document instead of keeping roles in a separate collection checked via `get()`?', opts: ['`get()` calls inside Security Rules are **capped (max 10)** AND bill extra document reads cleanly eliminated by inline role maps!', '`get()` doesn’t work in Chrome', 'Maps compress strings', 'Needed for Auth'], ans: 0, exp: 'Inline role maps keep Security Rules fast, cheap, and queryable!' },
          { q: 'Firestore query method pulling documents from EVERY nested `/users/*/certificates` subcollection simultaneously?', opts: ['`collection(db, "certificates")`', '**`collectionGroup(db, "certificates")`** (with a Collection Group index)!', '`subCollections()`', '`joinAll()`'], ans: 1, exp: 'Give subcollections clear distinct names (`certificates`, never generic `data`) if using Collection Groups!' },
          { q: 'Cost & scalability trap of querying `collectionGroup(db, "items")` when two unrelated features (`/carts/*/items` and `/menus/*/items`) share the name `"items"`?', opts: ['Both subcollections get scanned/mixed together under the same `collectionGroup` query!', 'Throws syntax error', 'Deletes carts', 'Disables indexes'], ans: 0, exp: 'Use unambiguous names like `cartItems` vs `menuItems` cleanly.' },
          { q: 'Clean pattern when 500 posts denormalize `authorName: "Maya"` and Maya updates her display name?', opts: ['Update 500 posts in browser React', 'Trigger an asynchronous **Cloud Function** batching updates across `posts` (`writeBatch` chunks of <=500)!', 'Ignore forever', 'Store zero names'], ans: 1, exp: 'Reads stay 1-hop fast while rare profile renames fan out cleanly server-side!' },
          { q: 'Important limit if a document stores a giant collaborator map `members: { uid1: ... uid10000 }` cleanly?', opts: ['Cannot query keys', 'Hits the **1 MiB document cap** & 40,000 index-entries-per-doc limit — switch huge org ACLs to subcollections / JWT org claims!', 'Deletes arrays', 'Only works in Python'], ans: 1, exp: 'Inline role maps shine up to ~hundreds of team members; huge orgs use JWT Custom Claims (`orgId`).' }
        ]
      },
      {
        id: 'fb-backups-pitr-emulators',
        title: 'Firestore Backups, Point-in-Time Recovery (PITR), TTL & Local Emulators',
        chapterTitle: 'Chapter 4: Scale, Backups & Modeling',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Firestore PITR (1-hour granularity snapshots up to 7 days!)', 'Scheduled Cloud Storage Exports (`gcloud firestore export`)', 'Firestore Native TTL expiration policies!', 'Firebase Local Emulator Suite CI workflow'],
        shortSummary: 'Enable Firestore **Point-in-Time Recovery (PITR)** and **TTL auto-expiration policies**, automate Cloud Storage exports, and develop safely offline using the **Firebase Emulator Suite**.',
        whyImportant: 'Accidentally running a buggy delete script on Firestore without PITR or exports wipes data permanently—and testing Security Rules on live staging clusters risks real billing & race bugs!',
        realWorldUse: 'Automated disaster recovery, auto-purging OTP/session docs via Firestore TTL, and local zero-cost dev/CI.',
        explanation: ['Firestore supports native **Point-in-Time Recovery (PITR)** (rolling snapshots up to 7 days back) alongside **Scheduled Backups** and **TTL policies** (`expireAt` Timestamp field automatically purged cleanly without paying per-function triggers!).', 'Always run development and CI Security Rule tests against the **Firebase Emulator Suite** (`firebase emulators:start`)—zero cloud read charges and instant clean resets!'],
        howItWorks: 'TTL background sweepers delete expired Timestamp documents cleanly (typically within 24h); Emulators run Auth, Firestore, and Functions locally over localhost ports.',
        syntax: '-- Local CI test runner:\nfirebase emulators:exec --only auth,firestore "npm test"',
        keyRules: ['Enable **Firestore PITR** & Scheduled Backups on every production database', 'Use **native Firestore TTL Policies** instead of cron Cloud Functions to clean expired session/temp documents (note: deletes still bill standard delete ops cleanly!)', 'Run all tests & local development on **Firebase Emulator Suite**'],
        commonMistakes: ['Testing destructive delete/migration scripts against production Firebase projects instead of Emulators or PITR-protected staging', 'Assuming Firestore TTL expiration deletes instantly at exact second 0 (background deletes take up to ~24h — still filter `WHERE expireAt > now` in Security Rules/queries!)'],
        terminology: [
          { term: 'Firestore PITR', definition: 'Point-in-Time Recovery retaining 7 days of historical snapshots enabling millisecond-targeted restore reads.' },
          { term: 'Emulator Suite', definition: 'Official local Docker/CLI mock runtime for Auth, Firestore, Storage, and Functions supporting deterministic CI.' }
        ],
        code: `function isSessionValid(doc, nowSec) {\n  return doc.expireAtSec > nowSec;\n}\nconsole.log(isSessionValid({ expireAtSec: 2000 }, 1500), isSessionValid({ expireAtSec: 1200 }, 1500));`,
        expectedOutput: 'true false',
        lineByLine: [
          { line: 'doc.expireAtSec > nowSec;', explanation: 'Filters out expired docs even during the TTL background cleanup window cleanly!' }
        ],
        exercise: {
          title: 'TTL Read Guard Validator',
          question: 'Write JS `filterLiveDocs(docs, nowSec)` keeping ONLY docs where `!doc.deleted && doc.expireAtSec > nowSec` — protecting queries before background TTL deletion runs.',
          requirements: ['Exclude expired docs on read even prior to background TTL sweep'],
          starterCode: `function filterLiveDocs(docs, nowSec) {\n  // return live docs array\n}\nconst res = filterLiveDocs([{ id: 1, expireAtSec: 900, deleted: false }, { id: 2, expireAtSec: 2000, deleted: false }, { id: 3, expireAtSec: 2000, deleted: true }], 1000);\nconsole.log(res.map(d => d.id).join(','));`,
          hint: 'Filter `!d.deleted && d.expireAtSec > nowSec` cleanly.',
          testCases: [{ input: '', expectedOutput: '2' }],
          solutionCode: `function filterLiveDocs(docs, nowSec) {\n  return docs.filter(d => !d.deleted && d.expireAtSec > nowSec);\n}\nconst res = filterLiveDocs([{ id: 1, expireAtSec: 900, deleted: false }, { id: 2, expireAtSec: 2000, deleted: false }, { id: 3, expireAtSec: 2000, deleted: true }], 1000);\nconsole.log(res.map(d => d.id).join(','));`,
          solutionExplanation: 'Prevents stale expired records from appearing during async TTL cleanup.'
        },
        mcqs: [
          { q: 'Important caveat when relying on **Firestore Native TTL Policies** (`expireAt` Timestamp) for 15-minute OTP/session expiry?', opts: ['TTL deletes happen only once per month', 'TTL background deletion is **eventual (can lag up to ~24 hours)** — STILL enforce `expireAt > request.time` in Rules & queries!', 'Turns off PITR', 'Requires Cloud Functions'], ans: 1, exp: 'Never treat background DB TTL sweepers as exact authorization clocks!' },
          { q: 'Command running automated Jest/Vitest Security Rules tests locally cleanly in CI without touching live cloud quotas?', opts: ['`firebase deploy`', '**`firebase emulators:exec --only auth,firestore "npm test"`**!', '`gcloud delete`', '`curl localhost`'], ans: 1, exp: 'Zero cloud bills and 100% isolated ephemeral test state.' },
          { q: 'Why enable **Firestore PITR** alongside Scheduled GCS Backups on production apps?', opts: ['Doubles read speed', 'Lets teams recover exact data from any recent timestamp cleanly without losing hours since last daily export!', 'Skips Security Rules', 'Enables SQL'], ans: 1, exp: 'Essential insurance against accidental batch-delete scripts.' },
          { q: 'Billing surprise to monitor when enabling native Firestore TTL on a high-churn log collection writing 10M temp docs/day?', opts: ['Reads are free', 'TTL auto-deletions still count toward standard **document delete operations** billing cleanly!', 'Disables indexes', 'Drops `_id`'], ans: 0, exp: 'If tiny short-lived telemetry never needs querying, Redis TTL costs dramatically less!' },
          { q: 'Wait: inside a browser app connecting to local Firestore Emulator (`connectFirestoreEmulator`), why NEVER bundle emulator host calls unconditionally without `import.meta.env.DEV`?', opts: ['Prod users would try connecting to `localhost:8080` and fail completely!', 'Crashes Node', 'Breaks CSS', 'Disables Auth'], ans: 0, exp: 'Guard emulator wiring strictly behind dev/test environment flags.' }
        ]
      },
      {
        id: 'fb-cost-tuning-indexes-exemptions',
        title: 'Firestore Cost Optimization: Index Exemptions, Sequential ID Hotspotting & Bundles',
        chapterTitle: 'Chapter 4: Scale, Backups & Modeling',
        difficulty: 'Advanced',
        estimatedMinutes: 17,
        subtopics: ['Avoiding monotonic sequential IDs (`0001, 0002`!) hotspotting Firestore!', 'Single-field Index Exemptions (`body`, huge maps) slashing write costs!', 'Firestore Data Bundles cached on CDN (`loadBundle`) for static catalogs!', 'Preventing 40,000-index-entry-per-doc crashes'],
        shortSummary: 'Slash Firestore write bills and storage bloat via **Index Exemptions** on unqueried blobs, prevent tablet-partition write hotspots by avoiding sequential doc IDs, and serve static catalogs cheaply via **Data Bundles**.',
        whyImportant: 'By default, Firestore indexes EVERY top-level field & nested map property automatically—meaning writing 1 doc with 100 nested keys actually triggers ~200 index writes unless unqueried blobs are **exempted**!',
        realWorldUse: 'Static 68-track curriculum bundles served via CDN (`Data Bundles`), large rich-text documents (`body` exempted), and high-ingest IoT docs.',
        explanation: ['Firestore’s auto-indexing creates ascending AND descending single-field entries for almost every field! Exempt huge un-queried text blobs or deep nested analytics maps via **Single-Field Index Exemptions** to cut write costs and storage dramatically.', 'Two more pro Firestore tips: (1) NEVER use sequential numeric/timestamp document IDs (`"2026-05-09-001"`) on 500+ writes/sec streams (causes **tablet hotspotting** — use auto-IDs or reverse-hash prefixes!); (2) Serve public catalog docs (`68 tracks`) via CDN-cached **Firestore Data Bundles (`loadBundle`)** instead of hitting Firestore reads per page load!'],
        howItWorks: 'Index Exemptions skip B-Tree writes on tagged fields; Data Bundles pre-serialize query snapshots onto CDN HTTP caches loaded cleanly into client IndexedDB cache.',
        syntax: '// Serve public read-mostly catalog via CDN-cached Firestore Bundle -> 0 Firestore read cost per visitor!',
        keyRules: ['ALWAYS exempt huge un-searched fields (`lessonMarkdownBody`, `rawLogs`) via Firestore Index Exemptions', 'Never generate monotonically ascending document IDs (`item_0001`, `timestamp_id`) on high-write collections', 'Use **Firestore Data Bundles** on CDN for public read-heavy catalogs cleanly'],
        commonMistakes: ['Creating monotonic timestamp-prefixed doc IDs at 1,000 writes/sec causing Firestore server tablet hotspotting & latency spikes!', 'Re-fetching 1,000 static catalog documents per visitor instead of CDN-cached **Data Bundles**'],
        terminology: [
          { term: 'Index Exemption', definition: 'Firestore configuration opting large unqueried fields out of automatic single-field indexing to save storage and write costs.' },
          { term: 'Firestore Data Bundle', definition: 'Static serialized Firestore query snapshot hosted on a CDN and loaded straight into local SDK cache via `loadBundle()`.' }
        ],
        code: `function calcIndexSavings(fieldsTotal, exemptedFields) {\n  return \`Saved \${exemptedFields * 2} single-field index writes per doc (kept \${fieldsTotal - exemptedFields} indexed)\`;\n}\nconsole.log(calcIndexSavings(10, 4));`,
        expectedOutput: 'Saved 8 single-field index writes per doc (kept 6 indexed)',
        lineByLine: [
          { line: 'exemptedFields * 2', explanation: 'Accounts for skipping both ASC & DESC automatic single-field index updates per exempted field!' }
        ],
        exercise: {
          title: 'High-Write Document ID Hotspot Auditor',
          question: 'Write JS `auditDocIdStrategy(strategy)` returning `"SCALABLE_DISTRIBUTED"` for `"auto_random_id"` or `"hashed_prefix_id"`, else `"HOTSPOT_RISK"` for `"sequential_counter"` or `"timestamp_prefix"`.',
          requirements: ['Identify Firestore monotonic tablet-hotspotting ID strategies cleanly'],
          starterCode: `function auditDocIdStrategy(strategy) {\n  // return "SCALABLE_DISTRIBUTED" or "HOTSPOT_RISK"\n}\nconsole.log(auditDocIdStrategy('auto_random_id'), auditDocIdStrategy('timestamp_prefix'));`,
          hint: 'Flag sequential/timestamp strategies as `"HOTSPOT_RISK"` cleanly.',
          testCases: [{ input: '', expectedOutput: 'SCALABLE_DISTRIBUTED HOTSPOT_RISK' }],
          solutionCode: `function auditDocIdStrategy(strategy) {\n  return (strategy === 'auto_random_id' || strategy === 'hashed_prefix_id') ? 'SCALABLE_DISTRIBUTED' : 'HOTSPOT_RISK';\n}\nconsole.log(auditDocIdStrategy('auto_random_id'), auditDocIdStrategy('timestamp_prefix'));`,
          solutionExplanation: 'Prevents single-tablet lexicographical key hotspots in Cloud Firestore.'
        },
        mcqs: [
          { q: 'Why do official Firestore scalability docs warn AGAINST monotonic document IDs (`"log_0001"`, `"2026-05-09_..."`) on very high-write streams?', opts: ['Strings fail sort', 'Lexicographically ascending keys funnel ALL inserts into a single backend storage tablet (**Hotspotting**) instead of spreading across servers!', 'Exceeds 1 MiB', 'Breaks Auth'], ans: 1, exp: 'Use Firestore auto-generated random IDs (keeping a separate `createdAt` field) cleanly!' },
          { q: 'Smart optimization when a document stores a huge un-queried `markdownBody` alongside 3 indexed fields (`slug`, `track`, `order`)?', opts: ['Move to SQL', 'Add a **Single-Field Index Exemption** on `markdownBody` to slash index storage & write latency!', 'Delete `slug`', 'Disable Security Rules'], ans: 1, exp: 'Avoids indexing large raw prose unnecessarily (note strings >1,500 bytes even truncate in auto indexes anyway!).' },
          { q: 'How can a learning platform with 100,000 daily visitors serve a 1,500-lesson read-mostly catalog via Firestore without paying 150M document reads/day?', opts: ['Poll `onSnapshot` every second', 'Build & cache **Firestore Data Bundles** on a CDN (`loadBundle`) so visitors hydrate IndexedDB with ~1 CDN fetch!', 'Turn off indexes', 'Copy into URL hash'], ans: 1, exp: 'Slashes public read bills by 99%+' },
          { q: 'Hard Firestore per-document limit on total generated index entries (especially on big nested maps/arrays)?', opts: ['500', '**40,000 index entries** (and 20,000 fields per doc) — keep large dynamic maps exempted!', '1,000,000', 'Unlimited'], ans: 1, exp: 'Dynamic unbounded key-value maps quickly hit 40k index limits without exemptions!' },
          { q: 'Billing effect when an `onSnapshot` query stays open and only 1 document out of 100 matching docs updates?', opts: ['Bills all 100 docs again', 'When cached/resumed within 30 mins of last disconnect, Firestore streams ONLY the **1 changed document** (`1` read)!', 'Bills 0 forever', 'Bills 1,000'], ans: 1, exp: 'Note: if disconnected >30 minutes, re-attaching re-reads matching docs!' }
        ]
      },
      {
        id: 'fb-firestore-in-array-queries',
        title: 'Firestore `in`, `not-in`, and `array-contains-any` Queries',
        chapterTitle: 'Querying Multi-Value Sets',
        difficulty: 'Intermediate',
        estimatedMinutes: 14,
        subtopics: ['Disjunction Limits (30)', 'array-contains Rules', 'Composite Workarounds'],
        shortSummary: 'Query documents matching up to 30 discrete values (`in`) or overlapping array tags (`array-contains-any`) safely.',
        whyImportant: 'SQL `IN (...)` accepts hundreds of IDs, whereas Firestore caps disjunction clauses strictly to guarantee single-millisecond index merges.',
        realWorldUse: 'Fetching user profiles for 12 friends or filtering courses matching any selected language badge.',
        explanation: [
          'Firestore supports **`in`**, **`not-in`**, and **`array-contains-any`** up to **30 comparison values** per query (previously 10 before 2023).',
          'At most ONE `array-contains` or `array-contains-any` clause can appear in a single query, whereas up to 30 `OR` / `in` branches are merged via index scans.'
        ],
        howItWorks: 'The SDK converts `in` into sorted equality lookups on the single-field index and merges distinct document keys in memory.',
        syntax: "where('tag', 'in', ['sql', 'dart'])\nwhere('tags', 'array-contains-any', ['web', 'mobile'])",
        keyRules: [
          'Hard limit: maximum 30 values in an `in`, `not-in`, or `array-contains-any` array.',
          '`not-in` excludes documents where the queried field is completely absent (`undefined`).',
          'Chunk arrays of >30 IDs into sequential batches or parallel `Promise.all` queries.'
        ],
        commonMistakes: [
          'Passing 50 author IDs directly into `where("authorId", "in", ids)` and crashing with `INVALID_ARGUMENT`.',
          'Combining `array-contains` AND `array-contains-any` inside one query.'
        ],
        terminology: [
          { term: 'Disjunction Limit', definition: 'Maximum number of OR/IN index scan branches merged by Firestore (30).' },
          { term: 'array-contains-any', definition: 'Matches array fields sharing at least one element with the provided filter list.' }
        ],
        code: `const docs = [
  { id: 'c1', tags: ['sql', 'backend'] },
  { id: 'c2', tags: ['css', 'ui'] },
  { id: 'c3', tags: ['firebase', 'mobile'] }
];
const wanted = new Set(['sql', 'mobile']);
const matches = docs.filter((d) => d.tags.some((t) => wanted.has(t)));
console.log(matches.map((m) => m.id).join(','));`,
        expectedOutput: `c1,c3`,
        lineByLine: [
          { line: "const wanted = new Set(['sql', 'mobile']);", explanation: 'Represents the filter list passed to `array-contains-any`.' },
          { line: 'const matches = docs.filter((d) => d.tags.some((t) => wanted.has(t)));', explanation: 'Matches any document holding at least one wanted tag.' },
          { line: "console.log(matches.map((m) => m.id).join(','));", explanation: 'Prints matched document IDs.' }
        ],
        exercise: {
          title: 'Chunk `in` Filter Batches Safely',
          question: 'Split `[1, 2, 3, 4, 5]` into chunks of size `2` and log the chunk count.',
          requirements: ['Use batch size 2', 'Print total chunks'],
          starterCode: `const ids = [1, 2, 3, 4, 5];\n// Chunk by 2 and print length`,
          hint: 'Loop i += 2 pushing ids.slice(i, i + 2).',
          testCases: [{ input: '', expectedOutput: '3' }],
          solutionCode: `const ids = [1, 2, 3, 4, 5];\nconst chunks = [];\nfor (let i = 0; i < ids.length; i += 2) chunks.push(ids.slice(i, i + 2));\nconsole.log(chunks.length);`,
          solutionExplanation: 'Five IDs partitioned into size-2 batches yield 3 Firestore `in` queries (`[1,2]`, `[3,4]`, `[5]`).'
        },
        mcqs: [
          { q: 'Maximum elements allowed in a modern Firestore `in` or `array-contains-any` filter?', opts: ['5', '30', '500', 'Unlimited'], ans: 1, exp: 'Firestore caps disjunction queries at 30 clauses per query.' },
          { q: 'Does `where("status", "not-in", ["banned"])` return documents missing the `status` field?', opts: ['Yes', 'No — `not-in` skips docs lacking the field completely', 'Throws error', 'Only with orderBy'], ans: 1, exp: 'Firestore indexes only include documents where the field exists.' },
          { q: 'Clean workaround when fetching 75 specific user IDs with Firestore `in`?', opts: ['Fetch the entire collection', 'Slice into 3 chunks of <=30 IDs and run `Promise.all`', 'Use regex', 'Duplicate users'], ans: 1, exp: 'Parallel bounded chunks respect the 30-item cap cleanly.' },
          { q: 'Can one Firestore query combine two separate `array-contains` filters?', opts: ['Yes', 'No — maximum one `array-contains` or `array-contains-any` per query', 'Only on subcollections', 'Only in emulator'], ans: 1, exp: 'Use map boolean fields (`tagsMap.sql == true`) when checking multiple tags with AND.' },
          { q: 'Why use map fields `{ sql: true, dart: true }` instead of arrays for multi-tag AND queries?', opts: ['Smaller doc JSON', 'Each map key indexes independently so `tagsMap.sql == true && tagsMap.dart == true` works directly', 'Skips security rules', 'Free reads'], ans: 1, exp: 'Boolean map keys bypass the single `array-contains` clause restriction.' }
        ]
      },
      {
        id: 'fb-offline-cache-management',
        title: 'Firestore Offline Persistence & Multi-Tab IndexedDB Cache',
        chapterTitle: 'Offline-First Sync & Cache Sizing',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['persistentLocalCache', 'Multi-Tab Leader Lock', 'Pending Writes Metadata'],
        shortSummary: 'Configure `persistentLocalCache` and `persistentMultipleTabManager` so users read and write offline seamlessly.',
        whyImportant: 'Mobile and desktop learners lose Wi-Fi; without IndexedDB persistence, reloads crash or show blank screens.',
        realWorldUse: 'Tracking completed lessons offline on a train and syncing automatically when signal returns.',
        explanation: [
          'Modern Firebase v10+ replaces deprecated `enableIndexedDbPersistence()` with `initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) })`.',
          'Snapshots emit `metadata.hasPendingWrites` and `metadata.fromCache` so UI badges tell users whether changes have reached the server.'
        ],
        howItWorks: 'One browser tab holds the IndexedDB Web Locks leader lease and broadcasts synced changes to sibling tabs.',
        syntax: 'persistentLocalCache({ tabManager: persistentMultipleTabManager() })',
        keyRules: [
          'Initialize Firestore persistence BEFORE calling `getFirestore()` elsewhere.',
          'Default cache garbage collection triggers around 40 MB unless `cacheSizeBytes` is raised.',
          'Server timestamps (`serverTimestamp()`) stay `null` locally until confirmed if `estimate` option is not passed.'
        ],
        commonMistakes: [
          'Calling `getFirestore()` before `initializeFirestore()` and wondering why persistence settings fail.',
          'Showing "Saved to cloud" before checking `snapshot.metadata.hasPendingWrites === false`.'
        ],
        terminology: [
          { term: 'hasPendingWrites', definition: 'Snapshot boolean indicating local mutations queued for server upload.' },
          { term: 'Multi-Tab Manager', definition: 'Coordinator allowing multiple open tabs to share one IndexedDB cache safely.' }
        ],
        code: `const snapMeta = { fromCache: true, hasPendingWrites: true };
const badge = snapMeta.hasPendingWrites ? 'SYNC_QUEUED' : snapMeta.fromCache ? 'CACHED' : 'CLOUD_OK';
console.log(badge);`,
        expectedOutput: `SYNC_QUEUED`,
        lineByLine: [
          { line: 'const snapMeta = { fromCache: true, hasPendingWrites: true };', explanation: 'Simulates local optimistic write before network ack.' },
          { line: "const badge = snapMeta.hasPendingWrites ? 'SYNC_QUEUED' : ...", explanation: 'Displays accurate sync state to the learner.' },
          { line: 'console.log(badge);', explanation: 'Outputs `SYNC_QUEUED`.' }
        ],
        exercise: {
          title: 'Derive Sync Status Label',
          question: 'Given `hasPendingWrites = false` and `fromCache = true`, log `"LOCAL_CACHE"`.',
          requirements: ['Check `hasPendingWrites` first, then `fromCache`'],
          starterCode: `const meta = { hasPendingWrites: false, fromCache: true };`,
          hint: 'Ternary checking pending writes before cache status.',
          testCases: [{ input: '', expectedOutput: 'LOCAL_CACHE' }],
          solutionCode: `const meta = { hasPendingWrites: false, fromCache: true };\nconsole.log(meta.hasPendingWrites ? 'PENDING' : meta.fromCache ? 'LOCAL_CACHE' : 'SERVER');`,
          solutionExplanation: 'Distinguishes un-acked writes from already-persisted local cache reads.'
        },
        mcqs: [
          { q: 'Modern Firebase v10+ API to enable multi-tab IndexedDB persistence?', opts: ['`enableOfflineForever()`', '`persistentLocalCache({ tabManager: persistentMultipleTabManager() })`', '`localStorage.sync()`', '`cache: true`'], ans: 1, exp: 'Tree-shakeable `initializeFirestore` config replaces legacy globals.' },
          { q: 'Which snapshot metadata property reveals un-uploaded local edits?', opts: ['`metadata.dirty`', '`metadata.hasPendingWrites`', '`metadata.isOffline`', '`metadata.uncommitted`'], ans: 1, exp: 'Becomes `false` once Firestore backend acknowledges the write.' },
          { q: 'Rough default Firestore Web IndexedDB cache threshold before LRU garbage collection runs?', opts: ['1 MB', '40 MB', '5 GB', '0 MB'], ans: 1, exp: 'Configurable via `cacheSizeBytes: CACHE_SIZE_UNLIMITED` when appropriate.' },
          { q: 'What value does `serverTimestamp()` briefly have on an offline optimistic snapshot unless `estimate` is requested?', opts: ['`0`', '`null`', '`Infinity`', 'Epoch 1970'], ans: 1, exp: 'Pass `{ serverTimestamps: "estimate" }` to `doc.data()` to avoid null crashes in UI.' },
          { q: 'Do Firestore Security Rules still validate offline queued writes when reconnecting?', opts: ['No', 'Yes — unauthorized offline writes are rejected by the server upon reconnect', 'Only on deletes', 'Rules never apply to cache'], ans: 1, exp: 'Clients hold optimistic cache locally, then roll back automatically on server rejection.' }
        ]
      },
      {
        id: 'fb-rtdb-presence-rules',
        title: 'Realtime Database (RTDB) & True `onDisconnect` Presence',
        chapterTitle: 'Low-Latency Presence & Server Hooks',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['onDisconnect()', '.info/connected', 'RTDB vs Firestore Sync'],
        shortSummary: 'Build accurate online/offline user presence with Firebase Realtime Database `onDisconnect` server hooks.',
        whyImportant: 'Firestore has no native server disconnect trigger; closing a laptop kills the browser before an offline write can run.',
        realWorldUse: 'Live classroom attendance dots, multiplayer cursor status, and typing indicators.',
        explanation: [
          '**Realtime Database** keeps an open WebSocket; registering `onDisconnect(ref).set({ online: false })` guarantees the Firebase server runs that write even if the user yanks their battery.',
          'Listen to `.info/connected` so whenever connectivity restores, the client re-arms `onDisconnect` BEFORE marking `{ online: true }`.'
        ],
        howItWorks: 'Server associates the queued `onDisconnect` payload directly with the TCP/WebSocket session ID.',
        syntax: 'onDisconnect(statusRef).set({ state: "offline", lastChanged: serverTimestamp() })',
        keyRules: [
          'Always attach `onDisconnect()` BEFORE setting `{ state: "online" }` to avoid race conditions.',
          'Mirror critical presence updates to Firestore via Cloud Functions RTDB triggers if needed.',
          'RTDB bills by GB downloaded + storage rather than document reads/writes.'
        ],
        commonMistakes: [
          'Calling `window.addEventListener("beforeunload")` alone, which fails silently on mobile app kills.',
          'Deeply nesting user profiles and chat messages under one root RTDB node (downloading MBs per read).'
        ],
        terminology: [
          { term: '.info/connected', definition: 'Client-local RTDB virtual node emitting `true`/`false` socket status.' },
          { term: 'onDisconnect', definition: 'Server-held mutation executed automatically when the WebSocket drops.' }
        ],
        code: `const events = ['SOCKET_OPEN', 'ARM_ON_DISCONNECT', 'SET_ONLINE', 'SOCKET_DROP', 'SERVER_RUNS_OFFLINE'];
console.log(events.slice(1, 3).join(' -> '));`,
        expectedOutput: `ARM_ON_DISCONNECT -> SET_ONLINE`,
        lineByLine: [
          { line: 'const events = [...];', explanation: 'Tracks the exact required ordering for race-free presence.' },
          { line: "console.log(events.slice(1, 3).join(' -> '));", explanation: 'Confirms arming `onDisconnect` precedes setting online.' }
        ],
        exercise: {
          title: 'Track Active Room Headcount',
          question: 'Given connection records `[{u:"a",online:true},{u:"b",online:false},{u:"c",online:true}]`, log active online count.',
          requirements: ['Count only entries with `online === true`'],
          starterCode: `const presence = [{ u: 'a', online: true }, { u: 'b', online: false }, { u: 'c', online: true }];`,
          hint: 'Filter `.filter(p => p.online).length`.',
          testCases: [{ input: '', expectedOutput: '2' }],
          solutionCode: `const presence = [{ u: 'a', online: true }, { u: 'b', online: false }, { u: 'c', online: true }];\nconsole.log(presence.filter((p) => p.online).length);`,
          solutionExplanation: 'Two users are currently marked `online: true`.'
        },
        mcqs: [
          { q: 'Why do senior Firebase architects pair Firestore with **Realtime Database** for live online presence?', opts: ['Firestore rejects booleans', 'RTDB supports server-guaranteed **`onDisconnect()`** hooks when sockets drop unexpectedly', 'RTDB has SQL joins', 'Firestore lacks Web'], ans: 1, exp: 'Client unload handlers cannot fire on sudden power loss or airplane mode.' },
          { q: 'Exact required order inside a `.info/connected` callback?', opts: ['Set online first, then arm `onDisconnect`', 'Arm `onDisconnect` FIRST, then `.set({ online: true })`', 'Delete node first', 'Order never matters'], ans: 1, exp: 'Prevents leaving a user stuck online if the socket drops mid-handshake.' },
          { q: 'Primary billing metric for Firebase Realtime Database vs Firestore?', opts: ['RTDB charges per document read', 'RTDB charges primarily for **bandwidth downloaded + GB stored** (0 per-read fee)', 'RTDB is billed per query index', 'Identical billing'], ans: 1, exp: 'Tiny high-frequency presence ticks are far cheaper on RTDB.' },
          { q: 'Recommended RTDB data structure principle?', opts: ['Nest 8 levels deep', 'Keep structures **shallow and denormalized** because reading a parent node fetches ALL descendants', 'Store 50 MB blobs in keys', 'Avoid push IDs'], ans: 1, exp: 'Fetching `/rooms/r1` downloads every nested message unless split into `/roomMessages/r1`.' },
          { q: 'Security Rule keyword in RTDB rules corresponding to Firestore `resource.data`?', opts: ['`doc`', '`data` (existing) and `newData` (incoming)', '`row`', '`request.body`'], ans: 1, exp: 'RTDB `database.rules.json` evaluates `.read`, `.write`, and `.validate` using `data` and `newData`.' }
        ]
      },
      {
        id: 'fb-callable-vs-http-functions',
        title: 'Cloud Functions v2: Callable vs HTTP & Triggers',
        chapterTitle: 'Serverless Compute & Auth Context',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['onCall vs onRequest', 'onDocumentCreated', 'Concurrency & Cold Starts'],
        shortSummary: 'Choose between `onCall` callable RPCs, `onRequest` webhooks, and Firestore event triggers in Cloud Functions v2.',
        whyImportant: 'Client code can never keep Stripe secrets or run privileged role updates; Cloud Functions supply trusted Node.js compute.',
        realWorldUse: 'Issuing course completion certificates or fulfilling Stripe payment webhooks securely.',
        explanation: [
          '**`onCall`** automatically verifies Firebase Auth ID tokens + App Check headers and hydrates `request.auth` cleanly.',
          '**`onRequest`** exposes raw Express-style `(req, res)` endpoints needed for third-party webhooks (Stripe, GitHub) that sign their own HTTP headers.',
          'Cloud Functions **v2** runs on Cloud Run underneath, allowing up to `concurrency: 80` requests per warm container to cut cold starts.'
        ],
        howItWorks: 'Firebase CLI deploys TypeScript handlers to Google Cloud Run / Eventarc, routing Auth/Firestore events automatically.',
        syntax: 'export const claimReward = onCall({ concurrency: 40 }, async (req) => { if (!req.auth) throw new HttpsError("unauthenticated", "Login"); });',
        keyRules: [
          'Always verify `request.auth` (and `request.auth.token.admin` if privileged) at line 1 of `onCall`.',
          'Set `maxInstances` to protect downstream databases from traffic spikes.',
          'Write Firestore triggers **idempotently** because Eventarc guarantees at-least-once delivery.'
        ],
        commonMistakes: [
          'Writing `count += 1` inside `onDocumentCreated` without checking `event.id` dedupe (double counting on retries).',
          'Returning non-JSON instances like Firestore `Timestamp` directly from `onCall` without `.toMillis()`.'
        ],
        terminology: [
          { term: 'onCall', definition: 'Firebase-aware RPC handler with built-in Auth token + App Check verification.' },
          { term: 'Idempotency', definition: 'Designing triggers using `event.id` so retries produce identical final state.' }
        ],
        code: `function runTriggerOnce(seenEvents, eventId, state) {
  if (seenEvents.has(eventId)) return 'DUPLICATE_SKIPPED';
  seenEvents.add(eventId);
  state.certificates += 1;
  return 'ISSUED_' + state.certificates;
}
const seen = new Set();
const stats = { certificates: 0 };
console.log(runTriggerOnce(seen, 'evt-99', stats), runTriggerOnce(seen, 'evt-99', stats));`,
        expectedOutput: `ISSUED_1 DUPLICATE_SKIPPED`,
        lineByLine: [
          { line: 'if (seenEvents.has(eventId)) return ...', explanation: 'Deduplicates redelivered Eventarc triggers cleanly.' },
          { line: 'seenEvents.add(eventId); state.certificates += 1;', explanation: 'Applies side-effect strictly once.' }
        ],
        exercise: {
          title: 'Guard Callable Auth Context',
          question: 'Return `"401_UNAUTH"` when `auth` is `null` or `"OK:" + auth.uid` otherwise.',
          requirements: ['Handle null auth safely', 'Format string cleanly'],
          starterCode: `function handleCall(auth) {\n  // return status\n}\nconsole.log(handleCall(null), handleCall({ uid: 'u7' }));`,
          hint: 'Check `if (!auth) return "401_UNAUTH";`.',
          testCases: [{ input: '', expectedOutput: '401_UNAUTH OK:u7' }],
          solutionCode: `function handleCall(auth) {\n  if (!auth) return '401_UNAUTH';\n  return 'OK:' + auth.uid;\n}\nconsole.log(handleCall(null), handleCall({ uid: 'u7' }));`,
          solutionExplanation: 'Enforces authentication before executing business logic.'
        },
        mcqs: [
          { q: 'Key built-in advantage of `onCall` over raw `onRequest` when called from web/mobile Firebase SDKs?', opts: ['Runs SQL', 'Automatically validates & injects `request.auth` and App Check tokens', 'Skips CORS forever', 'Runs inside browser'], ans: 1, exp: 'Saves manual JWT verification boilerplate.' },
          { q: 'Why must a Stripe webhook handler use `onRequest` instead of `onCall`?', opts: ['`onRequest` is cheaper', 'Stripe sends standard HTTP POST requests signed with `Stripe-Signature`, not Firebase `onCall` JSON envelopes', 'Stripe bans Node', '`onCall` has no POST'], ans: 1, exp: 'External webhooks require standard HTTP endpoints + raw body verification.' },
          { q: 'Why guard Firestore `onDocumentCreated` triggers with a processed `event.id` check?', opts: ['Syntax rule', 'Triggers use **at-least-once delivery** and may retry identically on transient failures', 'To reduce RAM', 'Required by CORS'], ans: 1, exp: 'Idempotency prevents duplicate emails or double XP awards.' },
          { q: 'Major latency/cost improvement introduced by Cloud Functions **v2** on Cloud Run?', opts: ['Zero billing', 'Supports **concurrent requests (`concurrency > 1`)** per container instance, cutting cold starts', 'Rewrites JS to Rust', 'Disables IAM'], ans: 1, exp: 'v1 handled only 1 request per container instance.' },
          { q: 'Proper error class to throw inside `onCall` so clients receive structured status codes?', opts: ['`TypeError`', '`HttpsError` (e.g. `"permission-denied"`)', '`SyntaxError`', '`process.exit(1)`'], ans: 1, exp: '`HttpsError` maps cleanly onto client SDK error codes and HTTP statuses.' }
        ]
      },
      {
        id: 'fb-app-check-play-integrity',
        title: 'Firebase App Check (reCAPTCHA Enterprise & Play Integrity)',
        chapterTitle: 'Abuse Protection & Attestation',
        difficulty: 'Intermediate',
        estimatedMinutes: 13,
        subtopics: ['App Attest', 'Play Integrity', 'Enforcement Mode'],
        shortSummary: 'Protect Firestore, Storage, and Cloud Functions from unauthorized scripts with Firebase App Check tokens.',
        whyImportant: 'Firebase `apiKey` in frontend JS is intentionally public; App Check ensures traffic comes from YOUR genuine app binary or web origin.',
        realWorldUse: 'Stopping automated scrapers from draining Firestore read quotas or abusing callable APIs.',
        explanation: [
          'App Check issues short-lived signed JWTs (`X-Firebase-AppCheck`) after platform attestation succeeds (reCAPTCHA Enterprise/v3 on Web, App Attest on iOS, Play Integrity on Android).',
          'Always monitor Cloud metrics in **Unverified** observation mode BEFORE clicking **Enforce** so older mobile versions are not locked out.'
        ],
        howItWorks: 'The client SDK refreshes the App Check token seamlessly in background and attaches it alongside the Auth token.',
        syntax: 'initializeAppCheck(app, { provider: new ReCaptchaEnterpriseProvider(SITE_KEY), isTokenAutoRefreshEnabled: true });',
        keyRules: [
          'App Check protects backends against unauthorized scripts — it does NOT replace User Auth or Security Rules.',
          'Register a Debug Token in Firebase Console for localhost / CI automated testing.',
          'Enable `consumeAppCheckToken: true` on sensitive Cloud Functions to reject replayed tokens.'
        ],
        commonMistakes: [
          'Confusing App Check (app attestation) with Authentication (who the user is).',
          'Enforcing App Check on production mobile apps before forcing an update to binaries shipping Play Integrity.'
        ],
        terminology: [
          { term: 'Attestation Provider', definition: 'Platform verifier proving requests come from a genuine binary/domain.' },
          { term: 'Replay Protection', definition: 'One-time `consumeAppCheckToken` enforcement on critical callable endpoints.' }
        ],
        code: `function evaluateAccess(appCheckValid, uid) {
  if (!appCheckValid) return '403_UNATTESTED_APP';
  if (!uid) return '401_ANON_BLOCKED';
  return '200_ALLOWED';
}
console.log(evaluateAccess(false, 'u1'), evaluateAccess(true, 'u1'));`,
        expectedOutput: `403_UNATTESTED_APP 200_ALLOWED`,
        lineByLine: [
          { line: "if (!appCheckValid) return '403_UNATTESTED_APP';", explanation: 'Rejects curl scripts lacking a valid App Check JWT.' },
          { line: "if (!uid) return '401_ANON_BLOCKED';", explanation: 'Still enforces user authentication rules separately.' }
        ],
        exercise: {
          title: 'Check Debug vs Production Token Provider',
          question: 'Log `"DEBUG_TOKEN"` if `env === "local"` else `"RECAPTCHA_ENTERPRISE"`.',
          requirements: ['Use exact strings requested'],
          starterCode: `const env = 'local';`,
          hint: 'Ternary comparing `env === "local"`.',
          testCases: [{ input: '', expectedOutput: 'DEBUG_TOKEN' }],
          solutionCode: `const env = 'local';\nconsole.log(env === 'local' ? 'DEBUG_TOKEN' : 'RECAPTCHA_ENTERPRISE');`,
          solutionExplanation: 'Local development uses registered App Check debug tokens rather than live attestation.'
        },
        mcqs: [
          { q: 'Exact problem Firebase App Check solves when your Web `apiKey` sits openly in frontend JS?', opts: ['Hides JSON keys', 'Attests that requests come genuinely from **your registered app/domain**, blocking rogue scripts', 'Encrypts HTML', 'Replaces passwords'], ans: 1, exp: 'Public Firebase `apiKey` values identify the project; App Check verifies caller provenance.' },
          { q: 'Does enabling App Check make Firestore Security Rules unnecessary?', opts: ['Yes', 'No — a signed-in user on your real app still needs strict Rules so they cannot edit another user’s doc!', 'Only for admins', 'Only on Android'], ans: 1, exp: 'App Check authenticates the *app*; Security Rules authorize the *user*.' },
          { q: 'Recommended rollout step BEFORE flipping App Check to **Enforce** on mobile?', opts: ['Delete old builds', 'Monitor **unverified traffic metrics** in console while releasing App Check client builds first', 'Disable HTTPS', 'Turn off Auth'], ans: 1, exp: 'Prevents breaking active users on older app versions.' },
          { q: 'Current Google Android App Check provider replacing legacy SafetyNet?', opts: ['APKHash', '**Play Integrity API**', 'OAuth2', 'LocalCookie'], ans: 1, exp: 'SafetyNet attestation was deprecated in favor of Play Integrity.' },
          { q: 'How should developers test App Check locally on `localhost` without failing bot scores?', opts: ['Disable App Check in production', 'Enable `FIREBASE_APPCHECK_DEBUG_TOKEN` and register the UUID in Firebase Console', 'Commit private key to browser', 'Fake User-Agent'], ans: 1, exp: 'Console-registered debug tokens satisfy App Check on local dev hosts.' }
        ]
      },
      {
        id: 'fb-extensions-resize-stripe',
        title: 'Firebase Extensions & Storage Security Rules',
        chapterTitle: 'Cloud Storage & Official Extensions',
        difficulty: 'Intermediate',
        estimatedMinutes: 14,
        subtopics: ['Firebase Storage Rules', 'contentType & size Guards', 'Extensions Lifecycle'],
        shortSummary: 'Lock down file uploads with Firebase Storage Rules (`size`, `contentType`) and automate image thumbnails via Extensions.',
        whyImportant: 'Unchecked Storage buckets invite 5 GB malware uploads and surprise egress bills.',
        realWorldUse: 'Validating user avatar uploads (`< 2 MB`, `image/*`) and auto-generating WebP thumbnails.',
        explanation: [
          'Firebase Storage uses the same CEL rules grammar (`service firebase.storage`) checking `request.resource.size < 2 * 1024 * 1024` and `request.resource.contentType.matches("image/.*")`.',
          'Official **Firebase Extensions** (`storage-resize-images`, `firestore-stripe-payments`) deploy pre-audited Cloud Functions configured via parameters.'
        ],
        howItWorks: 'Upload preflight checks metadata constraints against `request.resource` before finalizing the GCS object.',
        syntax: 'allow write: if request.auth.uid == userId && request.resource.size < 2 * 1024 * 1024 && request.resource.contentType.matches("image/.*");',
        keyRules: [
          'Always enforce BOTH `request.resource.size` AND `contentType` on user upload paths.',
          'Scope uploads strictly to `/users/{userId}/...` matching `request.auth.uid == userId`.',
          'Use signed download URLs carefully — anyone holding a `downloadURL` bypasses future read rules until revoked.'
        ],
        commonMistakes: [
          'Allowing `allow write: if request.auth != null;` so any signed-in user can overwrite another user’s avatar or upload 10 GB ZIPs.',
          'Leaving Extension billing/service accounts without monitoring.'
        ],
        terminology: [
          { term: 'request.resource', definition: 'Incoming uploaded file metadata (`size`, `contentType`) checked before Storage commit.' },
          { term: 'Firebase Extension', definition: 'Versioned pre-built serverless bundle installed via CLI or Console.' }
        ],
        code: `function validateUpload(uid, ownerId, sizeBytes, mime) {
  if (uid !== ownerId) return 'DENY_OWNER';
  if (sizeBytes >= 2 * 1024 * 1024) return 'DENY_TOO_LARGE';
  if (!mime.startsWith('image/')) return 'DENY_MIME';
  return 'ALLOW_UPLOAD';
}
console.log(validateUpload('u5', 'u5', 450000, 'image/webp'));`,
        expectedOutput: `ALLOW_UPLOAD`,
        lineByLine: [
          { line: "if (uid !== ownerId) return 'DENY_OWNER';", explanation: 'Matches `request.auth.uid == userId` path ownership.' },
          { line: "if (!mime.startsWith('image/')) return 'DENY_MIME';", explanation: 'Blocks non-image payloads cleanly.' }
        ],
        exercise: {
          title: 'Reject Oversized Storage Upload',
          question: 'Validate `{ size: 3000000, mime: "image/png" }` against `2 MB` (`2097152`) and log `"TOO_LARGE"` or `"OK"`.',
          requirements: ['Compare strictly `< 2097152`'],
          starterCode: `const upload = { size: 3000000, mime: 'image/png' };`,
          hint: 'Check `upload.size >= 2097152`.',
          testCases: [{ input: '', expectedOutput: 'TOO_LARGE' }],
          solutionCode: `const upload = { size: 3000000, mime: 'image/png' };\nconsole.log(upload.size < 2097152 ? 'OK' : 'TOO_LARGE');`,
          solutionExplanation: '3 MB exceeds the 2 MiB rule threshold.'
        },
        mcqs: [
          { q: 'Two mandatory properties to check inside a Firebase Storage user upload rule?', opts: ['`width` and `height`', '`request.resource.size` and `request.resource.contentType`', '`file.ext` and `browser`', '`window.location`'], ans: 1, exp: 'Prevents huge uploads and arbitrary HTML/JS execution uploads.' },
          { q: 'Security risk of exposing Firestore-stored Firebase Storage `getDownloadURL()` links for private medical files?', opts: ['Expires every second', 'Download URLs contain a long-lived capability token that bypasses Storage read rules until manually revoked', 'Breaks PDFs', 'Only works in Chrome'], ans: 1, exp: 'Use Firebase SDK `getBlob()`/`getBytes()` or short-lived GCS signed URLs for confidential files.' },
          { q: 'Official way to generate resized WebP thumbnails automatically on Storage upload without writing custom Sharp boilerplate?', opts: ['Client canvas loop', 'Install **Resize Images** (`storage-resize-images`) Firebase Extension', 'Store pixels in Firestore', 'Manual cron'], ans: 1, exp: 'Runs automatically on `onObjectFinalized`.' },
          { q: 'In Storage rules, does `allow write` cover BOTH uploads (`create`/`update`) AND deletions (`delete`)?', opts: ['No, only uploads', 'Yes — `write` expands to `create, update, delete` (`request.resource == null` on delete!)', 'Only delete', 'Only metadata'], ans: 1, exp: 'Notice deleting a file makes `request.resource` `null`, so split `allow create, update` from `allow delete` when checking `request.resource`!' },
          { q: 'Why does `request.resource.size < 2000000` fail with `false` on `allow delete` if you wrote `allow write` instead of splitting rules?', opts: ['Size is negative', 'On `delete`, `request.resource` is `null` cleanly rejecting property access', 'Syntax error', 'GCS locks bucket'], ans: 1, exp: 'Best practice: write explicit `allow create, update` for size/MIME rules and separate `allow delete`.' }
        ]
      },
      {
        id: 'fb-remote-config-ab',
        title: 'Firebase Remote Config & Real-Time Feature Flags',
        chapterTitle: 'Dynamic Feature Rollouts & Fetching',
        difficulty: 'Intermediate',
        estimatedMinutes: 13,
        subtopics: ['fetchAndActivate', 'minimumFetchIntervalMillis', 'Server Template / Real-Time'],
        shortSummary: 'Roll out feature flags, kill switches, and pricing banners dynamically without redeploying builds.',
        whyImportant: 'Mobile store reviews take days; Remote Config ships emergency bug toggles or A/B variants in minutes.',
        realWorldUse: 'Enabling a maintenance banner or ramping a new coding workspace UI from 5% to 100% of users.',
        explanation: [
          'Always define local in-app **`defaultConfig`** values so first offline launch never returns `undefined`.',
          'Default `minimumFetchIntervalMillis` in Web/Mobile SDKs is **12 hours** (`43200000 ms`) in production to protect quota; lower it ONLY in dev.'
        ],
        howItWorks: 'Client merges `defaultConfig` -> cached fetched template -> server conditional response (`ETag` `304` when unchanged).',
        syntax: 'remoteConfig.defaultConfig = { showBanner: false }; await fetchAndActivate(remoteConfig);',
        keyRules: [
          'Never store secret API tokens in Remote Config — templates are readable by clients.',
          'Pair **Real-time Remote Config** listeners (`onConfigUpdate`) to apply urgent kill-switches cleanly.',
          'Use `activate()` carefully mid-session so layout switches do not break active user screens unless intended.'
        ],
        commonMistakes: [
          'Setting `minimumFetchIntervalMillis = 0` in production and hitting Firebase throttling errors.',
          'Putting database passwords inside Remote Config parameters.'
        ],
        terminology: [
          { term: 'defaultConfig', definition: 'Bundled fallback values active before the first Remote Config network fetch.' },
          { term: 'fetchAndActivate', definition: 'Downloads changed parameters and immediately promotes them to live reads.' }
        ],
        code: `const defaults = { darkEditor: false, maxHints: 3 };
const fetched = { darkEditor: true };
const active = { ...defaults, ...fetched };
console.log(active.darkEditor, active.maxHints);`,
        expectedOutput: `true 3`,
        lineByLine: [
          { line: 'const active = { ...defaults, ...fetched };', explanation: 'Remote overrides merge cleanly over bundled defaults.' },
          { line: 'console.log(active.darkEditor, active.maxHints);', explanation: 'Unset keys fall back safely to `defaultConfig`.' }
        ],
        exercise: {
          title: 'Respect Remote Config Cache TTL',
          question: 'Given `elapsedMs = 600000` and `minIntervalMs = 43200000`, log `"USE_CACHE"` or `"FETCH_REMOTE"`.',
          requirements: ['Use strict `<` comparison against `minIntervalMs`'],
          starterCode: `const elapsedMs = 600000, minIntervalMs = 43200000;`,
          hint: 'If `elapsedMs < minIntervalMs`, log `"USE_CACHE"`.',
          testCases: [{ input: '', expectedOutput: 'USE_CACHE' }],
          solutionCode: `const elapsedMs = 600000, minIntervalMs = 43200000;\nconsole.log(elapsedMs < minIntervalMs ? 'USE_CACHE' : 'FETCH_REMOTE');`,
          solutionExplanation: 'Respecting the 12-hour interval avoids redundant fetches and rate limits.'
        },
        mcqs: [
          { q: 'Default `minimumFetchIntervalMillis` in Firebase Remote Config SDKs (~hours)?', opts: ['5 seconds', '12 hours (`43,200,000 ms`)', '30 days', '0 ms'], ans: 1, exp: 'Prevents accidental client polling storms in production.' },
          { q: 'Why MUST you NOT store third-party secret keys inside Firebase Remote Config?', opts: ['Size limit', 'All Remote Config values are downloaded to untrusted end-user clients', 'Syntax error', 'No strings'], ans: 1, exp: 'Only public UI flags, copy, and tuning numbers belong in Remote Config.' },
          { q: 'Role of `remoteConfig.defaultConfig`?', opts: ['Speeds up build', 'Guarantees safe fallback values before first fetch succeeds or while offline', 'Deletes Firestore cache', 'Bypasses Auth'], ans: 1, exp: 'Prevents undefined crashes on cold offline launches.' },
          { q: 'Advantage of **Real-time Remote Config** (`onConfigUpdate`) over `fetchAndActivate` on cold boot only?', opts: ['Skips ETag', 'Server pushes an invalidation signal to active clients so urgent flags update within seconds', 'Replaces Cloud Storage', 'Free SQL'], ans: 1, exp: 'Eliminates waiting 12 hours for emergency kill switches.' },
          { q: 'Why do mobile teams sometimes call `fetch()` at startup and `activate()` on next launch?', opts: ['No reason', 'Avoids abruptly flipping UI screens/pricing while the user is mid-checkout', 'Saves bytes', 'Required by iOS'], ans: 1, exp: 'Smoothly transitions UX at clean screen boundaries.' }
        ]
      },
      {
        id: 'fb-fcm-push-topics',
        title: 'Firebase Cloud Messaging (FCM): Tokens, Topics & HTTP v1',
        chapterTitle: 'Push Notifications Architecture',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['Registration Tokens', 'Topic Fan-Out', 'HTTP v1 API & Token Pruning'],
        shortSummary: 'Design resilient push delivery with FCM registration tokens, topic subscriptions, and stale-token cleanup.',
        whyImportant: 'Device FCM tokens rotate periodically; leaving dead tokens slows fan-outs and breaks notification reliability.',
        realWorldUse: 'Sending streak reminders to a user’s devices or broadcasting contest alerts to topic `"dsa-weekly"`.',
        explanation: [
          'Each browser/device instance holds an **FCM registration token** stored per device inside `/users/{uid}/fcmTokens/{token}`.',
          'Legacy FCM HTTP endpoints are retired — servers must use **FCM HTTP v1 API** via Firebase Admin SDK `messaging().sendEachForMulticast()` and remove tokens returning `messaging/registration-token-not-registered`.'
        ],
        howItWorks: 'Admin SDK exchanges a Service Account OAuth token, posts JSON payloads to `fcm.googleapis.com/v1`, and inspects per-token error responses.',
        syntax: 'await admin.messaging().sendEachForMulticast({ tokens, notification: { title, body } });',
        keyRules: [
          'Always send **notification + data** carefully (background vs foreground handlers differ across iOS/Android/Web).',
          'Delete stale tokens from Firestore automatically when FCM reports `registration-token-not-registered`.',
          'Request browser `Notification.requestPermission()` ONLY after a clear user button click, never on initial page load.'
        ],
        commonMistakes: [
          'Storing only one `fcmToken` field per user — logging in on tablet overwrites phone push delivery.',
          'Using deprecated legacy `Server Key` APIs instead of Service Account Admin SDK HTTP v1.'
        ],
        terminology: [
          { term: 'Registration Token', definition: 'Unique app-instance address issued by FCM to route pushes.' },
          { term: 'Token Pruning', definition: 'Cleaning up uninstalled/expired device tokens upon `not-registered` API errors.' }
        ],
        code: `const responses = [
  { token: 't1', ok: true },
  { token: 't2', ok: false, code: 'messaging/registration-token-not-registered' },
  { token: 't3', ok: true }
];
const toPrune = responses.filter((r) => !r.ok && r.code === 'messaging/registration-token-not-registered').map((r) => r.token);
console.log(toPrune.join(','));`,
        expectedOutput: `t2`,
        lineByLine: [
          { line: "responses.filter((r) => !r.ok && r.code === '...')", explanation: 'Isolates tokens tied to uninstalled apps or rotated browser storage.' },
          { line: "console.log(toPrune.join(','));", explanation: 'Lists dead tokens scheduled for Firestore deletion.' }
        ],
        exercise: {
          title: 'Compute Multicast Delivery Rate',
          question: 'Given `[true, true, false, true]`, log `"3/4"`.',
          requirements: ['Format `successCount/totalCount`'],
          starterCode: `const acks = [true, true, false, true];`,
          hint: 'Filter truthy values divided by `acks.length`.',
          testCases: [{ input: '', expectedOutput: '3/4' }],
          solutionCode: `const acks = [true, true, false, true];\nconsole.log(acks.filter(Boolean).length + '/' + acks.length);`,
          solutionExplanation: 'Summarizes delivery success ratio across user devices.'
        },
        mcqs: [
          { q: 'Why store FCM tokens in a `/users/{uid}/fcmTokens` subcollection/map instead of one string field on `/users/{uid}`?', opts: ['Strings fail JSON', 'Users often own multiple active devices (phone + laptop + tablet)', 'Faster encryption', 'Required by SQL'], ans: 1, exp: 'Single-string fields constantly overwrite other logged-in devices.' },
          { q: 'Proper backend action when `sendEachForMulticast` returns `messaging/registration-token-not-registered` for token `t2`?', opts: ['Retry 1,000 times', 'Delete `t2` cleanly from Firestore', 'Ban the user', 'Reboot Firestore'], ans: 1, exp: 'Indicates the app was uninstalled or site storage cleared.' },
          { q: 'Why request browser Web Push permission ONLY after a user clicks an explicit "Enable Alerts" button?', opts: ['Browser blocks synchronous JS', 'Browsers auto-mute/block noisy cold-load permission prompts cleanly', 'Saves bandwidth', 'Required by HTTP v1'], ans: 1, exp: 'Contextual opt-in triples real acceptance rates.' },
          { q: 'Modern authorized FCM server API replacing the retired legacy Server Key protocol?', opts: ['SMTP', '**FCM HTTP v1 API** (Service Account OAuth / Admin SDK)', 'GraphQL', 'WebRTC'], ans: 1, exp: 'Legacy HTTP/XMPP Server Key APIs were deprecated and shut down.' },
          { q: 'Best FCM feature to broadcast an announcement to 200,000 subscribers of `"python-track"` without maintaining 200k token loops?', opts: ['1-by-1 REST loop', '**FCM Topics** (`messaging().send({ topic: "python-track", ... })`)', 'LocalStorage', 'CSS custom property'], ans: 1, exp: 'Topics fan out millions of pushes server-side from one API call.' }
        ]
      },
      {
        id: 'fb-data-connect-sql',
        title: 'Firebase Data Connect & Relational Postgres Workflows',
        chapterTitle: 'Firestore vs Firebase Data Connect',
        difficulty: 'Advanced',
        estimatedMinutes: 15,
        subtopics: ['GraphQL Schema -> SQL', 'Strict Auth Directives', 'When Postgres Beats NoSQL'],
        shortSummary: 'Understand how Firebase Data Connect bridges GraphQL schemas directly onto Cloud SQL PostgreSQL with generated typed SDKs.',
        whyImportant: 'Complex financial ledgers, relational joins, and strict foreign keys can strain pure NoSQL modeling.',
        realWorldUse: 'Running relational invoicing + enrollment tables on Postgres inside the same Firebase project alongside Firebase Auth.',
        explanation: [
          '**Firebase Data Connect** compiles annotated GraphQL schemas (`@table`, `@col`, `@auth(expr: "auth.uid != null")`) into **Cloud SQL for PostgreSQL** tables, SQL queries, and strongly-typed client SDKs.',
          'Because queries are declared and pre-compiled server-side as named operations, arbitrary ad-hoc SQL injection from browsers is eliminated.'
        ],
        howItWorks: 'Schema migrations generate Postgres DDL; client calls invoke named compiled SQL operations verified against Firebase Auth JWTs.',
        syntax: 'type Course @table { id: UUID!, title: String! }\nquery ListCourses @auth(level: PUBLIC) { courses { id title } }',
        keyRules: [
          'Pick **Firestore** for live reactive offline sync (`onSnapshot`); pick **Data Connect (Postgres)** for strict foreign-key joins & transactions.',
          'Named queries/mutations require explicit `@auth(level: ...)` annotations before deploying.',
          'Never expose raw unbounded SQL endpoints directly to clients.'
        ],
        commonMistakes: [
          'Forgetting `@auth` policies on a sensitive mutation (`createOrder`) leaving it unreachable or mis-scoped.',
          'Using NoSQL arrays for many-to-many joins when Postgres foreign keys fit far cleaner.'
        ],
        terminology: [
          { term: 'Pre-Compiled Operation', definition: 'Named server-side query/mutation callable via generated SDK with zero arbitrary client SQL.' },
          { term: '@table Directive', definition: 'Data Connect schema annotation generating an underlying Cloud SQL PostgreSQL table.' }
        ],
        code: `function pickDatabase(needs) {
  if (needs.strictJoins || needs.acidLedger) return 'FIREBASE_DATA_CONNECT_POSTGRES';
  if (needs.offlineReactive) return 'CLOUD_FIRESTORE';
  return 'REALTIME_DATABASE';
}
console.log(pickDatabase({ strictJoins: true, offlineReactive: false }));`,
        expectedOutput: `FIREBASE_DATA_CONNECT_POSTGRES`,
        lineByLine: [
          { line: 'if (needs.strictJoins || needs.acidLedger)', explanation: 'Routes complex relational models to Postgres via Data Connect.' },
          { line: 'if (needs.offlineReactive)', explanation: 'Routes offline-first live reactive clients to Firestore.' }
        ],
        exercise: {
          title: 'Route Workload to Right Firebase Store',
          question: 'Pick `"RTDB"` when `lowLatencyPresence` is true and `"FIRESTORE"` otherwise.',
          requirements: ['Log exact uppercase string'],
          starterCode: `const needs = { lowLatencyPresence: true };`,
          hint: 'Simple conditional string return.',
          testCases: [{ input: '', expectedOutput: 'RTDB' }],
          solutionCode: `const needs = { lowLatencyPresence: true };\nconsole.log(needs.lowLatencyPresence ? 'RTDB' : 'FIRESTORE');`,
          solutionExplanation: 'Matches Firebase datastore strengths to product requirements.'
        },
        mcqs: [
          { q: 'Underlying database engine powering **Firebase Data Connect**?', opts: ['MongoDB', '**Cloud SQL for PostgreSQL**', 'IndexedDB', 'CSV files'], ans: 1, exp: 'Gives Firebase projects full relational Postgres ACID & SQL joins.' },
          { q: 'How does Data Connect keep browser clients from running arbitrary raw SQL statements?', opts: ['Obfuscated SQL', 'Clients invoke **named pre-compiled GraphQL queries/mutations** with typed SDKs', 'Firewall blocks TCP', 'Plaintext tokens'], ans: 1, exp: 'Only developer-deployed operations exist on the backend.' },
          { q: 'Strongest reason to still pick **Cloud Firestore** over Data Connect for a mobile notes app?', opts: ['SQL has no strings', '**Built-in automatic multi-platform offline cache + `onSnapshot` live deltas**', 'No schema allowed', 'Cheaper backups'], ans: 1, exp: 'Firestore excels at offline-first mobile reactive UI.' },
          { q: 'Authentication decorator securing a Data Connect operation to signed-in callers only?', opts: ['`@public`', '`@auth(level: USER)`', '`@allow(all)`', '`@jwt(false)`'], ans: 1, exp: 'Validates Firebase Auth ID tokens automatically before executing Postgres queries.' },
          { q: 'Can one Firebase project simultaneously use Firebase Auth, Firestore, AND Data Connect?', opts: ['No, mutually exclusive', 'Yes — Firebase Auth UIDs (`auth.uid`) integrate natively across all three', 'Requires 3 domains', 'Only in paid Enterprise'], ans: 1, exp: 'Shared Auth context lets hybrid stacks pair Postgres + Firestore cleanly.' }
        ]
      },
      {
        id: 'fb-hosting-rewrites-headers',
        title: 'Firebase Hosting: SPA Rewrites, Preview Channels & Headers',
        chapterTitle: 'Production Web Hosting & CDN Caching',
        difficulty: 'Intermediate',
        estimatedMinutes: 14,
        subtopics: ['firebase.json rewrites', 'Cache-Control Headers', 'PR Preview Channels'],
        shortSummary: 'Configure `firebase.json` SPA rewrites, immutable asset caching, and ephemeral PR preview channels cleanly.',
        whyImportant: 'Refreshing `/tracks/sql` on a static CDN causes a 404 unless `rewrites` routes fallback paths to `/index.html` cleanly.',
        realWorldUse: 'Serving a React/Vite platform on Firebase Hosting with hashed long-cached JS chunks and instant rollbacks.',
        explanation: [
          '`"rewrites": [{ "source": "**", "destination": "/index.html" }]` fixes browser refreshes on client-side SPA routes.',
          'Keep `Cache-Control: no-cache` on `index.html` and `max-age=31536000, immutable` on `/assets/**` so deployments go live immediately without stale HTML pointers.'
        ],
        howItWorks: 'Firebase CDN edge PoPs evaluate `headers` and `rewrites` rules in milliseconds globally with zero origin server hits.',
        syntax: '{ "hosting": { "public": "dist", "rewrites": [{ "source": "**", "destination": "/index.html" }] } }',
        keyRules: [
          'NEVER set long `max-age` on `index.html` — users would get stuck pointing to deleted old JS chunk hashes.',
          'Use `firebase hosting:channel:deploy pr-42` for isolated shareable staging URLs.',
          'Use `cleanUrls: true` for multi-page static sites to strip `.html` suffixes.'
        ],
        commonMistakes: [
          'Caching `index.html` for 1 year and breaking users on every deployment.',
          'Placing Cloud Function rewrites AFTER catch-all `** -> /index.html` so API routes return HTML instead of JSON.'
        ],
        terminology: [
          { term: 'Preview Channel', definition: 'Temporary auto-expiring Firebase Hosting HTTPS URL for staging/PR reviews.' },
          { term: 'Immutable Asset', definition: 'Content-hashed bundle (`/assets/index-a1b2.js`) safely cached for 1 full year.' }
        ],
        code: `function cachePolicy(path) {
  if (path.endsWith('index.html')) return 'no-cache';
  if (path.startsWith('/assets/')) return 'public,max-age=31536000,immutable';
  return 'public,max-age=300';
}
console.log(cachePolicy('/index.html'), '|', cachePolicy('/assets/app-8f2a.js'));`,
        expectedOutput: `no-cache | public,max-age=31536000,immutable`,
        lineByLine: [
          { line: "if (path.endsWith('index.html')) return 'no-cache';", explanation: 'Ensures HTML shell always fetches fresh chunk manifest.' },
          { line: "if (path.startsWith('/assets/'))", explanation: 'Enables 1-year browser/CDN caching on content-hashed static files.' }
        ],
        exercise: {
          title: 'Order Hosting Rewrites Correctly',
          question: 'Evaluate URL `"/api/health"` against ordered rules (`[/api/** -> func, ** -> /index.html]`) and print destination.',
          requirements: ['Match first rule matching prefix'],
          starterCode: `const rules = [{ prefix: '/api/', dest: 'apiFunc' }, { prefix: '/', dest: '/index.html' }];\nconst url = '/api/health';`,
          hint: 'Find first rule where `url.startsWith(r.prefix)`.',
          testCases: [{ input: '', expectedOutput: 'apiFunc' }],
          solutionCode: `const rules = [{ prefix: '/api/', dest: 'apiFunc' }, { prefix: '/', dest: '/index.html' }];\nconst url = '/api/health';\nconsole.log(rules.find((r) => url.startsWith(r.prefix)).dest);`,
          solutionExplanation: 'Specific API rules MUST precede catch-all SPA fallback rewrites.'
        },
        mcqs: [
          { q: 'Exact `Cache-Control` bug when `index.html` is cached for `max-age=31536000`?', opts: ['CSS turns blue', 'Returning users load stale HTML referencing deleted JS chunk hashes after new deploys', 'HTTPS breaks', 'Cookies clear'], ans: 1, exp: '`index.html` must stay `no-cache` (revalidated) while hashed `/assets/*` stay immutable.' },
          { q: 'Consequence of putting `{ "source": "**", "destination": "/index.html" }` BEFORE `{ "source": "/api/**", "function": "api" }`?', opts: ['API speeds up', '`/api/*` requests match `**` first and return SPA HTML instead of reaching your Cloud Function!', 'CORS fixes', 'Functions auto-reorder'], ans: 1, exp: 'Firebase Hosting evaluates rewrites strictly top-to-bottom.' },
          { q: 'CLI command to spin up an expiring temporary staging URL before merging a PR?', opts: ['`firebase deploy --yolo`', '`firebase hosting:channel:deploy pr-preview`', '`firebase backup`', '`npm start`'], ans: 1, exp: 'Creates an isolated preview channel cleanly.' },
          { q: 'Which directive stops clickjacking iframes via `firebase.json` headers?', opts: ['`Allow-Iframe: true`', '`X-Frame-Options: DENY` (or CSP `frame-ancestors`)', '`Cache-Control: immutable`', '`ETag: 0`'], ans: 1, exp: 'Standard clickjacking defense configured per glob pattern.' },
          { q: 'What happens to live static hosting if you hit a bad release on Firebase Hosting?', opts: ['Rebuild 20 mins', 'Click instant 1-click **Rollback** in Console (versions stored atomically)', 'Delete bucket', 'Edit files over SSH'], ans: 1, exp: 'Immutable release snapshots allow instant atomic rollback.' }
        ]
      },
      {
        id: 'fb-analytics-crashlytics-privacy',
        title: 'Firebase Analytics, Crashlytics & User Privacy Controls',
        chapterTitle: 'Telemetry, Funnels & Consent Mode',
        difficulty: 'Intermediate',
        estimatedMinutes: 13,
        subtopics: ['logEvent Funnels', 'No-PII Rule', 'setAnalyticsCollectionEnabled'],
        shortSummary: 'Instrument learning funnels cleanly with GA4 Firebase Analytics while strictly respecting GDPR consent and PII rules.',
        whyImportant: 'Shipping personal emails or passwords inside Analytics events violates Google TOS and triggers compliance bans.',
        realWorldUse: 'Tracking lesson completion drop-offs anonymously and honoring user consent toggles.',
        explanation: [
          'Call `logEvent(analytics, "lesson_completed", { track_id: "sql" })` with high-level taxonomy parameters (<= 40 chars name, <= 25 params/event).',
          'NEVER attach raw email addresses, phone numbers, or full names inside Analytics custom parameters (`PII` violation) — use anonymous hashes or Firebase UIDs only where permitted.'
        ],
        howItWorks: 'Web/Mobile SDKs batch telemetry queues and upload periodically, honoring `setAnalyticsCollectionEnabled(false)` immediately upon opt-out.',
        syntax: 'logEvent(analytics, "track_started", { track_id: "firebase" });',
        keyRules: [
          'Scrub emails, tokens, and street addresses from ALL Analytics events and Crashlytics breadcrumbs.',
          'Hold telemetry collection until user consent is granted in strict privacy regions.',
          'Use `DebugView` inside Firebase Console to watch live test events before shipping.'
        ],
        commonMistakes: [
          'Logging `userEmail` or `request.body` inside `logEvent` or uncaught exception messages.',
          'Inventing 500 dynamic event names (`"click_btn_" + timestamp`) — GA4 strictly caps unique event types.'
        ],
        terminology: [
          { term: 'PII Scrubbing', definition: 'Removing personally identifiable strings (emails, phones) prior to analytics transmission.' },
          { term: 'DebugView', definition: 'Real-time Firebase telemetry stream inspecting per-device test events.' }
        ],
        code: `function sanitizeParams(params) {
  const blocked = new Set(['email', 'password', 'phone']);
  return Object.fromEntries(Object.entries(params).filter(([k]) => !blocked.has(k)));
}
console.log(JSON.stringify(sanitizeParams({ track: 'sql', email: 'a@b.com', step: 2 })));`,
        expectedOutput: `{"track":"sql","step":2}`,
        lineByLine: [
          { line: "const blocked = new Set(['email', 'password', 'phone']);", explanation: 'Enforces strict PII allowlist filtering.' },
          { line: 'return Object.fromEntries(...)', explanation: 'Drops sensitive keys before `logEvent`.' }
        ],
        exercise: {
          title: 'Block Telemetry Without Consent',
          question: 'Log `"SENT:" + eventName` when `hasConsent` is true else `"SKIPPED"`.',
          requirements: ['Check boolean `hasConsent` cleanly'],
          starterCode: `function track(hasConsent, eventName) {\n  // log state\n}\ntrack(false, 'quiz_start');\ntrack(true, 'quiz_start');`,
          hint: 'Use conditional `console.log`.',
          testCases: [{ input: '', expectedOutput: 'SKIPPED\nSENT:quiz_start' }],
          solutionCode: `function track(hasConsent, eventName) {\n  console.log(hasConsent ? 'SENT:' + eventName : 'SKIPPED');\n}\ntrack(false, 'quiz_start');\ntrack(true, 'quiz_start');`,
          solutionExplanation: 'Prevents premature analytics emission before user consent.'
        },
        mcqs: [
          { q: 'Hard Google Analytics for Firebase rule regarding emails/names inside `logEvent` parameters?', opts: ['Allowed if base64', 'Strictly **PROHIBITED (zero PII)** under Google Terms of Service', 'Allowed on iOS only', 'Recommended for debugging'], ans: 1, exp: 'Firebase accounts can be suspended if PII leaks into Analytics.' },
          { q: 'Why pass parameterized `{ track_id: "sql" }` to one event `"lesson_completed"` instead of naming events `"lesson_sql_done"`?', opts: ['Shorter string', 'Keeps unique event-name cardinality low (GA4 limits total distinct event names per property)', 'Avoids JSON', 'Saves CPU'], ans: 1, exp: 'Consistent schema enables cross-track funnel analysis cleanly.' },
          { q: 'SDK call that disables telemetry immediately when a user declines analytics cookies?', opts: ['`deleteDatabase()`', '`setAnalyticsCollectionEnabled(analytics, false)`', '`signOut()`', '`clearCache()`'], ans: 1, exp: 'Halts SDK event transmission reliably.' },
          { q: 'Firebase feature linking uncaught native/JS fatal errors to release versions and user device OS?', opts: ['Remote Config', '**Firebase Crashlytics**', 'App Hosting', 'RTDB'], ans: 1, exp: 'Groups stack traces and tracks crash-free session rates.' },
          { q: 'Tool in Firebase Console showing live test events arriving from your phone/browser within seconds?', opts: ['Index Manager', '**Analytics DebugView**', 'Rules Playground', 'Usage Quota'], ans: 1, exp: 'Avoids waiting 24 hours for standard daily reports while testing.' }
        ]
      },
      {
        id: 'fb-auth-custom-claims-rbac',
        title: 'Firebase Auth Custom Claims, RBAC & Token Refresh',
        chapterTitle: 'Role-Based Access Control',
        difficulty: 'Advanced',
        estimatedMinutes: 16,
        subtopics: ['setCustomUserClaims', '1000-Byte JWT Limit', 'getIdToken(true)'],
        shortSummary: 'Assign admin/instructor roles securely via Admin SDK Custom Claims and refresh JWTs immediately without relogin.',
        whyImportant: 'Roles stored in normal Firestore user docs invite self-elevation if rules forget a write lock; signed Auth JWT claims are tamper-proof.',
        realWorldUse: 'Unlocking Studio Admin publishing tools strictly when `request.auth.token.role == "admin"` holds.',
        explanation: [
          'Only trusted server code (`admin.auth().setCustomUserClaims(uid, { role: "admin" })`) can attach custom claims into Firebase ID tokens.',
          'Custom claims JSON is capped strictly at **1,000 bytes** and updates appear in client JWTs on next refresh (`user.getIdToken(true)`).'
        ],
        howItWorks: 'Firebase Auth signs RS256 JWTs carrying `{ uid, role }`; Firestore Rules inspect `request.auth.token.role` with **0 extra DB reads**.',
        syntax: 'await admin.auth().setCustomUserClaims(uid, { role: "instructor" });\n// Rule: allow write: if request.auth.token.role == "instructor";',
        keyRules: [
          'Keep Custom Claims small (`<= 1,000 bytes` total payload) — roles & flags only.',
          'Force `user.getIdToken(true)` on the client after claim elevation.',
          'Call `admin.auth().revokeRefreshTokens(uid)` to invalidate compromised sessions quickly.'
        ],
        commonMistakes: [
          'Calling `setCustomUserClaims()` and expecting already-cached client ID tokens to reflect `"admin"` before refreshing.',
          'Storing an unbounded array of 500 course IDs inside Custom Claims and breaching 1 KB.'
        ],
        terminology: [
          { term: 'Custom Claims', definition: 'Server-signed key-value pairs embedded in Firebase Auth ID tokens (max 1,000 bytes).' },
          { term: 'getIdToken(true)', definition: 'Client call forcing immediate token refresh from Auth backend instead of cached JWT.' }
        ],
        code: `const payload = JSON.stringify({ role: 'admin', tier: 'staff' });
console.log('bytes:', payload.length, 'withinLimit:', payload.length <= 1000);`,
        expectedOutput: `bytes: 31 withinLimit: true`,
        lineByLine: [
          { line: 'const payload = JSON.stringify(...);', explanation: 'Measures serialized JSON size of custom Auth claims.' },
          { line: "console.log('bytes:', ...)", explanation: 'Confirms payload stays well under Firebase’s 1,000-byte cap.' }
        ],
        exercise: {
          title: 'Authorize Admin Token Claim',
          question: 'Return `"PUBLISH_OK"` only when `token.role === "admin"`, else `"403_FORBIDDEN"`.',
          requirements: ['Check `token?.role` safely'],
          starterCode: `function canPublish(token) {\n  // return verdict\n}\nconsole.log(canPublish({ role: 'student' }), canPublish({ role: 'admin' }));`,
          hint: 'Strict equality check on `token?.role`.',
          testCases: [{ input: '', expectedOutput: '403_FORBIDDEN PUBLISH_OK' }],
          solutionCode: `function canPublish(token) {\n  return token?.role === 'admin' ? 'PUBLISH_OK' : '403_FORBIDDEN';\n}\nconsole.log(canPublish({ role: 'student' }), canPublish({ role: 'admin' }));`,
          solutionExplanation: 'Mirrors `request.auth.token.role == "admin"` inside Firestore Security Rules cleanly.'
        },
        mcqs: [
          { q: 'Maximum byte size of custom claims payload (`setCustomUserClaims`) per user?', opts: ['64 bytes', '**1,000 bytes**', '1 MB', 'Unlimited'], ans: 1, exp: 'Keeps ID tokens lightweight in every HTTP header.' },
          { q: 'Why does a Firestore Security Rule checking `request.auth.token.role == "admin"` cost **0 extra Firestore reads** unlike `get(/users/uid)`?', opts: ['Cached forever', 'Claims ride inside the **already-verified Auth JWT**, avoiding any extra document read', 'Firestore ignores admins', 'Uses SQL'], ans: 1, exp: 'Zero-latency, zero-read authorization checks.' },
          { q: 'When a backend promotes a user with `setCustomUserClaims`, how soon does their browser see it?', opts: ['Within 1 ms without network', 'Only after ID token refreshes (~1 hr automatically, or immediately via `user.getIdToken(true)`)', 'Never without reinstall', 'Only after DB restart'], ans: 1, exp: 'Forcing `getIdToken(true)` propagates role promotions immediately.' },
          { q: 'Can client JS directly call `setCustomUserClaims()`?', opts: ['Yes', 'No — Admin SDK (trusted server) ONLY', 'Only in Chrome', 'If CORS enabled'], ans: 1, exp: 'Clients cannot mint or alter Auth JWT signatures.' },
          { q: 'Admin SDK call to forcibly stop a stolen refresh token from minting new 1-hour ID tokens?', opts: ['`deleteDatabase()`', '`admin.auth().revokeRefreshTokens(uid)`', '`clearPersistence()`', '`onDisconnect()`'], ans: 1, exp: 'Revokes refresh tokens immediately (combine with `auth_time` checks in critical rules!).' }
        ]
      },
      {
        id: 'fb-security-testing-emulator',
        title: 'Local Firebase Emulator Suite & Unit-Testing Rules',
        chapterTitle: 'CI Verification & Rules Testing',
        difficulty: 'Advanced',
        estimatedMinutes: 16,
        subtopics: ['@firebase/rules-unit-testing', 'assertSucceeds / assertFails', 'Emulator Isolation'],
        shortSummary: 'Test Firestore & Storage Security Rules locally in Vitest/Jest with `@firebase/rules-unit-testing` before deploying.',
        whyImportant: 'Untested security rule refactors cause silent production outages or accidental public PII leaks.',
        realWorldUse: 'Running 20 automated `assertFails` / `assertSucceeds` CI checks on every pull request.',
        explanation: [
          'The **Firebase Emulator Suite** runs local Auth, Firestore, Functions, and Storage on `localhost` with zero cloud billing.',
          '`@firebase/rules-unit-testing` lets tests impersonate `testEnv.authenticatedContext("alice")`, run queries, and assert exact `assertFails()` behavior for forbidden paths.'
        ],
        howItWorks: 'Tests seed admin data with `testEnv.withSecurityRulesDisabled(...)` then simulate restricted client contexts cleanly.',
        syntax: 'await assertFails(setDoc(doc(bobDb, "users/alice"), { role: "admin" }));',
        keyRules: [
          'Write at least one negative **`assertFails`** test for every positive **`assertSucceeds`** rule!',
          'Use `testEnv.clearFirestore()` between tests for deterministic state.',
          'Never deploy Security Rules manually without running automated rules tests first.'
        ],
        commonMistakes: [
          'Connecting local emulator UI tests to production Firebase by forgetting `connectFirestoreEmulator` guards.',
          'Testing only happy paths and missing `update` privilege-escalation holes.'
        ],
        terminology: [
          { term: 'assertFails', definition: 'Test helper verifying Security Rules actively reject an unauthorized operation.' },
          { term: 'withSecurityRulesDisabled', definition: 'Test-only admin bypass used strictly to seed fixture documents before client tests.' }
        ],
        code: `function runRuleSuite(tests) {
  const passed = tests.filter((t) => t.expect === t.actual).length;
  return passed + '/' + tests.length + ' PASS';
}
console.log(runRuleSuite([
  { name: 'ownerRead', expect: 'ALLOW', actual: 'ALLOW' },
  { name: 'strangerWrite', expect: 'DENY', actual: 'DENY' }
]));`,
        expectedOutput: `2/2 PASS`,
        lineByLine: [
          { line: 'const passed = tests.filter((t) => t.expect === t.actual).length;', explanation: 'Asserts both positive ALLOW and negative DENY security assertions.' },
          { line: "return passed + '/' + tests.length + ' PASS';", explanation: 'Formats CI test summary.' }
        ],
        exercise: {
          title: 'Verify Both Positive & Negative Assertions',
          question: 'Log `"SECURE"` if a test array contains both an `"ALLOW"` and a `"DENY"` verdict, else `"INCOMPLETE"`.',
          requirements: ['Check presence of both assertion types'],
          starterCode: `const cases = ['ALLOW', 'DENY'];`,
          hint: 'Use `cases.includes("ALLOW") && cases.includes("DENY")`.',
          testCases: [{ input: '', expectedOutput: 'SECURE' }],
          solutionCode: `const cases = ['ALLOW', 'DENY'];\nconsole.log(cases.includes('ALLOW') && cases.includes('DENY') ? 'SECURE' : 'INCOMPLETE');`,
          solutionExplanation: 'Security rule suites must prove both valid user access and attacker denial.'
        },
        mcqs: [
          { q: 'NPM package used to run real Vitest/Jest assertions against `firestore.rules` locally?', opts: ['`eslint-firebase`', '`@firebase/rules-unit-testing`', '`react-router`', '`nodemon`'], ans: 1, exp: 'Provides `initializeTestEnvironment`, `assertSucceeds`, and `assertFails`.' },
          { q: 'Best helper inside `@firebase/rules-unit-testing` to seed initial fixture documents BEFORE running client tests?', opts: ['`allow write: if true`', '`testEnv.withSecurityRulesDisabled(async (ctx) => ...)`', 'Production REST API', 'Browser cookie'], ans: 1, exp: 'Cleanly seeds initial state without weakening your actual rules file.' },
          { q: 'Why write BOTH `assertSucceeds` AND `assertFails` assertions per rule?', opts: ['Double points', 'Verifies owners are NOT locked out AND strangers/privilege escalators ARE blocked', 'Required by Babel', 'Emulator speed'], ans: 1, exp: 'Happy-path tests alone never catch overly permissive rules.' },
          { q: 'Cost of running 1,000,000 test reads/writes inside the local Firebase Emulator Suite?', opts: ['$0.60', '**$0.00 (100% free & local)**', '$5.00', 'Billed at Spark rate'], ans: 1, exp: 'Everything runs offline inside local emulator processes.' },
          { q: 'CLI flag to clear & export deterministic emulator fixture snapshots on exit?', opts: ['`--import=./seed --export-on-exit`', '`--force-prod`', '`--wipe-cloud`', '`--no-rules`'], ans: 0, exp: 'Speeds up onboarding and reproducible local test runs.' }
        ]
      },
      {
        id: 'fb-cost-budget-alerts',
        title: 'Firestore Quota Optimization, TTL Policies & Billing Guards',
        chapterTitle: 'Cost Engineering & Lifecycle TTL',
        difficulty: 'Advanced',
        estimatedMinutes: 14,
        subtopics: ['Firestore TTL Fields', 'Infinite Listener Loops', 'Budget Kill-Switch'],
        shortSummary: 'Eliminate surprise Firebase bills with Firestore TTL auto-expiry, pagination cursors, and billing budget alerts.',
        whyImportant: 'Unbounded `useEffect` snapshot re-subscriptions or runaway triggers can rack up thousands of dollars in minutes.',
        realWorldUse: 'Auto-expiring 30-day session logs via Firestore TTL (`0` write-cost deletions per manual batch script avoided) cleanly.',
        explanation: [
          '**Firestore TTL policies** automatically delete expired documents asynchronously using a `Timestamp` field (charged only standard delete units, zero query-scan reads required!).',
          'Prevent runaway costs with: `limit(25)` on ALL list queries, Google Cloud Billing **Budget Alerts**, and Cloud Function `maxInstances` caps.'
        ],
        howItWorks: 'Background TTL sweeper deletes docs usually within 24 hours past `expireAt`; always filter `where("expireAt", ">", now)` on reads too.',
        syntax: '// Firestore TTL field: expireAt: Timestamp (e.g. now + 30 days)\nquery(colRef, where("expireAt", ">", now), limit(25))',
        keyRules: [
          'Always filter `expireAt > now` in client queries because background TTL deletion takes up to ~24 hours.',
          'Put `limit(...)` on EVERY list listener (`onSnapshot`) unless strictly bounded.',
          'Never trigger a recursive `onDocumentUpdated` loop that writes unconditionally back to the same document!'
        ],
        commonMistakes: [
          'Writing `await updateDoc(event.data.ref, { checkedAt: new Date() })` unconditionally inside `onDocumentUpdated` (infinite paid billing loop!).',
          'Assuming TTL deletes instantaneously at the exact second of expiry.'
        ],
        terminology: [
          { term: 'TTL Policy', definition: 'Server background policy removing documents once their designated Timestamp passes.' },
          { term: 'Infinite Trigger Loop', definition: 'Cloud Function writing back to its own watched document without an early no-op return guard.' }
        ],
        code: `function estimateDailyCost(readsPerDay, docsPerPage, pages) {
  const totalReads = readsPerDay * docsPerPage * pages;
  return totalReads <= 50000 ? 'FREE_TIER' : 'PAID_OPS:' + totalReads;
}
console.log(estimateDailyCost(200, 20, 3), estimateDailyCost(2000, 50, 2));`,
        expectedOutput: `FREE_TIER PAID_OPS:200000`,
        lineByLine: [
          { line: 'const totalReads = readsPerDay * docsPerPage * pages;', explanation: 'Models daily Firestore read volume against pagination settings.' },
          { line: "return totalReads <= 50000 ? 'FREE_TIER' : ...", explanation: 'Compares against Firestore’s 50,000 daily Spark free reads.' }
        ],
        exercise: {
          title: 'Break Infinite Trigger Loop',
          question: 'Given `before.status === "done" && after.status === "done"`, return `"EARLY_EXIT"` else `"PROCESS"`.',
          requirements: ['Guard unchanged target state'],
          starterCode: `function onUpdateGuard(before, after) {\n  // return verdict\n}\nconsole.log(onUpdateGuard({ status: 'done' }, { status: 'done' }));`,
          hint: 'Check both equal `"done"`.',
          testCases: [{ input: '', expectedOutput: 'EARLY_EXIT' }],
          solutionCode: `function onUpdateGuard(before, after) {\n  if (before.status === 'done' && after.status === 'done') return 'EARLY_EXIT';\n  return 'PROCESS';\n}\nconsole.log(onUpdateGuard({ status: 'done' }, { status: 'done' }));`,
          solutionExplanation: 'Stops recursive self-triggered updates immediately.'
        },
        mcqs: [
          { q: 'Classic catastrophic Firebase billing bug inside `onDocumentUpdated`?', opts: ['Too many comments', 'Writing unconditionally back to the **same document** (`updatedAt`) without checking if relevant fields actually changed', 'Using `const`', 'Adding `.limit(10)`'], ans: 1, exp: 'Creates an infinite update -> trigger -> update loop until budget exhaustion!' },
          { q: 'If a Firestore TTL policy marks `expireAt = 12:00 PM`, can a query at `12:05 PM` still return the document?', opts: ['Never', 'Yes — background TTL sweeps usually finish within ~24 hrs, so always filter `expireAt > now` in queries', 'Crashes client', 'Auto-archives to SQL'], ans: 1, exp: 'Query predicates keep expired docs invisible immediately.' },
          { q: 'Approximate Spark (free tier) daily Firestore document reads included before billing begins?', opts: ['500', '**50,000 reads/day**', '10,000,000', '0'], ans: 1, exp: 'Plus 20k writes and 20k deletes/day.' },
          { q: 'Easiest Cloud Functions safeguard preventing a viral infinite loop or DDoS spike from spinning 1,000 containers?', opts: ['Remove async', 'Set explicit `maxInstances` (plus GCP Billing Budget Alerts)', 'Disable Auth', 'Delete packages'], ans: 1, exp: 'Bounds peak concurrency cleanly.' },
          { q: 'Why paginate infinite scroll feeds with `startAfter(lastDoc)` + `limit(20)` instead of `onSnapshot` over an entire un-limited collection?', opts: ['Less HTML', 'Prevents reading all historical thousands of docs on every mount (slashing read costs by 95%+)', 'Skips indexes', 'Works without TLS'], ans: 1, exp: 'Cursor pagination fetches only visible slices.' }
        ]
      }
    ]
  },
  {
    id: 'fb-m5-projects-interview',
    title: 'Module 5: Projects & Senior Firebase Engineering Interview Prep',
    description: 'Synthesize senior Firebase technical interviews alongside Beginner, Intermediate, and Capstone Security Rule & Sync simulators.',
    topics: [
      {
        id: 'fb-interview-prep',
        title: 'Top Firebase Interview Questions (Rules != Filters, Custom Claims, Hotspots, Cost)',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Advanced',
        estimatedMinutes: 22,
        subtopics: ['Rules Are Not Filters & affectedKeys().hasOnly()', 'Custom Claims vs client writable user docs', 'runTransaction reads-before-writes & offline failure', 'Monotonic ID hotspots, getCountFromServer & Infinite Trigger Loops'],
        shortSummary: 'Synthesize senior Firebase/Firestore mastery cleanly across edge Security Rules, cost control (`getCountFromServer`, Data Bundles), transaction invariants, and Cloud Functions idempotency.',
        whyImportant: 'Firebase production issues almost always boil down to open/leaky Rules, `onSnapshot` memory leaks, runaway `onDocumentUpdated` loops, or paying 100x read bills without `getCountFromServer`.',
        realWorldUse: 'Full-stack React/Flutter/Firebase technical interviews and production cost/security audits.',
        explanation: ['Keep these high-leverage Firebase answers crisp: (1) Rules are NOT filters — queries MUST mirror Security Rule constraints; (2) Lock mutable fields via `diff().affectedKeys().hasOnly()` & admin roles strictly via signed JWT Custom Claims; (3) Transactions require reads BEFORE writes and fail offline; (4) Guard `onDocumentUpdated` against self-loops and deduplicate `event.id` idempotently; (5) Cut billing with `getCountFromServer`, `startAfter` cursors, Data Bundles, and Index Exemptions.'],
        howItWorks: 'Combines serverless Google edge rule evaluation cleanly with predictable index-backed latency and cost.',
        syntax: '// Checklist: Rules match .where | Custom Claims | affectedKeys | Idempotent Triggers',
        keyRules: ['Never commit Service Account private keys to frontend repos', 'Test all Security Rules via Firebase Emulator Suite in CI', 'Always detach `onSnapshot` listeners cleanly on component unmount'],
        commonMistakes: ['Writing unguarded `onDocumentUpdated` triggers', 'Missing `.where()` matching Security Rule conditions'],
        terminology: [
          { term: 'Edge Rule Enforcement', definition: 'Evaluating access & data schema rules at Google’s Firestore servers before index reads execute.' },
          { term: 'Read Amplification', definition: 'Unnecessary read charges triggered by un-cached `getDocs().size`, deep `.offset()`, leaked `onSnapshot`s, or redundant `get()` inside Rules.' }
        ],
        code: `const checklist = ['RulesMatchQuery', 'CustomClaimsAdmin', 'AffectedKeysGuard', 'IdempotentFunctions'];\nconsole.log(checklist.join(' | '));`,
        expectedOutput: 'RulesMatchQuery | CustomClaimsAdmin | AffectedKeysGuard | IdempotentFunctions',
        lineByLine: [
          { line: 'const checklist = ...', explanation: 'Consolidates top production Firebase engineering invariants.' }
        ],
        exercise: {
          title: 'Firebase Architecture Readiness Check',
          question: 'Write JS `firebaseAudit(cfg)` returning `"READY"` only when `cfg.emulatedTested && cfg.claimsAdmin && cfg.boundedListeners && cfg.idempotentTriggers`, else `"FIX"`.',
          requirements: ['Verify Security Rule testing, Admin Claims, listener cleanup, and trigger safety'],
          starterCode: `function firebaseAudit(cfg) {\n  // return "READY" or "FIX"\n}\nconsole.log(firebaseAudit({ emulatedTested: true, claimsAdmin: true, boundedListeners: true, idempotentTriggers: true }), firebaseAudit({ emulatedTested: true, claimsAdmin: false, boundedListeners: true, idempotentTriggers: true }));`,
          hint: 'Return `"READY"` when all 4 booleans are `true`.',
          testCases: [{ input: '', expectedOutput: 'READY FIX' }],
          solutionCode: `function firebaseAudit(cfg) {\n  return (cfg.emulatedTested && cfg.claimsAdmin && cfg.boundedListeners && cfg.idempotentTriggers) ? 'READY' : 'FIX';\n}\nconsole.log(firebaseAudit({ emulatedTested: true, claimsAdmin: true, boundedListeners: true, idempotentTriggers: true }), firebaseAudit({ emulatedTested: true, claimsAdmin: false, boundedListeners: true, idempotentTriggers: true }));`,
          solutionExplanation: 'Audits critical security and billing pillars before launch.'
        },
        mcqs: [
          { q: 'Why did calling `getDocs(collection(db, "orders"))` throw `PERMISSION_DENIED` even though the user owned 100% of docs inside it?', opts: ['Firestore bug', '**Rules are NOT filters** — client queries MUST add `.where("ownerId", "==", uid)` matching the Security Rule predicate!', 'Needs `offset(0)`', 'Too few docs'], ans: 1, exp: 'Every Firestore query must statically prove compliance against Rules.' },
          { q: 'Why NEVER trust `user.isAdmin` inside a Security Rule unless `users/{uid}` blocks `isAdmin` inside `affectedKeys()` (or better, use **Custom Claims**)?', opts: ['Users could update their own `users/{uid}` doc via browser console setting `isAdmin: true`!', 'Custom claims don’t work on iOS', 'Firestore converts booleans', 'Slower sorts'], ans: 0, exp: 'Signed JWT Custom Claims stay strictly backend-controlled.' },
          { q: 'Why replace `getDocs(q).size` with `getCountFromServer(q)`?', opts: ['Skips full doc reads/downloads, cutting billing up to **1000x** cleanly!', 'Allows SQL joins', 'Works offline in Airplane Mode', 'Disables Security Rules'], ans: 0, exp: 'Also avoid `.offset()` because Firestore bills skipped docs!' },
          { q: 'Why does `runTransaction` throw when disconnected from Wi-Fi/Cellular even with offline persistence enabled?', opts: ['Needs server-side concurrency validation — normal `setDoc`/`updateDoc` queue offline while `runTransaction` requires connectivity!', 'Deleted cache', 'Bug in Chrome', 'Blocked by App Check'], ans: 0, exp: 'Queue offline-resilient edits via normal doc writes cleanly.' },
          { q: 'Best ID choice for a high-throughput Firestore `analyticsEvents` collection?', opts: ['Sequential `00001, 0002`', 'Firestore **auto-generated random IDs** (keeping `createdAt` inside a field) to avoid storage tablet write hotspots!', 'Current timestamp string', 'Email address'], ans: 1, exp: 'Spreads high-rate writes smoothly across distributed servers.' }
        ]
      },
      {
        id: 'fb-project-beginner',
        title: 'Project 1 (Beginner): Firestore Security Rule Field Validator (JS)',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Beginner',
        estimatedMinutes: 20,
        subtopics: ['Owner UID validation', 'Allowlisted mutable key checks', 'Rejecting protected admin/xp overrides', 'Deterministic unit validation'],
        shortSummary: 'Build a Security Rule validation simulator enforcing owner UID matching and strict `affectedKeys().hasOnly(["note", "bookmark"])` whitelisting cleanly.',
        whyImportant: 'Mirrors exact edge Security Rule logic preventing privilege escalation on user-owned documents.',
        realWorldUse: 'Protecting `/users/{uid}` notes, bookmarks, and profile fields.',
        explanation: ['Validates `authUid === ownerUid` AND ensures submitted update keys strictly belong to allowlisted safe client fields (`note`, `bookmark`), blocking `isAdmin` / `xp` tampering!'],
        howItWorks: 'Evaluates owner identity and key allowlist cleanly per request.',
        syntax: 'canEdit(authUid, ownerUid, modifiedKeys)',
        keyRules: ['Verify `authUid === ownerUid` before checking keys', 'Use strict allowlists (`hasOnly`), never blacklists'],
        commonMistakes: ['Allowing unrestricted updates simply because `authUid === ownerUid`'],
        terminology: [
          { term: 'Positive Field Allowlist', definition: 'Checking `.hasOnly([...])` rather than trying to blacklist dangerous keys like `isAdmin` or `xp`.' },
          { term: 'Privilege Escalation Guard', definition: 'Blocking client writes attempting to mutate server-owned entitlement fields.' }
        ],
        code: `function canEdit(authUid, ownerUid, keys) {\n  return authUid === ownerUid && keys.every(k => ['note', 'bookmark'].includes(k));\n}\nconsole.log(canEdit('u1', 'u1', ['note']), canEdit('u1', 'u1', ['isAdmin']));`,
        expectedOutput: 'true false',
        lineByLine: [
          { line: 'keys.every(k => [\'note\', \'bookmark\'].includes(k))', explanation: 'Models `affectedKeys().hasOnly(["note", "bookmark"])` rejecting `isAdmin` escalation!' }
        ],
        exercise: {
          title: 'Strict Update Field & Type Gate',
          question: 'Extend `canUpdateNote(authUid, docOwner, payload)` returning `"ALLOW"` ONLY if `authUid === docOwner`, all keys in `payload` are inside `["note", "pinned"]`, and `typeof payload.note === "string"` (`<= 200` chars), else `"DENY"`.',
          requirements: ['Check ownership, strict key allowlist, string type, and length limit'],
          starterCode: `function canUpdateNote(authUid, docOwner, payload) {\n  // return "ALLOW" or "DENY"\n}\nconsole.log(canUpdateNote('u1', 'u1', { note: 'SQL ok', pinned: true }), canUpdateNote('u1', 'u1', { note: 'ok', xp: 999 }));`,
          hint: 'Check `Object.keys(payload).every(...)` cleanly alongside string validation.',
          testCases: [{ input: '', expectedOutput: 'ALLOW DENY' }],
          solutionCode: `function canUpdateNote(authUid, docOwner, payload) {\n  if (!authUid || authUid !== docOwner) return 'DENY';\n  const allowed = ['note', 'pinned'];\n  if (!Object.keys(payload).every(k => allowed.includes(k))) return 'DENY';\n  if (typeof payload.note !== 'string' || payload.note.length > 200) return 'DENY';\n  return 'ALLOW';\n}\nconsole.log(canUpdateNote('u1', 'u1', { note: 'SQL ok', pinned: true }), canUpdateNote('u1', 'u1', { note: 'ok', xp: 999 }));`,
          solutionExplanation: 'Enforces full defense-in-depth Security Rule invariants.'
        },
        mcqs: [
          { q: 'Why always check `hasOnly(["note", "pinned"])` instead of `!hasAny(["isAdmin"])` in Security Rules?', opts: ['Longer syntax', 'Allowlists (`hasOnly`) block unknown future sensitive fields (`xp`, `proTier`, `banned`) automatically!', 'Only `hasOnly` runs', 'Saves 1 read'], ans: 1, exp: 'Fail-closed allowlists prevent forgotten fields from leaking.' },
          { q: 'What happens if `authUid` is `null` or `undefined` cleanly inside `canUpdateNote`?', opts: ['Must immediately return `DENY` (just like `request.auth != null` in Firestore Rules)!', 'Matches empty doc', 'Throws syntax error', 'Grants read-only'], ans: 0, exp: 'Always verify non-null authentication first.' },
          { q: 'Where should `xp` and `proTier` live if client updates must NEVER accidentally write to them?', opts: ['In a separate `/users/{uid}/private/account` sub-doc with `allow write: if false;` (written strictly by Admin SDK Cloud Functions)!', 'In `localStorage`', 'Inside `note` string', 'No protection needed'], ans: 0, exp: 'Clean separation keeps Rules simple and bug-free.' },
          { q: 'How can `canEdit` verify timestamps weren’t forged backward to cheat daily streaks?', opts: ['Check `request.resource.data.updatedAt == request.time` (`serverTimestamp()`)!', 'Trust `Date.now()`', 'Parse strings', 'Use RTDB'], ans: 0, exp: 'Authoritative server clock prevents clock manipulation.' },
          { q: 'Which Firestore Emulator package tests `assertFails(updateDoc(..., { isAdmin: true }))` in Vitest/Jest?', opts: ['**`@firebase/rules-unit-testing`**', '`firebase-admin-browser`', '`eslint-firebase`', '`mock-sql`'], ans: 0, exp: 'Runs real Security Rules compiler locally in CI.' }
        ]
      },
      {
        id: 'fb-project-capstone',
        title: 'Project 2 (Capstone): Multi-Tenant Workspace Engine (ACL + Offline Sync + Idempotent Functions)',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Advanced',
        estimatedMinutes: 26,
        subtopics: ['ACL Role Map Security Rule evaluator', 'Offline outbox sync queue + server ACK drain', 'Idempotent Cloud Function XP award deduplicator', 'Cursor pagination (`startAfter`)'],
        shortSummary: 'Implement an integrated **Firebase Client + Cloud Function Runtime Simulator** combining ACL workspace Security Rules, offline mutation queue draining, cursor pagination, and idempotent `event.id` rewards.',
        whyImportant: 'Connects client offline persistence, edge Security Rules, and server-side Cloud Function triggers into one cohesive real-world architecture.',
        realWorldUse: 'Real-time collaborative SaaS apps, ed-tech progress trackers, and offline-first mobile apps backed by Firebase.',
        explanation: ['Enforces `members` role-map checks per action, buffers offline edits when `online = false`, flushes ordered writes once back online, and invokes idempotent Cloud Function reward logic keyed by `eventId`.'],
        howItWorks: 'Simulates offline -> online sync transitions with clean Security Rule gating and event deduplication.',
        syntax: 'app.saveProgress(...) -> enqueueOffline() -> syncToCloud(rulesCheck, idempotentTrigger)',
        keyRules: ['Separate untrusted client writes cleanly from server-computed XP/certificate triggers', 'Deduplicate background triggers via `eventId`', 'Keep Security Rule checks non-allocating (`members` map rather than recursive `get()`)'],
        commonMistakes: ['Allowing offline client apps to compute and write verified leaderboard XP totals directly', 'Dropping offline edits when connectivity drops mid-study'],
        terminology: [
          { term: 'Split Client/Server Trust Boundary', definition: 'Clients write user-owned progress drafts under Security Rules; Cloud Functions validate and award trusted XP/certificates via Admin SDK.' },
          { term: 'Offline Write Replay', definition: 'Re-applying locally queued mutations smoothly in order once Firestore connectivity restores.' }
        ],
        code: `class MiniFirebase {\n  constructor() { this.queue = []; this.seenEvents = new Set(); this.xp = 0; }\n  enqueue(op, eventId, reward) { this.queue.push({ op, eventId, reward }); }\n  flushOnline() {\n    while (this.queue.length > 0) {\n      const { eventId, reward } = this.queue.shift();\n      if (!this.seenEvents.has(eventId)) { this.seenEvents.add(eventId); this.xp += reward; }\n    }\n  }\n}\nconst fb = new MiniFirebase();\nfb.enqueue('complete:fb-rules', 'e1', 50);\nfb.enqueue('complete:fb-rules', 'e1', 50); // retry\nfb.flushOnline();\nconsole.log(fb.xp, fb.queue.length);`,
        expectedOutput: '50 0',
        lineByLine: [
          { line: 'if (!this.seenEvents.has(eventId)) { ... }', explanation: 'Guarantees retried offline writes or Cloud Function retries never double-credit XP!' }
        ],
        exercise: {
          title: 'ACL + Idempotent Sync Pipeline',
          question: 'Write JS `syncProtectedEvent(doc, uid, eventId, seenSet, reward)` returning `"DENIED"` unless `doc.members[uid] === "owner" || doc.members[uid] === "editor"`, `"DUPLICATE"` if `seenSet.has(eventId)`, else adds `eventId`, increments `doc.xp += reward`, and returns `"OK:" + doc.xp`.',
          requirements: ['Enforce ACL Rule check BEFORE idempotent event reward application'],
          starterCode: `function syncProtectedEvent(doc, uid, eventId, seenSet, reward) {\n  // return "DENIED", "DUPLICATE", or "OK:<xp>"\n}\nconst ws = { members: { u1: 'editor', u2: 'viewer' }, xp: 100 }; const seen = new Set();\nconsole.log(syncProtectedEvent(ws, 'u2', 'e1', seen, 25), syncProtectedEvent(ws, 'u1', 'e1', seen, 25), syncProtectedEvent(ws, 'u1', 'e1', seen, 25));`,
          hint: 'Check `doc.members?.[uid]` first, then `seenSet.has(eventId)`.',
          testCases: [{ input: '', expectedOutput: 'DENIED OK:125 DUPLICATE' }],
          solutionCode: `function syncProtectedEvent(doc, uid, eventId, seenSet, reward) {\n  const role = doc.members?.[uid];\n  if (role !== 'owner' && role !== 'editor') return 'DENIED';\n  if (seenSet.has(eventId)) return 'DUPLICATE';\n  seenSet.add(eventId);\n  doc.xp += reward;\n  return 'OK:' + doc.xp;\n}\nconst ws = { members: { u1: 'editor', u2: 'viewer' }, xp: 100 }; const seen = new Set();\nconsole.log(syncProtectedEvent(ws, 'u2', 'e1', seen, 25), syncProtectedEvent(ws, 'u1', 'e1', seen, 25), syncProtectedEvent(ws, 'u1', 'e1', seen, 25));`,
          solutionExplanation: 'Combines ACL role validation and Cloud Function retry idempotency cleanly.'
        },
        mcqs: [
          { q: 'Why compute `xp` upgrades inside a Cloud Function instead of trusting client `updateDoc(wsRef, { xp: increment(25) })`?', opts: ['Clients can call `increment(999999)` directly via browser DevTools unless XP writes stay locked down to Admin SDK triggers!', 'Firestore forbids `increment`', 'Only works in Swift', 'Breaks `onSnapshot`'], ans: 0, exp: 'Enforce strict trust boundaries for competitive XP/certificates!' },
          { q: 'What ensures `syncProtectedEvent` safely handles duplicate network retries or Cloud Function Eventarc retries?', opts: ['Checking and recording unique **`eventId`** atomically (`seenSet`)!', 'Adding `setTimeout`', 'Using `offset(1)`', 'Clearing IndexedDB'], ans: 0, exp: 'Idempotency prevents double XP, double emails, and double charges.' },
          { q: 'What guarantees `u2` (`"viewer"`) CANNOT write directly to `ws` even from a spoofed curl request?', opts: ['Hiding the Save button in React CSS', 'Edge **Firestore Security Rules** verifying `resource.data.members[request.auth.uid] in ["owner", "editor"]`!', 'App Check alone', 'CORS headers'], ans: 1, exp: 'Always enforce permissions on the server/Rules boundary, never UI CSS!' },
          { q: 'Which Cloud Function trigger option protects callable endpoints against automated script abuse upfront?', opts: ['**`enforceAppCheck: true`** alongside `if (!req.auth)` check!', '`cors: true`', '`maxInstances: 1`', '`region: all`'], ans: 0, exp: 'Pairs App Check attestation with Firebase Auth verification.' },
          { q: 'Best pagination strategy if `ws` displays 25 activity logs per page cleanly?', opts: ['`.offset(page * 25)`', '**`.orderBy("ts", "desc").startAfter(lastDoc).limit(25)`**!', 'Fetch all 50,000 docs into React', '`getCountFromServer` only'], ans: 1, exp: 'Cursor pagination avoids paying read costs for skipped documents!' }
        ]
      }
    ]
  }
]);

const projects: ProjectItem[] = [
  {
    id: 'firebase-proj-1',
    title: 'Security Rule Field Validator Helper (JS)',
    difficulty: 'Beginner',
    overview: 'Enforce owner UID equality and strict `affectedKeys().hasOnly(...)` allowlist rules cleanly in JavaScript.',
    objectives: ['Verify `authUid === ownerUid`', 'Reject disallowed fields like `isAdmin` or `xp`'],
    requiredConcepts: ['Security Rules', 'affectedKeys Allowlist', 'Zero-Trust Access'],
    steps: ['Check authenticated UID ownership', 'Validate modified keys against `["note", "bookmark"]`', 'Verify tampering attempts reject cleanly'],
    sourceCode: `function canEdit(authUid, ownerUid, keys) {\n  return authUid === ownerUid && keys.every(k => ['note', 'bookmark'].includes(k));\n}\nconsole.log(canEdit('u1', 'u1', ['note']), canEdit('u1', 'u1', ['isAdmin']));`,
    expectedResult: 'true false',
    explanation: 'Models edge Security Rule field isolation preventing privilege tampering.',
    extensions: ['Enforce `note.length <= 2000` validation', 'Isolate `private/billing` sub-documents'],
    languageLabel: 'JavaScript'
  },
  {
    id: 'fb-proj-cursor-cost',
    title: 'Firestore Cost-Safe Cursor Paginator & Read Estimator',
    difficulty: 'Intermediate',
    overview: 'Simulate `startAfter` cursor pagination cleanly avoiding `offset()` read charges alongside `getCountFromServer` estimation.',
    objectives: ['Paginate strictly via `startAfter` cursors', 'Compute aggregation count savings (`Math.ceil(n / 1000)`)'],
    requiredConcepts: ['startAfter Cursors', 'getCountFromServer', 'Firestore Billing'],
    steps: ['Slice next page strictly past cursor index', 'Compute `getCountFromServer` vs full `getDocs` cost'],
    sourceCode: `const docs = ['t1', 't2', 't3', 't4', 't5'];\nconst page2 = docs.slice(2, 4); // startAfter('t2').limit(2)\nconst aggReads = Math.ceil(5000 / 1000);\nconsole.log(page2.join(','), aggReads);`,
    expectedResult: 't3,t4 5',
    explanation: 'Demonstrates major Firestore egress and read-cost reductions cleanly.',
    extensions: ['Persist composite indexes in `firestore.indexes.json`', 'Serve static catalogs via CDN Data Bundles'],
    languageLabel: 'JavaScript'
  },
  {
    id: 'fb-proj-workspace-sync',
    title: 'Multi-Tenant ACL & Idempotent Cloud Sync Engine',
    difficulty: 'Advanced',
    overview: 'Combine inline workspace ACL role maps, offline pending write queues, and idempotent `eventId` Cloud Function reward deduplication.',
    objectives: ['Enforce role map permissions per action', 'Deduplicate retried Cloud Function events safely via `eventId`'],
    requiredConcepts: ['ACL Role Maps', 'Offline Queue Flush', 'Idempotent Cloud Functions'],
    steps: ['Check `owner`/`editor` map role', 'Drain pending offline events in FIFO order', 'Skip duplicate `eventId` retries cleanly'],
    sourceCode: `function syncProtectedEvent(doc, uid, eventId, seenSet, reward) {\n  const role = doc.members?.[uid];\n  if (role !== 'owner' && role !== 'editor') return 'DENIED';\n  if (seenSet.has(eventId)) return 'DUPLICATE';\n  seenSet.add(eventId);\n  doc.xp += reward;\n  return 'OK:' + doc.xp;\n}\nconst ws = { members: { u1: 'editor', u2: 'viewer' }, xp: 100 }; const seen = new Set();\nconsole.log(syncProtectedEvent(ws, 'u2', 'e1', seen, 25), syncProtectedEvent(ws, 'u1', 'e1', seen, 25), syncProtectedEvent(ws, 'u1', 'e1', seen, 25));`,
    expectedResult: 'DENIED OK:125 DUPLICATE',
    explanation: 'Unites edge Security Rule models cleanly with server-side Cloud Function idempotency.',
    extensions: ['Run automated tests in `firebase emulators:exec`', 'Enable Firestore PITR backups'],
    languageLabel: 'JavaScript'
  }
];

export const batch5FirebaseCourse = {
  modules,
  projects
};
