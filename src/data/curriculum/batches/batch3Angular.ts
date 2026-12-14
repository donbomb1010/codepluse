import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch3AngularCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('TypeScript', 'ts', [
    {
      id: 'ng-m1-signals-templates',
      title: 'Module 1: Standalone Architecture, Signals & Modern Control Flow',
      description: 'Master standalone components, fine-grained signal/computed/effect reactivity, built-in @if/@for/@defer control flow, and signal inputs/outputs.',
      topics: [
        {
          id: 'ng-signals-di',
          title: 'Signals (`signal`, `computed`, `effect`) & `inject()` DI Architecture',
          chapterTitle: 'Chapter 1: Modern Angular Core',
          difficulty: 'Beginner',
          estimatedMinutes: 20,
          subtopics: ['Fine-grained signal() updates', 'Pure cached computed() graphs', 'Functional inject() DI', 'Standalone root-provided services'],
          shortSummary: 'Declare reactive state cleanly with `signal()`, derive memoized values via `computed()`, and acquire singleton services via tree-shakeable `inject(Service)`.',
          whyImportant: 'Modern Angular replaces heavy NgModules and Zone.js guesswork with explicit Signals and concise `inject()` dependency injection.',
          realWorldUse: 'Enterprise dashboards, live filterable grids, and shared auth/store services.',
          explanation: [
            '`signal(initial)` notifies Angular precisely which bindings changed via `.set()` or `.update(prev => ...)`—enabling zoneless performance.',
            'Calling `inject(HttpClient)` cleanly inside field initializers (injection context) strips giant constructor parameter lists while keeping strict TypeScript safety.'
          ],
          howItWorks: '`computed(() => count() * 2)` builds a glitch-free lazy dependency graph that recalculates ONLY when read source signals mutate.',
          syntax: `readonly count = signal(1);\nreadonly doubled = computed(() => this.count() * 2);\nprivate api = inject(ApiService);`,
          keyRules: ['Keep `computed()` pure with zero signal writes inside.', 'Call `inject()` cleanly inside field initializers or constructors (injection context), never inside async callbacks!'],
          commonMistakes: ['Mutating arrays directly inside a signal without `.update(arr => [...arr, item])` breaks equality detection cleanly.', 'Using `effect()` to sync state into another `signal` instead of computing via `computed()` or `linkedSignal()`.'],
          terminology: [
            { term: 'Signal', definition: 'Synchronous reactive wrapper notifying Angular consumers cleanly on `.set()` or `.update()`.' },
            { term: 'inject()', definition: 'Functional Angular Dependency Injection getter usable inside class fields, route guards, and helper functions.' }
          ],
          code: `function createSignal(initial: number) {\n  let val = initial;\n  return {\n    get() { return val; },\n    set(next: number) { val = next; },\n    update(fn: any) { val = fn(val); }\n  };\n}\nconst count = createSignal(2);\nconst doubled = () => count.get() * 2;\ncount.update((c) => c + 3);\nconsole.log('count:', count.get(), 'computed doubled:', doubled());`,
          expectedOutput: 'count: 5 computed doubled: 10',
          lineByLine: [
            { line: 'count.update((c) => c + 3)', explanation: 'Produces next immutable count value from previous snapshot cleanly.' },
            { line: 'doubled()', explanation: 'Derives clean reactive expression with zero state duplication.' }
          ],
          exercise: {
            title: 'Immutable Signal Array Updater',
            question: 'Write `appendItem(list, next)` returning `[...list, next]` cleanly without mutating original array (`stdin`: `a,b|c`).',
            requirements: ['Return fresh array copy via `.update` pattern', 'Verify original array length stays untouched'],
            starterCode: `function appendItem(list: string[], next: string): string[] {\n  // TODO\n}\nconst [raw, nxt] = (stdin || 'a,b|c').trim().split('|');\nconst orig = raw.split(',');\nconsole.log(appendItem(orig, nxt).join(','), 'origLen=' + orig.length);`,
            hint: 'Return `[...list, next]`.',
            testCases: [
              { input: 'a,b|c', expectedOutput: 'a,b,c origLen=2' }
            ],
            solutionCode: `function appendItem(list: string[], next: string): string[] {\n  return [...list, next];\n}\nconst [raw, nxt] = (stdin || 'a,b|c').trim().split('|');\nconst orig = raw.split(',');\nconsole.log(appendItem(orig, nxt).join(','), 'origLen=' + orig.length);`,
            solutionExplanation: 'Preserves Angular Signal `Object.is` reference-change notification reliably.'
          },
          mcqs: [
            { q: 'Why does `items.update(arr => { arr.push("x"); return arr; })` FAIL to trigger Angular Signal updates?', opts: ['Syntax bug', 'Mutating in place returns the exact SAME array reference (`Object.is(prev, next) === true`), so Angular skips notifications—return `[...arr, "x"]`!', 'Needs NgModule', 'Blocked CSS'], ans: 1, exp: 'Signals check reference equality cleanly by default.' },
            { q: 'Primary advantage of `@Injectable({ providedIn: "root" })` over listing services manually in module `providers`?', opts: ['No types', 'Enables automatic tree-shaking—unused root services never enter the final browser JS bundle!', 'Disables HTTP', 'Forces single thread'], ans: 1, exp: 'Clean zero-boilerplate singleton DI.' },
            { q: 'Where does calling `inject(Router)` throw `NG0203: inject() must be called from an injection context`?', opts: ['Class field initializer', 'Inside an `ngOnInit` callback, `setTimeout`, or `(click)` handler!', 'Functional route guard', 'Constructor'], ans: 1, exp: 'Assign `private router = inject(Router)` cleanly at class field initialization.' },
            { q: 'What Angular replacement for `effect()` avoids writing into another `signal` when a local selection should reset whenever parent source changes?', opts: ['`Zone.js`', '`linkedSignal(() => source()[0])` cleanly (writable signal resetting automatically when `source` updates)!', '`ngDoCheck`', '`Subject`'], ans: 1, exp: 'Angular v19 `linkedSignal` eliminates anti-pattern `allowSignalWrites` effects cleanly!' },
            { q: 'Why prefer Standalone Components (`standalone: true` default in Angular v19+) over legacy `NgModule` declarations?', opts: ['Removes TypeScript', 'Direct per-component `imports` clarify dependencies, simplify lazy routing, and strip boilerplate!', 'Disables forms', 'Slower build'], ans: 1, exp: 'Every modern Angular app boots via `bootstrapApplication()` without `AppModule`.' }
          ]
        },
        {
          id: 'ng-control-flow',
          title: 'Modern Control Flow: `@if`, `@for (...; track ...)`, `@switch` & `@defer`',
          chapterTitle: 'Chapter 1: Modern Angular Core',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['Built-in @if / @else if', 'Mandatory track item.id in @for', '@empty clean fallback', 'Lazy viewport @defer blocks'],
          shortSummary: 'Replace verbose `*ngIf`/`*ngFor` structural directives with Angular built-in `@if`, mandatory `track`-keyed `@for`, `@empty`, and zero-boilerplate `@defer` lazy blocks.',
          whyImportant: 'Angular enforces `track` in EVERY `@for` block at compile time—preventing entire list DOM destruction bugs caused by forgetting `trackBy`!',
          realWorldUse: 'Filterable tables, empty-state cards (`@empty`), and `@defer (on viewport)` below-the-fold heavy widgets.',
          explanation: [
            '`@for (row of rows(); track row.id) { ... } @empty { <p>No matches</p> }` removes `CommonModule` imports and built-in array diff glitches.',
            '`@defer (on viewport) { <HeavyChart /> } @placeholder { <ChartSkeleton /> }` compiles `HeavyChart` automatically into a lazy JS chunk loaded only when scrolled into view!'
          ],
          howItWorks: 'During `@for` updates, Angular matches VNodes by the `track` expression; `@defer` requires the target component to be Standalone and NOT eagerly referenced elsewhere in the file!',
          syntax: `@for (trackItem of tracks(); track trackItem.id) {\n  <Row [item]="trackItem" />\n} @empty {\n  <EmptyCard />\n}`,
          keyRules: ['Always use a unique stable `item.id` in `track`, reserving `$index` only for static immutable primitive lists.', 'Keep `@defer` component classes standalone and free of eager static constructor/pipe usages so Webpack/esbuild actually splits the chunk!'],
          commonMistakes: ['Writing `track $index` on reorderable/deletable rows causes component state scramble!', 'Calling `track row` (the whole object reference!) triggers full DOM recreation whenever immutable API fetches allocate new object wrappers!'],
          terminology: [
            { term: '@for ... track', definition: 'Built-in Angular template loop with mandatory compile-time key identity expression.' },
            { term: '@defer Block', definition: 'Declarative Angular chunk-splitting wrapper deferring JS downloads cleanly via `on viewport` / `on interaction`.' }
          ],
          code: `function diffTrackedRows(prevIdsList: string[], nextIdsList: string[]): string[] {\n  const prevIds = new Set(prevIdsList);\n  return nextIdsList.map((id) => (prevIds.has(id) ? 'REUSE:' : 'MOUNT:') + id);\n}\nconsole.log(JSON.stringify(diffTrackedRows(['t1'], ['t1', 't2'])));`,
          expectedOutput: '["REUSE:t1","MOUNT:t2"]',
          lineByLine: [
            { line: 'prevIds.has(r.id)', explanation: 'Models Angular `@for (...; track r.id)` reusing matching DOM nodes cleanly.' }
          ],
          exercise: {
            title: 'Defer & Track Audit Evaluator',
            question: 'Return `"WARN_OBJ_TRACK"` if `expr === "track item"`, `"WARN_INDEX"` for `"track $index"` on dynamic arrays, else `"OK_ID"` (`stdin`).',
            requirements: ['Flag both object-identity and mutable `$index` tracking traps', 'Read `expr` cleanly from `stdin`'],
            starterCode: `function auditTrackExpr(expr: string): string {\n  // TODO\n}\nconsole.log(auditTrackExpr((stdin || 'track item.id').trim()));`,
            hint: 'Return `"WARN_OBJ_TRACK"` for `"track item"`, `"WARN_INDEX"` for `"track $index"`, else `"OK_ID"`.',
            testCases: [
              { input: 'track item', expectedOutput: 'WARN_OBJ_TRACK' },
              { input: 'track item.id', expectedOutput: 'OK_ID' }
            ],
            solutionCode: `function auditTrackExpr(expr: string): string {\n  if (expr === 'track item') return 'WARN_OBJ_TRACK';\n  if (expr === 'track $index') return 'WARN_INDEX';\n  return 'OK_ID';\n}\nconsole.log(auditTrackExpr((stdin || 'track item.id').trim()));`,
            solutionExplanation: 'Prevents unnecessary DOM re-creation when immutable JSON arrays replace object references.'
          },
          mcqs: [
            { q: 'Why does `@for (u of users(); track u)` still recreate DOM elements when HTTP fetches return fresh JSON arrays with identical IDs?', opts: ['Missing `CommonModule`', '`u` compares object reference equality (`!==` on new API objects)—always `track u.id` instead!', 'Disabled Signals', 'Bad CSS'], ans: 1, exp: 'Track primitive unique IDs cleanly (`track u.id`).' },
            { q: 'Why does `<HeavyChart />` fail to split into a lazy JS chunk inside `@defer (on viewport)` if imported in an `Array` or decorator reference above?', opts: ['Bug in CLI', 'If another eager template or `ViewChild` static query references `HeavyChart` outside `@defer`, the bundler must bundle it eagerly!', 'Too many lines', 'Wrong extension'], ans: 1, exp: 'Ensure deferred components appear solely inside `@defer` trees.' },
            { q: 'Clean template improvement replacing `*ngIf="rows.length === 0"` boilerplate below `@for`?', opts: ['`<ng-template>`', '`@empty { <p>No results</p> }` directly attached right after `@for`!', '`@switch`', 'CSS `:empty`'], ans: 1, exp: 'Readable zero-import empty state built directly into `@for`.' },
            { q: 'What extra benefit does `@if (user(); as u)` give inside Angular templates?', opts: ['Loops array', 'Narrows away `null`/`undefined` cleanly into strongly-typed non-null `u` inside the block!', 'Runs SSR only', 'Caches HTTP'], ans: 1, exp: 'Eliminates repetitive safe-navigation `?.` clutter cleanly.' },
            { q: 'Which `@defer` sub-block prevents spinner flashes on super-fast 10ms cached chunk loads?', opts: ['`@error`', '`@loading (after 100ms; minimum 300ms)`!', '`@placeholder`', '`@empty`'], ans: 1, exp: 'Delays spinner mount slightly so fast loads feel instant cleanly.' }
          ]
        },
        {
          id: 'ng-inputs-outputs',
          title: 'Signal `input()`, `model()`, `output()` & ChangeDetection OnPush',
          chapterTitle: 'Chapter 1: Modern Angular Core',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['Signal input.required<T>()', 'Two-way model() signal', 'Type-safe output() emitters', 'OnPush & zoneless readiness'],
          shortSummary: 'Replace legacy `@Input()` decorators and `ngOnChanges` switches cleanly with reactive `input()`, two-way `model()`, `output()`, and `ChangeDetectionStrategy.OnPush`.',
          whyImportant: 'Derived values from Signal `input()` work straight inside `computed(() => ...)`—deleting verbose `ngOnChanges(SimpleChanges)` boilerplate completely!',
          realWorldUse: 'Shared button/input libraries, filter drawers, and zoneless enterprise dashboards.',
          explanation: [
            '`title = input.required<string>()` enforces missing required attributes at compile time cleanly inside Angular templates.',
            'Enable `changeDetection: ChangeDetectionStrategy.OnPush` on every modern component (paired cleanly with Signals or `async` pipes) for effortless zoneless readiness.'
          ],
          howItWorks: 'Whenever a Signal bound into a template updates, Angular marks strictly that view tree dirty locally—even under `OnPush` and Zoneless CD!',
          syntax: `readonly count = model(0);\nreadonly query = input<string>('');\nreadonly doubleQuery = computed(() => this.query().repeat(2));`,
          keyRules: ['Prefer Signal `input()` / `output()` / `model()` over decorator `@Input()` / `@Output()`.', 'Pair `ChangeDetectionStrategy.OnPush` consistently with Signals/RxJS `async`.'],
          commonMistakes: ['Calling `OnPush` inside legacy components that mutate plain non-signal array properties directly without `.markForCheck()` or Signals.', 'Reading `this.user()` BEFORE noticing optional `input<User>()` can be `undefined`.'],
          terminology: [
            { term: 'input.required()', definition: 'Compile-time checked Angular signal input guaranteeing parent callers supply the binding.' },
            { term: 'OnPush Strategy', definition: 'Change detection mode re-checking subtrees strictly on signal reads, input updates, async pipes, or template DOM events.' }
          ],
          code: `function nextModelValue(prev: number, delta: number, clampMin = 0): number {\n  return Math.max(clampMin, prev + delta);\n}\nlet modelCount = 3;\nmodelCount = nextModelValue(modelCount, -5);\nconsole.log('clamped model count:', modelCount);`,
          expectedOutput: 'clamped model count: 0',
          lineByLine: [
            { line: 'Math.max(clampMin, prev + delta)', explanation: 'Mirrors clean bounds guard on a writable two-way `model()` stepper.' }
          ],
          exercise: {
            title: 'Signal Transform Helper (`booleanAttribute` / `trim`)',
            question: 'Write `boolAttr(val)` matching Angular `booleanAttribute`: `true` for `"true"` or `""` (bare HTML attribute `<comp disabled />`), `false` for `"false"` (`stdin`).',
            requirements: ['Convert empty string HTML boolean attr `""` to `true`', 'Convert `"false"` cleanly to `false`'],
            starterCode: `function boolAttr(val: string): boolean {\n  // TODO\n}\nconsole.log(boolAttr((stdin ?? '').trim()));`,
            hint: 'Return `val !== "false"`.',
            testCases: [
              { input: 'false', expectedOutput: 'false' },
              { input: 'true', expectedOutput: 'true' }
            ],
            solutionCode: `function boolAttr(val: string): boolean {\n  return val !== 'false';\n}\nconsole.log(boolAttr((stdin ?? '').trim()));`,
            solutionExplanation: 'Mirrors Angular `input(false, { transform: booleanAttribute })` clean attribute parsing.'
          },
          mcqs: [
            { q: 'Why does `query = input(""); doubled = computed(() => this.query().toUpperCase())` cleanly replace `ngOnChanges`?', opts: ['Uses `Zone.js`', 'Signal inputs automatically notify dependent `computed()` expressions lazily whenever parent bindings update!', 'Requires Redux', 'Only works in pipes'], ans: 1, exp: 'No fragile `changes["query"].currentValue` string key checks.' },
            { q: 'Why add `transform: booleanAttribute` cleanly onto `disabled = input(false, { transform: booleanAttribute })`?', opts: ['Formats dates', 'Allows callers to write idiomatic HTML `<AppBtn disabled />` cleanly without `[disabled]="true"` brackets!', 'Disables CSS', 'Adds aria'], ans: 1, exp: 'Converts `""` -> `true` cleanly at template compile time.' },
            { q: 'How does `output<string>()` differ internally from legacy `@Output() x = new EventEmitter<string>()`?', opts: ['Breaks forms', 'Lighter dependency footprint without needing RxJS `Subject` overhead when RxJS is unused!', 'Synchronous network', 'Global broadcast'], ans: 1, exp: 'Modern `output()` stays crisp and lean.' },
            { q: 'What guarantees a component with `ChangeDetectionStrategy.OnPush` still updates UI right after a background `setInterval`?', opts: ['Global `$apply`', 'Mutating a `signal` read inside the template (or emitting via `async` pipe)!', 'Mutate plain field directly', 'Use `var`'], ans: 1, exp: 'Signals directly drive dirty-view scheduling in `OnPush` and Zoneless apps.' },
            { q: 'Macro replacing `@Input` + `@Output` pair for `[(value)]` banana-in-a-box two-way bindings in Angular v17.2+?', opts: ['`twoWay()`', '`model()`!', '`linked()`', '`sync()`'], ans: 1, exp: '`value = model("")` creates both signal input and `valueChange` output automatically.' }
          ]
        },
        {
          id: 'ng-pipes-content-projection',
          title: 'Pure Pipes, `<ng-content>` Slot Projection & `viewChild`',
          chapterTitle: 'Chapter 1: Modern Angular Core',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['Why pure Pipes cache faster than methods', 'Multi-slot <ng-content select>', 'Signal viewChild() queries', 'Zero impure pipe traps'],
          shortSummary: 'Transform display text lazily via pure `@Pipe` classes (never calling heavy functions inside templates) and compose flexible slots using `<ng-content select="...">`.',
          whyImportant: 'Calling `{{ formatRows(rows) }}` inside a template runs on EVERY mouse move or keystroke in Zone-based Angular unless wrapped in a `computed()` or pure Pipe.',
          realWorldUse: 'Currency/date formatting, reusable Card shells with `[card-header]` projection, and dialog `<input>` focus via `viewChild()`.',
          explanation: [
            'Pure Pipes (`pure: true` default) memoize strictly by input arguments—executing ONLY when input primitives or object references actually change.',
            'Signal queries `inputRef = viewChild.required<ElementRef>("searchBox")` eliminate undefined `ngAfterViewInit` timing surprises smoothly inside `effect()` / `afterNextRender()`.'
          ],
          howItWorks: '`<ng-content select="[slot=actions]">` routes caller projected elements cleanly into targeted card corners without prop duplication.',
          syntax: `<ng-content select="[card-title]" />\n// Signal query: readonly box = viewChild<ElementRef>('box');`,
          keyRules: ['Keep custom Pipes `pure: true` cleanly with immutable array inputs.', 'Use `afterNextRender()` for direct third-party DOM manipulation so SSR builds stay safe.'],
          commonMistakes: ['Setting `pure: false` on custom pipes degrades scrolling & typing frame rates badly.', 'Writing heavy helper functions inline inside `{{ ... }}` bindings.'],
          terminology: [
            { term: 'Pure Pipe', definition: 'Angular transformer memoizing output until input arguments or references change.' },
            { term: 'Multi-Slot ng-content', definition: 'Attribute-targeted content projection splitting header, body, and footer slots cleanly.' }
          ],
          code: `function runPurePipeMemo(cache, input: string) {\n  const yes = !0;\n  const no = !1;\n  if (cache.lastArg === input) {\n    const out = cache.lastOut;\n    return { hit: yes, out };\n  }\n  const out = input.trim().toUpperCase();\n  cache.lastArg = input;\n  cache.lastOut = out;\n  return { hit: no, out };\n}\nconst lastArg = null;\nconst lastOut = null;\nconst pipeCache = { lastArg, lastOut };\nconsole.log('first:', JSON.stringify(runPurePipeMemo(pipeCache, 'ng')));\nconsole.log('second:', JSON.stringify(runPurePipeMemo(pipeCache, 'ng')));`,
          expectedOutput: 'first: {"hit":false,"out":"NG"}\nsecond: {"hit":true,"out":"NG"}',
          lineByLine: [
            { line: 'if (cache.lastArg === input)', explanation: 'Mirrors Angular pure pipe memoization skipping recalculation on unchanged inputs.' }
          ],
          exercise: {
            title: 'Angular Pure Pipe Input Check',
            question: 'Simulate a pure Pipe check comparing `prev:curr` strings from `stdin` (`v1:v1` -> `"CACHE_HIT"`, `v1:v2` -> `"RECOMPUTE"`).',
            requirements: ['Check strict identity parity', 'Print `"CACHE_HIT"` or `"RECOMPUTE"`'],
            starterCode: `function pipeCheck(prev: string, curr: string): string {\n  // TODO\n}\nconst [p, c] = (stdin || 'v1:v1').trim().split(':');\nconsole.log(pipeCheck(p, c));`,
            hint: 'Return `prev === curr ? "CACHE_HIT" : "RECOMPUTE"`.',
            testCases: [
              { input: 'v1:v1', expectedOutput: 'CACHE_HIT' },
              { input: 'v1:v2', expectedOutput: 'RECOMPUTE' }
            ],
            solutionCode: `function pipeCheck(prev: string, curr: string): string {\n  return prev === curr ? 'CACHE_HIT' : 'RECOMPUTE';\n}\nconst [p, c] = (stdin || 'v1:v1').trim().split(':');\nconsole.log(pipeCheck(p, c));`,
            solutionExplanation: 'Shows how pure pipes skip redundant execution cleanly between change detection passes.'
          },
          mcqs: [
            { q: 'Why does a Pure Pipe (`pure: true`) fail to update if you call `items.push(newItem)` on the exact same input array?', opts: ['Syntax bug', 'Pure pipes compare input argument REFERENCES (`===`), so mutating an array in place keeps the exact same reference!', 'Needs async', 'Only strings work'], ans: 1, exp: 'Use immutable `[...items, newItem]` or Signal `computed()` instead.' },
            { q: 'Safe Angular replacement for accessing `document` or initializing third-party `<canvas>` libraries cleanly without SSR crashes?', opts: ['Put inside `constructor`', 'Use `afterNextRender()` / `afterEveryRender()` (never run on server SSR, strictly client-side after DOM renders)!', 'Mutate window globally', 'Disable SSR'], ans: 1, exp: 'Official modern browser-safe render hook in Angular v17+.' },
            { q: 'How do you project ONLY `<span slot="badge">` into a targeted Card corner cleanly?', opts: ['`ngIf`', '`<ng-content select="[slot=badge]" />`!', '`@for`', '`viewChild`'], ans: 1, exp: 'Supports CSS attribute/class/tag selectors natively.' },
            { q: 'Benefit of `viewChild.required<ElementRef>("el")` over `@ViewChild("el") el!: ElementRef`?', opts: ['No CSS', 'No non-null `!` assertion needed AND exposes a Signal cleanly usable inside `effect()`!', 'Skips DOM', 'Loads fonts'], ans: 1, exp: 'Safer strict TypeScript ergonomics.' },
            { q: 'Better practice inside Angular templates instead of calling `{{ computeHeavyTotal(cart) }}` directly?', opts: ['`ngDoCheck`', 'Derive via `computed()` signal (or pure `@Pipe`) cleanly!', 'Set `pure: false`', 'Put in interval'], ans: 1, exp: 'Avoids re-running math needlessly on unrelated click/hover CD cycles.' }
          ]
        },
        {
          id: 'ng-lifecycle-destroyref',
          title: 'Modern Lifecycles, `DestroyRef`, `takeUntilDestroyed` & Cleanup',
          chapterTitle: 'Chapter 1: Modern Angular Core',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['DestroyRef.onDestroy registration', 'takeUntilDestroyed() RxJS guard', 'Cleaner composables without ngOnDestroy', 'Avoiding memory leaks'],
          shortSummary: 'Eliminate repetitive `Subject<void>` + `ngOnDestroy` subscription boilerplate using Angular `DestroyRef` and `takeUntilDestroyed()` cleanly inside injection context.',
          whyImportant: 'Leaving an infinite interval or WebSocket RxJS subscription open after leaving a route leaks RAM and invokes callbacks on destroyed components.',
          realWorldUse: 'Live notification streams, WebSocket tickers, and reusable directive/helper functions.',
          explanation: [
            '`inject(DestroyRef).onDestroy(() => cleanup())` works inside ANY standalone helper or service—no class `implements OnDestroy` boilerplate required!',
            'Inside constructor/field initializers, `source$.pipe(takeUntilDestroyed())` automatically completes streams the exact millisecond the component unmounts.'
          ],
          howItWorks: 'Because `DestroyRef` hooks straight into Angular’s NodeInjector teardown chain, standalone helper functions clean up their own subscriptions automatically!',
          syntax: `const destroyRef = inject(DestroyRef);\ndestroyRef.onDestroy(() => clearInterval(timerId));`,
          keyRules: ['Pass explicit `this.destroyRef` into `takeUntilDestroyed(this.destroyRef)` when subscribing OUTSIDE constructor/field injection context (e.g. inside `ngOnInit`).', 'Prefer async pipe / `toSignal()` so Angular manages stream teardown automatically!'],
          commonMistakes: ['Calling `takeUntilDestroyed()` inside `onClick()` or `ngOnInit()` WITHOUT passing `this.destroyRef` throws `NG0203`!', 'Subscribing manually without unsubscribing on route transitions.'],
          terminology: [
            { term: 'DestroyRef', definition: 'Injectable teardown hook notifying listeners when the enclosing component, directive, or service destroys.' },
            { term: 'takeUntilDestroyed', definition: 'Official `@angular/core/rxjs-interop` operator auto-completing Observables on host destruction.' }
          ],
          code: `function runDestroyLifecycle() {\n  const disposed = [];\n  const registerCleanup = (label: string) => disposed.push(label);\n  registerCleanup('clearInterval');\n  registerCleanup('abortWebSocket');\n  const active = !1;\n  return { active, disposed };\n}\nconsole.log(JSON.stringify(runDestroyLifecycle()));`,
          expectedOutput: '{"active":false,"disposed":["clearInterval","abortWebSocket"]}',
          lineByLine: [
            { line: "onDestroy('abortWebSocket')", explanation: 'Registers cleanup hooks right where resources allocate.' }
          ],
          exercise: {
            title: 'Injection Context DestroyRef Check',
            question: 'Write `needsExplicitDestroyRef(location)` returning `false` for `"constructor"` or `"fieldInit"`, and `true` for `"ngOnInit"` or `"clickHandler"` (`stdin`).',
            requirements: ['Distinguish automatic injection contexts cleanly from deferred hooks', 'Print boolean result'],
            starterCode: `function needsExplicitDestroyRef(loc: string): boolean {\n  // TODO\n}\nconsole.log(needsExplicitDestroyRef((stdin || 'ngOnInit').trim()));`,
            hint: 'Return `loc !== "constructor" && loc !== "fieldInit"`.',
            testCases: [
              { input: 'ngOnInit', expectedOutput: 'true' },
              { input: 'fieldInit', expectedOutput: 'false' }
            ],
            solutionCode: `function needsExplicitDestroyRef(loc: string): boolean {\n  return loc !== 'constructor' && loc !== 'fieldInit';\n}\nconsole.log(needsExplicitDestroyRef((stdin || 'ngOnInit').trim()));`,
            solutionExplanation: 'Prevents `NG0203` errors when piping `takeUntilDestroyed(this.destroyRef)` inside `ngOnInit`.'
          },
          mcqs: [
            { q: 'Why does calling `obs$.pipe(takeUntilDestroyed()).subscribe()` inside `ngOnInit()` throw `NG0203`?', opts: ['RxJS broken', '`ngOnInit` runs OUTSIDE injection context—capture `private destroyRef = inject(DestroyRef)` in a field and pass `takeUntilDestroyed(this.destroyRef)`!', 'Needs NgModule', 'Wrong return'], ans: 1, exp: 'Or subscribe directly inside field initializer / `toSignal()` cleanly!' },
            { q: 'Cleanest way to turn an Observable `user$` into a reactive auto-unsubscribed Signal inside a component class?', opts: ['Manual `.subscribe()` + `ngOnDestroy`', '`readonly user = toSignal(this.user$, { initialValue: null });`!', 'Global window', 'Use `setTimeout`'], ans: 1, exp: '`toSignal` subscribes & unsubscribes automatically on component destroy.' },
            { q: 'Why avoid legacy manual `private destroy$ = new Subject<void>()` boilerplate in Angular v16+?', opts: ['Syntax removed', '`DestroyRef` + `takeUntilDestroyed()` removes manual `next()/complete()` ceremony completely!', 'Slows CSS', 'Fails SSR'], ans: 1, exp: 'Less boilerplate and impossible to forget `.complete()`.' },
            { q: 'Do single-emission `HttpClient.get()` Observables leak if unsubscribed early? Wait—why still use `takeUntilDestroyed` on long GETs or `switchMap`?', opts: ['No reason', 'Cancels the underlying in-flight XHR/fetch HTTP request immediately if the user navigates away before it finishes!', 'Adds headers', 'Cleans cookies'], ans: 1, exp: 'Prevents stale callbacks running on destroyed components cleanly.' },
            { q: 'Where does `inject(DestroyRef)` clean up when called inside a component-level `providers: [LocalEditorStore]` service?', opts: ['On browser close', 'Automatically when that host component unmounts and destroys its NodeInjector!', 'Never', 'Every click'], ans: 1, exp: 'Scoped services obey host component lifetimes cleanly.' }
          ]
        },
        {
          id: 'ng-services-hierarchical-di',
          title: 'Hierarchical DI, `InjectionToken` & Multi-Instance Scopes',
          chapterTitle: 'Chapter 1: Modern Angular Core',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Root singleton vs component providers', 'Typed InjectionToken<T> config', 'EnvironmentInjector in routes', 'Optional() / Self() resolution'],
          shortSummary: 'Control service lifetimes cleanly between app-wide `root` singletons, lazy route injectors, and isolated per-component stores via `InjectionToken` and DI hierarchies.',
          whyImportant: 'Putting stateful editing buffers in `providedIn: "root"` causes Draft #1 to pollute Draft #2 across components; scoping `providers: [DraftStore]` per component isolates them cleanly!',
          realWorldUse: 'Per-modal form drafts, `API_BASE_URL` environment config tokens, and HTTP interceptor chains.',
          explanation: [
            '`new InjectionToken<AppConfig>("APP_CONFIG")` lets you inject pure configuration objects cleanly without dummy wrapper classes.',
            'Providing a class inside lazy route `providers: [...]` shares state cleanly strictly within that feature route subtree!'
          ],
          howItWorks: 'Angular walks UP the Element/NodeInjector hierarchy to EnvironmentInjector (`root`) cleanly until the closest registered provider matches.',
          syntax: `export const API_URL = new InjectionToken<string>('API_URL');\n// Component: providers: [LocalFilterStore] -> unique store per component mount!`,
          keyRules: ['Use `InjectionToken` for primitive configs, feature flags, or interfaces.', 'Scope stateful component-specific controllers via component/route `providers`, not global `root` singletons.'],
          commonMistakes: ['Attempting `@Inject` with plain TypeScript `interface` directly (interfaces erase at runtime—use `InjectionToken`!).', 'Accidentally putting BOTH `providedIn: "root"` AND component `providers` when expecting a single shared cache (creates separate shadows!).'],
          terminology: [
            { term: 'InjectionToken<T>', definition: 'Strongly-typed DI lookup key for non-class dependencies like strings, objects, or interfaces.' },
            { term: 'Component-Scoped Provider', definition: 'Service declared in `@Component({ providers: [...] })` creating a fresh isolated instance per host mount.' }
          ],
          code: `function resolveInjector(scopes, order: string[]): string {\n  for (const level of order) {\n    if (scopes.has(level)) return level + ':' + scopes.get(level);\n  }\n  return 'NullInjectorError';\n}\nconsole.log(resolveInjector(new Map([['route', 'LocalConfig'], ['root', 'DefaultConfig']]), ['component', 'route', 'root']));`,
          expectedOutput: 'route:LocalConfig',
          lineByLine: [
            { line: "for (const level of ['component', 'route', 'root'])", explanation: 'Models Angular walking nearest-injector upward cleanly before throwing `NullInjectorError`.' }
          ],
          exercise: {
            title: 'DI Lifetime Selector',
            question: 'Return `"COMPONENT_PROVIDER"` for `"modalDraft"`, `"ROOT_SINGLETON"` for `"authSession"`, and `"INJECTION_TOKEN"` for `"apiBaseUrl"` (`stdin`).',
            requirements: ['Pick proper Angular DI scope cleanly', 'Read case key from `stdin`'],
            starterCode: `function pickDiScope(kind: string): string {\n  // TODO\n}\nconsole.log(pickDiScope((stdin || 'modalDraft').trim()));`,
            hint: 'Map `modalDraft`, `authSession`, and `apiBaseUrl` cleanly.',
            testCases: [
              { input: 'modalDraft', expectedOutput: 'COMPONENT_PROVIDER' },
              { input: 'apiBaseUrl', expectedOutput: 'INJECTION_TOKEN' }
            ],
            solutionCode: `function pickDiScope(kind: string): string {\n  if (kind === 'modalDraft') return 'COMPONENT_PROVIDER';\n  if (kind === 'apiBaseUrl') return 'INJECTION_TOKEN';\n  return 'ROOT_SINGLETON';\n}\nconsole.log(pickDiScope((stdin || 'modalDraft').trim()));`,
            solutionExplanation: 'Aligns Angular DI scoping cleanly with isolation, singleton, and config requirements.'
          },
          mcqs: [
            { q: 'Why does `inject(MyTsInterface)` fail compilation cleanly requiring `new InjectionToken<MyTsInterface>(...)` instead?', opts: ['Bug in CLI', 'TypeScript interfaces vanish completely at JS runtime, leaving no runtime class/token key for DI lookup!', 'Needs zone.js', 'Slow compiler'], ans: 1, exp: '`InjectionToken` creates the concrete runtime lookup key cleanly.' },
            { q: 'Two `<RowEditor />` components on the same screen keep overwriting each other’s local unsaved changes inside `EditorStateService`. Fix?', opts: ['Disable one', 'Declare `providers: [EditorStateService]` inside `@Component` on `<RowEditor>` instead of sharing one `root` singleton!', 'Use global CSS', 'Add timeout'], ans: 1, exp: 'Each `<RowEditor>` receives its own fresh isolated instance destroyed automatically on unmount.' },
            { q: 'What happens if `inject(AnalyticsService, { optional: true })` finds no provider anywhere in the injector tree?', opts: ['Crashes `NullInjectorError`', 'Safely returns `null` instead of throwing so optional plugins fail gracefully!', 'Creates empty proxy', 'Redirects'], ans: 1, exp: 'Clean DI option for optional feature extensions.' },
            { q: 'Where should lazy route-only admin services live in Standalone routing?', opts: ['`main.ts` eagerly', 'On the lazy route entry `{ path: "admin", providers: [AdminStore], loadChildren: ... }`!', 'Window global', 'CSS variables'], ans: 1, exp: 'Keeps initial public bundle free of admin services cleanly.' },
            { q: 'Which flag ensures `inject(ParentForm, { skipSelf: true })` searches ancestors ABOVE the current element?', opts: ['`host: true`', '`skipSelf: true`!', '`optional: false`', '`self: true`'], ans: 1, exp: 'Avoids infinite self-injection recursion in wrapper components cleanly.' }
          ]
        }
      ]
    },
    {
      id: 'ng-m2-rxjs-forms-routing',
      title: 'Module 2: RxJS Interop, HttpClient, Reactive Forms & Routing',
      description: 'Master RxJS flattening operators, functional HttpClient interceptors, typed Reactive Forms, Router resolvers/guards, and Signals interop.',
      topics: [
        {
          id: 'ng-rxjs-http',
          title: 'RxJS Flattening (`switchMap`, `exhaustMap`), `HttpClient` & Interceptors',
          chapterTitle: 'Chapter 2: RxJS, HTTP & Forms',
          difficulty: 'Intermediate',
          estimatedMinutes: 22,
          subtopics: ['switchMap vs exhaustMap vs concatMap', 'Functional HttpInterceptorFn', 'Signal toObservable / toSignal', 'Retrying & centralized errors'],
          shortSummary: 'Choose exact RxJS flattening semantics (`switchMap` cancels old typeahead searches; `exhaustMap` stops double-clicks) paired with functional HTTP interceptors.',
          whyImportant: 'Using `mergeMap` on a Pay/Save click triggers duplicate charges if double-clicked, whereas `switchMap` on DELETE requests can accidentally cancel in-flight mutations!',
          realWorldUse: 'Instant search cancellation, duplicate-submit lockout, and centralized Auth bearer header injection.',
          explanation: [
            '`switchMap` cancels prior in-flight Observables cleanly—ideal for read-only Search typeahead! `exhaustMap` ignores new clicks cleanly while current POST runs—ideal for Login/Submit!',
            'Functional interceptors (`HttpInterceptorFn`) cleanly inject auth headers and format errors globally via `withInterceptors([authInterceptor])` inside `provideHttpClient()`.'
          ],
          howItWorks: '`toSignal(http.get(...))` and `toObservable(searchSignal).pipe(debounceTime(300), switchMap(...))` bridge Signals and RxJS async streams seamlessly.',
          syntax: `export const authInterceptor: HttpInterceptorFn = (req, next) => {\n  const token = inject(AuthStore).token();\n  return next(token ? req.clone({ setHeaders: { Authorization: 'Bearer ' + token } }) : req);\n};`,
          keyRules: ['Never mutate `HttpRequest` directly—always use `req.clone(...)`.', 'Use `switchMap` for reads/searches, `exhaustMap` for login/payment submits, and `concatMap` for ordered sequential writes.'],
          commonMistakes: ['Using `switchMap` for `DELETE / CREATE` saves cancels half-completed server writes when clicked fast!', 'Mutating `req.headers.set(...)` without reassigning `const cloned = req.clone(...)` silently drops headers (`HttpRequest` is immutable!).'],
          terminology: [
            { term: 'switchMap', definition: 'Unsubscribes/aborts prior inner Observable whenever a new outer emission arrives—best for searches.' },
            { term: 'exhaustMap', definition: 'Ignores new outer events while current inner Observable executes—best for preventing duplicate submits.' }
          ],
          code: `function simulateRxOperator(op: 'switchMap' | 'exhaustMap' | 'concatMap', clicks: string[]): string {\n  if (op === 'switchMap') return 'LATEST_WINS:' + clicks[clicks.length - 1];\n  if (op === 'exhaustMap') return 'FIRST_LOCKED:' + clicks[0];\n  return 'QUEUED_ALL:' + clicks.join('->');\n}\nconsole.log(simulateRxOperator('switchMap', ['v', 'vu', 'vue']));\nconsole.log(simulateRxOperator('exhaustMap', ['submit1', 'submit2']));`,
          expectedOutput: 'LATEST_WINS:vue\nFIRST_LOCKED:submit1',
          lineByLine: [
            { line: "'LATEST_WINS:' + clicks[clicks.length - 1]", explanation: 'Cancels earlier search bursts cleanly keeping strictly final input.' },
            { line: "'FIRST_LOCKED:' + clicks[0]", explanation: 'Ignores frantic second submit click while first request runs cleanly.' }
          ],
          exercise: {
            title: 'RxJS Flattening Operator Selector',
            question: 'Write `pickOperator(scenario)` returning `"switchMap"` for `"typeahead"`, `"exhaustMap"` for `"paymentClick"`, `"concatMap"` for `"orderedSaves"` (`stdin`).',
            requirements: ['Pick race-safe RxJS flattening operator cleanly per intent', 'Read scenario from `stdin`'],
            starterCode: `function pickOperator(scene: string): string {\n  // TODO\n}\nconsole.log(pickOperator((stdin || 'paymentClick').trim()));`,
            hint: 'Match `typeahead`, `paymentClick`, and `orderedSaves` cleanly.',
            testCases: [
              { input: 'paymentClick', expectedOutput: 'exhaustMap' },
              { input: 'typeahead', expectedOutput: 'switchMap' },
              { input: 'orderedSaves', expectedOutput: 'concatMap' }
            ],
            solutionCode: `function pickOperator(scene: string): string {\n  if (scene === 'typeahead') return 'switchMap';\n  if (scene === 'paymentClick') return 'exhaustMap';\n  return 'concatMap';\n}\nconsole.log(pickOperator((stdin || 'paymentClick').trim()));`,
            solutionExplanation: 'Prevents canceled mutation bugs and accidental double submissions cleanly.'
          },
          mcqs: [
            { q: 'Why NEVER put `switchMap` on an "Add to Cart / Pay Now" button click stream?', opts: ['No HTTP', '`switchMap` cancels the first HTTP client wait cleanly if user double-clicks, leaving ambiguous backend state—use `exhaustMap`!', 'Syntax error', 'Slow CSS'], ans: 1, exp: '`exhaustMap` locks out rapid duplicate clicks safely until completion.' },
            { q: 'Bug when an Angular interceptor writes `req.headers.set("Authorization", "Bearer X"); return next(req);`?', opts: ['CORS crash', '`HttpHeaders` and `HttpRequest` are IMMUTABLE—`.set()` returns a new object that gets thrown away unless cloned via `req.clone({ setHeaders: ... })`!', 'Loops forever', 'Clears body'], ans: 1, exp: 'Immutable cloning guarantees interceptor pipeline predictability.' },
            { q: 'Modern Angular way to register `HttpClient` + `fetch` adapter + functional interceptors in `app.config.ts`?', opts: ['Import `HttpClientModule`', '`provideHttpClient(withFetch(), withInterceptors([authInterceptor]))`!', 'Add `NgModule`', 'Put in `index.html`'], ans: 1, exp: '`withFetch()` unlocks modern Fetch streaming and SSR compatibility cleanly!' },
            { q: 'Why bridge Signals and RxJS search debouncing (`toObservable(query).pipe(debounceTime(300), switchMap(...))`)?', opts: ['Removes types', 'Signals excel at synchronous UI state while RxJS dominates time-based debouncing and async stream cancellation!', 'Deletes `inject`', 'Skips CSS'], ans: 1, exp: 'Use each tool where it shines cleanly together.' },
            { q: 'Which flattening operator preserves exact chronological save queue execution without cancelling OR dropping writes?', opts: ['`mergeMap`', '`concatMap`!', '`switchMap`', '`exhaustMap`'], ans: 1, exp: 'Executes step 2 strictly after step 1 finishes cleanly.' }
          ]
        },
        {
          id: 'ng-reactive-forms',
          title: 'Typed Reactive Forms (`NonNullableFormBuilder`), Cross-Validators & `FormArray`',
          chapterTitle: 'Chapter 2: RxJS, HTTP & Forms',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Strict NonNullableFormBuilder resets', 'Cross-field password validators', 'Dynamic FormArray rows', 'Async uniqueness validators'],
          shortSummary: 'Build strongly-typed Reactive Forms with `NonNullableFormBuilder` (so `.reset()` restores defaults instead of `null`), cross-field password validators, and dynamic `FormArray` rows.',
          whyImportant: 'Calling `form.reset()` on a standard `FormBuilder` sets strings back to `null` unexpectedly—using `NonNullableFormBuilder` preserves crisp types and empty defaults!',
          realWorldUse: 'Registration forms with password confirmation, dynamic invoice line items (`FormArray`), and settings screens.',
          explanation: [
            '`inject(NonNullableFormBuilder).group({ email: ["", [Validators.required, Validators.email]] })` guarantees `form.getRawValue().email` is ALWAYS `string`—never `null`.',
            'Attach cross-field validators (`password === confirmPassword`) cleanly at the parent `FormGroup` level so changes to EITHER control re-validate together.'
          ],
          howItWorks: 'Strict Typed Forms enforce mismatched property typos directly in TypeScript (`form.controls.emial` fails compilation!).',
          syntax: `private fb = inject(NonNullableFormBuilder);\nreadonly form = this.fb.group({ email: ['', [Validators.required, Validators.email]] });`,
          keyRules: ['Prefer `NonNullableFormBuilder` cleanly so `.reset()` avoids `null` surprises.', 'Attach multi-field validators (like password match or date range) onto parent `FormGroup`.'],
          commonMistakes: ['Calling `form.value.email` expecting disabled fields to be included (`.value` omits disabled controls—use `form.getRawValue()`!).', 'Using untyped plain `{}` objects forcing casts everywhere.'],
          terminology: [
            { term: 'NonNullableFormBuilder', definition: 'Angular form builder ensuring control types exclude `null` even after calling `.reset()`.' },
            { term: 'getRawValue()', definition: 'FormGroup getter returning ALL control values cleanly including temporarily `disabled` fields.' }
          ],
          code: `function validatePasswordMatch(pass: string, confirm: string) {\n  const valid = pass.length >= 8 && pass === confirm;\n  let error = null;\n  if (pass.length < 8) error = 'TOO_SHORT';\n  else if (pass !== confirm) error = 'MISMATCH';\n  return { valid, error };\n}\nconsole.log('bad:', JSON.stringify(validatePasswordMatch('secret12', 'secret99')));\nconsole.log('ok:', JSON.stringify(validatePasswordMatch('secret12', 'secret12')));`,
          expectedOutput: 'bad: {"valid":false,"error":"MISMATCH"}\nok: {"valid":true,"error":null}',
          lineByLine: [
            { line: 'if (pass !== confirm)', explanation: 'Evaluates both controls coherently at `FormGroup` level cleanly.' }
          ],
          exercise: {
            title: 'Cross-Field Date Range FormGroup Validator',
            question: 'Write `checkDateRange(startDay, endDay)` returning `"VALID"` when `endDay >= startDay`, else `"INVALID_RANGE"` (`stdin`: `15:10` -> `INVALID_RANGE`).',
            requirements: ['Validate paired controls at group scope', 'Read `start:end` integers from `stdin`'],
            starterCode: `function checkDateRange(s: number, e: number): string {\n  // TODO\n}\nconst [s, e] = (stdin || '15:10').trim().split(':').map(Number);\nconsole.log(checkDateRange(s, e));`,
            hint: 'Return `e >= s ? "VALID" : "INVALID_RANGE"`.',
            testCases: [
              { input: '15:10', expectedOutput: 'INVALID_RANGE' },
              { input: '10:20', expectedOutput: 'VALID' }
            ],
            solutionCode: `function checkDateRange(s: number, e: number): string {\n  return e >= s ? 'VALID' : 'INVALID_RANGE';\n}\nconst [s, e] = (stdin || '15:10').trim().split(':').map(Number);\nconsole.log(checkDateRange(s, e));`,
            solutionExplanation: 'Models cross-field `FormGroup` validation clearly across dependent inputs.'
          },
          mcqs: [
            { q: 'Why does `form.value` omit an `<input>` whose `FormControl` was `.disable()`d in Angular?', opts: ['Bug', 'By design `form.value` excludes disabled fields; call `form.getRawValue()` whenever you need disabled defaults included too!', 'Fails TypeScript', 'Resets value'], ans: 1, exp: '`getRawValue()` cleanly preserves full schema fields.' },
            { q: 'What bug does `NonNullableFormBuilder` eliminate when clicking a "Reset Form" button?', opts: ['Clears CSS', 'Standard `.reset()` sets controls back to `null`—`NonNullableFormBuilder` cleanly resets back to typed initial values like `""`!', 'Disables submits', 'Skips validators'], ans: 1, exp: 'Saves countless null-guard checks downstream.' },
            { q: 'Where MUST a `password === confirmPassword` validator be attached in Angular Reactive Forms?', opts: ['On `confirmPassword` only', 'On the enclosing parent `FormGroup` so editing EITHER password field triggers shared re-validation!', 'Inside CSS', 'Inside HTML'], ans: 1, exp: 'Single control validators do not automatically rerun when sibling fields change.' },
            { q: 'Essential UX performance option on an Async Validator checking backend username uniqueness via `HttpClient`?', opts: ['Check every millisecond', 'Attach `updateOn: "blur"` (or debounce) so keystrokes do not spam backend APIs!', 'Store passwords raw', 'Disable input'], ans: 1, exp: 'Balances fast typing with lightweight validation queries.' },
            { q: 'Angular reactive collection managing an editable dynamic list of phone numbers or line items cleanly?', opts: ['`FormMap`', '`FormArray`!', '`FormSignal`', '`FormSet`'], ans: 1, exp: 'Exposes `.push()`, `.removeAt()`, and `.at()` cleanly.' }
          ]
        },
        {
          id: 'ng-router-testing',
          title: 'Angular Router: Lazy Standalone Routes, Functional Guards & Component Input Binding',
          chapterTitle: 'Chapter 2: RxJS, HTTP & Forms',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['loadComponent / loadChildren lazy routes', 'withComponentInputBinding() clean params', 'Functional CanActivateFn guards', 'Preloading strategies'],
          shortSummary: 'Wire Standalone lazy routes via `loadComponent`, bind URL `:slug` params straight into Signal `input()` via `withComponentInputBinding()`, and write concise `CanActivateFn` guards.',
          whyImportant: 'Injecting `ActivatedRoute` everywhere just to read `:id` is noisy—`withComponentInputBinding()` maps `:slug` directly into a clean Signal `slug = input<string>()`!',
          realWorldUse: 'Multi-track docs routing, role-guarded admin routes, and fast lazy route bundles.',
          explanation: [
            'Enable `provideRouter(routes, withComponentInputBinding())` cleanly in `app.config.ts` so route params (`:slug`), query strings, and resolver data populate component `input()` properties automatically!',
            'Functional guards `export const authGuard: CanActivateFn = () => inject(AuthService).isLoggedIn() ? true : inject(Router).createUrlTree(["/login"]);` replace verbose class guards completely.'
          ],
          howItWorks: 'Returning a `UrlTree` from `CanActivateFn` cleanly redirects navigation without causing awkward double-history loops.',
          syntax: `{ path: 'tracks/:slug', loadComponent: () => import('./track.page').then(m => m.TrackPage) }\n// TrackPage receives slug = input.required<string>() automatically!`,
          keyRules: ['Return `router.createUrlTree(["/login"])` from guards instead of calling imperative `router.navigate` + `return false`.', 'Lazy-load secondary route trees cleanly with `loadComponent` / `loadChildren`.'],
          commonMistakes: ['Calling `router.navigate(["/login"])` alongside `return false` inside overlapping parallel guards causes race conflicts cleanly avoided by `UrlTree` returns!', 'Forgetting `loadComponent` wraps static imports lazily only when actually imported dynamically.'],
          terminology: [
            { term: 'withComponentInputBinding()', definition: 'Angular Router feature binding URL params, queryParams, and route data directly into Signal component `input()`s.' },
            { term: 'CanActivateFn', definition: 'Lightweight functional route guard returning boolean, `UrlTree` redirect, or Observable/Promise thereof.' }
          ],
          code: `function runCanActivate(loggedIn: boolean, nextPath: string) {\n  const allowed = loggedIn;\n  const redirectUrl = loggedIn ? null : '/login?next=' + encodeURIComponent(nextPath);\n  return { allowed, redirectUrl };\n}\nconsole.log(JSON.stringify(runCanActivate(false, '/admin/studio')));`,
          expectedOutput: '{"allowed":false,"redirectUrl":"/login?next=%2Fadmin%2Fstudio"}',
          lineByLine: [
            { line: "'/login?next=' + encodeURIComponent(nextPath)", explanation: 'Mirrors `router.createUrlTree(["/login"], { queryParams: { next } })` preserving return target.' }
          ],
          exercise: {
            title: 'Guard UrlTree Redirect Builder',
            question: 'Write `adminGuard(role, path)` returning `"ALLOW"` if `role === "admin"`, `"URLTREE:/login"` if `role === "guest"`, and `"URLTREE:/tracks"` for `"user"` (`stdin`).',
            requirements: ['Handle all 3 RBAC tiers cleanly via UrlTree redirects', 'Read `role` from `stdin`'],
            starterCode: `function adminGuard(role: string): string {\n  // TODO\n}\nconsole.log(adminGuard((stdin || 'guest').trim()));`,
            hint: 'Return `"ALLOW"` for admin, `"URLTREE:/login"` for guest, else `"URLTREE:/tracks"`.',
            testCases: [
              { input: 'guest', expectedOutput: 'URLTREE:/login' },
              { input: 'admin', expectedOutput: 'ALLOW' },
              { input: 'user', expectedOutput: 'URLTREE:/tracks' }
            ],
            solutionCode: `function adminGuard(role: string): string {\n  if (role === 'admin') return 'ALLOW';\n  if (role === 'guest') return 'URLTREE:/login';\n  return 'URLTREE:/tracks';\n}\nconsole.log(adminGuard((stdin || 'guest').trim()));`,
            solutionExplanation: 'Models race-free `UrlTree` RBAC navigation redirects inside Angular Router guards.'
          },
          mcqs: [
            { q: 'Why return `inject(Router).createUrlTree(["/login"])` from a `CanActivateFn` guard instead of `router.navigate(["/login"]); return false;`?', opts: ['Shorter JS', '`UrlTree` lets Angular Router resolve overlapping parallel guards atomically cleanly without conflicting navigation cancellations!', 'Faster CSS', 'Adds cookies'], ans: 1, exp: 'Official Angular Router best practice since v7+.' },
            { q: 'What Angular router feature lets a page read `:trackSlug` straight as `readonly trackSlug = input.required<string>()` without injecting `ActivatedRoute`?', opts: ['`withFetch()`', '`withComponentInputBinding()` inside `provideRouter(...)`!', '`withZone()`', '`provideAnimations()`'], ans: 1, exp: 'Strips noisy `route.paramMap.pipe(map(...))` plumbing completely.' },
            { q: 'How do Standalone lazy components load WITHOUT any intermediate `NgModule` file?', opts: ['Not possible', '`loadComponent: () => import("./lesson.page").then(m => m.LessonPage)` cleanly!', 'Include in `main.ts`', 'Put in `angular.json`'], ans: 1, exp: 'Zero `NgModule` boilerplate required per lazy page.' },
            { q: 'Cleanest replacement for blocking a route until a critical ID resolves cleanly?', opts: ['`ngOnInit` delay', 'Functional `ResolveFn` (or inline Signals + `@if` skeleton inside page—avoid blocking navigation unless error 404 redirection depends on resolution)!', 'Timers', 'Global var'], ans: 1, exp: 'Be careful: blocking route resolvers freeze URL transitions until data resolves.' },
            { q: 'Router helper preserving user scroll behavior cleanly when hitting Browser Back after scrolling a catalog?', opts: ['`setTimeout` scroll', '`withInMemoryScrolling({ scrollPositionRestoration: "enabled" })`!', '`OnPush`', '`Zone.js`'], ans: 1, exp: 'Restores saved Y scroll position automatically on Back navigation.' }
          ]
        },
        {
          id: 'ng-ssr-hydration-incremental',
          title: 'Angular SSR, Non-Destructive Hydration & Incremental `@defer`',
          chapterTitle: 'Chapter 2: RxJS, HTTP & Forms',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['provideClientHydration() DOM reuse', 'TransferState preventing double API hits', 'isPlatformBrowser / afterNextRender', 'Incremental hydration triggers'],
          shortSummary: 'Eliminate white SSR flicker via `provideClientHydration()`, share server HTTP responses to client seamlessly via `TransferState` (automatic with `HttpClient`), and guard DOM calls cleanly.',
          whyImportant: 'Without `provideClientHydration()`, Angular destroys and rebuilds the entire SSR DOM on client load causing visible flashes; and forgetting `afterNextRender` crashes Node SSR on `window` access!',
          realWorldUse: 'High-SEO public Angular marketing/catalog sites paired with rapid Core Web Vitals.',
          explanation: [
            '`provideClientHydration()` reuses existing SSR DOM nodes in place and replays early user clicks smoothly (`withEventReplay()`).',
            '`HttpClient` automatically populates `TransferState` on SSR GET calls so client hydration reads already-fetched JSON with zero duplicate network round-trips!'
          ],
          howItWorks: 'Strict HTML validity (`<table><tbody><tr>`—never putting invalid `<div>` directly inside `<table>`) ensures Node HTML trees match client hydration paths cleanly.',
          syntax: `provideClientHydration(withEventReplay(), withIncrementalHydration())`,
          keyRules: ['Use `afterNextRender()` (never `ngOnInit` directly) for `window` / `localStorage` / DOM manipulation in SSR apps.', 'Keep valid HTML table/list nesting cleanly so browsers do not auto-correct tags during SSR parse.'],
          commonMistakes: ['Calling `localStorage.getItem()` inside `constructor` crashes Node SSR immediately with `ReferenceError: localStorage is not defined`!', 'Putting `ngSkipHydration` globally everywhere instead of fixing invalid DOM structure on one widget.'],
          terminology: [
            { term: 'TransferState', definition: 'JSON serialization script carrying server-fetched HTTP/GET results cleanly across SSR-to-client hydration.' },
            { term: 'withEventReplay()', definition: 'Captures user clicks made BEFORE JS hydration completes and replays them automatically once ready.' }
          ],
          code: `function ssrFetchPlan(hasTransferCache: boolean) {\n  const networkCallsOnClient = hasTransferCache ? 0 : 1;\n  const status = hasTransferCache ? 'HYDRATED_FROM_TRANSFER' : 'CLIENT_REFETCH';\n  return { networkCallsOnClient, status };\n}\nconsole.log(JSON.stringify(ssrFetchPlan(true)));`,
          expectedOutput: '{"networkCallsOnClient":0,"status":"HYDRATED_FROM_TRANSFER"}',
          lineByLine: [
            { line: 'networkCallsOnClient: 0', explanation: 'Reuses server-serialized HTTP GET payload cleanly without redundant client refetch.' }
          ],
          exercise: {
            title: 'SSR Platform Safety Router',
            question: 'Return `"SAFE_RENDER"` if DOM access lives in `"afterNextRender"` or `"isPlatformBrowser"`, else `"SSR_CRASH"` for `"constructor"` (`stdin`).',
            requirements: ['Guard browser globals safely in Universal Angular builds', 'Print exact verdict'],
            starterCode: `function ssrSafeAccess(hook: string): string {\n  // TODO\n}\nconsole.log(ssrSafeAccess((stdin || 'afterNextRender').trim()));`,
            hint: 'Check `hook === "afterNextRender" || hook === "isPlatformBrowser"`.',
            testCases: [
              { input: 'afterNextRender', expectedOutput: 'SAFE_RENDER' },
              { input: 'constructor', expectedOutput: 'SSR_CRASH' }
            ],
            solutionCode: `function ssrSafeAccess(hook: string): string {\n  return (hook === 'afterNextRender' || hook === 'isPlatformBrowser') ? 'SAFE_RENDER' : 'SSR_CRASH';\n}\nconsole.log(ssrSafeAccess((stdin || 'afterNextRender').trim()));`,
            solutionExplanation: 'Prevents `ReferenceError: window is not defined` inside Node SSR rendering.'
          },
          mcqs: [
            { q: 'What problem does Angular `provideClientHydration()` fix compared to old destructive Angular Universal?', opts: ['No CSS', 'Reuses server-rendered DOM in place instead of wiping and flashing the entire screen on client JS boot!', 'Removes Router', 'Skips Signals'], ans: 1, exp: 'Slash CLS to zero and keep fonts/inputs intact seamlessly.' },
            { q: 'Why does `HttpClient` GET inside SSR NOT fire a duplicate redundant API request right after client hydration?', opts: ['Browser blocks HTTP', 'Angular `provideClientHydration()` enables `HttpTransferCache` automatically—reusing serialized server JSON in place!', 'Disabled JS', 'Needs Redux'], ans: 1, exp: 'Zero duplicate `GET /api/tracks` round-trips cleanly.' },
            { q: 'Best lifecycle helper in Angular v17+ running DOM measurements strictly in browsers (skipped cleanly during SSR)?', opts: ['`ngOnChanges`', '`afterNextRender()` / `afterEveryRender()`!', '`constructor`', '`ngOnInit`'], ans: 1, exp: 'Cleanly replaces manual `@Inject(PLATFORM_ID)` `if/else` clutter in simple DOM cases.' },
            { q: 'What does `withEventReplay()` fix on large SSR landing pages loading over slow 3G?', opts: ['Compresses PNGs', 'Buffers user clicks made before JS finishes hydrating and replays them smoothly once handlers attach!', 'Removes buttons', 'Skips `OnPush`'], ans: 1, exp: 'Eliminates dead-feeling clicks during slow bundle downloads.' },
            { q: 'Surgical escape hatch attribute if ONE tricky third-party widget mutates DOM wildly causing hydration mismatch?', opts: ['`skipChecks`', '`ngSkipHydration` host attribute cleanly on THAT single component only!', 'Disable SSR app-wide', 'Use `eval`'], ans: 1, exp: 'Avoid masking valid HTML nesting mistakes with `ngSkipHydration` globally.' }
          ]
        },
        {
          id: 'ng-state-ngrx-signalstore',
          title: 'State Management: Lightweight Signal Services vs NgRx SignalStore',
          chapterTitle: 'Chapter 2: RxJS, HTTP & Forms',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['When plain Signal Service suffices', 'NgRx SignalStore patchState & rxMethod', 'Readonly .asReadonly() exposure', 'Normalized entity selectors'],
          shortSummary: 'Scale Angular state naturally from simple root/route Signal services (`.asReadonly()` getters + explicit mutations) up to declarative NgRx `signalStore()` entities.',
          whyImportant: 'Installing heavy boilerplate Redux Actions/Effects for simple 3-button toggles slows teams down; exposing raw writable `signal()` publicly invites tangled mutations everywhere.',
          realWorldUse: 'Multi-tenant dashboard workspaces, normalized catalog caches, and optimistic entity editors.',
          explanation: [
            'In lightweight Angular services, keep `private readonly _items = signal<Item[]>([])` private and expose `readonly items = this._items.asReadonly()` alongside crisp update methods!',
            'For larger apps needing entity normalization, Redux DevTools inspection, and RxJS async orchestration cleanly, NgRx SignalStore bundles signals + `rxMethod` + clean entities in compact syntax.'
          ],
          howItWorks: '`signal.asReadonly()` strips `.set()`/`.update()` from TypeScript types cleanly while retaining live Signal tracking for reading templates and computeds.',
          syntax: `private readonly _cart = signal<Item[]>([]);\nreadonly cart = this._cart.asReadonly();\naddItem(x: Item) { this._cart.update((arr) => [...arr, x]); }`,
          keyRules: ['Expose `.asReadonly()` signals publicly—encapsulate `.set()`/`.update()` cleanly inside service methods.', 'Choose plain Signal services first cleanly before adding NgRx Store boilerplate.'],
          commonMistakes: ['Exposing writable `public cart = signal([])` publicly lets 12 unrelated components mutate array invariants freely.', 'Putting form-local open/close dropdown state into global NgRx store!'],
          terminology: [
            { term: 'asReadonly()', definition: 'Returns a strictly readable Signal view hiding `.set()` / `.update()` from external callers.' },
            { term: 'NgRx SignalStore', definition: 'Modern functional Signal-native store library supporting composable `withState`, `withComputed`, and `withMethods`.' }
          ],
          code: `function createEncapsulatedStore(initial: string[]) {\n  let items = [...initial];\n  return {\n    read() { return [...items]; },\n    add(x: string) { if (x.trim()) items = [...items, x.trim()]; },\n    count() { return items.length; }\n  };\n}\nconst store = createEncapsulatedStore(['dsa']);\nstore.add('angular');\nconsole.log('count:', store.count(), 'items:', JSON.stringify(store.read()));`,
          expectedOutput: 'count: 2 items: ["dsa","angular"]',
          lineByLine: [
            { line: 'read: () => [...items]', explanation: 'Prevents callers from mutating internal store arrays behind service invariants.' }
          ],
          exercise: {
            title: 'Readonly Store Mutation Guard',
            question: 'Simulate encapsulated `patchStatus(curr, next)` allowing strictly `"idle"|"saving"|"done"` cleanly (`stdin`: `saving` -> `OK:saving`, `bogus` -> `REJECT`).',
            requirements: ['Validate allowed finite states inside store updater method', 'Print exact verdict'],
            starterCode: `const ALLOWED = new Set(['idle', 'saving', 'done']);\nfunction patchStatus(next: string): string {\n  // TODO\n}\nconsole.log(patchStatus((stdin || 'saving').trim()));`,
            hint: 'Return `ALLOWED.has(next) ? "OK:" + next : "REJECT"`.',
            testCases: [
              { input: 'saving', expectedOutput: 'OK:saving' },
              { input: 'bogus', expectedOutput: 'REJECT' }
            ],
            solutionCode: `const ALLOWED = new Set(['idle', 'saving', 'done']);\nfunction patchStatus(next: string): string {\n  return ALLOWED.has(next) ? 'OK:' + next : 'REJECT';\n}\nconsole.log(patchStatus((stdin || 'saving').trim()));`,
            solutionExplanation: 'Shows why encapsulating `.set()` inside validated store methods prevents invalid external state.'
          },
          mcqs: [
            { q: 'Why declare `private _user = signal(null); readonly user = this._user.asReadonly();` inside Angular services?', opts: ['Smaller JS', 'Templates and child components still track reactive updates cleanly while `.set()`/`.update()` stay strictly encapsulated behind safe service actions!', 'Required for CSS', 'Faster HTML'], ans: 1, exp: 'Clean unidirectional mutation discipline.' },
            { q: 'Advantage of modern NgRx `signalStore()` over classic `@ngrx/store` + Actions + Effects?', opts: ['Deletes TypeScript', 'Dramatically less boilerplate (`withState`, `withComputed`, `withMethods`), Signal-native integration, and full tree-shakability!', 'Runs without Angular', 'Removes HTTP'], ans: 1, exp: 'Combines enterprise scalability cleanly with compact Signal ergonomics.' },
            { q: 'Where should UI state like "whether tooltip #4 is hovered right now" live?', opts: ['Global NgRx store', 'Local component Signal (`isOpen = signal(false)`) right inside the tooltip widget!', 'URL query string', 'LocalStorage'], ans: 1, exp: 'Reserve shared stores strictly for cross-route/shared domain state.' },
            { q: 'How do you connect an async RxJS stream nicely inside NgRx SignalStore?', opts: ['Use `eval`', '`rxMethod<Query>(pipe(debounceTime(300), switchMap(...), tapResponse(...)))`!', 'Put in `ngDoCheck`', 'Global window'], ans: 1, exp: '`rxMethod` preserves RxJS cancellation cleanly inside SignalStore.' },
            { q: 'When building an editable form from Signal store state, clean boundary rule?', opts: ['Mutate store directly on every keystroke', 'Clone initial values into local `FormGroup`, then patch store cleanly on valid submit!', 'Disable Signals', 'Reload route'], ans: 1, exp: 'Allows easy Cancel/Discard without corrupting shared store cache.' }
          ]
        },
        {
          id: 'ng-testing-jasmine-vitest',
          title: 'Testing Angular Components, Signal Stores & HttpTestingController',
          chapterTitle: 'Chapter 2: RxJS, HTTP & Forms',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Testing Signal inputs/outputs via TestBed', 'HttpTestingController mock flushes', 'Pure unit specs for helpers & signals', 'Testing asynchronous effects'],
          shortSummary: 'Test modern Angular Standalone components cleanly using `fixture.componentRef.setInput(...)`, verify HTTP headers/methods with `HttpTestingController`, and unit-test pure helpers directly.',
          whyImportant: 'Calling `component.mySignal = ...` manually on Signal inputs breaks compilation—Angular `fixture.componentRef.setInput("title", "...")` cleanly tests `OnPush` and Signals!',
          realWorldUse: 'Enterprise CI verification for auth interceptors, pricing calculators, and standalone UI primitives.',
          explanation: [
            'Use `fixture.componentRef.setInput("count", 5)` paired with `await fixture.whenStable()` (or `fixture.detectChanges()`) to simulate real parent template `[count]="5"` updates smoothly.',
            '`provideHttpClientTesting()` + `HttpTestingController.expectOne("/api/tracks").flush(mockData)` asserts URL, HTTP verb, and Authorization interceptor headers reliably without network calls!'
          ],
          howItWorks: '`verify()` on `HttpTestingController` in `afterEach` fails immediately if unexpected stray HTTP requests fired silently.',
          syntax: `fixture.componentRef.setInput('trackId', 'dsa');\nconst req = httpMock.expectOne('/api/tracks/dsa');\nreq.flush({ title: 'DSA' });`,
          keyRules: ['Always call `httpTesting.verify()` in `afterEach` so unexpected HTTP hits get caught.', 'Use `fixture.componentRef.setInput()` to update Signal & OnPush inputs properly in component tests.'],
          commonMistakes: ['Attempting `fixture.componentInstance.myInput = signal("x")` instead of `.setInput()`.', 'Writing slow `TestBed` specs for plain TypeScript validators or Signal stores that run faster cleanly via direct injection/calls!'],
          terminology: [
            { term: 'setInput()', definition: 'ComponentFixture API simulating realistic Angular template binding updates onto `OnPush` and Signal `input()`s.' },
            { term: 'HttpTestingController', definition: 'Angular HTTP test controller matching pending URL requests, verifying headers, and flushing mock payloads.' }
          ],
          code: `function runHttpSpecVerify(pendingRequests: number, expectedUrlMatched: boolean) {\n  if (!expectedUrlMatched) return 'FAIL: Wrong URL';\n  return pendingRequests === 0 ? 'PASS: Verified clean' : 'FAIL: Unmatched requests left (' + pendingRequests + ')';\n}\nconsole.log(runHttpSpecVerify(0, true));\nconsole.log(runHttpSpecVerify(1, true));`,
          expectedOutput: 'PASS: Verified clean\nFAIL: Unmatched requests left (1)',
          lineByLine: [
            { line: 'pendingRequests === 0', explanation: 'Models `httpTesting.verify()` catching unintended stray API requests cleanly.' }
          ],
          exercise: {
            title: 'Mock HTTP Assertion Check',
            question: 'Verify `method:url:expectedMethod:expectedUrl` from `stdin` (`GET:/api/a:GET:/api/a` -> `MATCH`, mismatch -> `MISMATCH`).',
            requirements: ['Assert both HTTP verb and path match cleanly', 'Print exact test verdict'],
            starterCode: `function assertHttpReq(m: string, u: string, em: string, eu: string): string {\n  // TODO\n}\nconst [m, u, em, eu] = (stdin || 'GET:/api/a:GET:/api/a').trim().split(':');\nconsole.log(assertHttpReq(m, u, em, eu));`,
            hint: 'Return `m === em && u === eu ? "MATCH" : "MISMATCH"`.',
            testCases: [
              { input: 'GET:/api/a:GET:/api/a', expectedOutput: 'MATCH' },
              { input: 'POST:/api/a:GET:/api/a', expectedOutput: 'MISMATCH' }
            ],
            solutionCode: `function assertHttpReq(m: string, u: string, em: string, eu: string): string {\n  return m === em && u === eu ? 'MATCH' : 'MISMATCH';\n}\nconst [m, u, em, eu] = (stdin || 'GET:/api/a:GET:/api/a').trim().split(':');\nconsole.log(assertHttpReq(m, u, em, eu));`,
            solutionExplanation: 'Mirrors exact `expectOne(req => req.method === "GET" && req.url === "...")` Angular HTTP specs.'
          },
          mcqs: [
            { q: 'Clean Angular way to pass new values into a `readonly title = input<string>()` Signal inside a `TestBed` unit test?', opts: ['`comp.title.set("Hi")`', '`fixture.componentRef.setInput("title", "Hi")`!', '`window.title = "Hi"`', 'Re-compile HTML'], ans: 1, exp: 'Works identically for Signal `input()`s AND triggers `OnPush` checks.' },
            { q: 'Why ALWAYS call `httpTesting.verify()` inside `afterEach()` in Angular service specs?', opts: ['Clears cookies', 'Fails the test cleanly if code fired an unexpected duplicate or lingering HTTP call!', 'Speeds CSS', 'Resets CSS'], ans: 1, exp: 'Prevents accidental double-fetch regressions silently passing tests.' },
            { q: 'Modern setup providing `HttpClient` + mock testing in Standalone Angular specs (no `HttpClientTestingModule`)?', opts: ['`provideHttp()`', '`providers: [provideHttpClient(), provideHttpClientTesting()]`!', '`NgModule` import', '`withFetch()` alone'], ans: 1, exp: 'Order matters cleanly: `provideHttpClient()` followed by `provideHttpClientTesting()`!' },
            { q: 'Fastest way to unit-test pure `Injector`-independent helpers like `formatDuration(sec)`?', opts: ['Boot `TestBed.configureTestingModule`', 'Import directly in a plain `expect(formatDuration(90)).toBe("1m 30s")` unit test with ZERO `TestBed`!', 'Launch Cypress', 'Render HTML'], ans: 1, exp: 'Sub-millisecond pure logic tests without DOM setup.' },
            { q: 'How do you flush Signal `effect()` notifications cleanly during synchronous unit tests?', opts: ['`setTimeout(1000)`', '`TestBed.flushEffects()` (or `fixture.detectChanges()`)!', 'Reload spec', 'Ignore effects'], ans: 1, exp: '`TestBed.flushEffects()` executes scheduled signal effects deterministically in specs.' }
          ]
        }
      ]
    },
    {
      id: 'ng-m3-architecture-perf-security',
      title: 'Module 3: Performance, Zoneless Angular, Directives & Security',
      description: 'Master Zoneless change detection, CDK virtual scroll, HostDirectives composition, strict sanitization, and NgOptimizedImage performance.',
      topics: [
        {
          id: 'ng-zoneless-change-detection',
          title: 'Zoneless Change Detection (`provideExperimentalZonelessChangeDetection` / v20+)',
          chapterTitle: 'Chapter 3: Performance & Patterns',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['Why Zone.js adds overhead', 'Signal/AsyncPipe notification contract', 'Fixing untracked plain mutable timers', 'Bundle size reduction'],
          shortSummary: 'Eliminate Zone.js monkey-patching overhead and slash bundle size cleanly by driving UI exclusively via Signals, template DOM events, and `async` pipes.',
          whyImportant: 'Removing `zone.js` drops ~15 KB gzipped JS, simplifies stack traces, supports native `async/await` without transpiling down, and avoids unnecessary whole-tree CD checks!',
          realWorldUse: 'High-frequency trading/telemetry grids, clean Web Component embeds, and modern Angular v18+ apps.',
          explanation: [
            'In Zone.js apps, EVERY `mousemove` or `setTimeout` triggers tree-wide change detection; in Zoneless Angular, UI updates happen ONLY when Signals notify, template events fire, `async` pipes emit, or `ChangeDetectorRef.markForCheck()` is explicitly invoked.',
            'Native browser `async/await` and modern `Promise` run untampered cleanly in Zoneless builds!'
          ],
          howItWorks: 'Components adhering to `OnPush` + Signals/AsyncPipe transition cleanly to Zoneless with zero architectural rewrites.',
          syntax: `bootstrapApplication(AppComponent, { providers: [provideZonelessChangeDetection()] });`,
          keyRules: ['Keep every piece of UI-rendered mutable state wrapped cleanly in a `signal()` or Observable `async` pipe.', 'Always test background WebSocket/timer updates under `OnPush` first so Zoneless adoption stays effortless.'],
          commonMistakes: ['Writing `setInterval(() => { this.tick++; }, 1000)` on a plain class field instead of `tick.update(n => n + 1)`—UI freezes completely in Zoneless!', 'Using third-party timer wrappers that mutate fields outside Signal setters.'],
          terminology: [
            { term: 'Zoneless Angular', definition: 'Running Angular purely on explicit Signal/Event/`markForCheck` notifications without global `zone.js` monkey-patching.' },
            { term: 'Fine-Grained Scheduling', definition: 'Checking strictly dirty component views affected by updated Signals instead of whole DOM cascades.' }
          ],
          code: `function checkZonelessReady(usesSignalsForState: boolean, usesOnPushEverywhere: boolean, mutatesRawFieldsInTimers: boolean): string {\n  if (!usesSignalsForState || !usesOnPushEverywhere || mutatesRawFieldsInTimers) return 'FIX_REQUIRED';\n  return 'ZONELESS_READY';\n}\nconsole.log(checkZonelessReady(true, true, false));\nconsole.log(checkZonelessReady(false, true, true));`,
          expectedOutput: 'ZONELESS_READY\nFIX_REQUIRED',
          lineByLine: [
            { line: 'usesSignalsForState && usesOnPushEverywhere && !mutatesRawFieldsInTimers', explanation: 'Preconditions guaranteeing clean Zoneless migration without frozen views.' }
          ],
          exercise: {
            title: 'Zoneless Readiness Validator',
            question: 'Evaluate `signalState:plainTimerMutation` (`true:false` -> `READY`, else `FROZEN_UI`) cleanly from `stdin`.',
            requirements: ['Verify Signals used cleanly AND zero raw field timer mutations', 'Print `"READY"` or `"FROZEN_UI"`'],
            starterCode: `function zonelessCheck(sig: boolean, rawTimer: boolean): string {\n  // TODO\n}\nconst [s, r] = (stdin || 'true:false').trim().split(':');\nconsole.log(zonelessCheck(s === 'true', r === 'true'));`,
            hint: 'Return `sig && !rawTimer ? "READY" : "FROZEN_UI"`.',
            testCases: [
              { input: 'true:false', expectedOutput: 'READY' },
              { input: 'true:true', expectedOutput: 'FROZEN_UI' }
            ],
            solutionCode: `function zonelessCheck(sig: boolean, rawTimer: boolean): string {\n  return sig && !rawTimer ? 'READY' : 'FROZEN_UI';\n}\nconst [s, r] = (stdin || 'true:false').trim().split(':');\nconsole.log(zonelessCheck(s === 'true', r === 'true'));`,
            solutionExplanation: 'Confirms timers update Signals cleanly rather than plain fields ignored by Zoneless schedulers.'
          },
          mcqs: [
            { q: 'What happens in a Zoneless Angular app if a component writes `setTimeout(() => this.status = "Loaded", 500)` on a plain property instead of `status.set("Loaded")`?', opts: ['Compiles fast', 'The DOM stays stuck showing the old `status` value forever because nothing notified Angular change detection!', 'Throws 500 error', 'Auto-reloads'], ans: 1, exp: 'Use `signal()` (or `cdr.markForCheck()`) for async updates cleanly!' },
            { q: 'Concrete benefits gained by migrating cleanly to Zoneless Angular?', opts: ['No CSS needed', 'Eliminates ~15KB `zone.js` runtime overhead, avoids wasted checks on timers/mouse events, and uses native `async/await` cleanly!', 'Removes TypeScript', 'Drops `@for`'], ans: 1, exp: 'Cleaner stack traces and snappier INP.' },
            { q: 'Existing strategy making Zoneless migration smooth right now in current Angular apps?', opts: ['Use Default everywhere', 'Enable `ChangeDetectionStrategy.OnPush` paired with Signals & `async` pipes cleanly across components!', 'Put everything in `ngDoCheck`', 'Use jQuery'], ans: 1, exp: 'Any clean Signal + `OnPush` app already obeys the exact Zoneless contract!' },
            { q: 'Do native template clicks like `<button (click)="plainField = plainField + 1">` still notify Angular in Zoneless?', opts: ['Never', 'Yes—template event listeners automatically notify Angular cleanly (though Signals still win for consistency)!', 'Needs zone.js', 'Silent ignore'], ans: 1, exp: 'Template listener bindings integrate cleanly with Angular CD.' },
            { q: 'What removes `zone.js` completely when ready in `angular.json`?', opts: ['Deleting `@if`', 'Removing `"zone.js"` from `angular.json` `polyfills` array after configuring `provideZonelessChangeDetection()`!', 'Renaming `main.ts`', 'Deleting RxJS'], ans: 1, exp: 'Strips `zone.js` straight out of your production bundle cleanly.' }
          ]
        },
        {
          id: 'ng-hostdirectives-composition',
          title: 'Composition with `hostDirectives`, `@HostListener` & Standalone Directives',
          chapterTitle: 'Chapter 3: Performance & Patterns',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Replacing inheritance with hostDirectives', 'Exposing inner directive inputs/outputs', 'Signal-friendly host metadata', 'Clean keyboard/tooltip directives'],
          shortSummary: 'Compose reusable cross-cutting UI behaviors (tooltips, focus rings, disabled tracking) cleanly onto components via Angular `hostDirectives` rather than deep class inheritance.',
          whyImportant: 'Deep `class IconBtn extends BaseBtn extends FocusableBase` hierarchies tangle constructors; `hostDirectives` mixes clean behavior declaratively without inheritance!',
          realWorldUse: 'Design system interactive wrappers, permission directives, and ripple/tooltip behaviors.',
          explanation: [
            'Attach standalone directives cleanly in `@Component({ hostDirectives: [{ directive: TooltipDirective, inputs: ["tooltip"] }] })`.',
            'Prefer `@Component({ host: { "(keydown.escape)": "close()", "[attr.aria-expanded]": "open()" } })` cleanly over legacy `@HostBinding`/`@HostListener` decorators!'
          ],
          howItWorks: 'Angular instantiates host directives automatically alongside the component element injector and forwards only explicitly listed `inputs`/`outputs`.',
          syntax: `@Component({\n  hostDirectives: [{ directive: FocusRingDirective, inputs: ['ringColor'] }],\n  host: { '(keydown.escape)': 'onEsc()' }\n})`,
          keyRules: ['Use `host: { ... }` metadata cleanly instead of `@HostBinding`/`@HostListener` decorators.', 'Keep `hostDirectives` standalone, decoupled, and explicit in exposed inputs/outputs.'],
          commonMistakes: ['Exposing ALL private directive inputs accidentally or building brittle inheritance hierarchies across UI buttons.'],
          terminology: [
            { term: 'hostDirectives', definition: 'Angular composition array applying standalone directive behaviors cleanly onto a host component.' },
            { term: 'Host Metadata Object', definition: 'Declarative `@Component({ host: { ... } })` bindings connecting host attributes and events cleanly.' }
          ],
          code: `function composeBehaviors(role: string, behaviors: string[]) {\n  const activeDirectives = Array.from(new Set(behaviors));\n  return { role, activeDirectives };\n}\nconsole.log(JSON.stringify(composeBehaviors('button', ['TooltipDirective', 'FocusRingDirective', 'TooltipDirective'])));`,
          expectedOutput: '{"role":"button","activeDirectives":["TooltipDirective","FocusRingDirective"]}',
          lineByLine: [
            { line: 'Array.from(new Set(behaviors))', explanation: 'Attaches distinct standalone behaviors cleanly without class inheritance bloat.' }
          ],
          exercise: {
            title: 'Directive Input Expose Checker',
            question: 'Write `isExposedInput(exposedList, prop)` checking if a `hostDirectives` entry exposes `prop` (`stdin`: `tooltip,delay|delay` -> `true`).',
            requirements: ['Verify explicit opt-in exposure cleanly', 'Output `true` or `false`'],
            starterCode: `function isExposedInput(listRaw: string, prop: string): boolean {\n  // TODO\n}\nconst [l, p] = (stdin || 'tooltip,delay|delay').trim().split('|');\nconsole.log(isExposedInput(l, p));`,
            hint: 'Split `listRaw` on `,` cleanly and check `.includes(prop)`.',
            testCases: [
              { input: 'tooltip,delay|delay', expectedOutput: 'true' },
              { input: 'tooltip|secretId', expectedOutput: 'false' }
            ],
            solutionCode: `function isExposedInput(listRaw: string, prop: string): boolean {\n  return listRaw.split(',').includes(prop);\n}\nconst [l, p] = (stdin || 'tooltip,delay|delay').trim().split('|');\nconsole.log(isExposedInput(l, p));`,
            solutionExplanation: 'Models Angular encapsulating host directive inputs unless listed explicitly.'
          },
          mcqs: [
            { q: 'Why prefer `hostDirectives` composition over `class MyButton extends BaseInteractiveClass` in Angular?', opts: ['Removes CSS', 'Avoids fragile multi-level constructor `super()` hierarchies and mixes standalone focus/tooltip behaviors cleanly!', 'Smaller HTML', 'Runs zone.js'], ans: 1, exp: 'Composition over inheritance shines in Angular UI systems.' },
            { q: 'What happens cleanly if you attach `hostDirectives: [TooltipDirective]` WITHOUT listing `inputs: ["text"]`?', opts: ['Exposes all inputs', 'Directive inputs stay cleanly encapsulated private until explicitly listed in `inputs` (or renamed `inputs: ["text: tooltip"]`)!', 'Compile crash', 'Runs twice'], ans: 1, exp: 'Explicit API contracts keep wrapper components tidy.' },
            { q: 'Modern Angular style recommendation replacing `@HostBinding("class.open")` & `@HostListener("click")` decorators?', opts: ['Global DOM', 'Use declarative `host: { "[class.open]": "isOpen()", "(click)": "toggle()" }` directly inside `@Component`!', 'Use jQuery', 'Put in router'], ans: 1, exp: 'Cleaner metadata inspected smoothly at compile time without extra decorators.' },
            { q: 'Requirement on any directive passed into `hostDirectives`?', opts: ['Must be declared inside `NgModule`', 'Must be `standalone: true`!', 'Must have template', 'Must be root service'], ans: 1, exp: 'Only standalone directives compose cleanly via `hostDirectives`.' },
            { q: 'In `@Component({ host: { "(document:keydown.escape)": "close()" } })`, when does Angular clean up that document listener?', opts: ['Never', 'Automatically when the component destroys cleanly!', 'Manual `removeEventListener`', 'On focus lost'], ans: 1, exp: 'Built-in teardown eliminates leaked global document listeners.' }
          ]
        },
        {
          id: 'ng-security-xss-xsrf',
          title: 'Angular Security: DomSanitizer, Built-in XSS Guard & CSRF `HttpClient`',
          chapterTitle: 'Chapter 3: Performance & Patterns',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Contextual interpolation escaping', 'Dangers of bypassSecurityTrustHtml', 'Automatic XSRF-TOKEN cookie protection', 'Trusted Types readiness'],
          shortSummary: 'Trust Angular contextual auto-escaping (`{{ text }}` & `[href]`) while understanding why calling `bypassSecurityTrustHtml` on user strings destroys XSS safety completely.',
          whyImportant: 'Calling `DomSanitizer.bypassSecurityTrustHtml(userBio)` tells Angular: "I guarantee this string is 100% safe"—allowing `<img onerror>` attacks right through!',
          realWorldUse: 'Markdown CMS embeds, dynamic video iframe allow-lists, and API XSRF cookie authentication.',
          explanation: [
            'Angular sanitizes HTML, Style, URL, and ResourceUrl bindings contextually—turning `javascript:alert(1)` links into harmless `unsafe:javascript:alert(1)`.',
            'If integrating third-party sanitized Markdown/SVG libraries, wrap strictly AFTER an audited sanitizer (DOMPurify), never blindly on raw user strings! And pair `withXsrfConfiguration` when using cookie-auth backends.'
          ],
          howItWorks: '`HttpClient` reads `XSRF-TOKEN` cookie automatically on mutating non-GET requests (to same-origin relative URLs) and copies it cleanly into `X-XSRF-TOKEN` header.',
          syntax: `// Safe pattern: const clean = DOMPurify.sanitize(raw);\n// Safe links: Angular blocks [href]="'javascript:...'" automatically!`,
          keyRules: ['Avoid `bypassSecurityTrust*` on any user-controlled or untrusted URL/HTML data.', 'Prefer explicit allow-listed embed URLs rather than dynamic `<iframe [src]>`.'],
          commonMistakes: ['Seeing Angular block `<iframe [src]="userUrl">` and blindly calling `bypassSecurityTrustResourceUrl(userUrl)` without validating hostname/protocol first!', 'Expecting HttpClient XSRF headers on third-party cross-origin full `https://` requests (sent safely only to relative/same-origin endpoints!).'],
          terminology: [
            { term: 'Contextual Sanitization', definition: 'Angular inspecting binding target (`HTML`, `URL`, `ResourceUrl`) to neutralize dangerous tags/scripts automatically.' },
            { term: 'bypassSecurityTrust*', definition: 'Escape hatch disabling Angular XSS checks—safe ONLY on statically known/pre-sanitized strings.' }
          ],
          code: `function sanitizeEmbedUrl(raw: string, allowedHosts: string[]): string {\n  try {\n    const u = new URL(raw);\n    if (u.protocol !== 'https:' || !allowedHosts.includes(u.hostname)) return 'BLOCKED';\n    return u.href;\n  } catch { return 'BLOCKED'; }\n}\nconsole.log('bad:', sanitizeEmbedUrl('javascript:alert(1)', ['www.youtube-nocookie.com']));\nconsole.log('good:', sanitizeEmbedUrl('https://www.youtube-nocookie.com/embed/123', ['www.youtube-nocookie.com']));`,
          expectedOutput: 'bad: BLOCKED\ngood: https://www.youtube-nocookie.com/embed/123',
          lineByLine: [
            { line: "u.protocol !== 'https:' || !allowedHosts.includes(u.hostname)", explanation: 'Validates embed hosts strictly BEFORE any `bypassSecurityTrustResourceUrl` call.' }
          ],
          exercise: {
            title: 'Angular Pre-Bypass Host Guard',
            question: 'Write `canTrustIframe(url)` returning `"ALLOW"` ONLY for valid `https://` hosts matching `"player.vimeo.com"` else `"BLOCK"` (`stdin`).',
            requirements: ['Check `https:` protocol and exact host cleanly', 'Reject malformed/XSS URIs with `"BLOCK"`'],
            starterCode: `function canTrustIframe(raw: string): string {\n  // TODO\n}\nconsole.log(canTrustIframe((stdin || 'https://player.vimeo.com/video/1').trim()));`,
            hint: 'Use `new URL(raw)` inside `try/catch` checking `protocol === "https:" && hostname === "player.vimeo.com"`.',
            testCases: [
              { input: 'https://player.vimeo.com/video/1', expectedOutput: 'ALLOW' },
              { input: 'javascript:alert(1)', expectedOutput: 'BLOCK' }
            ],
            solutionCode: `function canTrustIframe(raw: string): string {\n  try {\n    const u = new URL(raw);\n    return u.protocol === 'https:' && u.hostname === 'player.vimeo.com' ? 'ALLOW' : 'BLOCK';\n  } catch {\n    return 'BLOCK';\n  }\n}\nconsole.log(canTrustIframe((stdin || 'https://player.vimeo.com/video/1').trim()));`,
            solutionExplanation: 'Enforces strict host/scheme validation prior to trusting embedded media frames.'
          },
          mcqs: [
            { q: 'Why does calling `sanitizer.bypassSecurityTrustHtml(comment)` on raw DB comments re-open XSS completely?', opts: ['CSS slows down', 'Bypass helpers skip ALL Angular HTML sanitization, executing any inline `<img onerror>` / SVG scripts verbatim!', 'Breaks OnPush', 'Throws 404'], ans: 1, exp: 'Only bypass after parsing through an audited HTML sanitizer like DOMPurify.' },
            { q: 'What does Angular do automatically if a variable holds `"javascript:alert(1)"` inside `<a [href]="userLink">`?', opts: ['Executes script', 'Prefixes `"unsafe:"` neutralizer automatically, blocking script execution cleanly!', 'Throws compile crash', 'Reloads route'], ans: 1, exp: 'Built-in URL sanitization protects `[href]` and `[src]` bindings automatically.' },
            { q: 'Built-in Angular `HttpClient` CSRF protection automatically reads which cookie and header on relative mutating requests?', opts: ['`SESSION`', 'Reads `XSRF-TOKEN` cookie -> injects `X-XSRF-TOKEN` header automatically!', '`AUTH_KEY`', '`JWT_RAW`'], ans: 1, exp: 'Seamless CSRF protection when backends issue cookie-based auth.' },
            { q: 'Why should `[innerHTML]="markdownHtml"` NEVER be combined with unvalidated user inputs?', opts: ['Removes spacing', 'Even though `[innerHTML]` strips `<script>`, malicious CSS/untrusted markup still benefits from explicit DOMPurify sanitization before binding!', 'Blocks forms', 'Skips SSR'], ans: 1, exp: 'Defense-in-depth sanitation on user-authored rich text.' },
            { q: 'Why MUST Angular `HttpClient` NOT send automatic `X-XSRF-TOKEN` headers to external full-origin URLs (`https://other-api.com/...`)?', opts: ['No reason', 'Sending your site’s CSRF token to untrusted third-party domains would leak your session anti-CSRF secret!', 'Blocked by HTML', 'Requires JSONP'], ans: 1, exp: 'Only relative/allow-listed same-origin requests should receive CSRF tokens cleanly.' }
          ]
        },
        {
          id: 'ng-cdk-virtual-a11y',
          title: 'Angular Performance & A11y: `NgOptimizedImage`, CDK Virtual Scroll & `a11y`',
          chapterTitle: 'Chapter 3: Performance & Patterns',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['NgOptimizedImage priority & CLS lock', 'CDK scrolling VirtualScrollViewport', 'FocusTrap & LiveAnnouncer accessibility', 'Avoiding innerHTML scroll traps'],
          shortSummary: 'Ace Core Web Vitals using `NgOptimizedImage` (`ngSrc` + `priority`), render massive lists cleanly with `@angular/cdk/scrolling`, and keep dialogs keyboard-accessible via CDK `a11y`.',
          whyImportant: '`NgOptimizedImage` catches missing dimensions and mis-prioritized hero LCP images loudly in dev mode right before performance regressions ship.',
          realWorldUse: 'Fast course banners, 50,000-row enterprise audit logs, and ARIA-compliant command dialogs.',
          explanation: [
            'Replace `<img src="hero.png">` with `<img ngSrc="hero.png" width="800" height="450" priority />` (`NgOptimizedImage` enforces lazy-loading everywhere else and `fetchpriority="high"` on LCP heroes!).',
            'Use Angular CDK `LiveAnnouncer` + `cdkTrapFocus` cleanly when building custom modals and screen-reader status banners.'
          ],
          howItWorks: '`cdk-virtual-scroll-viewport` mounts strictly visible viewport rows + overscan (`minBufferPx`/`maxBufferPx`) matching exact fixed `itemSize` heights smoothly at 60fps.',
          syntax: `<img ngSrc="/hero.webp" width="1200" height="600" priority alt="Hero banner" />\n<cdk-virtual-scroll-viewport itemSize="48">...</cdk-virtual-scroll-viewport>`,
          keyRules: ['Set `priority` ONLY on above-the-fold LCP `ngSrc` images.', 'Provide explicit `width`/`height` (or `fill` inside a sized relative container) on `NgOptimizedImage`.'],
          commonMistakes: ['Putting `priority` on 30 list icons kills hero LCP preload benefits cleanly!', 'Forgetting `itemSize` or wrapping virtual-scroll items with fluctuating unmeasured heights causes scrollbar jump bugs.'],
          terminology: [
            { term: 'NgOptimizedImage', definition: 'Built-in `@angular/common` image directive enforcing `fetchpriority`, `srcset`, lazy defaults, and zero-CLS aspect sizing.' },
            { term: 'LiveAnnouncer', definition: 'Angular CDK service injecting clean `aria-live="polite"` notifications for screen readers without stealing focus.' }
          ],
          code: `function selectLcpImageRule(aboveFold: boolean) {\n  const priority = aboveFold;\n  const loading = aboveFold ? 'eager' : 'lazy';\n  return { priority, loading };\n}\nconsole.log('hero:', JSON.stringify(selectLcpImageRule(true)));\nconsole.log('card4:', JSON.stringify(selectLcpImageRule(false)));`,
          expectedOutput: 'hero: {"priority":true,"loading":"eager"}\ncard4: {"priority":false,"loading":"lazy"}',
          lineByLine: [
            { line: 'aboveFold ? { priority: true, loading: \'eager\' }', explanation: 'Mirrors `NgOptimizedImage` enforcing lazy loading everywhere except explicit `priority` heroes.' }
          ],
          exercise: {
            title: 'NgOptimizedImage Priority Budget',
            question: 'Write `priorityCheck(isHero)` returning `"PRIORITY_EAGER"` for `"true"` and `"LAZY_DEFER"` for `"false"` (`stdin`).',
            requirements: ['Restrict `priority` solely to primary above-the-fold hero images', 'Print clean directive mode'],
            starterCode: `function priorityCheck(isHero: string): string {\n  // TODO\n}\nconsole.log(priorityCheck((stdin || 'false').trim()));`,
            hint: 'Return `isHero === "true" ? "PRIORITY_EAGER" : "LAZY_DEFER"`.',
            testCases: [
              { input: 'true', expectedOutput: 'PRIORITY_EAGER' },
              { input: 'false', expectedOutput: 'LAZY_DEFER' }
            ],
            solutionCode: `function priorityCheck(isHero: string): string {\n  return isHero === 'true' ? 'PRIORITY_EAGER' : 'LAZY_DEFER';\n}\nconsole.log(priorityCheck((stdin || 'false').trim()));`,
            solutionExplanation: 'Protects Core Web Vitals LCP preload priority cleanly.'
          },
          mcqs: [
            { q: 'Three things `<img ngSrc="banner.jpg" width="600" height="300" priority>` gives you automatically in `NgOptimizedImage`?', opts: ['Auto DB backup', 'Prevents CLS with ratio sizing, injects `fetchpriority="high"` + preload check on LCP heroes, and sets `loading="lazy"` everywhere else!', 'Generates Alt text', 'Compresses PNG locally'], ans: 1, exp: 'Built-in guardrails warn loudly in dev if LCP images omit `priority`!' },
            { q: 'Why does Angular CDK `<cdk-virtual-scroll-viewport itemSize="50">` stay silky-smooth across 50,000 log lines?', opts: ['Compresses RAM', 'Recycles and mounts ONLY ~15–20 visible viewport row DOM nodes dynamically as you scroll!', 'Moves to SQL', 'Disables CSS'], ans: 1, exp: 'Constant O(1) active DOM elements regardless of dataset length.' },
            { q: 'Cleanest `@angular/cdk/a11y` helper to speak dynamic filter counts (`"14 matches"`) to blind users without moving cursor focus?', opts: ['`window.alert`', '`inject(LiveAnnouncer).announce("14 matches", "polite")`!', '`tabindex="0"`', 'CSS `content`'], ans: 1, exp: 'Pre-mounts aria-live containers reliably cleanly across screen readers.' },
            { q: 'How do you restrict Tab focus cleanly inside an Angular custom dialog overlay?', opts: ['Disable Tab key', 'Attach `cdkTrapFocus` (`A11yModule`) + `cdkTrapFocusAutoCapture` cleanly!', 'Global z-index', 'Remove buttons'], ans: 1, exp: 'Battle-tested focus wrap handling keyboard & Shift+Tab edge cases.' },
            { q: 'Why does `ngSrc` emit a dev warning when wrapping `<img>` in `height: auto; width: 200px` without matching `width` / `height` HTML ratios?', opts: ['Missing font', 'Aspect mismatch risks distorted scaling or CLS shifts unless `fill` or true aspect attributes match!', 'Syntax error', 'Fails CORS'], ans: 1, exp: 'Ensures crisp non-distorted zero-shift rendering cleanly.' }
          ]
        },
        {
          id: 'ng-workspace-architecture-builds',
          title: 'Angular CLI Budgets, Nx/Standalone Architecture & Production Builds',
          chapterTitle: 'Chapter 3: Performance & Patterns',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['angular.json budget size alerts', 'esbuild / Vite ultra-fast builds', 'Feature-sliced folder boundaries', 'Linting @angular-eslint rules'],
          shortSummary: 'Enforce strict `angular.json` JS/CSS bundle budgets cleanly in CI, structure large Standalone apps by feature domains, and enforce `@angular-eslint` accessibility & lifecycle rules.',
          whyImportant: 'Without `angular.json` initial bundle size budgets (`maximumError: "1mb"`), accidental giant imports silently creep into production JS builds unchecked.',
          realWorldUse: 'Multi-team enterprise repos, Nx monorepo tag boundaries, and CI budget enforcement.',
          explanation: [
            'Angular CLI defaults to the fast `application` builder powered by Vite + esbuild—building production bundles with budget checks (`type: "initial"`, `type: "anyComponentStyle"`).',
            'Enforce `@angular-eslint/template/alt-text`, `@angular-eslint/template/click-events-have-key-events`, and `@angular-eslint/no-lifecycle-call` cleanly in CI.'
          ],
          howItWorks: 'Breaking out shared `ui/` primitives, `core/` singletons (auth/http), and lazy `features/<domain>/` routes prevents circular feature imports cleanly.',
          syntax: `// angular.json budgets: { "type": "initial", "maximumWarning": "500kB", "maximumError": "1MB" }`,
          keyRules: ['Keep per-component CSS tiny using design tokens rather than duplicating large CSS inside component `styles`.', 'Fail CI builds on `@angular-eslint` errors and bundle budget regressions.'],
          commonMistakes: ['Importing heavy `moment.js` or entire icon packs globally into `AppComponent` blowing initial budgets!', 'Allowing `features/billing` and `features/auth` to cross-import circularly without shared boundaries.'],
          terminology: [
            { term: 'CLI Bundle Budget', definition: 'Configurable KB warning/error ceilings inside `angular.json` guarding build bundle growth automatically.' },
            { term: 'anyComponentStyle Budget', definition: 'Size guardrail preventing bloated CSS duplication across Angular component stylesheets.' }
          ],
          code: `function checkBudget(actualKB: number, warnKB = 500, errKB = 1000): 'OK' | 'WARN' | 'FAIL_BUILD' {\n  if (actualKB > errKB) return 'FAIL_BUILD';\n  if (actualKB > warnKB) return 'WARN';\n  return 'OK';\n}\nconsole.log('lean:', checkBudget(320));\nconsole.log('bloated:', checkBudget(1150));`,
          expectedOutput: 'lean: OK\nbloated: FAIL_BUILD',
          lineByLine: [
            { line: 'actualKB > errKB', explanation: 'Stops oversized entry JS bundles right inside `ng build` CI gates.' }
          ],
          exercise: {
            title: 'Angular CLI Budget Gate',
            question: 'Write `budgetStatus(kb)` returning `"OK"` (`<=500`), `"WARN"` (`501..1000`), or `"ERROR"` (`>1000`) (`stdin`: `720` -> `WARN`).',
            requirements: ['Apply Angular default initial budget thresholds cleanly', 'Read KB number from `stdin`'],
            starterCode: `function budgetStatus(kb: number): string {\n  // TODO\n}\nconsole.log(budgetStatus(Number((stdin || '720').trim())));`,
            hint: 'Return `"ERROR"` if `> 1000`, `"WARN"` if `> 500`, else `"OK"`.',
            testCases: [
              { input: '400', expectedOutput: 'OK' },
              { input: '720', expectedOutput: 'WARN' },
              { input: '1200', expectedOutput: 'ERROR' }
            ],
            solutionCode: `function budgetStatus(kb: number): string {\n  if (kb > 1000) return 'ERROR';\n  if (kb > 500) return 'WARN';\n  return 'OK';\n}\nconsole.log(budgetStatus(Number((stdin || '720').trim())));`,
            solutionExplanation: 'Enforces exact Angular `angular.json` size warnings and build-breaking gates.'
          },
          mcqs: [
            { q: 'Why does Angular CLI generate warnings/errors if a single component’s `.css` exceeds `anyComponentStyle` budget (`4kB` / `8kB`)?', opts: ['No CSS grid', 'Angular scopes and INLINES each component’s stylesheet string into compiled JS—heavy repeated imports balloon JS bundle size!', 'Breaks Safari', 'Disables SSR'], ans: 1, exp: 'Put shared grid/utility resets in global `styles.scss`, keeping per-component CSS lean!' },
            { q: 'Which modern Angular builder replaced slower Webpack dev/build pipelines with sub-second Vite + esbuild performance?', opts: ['`@angular-devkit/karma`', '`@angular/build:application`!', '`tsc-watch`', '`grunt`'], ans: 1, exp: 'Default high-speed application builder cleanly unifying client + SSR builds.' },
            { q: 'Architectural purpose of separating `src/app/core/`, `src/app/shared/ui/`, and `src/app/features/`?', opts: ['Longer paths', 'Clear dependency direction preventing `ui` primitives from importing feature business services cleanly!', 'Skips routes', 'Adds NgModules'], ans: 1, exp: 'Makes feature modules modular, lazy-loadable, and testable.' },
            { q: 'ESLint preset checking accessible keyboard events and missing `alt` attributes inside Angular HTML templates automatically?', opts: ['`prettier`', '`@angular-eslint/template/accessibility`!', '`tslint`', '`stylelint`'], ans: 1, exp: 'Catches missing accessible labels right at lint/IDE edit time.' },
            { q: 'Before upgrading Angular major versions cleanly across large repos, which CLI command automates migrations safely?', opts: ['`npm install --force`', '`ng update @angular/core @angular/cli` (runs official schematic migrations)!', 'Manual find/replace', 'Delete lockfile'], ans: 1, exp: 'Runs AST migrations (`@if`, `inject()`, Standalone) safely step by step.' }
          ]
        }
      ]
    },
    {
      id: 'ng-m4-enterprise-advanced',
      title: 'Module 4: Enterprise Angular Architecture, Dynamic Forms, Resource API & Quality',
      description: 'Master Angular v19 resource()/rxResource(), custom ControlValueAccessor bridges, interceptor error resilience, i18n/AOT guarantees, and migration patterns.',
      topics: [
        {
          id: 'ng-resource-async-signals',
          title: 'Reactive Async Resources (`resource()` & `rxResource()`)',
          chapterTitle: 'Chapter 4: Enterprise Patterns',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['Signal-driven async requests', 'Built-in AbortSignal cancellation', 'status() / isLoading() / error()', 'Writable optimistic .set() / .reload()'],
          shortSummary: 'Coordinate async fetches straight from Signal inputs using Angular `resource()` / `rxResource()`, complete with automatic `AbortSignal` cleanup and `.reload()` handles.',
          whyImportant: 'Replacing manual `effect() + signal loading flags + subscription cleanup` for GET fetches cuts dozens of brittle lines cleanly with built-in race cancellation!',
          realWorldUse: 'Parameterized lesson loaders, dependent dropdown pickers, and searchable enterprise grids.',
          explanation: [
            '`resource({ request: () => this.trackId(), loader: ({ request, abortSignal }) => fetchTrack(request, abortSignal) })` re-runs automatically when `trackId()` changes and aborts superseded requests automatically!',
            'Notice `resource()` is tailored cleanly for async READS (`GET`), NOT imperative mutating writes (`POST`/`DELETE` belong in explicit service methods or `exhaustMap`!).'
          ],
          howItWorks: 'Exposes reactive `.value()`, `.isLoading()`, `.error()`, and `.status()` Signals alongside optimistic local updates via `.value.set(...)`.',
          syntax: `readonly track = resource({\n  request: () => this.slug(),\n  loader: ({ request, abortSignal }) => fetch('/api/' + request, { signal: abortSignal }).then(r => r.json())\n});`,
          keyRules: ['Always forward `{ signal: abortSignal }` into `fetch()` inside `resource` loaders.', 'Keep mutations (`POST`, `PATCH`, `DELETE`) out of `resource()`—trigger them explicitly from user actions!'],
          commonMistakes: ['Attempting to execute form submits or payments inside reactive `resource()` loaders (re-runs unexpectedly!).', 'Ignoring `abortSignal` inside custom `loader` fetches leaves racing resolves dangling.'],
          terminology: [
            { term: 'resource()', definition: 'Angular Signal primitive binding reactive request parameters cleanly to an async abortable loader.' },
            { term: 'ResourceStatus', definition: 'Granular state enum (`Idle`, `Loading`, `Reloading`, `Resolved`, `Error`, `Local`) replacing manual booleans.' }
          ],
          code: `function runResourceState(paramChanged: boolean, abortedPrev: boolean, hasErr: boolean) {\n  if (hasErr) return { status: 'Error', value: null, abortedPrev };\n  return { status: paramChanged ? 'Resolved' : 'Idle', abortedPrev };\n}\nconsole.log(JSON.stringify(runResourceState(true, true, false)));`,
          expectedOutput: '{"status":"Resolved","abortedPrev":true}',
          lineByLine: [
            { line: 'abortedPrev: true', explanation: 'Guarantees fast slug switches abort outdated network fetches cleanly.' }
          ],
          exercise: {
            title: 'Resource HTTP Usage Selector',
            question: 'Return `"USE_RESOURCE"` for `"fetchTrackBySlug"`, and `"USE_EXPLICIT_MUTATION"` for `"submitOrder"` or `"deleteRow"` (`stdin`).',
            requirements: ['Reserve `resource()` for reads, explicit methods for writes', 'Print clean strategy name'],
            starterCode: `function pickAsyncApi(op: string): string {\n  // TODO\n}\nconsole.log(pickAsyncApi((stdin || 'submitOrder').trim()));`,
            hint: 'Return `op === "fetchTrackBySlug" ? "USE_RESOURCE" : "USE_EXPLICIT_MUTATION"`.',
            testCases: [
              { input: 'fetchTrackBySlug', expectedOutput: 'USE_RESOURCE' },
              { input: 'submitOrder', expectedOutput: 'USE_EXPLICIT_MUTATION' }
            ],
            solutionCode: `function pickAsyncApi(op: string): string {\n  return op === 'fetchTrackBySlug' ? 'USE_RESOURCE' : 'USE_EXPLICIT_MUTATION';\n}\nconsole.log(pickAsyncApi((stdin || 'submitOrder').trim()));`,
            solutionExplanation: 'Prevents side-effect writes from triggering unexpectedly via reactive parameter changes.'
          },
          mcqs: [
            { q: 'Why does Angular `resource({ request, loader: ({ abortSignal }) => ... })` pass `abortSignal` cleanly into `loader`?', opts: ['Deletes CSS', 'Automatically aborts superseded previous `fetch` calls when `request()` signal changes rapidly!', 'Sets JWT', 'Adds retries'], ans: 1, exp: 'Eliminates network race glitches with zero manual `AbortController` code.' },
            { q: 'Why should `POST /api/checkout` or `DELETE` calls NEVER run inside reactive `resource()` / `effect()`?', opts: ['Too fast', 'Writes/payments are discrete event actions cleanly triggered by user handlers (`exhaustMap` / explicit method), never reactive re-evaluations!', 'Blocked CORS', 'Syntax error'], ans: 1, exp: 'Prevents unintended duplicate mutations.' },
            { q: 'How does `rxResource()` differ from `resource()` cleanly in Angular?', opts: ['No Signals', '`rxResource` `loader` returns an RxJS `Observable` (integrating smoothly with `HttpClient`), auto-cancelling prior streams on new emissions!', 'Only works offline', 'Replaces forms'], ans: 1, exp: 'First-class RxJS `HttpClient` bridge returning reactive Signals.' },
            { q: 'What triggers `trackResource.reload()` explicitly?', opts: ['Page refresh', 'Imperatively forces re-fetching the active `request()` parameter (e.g. clicking a Retry button)!', 'Clears signals', 'Stops Router'], ans: 1, exp: 'Cleanly exposes manual refresh alongside reactive auto-fetching.' },
            { q: 'How do you preserve displaying stale previous rows softly while a new filter page reloads in `resource()`?', opts: ['Render blank', 'Check `res.status() === ResourceStatus.Reloading` cleanly while `.value()` keeps showing previous rows!', 'Hide `<table>`', 'Force reload'], ans: 1, exp: 'Eliminates jarring white flashes during pagination!' }
          ]
        },
        {
          id: 'ng-controlvalueaccessor-custom',
          title: 'Custom Form Controls (`ControlValueAccessor`) & `formControlName` Integration',
          chapterTitle: 'Chapter 4: Enterprise Patterns',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['Bridging custom widgets to Reactive Forms', 'NG_VALUE_ACCESSOR multi provider', 'writeValue / registerOnChange / disabled', 'Simpler model() alternative cleanly'],
          shortSummary: 'Integrate custom rating stars, tag pickers, and date widgets seamlessly into Angular `FormGroup`s via `ControlValueAccessor` (respecting `disable()` and `touched`!).',
          whyImportant: 'Custom pickers that skip `ControlValueAccessor` cannot integrate with parent `FormGroup.valid`, `touched`, or `.disable()` cleanly unless explicitly wired (or bridged via Signal `model()`).',
          realWorldUse: 'OTP PIN boxes, rich star ratings, currency sliders, and multi-tag dropdowns.',
          explanation: [
            'Implement the 4 `ControlValueAccessor` contract hooks: `writeValue(v)` (parent -> UI), `registerOnChange(fn)` (UI -> parent), `registerOnTouched(fn)` (blur), and `setDisabledState(isDisabled)` (`form.disable()`!).',
            'Note: In pure Signal forms architectures without `ReactiveFormsModule`, a simple `model<T>()` input/output is far lighter cleanly—reserve `ControlValueAccessor` strictly for `formControlName` compatibility.'
          ],
          howItWorks: 'Register `{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => StarRatingComponent), multi: true }` cleanly inside component `providers`.',
          syntax: `providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => RatingInput), multi: true }]`,
          keyRules: ['Always implement `setDisabledState` cleanly so parent `control.disable()` visually disables the widget.', 'Call registered `onTouched()` cleanly on blur/interaction so Angular validation classes (`ng-touched`) work!'],
          commonMistakes: ['Calling `this.onChange(val)` inside `writeValue(val)`—triggers circular valueChanges loops!', 'Omitting `multi: true` overwrites built-in Angular control accessors!'],
          terminology: [
            { term: 'ControlValueAccessor', definition: 'Angular Forms interface connecting custom UI widgets seamlessly with `formControlName` and `ngModel`.' },
            { term: 'setDisabledState', definition: 'CVA callback invoked by Angular when a parent `FormControl` toggles `.disable()` / `.enable()`.' }
          ],
          code: `function runCvaLifecycle(parentVal: number, userClickVal: number, isDisabled: boolean) {\n  let ui = parentVal;\n  let emittedToForm = null;\n  if (!isDisabled) { ui = userClickVal; emittedToForm = userClickVal; }\n  return { ui, emittedToForm };\n}\nconsole.log('active:', JSON.stringify(runCvaLifecycle(3, 5, false)));\nconsole.log('disabled:', JSON.stringify(runCvaLifecycle(3, 5, true)));`,
          expectedOutput: 'active: {"ui":5,"emittedToForm":5}\ndisabled: {"ui":3,"emittedToForm":null}',
          lineByLine: [
            { line: 'if (!isDisabled)', explanation: 'Honors `setDisabledState(true)` blocking user clicks on disabled custom controls.' }
          ],
          exercise: {
            title: 'CVA Method Role Matcher',
            question: 'Map `"writeValue"` -> `"parent->UI"`, `"onChange"` -> `"UI->parent"`, `"onTouched"` -> `"blur-touched"` (`stdin`).',
            requirements: ['Identify exact data direction of ControlValueAccessor methods', 'Read method name from `stdin`'],
            starterCode: `function cvaDirection(fn: string): string {\n  // TODO\n}\nconsole.log(cvaDirection((stdin || 'writeValue').trim()));`,
            hint: 'Lookup map for the 3 CVA bridge hooks.',
            testCases: [
              { input: 'writeValue', expectedOutput: 'parent->UI' },
              { input: 'onChange', expectedOutput: 'UI->parent' },
              { input: 'onTouched', expectedOutput: 'blur-touched' }
            ],
            solutionCode: `function cvaDirection(fn: string): string {\n  const m = new Map([['writeValue', 'parent->UI'], ['onChange', 'UI->parent'], ['onTouched', 'blur-touched']]);\n  return m.get(fn) || 'unknown';\n}\nconsole.log(cvaDirection((stdin || 'writeValue').trim()));`,
            solutionExplanation: 'Clarifies exact boundary preventing circular `writeValue` -> `onChange` feedback loops.'
          },
          mcqs: [
            { q: 'Why must `writeValue(val)` NEVER call `this.onChange(val)` inside a `ControlValueAccessor`?', opts: ['Syntax crash', '`writeValue` only updates the visual UI when Angular sets/patches the model; calling `onChange` fires spurious `valueChanges` and dirty flags!', 'Disables blur', 'Slows CSS'], ans: 1, exp: 'Only invoke `onChange` in response to genuine user edits.' },
            { q: 'Why MUST `{ provide: NG_VALUE_ACCESSOR, ..., multi: true }` include `multi: true`?', opts: ['Loads faster', 'Allows multiple accessors cleanly across Angular form providers without crashing single-provider overrides!', 'Enables SSR', 'Fixes CORS'], ans: 1, exp: 'Required Angular forms multi-provider registration convention.' },
            { q: 'When a custom tag-picker forgets `setDisabledState(isDisabled)`, what breaks when a parent calls `form.disable()`?', opts: ['Compiles error', 'The custom widget remains clickable cleanly even though its `FormControl` says disabled!', 'Deletes CSS', 'Logs warning'], ans: 1, exp: 'Always wire disabled signals inside custom controls cleanly.' },
            { q: 'Why call `this.onTouched()` inside `onBlur` on a custom input wrapper?', opts: ['Saves password', 'Transitions Angular status cleanly to `ng-touched` so conditional field error banners actually appear!', 'Clears value', 'Resets form'], ans: 1, exp: 'Matches native `<input>` validation trigger timing cleanly.' },
            { q: 'When building an app purely around Signals WITHOUT `ReactiveFormsModule`, simpler custom input contract than CVA?', opts: ['`NgModule`', 'Signal two-way `value = model<T>()` + `disabled = input(false)`!', 'Global store', '`eval`'], ans: 1, exp: 'Much less boilerplate when CVA/FormGroup integration isn’t needed.' }
          ]
        },
        {
          id: 'ng-interceptors-errors-resilience',
          title: 'HTTP Error Handling, Token Refresh Locks & Resilient Interceptors',
          chapterTitle: 'Chapter 4: Enterprise Patterns',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['Single-flight 401 refresh lock', 'Avoiding infinite retry loops on /auth/refresh', 'Selective exponential backoff (503/429)', 'Bypassing auth headers via HttpContext'],
          shortSummary: 'Build rock-solid `HttpInterceptorFn` error handlers that retry transient 503s selectively, NEVER attach auth tokens onto external public URLs, and single-flight 401 refreshes.',
          whyImportant: 'When 5 concurrent API calls return 401 simultaneously, launching 5 parallel `/auth/refresh` requests revokes tokens in rotation schemes cleanly avoided via a single-flight lock!',
          realWorldUse: 'OAuth/JWT refresh pipelines, public vs authenticated `HttpContextToken` exclusions, and resilient backoff.',
          explanation: [
            'Use `HttpContextToken(() => false)` (`IS_PUBLIC_API`) so callers opt specific endpoints out cleanly without brittle URL string matching inside auth interceptors.',
            'Guard `401` interceptor refresh against `/auth/refresh` itself (`!req.url.includes("/auth/refresh")`) and coalesce concurrent 401s onto ONE shared in-flight `refresh$` stream!'
          ],
          howItWorks: 'Retrying client `400 Bad Request` or `403 Forbidden` wastes bandwidth cleanly—only retry idempotent `GET` on transient `502`/`503`/`504` failures.',
          syntax: `export const SKIP_AUTH = new HttpContextToken<boolean>(() => false);\n// Caller: http.get('/public', { context: new HttpContext().set(SKIP_AUTH, true) })`,
          keyRules: ['Skip `Authorization` headers when `SKIP_AUTH` context token is true or URL points outside trusted API origin.', 'Never retry non-idempotent POST/400 errors automatically!'],
          commonMistakes: ['Infinite `401` loop when interceptor catches `401` on `/auth/refresh` itself and retries refreshing endlessly!', 'Forwarding internal JWT `Bearer` tokens onto external S3/CDN third-party URLs!'],
          terminology: [
            { term: 'HttpContextToken', definition: 'Type-safe per-request metadata flag passed cleanly into `HttpClient` options to instruct interceptors.' },
            { term: 'Single-Flight Refresh', definition: 'Coalescing N simultaneous 401 responses onto ONE single `/refresh` request replaying pending calls once resolved.' }
          ],
          code: `function shouldRetryHttp(method: string, status: number, attempt: number): boolean {\n  const idempotent = method === 'GET' || method === 'HEAD';\n  const transient = status === 502 || status === 503 || status === 504;\n  return idempotent && transient && attempt < 3;\n}\nconsole.log('GET 503 #1:', shouldRetryHttp('GET', 503, 1));\nconsole.log('POST 503 #1:', shouldRetryHttp('POST', 503, 1));\nconsole.log('GET 400 #1:', shouldRetryHttp('GET', 400, 1));`,
          expectedOutput: 'GET 503 #1: true\nPOST 503 #1: false\nGET 400 #1: false',
          lineByLine: [
            { line: "idempotent && transient && attempt < 3", explanation: 'Retries strictly idempotent GETs on temporary gateway errors, never retrying client 4xx or duplicate POSTs!' }
          ],
          exercise: {
            title: 'Interceptor Auth & 401 Safety Guard',
            question: 'Return `"SKIP_REFRESH"` if URL ends with `"/refresh"`, `"ATTACH_TOKEN"` if `!skipAuth && status === 200`, or `"DO_SINGLE_REFRESH"` (`stdin`: `/auth/refresh:false:401`).',
            requirements: ['Guard `/refresh` URL cleanly from recursive 401 handling', 'Parse `url:skipAuth:status` cleanly'],
            starterCode: `function authPolicy(url: string, skip: boolean, status: number): string {\n  // TODO\n}\nconst [u, sk, st] = (stdin || '/auth/refresh:false:401').trim().split(':');\nconsole.log(authPolicy(u, sk === 'true', Number(st)));`,
            hint: 'Check `url.endsWith("/refresh")` first -> `"SKIP_REFRESH"`, else if `status === 401 && !skip` -> `"DO_SINGLE_REFRESH"`, else `"ATTACH_TOKEN"`.',
            testCases: [
              { input: '/auth/refresh:false:401', expectedOutput: 'SKIP_REFRESH' },
              { input: '/api/me:false:401', expectedOutput: 'DO_SINGLE_REFRESH' }
            ],
            solutionCode: `function authPolicy(url: string, skip: boolean, status: number): string {\n  if (url.endsWith('/refresh')) return 'SKIP_REFRESH';\n  if (status === 401 && !skip) return 'DO_SINGLE_REFRESH';\n  return 'ATTACH_TOKEN';\n}\nconst [u, sk, st] = (stdin || '/auth/refresh:false:401').trim().split(':');\nconsole.log(authPolicy(u, sk === 'true', Number(st)));`,
            solutionExplanation: 'Prevents infinite 401 interceptor recursion and protects token security.'
          },
          mcqs: [
            { q: 'What fatal bug happens when an auth interceptor tries refreshing tokens on `401` WITHOUT excluding the `/auth/refresh` endpoint itself?', opts: ['404 redirect', 'An expired refresh token gets `401` on `/auth/refresh` and recursively triggers infinite `401` refresh loops!', 'Silent logout', 'Drops CSS'], ans: 1, exp: 'Exclude `/auth/refresh` explicitly from 401 retry recursion.' },
            { q: 'Cleanest official Angular API to tell `authInterceptor` NOT to inject an Auth header on one public call?', opts: ['Global flag', '`HttpContext` + `new HttpContextToken(() => false)` passed directly per `http.get(..., { context })`!', 'Query param `?noauth=1`', 'Mutate URL string'], ans: 1, exp: 'Strongly typed per-request interceptor metadata without polluting HTTP URLs.' },
            { q: 'Security reason NEVER to attach internal API `Bearer` tokens blindly inside interceptors onto every outgoing `req` regardless of host?', opts: ['Slower math', 'Requests to third-party domains (S3 upload links or public APIs) would leak your user’s private Bearer JWT externally!', 'Syntax error', 'Fails OnPush'], ans: 1, exp: 'Check `req.url.startsWith(apiOrigin)` (or relative `/api/`) before attaching credentials!' },
            { q: 'When 4 dashboard widgets all fail with `401` at the same instant, why use a single shared `BehaviorSubject`/in-flight refresh Observable lock?', opts: ['Saves RAM', 'Prevents 4 simultaneous refresh calls where #1 rotates the single-use refresh token and #2–#4 crash logging the user out!', 'Faster CSS', 'Adds SSR'], ans: 1, exp: 'Coalesces parallel 401s cleanly behind one refresh flight.' },
            { q: 'Why NEVER auto-retry failed `POST /api/payments` on HTTP `504` in a global interceptor?', opts: ['Browser blocks POST', 'Without idempotency keys, retrying unknown `504` outcomes risks charging the user’s card twice!', 'Disabled in HTTP', 'Slows JSON'], ans: 1, exp: 'Restrict blind automatic retries strictly to safe idempotent `GET` / `HEAD` calls.' }
          ]
        },
        {
          id: 'ng-i18n-aot-strictness',
          title: 'Strict TypeScript, Angular AOT Compiler Flags & Built-in i18n',
          chapterTitle: 'Chapter 4: Enterprise Patterns',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['strictTemplates template checking', 'noImplicitOverride clean subclasses', 'Compile-time i18n zero-runtime cost', 'ICU pluralization rules'],
          shortSummary: 'Catch missing template bindings early with `strictTemplates: true` in `tsconfig.json` and leverage Angular compile-time `i18n` for zero-bundle multi-locale static builds.',
          whyImportant: 'Enabling `strictTemplates: true` catches mismatched `@for` property names, wrong `[count]` types, and nullable signal bindings directly at compile time instead of runtime.',
          realWorldUse: 'High-compliance finance/healthcare apps and ultra-fast multi-locale static builds.',
          explanation: [
            'Keep `strict: true` alongside `angularCompilerOptions: { strictTemplates: true, strictInjectionParameters: true }` enabled in every Angular repository.',
            'Angular’s built-in `i18n` compiles translated templates per locale at build time so users download ZERO translation dictionary overhead!'
          ],
          howItWorks: 'ICU plural clauses (`{count, plural, =0 {No tracks} =1 {1 track} other {{{count}} tracks}}`) handle complex plural grammar natively right inside templates.',
          syntax: `"angularCompilerOptions": { "strictTemplates": true, "strictInjectionParameters": true }`,
          keyRules: ['Keep `strictTemplates: true` ON across every Angular project.', 'Use ICU plural syntax for grammatically accurate counts (`1 track` vs `2 tracks`).'],
          commonMistakes: ['Writing hardcoded `{{ count }} items` yielding sloppy `"1 items"` or `"0 modules"` grammar.', 'Disabling `strictTemplates` to quiet migration errors instead of narrowing null types properly.'],
          terminology: [
            { term: 'strictTemplates', definition: 'Angular AOT flag enforcing full TypeScript type checking across every template expression and directive binding.' },
            { term: 'ICU Plural Clause', definition: 'Localized grammar expression formatting `=0`, `=1`, and `other` count phrases accurately.' }
          ],
          code: `function formatIcuCount(count: number, singular: string, plural: string): string {\n  if (count === 0) return 'No ' + plural;\n  if (count === 1) return '1 ' + singular;\n  return count + ' ' + plural;\n}\nconsole.log(formatIcuCount(0, 'track', 'tracks'));\nconsole.log(formatIcuCount(1, 'track', 'tracks'));\nconsole.log(formatIcuCount(68, 'track', 'tracks'));`,
          expectedOutput: 'No tracks\n1 track\n68 tracks',
          lineByLine: [
            { line: "count === 1 ? '1 ' + singular", explanation: 'Prevents `"1 tracks"` grammar glitches consistently across UI badges.' }
          ],
          exercise: {
            title: 'Plural-Safe UI Label Builder',
            question: 'Format `n:word` from `stdin` (`1:Module` -> `1 Module`, `3:Module` -> `3 Modules`, `0:Module` -> `0 Modules`).',
            requirements: ['Append `"s"` cleanly unless `n === 1`', 'Print exact count + word phrase'],
            starterCode: `function pluralLabel(n: number, word: string): string {\n  // TODO\n}\nconst [n, w] = (stdin || '1:Module').trim().split(':');\nconsole.log(pluralLabel(Number(n), w));`,
            hint: 'Return `n === 1 ? "1 " + word : n + " " + word + "s"`.',
            testCases: [
              { input: '1:Module', expectedOutput: '1 Module' },
              { input: '3:Module', expectedOutput: '3 Modules' }
            ],
            solutionCode: `function pluralLabel(n: number, word: string): string {\n  return n === 1 ? '1 ' + word : n + ' ' + word + 's';\n}\nconst [n, w] = (stdin || '1:Module').trim().split(':');\nconsole.log(pluralLabel(Number(n), w));`,
            solutionExplanation: 'Eliminates amateur `"1 Modules"` / `"1 Topics"` UI grammar bugs cleanly.'
          },
          mcqs: [
            { q: 'What catches `<app-badge [count]="\'abc\'" />` when `count = input<number>(0)` BEFORE runtime?', opts: ['Browser dev tools', '`strictTemplates: true` inside `tsconfig.json` `angularCompilerOptions`!', 'CSS validator', 'Zone.js'], ans: 1, exp: 'Type-checks every Angular template binding directly during `ng build` / IDE edits.' },
            { q: 'Performance strength of Angular built-in compile-time `i18n` compared to runtime JSON translation libraries?', opts: ['No JSON parsing needed by client!', 'Builds dedicated per-locale static bundles containing ONLY that language with zero translation dictionary download or pipe overhead!', 'Switches instant without reload', 'Adds RxJS'], ans: 1, exp: 'Fastest runtime performance when full-page reload on locale switch is fine (use Transloco/ngx-translate if live zero-reload switches are needed).' },
            { q: 'What does `strictInjectionParameters: true` catch automatically in Angular?', opts: ['CSS leaks', 'Untyped constructor/DI parameters that cannot resolve cleanly without explicit types or `@Inject` tokens!', 'Broken HTML tags', 'Missing `alt`'], ans: 1, exp: 'Prevents cryptic runtime DI resolution failures.' },
            { q: 'Which plural ICU clause solves `"1 Topics"` / `"0 Modules"` bugs natively inside Angular templates?', opts: ['`@switch` alone', '`{count, plural, =0 {0 Modules} =1 {1 Module} other {{{count}} Modules}}`!', '`JSON.stringify`', '`track $index`'], ans: 1, exp: 'Standard Unicode ICU localization grammar built cleanly into Angular.' },
            { q: 'Why keep `noImplicitOverride: true` enabled cleanly in TypeScript Angular apps?', opts: ['Removes `inject()`', 'Prevents accidental base-class method mismatches when subclassing directives cleanly!', 'Skips tests', 'Adds fonts'], ans: 1, exp: 'Catches stale method names if base classes rename hooks.' }
          ]
        },
        {
          id: 'ng-migrations-modern-checklist',
          title: 'Legacy-to-Modern Angular Migration Guide (`NgModule` -> Standalone/Signals)',
          chapterTitle: 'Chapter 4: Enterprise Patterns',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Incremental schematic migrations', 'NgModule -> Standalone migration order', 'Zone + OnPush -> Signals stepwise', 'Zero big-bang rewrites'],
          shortSummary: 'Modernize legacy Angular apps safely file-by-file using official schematics (`standalone`, `control-flow`, `inject`) without halting feature delivery.',
          whyImportant: 'Enterprise Angular teams carry 500-component codebases; knowing safe incremental migration order keeps builds green on every PR.',
          realWorldUse: 'Updating v14–v16 enterprise repos smoothly to v19+ Signals & `@if/@for`.',
          explanation: [
            'Standalone components interoperate bidirectionally with existing `NgModule`s—migrate leaf components first, remove redundant declarations cleanly via `ng g @angular/core:standalone`, then swap `bootstrapApplication()` last!',
            'Run official control-flow (`control-flow`) and `inject` (`inject-migration`) CLI schematics incrementally one feature folder per PR cleanly.'
          ],
          howItWorks: 'Because Standalone components simply import into legacy `@NgModule({ imports: [NewStandaloneCard] })`, modern and legacy modules coexist cleanly throughout migration.',
          syntax: `// Safe order: 1) ng g @angular/core:standalone -> 2) control-flow (@if/@for) -> 3) OnPush + Signals -> 4) Zoneless`,
          keyRules: ['Migrate incrementally feature-by-feature using official Angular schematics, keeping CI green on every commit.', 'Adopt `OnPush` + Signals before flipping global Zoneless mode!'],
          commonMistakes: ['Rewriting an entire 400-component repo in one giant 6-month branch.', 'Switching straight to `provideZonelessChangeDetection()` before auditing old `Zone`-dependent timers!'],
          terminology: [
            { term: 'CLI Schematic', definition: 'Automated Angular AST code-transform script upgrading syntax (`@if`, `inject()`, Standalone) safely.' },
            { term: 'Bidirectional Interop', definition: 'Capability of Standalone components to import NgModules AND NgModules to import Standalone components cleanly.' }
          ],
          code: `function nextMigrationPhase(stepIndex: number): string {\n  const phases = ['1:StandaloneComponents', '2:ControlFlow(@if/@for)', '3:InjectAndSignals', '4:ZonelessCheck'];\n  return phases[stepIndex] || 'DONE';\n}\nconsole.log([0, 1, 2, 3].map(nextMigrationPhase).join(' -> '));`,
          expectedOutput: '1:StandaloneComponents -> 2:ControlFlow(@if/@for) -> 3:InjectAndSignals -> 4:ZonelessCheck',
          lineByLine: [
            { line: "['1:StandaloneComponents', ...]", explanation: 'Lays out safe green-PR incremental migration path without risky rewrites.' }
          ],
          exercise: {
            title: 'Incremental Migration Phase Ordering',
            question: 'Write `migrationStep(phase)` validating order: `"standalone"` (1) -> `"control-flow"` (2) -> `"signals"` (3) -> `"zoneless"` (4) (`stdin`: `signals`).',
            requirements: ['Return numeric phase order `1..4` cleanly', 'Handle input string from `stdin`'],
            starterCode: `function migrationOrder(phase: string): number {\n  // TODO\n}\nconsole.log(migrationOrder((stdin || 'signals').trim()));`,
            hint: 'Lookup `{ standalone: 1, "control-flow": 2, signals: 3, zoneless: 4 }`.',
            testCases: [
              { input: 'standalone', expectedOutput: '1' },
              { input: 'signals', expectedOutput: '3' },
              { input: 'zoneless', expectedOutput: '4' }
            ],
            solutionCode: `function migrationOrder(phase: string): number {\n  const map: Record<string, number> = { standalone: 1, 'control-flow': 2, signals: 3, zoneless: 4 };\n  return map[phase] || 0;\n}\nconsole.log(migrationOrder((stdin || 'signals').trim()));`,
            solutionExplanation: 'Mirrors safe step-by-step Angular modernization from NgModules to Zoneless Signals.'
          },
          mcqs: [
            { q: 'Why can a legacy Angular app adopt `standalone: true` components cleanly BEFORE deleting root `AppModule`?', opts: ['Requires two compilers', 'Existing `NgModule`s can cleanly list Standalone components directly inside their `imports: [...]` array!', 'Deletes Router', 'Skips CSS'], ans: 1, exp: 'Enables gradual bottom-up migration with zero downtime.' },
            { q: 'Official Angular CLI generator migrating `*ngIf` / `*ngFor` / `*ngSwitch` to `@if` / `@for` / `@switch`?', opts: ['`ng build --prod`', '`ng generate @angular/core:control-flow`!', '`ng test`', '`ng lint --fix`'], ans: 1, exp: 'Transforms templates safely across specified directories.' },
            { q: 'Why MUST a team migrate plain mutable class fields to `signal()` / `async` pipe BEFORE enabling Zoneless mode?', opts: ['No reason', 'Without Zone.js intercepting timers/async promises, un-signaled plain field updates will NOT trigger DOM refreshes!', 'Faster CSS', 'Adds cookies'], ans: 1, exp: 'Signals + `OnPush` guarantee Zoneless readiness automatically.' },
            { q: 'How can one legacy component keep working temporarily if converting an older `NgModule` pipe/directive is huge?', opts: ['Delete the pipe', 'Standalone components can cleanly put `imports: [LegacySharedModule]` temporarily while migrating gradually!', 'Use `eval`', 'Duplicate code'], ans: 1, exp: 'Bidirectional interop works smoothly both directions.' },
            { q: 'Which automated schematic converts legacy constructor parameters cleanly to functional `inject()`?', opts: ['`ng update`', '`ng generate @angular/core:inject`!', '`ng add`', '`ng new`'], ans: 1, exp: 'Safely converts classes cleanly directory by directory.' }
          ]
        },
        {
          id: 'ng-defer-triggers-prefetch',
          title: 'Granular `@defer` Triggers, Prefetching & Incremental Subtrees',
          chapterTitle: 'Chapter 4: Enterprise Patterns',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['on viewport / on interaction / on idle', 'prefetch on idle pairing', '@placeholder minimum duration', 'Avoiding eager static imports trap'],
          shortSummary: 'Split heavy below-the-fold widgets out of initial Angular bundles cleanly via declarative `@defer (on viewport; prefetch on idle)` triggers without manual dynamic Router plumbing.',
          whyImportant: 'Lazy-loading heavy chart widgets via `@defer` shrinks initial route JavaScript cleanly, while `prefetch on idle` prevents waiting when users scroll down!',
          realWorldUse: 'Dashboard analytics charts, code playgrounds, comment sections, and heavy PDF viewers.',
          explanation: [
            'Combine loading triggers cleanly with prefetch hints: `@defer (on interaction; prefetch on idle) { <HeavyEditor /> }` so idle bandwidth pre-downloads the chunk quietly before click.',
            'Remember the #1 bundler rule: ensure the deferred component is `standalone: true` and NOT imported inside any eager decorator/query on the same component outside `@defer`.'
          ],
          howItWorks: 'Angular rewrites `@defer` blocks at compile time into dynamic `import()` factory loaders automatically wrapped in Placeholder, Loading, and Error view slots.',
          syntax: `@defer (on viewport; prefetch on idle) {\n  <AnalyticsChart />\n} @placeholder (minimum 150ms) {\n  <ChartSkeleton />\n} @error {\n  <p>Chart failed to load</p>\n}`,
          keyRules: ['Keep `@defer` targets Standalone and free of eager `ViewChild` or constructor usages outside `@defer`.', 'Pair `(minimum 150ms)` on `@placeholder` / `@loading` cleanly to prevent jarring single-frame flicker.'],
          commonMistakes: ['Putting `@defer (on viewport)` WITHOUT an explicit `@placeholder` element throws compile warnings unless viewport trigger can attach to something visible!', 'Accidental static references cancelling bundle chunk splitting silently.'],
          terminology: [
            { term: 'prefetch on idle', definition: '`@defer` modifier quietly downloading a lazy component chunk during browser idle time before interaction.' },
            { term: '@placeholder', definition: 'Visible pre-load element (e.g., skeleton card) acting as intersection anchor for `@defer (on viewport)`.' }
          ],
          code: `function evalDeferChunk(eagerRefPresent: boolean, standalone: boolean): string {\n  if (!standalone || eagerRefPresent) return 'EAGER_FALLBACK_IN_MAIN_BUNDLE';\n  return 'LAZY_CHUNK_SPLIT_OK';\n}\nconsole.log('clean:', evalDeferChunk(false, true));\nconsole.log('leaked ref:', evalDeferChunk(true, true));`,
          expectedOutput: 'clean: LAZY_CHUNK_SPLIT_OK\nleaked ref: EAGER_FALLBACK_IN_MAIN_BUNDLE',
          lineByLine: [
            { line: '!standalone || eagerRefPresent', explanation: 'Models exact Angular compiler requirement guaranteeing real bundle splitting inside `@defer`.' }
          ],
          exercise: {
            title: 'Defer Trigger Strategy Selector',
            question: 'Map `"heroBelowFold"` -> `"on viewport"`, `"optionalModal"` -> `"on interaction"`, `"analyticsIdle"` -> `"on idle"` (`stdin`).',
            requirements: ['Pick proper `@defer` trigger cleanly per UI behavior', 'Print exact trigger clause'],
            starterCode: `function pickDefer(kind: string): string {\n  // TODO\n}\nconsole.log(pickDefer((stdin || 'heroBelowFold').trim()));`,
            hint: 'Return `"on viewport"`, `"on interaction"`, or `"on idle"`.',
            testCases: [
              { input: 'heroBelowFold', expectedOutput: 'on viewport' },
              { input: 'optionalModal', expectedOutput: 'on interaction' }
            ],
            solutionCode: `function pickDefer(kind: string): string {\n  if (kind === 'heroBelowFold') return 'on viewport';\n  if (kind === 'optionalModal') return 'on interaction';\n  return 'on idle';\n}\nconsole.log(pickDefer((stdin || 'heroBelowFold').trim()));`,
            solutionExplanation: 'Matches declarative `@defer` triggers directly to visual scroll and interaction urgency.'
          },
          mcqs: [
            { q: 'Why does `@defer (on viewport)` REQUIRE a non-empty `@placeholder { <div>...</div> }` block in most components?', opts: ['CSS border', 'IntersectionObserver needs a rendered DOM anchor element inside `@placeholder` to detect when it enters the viewport!', 'TypeScript rule', 'Adds cookies'], ans: 1, exp: 'Or provide explicit template reference `(on viewport(triggerEl))` cleanly.' },
            { q: 'What silently prevents `<HeavyChart />` inside `@defer` from actually splitting into a separate lazy JS file during build?', opts: ['Using `@if`', 'Also importing `HeavyChart` directly inside a parent property (`@ViewChild(HeavyChart)` / class code) outside `@defer`!', 'Using Signals', 'Adding Tailwind'], ans: 1, exp: 'Keep all references inside `@defer` HTML slots only.' },
            { q: 'Best modifier pair when you want instant click response on a heavy modal WHILE keeping initial parse light?', opts: ['`@defer (on immediate)`', '`@defer (on interaction; prefetch on idle)`!', '`v-show`', 'No defer'], ans: 1, exp: 'Preloads quietly on browser idle and hydrates/mounts only on user click.' },
            { q: 'Why include `(after 100ms; minimum 300ms)` inside `@defer ... @loading`?', opts: ['Slows download', 'Prevents ugly 10ms spinner flash on fast cached connections and ensures smooth visual transitions once shown!', 'Disables errors', 'Runs zone.js'], ans: 1, exp: 'Standard anti-flicker loading polish.' },
            { q: 'Always include which companion block for resilient `@defer` network failures cleanly in production?', opts: ['`@else`', '`@error { <RetryNotice /> }`!', '`@empty`', '`@default`'], ans: 1, exp: 'Prevents silent broken panels if a chunk CDN fetch drops.' }
          ]
        },
        {
          id: 'ng-router-title-preloading',
          title: 'Custom `TitleStrategy`, Preloading & Router State Helpers',
          chapterTitle: 'Chapter 4: Enterprise Patterns',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Unified Branded TitleStrategy', 'PreloadAllModules vs Quicklink/Selective', 'Accessible title announcements', 'Route params resolvers'],
          shortSummary: 'Branded every page `<title>` consistently via Angular injectable `TitleStrategy` and speed up route switches smoothly using selective preloading.',
          whyImportant: 'Calling `Title.setTitle("... | CodePulse")` manually inside 40 different `ngOnInit()` methods misses routes and drifts branding—`TitleStrategy` automates it globally!',
          realWorldUse: 'SEO/accessibility `<title>` branding (`<track> | CodePulse`) and responsive multi-route navigation.',
          explanation: [
            'Subclass Angular `TitleStrategy` cleanly in 6 lines and provide `{ provide: TitleStrategy, useClass: BrandedTitleStrategy }` in `app.config.ts` so every route `title` property auto-formats with `| CodePulse`!',
            'Enable `withPreloading(PreloadAllModules)` on small apps (or a custom `PreloadingStrategy` reading `route.data["preload"]`!) so lazy tracks warm cleanly after first render.'
          ],
          howItWorks: 'Angular Router invokes `updateTitle(snapshot)` automatically after every successful route transition—boosting both SEO tags and screen-reader tab titles cleanly.',
          syntax: `export class BrandedTitleStrategy extends TitleStrategy {\n  override updateTitle(snap: RouterStateSnapshot) { const t = this.buildTitle(snap); this.title.setTitle(t ? t + ' | CodePulse' : 'CodePulse'); }\n}`,
          keyRules: ['Centralize `<title>` formatting in `TitleStrategy`—including explicit route `title` on 404 wildcard routes!', 'Use selective preloading rather than downloading huge admin routes for guest learners.'],
          commonMistakes: ['Preloading heavy admin/editor bundles unconditionally for every visitor via `PreloadAllModules`.', 'Forgetting dynamic route `title: (route) => ...` resolver functions on `[slug]` lesson pages!'],
          terminology: [
            { term: 'TitleStrategy', definition: 'Injectable Angular Router service customizing `document.title` automatically per navigation.' },
            { term: 'PreloadingStrategy', definition: 'Router policy deciding which lazy `loadChildren`/`loadComponent` chunks download quietly in background idle frames.' }
          ],
          code: `function buildBrandedTitle(pageTitle: string | null): string {\n  return pageTitle && pageTitle.trim() ? pageTitle.trim() + ' | CodePulse' : 'CodePulse — Learn Programming';\n}\nconsole.log('subpage:', buildBrandedTitle('Angular Signals'));\nconsole.log('home:', buildBrandedTitle(null));`,
          expectedOutput: 'subpage: Angular Signals | CodePulse\nhome: CodePulse — Learn Programming',
          lineByLine: [
            { line: "pageTitle.trim() + ' | CodePulse'", explanation: 'Formats consistent branded browser tab titles cleanly via `TitleStrategy`.' }
          ],
          exercise: {
            title: 'Selective Preload Policy',
            question: 'Write `shouldPreload(dataPreload, isAdminRoute)` returning `false` whenever `isAdminRoute === true`, else `dataPreload === true` (`stdin`: `true:true` -> `false`).',
            requirements: ['Protect public learners from downloading admin chunks unnecessarily', 'Read `bool:bool` from `stdin`'],
            starterCode: `function shouldPreload(preload: boolean, isAdmin: boolean): boolean {\n  // TODO\n}\nconst [p, a] = (stdin || 'true:true').trim().split(':');\nconsole.log(shouldPreload(p === 'true', a === 'true'));`,
            hint: 'Return `!isAdmin && preload`.',
            testCases: [
              { input: 'true:true', expectedOutput: 'false' },
              { input: 'true:false', expectedOutput: 'true' }
            ],
            solutionCode: `function shouldPreload(preload: boolean, isAdmin: boolean): boolean {\n  return !isAdmin && preload;\n}\nconst [p, a] = (stdin || 'true:true').trim().split(':');\nconsole.log(shouldPreload(p === 'true', a === 'true'));`,
            solutionExplanation: 'Keeps background chunk preloading targeted exclusively to common learner routes.'
          },
          mcqs: [
            { q: 'Why centralize `<title>` suffixes in Angular injectable `TitleStrategy` rather than repeating `Title.setTitle` in every component?', opts: ['Faster CSS', 'Formats every route title consistently in ONE place automatically on navigation, helping both SEO & screen-reader page announcements!', 'Required for `HttpClient`', 'Saves DOM keys'], ans: 1, exp: 'Supports both static `title: "Tracks"` and async resolver functions `title: (route) => ...`!' },
            { q: 'Why does `withPreloading(PreloadAllModules)` hurt initial bandwidth if an app contains a giant gated Admin Studio lazy chunk?', opts: ['Deletes admin route', 'It preloads ALL lazy routes—including Admin Studio—for normal visitors who cannot even open `/admin`!', 'Breaks guards', 'Disables Signals'], ans: 1, exp: 'Write a 5-line custom `PreloadingStrategy` checking `route.data?.["preload"]` (or avoid preloading `canMatch` admin branches!).' },
            { q: 'Difference between `CanMatchFn` vs `CanActivateFn` when protecting gated `/admin` feature chunks?', opts: ['Identical', '`CanMatchFn` prevents even DOWNLOADING the lazy admin JS chunk cleanly when access is false, whereas `CanActivateFn` runs after downloading!', 'Only CSS differs', 'Slower router'], ans: 1, exp: 'Great security and bandwidth win cleanly on modular roles.' },
            { q: 'Clean Angular v15+ route property updating `<title>` dynamically per `/tracks/:slug` without touching component code?', opts: ['`metaTitle`', '`title: (route) => resolveTrackTitle(route.params["slug"])` directly inside the `Routes` array!', '`label`', '`seo`'], ans: 1, exp: 'Integrates seamlessly with `TitleStrategy`!' },
            { q: 'Where do custom `PreloadingStrategy` and `TitleStrategy` providers register cleanly?', opts: ['Inside `index.html`', 'Inside `app.config.ts` providers (`provideRouter(routes, withPreloading(...))`)!', 'Inside CSS', 'Inside `@for`'], ans: 1, exp: 'Clean root Standalone router setup.' }
          ]
        },
        {
          id: 'ng-a11y-cdk-aria',
          title: 'Accessible Angular Forms, `FocusMonitor`, KeyManager & Contrast Discipline',
          chapterTitle: 'Chapter 4: Enterprise Patterns',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['FocusKeyManager menu navigation', 'ARIA form invalid wiring', 'Host keyboard bindings cleanly', 'Non-clickable div rule'],
          shortSummary: 'Build accessible keyboard-navigable Angular menus and forms using `@angular/cdk/a11y` `FocusKeyManager`, proper `[attr.aria-*]` bindings, and explicit label associations.',
          whyImportant: 'Notice the Angular binding trap: writing `[aria-expanded]="open"` WITHOUT `attr.` tries to find a DOM property and fails—you MUST use `[attr.aria-expanded]="open"`!',
          realWorldUse: 'Dropdown menus, accessible form error summaries, and keyboard-navigable sidebars.',
          explanation: [
            'Always bind ARIA attributes cleanly using explicit `[attr.aria-expanded]`, `[attr.aria-invalid]`, and `[attr.aria-describedby]` attribute bindings because ARIA live on HTML attributes, not JS DOM properties.',
            'Use Angular CDK `FocusKeyManager` / `ActiveDescendantKeyManager` cleanly inside custom autocomplete/menu lists for instant ArrowUp/ArrowDown/Home/End parity.'
          ],
          howItWorks: 'CDK `FocusMonitor` distinguishes mouse focus vs real keyboard Tab focus cleanly, allowing sharp keyboard outlines without jarring mouse click rings.',
          syntax: `<button type="button" [attr.aria-expanded]="isOpen()" (click)="toggle()" (keydown.escape)="close()">Menu</button>`,
          keyRules: ['Always prefix ARIA bindings with `attr.` (`[attr.aria-label]`, `[attr.aria-expanded]`).', 'Pair `<label [for]="id">` and `[attr.aria-invalid]` on Angular Reactive Form controls.'],
          commonMistakes: ['Writing `[aria-expanded]="open"` without `attr.` throws Angular template error `Can\'t bind to \'aria-expanded\' since it isn\'t a known property`!', 'Using `<div (click)="select()">` instead of native `<button type="button">`.'],
          terminology: [
            { term: '[attr.aria-*]', definition: 'Angular attribute-binding syntax required for standard HTML `aria-*` and `role` attributes.' },
            { term: 'FocusKeyManager', definition: 'Angular CDK utility orchestrating Arrow-key focus cycling across custom `@ViewChildren` list controls.' }
          ],
          code: `function checkAngularAriaBinding(syntax: string): string {\n  if (syntax.startsWith('[attr.aria-')) return 'VALID_ARIA_BINDING';\n  if (syntax.startsWith('[aria-')) return 'COMPILE_ERROR_MISSING_ATTR_PREFIX';\n  return 'STATIC_OR_OTHER';\n}\nconsole.log(checkAngularAriaBinding('[attr.aria-expanded]="open()"'));\nconsole.log(checkAngularAriaBinding('[aria-expanded]="open()"'));`,
          expectedOutput: 'VALID_ARIA_BINDING\nCOMPILE_ERROR_MISSING_ATTR_PREFIX',
          lineByLine: [
            { line: "syntax.startsWith('[attr.aria-')", explanation: 'Verifies required Angular attribute-binding syntax for ARIA attributes cleanly.' }
          ],
          exercise: {
            title: 'Angular ARIA Template Binding Guard',
            question: 'Write `ariaSyntaxCheck(attrExpr)` returning `"OK"` if it starts with `"[attr.aria-"`, else `"FIX_ADD_ATTR_PREFIX"` (`stdin`: `[aria-label]="name"`).',
            requirements: ['Catch missing `attr.` prefix on Angular ARIA property bindings', 'Print `"OK"` or `"FIX_ADD_ATTR_PREFIX"`'],
            starterCode: `function ariaSyntaxCheck(expr: string): string {\n  // TODO\n}\nconsole.log(ariaSyntaxCheck((stdin || '[aria-label]="name"').trim()));`,
            hint: 'Check `expr.startsWith("[attr.aria-")`.',
            testCases: [
              { input: '[aria-label]="name"', expectedOutput: 'FIX_ADD_ATTR_PREFIX' },
              { input: '[attr.aria-expanded]="open()"', expectedOutput: 'OK' }
            ],
            solutionCode: `function ariaSyntaxCheck(expr: string): string {\n  return expr.startsWith('[attr.aria-') ? 'OK' : 'FIX_ADD_ATTR_PREFIX';\n}\nconsole.log(ariaSyntaxCheck((stdin || '[aria-label]="name"').trim()));`,
            solutionExplanation: 'Prevents the top Angular template binding error when dynamically wiring accessibility attributes.'
          },
          mcqs: [
            { q: 'Why does Angular throw "Can\'t bind to \'aria-label\' since it isn\'t a known property of button" on `<button [aria-label]="txt">`?', opts: ['Missing `CommonModule`', 'Square-bracket `[x]` binds DOM JS properties; ARIA attributes require explicit `[attr.aria-label]="txt"` cleanly!', 'Wrong Angular version', 'Needs `NgModel`'], ans: 1, exp: 'Use `[attr.aria-*]` cleanly (or static `aria-label="..."` when constant).' },
            { q: 'Clean CDK `a11y` class implementing full ArrowUp/Down/Home/End keyboard navigation across custom menu options?', opts: ['`MatTab`', '`FocusKeyManager` (or `ActiveDescendantKeyManager` for combo inputs)!', '`LiveAnnouncer` alone', '`DestroyRef`'], ans: 1, exp: 'Handles wrap-around, disabled item skipping, and type-ahead cleanly.' },
            { q: 'Why add `type="button"` explicitly onto interactive non-submit `<button>` elements inside Angular `<form>` templates?', opts: ['CSS size', 'Default HTML `<button>` inside `<form>` acts as `type="submit"`, accidentally submitting forms on clicks!', 'Required by Signals', 'Stops bubbling'], ans: 1, exp: 'Eliminates surprise accidental form submission when clicking toolbar/toggle buttons.' },
            { q: 'How can `LiveAnnouncer` announce dynamic search counts quietly after Signal fetches settle cleanly?', opts: ['`alert()`', '`inject(LiveAnnouncer).announce(count + " results loaded", "polite")`!', '`tabindex="1"`', 'Put inside `<title>`'], ans: 1, exp: 'Speaks polite live updates without disrupting user cursor focus.' },
            { q: 'ESLint rule catching `<span (click)="openMenu()">Edit</span>` clickable non-interactive tags during PR checks?', opts: ['`no-console`', '`@angular-eslint/template/click-events-have-key-events` paired with `interactive-supports-focus`!', '`prefer-const`', '`no-empty`'], ans: 1, exp: 'Guides developers to replace clickable divs/spans with semantic `<button type="button">`.' }
          ]
        }
      ]
    },
    {
      id: 'ng-m5-projects-interview',
      title: 'Module 5: Projects & Senior Angular Interview Prep',
      description: 'Senior Angular interview mastery plus Beginner, Intermediate, and Capstone TypeScript Angular projects.',
      topics: [
        {
          id: 'ng-interview-prep',
          title: 'Top Angular Interview Questions (Signals, RxJS Operators, DI, OnPush/Zoneless)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 25,
          subtopics: ['Signals vs RxJS clear boundaries', 'switchMap vs exhaustMap vs concatMap', 'Control Flow @for track rules', 'DI injection scopes & Zoneless'],
          shortSummary: 'Synthesize modern Angular expertise cleanly: when Signals replace RxJS vs pair with it (`resource`, `toSignal`), exact flattening operators, and DI isolation.',
          whyImportant: 'Modern Angular interviews expect crisp answers separating synchronous UI Signals from time-based async RxJS operators and functional DI.',
          realWorldUse: 'Senior Angular Frontend screens and Enterprise Lead technical reviews.',
          explanation: [
            'Explain cleanly: Signals model synchronous glitch-free state graphs (`computed`, `input`, `linkedSignal`); RxJS excels at event streams with time/race composition (`debounceTime`, `switchMap`, `exhaustMap`).',
            'Articulate hierarchical DI cleanly (`root` singleton vs component `providers` vs `InjectionToken`) plus non-destructive hydration.'
          ],
          howItWorks: 'Walk cleanly through operator semantics and reactive signal updates deterministically.',
          syntax: `// Interview Rule: Signals for state & templates -> RxJS for async race/timing -> inject() + OnPush + @for track id`,
          keyRules: ['Keep `computed()` pure; never mutate Signals inside `computed()`.', 'Use `takeUntilDestroyed` or `toSignal`—zero leaked manual subscriptions!'],
          commonMistakes: ['Claiming NgModules are still required in modern Angular, or using `switchMap` on write/delete buttons.'],
          terminology: [
            { term: 'Signal vs Observable', definition: 'Signals hold current synchronous values cleanly with auto-tracking; Observables represent asynchronous push event streams over time.' },
            { term: 'NodeInjector vs EnvironmentInjector', definition: 'Element-level component DI lookup hierarchy vs app/route service container.' }
          ],
          code: `function angularInterviewCheat(question: string): string {\n  const bank = new Map([\n    ['doubleClickPay', 'exhaustMap'],\n    ['typeaheadSearch', 'switchMap'],\n    ['missingDestructureSync', 'inject() in constructor/field + signal().asReadonly()']\n  ]);\n  return bank.get(question) || 'OnPush + Signals + @for track id';\n}\nconsole.log(angularInterviewCheat('doubleClickPay'));\nconsole.log(angularInterviewCheat('typeaheadSearch'));`,
          expectedOutput: 'exhaustMap\nswitchMap',
          lineByLine: [
            { line: 'angularInterviewCheat(...)', explanation: 'Maps common enterprise Angular failure modes straight to idiomatic fixes.' }
          ],
          exercise: {
            title: 'Angular Architecture Decision Check',
            question: 'Write `ngDecision(prompt)` returning `"signal"` for `"uiCounter"`, `"exhaustMap"` for `"loginSubmit"`, and `"trackById"` for `"forLoopKey"` (`stdin`).',
            requirements: ['Match exact architectural answers deterministically', 'Read prompt token from `stdin`'],
            starterCode: `function ngDecision(q: string): string {\n  // TODO\n}\nconsole.log(ngDecision((stdin || 'uiCounter').trim()));`,
            hint: 'Return map values for `"uiCounter"`, `"loginSubmit"`, and `"forLoopKey"`.',
            testCases: [
              { input: 'uiCounter', expectedOutput: 'signal' },
              { input: 'loginSubmit', expectedOutput: 'exhaustMap' },
              { input: 'forLoopKey', expectedOutput: 'trackById' }
            ],
            solutionCode: `function ngDecision(q: string): string {\n  const m = new Map([['uiCounter', 'signal'], ['loginSubmit', 'exhaustMap'], ['forLoopKey', 'trackById']]);\n  return m.get(q) || 'OnPush';\n}\nconsole.log(ngDecision((stdin || 'uiCounter').trim()));`,
            solutionExplanation: 'Consolidates core Signal, RxJS, and template reconciliation instincts.'
          },
          mcqs: [
            { q: 'Why prefer Signal `computed()` over RxJS `combineLatest` + `BehaviorSubject` for simple synchronous form totals?', opts: ['No JS', 'Signals eliminate subscription teardowns, initial emission glitches, and manual `.pipe()` noise for synchronous state graphs!', 'Removes types', 'Fails SSR'], ans: 1, exp: 'Reserve RxJS for genuine async streams, debouncing, and HTTP race control.' },
            { q: 'Wait—what happens cleanly if an Angular service exposes `readonly items = this._items.asReadonly()`?', opts: ['Stops templates reading', 'Components read & track reactive updates seamlessly while ONLY explicit service methods call `.set()` / `.update()`!', 'Deletes items', 'Needs Zone.js'], ans: 1, exp: 'Prevents spaghetti uncontrolled writes across large enterprise codebases.' },
            { q: 'What breaks if you pass `track row` (object reference) in `@for (row of rows(); track row)` when API reloads return identical JSON?', opts: ['Nothing', 'Every single row DOM node tears down and rebuilds unnecessarily—always write `track row.id`!', 'Throws 404', 'Blocks HTTP'], ans: 1, exp: 'Primitive unique IDs preserve DOM and child state across API refreshes.' },
            { q: 'Cleanest modern Angular way to prevent memory leaks on an RxJS subscription started inside `ngOnInit`?', opts: ['Leave open', 'Capture `private destroyRef = inject(DestroyRef)` in class field and pipe `takeUntilDestroyed(this.destroyRef)`!', 'Reload route', 'Use `setTimeout`'], ans: 1, exp: 'Explicit `DestroyRef` succeeds even outside initial constructor context!' },
            { q: 'How does `ChangeDetectionStrategy.OnPush` + Signals prepare any Angular v17+ project effortlessly for future Zoneless execution?', opts: ['Removes CSS', 'Everything rendered cleanly relies strictly on explicit Signal/event/`async` notifications rather than monkey-patched global timers!', 'Skips Router', 'Disables forms'], ans: 1, exp: 'Zero Zone.js dependency lock-in.' }
          ]
        },
        {
          id: 'ng-project-beginner',
          title: 'Project 1 (Beginner): Signal Budget Tracker & `@for` Filter Engine',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 25,
          subtopics: ['Signal items + computed() filtered sum', 'track item.id stability check', 'Boolean attribute badge rules'],
          shortSummary: 'Build a Signal-powered expense tracker computing filtered category subtotals cleanly with pure `computed()` expressions and `track id` stability.',
          whyImportant: 'Demonstrates clean unidirectional Angular Signals without any duplicated total fields or `ngOnChanges`.',
          realWorldUse: 'Finance widgets, expense trackers, and budget monitors.',
          explanation: ['Store immutable expense records inside a signal store, filter cleanly in `computed`, and sum remaining amounts deterministically.'],
          howItWorks: 'Filters active category entries cleanly and returns `{ count, total }` summary.',
          syntax: `readonly total = computed(() => this.filtered().reduce((s, x) => s + x.amount, 0));`,
          keyRules: ['Replace arrays immutably via `.update(arr => [...arr, next])`.', 'Track rows strictly by unique `.id`.'],
          commonMistakes: ['Mutating `.push()` directly inside `.update()` keeping identical object reference.'],
          terminology: [{ term: 'Computed Aggregation', definition: 'Automatic glitch-free category sum derived directly from Signal source arrays.' }],
          code: `function summarizeExpenses(cats: string[], amounts: number[], targetCat: string) {\n  let count = 0;\n  let total = 0;\n  for (let i = 0; i < cats.length; i++) {\n    if (targetCat === 'all' || cats[i] === targetCat) { count++; total += amounts[i]; }\n  }\n  return { count, total };\n}\nconsole.log(JSON.stringify(summarizeExpenses(['cloud', 'ops'], [45, 20], 'cloud')));`,
          expectedOutput: '{"count":1,"total":45}',
          lineByLine: [
            { line: 'rows.filter((r) => r.cat === cat)', explanation: 'Pure `computed()` filter deriving category slice safely.' }
          ],
          exercise: {
            title: 'Signal Category Expense Total',
            question: 'Read `category|cat1:amt,cat2:amt` from `stdin` (`cloud|cloud:40,dev:10,cloud:15`) and print filtered sum (`55`).',
            requirements: ['Filter strictly matching category (or `"all"`)', 'Print integer sum'],
            starterCode: `function sumCat(target: string, raw: string): number {\n  // TODO\n}\nconst [t, r] = (stdin || 'cloud|cloud:40,dev:10,cloud:15').trim().split('|');\nconsole.log(sumCat(t, r));`,
            hint: 'Split items on `,`, parse `cat:amt`, sum matching entries.',
            testCases: [
              { input: 'cloud|cloud:40,dev:10,cloud:15', expectedOutput: '55' },
              { input: 'all|cloud:40,dev:10', expectedOutput: '50' }
            ],
            solutionCode: `function sumCat(target: string, raw: string): number {\n  return raw.split(',').map((s) => s.split(':')).filter(([c]) => target === 'all' || c === target).reduce((s, [, a]) => s + Number(a), 0);\n}\nconst [t, r] = (stdin || 'cloud|cloud:40,dev:10,cloud:15').trim().split('|');\nconsole.log(sumCat(t, r));`,
            solutionExplanation: 'Mirrors Signal `computed()` derived category totals with zero side effects.'
          },
          mcqs: [
            { q: 'Why update expense Signal arrays via `expenses.update(e => [...e, next])` instead of `e.push(next); return e`?', opts: ['Fewer chars', 'Signals check reference equality—returning `[...e, next]` emits a fresh reference cleanly!', 'Needs RxJS', 'Clears CSS'], ans: 1, exp: 'Immutable spreads ensure instant reactive updates across templates.' },
            { q: 'In `@for (exp of filtered(); track exp.id)`, what happens when you add a new item cleanly at index `0`?', opts: ['All rows destroy & recreate', 'Angular reuses all existing row DOM elements cleanly because `track exp.id` matches each unchanged ID!', 'Deletes first row', 'Throws error'], ans: 1, exp: 'Zero flicker or lost row focus.' },
            { q: 'Which Angular block handles `filtered().length === 0` cleanly directly beneath `@for`?', opts: ['`@else`', '`@empty { <p>No expenses</p> }`!', '`@switch`', '`@default`'], ans: 1, exp: 'Concise built-in empty state block.' },
            { q: 'Where should formatting totals like `currency` happen cleanly in Angular templates?', opts: ['Inline heavy helper loops', 'Built-in `CurrencyPipe` or pure `computed()` formatting!', 'Inside `ngDoCheck`', 'Global var'], ans: 1, exp: 'Pure pipes & computeds never recalculate unnecessarily.' },
            { q: 'Best change detection strategy pairing cleanly with this Signal budget widget?', opts: ['Global polling', '`ChangeDetectionStrategy.OnPush`!', 'Manual intervals', '`Zone.js` monkey-patch'], ans: 1, exp: 'Maximum efficiency and automatic Zoneless readiness.' }
          ]
        },
        {
          id: 'ng-project-intermediate',
          title: 'Project 2 (Intermediate): Interceptor Auth Guard + RxJS Typeahead Pipeline',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 30,
          subtopics: ['HttpInterceptorFn immutable req.clone', 'switchMap cancellation vs exhaustMap submit', 'NonNullableFormBuilder validation'],
          shortSummary: 'Build the combined Angular API interceptor + reactive typeahead search + `NonNullableFormBuilder` validator module rejecting unauthenticated requests safely.',
          whyImportant: 'Combines immutable `req.clone()` header wiring, `switchMap` vs `exhaustMap` operator correctness, and typed form checks together.',
          realWorldUse: 'Enterprise dashboards, authenticated search catalogs, and admin forms.',
          explanation: ['Clone incoming requests solely for trusted `/api` endpoints, pick `switchMap` for instant search queries, and validate typed fields strictly before submit.'],
          howItWorks: 'Simulates interceptor credential attachment + search latest-wins cancellation in TypeScript.',
          syntax: `if (url.startsWith('/api/') && token) return req.clone({ setHeaders: { Authorization: 'Bearer ' + token } });`,
          keyRules: ['Never leak `Bearer` tokens onto external third-party domains.', 'Use `exhaustMap` for form submit actions, `switchMap` strictly for reads.'],
          commonMistakes: ['Mutating `req.headers.set(...)` without storing `req.clone(...)`.'],
          terminology: [{ term: 'Trusted Origin Auth Scope', definition: 'Attaching credentials inside interceptors strictly to matching `/api/` or owned backend origins.' }],
          code: `function runInterceptorAndSearch(url: string, token: string | null, searches: string[]) {\n  const attachAuth = url.startsWith('/api/') && Boolean(token);\n  const winningQuery = searches[searches.length - 1] || '';\n  return { attachAuth, winningQuery };\n}\nconsole.log(JSON.stringify(runInterceptorAndSearch('/api/courses', 'jwt_123', ['ang', 'angu', 'angular'])));\nconsole.log(JSON.stringify(runInterceptorAndSearch('https://cdn.other.com/x.json', 'jwt_123', ['a'])));`,
          expectedOutput: '{"attachAuth":true,"winningQuery":"angular"}\n{"attachAuth":false,"winningQuery":"a"}',
          lineByLine: [
            { line: "url.startsWith('/api/') && Boolean(token)", explanation: 'Prevents credential leakage to third-party domains cleanly.' }
          ],
          exercise: {
            title: 'Interceptor + Search Request Simulator',
            question: 'Read `url|hasToken|q1,q2` from `stdin`: print `AUTH_YES:<lastQ>` if `url` starts with `/api/` AND `hasToken === "true"`, else `AUTH_NO:<lastQ>` (`/api/tracks|true|ng,rxjs`).',
            requirements: ['Guard token scope strictly to `/api/` internal requests', 'Return final `switchMap` winning query term'],
            starterCode: `function simulateApi(url: string, hasTok: boolean, qs: string[]): string {\n  // TODO\n}\nconst [u, tk, qRaw] = (stdin || '/api/tracks|true|ng,rxjs').trim().split('|');\nconsole.log(simulateApi(u, tk === 'true', qRaw.split(',')));`,
            hint: 'Check `url.startsWith("/api/") && hasTok` and pick `qs[qs.length - 1]`.',
            testCases: [
              { input: '/api/tracks|true|ng,rxjs', expectedOutput: 'AUTH_YES:rxjs' },
              { input: 'https://evil.com/x|true|ng,rxjs', expectedOutput: 'AUTH_NO:rxjs' }
            ],
            solutionCode: `function simulateApi(url: string, hasTok: boolean, qs: string[]): string {\n  const tag = url.startsWith('/api/') && hasTok ? 'AUTH_YES' : 'AUTH_NO';\n  return tag + ':' + qs[qs.length - 1];\n}\nconst [u, tk, qRaw] = (stdin || '/api/tracks|true|ng,rxjs').trim().split('|');\nconsole.log(simulateApi(u, tk === 'true', qRaw.split(',')));`,
            solutionExplanation: 'Combines secure scoped interceptor token attachment cleanly with `switchMap` search resolution.'
          },
          mcqs: [
            { q: 'Why MUST an `authInterceptor` verify URL prefix (`req.url.startsWith("/api/")` or own backend) before cloning `Authorization: Bearer ...`?', opts: ['Smaller header', 'Prevents accidental leaking of user JWTs onto external third-party S3/CDN/analytics API calls!', 'Faster DNS', 'Enables HTTP/2'], ans: 1, exp: 'Never broadcast auth tokens across arbitrary hostnames.' },
            { q: 'Inside `NonNullableFormBuilder`, calling `form.reset()` resets a `query = [""]` field cleanly to?', opts: ['`null`', '`""` (typed non-null initial value)!', '`undefined`', '`false`'], ans: 1, exp: 'Keeps TypeScript form consumers completely free of `null` guards.' },
            { q: 'Which operator belongs cleanly inside the `Save Settings` submit click handler rather than `switchMap`?', opts: ['`mergeMap`', '`exhaustMap` (ignores frantic extra clicks until current POST resolves)!', '`debounceTime` alone', '`combineLatest`'], ans: 1, exp: 'Protects writes cleanly against race cancellation or duplicate charges.' },
            { q: 'What Angular HTTP test helper verifies your interceptor injected `Bearer` headers without hitting real servers?', opts: ['`zone.js`', '`HttpTestingController.expectOne()` inspecting `req.request.headers.get("Authorization")`!', '`NgOptimizedImage`', '`LiveAnnouncer`'], ans: 1, exp: 'Catches auth interceptor regressions reliably in fast unit specs.' },
            { q: 'Why do `req.clone({ setHeaders: ... })` calls NOT mutate existing outgoing requests?', opts: ['Saves RAM', '`HttpRequest` objects are strictly immutable so retries and multi-interceptor chains compose predictably!', 'Skips CORS', 'Needed by CSS'], ans: 1, exp: 'Immutability prevents subtle cross-attempt mutation bugs cleanly.' }
          ]
        },
        {
          id: 'ng-project-capstone',
          title: 'Project 3 (Capstone): Encapsulated SignalStore + Router Guard + Resource Engine',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 35,
          subtopics: ['Encapsulated .asReadonly() Signals', 'CanActivateFn UrlTree RBAC guard', 'Abort-safe resource() + Zoneless CD'],
          shortSummary: 'Architect an enterprise SignalStore dashboard combining role-based `CanActivateFn` `UrlTree` guards, encapsulated `.asReadonly()` signals, and abort-safe `resource()` loading.',
          whyImportant: 'Brings together every modern Angular best practice into one cohesive, scalable, SSR-friendly architecture ready for Zoneless execution.',
          realWorldUse: 'Enterprise operations consoles, multi-role SaaS admin panels, and curriculum builders.',
          explanation: ['Validate RBAC guard cleanly first, expose strictly readonly signals downward, and drive detail loads through reactive abort-safe `resource()` semantics.'],
          howItWorks: 'Simulates an authenticated admin workspace pipeline handling guard redirect checks, entity caching, and budget audit verification.',
          syntax: `// CanActivateFn (UrlTree) -> Encapsulated SignalStore (.asReadonly) -> resource() abortable detail`,
          keyRules: ['Return `UrlTree` cleanly from functional route guards instead of mixing imperative navigation + false.', 'Encapsulate `.set()`/`.update()` privately behind store action methods cleanly.'],
          commonMistakes: ['Exposing public mutable signals or breaking `OnPush`/Zoneless invariants with untracked background timers.'],
          terminology: [{ term: 'Zoneless Enterprise Shell', definition: 'Full Angular application shell powered strictly by Signals, functional DI, `OnPush`, and `UrlTree` guards.' }],
          code: `function runEnterpriseConsole(role: string, activeSlug: string, cleanAbort: boolean) {\n  const allowed = role === 'admin';\n  if (role === 'guest') { const redirect = '/login'; return { allowed, redirect }; }\n  if (!allowed) { const redirect = '/tracks'; return { allowed, redirect }; }\n  const zonelessSafe = !0;\n  return { allowed, activeSlug, cleanAbort, zonelessSafe };\n}\nconsole.log(JSON.stringify(runEnterpriseConsole('admin', 'angular-v19', true)));`,
          expectedOutput: '{"allowed":true,"activeSlug":"angular-v19","cleanAbort":true,"zonelessSafe":true}',
          lineByLine: [
            { line: "if (role === 'guest') ... else if (role !== 'admin')", explanation: 'Evaluates RBAC permissions atomically cleanly matching Angular `CanActivateFn`.' }
          ],
          exercise: {
            title: 'Enterprise Admin SignalStore Pipeline',
            question: 'Read `role|slug|budgetKB` from `stdin` (`admin|dsa|420` -> `OK:dsa:BUDGET_PASS`, `user|dsa|420` -> `REDIRECT:/tracks`, `admin|dsa|1200` -> `BUDGET_FAIL`).',
            requirements: ['Check RBAC guard first (`guest` -> `/login`, non-admin -> `/tracks`)', 'Check `budgetKB <= 1000` cleanly before approving release'],
            starterCode: `function enterpriseGate(role: string, slug: string, kb: number): string {\n  // TODO\n}\nconst [r, s, k] = (stdin || 'admin|dsa|420').trim().split('|');\nconsole.log(enterpriseGate(r, s, Number(k)));`,
            hint: 'Guard `"guest"` -> `REDIRECT:/login`, non-`"admin"` -> `REDIRECT:/tracks`, then `kb > 1000 ? "BUDGET_FAIL" : "OK:" + slug + ":BUDGET_PASS"`.',
            testCases: [
              { input: 'admin|dsa|420', expectedOutput: 'OK:dsa:BUDGET_PASS' },
              { input: 'user|dsa|420', expectedOutput: 'REDIRECT:/tracks' },
              { input: 'admin|dsa|1200', expectedOutput: 'BUDGET_FAIL' }
            ],
            solutionCode: `function enterpriseGate(role: string, slug: string, kb: number): string {\n  if (role === 'guest') return 'REDIRECT:/login';\n  if (role !== 'admin') return 'REDIRECT:/tracks';\n  return kb > 1000 ? 'BUDGET_FAIL' : 'OK:' + slug + ':BUDGET_PASS';\n}\nconst [r, s, k] = (stdin || 'admin|dsa|420').trim().split('|');\nconsole.log(enterpriseGate(r, s, Number(k)));`,
            solutionExplanation: 'Combines RBAC functional guards, track parameterization, and Angular CLI budget enforcement.'
          },
          mcqs: [
            { q: 'Why does the Capstone SignalStore keep `_selectedTrack` `private` and expose `selectedTrack.asReadonly()`?', opts: ['Fixes HTML bugs', 'Components track reactive changes freely while enforcing that mutations happen solely through tested store methods!', 'Speeds network', 'Needed by CSS'], ans: 1, exp: 'Guarantees clean traceable state transitions.' },
            { q: 'When the route switches `/admin/tracks/dsa` -> `/admin/tracks/rust` while `withComponentInputBinding()` is enabled, how does `trackSlug` update cleanly inside the component?', opts: ['Manual `subscribe`', 'Router updates `readonly trackSlug = input<string>()` automatically—driving reactive `resource()` / `computed()` immediately!', 'Page reloads', 'Calls `window`'], ans: 1, exp: 'Zero `ActivatedRoute` subscription boilerplate needed!' },
            { q: 'If user clicks Cancel or navigates back while `resource()` is still fetching `/admin/tracks/rust`, what cleans up the flight automatically?', opts: ['Nothing', 'Angular triggers the `abortSignal` passed into the `resource` loader immediately!', 'Reloads tab', 'Retries forever'], ans: 1, exp: 'Built-in cancellation avoids dangling requests cleanly.' },
            { q: 'Why do `@for (row of rows(); track row.id)` + `ChangeDetectionStrategy.OnPush` run smoothly WITHOUT `zone.js`?', opts: ['CSS grid handles it', 'Fine-grained Signal tracking marks strictly changed views dirty explicitly!', 'Browser skips CD', 'Uses localStorage'], ans: 1, exp: 'Clean Zoneless-native reactivity.' },
            { q: 'Before shipping Angular SSR + Hydration into prod, which mistake breaks non-destructive hydration cleanly fixed by `afterNextRender()`?', opts: ['Using `@if`', 'Calling `document.querySelector` / `window.localStorage` synchronously inside `constructor` or `ngOnInit`!', 'Setting `<title>`', 'Using `NgOptimizedImage`'], ans: 1, exp: '`afterNextRender()` safely defers client DOM work strictly to browser hydration.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'ng-proj-signal-budget',
      title: 'Project 1: Signal Expense Tracker with `computed()` Filter & `track id`',
      difficulty: 'Beginner',
      languageLabel: 'TypeScript',
      overview: 'Build a category-filtered expense engine using immutable Signal arrays, pure `computed()` totals, and stable `track id` row reconciliation.',
      objectives: ['Update reactive arrays immutably cleanly', 'Aggregate filtered totals strictly via pure `computed()`'],
      requiredConcepts: ['Angular Signals & computed()', '@for track id', 'ChangeDetectionStrategy.OnPush'],
      steps: ['Maintain readonly Signal array', 'Filter expenses by selected category', 'Compute rounded sum deterministically'],
      sourceCode: `function computeCategorySum(cats: string[], amts: number[], cat: string) {\n  let count = 0;\n  let sum = 0;\n  for (let i = 0; i < cats.length; i++) {\n    if (cat === 'all' || cats[i] === cat) { count++; sum += amts[i]; }\n  }\n  return { count, sum };\n}\nconsole.log(JSON.stringify(computeCategorySum(['dev', 'ops'], [120, 30], 'dev')));`,
      expectedResult: '{"count":1,"sum":120}',
      explanation: 'Eliminates manual `ngOnChanges` syncs cleanly with zero redundant CD work.',
      extensions: ['Support `@empty` clean state templates', 'Add `booleanAttribute` input badge styling']
    },
    {
      id: 'ng-proj-http-search',
      title: 'Project 2: Scoped Auth `HttpInterceptorFn` + `switchMap` Search Pipeline',
      difficulty: 'Intermediate',
      languageLabel: 'TypeScript',
      overview: 'Implement safe `/api/` credential cloning inside functional interceptors paired cleanly with `switchMap` search cancellation and `exhaustMap` save guards.',
      objectives: ['Scope auth headers strictly to trusted `/api/` origins', 'Choose `switchMap` for reads and `exhaustMap` for writes cleanly'],
      requiredConcepts: ['HttpInterceptorFn & req.clone', 'switchMap vs exhaustMap', 'NonNullableFormBuilder'],
      steps: ['Check URL trust boundary before cloning Auth header', 'Cancel older typeahead queries safely', 'Ignore rapid duplicate form submits'],
      sourceCode: `function handleApiFlow(url: string, queries: string[], isPublic: boolean) {\n  const attachAuth = !isPublic && url.startsWith('/api/');\n  const latestQuery = queries[queries.length - 1];\n  return { attachAuth, latestQuery };\n}\nconsole.log(JSON.stringify(handleApiFlow('/api/lessons', ['ang', 'angular'], false)));`,
      expectedResult: '{"attachAuth":true,"latestQuery":"angular"}',
      explanation: 'Stops credential leakage externally while keeping searches race-free.',
      extensions: ['Add `HttpContextToken` override flag', 'Wire `HttpTestingController.verify()` assertion suite']
    },
    {
      id: 'ng-proj-enterprise-store',
      title: 'Project 3: Encapsulated SignalStore Console + `UrlTree` RBAC Guard',
      difficulty: 'Advanced',
      languageLabel: 'TypeScript',
      overview: 'Unify `CanActivateFn` `UrlTree` route protection, `.asReadonly()` SignalStore state encapsulation, abort-safe `resource()`, and CLI bundle budgets.',
      objectives: ['Return atomic `UrlTree` redirects from functional route guards', 'Encapsulate store setters cleanly behind `.asReadonly()` views'],
      requiredConcepts: ['Functional CanActivateFn guards', 'Encapsulated SignalStore', 'Zoneless & CLI Budgets'],
      steps: ['Evaluate guest/member/admin route permissions', 'Expose strictly `.asReadonly()` signals to views', 'Verify bundle budget stays within ceiling'],
      sourceCode: `function evaluateConsole(role: string, kb: number) {\n  if (role !== 'admin') { const redirect = role === 'guest' ? '/login' : '/tracks'; return { redirect }; }\n  const budgetOk = kb <= 1000;\n  const zoneless = !0;\n  return { status: 200, budgetOk, zoneless };\n}\nconsole.log(JSON.stringify(evaluateConsole('admin', 410)));`,
      expectedResult: '{"status":200,"budgetOk":true,"zoneless":true}',
      explanation: 'Demonstrates full Zoneless-ready enterprise Angular architecture cleanly.',
      extensions: ['Pair with `provideClientHydration(withEventReplay())`', 'Bind route slug via `withComponentInputBinding()`']
    }
  ]
};
