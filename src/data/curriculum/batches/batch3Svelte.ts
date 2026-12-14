import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch3SvelteCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('JavaScript', 'js', [
    {
      id: 'sv-m1-runes-templates',
      title: 'Module 1: Svelte 5 Runes, Fine-Grained Reactivity & Templates',
      description: 'Master $state, $state.raw, $derived/$derived.by, $props, keyed {#each}, and accessible Svelte DOM bindings.',
      topics: [
        {
          id: 'sv-runes',
          title: 'Svelte 5 Runes: `$state`, `$state.raw` & `$derived` Signals',
          chapterTitle: 'Chapter 1: Svelte 5 Runes Core',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['Fine-grained $state proxies', 'Immutable $state.raw for huge lists', 'Zero-effect $derived & $derived.by', 'Universal .svelte.js reactivity'],
          shortSummary: 'Declare reactive UI signals cleanly with `$state`, skip deep proxying on huge immutable data via `$state.raw`, and compute glitch-free values purely with `$derived`.',
          whyImportant: 'Svelte 5 decouples reactivity completely from top-level `.svelte` files—`.svelte.js`/`.svelte.ts` modules share fine-grained `$state` and `$derived` cleanly everywhere!',
          realWorldUse: 'Shared reactive counters, live pricing tables, and multi-route stateful modules.',
          explanation: [
            '`let count = $state(0)` creates fine-grained deep reactivity—array `.push()` and nested field mutations update ONLY matching DOM bindings directly!',
            '`const doubled = $derived(count * 2)` stays strictly lazy and pure (use `$derived.by(() => { ... })` for multi-line derivations without needing `$effect`!).'
          ],
          howItWorks: 'Svelte 5 compiles runes into fine-grained signal graphs updating individual text nodes directly without virtual DOM diffing overhead.',
          syntax: `<script>\n  let count = $state(1);\n  let total = $derived(count * 2);\n</script>\n<button onclick={() => count++}>{count} -> {total}</button>`,
          keyRules: ['Use `$derived` / `$derived.by` for ALL computed UI state—never write derived state inside `$effect`!', 'Use `$state.raw` for massive immutable API arrays/objects replaced wholesale cleanly.'],
          commonMistakes: ['Writing `$effect(() => { doubled = count * 2; })` causes stale sync frames and extra effect churn!', 'Exporting reassigned bare `export let count = $state(0)` directly across `.svelte.js` modules (wrap in `{ get value() }` or mutatable property objects cleanly!).'],
          terminology: [
            { term: '$state / $state.raw', definition: 'Svelte 5 runes creating deep proxy reactivity or top-level-only reference signals.' },
            { term: '$derived.by', definition: 'Multi-statement lazy pure computation rune recalculating solely when read dependencies change.' }
          ],
          code: `function runSvelteSignals(initial, delta) {\n  let count = initial;\n  const derived = () => ({ count, doubled: count * 2 });\n  count += delta;\n  return derived();\n}\nconsole.log(JSON.stringify(runSvelteSignals(3, 4)));`,
          expectedOutput: '{"count":7,"doubled":14}',
          lineByLine: [
            { line: 'const derived = () => ({ count, doubled: count * 2 })', explanation: 'Computes derived values cleanly on demand from `$state` source.' }
          ],
          exercise: {
            title: 'Pure `$derived.by` Cart Subtotal',
            question: 'Write `derivedCart(raw)` reading `price,qty;price,qty` from `stdin` (`12,2;5,3`) and returning `{ count, total }` JSON.',
            requirements: ['Compute derived count & total purely from source rows', 'Output compact JSON'],
            starterCode: `function derivedCart(raw) {\n  // TODO\n}\nconsole.log(JSON.stringify(derivedCart(stdin || '12,2;5,3')));`,
            hint: 'Parse `;` rows and `,` pairs cleanly inside `.reduce`.',
            testCases: [
              { input: '12,2;5,3', expectedOutput: '{"count":5,"total":39}' }
            ],
            solutionCode: `function derivedCart(raw) {\n  const rows = raw.trim().split(';').map((r) => r.split(',').map(Number));\n  return rows.reduce((a, [p, q]) => ({ count: a.count + q, total: a.total + p * q }), { count: 0, total: 0 });\n}\nconsole.log(JSON.stringify(derivedCart(stdin || '12,2;5,3')));`,
            solutionExplanation: 'Mirrors lazy pure `$derived.by(() => ...)` summation without `$effect` synchronization.'
          },
          mcqs: [
            { q: 'Why does Svelte 5 explicitly warn against exporting `export let count = $state(0)` directly across `.svelte.js` files cleanly?', opts: ['Syntax ban', 'Importing a primitive `let` variable passes value by copy—export getter/setter closures `{ get count() { return count; }, inc() { count++; } }` or reactive objects instead!', 'Slow JS', 'No SSR'], ans: 1, exp: 'Property/getter wrappers preserve live reactive cross-module links cleanly!' },
            { q: 'Which rune replaces multi-line computed getters WITHOUT causing `$effect` synchronization bugs?', opts: ['`$effect.pre`', '`$derived.by(() => { ... })`!', '`$state.raw`', '`$bindable`'], ans: 1, exp: 'Evaluates lazily and purely only when templates/downstream nodes read it.' },
            { q: 'When choose `$state.raw(bigCatalog)` over `$state(bigCatalog)`?', opts: ['Small checkbox boolean', 'Large 10,000-row read-only/replaced API datasets or external Canvas/Map instances where deep proxying adds overhead!', 'Forms with `bind:value`', 'Inside CSS'], ans: 1, exp: 'Reassign `bigCatalog = nextList` cleanly with zero deep proxy traversal.' },
            { q: 'Did Svelte 5 change event handler syntax from `on:click={...}` onto standard HTML attributes?', opts: ['Same forever', 'Yes—Svelte 5 uses standard DOM attribute props `onclick={() => ...}` cleanly allowing spread `{...props}` seamlessly!', 'Uses `@click`', 'Removed events'], ans: 1, exp: 'Cleaner composition and zero `createEventDispatcher` boilerplate!' },
            { q: 'Wait—can a Svelte 5 `$derived` variable be temporarily overridden optimistically in UI cleanly in Svelte 5.25+?', opts: ['Impossible', 'Modern writable `$derived` permits optimistic temporary assignments that recalculate cleanly when dependencies next update!', 'Needs Redux', 'Fails strict mode'], ans: 1, exp: 'Pairs cleanly with optimistic form interactions.' }
          ]
        },
        {
          id: 'sv-templates-each',
          title: 'Control Blocks: `{#if}`, Keyed `{#each ... (id)}` & `{:else}` Empty States',
          chapterTitle: 'Chapter 1: Svelte 5 Runes Core',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['Clean {#if} / {:else if} / {:else}', 'Mandatory key expression (item.id)', 'Built-in {:else} empty list fallback', 'Clean @const template locals'],
          shortSummary: 'Render conditional trees with `{#if}`, key mutable loops cleanly with `{#each items as item (item.id)}`, and show empty UI natively with `{:else}`.',
          whyImportant: 'Unkeyed `{#each items as item}` updates DOM slots purely by array index—so deleting item #0 leaks stale local checkboxes onto shifted row #1!',
          realWorldUse: 'Todo trackers, sortable tables, empty-search cards, and local `{@const}` calculations.',
          explanation: [
            'Always supply parentheses key `(item.id)` cleanly on dynamic loops: `{#each visibleRows as row (row.id)} ... {:else} <EmptyState /> {/each}`.',
            'Use `{@const subtotal = row.price * row.qty}` inside loops cleanly for readable local block variables without polluting script state.'
          ],
          howItWorks: 'Svelte tracks DOM block handles by keyed identity `(item.id)` and moves existing real DOM elements directly in place when arrays sort or filter.',
          syntax: `{#each items as item, idx (item.id)}\n  <Row {item} index={idx} />\n{:else}\n  <p>No items match.</p>\n{/each}`,
          keyRules: ['Always provide a unique stable `(item.id)` key expression on dynamic `{#each}` loops.', 'Leverage `{:else}` directly inside `{#each}` cleanly for empty-state fallbacks!'],
          commonMistakes: ['Omitting `(item.id)` leaves Svelte diffing strictly by slot index (breaking component local state & CSS transitions!).', 'Putting index `(i)` in `{#each items as item, i (i)}` defeats keying on deletions/reorders.'],
          terminology: [
            { term: 'Keyed {#each}', definition: 'Parenthesized unique expression `(item.id)` anchoring DOM nodes strictly to entity identity.' },
            { term: '{@const}', definition: 'Block-scoped read-only local template variable helper computed cleanly inside `{#each}` or `{#if}`.' }
          ],
          code: `function reconcileEach(prevIds, nextItems) {\n  const oldSet = new Set(prevIds);\n  if (nextItems.length === 0) return 'ELSE_EMPTY';\n  return nextItems.map((x) => (oldSet.has(x.id) ? 'KEEP:' : 'NEW:') + x.id).join(',');\n}\nconsole.log(reconcileEach(['a', 'b'], [{ id: 'b' }, { id: 'c' }]));\nconsole.log(reconcileEach(['a'], []));`,
          expectedOutput: 'KEEP:b,NEW:c\nELSE_EMPTY',
          lineByLine: [
            { line: 'nextItems.length === 0 -> ELSE_EMPTY', explanation: 'Models Svelte `{:else}` block running automatically on empty lists.' }
          ],
          exercise: {
            title: 'Keyed `{#each}` Diff Tracker',
            question: 'Write `eachDiff(idsRaw)` reading `prev|next` CSV from `stdin` (`1,2|2,3`) printing `"EMPTY"` if `next` is blank else comma-joined `KEEP:<id>`/`NEW:<id>`.',
            requirements: ['Match by stable ID cleanly ignoring positions', 'Handle empty `{:else}` list safely'],
            starterCode: `function eachDiff(raw) {\n  // TODO\n}\nconsole.log(eachDiff(stdin || '1,2|2,3'));`,
            hint: 'Split on `|`, guard blank `next`, build `Set` from previous IDs.',
            testCases: [
              { input: '1,2|2,3', expectedOutput: 'KEEP:2,NEW:3' },
              { input: '1,2|', expectedOutput: 'EMPTY' }
            ],
            solutionCode: `function eachDiff(raw) {\n  const [p, n = ''] = raw.trim().split('|');\n  if (!n.trim()) return 'EMPTY';\n  const prev = new Set(p.split(',').filter(Boolean));\n  return n.split(',').map((id) => (prev.has(id) ? 'KEEP:' : 'NEW:') + id).join(',');\n}\nconsole.log(eachDiff(stdin || '1,2|2,3'));`,
            solutionExplanation: 'Preserves child state & focus across deletes/reorders by entity identity.'
          },
          mcqs: [
            { q: 'Why add `(row.id)` in `{#each rows as row (row.id)}` even if Svelte compiles fine without parentheses?', opts: ['Faster CSS', 'Without `(row.id)`, Svelte falls back cleanly to index diffing—deleting or sorting rows scrambles child checkboxes and inputs!', 'Needed for TypeScript', 'Adds animation'], ans: 1, exp: 'Key dynamic loops consistently by entity ID.' },
            { q: 'Built-in Svelte syntax rendering an empty-state message cleanly right inside `{#each}` without wrapping an extra `{#if items.length === 0}`?', opts: ['`{:empty}`', '`{:else}` directly before `{/each}`!', '`{:default}`', '`{:catch}`'], ans: 1, exp: 'Clean native empty list handling right inside the block.' },
            { q: 'Where may `{@const area = w * h}` appear validly inside Svelte templates?', opts: ['Top of HTML anywhere', 'Strictly as an immediate child inside logic blocks (`{#each}`, `{#if}`, `{#snippet}`, or `<Component>`)!', 'Inside `<script>`', 'Inside `<style>`'], ans: 1, exp: 'Block-scoped helper avoiding script state clutter.' },
            { q: 'How do you iterate cleanly over a `Set` or `Map` or `new Array(5)` in Svelte templates?', opts: ['Convert to JSON string', 'Svelte `{#each iterable as x}` iterates ANY JS iterable (`Set`, `Map.entries()`, `{ length: 5 }`) directly!', 'Only Arrays work', 'Use `for` tag'], ans: 1, exp: '`{#each { length: 5 }, idx}` renders 5 skeleton placeholders effortlessly!' },
            { q: 'Why NEVER put `Math.random()` inside the key expression `(Math.random())`?', opts: ['No numbers allowed', 'Destroys and recreates every DOM row on every micro-update, wiping input focus and scroll!', 'Fails Vite', 'Turns key string'], ans: 1, exp: 'Keys must be stable across updates.' }
          ]
        },
        {
          id: 'sv-props-bindable-events',
          title: '`$props()`, `$bindable()`, Two-Way `bind:value` & Event Callback Props',
          chapterTitle: 'Chapter 1: Svelte 5 Runes Core',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['Destructuring $props() + defaults', 'Rest ...attrs forwarding to DOM', 'Explicit $bindable() opt-in', 'Function callback props vs old dispatcher'],
          shortSummary: 'Declare crisp component contracts with destructured `$props()`, pass rest attributes transparently via `...rest`, and opt props cleanly into two-way binding solely with `$bindable()`.',
          whyImportant: 'Svelte 5 blocks unexpected parent two-way `bind:prop` mutations silently unless the child explicitly marks that prop `$bindable()`!',
          realWorldUse: 'Custom form inputs (`bind:value`), modal open toggles (`bind:open`), and forwarded ARIA button wrappers.',
          explanation: [
            '`let { label, value = $bindable(""), onSave, ...rest } = $props();` makes parent-child data contracts crystal clear.',
            'Because DOM events are plain callback props (`onclick`, `onchange`), parents pass `onSave={(item) => ...}` directly without `createEventDispatcher`!'
          ],
          howItWorks: 'Spreading `{...rest}` straight onto `<button {...rest}>` passes `aria-label`, `class`, `disabled`, and event callbacks cleanly.',
          syntax: `let { open = $bindable(false), title = 'Modal', ...rest } = $props();`,
          keyRules: ['Keep props read-only by default—add `$bindable()` strictly when child two-way mutation is intended.', 'Forward `{...rest}` on reusable wrapper primitives so callers keep ARIA/disabled control.'],
          commonMistakes: ['Mutating a plain non-`$bindable` prop inside a child component throws dev warnings (`ownership_invalid_mutation`)!', 'Using legacy `export let` together with Svelte 5 `$props()` in the same component (illegal mixing!).'],
          terminology: [
            { term: '$bindable()', definition: 'Explicit opt-in marker permitting parents to attach two-way `bind:prop` cleanly onto a `$props()` field.' },
            { term: 'Props Spreading {...rest}', definition: 'Forwarding arbitrary caller attributes/ARIA/handlers down to underlying native DOM elements.' }
          ],
          code: `function initComponentProps(passed) {\n  const { variant = 'primary', label = 'Run', ...rest } = passed;\n  return { variant, label, forwardedKeys: Object.keys(rest) };\n}\nconsole.log(JSON.stringify(initComponentProps({ label: 'Submit', disabled: true, 'aria-label': 'Save' })));`,
          expectedOutput: '{"variant":"primary","label":"Submit","forwardedKeys":["disabled","aria-label"]}',
          lineByLine: [
            { line: '{ variant = \'primary\', label = \'Run\', ...rest }', explanation: 'Defaults clean prop values while forwarding remaining ARIA/HTML attributes downward.' }
          ],
          exercise: {
            title: 'Props Contract & Default Normalizer',
            question: 'Write `resolveProps(passed)` defaulting `size: "md"` and collecting extra attributes (`stdin`: `size=lg,disabled=true` or `disabled=true`).',
            requirements: ['Apply default `size = "md"` cleanly when omitted', 'Preserve forwarded rest attributes cleanly'],
            starterCode: `function resolveProps(raw) {\n  // TODO\n}\nconsole.log(JSON.stringify(resolveProps((stdin || 'disabled=true').trim())));`,
            hint: 'Parse `k=v` pairs into an object, destructure `{ size = "md", ...rest }`.',
            testCases: [
              { input: 'disabled=true', expectedOutput: '{"size":"md","rest":{"disabled":"true"}}' },
              { input: 'size=lg,disabled=true', expectedOutput: '{"size":"lg","rest":{"disabled":"true"}}' }
            ],
            solutionCode: `function resolveProps(raw) {\n  const obj = Object.fromEntries(raw.split(',').filter(Boolean).map((p) => p.split('=')));\n  const { size = 'md', ...rest } = obj;\n  return { size, rest };\n}\nconsole.log(JSON.stringify(resolveProps((stdin || 'disabled=true').trim())));`,
            solutionExplanation: 'Models exact Svelte 5 destructured `$props()` defaults and rest attribute separation.'
          },
          mcqs: [
            { q: 'How do you make a `open` prop safely two-way bindable (`<Modal bind:open />`) in Svelte 5?', opts: ['Automatic for all props', 'Declare `let { open = $bindable(false) } = $props();` explicitly in `Modal.svelte`!', 'Use `createEventDispatcher`', 'Put in store'], ans: 1, exp: 'Prevents accidental silent child mutations on one-way props cleanly!' },
            { q: 'Syntax difference for click events inside Svelte 5 compared to Svelte 4?', opts: ['Changed to `@click`', 'Removed colon: `onclick={handler}` instead of `on:click={handler}`!', 'Still `on:click` only', 'Uses `v-on`'], ans: 1, exp: 'Standard DOM property naming works seamlessly with `{...props}`!' },
            { q: 'Why does Svelte warn cleanly if you write `export let title` inside a file using `$state()`?', opts: ['No warning', 'Runes mode forbids mixing legacy Svelte 4 `export let` syntax—switch to `let { title } = $props();`!', 'CSS conflict', 'Breaks SSR'], ans: 1, exp: 'Consistent Runes mode per component file.' },
            { q: 'How do you handle `bind:value` cleanly alongside transforming input text to uppercase cleanly in Svelte 5?', opts: ['Mutation loop', 'Pass getter/setter function bindings (`bind:value={() => val, (v) => val = v.toUpperCase()}`)!', 'Needs `setInterval`', 'Disables keyboard'], ans: 1, exp: 'Svelte 5 function bindings provide clean controlled input transforms cleanly without extra state!' },
            { q: 'When forwarding `{...rest}` onto `<button {...rest}>`, how should `class` overrides combine safely?', opts: ['Overwrite completely', 'Write `class={["base-btn", rest.class]}` cleanly or `twMerge` so parent classes augment instead of erasing component defaults!', 'Skip class', 'Inline styles'], ans: 1, exp: 'Svelte 5.16+ cleanly joins class arrays/objects via clsx rules natively!' }
          ]
        },
        {
          id: 'sv-effects-snippets',
          title: '`$effect` Lifecycle Discipline & Reusable `{#snippet}` Blocks',
          chapterTitle: 'Chapter 1: Svelte 5 Runes Core',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Keep $effect strictly for external sync + teardown', 'Reading untrack() safely', 'Replacing legacy slots with {#snippet}', '{@render children?.()} composition'],
          shortSummary: 'Reserve `$effect` purely for DOM/timer/network synchronization returning teardown functions cleanly, and build typed inline/component UI slots using `{#snippet}` + `{@render}`.',
          whyImportant: 'Replacing Svelte 4 `<slot let:item>` confusion with `{#snippet row(item)}` brings full lexical scope + TypeScript inference + lightweight reusable markup inside ONE file!',
          realWorldUse: 'Canvas chart syncing, WebSocket teardown inside `$effect`, and scoped table row snippets.',
          explanation: [
            'Never mutate component state `$state` inside `$effect` to simulate derived values—use `$derived`! Reserve `$effect(() => { const id = setInterval(...); return () => clearInterval(id); })` strictly for synchronizing external APIs/timers.',
            'Define reusable markup fragments locally via `{#snippet badge(label)}...{/snippet}` and pass snippets seamlessly straight as component props (`<Table>{#snippet row(item)}...{/snippet}</Table>` rendered via `{@render row(item)}`)!'
          ],
          howItWorks: '`untrack(() => count)` lets an `$effect` read another `$state` variable WITHOUT subscribing to its updates—breaking unwanted re-run loops cleanly.',
          syntax: `{#snippet pill(txt)}<span class="pill">{txt}</span>{/snippet}\n{@render pill('Svelte 5')}`,
          keyRules: ['Always return a cleanup callback from `$effect` for intervals, subscriptions, or `AbortController` fetches.', 'Prefer `{#snippet}` + `{@render}` over legacy Svelte 4 `<slot>` tags.'],
          commonMistakes: ['Writing an `$effect` that BOTH reads AND writes the same `$state` triggers infinite loop errors (`effect_update_depth_exceeded`)!', 'Calling `{@render children()}` directly when `children` might be omitted—write `{@render children?.()}` safely!'],
          terminology: [
            { term: '{#snippet} / {@render}', definition: 'Svelte 5 composable parameterized template functions replacing legacy slots seamlessly.' },
            { term: 'untrack()', definition: 'Reads a reactive signal inside `$effect` or `$derived` without adding it as a re-run trigger.' }
          ],
          code: `function runSvelteEffectTeardown(deps) {\n  const trace = [];\n  let stop = null;\n  for (const d of deps) {\n    if (stop) stop();\n    trace.push('effect:' + d);\n    stop = () => trace.push('teardown:' + d);\n  }\n  if (stop) stop();\n  return trace;\n}\nconsole.log(runSvelteEffectTeardown(['sv', 'svelte']).join(' -> '));`,
          expectedOutput: 'effect:sv -> teardown:sv -> effect:svelte -> teardown:svelte',
          lineByLine: [
            { line: 'if (stop) stop()', explanation: 'Runs returned `$effect` teardown cleanly right before the next reactive re-run or component unmount.' }
          ],
          exercise: {
            title: 'Safe `{@render}` Optional Snippet Guard',
            question: 'Write `renderSlot(hasSnippet, label)` returning `"SNIPPET:" + label` when `hasSnippet === "true"` else `"FALLBACK"` (`stdin`: `false:Badge`).',
            requirements: ['Guard optional snippet props safely like `{@render header?.()}`', 'Print rendered slot label'],
            starterCode: `function renderSlot(has, lbl) {\n  // TODO\n}\nconst [h, l] = (stdin || 'false:Badge').trim().split(':');\nconsole.log(renderSlot(h, l));`,
            hint: 'Return `has === "true" ? "SNIPPET:" + lbl : "FALLBACK"`.',
            testCases: [
              { input: 'false:Badge', expectedOutput: 'FALLBACK' },
              { input: 'true:Badge', expectedOutput: 'SNIPPET:Badge' }
            ],
            solutionCode: `function renderSlot(has, lbl) {\n  return has === 'true' ? 'SNIPPET:' + lbl : 'FALLBACK';\n}\nconst [h, l] = (stdin || 'false:Badge').trim().split(':');\nconsole.log(renderSlot(h, l));`,
            solutionExplanation: 'Prevents `TypeError: children is not a function` cleanly when callers omit optional snippets.'
          },
          mcqs: [
            { q: 'Why does calling `{@render header()}` inside a reusable `<Card>` crash when callers pass `<Card>Body only</Card>` without a `header` snippet?', opts: ['CSS error', 'Optional snippet props can be `undefined`—always guard via `{@render header?.()}` (or `{#if header}`)!', 'Needs `$effect`', 'Skips DOM'], ans: 1, exp: 'Optional chaining prevents undefined invocation crashes.' },
            { q: 'When does `$effect` run relative to Svelte SSR on the server?', opts: ['Runs twice on server', '`$effect` NEVER runs during server-side rendering—strictly browser-only after mount!', 'Blocks SSR HTML', 'Caches HTTP'], ans: 1, exp: 'Safe spot for `window`, `canvas`, and DOM focus cleanly!' },
            { q: 'What bug throws `effect_update_depth_exceeded` in Svelte 5?', opts: ['Too many `{#each}` loops', 'Mutating a `$state` inside an `$effect` that ALSO reads that same `$state` cleanly creating an infinite cycle!', 'Missing key', 'SSR HTML tag'], ans: 1, exp: 'Move derived calculations into `$derived`, and use `untrack()` when truly needed inside `$effect`.' },
            { q: 'Big win of Svelte 5 `{#snippet row(item)}` over legacy Svelte 4 `<slot name="row" let:item>`?', opts: ['Less CSS', 'Works cleanly both as local reusable template helpers AND typed component props with zero magic `$$slots` hacks!', 'No compile step', 'Runs offline only'], ans: 1, exp: 'Unifies reusable template blocks cleanly.' },
            { q: 'Hook variant running synchronously RIGHT BEFORE Svelte writes reactive DOM mutations (useful for measuring scroll position before paint)?', opts: ['`$effect`', '`$effect.pre(() => ...)`!', '`$derived.by`', '`onMount`'], ans: 1, exp: 'Equivalent to React `useLayoutEffect` cleanly for auto-scrolling chat threads!' }
          ]
        },
        {
          id: 'sv-async-await',
          title: 'Async Templates (`{#await}`), Fetch Race Guards & Transitions',
          chapterTitle: 'Chapter 1: Svelte 5 Runes Core',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['{#await promise} {:then data} {:catch err}', 'AbortController inside $effect fetches', 'Built-in transition:fade / flip animations', 'prefers-reduced-motion safety'],
          shortSummary: 'Render Promise states declaratively with `{#await}` blocks, cancel racing client fetches inside `$effect`, and animate keyed lists smoothly with `animate:flip` & `transition:fade`.',
          whyImportant: 'Calling `fetch()` asynchronously inside `{#await}` when parameters flicker quickly can trigger stale-data races unless guarded by `AbortController` or SvelteKit load functions!',
          realWorldUse: 'Declarative promise loading states, smooth slide drawers (`transition:slide`), and reorderable lists (`animate:flip`).',
          explanation: [
            '`{#await userPromise} <Spinner /> {:then user} <Card {user} /> {:catch err} <ErrorBanner {err} /> {/await}` handles every async state concisely.',
            'Remember: animations on keyed `{#each items as x (x.id)}` use `animate:flip` for reorder slides and `transition:fade` / `transition:fly` cleanly—always testing reduced-motion behavior!'
          ],
          howItWorks: 'Svelte 5 compiles `transition:` directives cleanly directly into native Web Animations / CSS keyframes (`@keyframes`) running smoothly off the main JS thread!',
          syntax: `{#await fetchData() then rows}\n  {#each rows as r (r.id)}<div transition:fade>{r.name}</div>{/each}\n{:catch e}<p>{e.message}</p>{/await}`,
          keyRules: ['Never recreate a brand-new `fetch(...)` inside an expression triggered every unrelated click—store or derive the promise cleanly.', 'Include `local` modifier (`transition:fade|local`) or keep Svelte 5 defaults (local by default!) so parent route swaps don’t freeze.'],
          commonMistakes: ['Writing `{#await getItems()}` where `getItems()` is NOT reactive or leaks un-aborted races on rapid query edits.', 'Animating `{#each}` without a key `(item.id)` throws a compile error if `animate:flip` is attached!'],
          terminology: [
            { term: '{#await} Block', definition: 'Built-in Svelte control flow branching pending, fulfilled (`:then`), and rejected (`:catch`) Promise states.' },
            { term: 'Local Transition Default', definition: 'Svelte 5 default only running element transitions when their direct owning block mounts/unmounts, not ancestor containers.' }
          ],
          code: `function runAwaitBranch(state, value) {\n  if (state === 'pending') return 'SHOW_SKELETON';\n  if (state === 'rejected') return 'SHOW_ERROR:' + value;\n  return 'SHOW_DATA:' + value;\n}\nconsole.log(runAwaitBranch('pending', null));\nconsole.log(runAwaitBranch('resolved', 'Tracks Ready'));`,
          expectedOutput: 'SHOW_SKELETON\nSHOW_DATA:Tracks Ready',
          lineByLine: [
            { line: "state === 'rejected'", explanation: 'Handles failed promises cleanly inside `{:catch err}` branch without silent crashes.' }
          ],
          exercise: {
            title: '`{#await}` Async Branch Resolver',
            question: 'Write `awaitState(status, payload)` handling `"pending"`, `"then"`, and `"catch"` cleanly (`stdin`: `catch:Timeout` -> `ERROR:Timeout`).',
            requirements: ['Map all 3 Promise lifecycle branches cleanly', 'Print exact status prefix'],
            starterCode: `function awaitState(st, val) {\n  // TODO\n}\nconst [s, v = ''] = (stdin || 'catch:Timeout').trim().split(':');\nconsole.log(awaitState(s, v));`,
            hint: 'Return `"LOADING"` for `"pending"`, `"DATA:" + val` for `"then"`, else `"ERROR:" + val`.',
            testCases: [
              { input: 'catch:Timeout', expectedOutput: 'ERROR:Timeout' },
              { input: 'then:Done', expectedOutput: 'DATA:Done' },
              { input: 'pending:', expectedOutput: 'LOADING' }
            ],
            solutionCode: `function awaitState(st, val) {\n  if (st === 'pending') return 'LOADING';\n  if (st === 'then') return 'DATA:' + val;\n  return 'ERROR:' + val;\n}\nconst [s, v = ''] = (stdin || 'catch:Timeout').trim().split(':');\nconsole.log(awaitState(s, v));`,
            solutionExplanation: 'Covers pending, fulfilled, and error Promise states cleanly via `{#await}`.'
          },
          mcqs: [
            { q: 'Why does Svelte compiler reject `<div animate:flip>` inside `{#each items as item}` WITHOUT `(item.id)`?', opts: ['Needs CSS flex', '`animate:flip` measures position before/after reorder strictly using keyed `(item.id)` node identity!', 'Missing transition', 'Deprecated in v5'], ans: 1, exp: 'Keyed loops are mandatory for FLIP layout animations.' },
            { q: 'If `{#await fetchProfile() then user}` omits `{:catch err}` and `fetchProfile()` rejects cleanly?', opts: ['Shows empty div', 'Unhandled Promise rejection occurs—always include `:catch err` or handle error fallback safely!', 'Auto retries', 'Shows skeleton'], ans: 1, exp: 'Never leave promise rejections unhandled in UI components.' },
            { q: 'Shorthand `{#await promise then data}` omitting the pending block is ideal when?', opts: ['Always', 'When you want zero spinner flash on super-fast cached data or preserve clean minimal UI before resolve!', 'Error only', 'Server only'], ans: 1, exp: 'Renders nothing cleanly until resolution.' },
            { q: 'Important change in Svelte 5 transitions (`transition:fade`) vs older Svelte 4 global defaults?', opts: ['Removed CSS', 'Transitions are LOCAL by default in Svelte 5 so toggling a modal/route doesn’t stall child elements inside!', 'Needs jQuery', 'Double duration'], ans: 1, exp: 'Explicitly write `|global` only when child elements truly want ancestor cascading.' },
            { q: 'How do CSS-based Svelte `transition:` animations stay smooth even when browser JS is busy?', opts: ['`setInterval` loop', 'Svelte schedules native Web Animations API / CSS `@keyframes` cleanly on the compositor layer!', 'Web Workers', 'Hidden canvas'], ans: 1, exp: '60–120fps buttery smooth enter/leave animations.' }
          ]
        },
        {
          id: 'sv-stores-sveltekit',
          title: 'SvelteKit Routing, `+page.ts` Loaders, Form Actions & Progressive Enhancement',
          chapterTitle: 'Chapter 1: Svelte 5 Runes Core',
          difficulty: 'Intermediate',
          estimatedMinutes: 22,
          subtopics: ['Universal +page.ts vs Server +page.server.ts', 'Form Actions + use:enhance', 'fail(400) error state preservation', 'Scoped invalidate("app:tracks")'],
          shortSummary: 'Build full-stack SvelteKit routes splitting public loaders (`+page.ts`), private DB loaders (`+page.server.ts`), and progressively enhanced Form Actions (`use:enhance`).',
          whyImportant: 'Mixing `DATABASE_URL` or private cookie logic inside universal `+page.ts` instead of `+page.server.ts` leaks server code into client browsers—`.server.` files never bundle to clients!',
          realWorldUse: 'Authenticated dashboards, database forms working cleanly even pre-JS (`use:enhance`), and custom API endpoints (`+server.ts`).',
          explanation: [
            'Files named `+page.server.ts` run strictly on the server (secrets & Postgres safe!); universal `+page.ts` runs on server SSR first AND directly in browser during client navigation.',
            'Attach `<form method="POST" use:enhance>` cleanly onto native forms so edits mutate DB without full-page reloads while returning typed `fail(400, { email, error })` validation cleanly.'
          ],
          howItWorks: 'Using SvelteKit’s provided `fetch` argument (`export const load = async ({ fetch }) => ...`) forwards browser cookies automatically on SSR AND deduplicates JSON inline inside HTML so zero duplicate client fetch fires!',
          syntax: `// +page.server.ts:\nexport const actions = { default: async ({ request, locals }) => { if (!locals.user) return fail(401); ... } };`,
          keyRules: ['ALWAYS use SvelteKit’s injected `{ fetch }` inside `load()` functions rather than global `fetch`!', 'Keep secret keys & raw DB logic strictly inside `*.server.ts` / `$lib/server/*` modules!'],
          commonMistakes: ['Calling global `fetch("/api/tracks")` inside `+page.ts` drops user cookies on SSR and fires duplicate client requests!', 'Trusting client inputs in Form Actions without checking `locals.user` authorization!'],
          terminology: [
            { term: '+page.server.ts', definition: 'Server-only SvelteKit route module handling secret DB queries and Form Actions safely.' },
            { term: 'use:enhance', definition: 'Progressive enhancement directive upgrading native HTML POST forms cleanly into smooth JS-powered submissions.' }
          ],
          code: `function runSvelteKitAction({ user, email }) {\n  if (!user) return { status: 401, type: 'failure', data: { error: 'Auth required' } };\n  if (!email.includes('@')) return { status: 400, type: 'failure', data: { email, error: 'Invalid email' } };\n  return { status: 200, type: 'success', data: { saved: true } };\n}\nconsole.log('bad email:', JSON.stringify(runSvelteKitAction({ user: 'u1', email: 'bad' })));\nconsole.log('ok:', JSON.stringify(runSvelteKitAction({ user: 'u1', email: 'ada@app.io' })));`,
          expectedOutput: 'bad email: {"status":400,"type":"failure","data":{"email":"bad","error":"Invalid email"}}\nok: {"status":200,"type":"success","data":{"saved":true}}',
          lineByLine: [
            { line: '{ status: 400, type: \'failure\' }', explanation: 'Models SvelteKit `fail(400, { email, error })` keeping valid input text intact for inline fixes.' }
          ],
          exercise: {
            title: 'SvelteKit Loader Isolation & Auth Gate',
            question: 'Write `checkKitLoader(needsSecretDb)` returning `"+page.server.ts"` if `"true"`, else `"+page.ts"` (`stdin`).',
            requirements: ['Enforce server-only file suffix whenever private keys/DB run', 'Print exact SvelteKit filename'],
            starterCode: `function pickLoaderFile(secret) {\n  // TODO\n}\nconsole.log(pickLoaderFile((stdin || 'true').trim()));`,
            hint: 'Return `secret === "true" ? "+page.server.ts" : "+page.ts"`.',
            testCases: [
              { input: 'true', expectedOutput: '+page.server.ts' },
              { input: 'false', expectedOutput: '+page.ts' }
            ],
            solutionCode: `function pickLoaderFile(secret) {\n  return secret === 'true' ? '+page.server.ts' : '+page.ts';\n}\nconsole.log(pickLoaderFile((stdin || 'true').trim()));`,
            solutionExplanation: 'Prevents accidental credential leaks into browser bundles cleanly via `.server.` boundary enforcement.'
          },
          mcqs: [
            { q: 'Why MUST SvelteKit `load({ fetch })` functions use the destructured `fetch` argument rather than native global `window.fetch`?', opts: ['No reason', 'SvelteKit’s injected `fetch` forwards relative URLs cleanly during Node SSR, preserves session cookies, and embeds JSON directly to stop duplicate browser fetches!', 'Global `fetch` throws syntax error', 'Adds CSS'], ans: 1, exp: 'Zero duplicate requests and seamless auth cookie SSR forwarding.' },
            { q: 'Security reason NEVER to import `$lib/server/db` inside `+page.ts` (without `.server`)?', opts: ['Slower CSS', '`+page.ts` ALSO runs in the client browser—put DB calls solely inside `+page.server.ts` so `$lib/server/` enforces build-time secret safety!', 'No TypeScript', 'Breaks `<form>`'], ans: 1, exp: 'SvelteKit explicitly blocks importing `$lib/server/` from client modules!' },
            { q: 'What does `return fail(400, { email, missing: true })` inside a SvelteKit Form Action pass cleanly back to `+page.svelte`?', opts: ['Crashes app into `+error.svelte`', 'Sets HTTP 400 cleanly while populating `form` prop in `+page.svelte` so invalid field errors display without wiping user text!', 'Reloads route', 'Logs out'], ans: 1, exp: 'Clean error handling without jarring error boundary pages.' },
            { q: 'What preserves smooth no-reload SPA UX on native `<form method="POST">` forms in SvelteKit?', opts: ['`preventDefault` manually everywhere', 'Add `use:enhance` directly on `<form method="POST" use:enhance>`!', '`data-sveltekit-reload`', '`onsubmit="false"`'], ans: 1, exp: 'Automatically updates `form` prop, refreshes `load()` dependencies, and keeps HTML working pre-hydration!' },
            { q: 'How do you refresh ONLY a lightweight bookmark widget cleanly after a custom fetch rather than re-running every `load()`?', opts: ['`location.reload()`', 'Call `depends("app:bookmarks")` in `load` and trigger `invalidate("app:bookmarks")` cleanly!', '`invalidateAll()` everywhere', 'Clear localStorage'], ans: 1, exp: 'Surgical invalidation saves server work cleanly.' }
          ]
        }
      ]
    },
    {
      id: 'sv-m2-components-state-routing',
      title: 'Module 2: State Stores, Context, Classes, Routing & Actions',
      description: 'Master SSR-safe Context vs universal .svelte.js state, DOM actions (use:*), class bindings, media reactivity, and SvelteKit hooks/guards.',
      topics: [
        {
          id: 'sv-context-vs-global-ssr',
          title: 'SSR-Safe `setContext` vs Module Singletons in `.svelte.js`',
          chapterTitle: 'Chapter 2: Context & Routing Architecture',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Cross-request SSR state leak risk', 'Root +layout setContext() isolation', 'Mutable class state stores (.svelte.ts)', 'Clean getContext wrappers'],
          shortSummary: 'Eliminate SSR cross-user data leaks by pairing reactive `$state` classes inside `setContext()` during component init instead of mutable module-level singletons.',
          whyImportant: 'Declaring `export const userState = $state({ name: null })` at top module scope in SvelteKit leaks User A’s session straight to User B inside long-running Node servers!',
          realWorldUse: 'SSR-safe auth contexts, multi-toast notification queues, and complex canvas/IDE editor state trees.',
          explanation: [
            'Just like Vue/Next.js SSR, module-level `$state` variables live across requests on the Node server! Put user/request-scoped stores inside `setContext("user", new UserStore())` inside root `+layout.svelte`!',
            'Passing a `() => user` reactive getter or reactive `$state` class instance into `setContext()` keeps descendants completely reactive without breaking SSR isolation!'
          ],
          howItWorks: 'Because `setContext` binds strictly onto the per-request Svelte component tree hierarchy, Request #1 and Request #2 stay 100% isolated.',
          syntax: `// +layout.svelte:\nsetContext(AUTH_KEY, new AuthState(data.user)); // unique per SSR render & browser tab!`,
          keyRules: ['Never store per-user auth/cart state in global module-level `$state` on SSR servers—bind via `setContext()`.', 'Keep `setContext()`/`getContext()` calls synchronously at top level during component initialization.'],
          commonMistakes: ['Putting `export const cart = $state([])` in `cart.svelte.js` inside an SSR SvelteKit app leaks carts between users!', 'Calling `getContext()` inside async `onMount` or click callbacks throws `lifecycle_outside_component`.'],
          terminology: [
            { term: 'Per-Request Context', definition: 'Initializing `$state` classes cleanly via root `setContext()` so SSR server requests remain completely isolated.' },
            { term: 'Class $state Fields', definition: 'Svelte 5 classes using `count = $state(0)` fields inside `.svelte.ts` modules with strict method encapsulation.' }
          ],
          code: `class ToastQueue {\n  constructor() { this.items = []; }\n  push(msg) { this.items = [...this.items, msg]; }\n}\nconst req1Ctx = new ToastQueue(); req1Ctx.push('Saved A');\nconst req2Ctx = new ToastQueue();\nconsole.log('req1:', req1Ctx.items.length, 'req2 isolated:', req2Ctx.items.length);`,
          expectedOutput: 'req1: 1 req2 isolated: 0',
          lineByLine: [
            { line: 'new ToastQueue() per request/root', explanation: 'Guarantees User B starts clean with zero leftover User A items on SSR Node servers.' }
          ],
          exercise: {
            title: 'SSR Context Isolation Audit',
            question: 'Return `"SAFE_PER_REQUEST"` for `"setContext(new Store())"` and `"LEAK_RISK"` for `"export let user = $state()"` (`stdin`).',
            requirements: ['Flag module-global mutable state leak risks on SSR cleanly', 'Print exact verdict'],
            starterCode: `function auditStoreScope(pattern) {\n  // TODO\n}\nconsole.log(auditStoreScope((stdin || 'export let user = $state()').trim()));`,
            hint: 'Return `pattern.includes("setContext") ? "SAFE_PER_REQUEST" : "LEAK_RISK"`.',
            testCases: [
              { input: 'export let user = $state()', expectedOutput: 'LEAK_RISK' },
              { input: 'setContext(new Store())', expectedOutput: 'SAFE_PER_REQUEST' }
            ],
            solutionCode: `function auditStoreScope(pattern) {\n  return pattern.includes('setContext') ? 'SAFE_PER_REQUEST' : 'LEAK_RISK';\n}\nconsole.log(auditStoreScope((stdin || 'export let user = $state()').trim()));`,
            solutionExplanation: 'Prevents cross-request state leaks cleanly in SvelteKit server deployments.'
          },
          mcqs: [
            { q: 'Why does `export const currentUser = $state({ name: "" })` inside `auth.svelte.js` create a dangerous bug in SSR SvelteKit?', opts: ['No CSS', 'Module top-level state lives shared inside Node memory across concurrent requests, leaking User A data to User B!', 'Syntax crash', 'Fails Tailwind'], ans: 1, exp: 'Instantiate per-request stores via `setContext()` in root `+layout.svelte` or `$app/state` `page.data`!' },
            { q: 'When passing reactive state into `setContext("count", ...)`, why pass a class with `$state` fields or getter `{ get count() }` instead of raw `count` number?', opts: ['Shorter JS', 'Context values are NOT reactive wrappers automatically—passing a primitive number copies a frozen static snapshot!', 'Faster CSS', 'Adds types'], ans: 1, exp: 'Reactive `$state` object/class properties track dynamically when read inside consumers.' },
            { q: 'Can legacy Svelte 4 `writable()` / `readable()` stores STILL work in Svelte 5?', opts: ['Removed cleanly', 'Yes! `$store` auto-subscription works identically alongside modern `$state` runes for smooth upgrades!', 'Only in client', 'Throws warnings'], ans: 1, exp: 'Gradual migration works smoothly file by file.' },
            { q: 'Svelte 5 reactive replacement cleanly replacing `$app/stores` `page` store?', opts: ['`window.location`', '`import { page } from "$app/state"` (no `$page` prefix needed cleanly in Runes mode)!', '`getContext("url")`', '`usePathname`'], ans: 1, exp: 'SvelteKit 2.12+ `$app/state` exports pure fine-grained signals directly.' },
            { q: 'Where does calling `setContext(KEY, val)` throw a runtime error?', opts: ['In `+layout.svelte` init', 'Inside async callbacks, `setTimeout`, or `(onclick)` handlers after component mount init completes!', 'Inside `<script>` root', 'In child init'], ans: 1, exp: 'Call `setContext`/`getContext` strictly synchronously at top component initialization.' }
          ]
        },
        {
          id: 'sv-actions-dom-attachments',
          title: 'DOM Actions (`use:clickOutside`), Media Signals & `{@attach}`',
          chapterTitle: 'Chapter 2: Context & Routing Architecture',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Reusable use:action lifecycle', 'Returning { destroy, update } cleanup', 'Svelte 5.29 {@attach} clean attachments', 'Keyboard Escape / focus actions'],
          shortSummary: 'Encapsulate reusable DOM interactions (`clickOutside`, tooltip positioning, resize observers) via Svelte `use:action` (or modern `{@attach}`) with guaranteed teardown.',
          whyImportant: 'Repeating `window.addEventListener("keydown", ...)` cleanup boilerplate across 10 dropdown components duplicates code—one clean 8-line action handles all of them!',
          realWorldUse: 'Dropdown click-outside closing, auto-focus traps, and IntersectionObserver lazy triggers.',
          explanation: [
            'A Svelte DOM action `function clickOutside(node, cb)` runs on mount and returns `{ destroy() { ... } }` (plus optional `update(newParams)`!)—zero manual `onDestroy` needed at callers!',
            'Remember: clean up listeners carefully in `destroy()` AND guard `document` access naturally (actions ONLY execute inside browsers, never SSR!).'
          ],
          howItWorks: 'Svelte calls actions automatically right when the element mounts into real browser DOM and calls `destroy()` automatically when `{#if}` removes the element.',
          syntax: `function autofocus(node) {\n  node.focus();\n  return { destroy() {} };\n}\n// <input use:autofocus />`,
          keyRules: ['Always clean up document/window listeners inside the action’s returned `destroy()` function.', 'In actions accepting reactive callbacks/params, keep latest `cb` cleanly via `update(nextCb)`.'],
          commonMistakes: ['Ignoring `update(newParam)` leaves an action reading stale initial parameter values cleanly when props update!', 'Using heavy actions for plain reactive UI logic that cleaner declarative state handles natively.'],
          terminology: [
            { term: 'Svelte Action (use:fn)', definition: 'Function hooking directly onto element mount/update/unmount lifecycle (`{ update, destroy }`).' },
            { term: '{@attach} (Svelte 5.29+)', definition: 'Modern reactive attachment rune re-running teardown cleanly whenever read `$state` deps update inside.' }
          ],
          code: `function mountActionSim(paramsList) {\n  const log = ['mount:' + paramsList[0]];\n  for (let i = 1; i < paramsList.length; i++) log.push('update:' + paramsList[i]);\n  log.push('destroy');\n  return log;\n}\nconsole.log(mountActionSim(['300ms', '500ms']).join(' -> '));`,
          expectedOutput: 'mount:300ms -> update:500ms -> destroy',
          lineByLine: [
            { line: 'update:500ms -> destroy', explanation: 'Models Svelte calling `update()` on parameter change and `destroy()` automatically on unmount.' }
          ],
          exercise: {
            title: 'Action Lifecycle Teardown Simulator',
            question: 'Write `actionTrace(hasDestroy)` returning `"CLEAN_NO_LEAK"` if `"true"` else `"LEAKED_LISTENER"` (`stdin`: `true`).',
            requirements: ['Verify action returns cleanup teardown cleanly', 'Print verdict string'],
            starterCode: `function actionTrace(hasDestroy) {\n  // TODO\n}\nconsole.log(actionTrace((stdin || 'true').trim()));`,
            hint: 'Return `hasDestroy === "true" ? "CLEAN_NO_LEAK" : "LEAKED_LISTENER"`.',
            testCases: [
              { input: 'true', expectedOutput: 'CLEAN_NO_LEAK' },
              { input: 'false', expectedOutput: 'LEAKED_LISTENER' }
            ],
            solutionCode: `function actionTrace(hasDestroy) {\n  return hasDestroy === 'true' ? 'CLEAN_NO_LEAK' : 'LEAKED_LISTENER';\n}\nconsole.log(actionTrace((stdin || 'true').trim()));`,
            solutionExplanation: 'Reinforces mandatory cleanup of document listeners inside Svelte DOM actions.'
          },
          mcqs: [
            { q: 'Why do Svelte DOM actions (`use:tooltip`, `use:focusTrap`) NEVER crash SSR on `document` / `window`?', opts: ['Mocks window globally', 'Actions execute strictly in the browser AFTER real DOM elements mount—never during SSR HTML string generation!', 'Skips script', 'Uses iframe'], ans: 1, exp: 'Makes browser DOM integrations safe cleanly with zero `typeof window` clutter!' },
            { q: 'What breaks if `<div use:debounceClick={delay}>` mounts cleanly with `delay = 300`, `delay` updates to `600`, and your action omits `update(newDelay)`?', opts: ['Crashes app', 'The action continues using stale initial `300` forever because Svelte only invokes the action function once on mount!', 'Auto destroys node', 'Restarts CSS'], ans: 1, exp: 'Update internal local variable inside `update(next)` (or use `$effect` inside Svelte 5.29+ `{@attach}`).' },
            { q: 'Clean reactive Svelte 5 replacement for `{ update, destroy }` inside `$effect`-aware attachments (Svelte 5.29+)?', opts: ['`use:effect`', '`{@attach (el) => { ... return () => cleanup(); }}`!', '`bind:el`', '`@const`'], ans: 1, exp: 'Supports automatic `$state` dependency tracking + teardown cleanly!' },
            { q: 'Why bind `class:active={isSelected}` (or Svelte 5 array `class={["tab", isSelected && "active"]}`)?', opts: ['Slower DOM', 'Zero manual string concatenation space bugs (`"tab" + undefined` -> `"tab undefined"`)!', 'Adds margin', 'Removes styles'], ans: 1, exp: 'Falsy values inside Svelte 5 class arrays are ignored cleanly automatically!' },
            { q: 'Reactive Svelte helper tracking `<svelte:window bind:innerWidth={w} />` or `MediaQuery` without `addEventListener` boilerplate?', opts: ['`window.onresize` interval', 'Declarative `<svelte:window bind:innerWidth>` or `MediaQuery` from `svelte/reactivity`!', 'CSS media only', 'Cookie polling'], ans: 1, exp: 'Automatic listener add & cleanup built cleanly into core Svelte.' }
          ]
        },
        {
          id: 'sv-sveltekit-hooks-guards',
          title: 'SvelteKit `hooks.server.ts`, Session `locals`, Cookies & API Routes',
          chapterTitle: 'Chapter 2: Context & Routing Architecture',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Sequential handle() middleware chain', 'Verifying session -> event.locals.user', 'Typed +server.ts REST endpoints', 'NEVER skip auth inside Actions!'],
          shortSummary: 'Populate `event.locals.user` securely in `src/hooks.server.ts` using HttpOnly session cookies, and still verify explicit authorization inside every Action and `+server.ts` API route!',
          whyImportant: 'Assuming a layout `load()` auth redirect protects sibling Actions or `+server.ts` endpoints fails cleanly because attackers POST straight to `/admin?/delete` directly!',
          realWorldUse: 'Authentication pipelines, CSP nonce injection (`hooks.server.ts`), and webhook REST routes (`+server.ts`).',
          explanation: [
            '`hooks.server.ts` `handle({ event, resolve })` intercepts every incoming HTTP request—reading signed cookies once, setting `event.locals.user`, and passing through.',
            'Crucial SvelteKit security rule: `+layout.server.ts` redirects protect UI browsing, while EVERY Form Action and `+server.ts` endpoint MUST verify `event.locals.user` + role directly!'
          ],
          howItWorks: 'Using `sequence(authHandle, cspHandle)` composes multiple request hooks cleanly without nesting callbacks.',
          syntax: `// hooks.server.ts: event.locals.user = await verifyCookie(event.cookies.get('cp_session'));`,
          keyRules: ['Verify `event.locals.user` & ownership inside EVERY `+page.server.ts` Action and `+server.ts` handler!', 'Set auth cookies strictly with `httpOnly: true, sameSite: "lax", path: "/"`.'],
          commonMistakes: ['Putting auth redirects ONLY in `+layout.server.ts` while forgetting `+page.server.ts` Actions run concurrently cleanly even before layout finishes (or via direct POST)!', 'Leaving `httpOnly: false` on session cookies!'],
          terminology: [
            { term: 'event.locals', definition: 'Per-request isolated server context populated in `hooks.server.ts` safely readable across server `load` & Actions.' },
            { term: '+server.ts Endpoint', definition: 'Web-standard `GET`/`POST`/`DELETE` API route returning clean `json(...)` or `Response` streams.' }
          ],
          code: `function runServerActionCheck(localsUser, requiredRole) {\n  if (!localsUser) return { status: 401, ok: false };\n  if (requiredRole && localsUser.role !== requiredRole) return { status: 403, ok: false };\n  return { status: 200, ok: true };\n}\nconsole.log('guest:', JSON.stringify(runServerActionCheck(null, 'admin')));\nconsole.log('user -> admin:', JSON.stringify(runServerActionCheck({ id: 'u1', role: 'learner' }, 'admin')));`,
          expectedOutput: 'guest: {"status":401,"ok":false}\nuser -> admin: {"status":403,"ok":false}',
          lineByLine: [
            { line: 'localsUser.role !== requiredRole', explanation: 'Blocks privilege escalation directly inside Form Actions and `+server.ts` APIs.' }
          ],
          exercise: {
            title: 'SvelteKit Action & Hook Guard',
            question: 'Write `kitGuard(sessionUser, roleNeeded)` returning `401` if `sessionUser === "none"`, `403` if `sessionUser !== roleNeeded`, else `200` (`stdin`: `learner:admin` -> `403`).',
            requirements: ['Enforce authentication (`401`) then authorization role (`403`) cleanly', 'Print integer HTTP status'],
            starterCode: `function kitGuard(userRole, needed) {\n  // TODO\n}\nconst [u, n] = (stdin || 'learner:admin').trim().split(':');\nconsole.log(kitGuard(u, n));`,
            hint: 'Check `"none"` -> `401`, mismatch -> `403`, else `200`.',
            testCases: [
              { input: 'none:admin', expectedOutput: '401' },
              { input: 'learner:admin', expectedOutput: '403' },
              { input: 'admin:admin', expectedOutput: '200' }
            ],
            solutionCode: `function kitGuard(userRole, needed) {\n  if (userRole === 'none') return 401;\n  if (userRole !== needed) return 403;\n  return 200;\n}\nconst [u, n] = (stdin || 'learner:admin').trim().split(':');\nconsole.log(kitGuard(u, n));`,
            solutionExplanation: 'Mirrors exact per-Action & per-endpoint authorization checks required in SvelteKit.'
          },
          mcqs: [
            { q: 'Critical SvelteKit security vulnerability when checking `if (!locals.user) redirect(303, "/login")` ONLY in `/admin/+layout.server.ts`, NOT inside `/admin/+page.server.ts` Actions?', opts: ['CSS leaks', 'SvelteKit runs child loads/actions in parallel OR accepts direct POST `?/action` HTTP calls cleanly—ALWAYS check `locals.user` directly inside EVERY Action and `+server.ts`!', 'Slow router', 'Breaks cookies'], ans: 1, exp: 'Never assume parent layout `load()` shields child actions or `+page.server.ts` loads!' },
            { q: 'Official SvelteKit helper protecting private pages from browser `fetch` origin CSRF attacks cleanly out of the box?', opts: ['Disabled by default', 'Built-in `csrf.checkOrigin` compares POST `Origin` against app host automatically (never turn it off globally)!', 'Needs jQuery', 'Cookies only'], ans: 1, exp: 'If webhooks need external POSTs, verify cryptographic HMAC signatures on `+server.ts` rather than disabling CSRF globally.' },
            { q: 'Where should `cookies.set("session", token, { ... })` set `httpOnly` and `path` safely in auth login Actions?', opts: ['`httpOnly: false`', '`httpOnly: true, sameSite: "lax", secure: !dev, path: "/"`!', '`path: "/login"`', '`secure: false`'], ans: 1, exp: 'Setting `path: "/"` avoids sub-route duplicate cookie bugs!' },
            { q: 'Why does `throw redirect(303, "/tracks")` inside a `try/catch` block silently FAIL in SvelteKit unless re-thrown?', opts: ['Syntax bug', 'SvelteKit `redirect()` and `error()` throw special control objects—do NOT catch them silently, call `redirect()` outside `try` or rethrow!', 'Uses GET only', 'Clears `locals`'], ans: 1, exp: 'Matches `next/navigation` `redirect()` control-flow semantics cleanly.' },
            { q: 'Which hook in `src/hooks.server.ts` strips raw SQL stack traces into safe error logs before rendering `+error.svelte`?', opts: ['`handle`', '`handleError({ error, event })` (pair with a clean random `errorId` for tracing)!', '`handleFetch`', '`reroute`'], ans: 1, exp: 'Keeps private infrastructure details safely out of error pages.' }
          ]
        },
        {
          id: 'sv-styling-scoped-animations',
          title: 'Scoped Component Styles, `:global()` Traps & Svelte Reactivity Classes',
          chapterTitle: 'Chapter 2: Context & Routing Architecture',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Automatic svelte-hash CSS scoping', 'Surgical :global() inside wrapper', 'style:--accent CSS custom prop passing', 'Unused CSS compiler pruning'],
          shortSummary: 'Keep component CSS clean with Svelte’s automatic `.svelte-*` scoping and build-time dead-selector warnings—passing theme tweaks down cleanly via `--custom-prop` component props.',
          whyImportant: 'Svelte warns at compile time whenever CSS selectors match nothing inside a `.svelte` template—preventing orphaned CSS bloat automatically!',
          realWorldUse: 'Clean scoped component themes, CSS Grid dashboard widgets, and dark-mode custom property overrides.',
          explanation: [
            'CSS inside a component `<style>` scopes automatically to elements written directly in THAT file; child components do NOT inherit `.card` rules unless targeted explicitly or customized via `<Child --btn-bg="#2563eb" />`!',
            'If styling rendered Markdown `{@html html}`, wrap cleanly with `<div class="prose">...</div>` and anchor selectors `.prose :global(p)` (never bare `:global(p)`!).'
          ],
          howItWorks: 'Passing `<Button --accent="#0284c7" />` wraps the component automatically in `<div style="display: contents; --accent: #0284c7">` cleanly at compile time.',
          syntax: `/* Style Markdown without polluting app globally: */\n.article :global(code) { background: #f1f5f9; padding: 2px 5px; }`,
          keyRules: ['Anchor `:global(...)` strictly under a local parent selector (`.article :global(h2)`).', 'Pass child theme overrides cleanly using CSS custom property component props (`<Card --bg="navy" />`).'],
          commonMistakes: ['Writing bare `:global(button) { ... }` escapes scope cleanly onto every unrelated button on screen!', 'Writing unused CSS selectors triggers noisy compiler warnings in CI builds.'],
          terminology: [
            { term: 'Scoped CSS Warning', definition: 'Svelte compiler diagnostic identifying dead unused CSS selectors at build time.' },
            { term: 'Component CSS Props', definition: 'Passing `--var="value"` straight on component tags (`<Chip --bg="#eff6ff" />`) cleanly.' }
          ],
          code: `function compileSvelteCss(parentHash, selector) {\n  if (selector.includes(':global(')) return selector.replace(':global(', '').replace(')', '').replace('.', '.' + parentHash + ' .');\n  return selector + '.' + parentHash;\n}\nconsole.log('local:', compileSvelteCss('svelte-1a2b', '.card'));\nconsole.log('custom var prop:', '--accent:#2563eb');`,
          expectedOutput: 'local: .card.svelte-1a2b\ncustom var prop: --accent:#2563eb',
          lineByLine: [
            { line: '.card.svelte-1a2b', explanation: 'Attaches unique build hash cleanly isolating sibling component styles.' }
          ],
          exercise: {
            title: 'Scoped vs Global Selector Audit',
            question: 'Return `"SAFE_SCOPED"` for `".card"` or `".prose :global(p)"`, and `"LEAK_GLOBAL"` for bare `":global(p)"` (`stdin`).',
            requirements: ['Catch unanchored bare `:global(...)` leaks cleanly', 'Read CSS selector from `stdin`'],
            starterCode: `function auditCssScope(sel) {\n  // TODO\n}\nconsole.log(auditCssScope((stdin || ':global(p)').trim()));`,
            hint: 'Return `sel.startsWith(":global(") ? "LEAK_GLOBAL" : "SAFE_SCOPED"`.',
            testCases: [
              { input: ':global(p)', expectedOutput: 'LEAK_GLOBAL' },
              { input: '.prose :global(p)', expectedOutput: 'SAFE_SCOPED' }
            ],
            solutionCode: `function auditCssScope(sel) {\n  return sel.startsWith(':global(') ? 'LEAK_GLOBAL' : 'SAFE_SCOPED';\n}\nconsole.log(auditCssScope((stdin || ':global(p)').trim()));`,
            solutionExplanation: 'Prevents unanchored global rules from leaking outside component styling boundaries.'
          },
          mcqs: [
            { q: 'Why does Svelte flag `.unused-class { color: red; }` during compilation instead of silently bundling it?', opts: ['Bug', 'Svelte analyzes `<style>` statically against template markup and tree-shakes dead styles with helpful warnings!', 'Disables Tailwind', 'Fails SSR'], ans: 1, exp: 'Keeps shipped CSS near zero dead-code bytes.' },
            { q: 'Why do `<div class="prose">{@html html}</div>` paragraphs fail styling inside `<style>p { color: gray; }</style>`?', opts: ['No CSS inside JS', 'Elements injected via `{@html}` lack compile-time `.svelte-hash` markers—anchor via `.prose :global(p)`!', 'Needs `display: flex`', 'Blocked CSP'], ans: 1, exp: 'Remember to sanitize `{@html}` inputs safely first too!' },
            { q: 'Cleanest built-in Svelte syntax passing `--badge-bg` custom property styling right onto a child component?', opts: ['Modify `app.css` globally', '`<StatusBadge --badge-bg="#dbeafe" />` directly on the component tag!', 'Prop drilling JSON', 'Inline JS DOM write'], ans: 1, exp: 'Compiles cleanly without mutating sibling widgets.' },
            { q: 'Wait—how does `<div class={["btn", active && "is-on"]}>` behave cleanly in Svelte 5.16+?', opts: ['Prints `"false"` class', 'Built-in `clsx` handling strips falsy entries (`false`/`null`/`undefined`) and joins valid classes automatically!', 'Syntax crash', 'Needs npm install'], ans: 1, exp: 'Clean ergonomic replacement for repetitive `class:x={cond}` attributes!' },
            { q: 'Critical security check whenever rendering `{@html markdownOutput}` in any Svelte component?', opts: ['Add `class="prose"` only', 'Sanitize strictly through an audited HTML sanitizer like DOMPurify BEFORE `{@html}`—raw HTML enables XSS!', 'Escape quotes manually', 'Disable SSR'], ans: 1, exp: 'Standard Svelte `{{ text }}` escapes automatically; `{@html}` inserts unescaped DOM!' }
          ]
        },
        {
          id: 'sv-reactivity-collections-media',
          title: 'Reactive Built-ins: `SvelteMap`, `SvelteSet`, `MediaQuery` & `SvelteURL`',
          chapterTitle: 'Chapter 2: Context & Routing Architecture',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Reactive SvelteSet & SvelteMap', 'Why plain Map doesn’t track inside $state', 'Built-in MediaQuery & SvelteDate', 'Clean O(1) multi-select'],
          shortSummary: 'Track O(1) selections and dynamic caches effortlessly via `svelte/reactivity` (`SvelteSet`, `SvelteMap`, `MediaQuery`) without cloning entire arrays on every toggle.',
          whyImportant: 'Calling `.add()` on a regular JS `new Set()` wrapped inside `$state()` does NOT notify Svelte runes because native `Set` mutations use internal slots rather than Proxy keys!',
          realWorldUse: 'Table multi-row selection (`SvelteSet`), responsive mobile checks (`MediaQuery`), and live query URL builders (`SvelteURL`).',
          explanation: [
            'Import `{ SvelteSet, SvelteMap, MediaQuery }` directly from `svelte/reactivity` cleanly for built-in fine-grained reactive `.add()`, `.delete()`, and `.set()` methods!',
            '`const isMobile = new MediaQuery("max-width: 767px")` exposes reactive `isMobile.current` boolean paired with safe SSR fallback cleanly.'
          ],
          howItWorks: '`SvelteSet` tracks individual keys finely so checking `selected.has(row.id)` updates ONLY that specific row checkbox when toggled—not 999 sibling rows!',
          syntax: `import { SvelteSet, MediaQuery } from 'svelte/reactivity';\nconst selected = new SvelteSet();\nconst prefersReduced = new MediaQuery('prefers-reduced-motion: reduce');`,
          keyRules: ['Use `SvelteSet` / `SvelteMap` (from `svelte/reactivity`) rather than raw `Set`/`Map` for mutable reactive collections.', 'Pass safe `fallback` boolean inside `new MediaQuery("...", false)` when server-rendering.'],
          commonMistakes: ['Putting `let tags = $state(new Set())` and calling `tags.add("x")` silently fails to trigger UI updates!', 'Forgetting `.current` when reading reactive `MediaQuery`.'],
          terminology: [
            { term: 'SvelteSet / SvelteMap', definition: 'Per-key reactive collection classes in `svelte/reactivity` notifying only affected `.has()` / `.get()` readers.' },
            { term: 'MediaQuery Class', definition: 'Reactive CSS media-query listener inside `svelte/reactivity` auto-subscribing and disposing safely.' }
          ],
          code: `function toggleSelectionSet(selectedList, id) {\n  const s = new Set(selectedList);\n  if (s.has(id)) s.delete(id); else s.add(id);\n  return Array.from(s);\n}\nlet sel = ['t1', 't2'];\nsel = toggleSelectionSet(sel, 't2');\nsel = toggleSelectionSet(sel, 't3');\nconsole.log('active selection:', JSON.stringify(sel));`,
          expectedOutput: 'active selection: ["t1","t3"]',
          lineByLine: [
            { line: 's.has(id) ? s.delete(id) : s.add(id)', explanation: 'O(1) toggle semantics powered cleanly by `SvelteSet` in templates.' }
          ],
          exercise: {
            title: 'O(1) Multi-Select Set Toggle',
            question: 'Toggle space/comma IDs cleanly starting empty over `stdin` (`t1,t2,t1,t3` -> `["t2","t3"]`).',
            requirements: ['Add if missing, delete if present', 'Print surviving IDs as sorted/insertion JSON array'],
            starterCode: `function runSetToggles(ops) {\n  // TODO\n}\nconsole.log(JSON.stringify(runSetToggles((stdin || 't1,t2,t1,t3').trim().split(','))));`,
            hint: 'Keep `const s = new Set()`, flip each item with `.has` / `.delete` / `.add`.',
            testCases: [
              { input: 't1,t2,t1,t3', expectedOutput: '["t2","t3"]' }
            ],
            solutionCode: `function runSetToggles(ops) {\n  const s = new Set();\n  for (const id of ops) s.has(id) ? s.delete(id) : s.add(id);\n  return Array.from(s);\n}\nconsole.log(JSON.stringify(runSetToggles((stdin || 't1,t2,t1,t3').trim().split(','))));`,
            solutionExplanation: 'Replicates fine-grained `SvelteSet` multi-row toggle transitions cleanly.'
          },
          mcqs: [
            { q: 'Why does calling `tags.add("svelte")` on `let tags = $state(new Set())` NOT update `{#each tags as t}` UI?', opts: ['Sets have no length', 'Native ES `Set`/`Map` mutate internal C++ slots invisible to JS Proxies—import `SvelteSet` / `SvelteMap` from `svelte/reactivity`!', 'Disabled in Vite', 'Missing key'], ans: 1, exp: '`SvelteSet` and `SvelteMap` provide per-key reactive tracking cleanly!' },
            { q: 'Fine-grained performance benefit when checking `selectedIds.has(row.id)` on a 1,000-row table with `SvelteSet`?', opts: ['Re-renders all 1,000 rows', 'Only the exact checkbox row whose `row.id` toggled re-evaluates cleanly—zero work for the other 999 rows!', 'Uses SQL', 'Removes DOM'], ans: 1, exp: 'Key-level dependency signals scale smoothly.' },
            { q: 'Built-in `svelte/reactivity` utility replacing manual `window.matchMedia` `$effect` listeners cleanly?', opts: ['`watchMedia`', '`new MediaQuery("(max-width: 768px)", false)` (reading `.current`)!', '`CSSQuery`', '`useBreakpoint`'], ans: 1, exp: 'Includes SSR default fallback cleanly.' },
            { q: 'When mutating an ordinary JS array inside `let list = $state([1, 2])`, does `list.push(3)` trigger Svelte 5 reactivity?', opts: ['No, must spread `[...list, 3]`', 'Yes! Plain `$state([...])` wraps arrays/objects deeply via Proxy so `.push()`/`.splice()` trigger fine-grained updates automatically!', 'Only numbers work', 'Throws warning'], ans: 1, exp: 'Arrays & plain objects work directly; `Set`/`Map`/`Date`/`URL` use `svelte/reactivity` wrappers!' },
            { q: 'When exporting immutable snapshots out of a deep `$state` Proxy into `structuredClone` / `postMessage` / `console.log`, official Svelte helper?', opts: ['`toRaw()`', '`$state.snapshot(stateObj)`!', '`untrack()`', '`JSON.stringify` alone'], ans: 1, exp: 'Returns a clean unproxied plain JS clone cleanly matching browser Structured Clone.' }
          ]
        },
        {
          id: 'sv-testing-a11y',
          title: 'Testing Svelte 5 (`@testing-library/svelte`), Runes Specs & Built-In A11y Checks',
          chapterTitle: 'Chapter 2: Context & Routing Architecture',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Compile-time Svelte a11y linter warnings', 'Testing .svelte.test.js pure runes', 'User-centric getByRole tests', 'flushSync synchronous DOM ticks'],
          shortSummary: 'Catch missing `alt`, keyboard handlers, and invalid ARIA roles cleanly at compile time via Svelte’s built-in A11y compiler—and verify Runes components via Vitest + Testing Library.',
          whyImportant: 'Svelte warns about inaccessible `<div onclick>` or missing `<img alt>` RIGHT inside your editor/build—never silence `svelte-ignore` without genuinely fixing the underlying UX!',
          realWorldUse: 'Accessible UI CI gates, pure `.svelte.test.ts` logic tests, and interactive form regression specs.',
          explanation: [
            'Svelte’s compiler flags accessibility slips right during compile (`a11y_click_events_have_key_events`, `a11y_missing_attribute`, `a11y_label_has_associated_control`). Fix root HTML (`<button type="button">`!) instead of suppressing warnings.',
            'Test reactive Runes modules directly inside `.svelte.test.ts` Vitest specs using `$effect.root(...)` + `flushSync()`, and drive UI components via `@testing-library/svelte` `userEvent`.'
          ],
          howItWorks: 'Import `flushSync()` from `svelte` in unit specs whenever pushing a `$state` update outside `userEvent` to apply reactive DOM changes synchronously before asserting.',
          syntax: `import { flushSync } from 'svelte';\n// In .svelte.test.ts: count++; flushSync(); expect(screen.getByText('Count: 1')).toBeTruthy();`,
          keyRules: ['Resolve Svelte compiler `a11y_*` warnings by using native HTML controls (`<button>`, `<label>`), never suppressing silently.', 'Use `flushSync()` cleanly after synchronous rune mutations in unit tests.'],
          commonMistakes: ['Putting `<!-- svelte-ignore a11y_click_events_have_key_events -->` everywhere instead of swapping `<div onclick>` -> `<button type="button" onclick>`.', 'Forgetting `flushSync()` when reading DOM right after direct state mutation in pure Vitest tests.'],
          terminology: [
            { term: 'Compiler A11y Pass', definition: 'Built-in static template analyzer warning on missing ARIA, alt attributes, and non-keyboard click handlers.' },
            { term: 'flushSync()', definition: 'Svelte 5 test/interop utility synchronously committing pending reactive `$state`/`$effect` work cleanly.' }
          ],
          code: `function auditSvelteTemplateA11y(tag, role, hasKeyHandler) {\n  if (tag === 'button') return 'PASS_NATIVE_BUTTON';\n  if (tag === 'div' && !hasKeyHandler) return 'WARN: a11y_click_events_have_key_events';\n  return role ? 'CHECK_CUSTOM_ROLE' : 'WARN_ACCESSIBILITY';\n}\nconsole.log('bad:', auditSvelteTemplateA11y('div', '', false));\nconsole.log('good:', auditSvelteTemplateA11y('button', '', true));`,
          expectedOutput: 'bad: WARN: a11y_click_events_have_key_events\ngood: PASS_NATIVE_BUTTON',
          lineByLine: [
            { line: "tag === 'div' && !hasKeyHandler", explanation: 'Mirrors Svelte compiler’s static accessibility audit flagging clickable `<div>` tags!' }
          ],
          exercise: {
            title: 'Svelte A11y Compiler Rule Fixer',
            question: 'Write `fixA11yTag(tag, purpose)` returning `"<button type=\\"button\\">"` for `"action-click"`, `"<a href=\\"...\\">"` for `"navigation"`, and `"<img alt=\\"...\\">"` for `"media"` (`stdin`).',
            requirements: ['Enforce semantic HTML element choice cleanly by purpose', 'Read `tag:purpose` or `purpose` cleanly from `stdin`'],
            starterCode: `function fixA11yTag(purpose) {\n  // TODO\n}\nconsole.log(fixA11yTag((stdin || 'action-click').trim()));`,
            hint: 'Map `action-click`, `navigation`, and `media` to semantic native HTML elements.',
            testCases: [
              { input: 'action-click', expectedOutput: '<button type="button">' },
              { input: 'navigation', expectedOutput: '<a href="...">' }
            ],
            solutionCode: `function fixA11yTag(purpose) {\n  if (purpose === 'action-click') return '<button type="button">';\n  if (purpose === 'navigation') return '<a href="...">';\n  return '<img alt="...">';\n}\nconsole.log(fixA11yTag((stdin || 'action-click').trim()));`,
            solutionExplanation: 'Solves clickable div accessibility bugs cleanly at the root HTML element level.'
          },
          mcqs: [
            { q: 'Cleanest honest fix when Svelte compiler warns `a11y_click_events_have_key_events` on `<div onclick={save}>Save</div>`?', opts: ['Add `<!-- svelte-ignore -->`', 'Replace `<div>` with semantic `<button type="button" onclick={save}>Save</button>`!', 'Add CSS `cursor: pointer`', 'Disable compiler warnings'], ans: 1, exp: 'Native `<button>` automatically supports Enter/Space keys, Tab focus, and screen-reader announcements!' },
            { q: 'Test helper imported directly from `"svelte"` when mutating a Rune inside unit tests and needing immediate DOM check?', opts: ['`nextTick()`', '`flushSync()`!', '`detectChanges()`', '`runAll()`'], ans: 1, exp: 'Forces pending reactive batch effects & DOM patches to complete synchronously.' },
            { q: 'File naming convention enabling Svelte 5 `$state` / `$derived` Runes directly inside Vitest unit test files?', opts: ['`*.spec.js`', '`*.svelte.test.ts` (or `.svelte.spec.js`)!', '`*.runes.ts`', '`*.vite.ts`'], ans: 1, exp: 'Vite/Svelte plugin preprocesses Runes cleanly inside `.svelte.*` files.' },
            { q: 'Why does Svelte warn cleanly on `<label>Email</label><input type="email">` lacking `for="..."` or nesting?', opts: ['Styles off', '`a11y_label_has_associated_control`: screen readers need explicit `<label for={id}>` paired with `<input id={id}>` (or nesting `<input>` inside `<label>`)!', 'No spacing', 'Blocks forms'], ans: 1, exp: 'Use `const uid = $props.id()` (built into Svelte 5.20+!) for deterministic SSR-safe form IDs cleanly!' },
            { q: 'Svelte 5 built-in function generating SSR-safe deterministic unique HTML IDs right inside components (like React `useId`)?', opts: ['`Math.random()`', '`$props.id()`!', '`crypto.randomUUID()`', '`Date.now()`'], ans: 1, exp: 'Guarantees zero hydration ID mismatches across server and browser.' }
          ]
        }
      ]
    },
    {
      id: 'sv-m3-performance-ssr-kit',
      title: 'Module 3: Performance, SvelteKit Rendering Modes, Streaming & Error Boundaries',
      description: 'Master SSR/CSR/prerender page options, streaming promises cleanly in SvelteKit load(), Svelte 5 <svelte:boundary>, hydration safety, and bundle tuning.',
      topics: [
        {
          id: 'sv-render-modes-ssr-prerender',
          title: 'SvelteKit Page Options (`ssr`, `csr`, `prerender`) & Streaming Data',
          chapterTitle: 'Chapter 3: Rendering & Streaming',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['export const prerender = true', 'Non-blocking streamed nested promises', 'Adapter targets (Node/Vercel/Static)', 'Avoiding SSR hydration bloat'],
          shortSummary: 'Build instant static marketing/track pages (`prerender = true`), prevent slow secondary queries from blocking TTFB by returning un-awaited Promises from `load()`, and target deployment adapters cleanly.',
          whyImportant: 'Awaiting a slow 400ms recommendations query inside `+page.server.ts` delays initial HTML completely—returning `{ track: await getTrack(), recommended: getSlowRecs() }` lets SvelteKit stream recommendations progressively!',
          realWorldUse: 'Fast course landing pages, progressive streaming analytics panels, and CDN edge hosting.',
          explanation: [
            'Top-level `await` properties in `+page.server.ts` hold response headers until settled; NESTED or un-awaited Promises returned directly inside the object stream dynamically right inside `{#await data.recommended}`!',
            'Notice `export const prerender = true` compiles zero-compute static HTML + data JSON at build time cleanly for public documentation and tracks.'
          ],
          howItWorks: 'SvelteKit’s Universal SSR shell streams ready top content right away and injects serialized Promise chunks into the response stream cleanly as slow promises settle.',
          syntax: `export async function load() {\n  return { lesson: await getLesson(), comments: getSlowComments() }; // un-awaited = streamed! \n}`,
          keyRules: ['Do NOT attach `.catch()` blindly or drop error UI inside `{#await streamedPromise}`—handle `{:catch err}` cleanly!', 'Only set `ssr = false` sparingly on genuinely impossible-on-server WebGL/Canvas routes, never globally by default.'],
          commonMistakes: ['Putting `await` before ALL slow secondary queries inside `load()` creates avoidable TTFB waterfalls!', 'Returning un-serializable class instances (instead of plain JSON objects/Map/Set/Dates supported by devalue) cleanly breaks SvelteKit serialization.'],
          terminology: [
            { term: 'Streamed Load Promise', definition: 'Un-awaited Promise returned inside `+page.server.ts` flushing outer page shell immediately while streaming slow results.' },
            { term: 'devalue Serializer', definition: 'SvelteKit payload encoder handling JSON, `Date`, `Map`, `Set`, `BigInt`, and cyclic references safely.' }
          ],
          code: `function estimateKitTtfb(primaryMs, secondaryMs, isStreamed) {\n  return isStreamed ? primaryMs : primaryMs + secondaryMs;\n}\nconsole.log('blocked await:', estimateKitTtfb(35, 340, false) + 'ms');\nconsole.log('streamed promise:', estimateKitTtfb(35, 340, true) + 'ms');`,
          expectedOutput: 'blocked await: 375ms\nstreamed promise: 35ms',
          lineByLine: [
            { line: 'isStreamed ? primaryMs : primaryMs + secondaryMs', explanation: 'Flushes main lesson HTML at 35ms while 340ms secondary widget streams asynchronously!' }
          ],
          exercise: {
            title: 'Prerender vs Dynamic Server Selector',
            question: 'Write `routeMode(hasAuthCookies)` returning `"prerender=true"` if `"false"`, else `"ssr=dynamic"` (`stdin`: `false`).',
            requirements: ['Prerender static public routes safely and keep user routes dynamic', 'Print exact mode string'],
            starterCode: `function routeMode(hasAuth) {\n  // TODO\n}\nconsole.log(routeMode((stdin || 'false').trim()));`,
            hint: 'Return `hasAuth === "false" ? "prerender=true" : "ssr=dynamic"`.',
            testCases: [
              { input: 'false', expectedOutput: 'prerender=true' },
              { input: 'true', expectedOutput: 'ssr=dynamic' }
            ],
            solutionCode: `function routeMode(hasAuth) {\n  return hasAuth === 'false' ? 'prerender=true' : 'ssr=dynamic';\n}\nconsole.log(routeMode((stdin || 'false').trim()));`,
            solutionExplanation: 'Prevents accidentally prerendering authenticated user pages at build time.'
          },
          mcqs: [
            { q: 'How does returning `{ track: await loadTrack(), related: loadSlowRelated() }` (WITHOUT awaiting `related`) speed up SvelteKit TTFB?', opts: ['Drops `related`', 'SvelteKit flushes the HTML for `track` immediately and streams resolved `related` chunks over the open connection into `{#await data.related}`!', 'Disables SSR', 'Caches in IndexedDB'], ans: 1, exp: 'Instant perceived load even when secondary widgets take 300ms+.' },
            { q: 'What fails loudly during `npm run build` if you set `export const prerender = true;` on a page accessing `cookies` or Form Actions?', opts: ['CSS drops', 'SvelteKit refuses prerendering routes with dynamic `POST` Actions or per-request cookies/headers!', 'Returns empty JSON', 'Only warns in Safari'], ans: 1, exp: 'Build safety stops accidental cross-user static caching!' },
            { q: 'Which serializer powers SvelteKit’s SSR data payload cleanly supporting `Date`, `Map`, `Set`, and streaming Promises automatically?', opts: ['`XMLHttpRequest`', '`devalue`!', '`JSON.parse` alone', '`YAML`'], ans: 1, exp: 'Rich types survive SSR -> Client hydration natively without manual `toISOString()` boilerplate!' },
            { q: 'Bundle speedup if a pure static docs page also sets `export const csr = false` carefully?', opts: ['Removes HTML', 'Ships ZERO client JavaScript (~0 KB bundle!) cleanly for static non-interactive documentation routes!', 'Deletes CSS', 'Needs Node server'], ans: 1, exp: 'Keep `csr = true` wherever client interactivity/links/forms run.' },
            { q: 'Where do deployment targets switch seamlessly between Vercel Edge/Node, Cloudflare Workers, or Static HTML in SvelteKit?', opts: ['`index.html`', 'Configuring the single `@sveltejs/adapter-*` line inside `svelte.config.js`!', 'Edit `vite.config.ts` manually', 'Rewrite components'], ans: 1, exp: 'Zero application code rewrites across hosting platforms.' }
          ]
        },
        {
          id: 'sv-error-boundaries-hydration',
          title: 'Error Boundaries (`<svelte:boundary>`), `+error.svelte` & Hydration Parity',
          chapterTitle: 'Chapter 3: Rendering & Streaming',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Svelte 5.3+ <svelte:boundary> widget isolation', 'failed(error, reset) snippet recovery', 'SvelteKit expected vs unexpected errors', 'Hydration DOM mismatch checks'],
          shortSummary: 'Catch client widget errors cleanly in isolation using Svelte 5 `<svelte:boundary>` `{#snippet failed(err, reset)}`, distinguish expected 404s via `error(404)`, and keep SSR DOM valid.',
          whyImportant: 'Prior to `<svelte:boundary>`, an unhandled throw inside a side chart widget could crash entire pages—now isolated boundaries let users retry locally cleanly!',
          realWorldUse: 'Resilient dashboard charts, real HTTP 404 `+error.svelte` pages, and clean SSR hydration.',
          explanation: [
            'Wrap fragile subtrees cleanly inside `<svelte:boundary onerror={logErr}> <Widget /> {#snippet failed(err, reset)} <button onclick={reset}>Retry</button> {/snippet} </svelte:boundary>`.',
            'Inside SvelteKit loaders, call `error(404, { message: "Track not found" })` for expected misses so `+error.svelte` shows helpful friendly messages (unexpected uncaught throws mask internal details cleanly via `handleError`).'
          ],
          howItWorks: 'Valid semantic nesting (`<table><tbody><tr>`, never nesting `<a>` inside `<a>` or `<p>` inside `<p>`) guarantees Node SSR markup matches browser hydration trees identically.',
          syntax: `<svelte:boundary>\n  <BrokenChart />\n  {#snippet failed(err, reset)}<button onclick={reset}>Retry Chart</button>{/snippet}\n</svelte:boundary>`,
          keyRules: ['Wrap fragile third-party widgets inside `<svelte:boundary>` with an actionable `reset` button.', 'Emit explicit `error(404, ...)` in `+page.server.ts` on missing slugs rather than throwing untyped exceptions.'],
          commonMistakes: ['Nesting `<p><div /></p>` or `<a><a>` triggers browser auto-repair causing immediate hydration mismatch warnings!', 'Using `+error.svelte` without guarding missing root `+layout.svelte` crashes.'],
          terminology: [
            { term: '<svelte:boundary>', definition: 'Built-in Svelte 5.3+ Error Boundary trapping descendant client rendering/effect crashes with `{#snippet failed(error, reset)}`.' },
            { term: 'Expected error(404)', definition: 'SvelteKit helper emitting controlled HTTP status and readable message straight into `+error.svelte`.' }
          ],
          code: `function runBoundaryRecovery(crashed, retriedClean) {\n  if (!crashed) return 'WIDGET_OK';\n  return retriedClean ? 'RECOVERED_VIA_RESET' : 'FALLBACK_SNIPPET_SHOWN';\n}\nconsole.log(runBoundaryRecovery(true, false));\nconsole.log(runBoundaryRecovery(true, true));`,
          expectedOutput: 'FALLBACK_SNIPPET_SHOWN\nRECOVERED_VIA_RESET',
          lineByLine: [
            { line: 'retriedClean ? RECOVERED_VIA_RESET', explanation: 'Models `{#snippet failed(error, reset)}` recovering localized components seamlessly.' }
          ],
          exercise: {
            title: 'SvelteKit Expected vs Unexpected Error Router',
            question: 'Return `"404_FRIENDLY"` for `"missingSlug"`, `"SAFE_MASKED_500"` for `"dbCrash"`, and `"200_OK"` for `"valid"` (`stdin`).',
            requirements: ['Separate expected 404s cleanly from masked unexpected server errors', 'Print exact verdict'],
            starterCode: `function routeErrKind(kind) {\n  // TODO\n}\nconsole.log(routeErrKind((stdin || 'dbCrash').trim()));`,
            hint: 'Match `"missingSlug"`, `"dbCrash"`, and `"valid"`.',
            testCases: [
              { input: 'dbCrash', expectedOutput: 'SAFE_MASKED_500' },
              { input: 'missingSlug', expectedOutput: '404_FRIENDLY' }
            ],
            solutionCode: `function routeErrKind(kind) {\n  if (kind === 'missingSlug') return '404_FRIENDLY';\n  if (kind === 'dbCrash') return 'SAFE_MASKED_500';\n  return '200_OK';\n}\nconsole.log(routeErrKind((stdin || 'dbCrash').trim()));`,
            solutionExplanation: 'Protects private DB messages cleanly while serving helpful explicit 404 pages.'
          },
          mcqs: [
            { q: 'Two arguments Svelte passes cleanly into `<svelte:boundary>` `{#snippet failed(err, reset)}`?', opts: ['Node and status', 'The thrown `error` AND a `reset()` recovery function allowing users to retry re-rendering that boundary!', 'Route and cookies', 'Promise and state'], ans: 1, exp: 'Enables graceful local widget recovery without reloading pages!' },
            { q: 'Why does SvelteKit intentionally replace uncaught `throw new Error("SELECT * FROM users failed...")` messages with generic `"Internal Error"` in `$page.error`?', opts: ['Bug', 'Prevents accidental leakage of raw SQL schemas, stack paths, and secrets to end users—pass `error(404, ...)` ONLY for safe user messages!', 'Slows JS', 'Hides cookies'], ans: 1, exp: 'Log full errors cleanly in `hooks.server.ts` `handleError`.' },
            { q: 'Common HTML mistake breaking SSR hydration across `<table>` / `<p>` tags in Svelte?', opts: ['Using `class`', 'Putting invalid nesting like `<table><tr>` directly without `<tbody>` or block `<div />` inside `<p>`—browsers auto-repair HTML differently!', 'Using `@const`', 'Using `bind:`'], ans: 1, exp: 'Keep strict HTML nesting in templates.' },
            { q: 'Which file renders cleanly if root `+layout.server.ts` itself throws an error?', opts: ['Nested `+error.svelte`', '`src/error.html` static shell template!', '`404.html`', '`hooks.client.ts`'], ans: 1, exp: '`+error.svelte` sits inside `+layout.svelte`, so root layout errors fall back to static `src/error.html` cleanly.' },
            { q: 'Note on `<svelte:boundary>` during server SSR rendering cleanly?', opts: ['Runs twice', 'During SSR, any thrown child inside `<svelte:boundary>` cleanly renders the `failed` snippet server HTML if error occurred synchronously during template render!', 'Disabled in dev', 'Needs Adapter'], ans: 1, exp: 'Graceful SSR AND client resilience!' }
          ]
        },
        {
          id: 'sv-security-xss-csp',
          title: 'Svelte Security: `{text}` Escaping, `{@html}` Risk, SvelteKit CSP & Origins',
          chapterTitle: 'Chapter 3: Rendering & Streaming',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Escaped {expr} vs unescaped {@html}', 'Built-in svelte.config.js CSP nonces', 'Validating href="javascript:" URLs', 'Trusted server/client separation'],
          shortSummary: 'Eliminate XSS vectors around `{@html}` and dynamic `<a href={url}>` links, and turn on SvelteKit’s zero-boilerplate automatic Content Security Policy nonces in `svelte.config.js`.',
          whyImportant: 'Svelte escapes `{bio}` safely, yet `<a href={userUrl}>` and `{@html rawHtml}` still open XSS holes unless sanitized explicitly!',
          realWorldUse: 'Blog Markdown sanitization, profile website links, and automated CSP nonce headers.',
          explanation: [
            'SvelteKit’s `kit.csp` inside `svelte.config.js` auto-generates cryptographic nonces/hashes on every inline SSR hydration script automatically—zero manual nonce plumbing!',
            'Validate `<a href={safeUrl}>` protocols (`http:` / `https:` only) and run raw HTML strictly through DOMPurify before `{@html cleanHtml}`!'
          ],
          howItWorks: 'Configuring `csp: { mode: "auto", directives: { "script-src": ["self"] } }` lets SvelteKit generate per-request nonces dynamically on SSR routes and hashes cleanly on static prerendered pages!',
          syntax: `// svelte.config.js -> kit: { csp: { directives: { 'script-src': ['self'] } } }`,
          keyRules: ['Turn on `kit.csp` in `svelte.config.js` rather than hand-crafting brittle `script-src \'unsafe-inline\'` rules.', 'Always sanitize untrusted HTML before `{@html ...}` and allow-list `https:`/`http:` URL schemes on dynamic `<a href>`.'],
          commonMistakes: ['Writing `script-src \'self\' \'unsafe-inline\'` defeats XSS mitigation completely when SvelteKit generates automatic nonces cleanly!', 'Treating `{@html markdown}` safely without an audited HTML sanitizer.'],
          terminology: [
            { term: 'SvelteKit Auto-CSP', definition: 'Built-in `kit.csp` engine automatically hashing static scripts and applying per-request nonces on dynamic SSR.' },
            { term: '{@html} Sanitization', definition: 'Mandatory DOMPurify pre-cleaning before injecting any third-party HTML string via `{@html}`.' }
          ],
          code: `function validateSvelteLink(rawUrl) {\n  try {\n    const u = new URL(rawUrl);\n    return u.protocol === 'https:' || u.protocol === 'http:' ? u.href : '#blocked';\n  } catch {\n    return '#blocked';\n  }\n}\nconsole.log('xss:', validateSvelteLink('javascript:alert(1)'));\nconsole.log('safe:', validateSvelteLink('https://svelte.dev/docs'));`,
          expectedOutput: 'xss: #blocked\nsafe: https://svelte.dev/docs',
          lineByLine: [
            { line: "u.protocol === 'https:' || u.protocol === 'http:'", explanation: 'Blocks `javascript:` URL click payloads cleanly before `<a href={...}>` renders.' }
          ],
          exercise: {
            title: 'Dynamic `{@html}` & Link Policy Guard',
            question: 'Return `"SAFE_TEXT"` for `"brace"`, `"SANITIZE_FIRST"` for `"raw-html"`, and `"ALLOWLIST_URL"` for `"href"` (`stdin`).',
            requirements: ['Classify exact Svelte security boundary per binding type', 'Print clean rule constant'],
            starterCode: `function securityPolicy(kind) {\n  // TODO\n}\nconsole.log(securityPolicy((stdin || 'raw-html').trim()));`,
            hint: 'Match `"brace"`, `"raw-html"`, and `"href"`.',
            testCases: [
              { input: 'raw-html', expectedOutput: 'SANITIZE_FIRST' },
              { input: 'brace', expectedOutput: 'SAFE_TEXT' },
              { input: 'href', expectedOutput: 'ALLOWLIST_URL' }
            ],
            solutionCode: `function securityPolicy(kind) {\n  if (kind === 'brace') return 'SAFE_TEXT';\n  if (kind === 'raw-html') return 'SANITIZE_FIRST';\n  return 'ALLOWLIST_URL';\n}\nconsole.log(securityPolicy((stdin || 'raw-html').trim()));`,
            solutionExplanation: 'Distinguishes safe curly escaping cleanly from `{@html}` and dynamic `href` obligations.'
          },
          mcqs: [
            { q: 'Why does SvelteKit `kit.csp` inside `svelte.config.js` beat manual static `Content-Security-Policy` headers cleanly?', opts: ['Disables CSS', 'Automatically adds per-request nonces on dynamic SSR hydration scripts AND SHA hashes on prerendered routes without `unsafe-inline`!', 'Runs faster', 'Removes forms'], ans: 1, exp: 'Zero manual hash maintenance across deployments.' },
            { q: 'Wait—does `<p>{bio}</p>` execute `<script>alert(1)</script>` if stored inside `bio`?', opts: ['Yes always', 'No—plain `{bio}` interpolations auto-escape HTML entities cleanly; ONLY `{@html bio}` parses raw HTML!', 'Only in dev', 'Needs adapter'], ans: 1, exp: 'Protect strictly `{@html ...}` with DOMPurify and dynamic `<a href={...}>` with protocol checks.' },
            { q: 'How can `javascript:alert(1)` still hijack a click inside Svelte WITHOUT using `{@html}` anywhere?', opts: ['Inside `{text}`', 'Rendering `<a href={userWebsite}>Website</a>` when `userWebsite` starts with `"javascript:"`!', 'Inside `<style>`', 'Inside `#each`'], ans: 1, exp: 'Parse URL and allow ONLY `http:` / `https:` links cleanly.' },
            { q: 'Why NEVER import `$env/static/private` or `$env/dynamic/private` inside a `.svelte` component file?', opts: ['Syntax bug', '`.svelte` files execute on BOTH server and client browser—private secrets belong strictly in `*.server.ts` (`$env/*/private` enforces build failure otherwise)!', 'Slower compile', 'Removes Tailwind'], ans: 1, exp: 'Use `$env/static/public` strictly for `PUBLIC_*` non-secret keys cleanly!' },
            { q: 'Why avoid turning OFF `csrf: { checkOrigin: false }` globally just to accept external Stripe/GitHub webhooks?', opts: ['No reason', 'Leaves your app vulnerable to cross-origin CSRF POSTs—verify webhook HMAC signatures properly or guard headers safely instead!', 'Breaks dark mode', 'Skips SSR'], ans: 1, exp: 'Protect normal browser POST routes with built-in origin validation.' }
          ]
        },
        {
          id: 'sv-preloading-navigation-perf',
          title: 'Preloading Links (`data-sveltekit-preload-data`), Snapshots & Tiny Bundles',
          chapterTitle: 'Chapter 3: Rendering & Streaming',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Instant hover/tap preload-data', 'Preserving form/scroll via Export Snapshot', 'Dynamic lazy component imports', 'Zero runtime framework bloat'],
          shortSummary: 'Deliver near-instant route clicks with `data-sveltekit-preload-data="hover"`, preserve unsubmitted draft state across Back navigation cleanly using `export const snapshot`, and code-split heavy widgets.',
          whyImportant: 'Clicking Back after scrolling/typing on a long form wipes unsaved input unless SvelteKit’s built-in `snapshot` (`capture`/`restore`) preserves it seamlessly in session history!',
          realWorldUse: 'Instant SaaS page transitions, draft comment recovery, and lightweight bundles.',
          explanation: [
            '`export const snapshot = { capture: () => commentText, restore: (v) => (commentText = v) };` saves temporary client UI state straight onto browser session history entries cleanly—automatically restoring when users press Browser Back!',
            '`data-sveltekit-preload-data="hover"` (already active on `<body>` in starter templates!) starts loading data & code chunks the instant a cursor hovers or thumb taps down.'
          ],
          howItWorks: 'Svelte’s compiler converts components into tiny imperative JS operations with minimal runtime overhead—often compiling 3–5x smaller initial JS bundles than VDOM frameworks.',
          syntax: `export const snapshot = {\n  capture: () => draftText,\n  restore: (val) => { draftText = val; }\n};`,
          keyRules: ['Disable `data-sveltekit-preload-data="off"` selectively on destructive/rate-limited links or expensive dynamic reports!', 'Use `export const snapshot` cleanly to preserve draft inputs and filter scroll across Back/Forward hops.'],
          commonMistakes: ['Putting `data-sveltekit-preload-data="hover"` on a `/logout` GET link (always use POST Action for logout!!).', 'Eagerly importing 250KB Chart/CodeMirror dependencies instead of dynamic `await import(...)` inside interactive tabs.'],
          terminology: [
            { term: 'SvelteKit Snapshot', definition: 'Component `capture`/`restore` lifecycle saving temporary draft UI values into browser History entries cleanly.' },
            { term: 'preload-data="hover"', definition: 'Prefetches route JS chunk and `+page.ts` data as soon as users hover or press links.' }
          ],
          code: `function runSnapshotCycle(draftText, navigatedAwayAndBack) {\n  let historySlot = null;\n  historySlot = draftText; // capture()\n  if (!navigatedAwayAndBack) return draftText;\n  return historySlot; // restore(val)\n}\nconsole.log('restored draft:', runSnapshotCycle('Half-written lesson note', true));`,
          expectedOutput: 'restored draft: Half-written lesson note',
          lineByLine: [
            { line: 'capture() -> restore(val)', explanation: 'Saves transient UI state into browser session history across Back navigation seamlessly.' }
          ],
          exercise: {
            title: 'Preload Link Policy Guard',
            question: 'Write `preloadPolicy(routeKind)` returning `"off"` for `"expensive-report"` or `"auth-action"`, else `"hover"` (`stdin`).',
            requirements: ['Disable speculative prefetch on expensive or state-mutating paths', 'Read `routeKind` cleanly from `stdin`'],
            starterCode: `function preloadPolicy(kind) {\n  // TODO\n}\nconsole.log(preloadPolicy((stdin || 'expensive-report').trim()));`,
            hint: 'Return `(kind === "expensive-report" || kind === "auth-action") ? "off" : "hover"`.',
            testCases: [
              { input: 'expensive-report', expectedOutput: 'off' },
              { input: 'track-page', expectedOutput: 'hover' }
            ],
            solutionCode: `function preloadPolicy(kind) {\n  return (kind === 'expensive-report' || kind === 'auth-action') ? 'off' : 'hover';\n}\nconsole.log(preloadPolicy((stdin || 'expensive-report').trim()));`,
            solutionExplanation: 'Prevents hover prefetching from hammering heavy DB queries or triggering accidental GET side effects.'
          },
          mcqs: [
            { q: 'Why NEVER implement `/logout` as a plain `<a href="/logout">` GET link inside SvelteKit?', opts: ['Wrong font', '`data-sveltekit-preload-data="hover"` fetches GET `<a href>` on hover, accidentally LOGGING USERS OUT just by hovering over Logout—always use POST Form Actions!', 'Throws 404', 'Blocks cookies'], ans: 1, exp: 'State-changing auth actions MUST always be HTTP POST!' },
            { q: 'Clean zero-database SvelteKit export saving an unsubmitted comment draft when the user leaves `/lesson` and clicks Browser Back?', opts: ['Save cookies every char', '`export const snapshot = { capture: () => draft, restore: (v) => (draft = v) };`!', '`localStorage` only', 'Impossible'], ans: 1, exp: 'Ties cleanly right to exact browser history entry.' },
            { q: 'How do you lazy-load a heavy interactive Chart component solely on user click in Svelte 5?', opts: ['`v-if`', 'Use `{#await import("./HeavyChart.svelte") then { default: Chart }} <Chart /> {/await}` inside `{#if show}`!', 'Put in `+layout`', 'Use `<slot>`'], ans: 1, exp: 'Clean code splitting with built-in promise states.' },
            { q: 'Preload attribute option firing preloads ONLY on `mousedown` / `touchstart` (100ms head start) instead of aggressive pointer hover?', opts: ['`data-sveltekit-preload-data="hover"`', '`data-sveltekit-preload-data="tap"`!', '`data-sveltekit-reload`', '`prefetch="false"`'], ans: 1, exp: 'Saves unnecessary hover backend hits on dense catalog link grids!' },
            { q: 'Why do compiled Svelte 5 apps typically yield dramatically smaller JS payload sizes for identical dashboards?', opts: ['Skips CSS', 'No virtual DOM diffing engine bundled per app—compiler outputs direct compact signal bindings + native DOM ops!', 'Requires jQuery', 'Omits HTML'], ans: 1, exp: 'Ultra-snappy mobile TTI and low memory consumption.' }
          ]
        },
        {
          id: 'sv-typescript-patterns',
          title: 'TypeScript in Svelte 5: Typing `$props()`, `Snippet<[...]>` & `svelte-check`',
          chapterTitle: 'Chapter 3: Rendering & Streaming',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Typed interface Props with $props()', 'Typed Snippet<[Item]> slots', 'ComponentProps / svelte-check CI', 'Typed SvelteKit PageProps / ActionData'],
          shortSummary: 'Catch template and snippet type bugs early in CI with `svelte-check`, generic components, typed `Snippet<[T]>` slots, and auto-generated SvelteKit `./$types`.',
          whyImportant: 'Running plain `tsc --noEmit` skips `.svelte` templates—running `npx svelte-check --tsconfig ./tsconfig.json` validates `<script>` AND HTML markup completely!',
          realWorldUse: 'CI pipelines for TypeScript SvelteKit apps and strict reusable UI component kits.',
          explanation: [
            'Import auto-generated `./$types` (`PageProps` / `LayoutProps` in SvelteKit 2.16+) inside `+page.svelte` so `data` and `form` props infer straight from your `+page.server.ts` return types automatically!',
            'Type scoped snippets cleanly: `import type { Snippet } from "svelte"; interface Props { row: Snippet<[TrackItem, number]>; }`.'
          ],
          howItWorks: '`svelte-check` compiles `.svelte` AST templates alongside TypeScript strict checks AND Svelte accessibility warnings in a single CI command.',
          syntax: `<script lang="ts">\n  import type { PageProps } from './$types';\n  let { data, form }: PageProps = $props();\n</script>`,
          keyRules: ['Run `npx svelte-check` in CI before builds—never rely on `tsc` alone.', 'Import `./$types` generated route types cleanly instead of manually duplicating server return interfaces.'],
          commonMistakes: ['Running plain `tsc --noEmit` and missing template `{#each}` property typos completely!', 'Manually writing outdated `export let data: PageData` instead of clean Runes `let { data }: PageProps = $props()`.'],
          terminology: [
            { term: 'svelte-check', definition: 'Official CLI validating TypeScript across `.svelte` templates, scripts, and Svelte A11y rules.' },
            { term: 'PageProps (./$types)', definition: 'Auto-generated SvelteKit type matching `data` & `form` directly from sibling `+page.server.ts`.' }
          ],
          code: `function svelteCheckGate(tsErrors, a11yErrors) {\n  return tsErrors === 0 && a11yErrors === 0 ? 'CI_PASS' : 'CI_BLOCKED';\n}\nconsole.log('clean:', svelteCheckGate(0, 0));\nconsole.log('broken:', svelteCheckGate(0, 1));`,
          expectedOutput: 'clean: CI_PASS\nbroken: CI_BLOCKED',
          lineByLine: [
            { line: 'tsErrors === 0 && a11yErrors === 0', explanation: 'Models `svelte-check --fail-on-warnings` blocking both type and accessibility regressions.' }
          ],
          exercise: {
            title: 'CI Typecheck Tool Selector',
            question: 'Return `"svelte-check"` for `"svelte-app"`, `"vue-tsc"` for `"vue-app"`, and `"tsc"` for `"plain-ts"` (`stdin`).',
            requirements: ['Pick exact template-aware typechecker CLI per stack', 'Read stack name cleanly from `stdin`'],
            starterCode: `function pickChecker(stack) {\n  // TODO\n}\nconsole.log(pickChecker((stdin || 'svelte-app').trim()));`,
            hint: 'Lookup map for the 3 stack typecheck commands.',
            testCases: [
              { input: 'svelte-app', expectedOutput: 'svelte-check' },
              { input: 'vue-app', expectedOutput: 'vue-tsc' },
              { input: 'plain-ts', expectedOutput: 'tsc' }
            ],
            solutionCode: `function pickChecker(stack) {\n  const m = { 'svelte-app': 'svelte-check', 'vue-app': 'vue-tsc', 'plain-ts': 'tsc' };\n  return m[stack] || 'tsc';\n}\nconsole.log(pickChecker((stdin || 'svelte-app').trim()));`,
            solutionExplanation: 'Ensures `.svelte` template expressions undergo full static TypeScript checks in CI.'
          },
          mcqs: [
            { q: 'Why MUST TypeScript Svelte teams run `npx svelte-check` in CI instead of just `npx tsc --noEmit`?', opts: ['`tsc` is slow', '`tsc` completely skips `.svelte` files and HTML templates—`svelte-check` typechecks both `<script>` and `{#each}`/`{@render}` expressions plus A11y!', 'Adds CSS', 'Deletes comments'], ans: 1, exp: 'Essential CI gate for Svelte + TypeScript repos.' },
            { q: 'Modern SvelteKit + Svelte 5 helper typing `let { data, form } = $props()` straight from `+page.server.ts` return types cleanly?', opts: ['Manual `interface`', 'Import `type { PageProps } from "./$types"` (generated automatically by `svelte-kit sync`)!', '`any` type', '`Window` global'], ans: 1, exp: 'Server loader refactors update client template types immediately!' },
            { q: 'TypeScript type for a Svelte 5 snippet prop taking `(item: Track, index: number)` parameters?', opts: ['`Function`', '`Snippet<[Track, number]>` imported from `"svelte"`!', '`JSX.Element`', '`Slot<Track>`'], ans: 1, exp: 'Enforces exact parameter tuple types at `{@render row(x, i)}` call sites.' },
            { q: 'What generated helper automatically updates `./$types` after cloning a fresh SvelteKit repo?', opts: ['`npm test`', '`svelte-kit sync` (put cleanly in `package.json` `"prepare": "svelte-kit sync"` script)!', '`vite preview`', '`git pull`'], ans: 1, exp: 'Generates `.svelte-kit/` tsconfig and route types immediately post-install.' },
            { q: 'How can reusable button props extend native HTML `<button>` attributes automatically in TypeScript?', opts: ['Copy 50 attributes', 'Extend `HTMLButtonAttributes` imported directly from `"svelte/elements"`!', 'Use `{ [key: string]: any }`', 'Disable strict mode'], ans: 1, exp: 'Gives full autocomplete on `onclick`, `aria-label`, `disabled`, and `type` automatically!' }
          ]
        },
        {
          id: 'sv-custom-elements-interop',
          title: 'Migration Guide (Svelte 4 -> 5), Clean State Machines & Embeds',
          chapterTitle: 'Chapter 3: Rendering & Streaming',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Official npx sv migrate svelte-5', 'Replacing $: reactive labels safely', 'Replacing createEventDispatcher', 'Zero mixed-mode confusion'],
          shortSummary: 'Migrate Svelte 4 components cleanly file-by-file via `npx sv migrate svelte-5`: swapping `export let` -> `$props()`, `$:` -> `$derived`/`$effect`, and `<slot>` -> `{#snippet}`.',
          whyImportant: 'Svelte 5 remains backwards-compatible at component boundaries cleanly, letting large repos convert components incrementally one PR at a time without pausing shipping!',
          realWorldUse: 'Modernizing Svelte 4 apps incrementally without full rewrites.',
          explanation: [
            'Run `npx sv migrate svelte-5` interactively per folder—then audit converted `$:` blocks manually so pure calculations become `$derived()` instead of generic `$effect()`!',
            'Understand `$:` -> `$derived` vs `$effect` cleanly: Svelte 4 `$: doubled = count * 2` is ALWAYS `$derived`, while `$: console.log(count)` is `$effect`.'
          ],
          howItWorks: 'Because Svelte 5 parents seamlessly render Svelte 4 child components (and vice versa), teams upgrade gradually file by file safely.',
          syntax: `// Svelte 4 -> 5:\n// export let title -> let { title } = $props()\n// $: d = a * 2 -> let d = $derived(a * 2)\n// <slot /> -> {@render children?.()}`,
          keyRules: ['Convert derived `$:` assignments to `$derived`, never leaving them inside `$effect`.', 'Replace `createEventDispatcher()` cleanly with typed callback props (`onSelect`, `onclick`).'],
          commonMistakes: ['Mechanical conversion turning pure `$: total = ...` computations blindly into mutating `$effect` assignments!', 'Using Svelte 5 `$state` runes together with legacy `export let` inside one single file.'],
          terminology: [
            { term: 'sv migrate svelte-5', definition: 'Official CLI codemod automating Svelte 4 -> 5 syntax upgrades per directory cleanly.' },
            { term: 'Pure $: -> $derived', definition: 'Separating pure value derivations cleanly into `$derived` rather than imperative `$effect`.' }
          ],
          code: `function migrateLegacySyntax(oldPattern) {\n  const map = {\n    'export let x': 'let { x } = $props()',\n    '$: sum = a + b': 'let sum = $derived(a + b)',\n    '<slot />': '{@render children?.()}'\n  };\n  return map[oldPattern] || 'Keep checked cleanly';\n}\nconsole.log(migrateLegacySyntax('$: sum = a + b'));\nconsole.log(migrateLegacySyntax('<slot />'));`,
          expectedOutput: 'let sum = $derived(a + b)\n{@render children?.()}',
          lineByLine: [
            { line: "'$: sum = a + b': 'let sum = $derived(a + b)'", explanation: 'Converts reactive label computations straight into pure lazy `$derived`.' }
          ],
          exercise: {
            title: 'Svelte 4 -> 5 Codemod Mapper',
            question: 'Write `upgradeSvelte4(expr)` converting `"export-let"` -> `"$props()"`, `"reactive-calc"` -> `"$derived()"`, `"slot"` -> `"{@render}"` (`stdin`).',
            requirements: ['Convert all 3 core Svelte 4 patterns cleanly to idiomatic Svelte 5 runes', 'Read key from `stdin`'],
            starterCode: `function upgradeSvelte4(key) {\n  // TODO\n}\nconsole.log(upgradeSvelte4((stdin || 'reactive-calc').trim()));`,
            hint: 'Map `"export-let"`, `"reactive-calc"`, and `"slot"`.',
            testCases: [
              { input: 'reactive-calc', expectedOutput: '$derived()' },
              { input: 'export-let', expectedOutput: '$props()' },
              { input: 'slot', expectedOutput: '{@render}' }
            ],
            solutionCode: `function upgradeSvelte4(key) {\n  const m = { 'export-let': '$props()', 'reactive-calc': '$derived()', slot: '{@render}' };\n  return m[key] || '$state()';\n}\nconsole.log(upgradeSvelte4((stdin || 'reactive-calc').trim()));`,
            solutionExplanation: 'Reinforces core syntactic transitions across Svelte 4 and Svelte 5.'
          },
          mcqs: [
            { q: 'Crucial refactor step AFTER automated migration converts Svelte 4 `$: filtered = items.filter(...)`?', opts: ['No check needed', 'Ensure pure assignments become lazy `let filtered = $derived(...)`—never mutating inside `$effect()`!', 'Use `writable()`', 'Switch to React'], ans: 1, exp: 'Avoids stale extra effect ticks cleanly.' },
            { q: 'Can a Svelte 5 Runes component render an older Svelte 4 child component smoothly inside the same repo during gradual migration?', opts: ['Crashes completely', 'Yes—components interoperate cleanly across boundaries per file!', 'Only without props', 'Requires two servers'], ans: 1, exp: 'Migrate bottom-up or feature-by-feature comfortably.' },
            { q: 'Cleanest replacement for `const dispatch = createEventDispatcher(); dispatch("save", item);` in Svelte 5?', opts: ['`window.postMessage`', 'Accept a callback prop `let { onsave } = $props(); onsave?.(item);`!', 'Global store', '`dispatchEvent`'], ans: 1, exp: 'Full TypeScript checking + zero dispatcher boilerplate.' },
            { q: 'Official CLI command kicking off guided Svelte 5 migration safely across your repo?', opts: ['`npm audit fix`', '`npx sv migrate svelte-5`!', '`svelte compile --upgrade`', '`vite build`'], ans: 1, exp: 'Upgrades props, events, and slots cleanly per prompt.' },
            { q: 'What replaces `<svelte:component this={CurrentTab} />` cleanly in Svelte 5?', opts: ['`{eval(CurrentTab)}`', 'Simply `<CurrentTab />` directly—dynamic PascalCase/dot-path expressions (`<tabs[active] />`) render dynamically by default!', '`<slot>`', 'Only `if/else`'], ans: 1, exp: 'Svelte 5 handles dynamic component bindings naturally natively.' }
          ]
        }
      ]
    },
    {
      id: 'sv-m4-capstone-patterns',
      title: 'Module 4: Production Engineering, Optimistic UI & Deep Svelte 5 Patterns',
      description: 'Master optimistic UI actions in SvelteKit, state class encapsulation, edge caching, Web APIs integration, fine-grained debugging ($inspect), and production checklists.',
      topics: [
        {
          id: 'sv-inspect-debugging-tuning',
          title: 'Debugging Runes (`$inspect`, `$inspect.trace`) & Glitch-Free Graphs',
          chapterTitle: 'Chapter 4: Deep Systems & Production',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Zero-prod-cost $inspect()', 'Tracing why an effect fired via $inspect.trace()', 'Diamond dependency glitch prevention', 'Inspecting $state.snapshot'],
          shortSummary: 'Trace unexpected reactivity triggers instantaneously in development via Svelte 5’s zero-production-cost `$inspect()` and `$inspect.trace()` runes.',
          whyImportant: 'Replacing temporary `console.log` spam inside `$effect` with `$inspect(query, items)` logs diffs automatically in dev and compiles to ZERO bytes in production!',
          realWorldUse: 'Debugging complex multi-step `$derived` chains and diagnosing unexpected re-runs.',
          explanation: [
            '`$inspect(count, items)` logs initial + changed values cleanly in dev—stripping itself out 100% cleanly on `vite build`!',
            'Calling `$inspect.trace("cart")` inside an `$effect` or `$derived.by` pinpoints the EXACT line and reactive property whose mutation triggered execution!'
          ],
          howItWorks: 'Svelte 5 enforces push-pull glitch-free evaluation: diamond dependency graphs (`a -> b, a -> c -> d = b + c`) mark stale and compute `d` ONCE with consistent `b` and `c` values.',
          syntax: `$inspect(query).with((type, val) => { if (type === 'update') console.debug(val); });`,
          keyRules: ['Prefer `$inspect(...)` cleanly over leaving `console.log` inside `$effect` blocks.', 'Trust `$derived` diamond graphs—never manually sync intermediate signals inside `$effect`!'],
          commonMistakes: ['Debugging raw Proxy `$state` objects shows verbose `Proxy(Object)` logs in DevTools—wrap with `$state.snapshot(obj)` or `$inspect(obj)` for crisp plain objects!'],
          terminology: [
            { term: '$inspect / $inspect.trace', definition: 'Dev-only Svelte 5 runes tracing signal mutations and triggering dependencies stripped automatically in prod.' },
            { term: 'Push-Pull Glitch-Free', definition: 'Evaluation guarantee ensuring derived diamonds never observe partially updated stale intermediates.' }
          ],
          code: `function diamondEval(a) {\n  const b = a * 2;\n  const c = a + 10;\n  return { b, c, d: b + c, evaluations: 1 };\n}\nconsole.log(JSON.stringify(diamondEval(5)));`,
          expectedOutput: '{"b":10,"c":15,"d":25,"evaluations":1}',
          lineByLine: [
            { line: 'evaluations: 1', explanation: 'Models Svelte 5 push-pull signal evaluation computing `d = b + c` cleanly in one pass.' }
          ],
          exercise: {
            title: 'Production Strip & Snapshot Check',
            question: 'Write `inspectBehavior(env)` returning `"LOG_DIFFS"` for `"dev"` and `"STRIPPED_0_BYTES"` for `"prod"` (`stdin`).',
            requirements: ['Verify dev logging vs zero-byte prod strip behavior of `$inspect`', 'Print exact status'],
            starterCode: `function inspectBehavior(env) {\n  // TODO\n}\nconsole.log(inspectBehavior((stdin || 'prod').trim()));`,
            hint: 'Return `env === "dev" ? "LOG_DIFFS" : "STRIPPED_0_BYTES"`.',
            testCases: [
              { input: 'prod', expectedOutput: 'STRIPPED_0_BYTES' },
              { input: 'dev', expectedOutput: 'LOG_DIFFS' }
            ],
            solutionCode: `function inspectBehavior(env) {\n  return env === 'dev' ? 'LOG_DIFFS' : 'STRIPPED_0_BYTES';\n}\nconsole.log(inspectBehavior((stdin || 'prod').trim()));`,
            solutionExplanation: 'Eliminates accidental production debug log bloat while easing local Rune debugging.'
          },
          mcqs: [
            { q: 'Why does `$inspect(cartItems)` beat manual `$effect(() => console.log($state.snapshot(cartItems)))` during dev?', opts: ['Adds colors only', '`$inspect` compiles away completely to 0 bytes automatically in production builds!', 'Persists logs', 'Works on server'], ans: 1, exp: 'Never accidentally leave heavy reactive logging enabled in production.' },
            { q: 'Which Svelte 5 call placed inside an `$effect` tells you WHICH exact dependency mutated to cause the re-run?', opts: ['`debugger`', '`$inspect.trace()`!', '`console.trace()` alone', '`untrack()`'], ans: 1, exp: 'Saves hours chasing sneaky loop triggers.' },
            { q: 'What problem does `console.log(myStateObject)` show in Chrome DevTools, and quick fix?', opts: ['Undefined', 'Prints nested `Proxy` wrappers—log `$state.snapshot(myStateObject)` instead for clean readable JSON!', 'Syntax error', 'Re-renders DOM'], ans: 1, exp: 'Unwraps proxy traps cleanly for console & `postMessage`.' },
            { q: 'Meaning of "Glitch-Free Reactivity" when `d = $derived(b + c)` both depend on `a`?', opts: ['No CSS flicker', 'When `a` updates, `d` evaluates ONCE seeing synchronized new `b` AND new `c`—never half-updated intermediate combinations!', 'Blocks network', 'Skips SSR'], ans: 1, exp: 'Core advantage of Svelte 5 push-pull signal graphs.' },
            { q: 'How do you inspect an array/object in `$inspect` using a custom breakpoint (`debugger`) ONLY on updates?', opts: ['Manual flag', '`$inspect(val).with((type) => { if (type === "update") debugger; })`!', 'Use `setTimeout`', 'Edit compiler'], ans: 1, exp: 'Pinpoints exact external mutation call stacks cleanly.' }
          ]
        },
        {
          id: 'sv-optimistic-form-actions',
          title: 'Optimistic UI Updates with SvelteKit `use:enhance` & Rollback',
          chapterTitle: 'Chapter 4: Deep Systems & Production',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Custom enhance(({ formData }) => ...)', 'Instant optimistic array insertion', 'Restoring snapshot on fail/network error', 'Keeping update() clean'],
          shortSummary: 'Upgrade SvelteKit `<form method="POST" use:enhance>` with custom callback hooks applying instant optimistic UI updates while rolling back cleanly on `failure`/`error`.',
          whyImportant: 'Slow mobile connections make clicking Save/Like feel sluggish; progressive `use:enhance` updates UI immediately while keeping full server validation truth.',
          realWorldUse: 'Instant bookmarking, inline comment posts, and toggleable checklist tasks.',
          explanation: [
            'Passing `use:enhance={() => { applyOptimistic(); return async ({ result, update }) => { if (result.type !== "success") rollback(); await update(); }; }}` unlocks complete control!',
            'Notice calling `await update()` re-applies `result.data` cleanly back onto the page—or skip `await update({ reset: false })` when edit forms should preserve values.'
          ],
          howItWorks: 'Because the callback captures pre-submit state right before submission, network/server failures restore exact prior UI gracefully.',
          syntax: `use:enhance={() => {\n  const prev = [...items];\n  optimisticAdd();\n  return async ({ result, update }) => { if (result.type !== 'success') items = prev; await update(); };\n}}`,
          keyRules: ['Save pre-mutation snapshot cleanly before applying optimistic state.', 'Roll back optimistically whenever `result.type === "failure"` or `"error"`.'],
          commonMistakes: ['Forgetting `await update()` completely leaves `form` prop validation errors or updated `load()` data un-applied!', 'Resetting multi-field settings inputs awkwardly when `{ reset: false }` keeps edited inputs cleanly intact.'],
          terminology: [
            { term: 'Custom enhance Callback', definition: 'SvelteKit `use:enhance` submit wrapper returning a resolution callback receiving `{ result, update }`.' },
            { term: 'update({ reset: false })', definition: 'Option updating page `form`/`data` cleanly after edit saves without wiping existing `<input>` controls.' }
          ],
          code: `function runEnhanceCycle(savedItems, newItem, serverResultType) {\n  const snapshot = [...savedItems];\n  const optimistic = [...savedItems, newItem];\n  return serverResultType === 'success' ? optimistic : snapshot;\n}\nconsole.log('ok:', JSON.stringify(runEnhanceCycle(['c1'], 'c2', 'success')));\nconsole.log('fail:', JSON.stringify(runEnhanceCycle(['c1'], 'c2', 'failure')));`,
          expectedOutput: 'ok: ["c1","c2"]\nfail: ["c1"]',
          lineByLine: [
            { line: "serverResultType === 'success' ? optimistic : snapshot", explanation: 'Commits optimistic append on server 200 or cleanly rolls back on error.' }
          ],
          exercise: {
            title: 'Optimistic Enhance Commit/Rollback',
            question: 'Write `enhanceOutcome(count, delta, resultType)` returning `count + delta` on `"success"` else rolling back to `count` (`stdin`: `5:+1:failure` -> `5`).',
            requirements: ['Apply delta optimistically and roll back unless `"success"`', 'Print final integer count'],
            starterCode: `function enhanceOutcome(count, delta, res) {\n  // TODO\n}\nconst [c, d, r] = (stdin || '5:+1:failure').trim().split(':');\nconsole.log(enhanceOutcome(Number(c), Number(d), r));`,
            hint: 'Return `res === "success" ? count + delta : count`.',
            testCases: [
              { input: '5:+1:failure', expectedOutput: '5' },
              { input: '5:+1:success', expectedOutput: '6' }
            ],
            solutionCode: `function enhanceOutcome(count, delta, res) {\n  return res === 'success' ? count + delta : count;\n}\nconst [c, d, r] = (stdin || '5:+1:failure').trim().split(':');\nconsole.log(enhanceOutcome(Number(c), Number(d), r));`,
            solutionExplanation: 'Preserves instant click responsiveness while honoring server truth on failure.'
          },
          mcqs: [
            { q: 'Inside custom `use:enhance={() => async ({ result, update }) => ...}`, what breaks if you forget calling `await update()`?', opts: ['Reloads page', 'SvelteKit skips updating `$page.form` errors and refreshing `load()` data cleanly after the Action completes!', 'Throws 500', 'Deletes cookies'], ans: 1, exp: 'Call `await update()` unless you manually manage 100% of redirect/error transitions.' },
            { q: 'How do you stop `use:enhance` from blanking out an "Edit Profile Settings" form right after hitting Save?', opts: ['Reload browser', 'Call `await update({ reset: false })`!', 'Use `localStorage`', 'Skip `name` attr'], ans: 1, exp: 'Essential polish on edit forms vs create-new forms.' },
            { q: 'Four possible `result.type` strings passed into a custom `use:enhance` resolution handler?', opts: ['`ok`, `err`', '`"success"`, `"failure"`, `"redirect"`, `"error"`!', '`200`, `404`', '`done`, `fail`'], ans: 1, exp: 'Handle `"failure"` (validation `fail(400)`) vs `"error"` (unexpected 500) cleanly.' },
            { q: 'What MUST you pass to `cancel()` inside `use:enhance(({ cancel }) => ...)` when client pre-validation fails?', opts: ['`throw Error`', 'Call `cancel()` cleanly right before returning to skip the unnecessary HTTP network round-trip!', '`return false` alone', '`event.stopPropagation`'], ans: 1, exp: 'Saves server calls cleanly on obvious client validation misses.' },
            { q: 'Why store temporary optimistic overlay state separately (e.g. `pendingIds`) or snapshot previous state before submitting?', opts: ['Larger bundle', 'Allows rapid consecutive toggles and instant lossless rollback on failure cleanly!', 'Required for CSS', 'Faster SSR'], ans: 1, exp: 'Clean separation keeps canonical server truth intact.' }
          ]
        },
        {
          id: 'sv-state-class-patterns',
          title: 'Encapsulated Stateful Classes in `.svelte.ts` (Clean API Boundaries)',
          chapterTitle: 'Chapter 4: Deep Systems & Production',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Private #fields with public $state getters', 'Clean method actions + invariants', 'Testable state classes in Vitest', 'Zero leaked external mutation'],
          shortSummary: 'Build clean encapsulated Svelte 5 domain stores using JS `#private` fields backed by `$state` + `$derived` properties inside `.svelte.ts` classes.',
          whyImportant: 'Exposing raw writable objects invites scattered random mutations across components; `#private` `$state` fields + clean action methods preserve strict invariants!',
          realWorldUse: 'Audio/video player controllers, Kanban workspace stores, and checkout cart classes.',
          explanation: [
            'In `.svelte.ts`, class fields `#items = $state([])` stay truly private (`get items() { return this.#items; }`, `total = $derived(...)`), allowing external components solely to read while mutations run strictly through `.add()` / `.remove()` methods!',
            'Because private class methods bind cleanly or use arrow fields (`remove = (id) => ...`), passing `{store.remove}` straight to `onclick={store.remove}` avoids lost `this` binding bugs!'
          ],
          howItWorks: 'Arrow class methods (`inc = () => { this.#count++; }`) prevent `Cannot read private member from undefined` when callers pass callbacks straight onto `<button onclick={counter.inc}>`!',
          syntax: `class CounterStore {\n  #count = $state(0);\n  get value() { return this.#count; }\n  inc = () => { this.#count++; }; // arrow binds 'this' safely!\n}`,
          keyRules: ['Use arrow methods (`inc = () => ...`) on store classes whenever methods get passed directly as `{store.inc}` callbacks.', 'Protect invariants via `#private` `$state` fields + read getters.'],
          commonMistakes: ['Passing prototype method `onclick={store.inc}` cleanly drops `this` context (`TypeError: Cannot read properties of undefined`) unless written as an arrow field or `onclick={() => store.inc()}`!'],
          terminology: [
            { term: 'Arrow Method Binding', definition: 'Class field arrow function (`add = (x) => ...`) preserving `this` safely when passed bare to `onclick={...}`.' },
            { term: '#private $state', definition: 'ES private field compiled into fine-grained reactive Svelte 5 signal cleanly enforcing encapsulation.' }
          ],
          code: `class SafeCart {\n  #items = [];\n  get count() { return this.#items.length; }\n  add = (name) => { if (name.trim()) this.#items = [...this.#items, name.trim()]; };\n}\nconst cart = new SafeCart();\nconst detachedAdd = cart.add;\ndetachedAdd('Svelte Kit');\nconsole.log('count via detached ref:', cart.count);`,
          expectedOutput: 'count via detached ref: 1',
          lineByLine: [
            { line: 'add = (name) => ...', explanation: 'Arrow field binds `this` permanently so passing `onclick={cart.add}` never crashes cleanly!' }
          ],
          exercise: {
            title: 'Bound Method Encapsulation Store',
            question: 'Implement a class with `#balance = 0` and arrow method `deposit = (n) => ...` handling comma-separated positive deposits from `stdin` (`10,-5,25` -> `35`, ignoring `<= 0`).',
            requirements: ['Enforce invariant (`amount > 0`) strictly inside method', 'Keep `deposit` safely bound cleanly when detached'],
            starterCode: `class Vault {\n  #bal = 0;\n  get balance() { return this.#bal; }\n  deposit = (n) => {\n    // TODO\n  };\n}\nconst v = new Vault(); const dep = v.deposit;\nfor (const x of (stdin || '10,-5,25').trim().split(',').map(Number)) dep(x);\nconsole.log(v.balance);`,
            hint: 'Only add `n` cleanly when `n > 0`.',
            testCases: [
              { input: '10,-5,25', expectedOutput: '35' }
            ],
            solutionCode: `class Vault {\n  #bal = 0;\n  get balance() { return this.#bal; }\n  deposit = (n) => {\n    if (n > 0) this.#bal += n;\n  };\n}\nconst v = new Vault(); const dep = v.deposit;\nfor (const x of (stdin || '10,-5,25').trim().split(',').map(Number)) dep(x);\nconsole.log(v.balance);`,
            solutionExplanation: 'Combines detached callback safety (`this` bound) cleanly with private invariant enforcement.'
          },
          mcqs: [
            { q: 'Why does `<button onclick={store.increment}>+</button>` throw `TypeError` on regular class methods (`increment() { this.#count++ }`) unless fixed?', opts: ['Runes disallowed in classes', 'Passing a plain prototype method detaches `this` (`undefined`); define `increment = () => { ... }` or `onclick={() => store.increment()}`!', 'Needs Svelte 4', 'Syntax error'], ans: 1, exp: 'Arrow class properties make callbacks drop-in safe everywhere.' },
            { q: 'Benefit of marking `#items = $state([])` with ES private `#` inside `.svelte.ts` store classes?', opts: ['Smaller CSS', 'Prevents external callers from calling `.push()` behind store validation rules cleanly while `get items()` stays reactive!', 'Faster JSON', 'Disables SSR'], ans: 1, exp: 'Clean getter-only public read surface.' },
            { q: 'Wait—can private `#fields` inside JS classes even hold Svelte 5 `$state` and `$derived` runes?', opts: ['No, only public fields', 'Yes! Svelte 5 supports `$state` and `$derived` natively inside private `#field` class declarations cleanly!', 'Only TypeScript', 'Requires adapter'], ans: 1, exp: 'Compiles directly into encapsulated reactive signals.' },
            { q: 'Wait—when wrapping that `.svelte.ts` store class inside a SvelteKit app, where should per-user instances live safely?', opts: ['Global exported `new UserStore()`', 'Instantiated inside `+layout.svelte` + shared downward via `setContext()` cleanly per request!', 'Inside `localStorage`', 'Inside `hooks.server` only'], ans: 1, exp: 'Protects SSR users from sharing mutable module singletons!' },
            { q: 'What happens if you attach `$state` to `this` inside a plain `.js` file (MISSING `.svelte.js`)?', opts: ['Works silently', 'Throws `ReferenceError: $state is not defined` because runes require `.svelte` or `.svelte.js`/`.svelte.ts` extensions!', 'Slower CSS', 'Skips types'], ans: 1, exp: 'Include `.svelte.ts` or `.svelte.js` filenames for universal runes outside components.' }
          ]
        },
        {
          id: 'sv-caching-edge-adapters',
          title: 'SvelteKit Caching (`Cache-Control`), Rate Limits & Multi-Adapter Scale',
          chapterTitle: 'Chapter 4: Deep Systems & Production',
          difficulty: 'Advanced',
          estimatedMinutes: 18,
          subtopics: ['setHeaders Cache-Control s-maxage', 'Never CDN-cache set-cookie/private!', 'Server rate-limit & input validation', 'Zero Node fs on Cloudflare Edge'],
          shortSummary: 'Speed up public SvelteKit catalog routes cleanly via CDN `setHeaders({ "cache-control": "public, s-maxage=..." })` while avoiding personal cookie leaks and non-Edge Node APIs.',
          whyImportant: 'Calling `setHeaders({ "cache-control": "public, max-age=300" })` on ANY route reading `cookies` or personal auth headers causes CDNs to leak private sessions across visitors!',
          realWorldUse: 'Vercel Edge CDN caching, Cloudflare Workers deploys, and rate-limited API forms.',
          explanation: [
            'Use `setHeaders({ "cache-control": "public, s-maxage=300, stale-while-revalidate=60" })` STRICTLY on public anonymous catalog endpoints untouched by cookies or auth!',
            'Check adapter constraints cleanly (`adapter-cloudflare` / `adapter-vercel` edge): avoid Node `fs`/`path` inside Edge routes, keeping heavy Node libraries on serverless Node routes.'
          ],
          howItWorks: 'Strict separation between cached public JSON/HTML routes and `Cache-Control: private, no-store` personalized endpoints preserves security + CDN speed together.',
          syntax: `// Public catalog +page.server.ts ONLY:\nsetHeaders({ 'cache-control': 'public, s-maxage=300, stale-while-revalidate=60' });`,
          keyRules: ['Never apply public `s-maxage` caching on routes calling `cookies.get(...)` or reading `locals.user`!', 'Set `cache-control: private, no-store` on authenticated `/api/me` or admin routes.'],
          commonMistakes: ['Putting `setHeaders("cache-control", "public...")` inside root `+layout.server.ts` where `locals.user` is read!', 'Using Node `fs.readFileSync` on Cloudflare/Edge targets cleanly crashes deployments.'],
          terminology: [
            { term: 's-maxage (Shared CDN TTL)', definition: 'Cache-Control directive tuning CDN edge freshness independently of end-user browser cache.' },
            { term: 'Cache Privacy Leak', definition: 'Security incident caused by marking personalized responses `Cache-Control: public`.' }
          ],
          code: `function validateCacheHeader(readsUserSession, headerVal) {\n  if (readsUserSession && headerVal.includes('public')) return 'CRITICAL_CACHE_LEAK';\n  return 'SAFE_CACHE_POLICY';\n}\nconsole.log('user + public:', validateCacheHeader(true, 'public, s-maxage=300'));\nconsole.log('anon + public:', validateCacheHeader(false, 'public, s-maxage=300'));`,
          expectedOutput: 'user + public: CRITICAL_CACHE_LEAK\nanon + public: SAFE_CACHE_POLICY',
          lineByLine: [
            { line: "readsUserSession && headerVal.includes('public')", explanation: 'Blocks dangerous shared CDN caching of authenticated user pages.' }
          ],
          exercise: {
            title: 'CDN Cache-Control Privacy Guard',
            question: 'Return `"private, no-store"` if `hasCookies === "true"`, else `"public, s-maxage=300"` (`stdin`: `true`).',
            requirements: ['Protect authenticated/personalized responses from public CDN caching', 'Print exact header string'],
            starterCode: `function cacheHeader(hasCookies) {\n  // TODO\n}\nconsole.log(cacheHeader((stdin || 'true').trim()));`,
            hint: 'Return `hasCookies === "true" ? "private, no-store" : "public, s-maxage=300"`.',
            testCases: [
              { input: 'true', expectedOutput: 'private, no-store' },
              { input: 'false', expectedOutput: 'public, s-maxage=300' }
            ],
            solutionCode: `function cacheHeader(hasCookies) {\n  return hasCookies === 'true' ? 'private, no-store' : 'public, s-maxage=300';\n}\nconsole.log(cacheHeader((stdin || 'true').trim()));`,
            solutionExplanation: 'Prevents cross-user session leakage across reverse proxies and edge CDNs.'
          },
          mcqs: [
            { q: 'Why NEVER emit `Cache-Control: public, s-maxage=300` from a SvelteKit `+page.server.ts` reading `event.locals.user`?', opts: ['Slower load', 'Edge CDNs can cache User A’s personalized dashboard HTML and serve it straight to anonymous visitor B!', 'Blocks CSS', 'Clears forms'], ans: 1, exp: 'Reserve `public` caching strictly for 100% cookie-free anonymous routes.' },
            { q: 'What happens if a SvelteKit endpoint deployed to `adapter-cloudflare` tries `import fs from "node:fs"` at runtime?', opts: ['Fast cache', 'Fails/throws because Edge Worker sandboxes have no local OS filesystem!', 'Creates temp file', 'Works in prod only'], ans: 1, exp: 'Use object storage (R2/S3) or Node serverless adapter for `fs`/native addons.' },
            { q: 'Advantage of adding `stale-while-revalidate=60` beside `s-maxage=300` on public track catalog pages?', opts: ['Deletes cache', 'Serves instant stale-cache hits cleanly while updating CDN asynchronously in the background after expiry!', 'Forces login', 'Breaks POST'], ans: 1, exp: 'Keep user latency near 0ms seamlessly.' },
            { q: 'Important security step on public contact/login Form Actions (`+page.server.ts`) before calling external mail/DB APIs?', opts: ['No check needed', 'Schema validation + rate-limiting per IP/session cleanly before expensive external calls!', 'Put secret in browser', 'Allow empty body'], ans: 1, exp: 'Protects API quotas and login brute-force surface.' },
            { q: 'What removes stale hashed CSS/JS chunks from throwing 404 when users hold an old browser tab open across a brand-new SvelteKit deploy?', opts: ['Wait forever', 'Configure `kit.version: { pollInterval: ... }` cleanly in `svelte.config.js` so SvelteKit falls back to a full page load smoothly when `updated.current` flips!', 'Disable hashing', 'Delete cache'], ans: 1, exp: 'Zero broken soft navigation clicks across zero-downtime deploys!' }
          ]
        },
        {
          id: 'sv-production-audit-checklist',
          title: 'Svelte 5 & SvelteKit Production Hygiene & Deployment Checklist',
          chapterTitle: 'Chapter 4: Deep Systems & Production',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['svelte-check zero type/a11y warnings', 'Auth inside EVERY Action & +server.ts', 'XSS checks on {@html} & href', 'Prerender + 404 & CSP verification'],
          shortSummary: 'Sign off every SvelteKit deployment systematically across 5 pillars: zero `svelte-check` errors, per-Action authorization, SSR context isolation, `{@html}` safety, and crisp 404 boundaries.',
          whyImportant: 'Running one clean pre-release audit catches silent SSR state leaks, unprotected Form Actions, and un-checked template types cleanly before shipping.',
          realWorldUse: 'CI deployment checks and final production QA sign-off.',
          explanation: [
            'Confirm zero module-level mutable `$state` singletons in `.svelte.js` files hold per-user data on SSR servers.',
            'Verify `npx svelte-check`, production `vite build`, real 404 HTTP status (`error(404)`), and `kit.csp` headers work cleanly together.'
          ],
          howItWorks: 'Automated `svelte-check` + Vitest + Playwright smoke tests verify both build-time invariants and real SSR + browser behavior cleanly.',
          syntax: `// Pre-ship: svelte-check -> vitest -> vite build -> Playwright SSR smoke (200/404/303)`,
          keyRules: ['Keep every Action and API `+server.ts` explicitly authorized.', 'Verify `error(404)` emits real 404 status on invalid slugs.'],
          commonMistakes: ['Deploying without running `npx svelte-check` or skipping direct Action POST authorization tests.'],
          terminology: [
            { term: 'Pre-Ship Gate', definition: 'Automated typecheck, accessibility, build, and route-status verification before releasing SvelteKit.' },
            { term: 'Soft-404 Check', definition: 'Ensuring invalid dynamic slugs return genuine HTTP 404 rather than empty 200 templates.' }
          ],
          code: `function runSvelteProdAudit(checks) {\n  const fails = Object.entries(checks).filter(([, v]) => !v).map(([k]) => k);\n  return fails.length ? 'BLOCKED:' + fails.join(',') : 'PROD_APPROVED';\n}\nconsole.log(runSvelteProdAudit({ svelteCheckClean: true, perActionAuth: true, ssrContextIsolated: true, cspEnabled: true }));`,
          expectedOutput: 'PROD_APPROVED',
          lineByLine: [
            { line: 'svelteCheckClean && perActionAuth && ssrContextIsolated', explanation: 'Verifies all critical Svelte 5 / SvelteKit reliability invariants together.' }
          ],
          exercise: {
            title: 'Production Readiness Sign-Off Gate',
            question: 'Evaluate `types:auth:ssrSafe:csp` (`true:true:true:true`) from `stdin`, printing `"READY"` if all pass else `"HOLD"`.',
            requirements: ['Verify all 4 production criteria cleanly', 'Print `"READY"` or `"HOLD"`'],
            starterCode: `function svelteReady(raw) {\n  // TODO\n}\nconsole.log(svelteReady((stdin || 'true:true:true:true').trim()));`,
            hint: 'Return `raw.split(":").every(x => x === "true") ? "READY" : "HOLD"`.',
            testCases: [
              { input: 'true:true:true:true', expectedOutput: 'READY' },
              { input: 'true:false:true:true', expectedOutput: 'HOLD' }
            ],
            solutionCode: `function svelteReady(raw) {\n  return raw.split(':').every((x) => x === 'true') ? 'READY' : 'HOLD';\n}\nconsole.log(svelteReady((stdin || 'true:true:true:true').trim()));`,
            solutionExplanation: 'Enforces unified security, typing, and SSR readiness ahead of production release.'
          },
          mcqs: [
            { q: 'Fastest single command validating BOTH strict TypeScript inside `.svelte` markup AND Svelte accessibility rules cleanly?', opts: ['`eslint .`', '`npx svelte-check`!', '`tsc --noEmit`', '`prettier --check`'], ans: 1, exp: 'Mandatory CI check for Svelte 5 + TypeScript teams.' },
            { q: 'Why verify invalid slugs (`/tracks/fake-id`) return HTTP `404` via `error(404)` rather than redirecting to `/404`?', opts: ['Faster CSS', 'Redirecting emits HTTP `303`/`307` and pollutes Google indexes as soft-404s; `error(404)` renders `+error.svelte` with honest `404`!', 'Saves RAM', 'Skips `hooks`'], ans: 1, exp: 'Accurate HTTP semantics improve SEO & observability.' },
            { q: 'What MUST be checked in `package.json` so `git clone` + `npm ci` never fails on missing `./$types` imports?', opts: ['Global Svelte CLI', '`"prepare": "svelte-kit sync"` script!', 'Disable TS', 'Check in `.svelte-kit/` to git'], ans: 1, exp: 'Never commit `.svelte-kit/`; regenerate via `prepare` hook cleanly!' },
            { q: 'Where should `PUBLIC_SITE_NAME` vs private `DB_SECRET` live in SvelteKit env imports?', opts: ['Put both in `PUBLIC_`', 'Private keys stay strictly inside `$env/static/private` / `$env/dynamic/private` (server-only!), public keys use `$env/*/public`!', 'Put in `static/`', 'Hardcode in `App.svelte`'], ans: 1, exp: 'SvelteKit enforces compile-time protection if client code ever accidentally imports `private` env!' },
            { q: 'When testing a SvelteKit Form Action in Playwright, what edge case catches missing `locals.user` checks immediately?', opts: ['Click CSS button', 'Sending a direct unauthenticated `POST /admin?/delete` curl/fetch test confirming `401`/`403` rejection cleanly!', 'Inspect color', 'Hover link'], ans: 1, exp: 'Tests true backend boundary security beyond UI hiding.' }
          ]
        },
        {
          id: 'sv-derived-by-patterns',
          title: 'Multi-Step `$derived.by()` Chains, Filtering & Untracking',
          chapterTitle: 'Chapter 4: Deep Systems & Production',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Complex multi-statement $derived.by', 'Caching heavy array filter/sort pipelines', 'Pure read-only guarantee', 'When to memoize selectors'],
          shortSummary: 'Handle multi-step derived calculations (filter -> sort -> summarize) cleanly inside `$derived.by(() => { ... })` with automatic memoization and zero side effects.',
          whyImportant: 'Stuffing filter + sort + aggregate inside templates repeats work; `$derived.by` runs lazily strictly when source `$state` inputs mutate.',
          realWorldUse: 'Catalog search + sort + facet counts, dashboard metrics, and quiz scoring.',
          explanation: [
            'Use concise `$derived(expr)` for single expressions and `$derived.by(() => { ... })` whenever local intermediate arrays, `if` checks, or loops keep code readable.',
            'Remember: `$derived.by` evaluates LAZILY—if an accordion hides the summary panel cleanly via `{#if open}`, Svelte won’t even compute the derivation until opened!'
          ],
          howItWorks: 'Dependency tracking records ONLY `$state` values actually read along active execution branches during the latest run.',
          syntax: `let summary = $derived.by(() => {\n  const hits = items.filter((x) => x.cat === selected);\n  return { count: hits.length, total: hits.reduce((s, x) => s + x.xp, 0) };\n});`,
          keyRules: ['Keep `$derived.by` callbacks strictly pure—never mutate other `$state` variables inside them.', 'Filter/sort cleanly on shallow clones `[...items].sort(...)` so source `$state` order stays uncorrupted!'],
          commonMistakes: ['Calling `items.sort(...)` inside `$derived` directly mutates reactive state mid-derivation (`state_unsafe_mutation` error cleanly thrown in Svelte 5!).'],
          terminology: [
            { term: 'state_unsafe_mutation', definition: 'Svelte 5 runtime guard halting illegal writes inside `$derived` expressions (e.g. `.sort()` in-place).' },
            { term: 'Lazy Branch Tracking', definition: 'Skipping re-computation when hidden or unused `$derived` getters are not currently read.' }
          ],
          code: `function runDerivedSort(items, category) {\n  const matching = items.filter((x) => category === 'all' || x.cat === category);\n  const sorted = [...matching].sort((a, b) => b.xp - a.xp);\n  return sorted.map((x) => x.name);\n}\nconst tracks = [{ name: 'HTML', cat: 'web', xp: 80 }, { name: 'Svelte', cat: 'web', xp: 120 }];\nconsole.log('sorted web:', JSON.stringify(runDerivedSort(tracks, 'web')));\nconsole.log('orig untouched:', tracks[0].name);`,
          expectedOutput: 'sorted web: ["Svelte","HTML"]\norig untouched: HTML',
          lineByLine: [
            { line: '[...matching].sort(...)', explanation: 'Avoids Svelte 5 `state_unsafe_mutation` error by cloning prior to sorting cleanly!' }
          ],
          exercise: {
            title: 'Immutable `$derived.by` Top-XP Filter',
            question: 'Write `topCourses(raw)` reading `name:xp,name:xp` from `stdin` (`CSS:70,Svelte:120,HTML:90`) and printing sorted names highest XP first without mutating source order (`Svelte,HTML,CSS`).',
            requirements: ['Sort a cloned array `[...rows]` descending by numeric XP', 'Print comma-separated names'],
            starterCode: `function topCourses(raw) {\n  // TODO\n}\nconsole.log(topCourses((stdin || 'CSS:70,Svelte:120,HTML:90').trim()));`,
            hint: 'Parse `[name, Number(xp)]` entries, clone, sort `(a, b) => b[1] - a[1]`, map names.',
            testCases: [
              { input: 'CSS:70,Svelte:120,HTML:90', expectedOutput: 'Svelte,HTML,CSS' }
            ],
            solutionCode: `function topCourses(raw) {\n  const rows = raw.split(',').map((s) => { const [n, x] = s.split(':'); return { n, x: Number(x) }; });\n  return [...rows].sort((a, b) => b.x - a.x).map((r) => r.n).join(',');\n}\nconsole.log(topCourses((stdin || 'CSS:70,Svelte:120,HTML:90').trim()));`,
            solutionExplanation: 'Prevents `state_unsafe_mutation` cleanly inside Svelte 5 derived pipelines.'
          },
          mcqs: [
            { q: 'Why does `$derived(items.sort((a, b) => a.n - b.n))` crash cleanly in Svelte 5 with `state_unsafe_mutation`?', opts: ['No numbers', '`Array.prototype.sort()` mutates reactive `$state` IN PLACE inside a read-only derivation—use `[...items].sort(...)` or `.toSorted(...)`!', 'Disabled in JS', 'Needs `$effect`'], ans: 1, exp: 'Cloned `.toSorted()` keeps derived reads strictly pure!' },
            { q: 'Does a `$derived.by` value compute repeatedly if `showStats` is `false` behind `{#if showStats}`?', opts: ['Always computes on every tick', 'No! Signals are pull/lazy—until something active reads `stats`, `$derived` skips wasted CPU work!', 'Throws error', 'Caches permanently'], ans: 1, exp: 'Natural automatic short-circuiting optimization.' },
            { q: 'Clean syntax rule choosing `$derived(...)` vs `$derived.by(...)`?', opts: ['Must pick one project-wide', 'Use concise `$derived(expr)` for inline expressions and `$derived.by(() => { ... })` cleanly for multi-statement bodies!', 'Same brackets', '`$derived.by` skips tracking'], ans: 1, exp: 'Equivalent runtime reactivity cleanly matching expression complexity.' },
            { q: 'What happens if you pass a function result like `let total = $derived(sum(items))` and `items.push(x)` updates array?', opts: ['Stays frozen', '`sum` iterates `items` synchronously inside the derivation, so Svelte tracks array reads and updates `total` automatically!', 'Loops forever', 'Drops CSS'], ans: 1, exp: 'Runtime dependency tracking catches reactive reads inside helper functions too!' },
            { q: 'How can a `$derived.by` read a logging/config `$state` variable WITHOUT recomputing whenever config flips?', opts: ['Not possible', 'Wrap strictly that non-tracked read in `untrack(() => config.label)`!', 'Use `localStorage`', 'Delete state'], ans: 1, exp: 'Surgical dependency exclusion inside pure derivations.' }
          ]
        },
        {
          id: 'sv-custom-attachments-ssr',
          title: 'Dynamic Attachments (`onMount` vs `$effect`), Media & Web APIs in SvelteKit',
          chapterTitle: 'Chapter 4: Deep Systems & Production',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['When onMount vs $effect fit cleanly', 'Integrating Chart.js / Observers cleanly', 'Building accessible custom media controls', 'Browser-only import guards'],
          shortSummary: 'Choose cleanly between one-time browser initialization in `onMount` vs reactive re-runs in `$effect`, integrating IntersectionObservers & third-party DOM libraries without SSR leaks.',
          whyImportant: 'Initializing heavy Chart/Editor instances cleanly once inside `onMount` (or `$effect` with teardown) prevents duplicate DOM canvases and server SSR ReferenceErrors!',
          realWorldUse: 'Lazy image observers, interactive code editors, and Web Audio/Canvas graphs.',
          explanation: [
            '`onMount(() => { ... return () => cleanup(); })` runs ONCE strictly on client mount (skipping SSR automatically!)—use `$effect` when effects SHOULD re-run as `$state` values update.',
            'Guard dynamic client-only library imports cleanly (`const lib = await import("heavy-dom-lib");`) inside `onMount` so Node SSR never tries parsing `window`-bound vendor code!'
          ],
          howItWorks: 'Note: if `onMount` uses `async`, any cleanup return from an `async` callback returns a `Promise` and is IGNORED—always register cleanup cleanly via synchronous `onDestroy` or returning a sync teardown function!',
          syntax: `onMount(() => {\n  const obs = new ResizeObserver(resize);\n  obs.observe(el);\n  return () => obs.disconnect(); // SYNC return so Svelte invokes cleanup!\n});`,
          keyRules: ['Never make `onMount(async () => ... return () => ...)` async if returning a cleanup function—teardown won’t fire!', 'Dynamic `import()` DOM-only libraries inside `onMount` to shield Node SSR builds.'],
          commonMistakes: ['Writing `onMount(async () => { ...; return () => clearInterval(id); })` silently leaks the interval forever (`async` wraps returns in a `Promise`, NOT a cleanup fn!).'],
          terminology: [
            { term: 'Async onMount Cleanup Bug', definition: 'Making `onMount` `async` wraps its returned cleanup function in a Promise so Svelte ignores it on unmount.' },
            { term: 'Browser Dynamic Import', definition: 'Deferring `window`-dependent vendor libraries cleanly inside `onMount` so SSR runs cleanly.' }
          ],
          code: `function checkCleanupContract(isAsyncMount, returnedCleanupFn) {\n  if (!returnedCleanupFn) return 'NO_TEARDOWN';\n  return isAsyncMount ? 'BUG_ASYNC_PROMISE_IGNORED_BY_SVELTE' : 'CLEAN_DISPOSE_REGISTERED';\n}\nconsole.log('async bug:', checkCleanupContract(true, true));\nconsole.log('sync ok:', checkCleanupContract(false, true));`,
          expectedOutput: 'async bug: BUG_ASYNC_PROMISE_IGNORED_BY_SVELTE\nsync ok: CLEAN_DISPOSE_REGISTERED',
          lineByLine: [
            { line: 'isAsyncMount ? BUG_ASYNC_PROMISE_IGNORED_BY_SVELTE', explanation: 'Prevents the top sneaky Svelte memory leak where async `onMount` drops teardown functions!' }
          ],
          exercise: {
            title: 'Client Lifecycle Teardown Audit',
            question: 'Write `auditLifecycle(fnMode, hasCleanup)` returning `"LEAK"` if `fnMode === "asyncOnMount"` or `hasCleanup === "false"`, else `"SAFE"` (`stdin`: `asyncOnMount:true`).',
            requirements: ['Catch async `onMount` returning ignored cleanup Promises cleanly', 'Read `mode:bool` from `stdin`'],
            starterCode: `function auditLifecycle(mode, clean) {\n  // TODO\n}\nconst [m, c] = (stdin || 'asyncOnMount:true').trim().split(':');\nconsole.log(auditLifecycle(m, c === 'true'));`,
            hint: 'Return `mode !== "asyncOnMount" && clean ? "SAFE" : "LEAK"`.',
            testCases: [
              { input: 'asyncOnMount:true', expectedOutput: 'LEAK' },
              { input: 'syncOnMount:true', expectedOutput: 'SAFE' }
            ],
            solutionCode: `function auditLifecycle(mode, clean) {\n  return mode !== 'asyncOnMount' && clean ? 'SAFE' : 'LEAK';\n}\nconst [m, c] = (stdin || 'asyncOnMount:true').trim().split(':');\nconsole.log(auditLifecycle(m, c === 'true'));`,
            solutionExplanation: 'Reinforces synchronous `onMount` / `$effect` return signatures for guaranteed cleanup.'
          },
          mcqs: [
            { q: 'Silent memory leak inside `onMount(async () => { const chart = await makeChart(); return () => chart.destroy(); });`?', opts: ['No leak', 'Because `async` functions return a `Promise`, Svelte NEVER receives or calls the `() => chart.destroy()` cleanup on unmount—extract an inner `async` function or use `onDestroy`!', 'Breaks CSS', 'Throws SSR'], ans: 1, exp: 'Huge classic Svelte gotcha cleanly prevented by `onDestroy` or sync wrapper!' },
            { q: 'Cleanest way in SvelteKit SSR apps to load a legacy third-party package that touches `window` directly at top import scope?', opts: ['Ignore error', 'Dynamically `await import("dom-lib")` strictly inside browser-only `onMount()` (or `$effect`)!', 'Put in `+page.server.ts`', 'Disable CSS'], ans: 1, exp: 'Keeps Node SSR clean with zero bundler shim headaches.' },
            { q: 'When choose Svelte 5 `$effect` over `onMount` cleanly for initializing a `Chart` whose `data` prop updates reactively?', opts: ['Never', 'Use `$effect(() => { chart.update(data); })` so chart redraws automatically whenever `$state` / `$props` update!', 'Use `location.reload()`', 'Put in `{#each}`'], ans: 1, exp: 'Combine one-time canvas create + reactive `$effect` updates smoothly!' },
            { q: 'Built-in SvelteKit environment boolean letting shared `.svelte.ts` modules guard browser-only `localStorage` calls?', opts: ['`import { dev }`', '`import { browser } from "$app/environment";`!', '`import { building }`', '`window.isBrowser`'], ans: 1, exp: 'Readable boolean tree-shaken cleanly across SSR builds.' },
            { q: 'How do you access `<div bind:this={containerEl}>` safely without TS non-null errors before mount?', opts: ['Initialize `{}`', 'Declare `let containerEl = $state();` (read inside `$effect`/`onMount` guarded `if (!containerEl) return;`)!', 'Query via `document.getElementById`', 'Global ref'], ans: 1, exp: 'Clean element ref syncing natively inside Svelte 5!' }
          ]
        }
      ]
    },
    {
      id: 'sv-m5-projects-interview',
      title: 'Module 5: Projects & Senior Svelte 5 / SvelteKit Interview Prep',
      description: 'Senior Svelte 5 interview prep plus Beginner, Intermediate, and Capstone Svelte projects.',
      topics: [
        {
          id: 'sv-interview-prep',
          title: 'Top Svelte 5 Interview Questions (Runes vs VDOM, `$derived` vs `$effect`, SSR Security)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 25,
          subtopics: ['Fine-grained signals without VDOM', '$derived vs $effect distinction', 'SSR setContext vs global $state', 'SvelteKit load fetch & Action auth'],
          shortSummary: 'Synthesize deep Svelte 5 mastery for senior frontend screens: glitch-free push-pull runes, `$state.raw` / `SvelteSet`, SSR context isolation, and SvelteKit form action security.',
          whyImportant: 'Senior interviews probe real debugging traps—like why native `Set` mutations fail in `$state()`, why module-level `$state` leaks on SSR, and why `{@html}`/`<a href>` still require sanitization.',
          realWorldUse: 'Frontend/Full-stack SvelteKit technical interviews and system reviews.',
          explanation: [
            'Contrast Svelte 5 compile-time signal codegen cleanly against Virtual DOM tree diffing—explaining exact fine-grained updates and tiny shipped JS bundles.',
            'Highlight Svelte 5 innovations clearly: universal `.svelte.ts` reactivity, composable `{#snippet}` props, `<svelte:boundary>`, and `$derived` purity.'
          ],
          howItWorks: 'Evaluate deterministic Svelte reactivity rules directly in code.',
          syntax: `// Golden Svelte 5 Rule: $state/$state.raw -> Pure $derived -> External $effect(cleanup) -> Per-Request Context`,
          keyRules: ['Never store derived totals inside `$effect`—use `$derived` / `$derived.by`.', 'Never leak user state across SSR module singletons—wrap inside `setContext()`.'],
          commonMistakes: ['Treating `$effect` like Svelte 4 `$:` math assignments or neglecting `(item.id)` keys in `{#each}`.'],
          terminology: [
            { term: 'No-VDOM Compilation', definition: 'Compiling templates directly into targeted surgical DOM updates without runtime Virtual DOM diff trees.' },
            { term: 'Universal Runes (.svelte.js)', definition: 'Writing reactive `$state` / `$derived` stores uniformly inside ordinary JS/TS modules outside `.svelte` files.' }
          ],
          code: `function svCheatSheet(q) {\n  const m = {\n    setNotUpdating: 'Use SvelteSet from svelte/reactivity',\n    ssrUserLeak: 'Instantiate store in root layout setContext()',\n    derivedInEffect: 'Switch cleanly to $derived() or $derived.by()'\n  };\n  return m[q] || 'Run svelte-check + keyed {#each}';\n}\nconsole.log(svCheatSheet('setNotUpdating'));\nconsole.log(svCheatSheet('ssrUserLeak'));`,
          expectedOutput: 'Use SvelteSet from svelte/reactivity\nInstantiate store in root layout setContext()',
          lineByLine: [
            { line: 'svCheatSheet(...)', explanation: 'Distills canonical remedies for top Svelte 5 & SvelteKit interview pitfalls.' }
          ],
          exercise: {
            title: 'Svelte 5 Pitfall Remedy Matcher',
            question: 'Map `"rawSet"` -> `"SvelteSet"`, `"ssrLeak"` -> `"setContext"`, and `"syncEffect"` -> `"$derived"` cleanly from `stdin`.',
            requirements: ['Identify canonical Svelte 5 API remedy deterministically', 'Read prompt token from `stdin`'],
            starterCode: `function svFix(trap) {\n  // TODO\n}\nconsole.log(svFix((stdin || 'rawSet').trim()));`,
            hint: 'Map `{ rawSet: "SvelteSet", ssrLeak: "setContext", syncEffect: "$derived" }`.',
            testCases: [
              { input: 'rawSet', expectedOutput: 'SvelteSet' },
              { input: 'ssrLeak', expectedOutput: 'setContext' },
              { input: 'syncEffect', expectedOutput: '$derived' }
            ],
            solutionCode: `function svFix(trap) {\n  const m = { rawSet: 'SvelteSet', ssrLeak: 'setContext', syncEffect: '$derived' };\n  return m[trap] || '$state';\n}\nconsole.log(svFix((stdin || 'rawSet').trim()));`,
            solutionExplanation: 'Tests precise engineering recall across reactivity, collections, and SSR security.'
          },
          mcqs: [
            { q: 'Why did Svelte 5 introduce explicit Runes (`$state`, `$derived`, `$props`) replacing Svelte 4 implicit `let x` + `$:`?', opts: ['Looks longer', 'Works identically inside `.svelte.js` / `.svelte.ts` modules outside templates AND stops subtle Svelte 4 `$:` dependency-ordering surprises!', 'Adds Virtual DOM', 'Requires React'], ans: 1, exp: 'Portable universal fine-grained reactivity everywhere!' },
            { q: 'Difference between `$state.raw(items)` vs `$state(items)` when holding 20,000 readonly API entries?', opts: ['No change', '`$state.raw` tracks strictly top-level variable reassignment cleanly with zero deep Proxy wrapping overhead!', 'Only client JS', 'Hides `{#each}`'], ans: 1, exp: 'Massively faster initial parse + lower memory footprint.' },
            { q: 'Cleanest fix when calling `set.add("new")` on reactive selections in Svelte 5 fails to refresh `{#each}`?', opts: ['Call `location.reload()`', 'Import `SvelteSet` from `"svelte/reactivity"`!', 'Use `eval`', 'Add `$effect`'], ans: 1, exp: '`SvelteSet` and `SvelteMap` provide native per-key reactive signals.' },
            { q: 'Why MUST SvelteKit Form Actions ALWAYS validate `locals.user` themselves even if a parent `+layout.server.ts` already redirects guests?', opts: ['Layout loads wait', 'External HTTP clients can send direct `POST /admin?/delete` requests completely bypassing UI layout navigation!', 'Layout is client only', 'Faster JSON'], ans: 1, exp: 'Never confuse UI layout redirects with server Action endpoint security.' },
            { q: 'What guarantees `{#each items as item (item.id)}` keeps input focus & CSS transitions smooth during sorting?', opts: ['Index numbering', 'Explicit unique `(item.id)` key ties DOM elements permanently to entity identity across reorders!', '`{@const}`', '`$inspect`'], ans: 1, exp: 'Essential invariant across every frontend loop.' }
          ]
        },
        {
          id: 'sv-project-beginner',
          title: 'Project 1 (Beginner): `$derived` Live Task Tracker with Keyed `{#each}`',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 25,
          subtopics: ['Source $state task array', 'Pure $derived pending counter', 'Keyed identity & {:else} empty'],
          shortSummary: 'Build a Svelte 5 task tracker driving active counts strictly via pure `$derived` expressions and keyed `{#each}` reconciliation with clean `{:else}` empty fallbacks.',
          whyImportant: 'Eliminates `$effect` synchronization bugs cleanly right from Project #1.',
          realWorldUse: 'Todo toolbars, habit trackers, and checklist widgets.',
          explanation: ['Keep `tasks` as clean source `$state` and compute `remaining` + `completedPct` purely as derived projections.'],
          howItWorks: 'Applies toggle operations cleanly by stable task ID and derives progress dynamically.',
          syntax: `let remaining = $derived(tasks.filter((t) => !t.done).length);`,
          keyRules: ['Compute remaining count strictly via `$derived`, never storing duplicate synced counters.', 'Identify toggled tasks by unique ID rather than fragile indices.'],
          commonMistakes: ['Omitting `(t.id)` keys in `{#each}` scrambles sibling checkbox state on deletions.'],
          terminology: [{ term: 'Single-Source Derived Task', definition: 'Derived summary computed purely from source `$state` task list.' }],
          code: `function stepTasks(tasks, toggleId) {\n  const updated = tasks.map((t) => (t.id === toggleId ? { ...t, done: !t.done } : t));\n  const remaining = updated.filter((t) => !t.done).length;\n  return { total: updated.length, remaining };\n}\nconsole.log(JSON.stringify(stepTasks([{ id: '1', done: false }, { id: '2', done: false }], '1')));`,
          expectedOutput: '{"total":2,"remaining":1}',
          lineByLine: [
            { line: 't.id === toggleId ? { ...t, done: !t.done } : t', explanation: 'Updates matching task cleanly by stable entity ID.' }
          ],
          exercise: {
            title: 'Task Remaining `$derived` Counter',
            question: 'Read `doneFlags` comma booleans (`true,false,false` -> `2`) from `stdin` and return count of remaining incomplete tasks (`false`).',
            requirements: ['Derive remaining count purely without mutating inputs', 'Print exact integer count'],
            starterCode: `function countRemaining(raw) {\n  // TODO\n}\nconsole.log(countRemaining((stdin || 'true,false,false').trim()));`,
            hint: 'Split on `,` and count entries matching `"false"`.',
            testCases: [
              { input: 'true,false,false', expectedOutput: '2' },
              { input: 'true,true', expectedOutput: '0' }
            ],
            solutionCode: `function countRemaining(raw) {\n  return raw.split(',').filter((f) => f === 'false').length;\n}\nconsole.log(countRemaining((stdin || 'true,false,false').trim()));`,
            solutionExplanation: 'Mirrors lazy pure `$derived(tasks.filter(t => !t.done).length)` metrics cleanly.'
          },
          mcqs: [
            { q: 'Why derive `remaining` via `$derived(tasks.filter(t => !t.done).length)` instead of updating `let remaining = $state(0)` inside `$effect`?', opts: ['Fewer keys', 'Eliminates trailing render frames, sync drift, and unnecessary effect allocations!', 'Required for CSS', 'Faster SSR'], ans: 1, exp: 'Pure derivations belong strictly in `$derived`.' },
            { q: 'Block inside Svelte `{#each tasks as t (t.id)}` displaying `"All caught up!"` cleanly when array length hits 0?', opts: ['`{:catch}`', '`{:else}`!', '`{:then}`', '`{:empty}`'], ans: 1, exp: 'Clean built-in empty loop branch.' },
            { q: 'Key expression keeping deleted rows from mixing checkbox focus across sibling tasks?', opts: ['No key needed', '`(t.id)`!', '`(Math.random())`', '`(i)` index'], ans: 1, exp: 'Anchors DOM elements by entity identity.' },
            { q: 'Event handler attribute syntax in Svelte 5 `<input type="checkbox">`?', opts: ['`on:change={...}`', '`onchange={...}`!', '`@change={...}`', '`v-on:change`'], ans: 1, exp: 'Direct standard DOM attribute handlers.' },
            { q: 'Built-in accessibility helper generating unique label `id` cleanly on SSR & browser in Svelte 5.20+?', opts: ['`Date.now()`', '`$props.id()`!', '`window.uid`', '`untrack()`'], ans: 1, exp: 'Avoids hydration mismatch warnings cleanly.' }
          ]
        },
        {
          id: 'sv-project-intermediate',
          title: 'Project 2 (Intermediate): SvelteKit Optimistic Form Action + Validation Engine',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 30,
          subtopics: ['Authenticated Form Action fail(400)', 'Optimistic enhance add + rollback', 'Snapshot recovery on route navigation'],
          shortSummary: 'Implement the combined SvelteKit Form Action auth/validation guard + `use:enhance` optimistic submission rollback engine preserving inputs safely.',
          whyImportant: 'Combines backend security checks with smooth no-reload progressive UI feedback.',
          realWorldUse: 'Real-time comment boxes, lesson bookmark managers, and settings pages.',
          explanation: ['Validate authenticated user FIRST, check payload constraints cleanly returning `fail(400)` with echoed non-sensitive values, and roll back UI snapshots cleanly on reject.'],
          howItWorks: 'Simulates an end-to-end form submission cycle across optimistic projection, backend auth/validation check, and final commit/rollback.',
          syntax: `if (!locals.user) return fail(401); return fail(400, { body, error: 'Too short' });`,
          keyRules: ['Verify `locals.user` directly inside EVERY Form Action handler.', 'Never echo secret fields cleanly inside `fail(400, ...)` return payloads.'],
          commonMistakes: ['Omitting `await update({ reset: false })` wipes user edits unexpectedly on failed/edit saves.'],
          terminology: [{ term: 'Action Outcome Envelope', definition: 'Combined HTTP status + progressive rollback truth preserving user drafts on failures.' }],
          code: `function runCommentAction(user, text, existing) {\n  if (!user) return { status: 401, list: existing, error: 'UNAUTHORIZED' };\n  if (text.trim().length < 3) return { status: 400, list: existing, error: 'MIN_3_CHARS' };\n  return { status: 200, list: [...existing, text.trim()], error: null };\n}\nconsole.log('bad:', JSON.stringify(runCommentAction('ada', 'hi', ['Nice track!'])));\nconsole.log('ok:', JSON.stringify(runCommentAction('ada', 'Great Svelte guide!', ['Nice track!'])));`,
          expectedOutput: 'bad: {"status":400,"list":["Nice track!"],"error":"MIN_3_CHARS"}\nok: {"status":200,"list":["Nice track!","Great Svelte guide!"],"error":null}',
          lineByLine: [
            { line: 'if (!user) return { status: 401', explanation: 'Protects Action POST endpoint cleanly against unauthenticated direct submissions.' }
          ],
          exercise: {
            title: 'Auth + Length Form Action Pipeline',
            question: 'Evaluate `user|comment` from `stdin` (`none|Hello` -> `401`, `ada|Hi` -> `400`, `ada|Great lesson` -> `200:Great lesson`).',
            requirements: ['Check `user !== "none"` cleanly ahead of length `>= 3` validation', 'Print status (`401`/`400`) or `200:<trimmed>`'],
            starterCode: `function submitComment(user, text) {\n  // TODO\n}\nconst [u, txt] = (stdin || 'ada|Great lesson').trim().split('|');\nconsole.log(submitComment(u, txt));`,
            hint: 'Check `user === "none"` -> `"401"`, trimmed length `< 3` -> `"400"`, else `"200:" + trimmed`.',
            testCases: [
              { input: 'none|Hello', expectedOutput: '401' },
              { input: 'ada|Hi', expectedOutput: '400' },
              { input: 'ada|Great lesson', expectedOutput: '200:Great lesson' }
            ],
            solutionCode: `function submitComment(user, text) {\n  if (user === 'none') return '401';\n  const clean = text.trim();\n  return clean.length >= 3 ? '200:' + clean : '400';\n}\nconst [u, txt] = (stdin || 'ada|Great lesson').trim().split('|');\nconsole.log(submitComment(u, txt));`,
            solutionExplanation: 'Enforces real authentication and validation cleanly before committing optimistic list state.'
          },
          mcqs: [
            { q: 'Why verify `if (!locals.user)` cleanly inside `+page.server.ts` Form Actions instead of relying only on layout redirects?', opts: ['Faster CSS', 'Users/bots can curl POST requests straight to `?/comment` bypassing UI layout load checks!', 'Needed by CSS', 'Clears `snapshot`'], ans: 1, exp: 'Every Action is a public POST route handler cleanly!' },
            { q: 'Wait—when `return fail(400, { text, err })` triggers in a custom `use:enhance` callback, what happens if we rollback optimistic insertion cleanly?', opts: ['Wipes page blank', 'Optimistic fake item rolls back while `form.err` renders cleanly beside preserved `text`!', 'Redirects 404', 'Logs out'], ans: 1, exp: 'Seamless feedback loop without losing user draft.' },
            { q: 'Directive keeping HTML forms smoothly submittable with zero JS yet upgrading silently to SPA fetches when JS loads?', opts: ['`bind:form`', '`use:enhance`!', '`{@render}`', '`$effect`'], ans: 1, exp: 'Hallmark SvelteKit progressive enhancement.' },
            { q: 'Option inside `use:enhance` avoiding resetting editable inputs back to blank right after save?', opts: ['`update({ reload: false })`', '`await update({ reset: false })`!', '`cancel()`', '`invalidateAll()`'], ans: 1, exp: 'Preserves user-typed fields cleanly on edit/settings pages.' },
            { q: 'If comments allow simple bold/code tags inside Svelte rendering via `{@html}`, required preprocessing?', opts: ['None', 'Sanitize strictly on server/client via an audited HTML sanitizer like DOMPurify (or escape plain text via `{comment}`)!', 'Regex strip `<script>` alone', 'Turn off CSP'], ans: 1, exp: 'Regex `<script>` checks get bypassed trivially via `<img onerror=...>`!' }
          ]
        },
        {
          id: 'sv-project-capstone',
          title: 'Project 3 (Capstone): Encapsulated `.svelte.ts` Multi-Select + SSR Streaming Workspace',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 35,
          subtopics: ['SvelteSet O(1) row toggling', 'Bound arrow-method encapsulated store', 'SSR per-request context + streamed panel'],
          shortSummary: 'Build a clean Svelte 5 workspace controller isolating per-request SSR state inside Context, exposing `SvelteSet` O(1) multi-selection, and streaming slow panels smoothly.',
          whyImportant: 'Unifies Svelte 5 universal `.svelte.ts` store architecture cleanly with SSR isolation and streaming TTFB speed.',
          realWorldUse: 'Bulk curriculum/CRM tables, real-time analytics studios, and accessible SaaS portals.',
          explanation: ['Keep state encapsulated with arrow-bound actions, isolate SSR store per request, toggle multi-select sets cleanly in O(1), and stream slow subtrees cleanly.'],
          howItWorks: 'Simulates full multi-select workspace execution returning isolated store counts and non-blocking first-byte timings.',
          syntax: `// setContext(WS_KEY, new WorkspaceStore()) -> SvelteSet toggle -> streamed slow metrics`,
          keyRules: ['Bind actions as arrow class fields so detached UI callbacks never lose `this`.', 'Keep user stores instantiated strictly per-request via `setContext()`.'],
          commonMistakes: ['Putting shared mutable selection state at module top level in multi-user SSR deployments.'],
          terminology: [{ term: 'Per-Request Workspace Store', definition: 'SSR-isolated encapsulated Svelte 5 class combining reactive `#private` fields and arrow methods.' }],
          code: `class WorkspaceStore {\n  #selected = new Set();\n  get selectedIds() { return Array.from(this.#selected); }\n  toggle = (id) => { this.#selected.has(id) ? this.#selected.delete(id) : this.#selected.add(id); };\n}\nconst ws = new WorkspaceStore();\nconst tog = ws.toggle;\ntog('react'); tog('svelte'); tog('react');\nconsole.log(JSON.stringify({ selected: ws.selectedIds, ssrIsolated: true, streamedFirstMs: 32 }));`,
          expectedOutput: '{"selected":["svelte"],"ssrIsolated":true,"streamedFirstMs":32}',
          lineByLine: [
            { line: 'toggle = (id) => ...', explanation: 'Detached arrow action safely mutates private Set selection without `this` loss.' }
          ],
          exercise: {
            title: 'SSR Workspace Bulk Selection & Stream Gate',
            question: 'Process comma toggle sequence (`a,b,a,c`) paired with `primaryMs:slowMs` (`true|a,b,a,c|30:300`) from `stdin` -> `30:b,c` (`"LEAK"` if `ssrIsolated !== "true"`).',
            requirements: ['Reject non-SSR-isolated flag with `"LEAK"` cleanly', 'Print `primaryMs` + surviving toggled IDs'],
            starterCode: `function evalWs(isolated, togglesRaw, primaryMs) {\n  // TODO\n}\nconst [iso, tog, ms] = (stdin || 'true|a,b,a,c|30:300').trim().split('|');\nconst [pMs] = ms.split(':');\nconsole.log(evalWs(iso === 'true', tog.split(','), Number(pMs)));`,
            hint: 'Return `"LEAK"` if `!isolated`; else run Set toggles and format `primaryMs + ":" + ids.join(",")`.',
            testCases: [
              { input: 'true|a,b,a,c|30:300', expectedOutput: '30:b,c' },
              { input: 'false|a|30:300', expectedOutput: 'LEAK' }
            ],
            solutionCode: `function evalWs(isolated, togglesRaw, primaryMs) {\n  if (!isolated) return 'LEAK';\n  const s = new Set();\n  for (const x of togglesRaw) s.has(x) ? s.delete(x) : s.add(x);\n  return primaryMs + ':' + Array.from(s).join(',');\n}\nconst [iso, tog, ms] = (stdin || 'true|a,b,a,c|30:300').trim().split('|');\nconst [pMs] = ms.split(':');\nconsole.log(evalWs(iso === 'true', tog.split(','), Number(pMs)));`,
            solutionExplanation: 'Verifies SSR isolation, O(1) Set toggling, and non-blocking streaming first-byte timing together.'
          },
          mcqs: [
            { q: 'Why does the Capstone Workspace wrap `#selected` as a `SvelteSet` inside an encapsulated `.svelte.ts` class?', opts: ['No reason', 'Prevents direct accidental array clones while toggling rows in O(1) fine-grained efficiency cleanly!', 'Needed for CSS', 'Removes HTML'], ans: 1, exp: 'Only the toggled table row checkbox updates DOM.' },
            { q: 'Essential step making `new WorkspaceStore()` safe across concurrent logged-in visitors on a Node SSR server?', opts: ['Export global singleton `export const ws = new WorkspaceStore()`', 'Instantiate inside root `+layout.svelte` and share via `setContext()`!', 'Use `localStorage`', 'Turn off Vite'], ans: 1, exp: 'Eliminates cross-user state pollution completely.' },
            { q: 'Why bind store methods as arrow fields (`toggle = (id) => ...`) in Svelte 5 classes?', opts: ['Smaller font', 'Ensures `onclick={ws.toggle}` detached callbacks never lose private `this` class access!', 'Faster loops', 'Adds ARIA'], ans: 1, exp: 'Stops runtime `Cannot read private member` bugs.' },
            { q: 'How does returning un-awaited `analyticsPromise` from `+page.server.ts` speed first byte cleanly?', opts: ['Drops promise', 'Outer page shell flushes at ~30ms while heavy analytics stream cleanly into `{#await data.analytics}`!', 'Skips CSS', 'Caches permanently'], ans: 1, exp: 'Non-blocking streaming TTFB boost cleanly.' },
            { q: 'Before shipping this Capstone to prod, single CI check confirming Runes types AND zero template accessibility errors?', opts: ['`npm start`', '`npx svelte-check`!', '`git diff`', '`npm ls`'], ans: 1, exp: 'Verifies TS + A11y + Runes syntax in one command.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'sv-proj-tasks',
      title: 'Project 1: Pure `$derived` Task Filter & Keyed `{#each}` Engine',
      difficulty: 'Beginner',
      languageLabel: 'JavaScript',
      overview: 'Build a Svelte 5 task tracker driving remaining counts purely from `$derived` expressions with stable `(id)` identity reconciliation.',
      objectives: ['Derive metrics lazily with zero `$effect` duplication', 'Reconcile toggles cleanly by unique ID'],
      requiredConcepts: ['$state & $derived', 'Keyed {#each}', '{:else} empty block'],
      steps: ['Maintain canonical task array', 'Toggle task `.done` immutably by ID', 'Derive active remaining count cleanly'],
      sourceCode: `function toggleAndCount(tasks, id) {\n  const next = tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));\n  return { remaining: next.filter((t) => !t.done).length, total: next.length };\n}\nconsole.log(JSON.stringify(toggleAndCount([{ id: '1', done: false }, { id: '2', done: false }], '1')));`,
      expectedResult: '{"remaining":1,"total":2}',
      explanation: 'Demonstrates clean `$derived` UI updates free of synchronization bugs.',
      extensions: ['Support `{:else}` clean zero-task empty banners', 'Use `$props.id()` for accessible checkbox labels']
    },
    {
      id: 'sv-proj-action-enhance',
      title: 'Project 2: SvelteKit Authenticated Form Action + Optimistic `use:enhance`',
      difficulty: 'Intermediate',
      languageLabel: 'JavaScript',
      overview: 'Combine server Action session authorization, validation `fail(400)` status responses, and progressive `use:enhance` optimistic rollbacks.',
      objectives: ['Guard Form Actions directly via session auth checks', 'Roll back optimistic changes cleanly on server validation errors'],
      requiredConcepts: ['+page.server.ts Actions', 'fail(400) state preservation', 'use:enhance rollback'],
      steps: ['Check `locals.user` authorization first', 'Validate trimmed length constraints', 'Commit optimistic payload or restore snapshot cleanly'],
      sourceCode: `function enhanceComment(user, text, curr) {\n  if (!user) return { status: 401, list: curr };\n  const clean = text.trim();\n  return clean.length >= 3 ? { status: 200, list: [...curr, clean] } : { status: 400, list: curr };\n}\nconsole.log(JSON.stringify(enhanceComment('ada', 'Clean Runes!', [])));`,
      expectedResult: '{"status":200,"list":["Clean Runes!"]}',
      explanation: 'Combines smooth optimistic responsiveness with authentic backend validation security.',
      extensions: ['Preserve form input with `await update({ reset: false })`', 'Add `export const snapshot` Back-navigation draft recovery']
    },
    {
      id: 'sv-proj-workspace',
      title: 'Project 3: Encapsulated `.svelte.ts` `SvelteSet` Workspace & Streaming Loader',
      difficulty: 'Advanced',
      languageLabel: 'JavaScript',
      overview: 'Architect a Svelte 5 SSR-isolated workspace class with arrow-bound `SvelteSet` toggles, `$inspect` diagnostics, and non-blocking streaming promises.',
      objectives: ['Prevent cross-request SSR store leaks via Context', 'Bind arrow methods cleanly for detached UI handlers'],
      requiredConcepts: ['Encapsulated #private $state', 'SvelteSet O(1) reactivity', 'Streamed load() promises'],
      steps: ['Encapsulate selection Set privately inside class', 'Expose arrow-bound toggle action safely', 'Keep user workspace state isolated per SSR context'],
      sourceCode: `class Ws {\n  #sel = new Set();\n  toggle = (id) => { this.#sel.has(id) ? this.#sel.delete(id) : this.#sel.add(id); };\n  read() { return Array.from(this.#sel); }\n}\nconst w = new Ws(); w.toggle('kit'); w.toggle('runes'); w.toggle('kit');\nconsole.log(JSON.stringify({ selected: w.read(), ssrSafe: true }));`,
      expectedResult: '{"selected":["runes"],"ssrSafe":true}',
      explanation: 'Demonstrates full modern Svelte 5 architecture across state encapsulation, O(1) sets, and SSR safety.',
      extensions: ['Wrap heavy charts in `<svelte:boundary>` with retry `{#snippet failed}`', 'Add `svelte-check` & `kit.csp` headers']
    }
  ]
};
