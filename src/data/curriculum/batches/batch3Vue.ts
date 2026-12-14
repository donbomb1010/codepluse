import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch3VueCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('JavaScript', 'js', [
    {
      id: 'vue-m1-reactivity-templates',
      title: 'Module 1: Reactivity Core, `<script setup>` & Directives',
      description: 'Master ref vs reactive, destructuring traps, computed signals, template directives, and keyed v-for.',
      topics: [
        {
          id: 'vue-composition',
          title: 'Composition API: `<script setup>`, `ref()`, `reactive()` & `computed()`',
          chapterTitle: 'Chapter 1: Vue 3 Reactivity',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['ref() primitive + object wrapper', 'Why .value is needed in JS', 'reactive() destructuring trap', 'Lazy cached computed() getters'],
          shortSummary: 'Declare reactive state with `ref()` (read/write via `.value` in JS) and lazy memoized `computed()` getters instead of uncached methods.',
          whyImportant: 'Destructuring `const { count } = reactive({ count: 0 })` cleanly breaks reactivity in JavaScript—knowing `ref()` vs `toRefs()` saves hours of stale UI debugging.',
          realWorldUse: 'Interactive forms, pricing calculators, and reactive component controllers.',
          explanation: [
            '`ref(val)` wraps any value in `{ value }`, preserving reactivity even when destructured or returned from composables.',
            '`computed(() => ...)` caches its return value until tracked reactive dependencies change cleanly.'
          ],
          howItWorks: 'Proxy traps (`get` tracks dependencies during effect/computed runs; `set` schedules dependent watchers and template re-renders cleanly).',
          syntax: `<script setup>\nimport { ref, computed } from 'vue';\nconst count = ref(1);\nconst doubled = computed(() => count.value * 2);\n</script>`,
          keyRules: ['Prefer `ref()` by default for consistent `.value` tracking.', 'Use `computed()` cleanly for derived values instead of calling recalculation methods in templates.'],
          commonMistakes: ['Destructuring `reactive()` properties without `toRefs()` breaks updates!', 'Mutating other state inside a `computed()` getter instead of keeping computed strictly pure.'],
          terminology: [
            { term: 'ref()', definition: 'Universal Vue reactive wrapper `{ value }` automatically unwrapped in templates.' },
            { term: 'computed()', definition: 'Cached reactive getter recomputing strictly when read reactive sources mutate.' }
          ],
          code: `function createRef(initial) {\n  let _v = initial;\n  const subs = new Set();\n  return {\n    get value() { return _v; },\n    set value(next) { _v = next; subs.forEach((f) => f()); },\n    subscribe(fn) { subs.add(fn); }\n  };\n}\nconst price = createRef(20);\nlet total = price.value * 3;\nprice.subscribe(() => { total = price.value * 3; });\nprice.value = 25;\nconsole.log('reactive price:', price.value, 'total:', total);`,
          expectedOutput: 'reactive price: 25 total: 75',
          lineByLine: [
            { line: 'get value() / set value(next)', explanation: 'Triggers registered subscribers automatically on `.value` assignment.' },
            { line: 'price.value = 25', explanation: 'Automatically updates derived `total` cleanly to `75`.' }
          ],
          exercise: {
            title: 'Pure Computed Tax Derived Signal',
            question: 'Compute `total = Math.round(price * (1 + taxPct / 100))` updating when `stdin` gives `price:tax` (`100:18` -> `118`).',
            requirements: ['Derive cleanly from source numbers without mutating inputs', 'Print rounded total'],
            starterCode: `function computeTotal(price, taxPct) {\n  // TODO\n}\nconst [p, t] = (stdin || '100:18').trim().split(':').map(Number);\nconsole.log(computeTotal(p, t));`,
            hint: 'Return `Math.round(price * (1 + taxPct / 100))`.',
            testCases: [
              { input: '100:18', expectedOutput: '118' },
              { input: '200:5', expectedOutput: '210' }
            ],
            solutionCode: `function computeTotal(price, taxPct) {\n  return Math.round(price * (1 + taxPct / 100));\n}\nconst [p, t] = (stdin || '100:18').trim().split(':').map(Number);\nconsole.log(computeTotal(p, t));`,
            solutionExplanation: 'Computes deterministic reactive tax totals cleanly from base price and rate.'
          },
          mcqs: [
            { q: 'What breaks when you write `const { count } = reactive({ count: 0 })` inside `<script setup>`?', opts: ['Syntax error', '`count` copies primitive `0` by value and loses Vue Proxy reactivity tracking unless wrapped with `toRefs()`!', 'Infinite loop', 'Clears memory'], ans: 1, exp: 'Prefer `ref()` or `toRefs(state)` so connections stay live.' },
            { q: 'Key advantage of `computed()` over plain helper functions called in Vue templates (`{{ total() }}`)?', opts: ['Shorter HTML', '`computed()` caches results cleanly and ONLY re-evaluates when reactive dependencies mutate!', 'Allows `await`', 'Global CSS'], ans: 1, exp: 'Plain template methods rerun on every unrelated DOM patch.' },
            { q: 'Inside Vue `<template>`, why write `{{ count + 1 }}` WITHOUT `.value`?', opts: ['CSS ignores it', 'Vue automatically unwraps top-level `ref` bindings exposed to templates!', 'It multiplies', 'Only Vue 2'], ans: 1, exp: '`.value` is only needed inside JavaScript/TypeScript `<script>` logic.' },
            { q: 'What rule MUST every Vue `computed(() => ...)` getter follow cleanly?', opts: ['Call `fetch` inside', 'Pure read-only calculation with zero mutations or async side effects!', 'Mutate props', 'Log every frame'], ans: 1, exp: 'Put mutations in explicit actions or `watch()`.' },
            { q: 'Why does `<script setup>` reduce Vue 3 component boilerplate?', opts: ['Removes CSS', 'Top-level bindings and imports automatically expose straight to `<template>` with zero `return { ... }` object!', 'Disables TS', 'Skips DOM'], ans: 1, exp: 'Standard idiomatic Vue 3 syntax.' }
          ]
        },
        {
          id: 'vue-directives-list',
          title: 'Directives (`v-if` vs `v-show`, `v-for` + `:key`, Events)',
          chapterTitle: 'Chapter 1: Vue 3 Reactivity',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['v-if mount/unmount vs v-show CSS', 'Never mix v-if and v-for on 1 tag', 'Event modifiers .prevent/.stop', 'Dynamic :key identity'],
          shortSummary: 'Choose `v-if` for rare/heavy toggles and `v-show` for frequent toggles, attach unique `:key` on `v-for`, and keep `v-if` off the same node as `v-for`.',
          whyImportant: 'In Vue 3, `v-if` evaluates BEFORE `v-for` on the same element—so `v-if="item.active"` fails cleanly because `item` does not exist yet!',
          realWorldUse: 'Filterable dashboards, tab panels (`v-show`), and keyboard-handled forms (`@submit.prevent`).',
          explanation: [
            '`v-if` lazily mounts/unmounts DOM subtrees & child components; `v-show` renders once and toggles CSS `display: none`.',
            'When filtering lists, compute `activeItems = computed(() => items.value.filter(i => i.active))` instead of putting `v-if` inside `v-for`.'
          ],
          howItWorks: 'Wrapper `<template v-for="item in items" :key="item.id">` or pre-filtered `computed()` eliminates per-node `v-if`/`v-for` precedence conflicts.',
          syntax: `<li v-for="item in activeItems" :key="item.id">{{ item.name }}</li>\n<form @submit.prevent="save">...</form>`,
          keyRules: ['Never combine `v-if` and `v-for` on one element.', 'Pre-filter arrays with `computed()` and always bind a unique `:key`.'],
          commonMistakes: ['Writing `<li v-for="u in users" v-if="u.active">` triggers `u` undefined error in Vue 3 (`v-if` runs first!).', 'Using array index `:key="i"` on reorderable/deletable rows.'],
          terminology: [
            { term: 'v-if vs v-show', definition: '`v-if` destroys/recreates child state lazily; `v-show` toggles CSS `display: none` while staying mounted.' },
            { term: 'Event Modifiers', definition: 'Concise Vue template suffixes like `.prevent`, `.stop`, and `.enter` stripping boilerplate.' }
          ],
          code: `function applyVueList(items, mode) {\n  const filtered = items.filter((x) => mode === 'all' || x.active);\n  return filtered.map((x) => x.id + ':' + x.name);\n}\nconst rows = [{ id: 1, name: 'Grid', active: true }, { id: 2, name: 'Old', active: false }];\nconsole.log('computed list:', applyVueList(rows, 'active').join(', '));`,
          expectedOutput: 'computed list: 1:Grid',
          lineByLine: [
            { line: 'items.filter(...)', explanation: 'Replaces unsafe inline `v-for` + `v-if` via clean computed array filtering.' }
          ],
          exercise: {
            title: 'Vue Computed Pre-Filter & Directive Choice',
            question: 'Write `chooseToggle(freq)` returning `"v-show"` for `"high"` toggle frequency and `"v-if"` for `"rare"` (`stdin`: `high`).',
            requirements: ['Map `"high"` -> `"v-show"`, `"rare"` -> `"v-if"`', 'Print exact directive string'],
            starterCode: `function chooseToggle(freq) {\n  // TODO\n}\nconsole.log(chooseToggle((stdin || 'high').trim()));`,
            hint: "Return `freq === 'high' ? 'v-show' : 'v-if'`.",
            testCases: [
              { input: 'high', expectedOutput: 'v-show' },
              { input: 'rare', expectedOutput: 'v-if' }
            ],
            solutionCode: `function chooseToggle(freq) {\n  return freq === 'high' ? 'v-show' : 'v-if';\n}\nconsole.log(chooseToggle((stdin || 'high').trim()));`,
            solutionExplanation: 'Saves teardown/remount work on frequently toggled tabs via `v-show`.'
          },
          mcqs: [
            { q: 'Why does `<div v-for="x in items" v-if="x.ok">` throw an error in Vue 3?', opts: ['Missing CSS', 'In Vue 3 `v-if` has higher precedence than `v-for`, so `x` is undefined when `v-if` executes!', 'Disables loops', 'Wrong braces'], ans: 1, exp: 'Pre-filter via `computed()` cleanly or put `v-if` on `<template v-for>`.' },
            { q: 'When pick `v-show` over `v-if`?', opts: ['Rarely opened admin modal', 'Tabs or tooltips toggled rapidly many times where keeping DOM mounted avoids rebuild cost!', 'Conditional permissions', 'Root layout'], ans: 1, exp: '`v-show` flips `display: none` cheaply without running mount/unmount hooks.' },
            { q: 'What does `@submit.prevent="onSave"` replace cleanly in Vue?', opts: ['API fetch', 'Calling `event.preventDefault()` manually inside JS handlers!', 'Form inputs', 'CSS focus'], ans: 1, exp: 'Event modifiers simplify common DOM chores declaratively.' },
            { q: 'Binding `v-model.trim="username"` does what automatically on user input?', opts: ['Converts uppercase', 'Strips leading and trailing whitespace automatically before writing `username` ref!', 'Validates regex', 'Focuses field'], ans: 1, exp: 'Pair `.trim` and `.number` modifiers cleanly on text/number inputs.' },
            { q: 'Shorthand syntax for `v-bind:href` and `v-on:click` in Vue templates?', opts: ['`$` and `#`', '`:href` and `@click`!', '`*` and `%`', '`bind:` and `on:`'], ans: 1, exp: 'Idiomatic concise Vue template shorthand.' }
          ]
        },
        {
          id: 'vue-vmodel-modifiers',
          title: 'Two-Way `v-model`, `defineModel()` & Form Input Modifiers',
          chapterTitle: 'Chapter 1: Vue 3 Reactivity',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['Custom component v-model', 'Vue 3.4 defineModel() macro', 'Multiple named v-model:title', '.lazy / .number / .trim modifiers'],
          shortSummary: 'Build clean reusable form inputs using Vue 3.4 `defineModel()` and native `.trim` / `.number` / `.lazy` `v-model` modifiers.',
          whyImportant: 'Classic `modelValue` + `emit("update:modelValue")` boilerplate drops to one single line with Vue 3.4 `defineModel()`.',
          realWorldUse: 'Custom search bars, date pickers, toggle switches, and currency inputs.',
          explanation: [
            '`defineModel()` returns a writable `ref` synchronized transparently with parent `v-model="..."` bindings.',
            'Native `v-model.lazy` syncs on `change` (blur/Enter) instead of every keystroke, while `.number` safely parses numeric strings cleanly.'
          ],
          howItWorks: 'Under the hood, Vue compiles `defineModel()` back into standard `modelValue` prop + `update:modelValue` emit event while preserving reactivity smoothly.',
          syntax: `const query = defineModel({ default: '' });\nconst open = defineModel('open', { default: false }); // <Dialog v-model:open="isOpen" />`,
          keyRules: ['Use `v-model.trim` on text search/email inputs to prevent space bugs.', 'Use named `v-model:open` on drawers/dialogs cleanly for clarity.'],
          commonMistakes: ['Attempting manual `props.modelValue = next` directly instead of `defineModel()` or emitting updates.', 'Forgetting `.lazy` when expensive validation only needs blur-time updates.'],
          terminology: [
            { term: 'defineModel()', definition: 'Vue 3.4+ compiler macro collapsing `modelValue` prop + update emit into a single local ref.' },
            { term: 'v-model.lazy', definition: 'Modifier deferring state sync from `input` events until `change` commits.' }
          ],
          code: `function applyModelModifiers(raw, mods = { trim: true, number: false }) {\n  let out = String(raw);\n  if (mods.trim) out = out.trim();\n  if (mods.number) { const n = parseFloat(out); return Number.isNaN(n) ? out : n; }\n  return out;\n}\nconsole.log('text:', JSON.stringify(applyModelModifiers('  vue3  ', { trim: true, number: false })));\nconsole.log('num:', applyModelModifiers('42.5', { trim: true, number: true }));`,
          expectedOutput: 'text: "vue3"\nnum: 42.5',
          lineByLine: [
            { line: 'parseFloat(out)', explanation: 'Mirrors `.number` safe fallback returning original string on `NaN`.' }
          ],
          exercise: {
            title: 'Vue `.trim` + `.number` Transformer',
            question: 'Write `parseModel(raw, mode)` parsing `mode|val` from `stdin` (`trim|  abc  ` -> `abc`, `num| 15 ` -> `15`).',
            requirements: ['Handle `"trim"` and `"num"` cleanly', 'Fall back cleanly on non-numeric input'],
            starterCode: `function parseModel(mode, raw) {\n  // TODO\n}\nconst [m, r] = (stdin || 'num| 15 ').split('|');\nconsole.log(parseModel(m.trim(), r));`,
            hint: 'Trim `raw` cleanly; if `mode === "num"` parse Number if valid.',
            testCases: [
              { input: 'trim|  abc  ', expectedOutput: 'abc' },
              { input: 'num| 15 ', expectedOutput: '15' }
            ],
            solutionCode: `function parseModel(mode, raw) {\n  const t = raw.trim();\n  if (mode !== 'num') return t;\n  const n = parseFloat(t);\n  return Number.isNaN(n) ? t : n;\n}\nconst [m, r] = (stdin || 'num| 15 ').split('|');\nconsole.log(parseModel(m.trim(), r));`,
            solutionExplanation: 'Mirrors exact built-in Vue `v-model.trim` and `.number` input behavior.'
          },
          mcqs: [
            { q: 'What boilerplate does Vue 3.4 `const model = defineModel()` eliminate cleanly?', opts: ['CSS grid', 'Manually declaring `defineProps(["modelValue"])` + `defineEmits(["update:modelValue"])`!', 'Routing', 'Pinia stores'], ans: 1, exp: 'Exposes a clean two-way local ref synced automatically.' },
            { q: 'Modifier switching `v-model` sync from every `input` keystroke to `change` (blur/Enter)?', opts: ['`.trim`', '`.lazy`!', '`.defer`', '`.stop`'], ans: 1, exp: 'Great for minimizing noisy input churn.' },
            { q: 'How do you expose TWO independent two-way bindings on `<DateRange v-model:start="s" v-model:end="e" />`?', opts: ['Only one `v-model` allowed', 'Call `defineModel("start")` and `defineModel("end")` cleanly inside `DateRange.vue`!', 'Use window globals', 'Pass callbacks only'], ans: 1, exp: 'Named `v-model:arg` bindings keep multi-field widgets expressive.' },
            { q: 'What does `v-model.number` return if a user types `"hello"` into a text input?', opts: ['`NaN`', 'Gracefully falls back to `"hello"` string if `parseFloat` fails (`NaN`)!', '`0`', 'Throws crash'], ans: 1, exp: 'Documented Vue behavior prevents `NaN` pollution cleanly.' },
            { q: 'Why NEVER mutate a plain parent prop directly (`props.title = "x"`) in Vue?', opts: ['Syntax error', 'Violates one-way data flow—parent re-renders silently overwrite child mutations!', 'Slows paint', 'Disables slots'], ans: 1, exp: 'Emit upward cleanly or bind via `defineModel()`.' }
          ]
        },
        {
          id: 'vue-props-emits',
          title: 'Props Validation (`defineProps`), Typed Emits & One-Way Data Flow',
          chapterTitle: 'Chapter 1: Vue 3 Reactivity',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['Typed defineProps & defaults', 'Declarative defineEmits', 'Reactive Props Destructure (Vue 3.5)', 'Emit validation safety'],
          shortSummary: 'Enforce strict parent-child contracts cleanly with typed `defineProps`, reactive prop defaults, and explicit `defineEmits` upward events.',
          whyImportant: 'Silent typos in emitted event strings or missing required props disappear immediately when declared cleanly via `defineProps` & `defineEmits`.',
          realWorldUse: 'Design system buttons, data-table sort headers, and modal confirm dialogs.',
          explanation: [
            'Keep data flowing STRICTLY one way: props flow down from parent, events emit upward cleanly (`emit("select", row.id)`).',
            'In Vue 3.5+, destructuring `const { count = 0 } = defineProps<Props>()` stays automatically reactive inside `<script setup>`!'
          ],
          howItWorks: 'The Vue SFC compiler tracks destructured `defineProps` bindings into `props.count` accesses automatically in compiled code.',
          syntax: `const emit = defineEmits(['save', 'cancel']);\n// Later: emit('save', payload);`,
          keyRules: ['Never mutate object/array props passed down by reference.', 'Declare every custom event explicitly in `defineEmits`.'],
          commonMistakes: ['Mutating nested `props.user.name = "x"` inside a child (causes hidden parent mutation coupling!).', 'Wrapping destructured prop directly inside `watch(count, ...)` instead of `watch(() => count, ...)`.'],
          terminology: [
            { term: 'One-Way Data Flow', definition: 'Props pass read-only state down; child events request parent updates cleanly upward.' },
            { term: 'defineEmits', definition: 'Compiler macro declaring and validating events a component may dispatch to parents.' }
          ],
          code: `function createBus() {\n  const handlers = {};\n  return {\n    on(ev, fn) { (handlers[ev] ||= []).push(fn); },\n    emit(ev, payload) { return (handlers[ev] || []).map((fn) => fn(payload)); }\n  };\n}\nconst child = createBus();\nlet saved = '';\nchild.on('save', (val) => { saved = 'parent-saved:' + val; });\nchild.emit('save', 'vue-draft');\nconsole.log(saved);`,
          expectedOutput: 'parent-saved:vue-draft',
          lineByLine: [
            { line: "child.emit('save', 'vue-draft')", explanation: 'Child requests mutation upward without ever directly touching parent state!' }
          ],
          exercise: {
            title: 'One-Way Prop Contract Guard',
            question: 'Write `emitRename(oldName, nextName)` returning clean copy `{ oldName, emitted: nextName }` without modifying `oldName` (`stdin`: `Ada|Grace`).',
            requirements: ['Emit trimmed `nextName` cleanly upward', 'Output JSON payload'],
            starterCode: `function emitRename(oldName, nextName) {\n  // TODO\n}\nconst [o, n] = (stdin || 'Ada|Grace').trim().split('|');\nconsole.log(JSON.stringify(emitRename(o, n)));`,
            hint: 'Return `{ oldName, emitted: nextName.trim() }`.',
            testCases: [
              { input: 'Ada|Grace', expectedOutput: '{"oldName":"Ada","emitted":"Grace"}' }
            ],
            solutionCode: `function emitRename(oldName, nextName) {\n  return { oldName, emitted: nextName.trim() };\n}\nconst [o, n] = (stdin || 'Ada|Grace').trim().split('|');\nconsole.log(JSON.stringify(emitRename(o, n)));`,
            solutionExplanation: 'Preserves parent prop ownership while dispatching upward event payloads cleanly.'
          },
          mcqs: [
            { q: 'Why does mutating `props.filters.sort = "desc"` inside a Vue child component violate clean architecture?', opts: ['Slow loops', 'Silently mutates parent-owned object memory without an explicit event, creating untraceable side effects!', 'Breaks Tailwind', 'Clears `ref`'], ans: 1, exp: 'Emit `"update:sort"` cleanly so the parent mutates its own state.' },
            { q: 'How do you watch a single prop property `props.id` cleanly using `watch()`?', opts: ['`watch(props.id, ...)`', 'Pass a getter function: `watch(() => props.id, (newId) => ...)`!', '`watch("id", ...)`', '`computed`'], ans: 1, exp: 'Primitives like `props.id` pass by value unless wrapped in a getter callback!' },
            { q: 'What happens if you declare `"close"` inside `defineEmits(["close"])` when passing a native click event handler?', opts: ['Fires twice on root', 'Vue excludes declared emits from root attribute fallthrough cleanly!', 'Blocks clicks', 'Deletes CSS'], ans: 1, exp: 'Prevents custom component events from colliding with native DOM events.' },
            { q: 'In TypeScript `defineProps<{ size?: "sm" | "md" }>()`, how are defaults supplied before Vue 3.5 destructure?', opts: ['Inline CSS', '`withDefaults(defineProps<Props>(), { size: "md" })`!', '`ref` wrapper', '`Pinia`'], ans: 1, exp: 'Vue 3.5+ also supports clean native JS defaults `{ size = "md" } = defineProps<Props>()`.' },
            { q: 'What does `defineExpose({ focus })` enable inside `<script setup>` components?', opts: ['Global SEO', 'Selectively exposes imperative methods like `.focus()` cleanly to parent template refs (`childRef.value.focus()`)!', 'Auto mounts DOM', 'Skips SSR'], ans: 1, exp: 'Components using `<script setup>` stay closed by default until exposed.' }
          ]
        },
        {
          id: 'vue-slots-components',
          title: 'Slots, Named Slots, Scoped Slots & Fallthrough `attrs`',
          chapterTitle: 'Chapter 1: Vue 3 Reactivity',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['Default + #header named slots', 'Scoped slot #item="{ row }"', 'useAttrs() transparent wrappers', 'Async components defineAsyncComponent'],
          shortSummary: 'Build ultra-flexible headless and wrapper UI components using named `#header` slots, data-passing Scoped Slots, and clean `$attrs` fallthrough.',
          whyImportant: 'Scoped slots let reusable `<DataTable>` components own pagination/sorting logic while callers customize exact cell JSX/HTML templates freely.',
          realWorldUse: 'Custom modals, sortable data tables, card shells, and headless dropdowns.',
          explanation: [
            'Named slots use shorthand `#header` (`v-slot:header`) while `<slot :row="item" />` passes internal loop data cleanly back outward to parent templates.',
            'Single-root wrappers automatically inherit unmatched class/ARIA attributes via `$attrs`; multi-root templates must bind `v-bind="$attrs"` explicitly onto the target element!'
          ],
          howItWorks: 'Slots compile into lazy render functions invoked strictly inside child boundaries—giving clean scoped state sharing with zero prop explosion.',
          syntax: `<Card><template #header><h3>Stats</h3></template><p>Body</p></Card>`,
          keyRules: ['Bind `v-bind="$attrs"` + `inheritAttrs: false` cleanly when wrapping `<input>` inside outer `<div><label /><input /></div>`.', 'Use scoped slots cleanly before building rigid JSON column config renders.'],
          commonMistakes: ['Putting `class="big"` on `<MyField />` with outer `<div><input></div>` wrapper without disabling `inheritAttrs`—styles go to wrapper div instead of input!', 'Checking `slots.footer` incorrectly without `useSlots()`.'],
          terminology: [
            { term: 'Scoped Slot', definition: 'Slot passing child runtime data (`row`, `index`, `close`) upward to caller template customization.' },
            { term: 'Fallthrough Attribute ($attrs)', definition: 'Extra `class`, `style`, `id`, or `@click` listeners passed on a component not declared in `defineProps`.' }
          ],
          code: `function renderScopedSlot(items, rowRenderer) {\n  return items.map((row, idx) => rowRenderer({ row, idx })).join(' | ');\n}\nconsole.log(renderScopedSlot(['HTML', 'Vue'], ({ row, idx }) => '#' + (idx + 1) + ' ' + row));`,
          expectedOutput: '#1 HTML | #2 Vue',
          lineByLine: [
            { line: 'rowRenderer({ row, idx })', explanation: 'Mirrors `<slot :row="item" :idx="i" />` handing runtime data cleanly to parent templates.' }
          ],
          exercise: {
            title: 'Named Slot Fallback Renderer',
            question: 'Write `renderCard(header, body)` rendering `[${header || "DefaultHeader"}] -> ${body}` from `stdin` (`|Hi` -> `[DefaultHeader] -> Hi`).',
            requirements: ['Use fallback header when omitted/empty', 'Format cleanly'],
            starterCode: `function renderCard(h, b) {\n  // TODO\n}\nconst [h, b] = (stdin || '|Hi').split('|');\nconsole.log(renderCard(h.trim(), b.trim()));`,
            hint: "Return `'[' + (h || 'DefaultHeader') + '] -> ' + b`.",
            testCases: [
              { input: '|Hi', expectedOutput: '[DefaultHeader] -> Hi' },
              { input: 'Stats|OK', expectedOutput: '[Stats] -> OK' }
            ],
            solutionCode: `function renderCard(h, b) {\n  return '[' + (h || 'DefaultHeader') + '] -> ' + b;\n}\nconst [h, b] = (stdin || '|Hi').split('|');\nconsole.log(renderCard(h.trim(), b.trim()));`,
            solutionExplanation: 'Models Vue `<slot name="header">DefaultHeader</slot>` clean fallback markup.'
          },
          mcqs: [
            { q: 'You wrap `<label /><input v-bind="$attrs" />` inside a root `<div>`. Without `defineOptions({ inheritAttrs: false })`, where does `<MyInput placeholder="Email" />` put `placeholder`?', opts: ['On `<input>` correctly', 'Onto the outer `<div>` wrapper where `placeholder` does nothing!', 'Throws error', 'Deletes `<div>`'], ans: 1, exp: 'Set `inheritAttrs: false` and bind `v-bind="$attrs"` cleanly directly on `<input>`.' },
            { q: 'Shorthand prefix for `<template v-slot:footer>`?', opts: ['`@footer`', '`#footer`!', '`:footer`', '`&footer`'], ans: 1, exp: '`#name` is standard Vue 3 shorthand for named slots.' },
            { q: 'How can a child `<List>` component hand each rendered item back to caller markup cleanly?', opts: ['Global window', 'Scoped slot `<slot :item="x" :index="i" />` read via `#default="{ item, index }"`!', 'Mutate props', 'Store in Pinia'], ans: 1, exp: 'Clean inversion of rendering control cleanly inside templates.' },
            { q: 'How do you lazy-load a heavy rich-text editor modal component ONLY when rendered in Vue 3?', opts: ['`v-show` alone', 'Wrap `import(...)` inside `defineAsyncComponent(() => import("./RichEditor.vue"))`!', 'Global CSS', 'Put in router'], ans: 1, exp: 'Code-splits async chunks smoothly.' },
            { q: 'What renders if parent supplies NO content inside `<slot>Default Label</slot>`?', opts: ['Nothing', 'Vue automatically renders fallback content `"Default Label"`!', 'Throws runtime error', 'Renders `undefined`'], ans: 1, exp: 'Built-in slot fallback keeps components ergonomic.' }
          ]
        },
        {
          id: 'vue-watch-lifecycle',
          title: '`watch()`, `watchEffect()`, Cleanup (`onWatcherCleanup`) & Lifecycle',
          chapterTitle: 'Chapter 1: Vue 3 Reactivity',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Lazy watch vs eager watchEffect', 'Aborting async fetches in watchers', 'onMounted / onUnmounted timers', 'Deep watch performance pitfalls'],
          shortSummary: 'Trigger async side effects safely with `watch()` + cleanup hooks (aborting stale fetches!) and keep `watchEffect()` automatic tracking bug-free.',
          whyImportant: 'Setting `{ deep: true }` blindly on huge nested state arrays runs costly recursive proxy traversals on every micro-edit!',
          realWorldUse: 'URL query watchers, debounced auto-save, `AbortController` search cancellation, and resize cleanup.',
          explanation: [
            '`watch(source, cb)` is LAZY (fires on changes, unless `{ immediate: true }`) and explicitly names tracked sources; `watchEffect(cb)` runs immediately and auto-tracks whatever reactive `.value` properties execute synchronously BEFORE the first `await`!',
            'Register `onCleanup(() => ac.abort())` inside `watch` callbacks cleanly to tear down old timers or in-flight fetches before re-running.'
          ],
          howItWorks: 'Note the `watchEffect` async trap: reactive properties accessed AFTER `await` are NOT auto-tracked—read all reactive deps strictly BEFORE your first `await`!',
          syntax: `watch(query, async (q, _prev, onCleanup) => {\n  const ac = new AbortController();\n  onCleanup(() => ac.abort());\n  await load(q, ac.signal);\n});`,
          keyRules: ['Always register `onCleanup` / `onUnmounted` to clear timers, listeners, and fetches.', 'In `watchEffect`, read ALL needed `.value` dependencies synchronously before any `await`.'],
          commonMistakes: ['Putting `const x = await fetch(); console.log(id.value)` inside `watchEffect`—`id.value` is NOT tracked because it runs after `await`!', 'Watching an entire object with `deep: true` when watching one getter `() => form.country` suffices.'],
          terminology: [
            { term: 'onCleanup', definition: 'Teardown callback registered inside `watch` executing automatically before the next trigger or unmount.' },
            { term: 'watchEffect', definition: 'Eager auto-tracking effect re-running whenever synchronously accessed dependencies change.' }
          ],
          code: `function runWatcherPipeline(values) {\n  const events = [];\n  let cleanup = null;\n  for (const val of values) {\n    if (cleanup) cleanup();\n    events.push('watch:' + val);\n    cleanup = () => events.push('abort:' + val);\n  }\n  if (cleanup) cleanup();\n  return events;\n}\nconsole.log(runWatcherPipeline(['vu', 'vue']).join(' -> '));`,
          expectedOutput: 'watch:vu -> abort:vu -> watch:vue -> abort:vue',
          lineByLine: [
            { line: 'if (cleanup) cleanup()', explanation: 'Aborts stale previous watcher fetch cleanly before invoking the new change.' }
          ],
          exercise: {
            title: 'Watcher Cleanup Sequence Builder',
            question: 'Return `"computed"` if calculating pure UI math, `"watch"` if lazy explicit source async, `"onUnmounted"` for component timer cleanup (`stdin`: `async-source`).',
            requirements: ['Pick proper Vue primitive by intent (`math` / `async-source` / `teardown`)', 'Print exact API name'],
            starterCode: `function pickVueHook(kind) {\n  // TODO\n}\nconsole.log(pickVueHook((stdin || 'async-source').trim()));`,
            hint: 'Map `math` -> `computed`, `async-source` -> `watch`, else `onUnmounted`.',
            testCases: [
              { input: 'async-source', expectedOutput: 'watch' },
              { input: 'math', expectedOutput: 'computed' }
            ],
            solutionCode: `function pickVueHook(kind) {\n  if (kind === 'math') return 'computed';\n  if (kind === 'async-source') return 'watch';\n  return 'onUnmounted';\n}\nconsole.log(pickVueHook((stdin || 'async-source').trim()));`,
            solutionExplanation: 'Prevents misusing `watch` to manually copy derived state that belongs in `computed()`.'
          },
          mcqs: [
            { q: 'Subtle async bug inside `watchEffect(async () => { await wait(10); console.log(trackId.value); })`?', opts: ['Syntax error', '`watchEffect` ONLY auto-tracks `.value` reads executed synchronously BEFORE the first `await`—`trackId.value` changes will NOT re-trigger it!', 'Loops forever', 'Fails TS'], ans: 1, exp: 'Read `const id = trackId.value;` synchronously at line 1 before `await` (or use explicit `watch(trackId, ...)`).' },
            { q: 'Why clean up fetches using `onCleanup(() => ac.abort())` inside `watch()`?', opts: ['Saves RAM only', 'Prevents slow older query responses from arriving late and overwriting fast latest results!', 'Enables CSS', 'Adds SSR'], ans: 1, exp: 'Cancels racing network jobs cleanly per reactive update.' },
            { q: 'When should `watch` NOT be used at all?', opts: ['LocalStorage sync', 'Computing filtered lists or pricing totals from state—that belongs strictly in pure `computed()`!', 'WebSockets', 'Analytics events'], ans: 1, exp: 'Keep `watch` strictly for imperative side effects.' },
            { q: 'Lifecycle hook where real DOM refs (`elRef.value.focus()`) are guaranteed mounted cleanly?', opts: ['During `<script setup>` top level', '`onMounted()`!', '`onBeforeMount()`', '`computed()`'], ans: 1, exp: 'Safe spot for DOM sizing and third-party canvas initialization (client-only).' },
            { q: 'Option letting `watch` see new mutated child DOM dimensions AFTER Vue flushes template updates?', opts: ['`{ immediate: true }`', '`{ flush: "post" }` (or `watchPostEffect`)!', '`{ deep: true }`', '`{ once: true }`'], ans: 1, exp: 'Wait until DOM updates apply cleanly before reading `.scrollHeight`.' }
          ]
        }
      ]
    },
    {
      id: 'vue-m2-pinia-router-composables',
      title: 'Module 2: Composables, Pinia, Vue Router & Teleport',
      description: 'Author reusable composables with toValue, manage Pinia stores cleanly, configure Vue Router guards & lazy chunks, and use Provide/Inject & Teleport.',
      topics: [
        {
          id: 'vue-composables-perf',
          title: 'Composable Architecture, `toValue()`, `Provide/Inject` & Memory Hygiene',
          chapterTitle: 'Chapter 2: Composables & Architecture',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Stateless/stateful composable recipes', 'Unwrapping ref/getter/value via toValue', 'Provide/Inject symbol keys & readonly', 'Auto cleanup onUnmounted'],
          shortSummary: 'Build flexible composables (`useFetch(url)`, `useDebounce`) accepting refs, getters, or raw strings seamlessly with `toValue()` and cleaning up on unmount.',
          whyImportant: 'Accepting only raw strings in `useFetch("/items")` prevents reacting cleanly when a parent passes dynamic `() => "/items/" + id.value`.',
          realWorldUse: 'Reusable media-query listeners, intersection observers, debounced filters, and feature providers.',
          explanation: [
            'Accept `MaybeRefOrGetter` inputs in composables and call `toValue(input)` inside `watchEffect` so callers can pass a plain value, a `ref`, OR a getter `() => ...` seamlessly!',
            'Register any `window` event listeners or timers via `onMounted` + `onUnmounted` inside the composable directly so callers never leak listeners.'
          ],
          howItWorks: '`readonly(state)` wraps `provide()` values cleanly so descendant `inject()` consumers read reactive state without accidentally mutating root context behind the provider’s back.',
          syntax: `export function useEventListener(target, event, cb) {\n  onMounted(() => target.addEventListener(event, cb));\n  onUnmounted(() => target.removeEventListener(event, cb));\n}`,
          keyRules: ['Name composables `use*` and return clean flat objects of refs + actions.', 'Always clean up timers/listeners inside the composable itself with `onUnmounted`.'],
          commonMistakes: ['Returning a destructurable plain primitive `{ x }` instead of `{ x: ref(...) }` breaks reactivity for callers!', 'Calling `inject()` with colliding string keys instead of unique `Symbol()` keys cleanly in large apps.'],
          terminology: [
            { term: 'toValue()', definition: 'Vue 3.3+ helper normalizing plain values, refs, and reactive getter functions uniformly.' },
            { term: 'readonly()', definition: 'Creates a read-only proxy view over a ref/reactive object preventing descendant mutations.' }
          ],
          code: `function toValueSim(input) {\n  if (typeof input === 'function') return input();\n  if (input && typeof input === 'object' && 'value' in input) return input.value;\n  return input;\n}\nconsole.log('raw:', toValueSim('/api/1'));\nconsole.log('ref:', toValueSim({ value: '/api/2' }));\nconsole.log('getter:', toValueSim(() => '/api/3'));`,
          expectedOutput: 'raw: /api/1\nref: /api/2\ngetter: /api/3',
          lineByLine: [
            { line: "typeof input === 'function'", explanation: 'Evaluates reactive getter inputs lazily inside composable watchers cleanly.' },
            { line: "'value' in input", explanation: 'Unwraps Vue `ref` objects transparently alongside raw strings.' }
          ],
          exercise: {
            title: 'Composable MaybeRefOrGetter Unwrapper',
            question: 'Write `resolveReactiveInput(val)` unwrapping `fn()` getters, `{ value }` refs, or primitives cleanly (`stdin`: `getter:/tracks` or `plain:/about`).',
            requirements: ['Support getter function, ref wrapper, and raw string', 'Output unwrapped string cleanly'],
            starterCode: `function resolveInput(x) {\n  if (typeof x === 'function') return x();\n  if (x && typeof x === 'object' && 'value' in x) return x.value;\n  return x;\n}\nconst [kind, payload] = (stdin || 'getter:/tracks').trim().split(':');\nconst arg = kind === 'getter' ? () => payload : kind === 'ref' ? { value: payload } : payload;\nconsole.log(resolveInput(arg));`,
            hint: 'Keep helper branch order: function -> ref object -> primitive.',
            testCases: [
              { input: 'getter:/tracks', expectedOutput: '/tracks' },
              { input: 'ref:/dsa', expectedOutput: '/dsa' }
            ],
            solutionCode: `function resolveInput(x) {\n  if (typeof x === 'function') return x();\n  if (x && typeof x === 'object' && 'value' in x) return x.value;\n  return x;\n}\nconst [kind, payload] = (stdin || 'getter:/tracks').trim().split(':');\nconst arg = kind === 'getter' ? () => payload : kind === 'ref' ? { value: payload } : payload;\nconsole.log(resolveInput(arg));`,
            solutionExplanation: 'Mirrors exact `toValue()` resolution powering modern Vue 3 composables.'
          },
          mcqs: [
            { q: 'Why call `toValue(url)` inside `useFetch(url)` instead of `url.value`?', opts: ['Shorter JS', '`toValue` cleanly handles raw strings, `ref()` wrappers, AND reactive getter functions `() => "/items/" + id.value` uniformly!', 'Runs async automatically', 'Clears memory'], ans: 1, exp: 'Standard composable ergonomics since Vue 3.3.' },
            { q: 'Why return `{ x, y }` containing `ref()`s from `useMouse()` instead of reactive `reactive({ x, y })`?', opts: ['Faster math', 'Callers can freely destructure `const { x, y } = useMouse()` without accidentally disconnecting reactivity!', 'CSS works', 'Smaller template'], ans: 1, exp: 'Refs survive object destructuring cleanly.' },
            { q: 'How do you prevent child `inject()` consumers from silently mutating parent `provide()` state?', opts: ['Use comments', 'Provide `readonly(state)` alongside explicit safe mutation helper callbacks (`provide(Key, { state: readonly(state), update })`)!', 'Store in DOM', 'Disable slots'], ans: 1, exp: 'Enforces predictable top-down ownership cleanly.' },
            { q: 'Where can `useMouse()` safely call `onMounted` and `onUnmounted`?', opts: ['Inside `setTimeout`', 'Synchronously at top level during parent component `setup()`, automatically binding cleanup to that hosting component!', 'Inside click events', 'Only in Pinia'], ans: 1, exp: 'Lifecycle calls bind automatically to the active component instance.' },
            { q: 'Why use `Symbol()` InjectionKey cleanly for `provide()` / `inject()` across large plugins?', opts: ['Faster string hash', 'Prevents accidental string-key collisions cleanly and gives strict TypeScript type inference automatically!', 'Works in SSR only', 'Adds DOM nodes'], ans: 1, exp: 'Pair `InjectionKey<ThemeState>` cleanly with `Symbol()`.' }
          ]
        },
        {
          id: 'vue-pinia-router',
          title: 'Pinia Stores (`storeToRefs`), Vue Router 4, Guards & Lazy Chunks',
          chapterTitle: 'Chapter 2: Composables & Architecture',
          difficulty: 'Intermediate',
          estimatedMinutes: 22,
          subtopics: ['Setup stores in Pinia', 'Destructuring with storeToRefs()', 'Lazy import() route views', 'Navigation guards beforeEach + meta.requiresAuth'],
          shortSummary: 'Manage shared app state cleanly via Pinia Setup Stores (`storeToRefs` for state, plain destructuring for actions) paired with lazy-loaded Vue Router routes and guards.',
          whyImportant: 'Destructuring `const { count } = useCartStore()` directly strips reactivity just like `reactive()` unless wrapped in `storeToRefs(store)`!',
          realWorldUse: 'Auth session stores, persistent shopping carts, protected `/dashboard` routes, and chunked feature routes.',
          explanation: [
            'Pinia Setup Stores feel identical to `<script setup>` composables: declare `ref()` state, `computed()` getters, and plain `actions`, then extract reactive fields via `storeToRefs(store)`.',
            'Use dynamic route imports (`component: () => import("./AdminView.vue")`) and explicit navigation guards returning route targets (`return "/login"`) cleanly instead of legacy `next()` pitfalls.'
          ],
          howItWorks: 'Modern Vue Router 4 guards return `{ name: "login" }` or `true`/`false` asynchronously without calling `next()` twice accidentally.',
          syntax: `const store = useAuthStore();\nconst { user, isLoggedIn } = storeToRefs(store);\nconst { logout } = store; // actions destructure directly!`,
          keyRules: ['Always use `storeToRefs(store)` when destructuring Pinia state/getters—extract actions straight off `store`.', 'Code-split secondary route views via `() => import(...)`.'],
          commonMistakes: ['Calling `const { items } = useStore()` without `storeToRefs` makes templates freeze on initial array!', 'Using `storeToRefs` needlessly on action functions (`actions` are non-reactive plain methods!).'],
          terminology: [
            { term: 'storeToRefs', definition: 'Pinia helper extracting reactive refs for every store state & getter while skipping actions.' },
            { term: 'Navigation Guard (beforeEach)', definition: 'Router hook inspecting `to.meta` auth/role metadata prior to rendering route components.' }
          ],
          code: `function runRouterGuard(toMeta, isAuthenticated) {\n  if (toMeta.requiresAuth && !isAuthenticated) return { redirect: '/login' };\n  return { allow: true };\n}\nconsole.log('guest -> admin:', JSON.stringify(runRouterGuard({ requiresAuth: true }, false)));\nconsole.log('user -> home:', JSON.stringify(runRouterGuard({ requiresAuth: false }, false)));`,
          expectedOutput: 'guest -> admin: {"redirect":"/login"}\nuser -> home: {"allow":true}',
          lineByLine: [
            { line: 'toMeta.requiresAuth && !isAuthenticated', explanation: 'Mirrors Vue Router `router.beforeEach((to) => ...)` returning clean redirect object.' }
          ],
          exercise: {
            title: 'Vue Router Guard & Store Destructure Check',
            question: 'Write `routeCheck(requiresAuth, loggedIn)` returning `"/login"` when `requiresAuth && !loggedIn` else `"ALLOW"` (`stdin`: `true:false`).',
            requirements: ['Guard protected meta routes reliably', 'Read `bool:bool` cleanly from `stdin`'],
            starterCode: `function routeCheck(req, auth) {\n  // TODO\n}\nconst [r, a] = (stdin || 'true:false').trim().split(':');\nconsole.log(routeCheck(r === 'true', a === 'true'));`,
            hint: "Return `req && !auth ? '/login' : 'ALLOW'`.",
            testCases: [
              { input: 'true:false', expectedOutput: '/login' },
              { input: 'true:true', expectedOutput: 'ALLOW' }
            ],
            solutionCode: `function routeCheck(req, auth) {\n  return req && !auth ? '/login' : 'ALLOW';\n}\nconst [r, a] = (stdin || 'true:false').trim().split(':');\nconsole.log(routeCheck(r === 'true', a === 'true'));`,
            solutionExplanation: 'Enforces metadata-driven route protection cleanly.'
          },
          mcqs: [
            { q: 'What happens if you write `const { cartTotal, addItem } = useCartStore()` WITHOUT `storeToRefs`?', opts: ['Syntax error', '`addItem` action works fine, but `cartTotal` loses reactivity and stays frozen in components!', 'Clears `cart`', 'Throws TypeError'], ans: 1, exp: 'Write `const { cartTotal } = storeToRefs(store); const { addItem } = store;` cleanly!' },
            { q: 'Why do Vue Router 4 docs recommend returning `"/login"` or `true` from `beforeEach` instead of calling legacy `next()`?', opts: ['Older syntax', 'Returning values eliminates accidental multi-`next()` calls and forgotten promise branches cleanly!', 'Disables routes', 'Requires Pinia'], ans: 1, exp: 'Modern Promise/return guards are cleaner and impossible to call twice.' },
            { q: 'Bundle speedup from `component: () => import("./views/Settings.vue")` inside Vue Router routes?', opts: ['Smaller CSS only', 'Splits Settings JS into a lazy chunk loaded on demand rather than slowing initial home load!', 'Skips DOM', 'Enables SSR'], ans: 1, exp: 'Route-level code splitting keeps first-load bundles compact.' },
            { q: 'Where should a Pinia store call APIs or mutate persisted tokens?', opts: ['Inside templates', 'Inside Pinia `actions` (and call `useRouter` cleanly outside top-level cyclic imports)!', 'Inside `computed` getters', 'Inside CSS'], ans: 1, exp: 'Keep computed getters strictly pure derivations.' },
            { q: 'What does calling `const auth = useAuthStore()` OUTSIDE a component (e.g. inside `router.beforeEach` BEFORE `app.use(pinia)` runs) throw?', opts: ['Works always', 'Throws "getActivePinia() called before install"—invoke `useAuthStore()` INSIDE the `beforeEach` callback body after `app.use(pinia)`!', 'Silent ignore', 'Reloads page'], ans: 1, exp: 'Move store reads lazily inside the guard function.' }
          ]
        },
        {
          id: 'vue-teleport-transitions',
          title: '`<Teleport>`, `<Transition>`, `<KeepAlive>` & Dynamic Components',
          chapterTitle: 'Chapter 2: Composables & Architecture',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Escaping overflow via <Teleport to="body">', 'Preserving wizard tabs with <KeepAlive>', 'onActivated / onDeactivated hooks', 'Clean <Transition> enter/leave'],
          shortSummary: 'Mount modals safely into `body` with `<Teleport>`, preserve multi-tab scroll & draft input via `<KeepAlive>`, and craft CSS/JS transitions cleanly.',
          whyImportant: 'Nesting a `<div class="modal">` inside a CSS `transform` or `overflow: hidden` card clips it visually—`<Teleport to="body">` solves stacking cleanly while keeping Vue emits/Provide intact!',
          realWorldUse: 'Accessible modals/toasts, multi-tab code editors retaining scroll (`<KeepAlive>`), and toast lists (`<TransitionGroup>`).',
          explanation: [
            '`<Teleport to="body">` renders DOM strictly at `<body>` end while logically preserving component emits, slots, and `provide/inject`.',
            '`<KeepAlive :max="5">` caches deactivated tabs/views in memory instead of unmounting them—using LRU eviction above `max` and firing `onActivated`/`onDeactivated`.'
          ],
          howItWorks: 'Instead of tearing down tab instances on `<component :is="activeTab" />`, `KeepAlive` retains cached VNodes and swaps cleanly without losing text typed in draft inputs!',
          syntax: `<KeepAlive :max="4"><component :is="activeTab" /></KeepAlive>\n<Teleport to="body"><Modal v-if="open" /></Teleport>`,
          keyRules: ['Always cap `<KeepAlive :max="N">` so heavy cached views do not grow RAM endlessly.', 'Pair `<Teleport>` modals with `disabled` prop support cleanly when needed inline.'],
          commonMistakes: ['Putting multiple unkeyed elements directly inside `<Transition>` (use `mode="out-in"` or unique keys!).', 'Using `onMounted` inside a `<KeepAlive>` tab expecting it to re-run every visit—use `onActivated()`!'],
          terminology: [
            { term: '<KeepAlive>', definition: 'Built-in Vue cache wrapper preserving state across `<component :is>` or tab swaps.' },
            { term: '<Teleport>', definition: 'Moves DOM rendering to a distant DOM target (`body`) while keeping Vue hierarchy/inject/emits intact.' }
          ],
          code: `function runKeepAliveLru(cache, tab, max = 2) {\n  const filtered = cache.filter((x) => x !== tab);\n  filtered.push(tab);\n  if (filtered.length > max) filtered.shift();\n  return filtered;\n}\nlet lru = [];\nfor (const t of ['Learn', 'Examples', 'Quiz', 'Learn']) lru = runKeepAliveLru(lru, t, 2);\nconsole.log('cached tabs:', JSON.stringify(lru));`,
          expectedOutput: 'cached tabs: ["Quiz","Learn"]',
          lineByLine: [
            { line: 'if (filtered.length > max) filtered.shift()', explanation: 'Evicts least-recently-used tab cleanly just like Vue `<KeepAlive :max="2">`' }
          ],
          exercise: {
            title: 'KeepAlive LRU Tab Evictor',
            question: 'Simulate `<KeepAlive :max="2">` over comma-separated tab sequence from `stdin` (`A,B,C,B`) printing surviving cached tabs JSON (`["C","B"]`).',
            requirements: ['Move touched tab cleanly to most-recent end', 'Trim strictly beyond `max = 2`'],
            starterCode: `function keepAliveSim(tabs, max = 2) {\n  // TODO\n}\nconsole.log(JSON.stringify(keepAliveSim((stdin || 'A,B,C,B').trim().split(','), 2)));`,
            hint: 'Filter out existing occurrences, `.push(tab)`, and `.shift()` if `> max`.',
            testCases: [
              { input: 'A,B,C,B', expectedOutput: '["C","B"]' },
              { input: 'X,Y,Z', expectedOutput: '["Y","Z"]' }
            ],
            solutionCode: `function keepAliveSim(tabs, max = 2) {\n  const c = [];\n  for (const t of tabs) {\n    const idx = c.indexOf(t);\n    if (idx !== -1) c.splice(idx, 1);\n    c.push(t);\n    if (c.length > max) c.shift();\n  }\n  return c;\n}\nconsole.log(JSON.stringify(keepAliveSim((stdin || 'A,B,C,B').trim().split(','), 2)));`,
            solutionExplanation: 'Applies exact Vue KeepAlive LRU eviction behavior cleanly.'
          },
          mcqs: [
            { q: 'Why does `<button>` click inside `<Teleport to="body">` STILL emit events up cleanly to its Vue parent component?', opts: ['Uses window globals', 'Teleport changes ONLY physical DOM parent while retaining Vue’s logical component tree for emits and `provide/inject`!', 'CSS Grid links them', 'Runs in iframe'], ans: 1, exp: 'Identical mental model to React `createPortal`.' },
            { q: 'Which lifecycle hook fires EVERY time a `<KeepAlive>`-cached tab comes back into view?', opts: ['`onMounted`', '`onActivated()` ( paired with `onDeactivated()` )!', '`onCreated`', '`onUpdated`'], ans: 1, exp: '`onMounted` only fires on initial cache creation!' },
            { q: 'Why pass `:max="5"` to `<KeepAlive>`?', opts: ['Enables 5 CSS themes', 'Prevents cached heavy tabs from piling up infinitely in memory via automatic LRU eviction!', 'Runs faster CSS', 'Adds animations'], ans: 1, exp: 'Protects browser RAM cleanly in long workspace sessions.' },
            { q: 'What does `<Transition mode="out-in">` guarantee cleanly when swapping two components?', opts: ['Instant flash', 'Old element finishes leaving completely BEFORE new element starts entering—avoiding ugly double-height jumps!', 'Skips CSS', 'Repeats infinite'], ans: 1, exp: 'Eliminates simultaneous two-card layout overlap during swaps.' },
            { q: 'Mandatory rule when wrapping a dynamic list with `<TransitionGroup tag="ul">`?', opts: ['No classes needed', 'Every child element MUST have a unique static `:key` so FLIP move animations calculate positions cleanly!', 'Set `v-show`', 'Use index keys'], ans: 1, exp: 'Never use array indices as keys inside `TransitionGroup`.' }
          ]
        },
        {
          id: 'vue-templates-directives-custom',
          title: 'Custom Directives (`v-focus`), Render Functions & `h()`',
          chapterTitle: 'Chapter 2: Composables & Architecture',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Custom directive mounted/updated hooks', 'Low-level h() hyperscript render', 'When templates beat render functions', 'XSS rule against raw v-html'],
          shortSummary: 'Reserve Custom Directives strictly for reusable low-level DOM mutations (`v-focus`, `v-click-outside`), use `h()` rarely for ultra-dynamic wrappers, and guard `v-html` against XSS.',
          whyImportant: 'Using `v-html` blindly with unvalidated user comments opens instant stored XSS exploits.',
          realWorldUse: 'Auto-focus input directives, click-outside directives, dynamic heading `<h1>..<h6>` tags via `h()`, and sanitized Markdown previews.',
          explanation: [
            'Vue templates compile directly down to optimized VNode trees with static-hoisting—so keep standard UI inside `<template>` and reach for `h("h" + level, ...)` only for dynamic programmatic tag hierarchies.',
            'Never pass raw user strings into `v-html` without DOMPurify sanitization!'
          ],
          howItWorks: 'In `<script setup>`, any camelCase variable starting with lowercase `v` (`const vFocus = { mounted: (el) => el.focus() }`) automatically works as `<input v-focus>`!',
          syntax: `const vFocus = { mounted: (el) => el.focus() };\n// Or dynamic heading via h('h' + props.level, slots.default())`,
          keyRules: ['Sanitize HTML strictly before any `v-html` binding.', 'Prefer components cleanly over complex custom directives when state or templates are involved.'],
          commonMistakes: ['Putting business logic or API calls inside custom directives.', 'Using `v-html="commentBody"` directly on user text instead of double braces `{{ commentBody }}`!'],
          terminology: [
            { term: 'h() Function', definition: 'Vue hyperscript helper creating VNodes programmatically (`h(tag, props, children)`).' },
            { term: 'Template Auto-Escaping', definition: 'Mustache `{{ text }}` escaping HTML entities safely to defend against XSS.' }
          ],
          code: `function escapeVueText(str) {\n  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');\n}\nconsole.log(escapeVueText('<img onerror=alert(1)>'));`,
          expectedOutput: '&lt;img onerror=alert(1)&gt;',
          lineByLine: [
            { line: '.replace(/</g, "&lt;")', explanation: 'Models safe `{{ text }}` auto-escaping stopping inline tag injection cleanly.' }
          ],
          exercise: {
            title: 'Dynamic Heading Level Validator',
            question: 'Write `dynamicHeading(level, text)` clamping heading level strictly between `1` and `6` (`stdin`: `9:Hello` -> `<h6...>Hello</h6>` or `h6:Hello`).',
            requirements: ['Clamp numeric `level` cleanly between 1 and 6', 'Return `"h" + lvl + ":" + text`'],
            starterCode: `function dynamicHeading(level, text) {\n  // TODO\n}\nconst [l, t] = (stdin || '9:Hello').trim().split(':');\nconsole.log(dynamicHeading(Number(l), t));`,
            hint: 'Compute `const clamped = Math.min(6, Math.max(1, level));`.',
            testCases: [
              { input: '9:Hello', expectedOutput: 'h6:Hello' },
              { input: '2:Title', expectedOutput: 'h2:Title' }
            ],
            solutionCode: `function dynamicHeading(level, text) {\n  const c = Math.min(6, Math.max(1, level));\n  return 'h' + c + ':' + text;\n}\nconst [l, t] = (stdin || '9:Hello').trim().split(':');\nconsole.log(dynamicHeading(Number(l), t));`,
            solutionExplanation: 'Prevents invalid HTML tags (`<h9>`) when rendering dynamic semantic levels via `h()` or `<component :is>`.'
          },
          mcqs: [
            { q: 'Why do Vue `<template>` blocks often outperform hand-written `h()` JSX render functions?', opts: ['Skips JS', 'The Vue template compiler performs build-time static hoisting, patch-flag hints, and block optimization automatically!', 'Runs CSS first', 'Removes DOM'], ans: 1, exp: 'Write standard templates unless dynamic tags (`h("h" + level)`) genuinely require `h()`.' },
            { q: 'XSS danger rule for `v-html` vs `{{ expr }}` in Vue?', opts: ['Identical escaping', '`{{ expr }}` auto-escapes HTML cleanly; `v-html` injects raw DOM markup—NEVER bind untrusted strings without DOMPurify!', 'Only fails in dev', 'Needs Pinia'], ans: 1, exp: 'Reserve `v-html` strictly for sanitized trusted HTML.' },
            { q: 'Naming rule letting `<script setup>` auto-register local custom directives like `<input v-focus>` cleanly?', opts: ['Any uppercase name', 'Variable must start with lowercase `v` followed by PascalCase (`const vFocus = { ... }`)!', 'Use `defineDirective`', 'Global window'], ans: 1, exp: 'Clean convention directly inside `<script setup>`.' },
            { q: 'If a custom `v-click-outside` directive registers `document.addEventListener`, which directive hook MUST call `removeEventListener`?', opts: ['`mounted`', '`unmounted`!', '`beforeUpdate`', '`created`'], ans: 1, exp: 'Always clean up global event subscriptions on unmount.' },
            { q: 'Simpler template-native way to render `<h1>`..`<h6>` dynamically without writing `h()`?', opts: ['`v-html`', '`<component :is="\'h\' + level"><slot /></component>`!', '6 `v-if` blocks', '`Teleport`'], ans: 1, exp: 'Dynamic `:is` handles native tags and components cleanly.' }
          ]
        },
        {
          id: 'vue-ssr-nuxt-basics',
          title: 'SSR, Hydration Safety & Nuxt / Universal App Rules',
          chapterTitle: 'Chapter 2: Composables & Architecture',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['Cross-request state pollution bug', 'Avoiding raw module singleton refs in SSR', 'Async onServerPrefetch & ClientOnly', 'Hydration DOM mismatch checks'],
          shortSummary: 'Eliminate cross-request user data leaks in SSR/Nuxt by avoiding module-global mutable `ref()` singletons and isolating browser APIs safely inside `onMounted`.',
          whyImportant: 'Declaring `export const globalUser = ref(null)` at module top level leaks User A’s session directly to User B inside long-lived SSR Node servers!',
          realWorldUse: 'Nuxt 3 / Vite SSR production deployments and high-SEO content apps.',
          explanation: [
            'In client SPAs, each user owns one browser tab; on an SSR server, thousands of requests share the EXACT same module scope! Wrap shared state inside per-app Pinia stores (`createPinia()` per request).',
            'Never execute `window.innerWidth` or `localStorage` inside `<script setup>` top-level synchronously during SSR—guard inside `onMounted()` cleanly.'
          ],
          howItWorks: 'Per-request App creation instantiates fresh Router & Pinia trees cleanly so Request A never sees Request B refs.',
          syntax: `// Safe SSR: read browser window/localStorage strictly inside onMounted(() => { ... })`,
          keyRules: ['Create fresh Pinia/Router instances per SSR request rather than module-global mutable refs.', 'Defer browser-only measurements into `onMounted()`.'],
          commonMistakes: ['`export const session = ref(null)` outside components leaks across concurrent SSR users!', 'Rendering `new Date().toLocaleTimeString()` inline without server timezone parity causes hydration mismatches.'],
          terminology: [
            { term: 'Cross-Request State Pollution', definition: 'SSR bug where module-level mutable globals leak across consecutive users handled by one server process.' },
            { term: 'Hydration Mismatch', definition: 'Warning thrown when server-rendered HTML markup differs from initial client VNode patch.' }
          ],
          code: `function ssrSessionIsolated(perRequestInit) {\n  const reqA = perRequestInit('userA');\n  const reqB = perRequestInit('userB');\n  return { reqA: reqA.name, reqB: reqB.name, leaked: reqA.name === reqB.name };\n}\nconsole.log(JSON.stringify(ssrSessionIsolated((name) => ({ name }))));`,
          expectedOutput: '{"reqA":"userA","reqB":"userB","leaked":false}',
          lineByLine: [
            { line: '(name) => ({ name })', explanation: 'Models per-request factory state initialization preventing cross-user SSR leaks.' }
          ],
          exercise: {
            title: 'SSR Safe Guard Evaluator',
            question: 'Return `"SAFE_SSR"` if code location is `"onMounted"` or `"perRequestPinia"`, and `"LEAK_OR_CRASH"` for `"moduleGlobalRef"` or `"setupWindow"` (`stdin`).',
            requirements: ['Classify SSR/browser patterns accurately', 'Read pattern string from `stdin`'],
            starterCode: `function checkSsr(pattern) {\n  // TODO\n}\nconsole.log(checkSsr((stdin || 'moduleGlobalRef').trim()));`,
            hint: "Return `(pattern === 'onMounted' || pattern === 'perRequestPinia') ? 'SAFE_SSR' : 'LEAK_OR_CRASH'`.",
            testCases: [
              { input: 'moduleGlobalRef', expectedOutput: 'LEAK_OR_CRASH' },
              { input: 'onMounted', expectedOutput: 'SAFE_SSR' }
            ],
            solutionCode: `function checkSsr(pattern) {\n  return (pattern === 'onMounted' || pattern === 'perRequestPinia') ? 'SAFE_SSR' : 'LEAK_OR_CRASH';\n}\nconsole.log(checkSsr((stdin || 'moduleGlobalRef').trim()));`,
            solutionExplanation: 'Prevents cross-user session leakage and `window is not defined` SSR errors.'
          },
          mcqs: [
            { q: 'Critical security flaw when exporting `export const currentUser = ref(null)` at top level in a Vue SSR / Nuxt app?', opts: ['No CSS', 'Module-level refs live in shared Node memory across requests, risking User A’s data leaking straight to User B!', 'Syntax error', 'Fails TypeScript'], ans: 1, exp: 'Use Pinia (instantiated per request) or `useState()` cleanly.' },
            { q: 'Why does accessing `document.title` or `localStorage` directly at top level inside `<script setup>` crash SSR?', opts: ['Too slow', 'Node SSR executes `<script setup>` without a browser DOM—place browser-only API reads safely inside `onMounted()`!', 'Blocked CORS', 'Breaks CSS'], ans: 1, exp: '`onMounted` runs strictly inside browsers after hydration.' },
            { q: 'Common HTML mistake in tables (`<table><tr>`) causing Vue Hydration Mismatch warnings?', opts: ['Using `:key`', 'Putting invalid DOM nesting like `<table><div><tr>` which browsers auto-repair differently than the Vue VNode tree expects!', 'Missing style', 'Too many cols'], ans: 1, exp: 'Keep valid semantic HTML hierarchy inside templates (`<tbody><tr>`).' },
            { q: 'Nuxt 3 / Vue SSR wrapper for widgets that cannot execute sensibly on server (e.g., WebGL `<canvas>` map)?', opts: ['`<KeepAlive>`', '`<ClientOnly fallback-tag="div">` (or conditional `onMounted` render)!', '`<Teleport>`', '`v-html`'], ans: 1, exp: 'Shows SSR fallback cleanly until browser mounts.' },
            { q: 'Why do `v-if="mounted"` toggles initialized to `false` then set `true` inside `onMounted` prevent mismatch errors?', opts: ['Skips CSS', 'Server HTML AND first client hydration frame both render `false` cleanly before upgrading on browser mount!', 'Reloads tab', 'Uses Pinia'], ans: 1, exp: 'Preserves strict initial server/client HTML parity.' }
          ]
        },
        {
          id: 'vue-performance-shallowref',
          title: 'Performance Tuning: `shallowRef`, `v-once`, `v-memo` & Async Chunks',
          chapterTitle: 'Chapter 2: Composables & Architecture',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['shallowRef for giant 50k lists', 'triggerRef manual flush', 'v-once static banners & v-memo rows', 'Async component chunk splits'],
          shortSummary: 'Eliminate deep proxy allocation cost on 20,000-row immutable tables using `shallowRef()`, lock static headers with `v-once`, and skip row re-diffs via `v-memo`.',
          whyImportant: 'Wrapping a 10,000-row deeply nested GeoJSON or catalog tree inside deep `ref()` walks every object creating thousands of Proxies unnecessarily.',
          realWorldUse: 'Large data grids, immutable API catalogs, map GeoJSON layers, and 60fps virtual scroll rows.',
          explanation: [
            '`shallowRef(bigArray)` tracks ONLY `.value = newArray` reassignment—zero deep Proxy recursion inside each nested row!',
            '`v-memo="[item.id === selectedId]"` on giant `v-for` rows skips diffing 999 untouched rows cleanly when moving highlight selection.'
          ],
          howItWorks: 'Skipping recursive proxy traps cuts memory overhead and parse startup down to native JS object speeds on immutable datasets.',
          syntax: `const hugeDataset = shallowRef([]); // replace with hugeDataset.value = next;\n// <div v-for="r in rows" :key="r.id" v-memo="[r.id === selected]">`,
          keyRules: ['Use `shallowRef` for large read-only/replaced API datasets or external library instances (`Chart`, `Map`).', 'Avoid reaching for `v-memo` everywhere prematurely—reserve for massive `v-for` loops (1,000+ rows).'],
          commonMistakes: ['Doing `hugeDataset.value[0].name = "x"` expecting UI updates on a `shallowRef`—it ONLY tracks `.value = ...` replacement (or `triggerRef`)!', 'Storing Three.js / Monaco Editor instances in deep `reactive()` (breaks internal methods or kills FPS!).'],
          terminology: [
            { term: 'shallowRef', definition: 'Ref tracking strictly top-level `.value` assignment without deep-proxying nested properties.' },
            { term: 'v-memo', definition: 'Directive memoizing a template subtree so it skips re-patching unless explicit array dependencies change.' }
          ],
          code: `function countProxiesAllocated(itemsCount, mode) {\n  return mode === 'deepRef' ? itemsCount : 1;\n}\nconsole.log('deep 10k rows proxies:', countProxiesAllocated(10000, 'deepRef'));\nconsole.log('shallowRef proxies:', countProxiesAllocated(10000, 'shallowRef'));`,
          expectedOutput: 'deep 10k rows proxies: 10000\nshallowRef proxies: 1',
          lineByLine: [
            { line: "mode === 'deepRef' ? itemsCount : 1", explanation: 'Shallow tracking wraps strictly the outer array ref rather than 10,000 child objects.' }
          ],
          exercise: {
            title: 'Shallow vs Deep Reactive Cost Selector',
            question: 'Return `"shallowRef"` for `"bigImmutableCatalog"` or `"externalEditorInstance"`, else `"ref"` (`stdin`: `externalEditorInstance`).',
            requirements: ['Protect large immutable sets & class instances via `shallowRef`', 'Read case label from `stdin`'],
            starterCode: `function pickRefKind(caseName) {\n  // TODO\n}\nconsole.log(pickRefKind((stdin || 'externalEditorInstance').trim()));`,
            hint: "Check `'bigImmutableCatalog'` and `'externalEditorInstance'` cleanly.",
            testCases: [
              { input: 'externalEditorInstance', expectedOutput: 'shallowRef' },
              { input: 'formInput', expectedOutput: 'ref' }
            ],
            solutionCode: `function pickRefKind(caseName) {\n  return (caseName === 'bigImmutableCatalog' || caseName === 'externalEditorInstance') ? 'shallowRef' : 'ref';\n}\nconsole.log(pickRefKind((stdin || 'externalEditorInstance').trim()));`,
            solutionExplanation: 'Prevents Vue Proxy wrapping bugs and startup slowdowns on third-party instances and large static trees.'
          },
          mcqs: [
            { q: 'Why does wrapping a Chart.js / Monaco Editor / Leaflet instance inside deep `ref(editor)` often cause crashes or sluggishness?', opts: ['Missing CSS', 'Deep Proxies wrap private internal class slots/TypedArrays; store third-party instances in `shallowRef()` (or plain non-reactive vars)!', 'Too much HTML', 'Disables keyboard'], ans: 1, exp: 'Use `shallowRef(null)` cleanly for imperative DOM libraries.' },
            { q: 'Why does `myShallow.value.push(item)` fail to update Vue templates?', opts: ['Syntax bug', '`shallowRef` tracks strictly `.value` reassignment (`myShallow.value = [...myShallow.value, item]`) unless `triggerRef(myShallow)` runs!', 'Disabled arrays', 'Clears keys'], ans: 1, exp: 'Immutable replacement pairs cleanly with `shallowRef`.' },
            { q: 'What does `v-memo="[selected === row.id]"` optimize inside a 2,000-row table?', opts: ['SQL sorting', 'Only the previously-selected and newly-selected 2 rows re-patch—skipping all 1,998 unaffected row VNode diffs!', 'Downloads fonts', 'Compresses JSON'], ans: 1, exp: 'Ultra-effective surgical memoization in large selection grids.' },
            { q: 'What does `v-once` do on a static footer or copyright banner?', opts: ['Deletes element', 'Evaluates expressions once on initial mount and treats the block completely statically afterward!', 'Runs only in dev', 'Hides text'], ans: 1, exp: 'Skips unnecessary repeat VNode generation.' },
            { q: 'How does Vue mark a class/object explicitly un-proxiable forever even inside nested reactive stores?', opts: ['`Object.freeze` alone', '`markRaw(instance)`!', '`defineExpose`', '`toRaw`'], ans: 1, exp: '`markRaw` permanently opts heavy objects out of proxy conversion cleanly.' }
          ]
        }
      ]
    },
    {
      id: 'vue-m3-forms-routing-testing',
      title: 'Module 3: Forms Architecture, API Layers & Vitest Component Testing',
      description: 'Master schema form validation, race-free API clients, Vitest + Vue Test Utils, TypeScript generics, and accessibility in Vue.',
      topics: [
        {
          id: 'vue-forms-validation',
          title: 'Multi-Field Form Validation, Dirty Tracking & Submit Guards',
          chapterTitle: 'Chapter 3: Forms, Testing & Quality',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Schema errors object vs ad-hoc flags', 'Touched field visibility', 'Preventing duplicate async submits', 'Clean reset semantics'],
          shortSummary: 'Validate reactive multi-field forms cleanly using computed schema checks, per-field touched states, and pending submit guards.',
          whyImportant: 'Showing red error messages on untouched fields the instant a user opens a form feels broken—tracking `touched` keeps form UX calm and clear.',
          realWorldUse: 'Account onboarding forms, billing modals, and profile editors.',
          explanation: [
            'Pair a `computed()` schema validator returning field messages with a `touched` map so inline errors appear only after blur or submit.',
            'Track `isSubmitting = ref(false)` in `try / finally` cleanly around async form calls so submit buttons lock until resolution.'
          ],
          howItWorks: 'Unifying field checks into one pure validator function allows identical rules to test cleanly both inside Vitest and Vue templates.',
          syntax: `const errors = computed(() => validateForm(form.value));\nconst isValid = computed(() => Object.keys(errors.value).length === 0);`,
          keyRules: ['Only show field errors after blur (`touched`) or attempted submit.', 'Reset `isSubmitting` strictly inside `finally`.'],
          commonMistakes: ['Flashing red "Password required!" before the user types a single character.', 'Forgetting `finally { isSubmitting.value = false }` traps users with disabled buttons after network errors!'],
          terminology: [
            { term: 'Touched State', definition: 'Map recording whether the user has blurred/edited a field before surfacing inline error hints.' },
            { term: 'Pure Validator', definition: 'Deterministic helper returning `{ [field]: string }` errors usable inside both `computed()` and unit specs.' }
          ],
          code: `function validateProfile(data, touched, submitted) {\n  const errs = {};\n  if ((touched.email || submitted) && !data.email.includes('@')) errs.email = 'Invalid email';\n  if ((touched.name || submitted) && data.name.trim().length < 2) errs.name = 'Min 2 chars';\n  return errs;\n}\nconsole.log('fresh:', JSON.stringify(validateProfile({ email: '', name: '' }, {}, false)));\nconsole.log('submit:', JSON.stringify(validateProfile({ email: 'bad', name: 'Al' }, {}, true)));`,
          expectedOutput: 'fresh: {}\nsubmit: {"email":"Invalid email"}',
          lineByLine: [
            { line: '(touched.email || submitted)', explanation: 'Hides noisy premature errors cleanly until field blur or explicit submit.' }
          ],
          exercise: {
            title: 'Vue Form Dirty & Submit Gate',
            question: 'Write `canSubmit(email, dirty, pending)` returning `true` only if `email.includes("@")`, `dirty === true`, and `pending === false` (`stdin`: `a@b.io:true:false`).',
            requirements: ['Guard unchanged/invalid/in-flight submissions cleanly', 'Print `true` or `false`'],
            starterCode: `function canSubmit(email, dirty, pending) {\n  // TODO\n}\nconst [e, d, p] = (stdin || 'a@b.io:true:false').trim().split(':');\nconsole.log(canSubmit(e, d === 'true', p === 'true'));`,
            hint: "Return `email.includes('@') && dirty && !pending`.",
            testCases: [
              { input: 'a@b.io:true:false', expectedOutput: 'true' },
              { input: 'a@b.io:true:true', expectedOutput: 'false' }
            ],
            solutionCode: `function canSubmit(email, dirty, pending) {\n  return email.includes('@') && dirty && !pending;\n}\nconst [e, d, p] = (stdin || 'a@b.io:true:false').trim().split(':');\nconsole.log(canSubmit(e, d === 'true', p === 'true'));`,
            solutionExplanation: 'Prevents redundant unedited saves and accidental double-click submissions cleanly.'
          },
          mcqs: [
            { q: 'Why guard error visibility behind `touched[field] || submitted` in Vue forms?', opts: ['Faster CSS', 'Prevents yelling red error messages at the user cleanly before they even type or blur a field!', 'Disables validation', 'Required for HTML'], ans: 1, exp: 'Calm progressive UX shows validation feedback at the right moment.' },
            { q: 'What bug happens if `isSubmitting.value = false` sits ONLY after `await api.save()`, NOT inside `finally`?', opts: ['No issue', 'When a network error rejects, `isSubmitting` stays `true` forever, locking the Submit button permanently!', 'Clears `v-model`', 'Reloads route'], ans: 1, exp: 'Always unlock submit state cleanly inside `finally`.' },
            { q: 'Best place to wire accessible error text (`<p id="email-err">`) to an invalid `<input>`?', opts: ['Separate div silently', 'Bind `:aria-invalid="Boolean(errors.email)"` and `:aria-describedby="errors.email ? \'email-err\' : undefined"` cleanly!', 'Put inside placeholder', 'Remove label'], ans: 1, exp: 'Screen readers announce specific validation guidance automatically on focus.' },
            { q: 'Why derive `isFormValid` cleanly via `computed(() => Object.keys(errors.value).length === 0)`?', opts: ['More code', 'Eliminates manual `setFormValid(true/false)` sync bugs!', 'Saves DOM nodes', 'Works without JS'], ans: 1, exp: 'Single source of truth driven by schema checks.' },
            { q: 'Which Vue form event captures Enter key submission AND button click submission together reliably?', opts: ['`@click` on button alone', '`<form @submit.prevent="onSubmit">` cleanly!', '`@keyup.enter` on button', '`@focus`'], ans: 1, exp: 'Supports native browser keyboard Enter submits across inputs automatically.' }
          ]
        },
        {
          id: 'vue-async-state-caching',
          title: 'Async Data Fetching Composables, Retries & Cache Invalidation',
          chapterTitle: 'Chapter 3: Forms, Testing & Quality',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Stale query AbortController guard', 'Discriminated async states', 'Keyed cache + manual refetch', 'Optimistic list rollback'],
          shortSummary: 'Build race-free Vue data composables (`useQuery`) handling caching, `AbortController` cancellation on parameter changes, and safe retry backoff.',
          whyImportant: 'Switching rapidly between `/tracks/vue` and `/tracks/react` causes slow earlier requests to overwrite UI state unless cancelled via `AbortController` cleanup!',
          realWorldUse: 'Dashboard data polling, catalog queries, pagination tables, and optimistic toggles.',
          explanation: [
            'Combine `watch(() => toValue(key), async (k, _p, onCleanup) => ...)` with `AbortController` so route/query flips cancel obsolete network flights cleanly.',
            'Handle HTTP `!res.ok` errors explicitly (remember `fetch` only rejects on network loss, never HTTP 404/500!).'
          ],
          howItWorks: 'Caching resolved JSON by deterministic key in a Map lets revisited tabs show instant data while refreshing quietly in the background.',
          syntax: `if (!res.ok) throw new Error('HTTP ' + res.status);`,
          keyRules: ['Always check `res.ok` cleanly on `fetch` responses.', 'Ignore `AbortError` catches cleanly instead of flashing scary red error cards during fast user navigation!'],
          commonMistakes: ['Flashing an error banner `"The user aborted a request"` when `AbortController.abort()` fired intentionally during route switches!', 'Assuming `fetch()` throws automatically on HTTP 404 or 500.'],
          terminology: [
            { term: 'AbortError Suppression', definition: 'Checking `err.name === "AbortError"` so intentional cancellations do not display false failure alerts.' },
            { term: 'SWR (Stale-While-Revalidate)', definition: 'Rendering warm cached data immediately while silently fetching fresh server state in the background.' }
          ],
          code: `function handleFetchCatch(errName) {\n  if (errName === 'AbortError') return { status: 'ignored-cancel', showBanner: false };\n  return { status: 'error', showBanner: true };\n}\nconsole.log('abort:', JSON.stringify(handleFetchCatch('AbortError')));\nconsole.log('500:', JSON.stringify(handleFetchCatch('HttpError')));`,
          expectedOutput: 'abort: {"status":"ignored-cancel","showBanner":false}\n500: {"status":"error","showBanner":true}',
          lineByLine: [
            { line: "errName === 'AbortError'", explanation: 'Suppresses noisy red error UI on deliberate route/query cancellation.' }
          ],
          exercise: {
            title: 'Fetch Error & Cache Key Classifier',
            question: 'Write `classifyResponse(status, aborted)` returning `"SILENT"` if aborted, `"OK"` if `200..299`, else `"ERROR"` (`stdin`: `500:false` -> `ERROR`, `200:true` -> `SILENT`).',
            requirements: ['Suppress aborted requests ahead of HTTP status checks', 'Accept 2xx HTTP range cleanly'],
            starterCode: `function classifyResponse(status, aborted) {\n  // TODO\n}\nconst [s, a] = (stdin || '500:false').trim().split(':');\nconsole.log(classifyResponse(Number(s), a === 'true'));`,
            hint: 'Return `aborted ? "SILENT" : (status >= 200 && status < 300 ? "OK" : "ERROR")`.',
            testCases: [
              { input: '500:false', expectedOutput: 'ERROR' },
              { input: '200:true', expectedOutput: 'SILENT' }
            ],
            solutionCode: `function classifyResponse(status, aborted) {\n  if (aborted) return 'SILENT';\n  return status >= 200 && status < 300 ? 'OK' : 'ERROR';\n}\nconst [s, a] = (stdin || '500:false').trim().split(':');\nconsole.log(classifyResponse(Number(s), a === 'true'));`,
            solutionExplanation: 'Distinguishes benign request cancellation cleanly from real HTTP/network failures.'
          },
          mcqs: [
            { q: 'Why MUST `useAsyncFetch` catch checks inspect `if (err.name === "AbortError") return;` cleanly?', opts: ['Throws syntax error', 'Intentionally aborting stale queries during quick user typing/navigation throws `AbortError`—never flash error alerts for cancelled requests!', 'Caches cookies', 'Speeds DNS'], ans: 1, exp: 'Only genuine server/network errors belong in red user banners.' },
            { q: 'Common `fetch()` bug causing empty `undefined` crashes on server errors?', opts: ['Async missing', 'Forgetting `if (!res.ok) throw new Error(...)`—`fetch` resolves cleanly even on HTTP `404` and `500`!', 'Wrong URL', 'Needs CORS'], ans: 1, exp: '`fetch` only rejects on network breakdown/abort.' },
            { q: 'How does TanStack Vue Query or Pinia Colada improve user perception cleanly?', opts: ['Removes CSS', 'Keeps cached track lists visible cleanly while quietly revalidating fresh data without blank spinners!', 'Stops HTTP', 'Deletes routes'], ans: 1, exp: 'Eliminates repetitive loading spinners on Back navigation.' },
            { q: 'What happens to a component Watcher abort signal right when the user leaves the route mid-fetch?', opts: ['Keeps updating dead DOM', 'Vue invokes cleanup / `onScopeDispose`, aborting in-flight `fetch` cleanly!', 'Crashes browser', 'Reloads CSS'], ans: 1, exp: '`watch` automatically hooks into active component effect scope disposal.' },
            { q: 'How do you serialize multi-parameter cache keys consistently cleanly across widgets?', opts: ['Random numbers', 'Sorted canonical keys like `tracks:${category}:${sort}` cleanly!', 'DOM offsets', 'Timestamps'], ans: 1, exp: 'Deterministic key naming maximizes cache hits.' }
          ]
        },
        {
          id: 'vue-testing-vitest',
          title: 'Testing Vue 3 Components & Pinia with Vitest + Testing Library',
          chapterTitle: 'Chapter 3: Forms, Testing & Quality',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Mounting with @testing-library/vue', 'Testing user flows via getByRole', 'Isolating Pinia via createTestingPinia', 'nextTick() async DOM ticks'],
          shortSummary: 'Verify Vue components cleanly by querying accessible DOM (`getByRole`), mocking stores safely with fresh per-test Pinia instances, and awaiting reactive `nextTick()` flushes.',
          whyImportant: 'Mutating shared reactive state across tests causes flaky failures—and Vue updates DOM asynchronously on the microtask `nextTick()`!',
          realWorldUse: 'CI test suites for dashboards, checkout carts, and accessible form components.',
          explanation: [
            'Vue batches DOM updates asynchronously onto a microtask tick (`await nextTick()` or `await fireEvent.click()` / `userEvent.click()`)—always `await` interactions before asserting rendered HTML.',
            'Instantiate a fresh Pinia instance cleanly inside every test (`global: { plugins: [createTestingPinia()] }`) so test #1 never leaks state into test #2.'
          ],
          howItWorks: 'Pure composables returning state can be tested straight inside helper host components or directly if hook-free (`computed`, validators).',
          syntax: `await user.click(screen.getByRole('button', { name: /increment/i }));\nexpect(screen.getByText('Count: 1')).toBeTruthy();`,
          keyRules: ['Create a fresh Pinia store cleanly per test case.', 'Await reactive DOM flush (`user.click` / `nextTick`) before reading DOM text.'],
          commonMistakes: ['Asserting synchronous DOM updates right after `ref.value++` without awaiting `nextTick()`.', 'Checking internal `wrapper.vm.privateVar` instead of user-visible text and emitted events!'],
          terminology: [
            { term: 'nextTick()', definition: 'Promise resolving cleanly right after Vue finishes flushing pending reactive DOM patches.' },
            { term: 'createTestingPinia', definition: 'Test helper isolating store state cleanly per spec with optional action stubbing.' }
          ],
          code: `function runComponentAssertion(initialCount, clicks) {\n  let rendered = initialCount;\n  for (let i = 0; i < clicks; i++) rendered++;\n  return { expectedText: 'Count: ' + rendered, passed: rendered === initialCount + clicks };\n}\nconsole.log(JSON.stringify(runComponentAssertion(0, 3)));`,
          expectedOutput: '{"expectedText":"Count: 3","passed":true}',
          lineByLine: [
            { line: 'expectedText: \'Count: \' + rendered', explanation: 'Asserts user-visible output text instead of private component internals.' }
          ],
          exercise: {
            title: 'Test Isolation Checker',
            question: 'Write `verifyIsolated(hasFreshPinia, awaitedTick)` returning `"PASS"` only if both `"true"` (`stdin`: `true:true`).',
            requirements: ['Verify isolated store + async tick check', 'Print `"PASS"` or `"FLAKY"`'],
            starterCode: `function verifyIsolated(pinia, tick) {\n  // TODO\n}\nconst [p, t] = (stdin || 'true:true').trim().split(':');\nconsole.log(verifyIsolated(p === 'true', t === 'true'));`,
            hint: 'Return `pinia && tick ? "PASS" : "FLAKY"`.',
            testCases: [
              { input: 'true:true', expectedOutput: 'PASS' },
              { input: 'false:true', expectedOutput: 'FLAKY' }
            ],
            solutionCode: `function verifyIsolated(pinia, tick) {\n  return pinia && tick ? 'PASS' : 'FLAKY';\n}\nconst [p, t] = (stdin || 'true:true').trim().split(':');\nconsole.log(verifyIsolated(p === 'true', t === 'true'));`,
            solutionExplanation: 'Prevents cross-test store pollution and missed DOM flush timing bugs.'
          },
          mcqs: [
            { q: 'Why does changing `count.value = 5` in a Vue unit test and immediately checking `el.textContent` WITHOUT `await nextTick()` still show old `"0"`?', opts: ['Bug in browser', 'Vue batches DOM updates asynchronously onto the microtask queue—await `nextTick()` (or async `userEvent.click`) first!', 'CSS delays it', 'Needs Pinia'], ans: 1, exp: 'Batching avoids redundant intermediate DOM paints cleanly.' },
            { q: 'Why initialize a fresh Pinia (`createTestingPinia()`) inside `beforeEach` for component suites?', opts: ['Faster disk', 'Guarantees Test A mutations never leak dirty state into Test B!', 'Compresses logs', 'Required for HTML'], ans: 1, exp: 'Isolated state eliminates order-dependent flaky tests.' },
            { q: 'Better brittle-free assertion: `expect(wrapper.vm.isOpen).toBe(true)` OR `expect(screen.getByRole("dialog")).toBeVisible()`?', opts: ['Check `wrapper.vm.isOpen`', '`getByRole("dialog")` verifies actual rendered accessibility & UI behavior regardless of internal variable renames!', 'Same value', 'Check HTML length'], ans: 1, exp: 'Tests observable behavior cleanly instead of internal variable names.' },
            { q: 'How do you assert custom events fired by a child `<RatingCard>` component cleanly?', opts: ['Check DOM color', 'Inspect `wrapper.emitted("rate")` payload arguments (or pass spy handler prop)!', 'Read console', 'Mutate window'], ans: 1, exp: 'Checks upward parent API contract directly.' },
            { q: 'When testing a standalone composable calling `onMounted` outside a component, clean pattern?', opts: ['Run bare in Node', 'Wrap inside a tiny `defineComponent` test helper with `mount()` so lifecycle + `onScopeDispose` fire realistically!', 'Mock `onMounted` globally', 'Skip cleanups'], ans: 1, exp: '`mount(TestHost)` activates real Vue effect scopes cleanly.' }
          ]
        },
        {
          id: 'vue-typescript-generics',
          title: 'TypeScript with Vue 3: Typed `defineProps`, Generic SFCs & `templateRef`',
          chapterTitle: 'Chapter 3: Forms, Testing & Quality',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Generic <script setup generic="T">', 'useTemplateRef (Vue 3.5+)', 'Strict ComponentExposed types', 'Typing global InjectionKeys'],
          shortSummary: 'Build strictly typed Vue 3 components using TypeScript `defineProps<Props>()`, generic list components (`generic="T"`), and Vue 3.5 `useTemplateRef()`.',
          whyImportant: 'Typed generic `<SelectList<User>>` catches mismatched row property accesses right inside `<template>` bindings via `vue-tsc`!',
          realWorldUse: 'Reusable `<DataGrid<T>>`, typed design-system primitives, and strict CI typechecks.',
          explanation: [
            '`<script setup lang="ts" generic="T extends { id: string }">` propagates caller item types smoothly straight into scoped `#row="{ item }"` slots!',
            'Vue 3.5 introduces `const inputEl = useTemplateRef<HTMLInputElement>("searchBox")` paired cleanly with `<input ref="searchBox" />`.'
          ],
          howItWorks: '`vue-tsc --noEmit` compiles `.vue` single-file templates into TypeScript ASTs so invalid slot properties or bad prop types fail CI builds cleanly.',
          syntax: `<script setup lang="ts" generic="T extends { id: string }">\ndefineProps<{ items: T[] }>();\n</script>`,
          keyRules: ['Run `vue-tsc --noEmit` in CI—standard `tsc` alone does not typecheck `<template>` blocks in `.vue` files!', 'Annotate empty `useTemplateRef()` / `ref<HTMLElement | null>(null)` cleanly for nullable mount checks.'],
          commonMistakes: ['Running plain `tsc --noEmit` thinking `.vue` templates are checked (use `vue-tsc --noEmit`!).', 'Forgetting optional chaining `elRef.value?.focus()` when calling DOM refs cleanly.'],
          terminology: [
            { term: 'vue-tsc', definition: 'Official Volar CLI checking TypeScript across both `<script setup>` AND `<template>` expressions inside `.vue` files.' },
            { term: 'generic="T"', definition: 'Vue 3.3+ attribute making entire `.vue` components and scoped slots generic.' }
          ],
          code: `function selectTypedColumn(rows, key) {\n  return rows.map((r) => r[key]);\n}\nconst users = [{ id: '1', role: 'admin' }, { id: '2', role: 'learner' }];\nconsole.log('roles:', JSON.stringify(selectTypedColumn(users, 'role')));\nconsole.log('ids:', JSON.stringify(selectTypedColumn(users, 'id')));`,
          expectedOutput: 'roles: ["admin","learner"]\nids: ["1","2"]',
          lineByLine: [
            { line: 'selectTypedColumn(users, \'role\')', explanation: 'Models generic `<Table<User> col="role">` strict column accessor inference.' }
          ],
          exercise: {
            title: 'Typed CI Command Check',
            question: 'Return `"vue-tsc --noEmit"` for `"vue"`, and `"tsc --noEmit"` for `"ts-only"` (`stdin`: `vue`).',
            requirements: ['Distinguish `.vue` SFC template typecheck command from plain `.ts`', 'Print exact CLI string'],
            starterCode: `function typecheckCmd(kind) {\n  // TODO\n}\nconsole.log(typecheckCmd((stdin || 'vue').trim()));`,
            hint: "Return `kind === 'vue' ? 'vue-tsc --noEmit' : 'tsc --noEmit'`.",
            testCases: [
              { input: 'vue', expectedOutput: 'vue-tsc --noEmit' },
              { input: 'ts-only', expectedOutput: 'tsc --noEmit' }
            ],
            solutionCode: `function typecheckCmd(kind) {\n  return kind === 'vue' ? 'vue-tsc --noEmit' : 'tsc --noEmit';\n}\nconsole.log(typecheckCmd((stdin || 'vue').trim()));`,
            solutionExplanation: 'Ensures `.vue` `<template>` expressions and scoped slots get checked in CI cleanly.'
          },
          mcqs: [
            { q: 'Why does running plain `tsc --noEmit` miss TypeScript typos inside `<template>{{ user.wrongProp }}</template>`?', opts: ['Disabled HTML', 'Standard `tsc` ignores `.vue` files—you MUST run `vue-tsc --noEmit` in Vue 3 TypeScript projects!', 'Needs Vite', 'Bug in Node'], ans: 1, exp: '`vue-tsc` powers both IDE Volar errors and CI verification.' },
            { q: 'What Vue 3.3 feature makes `<Table :items="users"><template #row="{ item }">` give autocomplete on `item.email` automatically?', opts: ['`defineExpose`', '`<script setup lang="ts" generic="T">` paired with `defineSlots()`!', '`watchEffect`', '`KeepAlive`'], ans: 1, exp: 'TypeScript flows generic `T` seamlessly from props right into scoped slot args.' },
            { q: 'Cleaner Vue 3.5+ replacement for mismatched `const input = ref<HTMLInputElement | null>(null)` template refs?', opts: ['`document.querySelector`', '`useTemplateRef("input")` matching `<input ref="input" />` cleanly!', '`markRaw`', '`inject`'], ans: 1, exp: 'Reduces manual name collisions cleanly.' },
            { q: 'How do you type an `InjectionKey` cleanly across `provide` and `inject`?', opts: ['Plain string key', '`const Key: InjectionKey<Ref<User>> = Symbol("user");`!', '`any` cast', '`Window` global'], ans: 1, exp: 'Automatically infers return type on `inject(Key)` without repetitive generics.' },
            { q: 'Which macro types optional slots explicitly inside strict TypeScript SFC libraries?', opts: ['`defineEmits`', '`defineSlots<{ header?: (props: { count: number }) => any }>()`!', '`defineModel`', '`defineOptions`'], ans: 1, exp: 'Enforces exact slot names and scoped slot props cleanly.' }
          ]
        },
        {
          id: 'vue-a11y-devtools-hygiene',
          title: 'Accessibility, Custom UI Focus, Style Scoping (`:deep`) & DevTools',
          chapterTitle: 'Chapter 3: Forms, Testing & Quality',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['<style scoped> data-v isolation', 'Targeted :deep() escape rules', 'Accessible v-focus / modal Escapes', 'Vue DevTools Timeline & Pinia inspector'],
          shortSummary: 'Keep component styles cleanly encapsulated with `<style scoped>`, apply narrow `:deep()` overrides only when styling child slots, and ship keyboard-accessible Vue UI.',
          whyImportant: 'Unscoped global component styles leak unexpectedly across routes; blindly styling `:deep(*) { margin: 0 }` defeats style encapsulation cleanly.',
          realWorldUse: 'Component library theming, keyboard-navigable dropdowns, and Pinia timeline debugging.',
          explanation: [
            '`<style scoped>` appends unique `data-v-xxxxxx` attribute selectors automatically so component CSS stays localized cleanly.',
            'Use `v-bind(themeColor)` directly inside `<style scoped>` CSS to link reactive script variables smoothly onto CSS custom properties!'
          ],
          howItWorks: 'Vue DevTools reveals live Pinia state snapshots, component render timelines, and exact reactive dependencies behind `computed()` triggers.',
          syntax: `<style scoped>\n.btn { background: v-bind(accent); }\n.wrapper :deep(.child-icon) { color: currentColor; }\n</style>`,
          keyRules: ['Keep `:deep()` anchored under a local parent selector (`.card :deep(p)`), never bare at root.', 'Prefer native `<button>` + `@keydown.esc` + `focus()` over clickable `<div>` elements cleanly.'],
          commonMistakes: ['Writing bare `:deep(.active)` without a scoped parent prefix leaks CSS globally!', 'Trying to style `v-html` markdown nodes cleanly with `<style scoped>` without `:deep()` (`v-html` lacks `data-v-*` attributes!).'],
          terminology: [
            { term: '<style scoped>', definition: 'Vue SFC encapsulation attaching unique `[data-v-hash]` selectors automatically at compile time.' },
            { term: 'CSS v-bind()', definition: 'Reactive CSS custom property wiring directly inside `<style>` to script state variables.' }
          ],
          code: `function scopeCssSelector(parentScopeId, rawSelector) {\n  if (rawSelector.startsWith(':deep(')) return '[' + parentScopeId + '] ' + rawSelector.slice(6, -1);\n  return rawSelector + '[' + parentScopeId + ']';\n}\nconsole.log('local:', scopeCssSelector('data-v-7a9f', '.card'));\nconsole.log('deep:', scopeCssSelector('data-v-7a9f', ':deep(.markdown p)'));`,
          expectedOutput: 'local: .card[data-v-7a9f]\ndeep: [data-v-7a9f] .markdown p',
          lineByLine: [
            { line: '.card[data-v-7a9f]', explanation: 'Applies scoped attribute suffix strictly to component-owned elements.' },
            { line: '[data-v-7a9f] .markdown p', explanation: 'Targets inner `v-html`/child subtree elements cleanly inside parent boundary.' }
          ],
          exercise: {
            title: 'Scoped Style Decision Evaluator',
            question: 'Return `"NEEDS_DEEP"` when styling `"v-html"` or `"slot-child"`, else `"SCOPED_OK"` (`stdin`: `v-html`).',
            requirements: ['Recognize DOM nodes lacking parent `data-v` attributes', 'Output clean CSS scoping rule'],
            starterCode: `function cssScopeHint(target) {\n  // TODO\n}\nconsole.log(cssScopeHint((stdin || 'v-html').trim()));`,
            hint: "Return `(target === 'v-html' || target === 'slot-child') ? 'NEEDS_DEEP' : 'SCOPED_OK'`.",
            testCases: [
              { input: 'v-html', expectedOutput: 'NEEDS_DEEP' },
              { input: 'local-button', expectedOutput: 'SCOPED_OK' }
            ],
            solutionCode: `function cssScopeHint(target) {\n  return (target === 'v-html' || target === 'slot-child') ? 'NEEDS_DEEP' : 'SCOPED_OK';\n}\nconsole.log(cssScopeHint((stdin || 'v-html').trim()));`,
            solutionExplanation: 'Explains cleanly why `v-html` markup drops Vue `data-v-*` scoped selectors.'
          },
          mcqs: [
            { q: 'Why do CSS rules inside `<style scoped>` fail to style paragraphs injected via `v-html="markdownHtml"`?', opts: ['CSS disabled', '`v-html` HTML strings lack Vue compile-time `data-v-hash` attributes—target via `.article :deep(p)` cleanly!', 'Fonts block CSS', 'Must use JS'], ans: 1, exp: 'Anchored `:deep()` wraps cleanly around injected `v-html` children.' },
            { q: 'Cleanest way to bind a dynamic JS hex color `accentRef` straight inside Vue `<style scoped>`?', opts: ['Inline everything', 'Use Vue CSS `color: v-bind(accentRef);` compiled automatically into dynamic CSS custom properties!', 'Global body tag', 'Reload stylesheet'], ans: 1, exp: 'Reactive without recompiling whole stylesheets.' },
            { q: 'Why NEVER write bare `:deep(button) { ... }` WITHOUT a local wrapper class (like `.modal :deep(button)`)?', opts: ['Syntax error', 'Without an ancestor class, `:deep()` styles escape outside the current component onto buttons across unrelated pages!', 'Ignores Tailwind', 'Breaks HMR'], ans: 1, exp: 'Keep `:deep()` strictly scoped under a local root class.' },
            { q: 'Why does Vue DevTools inspect `computed()` values AND show Pinia time-travel state cleanly?', opts: ['Replaces tests', 'Instrumented dev reactivity graph records exact state dependencies and action history!', 'Compresses HTML', 'Disables SSR'], ans: 1, exp: 'Speeds debugging stale watchers or unexpected store updates.' },
            { q: 'Accessible Vue replacement for `<div @click="close">X</div>` on modal close buttons?', opts: ['`<span @click>`', '`<button type="button" aria-label="Close modal" @click="close" />`!', '`<a>` without href', '`<i @click>`'], ans: 1, exp: 'Guarantees native Tab focus, Enter/Space key parity, and screen-reader button role.' }
          ]
        }
      ]
    },
    {
      id: 'vue-m4-architecture-scale',
      title: 'Module 4: Large-Scale Vue Architecture, Reactivity Edge Cases & Security',
      description: 'Master Effect Scope management, Plugin architecture, Micro-patterns, Custom Composables testing, and production build hygiene.',
      topics: [
        {
          id: 'vue-effectscope-cleanup',
          title: 'Memory Hygiene with `effectScope()` & Disposing Standalone Watchers',
          chapterTitle: 'Chapter 4: Scale & Reliability',
          difficulty: 'Advanced',
          estimatedMinutes: 18,
          subtopics: ['Why standalone watchers leak outside setup()', 'effectScope().run() batching', 'onScopeDispose() hook', 'Clean teardown on logout'],
          shortSummary: 'Group standalone reactive watchers/computed instances inside `effectScope()` so non-component services and Pinia plugins tear down cleanly in one `scope.stop()`.',
          whyImportant: 'Calling `watch()` outside `<script setup>` (like in a global singleton service or dynamic modal pool) leaks watchers unless attached to an `effectScope`.',
          realWorldUse: 'Real-time WebSocket engines, multi-window plugin registries, and Pinia setup store plugins.',
          explanation: [
            'Inside normal components, Vue builds an active `effectScope` automatically and disposes all watchers/computeds on unmount.',
            'Outside components, wrap dynamically created reactive effects inside `const scope = effectScope(); scope.run(() => { ... });` and invoke `scope.stop()` cleanly to dispose everything in O(1).'
          ],
          howItWorks: '`onScopeDispose(cleanupFn)` works inside BOTH components and manual `effectScope`s, making composables work seamlessly anywhere.',
          syntax: `const scope = effectScope();\nscope.run(() => { watchEffect(() => ...); onScopeDispose(() => sock.close()); });\n// Later: scope.stop();`,
          keyRules: ['Use `onScopeDispose` inside framework-agnostic composables cleanly instead of assuming `onUnmounted` always exists.', 'Wrap dynamic external reactive workers cleanly in `effectScope()`.'],
          commonMistakes: ['Calling `watch()` inside a dynamically spawned event handler without calling the returned `stop()` handle!', 'Calling `onUnmounted()` inside Pinia stores (use `onScopeDispose()` safely instead!).'],
          terminology: [
            { term: 'effectScope()', definition: 'Reactive container capturing nested `watch`/`computed` allocations for single-call batch `.stop()` disposal.' },
            { term: 'onScopeDispose()', definition: 'Disposal callback running cleanly whenever its enclosing component OR `effectScope()` stops.' }
          ],
          code: `function runScopePool() {\n  const cleanups = [];\n  const scope = {\n    onDispose(fn) { cleanups.push(fn); },\n    stop() { const n = cleanups.length; cleanups.reverse().forEach((f) => f()); cleanups.length = 0; return n; }\n  };\n  scope.onDispose(() => {});\n  scope.onDispose(() => {});\n  return scope.stop();\n}\nconsole.log('disposed watchers:', runScopePool());`,
          expectedOutput: 'disposed watchers: 2',
          lineByLine: [
            { line: 'scope.stop()', explanation: 'Fires all registered `onScopeDispose` cleanups atomically without leaking detached watchers.' }
          ],
          exercise: {
            title: 'Effect Scope Leak Guard',
            question: 'Write `countSurvivingWatchers(created, stopped)` returning active count (`0` when cleanly disposed) (`stdin`: `5:5` -> `0`).',
            requirements: ['Clamp cleanly >= 0', 'Print active surviving watcher count'],
            starterCode: `function countSurviving(created, stopped) {\n  // TODO\n}\nconst [c, s] = (stdin || '5:5').trim().split(':').map(Number);\nconsole.log(countSurviving(c, s));`,
            hint: 'Return `Math.max(0, created - stopped)`.',
            testCases: [
              { input: '5:5', expectedOutput: '0' },
              { input: '4:1', expectedOutput: '3' }
            ],
            solutionCode: `function countSurviving(created, stopped) {\n  return Math.max(0, created - stopped);\n}\nconst [c, s] = (stdin || '5:5').trim().split(':').map(Number);\nconsole.log(countSurviving(c, s));`,
            solutionExplanation: 'Quantifies leaked un-disposed watchers prevented cleanly by `effectScope().stop()`.'
          },
          mcqs: [
            { q: 'Why prefer `onScopeDispose()` instead of `onUnmounted()` inside a composable shared across Pinia stores or background workers?', opts: ['Faster CSS', '`onScopeDispose` runs cleanly inside ANY active `effectScope` (including Pinia stores!), whereas `onUnmounted` requires a UI component instance!', 'Smaller JSX', 'Skips SSR'], ans: 1, exp: 'Makes composables cleanly reusable in headless stores too.' },
            { q: 'What problem does `const scope = effectScope()` solve when spinning up reactive calculations outside `.vue` components?', opts: ['Loads fonts', 'Captures all `computed`/`watch` instances created inside `.run()` cleanly so `scope.stop()` tears down every single one cleanly!', 'Compresses JSON', 'Adds routes'], ans: 1, exp: 'Stops progressive memory leaks in long-lived SPAs.' },
            { q: 'What happens if you ignore the return function `const stop = watch(...)` created asynchronously INSIDE a `setTimeout` after setup finishes?', opts: ['Auto stops cleanly', 'Watch created asynchronously outside setup binds to no component scope—call `stop()` manually or wrap in `effectScope()`!', 'Syntax error', 'Skips ticks'], ans: 1, exp: 'Bind watchers synchronously during `setup()` or capture explicit `stop` / `scope`.' },
            { q: 'What does `effectScope(true)` (`detached = true`) prevent cleanly?', opts: ['CSS leaks', 'Prevents a shared singleton scope cleanly from being destroyed automatically if an individual child component unmounts!', 'Network calls', 'DOM paints'], ans: 1, exp: 'Used cleanly by libraries like Pinia and VueUse `createSharedComposable`!' },
            { q: 'How does VueUse `createSharedComposable` safely share one global event listener across 50 component mounts without leaks?', opts: ['Never disposes', 'Tracks subscriber count via `effectScope(true)` + `onScopeDispose`, tearing down ONLY when subscriber count hits `0`!', 'Stores in DOM', 'Reloads app'], ans: 1, exp: 'Reference-counted detached scope architecture.' }
          ]
        },
        {
          id: 'vue-plugins-global-setup',
          title: 'Vue Plugins (`app.use`), Custom App Config & Clean Global Boundaries',
          chapterTitle: 'Chapter 4: Scale & Reliability',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['app.use({ install(app, opts) })', 'Global errorHandler logging', 'Preferring Inject over globalProperties', 'Tree-shakeable named exports'],
          shortSummary: 'Build modular Vue plugins using `install(app, options)` with typed `provide()` keys and root `app.config.errorHandler` observability.',
          whyImportant: 'Attaching dozens of untyped methods onto `app.config.globalProperties` breaks tree-shaking and hides implicit globals—prefer explicit ESM composables and `provide()`!',
          realWorldUse: 'Toast notification plugins, Sentry Vue `errorHandler`, and i18n installations.',
          explanation: [
            'A Vue plugin exposes `install(app, options)` registering `app.provide(Key, service)` cleanly (much cleaner and more tree-shakeable than `globalProperties`!).',
            'Attach `app.config.errorHandler = (err, instance, info) => ...` at app boot to capture unhandled component errors gracefully in production.'
          ],
          howItWorks: '`app.provide` injects services cleanly at root scope so every mounted component across the Router tree accesses them cleanly via typed `inject()`.',
          syntax: `export const MetricsPlugin = { install(app, opts) { app.provide(METRICS_KEY, createTracker(opts)); } };`,
          keyRules: ['Register global error capture in `app.config.errorHandler` cleanly at `main.ts`.', 'Favor explicit ES module imports (`import { useToast }`) or typed `provide` over legacy `this.$toast` `globalProperties`.'],
          commonMistakes: ['Registering 40 unused global components (`app.component(...)`) everywhere, blocking bundler tree-shaking on unused routes!', 'Ignoring unhandled Vue render errors silently in production logs.'],
          terminology: [
            { term: 'Vue Plugin', definition: 'Object or function `{ install(app, options) }` configuring root providers, directives, or error hooks.' },
            { term: 'errorHandler', definition: 'Global Vue hook capturing uncaught component render, watcher, and event errors.' }
          ],
          code: `function runVuePluginBoot(plugins) {\n  const registered = new Set();\n  for (const p of plugins) {\n    if (!registered.has(p.name)) registered.add(p.name);\n  }\n  return Array.from(registered);\n}\nconsole.log('installed:', runVuePluginBoot([{ name: 'router' }, { name: 'pinia' }, { name: 'pinia' }]).join(', '));`,
          expectedOutput: 'installed: router, pinia',
          lineByLine: [
            { line: 'if (!registered.has(p.name))', explanation: 'Mirrors Vue `app.use()` idempotently skipping duplicate plugin installations.' }
          ],
          exercise: {
            title: 'Vue Error Context Reporter',
            question: 'Format `[${compName}:${info}] ${msg}` cleanly from `stdin` (`CartModal|render|Cannot read id`).',
            requirements: ['Build clean structured production error telemetry tag', 'Parse pipe-separated context cleanly'],
            starterCode: `function formatVueErr(comp, info, msg) {\n  // TODO\n}\nconst [c, i, m] = (stdin || 'CartModal|render|Boom').trim().split('|');\nconsole.log(formatVueErr(c, i, m));`,
            hint: "Return `'[' + comp + ':' + info + '] ' + msg`.",
            testCases: [
              { input: 'CartModal|render|Boom', expectedOutput: '[CartModal:render] Boom' }
            ],
            solutionCode: `function formatVueErr(comp, info, msg) {\n  return '[' + comp + ':' + info + '] ' + msg;\n}\nconst [c, i, m] = (stdin || 'CartModal|render|Boom').trim().split('|');\nconsole.log(formatVueErr(c, i, m));`,
            solutionExplanation: 'Formats structured component name & lifecycle hook context in `app.config.errorHandler`.'
          },
          mcqs: [
            { q: 'Why avoid registering 80 UI components globally with `app.component("BigChart", ...)` in `main.ts`?', opts: ['Throws syntax error', 'Forces every component straight into the main entry JS bundle, disabling Vite tree-shaking and lazy chunk splitting!', 'CSS breaks', 'Breaks Pinia'], ans: 1, exp: 'Import UI components directly where used cleanly inside `<script setup>`.' },
            { q: 'Better Vue 3 alternative to `app.config.globalProperties.$toast` for TypeScript inference & clean modularity?', opts: ['Global `window.$toast`', 'Export an explicit `useToast()` composable backed by typed `app.provide(Symbol, ...)`!', 'String events', 'Cookies'], ans: 1, exp: 'Clear imports, full type safety, zero magic properties.' },
            { q: 'Root config hook catching uncaught errors across Vue templates, component setup, and event handlers globally?', opts: ['`app.onCrash`', '`app.config.errorHandler`!', '`window.error` alone', '`onBeforeUnmount`'], ans: 1, exp: 'Also passes component instance & Vue error `info` (`"render"`, `"native event handler"`).' },
            { q: 'What happens if you call `app.use(pinia)` twice accidentally?', opts: ['Corrupts stores', 'Vue tracks installed plugins internally and safely ignores repeat `app.use(samePlugin)` calls!', 'Throws crash', 'Doubles memory'], ans: 1, exp: 'Built-in deduplication protects `main.ts` boot.' },
            { q: 'Which hook catches an error inside a nested dashboard subtree WITHOUT crashing the outer page shell?', opts: ['`onMounted`', '`onErrorCaptured((err) => { hasErr.value = true; return false; })` inside a Vue ErrorBoundary wrapper!', '`watchEffect`', '`KeepAlive`'], ans: 1, exp: 'Returning `false` stops propagation up to top `app.config.errorHandler`.' }
          ]
        },
        {
          id: 'vue-bundle-optimization',
          title: 'Vite Bundle Optimization, Code Splitting & Clean Builds',
          chapterTitle: 'Chapter 4: Scale & Reliability',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Dynamic import routes + heavy widgets', 'Inspecting visualizer chunk treemaps', 'Avoiding barrel star re-exports', 'Dead CSS & asset budgeting'],
          shortSummary: 'Keep Vue production Vite bundles lean via route/component code splitting, explicit single-file imports, and chunk visualizer audits.',
          whyImportant: 'Pulling a full charting or syntax library synchronously in root `App.vue` stalls initial page paint for users who never open that modal.',
          realWorldUse: 'Fast CodePulse tracks loading, sub-100KB initial JS budgets, and Lighthouse tuning.',
          explanation: [
            'Split heavy modals/editors with `defineAsyncComponent(() => import("./CodeSandbox.vue"))` AND `() => import("./views/AdminView.vue")` in Vue Router.',
            'Inspect `rollup-plugin-visualizer` treemaps routinely to catch surprise giant dependencies cleanly.'
          ],
          howItWorks: 'Vite splits dynamic `import()` promises cleanly into separate `.js` chunks fetched solely when that route or conditional `v-if` block activates.',
          syntax: `const AdminStudio = defineAsyncComponent(() => import('./AdminStudio.vue')); // loads 0 KB on public load!`,
          keyRules: ['Keep root `main.ts` + `App.vue` lean of admin/editor-only packages.', 'Lazy-load secondary route panels via dynamic `import()`.'],
          commonMistakes: ['Importing static `AdminStudio` in `App.vue` wrapped in `v-if="isAdmin"`—still downloads 100% of admin code to normal visitors!', 'Re-exporting all 68 heavy modules cleanly via `export *` in ways that defeat lazy chunk boundaries cleanly.'],
          terminology: [
            { term: 'Async Chunk', definition: 'Separate Rollup/Vite JavaScript file downloaded dynamically only when an async route or `defineAsyncComponent` renders.' },
            { term: 'Tree Shaking', definition: 'Dead-code elimination stripping unused ES module exports from final production builds.' }
          ],
          code: `function computeFirstLoadKB(chunks) {\n  return chunks.filter((c) => !c.asyncChunk).reduce((s, c) => s + c.kb, 0);\n}\nconst appChunks = [\n  { name: 'core-vue', kb: 38, asyncChunk: false },\n  { name: 'home-view', kb: 22, asyncChunk: false },\n  { name: 'admin-studio', kb: 195, asyncChunk: true }\n];\nconsole.log('initial first-load KB:', computeFirstLoadKB(appChunks));`,
          expectedOutput: 'initial first-load KB: 60',
          lineByLine: [
            { line: '!c.asyncChunk', explanation: 'Admin Studio stays cleanly isolated in an async split chunk costing `0 KB` upfront!' }
          ],
          exercise: {
            title: 'Bundle Splitting Budget Check',
            question: 'Sum initial bundle KB from `name:mode:kb` entries in `stdin` (`vue:eager:35,admin:async:180,home:eager:25` -> `60`).',
            requirements: ['Sum strictly `eager` chunk sizes', 'Output integer initial KB'],
            starterCode: `function initialKB(raw) {\n  // TODO\n}\nconsole.log(initialKB((stdin || 'vue:eager:35,admin:async:180,home:eager:25').trim()));`,
            hint: 'Keep entries where middle token `=== "eager"` cleanly.',
            testCases: [
              { input: 'vue:eager:35,admin:async:180,home:eager:25', expectedOutput: '60' }
            ],
            solutionCode: `function initialKB(raw) {\n  return raw.split(',').map((s) => s.split(':')).filter(([, m]) => m === 'eager').reduce((acc, [, , kb]) => acc + Number(kb), 0);\n}\nconsole.log(initialKB((stdin || 'vue:eager:35,admin:async:180,home:eager:25').trim()));`,
            solutionExplanation: 'Quantifies immediate FCP win of isolating heavy admin/chart chunks cleanly.'
          },
          mcqs: [
            { q: 'If `App.vue` writes `import AdminPanel from "./AdminPanel.vue"` + `<AdminPanel v-if="isAdmin" />`, when does Admin JS download for regular students?', opts: ['Never', 'IMMEDIATELY inside the main initial JS bundle—use `defineAsyncComponent(() => import(...))` instead!', 'Only on logout', 'Only CSS'], ans: 1, exp: 'Static imports bundle eagerly regardless of runtime `v-if`.' },
            { q: 'Best visualization plugin in Vite builds to inspect why a chunk jumped to 500 KB?', opts: ['Tailwind config', '`rollup-plugin-visualizer` treemap!', 'Prettier', 'SVG loader'], ans: 1, exp: 'Highlights bloated dependencies immediately.' },
            { q: 'What happens if `defineAsyncComponent` tries fetching a stale chunk after a brand-new server deploy removed old chunk hashes?', opts: ['Loads old HTML', 'Gracefully catch chunk errors with `onError` / Vite `vite:preloadError` reload handling cleanly!', 'Fixes itself always', 'Corrupts Pinia'], ans: 1, exp: 'Essential production resilience across rolling Vercel deploys!' },
            { q: 'Which format preserves ES module tree-shaking in custom npm libraries?', opts: ['CommonJS `module.exports`', 'Pure ESM (`"type": "module"` + `"sideEffects": false` when pure)!', 'UMD', 'IIFE'], ans: 1, exp: 'Rollup/Vite statically shakes unused named ESM exports cleanly.' },
            { q: 'Does putting `<script setup>` comments bloat production minified JS output?', opts: ['Yes 50%', 'No—Rollup/esbuild/terser minification strips comments cleanly in production builds!', 'Slows runtime', 'Fails CSS'], ans: 1, exp: 'Write clear maintainability comments freely in source files.' }
          ]
        },
        {
          id: 'vue-reactive-collections-traps',
          title: 'Reactivity Traps: `Map`/`Set`, Arrays, `toRaw()` & Equality Pitfalls',
          chapterTitle: 'Chapter 4: Scale & Reliability',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Proxy identity mismatch vs raw obj', 'Using toRaw() for equality/export', 'Reactive Map/Set .get/.set', 'Reassigning reactive() fails'],
          shortSummary: 'Dodge classic Vue 3 Proxy identity traps: why `reactiveArr.includes(rawItem)` differs unless using `toRaw()`, and why reassigning a `reactive()` variable disconnects links.',
          whyImportant: 'Replacing `let state = reactive({}); state = nextState` breaks every binding cleanly because JavaScript replaces the local reference while templates still point to the old Proxy!',
          realWorldUse: 'Selection checks against reactive item rows, exporting clean JSON via `toRaw()`, and tracking `Set` selections.',
          explanation: [
            'Never reassign a `reactive()` root binding (`let list = reactive([]); list = newItems` disconnects templates!)—use `const list = ref([])` when full reassignment is needed (`list.value = newItems`)!',
            '`reactiveObj !== rawObj`! Use `toRaw(proxy)` when comparing strict identity against raw non-reactive objects or passing plain objects into Web Workers / `structuredClone`.'
          ],
          howItWorks: 'Vue Proxies intercept `.get`/`.set`/`.has` on wrapped objects; `structuredClone(proxy)` throws `DataCloneError` in browsers unless unwrapped cleanly via `toRaw()` first!',
          syntax: `const cleanCopy = structuredClone(toRaw(state.value)); // avoids Proxy DataCloneError!`,
          keyRules: ['Always call `toRaw()` before `structuredClone()` or strict identity comparisons against raw copies.', 'Use `ref()` for arrays/collections that need full `.value = ...` replacement cleanly.'],
          commonMistakes: ['Calling `structuredClone(reactiveState)` crashes in Chrome/Safari with `DOMException: Proxy object could not be cloned`!', 'Reassigning `let state = reactive({ a: 1 }); state = reactive({ a: 2 })` breaks template tracking!'],
          terminology: [
            { term: 'Proxy DataCloneError', definition: 'Native `structuredClone()` / `postMessage()` crash when passed a Vue ES Proxy instead of `toRaw()` plain object.' },
            { term: 'toRaw()', definition: 'Returns the underlying unproxied original plain JS object inside a Vue reactive Proxy.' }
          ],
          code: `function safeDeepClone(obj) {\n  const raw = obj && obj.__raw ? obj.__raw : obj;\n  return structuredClone(raw);\n}\nconst wrapped = { __raw: { id: 1, tags: ['vue', 'proxy'] } };\nconst cloned = safeDeepClone(wrapped);\nconsole.log('cloned safely:', JSON.stringify(cloned));`,
          expectedOutput: 'cloned safely: {"id":1,"tags":["vue","proxy"]}',
          lineByLine: [
            { line: 'obj.__raw', explanation: 'Unwraps Vue Proxy cleanly via `toRaw()` before cloning with `structuredClone`.' }
          ],
          exercise: {
            title: 'Reactive Update Safety Classifier',
            question: 'Return `"SAFE_REF_REPLACE"` for `"ref.value = next"`, `"BROKEN_REASSIGN"` for `"let r = reactive; r = next"`, and `"CLONE_ERROR"` for `"structuredClone(proxy)"` (`stdin`).',
            requirements: ['Diagnose exact Vue 3 reactivity pitfall cleanly', 'Print exact status string'],
            starterCode: `function diagnoseTrap(expr) {\n  // TODO\n}\nconsole.log(diagnoseTrap((stdin || 'structuredClone(proxy)').trim()));`,
            hint: 'Match the three expressions cleanly to their exact diagnostic codes.',
            testCases: [
              { input: 'structuredClone(proxy)', expectedOutput: 'CLONE_ERROR' },
              { input: 'ref.value = next', expectedOutput: 'SAFE_REF_REPLACE' }
            ],
            solutionCode: `function diagnoseTrap(expr) {\n  if (expr === 'ref.value = next') return 'SAFE_REF_REPLACE';\n  if (expr === 'structuredClone(proxy)') return 'CLONE_ERROR';\n  return 'BROKEN_REASSIGN';\n}\nconsole.log(diagnoseTrap((stdin || 'structuredClone(proxy)').trim()));`,
            solutionExplanation: 'Reinforces key Vue 3 Proxy replacement and Web `structuredClone` rules.'
          },
          mcqs: [
            { q: 'Why does calling `structuredClone(formState)` or `worker.postMessage(formState)` crash with `DataCloneError` in Vue 3?', opts: ['Too many keys', '`formState` is a JS `Proxy` object—unwrap it first via `structuredClone(toRaw(formState))`!', 'Missing JSON', 'Fails TypeScript'], ans: 1, exp: 'JS Proxies cannot be transferred cleanly across browser structured clones.' },
            { q: 'What silently breaks reactivity if you write `let users = reactive([]); users = await api.list()`?', opts: ['Syntax error', 'Reassigning local variable `users` replaces its binding without notifying components reading the original `reactive` Proxy—use `const users = ref([])`!', 'Deletes API', 'Forces reload'], ans: 1, exp: '`ref` exposes `.value = ...` specifically to support clean reassignments!' },
            { q: 'Are native ES6 `new Map()` and `new Set()` reactive inside Vue 3 `ref(new Set())`?', opts: ['Never', 'Yes! Vue 3 instruments collection methods `.add()`, `.delete()`, `.set()` directly cleanly via collection Proxy handlers!', 'Only arrays work', 'Disabled in Vite'], ans: 1, exp: 'Great for O(1) multi-select row checkboxes (`selectedIds.value.has(id)`).' },
            { q: 'What does `watch(stateObj, cb)` do AUTOMATICALLY in Vue 3 when watching a `reactive` object directly?', opts: ['Runs shallow only', 'Automatically turns `{ deep: true }` ON implicitly for reactive objects (unless wrapped as getter `() => stateObj`)!', 'Fails silently', 'Skips arrays'], ans: 1, exp: 'Remember to watch specific properties `() => stateObj.id` cleanly unless full deep traversal is intended.' },
            { q: 'How do you preserve reactivity when returning individual fields from a `reactive` helper object without converting everything to refs by hand?', opts: ['`JSON.parse`', 'Call `toRefs(state)` (or `toRef(state, "count")`)!', '`markRaw`', '`shallowRef`'], ans: 1, exp: 'Each returned key becomes a live synced `ref` linked back to `state`.' }
          ]
        },
        {
          id: 'vue-interview-architecture-summary',
          title: 'Vue 3 Architecture Checklist & Production Hygiene',
          chapterTitle: 'Chapter 4: Scale & Reliability',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Clean <script setup> ordering', 'Pure computed vs side-effect watch', 'Store boundary hygiene', 'Zero unused template watchers'],
          shortSummary: 'Synthesize consistent team conventions across `.vue` SFC structure, pure derived `computed` getters, scoped styles, and composable error boundaries.',
          whyImportant: 'Uniform SFC ordering (`defineOptions -> props/emits -> refs -> computed -> watchers -> methods -> hooks`) makes every component instantly readable across growing Vue teams.',
          realWorldUse: 'Code reviews, ESLint `eslint-plugin-vue` configs, and production style guides.',
          explanation: [
            'Turn on `eslint-plugin-vue` recommended + essential rules (`vue/no-mutating-props`, `vue/no-use-v-if-with-v-for`, `vue/multi-word-component-names` as helpful).',
            'Keep heavy domain business rules in plain pure TS/JS modules easy to test cleanly alongside Pinia actions.'
          ],
          howItWorks: 'Consistent section layout keeps large SFC files under ~200 lines cleanly by extracting shared behaviors into `use*` composables.',
          syntax: `// Order: defineProps/Emits -> store refs -> computed -> watch -> functions -> lifecycle`,
          keyRules: ['Keep `.vue` templates declarative—push complex filtering into `computed()`.', 'Extract reusable async/DOM state into small tested `use*` composables.'],
          commonMistakes: ['Putting massive 600-line multi-feature dashboards inside a single monolith `Dashboard.vue` file.', 'Allowing `v-if` + `v-for` or direct prop mutations by disabling lint warnings.'],
          terminology: [
            { term: 'SFC Ordering', definition: 'Predictable block structure inside `<script setup>` (`props/emits`, `state`, `computed`, `actions`, `lifecycle`).' },
            { term: 'eslint-plugin-vue', definition: 'Official linter catching Vue-specific template traps (`no-mutating-props`, missing `:key`, `v-if` precedence).' }
          ],
          code: `function auditVueComponent(checks) {\n  const fails = Object.entries(checks).filter(([, ok]) => !ok).map(([k]) => k);\n  return fails.length ? 'FAIL:' + fails.join(',') : 'CLEAN_SFC';\n}\nconsole.log(auditVueComponent({ hasKeysOnVFor: true, usesComputedNotWatchSync: true, usesStoreToRefs: true }));`,
          expectedOutput: 'CLEAN_SFC',
          lineByLine: [
            { line: "fails.length ? 'FAIL:'...", explanation: 'Automates pre-merge quality checks across critical Vue patterns.' }
          ],
          exercise: {
            title: 'Vue SFC Quality Auditor',
            question: 'Evaluate `keys:noMutateProps:storeToRefs` (`true:true:true`) from `stdin`, printing `"READY"` if all pass else `"AUDIT_FAIL"`.',
            requirements: ['Verify all 3 core Vue quality checks', 'Print exact verdict'],
            starterCode: `function auditSfc(raw) {\n  // TODO\n}\nconsole.log(auditSfc((stdin || 'true:true:true').trim()));`,
            hint: 'Return `raw.split(":").every(x => x === "true") ? "READY" : "AUDIT_FAIL"`.',
            testCases: [
              { input: 'true:true:true', expectedOutput: 'READY' },
              { input: 'true:false:true', expectedOutput: 'AUDIT_FAIL' }
            ],
            solutionCode: `function auditSfc(raw) {\n  return raw.split(':').every((x) => x === 'true') ? 'READY' : 'AUDIT_FAIL';\n}\nconsole.log(auditSfc((stdin || 'true:true:true').trim()));`,
            solutionExplanation: 'Enforces stable `:key`, one-way props, and `storeToRefs` safety consistently.'
          },
          mcqs: [
            { q: 'Which `eslint-plugin-vue` rule immediately saves teams from silent parent-state coupling bugs?', opts: ['`vue/html-indent`', '`vue/no-mutating-props`!', '`vue/max-attributes`', '`vue/comment-directive`'], ans: 1, exp: 'Flags direct child assignments onto received props in IDE & CI.' },
            { q: 'Best practice when an `.vue` file passes ~350 lines with 3 unrelated tabs & search filters?', opts: ['Minify code', 'Split tab views cleanly into focused child SFCs and extract reusable reactive logic into `use*` composables!', 'Convert to JSX', 'Disable lint'], ans: 1, exp: 'Small single-purpose components simplify maintenance and testing dramatically.' },
            { q: 'Where should formatting helpers like `formatPrice(cents)` live?', opts: ['Pinia store only', 'Plain pure ES/TS utility module tested cleanly without Vue mount overhead!', 'Custom directive', '`<style>`'], ans: 1, exp: 'Framework-agnostic utilities stay ultra-portable.' },
            { q: 'Why bind `<form @submit.prevent>` rather than button `@click` alone?', opts: ['CSS margin', 'Supports keyboard Enter submission natively inside every form input!', 'Saves RAM', 'Prevents CSS reset'], ans: 1, exp: 'Ensures natural keyboard accessibility.' },
            { q: 'Most readable template practice for long boolean expressions like `v-if="user && user.role === \'admin\' && !loading && count > 0"`?', opts: ['Leave inline everywhere', 'Extract into a clean well-named `const canPublish = computed(...)` getter!', 'Write `v-html`', 'Split 4 `<div>`s'], ans: 1, exp: 'Named `computed` flags document UI intent clearly.' }
          ]
        },
        {
          id: 'vue-router-scroll-behavior',
          title: 'Vue Router `scrollBehavior`, Dynamic Routes & History Modes',
          chapterTitle: 'Chapter 4: Scale & Reliability',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['createWebHistory vs hash', 'Host SPA fallback rewrite rule', 'Preserving savedPosition on Back', 'Smooth anchor #hash scrolling'],
          shortSummary: 'Configure clean HTML5 History URLs (`createWebHistory`), restore scroll offsets smoothly on Back navigation with `scrollBehavior`, and guard SPA deep links on servers.',
          whyImportant: 'Without a server catch-all rewrite back to `index.html`, refreshing `/tracks/vuejs` directly in production returns a raw 404!',
          realWorldUse: 'Multi-page SPAs, deep-linked curriculum URLs, and smooth in-page anchor navigation.',
          explanation: [
            '`createWebHistory()` gives clean `/tracks/vuejs` URLs cleanly requiring your static host (Vercel/Nginx) to rewrite unknown paths back to `index.html` while serving real JSON/assets directly.',
            '`scrollBehavior(to, _from, savedPosition)` returns `savedPosition` on Back/Forward, `{ el: to.hash }` for anchor `#sections`, or `{ top: 0 }` on fresh links.'
          ],
          howItWorks: 'The History API (`pushState`) swaps URL bars cleanly; on async transitions, returning a Promise from `scrollBehavior` waits gracefully for animations or lazy content!',
          syntax: `scrollBehavior(to, _from, saved) { return saved ?? (to.hash ? { el: to.hash } : { top: 0 }); }`,
          keyRules: ['Add server rewrite fallback to `index.html` AND include an explicit Vue catch-all `/{pathMatch(.*)*}` 404 component!', 'Return `savedPosition` cleanly inside `scrollBehavior` so catalog scrolling survives Back clicks.'],
          commonMistakes: ['Returning `404` catch-all via server without an internal Vue `NotFoundView` leaves invalid paths silently showing blank screens.', 'Ignoring `savedPosition`, resetting users back to scroll `top: 0` on every Browser Back button click!'],
          terminology: [
            { term: 'scrollBehavior', definition: 'Vue Router option deciding scroll position per navigation (saved offset, anchor `#id`, or top).' },
            { term: 'pathMatch(.*)*', definition: 'Catch-all Vue Router parameter capturing unknown segments to render a branded 404 page.' }
          ],
          code: `function computeScrollTarget(hasSaved, savedTop, hash) {\n  if (hasSaved) return { top: savedTop, mode: 'RESTORED' };\n  if (hash) return { el: hash, mode: 'ANCHOR' };\n  return { top: 0, mode: 'TOP' };\n}\nconsole.log('back:', JSON.stringify(computeScrollTarget(true, 640, '')));\nconsole.log('hash:', JSON.stringify(computeScrollTarget(false, 0, '#quiz')));`,
          expectedOutput: 'back: {"top":640,"mode":"RESTORED"}\nhash: {"el":"#quiz","mode":"ANCHOR"}',
          lineByLine: [
            { line: 'if (hasSaved) return { top: savedTop', explanation: 'Mirrors returning `savedPosition` first cleanly on browser Back/Forward jumps.' }
          ],
          exercise: {
            title: 'Vue Router Scroll Resolver',
            question: 'Write `resolveScroll(saved, hash)` returning `"SAVED:" + saved` if `saved > 0`, `"HASH:" + hash` if `hash`, else `"TOP:0"` (`stdin`: `420|`).',
            requirements: ['Prioritize saved scroll position, then `#hash`, then `TOP:0`', 'Read `saved|hash` cleanly from `stdin`'],
            starterCode: `function resolveScroll(saved, hash) {\n  // TODO\n}\nconst [s, h = ''] = (stdin || '420|').trim().split('|');\nconsole.log(resolveScroll(Number(s), h));`,
            hint: 'Check `saved > 0` first, then `Boolean(hash)`.',
            testCases: [
              { input: '420|', expectedOutput: 'SAVED:420' },
              { input: '0|#quiz', expectedOutput: 'HASH:#quiz' },
              { input: '0|', expectedOutput: 'TOP:0' }
            ],
            solutionCode: `function resolveScroll(saved, hash) {\n  if (saved > 0) return 'SAVED:' + saved;\n  if (hash) return 'HASH:' + hash;\n  return 'TOP:0';\n}\nconst [s, h = ''] = (stdin || '420|').trim().split('|');\nconsole.log(resolveScroll(Number(s), h));`,
            solutionExplanation: 'Preserves ergonomic Back-button scroll position across deep SPA catalogs cleanly.'
          },
          mcqs: [
            { q: 'Why does refreshing `https://site.com/tracks/vue` directly in production give raw Nginx/host 404 with `createWebHistory()` unless configured?', opts: ['Bug in Vue', 'The server looks for a literal physical `/tracks/vue` file unless configured to rewrite non-asset routes back to `index.html`!', 'Wrong CSS', 'Cookies expired'], ans: 1, exp: 'Always pair static SPA host rewrites with an in-app Vue `NotFound` catch-all route.' },
            { q: 'What preserves exact vertical scroll offset when pressing Browser Back from a lesson back to a 68-card catalog?', opts: ['`localStorage` timers', 'Returning `savedPosition` first inside Vue Router `scrollBehavior`!', '`KeepAlive` only', '`ref(0)`'], ans: 1, exp: '`savedPosition` restores natural native-like history scrolling seamlessly.' },
            { q: 'Syntax for defining a friendly Vue 404 fallback page matching any unmatched deep path?', opts: ['`path: "/404"` only', '`path: "/:pathMatch(.*)*", name: "NotFound", component: NotFoundView`!', '`path: "**"`', '`path: null`'], ans: 1, exp: 'Captures all unmatched multi-segment paths cleanly.' },
            { q: 'Difference between `router.push(...)` and `router.replace(...)`?', opts: ['Identical', '`replace` swaps the current history entry instead of pushing a new Back-stack item—ideal post-login!', 'Reloads CSS', 'Skips guards'], ans: 1, exp: 'Avoids trapping users bouncing back to `/login`.' },
            { q: 'Can `router.addRoute()` register admin routes dynamically AFTER user login?', opts: ['No', 'Yes! Dynamic `router.addRoute()` enables permission-gated route injection at runtime!', 'Only in Vue 2', 'Throws error'], ans: 1, exp: 'Remember to trigger `router.replace(to.fullPath)` once dynamically added.' }
          ]
        },
        {
          id: 'vue-a11y-keyboard-focus',
          title: 'Accessible Vue Patterns: Roving `tabindex`, Focus Traps & `aria-live`',
          chapterTitle: 'Chapter 4: Scale & Reliability',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Roving tabindex for toolbars/tabs', 'Restoring modal opener focus', 'Keyboard Escape @keydown.esc', 'Accessible aria-live feedback'],
          shortSummary: 'Build WCAG-compliant custom Vue tabs, dropdowns, and dialogs supporting Arrow-key roving `tabindex`, `Escape` dismissal, and trigger focus restoration.',
          whyImportant: 'Standard mouse-only `@click` menus leave keyboard and assistive users locked out—native `<button>` parity + focus restoration takes only ~10 lines.',
          realWorldUse: 'Accessible lesson tabs, command palettes (`Cmd+K`), and delete confirmation dialogs.',
          explanation: [
            'Bind `:tabindex="idx === activeIndex ? 0 : -1"` across horizontal `[role="tablist"]` tabs so Tab enters the tab bar ONCE while `ArrowRight`/`ArrowLeft` cycle smoothly.',
            'Track `previousFocus = document.activeElement` before opening custom `<Teleport>` modals and restore `.focus()` cleanly inside `onBeforeUnmount` or close handler!'
          ],
          howItWorks: 'Vue key modifiers like `@keydown.arrow-right.prevent` handle arrow navigation crisply right in templates without boilerplate `event.key === ...` switches.',
          syntax: `<button role="tab" :aria-selected="i === active" :tabindex="i === active ? 0 : -1" @keydown.arrow-right="nextTab" />`,
          keyRules: ['Move focus inside modals on open and restore strictly back to opener on close.', 'Never disable `:focus-visible` outline styles without high-contrast replacements.'],
          commonMistakes: ['Rendering `<li @click="select(tab)">` without `<button>` or keyboard handlers.', 'Mounting `<div role="alert">` conditionally on error instead of updating pre-mounted `role="status"` regions cleanly!'],
          terminology: [
            { term: 'Roving Tabindex', definition: 'Pattern keeping strictly ONE child at `tabindex="0"` and siblings at `-1` navigated via Arrow keys cleanly.' },
            { term: 'Focus Restoration', definition: 'Returning keyboard focus cleanly back to the button that opened a dialog once closed.' }
          ],
          code: `function moveRovingIndex(curr, key, length) {\n  if (key === 'ArrowRight') return (curr + 1) % length;\n  if (key === 'ArrowLeft') return (curr - 1 + length) % length;\n  return curr;\n}\nconsole.log('next from 2 of 3:', moveRovingIndex(2, 'ArrowRight', 3));\nconsole.log('prev from 0 of 3:', moveRovingIndex(0, 'ArrowLeft', 3));`,
          expectedOutput: 'next from 2 of 3: 0\nprev from 0 of 3: 2',
          lineByLine: [
            { line: '(curr + 1) % length', explanation: 'Wraps cleanly from last tab back to index `0` on `ArrowRight` per ARIA APG spec.' }
          ],
          exercise: {
            title: 'Roving Tabindex Wrap Calculator',
            question: 'Compute new active index from `curr:len:dir` (`2:4:next` -> `3`, `0:4:prev` -> `3`) read from `stdin`.',
            requirements: ['Wrap cyclically both forward and backward cleanly', 'Print zero-based integer index'],
            starterCode: `function moveTab(curr, len, dir) {\n  // TODO\n}\nconst [c, l, d] = (stdin || '0:4:prev').trim().split(':');\nconsole.log(moveTab(Number(c), Number(l), d));`,
            hint: '`(curr + 1) % len` on `"next"`, `(curr - 1 + len) % len` on `"prev"`.',
            testCases: [
              { input: '0:4:prev', expectedOutput: '3' },
              { input: '3:4:next', expectedOutput: '0' }
            ],
            solutionCode: `function moveTab(curr, len, dir) {\n  return dir === 'next' ? (curr + 1) % len : (curr - 1 + len) % len;\n}\nconst [c, l, d] = (stdin || '0:4:prev').trim().split(':');\nconsole.log(moveTab(Number(c), Number(l), d));`,
            solutionExplanation: 'Implements ARIA APG cyclic arrow navigation cleanly across Vue tablists.'
          },
          mcqs: [
            { q: 'Why do ARIA `[role="tablist"]` tabs set `:tabindex="i === active ? 0 : -1"` cleanly?', opts: ['Hides inactive tabs', 'Ensures Tab stops ONCE on the active tab instead of forcing 15 Tab presses across every tab item, using Arrow keys inside!', 'Changes CSS color', 'Skips `ref`'], ans: 1, exp: 'Canonical WAI-ARIA roving tabindex UX.' },
            { q: 'Vue keyboard template shortcut binding Arrow Right without page horizontal jitter?', opts: ['`@keypress`', '`@keydown.arrow-right.prevent="nextTab"`!', '`@click.right`', '`@input.right`'], ans: 1, exp: '`.prevent` stops unintended viewport scrolling cleanly.' },
            { q: 'Mandatory focus step when closing a `<Teleport>` modal in Vue?', opts: ['Scroll to bottom', 'Call `.focus()` back onto the original trigger button that opened the modal!', 'Reset router', 'Clear `localStorage`'], ans: 1, exp: 'Keeps keyboard users anchored seamlessly at their position.' },
            { q: 'Why bind `ref="firstBtn"` and focus cleanly inside `nextTick()` right after setting `isOpen.value = true`?', opts: ['CSS color', 'DOM inside `<Modal v-if="isOpen">` isn’t mounted synchronously until Vue flushes the tick—await `nextTick()` before `.focus()`!', 'Runs Pinia', 'Adds animations'], ans: 1, exp: 'Avoids calling `.focus()` on `null` template refs.' },
            { q: 'Which ARIA pairing links an error paragraph `<p id="err">` directly to an invalid `<input>` cleanly?', opts: ['`aria-label` alone', '`:aria-invalid="Boolean(err)"` + `:aria-describedby="err ? \'err\' : undefined"`!', '`tabindex="-1"`', '`role="presentation"`'], ans: 1, exp: 'Reads validation rule immediately upon focusing the field.' }
          ]
        },
        {
          id: 'vue-i18n-multilang',
          title: 'Internationalization (`vue-i18n`), Lazy Locale Chunks & Plurals',
          chapterTitle: 'Chapter 4: Scale & Reliability',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['useI18n Composition API', 'Lazy loading locale JSON dynamically', 'HTML dir + Intl number/date formatting', 'Avoiding missing key leaks'],
          shortSummary: 'Build scalable multilingual Vue apps by lazy-loading locale JSON bundles dynamically on language switch and using native `Intl` formatters for numbers and dates.',
          whyImportant: 'Importing all 15 language translation files statically in `main.ts` adds hundreds of unused KB onto initial page load!',
          realWorldUse: 'Multilingual SaaS dashboards, RTL/LTR locale switchers, and localized pricing.',
          explanation: [
            'Keep only the active fallback locale (`en`) eagerly bundled and dynamically `await import("./locales/${lang}.json")` strictly when switching languages!',
            'Use browser-built-in `Intl.NumberFormat(locale.value, { style: "currency", currency })` rather than brittle hand-written regex string concatenation.'
          ],
          howItWorks: '`i18n.global.setLocaleMessage(lang, msgs.default)` + updating `document.documentElement.lang = lang` and `.dir` synchronizes accessibility TTS and logical CSS seamlessly.',
          syntax: `const { t, n } = useI18n();\n// {{ t('tracks.count', { count: 68 }) }} + lazy locale import()`,
          keyRules: ['Lazy-load non-default locale JSON chunks via `import(...)` on demand.', 'Sync `document.documentElement.lang` (and `dir` for RTL) whenever `locale.value` switches.'],
          commonMistakes: ['Bundling 12 huge JSON translations synchronously inside `main.ts`.', 'Formatting currency strings manually as `"$" + price` ignoring European decimals/RTL order.'],
          terminology: [
            { term: 'Lazy Locale Chunk', definition: 'Dynamic `import()` fetching JSON translations only for the currently requested language.' },
            { term: 'Intl.NumberFormat', definition: 'Native JS API formatting currencies, decimals, and compact counts cleanly per active locale.' }
          ],
          code: `function formatLocalizedPrice(amount, locale, currency) {\n  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(amount);\n}\nconsole.log('us:', formatLocalizedPrice(19.5, 'en-US', 'USD'));\nconsole.log('de:', formatLocalizedPrice(19.5, 'de-DE', 'EUR'));`,
          expectedOutput: 'us: $19.50\nde: 19,50\u00a0€',
          lineByLine: [
            { line: 'new Intl.NumberFormat(...)', explanation: 'Formats currency placement and decimal separator natively with zero heavy dependencies!' }
          ],
          exercise: {
            title: 'Allow-Listed Dynamic Locale Loader Check',
            question: 'Validate requested `lang` strictly against `en,es,fr,ar` returning `"LOAD:" + lang + ":rtl"` for `"ar"`, `"LOAD:" + lang + ":ltr"` for others, or `"FALLBACK:en:ltr"` (`stdin`).',
            requirements: ['Allow-list locale before dynamic JSON import', 'Compute accurate `rtl` vs `ltr` text direction'],
            starterCode: `const ALLOWED = new Set(['en', 'es', 'fr', 'ar']);\nfunction loadLocaleConfig(lang) {\n  // TODO\n}\nconsole.log(loadLocaleConfig((stdin || 'ar').trim()));`,
            hint: 'Check `ALLOWED.has(lang)`, set dir `lang === "ar" ? "rtl" : "ltr"`.',
            testCases: [
              { input: 'ar', expectedOutput: 'LOAD:ar:rtl' },
              { input: 'es', expectedOutput: 'LOAD:es:ltr' },
              { input: 'bad', expectedOutput: 'FALLBACK:en:ltr' }
            ],
            solutionCode: `const ALLOWED = new Set(['en', 'es', 'fr', 'ar']);\nfunction loadLocaleConfig(lang) {\n  if (!ALLOWED.has(lang)) return 'FALLBACK:en:ltr';\n  return 'LOAD:' + lang + ':' + (lang === 'ar' ? 'rtl' : 'ltr');\n}\nconsole.log(loadLocaleConfig((stdin || 'ar').trim()));`,
            solutionExplanation: 'Combines safe locale allow-listing with accurate `<html dir>` synchronization.'
          },
          mcqs: [
            { q: 'Why load extra `es.json` / `ja.json` translations dynamically inside `setLocale(lang)` instead of importing all 15 JSONs at `main.ts` top?', opts: ['Required by CSS', 'Keeps initial JS bundle tiny—browsers only download the active user language chunk!', 'Stops typos', 'Enables Pinia'], ans: 1, exp: 'Dramatically reduces initial payload in global products.' },
            { q: 'Two HTML `<html ...>` attributes a `switchLocale("ar")` handler MUST update cleanly alongside Vue UI state?', opts: ['`class` & `id`', '`document.documentElement.lang = "ar"` AND `.dir = "rtl"`!', '`title` & `role`', '`data-v` & `tabindex`'], ans: 1, exp: 'Updates screen-reader speech accent AND CSS logical layout direction together.' },
            { q: 'Native zero-bundle JavaScript API formatting compact numbers (`1.2K`) and currencies accurately per locale?', opts: ['`Date.now()`', '`Intl.NumberFormat`!', '`JSON.stringify`', '`Math.round`'], ans: 1, exp: 'Ships built right into every modern browser cleanly.' },
            { q: 'How does `vue-i18n` render `0 items | 1 item | {count} items` cleanly cleanly per plural rule?', opts: ['3 nested `v-if`s', 'Pipe-delimited plural strings passed with count: `t("msg.items", count)`!', 'Regex loop', 'Pinia getter'], ans: 1, exp: 'Built-in pipe pluralization scales across counts cleanly.' },
            { q: 'Security trap if you translate strings containing user data using `<span v-html="t(\'welcome\', { name })">`?', opts: ['Slow load', 'Interpolation into `v-html` enables XSS if `name` contains `<script>`; always prefer scoped `<i18n-t>` slot components instead of `v-html`!', 'Wrong color', 'Skips SSR'], ans: 1, exp: '`<i18n-t>` interpolates real Vue slots safely without `v-html`!' }
          ]
        }
      ]
    },
    {
      id: 'vue-m5-projects-interview',
      title: 'Module 5: Projects & Senior Vue 3 Interview Prep',
      description: 'Senior Vue 3 interview prep plus Beginner, Intermediate, and Capstone Vue 3 reactive projects.',
      topics: [
        {
          id: 'vue-interview-prep',
          title: 'Top Vue 3 Interview Questions (ref vs reactive, computed vs watch, Pinia, SSR)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 25,
          subtopics: ['Proxy vs ref.value design', 'storeToRefs & Pinia getters', 'v-if vs v-for precedence shift', 'onCleanup & watchEffect async'],
          shortSummary: 'Synthesize deep Vue 3 architecture knowledge for frontend interviews: Proxy reactivity traps, lazy vs eager watchers, Pinia store destructuring, and SSR isolation.',
          whyImportant: 'Vue interviews target real-world debugging instincts rather than syntax memorization—explaining WHY destructuring `reactive()` breaks or why `toValue()` helps shines immediately.',
          realWorldUse: 'Senior Vue.js/Nuxt technical screens and architectural code reviews.',
          explanation: [
            'Contrast Vue 2 `Object.defineProperty` limitations (missed dynamic keys/array index sets) cleanly with Vue 3 ES `Proxy` handlers.',
            'Articulate clean lines between `computed()` (pure synchronous derivations), `watch()` (lazy explicit side effects with cleanup), and `effectScope()` (batch lifecycle teardown).'
          ],
          howItWorks: 'Trace reactive dependency tracking and `storeToRefs` extraction cleanly in deterministic code.',
          syntax: `// Interview mantra: ref() default -> computed() for derived -> watch(..., onCleanup) for async -> storeToRefs() for Pinia`,
          keyRules: ['Never mutate props directly or sync derived state via `watch()`.', 'Destructure Pinia state via `storeToRefs()` cleanly.'],
          commonMistakes: ['Saying Vue 3 needs `Vue.set()` (Vue 3 `Proxy` handles new keys & arrays natively!).'],
          terminology: [
            { term: 'ES Proxy Reactivity', definition: 'Vue 3 reactivity intercepting dynamic property adds, deletes, Map/Set, and arrays cleanly without `Vue.set`.' },
            { term: 'Patch Flags', definition: 'Compiler hints allowing Vue 3 runtime to skip unchanged static attributes during DOM patching.' }
          ],
          code: `function vueInterviewMatrix(topic) {\n  const map = {\n    destructurePinia: 'Use storeToRefs(store) for state/getters',\n    filterList: 'Use computed(), never v-if + v-for on same tag',\n    deepCloneProxy: 'Unwrap via toRaw() before structuredClone()'\n  };\n  return map[topic] || 'Use ref() + computed() cleanly';\n}\nconsole.log(vueInterviewMatrix('destructurePinia'));\nconsole.log(vueInterviewMatrix('deepCloneProxy'));`,
          expectedOutput: 'Use storeToRefs(store) for state/getters\nUnwrap via toRaw() before structuredClone()',
          lineByLine: [
            { line: 'vueInterviewMatrix(...)', explanation: 'Distills exact Vue 3 answers to the highest-frequency senior interview traps.' }
          ],
          exercise: {
            title: 'Vue Reactivity Remedy Matcher',
            question: 'Write `remedyFor(issue)` mapping `"staleDestructure"` -> `"toRefs"`, `"cloneCrash"` -> `"toRaw"`, `"piniaLoss"` -> `"storeToRefs"` (`stdin`).',
            requirements: ['Map exact Vue 3 reactivity trap to canonical API fix', 'Handle unknown keys with `"ref"`'],
            starterCode: `function remedyFor(issue) {\n  // TODO\n}\nconsole.log(remedyFor((stdin || 'piniaLoss').trim()));`,
            hint: 'Lookup map `{ staleDestructure: "toRefs", cloneCrash: "toRaw", piniaLoss: "storeToRefs" }`.',
            testCases: [
              { input: 'piniaLoss', expectedOutput: 'storeToRefs' },
              { input: 'cloneCrash', expectedOutput: 'toRaw' }
            ],
            solutionCode: `function remedyFor(issue) {\n  const m = { staleDestructure: 'toRefs', cloneCrash: 'toRaw', piniaLoss: 'storeToRefs' };\n  return m[issue] || 'ref';\n}\nconsole.log(remedyFor((stdin || 'piniaLoss').trim()));`,
            solutionExplanation: 'Tests instant recall of canonical Vue 3 Proxy reactivity remedies.'
          },
          mcqs: [
            { q: 'Why did Vue 3 drop Vue 2’s `Vue.set(obj, key, val)` completely?', opts: ['Deprecated arrays', 'Vue 3 uses native JavaScript ES6 `Proxy`, which intercepts added/deleted keys and array index mutations automatically!', 'Only JSON strings work', 'Moved to browser plugin'], ans: 1, exp: 'Full native Map/Set/object key detection.' },
            { q: 'What breaks inside Vue 3 templates when writing `<li v-for="i in items" v-if="i.active">`?', opts: ['Slow loops', '`v-if` runs BEFORE `v-for` in Vue 3, throwing a warning/error because `i` does not exist yet—filter via `computed()`!', 'Missing `.value`', 'Skips CSS'], ans: 1, exp: 'Inverse precedence change from Vue 2 -> Vue 3!' },
            { q: 'Destructuring `const { count, double, inc } = useCounterStore()`: what needs `storeToRefs`?', opts: ['`inc` action only', '`count` and `double` (state & getters) need `storeToRefs`, while `inc` action destructures directly!', 'Everything', 'Nothing'], ans: 1, exp: 'Wrapping actions in `storeToRefs` is unnecessary.' },
            { q: 'How does Vue 3.4 `defineModel()` simplify custom `<Input />` components cleanly?', opts: ['Deletes DOM', 'Replaces manual `modelValue` prop + `update:modelValue` emit wiring cleanly with one writable `ref`!', 'Adds CSS reset', 'Skips types'], ans: 1, exp: 'Crisp single-line custom input ergonomics.' },
            { q: 'If `watchEffect` fetches asynchronously BEFORE reading `userId.value`, what breaks?', opts: ['Syntax error', 'Reactivity after `await` is NOT tracked—read `userId.value` synchronously at top BEFORE `await`!', 'CORS failure', 'Pinia lock'], ans: 1, exp: 'Or explicitly pass `watch(userId, ...)` cleanly!' }
          ]
        },
        {
          id: 'vue-project-beginner',
          title: 'Project 1 (Beginner): Computed Invoice & Directive Filter Board',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 25,
          subtopics: ['Reactive ref() items list', 'Pure computed() filter + tax total', 'Zero v-if/v-for collisions'],
          shortSummary: 'Build the reactive invoice line-item engine computing active filtered items, subtotal, and rounded tax via pure Vue `computed()` rules.',
          whyImportant: 'Prevents `v-if` inside `v-for` bugs and keeps tax/subtotal math derived cleanly from canonical state.',
          realWorldUse: 'Quote generators, cart drawers, and invoice previews.',
          explanation: ['Derive active items first cleanly, then compute subtotal + tax deterministically.'],
          howItWorks: 'Filters lines cleanly and sums reactive line values.',
          syntax: `const total = computed(() => active.value.reduce((s, r) => s + r.price, 0));`,
          keyRules: ['Keep item filter logic cleanly in computed getters rather than `v-for` + `v-if`.', 'Always key rendered rows cleanly by stable ID.'],
          commonMistakes: ['Forgetting to round monetary totals deterministically or mutating source rows during filter.'],
          terminology: [{ term: 'Derived Pipeline', definition: 'Chaining computed getters (`activeLines -> subtotal -> totalWithTax`).' }],
          code: `function computeInvoice(lines, taxPct) {\n  const active = lines.filter((l) => l.active);\n  const sub = active.reduce((s, l) => s + l.price, 0);\n  return { count: active.length, total: Math.round(sub * (1 + taxPct / 100)) };\n}\nconsole.log(JSON.stringify(computeInvoice([{ active: true, price: 100 }, { active: false, price: 50 }], 10)));`,
          expectedOutput: '{"count":1,"total":110}',
          lineByLine: [
            { line: 'lines.filter((l) => l.active)', explanation: 'Pre-filters cleanly just like `computed(() => lines.value.filter(...))`.' }
          ],
          exercise: {
            title: 'Active Invoice Total Calculator',
            question: 'Read `activePrices` + `tax` from `stdin` (`100,50|10` -> `165`) and return rounded net invoice.',
            requirements: ['Sum comma-separated prices cleanly', 'Apply percentage tax rounded neatly'],
            starterCode: `function calcInv(prices, tax) {\n  // TODO\n}\nconst [p, t] = (stdin || '100,50|10').trim().split('|');\nconsole.log(calcInv(p.split(',').map(Number), Number(t)));`,
            hint: 'Sum prices `sub`, return `Math.round(sub * (1 + tax / 100))`.',
            testCases: [
              { input: '100,50|10', expectedOutput: '165' }
            ],
            solutionCode: `function calcInv(prices, tax) {\n  const sub = prices.reduce((a, b) => a + b, 0);\n  return Math.round(sub * (1 + tax / 100));\n}\nconst [p, t] = (stdin || '100,50|10').trim().split('|');\nconsole.log(calcInv(p.split(',').map(Number), Number(t)));`,
            solutionExplanation: 'Models chained pure computed getters cleanly.'
          },
          mcqs: [
            { q: 'Why filter `active` rows in `computed()` rather than `v-for="x in rows" v-if="x.active"`?', opts: ['Looks prettier', '`v-if` runs ahead of `v-for` in Vue 3 and errors on undefined loop vars!', 'Saves DOM keys', 'Avoids `:key`'], ans: 1, exp: 'Computed pre-filtering is faster and valid Vue 3.' },
            { q: 'How do you access reactive script `count = ref(0)` cleanly in `<template>`?', opts: ['`{{ count.value }}`', '`{{ count }}` (auto-unwrapped cleanly)!', '`{{ $count }}`', '`{{ *count }}`'], ans: 1, exp: 'Templates automatically unwrap top-level refs.' },
            { q: 'Which directive modifier keeps text notes trimmed cleanly on edit?', opts: ['`.lazy` only', '`v-model.trim`!', '`.stop`', '`.prevent`'], ans: 1, exp: 'Trims leading/trailing spaces smoothly.' },
            { q: 'When clicking `<button @click="remove(item.id)">`, what prevents duplicate index shifts after deletion?', opts: ['Remove CSS', 'Stable unique `:key="item.id"` on the `v-for` element!', 'Add `v-show`', 'Reload route'], ans: 1, exp: 'Never use array indices as keys on mutable rows.' },
            { q: 'Why derive `totalWithTax` via `computed()` instead of putting `totalWithTax = ref(0)` + `watch`?', opts: ['Uses less CSS', 'Avoids stale sync bugs and runs lazily strictly when inputs change!', 'Needed for Pinia', 'Skips HMR'], ans: 1, exp: 'Derived UI values belong in `computed()`.' }
          ]
        },
        {
          id: 'vue-project-intermediate',
          title: 'Project 2 (Intermediate): `useDebouncedSearch` Composable with `AbortController`',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 30,
          subtopics: ['toValue() flexible input', 'Watcher onCleanup cancellation', 'Non-AbortError status handling'],
          shortSummary: 'Build a reusable Vue `useDebouncedSearch` composable accepting raw strings, refs, or getters via `toValue()` and cancelling superseded queries with `AbortController`.',
          whyImportant: 'Typeahead search bars are one of the most common race-condition and memory-leak sources in frontend apps.',
          realWorldUse: 'Catalog command palettes, user pickers, and searchable docs.',
          explanation: ['Unwrap dynamic query sources uniformly with `toValue()`, cancel old timers/fetches via `onCleanup`, and suppress intentional `AbortError` catches cleanly.'],
          howItWorks: 'Simulates successive query bursts where only the newest un-aborted non-empty term survives cleanly.',
          syntax: `watch(() => toValue(querySource), (q, _prev, onCleanup) => { ... onCleanup(() => ac.abort()); });`,
          keyRules: ['Always clear timeout AND abort fetch inside `onCleanup`.', 'Suppress `AbortError` so typing fast never flashes error banners.'],
          commonMistakes: ['Leaving timers active after component scope stops (`onScopeDispose`).'],
          terminology: [{ term: 'Race-Free Composable', definition: 'Vue composable guaranteeing only latest uncancelled async response mutates UI state.' }],
          code: `function runSearchBurst(queries) {\n  const normalized = queries.map((q) => (typeof q === 'function' ? q() : q).trim()).filter(Boolean);\n  return normalized.length ? 'committed:' + normalized[normalized.length - 1] : 'idle';\n}\nconsole.log(runSearchBurst(['', () => 'vu', () => 'vue pinia']));`,
          expectedOutput: 'committed:vue pinia',
          lineByLine: [
            { line: "typeof q === 'function' ? q() : q", explanation: 'Accepts `toValue`-style reactive getters uniformly.' },
            { line: 'normalized[normalized.length - 1]', explanation: 'Commits strictly the latest active non-cancelled query.' }
          ],
          exercise: {
            title: 'Composable Query Burst Resolver',
            question: 'Given comma-separated query burst from `stdin` (`v,vu,vue`), ignore blanks and output `"winner:" + lastNonEmpty` (or `"idle"`).',
            requirements: ['Trim whitespace cleanly before picking final winner', 'Output `"idle"` if all entries blank'],
            starterCode: `function burstWinner(raw) {\n  // TODO\n}\nconsole.log(burstWinner((stdin || 'v,vu,vue').trim()));`,
            hint: 'Filter trimmed non-empty parts and return the last one cleanly.',
            testCases: [
              { input: 'v,vu,vue', expectedOutput: 'winner:vue' },
              { input: ' , ', expectedOutput: 'idle' }
            ],
            solutionCode: `function burstWinner(raw) {\n  const valid = raw.split(',').map((s) => s.trim()).filter(Boolean);\n  return valid.length ? 'winner:' + valid[valid.length - 1] : 'idle';\n}\nconsole.log(burstWinner((stdin || 'v,vu,vue').trim()));`,
            solutionExplanation: 'Ensures fast superseded bursts never overwrite latest query results.'
          },
          mcqs: [
            { q: 'Why normalize composable URL/query inputs using Vue 3.3 `toValue(source)`?', opts: ['Shorter JS', 'Accepts plain strings, `ref()`s, AND `() => expr` getters with one unified API!', 'Compresses HTML', 'Removes Pinia'], ans: 1, exp: 'Maximum ergonomic flexibility for composable callers.' },
            { q: 'What MUST happen inside `watch(..., (q, prev, onCleanup) => ...)` before launching a new debounced fetch?', opts: ['Call `location.reload()`', 'Register `onCleanup(() => { clearTimeout(t); ac.abort(); })` cleanly!', 'Mutate props', 'Skip errors'], ans: 1, exp: 'Cancels both pending timers AND in-flight network requests automatically.' },
            { q: 'What error type should your `.catch(err)` handler ignore cleanly when `ac.abort()` fires?', opts: ['`TypeError`', '`err.name === "AbortError"`!', '`RangeError`', '`HTTP 500`'], ans: 1, exp: 'Intentional abort should never show a red failure toast.' },
            { q: 'Why call `onScopeDispose` inside composables used across Pinia setup stores?', opts: ['Faster CSS', 'Works cleanly both in components AND detached Pinia/worker `effectScope`s!', 'Adds dark mode', 'Skips `:key`'], ans: 1, exp: 'Component-independent cleanup safety.' },
            { q: 'Why trim input strings before hitting search APIs (`!q.trim()`)?', opts: ['Smaller cookies', 'Prevents wasted backend queries on pure whitespace inputs and resets smoothly cleanly!', 'Saves DOM nodes', 'Fix XSS'], ans: 1, exp: 'Cleaner UX and lower backend load.' }
          ]
        },
        {
          id: 'vue-project-capstone',
          title: 'Project 3 (Capstone): Pinia Workspace + Router Guard + `<KeepAlive>` Tab Engine',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 35,
          subtopics: ['Pinia storeToRefs + protected routes', 'LRU <KeepAlive> editor tab pool', 'Safe toRaw export snapshot'],
          shortSummary: 'Combine a Pinia auth/workspace store (`storeToRefs`), route meta access guards, bounded LRU `<KeepAlive :max="3">` tab pool, and `toRaw()` export cleanly.',
          whyImportant: 'Ties Vue Router, Pinia, KeepAlive caching, and Proxy unwrapping into one real multi-tab workspace architecture.',
          realWorldUse: 'Multi-file IDEs, analytics studios, and authenticated admin dashboards.',
          explanation: ['Enforce router `requiresAuth` guards cleanly, cap KeepAlive tab RAM strictly with LRU, and unwrap reactive store rows safely for JSON/worker export.'],
          howItWorks: 'Simulates authenticated routing -> LRU tab retention -> raw export serialization in sequence.',
          syntax: `// Guard auth -> Update Pinia via action -> Cap KeepAlive tabs (:max="3") -> Export via toRaw()`,
          keyRules: ['Never export/structuredClone raw Vue Proxies—unwrap via `toRaw()`.', 'Always cap `<KeepAlive :max="N">` in multi-tab workspaces.'],
          commonMistakes: ['Omitting `storeToRefs` or forgetting `:max` cap on unbounded tab bars.'],
          terminology: [{ term: 'Workspace Tab Pool', definition: 'Bounded `<KeepAlive>` LRU cache retaining draft scroll & form state across recent tabs.' }],
          code: `function runWorkspaceStep({ authed, tabsVisited, maxKeep }) {\n  if (!authed) return { status: 401, redirect: '/login' };\n  const cache = [];\n  for (const t of tabsVisited) {\n    const i = cache.indexOf(t);\n    if (i !== -1) cache.splice(i, 1);\n    cache.push(t);\n    if (cache.length > maxKeep) cache.shift();\n  }\n  return { status: 200, cachedTabs: cache, exportSafe: true };\n}\nconsole.log(JSON.stringify(runWorkspaceStep({ authed: true, tabsVisited: ['code', 'docs', 'quiz', 'notes'], maxKeep: 3 })));`,
          expectedOutput: '{"status":200,"cachedTabs":["docs","quiz","notes"],"exportSafe":true}',
          lineByLine: [
            { line: 'if (!authed) return { status: 401', explanation: 'Enforces Vue Router guard ahead of workspace view activation.' },
            { line: 'if (cache.length > maxKeep) cache.shift()', explanation: 'Keeps active `<KeepAlive :max="3">` cache bounded smoothly.' }
          ],
          exercise: {
            title: 'Authenticated Tab Pool & Redirect Gate',
            question: 'Read `authed|t1,t2,t3,t4` from `stdin`: if `authed !== "true"` print `"/login"`, else print final 2 surviving LRU KeepAlive tabs joined by `,` (`true|a,b,c,a` -> `c,a`).',
            requirements: ['Enforce auth redirect first cleanly', 'Maintain LRU eviction with max size `2`'],
            starterCode: `function workspaceGate(authed, tabs) {\n  // TODO\n}\nconst [ok, raw] = (stdin || 'true|a,b,c,a').trim().split('|');\nconsole.log(workspaceGate(ok === 'true', raw.split(',')));`,
            hint: 'Return `"/login"` if `!authed`; else slide max-2 LRU array cleanly and join with `","`.',
            testCases: [
              { input: 'false|a,b', expectedOutput: '/login' },
              { input: 'true|a,b,c,a', expectedOutput: 'c,a' }
            ],
            solutionCode: `function workspaceGate(authed, tabs) {\n  if (!authed) return '/login';\n  const c = [];\n  for (const t of tabs) {\n    const idx = c.indexOf(t);\n    if (idx !== -1) c.splice(idx, 1);\n    c.push(t);\n    if (c.length > 2) c.shift();\n  }\n  return c.join(',');\n}\nconst [ok, raw] = (stdin || 'true|a,b,c,a').trim().split('|');\nconsole.log(workspaceGate(ok === 'true', raw.split(',')));`,
            solutionExplanation: 'Combines authenticated route gating cleanly with bounded KeepAlive tab caching.'
          },
          mcqs: [
            { q: 'Why does the Capstone workspace unwrap store rows with `toRaw()` right before calling `worker.postMessage` / `structuredClone`?', opts: ['Smaller font', 'Native browser `structuredClone` crashes with `DataCloneError` on Vue JS Proxies unless unwrapped via `toRaw()`!', 'Required for CSS', 'Faster Router'], ans: 1, exp: 'Mandatory whenever crossing Web Worker or structured-clone boundaries.' },
            { q: 'When switching back to a previously opened `<KeepAlive>` tab, which hook refreshes live server badge counts?', opts: ['`onMounted`', '`onActivated()`!', '`onBeforeCreate`', '`setup`'], ans: 1, exp: '`onActivated` fires on every cached tab resume cleanly.' },
            { q: 'How do components read reactive Pinia store `activeTab` cleanly via destructuring?', opts: ['`const { activeTab } = useWorkspace()`', '`const { activeTab } = storeToRefs(useWorkspace())`!', '`reactive(useWorkspace)`', '`inject`'], ans: 1, exp: 'Keeps destructured state reactive.' },
            { q: 'Why enforce `:max="3"` on the `<KeepAlive>` wrapper around multi-tab IDE panels?', opts: ['Fixes HTML bugs', 'Caps cached VNode DOM memory cleanly via LRU eviction when users open 20 tabs!', 'Required for TS', 'Hides scrollbars'], ans: 1, exp: 'Prevents unbounded memory growth.' },
            { q: 'Which Vue Router guard return redirects guests hitting protected `/workspace` routes cleanly without legacy `next()` mistakes?', opts: ['`window.open`', 'Returning `"/login"` (or `{ name: "login" }`) directly from `router.beforeEach`!', '`return false` silently', 'Calling `app.unmount()`'], ans: 1, exp: 'Clean declarative Promise/return guard in Vue Router 4.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'vue-proj-invoice',
      title: 'Project 1: Pure `computed()` Invoice & Tax Calculator Engine',
      difficulty: 'Beginner',
      languageLabel: 'JavaScript',
      overview: 'Model reactive invoice line-item filtering and net tax derivations purely via Vue `computed()` chains without `v-if` + `v-for` collisions.',
      objectives: ['Filter active lines purely before template iteration', 'Derive rounded tax and totals safely'],
      requiredConcepts: ['computed() derivation', 'Keyed v-for lists', 'v-model modifiers'],
      steps: ['Filter active invoice rows cleanly', 'Reduce line subtotal deterministically', 'Compute tax-inclusive rounded final amount'],
      sourceCode: `function invoiceSummary(lines, taxPct) {\n  const active = lines.filter((l) => l.active);\n  const sub = active.reduce((s, l) => s + l.price * l.qty, 0);\n  return { count: active.length, total: Math.round(sub * (1 + taxPct / 100)) };\n}\nconsole.log(JSON.stringify(invoiceSummary([{ active: true, price: 40, qty: 2 }], 10)));`,
      expectedResult: '{"count":1,"total":88}',
      explanation: 'Eliminates duplicated `watch`-synced totals completely.',
      extensions: ['Support currency `.number` / `.trim` line inputs', 'Expose scoped slot formatter per row']
    },
    {
      id: 'vue-proj-composable',
      title: 'Project 2: Race-Free `useDebouncedSearch` Composable with `toValue`',
      difficulty: 'Intermediate',
      languageLabel: 'JavaScript',
      overview: 'Build a reusable composable accepting raw strings, `ref()`, or getter callbacks via `toValue()` while aborting stale flights cleanly.',
      objectives: ['Unwrap flexible `MaybeRefOrGetter` queries uniformly', 'Cancel outdated queries and suppress `AbortError` cleanly'],
      requiredConcepts: ['toValue()', 'watch onCleanup', 'AbortError suppression'],
      steps: ['Resolve input uniformly via `toValue`', 'Register cleanup cancel hook before fetching', 'Ignore benign abort cancellations in catch handlers'],
      sourceCode: `function resolveInput(x) { return typeof x === 'function' ? x() : x && 'value' in x ? x.value : x; }\nconsole.log(JSON.stringify({ q: resolveInput(() => 'vue3'), ignoredAbort: true }));`,
      expectedResult: '{"q":"vue3","ignoredAbort":true}',
      explanation: 'Prevents stale response flickers across rapid user inputs.',
      extensions: ['Track recent query LRU cache', 'Add `onScopeDispose` support for Pinia usage']
    },
    {
      id: 'vue-proj-workspace',
      title: 'Project 3: Pinia Authenticated Workspace & Bounded `<KeepAlive>` Tabs',
      difficulty: 'Advanced',
      languageLabel: 'JavaScript',
      overview: 'Combine Vue Router auth metadata guards, Pinia `storeToRefs` state access, LRU `<KeepAlive :max="3">`, and `toRaw()` export clones.',
      objectives: ['Enforce route guard redirects before workspace render', 'Cap cached tab VNodes cleanly with LRU eviction'],
      requiredConcepts: ['Pinia storeToRefs', 'Router beforeEach', 'KeepAlive LRU & toRaw'],
      steps: ['Evaluate `requiresAuth` session gate', 'Update LRU tab pool bounded by `max`', 'Unwrap proxies via `toRaw()` safely on export'],
      sourceCode: `function stepWorkspace(authed, tabs, max = 2) {\n  if (!authed) return { redirect: '/login' };\n  const c = [];\n  for (const t of tabs) { const i = c.indexOf(t); if (i !== -1) c.splice(i, 1); c.push(t); if (c.length > max) c.shift(); }\n  return { ok: true, cached: c };\n}\nconsole.log(JSON.stringify(stepWorkspace(true, ['code', 'preview', 'quiz'], 2)));`,
      expectedResult: '{"ok":true,"cached":["preview","quiz"]}',
      explanation: 'Bridges multi-tab workspace ergonomics cleanly with bounded memory and auth safety.',
      extensions: ['Emit `onActivated` telemetry timestamps', 'Configure lazy dynamic `import()` per heavy tab']
    }
  ]
};
