import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch3ReactCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('JavaScript', 'js', [
    {
      id: 'react-m1-foundations',
      title: 'Module 1: Components, Props, JSX & State Core',
      description: 'Understand React render cycles, immutable state snapshots, derived values, lists, and conditional UI cleanly.',
      topics: [
        {
          id: 'react-hello',
          title: 'React Architecture, Pure Components & State Snapshots',
          chapterTitle: 'Chapter 1: Core React Model',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['UI = f(state) pure render', 'JSX syntax & expressions', 'Functional state updater prev => prev + 1', 'Snapshot per render pass'],
          shortSummary: 'Model UI purely from state and use functional updaters `setCount(c => c + 1)` whenever multiple updates happen in one event handler.',
          whyImportant: 'Calling `setCount(count + 1)` three times in one click reads the same render snapshot and only increments once.',
          realWorldUse: 'Shopping cart steppers, optimistic upvote buttons, and batched filter updates.',
          explanation: [
            'A React component renders deterministically from its props and state (`UI = f(props, state)`). Never mutate arrays or trigger network calls directly during render.',
            'Because React batches multiple `setState` calls inside an event handler against one frozen state snapshot, pass an updater function `prev => prev + 1` whenever the next value depends on the previous one.'
          ],
          howItWorks: 'React records a queue of functional updaters `(prev) => next` for the next render pass and reduces them sequentially in order.',
          syntax: `function Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount((c) => c + 1)}>Count: {count}</button>;\n}`,
          keyRules: ['Keep render bodies pure with zero side effects.', 'Use functional updaters `prev => ...` when stacking updates in one handler.'],
          commonMistakes: ['Calling `setCount(count + 1)` three times back-to-back expecting +3.', 'Mutating `state.items.push(x)` directly instead of creating `[...state.items, x]`.'],
          terminology: [
            { term: 'Render Snapshot', definition: 'Immutable props/state values captured for a single React render invocation.' },
            { term: 'Updater Queue', definition: 'Pending functional callbacks queued by `setState(fn)` and folded sequentially before the next render.' }
          ],
          code: `function applyUpdaters(initial, updaters) {\n  return updaters.reduce((acc, fn) => fn(acc), initial);\n}\nconst afterNaiveBatch = [() => 0 + 1, () => 0 + 1].reduce((acc, fn) => fn(acc), 0);\nconst afterFunctionalBatch = applyUpdaters(0, [(c) => c + 1, (c) => c + 1, (c) => c + 1]);\nconsole.log('naive:', afterNaiveBatch, 'functional:', afterFunctionalBatch);`,
          expectedOutput: 'naive: 1 functional: 3',
          lineByLine: [
            { line: 'updaters.reduce((acc, fn) => fn(acc), initial)', explanation: 'Mirrors React sequentially draining a functional updater queue before re-rendering.' },
            { line: '[(c) => c + 1, (c) => c + 1, (c) => c + 1]', explanation: 'Each callback receives the freshest queued count instead of a stale closure value.' }
          ],
          exercise: {
            title: 'Batched Cart Stepper Reducer',
            question: 'Write `applyDeltaQueue(start, ops)` reading `start:op1,op2` from `stdin` (e.g. `2:+1,+1,-1`) and folding sequentially.',
            requirements: ['Apply each `+n` / `-n` against the running total cleanly', 'Print resulting integer count'],
            starterCode: `function applyDeltaQueue(start, ops) {\n  // TODO: reduce sequentially\n}\nconst [s, raw] = (stdin || '2:+1,+1,+1').trim().split(':');\nconsole.log(applyDeltaQueue(Number(s), raw.split(',').map(Number)));`,
            hint: 'Use `ops.reduce((acc, d) => acc + d, start)`.',
            testCases: [
              { input: '2:+1,+1,+1', expectedOutput: '5' },
              { input: '10:-3,+2', expectedOutput: '9' }
            ],
            solutionCode: `function applyDeltaQueue(start, ops) {\n  return ops.reduce((acc, d) => acc + d, start);\n}\nconst [s, raw] = (stdin || '2:+1,+1,+1').trim().split(':');\nconsole.log(applyDeltaQueue(Number(s), raw.split(',').map(Number)));`,
            solutionExplanation: 'Sequential reduction guarantees zero lost clicks during React batched state updates.'
          },
          mcqs: [
            { q: 'If `count` is `0`, what does calling `setCount(count + 1); setCount(count + 1);` inside one click produce?', opts: ['`2`', '`1`, because both calls read the exact same `count = 0` render snapshot!', '`0`', 'Infinite loop'], ans: 1, exp: 'Use `setCount(c => c + 1)` to chain pending updates reliably.' },
            { q: 'Why must React component render bodies NEVER mutate props or call `fetch` directly inline?', opts: ['Slower HTML', 'Render may run multiple times cleanly (including StrictMode double-checks); render must be pure `(props, state) => UI`!', 'Missing CSS', 'Throws CORS'], ans: 1, exp: 'Place network and subscription side effects inside `useEffect` or event handlers.' },
            { q: 'What happens if you push directly onto state (`items.push(x); setItems(items)`)?', opts: ['Deletes items', 'Same array reference causes `Object.is(prev, next) === true`, so React skips re-rendering silently!', 'Throws syntax error', 'Copies array automatically'], ans: 1, exp: 'Always replace state with a fresh copy `[...items, x]`.' },
            { q: 'Why does React StrictMode invoke component render functions twice in development?', opts: ['Bug in Vite', 'To detect impure render logic, accidental mutations, and missing effect cleanups early!', 'Doubles API quota', 'Preloads routes'], ans: 1, exp: 'Production builds render once per commit cleanly.' },
            { q: 'Which JSX expression renders `"Hi Ada"` cleanly?', opts: ['`<h1>{if (name) name}</h1>`', '`<h1>Hi {user.name}</h1>`', '`<h1>{{user.name}}</h1>`', '`<h1>%user.name%</h1>`'], ans: 1, exp: 'Single curly braces `{...}` evaluate JavaScript expressions inside JSX.' }
          ]
        },
        {
          id: 'react-derived-state',
          title: 'Derived State vs Redundant `useState` & `useMemo`',
          chapterTitle: 'Chapter 1: Core React Model',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['Computing values directly during render', 'Deleting sync useEffects', 'When useMemo helps expensive math', 'Single source of truth'],
          shortSummary: 'Compute totals, filtered arrays, and validation booleans directly during render instead of storing duplicate synchronized state.',
          whyImportant: 'Synchronizing duplicate state inside `useEffect` triggers extra double-renders and introduces stale intermediate frames.',
          realWorldUse: 'Checkout subtotals, instant search filters, badge counts, and form submit disabled checks.',
          explanation: [
            'If a value can be calculated directly from existing `props` or `state` (`items.filter(...)`), DO NOT create another `useState` + `useEffect` copy for it.',
            'Derive it inline in render in $O(n)$, reserving `useMemo` solely for genuinely expensive transforms or preserving reference equality for memoized children.'
          ],
          howItWorks: 'Computing `total` directly during the render pass guarantees UI stays 100% consistent with source state in a single pass with zero cascading effect renders.',
          syntax: `const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);\nconst visible = items.filter((x) => x.name.toLowerCase().includes(query.toLowerCase()));`,
          keyRules: ['Never store derived values in `useState` when source state already exists.', 'Avoid `useEffect` solely to copy or filter props into local state.'],
          commonMistakes: ['Putting `filteredItems` in `useState` and keeping it stale until a trailing `useEffect` runs.', 'Wrapping cheap string concatenation inside `useMemo` needlessly.'],
          terminology: [
            { term: 'Derived Value', definition: 'Output calculated purely from current props and state during render rather than stored separately.' },
            { term: 'Single Source of Truth', definition: 'Holding minimal canonical state so dependent displays never fall out of sync.' }
          ],
          code: `function computeSummary(items, query) {\n  const q = query.trim().toLowerCase();\n  const matching = items.filter((item) => item.name.toLowerCase().includes(q));\n  const total = matching.reduce((sum, item) => sum + item.price, 0);\n  return { count: matching.length, total };\n}\nconst items = [{ name: 'Keyboard', price: 80 }, { name: 'Keycap', price: 25 }, { name: 'Monitor', price: 300 }];\nconsole.log(JSON.stringify(computeSummary(items, 'key')));`,
          expectedOutput: '{"count":2,"total":105}',
          lineByLine: [
            { line: 'items.filter((item) => item.name.toLowerCase().includes(q))', explanation: 'Computes matching rows dynamically during render without duplicate state.' },
            { line: 'matching.reduce((sum, item) => sum + item.price, 0)', explanation: 'Derives subtotal cleanly from already-filtered source rows.' }
          ],
          exercise: {
            title: 'Single-Pass Cart Subtotal Deriver',
            question: 'Read `price,qty;price,qty` from `stdin` and return derived `{ count, subtotal }` JSON cleanly with zero extra state.',
            requirements: ['Sum `qty` for `count` and `price * qty` for `subtotal`', 'Print compact JSON result'],
            starterCode: `function summarize(raw) {\n  // TODO\n}\nconsole.log(JSON.stringify(summarize(stdin || '10,2;5,3')));`,
            hint: 'Split on `;`, then split each line on `,` cleanly.',
            testCases: [
              { input: '10,2;5,3', expectedOutput: '{"count":5,"subtotal":35}' },
              { input: '25,1;100,2', expectedOutput: '{"count":3,"subtotal":225}' }
            ],
            solutionCode: `function summarize(raw) {\n  const rows = raw.trim().split(';').map((r) => r.split(',').map(Number));\n  return rows.reduce((acc, [p, q]) => ({ count: acc.count + q, subtotal: acc.subtotal + p * q }), { count: 0, subtotal: 0 });\n}\nconsole.log(JSON.stringify(summarize(stdin || '10,2;5,3')));`,
            solutionExplanation: 'Computes totals purely in one render calculation without redundant state sync.'
          },
          mcqs: [
            { q: 'You already have `items` and `searchQuery` in state. How should you compute `filteredItems`?', opts: ['Store `filteredItems` in `useState` + update in `useEffect`', 'Compute `const filteredItems = items.filter(...)` directly during render!', 'Put in `window.global`', 'Use two reducers'], ans: 1, exp: 'Avoids redundant renders and guaranteed sync bugs.' },
            { q: 'Main downside of copying a `prop` directly into `useState(props.initial)` when parent updates `props.initial`?', opts: ['Compile error', '`useState` only reads its initializer argument on the very first mount—subsequent prop changes are ignored!', 'Loops forever', 'Loses types'], ans: 1, exp: 'Either lift state, derive from props, or reset via component `key`.' },
            { q: 'When does wrapping a calculation in `useMemo` actually pay off?', opts: ['Always for strings', 'Heavy array/data transformations or maintaining referential stability passed into `React.memo` children!', 'Replaces `useState`', 'Skips CSS paint'], ans: 1, exp: 'Simple math already runs faster than dependency comparisons.' },
            { q: 'Cleanest React way to reset all internal draft state inside `<EditForm userId={id} />` when switching users?', opts: ['Manually reset 8 `useState` hooks inside `useEffect`', 'Pass `key={id}` on `<EditForm key={id} userId={id} />` so React remounts clean state cleanly!', 'Refresh browser', 'Use `setTimeout`'], ans: 1, exp: 'Distinct `key` triggers automatic fresh instance initialization.' },
            { q: 'Why does React docs call "syncing derived state inside `useEffect`" an anti-pattern?', opts: ['Slow network', 'Forces a stale initial render pass followed by an extra cascading re-render on every change!', 'Fails TypeScript', 'Requires Redux'], ans: 1, exp: 'Direct render derivation runs cleanly in one frame.' }
          ]
        },
        {
          id: 'react-props-composition',
          title: 'Props, `children`, Composition & Prop Drilling Fixes',
          chapterTitle: 'Chapter 1: Core React Model',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['Readonly props contract', 'JSX children slot composition', 'Component specialization', 'Lifting vs component passing'],
          shortSummary: 'Compose flexible UI wrappers using `props.children` and named JSX slots rather than deeply nested configuration props or unnecessary Context.',
          whyImportant: 'Passing JSX elements straight as `children` or `sidebar={<Menu />}` solves many prop-drilling headaches cleanly without Context overhead.',
          realWorldUse: 'Modal shells, dashboard two-column layouts, card containers, and button icons.',
          explanation: [
            'Props are strictly read-only inputs flowing downward from parent to child components.',
            'Before creating Context for a deep wrapper like `<Layout><Sidebar /><Main user={user} /></Layout>`, notice `<Layout>` only needs `{children}` and never touches `user` at all!'
          ],
          howItWorks: 'Because `<Main user={user} />` is instantiated in the top parent scope where `user` already lives, intermediate shells pass opaque JSX element objects down unchanged.',
          syntax: `function Card({ title, actions, children }) {\n  return <section><header>{title}{actions}</header>{children}</section>;\n}`,
          keyRules: ['Never mutate received `props` objects inside child components.', 'Prefer composition (`children`, slot props) before reaching for Context.'],
          commonMistakes: ['Passing 10 boolean flags (`hasHeader`, `showFooter`) instead of composing slot JSX.', 'Mutating `props.list.sort()` directly during child render (`.sort()` mutates in place!).'],
          terminology: [
            { term: 'Component Composition', definition: 'Nesting concrete child elements cleanly via `children` or JSX props rather than configuring via flags.' },
            { term: 'Prop Drilling', definition: 'Forwarding props through multiple middle layers that do not use them directly.' }
          ],
          code: `function renderCard({ title, badge, body }) {\n  return \`[\${badge}] \${title}: \${body}\`;\n}\nconst slot = renderCard({ title: 'API Keys', badge: 'PRO', body: 'Rotate every 90 days' });\nconsole.log(slot);`,
          expectedOutput: '[PRO] API Keys: Rotate every 90 days',
          lineByLine: [
            { line: '{ title, badge, body }', explanation: 'Destructures immutable slot inputs cleanly at component boundary.' },
            { line: '`[${badge}] ${title}: ${body}`', explanation: 'Produces composed card structure purely from input slots.' }
          ],
          exercise: {
            title: 'Immutable Prop Formatter',
            question: 'Write `renderBadgeCard(title, tags)` sorting a SHALLOW COPY of `tags` cleanly (never mutating caller array!) from `stdin` (`React:hooks,jsx,dom`).',
            requirements: ['Copy `[...tags].sort()` cleanly without mutating original array', 'Print `title -> sortedTags`'],
            starterCode: `function renderBadgeCard(title, tags) {\n  // TODO: copy before sort\n}\nconst [title, raw] = (stdin || 'React:jsx,hooks,dom').trim().split(':');\nconst orig = raw.split(',');\nconsole.log(renderBadgeCard(title, orig), '| origFirst:', orig[0]);`,
            hint: 'Use `[...tags].sort().join(",")` cleanly.',
            testCases: [
              { input: 'React:jsx,hooks,dom', expectedOutput: 'React -> dom,hooks,jsx | origFirst: jsx' }
            ],
            solutionCode: `function renderBadgeCard(title, tags) {\n  return title + ' -> ' + [...tags].sort().join(',');\n}\nconst [title, raw] = (stdin || 'React:jsx,hooks,dom').trim().split(':');\nconst orig = raw.split(',');\nconsole.log(renderBadgeCard(title, orig), '| origFirst:', orig[0]);`,
            solutionExplanation: 'Clones `[...tags]` before sorting so caller prop array stays untouched.'
          },
          mcqs: [
            { q: 'Why does `props.items.sort(...)` inside a child component cause subtle React bugs?', opts: ['Syntax error', '`Array.prototype.sort()` mutates the caller array IN PLACE, violating prop immutability!', 'Slow loop', 'Breaks keys'], ans: 1, exp: 'Copy first via `[...props.items].sort()` or `.toSorted()`.' },
            { q: 'Cleanest zero-Context fix when `<Page><Layout><Sidebar><Avatar user={user} /></Sidebar></Layout></Page>` drills `user` through 3 layers?', opts: ['Global variable', 'Instantiate `<Avatar user={user} />` directly in `<Page>` and pass down via `{children}` / component composition!', 'Force reload', 'LocalStorage'], ans: 1, exp: 'Layout and Sidebar become pure wrappers unaware of `user`.' },
            { q: 'What value can `props.children` NOT safely render cleanly inside JSX?', opts: ['Strings & numbers', 'Plain unkeyed JS `{ foo: 1 }` objects (throws React error #31)!', 'Arrays of elements', '`null` / booleans'], ans: 1, exp: 'JSX skips booleans/null cleanly, renders strings/numbers/elements, and rejects raw plain objects.' },
            { q: 'Why use JSX slot props like `rightAction={<SaveBtn />}` on reusable components?', opts: ['Smaller CSS', 'Avoids brittle boolean prop explosion (`showSave`, `saveDisabled`, `saveIcon`)!', 'Bypasses state', 'Skips key'], ans: 1, exp: 'Callers control exact action buttons flexibly.' },
            { q: 'Should child components directly overwrite `props.title = "New"`?', opts: ['Yes in effects', 'Never—props are immutable snapshots owned by the parent component!', 'Only in dev', 'Allowed with memo'], ans: 1, exp: 'Signal changes upward via callback props like `onRename(next)` instead.' }
          ]
        },
        {
          id: 'react-keys-lists',
          title: 'Lists, Reconciliation & Stable `key` Identity',
          chapterTitle: 'Chapter 1: Core React Model',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['Why array index keys break state', 'Preserving DOM & input focus across sorts', 'Using database IDs cleanly', 'Clearing component subtree via key'],
          shortSummary: 'Assign unique, stable IDs as `key` props on dynamic lists so React reconciles DOM nodes and input state accurately across inserts, deletes, and sorts.',
          whyImportant: 'Using array `index` as `key` binds child component state to slot position—reordering or deleting items scrambles checkboxes and inputs!',
          realWorldUse: 'Todo lists, reorderable table rows, chat messages, and dynamic form row builders.',
          explanation: [
            'Keys help React identify which item changed, moved, or disappeared between renders during diffing.',
            'If an array is filtered or sorted while keyed by array `index`, index `0` reuses the DOM node and uncontrolled state of whichever old item used to sit at `0`.'
          ],
          howItWorks: 'React maps children by `[type, key]` across renders; matching keys preserve and move existing fiber/DOM nodes rather than mixing adjacent component state.',
          syntax: `{items.map((item) => (\n  <Row key={item.id} item={item} />\n))}`,
          keyRules: ['Use stable immutable entity IDs (`item.id`) as `key` on mutable lists.', 'Never generate `key={Math.random()}` during render—it forces full DOM destroy/recreate every frame!'],
          commonMistakes: ['`key={Math.random()}` resets scroll, wipes input focus, and destroys animations every single render.', 'Setting `key={index}` on editable/filterable lists causes wrong inputs to retain stale text.'],
          terminology: [
            { term: 'Reconciliation', definition: 'React tree-diffing pass deciding whether to update, move, mount, or unmount fibers.' },
            { term: 'Stable Key', definition: 'Consistent identifier unique among siblings across all reorders and edits.' }
          ],
          code: `function reconcileByKey(prevItems, nextItems) {\n  const prevMap = new Map(prevItems.map((x) => [x.id, x]));\n  return nextItems.map((x) => ({\n    id: x.id,\n    label: x.label,\n    preserved: prevMap.has(x.id)\n  }));\n}\nconst before = [{ id: 'a1', label: 'First' }, { id: 'b2', label: 'Second' }];\nconst after = [{ id: 'b2', label: 'Second' }, { id: 'c3', label: 'Third' }];\nconsole.log(JSON.stringify(reconcileByKey(before, after)));`,
          expectedOutput: '[{"id":"b2","label":"Second","preserved":true},{"id":"c3","label":"Third","preserved":false}]',
          lineByLine: [
            { line: 'new Map(prevItems.map((x) => [x.id, x]))', explanation: 'Matches previous rendered items strictly by stable entity key rather than slot index.' },
            { line: 'preserved: prevMap.has(x.id)', explanation: 'Moves `b2` intact without confusing it with deleted `a1` at index 0.' }
          ],
          exercise: {
            title: 'Keyed List Diff Classifier',
            question: 'Write `classifyKeys(prevIds, nextIds)` returning `{ reused, mounted }` counts cleanly (`stdin`: `a,b,c|b,c,d`).',
            requirements: ['Compare keys cleanly via `Set`', 'Output reused & newly mounted key counts'],
            starterCode: `function classifyKeys(prevIds, nextIds) {\n  // TODO\n}\nconst [p, n] = (stdin || 'a,b,c|b,c,d').trim().split('|');\nconsole.log(JSON.stringify(classifyKeys(p.split(','), n.split(','))));`,
            hint: 'Build `const prev = new Set(prevIds)` and count `nextIds` membership.',
            testCases: [
              { input: 'a,b,c|b,c,d', expectedOutput: '{"reused":2,"mounted":1}' },
              { input: 'x,y|z', expectedOutput: '{"reused":0,"mounted":1}' }
            ],
            solutionCode: `function classifyKeys(prevIds, nextIds) {\n  const prev = new Set(prevIds);\n  let reused = 0, mounted = 0;\n  for (const k of nextIds) prev.has(k) ? reused++ : mounted++;\n  return { reused, mounted };\n}\nconst [p, n] = (stdin || 'a,b,c|b,c,d').trim().split('|');\nconsole.log(JSON.stringify(classifyKeys(p.split(','), n.split(','))));`,
            solutionExplanation: 'Demonstrates exact React reconciliation matching by unique sibling key.'
          },
          mcqs: [
            { q: 'What breaks IMMEDIATELY if you write `key={Math.random()}` inside `.map()`?', opts: ['TypeScript crash', 'Every render treats all rows as brand-new elements—unmounting DOM nodes, killing input focus, and losing state!', 'Duplicate CSS', 'Loops infinitely'], ans: 1, exp: 'Never allocate random keys per render pass.' },
            { q: 'When is `key={index}` strictly acceptable in React?', opts: ['Todo lists with delete', 'Static read-only lists that are NEVER filtered, inserted at top, or reordered AND have no child local state!', 'Editable table rows', 'Always bad'], ans: 1, exp: 'Any mutation/reorder makes index keys hazardous.' },
            { q: 'Why does keying `<Checkout key={orderId} />` reset nested state automatically when `orderId` changes?', opts: ['Deletes CSS', 'Different key unmounts the old instance and mounts a clean fresh instance cleanly!', 'Calls `useMemo`', 'Runs twice'], ans: 1, exp: 'Intentional key changes cleanly reset subtree state.' },
            { q: 'Can two items in DIFFERENT `<section>` parent lists safely use `key="row-1"`?', opts: ['No, global uniqueness required', 'Yes! Keys only need to be unique among immediate siblings inside the same array!', 'Only in dev', 'Throws error'], ans: 1, exp: 'Uniqueness is scoped per sibling list.' },
            { q: 'Are `props.key` readable inside the child component body (`function Row({ key })`)?', opts: ['Yes', 'No—React reserves `key` internally and strips it before passing `props` down!', 'Only in classes', 'As numeric string'], ans: 1, exp: 'Pass a separate prop like `id={item.id}` if the child needs the ID.' }
          ]
        },
        {
          id: 'react-conditional-events',
          title: 'Conditional Rendering Traps & Synthetic Event Delegation',
          chapterTitle: 'Chapter 1: Core React Model',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['Why {count && <Badge />} renders 0', 'Boolean coercion !!count', 'Root delegation & stopPropagation', 'Passing typed event handlers'],
          shortSummary: 'Guard JSX logical short-circuits with booleans (`count > 0 && ...`) so `0` never leaks into the UI, and wire clean event delegation.',
          whyImportant: 'In JavaScript, `0 && <Comp />` evaluates to `0`, which React faithfully renders as literal text `"0"` on screen!',
          realWorldUse: 'Unread notification badges, modal backdrop `stopPropagation`, and inline conditional banners.',
          explanation: [
            'React omits `false`, `null`, and `undefined` cleanly in JSX—but renders numeric `0` as visible text!',
            'Always convert numeric conditions explicitly (`count > 0 && <Badge />` or ternary `count > 0 ? <Badge /> : null`).'
          ],
          howItWorks: 'JSX compiles directly to JS function calls; `{expr}` renders whatever value JavaScript evaluates, making falsy `0` and `""` behave differently from `false`.',
          syntax: `{unreadCount > 0 ? <Badge count={unreadCount} /> : null}`,
          keyRules: ['Never place raw numbers on the left side of JSX `&&`.', 'Pass handler references `onClick={handleClick}` instead of invoking `handleClick()` during render.'],
          commonMistakes: ['`{items.length && <List />}` printing `"0"` when empty.', '`onClick={removeItem(id)}` firing during render and triggering infinite loops if it updates state!'],
          terminology: [
            { term: 'Falsy Zero Pitfall', definition: 'JavaScript returning `0` from `0 && expr`, rendered visibly by JSX unlike `false`/`null`.' },
            { term: 'Event Delegation', definition: 'React attaching single root listeners and synthesizing normalized bubbling events efficiently.' }
          ],
          code: `function renderUnread(count) {\n  const buggy = count && '[Badge]';\n  const safe = count > 0 ? '[Badge]' : null;\n  return { buggy, safe };\n}\nconsole.log(JSON.stringify(renderUnread(0)));\nconsole.log(JSON.stringify(renderUnread(3)));`,
          expectedOutput: '{"buggy":0,"safe":null}\n{"buggy":"[Badge]","safe":"[Badge]"}',
          lineByLine: [
            { line: "const buggy = count && '[Badge]'", explanation: 'Demonstrates `0 && ...` leaking numeric `0` instead of omitting content.' },
            { line: "count > 0 ? '[Badge]' : null", explanation: 'Returns clean boolean guard / `null` when zero.' }
          ],
          exercise: {
            title: 'Zero-Safe Conditional Renderer',
            question: 'Write `formatBadge(n)` reading `n` from `stdin` and returning `"EMPTY"` when `n <= 0` else `"BADGE:" + n`.',
            requirements: ['Avoid raw `n && ...` zero leak', 'Return exact expected label'],
            starterCode: `function formatBadge(n) {\n  // TODO\n}\nconsole.log(formatBadge(Number((stdin || '0').trim())));`,
            hint: "Return `n > 0 ? 'BADGE:' + n : 'EMPTY'` cleanly.",
            testCases: [
              { input: '0', expectedOutput: 'EMPTY' },
              { input: '4', expectedOutput: 'BADGE:4' }
            ],
            solutionCode: `function formatBadge(n) {\n  return n > 0 ? 'BADGE:' + n : 'EMPTY';\n}\nconsole.log(formatBadge(Number((stdin || '0').trim())));`,
            solutionExplanation: 'Explicit boolean check prevents numeric `0` from leaking into rendered JSX output.'
          },
          mcqs: [
            { q: 'What appears in the DOM if `count === 0` inside `<div>{count && <span>items</span>}</div>`?', opts: ['Empty `<div>`', 'Literal text `"0"`!', 'Throws runtime error', 'Renders `null`'], ans: 1, exp: 'Always write `count > 0 && ...` or `Boolean(count) && ...`.' },
            { q: 'Why does `onClick={deleteUser(id)}` crash with "Too many re-renders"?', opts: ['Missing key', 'Calling `deleteUser(id)` immediately executes during RENDER instead of passing `() => deleteUser(id)` as a callback!', 'CSS overlap', 'Missing memo'], ans: 1, exp: 'Wrap argument calls in an arrow function `() => deleteUser(id)`.' },
            { q: 'How do you prevent clicking an inner modal card from closing its backdrop `onClick`?', opts: ['Use `preventDefault`', 'Call `e.stopPropagation()` inside the inner dialog container click handler!', 'Set `disabled`', 'Remove z-index'], ans: 1, exp: 'Stops event bubbling cleanly before reaching backdrop.' },
            { q: 'Why did React 17+ move delegated event listeners onto the React root container instead of `document`?', opts: ['Blocks forms', 'Enables smooth micro-frontends and multiple nested React roots without event-stopping conflicts!', 'Smaller SVG', 'Faster CSS'], ans: 1, exp: 'Isolated root delegation prevents cross-version interference.' },
            { q: 'What does `e.preventDefault()` stop inside `<form onSubmit={handleSubmit}>`?', opts: ['State updates', 'Full-page browser reload and URL query reload triggered by default HTML form submission!', 'Child renders', 'Keyboard focus'], ans: 1, exp: 'Essential in single-page React form handlers.' }
          ]
        },
        {
          id: 'react-forms-controlled',
          title: 'Controlled vs Uncontrolled Inputs & Form Validation',
          chapterTitle: 'Chapter 1: Core React Model',
          difficulty: 'Beginner',
          estimatedMinutes: 20,
          subtopics: ['Single-source value + onChange', 'Computed field [name]: value', 'Uncontrolled FormData reads', 'Dirty/touched inline errors'],
          shortSummary: 'Choose controlled inputs when instant validation or formatting is needed, and clean `FormData` uncontrolled reads for lightweight submit-only forms.',
          whyImportant: 'Switching an `<input value={val}>` from `undefined` to a string triggers React warnings; uncontrolled vs controlled boundaries keep forms crisp.',
          realWorldUse: 'Multi-field sign-up flows, credit card mask inputs, filter toolbars, and checkout forms.',
          explanation: [
            'Controlled inputs (`value={email} onChange={e => setEmail(e.target.value)}`) keep state in React on every keystroke so submit buttons enable dynamically.',
            'For multi-field forms without per-keystroke UI formatting, native `<form onSubmit>` + `new FormData(e.currentTarget)` avoids dozens of boilerplate `useState` calls.'
          ],
          howItWorks: 'Computed key `[e.target.name]: e.target.value` updates one form object state dynamically using immutable object spread.',
          syntax: `setForm((prev) => ({ ...prev, [name]: value }));`,
          keyRules: ['Always initialize controlled state to `""`, never `undefined`.', 'Validate cleanly on blur/submit before marking errors loudly.'],
          commonMistakes: ['Passing `value={user.name}` when `user.name` starts `undefined` causes uncontrolled->controlled warning.', 'Omitting `name` attribute breaks `new FormData(form)` extraction silently.'],
          terminology: [
            { term: 'Controlled Input', definition: 'Form control whose visual value is explicitly driven by React state via `value` + `onChange`.' },
            { term: 'FormData API', definition: 'Browser form reader collecting named `<input>`/`<select>` values cleanly on submit without keystroke state.' }
          ],
          code: `function validateSignup({ email, password }) {\n  const errors = {};\n  if (!email.includes('@')) errors.email = 'Invalid email';\n  if (password.length < 8) errors.password = 'Min 8 chars';\n  return { valid: Object.keys(errors).length === 0, errors };\n}\nconsole.log(JSON.stringify(validateSignup({ email: 'bad', password: '123' })));\nconsole.log(JSON.stringify(validateSignup({ email: 'dev@app.io', password: 'secret123' })));`,
          expectedOutput: '{"valid":false,"errors":{"email":"Invalid email","password":"Min 8 chars"}}\n{"valid":true,"errors":{}}',
          lineByLine: [
            { line: "if (!email.includes('@'))", explanation: 'Runs pure schema-like validation directly on controlled form state.' },
            { line: 'Object.keys(errors).length === 0', explanation: 'Derives overall submit readiness cleanly without duplicate boolean state.' }
          ],
          exercise: {
            title: 'Immutable Multi-Field Form Updater',
            question: 'Read `field=value` from `stdin` (`email=ada@dev.io`), merge cleanly into `{ name: "Ada", email: "" }` without mutating input, and print JSON.',
            requirements: ['Return a brand-new merged state object', 'Use computed property syntax `[field]: val`'],
            starterCode: `function patchField(state, field, val) {\n  // TODO\n}\nconst [k, v] = (stdin || 'email=ada@dev.io').trim().split('=');\nconsole.log(JSON.stringify(patchField({ name: 'Ada', email: '' }, k, v)));`,
            hint: 'Return `{ ...state, [field]: val }`.',
            testCases: [
              { input: 'email=ada@dev.io', expectedOutput: '{"name":"Ada","email":"ada@dev.io"}' }
            ],
            solutionCode: `function patchField(state, field, val) {\n  return { ...state, [field]: val };\n}\nconst [k, v] = (stdin || 'email=ada@dev.io').trim().split('=');\nconsole.log(JSON.stringify(patchField({ name: 'Ada', email: '' }, k, v)));`,
            solutionExplanation: 'Preserves previous fields cleanly while patching one named field immutably.'
          },
          mcqs: [
            { q: 'Why does React warn: "A component is changing an uncontrolled input to be controlled"?', opts: ['Missing submit button', '`value` started as `undefined` on first render and later changed to a string like `"a"`!', 'Wrong CSS', 'Missing key'], ans: 1, exp: 'Initialize string controlled states cleanly with `""` or `prop ?? ""`.' },
            { q: 'Cleanest way to handle a 12-field contact form without instant keystroke dependencies?', opts: ['12 separate `useState` hooks', 'Uncontrolled inputs with `name="..."` attributes read via `new FormData(e.currentTarget)` inside `onSubmit`!', 'Global CSS', 'DOM `getElementById`'], ans: 1, exp: 'Zero per-keystroke re-renders with minimal boilerplate.' },
            { q: 'What does `setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))` require on every `<input>`?', opts: ['Unique `class`', 'Matching `name="..."` attribute matching form state keys!', 'Inline style', '`tabIndex`'], ans: 1, exp: 'Links DOM target `name` cleanly to computed state keys.' },
            { q: 'Why disable or guard submit cleanly with an `isSubmitting` flag while async requests are in flight?', opts: ['Saves RAM', 'Prevents accidental duplicate double-clicks charging or submitting records twice!', 'Speeds network', 'Clears input'], ans: 1, exp: 'Crucial production guard on payment and creation forms.' },
            { q: 'How do you reset an uncontrolled form cleanly right after successful POST?', opts: ['Reload page', 'Call `e.currentTarget.reset()`!', 'Pass `key={null}`', 'Mutate refs'], ans: 1, exp: 'Native form `.reset()` restores every child input to its `defaultValue` cleanly.' }
          ]
        }
      ]
    },
    {
      id: 'react-m2-effects-refs-state',
      title: 'Module 2: Effects, Refs, Reducers & Context',
      description: 'Master Effect lifecycle & cleanups, AbortController races, useRef escape hatches, useReducer state machines, and scoped Context.',
      topics: [
        {
          id: 'react-effects-cleanup',
          title: '`useEffect` Synchronization, Dependencies & Cleanup',
          chapterTitle: 'Chapter 2: Effects & Lifecycle Sync',
          difficulty: 'Intermediate',
          estimatedMinutes: 22,
          subtopics: ['Setup + teardown symmetry', 'Honest dependency arrays', 'AbortController race protection', 'StrictMode double-invoke check'],
          shortSummary: 'Treat `useEffect` strictly as synchronization with external systems—always return a cleanup function that aborts stale fetches or removes timers.',
          whyImportant: 'Un-cleaned timers, event listeners, and racing async fetches cause memory leaks and outdated results overwriting newer UI!',
          realWorldUse: 'Typeahead search cancellation, WebSocket teardown, keyboard shortcut binding, and chart library cleanup.',
          explanation: [
            'Every `useEffect` models a setup/cleanup pair: before re-running for new dependencies—and on unmount—React invokes your returned cleanup callback.',
            'When fetching asynchronously inside `useEffect`, create `const controller = new AbortController()` and abort inside cleanup so slow earlier responses never overwrite fast later ones.'
          ],
          howItWorks: 'React checks dependency values with `Object.is`; when any dependency differs cleanly after commit, it runs the old effect cleanup first, then the new setup.',
          syntax: `useEffect(() => {\n  const ac = new AbortController();\n  fetch('/api?q=' + q, { signal: ac.signal }).catch(() => {});\n  return () => ac.abort();\n}, [q]);`,
          keyRules: ['Include every reactive value read inside the effect in its dependency array.', 'Always return a cleanup callback for listeners, timers, subscriptions, or fetches.'],
          commonMistakes: ['Silencing ESLint exhaustive-deps warnings instead of fixing stale closures.', 'Writing `useEffect(async () => ...)` directly (effects cannot return a Promise—define an inner `async` fn cleanly!).'],
          terminology: [
            { term: 'Cleanup Function', definition: 'Optional function returned by `useEffect` invoked before re-running or unmounting.' },
            { term: 'Stale Closure', definition: 'Effect callback capturing outdated prop/state variables from an old render because dependencies were omitted.' }
          ],
          code: `function runEffectLifecycle(queries) {\n  const log = [];\n  let activeCleanup = null;\n  for (const q of queries) {\n    if (activeCleanup) activeCleanup();\n    log.push('setup:' + q);\n    activeCleanup = () => log.push('cleanup:' + q);\n  }\n  if (activeCleanup) activeCleanup();\n  return log;\n}\nconsole.log(runEffectLifecycle(['re', 'react']).join(' -> '));`,
          expectedOutput: 'setup:re -> cleanup:re -> setup:react -> cleanup:react',
          lineByLine: [
            { line: 'if (activeCleanup) activeCleanup()', explanation: 'React cleans up the previous render effect cleanly BEFORE running the new dependency effect.' },
            { line: "activeCleanup = () => log.push('cleanup:' + q)", explanation: 'Tears down listeners, intervals, or `AbortController` on re-run and final unmount.' }
          ],
          exercise: {
            title: 'Cancel-Safe Async Race Guard',
            question: 'Write `resolveSafeResults(responses)` returning only results where `aborted === false`, parsing `id:aborted` pairs from `stdin` (`1:true,2:false`).',
            requirements: ['Filter out aborted fetch resolutions cleanly', 'Print winning surviving IDs joined cleanly'],
            starterCode: `function resolveSafeResults(raw) {\n  // TODO\n}\nconsole.log(resolveSafeResults(stdin || '1:true,2:false'));`,
            hint: "Split by `,`, then `:`, keeping items where flag `=== 'false'`.",
            testCases: [
              { input: '1:true,2:false', expectedOutput: '2' },
              { input: '10:true,11:true,12:false', expectedOutput: '12' }
            ],
            solutionCode: `function resolveSafeResults(raw) {\n  return raw.trim().split(',').map((s) => s.split(':')).filter(([, aborted]) => aborted === 'false').map(([id]) => id).join(',');\n}\nconsole.log(resolveSafeResults(stdin || '1:true,2:false'));`,
            solutionExplanation: 'Prevents stale cancelled fetches from overwriting newer UI query results.'
          },
          mcqs: [
            { q: 'Why does `useEffect(async () => { ... }, [])` trigger a React error/warning?', opts: ['`async` forbidden in JS', 'An `async` function implicitly returns a Promise instead of `undefined` or a synchronous cleanup `() => void`!', 'Skips dependencies', 'Runs twice in prod'], ans: 1, exp: 'Define `async function load() { ... }` inside the synchronous effect body cleanly.' },
            { q: 'Exact order React runs callbacks when `userId` changes from `1` to `2`?', opts: ['Setup 2 -> Cleanup 1', 'Cleanup 1 runs FIRST, followed by Setup 2 cleanly!', 'Only Setup 2', 'Unmount whole app'], ans: 1, exp: 'Always cleans up previous subscription before binding the new one.' },
            { q: 'What happens if you pass NO dependency array (`useEffect(fn)`) at all?', opts: ['Runs once', 'Runs after EVERY single render cleanly (often hurting performance if forgotten)!', 'Never runs', 'Compile error'], ans: 1, exp: 'Use `[]` for mount-only sync or explicit `[deps]` cleanly.' },
            { q: 'Why is suppressing `react-hooks/exhaustive-deps` dangerous?', opts: ['Linter slows builds', 'Your effect captures stale variables from past renders or omits needed cleanups!', 'Disables JSX', 'Skips SSR'], ans: 1, exp: 'Fix via functional updaters `c => c + 1`, `useReducer`, or moving stable logic outside render.' },
            { q: 'How do you fix a `setInterval` inside `useEffect` reading stale `count === 0` forever?', opts: ['Add global var', 'Use functional updater `setCount(c => c + 1)` inside the interval so `count` is no longer a dependency!', 'Skip `clearInterval`', 'Force reload'], ans: 1, exp: 'Removes `count` cleanly without tearing down/restarting the interval every tick.' }
          ]
        },
        {
          id: 'react-useref-dom',
          title: '`useRef`, Imperative DOM Access & `useImperativeHandle`',
          chapterTitle: 'Chapter 2: Effects & Lifecycle Sync',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Mutable box without re-render', 'DOM focus/scroll refs', 'Forwarding ref props (React 19)', 'Limiting surface via useImperativeHandle'],
          shortSummary: 'Hold mutable instance values (`timerId`, previous metrics) or DOM references cleanly across renders via `useRef` without triggering re-renders.',
          whyImportant: 'Modifying `ref.current` never schedules a UI render—and reading visual text directly via `useState` for timer IDs wastes render cycles.',
          realWorldUse: 'Auto-focusing search inputs, cancelling debounce timer IDs, video `<video>.play()`, and canvas handles.',
          explanation: [
            '`useRef(initial)` returns `{ current: initial }`, preserving the exact same mutable object across every render without firing re-renders on updates.',
            'Never read or write DOM `.current` layout values arbitrarily during render—access DOM refs cleanly inside event handlers or `useEffect`/`useLayoutEffect`.'
          ],
          howItWorks: 'React attaches `ref` onto its fiber node after commit phase (`commitMutationEffects`), updating `ref.current = domNode` cleanly (and back to `null` on unmount).',
          syntax: `const inputRef = useRef(null);\n// Inside handler:\ninputRef.current?.focus();`,
          keyRules: ['Do NOT use `ref.current` for visual UI values that should update rendered JSX—use `useState`!', 'Expose narrow imperative APIs cleanly via `useImperativeHandle` when building component libraries.'],
          commonMistakes: ['Reading `inputRef.current` during initial render before commit (it starts `null`!).', 'Trying to increment a displayed click counter using `ref.current++`—UI stays stuck cleanly at 0!'],
          terminology: [
            { term: 'useRef', definition: 'Persistent mutable container `{ current }` surviving across renders without causing re-renders.' },
            { term: 'useImperativeHandle', definition: 'Restricts parent ref access exclusively to explicit safe methods like `.focus()` or `.reset()`.' }
          ],
          code: `function createRefBox(initial) { return { current: initial }; }\nconst timerRef = createRefBox(null);\nlet renderCount = 0;\ntimerRef.current = 42;\ntimerRef.current = 99;\nconsole.log('timerId:', timerRef.current, 'extraRendersTriggered:', renderCount);`,
          expectedOutput: 'timerId: 99 extraRendersTriggered: 0',
          lineByLine: [
            { line: 'timerRef.current = 99', explanation: 'Mutates timer/instance handle cleanly across renders with zero DOM diff overhead.' },
            { line: 'extraRendersTriggered: 0', explanation: 'Ref mutations never schedule unnecessary React component re-renders.' }
          ],
          exercise: {
            title: 'Render-Cycle Tracker with Latest Ref Value',
            question: 'Write `trackFocus(calls)` counting how many imperative `.focus()` calls fired vs state renders (`0`), parsing comma-separated targets from `stdin`.',
            requirements: ['Simulate ref handle invocations without adding state renders', 'Print `focused=<list> renders=0`'],
            starterCode: `function trackFocus(targets) {\n  // TODO\n}\nconsole.log(trackFocus((stdin || 'email,otp').trim().split(',')));`,
            hint: 'Keep `const ref = { current: "" }` and log each updated `.current`.',
            testCases: [
              { input: 'email,otp', expectedOutput: 'last=otp count=2 renders=0' }
            ],
            solutionCode: `function trackFocus(targets) {\n  const focusRef = { current: '' };\n  for (const t of targets) focusRef.current = t;\n  return 'last=' + focusRef.current + ' count=' + targets.length + ' renders=0';\n}\nconsole.log(trackFocus((stdin || 'email,otp').trim().split(',')));`,
            solutionExplanation: 'Imperative ref updates handle DOM/focus tracking cleanly without triggering extra UI renders.'
          },
          mcqs: [
            { q: 'Core difference between `useState` and `useRef` when updated inside an event handler?', opts: ['Identical', 'Updating `useState` triggers a re-render with updated UI; mutating `ref.current` stays silent with ZERO re-render!', 'Refs reset every render', '`useRef` only holds numbers'], ans: 1, exp: 'Use state for UI output and refs for silent handles/timers/DOM nodes.' },
            { q: 'Why is reading `myRef.current.offsetWidth` directly inside a component render function buggy?', opts: ['CSS disabled', 'During initial render the DOM node does not exist (`null`), and reading layout mid-render breaks pure rendering!', 'Slower fetch', 'Throws JSON error'], ans: 1, exp: 'Measure DOM elements inside `useLayoutEffect` or event handlers cleanly.' },
            { q: 'How does React 19 simplify passing `ref` into custom components like `<MyInput ref={r} />`?', opts: ['Removed refs', '`ref` is now accepted cleanly as an ordinary prop without needing `forwardRef` boilerplate!', 'Forces globals', 'Requires `useMemo`'], ans: 1, exp: 'Function components simply destructure `{ ref, ...props }`.' },
            { q: 'When should you wrap a component ref with `useImperativeHandle`?', opts: ['Always', 'In design systems where you want parents calling `.focus()` or `.scrollIntoView()` without exposing raw internal DOM mutations!', 'To cache fetches', 'To replace props'], ans: 1, exp: 'Preserves encapsulation over underlying DOM elements.' },
            { q: 'What happens to a callback ref `<div ref={(el) => ...}>` right when `<div>` unmounts?', opts: ['Called with `window`', 'React invokes the ref callback with `null` (or runs its returned React 19 cleanup function)!', 'Throws TypeError', 'Does nothing'], ans: 1, exp: 'Cleanly signals DOM teardown.' }
          ]
        },
        {
          id: 'react-usereducer-machines',
          title: 'Complex State Machines with `useReducer`',
          chapterTitle: 'Chapter 2: Effects & Lifecycle Sync',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Pure (state, action) => nextState', 'Impossible state prevention', 'Discriminated action payloads', 'Unit testing reducers without UI'],
          shortSummary: 'Replace fragile multi-boolean loading flags with pure `useReducer` state machines so impossible UI states become unrepresentable.',
          whyImportant: 'Having separate `isLoading`, `isError`, and `hasData` booleans allows contradictory states (`loading && error`); discriminated `status` machines prevent them completely.',
          realWorldUse: 'Multi-step checkouts, async fetch lifecycles, undo/redo stacks, and complex modal wizards.',
          explanation: [
            'A reducer is a plain deterministic JavaScript function `(state, action) => nextState` easy to unit-test outside React components completely.',
            'Represent state modes via an explicit `status` tag (`"idle" | "loading" | "success" | "error"`) instead of disconnected booleans.'
          ],
          howItWorks: 'Dispatching `{ type: "FETCH_SUCCESS", data }` runs your pure reducer synchronously and commits only valid transitions.',
          syntax: `function reducer(state, action) {\n  switch (action.type) {\n    case 'START': return { status: 'loading', data: null, error: null };\n    case 'OK': return { status: 'success', data: action.data, error: null };\n    default: return state;\n  }\n}`,
          keyRules: ['Keep reducers 100% pure—never mutate `state` directly and never call APIs inside them.', 'Model mutually exclusive UI modes with explicit status tags.'],
          commonMistakes: ['`state.count++` inside a reducer (React skips updating or corrupts strict double-invokes!).', 'Using 4 separate `useState` booleans that contradict one another.'],
          terminology: [
            { term: 'Pure Reducer', definition: 'Deterministic `(state, action) => nextState` transition function returning fresh immutable snapshots.' },
            { term: 'Impossible State', definition: 'Invalid combination (like `loading: true` AND `error: "Failed"`) avoided via single status unions.' }
          ],
          code: `function fetchReducer(state, action) {\n  switch (action.type) {\n    case 'REQUEST': return { status: 'loading', data: null, error: null };\n    case 'RESOLVE': return { status: 'success', data: action.payload, error: null };\n    case 'REJECT': return { status: 'error', data: null, error: action.error };\n    default: return state;\n  }\n}\nlet s = { status: 'idle', data: null, error: null };\ns = fetchReducer(s, { type: 'REQUEST' });\ns = fetchReducer(s, { type: 'RESOLVE', payload: 'Ready' });\nconsole.log(JSON.stringify(s));`,
          expectedOutput: '{"status":"success","data":"Ready","error":null}',
          lineByLine: [
            { line: "case 'REQUEST': return { status: 'loading', data: null, error: null };", explanation: 'Clears stale previous data/errors cleanly in one atomic transition.' },
            { line: "case 'RESOLVE': return { status: 'success', data: action.payload, error: null };", explanation: 'Guarantees `error` cannot linger alongside successful payload.' }
          ],
          exercise: {
            title: 'Checkout Step State Machine',
            question: 'Write `wizardReducer(state, action)` transitioning `"cart" -> "shipping" -> "paid"` cleanly via `"NEXT"` / `"RESET"`, executing action sequence from `stdin` (`NEXT,NEXT`).',
            requirements: ['Pure immutable state transitions', 'Support `"NEXT"` and `"RESET"` cleanly'],
            starterCode: `function wizardReducer(step, action) {\n  // TODO\n}\nconst acts = (stdin || 'NEXT,NEXT').trim().split(',');\nconsole.log(acts.reduce((s, type) => wizardReducer(s, { type }), 'cart'));`,
            hint: "Map `'cart' -> 'shipping' -> 'paid'` on `'NEXT'`, and back to `'cart'` on `'RESET'`.",
            testCases: [
              { input: 'NEXT,NEXT', expectedOutput: 'paid' },
              { input: 'NEXT,RESET', expectedOutput: 'cart' }
            ],
            solutionCode: `function wizardReducer(step, action) {\n  if (action.type === 'RESET') return 'cart';\n  if (action.type === 'NEXT') {\n    if (step === 'cart') return 'shipping';\n    if (step === 'shipping') return 'paid';\n  }\n  return step;\n}\nconst acts = (stdin || 'NEXT,NEXT').trim().split(',');\nconsole.log(acts.reduce((s, type) => wizardReducer(s, { type }), 'cart'));`,
            solutionExplanation: 'Guards wizard progression strictly through valid step transitions.'
          },
          mcqs: [
            { q: 'Why does modeling async fetch status as `"idle" | "loading" | "success" | "error"` beat 3 separate booleans?', opts: ['Faster JSON', 'Eliminates impossible contradictory combinations like `isLoading === true && error !== null`!', 'Fewer quotes', 'Skips key'], ans: 1, exp: 'Single state machine tag enforces valid UI invariants.' },
            { q: 'Why does React guarantee `dispatch` returned from `useReducer` has a STABLE identity across renders?', opts: ['Needs `useMemo`', 'React stabilizes `dispatch` internally—you can safely omit `dispatch` from `useEffect` deps cleanly!', 'Uses global window', 'Never re-runs'], ans: 1, exp: 'Ideal when passing action dispatchers deeply via Context.' },
            { q: 'What bug happens if a reducer runs `state.items.push(action.item); return state;`?', opts: ['Compiles fine', 'Mutating `state` directly keeps `Object.is(prev, next) === true` so React skips UI updates cleanly!', 'Throws parse error', 'Loops forever'], ans: 1, exp: 'Always return `{ ...state, items: [...state.items, action.item] }` cleanly.' },
            { q: 'Best practice for unit-testing complex `useReducer` business logic?', opts: ['Spin up headless Chrome', 'Import the pure `reducer(state, action)` function directly in a millisecond JS unit test!', 'Copy into HTML', 'Mock localStorage'], ans: 1, exp: 'Pure reducers test completely independently of React rendering.' },
            { q: 'What happens if `useReducer` receives an unrecognized `action.type`?', opts: ['Clears state', 'Return `state` unchanged (or throw in dev) cleanly inside the `default` branch!', 'Reloads page', 'Mounts root'], ans: 1, exp: 'Preserves existing state cleanly.' }
          ]
        },
        {
          id: 'react-context-memo',
          title: 'Context Providers, Splitting Contexts & `React.memo`',
          chapterTitle: 'Chapter 2: Effects & Lifecycle Sync',
          difficulty: 'Intermediate',
          estimatedMinutes: 22,
          subtopics: ['Avoiding provider blast radius', 'Splitting state vs dispatch Context', 'React.memo + useCallback pairing', 'Custom guard hook useAuth()'],
          shortSummary: 'Scope Context closely around shared concerns and split frequently changing values from stable dispatch actions so unrelated consumers do not thrash.',
          whyImportant: 'Putting `{ user, theme, clockTick }` into one root Context forces every single consumer in the app to re-render every time `clockTick` updates!',
          realWorldUse: 'Auth sessions, theme switches, toast queues, and multi-panel workspace contexts.',
          explanation: [
            'Whenever a Context `<Provider value={val}>` changes reference, EVERY component calling `useContext(Ctx)` re-renders—regardless of whether it reads the changed property.',
            'Split volatile values (`CartStateContext`) from stable dispatchers (`CartActionsContext`), and wrap inline object values in `useMemo` when the provider sits near root.'
          ],
          howItWorks: '`useCallback` stabilizes handler identities passed into `React.memo` children so shallow prop comparisons succeed without breaking memoization.',
          syntax: `const ctxValue = useMemo(() => ({ user, logout }), [user, logout]);\nreturn <AuthCtx.Provider value={ctxValue}>{children}</AuthCtx.Provider>;`,
          keyRules: ['Memoize provider `value={{ a, b }}` objects inside top-level providers.', 'Throw a helpful error inside custom hooks like `useAuth()` if used outside `<AuthProvider>`.'],
          commonMistakes: ['Passing a fresh un-memoized literal `value={{ state, dispatch }}` on every App render.', 'Replacing lightweight React Context everywhere with heavy third-party global stores prematurely.'],
          terminology: [
            { term: 'Context Splitting', definition: 'Separating fast-changing state from stable action dispatchers into distinct Context objects.' },
            { term: 'Shallow Comparison', definition: '`React.memo` checking `Object.is(prevProp, nextProp)` for each top-level prop.' }
          ],
          code: `function countContextRenders(consumers, changedSlice) {\n  return consumers.filter((c) => c.subscribedSlice === changedSlice).map((c) => c.name);\n}\nconst tree = [\n  { name: 'HeaderTheme', subscribedSlice: 'theme' },\n  { name: 'CartBadge', subscribedSlice: 'cart' },\n  { name: 'CheckoutTotal', subscribedSlice: 'cart' }\n];\nconsole.log('re-rendered on cart update:', countContextRenders(tree, 'cart').join(', '));`,
          expectedOutput: 're-rendered on cart update: CartBadge, CheckoutTotal',
          lineByLine: [
            { line: 'c.subscribedSlice === changedSlice', explanation: 'Illustrates why splitting `ThemeContext` and `CartContext` shields `HeaderTheme` from cart updates.' },
            { line: '.map((c) => c.name)', explanation: 'Lists strictly the subscribed consumers cleanly.' }
          ],
          exercise: {
            title: 'Memoized Provider Reference Stabilizer',
            question: 'Write `shouldBypassChild(prevProps, nextProps)` returning `true` when shallow keys match via `Object.is`, testing `a:1,b:2|a:1,b:2` from `stdin`.',
            requirements: ['Check all keys identically with `Object.is`', 'Print boolean string (`true` / `false`)'],
            starterCode: `function shouldBypassChild(prev, next) {\n  // TODO\n}\nconst [p1, p2] = (stdin || 'a:1,b:2|a:1,b:2').trim().split('|');\nconst toObj = (s) => Object.fromEntries(s.split(',').map((kv) => kv.split(':')));\nconsole.log(shouldBypassChild(toObj(p1), toObj(p2)));`,
            hint: 'Compare key lengths and every `Object.is(prev[k], next[k])`.',
            testCases: [
              { input: 'a:1,b:2|a:1,b:2', expectedOutput: 'true' },
              { input: 'a:1,b:2|a:1,b:3', expectedOutput: 'false' }
            ],
            solutionCode: `function shouldBypassChild(prev, next) {\n  const keys = Object.keys(prev);\n  if (keys.length !== Object.keys(next).length) return false;\n  return keys.every((k) => Object.is(prev[k], next[k]));\n}\nconst [p1, p2] = (stdin || 'a:1,b:2|a:1,b:2').trim().split('|');\nconst toObj = (s) => Object.fromEntries(s.split(',').map((kv) => kv.split(':')));\nconsole.log(shouldBypassChild(toObj(p1), toObj(p2)));`,
            solutionExplanation: 'Mirrors exact `React.memo` shallow equality checks on component props.'
          },
          mcqs: [
            { q: 'Why does `<ThemeCtx.Provider value={{ theme, toggle }}>` inside `<App>` force all consumers to re-render whenever `<App>` re-renders for ANY reason?', opts: ['Missing keys', 'Inline object `{ theme, toggle }` allocates a brand-new reference on every render unless wrapped in `useMemo`!', 'Browser cache miss', 'Wrong hook'], ans: 1, exp: 'Memoize `value` cleanly inside state-holding providers.' },
            { q: 'How can a button that ONLY calls `dispatch({ type: "ADD" })` avoid re-rendering whenever `cartItems` changes?', opts: ['Global DOM event', 'Consume a separate `CartDispatchContext` distinct from `CartStateContext`!', 'Use `useRef`', 'Add `useMemo`'], ans: 1, exp: '`dispatch` never changes reference, leaving write-only buttons untouched.' },
            { q: 'What happens if you pass an inline callback `onSave={() => save()}` into `<ExpensiveRow />` wrapped with `React.memo`?', opts: ['Skips render', 'Breaks `React.memo` unless `save` is wrapped in `useCallback` because `() => ...` creates a new function reference every render!', 'Compile error', 'Fast bailout'], ans: 1, exp: '`useCallback` stabilizes prop references passed into memoized children.' },
            { q: 'Why wrap `useContext(AuthCtx)` in a small helper `useAuth()` that throws when `!ctx`?', opts: ['Loads faster', 'Replaces cryptic `Cannot read properties of null` crashes with an instant descriptive error naming the missing `<AuthProvider>`!', 'Auto-logs in', 'Skips TypeScript'], ans: 1, exp: 'Surfaces developer wiring mistakes immediately.' },
            { q: 'Which hook completely removes `Provider` nesting syntax in React 19 even inside conditionals?', opts: ['`useSync()`', '`use(MyContext)`', '`readContext()`', '`useRef()`'], ans: 1, exp: 'React 19 `use(Context)` can be read cleanly inside conditionals and loops.' }
          ]
        },
        {
          id: 'react-custom-hooks',
          title: 'Custom Hooks (`useDebounce`, `useLocalStorage`, Composition)',
          chapterTitle: 'Chapter 2: Effects & Lifecycle Sync',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Hook naming & Rules of Hooks', 'Sharing stateful logic not shared state', 'useDebounce cleanup timers', 'Clean hook return APIs'],
          shortSummary: 'Extract reusable stateful behaviors (debounced search, media queries, async polling) into composable `use*` hooks while obeying strict Rules of Hooks.',
          whyImportant: 'Calling two components using `useToggle()` does NOT share state between them—custom hooks share the stateful recipe cleanly per component!',
          realWorldUse: '`useDebounce`, `useMediaQuery`, `useOnClickOutside`, and `usePagination`.',
          explanation: [
            'Custom hooks MUST begin with `use` and only call hooks at the top level—never conditionally inside `if`, `for`, or callbacks.',
            'Return clean tuples `[val, setVal]` for 2 values or named objects `{ data, error, retry }` when returning 3+ fields.'
          ],
          howItWorks: 'React matches hooks sequentially by call index inside each component fiber hook linked list; conditional hook calls shift that index and corrupt neighboring states!',
          syntax: `function useDebounce(value, delayMs = 300) {\n  const [debounced, setDebounced] = useState(value);\n  useEffect(() => { const id = setTimeout(() => setDebounced(value), delayMs); return () => clearTimeout(id); }, [value, delayMs]);\n  return debounced;\n}`,
          keyRules: ['Always obey Rules of Hooks (top-level only, React functions/hooks only).', 'Keep hooks narrowly focused—one clear behavior per hook.'],
          commonMistakes: ['Putting `if (!open) return null;` BEFORE `useState`/`useEffect` hooks cleanly crashes with "Rendered fewer hooks than previous render"!', 'Thinking a custom hook automatically broadcasts global shared state across unrelated tabs/components.'],
          terminology: [
            { term: 'Rules of Hooks', definition: 'Only call hooks at top level unconditionally and strictly inside React components or custom `use*` hooks.' },
            { term: 'Hook Index Order', definition: 'Positional linked-list slot mechanism React uses internally to pair `useState`/`useEffect` across renders.' }
          ],
          code: `function runHookSlots(hooksCalled) {\n  return hooksCalled.map((name, idx) => idx + ':' + name);\n}\nconsole.log('render1:', runHookSlots(['useState(email)', 'useEffect(sync)']).join(' | '));\nconsole.log('render2:', runHookSlots(['useState(email)', 'useEffect(sync)']).join(' | '));`,
          expectedOutput: 'render1: 0:useState(email) | 1:useEffect(sync)\nrender2: 0:useState(email) | 1:useEffect(sync)',
          lineByLine: [
            { line: "idx + ':' + name", explanation: 'Demonstrates positional slot indexing matching hooks strictly by order across renders.' },
            { line: 'runHookSlots(...)', explanation: 'Identical sequence across renders keeps component state slots aligned.' }
          ],
          exercise: {
            title: 'Hook Order Stability Validator',
            question: 'Write `hooksAligned(r1, r2)` comparing two render hook sequences cleanly (`stdin`: `state,effect|state,effect` -> `true`).',
            requirements: ['Verify lengths and element-by-element sequence match', 'Print `true` or `false`'],
            starterCode: `function hooksAligned(a, b) {\n  // TODO\n}\nconst [r1, r2] = (stdin || 'state,effect|state,effect').trim().split('|');\nconsole.log(hooksAligned(r1.split(','), r2.split(',')));`,
            hint: 'Return `a.length === b.length && a.every((x, i) => x === b[i])`.',
            testCases: [
              { input: 'state,effect|state,effect', expectedOutput: 'true' },
              { input: 'state,effect|effect', expectedOutput: 'false' }
            ],
            solutionCode: `function hooksAligned(a, b) {\n  return a.length === b.length && a.every((x, i) => x === b[i]);\n}\nconst [r1, r2] = (stdin || 'state,effect|state,effect').trim().split('|');\nconsole.log(hooksAligned(r1.split(','), r2.split(',')));`,
            solutionExplanation: 'Enforces exact positional hook invocation consistency across component renders.'
          },
          mcqs: [
            { q: 'Why does returning early (`if (!user) return null;`) BEFORE calling `useEffect` break React?', opts: ['Slow network', 'It changes the number and call-order of hooks between renders, corrupting React’s hook linked-list index!', 'Missing JSX', 'Wrong key'], ans: 1, exp: 'Place all hooks cleanly at top level BEFORE any conditional early `return`.' },
            { q: 'Does calling `useToggle()` inside both `<Menu />` and `<Modal />` synchronize their boolean states automatically?', opts: ['Yes, shared globally', 'No—custom hooks reuse stateful LOGIC cleanly; each caller gets its own independent isolated state!', 'Only in StrictMode', 'Throws conflict'], ans: 1, exp: 'Use Context or an external store if state itself must be shared.' },
            { q: 'Why do custom hooks return `{ items, loading, retry }` instead of positional 6-item arrays?', opts: ['Smaller size', 'Named destructuring ignores property order and prevents unused positional dummy commas (`[ , , , retry]`)!', 'Works in IE', 'Avoids `useMemo`'], ans: 1, exp: 'Use tuples for 2-item state pairs and objects for 3+ fields cleanly.' },
            { q: 'What happens inside `useDebounce(term, 300)` if `term` changes every 80ms while user types?', opts: ['Runs 3 timers concurrently', 'Each `useEffect` cleanup invokes `clearTimeout` on the previous timer cleanly, firing once only after a 300ms quiet pause!', 'Freezes input', 'Throws timeout'], ans: 1, exp: 'Cleanup resets the debounce timer smoothly per keystroke.' },
            { q: 'Can you call `useEffect` inside an `onClick` handler?', opts: ['Yes', 'No—Rules of Hooks forbid calling hooks inside event callbacks, loops, or nested blocks!', 'Only async', 'With memo'], ans: 1, exp: 'Execute imperative actions directly inside event handlers instead.' }
          ]
        },
        {
          id: 'react-uselayouteffect-portals',
          title: '`useLayoutEffect`, Portals & Error Boundaries',
          chapterTitle: 'Chapter 2: Effects & Lifecycle Sync',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Synchronous paint blocking in useLayoutEffect', 'Tooltip positioning without flicker', 'createPortal outside overflow:hidden', 'ErrorBoundary fallback isolation'],
          shortSummary: 'Eliminate tooltip flicker with `useLayoutEffect`, escape CSS clipping via `createPortal`, and catch tree crashes gracefully inside Error Boundaries.',
          whyImportant: 'Measuring dropdown positions inside `useEffect` paints the popup at `(0,0)` for one visible flash before jumping; `useLayoutEffect` prevents that flash.',
          realWorldUse: 'Floating popovers, full-screen modals (`document.body` portals), and crash-resilient dashboard widgets.',
          explanation: [
            '`useLayoutEffect` executes synchronously right after DOM mutation and BEFORE browser paint—use it solely for measuring DOM geometry (`getBoundingClientRect`), never data fetching.',
            '`createPortal(modal, document.body)` escapes CSS `overflow: hidden` / `transform` clipping visually while preserving React synthetic event bubbling up the React tree!'
          ],
          howItWorks: 'Error Boundaries (`componentDidCatch` / `react-error-boundary`) isolate uncaught render exceptions cleanly so one broken chart widget renders a Retry card instead of unmounting the entire page.',
          syntax: `useLayoutEffect(() => {\n  const rect = triggerRef.current.getBoundingClientRect();\n  setCoords({ top: rect.bottom + 8, left: rect.left });\n}, []);`,
          keyRules: ['Keep `useLayoutEffect` fast to avoid blocking visual browser paints.', 'Wrap isolated dashboard panels in Error Boundaries with reset keys.'],
          commonMistakes: ['Putting slow loops or API sync inside `useLayoutEffect`.', 'Assuming Error Boundaries catch `async` event errors (they only catch errors during render, lifecycle, and constructors!).'],
          terminology: [
            { term: 'useLayoutEffect', definition: 'Synchronous post-DOM-commit hook running before the browser paints pixels onto screen.' },
            { term: 'createPortal', definition: 'Mounts child DOM into an external container (e.g. `document.body`) while retaining React Context and event bubbling.' }
          ],
          code: `function positionTooltip(triggerRect, margin = 8) {\n  return { top: triggerRect.bottom + margin, left: triggerRect.left };\n}\nconsole.log('coords:', JSON.stringify(positionTooltip({ bottom: 120, left: 48 })));`,
          expectedOutput: 'coords: {"top":128,"left":48}',
          lineByLine: [
            { line: 'triggerRect.bottom + margin', explanation: 'Computes crisp screen coordinates prior to paint inside `useLayoutEffect`.' },
            { line: 'positionTooltip(...)', explanation: 'Prevents visual `(0,0)` tooltip flash before paint.' }
          ],
          exercise: {
            title: 'Error Boundary Fallback Isolator',
            question: 'Write `renderSafePanel(shouldThrow, label)` returning `"FALLBACK:" + label` when error caught else `"OK:" + label` (`stdin`: `true:RevenueChart`).',
            requirements: ['Catch thrown render error cleanly without crashing caller', 'Print deterministic fallback/ok string'],
            starterCode: `function renderSafePanel(shouldThrow, label) {\n  // TODO: try/catch boundary simulation\n}\nconst [err, lbl] = (stdin || 'true:RevenueChart').trim().split(':');\nconsole.log(renderSafePanel(err === 'true', lbl));`,
            hint: 'Wrap a throwing render call inside `try { ... } catch { return "FALLBACK:" + label; }`.',
            testCases: [
              { input: 'true:RevenueChart', expectedOutput: 'FALLBACK:RevenueChart' },
              { input: 'false:UsersCard', expectedOutput: 'OK:UsersCard' }
            ],
            solutionCode: `function renderSafePanel(shouldThrow, label) {\n  try {\n    if (shouldThrow) throw new Error('boom');\n    return 'OK:' + label;\n  } catch {\n    return 'FALLBACK:' + label;\n  }\n}\nconst [err, lbl] = (stdin || 'true:RevenueChart').trim().split(':');\nconsole.log(renderSafePanel(err === 'true', lbl));`,
            solutionExplanation: 'Isolates widget crashes into localized fallback cards instead of breaking sibling panels.'
          },
          mcqs: [
            { q: 'Why does React warn or recommend `useLayoutEffect` instead of `useEffect` when positioning a floating tooltip right after mount?', opts: ['Faster JS', '`useEffect` runs AFTER browser paint (causing 1 visible flash at 0,0); `useLayoutEffect` runs synchronously BEFORE paint!', 'Supports `async`', 'Skips SSR'], ans: 1, exp: 'Reserve `useLayoutEffect` specifically for DOM measurements/adjustments.' },
            { q: 'Which errors does a React Error Boundary NOT catch automatically?', opts: ['Child JSX throw', 'Errors thrown inside async `setTimeout`, network promises, or `onClick` event handlers (handle those with `try/catch`)!', 'Missing prop access during render', 'Nested map throws'], ans: 1, exp: 'Boundaries guard render-phase tree execution cleanly.' },
            { q: 'Even when `<Modal />` mounts into `document.body` via `createPortal`, how do React Context and `onClick` bubbling behave?', opts: ['Both stop completely', 'Both still bubble cleanly along the logical React component tree parent chain!', 'Only CSS inherits', 'Throws CORS'], ans: 1, exp: 'Portals decouple physical DOM placement from React component hierarchy.' },
            { q: 'Why does calling `useLayoutEffect` during Next.js SSR log a warning?', opts: ['Too slow', 'There is no DOM layout on the server; measure only inside client components or guard safely with `useEffect` when layout is unnecessary!', 'Syntax error', 'Fails strict types'], ans: 1, exp: 'Prefer `useEffect` unless zero-flash pre-paint DOM measurement is required.' },
            { q: 'How can `resetKeys={[selectedTab]}` on `react-error-boundary` heal broken views automatically?', opts: ['Reloads tab', 'Resets the boundary error state cleanly whenever user switches away to another `selectedTab`!', 'Clears cookies', 'Hides UI'], ans: 1, exp: 'Prevents permanent stuck fallback banners across navigation.' }
          ]
        }
      ]
    },
    {
      id: 'react-m3-hooks-patterns-perf',
      title: 'Module 3: Performance, Concurrent React & Component Patterns',
      description: 'Master React 18/19 transitions, deferred values, code-splitting, external store hooks, compound components, and performance profiling.',
      topics: [
        {
          id: 'react-performance-render',
          title: 'Preventing Re-renders: Colocating State & Composition',
          chapterTitle: 'Chapter 3: Performance & Patterns',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Push state down to leaves', 'Wrapper composition over memo', 'React DevTools Profiler flamegraphs', 'Unnecessary optimization traps'],
          shortSummary: 'Fix 80% of slow React trees by pushing fast-changing state (`hover`, `input`) down into tiny leaf components before sprinkling `useMemo` everywhere.',
          whyImportant: 'When top-level `<App>` owns `scrollY` or `mouseX`, every descendant subtree re-renders dozens of times per second unless state lives locally or wraps via `children`.',
          realWorldUse: 'Resizable IDE panels, live typing inputs next to large SVG/table previews, and drag overlays.',
          explanation: [
            'Before adding `React.memo` across 20 components, ask two simpler questions: (1) Can this fast state move down into its own child? (2) Can `<HeavyTree />` be passed as `{children}`?',
            'Always profile with React DevTools Profiler ("Highlight updates when components render" + Flamegraph commit durations) before optimizing.'
          ],
          howItWorks: 'Moving `searchInput` state into `<SearchHeader />` isolates keystrokes strictly to the search box, leaving `<CatalogGrid />` untouched without needing `memo`.',
          syntax: `function Page({ children }) {\n  const [color, setColor] = useState('#2563eb'); // only re-renders Page header, NOT children!\n  return <div style={{ borderColor: color }}>{children}</div>;\n}`,
          keyRules: ['Colocate volatile state as low in the component tree as possible.', 'Profile commit duration before refactoring readable code for micro-gains.'],
          commonMistakes: ['Putting hover/scroll/input state into global root Context.', 'Blindly wrapping every function in `useCallback` even when passing to native `<button>` elements.'],
          terminology: [
            { term: 'State Colocation', definition: 'Moving fast-updating state down to the lowest common ancestor that actually reads it.' },
            { term: 'Flamegraph Profiler', definition: 'DevTools breakdown recording why each component rendered and exact millisecond commit time.' }
          ],
          code: `function estimateAffectedNodes(totalNodes, stateDepth) {\n  return stateDepth === 'root' ? totalNodes : Math.max(1, Math.round(totalNodes * 0.1));\n}\nconsole.log('root state touches:', estimateAffectedNodes(200, 'root'));\nconsole.log('colocated leaf touches:', estimateAffectedNodes(200, 'leaf'));`,
          expectedOutput: 'root state touches: 200\ncolocated leaf touches: 20',
          lineByLine: [
            { line: "stateDepth === 'root'", explanation: 'Demonstrates full-tree reconciliation cost when top-level state changes per keystroke.' },
            { line: 'colocated leaf touches', explanation: 'Localizing state shrinks work dramatically without complex `memo` wrappers.' }
          ],
          exercise: {
            title: 'Profiler Slow-Render Budget Filter',
            question: 'Write `slowComponents(rows, budgetMs)` reading `name:ms` pairs from `stdin` (`Grid:24,Nav:2,Chart:19`) and returning comma-separated components exceeding `16` ms.',
            requirements: ['Filter items strictly `ms > 16`', 'Preserve original order or print `"none"` if empty'],
            starterCode: `function slowComponents(raw, budget = 16) {\n  // TODO\n}\nconsole.log(slowComponents(stdin || 'Grid:24,Nav:2,Chart:19'));`,
            hint: 'Map `pair.split(":")` cleanly and keep rows where `Number(ms) > budget`.',
            testCases: [
              { input: 'Grid:24,Nav:2,Chart:19', expectedOutput: 'Grid,Chart' },
              { input: 'Header:3,Footer:1', expectedOutput: 'none' }
            ],
            solutionCode: `function slowComponents(raw, budget = 16) {\n  const hits = raw.trim().split(',').map((s) => s.split(':')).filter(([, ms]) => Number(ms) > budget).map(([name]) => name);\n  return hits.length ? hits.join(',') : 'none';\n}\nconsole.log(slowComponents(stdin || 'Grid:24,Nav:2,Chart:19'));`,
            solutionExplanation: 'Targets profiling efforts specifically on components blowing a 60fps (16ms) budget.'
          },
          mcqs: [
            { q: 'Fastest architectural fix when `<App>` holds `searchBoxText` and lags while typing because `<BigTable />` re-renders underneath?', opts: ['Rewrite in assembly', 'Move `searchBoxText` state down into `<SearchBox />` (or pass `<BigTable />` as `{children}`)!', 'Add 10 timers', 'Disable typing'], ans: 1, exp: 'Zero `memo` boilerplate needed when volatile state moves out of shared ancestors!' },
            { q: 'Does wrapping `onClick={useCallback(() => setOpen(true), [])}` on a plain `<button>` improve performance?', opts: ['Massive gain', 'Almost zero—native `<button>` never bails out like `React.memo`; save `useCallback` for memoized components or hook deps!', 'Stops clicks', 'Preloads DOM'], ans: 1, exp: 'Native DOM tags already skip `React.memo` bailouts cleanly.' },
            { q: 'Why does React skip re-rendering `{children}` when wrapper `<ScrollFrame>` updates local `scrollY` state?', opts: ['CSS locks it', 'Because `{children}` element objects were created in `<ScrollFrame>`\'s parent and keep the EXACT same object reference!', 'Context caches it', 'Magic DOM'], ans: 1, exp: 'Identical element references automatically bail out cleanly.' },
            { q: 'What common mistake renders `React.memo(Table)` completely ineffective?', opts: ['Missing key', 'Passing an inline array literal `columns={[...]}` or inline style `style={{ gap: 8 }}` as props on every render!', 'Too many rows', 'Using JSX'], ans: 1, exp: 'Fresh `[]` / `{}` literals allocate new references, failing `Object.is` shallow comparison.' },
            { q: 'What frame budget does 60fps require for scripting + layout + paint combined?', opts: ['50ms', '~16.6ms total per frame!', '100ms', '200ms'], ans: 1, exp: 'Exceeding 16ms causes noticeable input lag and dropped frames.' }
          ]
        },
        {
          id: 'react-transitions-concurrent',
          title: 'Concurrent UI: `useTransition`, `useDeferredValue` & `Suspense`',
          chapterTitle: 'Chapter 3: Performance & Patterns',
          difficulty: 'Advanced',
          estimatedMinutes: 22,
          subtopics: ['Urgent keystrokes vs non-urgent filter UI', 'isPending loading indicator', 'useDeferredValue for prop-driven views', 'Suspense fallback boundaries'],
          shortSummary: 'Keep typing and clicks instantaneously responsive during expensive list filtering by marking heavy transitions non-urgent with `useTransition` and `Suspense`.',
          whyImportant: 'Without transitions, filtering 10,000 rows synchronously on every keystroke locks the cursor; concurrent rendering yields to keystrokes seamlessly.',
          realWorldUse: 'Instant command-palette filters, heavy tab switching, code previews, and route-level `Suspense` code splits.',
          explanation: [
            '`startTransition(() => setQuery(val))` tells React: update high-priority controlled input immediately, and render heavy filtered results interruptibly in the background.',
            '`useDeferredValue(query)` shines when you receive `query` as a prop and cannot wrap the caller `setQuery` in `startTransition`.'
          ],
          howItWorks: 'React schedules urgent priority lanes immediately and yields concurrent transition renders back to browser input frames whenever a newer keystroke arrives.',
          syntax: `const [isPending, startTransition] = useTransition();\nconst handleChange = (v) => { setInput(v); startTransition(() => setFilter(v)); };`,
          keyRules: ['Keep text `<input value={input}>` urgent—never wrap controlled input updates inside `startTransition`!', 'Wrap lazy routes/data loaders cleanly inside `<Suspense fallback={<Skeleton />}>`.'],
          commonMistakes: ['Putting controlled `<input value>` state inside `startTransition` causes laggy backward character glitches!', 'Creating `React.lazy()` dynamically INSIDE a component render function instead of module top level (remounts every render!).'],
          terminology: [
            { term: 'Transition Update', definition: 'Non-urgent React state update that can be interrupted cleanly by higher-priority user input.' },
            { term: 'Suspense Boundary', definition: 'Declarative React boundary catching pending lazy chunks or async promises to display smooth fallbacks.' }
          ],
          code: `function scheduleLanes(events) {\n  const urgent = events.filter((e) => e.priority === 'urgent').map((e) => e.label);\n  const transition = events.filter((e) => e.priority === 'transition').map((e) => e.label);\n  return [...urgent, ...transition];\n}\nconst queue = [\n  { priority: 'transition', label: 'filter-5k-rows' },\n  { priority: 'urgent', label: 'input-key-r' }\n];\nconsole.log('execution order:', scheduleLanes(queue).join(' -> '));`,
          expectedOutput: 'execution order: input-key-r -> filter-5k-rows',
          lineByLine: [
            { line: "e.priority === 'urgent'", explanation: 'Processes typing and click feedback cleanly ahead of heavy background re-renders.' },
            { line: '[...urgent, ...transition]', explanation: 'Mirrors React concurrent lane preemption preserving 60fps input responsiveness.' }
          ],
          exercise: {
            title: 'Deferred Query Priority Filter',
            question: 'Write `splitLaneQueue(raw)` reading `prio:name` items from `stdin` (`t:Chart,u:Input,t:List`) and sorting all `u:` urgent tasks first stably.',
            requirements: ['Preserve relative order inside each lane', 'Print comma-joined task names'],
            starterCode: `function splitLaneQueue(raw) {\n  // TODO\n}\nconsole.log(splitLaneQueue(stdin || 't:Chart,u:Input,t:List'));`,
            hint: 'Collect `u:` items first, then `t:` items cleanly.',
            testCases: [
              { input: 't:Chart,u:Input,t:List', expectedOutput: 'Input,Chart,List' }
            ],
            solutionCode: `function splitLaneQueue(raw) {\n  const items = raw.trim().split(',').map((s) => s.split(':'));\n  const u = items.filter(([p]) => p === 'u').map(([, n]) => n);\n  const t = items.filter(([p]) => p === 't').map(([, n]) => n);\n  return [...u, ...t].join(',');\n}\nconsole.log(splitLaneQueue(stdin || 't:Chart,u:Input,t:List'));`,
            solutionExplanation: 'Demonstrates lane prioritization so user keystrokes always precede heavy transition commits.'
          },
          mcqs: [
            { q: 'Why should controlled `<input value={text} />` updates NEVER sit inside `startTransition(...)`?', opts: ['Syntax error', 'Controlled input must update synchronously on every keystroke; defer only downstream `setFilterTerm` state!', 'Disables form submit', 'Clears browser history'], ans: 1, exp: 'Input state is urgent; heavy search result list is the transition.' },
            { q: 'What bug happens if you write `const Chart = React.lazy(() => import("./Chart"))` INSIDE `function Dashboard()` instead of outside at top level?', opts: ['Fast load', 'Re-creates a brand-new lazy component type on every render, throwing Suspense and destroying child state repeatedly!', 'Smaller bundle', 'Enables SSR'], ans: 1, exp: 'Always declare `React.lazy` calls at module scope cleanly.' },
            { q: 'When choose `useDeferredValue(query)` over `useTransition`?', opts: ['Always', 'When `query` arrives as a readonly prop from a parent or router whose state setter you do not control!', 'For forms', 'For animations'], ans: 1, exp: 'Lets the child defer heavy work cleanly without wrapping caller `setState`.' },
            { q: 'What boolean does `useTransition` return as its first tuple element (`const [isPending, startTransition] = useTransition()`)?', opts: ['`isError`', '`isPending` indicating a non-urgent transition render is currently processing so you can subtly dim or spin!', '`isMounted`', '`isPaused`'], ans: 1, exp: 'Lets you show smooth pending UI while keeping old view interactive.' },
            { q: 'How does `<Suspense fallback={<Spinner />}>` improve user-perceived UX during `startTransition` tab clicks?', opts: ['Shows blank screen', 'Instead of hiding already-visible tab UI behind a jarring spinner, `startTransition` keeps existing tab visible until the new suspended tab resolves!', 'Cancels CSS', 'Disables clicks'], ans: 1, exp: 'Prevents flashing loading spinners on fast tab switches.' }
          ]
        },
        {
          id: 'react-patterns-compound',
          title: 'Compound Components, Polymorphic Slots & Render Props',
          chapterTitle: 'Chapter 3: Performance & Patterns',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Implicit Context compound APIs', 'Tabs.List / Tabs.Panel symmetry', 'Headless logic hooks', 'Keyboard-ready ARIA defaults'],
          shortSummary: 'Build clean design-system widgets (`<Tabs><Tabs.List/><Tabs.Panel/></Tabs>`) via Context-backed compound components without rigid config JSON props.',
          whyImportant: 'Giant config arrays (`items={[{ title, icon, badge, customBody }]}`) break down fast; compound components let callers compose natural JSX layouts.',
          realWorldUse: 'Headless UI / Radix UI primitives, accessible Tabs, Accordions, Dropdown Menus, and Select pickers.',
          explanation: [
            'Compound components bundle a parent provider managing active state (`activeId`, `setActiveId`) alongside coordinated subcomponents sharing that Context implicitly.',
            'Because markup structure remains flexible inside JSX, callers freely insert dividers, badges, or wrappers between `<Tabs.Tab>` items cleanly.'
          ],
          howItWorks: 'The parent `<Tabs>` holds active selection state in Context; `<Tabs.Tab id="a">` compares `activeId === "a"` cleanly to emit `aria-selected` and handle click activation.',
          syntax: `<Tabs defaultValue="code">\n  <Tabs.List><Tabs.Trigger value="code">Code</Tabs.Trigger></Tabs.List>\n  <Tabs.Content value="code">...</Tabs.Content>\n</Tabs>`,
          keyRules: ['Avoid brittle `React.Children.map` cloning—prefer internal Context so deep wrappers still work cleanly.', 'Bake keyboard/ARIA defaults directly into subcomponents.'],
          commonMistakes: ['Using `React.cloneElement` which fails silently as soon as callers wrap `<Tabs.Trigger>` inside a custom `<Tooltip>`!', 'Exposing 15 unrelated styling props instead of natural JSX child slots.'],
          terminology: [
            { term: 'Compound Component', definition: 'Multi-part component family sharing implicit state through private Context.' },
            { term: 'Headless Component', definition: 'Component/hook supplying state, ARIA bindings, and keyboard behavior without locking visual CSS.' }
          ],
          code: `function createTabsEngine(defaultValue) {\n  let active = defaultValue;\n  return {\n    select(val) { active = val; },\n    triggerProps(val) { return { role: 'tab', ariaSelected: active === val }; },\n    isVisible(val) { return active === val; }\n  };\n}\nconst tabs = createTabsEngine('learn');\ntabs.select('quiz');\nconsole.log('learn:', JSON.stringify(tabs.triggerProps('learn')), 'quiz:', JSON.stringify(tabs.triggerProps('quiz')));`,
          expectedOutput: 'learn: {"role":"tab","ariaSelected":false} quiz: {"role":"tab","ariaSelected":true}',
          lineByLine: [
            { line: 'ariaSelected: active === val', explanation: 'Subcomponents read shared Context selection state automatically without manual props.' },
            { line: "tabs.select('quiz')", explanation: 'Updates shared selection atomically for both Trigger and Content subcomponents.' }
          ],
          exercise: {
            title: 'Accordion Exclusive Open State Engine',
            question: 'Write `toggleAccordion(current, clicked)` returning `null` if closing already-open `current === clicked`, else `clicked` (`stdin`: `q1:q1` -> `closed`).',
            requirements: ['Collapse when active item clicked again', 'Print active id or `"closed"`'],
            starterCode: `function toggleAccordion(current, clicked) {\n  // TODO\n}\nconst [cur, nxt] = (stdin || 'q1:q1').trim().split(':');\nconsole.log(toggleAccordion(cur === 'none' ? null : cur, nxt) || 'closed');`,
            hint: 'Return `current === clicked ? null : clicked`.',
            testCases: [
              { input: 'q1:q1', expectedOutput: 'closed' },
              { input: 'q1:q2', expectedOutput: 'q2' }
            ],
            solutionCode: `function toggleAccordion(current, clicked) {\n  return current === clicked ? null : clicked;\n}\nconst [cur, nxt] = (stdin || 'q1:q1').trim().split(':');\nconsole.log(toggleAccordion(cur === 'none' ? null : cur, nxt) || 'closed');`,
            solutionExplanation: 'Provides deterministic single-open accordion toggle behavior via shared Context.'
          },
          mcqs: [
            { q: 'Why do modern compound components (`<Tabs>`, `<Accordion>`) use React Context instead of `React.Children.map` + `cloneElement`?', opts: ['Shorter word', '`cloneElement` breaks silently when callers wrap children inside `<div>` or `<Tooltip>`; Context works at ANY nesting depth!', 'Required in TSX', 'Avoids hooks'], ans: 1, exp: 'Context decouples shared state completely from strict immediate-child DOM hierarchies.' },
            { q: 'Primary win of "Headless UI" component hooks/primitives?', opts: ['No CSS needed ever', 'Separates rock-solid keyboard/focus/ARIA behavior from styling so teams keep full Tailwind/CSS control!', 'Removes DOM', 'Smaller JSX'], ans: 1, exp: 'Accessibility + state mechanics come pre-built without imposing rigid themes.' },
            { q: 'Why support BOTH uncontrolled (`defaultValue`) AND controlled (`value` + `onValueChange`) props in reusable widgets?', opts: ['Forces Redux', 'Lets simple callers start with `defaultValue="tab1"` while advanced callers drive state externally when syncing URL/forms!', 'Twice as fast', 'Saves keys'], ans: 1, exp: 'Standard best practice across mature UI component suites.' },
            { q: 'What happens if a consumer uses `<Tabs.Trigger>` outside a `<Tabs>` root?', opts: ['Fails silently', 'Custom `useTabsContext()` guard throws a descriptive error immediately in development!', 'Uses `window`', 'Creates new `<Tabs>`'], ans: 1, exp: 'Guards component contract cleanly.' },
            { q: 'When is a Render Prop (`renderItem={(item) => ...}`) still cleanest over compound elements?', opts: ['Static headers', 'When a parent list/virtualizer computes dynamic per-row `index` / `isActive` data at render time!', 'Modals', 'Text labels'], ans: 1, exp: 'Virtualizers and tables inject row runtime data cleanly via render callbacks.' }
          ]
        },
        {
          id: 'react-external-store-sync',
          title: '`useSyncExternalStore` & External Store Subscriptions',
          chapterTitle: 'Chapter 3: Performance & Patterns',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['Browser & store tearing prevention', 'subscribe + getSnapshot contract', 'getServerSnapshot for SSR', 'Selectors & snapshot stability'],
          shortSummary: 'Subscribe cleanly to mutable browser APIs (`matchMedia`, `navigator.onLine`) and custom global stores without tearing under concurrent renders via `useSyncExternalStore`.',
          whyImportant: 'Reading mutable non-React globals inside `useEffect` risks brief "tearing" mismatches during concurrent interrupted renders; `useSyncExternalStore` guarantees tear-free consistency.',
          realWorldUse: 'Zustand/Redux internals, online/offline listeners, responsive breakpoint hooks, and cross-tab sync.',
          explanation: [
            '`useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)` takes a listener registrar, synchronous snapshot getter, and SSR default getter.',
            '`getSnapshot()` MUST return a cached immutable value—never allocate a fresh `{ online: navigator.onLine }` object inside `getSnapshot()` or React loops infinitely!'
          ],
          howItWorks: 'React checks `Object.is` on `getSnapshot()` before and during concurrent renders; if external mutations happen mid-render, React synchronously restarts cleanly.',
          syntax: `const isOnline = useSyncExternalStore(\n  (cb) => { window.addEventListener('online', cb); return () => window.removeEventListener('online', cb); },\n  () => navigator.onLine,\n  () => true\n);`,
          keyRules: ['Keep `getSnapshot()` referentially stable—never construct fresh `{}` objects or `.filter()` arrays inside it!', 'Provide `getServerSnapshot` whenever supporting SSR/Next.js to avoid hydration crashes.'],
          commonMistakes: ['Returning `store.getItems().filter(...)` directly inside `getSnapshot` triggers infinite re-renders because `filter` returns a new array every call!', 'Omitting `getServerSnapshot` throws an error during Next.js server rendering.'],
          terminology: [
            { term: 'Store Tearing', definition: 'Inconsistency where two components in one concurrent render read conflicting snapshots from a mutated external source.' },
            { term: 'Cached Snapshot', definition: 'Referentially identical state object returned across unchanged `getSnapshot()` invocations.' }
          ],
          code: `function createMiniStore(initial) {\n  let state = initial;\n  const listeners = new Set();\n  return {\n    getSnapshot: () => state,\n    subscribe: (fn) => { listeners.add(fn); return () => listeners.delete(fn); },\n    setState: (next) => { state = next; listeners.forEach((fn) => fn()); }\n  };\n}\nconst store = createMiniStore({ count: 0 });\nlet snapshots = [];\nconst unsub = store.subscribe(() => snapshots.push(store.getSnapshot().count));\nstore.setState({ count: 5 });\nstore.setState({ count: 9 });\nunsub();\nconsole.log('snapshots:', snapshots.join(','));`,
          expectedOutput: 'snapshots: 5,9',
          lineByLine: [
            { line: 'getSnapshot: () => state', explanation: 'Returns exact stable reference until `setState` replaces `state` cleanly.' },
            { line: 'return () => listeners.delete(fn)', explanation: 'Returns exact unsubscribe teardown passed cleanly by React.' }
          ],
          exercise: {
            title: 'Pub/Sub Store with Clean Unsubscribe',
            question: 'Write `simulateStore(updates)` emitting `stdin` comma-separated integers (`1,2,3`), verifying listener stops receiving updates after `unsubscribe()` on the last item.',
            requirements: ['Notify subscribed listener synchronously on updates', 'Stop notifying cleanly after unsubscribe'],
            starterCode: `function simulateStore(vals) {\n  // TODO\n}\nconsole.log(simulateStore((stdin || '1,2,3').trim().split(',').map(Number)));`,
            hint: 'Push updates while subscribed, call `unsub()` before emitting a sentinel `-1`.',
            testCases: [
              { input: '1,2,3', expectedOutput: 'seen=1,2,3' }
            ],
            solutionCode: `function simulateStore(vals) {\n  let v = 0;\n  const ls = new Set();\n  const sub = (fn) => { ls.add(fn); return () => ls.delete(fn); };\n  const seen = [];\n  const unsub = sub(() => seen.push(v));\n  for (const x of vals) { v = x; ls.forEach((f) => f()); }\n  unsub();\n  v = -999; ls.forEach((f) => f());\n  return 'seen=' + seen.join(',');\n}\nconsole.log(simulateStore((stdin || '1,2,3').trim().split(',').map(Number)));`,
            solutionExplanation: 'Confirms unsubscribe removes listener cleanly with zero leaked post-unmount reads.'
          },
          mcqs: [
            { q: 'Why does returning `() => ({ online: navigator.onLine })` inside `getSnapshot()` trigger an infinite loop crash in React?', opts: ['Missing SSR', 'Every invocation creates a new `{}` object failing `Object.is`, tricking React into thinking the store mutated mid-render!', 'Syntax error', 'Fails StrictMode only'], ans: 1, exp: '`getSnapshot` must return primitives or cached immutable references.' },
            { q: 'Purpose of the 3rd argument `getServerSnapshot` in `useSyncExternalStore(sub, getSnap, getServer)`?', opts: ['Faster CSS', 'Supplies a deterministic initial value during SSR & hydration before client browser APIs like `window` run!', 'Caches cookies', 'Replaces `useEffect`'], ans: 1, exp: 'Prevents `window is not defined` and hydration mismatches cleanly.' },
            { q: 'Exact bug prevented by `useSyncExternalStore` over manual `useEffect` store subscriptions under React 18+ concurrent rendering?', opts: ['TypeScript errors', 'UI "tearing", where different parts of one interrupted frame read old vs newly mutated store values!', 'CSS flash', 'Key errors'], ans: 1, exp: 'Ensures single tear-free state snapshot per committed frame.' },
            { q: 'What MUST the `subscribe(callback)` function return to React?', opts: ['Current state', 'An unsubscribe cleanup function removing `callback` cleanly on unmount!', 'A Promise', 'Boolean `true`'], ans: 1, exp: 'Prevents listener memory leaks.' },
            { q: 'How does Zustand avoid re-rendering unrelated subscribers cleanly?', opts: ['Reloads DOM', 'Compares slice selector outputs (`state => state.user`) cleanly and notifies only subscribers whose slice changed!', 'Global strings', 'Disables batching'], ans: 1, exp: 'Fine-grained selector equality shields unrelated views.' }
          ]
        },
        {
          id: 'react-routing-data-fetching',
          title: 'SPA Routing, Query Caching & Optimistic Updates',
          chapterTitle: 'Chapter 3: Performance & Patterns',
          difficulty: 'Intermediate',
          estimatedMinutes: 22,
          subtopics: ['Stale-while-revalidate caching', 'Race-safe query keys', 'Optimistic updates + rollback', 'URL searchParams as state'],
          shortSummary: 'Store shareable filter state cleanly inside URL query strings and execute instant optimistic likes/saves with automatic rollback on network failure.',
          whyImportant: 'Manual `useEffect` fetchers lack deduplication, caching, pagination keys, and optimistic rollbacks—producing spinners on every back-button click.',
          realWorldUse: 'TanStack Query / React Router SaaS apps, instant star/bookmark toggles, and shareable catalog URLs.',
          explanation: [
            'Persist shareable state (`?q=react&difficulty=beginner&page=2`) inside the URL rather than local `useState` so refresh, Back button, and link sharing stay intact.',
            'Optimistic UI updates state immediately on click, preserves the `previous` snapshot, and rolls back cleanly inside `.catch()` if the server rejects.'
          ],
          howItWorks: 'Keying cached query results deterministically by `["tracks", filter]` lets multiple components share one single background network fetch with zero duplicate requests.',
          syntax: `const prev = items;\nsetItems(optimisticNext);\ntry { await api.save(); } catch { setItems(prev); }`,
          keyRules: ['Store shareable filter/sort/page choices in URL `searchParams`.', 'Always save previous snapshot cleanly to roll back failed optimistic updates.'],
          commonMistakes: ['Putting URL search filters solely inside `useState` so refreshing resets all filters.', 'Performing optimistic updates without restoring `prev` on server error!'],
          terminology: [
            { term: 'Optimistic Update', definition: 'Applying expected mutation state in the UI immediately prior to server confirmation, rolling back on failure.' },
            { term: 'Query Key', definition: 'Structured cache key (e.g. `["users", page]`) deduplicating fetches and driving scoped invalidation.' }
          ],
          code: `function optimisticToggle(items, id, serverOk) {\n  const snapshot = items.map((x) => ({ ...x }));\n  const next = items.map((x) => x.id === id ? { ...x, liked: !x.liked } : x);\n  return serverOk ? { status: 'committed', items: next } : { status: 'rolled-back', items: snapshot };\n}\nconst list = [{ id: 1, liked: false }];\nconsole.log('ok:', JSON.stringify(optimisticToggle(list, 1, true)));\nconsole.log('fail:', JSON.stringify(optimisticToggle(list, 1, false)));`,
          expectedOutput: 'ok: {"status":"committed","items":[{"id":1,"liked":true}]}\nfail: {"status":"rolled-back","items":[{"id":1,"liked":false}]}',
          lineByLine: [
            { line: 'const snapshot = items.map(...)', explanation: 'Saves immutable pre-mutation snapshot cleanly before modifying UI optimistically.' },
            { line: 'serverOk ? ... : snapshot', explanation: 'Restores honest state cleanly on network rejection without corrupting UI.' }
          ],
          exercise: {
            title: 'Optimistic Like Counter with Rollback',
            question: 'Write `applyOptimisticLike(likes, serverStatus)` where `stdin` (`10:ok` or `10:err`) returns `11` on `"ok"` and rolls back to `10` on `"err"`.',
            requirements: ['Increment optimistically first', 'Roll back strictly on error status'],
            starterCode: `function applyOptimisticLike(likes, serverStatus) {\n  // TODO\n}\nconst [n, st] = (stdin || '10:err').trim().split(':');\nconsole.log(applyOptimisticLike(Number(n), st));`,
            hint: "Compute `next = likes + 1`, then return `serverStatus === 'ok' ? next : likes`.",
            testCases: [
              { input: '10:ok', expectedOutput: '11' },
              { input: '10:err', expectedOutput: '10' }
            ],
            solutionCode: `function applyOptimisticLike(likes, serverStatus) {\n  const optimistic = likes + 1;\n  return serverStatus === 'ok' ? optimistic : likes;\n}\nconst [n, st] = (stdin || '10:err').trim().split(':');\nconsole.log(applyOptimisticLike(Number(n), st));`,
            solutionExplanation: 'Preserves instant responsive clicks while guaranteeing clean rollback on API errors.'
          },
          mcqs: [
            { q: 'Why keep table page, search query, and sort order inside URL `searchParams` instead of `useState`?', opts: ['Slower load', 'Users can bookmark filtered views, refresh without losing filters, and use Browser Back/Forward naturally!', 'Saves CSS', 'Disables CORS'], ans: 1, exp: 'URL is the natural shareable state store for navigation & filters.' },
            { q: 'Essential safety requirement whenever executing an optimistic UI mutation?', opts: ['Reload page afterwards', 'Capture previous snapshot and roll back cleanly if the backend request fails!', 'Hide errors', 'Freeze buttons forever'], ans: 1, exp: 'Never leave users believing failed saves succeeded.' },
            { q: 'Big benefit of query libraries (TanStack Query / SWR) over raw `useEffect` fetch calls?', opts: ['Skips HTTP', 'Automatic request deduplication, stale-while-revalidate caching, retry backoff, and race-free cancellation!', 'Writes SQL', 'Replaces HTML'], ans: 1, exp: 'Eliminates repetitive manual cache & loading plumbing cleanly.' },
            { q: 'What happens if two sidebar widgets use the exact same query key `["me"]` simultaneously?', opts: ['Fires 2 API calls', 'Deduplicates cleanly into ONE network request and shares cached data across both consumers!', 'Throws duplicate key error', 'Renders blank'], ans: 1, exp: 'Keyed caching deduplicates concurrent mounts automatically.' },
            { q: 'When invalidating queries right after `POST /todos`, what does `invalidateQueries(["todos"])` trigger?', opts: ['Deletes local cache forever', 'Marks cached queries matching `"todos"` stale and smoothly refetches active views in the background!', 'Clears `localStorage`', 'Logs out'], ans: 1, exp: 'Synchronizes server truth cleanly across visible views.' }
          ]
        },
        {
          id: 'react-virtualization-tables',
          title: 'List Virtualization & Large Table Rendering',
          chapterTitle: 'Chapter 3: Performance & Patterns',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['Windowed overscan slicing', 'Fixed vs measured row heights', 'Zero 10,000-DOM node lockups', 'Accessible aria-rowcount'],
          shortSummary: 'Render 50,000-row tables smoothly at 60fps by computing visible scroll window slices (`start..end` + overscan) instead of mounting every DOM node.',
          whyImportant: 'Mounting 10,000 DOM rows crashes mobile memory and freezes React diffing; virtualizing renders only ~20 visible rows!',
          realWorldUse: 'Log viewers, Slack message threads, financial grids, and large code editors.',
          explanation: [
            'Virtualization calculates `[startIndex, endIndex]` mathematically from `scrollTop / rowHeight` plus small `overscan` padding above and below.',
            'Because browsers only keep ~25 `<tr>` nodes mounted regardless of dataset length, initial mount takes <5ms!'
          ],
          howItWorks: 'An inner spacer container preserves total scrollbar height (`totalCount * rowHeight`), while visible slice rows translate down via CSS `transform: translateY(startIndex * rowHeight)`.',
          syntax: `const start = Math.max(0, Math.floor(scrollTop / rowH) - overscan);\nconst end = Math.min(total - 1, Math.ceil((scrollTop + viewH) / rowH) + overscan);`,
          keyRules: ['Keep mounted slice deterministic with stable entity `key` props.', 'Add `aria-rowcount` / `aria-rowindex` when virtualizing semantic data grids so screen readers know full list size.'],
          commonMistakes: ['Keying virtualized rows by visible window slot `0..15` instead of actual item `id` causes image flashes while scrolling.', 'Virtualizing tiny 30-item lists needlessly (adds scroll/accessibility complexity without real gain).'],
          terminology: [
            { term: 'Windowing / Virtualization', definition: 'Mounting strictly visible scroll viewport rows plus tiny overscan buffer while preserving full scroll height.' },
            { term: 'Overscan', definition: 'Extra buffer rows rendered just outside viewport bounds to avoid blank whitespace flashes on fast scrolls.' }
          ],
          code: `function getVisibleWindow(scrollTop, viewportH, rowH, totalRows, overscan = 2) {\n  const rawStart = Math.floor(scrollTop / rowH);\n  const visibleCount = Math.ceil(viewportH / rowH);\n  const start = Math.max(0, rawStart - overscan);\n  const end = Math.min(totalRows - 1, rawStart + visibleCount + overscan - 1);\n  return { start, end, mountedCount: end - start + 1 };\n}\nconsole.log('window:', JSON.stringify(getVisibleWindow(2000, 400, 40, 10000, 2)));`,
          expectedOutput: 'window: {"start":48,"end":61,"mountedCount":14}',
          lineByLine: [
            { line: 'Math.floor(scrollTop / rowH)', explanation: 'Finds exact first visible row index cleanly in O(1) arithmetic.' },
            { line: 'mountedCount: end - start + 1', explanation: 'Renders only 14 DOM nodes out of 10,000 total rows!' }
          ],
          exercise: {
            title: 'O(1) Virtual Window Slicer',
            question: 'Compute `{ start, end }` from `stdin` formatted `scrollTop:viewportH:rowH:total` (`400:200:40:1000`) with `overscan = 0`.',
            requirements: ['Clamp cleanly between `0` and `total - 1`', 'Print exact JSON window bounds'],
            starterCode: `function sliceWindow(scrollTop, viewH, rowH, total) {\n  // TODO\n}\nconst [st, vh, rh, tot] = (stdin || '400:200:40:1000').trim().split(':').map(Number);\nconsole.log(JSON.stringify(sliceWindow(st, vh, rh, tot)));`,
            hint: '`start = Math.floor(scrollTop / rowH)` and `end = Math.min(total - 1, start + Math.ceil(viewH / rowH) - 1)`.',
            testCases: [
              { input: '400:200:40:1000', expectedOutput: '{"start":10,"end":14}' }
            ],
            solutionCode: `function sliceWindow(scrollTop, viewH, rowH, total) {\n  const start = Math.max(0, Math.floor(scrollTop / rowH));\n  const end = Math.min(total - 1, start + Math.ceil(viewH / rowH) - 1);\n  return { start, end };\n}\nconst [st, vh, rh, tot] = (stdin || '400:200:40:1000').trim().split(':').map(Number);\nconsole.log(JSON.stringify(sliceWindow(st, vh, rh, tot)));`,
            solutionExplanation: 'Computes exact visible virtual scroll indices cleanly in constant time.'
          },
          mcqs: [
            { q: 'Why does rendering 20,000 plain `<tr>` rows freeze mobile tabs, and how does virtualization fix it?', opts: ['JS `for` loops are slow', 'DOM nodes allocate heavy layout/paint memory; virtualization mounts only ~20 visible viewport rows!', 'Network timeouts', 'Missing CSS grid'], ans: 1, exp: 'Keeps DOM node count tiny regardless of array length.' },
            { q: 'What problem does adding `overscan: 3` rows solve during rapid wheel or touch scrolling?', opts: ['Doubles API hits', 'Pre-renders 3 buffer rows just above/below the viewport so fast scrolls do not flash blank gaps!', 'Changes font size', 'Disables scroll'], ans: 1, exp: 'Smooths scroll painting slightly ahead of viewport travel.' },
            { q: 'Why position virtualized rows using CSS `transform: translateY(offset)` instead of changing `top` spacing divs every scroll tick?', opts: ['Smaller color', '`transform` runs cleanly on the GPU compositor without re-triggering expensive full-table layout!', 'Fixes keys', 'Needed for SVG'], ans: 1, exp: 'Avoids scroll-triggered layout thrashing.' },
            { q: 'Important ARIA check when building a virtualized 5,000-row table?', opts: ['Omit `<table>`', 'Set `aria-rowcount` and per-row `aria-rowindex` cleanly so screen readers report real table size instead of "20 rows"!', 'Hide headers', 'Use `tabindex="-1"`'], ans: 1, exp: 'Preserves accurate structural metadata for assistive tech.' },
            { q: 'When should you NOT add virtualization to a list?', opts: ['Always use it', 'Small lists (<100 lightweight items), because virtualization complicates Cmd+F browser find-in-page and native scroll anchoring!', 'Infinite feeds', 'Log consoles'], ans: 1, exp: 'Reserve virtualization strictly for genuinely large collections.' }
          ]
        }
      ]
    },
    {
      id: 'react-m4-architecture-testing',
      title: 'Module 4: Modern React 19, Architecture & Testing',
      description: 'Master React 19 Actions, Server vs Client component boundaries, hydration mismatches, accessibility testing with React Testing Library, and security.',
      topics: [
        {
          id: 'react-modern-19-actions',
          title: 'React 19 Actions, `useActionState` & `useOptimistic`',
          chapterTitle: 'Chapter 4: Modern Architecture & Testing',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['Async form Actions', 'Built-in isPending tracking', 'useOptimistic temporary frames', 'Automatic rollback on settle'],
          shortSummary: 'Eliminate manual `isSubmitting`/`error` boilerplate using React 19 `useActionState` async form actions and automatic `useOptimistic` resets.',
          whyImportant: 'Classic React async forms repeat the same `try / catch / finally setIsLoading(false)` pattern everywhere; React 19 coordinates pending + rollback natively.',
          realWorldUse: 'Comment submissions, profile updates, and inline optimistic toggles.',
          explanation: [
            '`useActionState(actionFn, initialState)` binds async form handlers automatically, tracking `isPending` cleanly without manual `try/finally` toggles.',
            '`useOptimistic(serverState, updateFn)` displays temporary optimistic values strictly while the async transition is in flight—reverting cleanly once real state arrives or fails.'
          ],
          howItWorks: 'While a React Transition/Action executes, `useOptimistic` overlays the pending projection over canonical props/state cleanly until settled.',
          syntax: `const [state, submitAction, isPending] = useActionState(saveProfile, { error: null });\nreturn <form action={submitAction}><button disabled={isPending}>Save</button></form>;`,
          keyRules: ['Guard submit buttons with `disabled={isPending}` from `useActionState`.', 'Throw or return structured error objects cleanly from action functions instead of crashing UI.'],
          commonMistakes: ['Calling `addOptimistic()` outside a Transition or Action throws a React error.', 'Expecting `useOptimistic` to persist permanently—it reverts automatically back to canonical state after async finish!'],
          terminology: [
            { term: 'useActionState', definition: 'React 19 hook managing async form/action return state and pending transitions cleanly.' },
            { term: 'useOptimistic', definition: 'Transition-scoped temporary optimistic projection reverting cleanly back to authoritative server state.' }
          ],
          code: `function runActionTransition(initial, submittedName) {\n  const optimistic = submittedName;\n  const valid = submittedName.trim().length >= 2;\n  const settled = valid ? submittedName.trim() : initial;\n  return { pendingView: optimistic, settledView: settled, error: valid ? null : 'Too short' };\n}\nconsole.log(JSON.stringify(runActionTransition('Ada', 'A')));\nconsole.log(JSON.stringify(runActionTransition('Ada', 'Grace')));`,
          expectedOutput: '{"pendingView":"A","settledView":"Ada","error":"Too short"}\n{"pendingView":"Grace","settledView":"Grace","error":null}',
          lineByLine: [
            { line: 'const optimistic = submittedName', explanation: 'Shows instant pending projection while async validation/request runs.' },
            { line: 'valid ? submittedName.trim() : initial', explanation: 'Settles onto server truth or reverts cleanly when validation fails.' }
          ],
          exercise: {
            title: 'Action Validation Envelope',
            question: 'Write `handleFormAction(prev, name)` returning `{ ok: true, name }` if `name.trim().length >= 3` else `{ ok: false, name: prev, error: "MIN_3" }`.',
            requirements: ['Read `prev:name` from `stdin`', 'Return deterministic action result JSON'],
            starterCode: `function handleFormAction(prev, name) {\n  // TODO\n}\nconst [p, n] = (stdin || 'Ada:Bo').trim().split(':');\nconsole.log(JSON.stringify(handleFormAction(p, n)));`,
            hint: "Trim `name`, check `trimmed.length >= 3`, preserve `prev` on failure.",
            testCases: [
              { input: 'Ada:Bo', expectedOutput: '{"ok":false,"name":"Ada","error":"MIN_3"}' },
              { input: 'Ada:Linus', expectedOutput: '{"ok":true,"name":"Linus"}' }
            ],
            solutionCode: `function handleFormAction(prev, name) {\n  const clean = name.trim();\n  if (clean.length >= 3) return { ok: true, name: clean };\n  return { ok: false, name: prev, error: 'MIN_3' };\n}\nconst [p, n] = (stdin || 'Ada:Bo').trim().split(':');\nconsole.log(JSON.stringify(handleFormAction(p, n)));`,
            solutionExplanation: 'Models structured Action return state keeping UI intact on validation errors.'
          },
          mcqs: [
            { q: 'What happens to a value passed into `addOptimistic(tempItem)` right after the wrapping async server Action finishes (or rejects)?', opts: ['Stays frozen forever', 'React automatically discards the temporary overlay and switches smoothly to canonical props/state!', 'Refreshes browser', 'Deletes state'], ans: 1, exp: '`useOptimistic` lives strictly during active async transitions.' },
            { q: 'Three values returned by `[state, formAction, isPending] = useActionState(fn, init)`?', opts: ['Error, CSS, ref', 'Latest returned state, wrapper action for `<form action={...}>`, and boolean `isPending`!', 'State, reset, cancel', 'Data, keys, memo'], ans: 1, exp: 'Simplifies pending indicators and error handling cleanly.' },
            { q: 'Why do React 19 form `<form action={submitFn}>` handlers auto-clear uncontrolled inputs upon success?', opts: ['Deletes DOM', 'React mirrors native form resets for `<form action>` submissions automatically!', 'CSS rule', 'Clears memory'], ans: 1, exp: 'Keep controlled state only if preserving values on edit forms.' },
            { q: 'Rule enforced whenever invoking `setOptimistic(...)` manually?', opts: ['Call inside `useMemo`', 'Must execute inside an active `startTransition` or `<form action>` transition!', 'Only on arrays', 'Needs Redux'], ans: 1, exp: 'Transitions define the lifetime of optimistic snapshots.' },
            { q: 'What hook lets nested `<SubmitButton />` components read parent `<form action>` `pending` state without props?', opts: ['`useFormStatus()` (from `react-dom`)', '`useFormRef()`', '`useId()`', '`useEffect()`'], ans: 1, exp: '`useFormStatus()` reads closest ancestor `<form>` pending status cleanly.' }
          ]
        },
        {
          id: 'react-rsc-boundaries',
          title: 'Server Components vs `"use client"` Leaf Boundaries',
          chapterTitle: 'Chapter 4: Modern Architecture & Testing',
          difficulty: 'Advanced',
          estimatedMinutes: 22,
          subtopics: ['Zero-bundle Server Components', '"use client" network boundary', 'Serializable props across boundary', 'Keeping client leaves small'],
          shortSummary: 'Keep heavy Markdown parsers, database queries, and static chrome inside Server Components while pushing `"use client"` strictly down to interactive leaves.',
          whyImportant: 'Putting `"use client"` at the top `<Layout>` forces every imported library below it straight into the user browser JS bundle!',
          realWorldUse: 'Next.js App Router dashboards, docs blogs, and authenticated product views.',
          explanation: [
            'Server Components render solely on the server—never shipping component source or heavy server libraries to browser JavaScript bundles.',
            'Props crossing from Server into `"use client"` MUST be JSON/React-serializable (no functions or class instances), EXCEPT server-rendered `{children}` JSX slots!'
          ],
          howItWorks: 'The boundary works one way: Client Components CANNOT `import` Server Components directly—instead, Server Components wrap Client Components around Server `{children}`.',
          syntax: `// InteractiveShell.jsx ("use client") renders Server rendered {children} cleanly!`,
          keyRules: ['Keep `"use client"` leaves as deep and small as possible.', 'Never pass raw functions across Server -> Client props (Server Actions marked `"use server"` excluded).'],
          commonMistakes: ['Adding `"use client"` to page roots unnecessarily.', 'Importing `ServerDataCard` directly inside a `"use client"` sidebar instead of passing `<ServerDataCard />` via `{children}`.'],
          terminology: [
            { term: 'RSC Boundary', definition: 'Serialization seam introduced by `"use client"` deciding which subtrees join the client JS bundle.' },
            { term: 'Slot Composition', definition: 'Passing rendered Server Components cleanly as `{children}` props into Client wrappers.' }
          ],
          code: `function calculateBundleKB(tree) {\n  return tree.filter((node) => node.env === 'client').reduce((sum, n) => sum + n.kb, 0);\n}\nconst appNodes = [\n  { name: 'MarkdownParser', env: 'server', kb: 120 },\n  { name: 'ArticleBody', env: 'server', kb: 14 },\n  { name: 'LikeButton', env: 'client', kb: 3 }\n];\nconsole.log('browser JS bundle KB:', calculateBundleKB(appNodes));`,
          expectedOutput: 'browser JS bundle KB: 3',
          lineByLine: [
            { line: "node.env === 'client'", explanation: 'Only interactive leaf widgets and their dependencies ship to the browser.' },
            { line: 'MarkdownParser (120 KB) server', explanation: 'Heavy parsing runs once on server with 0 KB added to client JS!' }
          ],
          exercise: {
            title: 'Serializable Server->Client Prop Checker',
            question: 'Write `isSerializableProp(typeStr)` returning `true` for `"string"`, `"number"`, `"boolean"`, `"array"`, `"plainObject"`, and `false` for `"function"` or `"class"` (`stdin`: `function` -> `false`).',
            requirements: ['Reject non-serializable prop types cleanly', 'Print boolean result'],
            starterCode: `function isSerializableProp(t) {\n  // TODO\n}\nconsole.log(isSerializableProp((stdin || 'function').trim()));`,
            hint: 'Return `t !== "function" && t !== "class"`.',
            testCases: [
              { input: 'function', expectedOutput: 'false' },
              { input: 'plainObject', expectedOutput: 'true' }
            ],
            solutionCode: `function isSerializableProp(t) {\n  return t !== 'function' && t !== 'class';\n}\nconsole.log(isSerializableProp((stdin || 'function').trim()));`,
            solutionExplanation: 'Enforces serializability across the Server-to-Client component network boundary.'
          },
          mcqs: [
            { q: 'Why does marking a top-level `<Page>` with `"use client"` hurt web performance?', opts: ['Breaks CSS', 'Every imported component and helper library inside `<Page>` becomes bundled into client browser JavaScript!', 'Disables clicks', 'Stops SSR'], ans: 1, exp: 'Push `"use client"` cleanly down to tiny interactive buttons/modals.' },
            { q: 'How can a `"use client"` `<ModalWrapper>` still wrap a Server-rendered `<UserProfileFromDB />` cleanly?', opts: ['Import DB inside Client', 'Render `<ModalWrapper><UserProfileFromDB /></ModalWrapper>` inside a parent Server Component so `{children}` passes pre-rendered JSX down!', 'Copy SQL to client', 'Disable RSC'], ans: 1, exp: 'Composition lets Server trees live inside Client shells cleanly.' },
            { q: 'Which hook/API CANNOT run inside a pure React Server Component?', opts: ['`async/await db.query()`', '`useState`, `useEffect`, or `window` browser APIs!', 'JSX props', 'Tailwind classes'], ans: 1, exp: 'Server Components execute once per request with zero browser interactivity.' },
            { q: 'What happens if a Server Component tries passing `format={(x) => x.toUpperCase()}` as a prop into a Client Component?', opts: ['Serializes cleanly', 'Throws a serialization error: plain callback functions cannot cross the network boundary!', 'Turns string', 'Ignored'], ans: 1, exp: 'Pass plain data or invoke formatting directly in either layer (or pass `"use server"` actions).' },
            { q: 'What happens to React Server Component HTML output on first page load?', opts: ['Client renders blank div', 'Pre-rendered semantic HTML streams straight to browser immediately for fast FCP/SEO, while only client leaves hydrate!', 'Downloads JSON only', 'Blocks CSS'], ans: 1, exp: 'Combines fast initial SSR HTML with minimal client hydration payload.' }
          ]
        },
        {
          id: 'react-hydration-ssr',
          title: 'SSR, Hydration Mismatches & Safe `useId()`',
          chapterTitle: 'Chapter 4: Modern Architecture & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Deterministic HTML parity', 'Why Date.now()/random mismatches', 'Safe useId() ARIA wiring', 'Client-only mount gates'],
          shortSummary: 'Eliminate hydration mismatch warnings by keeping initial render output identical between Node SSR and first browser hydration via `useId()`.',
          whyImportant: 'Calling `new Date().toLocaleTimeString()` or `Math.random()` directly during render produces different server vs client text and breaks React hydration.',
          realWorldUse: 'Next.js SSR pages, localized timestamps, accessible form field IDs, and theme toggles.',
          explanation: [
            'During hydration, React matches existing server HTML against your first client render pass—any text/attribute difference causes mismatch warnings and fallback client re-renders.',
            'Use `useId()` to generate deterministic SSR-matching IDs for `<label htmlFor={id}>` instead of `Math.random()`!'
          ],
          howItWorks: '`useId()` hashes the stable component tree path (identical on server and client!) to generate clean shared IDs across hydration boundaries.',
          syntax: `const emailId = useId();\nreturn <><label htmlFor={emailId}>Email</label><input id={emailId} /></>;`,
          keyRules: ['Always use `useId()` for unique accessible label/ARIA DOM IDs instead of counters or `Math.random()`.', 'Defer browser-only reads (`window.innerWidth`, client timezone format) until inside `useEffect` or server-supplied props.'],
          commonMistakes: ['Rendering `typeof window !== "undefined" ? localStorage.getItem("k") : ""` cleanly causes immediate SSR/client DOM mismatch!', 'Calling `useId()` as a `key` in a list (keys come from data entity IDs, not `useId`!).'],
          terminology: [
            { term: 'Hydration Mismatch', definition: 'Error triggered when initial client JSX diverges from server-rendered HTML markup.' },
            { term: 'useId()', definition: 'Hook returning identical deterministic unique strings on both SSR and client hydration.' }
          ],
          code: `function checkHydrationParity(ssrHtml, clientHtml) {\n  return ssrHtml === clientHtml ? 'HYDRATION_OK' : 'MISMATCH: ' + ssrHtml + ' !== ' + clientHtml;\n}\nconsole.log(checkHydrationParity('<label for=":r1:">Name</label>', '<label for=":r1:">Name</label>'));`,
          expectedOutput: 'HYDRATION_OK',
          lineByLine: [
            { line: 'ssrHtml === clientHtml', explanation: 'React verifies initial client render HTML matches server markup identically.' },
            { line: 'for=":r1:"', explanation: '`useId()` yields identical SSR + client label IDs cleanly.' }
          ],
          exercise: {
            title: 'Hydration Diff Detector',
            question: 'Write `compareRender(ssr, client)` returning `"MATCH"` if equal else `"DIFF"` (`stdin`: `v1|v2` -> `DIFF`).',
            requirements: ['Split SSR and client render snapshots cleanly', 'Print `"MATCH"` or `"DIFF"`'],
            starterCode: `function compareRender(raw) {\n  // TODO\n}\nconsole.log(compareRender(stdin || '<span>12:00</span>|<span>12:01</span>'));`,
            hint: 'Split on `|` and strictly compare trimmed snapshots.',
            testCases: [
              { input: '<span>12:00</span>|<span>12:01</span>', expectedOutput: 'DIFF' },
              { input: '<div id="r0"></div>|<div id="r0"></div>', expectedOutput: 'MATCH' }
            ],
            solutionCode: `function compareRender(raw) {\n  const [ssr, cli] = raw.trim().split('|');\n  return ssr === cli ? 'MATCH' : 'DIFF';\n}\nconsole.log(compareRender(stdin || '<span>12:00</span>|<span>12:01</span>'));`,
            solutionExplanation: 'Models exact equality required during initial SSR-to-client hydration attachment.'
          },
          mcqs: [
            { q: 'Why does `const id = "f-" + Math.random()` inside a component cause hydration errors in Next.js/SSR?', opts: ['CSS breaks', 'Server generates one random string while client generates a different random string, breaking DOM parity!', 'Too slow', 'Disables labels'], ans: 1, exp: 'Use `useId()` for deterministic SSR-safe HTML IDs.' },
            { q: 'What causes a hydration warning when reading `localStorage.getItem("theme")` directly during first render?', opts: ['No internet', 'Server sees `null`/default while client reads `"dark"` on frame 1—defer browser storage sync into `useEffect` (or cookies on server)!', 'Wrong quotes', 'Blocks JS'], ans: 1, exp: 'First client render must match server markup cleanly.' },
            { q: 'Should you ever pass `useId()` as a `key` prop in `.map()` lists?', opts: ['Yes, best practice', 'No—React list keys must derive cleanly from stable item entity IDs (`item.id`), never `useId()`!', 'Only in modals', 'Fastest choice'], ans: 1, exp: '`useId()` is explicitly designed for HTML/ARIA IDs (`htmlFor`, `aria-describedby`).' },
            { q: 'How do you display the user’s exact local browser timezone timestamp without hydration mismatch?', opts: ['Call `new Date().toString()` inline', 'Render ISO UTC or placeholder safely on server, then format locale inside `useEffect` (or pass timezone cookie)!', 'Ignore timezone', 'Disable SSR globally'], ans: 1, exp: 'Avoids server-UTC vs client-IST mismatch flashes.' },
            { q: 'What happens to React event handlers (`onClick`) BEFORE hydration finishes on an SSR page?', opts: ['Always crash', 'HTML displays immediately, and React 18+ selective hydration prioritizes hydrating clicked components first!', 'Navigates to 404', 'Strips HTML'], ans: 1, exp: 'Selective hydration keeps user interactions responsive even on large SSR pages.' }
          ]
        },
        {
          id: 'react-testing-rtl',
          title: 'Testing Components Like a User (React Testing Library)',
          chapterTitle: 'Chapter 4: Modern Architecture & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['getByRole accessible queries', 'userEvent over fireEvent', 'Never assert internal hook state', 'Async findBy queries & MSW'],
          shortSummary: 'Test rendered behavior—not implementation details—by querying elements via semantic `getByRole` / `getByLabelText` and driving flows with `userEvent`.',
          whyImportant: 'Tests checking CSS class names or internal state variables break on every safe refactor while letting broken keyboard/button flows ship undetected.',
          realWorldUse: 'CI pull-request verification for checkout forms, auth flows, search filters, and modal interactions.',
          explanation: [
            'Prioritize user-visible and screen-reader queries: `getByRole("button", { name: /submit/i })` validates BOTH functionality AND accessibility together!',
            'Use `await user.click(btn)` from `@testing-library/user-event` over synthetic `fireEvent` because `userEvent` triggers real hover/focus/keydown/click sequences.'
          ],
          howItWorks: '`findByRole` combines `getByRole` + `waitFor` retries automatically so async state resolves cleanly without brittle `setTimeout` sleeps.',
          syntax: `await user.type(screen.getByLabelText(/email/i), 'a@b.com');\nawait user.click(screen.getByRole('button', { name: /save/i }));\nexpect(await screen.findByText(/saved/i)).toBeInTheDocument();`,
          keyRules: ['Avoid `data-testid` unless no semantic role or label exists.', 'Use `userEvent.setup()` and async `findBy*` rather than fixed sleeps.'],
          commonMistakes: ['Asserting internal variable names or enzyme `.state()` snapshots.', 'Querying elements with brittle `container.querySelector(".css-123x")`.'],
          terminology: [
            { term: 'getByRole', definition: 'Accessible query matching ARIA role and computed accessible name cleanly.' },
            { term: 'MSW (Mock Service Worker)', definition: 'Network-level API interceptor testing real `fetch` paths without mocking `fetch` globally.' }
          ],
          code: `function runMockSpec(tree, queryRole, queryName) {\n  const hit = tree.find((el) => el.role === queryRole && el.name.toLowerCase().includes(queryName.toLowerCase()));\n  if (!hit) return 'FAIL: Missing ' + queryRole + ' "' + queryName + '"';\n  return hit.disabled ? 'BLOCKED: disabled' : 'PASS: Clicked ' + hit.name;\n}\nconst dom = [{ role: 'button', name: 'Save Draft', disabled: false }];\nconsole.log(runMockSpec(dom, 'button', 'save draft'));`,
          expectedOutput: 'PASS: Clicked Save Draft',
          lineByLine: [
            { line: 'el.role === queryRole && el.name...', explanation: 'Mirrors `getByRole("button", { name: /save draft/i })` checking semantic accessibility.' },
            { line: 'hit.disabled', explanation: 'Honors disabled button semantics just like real `userEvent.click()`.' }
          ],
          exercise: {
            title: 'Semantic Query Selector Guard',
            question: 'Write `resolveQuery(role, label)` printing `"BEST_ACCESSIBLE"` for `"role"` or `"label"`, `"OK_TEXT"` for `"text"`, and `"LAST_RESORT"` for `"testid"`.',
            requirements: ['Enforce React Testing Library query priority rules', 'Read query type from `stdin`'],
            starterCode: `function resolveQuery(kind) {\n  // TODO\n}\nconsole.log(resolveQuery((stdin || 'role').trim()));`,
            hint: 'Classify `role`/`label` highest priority, then `text`, else `testid`.',
            testCases: [
              { input: 'role', expectedOutput: 'BEST_ACCESSIBLE' },
              { input: 'testid', expectedOutput: 'LAST_RESORT' }
            ],
            solutionCode: `function resolveQuery(kind) {\n  if (kind === 'role' || kind === 'label') return 'BEST_ACCESSIBLE';\n  if (kind === 'text') return 'OK_TEXT';\n  return 'LAST_RESORT';\n}\nconsole.log(resolveQuery((stdin || 'role').trim()));`,
            solutionExplanation: 'Reinforces accessible role/label queries as top testing priority over `data-testid`.'
          },
          mcqs: [
            { q: 'Why does React Testing Library recommend `getByRole("button", { name: /submit/i })` FIRST over `getByTestId("submit-btn")`?', opts: ['Shorter word', 'It simultaneously guarantees real users AND screen readers see an actual button labeled "Submit"!', 'Runs 10x faster', 'Skips DOM'], ans: 1, exp: 'Breaks immediately if someone accidentally replaces `<button>` with `<div onClick>`!' },
            { q: 'Difference between `getByText` vs `findByText` vs `queryByText`?', opts: ['Identical', '`getBy` throws immediately if missing; `queryBy` returns `null` (for asserting absence); `findBy` waits asynchronously!', '`findBy` deletes node', '`queryBy` clicks automatically'], ans: 1, exp: 'Use `expect(screen.queryByRole("alert")).not.toBeInTheDocument()` for absence checks.' },
            { q: 'Why prefer `@testing-library/user-event` over `fireEvent.click`?', opts: ['No setup', '`userEvent` dispatches realistic multi-event pointer/focus/keyboard sequences instead of single artificial DOM events!', 'Skips inputs', 'Mocks CSS'], ans: 1, exp: 'Catches disabled buttons and broken focus/keyboard tabs.' },
            { q: 'Cleanest way to test components calling `fetch("/api/users")` without fragile internal mock functions?', opts: ['Skip API tests', 'Intercept HTTP requests cleanly at the network boundary via Mock Service Worker (MSW)!', 'Hardcode inside JSX', 'Sleep 5s'], ans: 1, exp: 'Tests real serialization, error HTTP 500 states, and loading transitions.' },
            { q: 'What does `waitFor` / `findBy` make obsolete in React component tests?', opts: ['Assertions', 'Brittle `await new Promise(r => setTimeout(r, 500))` arbitrary test sleeps!', 'Roles', 'Labels'], ans: 1, exp: 'Resolves immediately once expected DOM state appears.' }
          ]
        },
        {
          id: 'react-security-xss',
          title: 'React Security: JSX Escaping, `href` Injection & CSP',
          chapterTitle: 'Chapter 4: Modern Architecture & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Automatic JSX text escaping', 'javascript: URL href pitfall', 'Sanitizing rich HTML via DOMPurify', 'Avoiding spreading untrusted {...props}'],
          shortSummary: 'Recognize that React escapes `{text}` automatically—while guarding the 3 remaining XSS gaps: dynamic `href`, `dangerouslySetInnerHTML`, and uncontrolled `{...userProps}`.',
          whyImportant: 'Even though `{bio}` escapes HTML tags safely, `<a href={userWebsite}>` STILL executes arbitrary `javascript:alert(1)` if clicked without protocol validation!',
          realWorldUse: 'User profile social links, Markdown/CMS previews, and dynamic webhook displays.',
          explanation: [
            'JSX text interpolation `{userInput}` renders text nodes cleanly and neutralizes `<script>`/`<img onerror>` automatically.',
            'ALWAYS validate user-supplied link URLs strictly for `http:` or `https:` protocol using `new URL(url)` before rendering `<a href={safeUrl}>`!'
          ],
          howItWorks: 'Strict URL parsing separates protocol metadata safely from raw string prefixes (`javascript:` or mixed-case `JaVaScRiPt:`) before assigning DOM attributes.',
          syntax: `const safeUrl = (raw) => { try { const u = new URL(raw); return ['http:', 'https:'].includes(u.protocol) ? u.href : '#'; } catch { return '#'; } };`,
          keyRules: ['Whitelist strictly `http:` / `https:` on user-provided `<a href>`.', 'Never pass raw user HTML into `dangerouslySetInnerHTML` without DOMPurify sanitization.'],
          commonMistakes: ['Checking `!url.startsWith("javascript:")` trivially bypassed by leading spaces or uppercase (`  JaVaScRiPt:`)!', 'Spreading unvalidated server JSON `{...rawJson}` onto DOM tags, injecting event handlers or `dangerouslySetInnerHTML`.'],
          terminology: [
            { term: 'Protocol Whitelist', definition: 'Checking parsed `URL.protocol` strictly against allowed `http:` / `https:` rather than fragile string blacklists.' },
            { term: 'XSS Vector', definition: 'Injection path where untrusted data executes attacker JavaScript inside a user session.' }
          ],
          code: `function sanitizeHref(raw) {\n  try {\n    const u = new URL(raw);\n    return (u.protocol === 'https:' || u.protocol === 'http:') ? u.href : '#blocked';\n  } catch {\n    return '#blocked';\n  }\n}\nconsole.log('bad:', sanitizeHref('  JaVaScRiPt:alert(1)'));\nconsole.log('ok:', sanitizeHref('https://codepulse.dev/tracks'));`,
          expectedOutput: 'bad: #blocked\nok: https://codepulse.dev/tracks',
          lineByLine: [
            { line: 'new URL(raw)', explanation: 'Normalizes whitespace and case before inspecting `u.protocol`.' },
            { line: "u.protocol === 'https:' || u.protocol === 'http:'", explanation: 'Blocks `javascript:` and `data:` XSS payloads strictly via allow-listing.' }
          ],
          exercise: {
            title: 'URL Protocol Allow-Lister',
            question: 'Write `safeLink(input)` returning `"ALLOW"` strictly for valid `http://` or `https://` URLs and `"BLOCK"` otherwise (`stdin`: `javascript:alert(1)`).',
            requirements: ['Parse URL cleanly and allow only `http:` / `https:`', 'Handle malformed relative strings cleanly as `"BLOCK"`'],
            starterCode: `function safeLink(input) {\n  // TODO\n}\nconsole.log(safeLink((stdin || 'javascript:alert(1)').trim()));`,
            hint: 'Wrap `new URL(input)` inside `try/catch` and test `protocol`.',
            testCases: [
              { input: 'javascript:alert(1)', expectedOutput: 'BLOCK' },
              { input: 'https://example.com', expectedOutput: 'ALLOW' }
            ],
            solutionCode: `function safeLink(input) {\n  try {\n    const p = new URL(input).protocol;\n    return p === 'https:' || p === 'http:' ? 'ALLOW' : 'BLOCK';\n  } catch {\n    return 'BLOCK';\n  }\n}\nconsole.log(safeLink((stdin || 'javascript:alert(1)').trim()));`,
            solutionExplanation: 'Stops XSS `javascript:` URL payloads safely using strict protocol allow-listing.'
          },
          mcqs: [
            { q: 'Does `<p>{userInput}</p>` execute `<script>alert(1)</script>` if `userInput` contains that string?', opts: ['Yes', 'No—React escapes string children into safe literal text nodes automatically!', 'Only in Safari', 'Runs on hover'], ans: 1, exp: 'Text escaping protects normal JSX body children cleanly.' },
            { q: 'Which JSX attribute STILL lets attackers execute JS XSS when bound directly to unvalidated `user.website`?', opts: ['`title={user.website}`', '`<a href={user.website}>Site</a>` (via `javascript:...` URLs)!', '`alt={user.website}`', '`id={user.website}`'], ans: 1, exp: 'Always whitelist `http:` / `https:` protocols before assigning `<a href>`.' },
            { q: 'Why does `!str.startsWith("javascript:")` fail as a security check?', opts: ['Slow regex', 'Attackers trivially bypass it using `  JaVaScRiPt:alert(1)` or control characters unless parsed via `new URL()`!', 'Validates cookies', 'Fails HTTPS'], ans: 1, exp: 'Use structural URL parsing + protocol allow-list cleanly.' },
            { q: 'If you MUST render rich HTML CMS content using `dangerouslySetInnerHTML`, required first step?', opts: ['Call `JSON.stringify`', 'Sanitize strictly through an audited sanitizer like `DOMPurify.sanitize(html)`!', 'Wrap in `<span>`', 'Disable CORS'], ans: 1, exp: 'Strips `<script>`, `onerror`, and malicious SVGs cleanly.' },
            { q: 'Why avoid spreading raw API objects blindly onto DOM (`<div {...untrustedObj} />`)?', opts: ['Ugly JSX', 'Untrusted keys could include `dangerouslySetInnerHTML`!', 'Slow loops', 'Fails keys'], ans: 1, exp: 'Destructure and pass explicit props cleanly.' }
          ]
        },
        {
          id: 'react-devtools-architecture',
          title: 'Feature-Based Folder Architecture & Clean Code Conventions',
          chapterTitle: 'Chapter 4: Modern Architecture & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Feature colocation vs file-type folders', 'Public barrel API boundaries', 'Linting hooks & strict TypeScript', 'Dead code & bundle hygiene'],
          shortSummary: 'Organize medium-to-large React repositories by domain feature (`features/checkout`, `features/tracks`) with explicit shared UI primitives rather than flat giant folders.',
          whyImportant: 'Scattering one feature across `/components`, `/hooks`, `/reducers`, and `/utils` makes deleting or navigating features painfully slow.',
          realWorldUse: 'Production SaaS monorepos, multi-team design systems, and scalable SPAs.',
          explanation: [
            'Keep feature-specific components, hooks, types, and tests colocated inside `src/features/<domain>/` so everything required to modify Checkout lives together.',
            'Enforce `eslint-plugin-react-hooks` + strict TypeScript + `no-unused` checks cleanly across CI before merging PRs.'
          ],
          howItWorks: 'Clear unidirectional dependency boundaries (`shared -> features -> app/routes`) prevent circular imports and tangled spaghetti dependencies.',
          syntax: `// features/cart/{CartDrawer.tsx, useCart.ts, cartReducer.ts}\n// components/ui/{Button.tsx, Modal.tsx}`,
          keyRules: ['Avoid circular cross-feature imports cleanly.', 'Colocate unit tests directly beside the hooks/components they verify.'],
          commonMistakes: ['Creating 200-file dumping-ground `/components` directories.', 'Barrel `index.ts` files re-exporting massive modules that accidentally inhibit tree-shaking in older bundlers.'],
          terminology: [
            { term: 'Feature Colocation', definition: 'Grouping components, hooks, types, and tests by product feature rather than technical file type.' },
            { term: 'Unidirectional Imports', definition: 'Architecture rule keeping `shared/ui` independent of feature modules.' }
          ],
          code: `function checkImportRule(fromLayer, toLayer) {\n  const order = { app: 3, features: 2, shared: 1 };\n  return order[fromLayer] >= order[toLayer] ? 'ALLOWED' : 'VIOLATION: ' + fromLayer + ' -> ' + toLayer;\n}\nconsole.log('f->s:', checkImportRule('features', 'shared'));\nconsole.log('s->f:', checkImportRule('shared', 'features'));`,
          expectedOutput: 'f->s: ALLOWED\ns->f: VIOLATION: shared -> features',
          lineByLine: [
            { line: 'order[fromLayer] >= order[toLayer]', explanation: 'Enforces clean architectural dependency flow down toward shared UI primitives.' },
            { line: 'shared -> features', explanation: 'Flags circular dependency inversion cleanly at lint/build time.' }
          ],
          exercise: {
            title: 'Architecture Layer Import Validator',
            question: 'Write `validateLayer(src, target)` using layers `app (3) -> features (2) -> shared (1)`, printing `"OK"` or `"CIRCULAR"` (`stdin`: `shared:app` -> `CIRCULAR`).',
            requirements: ['Allow equal or downward layer imports only', 'Handle `app`, `features`, `shared`'],
            starterCode: `function validateLayer(src, target) {\n  // TODO\n}\nconst [a, b] = (stdin || 'shared:app').trim().split(':');\nconsole.log(validateLayer(a, b));`,
            hint: 'Assign `{ app: 3, features: 2, shared: 1 }` and verify `rank[src] >= rank[target]`.',
            testCases: [
              { input: 'shared:app', expectedOutput: 'CIRCULAR' },
              { input: 'features:shared', expectedOutput: 'OK' }
            ],
            solutionCode: `function validateLayer(src, target) {\n  const rank = { app: 3, features: 2, shared: 1 };\n  return rank[src] >= rank[target] ? 'OK' : 'CIRCULAR';\n}\nconst [a, b] = (stdin || 'shared:app').trim().split(':');\nconsole.log(validateLayer(a, b));`,
            solutionExplanation: 'Prevents leaky circular dependencies cleanly across React layers.'
          },
          mcqs: [
            { q: 'Why should `src/components/ui/Button.tsx` NEVER import `src/features/checkout/CartSummary.tsx`?', opts: ['CSS conflicts', 'Reverses architectural layers cleanly (`shared -> feature`), causing circular dependencies and tightly coupled design primitives!', 'Breaks keys', 'Larger font'], ans: 1, exp: 'Shared primitives stay completely domain-agnostic.' },
            { q: 'Main developer productivity win of feature folders (`src/features/auth/...`) over `/hooks`, `/components`, `/utils` global splits?', opts: ['Shorter file names', 'Related hooks, UI, tests, and state machines stay colocated in one place and delete cleanly together!', 'Faster JS engine', 'Fewer types'], ans: 1, exp: 'Reduces context switching dramatically on growing teams.' },
            { q: 'Why can giant wildcard `export * from ...` barrel `index.ts` files slow down Vitest/Vite dev servers?', opts: ['Throws syntax error', 'Importing one tiny helper forces the bundler graph to parse dozens of unrelated files inside the barrel!', 'Breaks CSS', 'Hides state'], ans: 1, exp: 'Import concrete files or keep barrels cleanly narrow.' },
            { q: 'Essential ESLint plugin every React team must turn on cleanly as an ERROR (not disabled)?', opts: ['`eslint-comments`', '`eslint-plugin-react-hooks` (`rules-of-hooks` + `exhaustive-deps`)!', '`no-var` only', '`sort-keys`'], ans: 1, exp: 'Catches broken conditional hooks and stale closures automatically.' },
            { q: 'When extracting helper utilities like `formatCurrency(cents)` out of JSX files, what becomes trivial?', opts: ['Animations', 'Fast framework-free unit testing without mounting any DOM or React roots!', 'Hydration', 'Routing'], ans: 1, exp: 'Pure TypeScript/JS helpers verify in milliseconds.' }
          ]
        },
        {
          id: 'react-animations-a11y',
          title: 'Accessible Modals, Focus Management & Motion in React',
          chapterTitle: 'Chapter 4: Modern Architecture & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Focus restoration on close', 'Escape key dismissal', 'Aria-modal & dialog element', 'Respecting reduced motion'],
          shortSummary: 'Build accessible React dialogs and interactive menus that trap or return focus properly, close on `Escape`, and honor `prefers-reduced-motion`.',
          whyImportant: 'Forgetting to restore keyboard focus back to the trigger button leaves keyboard users stranded back at `<body>` top when closing modals!',
          realWorldUse: 'Command palettes (`Cmd+K`), confirmation modals, filter drawers, and delete popovers.',
          explanation: [
            'Save `const opener = document.activeElement`, move focus inside the dialog when opened (or use native `<dialog>.showModal()`), and restore focus to `opener` cleanly when closed.',
            'Handle `Escape` inside `keydown` and disable bouncy transforms cleanly under `prefers-reduced-motion`.'
          ],
          howItWorks: 'Native HTML `<dialog>.showModal()` provides top-layer stacking, built-in `Escape` handling, and automatic background `inert` behavior cleanly right in browser engines.',
          syntax: `useEffect(() => { const prev = document.activeElement; return () => prev?.focus?.(); }, []);`,
          keyRules: ['Restore focus strictly back to the opener trigger upon modal close.', 'Always provide accessible close button labels and `Escape` dismissal.'],
          commonMistakes: ['Rendering `<div onClick={onClose}>` for close icons instead of `<button aria-label="Close modal">`.', 'Not setting `aria-modal="true"` or `inert` on background content in custom portals.'],
          terminology: [
            { term: 'Focus Restoration', definition: 'Returning keyboard focus cleanly back to the element that opened a modal after closing.' },
            { term: 'Top Layer', definition: 'Browser stacking context used by native `dialog.showModal()` sitting cleanly above all CSS `z-index` values.' }
          ],
          code: `function runDialogFocusLifecycle(triggerId, keyPressed) {\n  const focusStack = [triggerId];\n  focusStack.push('dialog-close-btn');\n  if (keyPressed === 'Escape') {\n    focusStack.pop();\n  }\n  return { openFocus: 'dialog-close-btn', activeAfterClose: focusStack[focusStack.length - 1] };\n}\nconsole.log(JSON.stringify(runDialogFocusLifecycle('btn-delete', 'Escape')));`,
          expectedOutput: '{"openFocus":"dialog-close-btn","activeAfterClose":"btn-delete"}',
          lineByLine: [
            { line: 'focusStack.push(\'dialog-close-btn\')', explanation: 'Moves focus immediately inside dialog controls upon mount.' },
            { line: "if (keyPressed === 'Escape') focusStack.pop()", explanation: 'Closes on Escape and restores focus cleanly to `btn-delete`.' }
          ],
          exercise: {
            title: 'Modal Focus Stack Tracker',
            question: 'Write `nextFocus(opener, key)` returning `opener` when `"Escape"` is pressed, else `"modal-input"` (`stdin`: `open-btn:Escape`).',
            requirements: ['Restore opener cleanly on Escape', 'Keep focus inside modal for other keys'],
            starterCode: `function nextFocus(opener, key) {\n  // TODO\n}\nconst [op, k] = (stdin || 'open-btn:Escape').trim().split(':');\nconsole.log(nextFocus(op, k));`,
            hint: "Return `key === 'Escape' ? opener : 'modal-input'` cleanly.",
            testCases: [
              { input: 'open-btn:Escape', expectedOutput: 'open-btn' },
              { input: 'open-btn:Tab', expectedOutput: 'modal-input' }
            ],
            solutionCode: `function nextFocus(opener, key) {\n  return key === 'Escape' ? opener : 'modal-input';\n}\nconst [op, k] = (stdin || 'open-btn:Escape').trim().split(':');\nconsole.log(nextFocus(op, k));`,
            solutionExplanation: 'Preserves keyboard context cleanly by restoring trigger focus upon Escape.'
          },
          mcqs: [
            { q: 'Why must a modal return focus to the button that opened it right on close?', opts: ['Looks cool', 'Otherwise focus falls back to document root, forcing keyboard/screen-reader users to Tab all the way down the page again!', 'Saves state', 'Clears scroll'], ans: 1, exp: 'Focus restoration preserves place in long catalogs/tables.' },
            { q: 'Which native DOM method automatically promotes `<dialog>` above all z-index stacks AND intercepts Escape?', opts: ['`dialog.show()`', '`dialog.showModal()`!', '`dialog.open = true`', '`createPortal` alone'], ans: 1, exp: '`.showModal()` puts the modal in browser top-layer with built-in inertness.' },
            { q: 'What happens if a clickable backdrop uses `<div onClick={close}>` inside an accessible modal?', opts: ['Focus breaks', 'Ensure a visible keyboard-accessible `<button aria-label="Close">` AND `Escape` key handler also exist cleanly!', 'Stops bubbling', 'Blocks CSS'], ans: 1, exp: 'Keyboard users never click backdrop areas directly.' },
            { q: 'Why wrap non-trivial animations in Framer/Motion with `<MotionConfig reducedMotion="user">`?', opts: ['Compresses GIF', 'Respects OS `prefers-reduced-motion` accessibility settings globally in one wrapper!', 'Adds blur', 'Skips CSS'], ans: 1, exp: 'Prevents vestibular discomfort cleanly.' },
            { q: 'Rule when trapping focus inside a React custom modal component?', opts: ['Disable Shift+Tab', 'Wrap Tab from the last focusable button cleanly back to the first focusable item (and reverse on Shift+Tab)!', 'Hide scrollbars', 'Put tabindex=5'], ans: 1, exp: 'Prevents keyboard tab focus from wandering silently underneath modal overlays.' }
          ]
        }
      ]
    },
    {
      id: 'react-m5-projects-interview',
      title: 'Module 5: Projects & Senior React Interview Prep',
      description: 'Senior React architecture interview prep plus Beginner, Intermediate, and Capstone React coding projects.',
      topics: [
        {
          id: 'react-interview-prep',
          title: 'Top React Interview Questions (Keys, Hooks, Stale Closures, Concurrency)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 25,
          subtopics: ['Snapshot renders & updater queues', 'Derived state vs useEffect', 'useCallback/memo traps', 'RSC & concurrency mental model'],
          shortSummary: 'Synthesize deep React fundamentals for technical interviews: pure render snapshots, hook ordering, effect race cleanup, and state colocation.',
          whyImportant: 'Frontend interviews test mental models directly via tricky stale-closure `setInterval`, key-reconciliation bugs, and unneeded-effect prompts.',
          realWorldUse: 'Senior frontend engineering screens, live coding bug-hunts, and architecture design reviews.',
          explanation: [
            'Master explaining WHY React batches functional updates (`c => c + 1`), WHY omitting dependencies breaks `useEffect` closures, and WHY colocation beats excessive `useMemo`.',
            'Understand both sides cleanly: client SPA rendering vs React Server Components + Suspense.'
          ],
          howItWorks: 'Run through realistic interview bug scenarios deterministically in code before explaining cleanly out loud.',
          syntax: `// Interview mantra: Pure render -> Derived values inline -> Clean up effects -> Colocate state`,
          keyRules: ['Always inspect dependencies cleanly before adding `memo`/`useCallback`.', 'Never mutate arrays or objects directly inside state setters or reducers.'],
          commonMistakes: ['Claiming `React.memo` compares deep nested objects (it checks shallow `Object.is`!).', 'Forgetting `useEffect` runs cleanup BEFORE every re-invocation with updated deps.'],
          terminology: [
            { term: 'Commit Phase', definition: 'Synchronous React step applying calculated fiber changes to the real DOM after pure render completes.' },
            { term: 'Shallow Equality', definition: 'Top-level key comparison via `Object.is` failing whenever new literal `[]`/`{}`/`() => {}` props allocate.' }
          ],
          code: `function staleVsFreshCounter(ticks) {\n  let stale = 0; // closed-over snapshot\n  let fresh = 0;\n  for (let i = 0; i < ticks; i++) {\n    stale = 0 + 1;\n    fresh = ((c) => c + 1)(fresh);\n  }\n  return { stale, fresh };\n}\nconsole.log(JSON.stringify(staleVsFreshCounter(4)));`,
          expectedOutput: '{"stale":1,"fresh":4}',
          lineByLine: [
            { line: 'stale = 0 + 1', explanation: 'Models stale interval closure stuck reading initial `0` forever.' },
            { line: '((c) => c + 1)(fresh)', explanation: 'Models functional state updater reaching latest value cleanly every tick.' }
          ],
          exercise: {
            title: 'Immutable Nested Item Patcher',
            question: 'Write `toggleDone(todos, targetId)` flipping `.done` cleanly without mutating original array/objects (`stdin`: `2` on `[{id:1,done:false},{id:2,done:false}]`).',
            requirements: ['Return new array + new toggled object copy', 'Keep untouched items intact cleanly'],
            starterCode: `function toggleDone(todos, id) {\n  // TODO\n}\nconst items = [{ id: 1, done: false }, { id: 2, done: false }];\nconsole.log(JSON.stringify(toggleDone(items, Number((stdin || '2').trim()))));`,
            hint: 'Map `t => t.id === id ? { ...t, done: !t.done } : t`.',
            testCases: [
              { input: '2', expectedOutput: '[{"id":1,"done":false},{"id":2,"done":true}]' },
              { input: '1', expectedOutput: '[{"id":1,"done":true},{"id":2,"done":false}]' }
            ],
            solutionCode: `function toggleDone(todos, id) {\n  return todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t));\n}\nconst items = [{ id: 1, done: false }, { id: 2, done: false }];\nconsole.log(JSON.stringify(toggleDone(items, Number((stdin || '2').trim()))));`,
            solutionExplanation: 'Standard immutable `.map` update preserving sibling references cleanly.'
          },
          mcqs: [
            { q: 'Why does `React.memo(Panel)` STILL re-render if parent writes `<Panel filters={items.filter(...)} />`?', opts: ['Missing key', '`.filter()` allocates a brand-new Array reference every render, failing shallow `Object.is` prop checks unless memoized!', 'Bug in React', 'Disabled memo'], ans: 1, exp: 'Wrap derived arrays passed to `memo` children in `useMemo`!' },
            { q: 'What happens if an array of `<Todo />` items shifts items at index 0 while using `key={index}`?', opts: ['Works fine', 'Uncontrolled checkboxes/inputs bind to index slots and stay attached to the WRONG shifted todo items!', 'Throws syntax error', 'Deletes DOM'], ans: 1, exp: 'Always key dynamic arrays by entity `id`.' },
            { q: 'How do you cancel an obsolete `fetch` response inside `useEffect` when a user types quickly?', opts: ['Wait 2 seconds', 'Create `const ac = new AbortController()` inside the effect and call `ac.abort()` in its returned cleanup!', 'Use `useRef` only', 'Reload route'], ans: 1, exp: 'Prevents out-of-order network race conditions.' },
            { q: 'Correct fix when `useEffect` mounts a `setInterval(() => setSeconds(seconds + 1), 1000)` with `[]` deps that gets stuck at `1`?', opts: ['Remove interval', 'Pass functional updater `setSeconds(s => s + 1)` cleanly!', 'Use CSS', 'Make state global'], ans: 1, exp: 'Avoids stale closed-over `seconds === 0`.' },
            { q: 'Which phase does React run `useEffect` callbacks inside?', opts: ['During JSX execution', 'Asynchronously AFTER browser paint commits so effects do not block visual rendering!', 'Before render', 'Server build only'], ans: 1, exp: 'Only `useLayoutEffect` blocks pre-paint layout synchronously.' }
          ]
        },
        {
          id: 'react-project-beginner',
          title: 'Project 1 (Beginner): Interactive Task Filter & Cart Counter Engine',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 25,
          subtopics: ['Pure derived filter state', 'Immutable CRUD state updaters', 'Zero-bug badge guard'],
          shortSummary: 'Implement clean immutable add/toggle/delete + derived pending-count state logic powering a reactive React task & counter widget.',
          whyImportant: 'Mastery of pure immutable updates and derived counts prevents 90% of beginner React bugs.',
          realWorldUse: 'Todo toolbars, cart badge counters, and checklist widgets.',
          explanation: ['Combine immutable `.map()` / `.filter()` updates with derived active counts cleanly.'],
          howItWorks: 'Runs a sequence of immutable actions cleanly and outputs resulting UI counts.',
          syntax: `const activeCount = tasks.filter((t) => !t.done).length;`,
          keyRules: ['Never mutate task arrays with `.push()` or `.splice()`.', 'Derive counts inline without duplicate `useState`.'],
          commonMistakes: ['Storing separate `activeCount` state that drifts after deletions.'],
          terminology: [{ term: 'Derived Counter', definition: 'Remaining count computed directly from current immutable items.' }],
          code: `let tasks = [{ id: 1, title: 'JSX', done: true }, { id: 2, title: 'Hooks', done: false }];\ntasks = [...tasks, { id: 3, title: 'Tests', done: false }];\nconst remaining = tasks.filter((t) => !t.done).length;\nconsole.log('total:', tasks.length, 'remaining:', remaining);`,
          expectedOutput: 'total: 3 remaining: 2',
          lineByLine: [
            { line: 'tasks = [...tasks, ...]', explanation: 'Adds new task immutably.' },
            { line: 'tasks.filter((t) => !t.done).length', explanation: 'Computes live active count purely from source list.' }
          ],
          exercise: {
            title: 'Immutable Task Pipeline',
            question: 'Add task from `stdin` (`Router`) cleanly onto `[{id:1,done:false}]` and print `"count=2"`.',
            requirements: ['Append immutably without `.push()`', 'Print total count'],
            starterCode: `const base = [{ id: 1, title: 'Core', done: false }];\nfunction addTask(list, title) {\n  // TODO\n}\nconsole.log('count=' + addTask(base, (stdin || 'Router').trim()).length);`,
            hint: 'Return `[...list, { id: list.length + 1, title, done: false }]`.',
            testCases: [{ input: 'Router', expectedOutput: 'count=2' }],
            solutionCode: `const base = [{ id: 1, title: 'Core', done: false }];\nfunction addTask(list, title) {\n  return [...list, { id: list.length + 1, title, done: false }];\n}\nconsole.log('count=' + addTask(base, (stdin || 'Router').trim()).length);`,
            solutionExplanation: 'Maintains immutable state identity cleanly.'
          },
          mcqs: [
            { q: 'Cleanest immutable way to delete `id === 2` from `tasks` state?', opts: ['`tasks.splice(1, 1)`', '`tasks.filter((t) => t.id !== 2)`', '`delete tasks[1]`', '`tasks.pop()`'], ans: 1, exp: '`.filter()` returns a clean new array without matching item.' },
            { q: 'Should `remainingCount` live in its own `useState` alongside `tasks`?', opts: ['Yes', 'No—derive `tasks.filter(t => !t.done).length` cleanly directly during render!', 'Required in JSX', 'Only for 100 items'], ans: 1, exp: 'Eliminates desynchronized count bugs.' },
            { q: 'What key goes on each `<TaskItem />` rendered in `.map()`?', opts: ['`Math.random()`', '`task.id`', '`task.title.length`', '`undefined`'], ans: 1, exp: 'Unique entity ID tracks edits across toggles/deletes.' },
            { q: 'Why guard `{remaining > 0 && <Badge />}` instead of `{remaining && <Badge />}`?', opts: ['CSS style', 'Avoids printing `"0"` cleanly onto screen when zero!', 'Speeds hooks', 'Adds focus'], ans: 1, exp: 'Strict boolean left-hand check prevents zero leakage.' },
            { q: 'Why pass `onToggle={() => toggle(task.id)}` cleanly?', opts: ['Runs on render', 'Defers execution cleanly until actual user click event!', 'Mutates array', 'Clears state'], ans: 1, exp: 'Prevents immediate render-loop execution.' }
          ]
        },
        {
          id: 'react-project-intermediate',
          title: 'Project 2 (Intermediate): Debounced Filter + Reducer Checkout Engine',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 30,
          subtopics: ['Search + category derived pipeline', 'Reducer cart subtotal & coupon rules', 'Error & loading state machine'],
          shortSummary: 'Build a combined e-commerce search filter & reducer-backed cart checkout engine handling quantities, coupons, and stock guards cleanly.',
          whyImportant: 'Tests pure reducer composition alongside instant search filtering without stale effects.',
          realWorldUse: 'Online storefronts, course catalogs, and booking configurators.',
          explanation: ['Separate pure reducer cart updates from real-time search/category filtering.'],
          howItWorks: 'Dispatches `"ADD"` and `"COUPON"` actions deterministically to yield exact formatted order totals.',
          syntax: `const total = Math.max(0, subtotal - discount);`,
          keyRules: ['Guard item quantity `>= 1` cleanly inside reducer transitions.', 'Clamp applied coupon discounts at zero minimum.'],
          commonMistakes: ['Allowing negative cart totals when fixed-dollar coupons exceed subtotal.'],
          terminology: [{ term: 'Cart Reducer', definition: 'Pure state transition handler validating stock, quantities, and discounts cleanly.' }],
          code: `function cartReducer(state, action) {\n  if (action.type === 'ADD') return { ...state, subtotal: state.subtotal + action.price };\n  if (action.type === 'DISCOUNT') return { ...state, discount: action.amount };\n  return state;\n}\nlet s = { subtotal: 0, discount: 0 };\ns = cartReducer(s, { type: 'ADD', price: 120 });\ns = cartReducer(s, { type: 'DISCOUNT', amount: 25 });\nconsole.log('finalTotal:', Math.max(0, s.subtotal - s.discount));`,
          expectedOutput: 'finalTotal: 95',
          lineByLine: [
            { line: 'cartReducer(s, { type: \'ADD\', price: 120 })', explanation: 'Increments immutable cart subtotal cleanly.' },
            { line: 'Math.max(0, s.subtotal - s.discount)', explanation: 'Derives non-negative net checkout total directly without extra state.' }
          ],
          exercise: {
            title: 'Clamped Coupon Checkout Calculator',
            question: 'Compute `Math.max(0, price - coupon)` from `stdin` (`40:50` -> `0`, `120:20` -> `100`).',
            requirements: ['Never return negative totals', 'Print integer checkout total'],
            starterCode: `function netTotal(price, coupon) {\n  // TODO\n}\nconst [p, c] = (stdin || '120:20').trim().split(':').map(Number);\nconsole.log(netTotal(p, c));`,
            hint: 'Return `Math.max(0, price - coupon)`.',
            testCases: [
              { input: '120:20', expectedOutput: '100' },
              { input: '40:50', expectedOutput: '0' }
            ],
            solutionCode: `function netTotal(price, coupon) {\n  return Math.max(0, price - coupon);\n}\nconst [p, c] = (stdin || '120:20').trim().split(':').map(Number);\nconsole.log(netTotal(p, c));`,
            solutionExplanation: 'Prevents negative payable charges via pure derived clamping.'
          },
          mcqs: [
            { q: 'Why derive `netTotal = Math.max(0, subtotal - discount)` directly instead of storing `netTotal` in `cartReducer` state?', opts: ['Slower math', 'Prevents desync when EITHER items or coupon change independently!', 'Required for CSS', 'Skips hooks'], ans: 1, exp: 'Single canonical source of truth guarantees consistency.' },
            { q: 'Best hook for managing `ADD`, `REMOVE`, `SET_QTY`, `APPLY_COUPON`, and `RESET` on cart state?', opts: ['5 `useRef` hooks', '`useReducer`!', '`useId`', '`useLayoutEffect`'], ans: 1, exp: 'Centralizes multi-action invariants cleanly.' },
            { q: 'How do you keep a shared header badge re-rendering on cart changes WITHOUT touching unrelated footer links?', opts: ['Global window', 'Keep `CartStateContext` scoped narrowly to cart consumers cleanly!', 'Reload page', 'Add timers'], ans: 1, exp: 'Avoid monolithic god-contexts.' },
            { q: 'What cleanup protects a typeahead product search inside `useEffect`?', opts: ['None', 'Return `() => ac.abort()` so stale queries never overwrite newer input results!', 'Clear CSS', 'Reset URL'], ans: 1, exp: 'Cancels racing network calls.' },
            { q: 'Where should shareable storefront filter state like `?category=audio` live?', opts: ['Inside `useRef`', 'Inside URL query searchParams!', 'Inside `document.title`', 'Temporary closure'], ans: 1, exp: 'Survives refresh and allows direct link sharing.' }
          ]
        },
        {
          id: 'react-project-capstone',
          title: 'Project 3 (Capstone): Optimistic Kanban Board State & Context Engine',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 35,
          subtopics: ['Normalized column/card lookups', 'Optimistic column move + rollback', 'Memo-friendly flat shapes'],
          shortSummary: 'Architect an end-to-end normalized Kanban task board supporting O(1) card lookups, column moves, and optimistic API rollback cleanly.',
          whyImportant: 'Normalizing cards by ID prevents deep nested array cloning and makes optimistic rollbacks trivial and bug-free.',
          realWorldUse: 'Linear/Jira/Trello boards, interactive curriculum trackers, and multi-column editors.',
          explanation: ['Store `byId` map + `columns` ID arrays cleanly so moving cards updates only column arrays without touching sibling cards.'],
          howItWorks: 'Optimistic moves apply immediately to column arrays and revert safely to saved column snapshots if the simulated API fails.',
          syntax: `const cols = { todo: [...c.todo.filter(id => id !== cardId)], done: [...c.done, cardId] };`,
          keyRules: ['Avoid duplicate card IDs across columns during moves.', 'Keep card snapshots immutable for clean rollback.'],
          commonMistakes: ['Inserting into destination column before filtering from source column leaves duplicates on error!'],
          terminology: [{ term: 'Normalized State', definition: 'Flattened entity lookup map paired with ordered ID arrays eliminating nested updates.' }],
          code: `function moveCard(cols, cardId, fromCol, toCol, serverOk = true) {\n  if (fromCol === toCol || !serverOk) return cols;\n  return {\n    ...cols,\n    [fromCol]: cols[fromCol].filter((id) => id !== cardId),\n    [toCol]: [...cols[toCol], cardId]\n  };\n}\nconst board = { todo: ['c1', 'c2'], done: [] };\nconsole.log(JSON.stringify(moveCard(board, 'c1', 'todo', 'done', true)));`,
          expectedOutput: '{"todo":["c2"],"done":["c1"]}',
          lineByLine: [
            { line: 'cols[fromCol].filter(...)', explanation: 'Removes card immutably from origin column.' },
            { line: '[...cols[toCol], cardId]', explanation: 'Appends cleanly onto destination column with rollback safety.' }
          ],
          exercise: {
            title: 'Atomic Cross-Column Card Move',
            question: 'Move `c1` from `todo` (`c1,c2`) to `done` (`c3`) immutably when `stdin` is `"ok"`, or keep unchanged when `"fail"`.',
            requirements: ['No duplicate IDs cleanly across columns', 'Roll back to initial board on `"fail"`'],
            starterCode: `function moveFirst(status) {\n  const board = { todo: ['c1', 'c2'], done: ['c3'] };\n  // TODO\n}\nconsole.log(JSON.stringify(moveFirst((stdin || 'ok').trim())));`,
            hint: 'If `status !== "ok"` return `board`; else slice/filter `c1` cleanly into `done`.',
            testCases: [
              { input: 'ok', expectedOutput: '{"todo":["c2"],"done":["c3","c1"]}' },
              { input: 'fail', expectedOutput: '{"todo":["c1","c2"],"done":["c3"]}' }
            ],
            solutionCode: `function moveFirst(status) {\n  const board = { todo: ['c1', 'c2'], done: ['c3'] };\n  if (status !== 'ok') return board;\n  return { todo: board.todo.filter((x) => x !== 'c1'), done: [...board.done, 'c1'] };\n}\nconsole.log(JSON.stringify(moveFirst((stdin || 'ok').trim())));`,
            solutionExplanation: 'Executes atomic cross-column card transfer with clean optimistic failure rollback.'
          },
          mcqs: [
            { q: 'Why normalize Kanban state as `{ byId, columns: { todo: ["c1"] } }` instead of deeply nested arrays?', opts: ['Required by JSX', 'Updating one card field preserves unrelated column references and avoids fragile deep nested loops!', 'Uses less CSS', 'Skips keys'], ans: 1, exp: 'Flattened normalized state pairs cleanly with `React.memo` row cards.' },
            { q: 'What guarantees no card ever vanishes or duplicates mid-move?', opts: ['Timers', 'Performing source removal AND destination insertion inside ONE atomic reducer transition!', 'Two separate `useState` calls', 'Manual DOM edits'], ans: 1, exp: 'Single action handles both columns consistently.' },
            { q: 'Cleanest way to reverse an optimistic Kanban drag when the server returns HTTP 500?', opts: ['Reload page', 'Keep pre-move snapshot and dispatch rollback (or let `useOptimistic` auto-revert)!', 'Hide card', 'Alert user repeatedly'], ans: 1, exp: 'Instant lossless UI restoration + toast notification.' },
            { q: 'Why pass `cardId` (string) rather than fresh object literals into memoized `<BoardColumn />` lists?', opts: ['Shorter word', 'Stable ID keys + lookup prevent cascading column re-renders cleanly!', 'Required in HTML', 'Faster CSS'], ans: 1, exp: 'Minimizes tree diff work during live drags.' },
            { q: 'Which hook cleanly pairs keyboard drag-and-drop announcements for screen readers?', opts: ['`useId`', 'Pre-mounted `role="status" aria-live="polite"` status banner updated on card drop!', 'Nested `<div>`', 'Scroll offset'], ans: 1, exp: 'Makes Kanban workflows usable via Space/Arrow keys cleanly.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'react-proj-counter',
      title: 'Project 1: Pure State Cart Counter & Derived Badge Engine',
      difficulty: 'Beginner',
      languageLabel: 'JavaScript',
      overview: 'Implement batched functional updaters and single-pass derived cart subtotals cleanly with zero sync bugs.',
      objectives: ['Use updater queues `(c) => c + 1` safely', 'Compute filtered totals cleanly without duplicate `useState`'],
      requiredConcepts: ['Functional state updates', 'Derived rendering', 'Immutable array spread'],
      steps: ['Maintain pure canonical items array', 'Compute count and subtotal inline', 'Format zero-safe badge output'],
      sourceCode: `function reduceCart(items, discount = 0) {\n  const qty = items.reduce((s, x) => s + x.qty, 0);\n  const total = Math.max(0, items.reduce((s, x) => s + x.price * x.qty, 0) - discount);\n  return { qty, total };\n}\nconsole.log(JSON.stringify(reduceCart([{ name: 'Book', price: 20, qty: 2 }], 5)));`,
      expectedResult: '{"qty":2,"total":35}',
      explanation: 'Demonstrates clean derived calculation from pure canonical cart entries.',
      extensions: ['Add stock cap checks cleanly per item', 'Support per-item coupon overrides']
    },
    {
      id: 'react-proj-reducer-search',
      title: 'Project 2: Async Search Race-Guard & Fetch State Machine',
      difficulty: 'Intermediate',
      languageLabel: 'JavaScript',
      overview: 'Combine discriminated state machines (`useReducer` style) with `AbortController`-equivalent stale cancellation.',
      objectives: ['Prevent contradictory loading+error booleans', 'Discard aborted earlier search payloads cleanly'],
      requiredConcepts: ['Pure state machines', 'useEffect AbortController cleanup', 'Custom hook composition'],
      steps: ['Define pure `(state, action)` reducer', 'Track latest request ID cleanly', 'Commit solely non-aborted active responses'],
      sourceCode: `function reducer(state, act) {\n  if (act.type === 'FETCH') return { status: 'loading', items: [] };\n  if (act.type === 'DONE') return { status: 'success', items: act.items };\n  return state;\n}\nlet st = reducer({ status: 'idle', items: [] }, { type: 'FETCH' });\nst = reducer(st, { type: 'DONE', items: ['useState', 'useEffect'] });\nconsole.log(JSON.stringify(st));`,
      expectedResult: '{"status":"success","items":["useState","useEffect"]}',
      explanation: 'Guarantees mutually exclusive clean async UI states across renders.',
      extensions: ['Add retry count & exponential delay scheduling', 'Split volatile query from action dispatcher Context']
    },
    {
      id: 'react-proj-kanban',
      title: 'Project 3: Normalized Kanban Board with Optimistic Rollback',
      difficulty: 'Advanced',
      languageLabel: 'JavaScript',
      overview: 'Design a normalized multi-column task engine supporting atomic cross-column transitions and error rollback.',
      objectives: ['Normalize entity IDs cleanly across columns', 'Apply and safely roll back failed optimistic moves'],
      requiredConcepts: ['Normalized state', 'Optimistic updates', 'Context splitting & memoization'],
      steps: ['Initialize normalized `{ byId, columns }`', 'Execute atomic cross-column transfer', 'Rollback on simulated server rejection'],
      sourceCode: `function dispatchBoard(state, id, from, to, ok) {\n  if (!ok) return state;\n  return {\n    ...state,\n    columns: {\n      ...state.columns,\n      [from]: state.columns[from].filter((x) => x !== id),\n      [to]: [...state.columns[to], id]\n    }\n  };\n}\nconst init = { columns: { todo: ['t1'], doing: [], done: [] } };\nconsole.log(JSON.stringify(dispatchBoard(init, 't1', 'todo', 'doing', true)));`,
      expectedResult: '{"columns":{"todo":[],"doing":["t1"],"done":[]}}',
      explanation: 'Moves items atomically across columns cleanly with trivial rollback.',
      extensions: ['Add card index insertion order support', 'Emit accessible live-region announcement strings per move']
    }
  ]
};
