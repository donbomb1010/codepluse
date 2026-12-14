import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch1JavaScriptCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('JavaScript', 'js', [
    {
      id: 'js-m1-foundations',
      title: 'Module 1: Beginner Foundations',
      description: 'V8 execution & hoisting, const/let/TDZ, data types & coercion, operators (??, ?.), and string methods.',
      topics: [
        {
          id: 'js-intro-runtime',
          title: 'Introduction to JavaScript, V8 Engine & Runtimes',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Browser DOM vs Node.js / Deno', 'JIT compilation in V8', 'Strict mode ("use strict")', 'ECMAScript ES2024'],
          shortSummary: 'JavaScript powers interactive browser UIs and scalable backend services via V8 JIT runtimes.',
          whyImportant: 'Understanding host runtimes (Browser DOM/Web APIs vs Node.js fs/http) clarifies why browser globals like `window` do not exist on servers.',
          realWorldUse: 'Full-stack React/Next.js apps, Node.js APIs, Electron desktop apps, and edge workers.',
          explanation: [
            'ECMAScript (ES) defines core language syntax (Variables, Promises, Arrays, Classes), while the Browser (DOM, `fetch`, `localStorage`) and Node.js (`fs`, `http`, `process`) supply environment APIs.',
            'Modern ES modules (`import`/`export`) automatically enforce Strict Mode, catching silent global leaks cleanly.'
          ],
          howItWorks: 'V8 Ignition interprets bytecode initially, then TurboFan JIT compiles hot functions straight into native machine instructions.',
          syntax: '"use strict";\nconst runtime = "ES2024";\nconsole.log(runtime);',
          keyRules: ['ES modules run in Strict Mode automatically.', 'Core JS runs everywhere; `document`/`window` exist only in browsers, `process`/`fs` only in Node.', 'Never mutate undeclared variables—always use `const` or `let`.'],
          commonMistakes: ['Calling `document.querySelector` inside server-side Node.js scripts or SSR.', 'Assigning `x = 10` without `const`/`let` in sloppy scripts (creates an accidental global!).'],
          terminology: [
            { term: 'ECMAScript', definition: 'Official language specification standardized yearly (ES6/ES2015, ES2020, ES2024).' },
            { term: 'Strict Mode', definition: 'Execution mode rejecting undeclared globals, duplicate params, and silent assignment errors.' }
          ],
          code: 'const engine = "V8";\nconst version = 2024;\nconsole.log(engine + " ES" + version + " Ready");',
          expectedOutput: 'V8 ES2024 Ready',
          lineByLine: [
            { line: 'const engine = "V8";', explanation: 'Declares block-scoped immutable binding.' },
            { line: 'console.log(...);', explanation: 'Writes formatted message to console output.' }
          ],
          exercise: {
            title: 'Runtime Echo Helper',
            question: 'Read `stdin` (defaulting to `"ES2024"`) and print `"JS Ready: " + val`.',
            requirements: ['Handle optional stdin input fallback', 'Log exact string'],
            starterCode: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "ES2024";\n// Print JS Ready: <raw>\n',
            hint: 'console.log("JS Ready: " + raw);',
            testCases: [
              { input: 'ES2024', expectedOutput: 'JS Ready: ES2024' },
              { input: 'Node22', expectedOutput: 'JS Ready: Node22' }
            ],
            solutionCode: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "ES2024";\nconsole.log("JS Ready: " + raw);',
            solutionExplanation: 'Reads input cleanly with fallback and prints the exact banner.'
          },
          mcqs: [
            { q: 'Which organization/specification standardizes core JavaScript language syntax?', opts: ['W3C HTML', 'ECMAScript (TC39 / ECMA-262)', 'WHATWG DOM only', 'ISO C'], ans: 1, exp: 'ECMAScript defines core JS; W3C/WHATWG define browser DOM APIs.' },
            { q: 'Why do ES Modules (`<script type="module">` or `import`/`export`) reject `undeclared = 5;` automatically?', opts: ['ES modules run in Strict Mode by default', 'Modules disable numbers', 'Node forbids globals', 'Browser quirk'], ans: 0, exp: 'Strict mode throws ReferenceError on implicit global assignments.' },
            { q: 'Where is `window.localStorage` available?', opts: ['Everywhere including Node.js', 'Browser / WebView host environments only', 'Inside C++ V8 core', 'Always undefined'], ans: 1, exp: 'localStorage is a Browser Web API, not part of ECMAScript.' },
            { q: 'What component compiles hot JavaScript functions into machine code inside Chrome and Node.js?', opts: ['Babel', 'V8 JIT (TurboFan/Maglev)', 'TypeScript only', 'Webpack'], ans: 1, exp: 'V8 combines Ignition bytecode interpreter with JIT tiers.' },
            { q: 'What happens if non-strict script executes `foo = 42;` without `const`/`let`/`var`?', opts: ['SyntaxError', 'Silently attaches `foo` to global object (`globalThis.foo`)', 'Throws TypeError', 'Deletes foo'], ans: 1, exp: 'Implicit global leaks were a classic bug fixed by Strict Mode.' }
          ]
        },
        {
          id: 'js-hello',
          title: 'Execution Environments, Scope & Hoisting',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['Creation vs execution phase', 'var hoisting vs TDZ', 'Function declarations vs expressions', 'Block scope'],
          shortSummary: 'Understand how the JS engine creates bindings before executing line 1 (hoisting) and why `let`/`const` prevent pre-init reads via TDZ.',
          whyImportant: 'Explains why function declarations can be called above their definition while reading `const`/`let` early throws ReferenceError.',
          realWorldUse: 'Avoiding temporal-dead-zone crashes and unpredictable `var` function-scope bugs.',
          explanation: [
            'During Creation Phase, `var` hoists initialized to `undefined` across its enclosing function (often hiding bugs), while `let`/`const` stay inside the **Temporal Dead Zone (TDZ)** until their initializer line executes—throwing ReferenceError cleanly if touched early!',
            'Function declarations (`function greet() {}`) hoist completely with body intact; function expressions (`const greet = () => {}`) follow `const` TDZ rules.'
          ],
          howItWorks: 'V8 allocates LexicalEnvironment records on scope entry before running statement line 1.',
          syntax: 'console.log(sayHi()); // works: hoisted declaration\nfunction sayHi() { return "Hi"; }',
          keyRules: ['NEVER use `var` in modern JavaScript—always `const` (default) or `let`.', 'Declare helper constants/arrow functions above their callers for clear top-to-bottom reading.', 'Remember `let`/`const` are block-scoped inside `{ ... }`, `if`, and `for`.'],
          commonMistakes: ['Accessing a `const` variable before its declaration line (ReferenceError: Cannot access before initialization).', 'Using `for (var i = 0; i < 3; i++) setTimeout(() => log(i))` printing `3, 3, 3` instead of `let i` giving `0, 1, 2`!'],
          terminology: [
            { term: 'Temporal Dead Zone (TDZ)', definition: 'Region from block start until the `let`/`const` declaration line executes.' },
            { term: 'Hoisting', definition: 'Allocation of variable/function bindings during compilation before execution starts.' }
          ],
          code: 'function greet(name) {\n  return "Hello " + name;\n}\nconst msg = greet("JavaScript");\nconsole.log(msg);',
          expectedOutput: 'Hello JavaScript',
          lineByLine: [
            { line: 'function greet(name)', explanation: 'Function declaration hoisted cleanly to enclosing scope.' },
            { line: 'const msg = greet("JavaScript");', explanation: 'Block-scoped const initialized safely after declaration.' }
          ],
          exercise: {
            title: 'Block Scope vs Loop Closure',
            question: 'Read `n` from stdin (default `"3"`), push `() => i` inside a `for (let i = 0; i < n; i++)` loop, execute them, and print comma-joined `"0,1,2"`.',
            requirements: ['Use `let i` inside for loop so each iteration gets a fresh lexical binding'],
            starterCode: 'const n = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "3");\nconst fns = [];\n// Loop with let i and push () => i\nconsole.log(fns.map(fn => fn()).join(","));',
            hint: 'for (let i = 0; i < n; i++) { fns.push(() => i); }',
            testCases: [
              { input: '3', expectedOutput: '0,1,2' },
              { input: '4', expectedOutput: '0,1,2,3' }
            ],
            solutionCode: 'const n = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "3");\nconst fns = [];\nfor (let i = 0; i < n; i++) {\n  fns.push(() => i);\n}\nconsole.log(fns.map(fn => fn()).join(","));',
            solutionExplanation: '`let i` creates a new per-iteration binding captured cleanly by each closure.'
          },
          mcqs: [
            { q: 'What happens if you read `let x` on the line BEFORE `let x = 10;` in the same block?', opts: ['Logs undefined', 'Throws ReferenceError because `x` is in the Temporal Dead Zone (TDZ)', 'Logs 0', 'Logs null'], ans: 1, exp: 'Unlike var, let/const throw ReferenceError in the TDZ.' },
            { q: 'Why does `for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0);` print `3 3 3`?', opts: ['setTimeout bug', '`var i` creates ONE function-scoped variable shared by all callbacks; `let i` creates one per iteration!', 'Closures skip ints', 'Async skips 0'], ans: 1, exp: 'Use `let` inside loops so each callback captures its own iteration binding.' },
            { q: 'Which form can be invoked on line 1 even when defined at line 20 of a module?', opts: ['const f = () => 1;', 'let f = function() { return 1; };', 'function f() { return 1; }', 'All three'], ans: 2, exp: 'Only function declarations hoist with their body initialized.' },
            { q: 'Where does a `const` variable declared inside an `if (true) { const a = 1; }` block exist?', opts: ['Entire enclosing function', 'Only inside that `{ ... }` if-block', 'Global window object', 'Hoisted as undefined'], ans: 1, exp: 'const and let obey block scope `{ }`.' },
            { q: 'What does `const arr = [1, 2]; arr.push(3);` do?', opts: ['Throws TypeError', 'Mutates the array cleanly to `[1, 2, 3]`—`const` locks binding reassignment, NOT internal object/array mutation!', 'Freezes array', 'Creates new copy'], ans: 1, exp: 'Use `Object.freeze(...)` when shallow object immutability is needed.' }
          ]
        },
        {
          id: 'js-variables-let-const',
          title: 'Variables (`const`, `let`), Mutability & Immutability',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['const by default', 'let for reassignment', 'Object.freeze shallow immutability', 'GlobalThis'],
          shortSummary: 'Choose `const` by default, `let` only when variables rebind, and prevent object mutations cleanly with Object.freeze or spread copies.',
          whyImportant: '`const obj = { a: 1 }` still allows `obj.a = 2`—understanding binding vs value immutability stops accidental React state mutation bugs!',
          realWorldUse: 'React immutable state updates, predictable configuration constants, and clean loops.',
          explanation: [
            '`const` makes the variable binding constant (you cannot write `x = newVal`), while objects/arrays bound to `const` stay mutable unless frozen (`Object.freeze(cfg)`) or replaced via immutable spread copies (`{ ...prev, count: 2 }`).',
            'Use `globalThis` instead of browser-only `window` or Node-only `global` when referencing global scope portably.'
          ],
          howItWorks: 'Reassigning a `const` throws `TypeError: Assignment to constant variable.` at runtime.',
          syntax: 'const cfg = Object.freeze({ retries: 3 });\nlet attempts = 0;\nattempts += 1;',
          keyRules: ['Default EVERY declaration to `const`; switch to `let` only when reassigning.', 'Avoid mutating arrays/objects shared across React state—create new copies via spread.', 'Remember `Object.freeze()` is shallow (only top-level properties).'],
          commonMistakes: ['Assuming `const user = { role: "guest" }` stops `user.role = "admin"` (`Object.freeze` or TypeScript `readonly` is needed!).', 'Mutating state arrays directly with `.push()` / `.sort()` in React instead of cloning.'],
          terminology: [
            { term: 'Binding Reassignment', definition: 'Changing which value a variable name points to (`let x = 1; x = 2;`).' },
            { term: 'Object.freeze', definition: 'Marks top-level object properties non-writable and non-configurable cleanly.' }
          ],
          code: 'const base = { env: "dev", port: 3000 };\nconst prod = { ...base, env: "prod" };\nconsole.log(base.env + " -> " + prod.env + ":" + prod.port);',
          expectedOutput: 'dev -> prod:3000',
          lineByLine: [
            { line: 'const prod = { ...base, env: "prod" };', explanation: 'Copies base cleanly and overrides env without mutating original base!' }
          ],
          exercise: {
            title: 'Immutable User Tier Upgrade',
            question: 'Read role from stdin (default `"pro"`), keep `const user = { id: 1, tier: "free" }`, create upgraded copy `{ ...user, tier: role }`, and print `user.tier + "->" + next.tier`.',
            requirements: ['Leave original user.tier as "free"', 'Use object spread copy'],
            starterCode: 'const role = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "pro";\nconst user = { id: 1, tier: "free" };\n// Create next copy without mutating user\n',
            hint: 'const next = { ...user, tier: role }; console.log(user.tier + "->" + next.tier);',
            testCases: [
              { input: 'pro', expectedOutput: 'free->pro' },
              { input: 'enterprise', expectedOutput: 'free->enterprise' }
            ],
            solutionCode: 'const role = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "pro";\nconst user = { id: 1, tier: "free" };\nconst next = { ...user, tier: role };\nconsole.log(user.tier + "->" + next.tier);',
            solutionExplanation: 'Object spread leaves original user intact while creating an updated snapshot.'
          },
          mcqs: [
            { q: 'What happens if `const cfg = Object.freeze({ nested: { port: 80 } }); cfg.nested.port = 99;` runs in strict mode?', opts: ['Throws TypeError immediately', 'Updates `nested.port` to 99 because `Object.freeze` is SHALLOW!', 'Resets cfg', 'Creates copy'], ans: 1, exp: 'Object.freeze freezes only direct properties unless recursively applied.' },
            { q: 'Which standard identifier accesses the global object portably across Browsers, Node.js, and Web Workers?', opts: ['window', 'global', 'globalThis', 'self'], ans: 2, exp: 'ES2020 standardized `globalThis` everywhere.' },
            { q: 'Why prefer `const` over `let` for 90%+ of variables?', opts: ['Faster CPU math', 'Signals that the binding never rebinds, preventing accidental overwrites', 'Required by JSON', 'Saves heap'], ans: 1, exp: 'Minimizing rebinding makes data flow easy to audit.' },
            { q: 'In React or Redux, why write `{ ...state, count: state.count + 1 }` instead of `state.count++`?', opts: ['Spread allocates faster', 'Creates a new object reference so shallow reference checks (`prev !== next`) detect changes cleanly', 'Avoids stack', 'Mutates state in place'], ans: 1, exp: 'Immutable references trigger predictable UI updates.' },
            { q: 'Which error triggers when reassigning `const n = 1; n = 2;`?', opts: ['SyntaxError', 'ReferenceError', 'TypeError', 'RangeError'], ans: 2, exp: 'Reassigning a const binding throws TypeError at runtime.' }
          ]
        },
        {
          id: 'js-data-types',
          title: 'Data Types (Primitives, Symbol, BigInt & typeof Traps)',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['7 JS primitives', 'Number (IEEE-754) & MAX_SAFE_INTEGER', 'BigInt (10n)', 'typeof null & Array.isArray()'],
          shortSummary: 'Master JavaScript’s 7 primitives, safe integer boundaries (`2^53 - 1`), BigInt, and avoid `typeof null === "object"`.',
          whyImportant: 'Checking `typeof x === "object"` matches BOTH `null` AND `[]` arrays unless you guard `x !== null` and `Array.isArray(x)`!',
          realWorldUse: 'Safe JSON API validation, 64-bit Snowflake IDs (BigInt!), and avoiding `0.1 + 0.2` money math drift.',
          explanation: [
            'JS has 7 primitives (`string`, `number`, `bigint`, `boolean`, `undefined`, `symbol`, `null`) plus `object` (objects, arrays, functions, Dates). Notice JS `Number` is 64-bit float—safe exact integers stop at `Number.MAX_SAFE_INTEGER` (`9007199254740991`), above which you MUST use `BigInt` (`9007199254740993n`) or strings (e.g. Twitter/Discord IDs!).',
            'Famous JS quirk: `typeof null === "object"` AND `typeof [] === "object"`! Always check `x === null` and `Array.isArray(x)` explicitly; check `Number.isNaN(v)` (never `v === NaN` since `NaN !== NaN`!).'
          ],
          howItWorks: '`NaN` is the ONLY value in JS not equal to itself; store currency in integer cents (`1999` cents) instead of `19.99` floats.',
          syntax: 'Array.isArray(x);\nNumber.isNaN(val);\nconst safeBig = 9007199254740995n + 1n;',
          keyRules: ['ALWAYS check `Array.isArray(x)`—never `typeof x === "array"` (doesn\'t exist!).', 'Guard `typeof x === "object" && x !== null`.', 'Use `Number.isNaN(x)` (NOT global `isNaN("abc")` which returns `true` for non-numeric strings!).'],
          commonMistakes: ['Writing `if (val === NaN)` (ALWAYS false—`NaN === NaN` is `false`!).', 'Parsing 64-bit IDs in `JSON.parse` as numbers -> corrupts precision past 2^53 - 1!'],
          terminology: [
            { term: 'MAX_SAFE_INTEGER', definition: 'Largest integer representable without precision loss in JS IEEE-754 Number (2^53 - 1).' },
            { term: 'Number.isNaN vs isNaN', definition: 'Number.isNaN strictly checks actual `NaN` value; legacy `isNaN("hi")` coerces string to NaN returning true!' }
          ],
          code: 'console.log(typeof null, Array.isArray([1, 2]), Number.isNaN("hi"), Number.isNaN(NaN));',
          expectedOutput: 'object true false true',
          lineByLine: [
            { line: 'typeof null', explanation: 'Historic JS spec bug returns "object".' },
            { line: 'Array.isArray([1, 2])', explanation: 'Canonical array check returns true.' },
            { line: 'Number.isNaN("hi"), Number.isNaN(NaN)', explanation: 'String "hi" is not NaN -> false; NaN -> true.' }
          ],
          exercise: {
            title: 'Type Classifier Helper',
            question: 'Write `classify(v)` returning `"null"` if v===null, `"array"` if Array.isArray(v), else `typeof v`. Check inputs `"null"`, `"[1,2]"`, `"hello"`, `"42"` parsed appropriately and print `"null,array,string,number"`.',
            requirements: ['Check v === null BEFORE typeof', 'Use Array.isArray(v)'],
            starterCode: 'function classify(v) {\n  // Return "null", "array", or typeof v\n}\nconst sample = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "default";\nconsole.log([classify(null), classify([1, 2]), classify(sample), classify(42)].join(","));',
            hint: 'if (v === null) return "null"; if (Array.isArray(v)) return "array"; return typeof v;',
            testCases: [
              { input: 'default', expectedOutput: 'null,array,string,number' },
              { input: 'hello', expectedOutput: 'null,array,string,number' }
            ],
            solutionCode: 'function classify(v) {\n  if (v === null) return "null";\n  if (Array.isArray(v)) return "array";\n  return typeof v;\n}\nconst sample = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "default";\nconsole.log([classify(null), classify([1, 2]), classify(sample), classify(42)].join(","));',
            solutionExplanation: 'Guarding null and Array.isArray fixes JavaScript typeof edge cases.'
          },
          mcqs: [
            { q: 'What does `typeof null` return in JavaScript?', opts: ['"null"', '"undefined"', '"object"', '"boolean"'], ans: 2, exp: 'Known ECMAScript legacy quirk preserved for web compatibility.' },
            { q: 'Why prefer `Number.isNaN(x)` over global `isNaN(x)`?', opts: ['Faster loop', 'Global `isNaN("abc")` coerces string to NaN returning `true`, while `Number.isNaN("abc")` accurately returns `false`!', 'Only checks ints', 'Handles null'], ans: 1, exp: 'Number.isNaN avoids misleading implicit type coercion.' },
            { q: 'What does `NaN === NaN` evaluate to in JS?', opts: ['true', 'false', 'undefined', 'Throws'], ans: 1, exp: 'IEEE-754 specifies NaN is unequal to everything including itself.' },
            { q: 'Why store cents (`1999`) or use BigInt/Decimal instead of floats for currency in JavaScript?', opts: ['`0.1 + 0.2 === 0.30000000000000004` due to binary IEEE-754 floating precision', 'Numbers cannot subtract', 'Speed', 'JSON limits'], ans: 0, exp: 'Integer cents completely avoid floating rounding drift.' },
            { q: 'What happens if you mix `10n + 5` (BigInt + Number) directly?', opts: ['Returns 15n', 'Throws TypeError: Cannot mix BigInt and other types', 'Returns 15', 'Coerces to string'], ans: 1, exp: 'Explicitly convert via `10n + BigInt(5)`.' }
          ]
        },
        {
          id: 'js-type-coercion',
          title: 'Explicit Conversion vs Coercion (=== vs ==)',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Strict === vs loose ==', 'Number(s) vs parseInt(s, 10)', 'Boolean(x) falsy list', 'String(x)'],
          shortSummary: 'Eliminate JS coercion surprises by always using strict `===`/`!==`, `Number(s)` for full conversion, and radix `10` in parseInt.',
          whyImportant: '`parseInt("12px")` silently returns `12` while `Number("12px")` catches invalid strings by returning `NaN`—and `"" == 0` is `true` under loose `==`!',
          realWorldUse: 'Validating user query params safely without `[] == ![]` type coercion traps.',
          explanation: [
            'ALWAYS use strict equality `===` / `!==` (except optionally `x == null` if intentionally checking BOTH `null` and `undefined` cleanly). Under loose `==`, `0 == ""` and `false == "0"` return `true`!',
            'Notice `Number("42")` rejects trailing garbage (`Number("42px")` -> `NaN`!), whereas `parseInt("42px", 10)` parses up to `p` and returns `42`. Always pass base `10` to `parseInt(str, 10)`.'
          ],
          howItWorks: 'Strict `===` immediately returns `false` whenever operand types differ without coercion.',
          syntax: 'const val = Number("42");\nif (!Number.isFinite(val)) { /* reject invalid input */ }',
          keyRules: ['Use strict `===` and `!==` everywhere.', 'Use `Number(s)` + `Number.isFinite(n)` when parsing strict numeric inputs cleanly (empty string `""` coerces to `0` in `Number("")`, so check `s.trim() !== ""` first!).', 'Know the exact 8 falsy JS values: `false, 0, -0, 0n, "", null, undefined, NaN`.'],
          commonMistakes: ['Writing `Number("")` -> returns `0` cleanly (NOT NaN! Always trim and guard `s.length > 0`!).', 'Using loose `==` allowing `0 == ""` bugs.'],
          terminology: [
            { term: 'Strict Equality (===)', definition: 'Equality comparison requiring identical value AND identical type without coercion.' },
            { term: 'Number.isFinite', definition: 'Strict finiteness check returning true ONLY for real finite numbers (rejecting NaN, Infinity, and strings!).' }
          ],
          code: 'function parseStrictInt(raw) {\n  if (typeof raw !== "string" || !raw.trim()) return null;\n  const n = Number(raw.trim());\n  return Number.isInteger(n) ? n : null;\n}\nconsole.log(parseStrictInt("42"), parseStrictInt("42px"), parseStrictInt(""));',
          expectedOutput: '42 null null',
          lineByLine: [
            { line: 'if (typeof raw !== "string" || !raw.trim()) return null;', explanation: 'Guards empty string so Number("") cannot turn into 0.' },
            { line: 'Number.isInteger(n)', explanation: 'Rejects floats ("4.5") and NaN ("42px") cleanly.' }
          ],
          exercise: {
            title: 'Strict Numeric Parser',
            question: 'Write `parseSafeNum(s)` returning `null` if `!s.trim()` or `!Number.isFinite(Number(s))`, else `Number(s)`. Test stdin (default `"99"`) and `"12px"` -> print `res + "," + parseSafeNum("12px")`.',
            requirements: ['Guard empty whitespace strings before calling Number()', 'Reject "12px" cleanly'],
            starterCode: 'function parseSafeNum(s) {\n  // Return null or finite Number\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "99";\nconsole.log(parseSafeNum(inp) + "," + parseSafeNum("12px"));',
            hint: 'if (!s || !s.trim()) return null; const n = Number(s); return Number.isFinite(n) ? n : null;',
            testCases: [
              { input: '99', expectedOutput: '99,null' },
              { input: '3.5', expectedOutput: '3.5,null' }
            ],
            solutionCode: 'function parseSafeNum(s) {\n  if (typeof s !== "string" || !s.trim()) return null;\n  const n = Number(s.trim());\n  return Number.isFinite(n) ? n : null;\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "99";\nconsole.log(parseSafeNum(inp) + "," + parseSafeNum("12px"));',
            solutionExplanation: 'Guarding trimmed non-empty strings + Number.isFinite avoids both ""->0 and "12px"->12 coercion pitfalls.'
          },
          mcqs: [
            { q: 'What unexpected number does `Number("   ")` return in JavaScript?', opts: ['NaN', '0 (blank strings convert to 0—always check `.trim()` first!)', 'null', 'undefined'], ans: 1, exp: 'Empty/whitespace strings coerce to 0 in `Number()`.' },
            { q: 'How does `Number("10px")` behave vs `parseInt("10px", 10)`?', opts: ['Both return 10', 'Number returns `NaN`; parseInt returns `10` (stopping at `"p"`)', 'Both return NaN', 'Number returns 10'], ans: 1, exp: 'Use Number() when trailing garbage characters must fail validation.' },
            { q: 'What does `0 == ""` evaluate to under loose equality `==`?', opts: ['false', 'true', 'NaN', 'TypeError'], ans: 1, exp: 'Coercion turns "" into 0 before comparing—use `===`!' },
            { q: 'Which of the following is TRUTHY in JavaScript?', opts: ['""', 'NaN', '"0" and [] (non-empty strings and ANY object/array!)', '0n'], ans: 2, exp: 'Empty array `[]` and string `"0"` are both truthy!' },
            { q: 'Why does `Number.isFinite("42")` return `false` while global `isFinite("42")` returns `true`?', opts: ['Bug', 'Global `isFinite` coerces `"42"` -> 42; `Number.isFinite` checks strictly without coercing', 'Throws error', 'Only accepts ints'], ans: 1, exp: 'Always prefer `Number.isFinite` and `Number.isInteger`.' }
          ]
        },
        {
          id: 'js-io-template-literals',
          title: 'Template Literals, String Methods & Text Formatting',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Template strings', 'padStart / trim / slice', 'replaceAll (ES2021)', 'String immutability'],
          shortSummary: 'Format text cleanly, extract slices, pad fixed digits (`padStart`), and replace all matches safely with ES2021 `replaceAll`.',
          whyImportant: 'Classic `str.replace(" ", "-")` replaces ONLY the FIRST match unless `/g` or ES2021 `replaceAll(" ", "-")` is used!',
          realWorldUse: 'Generating URL slugs, masking card digits (`"****" + last4`), and formatting timestamps.',
          explanation: [
            'Strings in JS are immutable UTF-16 sequences. Notice `replace()` updates only the first occurrence—always use `.replaceAll(from, to)` (ES2021+) when replacing all literals.',
            'Methods like `.padStart(2, "0")`, `.trim()`, `.startsWith()`, `.includes()`, and `.slice()` never mutate the original string.'
          ],
          howItWorks: 'Multi-line strings and `${expr}` interpolation eliminate noisy `+` concatenation.',
          syntax: 'const code = String(7).padStart(3, "0"); // "007"\nconst slug = "a b c".replaceAll(" ", "-");',
          keyRules: ['Use `.replaceAll()` instead of `.replace()` when replacing all literal occurrences.', 'Prefer `.slice()` over deprecated `.substr()`.', 'Use `.padStart(2, "0")` for zero-padded clocks and IDs.'],
          commonMistakes: ['Writing `"a_b_c".replace("_", "-")` getting `"a-b_c"` (replaced first only!).', 'Forgetting JS string methods return a NEW string leaving original untouched.'],
          terminology: [
            { term: 'replaceAll (ES2021)', definition: 'Replaces every literal substring occurrence without needing regex escaping.' },
            { term: 'padStart', definition: 'Pads left side of string cleanly to target width.' }
          ],
          code: 'const id = String(7).padStart(3, "0");\nconst slug = "  JS String Ops  ".trim().toLowerCase().replaceAll(" ", "-");\nconsole.log(id + ":" + slug);',
          expectedOutput: '007:js-string-ops',
          lineByLine: [
            { line: 'String(7).padStart(3, "0")', explanation: 'Pads number 7 cleanly to "007".' },
            { line: '.trim().toLowerCase().replaceAll(" ", "-")', explanation: 'Chained non-mutating transforms produce "js-string-ops".' }
          ],
          exercise: {
            title: 'URL Slug Normalizer',
            question: 'Trim `stdin` (default `"  Code Pulse JS  "`), lowercase it, replace all `" "` with `"-"`, and log it.',
            requirements: ['Use trim(), toLowerCase(), replaceAll()'],
            starterCode: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin : "  Code Pulse JS  ";\n// Normalize slug\n',
            hint: 'console.log(raw.trim().toLowerCase().replaceAll(" ", "-"));',
            testCases: [
              { input: '  Code Pulse JS  ', expectedOutput: 'code-pulse-js' },
              { input: 'Hello World', expectedOutput: 'hello-world' }
            ],
            solutionCode: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin : "  Code Pulse JS  ";\nconsole.log(raw.trim().toLowerCase().replaceAll(" ", "-"));',
            solutionExplanation: 'Chaining trim, toLowerCase, and replaceAll handles spacing cleanly.'
          },
          mcqs: [
            { q: 'What does `"one two three".replace(" ", "-")` return in JavaScript?', opts: ['"one-two-three"', '"one-two three" (replaces ONLY the first space!)', '["one","two","three"]', 'Throws error'], ans: 1, exp: 'Use `.replaceAll(" ", "-")` or `/ /g` to replace every occurrence.' },
            { q: 'Which method pads `"5"` into `"005"` cleanly?', opts: ['"5".padLeft(3, "0")', '"5".padStart(3, "0")', '"5".zfill(3)', '"5".format("00")'], ans: 1, exp: 'padStart was standardized in ES2017.' },
            { q: 'Why prefer `.slice(0, 4)` over `.substr(0, 4)`?', opts: ['substr is legacy/deprecated and handles negative args inconsistently with slice', 'slice mutates', 'substr throws on strings', 'Only slice accepts 2 args'], ans: 0, exp: 'Standardize cleanly on `.slice(start, end)` everywhere.' },
            { q: 'What happens if `const s = "abc"; s[0] = "Z";` executes in strict mode?', opts: ['Becomes "Zbc"', 'Throws TypeError because primitive strings are read-only immutable', 'Logs "Z"', 'No error'], ans: 1, exp: 'String indices cannot be mutated in place.' },
            { q: 'What does `"  hi ".trim().length` return?', opts: ['5', '2', '4', '3'], ans: 1, exp: 'trim strips leading and trailing whitespace leaving "hi" (length 2).' }
          ]
        },
        {
          id: 'js-strings-methods',
          title: 'UTF-16 Strings, Slicing (`slice`), `replaceAll` & Unicode Code Points',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['slice(start, end) vs substring', 'ES2021 replaceAll()', 'trimStart / padStart / includes', 'UTF-16 surrogate pairs & [...str]'],
          shortSummary: 'Slice, clean, search, and count JavaScript UTF-16 strings accurately—including handling multi-byte emoji code points cleanly.',
          whyImportant: '`"a-b-c".replace("-", "_")` ONLY replaces the FIRST hyphen (`"a_b-c"`!), and `"🚀".length` is `2` UTF-16 code units instead of `1`!',
          realWorldUse: 'Slug sanitization, CSV splitting, phone/card masking (`padStart`), and accurate social character counters.',
          explanation: [
            'Prefer `.slice(start, end)` (supports clean negative offsets like `.slice(-4)`!), `.includes()`, `.startsWith()`, `.padStart()`, and ES2021 **`.replaceAll(needle, repl)`** instead of legacy `.replace("a", "b")` which replaces only the first match.',
            'Because JS strings store UTF-16 code units, astral symbols like `"🚀"` have `.length === 2`—spread `[...text].length` or `Intl.Segmenter` when counting visible characters safely!'
          ],
          howItWorks: 'All String methods return brand-new strings; original string primitives remain immutable.',
          syntax: 'const slug = raw.trim().toLowerCase().replaceAll(" ", "-");\nconst count = [...text].length;',
          keyRules: ['Use `.replaceAll()` (ES2021) when replacing literal substrings—not `.replace(str, repl)`.', 'Prefer `.slice()` over deprecated `.substr()` and weird `.substring()` negative clamping.', 'Spread `[...str]` or use `Intl.Segmenter` when counting Unicode symbols/emojis accurately.'],
          commonMistakes: ['Calling `"2026-12-11".replace("-", "/")` expecting `"2026/12/11"` (gets `"2026/12-11"`!).', 'Cutting `"Hi🚀".slice(0, 3)` right in the middle of a UTF-16 surrogate pair producing broken `"Hi\\uD83D"`!'],
          terminology: [
            { term: 'UTF-16 Code Unit', definition: '16-bit unit measured by `str.length` (astral characters/emojis span 2 units).' },
            { term: 'replaceAll() (ES2021)', definition: 'Replaces ALL occurrences of a literal string without requiring regex escaping.' }
          ],
          code: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "hello_world_js";\nconsole.log(raw.replaceAll("_", "-") + ":" + raw.slice(-2));',
          expectedOutput: 'hello-world-js:js',
          lineByLine: [
            { line: 'raw.replaceAll("_", "-")', explanation: 'Replaces every underscore cleanly across the whole string.' },
            { line: 'raw.slice(-2)', explanation: 'Extracts the last 2 characters cleanly using negative index.' }
          ],
          exercise: {
            title: 'Hyphenate Slug & Last Token Extractor',
            question: 'Trim `stdin` (default `"  My JS App  "`), lowercase it, replace ALL spaces with `"-"`, and print result.',
            requirements: ['Use trim(), toLowerCase(), and replaceAll(" ", "-")'],
            starterCode: 'const raw = (typeof stdin === "string" && stdin.length) ? stdin : "  My JS App  ";\n// Trim, lowercase, replaceAll spaces with -\n',
            hint: 'console.log(raw.trim().toLowerCase().replaceAll(" ", "-"));',
            testCases: [
              { input: '  My JS App  ', expectedOutput: 'my-js-app' },
              { input: 'Code Pulse Pro', expectedOutput: 'code-pulse-pro' }
            ],
            solutionCode: 'const raw = (typeof stdin === "string" && stdin.length) ? stdin : "  My JS App  ";\nconsole.log(raw.trim().toLowerCase().replaceAll(" ", "-"));',
            solutionExplanation: 'Chain trim -> toLowerCase -> replaceAll cleanly in a single pure pipeline.'
          },
          mcqs: [
            { q: 'What does `"2026-01-05".replace("-", "/")` return in JavaScript?', opts: ['"2026/01/05"', '"2026/01-05" (only replaces the FIRST literal occurrence!)', 'Throws error', '"2026-01-05"'], ans: 1, exp: 'Use `.replaceAll("-", "/")` to replace all matches.' },
            { q: 'What does `"🚀".length` return in JavaScript UTF-16?', opts: ['1', '2 (astrally encoded as a UTF-16 surrogate pair)', '4', '0'], ans: 1, exp: 'Spread `[..."🚀"].length` counts 1 Unicode code point cleanly.' },
            { q: 'Why prefer `.slice(-3)` over `.substring(-3)`?', opts: ['Faster JIT', '`.slice(-3)` cleanly takes the last 3 chars, whereas `.substring(-3)` treats negatives as `0` returning the WHOLE string!', 'Substring deprecated', 'Unicode safe'], ans: 1, exp: 'slice supports intuitive negative offsets; substring does not.' },
            { q: 'What does `"7".padStart(3, "0")` return?', opts: ['"700"', '"007"', '"07"', '7'], ans: 1, exp: 'padStart pads left up to target width cleanly (ideal for clock `MM:SS` formatting).' },
            { q: 'Which modern Web/Node API splits grapheme clusters cleanly across complex flags/skin-tone emojis (`👨‍👩‍👧`)?', opts: ['str.split("")', 'Intl.Segmenter(locale, { granularity: "grapheme" })', 'JSON.parse', 'encodeURI'], ans: 1, exp: 'Intl.Segmenter handles multi-codepoint ZWJ emoji clusters accurately.' }
          ]
        },
        {
          id: 'js-operators',
          title: 'Operators, Nullish Coalescing (??) & Optional Chaining (?.)',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Nullish ?? vs logical ||', 'Optional chaining ?.', 'Logical assignment ??= / ||=', 'Exponent **'],
          shortSummary: 'Preserve valid falsy numbers like `0` and `""` using ES2020 nullish coalescing (`??`) instead of `||`, and read deep keys safely with `?.`.',
          whyImportant: 'Writing `const limit = config.limit || 10;` silently overrides an intentional `limit: 0` config with `10`! `config.limit ?? 10` fixes it cleanly.',
          realWorldUse: 'Config defaults (`timeout ?? 3000`, `retries ?? 0`), safe API nested reads (`res?.data?.items?.[0]`).',
          explanation: [
            '`||` triggers on ANY falsy value (`0`, `""`, `false`, `null`, `undefined`). **`??` triggers ONLY on `null` or `undefined`**!',
            'Optional chaining (`obj?.user?.name`, `fn?.()`, `arr?.[0]`) short-circuits cleanly to `undefined` without TypeError crashes when parents are missing.'
          ],
          howItWorks: '`??` cannot be chained directly with `&&` or `||` without explicit parentheses for clarity.',
          syntax: 'const retries = cfg.retries ?? 3; // preserves 0!\nconst city = user?.address?.city ?? "Unknown";',
          keyRules: ['Use `??` instead of `||` for numeric/boolean/string fallbacks where `0`, `false`, or `""` are valid inputs!', 'Use `obj?.prop` and `fn?.()` to guard nullish intermediates cleanly.', 'Wrap mixed `||` / `??` expressions in explicit parentheses.'],
          commonMistakes: ['Writing `const port = env.PORT || 3000;` when `0` should be honored (`??` fixes it).', 'Putting `?.` only on `user.addr?.city` when `user` itself can be undefined!'],
          terminology: [
            { term: 'Nullish Coalescing (??)', definition: 'ES2020 operator falling back ONLY when the left side is `null` or `undefined`.' },
            { term: 'Optional Chaining (?.)', definition: 'ES2020 operator safely yielding `undefined` when chaining off null/undefined objects, arrays, or calls.' }
          ],
          code: 'const cfg = { timeout: 0, host: undefined };\nconsole.log((cfg.timeout || 5000), (cfg.timeout ?? 5000), (cfg.host ?? "localhost"));',
          expectedOutput: '5000 0 localhost',
          lineByLine: [
            { line: 'cfg.timeout || 5000', explanation: 'Falsy 0 gets wrongly overwritten with 5000.' },
            { line: 'cfg.timeout ?? 5000', explanation: 'Preserves 0 cleanly because 0 is NOT nullish!' }
          ],
          exercise: {
            title: 'Zero-Preserving Fallback Config',
            question: 'Parse integer `n` from stdin (default `"0"`), use `??` with `const val = (Number.isNaN(n) ? null : n) ?? 10` so `"0"` prints `"0"` and `"bad"` prints `"10"`.',
            requirements: ['Use ?? nullish coalescing so 0 is preserved'],
            starterCode: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "0";\nconst parsed = raw && !Number.isNaN(Number(raw)) ? Number(raw) : null;\n// Compute final using ?? 10 and console.log\n',
            hint: 'const finalVal = parsed ?? 10; console.log(finalVal);',
            testCases: [
              { input: '0', expectedOutput: '0' },
              { input: 'bad', expectedOutput: '10' }
            ],
            solutionCode: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "0";\nconst parsed = raw && !Number.isNaN(Number(raw)) ? Number(raw) : null;\nconst finalVal = parsed ?? 10;\nconsole.log(finalVal);',
            solutionExplanation: '?? preserves valid 0 while falling back cleanly when parsed is null.'
          },
          mcqs: [
            { q: 'Given `const count = 0;`, what does `count ?? 10` vs `count || 10` return?', opts: ['Both return 10', '`count ?? 10` returns `0`; `count || 10` returns `10`', 'Both return 0', 'Throws TypeError'], ans: 1, exp: '?? triggers solely on null and undefined.' },
            { q: 'How do you safely invoke an optional callback `onDone` only if it exists?', opts: ['onDone && onDone()', 'onDone?.()', 'Both A & B work (and `onDone?.()` is concise ES2020 syntax)', 'onDone!()'], ans: 2, exp: 'Optional call `fn?.()` runs only when fn is non-nullish.' },
            { q: 'What does `const a = null; const len = a?.items?.[0]?.length;` return instead of crashing?', opts: ['null', 'undefined', '0', 'Throws TypeError'], ans: 1, exp: 'Short-circuiting optional chains always return `undefined`.' },
            { q: 'What does `user.role ??= "viewer";` do if `user.role` is already `"admin"`?', opts: ['Overwrites to "viewer"', 'Does nothing—only assigns if `user.role` is null or undefined', 'Deletes role', 'Throws error'], ans: 1, exp: 'Nullish assignment ??= initializes missing properties cleanly.' },
            { q: 'Why does `a || b ?? c` without parentheses throw a SyntaxError in JavaScript?', opts: ['Invalid operator', 'ECMAScript requires explicit parentheses when mixing `??` with `||` or `&&` to prevent precedence confusion', 'Node bug', 'Strict mode only'], ans: 1, exp: 'Spec explicitly mandates `(a || b) ?? c`.' }
          ]
        }
      ]
    },
    {
      id: 'js-m2-core',
      title: 'Module 2: Control Flow, Functions & Array Pipelines',
      description: 'Conditionals, switch vs object maps, for/for-of/while loops, closures, arrow functions & `this`, and functional array pipelines.',
      topics: [
        {
          id: 'js-conditionals',
          title: 'Conditionals (if/else), Switch & Object Lookup Maps',
          chapterTitle: 'Chapter 2: Control Flow & Functions',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['if / else if / else guards', 'switch strict === checks', 'Object / Map dispatch tables', 'Fall-through hazards'],
          shortSummary: 'Branch cleanly using early guard returns, strict `switch` cases, and zero-boilerplate object/Map dispatch lookups.',
          whyImportant: 'Remember JS `switch` matches with `===`—and replacing repetitive 10-case `switch` chains with a plain lookup map makes code clean and extensible!',
          realWorldUse: 'Action reducers, HTTP status label mappers, and pricing tiers.',
          explanation: [
            'Keep nested `if` statements shallow with early guard returns (`if (!user) return null;`).',
            'When mapping static keys (`"USD" -> "$", "EUR" -> "€"`), an immutable dictionary `const SYM = { USD: "$", EUR: "€" };` replaces verbose `switch/break` blocks cleanly.'
          ],
          howItWorks: 'JS switch uses strict `===` comparison and falls through unless stopped by `break` or `return`.',
          syntax: 'const ROLE_LABELS = { admin: "Full", guest: "Read" };\nconst access = ROLE_LABELS[role] ?? "None";',
          keyRules: ['End every non-empty `switch` case with `break` or `return`.', 'Prefer lookup objects/`Map` when mapping key -> constant value cleanly.', 'Use `Object.hasOwn(dict, key)` or `new Map()` if untrusted user strings could collide with `"toString"` / `"constructor"`!'],
          commonMistakes: ['Omitting `break` inside `switch` cases causing accidental fall-through.', 'Looking up untrusted user input `OBJ[userKey]` where `userKey = "toString"` hits `Object.prototype.toString` unless `Map` or `Object.hasOwn` is used!'],
          terminology: [
            { term: 'Prototype Key Trap', definition: 'Looking up `"constructor"` or `"toString"` on a plain `{}` returning inherited Object.prototype functions instead of undefined!' },
            { term: 'Dispatch Table', definition: 'Map/object mapping keys directly to values or handler functions in O(1).' }
          ],
          code: 'const TIERS = new Map([["free", 0], ["pro", 29], ["team", 99]]);\nconst key = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "pro";\nconsole.log(TIERS.get(key) ?? -1);',
          expectedOutput: '29',
          lineByLine: [
            { line: 'const TIERS = new Map([...]);', explanation: 'Avoids prototype-property collisions like "toString" completely.' },
            { line: 'TIERS.get(key) ?? -1', explanation: 'O(1) dispatch returning -1 cleanly for unknown keys.' }
          ],
          exercise: {
            title: 'HTTP Status Code Dispatcher',
            question: 'Map status string `stdin` (default `"404"`) via `Map` (`200 -> "OK"`, `404 -> "Missing"`, `500 -> "ServerError"`, fallback `"Unknown"`) and log it.',
            requirements: ['Use Map lookup + ?? fallback'],
            starterCode: 'const code = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "404";\n// Map code to status string\n',
            hint: 'const m = new Map([["200","OK"],["404","Missing"],["500","ServerError"]]); console.log(m.get(code) ?? "Unknown");',
            testCases: [
              { input: '404', expectedOutput: 'Missing' },
              { input: '200', expectedOutput: 'OK' },
              { input: 'toString', expectedOutput: 'Unknown' }
            ],
            solutionCode: 'const code = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "404";\nconst m = new Map([["200", "OK"], ["404", "Missing"], ["500", "ServerError"]]);\nconsole.log(m.get(code) ?? "Unknown");',
            solutionExplanation: 'Map.get("toString") cleanly returns undefined -> "Unknown" unlike plain object indexing!'
          },
          mcqs: [
            { q: 'Why does `const ROLES = { admin: 1 }; ROLES["toString"]` evaluate truthy instead of `undefined`?', opts: ['JS engine bug', 'Plain objects inherit `Object.prototype.toString`—use `Map` or `Object.hasOwn(ROLES, k)` on dynamic keys!', 'Arrays behave identically', 'Strict mode error'], ans: 1, exp: 'Map has no inherited prototype keys, eliminating lookup collisions.' },
            { q: 'Does JavaScript `switch (val)` use `==` or `===` when matching cases?', opts: ['Loose ==', 'Strict === (no coercion: `"1"` does NOT match `case 1:`!)', 'Depends on type', 'SameValueZero'], ans: 1, exp: 'JS switch strictly compares type and value.' },
            { q: 'What happens if two `case` labels stack together: `case "SAT": case "SUN": return "Weekend";`?', opts: ['SyntaxError', 'Intentional shared branch cleanly handled for both values', 'Only SAT works', 'Throws'], ans: 1, exp: 'Stacked empty cases share one body cleanly.' },
            { q: 'Why are ternary expressions best kept shallow (never 4-level nested ternaries)?', opts: ['Slows JIT', 'Deeply nested ternaries hurt readability; use early-return helper functions or switch/Map', 'Syntax limit of 2', 'Causes NaN'], ans: 1, exp: 'Optimize code for human reviewers first.' },
            { q: 'Which ES2022 static method safely checks own property existence without calling `obj.hasOwnProperty` (which fails on `Object.create(null)`)?', opts: ['obj.has(k)', 'Object.hasOwn(obj, k)', 'Reflect.in', 'k in obj'], ans: 1, exp: '`Object.hasOwn(obj, k)` works safely on null-prototype and plain objects alike.' }
          ]
        },
        {
          id: 'js-switch-dispatch',
          title: 'Switch Statements vs Exhaustive `Map` / Object Dispatch',
          chapterTitle: 'Chapter 2: Control Flow & Functions',
          difficulty: 'Elementary',
          estimatedMinutes: 6,
          subtopics: ['Strict === inside switch', 'Fallthrough bugs & break', 'Shared grouped cases', 'O(1) Map / Object lookup dispatch'],
          shortSummary: 'Eliminate subtle `switch` fallthrough and block-scope crashes cleanly using explicit `break`s or declarative `Map` dispatch tables.',
          whyImportant: 'Forgetting `break;` leaks execution into the next case silently, and declaring `const msg` inside two switch arms without `{ }` throws SyntaxError!',
          realWorldUse: 'HTTP status handlers, Redux/reducer action routers, and keyboard shortcut maps.',
          explanation: [
            '`switch (val)` compares branches using strict equality (`===`). Every non-empty branch MUST end with `break` or `return`, and block-scoped `const`/`let` bindings inside cases must wrap in `{ ... }` blocks.',
            'For clean key->value mappings (status codes, discount tiers, role permissions), a frozen `Map` or `Record` avoids boilerplate switch verbosity completely.'
          ],
          howItWorks: 'JS switch uses a single shared lexical scope across all `case` labels unless each case wraps `{ ... }`.',
          syntax: 'const HANDLERS = new Map([\n  ["add", (a, b) => a + b],\n  ["mul", (a, b) => a * b]\n]);',
          keyRules: ['Always end switch cases with `break` or `return` (group intentional fallthrough empty cases only).', 'Wrap `const`/`let` declarations inside `{ }` blocks per case arm.', 'Prefer a `Map` dispatch table when mapping 4+ static keys to functions or strings.'],
          commonMistakes: ['Declaring `const val = 1;` inside `case "A":` and `const val = 2;` inside `case "B":` without `{ }` (SyntaxError: Identifier already declared!).', 'Omitting `break;` and silently executing `default:` too.'],
          terminology: [
            { term: 'Switch Case Block Scope', definition: 'Wrapping `case X: { const tmp = ...; break; }` isolates variables inside that arm.' },
            { term: 'Dispatch Table', definition: 'Map or object storing key -> handler function references for clean O(1) branching.' }
          ],
          code: 'const role = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "mod";\nconst perms = new Map([["admin", 10], ["mod", 5], ["user", 1]]);\nconsole.log(perms.get(role) ?? 0);',
          expectedOutput: '5',
          lineByLine: [
            { line: 'new Map([...])', explanation: 'Avoids prototype collision (`__proto__` / `toString`) cleanly compared to plain object lookups.' },
            { line: 'perms.get(role) ?? 0', explanation: 'Returns explicit 0 default when unknown key arrives.' }
          ],
          exercise: {
            title: 'O(1) Command Calculator Dispatch',
            question: 'Parse `"op,a,b"` from `stdin` (default `"mul,6,7"`). Use a `Map` of `"add"`, `"sub"`, `"mul"` handlers returning numeric result, else `"ERR"`, and log result.',
            requirements: ['Use Map dispatch (not prototype-unsafe obj[op])'],
            starterCode: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "mul,6,7";\nconst [op, aStr, bStr] = raw.split(",");\nconst a = Number(aStr), b = Number(bStr);\n// Build ops Map and log result or "ERR"\n',
            hint: 'const ops = new Map([["add", (x, y) => x + y], ["sub", (x, y) => x - y], ["mul", (x, y) => x * y]]); const fn = ops.get(op); console.log(fn ? fn(a, b) : "ERR");',
            testCases: [
              { input: 'mul,6,7', expectedOutput: '42' },
              { input: 'div,6,2', expectedOutput: 'ERR' }
            ],
            solutionCode: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "mul,6,7";\nconst [op, aStr, bStr] = raw.split(",");\nconst a = Number(aStr), b = Number(bStr);\nconst ops = new Map([\n  ["add", (x, y) => x + y],\n  ["sub", (x, y) => x - y],\n  ["mul", (x, y) => x * y]\n]);\nconst fn = ops.get(op);\nconsole.log(fn ? fn(a, b) : "ERR");',
            solutionExplanation: 'Map.get avoids Object.prototype collisions like `"toString"` cleanly.'
          },
          mcqs: [
            { q: 'What equality comparison does JavaScript `switch (x)` use between `x` and `case "5":` when `x = 5`?', opts: ['Loose == (matches)', 'Strict === (does NOT match string "5")', 'Object.is', 'typeof'], ans: 1, exp: 'JS switch requires strict === type + value match.' },
            { q: 'Why does `switch(k) { case 1: const m = "a"; break; case 2: const m = "b"; break; }` throw SyntaxError?', opts: ['Missing default', 'Both cases share the same switch block scope—wrap each case body in `{ ... }`!', 'const forbidden in switch', 'Missing return'], ans: 1, exp: 'Each case arm needs explicit `{ }` braces to isolate block-scoped bindings.' },
            { q: 'Why is `new Map([...]).get(userKey)` safer than `plainObj[userKey]` for untrusted keys like `"constructor"` or `"toString"`?', opts: ['Map sorts keys', 'Plain objects inherit `Object.prototype` methods (`plainObj["toString"]` is truthy!), whereas Map isolates entries cleanly', 'Map runs faster for 2 keys', 'Plain objects reject strings'], ans: 1, exp: 'Use `Map` or `Object.hasOwn` whenever keys originate from user input.' },
            { q: 'What happens if `case "A": doA();` omits both `break;` and `return;`?', opts: ['Stops after doA()', 'Falls straight through into the next `case` body unconditionally!', 'Throws ReferenceError', 'Jumps to default'], ans: 1, exp: 'Unbroken non-empty switch cases always fall through.' },
            { q: 'When is stacked `case 401:\ncase 403:\n  return "Auth error";` clean practice?', opts: ['Never', 'When empty case labels intentionally share the exact same single handler block', 'Always with side effects between', 'Deprecated in ES6'], ans: 1, exp: 'Adjacent empty labels with a shared body are idiomatic and safe.' }
          ]
        },
        {
          id: 'js-loops',
          title: 'Loops (`for`, `for...of`, `while`, `do-while`, `break`/`continue`)',
          chapterTitle: 'Chapter 2: Control Flow & Functions',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['for...of vs for...in trap!', 'Indexed for & while', 'entries() index + value', 'break & continue'],
          shortSummary: 'Iterate arrays, sets, maps, and strings cleanly via `for...of` while avoiding the notorious `for...in` array bug.',
          whyImportant: '`for...in` walks ENUMERABLE PROPERTY KEYS (including prototype extras!) as STRINGS `"0", "1"`—ALWAYS use `for...of` for arrays/iterables!',
          realWorldUse: 'Processing lists, two-pointer array loops, and reading Map/Set entries.',
          explanation: [
            'Memorize the rule: **`for...of`** iterates VALUES over any iterable (`Array`, `String`, `Set`, `Map`), whereas **`for...in`** iterates enumerable STRING KEYS (meant only for debugging object properties—NEVER use `for...in` on Arrays!).',
            'When you need both index AND item cleanly, write `for (const [i, item] of arr.entries())`!'
          ],
          howItWorks: '`for...of` pulls cleanly from `[Symbol.iterator]()`, supporting `break`, `continue`, and `return` (unlike `.forEach()`!).',
          syntax: 'for (const [idx, val] of items.entries()) { ... }\nwhile (l < r) { ... }',
          keyRules: ['Use `for...of` for Arrays, Sets, Maps, and Strings—NEVER `for...in` on Arrays!', 'Remember `.forEach()` CANNOT `break` or `await` properly—use `for...of` whenever breaking early or using `await`!', 'Advance `while` loop counters BEFORE any `continue`.'],
          commonMistakes: ['Writing `for (const i in arr) sum += i;` (concatenates string keys `"0012"` instead of adding elements!!).', 'Trying to `break` or `return` out of `.forEach()` (only exits the single callback pass!).'],
          terminology: [
            { term: 'for...of vs for...in', definition: 'for...of walks iterable values (Arrays, Sets, Maps); for...in walks string property keys (including prototypes).' },
            { term: 'Iterable Protocol', definition: 'Objects implementing `[Symbol.iterator]()` compatible with for...of and spread `...`.' }
          ],
          code: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "10,20,30";\nconst nums = raw.split(",").map(Number);\nlet sum = 0;\nfor (const n of nums) {\n  if (n < 0) break;\n  sum += n;\n}\nconsole.log(sum);',
          expectedOutput: '60',
          lineByLine: [
            { line: 'for (const n of nums)', explanation: 'Cleanly visits array values and allows immediate `break` on sentinel.' }
          ],
          exercise: {
            title: 'Two-Pointer Array Reversal Loop',
            question: 'Parse comma numbers from `stdin` (default `"1,2,3,4"`), reverse in-place using a `while (l < r)` two-pointer swap, and log comma-joined result.',
            requirements: ['Use while (l < r) two pointers without .reverse()'],
            starterCode: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "1,2,3,4";\nconst arr = raw.split(",");\n// Reverse in-place with while (l < r)\nconsole.log(arr.join(","));',
            hint: 'let l = 0, r = arr.length - 1; while (l < r) { [arr[l], arr[r]] = [arr[r], arr[l]]; l++; r--; }',
            testCases: [
              { input: '1,2,3,4', expectedOutput: '4,3,2,1' },
              { input: 'a,b,c', expectedOutput: 'c,b,a' }
            ],
            solutionCode: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "1,2,3,4";\nconst arr = raw.split(",");\nlet l = 0, r = arr.length - 1;\nwhile (l < r) {\n  [arr[l], arr[r]] = [arr[r], arr[l]];\n  l++; r--;\n}\nconsole.log(arr.join(","));',
            solutionExplanation: 'Two pointers reverse elements in O(n) time and O(1) space cleanly using destructured swap.'
          },
          mcqs: [
            { q: 'Why must you NEVER use `for (const k in arr)` on a JavaScript Array?', opts: ['Syntax error', '`k` is a string index (`"0"`, `"1"`) and also walks enumerable custom/prototype keys', 'Skips index 0', 'Slows V8 GC'], ans: 1, exp: 'Use `for (const v of arr)` or `arr.entries()` instead.' },
            { q: 'What happens if you put `break;` or `await fetch(...)` directly inside `arr.forEach(async x => ...)`?', opts: ['Stops loop cleanly and awaits sequentially', '`break` is a SyntaxError inside callbacks AND `forEach` fires all promises without awaiting them!', 'Only waits on index 0', 'Blocks UI'], ans: 1, exp: 'Use `for (const x of arr)` when breaking early or awaiting sequentially.' },
            { q: 'Which loop iterates `[index, element]` tuples directly over an Array?', opts: ['for (const x of arr)', 'for (const [i, x] of arr.entries())', 'for (const i in arr)', 'arr.pairs()'], ans: 1, exp: 'arr.entries() yields `[index, value]` pairs cleanly.' },
            { q: 'How many times does `do { count++; } while (false);` run?', opts: ['0', '1', 'Infinite', 'Throws'], ans: 1, exp: 'do-while runs its body once before checking the false condition.' },
            { q: 'In `for (const [k, v] of myMap)`, what order are entries yielded?', opts: ['Sorted alphabetical', 'Exact insertion order guaranteed by ECMAScript Map specification', 'Random hash order', 'Reverse'], ans: 1, exp: 'JS Map and Set preserve exact insertion order.' }
          ]
        },
        {
          id: 'js-while-loops',
          title: 'While, Do-While & Break/Continue Loop Control',
          chapterTitle: 'Chapter 2: Control Flow & Functions',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['while condition convergence', 'do...while post-check loops', 'Infinite continue counter trap', 'Labelled outer breaks'],
          shortSummary: 'Control unknown-length loops safely with `while` and `do...while`, avoiding counter skips around `continue` and infinite loops.',
          whyImportant: 'Putting `continue;` above `i++;` in a `while` loop locks the browser tab at 100% CPU forever!',
          realWorldUse: 'Token parsers, binary search (`while (l <= r)`), cursor pagination, and exponential backoff loops.',
          explanation: [
            'Use `while (cond)` when iteration count is unknown upfront (binary search, parsing until sentinel, tree traversal), and `do { ... } while (cond);` when the loop body must execute at least once.',
            'Remember in a `while` loop, incrementing `i++` BEFORE `continue;` prevents infinite freezes; for nested matrix searches, an explicit helper function `return` often reads cleaner than `outer: break outer;`.'
          ],
          howItWorks: 'Ensure every execution path shrinks the distance to loop termination.',
          syntax: 'let n = 123;\nwhile (n > 0) {\n  digits++;\n  n = Math.trunc(n / 10);\n}',
          keyRules: ['Increment/advance `while` cursors BEFORE any `continue`.', 'Add explicit upper iteration bounds when looping on external inputs.', 'Prefer extracting a small helper function with `return` over labelled `outer: break` for 2D grid searches.'],
          commonMistakes: ['Writing `while (n > 0) { sum += n % 10; n = n / 10; }` forgetting `Math.trunc` or `Math.floor` (JS `/` produces floats `12.3`, `1.23`, `0.00001...` iterating hundreds of times!).', 'Forgetting `i++` before `continue` inside `while`.'],
          terminology: [
            { term: 'Math.trunc(n / 10)', definition: 'Integer division in JS removing fractional digits (essential because JS `/` returns floats!).' },
            { term: 'do...while Loop', definition: 'Post-condition loop executing its body once before testing the continuation expression.' }
          ],
          code: 'let num = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "472");\nlet sum = 0;\nwhile (num > 0) {\n  sum += num % 10;\n  num = Math.trunc(num / 10);\n}\nconsole.log(sum);',
          expectedOutput: '13',
          lineByLine: [
            { line: 'num = Math.trunc(num / 10);', explanation: 'Drops decimal digits cleanly because JS `/` always produces floating-point numbers.' }
          ],
          exercise: {
            title: 'Integer Step Reduction Counter (do-while / while)',
            question: 'Read positive integer `n` from `stdin` (default `"6"`): if even divide by 2 (`Math.trunc(n/2)`), if odd subtract 1, repeat while `n > 0` counting steps, and print total step count.',
            requirements: ['Use while loop with explicit step progress'],
            starterCode: 'let n = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "6");\nlet steps = 0;\n// While n > 0 reduce to 0 and count steps\nconsole.log(steps);',
            hint: 'while (n > 0) { n = n % 2 === 0 ? Math.trunc(n / 2) : n - 1; steps++; }',
            testCases: [
              { input: '6', expectedOutput: '4' },
              { input: '14', expectedOutput: '6' }
            ],
            solutionCode: 'let n = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "6");\nlet steps = 0;\nwhile (n > 0) {\n  n = n % 2 === 0 ? Math.trunc(n / 2) : n - 1;\n  steps++;\n}\nconsole.log(steps);',
            solutionExplanation: '6 -> 3 -> 2 -> 1 -> 0 takes 4 steps; 14 -> 7 -> 6 -> 3 -> 2 -> 1 -> 0 takes 6 steps.'
          },
          mcqs: [
            { q: 'Why does `let n = 45; while (n > 0) { n = n / 10; }` iterate ~324 times instead of 2?!', opts: ['Off-by-one', 'JS `/` returns floating-point numbers shrinking down to `1e-323` before underflowing to 0—use `Math.trunc(n / 10)`!', 'Infinite syntax', 'NaN error'], ans: 1, exp: 'JavaScript has no integer `/` operator; always pair `/` with `Math.trunc` or `Math.floor`.' },
            { q: 'What bug hits `let i = 0; while (i < 5) { if (i === 2) continue; i++; }`?', opts: ['Skips 3', 'Freezes in an infinite loop at `i === 2` because `i++` was skipped by `continue`', 'Throws TypeError', 'Exits early'], ans: 1, exp: 'Advance cursors before `continue` or use a `for` header.' },
            { q: 'What guarantees at least ONE execution of the loop body even if `cond` starts `false`?', opts: ['for...of', 'do { ... } while (cond);', 'while (cond)', 'forEach'], ans: 1, exp: 'do...while checks `cond` after each body run.' },
            { q: 'When exiting two nested loops cleanly upon finding a match, what is usually cleaner than `outer: break outer;`?', opts: ['throw new Error("found")', 'Put nested search in a small function and `return result;` immediately', 'window.stop()', 'continue'], ans: 1, exp: 'Early `return` inside helper functions is idiomatic and unambiguous.' },
            { q: 'In binary search `while (left <= right)`, how should you compute `mid` safely in JS?', opts: ['(left + right) / 2', 'Math.floor((left + right) / 2) (or `(left + right) >>> 1` for 32-bit indices)', 'left + right >> 0.5', 'mid++'], ans: 1, exp: 'Midpoints must be integer indices, never floats like `2.5`!' }
          ]
        },
        {
          id: 'js-functions',
          title: 'Closures, Higher-Order Functions & Lexical Scope',
          chapterTitle: 'Chapter 2: Control Flow & Functions',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Lexical closures', 'Private counter encapsulation', 'Factory & higher-order functions', 'Default & rest params'],
          shortSummary: 'Build stateful private counters, memoizers, and factories using JavaScript lexical closures and higher-order functions.',
          whyImportant: 'Closures power React hooks, debounce/throttle utilities, private module state, and curried middleware.',
          realWorldUse: 'Rate limiters, debounce/throttle handlers, Redux middleware, and private state.',
          explanation: [
            'A **closure** occurs whenever an inner function remembers and accesses variables from its outer lexical scope even AFTER the outer function has returned!',
            'Because external code cannot directly see `let count = 0;` inside `makeCounter()`, closures provide genuine private encapsulation cleanly.'
          ],
          howItWorks: 'The inner closure retains a live reference to the outer lexical environment frame on the heap.',
          syntax: 'function makeCounter(start = 0) {\n  let n = start;\n  return () => ++n;\n}',
          keyRules: ['Closures capture live variable bindings (so mutating `n` persists across calls).', 'Use default params (`(step = 1)`) and rest params (`(...args)`) cleanly.', 'Clear unused big closed-over references if long-lived event listeners hold large objects in memory.'],
          commonMistakes: ['Capturing `var` loop variables instead of `let`.', 'Unintentionally closing over a massive 50MB buffer inside a tiny long-lived callback.'],
          terminology: [
            { term: 'Closure', definition: 'Function bundled together with references to its surrounding lexical scope.' },
            { term: 'Higher-Order Function', definition: 'Function accepting functions as arguments (map/filter) or returning a new function.' }
          ],
          code: 'function createMultiplier(factor) {\n  return (n) => n * factor;\n}\nconst start = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "5");\nconst triple = createMultiplier(3);\nconsole.log(triple(start));',
          expectedOutput: '15',
          lineByLine: [
            { line: 'return (n) => n * factor;', explanation: 'Inner arrow function retains `factor = 3` cleanly after createMultiplier exits.' }
          ],
          exercise: {
            title: 'Once-Only Function Wrapper',
            question: 'Write `once(fn)` returning a closure that executes `fn(x)` on its FIRST call and caches/returns that same first result on subsequent calls. Call with input from stdin (default `"7"`) -> call twice passing `v + 1` then `999` printing `"8,8"`.',
            requirements: ['Use closure tracking `called` boolean and `cached` value'],
            starterCode: 'function once(fn) {\n  // Closure tracking called & cached\n}\nconst x = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "7");\nconst initOnce = once((v) => v + 1);\nconsole.log(initOnce(x) + "," + initOnce(999));',
            hint: 'let done = false, res; return (...a) => { if (!done) { done = true; res = fn(...a); } return res; };',
            testCases: [
              { input: '7', expectedOutput: '8,8' },
              { input: '10', expectedOutput: '11,11' }
            ],
            solutionCode: 'function once(fn) {\n  let done = false;\n  let cached;\n  return (...args) => {\n    if (!done) {\n      done = true;\n      cached = fn(...args);\n    }\n    return cached;\n  };\n}\nconst x = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "7");\nconst initOnce = once((v) => v + 1);\nconsole.log(initOnce(x) + "," + initOnce(999));',
            solutionExplanation: 'Even if fn returns falsy (0 or undefined), tracking boolean `done` guarantees one-time invocation!'
          },
          mcqs: [
            { q: 'Why does `once()` track a separate `let done = false` boolean rather than testing `if (cached !== undefined)`?', opts: ['Shorter', 'If `fn()` validly returns `undefined` or `0`, checking only `cached` would run `fn()` repeatedly!', 'Syntax error', 'Prevents leaks'], ans: 1, exp: 'Separate boolean handles falsy/undefined return values cleanly.' },
            { q: 'How does `makeCounter()` hide `let count = 0` from outside modification?', opts: ['class private only', 'Lexical closure keeps `count` reachable ONLY by the returned inner functions', 'Object.freeze', 'Symbol'], ans: 1, exp: 'No external syntax can touch `count` directly.' },
            { q: 'What is a Higher-Order Function in JavaScript?', opts: ['Async function only', 'A function that takes functions as arguments or returns a function', 'Recursive function', 'Class constructor'], ans: 1, exp: 'Array.prototype.map and debounce() are classic HOFs.' },
            { q: 'Can a returned closure STILL update a closed-over `let` variable inside its enclosing scope?', opts: ['No, closures are read-only snapshots', 'Yes—closures capture live bindings, not frozen copies!', 'Only with const', 'Throws TypeError'], ans: 1, exp: 'Updating `count++` mutates the shared lexical cell.' },
            { q: 'How can forgetting to call `removeEventListener` on a closure hurt Single-Page Apps?', opts: ['Syntax error', 'Closure keeps referenced DOM nodes/state alive in memory (memory leak)', 'Stops clicks everywhere', 'Re-runs main'], ans: 1, exp: 'Clean up listeners/timers inside React useEffect return cleanups.' }
          ]
        },
        {
          id: 'js-arrow-this',
          title: 'Arrow Functions vs Regular Functions & `this` Binding',
          chapterTitle: 'Chapter 2: Control Flow & Functions',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Lexical this in arrows', 'Dynamic call-site this', 'bind / call / apply', 'Arrow syntax traps'],
          shortSummary: 'Master why arrow functions inherit `this` lexically while regular functions bind `this` dynamically at call sites.',
          whyImportant: 'Passing an object method `const fn = obj.save;` loses `this` unless bound or written cleanly with closures/arrows!',
          realWorldUse: 'Class callbacks (`setTimeout(() => this.tick())`), event handlers, and avoiding `undefined` `this` crashes.',
          explanation: [
            'Regular `function` binds `this` based on **HOW IT IS CALLED** (`obj.run()` -> `this === obj`; detached `const f = obj.run; f()` -> `this === undefined` in strict mode!).',
            '**Arrow functions** (`() => ...`) have NO `this` of their own—they lexically capture `this` from the enclosing scope (ideal inside class methods’ callbacks, BAD as top-level object methods expecting `this` to refer to the object!).'
          ],
          howItWorks: 'Returning an object literal concisely from an arrow needs parentheses: `() => ({ id: 1 })` (otherwise `{` starts a block!).',
          syntax: 'const makeObj = (id) => ({ id }); // parentheses required!\nconst bound = svc.handle.bind(svc);',
          keyRules: ['NEVER write `() => { id: 1 }` expecting an object return—wrap in `({ id: 1 })`!', 'Use arrow functions for inner callbacks inside classes/methods so `this` stays bound cleanly.', 'Avoid arrow functions for top-level object literal methods that read `this`!'],
          commonMistakes: ['Writing `arr.map(x => { val: x })` returning `undefined` for every element because `{` parsed as a block label!', 'Passing detached `onClick={this.handleClick}` losing `this` without `.bind(this)` or arrow field.'],
          terminology: [
            { term: 'Lexical this', definition: 'Arrow function behavior inheriting `this` statically from its enclosing scope.' },
            { term: 'Implicit Object Return', definition: 'Parenthesized arrow `x => ({ a: x })` returning an object literal instead of opening a function block.' }
          ],
          code: 'const wrap = (v) => ({ value: v, doubled: v * 2 });\nconst inp = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "6");\nconst obj = wrap(inp);\nconsole.log(obj.value + ":" + obj.doubled);',
          expectedOutput: '6:12',
          lineByLine: [
            { line: 'const wrap = (v) => ({ value: v, doubled: v * 2 });', explanation: 'Parentheses allow concise implicit return of object literal.' }
          ],
          exercise: {
            title: 'Bound Method vs Detached Call Fix',
            question: 'Given `const svc = { prefix: "OK:", format(v) { return this.prefix + v; } };`, bind `svc.format.bind(svc)` cleanly and call on `stdin` (default `"200"`) printing `"OK:200"`.',
            requirements: ['Use .bind(svc) or arrow wrapper so detached call preserves prefix'],
            starterCode: 'const val = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "200";\nconst svc = { prefix: "OK:", format(v) { return this.prefix + v; } };\n// Create detached bound formatter and call on val\n',
            hint: 'const fn = svc.format.bind(svc); console.log(fn(val));',
            testCases: [
              { input: '200', expectedOutput: 'OK:200' },
              { input: '201', expectedOutput: 'OK:201' }
            ],
            solutionCode: 'const val = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "200";\nconst svc = { prefix: "OK:", format(v) { return this.prefix + v; } };\nconst fn = svc.format.bind(svc);\nconsole.log(fn(val));',
            solutionExplanation: '.bind(svc) permanently binds `this` to `svc` even when `fn` is passed as a standalone callback.'
          },
          mcqs: [
            { q: 'What does `[1, 2].map(n => { id: n })` return in JavaScript?!', opts: ['[{id:1}, {id:2}]', '[undefined, undefined] (because `{ id: n }` parses as a labeled block with no `return`, NOT an object!)', 'SyntaxError', '[1, 2]'], ans: 1, exp: 'Wrap implicit object returns in parentheses: `n => ({ id: n })`!' },
            { q: 'What is `this` inside `{ name: "Ada", greet: () => this?.name }`?', opts: ['"Ada"', 'Outer enclosing scope `this` (undefined/global)—arrow functions DO NOT bind `this` to the object literal!', 'Throws error', 'null'], ans: 1, exp: 'Use shorthand regular method `greet() { return this.name; }` on object literals.' },
            { q: 'In strict mode, if `const fn = user.getName; fn();` runs detached, what is `this` inside `getName`?', opts: ['user', 'undefined (throws TypeError reading properties of undefined!)', 'globalThis', 'null'], ans: 1, exp: 'Regular functions take `this` from the call site; detached calls leave `this` undefined in strict mode.' },
            { q: 'How do arrow functions work with `new ArrowFn()` constructor calls or `arguments` keyword?', opts: ['Both work', 'Arrow functions CANNOT be called with `new` and have NO own `arguments` object (use `...rest`!)', 'Only `new` works', 'Only `arguments` works'], ans: 1, exp: 'Use `(...args) => ...` rest parameters in arrows.' },
            { q: 'How do `.call(ctx, a, b)` and `.apply(ctx, [a, b])` differ from `.bind(ctx)`?', opts: ['Identical', 'call/apply invoke the function immediately; bind returns a new bound function to call later', 'bind ignores args', 'apply is async'], ans: 1, exp: 'Think A = Array for apply, C = Comma args for call, B = later Bound copy.' }
          ]
        },
        {
          id: 'js-arrays-basics',
          title: 'Arrays, Mutating vs Non-Mutating Methods & Sorting Trap',
          chapterTitle: 'Chapter 3: Arrays, Collections & OOP',
          difficulty: 'Elementary',
          estimatedMinutes: 7,
          subtopics: ['push/pop vs slice/toSorted', '[10, 2, 1].sort() lexicographical bug!', 'ES2023 toSorted/toReversed/with', 'Array.from & includes'],
          shortSummary: 'Avoid the infamous `[10, 2, 1].sort()` alphabetical bug and preserve React immutability using ES2023 `toSorted()` / `slice()`.',
          whyImportant: '`[10, 2, 1].sort()` sorts NUMBERS as STRINGS giving `[1, 10, 2]`, AND mutates the original array in place!',
          realWorldUse: 'Sorting numeric prices/scores safely without breaking React state.',
          explanation: [
            'Without a comparator callback, `arr.sort()` converts every element to UTF-16 string and sorts alphabetically (`[10, 2, 1].sort()` -> `[1, 10, 2]`)—ALWAYS write `arr.sort((a, b) => a - b)` for numbers!',
            'Classic `.sort()`, `.reverse()`, and `.splice()` MUTATE the array in place! ES2023 introduced non-mutating `.toSorted((a, b) => a - b)`, `.toReversed()`, and `.with(idx, val)` returning fresh arrays cleanly.'
          ],
          howItWorks: '`arr.at(-1)` (ES2022) reads the last element cleanly without `arr[arr.length - 1]`.',
          syntax: 'const sorted = [...nums].sort((a, b) => a - b); // or nums.toSorted((a, b) => a - b)\nconst last = nums.at(-1);',
          keyRules: ['ALWAYS pass `(a, b) => a - b` comparator when sorting numbers in JS!', 'Clone (`[...arr]`) or use ES2023 `.toSorted()`/`.toReversed()` when source immutability matters.', 'Use `arr.at(-1)` (ES2022) to read trailing elements cleanly.'],
          commonMistakes: ['Calling `scores.sort()` on numbers expecting `[2, 10]` and getting `[10, 2]`!', 'Sorting React props/state directly with `.sort()` causing silent mutation bugs.'],
          terminology: [
            { term: 'Lexicographical Sort Bug', definition: 'Default JS Array.prototype.sort() converting numbers to strings so "10" precedes "2".' },
            { term: 'ES2023 Non-Mutating Array Methods', definition: 'toSorted, toReversed, toSpliced, and with() returning copies cleanly.' }
          ],
          code: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "10,2,1,20";\nconst nums = raw.split(",").map(Number);\nconst sorted = [...nums].sort((a, b) => a - b);\nconsole.log(sorted.join(",") + " last=" + sorted.at(-1));',
          expectedOutput: '1,2,10,20 last=20',
          lineByLine: [
            { line: '[...nums].sort((a, b) => a - b)', explanation: 'Clones first so `nums` stays unmutated and sorts numerically ascending!' },
            { line: 'sorted.at(-1)', explanation: 'Reads last element cleanly via ES2022 `.at(-1)`.' }
          ],
          exercise: {
            title: 'Numeric Descending Top-2 Sorter',
            question: 'Parse comma integers from stdin (default `"5,12,2,30"`), sort numerically descending WITHOUT mutating `nums`, and print `"30,12 origFirst=" + nums[0]`.',
            requirements: ['Keep original `nums` unmutated', 'Sort numerically descending `(a, b) => b - a`'],
            starterCode: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "5,12,2,30";\nconst nums = raw.split(",").map(Number);\n// Sort descending cleanly without mutating nums\n',
            hint: 'const desc = [...nums].sort((a, b) => b - a); console.log(desc[0] + "," + desc[1] + " origFirst=" + nums[0]);',
            testCases: [
              { input: '5,12,2,30', expectedOutput: '30,12 origFirst=5' },
              { input: '1,100,20', expectedOutput: '100,20 origFirst=1' }
            ],
            solutionCode: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "5,12,2,30";\nconst nums = raw.split(",").map(Number);\nconst desc = [...nums].sort((a, b) => b - a);\nconsole.log(desc[0] + "," + desc[1] + " origFirst=" + nums[0]);',
            solutionExplanation: 'Spread clone preserves nums[0] while numeric comparator b - a places largest numbers first.'
          },
          mcqs: [
            { q: 'What does `[10, 2, 1, 20].sort()` return in JavaScript WITHOUT a comparator?', opts: ['[1, 2, 10, 20]', '[1, 10, 2, 20] (sorts alphabetically as UTF-16 strings!)', '[20, 10, 2, 1]', 'Throws TypeError'], ans: 1, exp: 'Always supply `(a, b) => a - b` for numeric sorting.' },
            { q: 'Which methods mutate the original array in-place vs returning a new copy?', opts: ['map and filter mutate', 'push, sort, reverse, splice mutate in-place; slice, map, filter, toSorted return new arrays', 'All mutate', 'None mutate'], ans: 1, exp: 'Always copy or use ES2023 `toSorted`/`toReversed` for React/immutable data.' },
            { q: 'What does `[10, 20, 30].at(-1)` return?', opts: ['undefined', '30 (last element)', '-10', 'Throws RangeError'], ans: 1, exp: 'ES2022 `.at(negativeIndex)` supports negative end-offset indexing cleanly.' },
            { q: 'Does `[1, 2, NaN].includes(NaN)` find `NaN` accurately (unlike `indexOf(NaN)`)?', opts: ['No, both return false/-1', 'Yes—`includes` uses SameValueZero so `.includes(NaN)` returns `true` while `.indexOf(NaN)` returns `-1`!', 'Throws', 'Coerces'], ans: 1, exp: 'Prefer `.includes()` for membership checks.' },
            { q: 'What concise call builds an array `[0, 1, 2, 3, 4]` cleanly?', opts: ['new Array(5)', 'Array.from({ length: 5 }, (_, i) => i)', '[0..4]', 'Array.range(5)'], ans: 1, exp: '`new Array(5)` creates sparse empty slots skipping `.map()`; `Array.from({ length: 5 }, ...)` fills real indices cleanly!' }
          ]
        },
        {
          id: 'js-array-pipelines',
          title: 'Functional Array Methods (`map`, `filter`, `reduce`, `some`, `every`, `find`)',
          chapterTitle: 'Chapter 3: Arrays, Collections & OOP',
          difficulty: 'Elementary',
          estimatedMinutes: 7,
          subtopics: ['filter & map pipelines', 'reduce with initial value', 'find / findLast (early stop)', 'some / every / flatMap'],
          shortSummary: 'Transform, filter, search, and aggregate data arrays declaratively with zero-mutation array pipelines.',
          whyImportant: 'Calling `arr.filter(...)[0]` scans the whole array unnecessarily while `arr.find(...)` short-circuits on the first match!',
          realWorldUse: 'React list rendering, shopping cart totals, permission checks (`some`/`every`), and data grouping.',
          explanation: [
            'Use `.find()` instead of `.filter()[0]` (stops immediately at first match), `.some()` instead of `.filter().length > 0`, and ALWAYS pass an explicit initial value (`0`, `{}`) to `.reduce((acc, item) => ..., 0)` so empty arrays don\'t throw TypeError!',
            'Use `flatMap()` when mapping and flattening one level in a single pass.'
          ],
          howItWorks: 'Always return the new array/accumulator inside `.map`/`.filter`/`.reduce` callbacks.',
          syntax: 'const sum = items.filter(x => x.ok).reduce((acc, x) => acc + x.amt, 0);',
          keyRules: ['ALWAYS supply the second initial-value argument to `.reduce(..., initial)`!', 'Use `.find()` / `.some()` / `.every()` for early short-circuit exits.', 'Do not use `.map()` purely for side effects (use `for...of` if you ignore the returned array).'],
          commonMistakes: ['Calling `[].reduce((a, b) => a + b)` with NO initial value -> `TypeError: Reduce of empty array with no initial value`!', 'Forgetting `return` inside multi-line `{ ... }` `.map()` blocks (returns array of `undefined`!).'],
          terminology: [
            { term: 'Short-Circuit Predicate', definition: 'find, some, and every halt array traversal immediately once the outcome is determined.' },
            { term: 'Accumulator (reduce)', definition: 'Running state threaded cleanly across array elements starting from the initial seed value.' }
          ],
          code: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "10,-3,20,5";\nconst nums = raw.split(",").map(Number);\nconst total = nums.filter(n => n > 0).map(n => n * 2).reduce((a, b) => a + b, 0);\nconsole.log(total);',
          expectedOutput: '70',
          lineByLine: [
            { line: '.filter(n => n > 0)', explanation: 'Keeps positive values cleanly.' },
            { line: '.map(n => n * 2)', explanation: 'Doubles kept elements into new array.' },
            { line: '.reduce((a, b) => a + b, 0)', explanation: 'Sums safely starting from 0 even on empty arrays.' }
          ],
          exercise: {
            title: 'Cart Subtotal & Bulk Discount Pipeline',
            question: 'Parse comma prices from stdin (default `"15,40,5,60"`), keep prices >= 20, sum them with `reduce(..., 0)`, and print total.',
            requirements: ['Use filter + reduce with explicit initial value 0'],
            starterCode: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "15,40,5,60";\nconst prices = raw.split(",").map(Number);\n// Filter >= 20 and reduce sum\n',
            hint: 'console.log(prices.filter(p => p >= 20).reduce((s, p) => s + p, 0));',
            testCases: [
              { input: '15,40,5,60', expectedOutput: '100' },
              { input: '5,10', expectedOutput: '0' }
            ],
            solutionCode: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "15,40,5,60";\nconst prices = raw.split(",").map(Number);\nconst total = prices.filter(p => p >= 20).reduce((s, p) => s + p, 0);\nconsole.log(total);',
            solutionExplanation: 'Explicit seed 0 ensures empty filtered arrays cleanly yield 0 instead of TypeError.'
          },
          mcqs: [
            { q: 'What happens when `[].reduce((acc, x) => acc + x)` executes WITHOUT a second initial-value argument?', opts: ['Returns 0', 'Returns undefined', 'Throws TypeError: Reduce of empty array with no initial value', 'Returns []'], ans: 2, exp: 'Always pass explicit initial value like `0` or `{}`.' },
            { q: 'Why prefer `users.find(u => u.id === id)` over `users.filter(u => u.id === id)[0]`?', opts: ['find mutates array', 'find stops immediately on match without scanning remaining elements or building an intermediate array', 'filter returns boolean', 'find ignores null'], ans: 1, exp: 'find short-circuits at O(k) while filter always scans O(n).' },
            { q: 'What does `items.some(pred)` return cleanly when `items` is empty `[]` vs `items.every(pred)`?', opts: ['some=true, every=false', 'some=false, every=true (vacuous truth!)', 'Both false', 'Both true'], ans: 1, exp: 'No element matches -> some is false; no counterexample exists -> every is vacuously true.' },
            { q: 'Why do linters flag using `arr.map(x => console.log(x))`?', opts: ['SyntaxError', 'map allocates an unused array of `undefined`; use `for...of` for side effects!', 'Breaks async', 'Slows V8'], ans: 1, exp: 'Use map only when transforming into a new array.' },
            { q: 'What ES2024 helper groups array items cleanly by key (`Object.groupBy(items, x => x.cat)`)?', opts: ['Array.group', 'Object.groupBy / Map.groupBy', 'reduceGroup', 'items.bucket()'], ans: 1, exp: 'ES2024 standardized `Object.groupBy` and `Map.groupBy`.' }
          ]
        }
      ]
    },
    {
      id: 'js-m3-intermediate',
      title: 'Module 3: ES6+, Data Structures, OOP, Modules & Browser APIs',
      description: 'Destructuring/spread, Sets, Maps vs Objects, recursion, Classes (#private), inheritance, prototypes, Error/ESM, DOM events, and Web Storage.',
      topics: [
        {
          id: 'js-destructuring-spread',
          title: 'Destructuring, Spread, Rest & Shallow Clone Safety',
          chapterTitle: 'Chapter 3: Arrays, Collections & OOP',
          difficulty: 'Elementary',
          estimatedMinutes: 7,
          subtopics: ['Object & array destructuring', 'Renaming & defaults ({ a: x = 1 })', 'Rest (...rest)', 'Shallow vs structuredClone()'],
          shortSummary: 'Extract nested values cleanly with defaults and rest syntax while avoiding shallow-spread nested reference bugs.',
          whyImportant: 'Remember `{ ...obj }` copies only TOP-LEVEL properties—nested `{ user: { name } }` still shares the same inner reference (`structuredClone()` fixes deep cloning cleanly!).',
          realWorldUse: 'React component prop destructuring (`({ title, size = "md", ...rest })`) and reducer updates.',
          explanation: [
            'Destructuring unpacks properties or array slots with inline defaults (`const { retries = 3, host: serverHost = "localhost" } = cfg`). Note defaults only trigger on **`undefined`** (NOT `null`!).',
            'When deeply cloning plain data structures (objects, arrays, Maps, Sets, Dates), modern JS provides built-in **`structuredClone(obj)`**!'
          ],
          howItWorks: 'Rest parameters `({ password, ...safeUser })` strip sensitive keys cleanly into a new object.',
          syntax: 'const { secret, ...publicFields } = user;\nconst deep = structuredClone(original);',
          keyRules: ['Defaults in destructuring (`{ x = 10 }`) trigger ONLY on `undefined`, NOT `null`!', 'Never use `const copy = { ...orig }` expecting deep isolation of nested objects—use `structuredClone()`!', 'Guard destructuring nullable params (`function fn({ a = 1 } = {})`).'],
          commonMistakes: ['Calling `const { a } = null;` (throws TypeError immediately—write `= {}` fallback on `undefined` only, or `?? {}`!).', 'Using `{ password, ...rest }` and expecting `deep` nested objects inside `rest` to be independent clones.'],
          terminology: [
            { term: 'structuredClone (ES2022)', definition: 'Built-in deep-cloning global preserving Date, Map, Set, Array, and circular refs safely.' },
            { term: 'Rest Property (...rest)', definition: 'Collects remaining unextracted enumerable properties or trailing array elements cleanly.' }
          ],
          code: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "Ada";\nconst user = { id: 1, name: raw, secret: "xyz", meta: { role: "dev" } };\nconst { secret, ...safe } = user;\nconst deep = structuredClone(safe);\ndeep.meta.role = "lead";\nconsole.log(safe.name + ":" + user.meta.role + ":" + deep.meta.role);',
          expectedOutput: 'Ada:dev:lead',
          lineByLine: [
            { line: 'const { secret, ...safe } = user;', explanation: 'Strips secret cleanly into rest object without mutating `user`.' },
            { line: 'structuredClone(safe)', explanation: 'Deeply clones nested `meta` so mutating `deep.meta.role` keeps `user.meta.role` as "dev".' }
          ],
          exercise: {
            title: 'Strip Field & Nested Deep Update',
            question: 'Given `const rec = { token: "t1", name: raw, cfg: { port: 80 } };`, drop `token` via rest destructuring, `structuredClone` safe part, set `clone.cfg.port = 443`, and print `rec.cfg.port + "->" + clone.cfg.port` (`"80->443"`).',
            requirements: ['Use object rest destructuring + structuredClone'],
            starterCode: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "app";\nconst rec = { token: "t1", name: raw, cfg: { port: 80 } };\n// Destructure out token, deep clone, mutate clone.cfg.port\n',
            hint: 'const { token, ...safe } = rec; const clone = structuredClone(safe); clone.cfg.port = 443;',
            testCases: [
              { input: 'app', expectedOutput: '80->443' },
              { input: 'api', expectedOutput: '80->443' }
            ],
            solutionCode: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "app";\nconst rec = { token: "t1", name: raw, cfg: { port: 80 } };\nconst { token, ...safe } = rec;\nconst clone = structuredClone(safe);\nclone.cfg.port = 443;\nconsole.log(rec.cfg.port + "->" + clone.cfg.port);',
            solutionExplanation: 'Combines clean field omission with native deep cloning.'
          },
          mcqs: [
            { q: 'When does default `= 5` trigger in `const { n = 5 } = obj;`?', opts: ['When obj.n is null OR undefined', 'ONLY when `obj.n === undefined` (if `obj.n === null`, `n` stays `null`!)', 'When obj.n is 0', 'When falsy'], ans: 1, exp: 'Destructuring defaults check strict `=== undefined`.' },
            { q: 'What happens if `const copy = { ...orig }; copy.nested.x = 99;` executes on nested objects?', opts: ['`orig.nested.x` stays untouched', '`orig.nested.x` ALSO mutates to 99 because `{ ... }` only shallow-copies top properties!', 'Throws TypeError', 'Auto clones'], ans: 1, exp: 'Use `structuredClone(orig)` for true deep cloning.' },
            { q: 'Can `structuredClone()` clone objects containing functions or DOM nodes?', opts: ['Yes everything', 'No—functions and DOM elements throw DataCloneError (clone plain data, Dates, Maps, Sets, TypedArrays)', 'Skips silently', 'Strings only'], ans: 1, exp: 'Functions are non-cloneable under the structured clone algorithm.' },
            { q: 'How does `const [head, ...tail] = [10, 20, 30];` bind `tail`?', opts: ['20', '[20, 30]', '{ 1: 20 }', 'undefined'], ans: 1, exp: 'Array rest collects trailing elements into a fresh array.' },
            { q: 'What happens if `function greet({ name = "Guest" } = {})` is called as `greet(null)`?', opts: ['Defaults to Guest', 'Throws TypeError: Cannot destructure property name of null (default `= {}` triggers ONLY on `undefined`!)', 'Returns null', 'Skips'], ans: 1, exp: 'Guard null objects explicitly if null arguments may arrive.' }
          ]
        },
        {
          id: 'js-sets-dedup',
          title: 'Sets (`Set`, ES2025 Set Ops) & O(1) Deduplication',
          chapterTitle: 'Chapter 3: Arrays, Collections & OOP',
          difficulty: 'Elementary',
          estimatedMinutes: 6,
          subtopics: ['new Set(iterable) deduplication', 'has/add/delete O(1)', 'SameValueZero equality', 'Array <-> Set conversion'],
          shortSummary: 'Deduplicate arrays in O(n) time and check element membership in O(1) using JavaScript `Set`.',
          whyImportant: 'Checking `seen.includes(x)` inside a loop turns into O(n^2) slowdowns—`seen.has(x)` on a `Set` runs in O(1)!',
          realWorldUse: 'Deduplicating selected IDs, tracking visited BFS graph nodes, and tag filtering.',
          explanation: [
            '`Set` stores unique values in insertion order with O(1) `.has()`, `.add()`, `.delete()`, and `.size` (note `.size`, NOT `.length`!).',
            'Convert arrays cleanly via `[...new Set(arr)]`. Note objects inside a `Set` match by reference identity (`{a:1} !== {a:1}`).'
          ],
          howItWorks: 'Set uses SameValueZero (`NaN` matches `NaN` cleanly as a single entry; `+0` equals `-0`).',
          syntax: 'const uniq = [...new Set(items)];\nconst tags = new Set(["js", "ts"]);',
          keyRules: ['Use `.size` (not `.length`) on Set and Map instances.', 'Prefer `Set.has(x)` inside loops over `Array.includes(x)`.', 'Remember `[...new Set(objs)]` deduplicates primitives by value and objects by reference.'],
          commonMistakes: ['Reading `set.length` (returns `undefined`!).', 'Adding `{ id: 1 }` twice expecting object structural deduplication.'],
          terminology: [
            { term: 'SameValueZero', definition: 'JS comparison treating `NaN` equal to `NaN` while using `===` elsewhere.' },
            { term: 'Set.prototype.size', definition: 'Getter returning the count of unique elements stored inside a Set.' }
          ],
          code: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "js,ts,js,py,ts";\nconst uniq = [...new Set(raw.split(","))];\nconsole.log(uniq.length + ":" + uniq.join(","));',
          expectedOutput: '3:js,ts,py',
          lineByLine: [
            { line: '[...new Set(raw.split(","))]', explanation: 'Deduplicates preserving original first-seen order cleanly.' }
          ],
          exercise: {
            title: 'Array Intersection via Set',
            question: 'Read two comma lists separated by `|` from stdin (default `"1,2,3,4|3,4,5"`), compute elements in BOTH lists using a `Set`, and print sorted/order-preserved `"3,4"`.',
            requirements: ['Use Set.has() for O(n) intersection'],
            starterCode: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "1,2,3,4|3,4,5";\nconst [left, right] = raw.split("|").map(s => s.split(","));\n// Find intersection via Set\n',
            hint: 'const s = new Set(right); console.log([...new Set(left)].filter(x => s.has(x)).join(","));',
            testCases: [
              { input: '1,2,3,4|3,4,5', expectedOutput: '3,4' },
              { input: 'a,b,a|b,c', expectedOutput: 'b' }
            ],
            solutionCode: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "1,2,3,4|3,4,5";\nconst [left, right] = raw.split("|").map(s => s.split(","));\nconst rightSet = new Set(right);\nconst both = [...new Set(left)].filter(x => rightSet.has(x));\nconsole.log(both.join(","));',
            solutionExplanation: 'Set.has keeps intersection O(n + m) cleanly.'
          },
          mcqs: [
            { q: 'What does `new Set([1, 2, 3]).length` evaluate to in JavaScript?', opts: ['3', 'undefined (Sets use `.size`, not `.length`!)', '0', 'Throws TypeError'], ans: 1, exp: 'Both Set and Map expose `.size` property.' },
            { q: 'If you run `const s = new Set(); s.add({ id: 1 }); s.add({ id: 1 });`, what is `s.size`?', opts: ['1', '2 (two distinct object references in memory!)', '0', 'Error'], ans: 1, exp: 'Objects compare by reference identity.' },
            { q: 'How many elements remain in `new Set([NaN, NaN, 1])`?', opts: ['3', '2 (SameValueZero treats NaN === NaN inside Set and Map!)', '1', 'Throws'], ans: 1, exp: 'Set/Map deduplicate NaN cleanly.' },
            { q: 'What order does `[...new Set(["z", "a", "z", "m"])]` preserve?', opts: ['Alphabetical', 'Insertion order of first appearance (`["z", "a", "m"]`)', 'Random', 'Numeric'], ans: 1, exp: 'ES6 Set preserves exact insertion order.' },
            { q: 'What time complexity does converting `seenArray.includes(x)` in a loop to `seenSet.has(x)` save?', opts: ['O(n^2) -> O(n)', 'O(n) -> O(1)', 'O(log n) -> O(1)', 'None'], ans: 0, exp: 'Replacing O(n) linear array scan inside an n-loop avoids quadratic bottlenecks.' }
          ]
        },
        {
          id: 'js-maps-objects',
          title: 'Map vs Plain Objects, Object.entries & Frequency Counters',
          chapterTitle: 'Chapter 3: Arrays, Collections & OOP',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Map with arbitrary keys', 'Object.keys / values / entries / fromEntries', 'Prototype-safe counts', 'WeakMap overview'],
          shortSummary: 'Choose between `Map` (arbitrary keys, frequent deletes, prototype-safe) and plain `{}` records transformed via `Object.entries`/`fromEntries`.',
          whyImportant: 'Plain objects `{}` ONLY allow String/Symbol keys (numeric keys silently coerce to `"1"` strings!), whereas `Map` keeps exact key types cleanly.',
          realWorldUse: 'LRU caches (`Map` preserves delete/insert order!), API response transformation (`Object.fromEntries`), and histograms.',
          explanation: [
            'Use **plain objects `{}`** for fixed JSON-serializable records/config shapes; use **`Map`** when keys are dynamic/arbitrary (numbers, objects, DOM nodes) or when adding/deleting entries frequently.',
            'Remember `JSON.stringify(new Map(...))` returns `"{}"` unless converted via `Object.fromEntries(map)` first!'
          ],
          howItWorks: 'Deleting and re-inserting an existing key in a `Map` moves it to the end of iteration order—making `Map` a built-in O(1) LRU cache backbone!',
          syntax: 'const m = new Map();\nm.set(id, (m.get(id) ?? 0) + 1);\nconst obj = Object.fromEntries(m);',
          keyRules: ['Convert `Map` via `Object.fromEntries(map)` before passing into `JSON.stringify()`.', 'Use `map.get(k)` / `map.set(k, v)`—never `map[k] = v` (which sets plain object properties invisible to `.size`!).', 'Transform object dictionaries cleanly with `Object.fromEntries(Object.entries(o).map(...))`.'],
          commonMistakes: ['Writing `const m = new Map(); m["a"] = 1; m.size` (`m.size` stays `0` because bracket indexing sets an object property, NOT a Map entry!).', 'Calling `JSON.stringify(myMap)` directly expecting serialized keys (`returns "{}"`!).'],
          terminology: [
            { term: 'Object.fromEntries', definition: 'Rebuilds a plain `{}` object cleanly from `[key, value]` pairs or a Map.' },
            { term: 'WeakMap', definition: 'Map holding weak object keys allowing garbage collection once key objects become unreachable.' }
          ],
          code: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "js,go,js,py";\nconst counts = new Map();\nfor (const w of raw.split(",")) counts.set(w, (counts.get(w) ?? 0) + 1);\nconsole.log(JSON.stringify(Object.fromEntries(counts)));',
          expectedOutput: '{"js":2,"go":1,"py":1}',
          lineByLine: [
            { line: 'counts.set(w, (counts.get(w) ?? 0) + 1)', explanation: 'Tallies counts prototype-safely in O(1).' },
            { line: 'JSON.stringify(Object.fromEntries(counts))', explanation: 'Converts Map entries into plain JSON object cleanly.' }
          ],
          exercise: {
            title: 'Invert & Filter Object Entries',
            question: 'Given JSON input or stdin `"a:10,b:3,c:25"`, parse into `[k, Number(v)]`, keep `v >= 10` using `Object.fromEntries`, and print JSON.',
            requirements: ['Use Object.fromEntries filtering values >= 10'],
            starterCode: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "a:10,b:3,c:25";\nconst pairs = raw.split(",").map(s => { const [k, v] = s.split(":"); return [k, Number(v)]; });\n// Keep v >= 10 via Object.fromEntries and JSON.stringify\n',
            hint: 'console.log(JSON.stringify(Object.fromEntries(pairs.filter(([, v]) => v >= 10))));',
            testCases: [
              { input: 'a:10,b:3,c:25', expectedOutput: '{"a":10,"c":25}' },
              { input: 'x:5,y:12', expectedOutput: '{"y":12}' }
            ],
            solutionCode: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "a:10,b:3,c:25";\nconst pairs = raw.split(",").map(s => { const [k, v] = s.split(":"); return [k, Number(v)]; });\nconst res = Object.fromEntries(pairs.filter(([, v]) => v >= 10));\nconsole.log(JSON.stringify(res));',
            solutionExplanation: 'Entries + filter + Object.fromEntries transforms object dictionaries concisely.'
          },
          mcqs: [
            { q: 'What bug happens if you write `const m = new Map(); m["user"] = 42; console.log(m.size);`?', opts: ['Prints 1', 'Prints `0`—brackets attach a property onto the Map wrapper rather than calling `m.set("user", 42)`!', 'Throws TypeError', 'Prints 42'], ans: 1, exp: 'Always interact with Map via `.set()`, `.get()`, `.has()`, and `.delete()`.' },
            { q: 'What does `JSON.stringify(new Map([["a", 1]]))` return directly?', opts: ['{"a":1}', '"{}" (Maps have no own enumerable JSON properties; convert via `Object.fromEntries(m)` first!)', '[["a",1]]', 'Throws'], ans: 1, exp: 'Serialize Maps cleanly using `Object.fromEntries(m)` or `[...m.entries()]`.' },
            { q: 'Why does `{ 1: "a" }["1"] === "a"` work on plain objects while `new Map([[1, "a"]]).get("1") === undefined`?', opts: ['Map bug', 'Plain objects coerce ALL non-Symbol keys into Strings (`"1"`), whereas `Map` preserves exact number `1` vs string `"1"` types!', 'Map only stores numbers', 'Objects hash faster'], ans: 1, exp: 'Map distinguishes numbers, booleans, and object keys cleanly.' },
            { q: 'Which structure lets you cache metadata against DOM nodes without causing memory leaks when DOM nodes are removed?', opts: ['Map', 'WeakMap', 'Plain object {}', 'Array'], ans: 1, exp: 'WeakMap keys are held weakly so GC reclaims removed DOM nodes automatically.' },
            { q: 'Which static method transforms `Object.entries(obj)` back into a plain `{}` object?', opts: ['Object.toObject()', 'Object.fromEntries()', 'Object.assign()', 'JSON.from()'], ans: 1, exp: 'Object.fromEntries pairs cleanly with Object.entries.' }
          ]
        },
        {
          id: 'js-recursion',
          title: 'Recursion, Call Stack Limits & Memoization',
          chapterTitle: 'Chapter 3: Arrays, Collections & OOP',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Recursive base & step', 'Maximum call stack size exceeded', 'Map memoization closure', 'Flattening nested JSON'],
          shortSummary: 'Write recursive JS tree/JSON walkers cleanly with Map memoization while guarding RangeError stack limits.',
          whyImportant: 'Browsers/Node limit JS call stack frames (~10,000)—deeply nested data or missing base cases immediately throw `RangeError`!',
          realWorldUse: 'Flattening nested comment trees, deep object diffs, and memoized DP.',
          explanation: [
            'Pass a `Map` cache (or default `memo = new Map()`) cleanly inside recursive functions to turn exponential tree overlap into linear O(n).',
            'When flattening nested arrays cleanly, remember JS also ships native `arr.flat(Infinity)`!'
          ],
          howItWorks: 'Every recursive call allocates an execution context frame on the single JS call stack until the base case returns.',
          syntax: 'function climb(n, memo = new Map()) {\n  if (n <= 1) return 1;\n  if (memo.has(n)) return memo.get(n);\n  const ans = climb(n - 1, memo) + climb(n - 2, memo);\n  memo.set(n, ans);\n  return ans;\n}',
          keyRules: ['Always verify strict convergence toward a base case.', 'Prefer `Map` for memo caches (`memo.has(n)` cleanly handles `0` return values unlike `if (memo[n])`!).', 'Convert unbounded deep linked-list walks (> 5000 steps) into iterative `while` loops.'],
          commonMistakes: ['Writing `if (memo[n]) return memo[n];` when valid DP answers can be `0` (`memo.has(n)` fixes it!).', 'Forgetting base case -> `RangeError: Maximum call stack size exceeded`.'],
          terminology: [
            { term: 'Maximum Call Stack Size Exceeded', definition: 'RangeError thrown when JS recursion exceeds engine stack capacity (~10k frames).' },
            { term: 'Safe Falsy Memo Check', definition: 'Using `memo.has(key)` instead of truthy `if (memo[key])` so `0` results stay cached.' }
          ],
          code: 'function sumNested(node) {\n  if (typeof node === "number") return node;\n  let s = 0;\n  for (const child of node) s += sumNested(child);\n  return s;\n}\nconst depthInput = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "4");\nconsole.log(sumNested([1, [2, [depthInput]], 3]));',
          expectedOutput: '10',
          lineByLine: [
            { line: 'if (typeof node === "number") return node;', explanation: 'Base case stops recursion at numeric leaves.' },
            { line: 'for (const child of node) s += sumNested(child);', explanation: 'Aggregates arbitrarily nested child arrays cleanly.' }
          ],
          exercise: {
            title: 'Memoized Tribonacci Step Counter',
            question: 'Write `trib(n, memo = new Map())` where `n===0 -> 0`, `n===1||n===2 -> 1`, else sum previous 3; compute `trib(inp)` (default `"6"` -> `"13"`).',
            requirements: ['Use recursion with Map memoization'],
            starterCode: 'function trib(n, memo = new Map()) {\n  // Base cases + memo lookup + sum(n-1, n-2, n-3)\n}\nconst n = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "6");\nconsole.log(trib(n));',
            hint: 'if (n === 0) return 0; if (n <= 2) return 1; if (memo.has(n)) return memo.get(n);',
            testCases: [
              { input: '6', expectedOutput: '13' },
              { input: '7', expectedOutput: '24' }
            ],
            solutionCode: 'function trib(n, memo = new Map()) {\n  if (n === 0) return 0;\n  if (n <= 2) return 1;\n  if (memo.has(n)) return memo.get(n);\n  const val = trib(n - 1, memo) + trib(n - 2, memo) + trib(n - 3, memo);\n  memo.set(n, val);\n  return val;\n}\nconst n = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "6");\nconsole.log(trib(n));',
            solutionExplanation: 'memo.has(n) caches 0 safely and turns exponential 3-branch recursion into O(n).'
          },
          mcqs: [
            { q: 'What exception fires when infinite recursion hits JS stack limits?', opts: ['TypeError', 'RangeError: Maximum call stack size exceeded', 'ReferenceError', 'OutOfMemory'], ans: 1, exp: 'JS throws RangeError upon stack exhaustion.' },
            { q: 'Why write `if (memo.has(k)) return memo.get(k);` instead of `if (memo[k])`?', opts: ['Shorter', 'Correctly caches valid falsy results such as `0` or `false`!', 'Faster JSON', 'Avoids recursion'], ans: 1, exp: 'Truthiness skips caching `0`, causing repeated subtree work!' },
            { q: 'Wait—does Node.js or Chrome V8 perform Tail Call Optimization in standard JS loops today?', opts: ['Yes everywhere', 'No—V8/SpiderMonkey do NOT implement Safari-only strict PTC so do not rely on unbounded tail recursion', 'Always optimized', 'Only in arrow functions'], ans: 1, exp: 'Use `while` loops for linear chains above ~5,000 depth.' },
            { q: 'Which native Array method flattens `[1, [2, [3]]]` in one call without manual recursion?', opts: ['arr.flatten()', 'arr.flat(Infinity)', 'arr.reduce()', 'arr.join()'], ans: 1, exp: 'ES2019 `.flat(depth)` handles nested arrays natively.' },
            { q: 'Which object check verifies a leaf node before descending into object child keys safely (`typeof x === "object" && x !== null`)?', opts: ['typeof x === "object"', 'typeof x === "object" && x !== null', 'x.length', 'x instanceof Map'], ans: 1, exp: 'Guarding `x !== null` avoids crashing when reading keys of null!' }
          ]
        },
        {
          id: 'js-classes-objects',
          title: 'ES6 Classes, `#private` Fields, Getters & Encapsulation',
          chapterTitle: 'Chapter 4: Object-Oriented & Modular JS',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['class syntax & constructor', 'ES2022 true #private fields', 'get / set accessors', 'static factory methods'],
          shortSummary: 'Encapsulate invariants cleanly using ES6 classes with runtime-enforced `#private` fields and getters.',
          whyImportant: 'Unlike old `_balance` naming convention, ES2022 `#balance` fields are strictly private at runtime (SyntaxError from outside)!',
          realWorldUse: 'Stateful WebSocket/API client wrappers, service classes, and Custom Elements.',
          explanation: [
            'Prefixing `#` inside a JS `class` (`#balance = 0;`) creates a true runtime private field inaccessible outside the class braces!',
            'Methods on ES6 classes live automatically on `Class.prototype` cleanly shared across all instances without duplicating functions per object.'
          ],
          howItWorks: 'Expose validated reads cleanly via `get balance() { return this.#balance; }`.',
          syntax: 'class Wallet {\n  #cents = 0;\n  deposit(c) { if (c > 0) this.#cents += c; }\n  get cents() { return this.#cents; }\n}',
          keyRules: ['Use ES2022 `#field` syntax for true private runtime encapsulation.', 'Declare every `#field` explicitly at the top of the class body before referencing `this.#field`.', 'Remember JS classes are NOT hoisted like function declarations (`new Foo()` before `class Foo` fails TDZ!).'],
          commonMistakes: ['Accessing `this.#x` inside constructor without declaring `#x;` in the class body first (SyntaxError!).', 'Calling `new MyClass()` without `new` (throws TypeError).'],
          terminology: [
            { term: 'Private Field (#name)', definition: 'ES2022 syntax enforcing hard runtime encapsulation unavailable outside the class body.' },
            { term: 'Prototype Method', definition: 'Method defined once on ClassName.prototype shared cleanly by every object instance.' }
          ],
          code: 'class Counter {\n  #count = 0;\n  constructor(init = 0) { this.#count = init; }\n  inc(by = 1) { if (by > 0) this.#count += by; }\n  get value() { return this.#count; }\n}\nconst delta = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "4");\nconst c = new Counter(10);\nc.inc(delta);\nconsole.log(c.value);',
          expectedOutput: '14',
          lineByLine: [
            { line: '#count = 0;', explanation: 'True runtime private field inaccessible outside Counter.' },
            { line: 'get value() { return this.#count; }', explanation: 'Read-only getter exposes value cleanly as `c.value`.' }
          ],
          exercise: {
            title: 'Encapsulated Bank Account (#balance)',
            question: 'Create `class Bank { #bal = 0; constructor(b){...} withdraw(a){...} get balance(){...} }` rejecting negative/overdraw withdrawals; start with 100, withdraw `inp` (default `"40"`), print balance.',
            requirements: ['Use #bal true private field and getter balance'],
            starterCode: 'class Bank {\n  // #bal private field, constructor, boolean withdraw(amt), get balance()\n}\nconst amt = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "40");\nconst b = new Bank(100);\nconst ok = b.withdraw(amt);\nconsole.log(ok + ":" + b.balance);',
            hint: 'if (amt <= 0 || amt > this.#bal) return false; this.#bal -= amt; return true;',
            testCases: [
              { input: '40', expectedOutput: 'true:60' },
              { input: '150', expectedOutput: 'false:100' }
            ],
            solutionCode: 'class Bank {\n  #bal = 0;\n  constructor(init = 0) { this.#bal = Math.max(0, init); }\n  withdraw(amt) {\n    if (amt <= 0 || amt > this.#bal) return false;\n    this.#bal -= amt;\n    return true;\n  }\n  get balance() { return this.#bal; }\n}\nconst amt = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "40");\nconst b = new Bank(100);\nconst ok = b.withdraw(amt);\nconsole.log(ok + ":" + b.balance);',
            solutionExplanation: '#bal guarantees external code cannot bypass withdraw() checks.'
          },
          mcqs: [
            { q: 'What separates `#secret` fields from `_secret` fields in JavaScript classes?', opts: ['Identical', '`#secret` is hard-enforced private at runtime (SyntaxError from outside), while `_secret` is only a naming convention', '`#secret` is static', '`_secret` is faster'], ans: 1, exp: 'ES2022 private fields throw SyntaxError on external access.' },
            { q: 'Must `#count;` be declared inside the class body BEFORE `this.#count = 0;` runs in `constructor()`?', opts: ['No, dynamic', 'Yes—unlike normal properties, `#private` fields MUST be declared at class level first!', 'Only in TS', 'Only static'], ans: 1, exp: 'Private slots cannot be attached dynamically at runtime.' },
            { q: 'Are JavaScript ES6 `class` bodies automatically in Strict Mode?', opts: ['No', 'Yes—every class body and method always runs in strict mode', 'Only with constructor', 'Only ESM'], ans: 1, exp: 'Classes enforce strict semantics automatically.' },
            { q: 'What happens if you call `const c = Counter(5);` forgetting the `new` keyword on an ES6 class?', opts: ['Works silently', 'Throws TypeError: Class constructor Counter cannot be invoked without new', 'Returns undefined', 'Calls static'], ans: 1, exp: 'ES6 classes enforce `new` safely.' },
            { q: 'Where do instance methods declared on an ES6 class live in memory?', opts: ['Duplicated inside every object', 'Shared once on `ClassName.prototype`', 'Global window', 'Inside constructor'], ans: 1, exp: 'Prototype sharing keeps instance memory lean.' }
          ]
        },
        {
          id: 'js-inheritance-composition',
          title: 'Inheritance (`extends`, `super()`), Prototypes & Composition',
          chapterTitle: 'Chapter 4: Object-Oriented & Modular JS',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['extends & super() mandatory first', 'Prototype chain [[Prototype]]', 'Polymorphism & duck typing', 'Favoring composition'],
          shortSummary: 'Extend classes with `extends`/`super()`, understand the prototype chain under ES6 syntax, and compose small behaviors cleanly.',
          whyImportant: 'Accessing `this` inside a subclass constructor BEFORE calling `super()` throws ReferenceError—and modern JS/React favors composition over deep inheritance!',
          realWorldUse: 'Subclassing built-in `Error` cleanly, plugin interfaces, and composable utilities.',
          explanation: [
            'Every JS class compiles cleanly onto prototype chains (`Object.getPrototypeOf(obj)`). When subclassing (`class Dog extends Animal`), you MUST call `super(...)` before touching `this` in `constructor()`!',
            'JavaScript embraces duck-typed polymorphism cleanly: any object exposing `.send(msg)` works without formal `implements` boilerplate—prefer composing small functions/objects over 4-level class trees.'
          ],
          howItWorks: 'Method lookup walks `instance -> Sub.prototype -> Base.prototype -> Object.prototype -> null`.',
          syntax: 'class HttpError extends Error {\n  constructor(status, msg) { super(msg); this.status = status; }\n}',
          keyRules: ['Always call `super(...)` BEFORE accessing `this` inside derived constructors.', 'Use `extends Error` cleanly for custom typed domain errors.', 'Prefer small composable functions and object mixins over deep inheritance chains.'],
          commonMistakes: ['Writing `this.id = 1; super(name);` (throws ReferenceError!).', 'Forgetting ES6 class inheritance is single-parent (`class C extends A, B` is invalid—use composition!).'],
          terminology: [
            { term: 'Prototype Chain', definition: 'Linked chain of `[[Prototype]]` objects searched automatically for property/method resolution.' },
            { term: 'super() Call', definition: 'Mandatory parent constructor invocation initializing `this` in derived ES6 classes.' }
          ],
          code: 'class Vehicle {\n  constructor(name) { this.name = name; }\n  describe() { return this.name; }\n}\nclass EV extends Vehicle {\n  constructor(name, kwh) { super(name); this.kwh = kwh; }\n  describe() { return super.describe() + "(" + this.kwh + "kWh)"; }\n}\nconst cap = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "75";\nconsole.log(new EV("Model", cap).describe());',
          expectedOutput: 'Model(75kWh)',
          lineByLine: [
            { line: 'super(name); this.kwh = kwh;', explanation: 'Initializes parent fields via super() before setting `this.kwh`.' },
            { line: 'super.describe()', explanation: 'Reuses base describe() output polymorphically.' }
          ],
          exercise: {
            title: 'Polymorphic Shape Area',
            question: 'Write `Shape` and subclass `Rect extends Shape` overriding `area()`; read `w,h` from stdin (default `"6,4"`) and print `new Rect(w, h).area()`.',
            requirements: ['Use extends and super() cleanly'],
            starterCode: 'class Shape { area() { return 0; } }\n// Subclass Rect extends Shape\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "6,4";\nconst [w, h] = raw.split(",").map(Number);\nconsole.log(new Rect(w, h).area());',
            hint: 'class Rect extends Shape { constructor(w, h) { super(); this.w = w; this.h = h; } area() { return this.w * this.h; } }',
            testCases: [
              { input: '6,4', expectedOutput: '24' },
              { input: '5,9', expectedOutput: '45' }
            ],
            solutionCode: 'class Shape { area() { return 0; } }\nclass Rect extends Shape {\n  constructor(w, h) { super(); this.w = w; this.h = h; }\n  area() { return this.w * this.h; }\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "6,4";\nconst [w, h] = raw.split(",").map(Number);\nconsole.log(new Rect(w, h).area());',
            solutionExplanation: 'Derived constructor calls super() first and overrides area() cleanly.'
          },
          mcqs: [
            { q: 'What happens if a subclass constructor reads/writes `this.x = 1;` BEFORE calling `super()`?', opts: ['Works silently', 'Throws ReferenceError: Must call super constructor in derived class before accessing `this`', 'Overwrites parent', 'SyntaxError only'], ans: 1, exp: 'Derived class constructors rely on `super()` to create/initialize `this`.' },
            { q: 'What sits at the very end of almost every JavaScript object’s prototype chain?', opts: ['Object.prototype -> null', 'window', 'Function', 'undefined'], ans: 0, exp: 'Prototype lookup terminates cleanly at `null` after `Object.prototype`.' },
            { q: 'Why do React & modern JS engineers favor composition (`withLogging(fn)` / props) over deep `class A extends B extends C` hierarchies?', opts: ['Classes are slower', 'Composition stays flexible and avoids fragile base-class coupling', 'Prototypes fail in browsers', 'SyntaxError above 2 levels'], ans: 1, exp: 'Composition decouples reusable behaviors cleanly.' },
            { q: 'How can `class MySub` check whether `obj` is an instance of `Shape` or any subclass of `Shape`?', opts: ['typeof obj === "Shape"', 'obj instanceof Shape', 'obj.is(Shape)', 'Shape.owns(obj)'], ans: 1, exp: 'instanceof walks the prototype chain cleanly.' },
            { q: 'What happens if you omit `constructor()` inside `class Dog extends Animal {}`?', opts: ['SyntaxError', 'JS automatically supplies `constructor(...args) { super(...args); }` forwarding all arguments!', 'Parent constructor skipped', 'Throws ReferenceError'], ans: 1, exp: 'Implicit default derived constructor forwards args seamlessly.' }
          ]
        },
        {
          id: 'js-prototypes-deep',
          title: 'Prototypes, `Object.create`, Explicit `this` (`bind`/`call`) & Descriptors',
          chapterTitle: 'Chapter 4: Object-Oriented & Modular JS',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Object.create(proto)', 'Explicit .call(), .apply(), .bind()', 'Method detachment loss of `this`', 'Object.freeze & shallow guards'],
          shortSummary: 'Control `this` dynamically with `.bind()`/`.call()`/`.apply()`, inspect prototype links via `Object.getPrototypeOf`, and freeze objects safely.',
          whyImportant: 'Passing `setTimeout(user.greet, 100)` detaches `.greet` from `user`, making `this` become `undefined` inside strict mode unless bound!',
          realWorldUse: 'Class event callbacks, plugin mixins, polyfills, and freezing shared constant config trees.',
          explanation: [
            '`fn.call(ctx, a, b)` and `fn.apply(ctx, [a, b])` invoke `fn` immediately with explicit `this = ctx`; **`fn.bind(ctx)`** returns a NEW permanently bound function ideal for callbacks/listeners.',
            'Remember `Object.freeze(obj)` freezes only TOP-LEVEL properties shallowly—nested objects inside `obj.nested.x` remain mutable unless deeply frozen!'
          ],
          howItWorks: 'Regular functions resolve `this` dynamically from the call-site receiver (`obj.fn()`); detached calls (`const f = obj.fn; f()`) lose `this` (`undefined` in strict mode).',
          syntax: 'const bound = user.greet.bind(user);\nconst derived = Object.create(baseProto);',
          keyRules: ['Bind detached instance methods (`btn.onclick = handler.run.bind(handler)`) or wrap inside an arrow function.', 'Remember `Object.freeze()` is shallow—deep-freeze nested config trees if needed.', 'Prefer `Object.getPrototypeOf(x)` over deprecated `__proto__` mutation (which wrecks V8 hidden-class inline caches!).'],
          commonMistakes: ['Passing `const fn = svc.run; fn()` losing `this` (`TypeError: Cannot read properties of undefined`).', 'Mutating `obj.__proto__` at runtime (severely deoptimizes V8 JIT).'],
          terminology: [
            { term: 'Function.prototype.bind', definition: 'Creates a permanently bound copy of a function locking its `this` context (and optional leading args).' },
            { term: 'Method Detachment', definition: 'Extracting `const f = obj.method` away from `obj`, stripping its implicit `this` receiver on invocation.' }
          ],
          code: 'const tag = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "Core";\nconst svc = { name: tag, show(prefix) { return prefix + ":" + this.name; } };\nconst boundShow = svc.show.bind(svc, "SVC");\nconsole.log(boundShow());',
          expectedOutput: 'SVC:Core',
          lineByLine: [
            { line: 'svc.show.bind(svc, "SVC")', explanation: 'Binds both `this = svc` and partial first argument `"SVC"` cleanly.' }
          ],
          exercise: {
            title: 'Fix Detached Method Callback with bind()',
            question: 'Given `const greeter = { prefix: "Hi", say(name) { return this.prefix + " " + name; } }`, create bound `fn = greeter.say.bind(greeter)`, call `fn(nameFromStdin)` (default `"Ada"`), and log output.',
            requirements: ['Invoke detached method cleanly with .bind(greeter)'],
            starterCode: 'const name = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "Ada";\nconst greeter = { prefix: "Hi", say(who) { return this.prefix + " " + who; } };\n// Bind greeter.say safely and log result(name)\n',
            hint: 'const fn = greeter.say.bind(greeter); console.log(fn(name));',
            testCases: [
              { input: 'Ada', expectedOutput: 'Hi Ada' },
              { input: 'Kai', expectedOutput: 'Hi Kai' }
            ],
            solutionCode: 'const name = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "Ada";\nconst greeter = { prefix: "Hi", say(who) { return this.prefix + " " + who; } };\nconst fn = greeter.say.bind(greeter);\nconsole.log(fn(name));',
            solutionExplanation: '.bind(greeter) preserves `this === greeter` even when called standalone as `fn(name)`.'
          },
          mcqs: [
            { q: 'What happens in ES module strict mode if you run `const f = obj.getName; f();` where `getName` returns `this.name`?', opts: ['Returns obj.name', 'Throws `TypeError: Cannot read properties of undefined (reading \'name\')` because detached `this` is `undefined`!', 'Returns window', 'Logs null'], ans: 1, exp: 'Use `obj.getName.bind(obj)` or wrap `() => obj.getName()`.' },
            { q: 'How does `.bind(ctx)` differ from `.call(ctx)`?', opts: ['call returns bound function; bind executes immediately', 'call invokes immediately; bind returns a NEW function bound to `ctx` without invoking yet', 'apply takes arrays only', 'bind mutates prototype'], ans: 1, exp: 'bind defers execution for event listeners/callbacks.' },
            { q: 'What does `Object.freeze({ nested: { a: 1 } })` still allow?', opts: ['Adding top-level keys', 'Mutating `obj.nested.a = 99` because `Object.freeze` only freezes top-level properties shallowly!', 'Deleting top keys', 'Rebinding const'], ans: 1, exp: 'Freeze freezes direct own properties only.' },
            { q: 'Why avoid changing `obj.__proto__ = ...` / `Object.setPrototypeOf` in hot loops?', opts: ['SyntaxError', 'Breaks V8 hidden-class/shape inline-cache optimizations severely', 'Node forbids it', 'Throws TypeError'], ans: 1, exp: 'Prefer `Object.create(proto)` upfront when assigning custom prototypes.' },
            { q: 'What does `Object.create(null)` produce?', opts: ['null', 'A clean dictionary object with NO inherited `Object.prototype` keys (`toString`, `constructor`, etc.)', 'Empty array', 'Frozen proxy'], ans: 1, exp: 'Null-prototype objects eliminate accidental prototype key clashes.' }
          ]
        },
        {
          id: 'js-errors-modules',
          title: 'Error Handling, Custom Errors & ES Modules (`import`/`export`)',
          chapterTitle: 'Chapter 4: Object-Oriented & Modular JS',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['try / catch / finally', 'Custom Error + cause (ES2022)', 'ESM named vs default exports', 'Defensive throw Error'],
          shortSummary: 'Catch and rethrow typed Error objects preserving `cause`, and organize apps cleanly with ES Modules.',
          whyImportant: 'Throwing raw strings (`throw "bad"`) loses stack traces (`err.stack`) completely—always throw `new Error(...)` subclasses!',
          realWorldUse: 'API error boundaries, Vite/ESM tree-shaking, and traceable microservice errors.',
          explanation: [
            'Always throw genuine `Error` instances (`throw new ValidationError("Bad id", { cause: origErr })`)—in `catch (err)`, guard `err instanceof Error` before reading `err.message`.',
            'Prefer **named ES exports** (`export function parseId() {}`) over anonymous default exports so Vite/Rollup tree-shake dead code and IDEs keep consistent symbol names!'
          ],
          howItWorks: 'Named ESM exports stay statically analyzable at bundle time.',
          syntax: 'class AppError extends Error {\n  constructor(msg, opts) { super(msg, opts); this.name = "AppError"; }\n}',
          keyRules: ['ALWAYS throw `new Error(...)` or a subclass (never strings or numbers).', 'Preserve causal chains with ES2022 `{ cause: err }`.', 'Prefer named ESM exports (`export function ...`) for reliable tree-shaking & refactoring.'],
          commonMistakes: ['Writing `throw "Failed"` losing all stack frames and line numbers.', 'Leaving empty `catch (e) {}` swallowing real failures silently.'],
          terminology: [
            { term: 'Tree-Shaking', definition: 'Bundler dead-code elimination removing unused named ESM exports cleanly.' },
            { term: 'Error Cause (ES2022)', definition: 'Standard `{ cause }` second parameter linking original caught errors.' }
          ],
          code: 'class AppError extends Error {\n  constructor(msg, code) { super(msg); this.name = "AppError"; this.code = code; }\n}\nfunction checkAge(n) {\n  if (n < 0) throw new AppError("Negative", 400);\n  return n;\n}\nconst val = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "-1");\ntry {\n  console.log("OK:" + checkAge(val));\n} catch (e) {\n  console.log(e instanceof AppError ? e.name + ":" + e.code : "Err");\n}',
          expectedOutput: 'AppError:400',
          lineByLine: [
            { line: 'class AppError extends Error', explanation: 'Preserves full V8 stack trace while adding HTTP status code.' },
            { line: 'e instanceof AppError', explanation: 'Safely inspects caught error subclass.' }
          ],
          exercise: {
            title: 'JSON Safe Parser with Error Boundary',
            question: 'Write `safeParse(str)` trying `JSON.parse(str)` and throwing `new Error("BadJSON", { cause: err })` cleanly on syntax error; test stdin (default `"{bad"`) and print `"BadJSON"`.',
            requirements: ['Use try/catch wrapping JSON.parse', 'Catch error and log message'],
            starterCode: 'function safeParse(str) {\n  try {\n    return JSON.parse(str);\n  } catch (err) {\n    throw new Error("BadJSON", { cause: err });\n  }\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "{bad";\ntry {\n  const obj = safeParse(raw);\n  console.log("OK:" + obj.a);\n} catch (e) {\n  console.log(e.message);\n}',
            hint: 'Notice how safeParse handles both valid `{"a":1}` -> "OK:1" and `{bad` -> "BadJSON".',
            testCases: [
              { input: '{bad', expectedOutput: 'BadJSON' },
              { input: '{"a":5}', expectedOutput: 'OK:5' }
            ],
            solutionCode: 'function safeParse(str) {\n  try {\n    return JSON.parse(str);\n  } catch (err) {\n    throw new Error("BadJSON", { cause: err });\n  }\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "{bad";\ntry {\n  const obj = safeParse(raw);\n  console.log("OK:" + obj.a);\n} catch (e) {\n  console.log(e.message);\n}',
            solutionExplanation: 'Preserves root JSON SyntaxError inside `e.cause` while surfacing clean domain error message.'
          },
          mcqs: [
            { q: 'Why must you write `throw new Error("Bad port")` instead of `throw "Bad port"`?', opts: ['Strings fail syntax', 'String throws have NO `.stack` trace or `.message` properties!', 'Numbers only', 'Slower'], ans: 1, exp: 'Error instances capture full call stack frames automatically.' },
            { q: 'How do named exports (`export function sum() {}`) beat `export default () => {}` for Vite/Webpack bundles?', opts: ['Enables accurate tree-shaking + consistent auto-import names', 'Skips strict mode', 'Runs async', 'Works in CommonJS only'], ans: 0, exp: 'Named exports simplify refactoring and dead-code pruning.' },
            { q: 'What ES2022 Error feature links wrapped errors cleanly (`new ServiceErr("failed", { cause: dbErr })`)?', opts: ['err.prev', 'err.cause', 'err.inner', 'err.origin'], ans: 1, exp: '`{ cause }` is printed automatically in Node.js and browser dev consoles.' },
            { q: 'Which file extension explicitly tells Node.js to parse a file as an ES Module regardless of package.json?', opts: ['.cjs', '.mjs', '.jsx', '.esm'], ans: 1, exp: '.mjs = ES Module; .cjs = CommonJS.' },
            { q: 'If `try` hits `return 1` and `finally` runs `return 2`, what returns?', opts: ['1', '2 (avoid putting `return` inside `finally`!)', 'Throws error', 'undefined'], ans: 1, exp: 'Never return inside finally because it overrides both normal returns and thrown errors.' }
          ]
        },
        {
          id: 'js-dom-events',
          title: 'DOM Manipulation, XSS Safety (`textContent`) & Event Delegation',
          chapterTitle: 'Chapter 4: Object-Oriented & Modular JS',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['querySelector / createElement', 'textContent vs innerHTML XSS!', 'Event bubbling & stopPropagation', 'Event delegation on parent'],
          shortSummary: 'Build fast, XSS-safe browser UIs using `textContent`, `classList`, and O(1)-listener parent event delegation.',
          whyImportant: 'Assigning untrusted user input to `innerHTML` immediately opens Stored/Reflected XSS vulnerabilities—ALWAYS use `textContent`!',
          realWorldUse: 'Dynamic web tables, interactive UI lists, modals, and zero-framework DOM apps.',
          explanation: [
            'Never set `el.innerHTML = userText` (executes injected `<img onerror=alert(1)>` XSS!). Always write **`el.textContent = userText`** (escapes HTML entities automatically!).',
            'Instead of attaching 1,000 `click` listeners onto 1,000 `<li>` rows, attach ONE listener to the parent `<ul>` using **Event Delegation** (`e.target.closest("button[data-id]")`)!'
          ],
          howItWorks: 'DOM events bubble up from the clicked target through ancestors unless `.stopPropagation()` halts them.',
          syntax: 'listEl.addEventListener("click", (e) => {\n  const btn = e.target.closest("[data-id]");\n  if (btn) handleRow(btn.dataset.id);\n});',
          keyRules: ['Use `textContent` (NEVER `innerHTML`) for user-supplied text to eliminate XSS.', 'Use Event Delegation (`parent.addEventListener` + `e.target.closest()`) for dynamic lists.', 'Call `e.preventDefault()` on `<form>` submit handlers before JS validation.'],
          commonMistakes: ['Inserting raw user comments via `innerHTML` -> XSS exploit!', 'Checking `e.target.tagName === "BUTTON"` directly without `.closest("button")` (fails when user clicks an `<span>` icon inside the button!).'],
          terminology: [
            { term: 'Event Delegation', definition: 'Attaching a single listener on a parent container handling clicks bubbled from dynamic children via `closest()`.' },
            { term: 'XSS (Cross-Site Scripting)', definition: 'Security vulnerability triggered by injecting unsanitized HTML/JS via `innerHTML`.' }
          ],
          code: '// Simulating XSS-safe text escaping & delegation logic in pure JS\nfunction escapeHtml(s) {\n  return s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "<script>";\nconsole.log(escapeHtml(inp));',
          expectedOutput: '&lt;script&gt;',
          lineByLine: [
            { line: 's.replaceAll("<", "&lt;")', explanation: 'Models how `el.textContent = s` neutralizes HTML script tags cleanly!' }
          ],
          exercise: {
            title: 'Delegated Route Attribute Matcher',
            question: 'Simulate event delegation on mock nodes array `[{ tag: "SPAN", id: null }, { tag: "BUTTON", id: "save" }]` walking upward until `node.id` exists; print matched ID (with stdin overriding button ID if given).',
            requirements: ['Walk parent chain cleanly matching nearest non-null id'],
            starterCode: 'const btnId = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "save";\nconst path = [{ tag: "SPAN", id: null }, { tag: "BUTTON", id: btnId }, { tag: "DIV", id: "root" }];\n// Walk path simulating e.target.closest("[data-id]") stopping at first id\n',
            hint: 'const hit = path.find(n => n.id !== null); console.log(hit ? hit.id : "none");',
            testCases: [
              { input: 'save', expectedOutput: 'save' },
              { input: 'delete-4', expectedOutput: 'delete-4' }
            ],
            solutionCode: 'const btnId = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "save";\nconst path = [{ tag: "SPAN", id: null }, { tag: "BUTTON", id: btnId }, { tag: "DIV", id: "root" }];\nconst hit = path.find(n => n.id !== null);\nconsole.log(hit ? hit.id : "none");',
            solutionExplanation: 'Models bubbling lookup stopping cleanly at the nearest matching action element.'
          },
          mcqs: [
            { q: 'Why MUST untrusted user names/comments be rendered with `el.textContent` rather than `el.innerHTML`?', opts: ['Faster CSS', '`innerHTML` parses and executes injected HTML/JS payloads (XSS vulnerability!)', 'textContent wraps text', 'innerHTML fails numbers'], ans: 1, exp: 'textContent inserts literal text characters cleanly without HTML parsing.' },
            { q: 'Why use `e.target.closest("button")` instead of `e.target.tagName === "BUTTON"` in delegated click handlers?', opts: ['Shorter', 'If user clicks an `<svg>` or `<span>` inside the button, `e.target` is that inner child, NOT the button!', 'Prevents bubbling', 'IE11 support'], ans: 1, exp: 'closest() walks ancestors smoothly to match the enclosing button.' },
            { q: 'What problem does Event Delegation solve on a 500-row dynamic table?', opts: ['Saves 499 listener allocations AND automatically handles newly added rows without rebinding!', 'Disables clicks', 'Makes table async', 'Fixes CSS'], ans: 0, exp: 'One parent listener handles all current and future rows.' },
            { q: 'What does `e.preventDefault()` stop inside a `<form>` `submit` listener?', opts: ['Stops JS from running', 'Prevents the browser’s default full-page reload / HTTP form navigation', 'Stops bubbling', 'Clears inputs'], ans: 1, exp: 'Required in SPA forms before handling state in JS.' },
            { q: 'What separates `e.target` from `e.currentTarget` during bubbling?', opts: ['Identical', '`target` is the exact innermost clicked element; `currentTarget` is the element holding `addEventListener`', 'target is parent', 'currentTarget is window'], ans: 1, exp: 'currentTarget always references the element the listener was attached to.' }
          ]
        },
        {
          id: 'js-forms-storage',
          title: 'Browser APIs, Form Validation & Safe Storage Patterns',
          chapterTitle: 'Chapter 4: Object-Oriented & Modular JS',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['FormData & Constraint Validation', 'localStorage JSON serialization', 'Corrupted storage try/catch', 'XSS token storage caution'],
          shortSummary: 'Extract form data cleanly with `FormData`, guard `localStorage` JSON parsing against quota/corruption, and follow security rules.',
          whyImportant: '`localStorage` stores ONLY strings, throws QuotaExceededError if full or in private mode, and must NEVER store raw sensitive secrets.',
          realWorldUse: 'Theme persistence, draft auto-save, multi-field forms, and URLSearchParams state sync.',
          explanation: [
            'Read HTML forms concisely using `Object.fromEntries(new FormData(form))` rather than querying 10 separate DOM inputs manually.',
            'Wrap `localStorage.getItem` + `JSON.parse` in `try/catch` so corrupt JSON never breaks app boot, and use `URLSearchParams` to read/build query strings safely without manual `&` concatenation.'
          ],
          howItWorks: '`URLSearchParams` automatically URL-encodes special characters like spaces, `&`, and `=` safely.',
          syntax: 'const qs = new URLSearchParams({ q: "c++ & js", page: "2" }).toString();',
          keyRules: ['Wrap `localStorage` reads/writes in `try/catch` (handles corrupt JSON and storage quota).', 'NEVER store raw passwords or high-privilege secrets in `localStorage` (accessible to any script!).', 'Use `URLSearchParams` rather than concatenating URL query parameters by hand.'],
          commonMistakes: ['Saving objects straight to `localStorage.setItem("k", obj)` without `JSON.stringify` (stores `"[object Object]"`!).', 'Concatenating `"q=" + userInput` without `encodeURIComponent` / `URLSearchParams`.'],
          terminology: [
            { term: 'URLSearchParams', definition: 'Built-in API safely encoding, decoding, and reading URL query strings.' },
            { term: 'FormData', definition: 'Web API collecting named form input fields into key-value pairs cleanly.' }
          ],
          code: 'const q = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "c++ & sql";\nconst params = new URLSearchParams({ q, sort: "popular" });\nconsole.log(params.toString());',
          expectedOutput: 'q=c%2B%2B+%26+sql&sort=popular',
          lineByLine: [
            { line: 'new URLSearchParams({ q, sort: "popular" })', explanation: 'Automatically percent-encodes +, &, and spaces cleanly.' }
          ],
          exercise: {
            title: 'Safe JSON State Loader Fallback',
            question: 'Write `loadTheme(raw)` parsing JSON safely inside try/catch, returning `obj.theme` if valid else `"light"`. Test stdin (default `"{bad"`) and `{"theme":"dark"}`.',
            requirements: ['Wrap JSON.parse in try/catch cleanly', 'Guard null / missing property'],
            starterCode: 'function loadTheme(raw) {\n  // Safe JSON parse returning theme or "light"\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "{bad";\nconsole.log(loadTheme(inp));',
            hint: 'try { const v = JSON.parse(raw); return v?.theme ?? "light"; } catch { return "light"; }',
            testCases: [
              { input: '{bad', expectedOutput: 'light' },
              { input: '{"theme":"dark"}', expectedOutput: 'dark' }
            ],
            solutionCode: 'function loadTheme(raw) {\n  try {\n    const data = JSON.parse(raw);\n    return data?.theme ?? "light";\n  } catch {\n    return "light";\n  }\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "{bad";\nconsole.log(loadTheme(inp));',
            solutionExplanation: 'Protects startup UI cleanly against corrupted browser localStorage entries.'
          },
          mcqs: [
            { q: 'What happens if you run `localStorage.setItem("user", { id: 1 });` without `JSON.stringify()`?', opts: ['Stores JSON automatically', 'Coerces object via `.toString()`, storing literal `"[object Object]"` which fails `JSON.parse`!', 'Throws TypeError', 'Stores undefined'], ans: 1, exp: 'Web Storage stores only plain strings.' },
            { q: 'Why wrap `localStorage.setItem` inside `try/catch`?', opts: ['Syntax rule', 'Private/incognito quotas or full 5MB disk throw QuotaExceededError', 'Async only', 'Slows writes'], ans: 1, exp: 'Uncaught storage quota errors can crash UI interactions.' },
            { q: 'How does `URLSearchParams` protect URLs when query values contain `&` or `?`?', opts: ['Deletes them', 'Automatically percent-encodes special characters safely', 'Hashes them', 'Converts uppercase'], ans: 1, exp: 'Never concatenate raw `?a=` strings with unescaped user text.' },
            { q: 'Why should sensitive auth tokens prefer HttpOnly cookies over `localStorage`?', opts: ['Cookies are bigger', 'Any third-party JS script or XSS payload can read `localStorage`, whereas `HttpOnly` cookies cannot be read via `document.cookie`!', 'localStorage clears on refresh', 'Cookies bypass CORS'], ans: 1, exp: 'HttpOnly mitigates XSS session-theft risks.' },
            { q: 'Which browser event fires in OTHER open tabs of the same origin when `localStorage` updates?', opts: ['change', 'storage (`window.addEventListener("storage", ...)`)', 'sync', 'message'], ans: 1, exp: 'The `storage` event enables instant cross-tab logout or dark-mode sync.' }
          ]
        }
      ]
    },
    {
      id: 'js-m4-advanced',
      title: 'Module 4: Async/Event Loop, Fetch, Dates, Regex & Node/Testing',
      description: 'Dates & Intl, RegExp, Event Loop/Promises/Async, Fetch API/AbortController, Memory/Workers, Node/DB, and Vitest/Best Practices.',
      topics: [
        {
          id: 'js-dates-intl',
          title: 'Dates (`Date`), ISO-8601 & Intl Formatting',
          chapterTitle: 'Chapter 5: Async, Web & Platform APIs',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['0-indexed Date months trap!', 'UTC ISO strings (.toISOString)', 'Intl.DateTimeFormat & Intl.NumberFormat', 'performance.now() timers'],
          shortSummary: 'Format locale currencies and dates cleanly without dependencies via `Intl`, avoiding JS `Date` 0-indexed month traps.',
          whyImportant: '`new Date(2026, 12, 11)` silently overflows into **January 2027** because JS Date months start at `0` (0 = Jan, 11 = Dec)!',
          realWorldUse: 'Localized prices (`$1,250.00`), dashboard timestamps, and high-resolution benchmarks.',
          explanation: [
            'Built-in `Date` carries historic C-derived quirks: `.getMonth()` is **0-indexed (`0..11`)** while `.getDate()` is 1-indexed! Prefer ISO-8601 strings (`"2026-12-11T10:00:00Z"`) or UTC getters.',
            'Built-in `Intl.NumberFormat` and `Intl.DateTimeFormat` format currencies and readable dates locally with zero external libraries!'
          ],
          howItWorks: 'Always store/transmit server dates as ISO UTC (`toISOString()`) or epoch ms (`Date.now()`).',
          syntax: 'const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(1250);\nconst d = new Date("2026-12-11T00:00:00Z");',
          keyRules: ['Remember `Date` numeric constructor months are `0..11` (January=0, December=11)!', 'Use `Intl.NumberFormat` / `Intl.DateTimeFormat` rather than rolling manual formatting code.', 'Use `performance.now()` (monotonic) for elapsed benchmarks, not `Date.now()`.'],
          commonMistakes: ['Passing `new Date(2026, 12, 1)` expecting Dec 1 (actually creates Jan 1, 2027!).', 'Passing `"2026-12-11"` vs `"2026-12-11T00:00:00"` (date-only ISO parses as UTC while date+time without Z parses as local!).'],
          terminology: [
            { term: 'Intl API', definition: 'Built-in ECMAScript Internationalization namespace for locale-aware numbers, currencies, dates, and plural rules.' },
            { term: 'Monotonic Timer', definition: 'performance.now() sub-millisecond elapsed clock unaffected by system clock shifts.' }
          ],
          code: 'const amt = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "1250.5");\nconst formatted = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amt);\nconst decMonthZeroBased = new Date(Date.UTC(2026, 11, 11)).toISOString().slice(0, 10);\nconsole.log(formatted + " " + decMonthZeroBased);',
          expectedOutput: '$1,250.50 2026-12-11',
          lineByLine: [
            { line: 'Date.UTC(2026, 11, 11)', explanation: 'Month index 11 represents December cleanly in UTC.' },
            { line: 'Intl.NumberFormat(...).format(amt)', explanation: 'Formats localized USD currency natively with zero npm packages.' }
          ],
          exercise: {
            title: 'Zero-Based Month ISO Builder',
            question: 'Given month 1..12 from stdin (default `"3"` for March), construct `new Date(Date.UTC(2026, m - 1, 15))` and print `.toISOString().slice(0, 10)`.',
            requirements: ['Subtract 1 for 0-based JS Date month'],
            starterCode: 'const m = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "3");\n// Construct UTC date on 15th and print YYYY-MM-DD\n',
            hint: 'console.log(new Date(Date.UTC(2026, m - 1, 15)).toISOString().slice(0, 10));',
            testCases: [
              { input: '3', expectedOutput: '2026-03-15' },
              { input: '12', expectedOutput: '2026-12-15' }
            ],
            solutionCode: 'const m = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "3");\nconsole.log(new Date(Date.UTC(2026, m - 1, 15)).toISOString().slice(0, 10));',
            solutionExplanation: 'Subtracting 1 converts human 1..12 month cleanly into JS 0..11 month index.'
          },
          mcqs: [
            { q: 'What month does `new Date(2026, 1, 10)` create in JavaScript?', opts: ['January 10', 'February 10 (because months are 0-indexed: 0=Jan, 1=Feb!)', 'November 10', 'Throws RangeError'], ans: 1, exp: 'Days are 1-indexed while months are 0-indexed in legacy Date.' },
            { q: 'Which built-in API formats `$1,299.50` or localized dates without Moment.js or extra bundles?', opts: ['String.format', 'Intl.NumberFormat / Intl.DateTimeFormat', 'Date.currency()', 'Math.locale'], ans: 1, exp: 'Intl ships natively across all browsers and Node.js.' },
            { q: 'Which timer should measure animation/execution latency reliably?', opts: ['Date.now()', 'performance.now()', 'new Date().getMilliseconds()', 'Math.random()'], ans: 1, exp: 'performance.now() is high-resolution and monotonic.' },
            { q: 'Notice `d.getDay()` vs `d.getDate()` on a Date object: which returns day of the WEEK (`0=Sunday..6=Saturday`)?', opts: ['getDate()', 'getDay()', 'getWeekday()', 'getMonth()'], ans: 1, exp: 'getDate() = day of month (1..31); getDay() = day of week (0..6).' },
            { q: 'What does `date.toISOString()` ALWAYS output regardless of user browser timezone?', opts: ['Local timezone string', 'UTC timestamp ending in `Z` (`YYYY-MM-DDTHH:mm:ss.sssZ`)', 'Unix seconds', 'MM/DD/YYYY'], ans: 1, exp: 'ISO UTC strings stay unambiguous across server and client timezones.' }
          ]
        },
        {
          id: 'js-regex',
          title: 'RegExp, Named Captures & Stateful `/g` `lastIndex` Trap',
          chapterTitle: 'Chapter 5: Async, Web & Platform APIs',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['/pattern/ flags', 'Stateful /g .test() trap!', 'Named captures (?<name>...)', 'matchAll() safe iteration'],
          shortSummary: 'Match and extract patterns cleanly with JS RegExp while avoiding the stateful `/g` `.test()` bug.',
          whyImportant: 'Calling `/\\d+/g.test("1")` TWICE alternates `true, false, true, false` because `/g` mutates `regex.lastIndex`!',
          realWorldUse: 'Validating emails/passwords cleanly, parsing tokens via `.matchAll()`, and avoiding silent alternating match bugs.',
          explanation: [
            'Critical JavaScript RegExp gotcha: NEVER add `/g` to a validation regex passed to `.test()`! Because `/g` advances `regex.lastIndex` on every call, running `re.test("123")` twice returns `true` then `false`!',
            'Use `.matchAll(/.../g)` (ES2020) when extracting all matches cleanly, and `(?<name>...)` for readable `m.groups.name` access.'
          ],
          howItWorks: 'Anchors `^` and `$` ensure the full string matches rather than only a substring.',
          syntax: 'const VALID = /^v(?<maj>\\d+)\\.(?<min>\\d+)$/; // NO /g flag on .test()!\nconst m = "v2.4".match(VALID);',
          keyRules: ['NEVER put `/g` flag on `.test()` validation patterns!', 'Use `^` and `$` anchors when validating full strings.', 'Use `str.matchAll(globalRegex)` cleanly to extract multiple capture groups.'],
          commonMistakes: ['Putting `/g` on `const RE = /^[a-z]+$/g;` and watching `RE.test("abc")` randomly fail every second call!', 'Forgetting `if (m)` check before reading `m.groups`.'],
          terminology: [
            { term: 'Stateful lastIndex', definition: 'Cursor position maintained on `/g` or `/y` RegExp objects mutated after every `.test()` or `.exec()`.' },
            { term: 'String.matchAll (ES2020)', definition: 'Returns an iterator over all full match objects including capture groups cleanly.' }
          ],
          code: 'const RE = /^(?<env>[a-z]+)-(?<port>\\d+)$/;\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "prod-8080";\nconst m = inp.match(RE);\nconsole.log(m ? m.groups.env + ":" + m.groups.port : "INVALID");',
          expectedOutput: 'prod:8080',
          lineByLine: [
            { line: 'const RE = /^(?<env>[a-z]+)-(?<port>\\d+)$/;', explanation: 'Anchored named-group pattern WITHOUT `/g` flag.' },
            { line: 'm.groups.env', explanation: 'Reads captured group safely when matched.' }
          ],
          exercise: {
            title: 'Repeated Validation Consistency Check',
            question: 'Write `isHexId(s)` matching `/^[0-9a-f]{4}$/i` (NO `/g`!), run it TWICE on `stdin` (default `"a1f9"`) and print `r1 + "," + r2`.',
            requirements: ['Use anchored ^...$ pattern without /g flag'],
            starterCode: 'const RE = /^[0-9a-f]{4}$/i;\nconst s = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "a1f9";\n// Test twice and print\n',
            hint: 'console.log(RE.test(s) + "," + RE.test(s));',
            testCases: [
              { input: 'a1f9', expectedOutput: 'true,true' },
              { input: 'zzzz', expectedOutput: 'false,false' }
            ],
            solutionCode: 'const RE = /^[0-9a-f]{4}$/i;\nconst s = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "a1f9";\nconsole.log(RE.test(s) + "," + RE.test(s));',
            solutionExplanation: 'Omitting `/g` keeps validation stateless so consecutive `.test()` calls stay consistent.'
          },
          mcqs: [
            { q: 'Why does `const re = /^\\d+$/g; re.test("12"); re.test("12");` return `true` first and `false` second?!', opts: ['Browser cache', 'The `/g` flag makes `re` stateful, advancing `re.lastIndex = 2` so the 2nd check starts past the end!', 'String mutated', 'Regex cached'], ans: 1, exp: 'Never use `/g` on `.test()` validation patterns.' },
            { q: 'What happens if you omit `^` and `$` in `/\\d{4}/.test("12345abc")`?', opts: ['Returns false', 'Returns `true` because substring `"1234"` matches anywhere!', 'Throws error', 'Loops'], ans: 1, exp: 'Anchor full-string validators with `^` and `$`.' },
            { q: 'Which ES2020 method returns an iterator of full match details (groups + indices) across all occurrences?', opts: ['str.match(/.../g)', 'str.matchAll(/.../g)', 'str.search(/.../g)', 'str.scan()'], ans: 1, exp: 'Regular `str.match(/.../g)` omits capture groups; `matchAll` preserves them.' },
            { q: 'What syntax declares a named capture group in modern JavaScript?', opts: ['(?P<tag>...)', '(?<tag>...)', '(:tag:...)', '[tag]'], ans: 1, exp: 'ES2018 added `(?<name>pattern)`.' },
            { q: 'Why pass `"hello (world)".replaceAll("(world)", "js")` instead of building `new RegExp(userInput)` blindly?', opts: ['Special regex chars `(`, `+`, `.`, `*` inside untrusted text break or cause ReDoS in `new RegExp()`!', 'RegExp is slower', 'No flags needed', 'Throws'], ans: 0, exp: 'Escape regex metacharacters or use literal `replaceAll`/`includes` on user search strings.' }
          ]
        },
        {
          id: 'js-event-loop-async',
          title: 'Promises, Async/Await, Event Loop & Promise Combinators',
          chapterTitle: 'Chapter 5: Async, Web & Platform APIs',
          difficulty: 'Advanced',
          estimatedMinutes: 8,
          subtopics: ['Call stack, Microtasks vs Macrotasks', 'async / await & try/catch', 'Promise.all vs allSettled vs race', 'Concurrent vs sequential awaits'],
          shortSummary: 'Orchestrate non-blocking async flows cleanly using `Promise.all`/`allSettled`, `async/await`, and Event Loop microtask ordering.',
          whyImportant: 'Microtasks (Promises) ALWAYS drain completely BEFORE the next Macrotask (`setTimeout`)—and awaiting two independent requests sequentially doubles page load latency!',
          realWorldUse: 'Parallel React Query / dashboard API loading, retry logic, and graceful partial failures.',
          explanation: [
            'JavaScript runs on a single thread via the **Event Loop**: Synchronous Call Stack finishes -> ALL queued **Microtasks** (`.then`, `await` continuations, `queueMicrotask`) drain -> Browser renders / runs ONE **Macrotask** (`setTimeout`, DOM click).',
            'When running independent promises, start them concurrently with `Promise.all([p1, p2])` (fails fast if any rejects) or `Promise.allSettled([p1, p2])` (inspects every status independently!).'
          ],
          howItWorks: 'Every `async` function ALWAYS returns a Promise—throwing inside `async` returns a rejected Promise cleanly.',
          syntax: 'const [a, b] = await Promise.all([loadA(), loadB()]);',
          keyRules: ['Start independent async operations together with `Promise.all` / `Promise.allSettled` instead of sequential `await` lines.', 'Know `Promise.all` rejects immediately on first failure while `Promise.allSettled` returns `{ status, value/reason }` for every promise.', 'Avoid forgetting `await` inside `try { await fn(); }` (without `await`, the `catch` block NEVER catches rejected promises!).'],
          commonMistakes: ['Writing `try { return asyncFn(); } catch (e) {}` WITHOUT `await` (rejected Promise escapes `try/catch` completely!).', 'Doing `for (const url of urls) { await fetch(url); }` sequentially when parallel `Promise.all` runs 10x faster.'],
          terminology: [
            { term: 'Microtask Queue', definition: 'High-priority Promise/queueMicrotask queue drained completely before the next `setTimeout` macrotask.' },
            { term: 'Promise.allSettled', definition: 'Waits for all promises regardless of individual rejection, returning `{ status: "fulfilled"|"rejected" }` summaries.' }
          ],
          code: 'const order = ["sync1"];\nPromise.resolve().then(() => order.push("micro"));\norder.push("sync2");\nPromise.all([Promise.resolve(order.join(",")), Promise.resolve(order.length)]).then(([s]) => {\n  // Synchronous steps run before microtask pushes\n});\nconsole.log("sync-before-micro:" + order.join(","));',
          expectedOutput: 'sync-before-micro:sync1,sync2',
          lineByLine: [
            { line: 'Promise.resolve().then(() => order.push("micro"))', explanation: 'Queues callback on Microtask queue—runs ONLY AFTER synchronous script finishes!' },
            { line: 'console.log(...)', explanation: 'Executes while "sync1,sync2" is on call stack prior to microtask drain.' }
          ],
          exercise: {
            title: 'Promise Combinator State Classifier (Synchronous Simulation)',
            question: 'Write `summarizeSettled(results)` taking array `[{ status: "fulfilled", value: 10 }, { status: "rejected", reason: "timeout" }]` returning `okCount:totalSum` (`1:10`). Test with stdin numeric value (default `"25"` -> `1:25`).',
            requirements: ['Process Promise.allSettled result format cleanly'],
            starterCode: 'function summarizeSettled(items) {\n  // Count fulfilled and sum values cleanly\n}\nconst val = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "25");\nconst mock = [{ status: "fulfilled", value: val }, { status: "rejected", reason: "503" }];\nconsole.log(summarizeSettled(mock));',
            hint: 'const ok = items.filter(r => r.status === "fulfilled"); return ok.length + ":" + ok.reduce((s, r) => s + r.value, 0);',
            testCases: [
              { input: '25', expectedOutput: '1:25' },
              { input: '40', expectedOutput: '1:40' }
            ],
            solutionCode: 'function summarizeSettled(items) {\n  const ok = items.filter(r => r.status === "fulfilled");\n  const total = ok.reduce((s, r) => s + r.value, 0);\n  return ok.length + ":" + total;\n}\nconst val = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "25");\nconst mock = [{ status: "fulfilled", value: val }, { status: "rejected", reason: "503" }];\nconsole.log(summarizeSettled(mock));',
            solutionExplanation: 'Filters fulfilled settled outcomes cleanly without crashing on sibling rejections.'
          },
          mcqs: [
            { q: 'What order logs for: `console.log("A"); setTimeout(() => console.log("B"), 0); Promise.resolve().then(() => console.log("C")); console.log("D");`?', opts: ['A B C D', 'A D C B (sync -> microtask Promise -> macrotask setTimeout!)', 'A C D B', 'B A D C'], ans: 1, exp: 'Microtasks always execute immediately after synchronous stack and before timers.' },
            { q: 'What bug occurs in `try { return doAsyncWork(); } catch (err) { log(err); }` inside an `async` function?', opts: ['SyntaxError', 'Without `await doAsyncWork()`, the Promise rejection skips `catch` and rejects at the caller instead!', 'Logs twice', 'Blocks thread'], ans: 1, exp: 'Write `return await doAsyncWork();` inside `try/catch` blocks!' },
            { q: 'Which Promise helper resolves even when 2 out of 5 promises reject, returning every status cleanly?', opts: ['Promise.all', 'Promise.allSettled', 'Promise.race', 'Promise.any'], ans: 1, exp: 'Promise.all fails fast; allSettled reports every result.' },
            { q: 'What does `Promise.any([p1, p2, p3])` resolve with?', opts: ['All 3', 'The FIRST promise that FULFILLS (ignoring earlier rejections unless ALL reject -> AggregateError)', 'First to settle even if rejected', 'Last promise'], ans: 1, exp: 'Promise.race settles on first rejection too; Promise.any waits for first fulfillment!' },
            { q: 'Why does `async function f() { return 42; }` NOT return literal number `42` synchronously?', opts: ['Throws', 'Async functions ALWAYS wrap return values inside a resolved `Promise<42>`', 'Returns undefined', 'Returns array'], ans: 1, exp: 'Callers must `.then()` or `await f()`.' }
          ]
        },
        {
          id: 'js-fetch-json',
          title: 'Fetch API Pitfalls (`res.ok`), `AbortController` Timeouts & JSON',
          chapterTitle: 'Chapter 5: Async, Web & Platform APIs',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['fetch does NOT reject on HTTP 404/500!', 'if (!res.ok) guard', 'AbortController / AbortSignal.timeout', 'Content-Type application/json'],
          shortSummary: 'Consume REST APIs reliably using `fetch`: ALWAYS check `res.ok`, attach `AbortSignal.timeout`, and stringify JSON bodies cleanly.',
          whyImportant: 'Classic `fetch()` bug: HTTP 404 and 500 STILL RESOLVE the Promise cleanly (`catch` does NOT run unless you check `if (!res.ok) throw ...`!)!',
          realWorldUse: 'Frontend React data hooks, Node 18+ built-in `fetch`, and resilient HTTP retries.',
          explanation: [
            '`fetch()` only rejects on network failure or abort—a 404 Not Found or 500 Internal Server Error still resolves cleanly with `res.ok === false`! ALWAYS check `if (!res.ok) throw new Error(`HTTP ${res.status}`);` BEFORE calling `res.json()`.',
            'Cancel stale React search requests or enforce deadlines with `AbortController` (`AbortSignal.timeout(5000)`!).'
          ],
          howItWorks: 'Always set `"Content-Type": "application/json"` header when sending `JSON.stringify(body)` in POST/PATCH.',
          syntax: 'const res = await fetch(url, { signal: AbortSignal.timeout(5000) });\nif (!res.ok) throw new Error("HTTP " + res.status);\nreturn await res.json();',
          keyRules: ['ALWAYS check `if (!res.ok) throw ...` after `await fetch()`!', 'Attach `AbortController` / `AbortSignal.timeout(ms)` so slow endpoints cancel cleanly.', 'Include `headers: { "Content-Type": "application/json" }` on JSON POST payloads.'],
          commonMistakes: ['Calling `await res.json()` on a 502 HTML gateway error without checking `res.ok` first!', 'Forgetting `signal: controller.signal` cleanup in React `useEffect` causing race conditions when fast queries overwrite older slow ones.'],
          terminology: [
            { term: 'res.ok', definition: 'Boolean true ONLY for HTTP status codes 200–299.' },
            { term: 'AbortController', definition: 'Standard Web/Node API emitting an AbortSignal canceling in-flight `fetch` requests cleanly.' }
          ],
          code: 'function evaluateFetchResponse(status, bodyText) {\n  const ok = status >= 200 && status < 300;\n  if (!ok) return "ERR:" + status;\n  return "DATA:" + JSON.parse(bodyText).id;\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "404";\nconsole.log(evaluateFetchResponse(Number(inp), "{\\"id\\":99}"));',
          expectedOutput: 'ERR:404',
          lineByLine: [
            { line: 'const ok = status >= 200 && status < 300;', explanation: 'Mirrors exact `res.ok` contract preventing invalid JSON parse on 404/500.' }
          ],
          exercise: {
            title: 'Fetch Guard & Payload Extractor',
            question: 'Write `handleResp(status, jsonStr)` returning `"OK:" + data.name` when `200 <= status < 300`, else `"HTTP_" + status`. Test status from stdin (default `"200"`) with `\'{"name":"Ada"}\'`.',
            requirements: ['Check 2xx status BEFORE JSON.parse'],
            starterCode: 'function handleResp(status, jsonStr) {\n  // Guard status 200..299 before JSON.parse\n}\nconst code = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "200");\nconsole.log(handleResp(code, "{\\"name\\":\\"Ada\\"}"));',
            hint: 'if (status < 200 || status >= 300) return "HTTP_" + status; return "OK:" + JSON.parse(jsonStr).name;',
            testCases: [
              { input: '200', expectedOutput: 'OK:Ada' },
              { input: '500', expectedOutput: 'HTTP_500' }
            ],
            solutionCode: 'function handleResp(status, jsonStr) {\n  if (status < 200 || status >= 300) return "HTTP_" + status;\n  return "OK:" + JSON.parse(jsonStr).name;\n}\nconst code = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "200");\nconsole.log(handleResp(code, "{\\"name\\":\\"Ada\\"}"));',
            solutionExplanation: 'Rejects non-2xx responses immediately before touching JSON.parse.'
          },
          mcqs: [
            { q: 'Why does `try { const r = await fetch("/bad-url"); } catch (e) {}` NOT enter `catch` on a 404 Not Found?', opts: ['Browser caches 404', '`fetch()` resolves cleanly on 4xx/5xx HTTP errors—check `if (!r.ok) throw` explicitly!', 'Needs POST', 'Strict mode'], ans: 1, exp: 'fetch only rejects on network loss or AbortError.' },
            { q: 'Which modern Web/Node API cancels an in-flight `fetch()` cleanly after 3 seconds or on unmount?', opts: ['Promise.cancel()', 'AbortController / AbortSignal.timeout(3000)', 'clearTimeout(fetch)', 'process.exit()'], ans: 1, exp: 'Passing `{ signal }` aborts stalled network requests cleanly.' },
            { q: 'What header MUST accompany `body: JSON.stringify(payload)` in most Express/Django JSON POST APIs?', opts: ['Accept: text/plain', 'Content-Type: application/json', 'X-JSON: true', 'Authorization: json'], ans: 1, exp: 'Without Content-Type: application/json, servers skip JSON body parsing.' },
            { q: 'What happens if you call `await res.json()` TWICE on the same Response object?', opts: ['Returns cached object', 'Throws TypeError: Body has already been read (stream consumed once—clone with `res.clone()` if needed twice!)', 'Returns null', 'Re-fetches URL'], ans: 1, exp: 'Response bodies are single-use ReadableStreams.' },
            { q: 'Does Node.js 18+ include native `fetch()` globally without installing `node-fetch` or `axios`?', opts: ['No, always external', 'Yes—`fetch`, `Headers`, `Request`, `Response`, and `AbortSignal` are built globally into Node 18+', 'Only in browsers', 'Only Deno'], ans: 1, exp: 'Undici-backed fetch ships natively in Node 18/20/22+.' }
          ]
        },
        {
          id: 'js-iterators-generators',
          title: 'Iterators, Generators (`function*`), `yield` & Lazy Streams',
          chapterTitle: 'Chapter 5: Async, Web & Platform APIs',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['[Symbol.iterator]() protocol', 'function* & yield laziness', 'yield* delegation', 'ES2025 Iterator Helpers'],
          shortSummary: 'Produce unbounded or large sequences lazily without allocating huge intermediate arrays using JS generators (`function*`) and `yield`.',
          whyImportant: 'Generating IDs, paginating APIs, or scanning large trees lazily keeps heap memory flat near O(1)!',
          realWorldUse: 'Infinite ID generators, Redux-Saga orchestration, chunked pagination iterators, and lazy tree traversal.',
          explanation: [
            'Any object implementing `[Symbol.iterator]()` returning `{ next() }` plugs seamlessly into `for...of`, `[...spread]`, and array destructuring.',
            'Writing `function* gen() { yield 1; yield 2; }` compiles a resumable generator whose execution pauses at each `yield` and resumes only when `.next()` asks for the next item!'
          ],
          howItWorks: 'Calling a generator returns an iterable/iterator state machine without running its body until the first `.next()` step.',
          syntax: 'function* range(n) {\n  for (let i = 0; i < n; i++) yield i;\n}',
          keyRules: ['Always cap or stop consuming infinite generators with `break` or fixed take-counts (`for (const x of gen) if (...) break`).', 'Use `yield* subGen()` to delegate cleanly to another iterable or recursive subtree.', 'Remember a generator instance can only be iterated ONCE unless called again (`gen()`).'],
          commonMistakes: ['Writing `[...infiniteGen()]` which exhausts heap and hangs the tab forever!', 'Expecting a single generator object to reset automatically after exhaustion on a second `for...of`.'],
          terminology: [
            { term: 'Generator (function*)', definition: 'Resumable function yielding values lazily on demand while preserving local variables between steps.' },
            { term: 'yield* Delegation', definition: 'Forwards iteration cleanly to another generator or iterable object.' }
          ],
          code: 'function* idGen(start) {\n  let cur = start;\n  while (true) { yield cur++; }\n}\nconst n = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "100");\nconst it = idGen(n);\nconsole.log(it.next().value, it.next().value, it.next().value);',
          expectedOutput: '100 101 102',
          lineByLine: [
            { line: 'while (true) { yield cur++; }', explanation: 'Pauses cleanly at each `yield`—safe even as an infinite loop because caller drives steps!' }
          ],
          exercise: {
            title: 'Lazy Fibonacci Generator Take-N',
            question: 'Write `function* fib()` yielding `0, 1, 1, 2, 3...`, take first `count` items (stdin default `"6"`), and log comma-joined `"0,1,1,2,3,5"`.',
            requirements: ['Use function* and yield cleanly'],
            starterCode: 'function* fib() {\n  let a = 0, b = 1;\n  // Yield lazily\n}\nconst count = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "6");\nconst it = fib();\nconst out = [];\nfor (let i = 0; i < count; i++) out.push(it.next().value);\nconsole.log(out.join(","));',
            hint: 'while (true) { yield a; [a, b] = [b, a + b]; }',
            testCases: [
              { input: '6', expectedOutput: '0,1,1,2,3,5' },
              { input: '4', expectedOutput: '0,1,1,2' }
            ],
            solutionCode: 'function* fib() {\n  let a = 0, b = 1;\n  while (true) {\n    yield a;\n    [a, b] = [b, a + b];\n  }\n}\nconst count = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "6");\nconst it = fib();\nconst out = [];\nfor (let i = 0; i < count; i++) out.push(it.next().value);\nconsole.log(out.join(","));',
            solutionExplanation: 'Generator yields exact sequence lazily on `.next()` requests in O(1) memory.'
          },
          mcqs: [
            { q: 'What executes immediately when calling `const g = myGen();` BEFORE calling `g.next()`?', opts: ['Runs entire body', 'Nothing yet—returns a suspended generator iterator ready at line 0', 'Runs until first return', 'Throws'], ans: 1, exp: 'Generators execute lazily starting on the first `.next()` call.' },
            { q: 'Why does `while (true) { yield id++; }` NOT freeze JavaScript inside `function*`?', opts: ['Runs on separate thread', '`yield` suspends execution and yields control back to caller between `.next()` steps', 'Browser auto-kills', 'Async macrotask'], ans: 1, exp: 'Suspending on `yield` leaves the call stack cleanly until next requested.' },
            { q: 'What happens if you spread `[...infiniteGen()]` or `Array.from(infiniteGen())`?', opts: ['Takes 10 items', 'Hangs / crashes out of memory trying to consume an unbounded iterator!', 'Returns empty', 'Stops at 1000'], ans: 1, exp: 'Never spread unbounded iterators—take finite slices explicitly.' },
            { q: 'How does `yield* subTree(node.left)` differ from `yield subTree(node.left)`?', opts: ['Identical', '`yield*` delegates iteration yielding each inner element directly; bare `yield` yields the generator object itself!', 'Async only', 'Deletes elements'], ans: 1, exp: 'Use `yield*` to flatten recursive generator delegation cleanly.' },
            { q: 'What does `it.next()` return once a generator hits `return` or finishes?', opts: ['undefined', '`{ value: undefined, done: true }`', 'Throws StopIteration', 'null'], ans: 1, exp: 'JS iterators signal completion with `{ done: true }` rather than Python’s `StopIteration` exception.' }
          ]
        },
        {
          id: 'js-memory-workers-node',
          title: 'Memory Leaks, Web Workers, Node.js & Testing Best Practices',
          chapterTitle: 'Chapter 5: Async, Web & Platform APIs',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['Closure/timer/DOM memory leaks', 'Web Workers for CPU offload', 'Node.js process.env & SQL ? params', 'Vitest / Node assert & Clean JS'],
          shortSummary: 'Eliminate timer/DOM memory leaks, offload heavy CPU tasks to Web Workers, protect Node DB/secrets, and write clean tested JS.',
          whyImportant: 'Blocking JS’s single main thread freezes UI scrolling at 0 FPS; leaking timers/listeners degrades long-lived SPAs and Node servers.',
          realWorldUse: 'Vitest unit suites, offloading CSV/crypto parsing to Web Workers, and Node REST APIs.',
          explanation: [
            'Top 3 JS memory leaks: (1) forgotten `setInterval` / `addEventListener` holding closed-over state, (2) detached DOM refs kept in Maps (`WeakMap` fixes it!), (3) unbounded module-level caches.',
            'Offload CPU-heavy loops cleanly into `new Worker(...)` (`worker_threads` in Node), parameterize SQL (`$1`/`?`), and run fast unit tests with Vitest or `node:test` + `node:assert/strict`.'
          ],
          howItWorks: 'Always return cleanup functions clearing intervals/AbortControllers when components or requests finish.',
          syntax: '// Clean test helper & boundary assertion:\nif (actual !== expected) throw new Error("Assertion failed");',
          keyRules: ['Clear every `setInterval` / `addEventListener` cleanly on teardown.', 'Move heavy CPU parsing/image work off the main UI thread into Web Workers.', 'Use parameterized SQL placeholders (`?` or `$1`) cleanly in Node DB drivers (pg/mysql2/sqlite3).'],
          commonMistakes: ['Running a 500ms synchronous JSON/sort loop directly on browser UI thread (freezes scroll/clicks!).', 'Putting API keys inside frontend Vite `VITE_*` variables thinking they are secret (`VITE_*` ships publicly inside browser JS!).'],
          terminology: [
            { term: 'Main Thread Blocking', definition: 'Long synchronous JS task freezing UI rendering, scrolling, and user clicks.' },
            { term: 'Detached DOM Node', definition: 'Element removed from HTML document yet trapped in GC memory by an uncleaned JS reference.' }
          ],
          code: 'function assertEqual(actual, expected) {\n  if (actual !== expected) throw new Error("Expected " + expected + " got " + actual);\n}\nconst inp = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "10");\nconst clamp = (v, lo = 0, hi = 100) => Math.max(lo, Math.min(v, hi));\nassertEqual(clamp(-5), 0);\nassertEqual(clamp(inp), Math.min(100, Math.max(0, inp)));\nconsole.log("Passed clamp(" + inp + ")=" + clamp(inp));',
          expectedOutput: 'Passed clamp(10)=10',
          lineByLine: [
            { line: 'const clamp = (v, lo = 0, hi = 100) => Math.max(lo, Math.min(v, hi));', explanation: 'Pure testable function with default bounds.' },
            { line: 'assertEqual(...)', explanation: 'Verifies boundary invariants clearly without side effects.' }
          ],
          exercise: {
            title: 'Test-Driven Pure Slug & Clamp Verifier',
            question: 'Write `clampScore(n)` clamping 0..100 cleanly, test `-10 -> 0`, `150 -> 100`, and stdin value (default `"85"`), throwing on mismatch else printing `"OK:" + clampScore(inp)`.',
            requirements: ['Clamp 0..100 cleanly and verify all 3 boundary cases'],
            starterCode: 'function clampScore(n) {\n  // Clamp n cleanly between 0 and 100\n}\nconst inp = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "85");\nif (clampScore(-10) !== 0 || clampScore(150) !== 100) throw new Error("Boundary fail");\nconsole.log("OK:" + clampScore(inp));',
            hint: 'return Math.max(0, Math.min(100, n));',
            testCases: [
              { input: '85', expectedOutput: 'OK:85' },
              { input: '120', expectedOutput: 'OK:100' }
            ],
            solutionCode: 'function clampScore(n) {\n  return Math.max(0, Math.min(100, n));\n}\nconst inp = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "85");\nif (clampScore(-10) !== 0 || clampScore(150) !== 100) throw new Error("Boundary fail");\nconsole.log("OK:" + clampScore(inp));',
            solutionExplanation: 'Tests lower bound, upper bound, and arbitrary valid input cleanly.'
          },
          mcqs: [
            { q: 'Why NEVER store secret private database passwords or Admin API keys inside `VITE_SECRET_KEY` on a React client?', opts: ['Vite drops underscores', 'Frontend `VITE_*` env vars compile into public browser JS bundles visible to every visitor!', 'Too long', 'Fails HTTPS'], ans: 1, exp: 'Keep secrets strictly inside server/serverless backend env (`process.env`).' },
            { q: 'How do Web Workers keep browser UI smooth during heavy CSV parsing or cryptography?', opts: ['Run on an isolated background thread with message passing, leaving the main UI thread unblocked', 'Bypass strict mode', 'Disable GC', 'Cache RAM'], ans: 0, exp: 'Web Workers offload CPU work off the rendering thread.' },
            { q: 'Which Node.js built-in module runs zero-dependency unit tests in Node 18/20+?', opts: ['node:assert & node:test', 'node:junit', 'node:spec', 'node:check'], ans: 0, exp: '`node --test` runs native tests out of the box cleanly.' },
            { q: 'Why do React `useEffect` hooks return a cleanup function `() => clearInterval(id)`?', opts: ['Faster render', 'Prevents timer & listener memory leaks when components unmount or re-run', 'Cancels CSS', 'Strict mode warning'], ans: 1, exp: 'Cleaning timers and listeners stops stale references from leaking heap.' },
            { q: 'In Node Express/Postgres (`pg`), how do you pass user filters safely against SQL injection?', opts: ['Template strings', 'Parameterized placeholders `client.query("SELECT * FROM u WHERE id = $1", [id])`', 'trim() only', 'JSON.stringify'], ans: 1, exp: 'Parameter arrays keep query structure cleanly separated from inputs.' }
          ]
        },
        {
          id: 'js-security-node-patterns',
          title: 'Secure JS: Prototype Pollution Guard, HTML Escaping & Node Env Safety',
          chapterTitle: 'Chapter 5: Async, Web & Platform APIs',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['Prototype pollution (__proto__ / constructor)', 'Safe Map / Object.hasOwn merges', 'HTML output escaping vs XSS', 'Avoiding eval / new Function on input'],
          shortSummary: 'Protect browser UIs and Node APIs from Prototype Pollution, XSS script injection, and unsafe dynamic code evaluation.',
          whyImportant: 'Deep-merging untrusted JSON containing `"__proto__"` silently pollutes `Object.prototype` across an entire Node server if keys are not guarded!',
          realWorldUse: 'Sanitizing REST JSON patches, rendering user comments safely, and securing Express/Next.js API endpoints.',
          explanation: [
            'Never deep-merge keys like `__proto__`, `constructor`, or `prototype` blindly onto plain objects—filter dangerous keys or validate payloads strictly with schemas (Zod/Valibot) or `Map`s.',
            'Never pass untrusted strings to `eval()`, `innerHTML`, or `new Function()`. Use `textContent` (React JSX escapes automatically!) or explicit entity escaping (`&`, `<`, `>`, `"`, `\'`).'
          ],
          howItWorks: 'Rejecting forbidden keys (`__proto__`, `constructor`, `prototype`) and using `Object.hasOwn` keeps dynamic key merging completely isolated.',
          syntax: 'const BANNED = new Set(["__proto__", "constructor", "prototype"]);\nif (!BANNED.has(k) && Object.hasOwn(src, k)) dst[k] = src[k];',
          keyRules: ['Block `__proto__`, `constructor`, and `prototype` in any dynamic object-merge utility.', 'NEVER pass user text to `eval()`, `setTimeout(str)`, or raw `innerHTML`.', 'Validate untrusted JSON bodies cleanly with Zod/Valibot before DB writes.'],
          commonMistakes: ['Writing `for (const k in userJson) target[k] = userJson[k]` without blocking `__proto__`.', 'Using `eval("2 + " + userInput)` instead of a proper parser.'],
          terminology: [
            { term: 'Prototype Pollution', definition: 'Attack injecting properties onto `Object.prototype` via unguarded `__proto__` recursive merges.' },
            { term: 'XSS Escaping', definition: 'Converting `<`, `>`, `&`, `"`, `\'` into harmless HTML entities before rendering untrusted text.' }
          ],
          code: 'const escapeHtml = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "<img src=x>";\nconsole.log(escapeHtml(raw));',
          expectedOutput: '&lt;img src=x&gt;',
          lineByLine: [
            { line: '.replaceAll("&", "&amp;")', explanation: 'MUST escape `&` FIRST so later `&lt;` entities don\'t get double-escaped!' }
          ],
          exercise: {
            title: 'Prototype-Safe Object Merge',
            question: 'Merge comma `k=v` pairs from `stdin` (default `"role=user,__proto__=admin,plan=pro"`) into `base = {}`, skipping `"__proto__"`, `"constructor"`, and `"prototype"`, and log `Object.keys(base).sort().join(",")`.',
            requirements: ['Filter out banned prototype keys cleanly'],
            starterCode: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "role=user,__proto__=admin,plan=pro";\nconst BANNED = new Set(["__proto__", "constructor", "prototype"]);\nconst base = {};\n// Parse k=v pairs skipping banned keys and log sorted keys\n',
            hint: 'for (const pair of raw.split(",")) { const [k, v] = pair.split("="); if (!BANNED.has(k)) base[k] = v; } console.log(Object.keys(base).sort().join(","));',
            testCases: [
              { input: 'role=user,__proto__=admin,plan=pro', expectedOutput: 'plan,role' },
              { input: 'constructor=evil,name=ada', expectedOutput: 'name' }
            ],
            solutionCode: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "role=user,__proto__=admin,plan=pro";\nconst BANNED = new Set(["__proto__", "constructor", "prototype"]);\nconst base = {};\nfor (const pair of raw.split(",")) {\n  const [k, v] = pair.split("="); \n  if (k && !BANNED.has(k)) base[k] = v;\n}\nconsole.log(Object.keys(base).sort().join(","));',
            solutionExplanation: 'Checking key allowlists/blocklists stops prototype-polluting keys before property assignment.'
          },
          mcqs: [
            { q: 'Why MUST `&` be replaced BEFORE `<` and `>` inside a manual `escapeHtml()` helper?', opts: ['Syntax rule', 'Otherwise `&lt;` created from `<` would immediately turn into `&amp;lt;`!', 'Faster regex', 'Optional order'], ans: 1, exp: 'Escape ampersands first to avoid corrupting newly generated entities.' },
            { q: 'Which property keys must any recursive JS object-merge function block to prevent Prototype Pollution?', opts: ['id and name', '`__proto__`, `constructor`, `prototype`', 'length and size', 'valueOf'], ans: 1, exp: 'All three traverse/pollute shared prototypes if assigned blindly.' },
            { q: 'Why is `new Function("return " + expr)()` dangerous on user input even though it looks cleaner than `eval`?', opts: ['Slower only', 'Executes arbitrary attacker JS with full runtime scope/DOM/Node privileges', 'Doesn\'t support numbers', 'Strict mode breaks it'], ans: 1, exp: 'Both `eval` and `new Function` execute arbitrary strings as code.' },
            { q: 'Does React `{userComment}` escape HTML special characters automatically, unlike `dangerouslySetInnerHTML`?', opts: ['No', 'Yes—JSX text interpolation treats `{userComment}` as safe text nodes, preventing XSS', 'Only in Next.js', 'Only numbers'], ans: 1, exp: 'Never bypass React escaping with raw HTML unless sanitized via DOMPurify first.' },
            { q: 'Why verify JSON request payloads with Zod/Valibot BEFORE passing req.body directly into ORM `.update(req.body)`?', opts: ['Shorter URLs', 'Prevents Mass Assignment (attacker sneaking `"isAdmin": true` or `"balance": 9999` into `.body`)', 'Faster CSS', 'Avoids CORS'], ans: 1, exp: 'Explicit schema allowlists strip unexpected fields before database persistence.' }
          ]
        }
      ]
    },
    {
      id: 'js-m5-projects',
      title: 'Module 5: Projects & Interview Prep',
      description: 'JavaScript interview mastery plus Beginner, Intermediate, and Capstone interactive JS projects.',
      topics: [
        {
          id: 'js-interview-prep',
          title: 'Top JavaScript Interview Traps (Event Loop, Coercion, Closures, `this`)',
          chapterTitle: 'Chapter 6: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['Debouncing & Throttling', 'Deep equality vs ===', 'Event loop priority', 'Currying & closures'],
          shortSummary: 'Synthesize core JavaScript interview problems: debounce/throttle, Event Loop microtasks, shallow vs deep copy, and prototype chains.',
          whyImportant: 'Frontend and Node.js interviews consistently ask candidates to implement `debounce`, explain Event Loop output, and fix `this` / closure bugs.',
          realWorldUse: 'Search input optimization, live scroll throttling, and senior frontend interviews.',
          explanation: [
            '**Debounce** delays execution until `wait` ms pass WITHOUT new calls (perfect for search boxes!), while **Throttle** guarantees at most 1 call per `interval` ms (perfect for scroll/resize events!).',
            'Keep answers crisp: `===` vs `==`, `??` vs `||`, Microtasks before Macrotasks, `structuredClone` vs spread, and lexical arrow `this`.'
          ],
          howItWorks: 'Debounce resets its `timerId` on every invocation using a closure.',
          syntax: 'function debounce(fn, ms) {\n  let id;\n  return (...args) => { clearTimeout(id); id = setTimeout(() => fn(...args), ms); };\n}',
          keyRules: ['Debounce collapses bursts until activity stops; Throttle caps steady-state frequency.', 'Capture closed-over state inside clean `let` closure bindings.', 'Explain both Microtask queue draining AND `fetch` non-rejecting 404 cleanly.'],
          commonMistakes: ['Confusing debounce and throttle definitions.', 'Forgetting `clearTimeout(id)` inside debounce.'],
          terminology: [
            { term: 'Debounce', definition: 'Coalesces rapid calls into one call executed after a quiet period.' },
            { term: 'Throttle', definition: 'Rate-limits function invocation to run at most once per time window.' }
          ],
          code: 'function pipe(...fns) {\n  return (val) => fns.reduce((acc, fn) => fn(acc), val);\n}\nconst inp = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "4");\nconst calc = pipe((x) => x + 1, (x) => x * 10, (x) => x - 2);\nconsole.log(calc(inp));',
          expectedOutput: '48',
          lineByLine: [
            { line: 'fns.reduce((acc, fn) => fn(acc), val)', explanation: 'Composes functions left-to-right cleanly using reduce.' }
          ],
          exercise: {
            title: 'Functional Curried Logger / Pipe',
            question: 'Implement `pipe(...fns)` composing `(x) => x * 2`, `(x) => x + 5`, `(x) => x * 3` on stdin (default `"2"` -> `(2*2 + 5)*3 = 27`).',
            requirements: ['Use reduce to apply pipeline functions left-to-right'],
            starterCode: 'function pipe(...fns) {\n  // Compose functions left-to-right\n}\nconst inp = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "2");\nconst fn = pipe(x => x * 2, x => x + 5, x => x * 3);\nconsole.log(fn(inp));',
            hint: 'return (init) => fns.reduce((v, f) => f(v), init);',
            testCases: [
              { input: '2', expectedOutput: '27' },
              { input: '5', expectedOutput: '45' }
            ],
            solutionCode: 'function pipe(...fns) {\n  return (init) => fns.reduce((v, f) => f(v), init);\n}\nconst inp = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "2");\nconst fn = pipe(x => x * 2, x => x + 5, x => x * 3);\nconsole.log(fn(inp));',
            solutionExplanation: 'reduce threads accumulated output smoothly from left to right.'
          },
          mcqs: [
            { q: 'Which utility waits until the user STOPS typing for 300ms before firing an autocomplete fetch?', opts: ['throttle', 'debounce', 'memoize', 'bind'], ans: 1, exp: 'Debounce resets the timer on every keystroke until 300ms quiet time.' },
            { q: 'In `debounce`, why MUST `clearTimeout(timerId)` run before setting a new `setTimeout`?', opts: ['Prevents GC', 'Cancels previous pending calls so ONLY the final trailing call runs after quiet delay', 'Clears memory leaks only', 'Required by strict mode'], ans: 1, exp: 'Without clearTimeout, all N keystrokes still fire 300ms later!' },
            { q: 'What does `[..."hi"].length` vs `"😀".length` output?', opts: ['2 and 1', '2 and 2 (UTF-16 surrogate pair gives `"😀".length === 2` while `[..."😀"].length === 1`!)', '2 and 4', 'Throws'], ans: 1, exp: 'Spread (`[...str]`) iterates full Unicode code points cleanly.' },
            { q: 'What does `Object.is(NaN, NaN)` return vs `NaN === NaN`?', opts: ['Both false', '`Object.is` returns `true`, whereas `===` returns `false`', 'Both true', 'Throws'], ans: 1, exp: 'React hook dependency checks use `Object.is` internally!' },
            { q: 'Why does `Boolean([])` return `true` while `[] == false` ALSO returns `true`?!', opts: ['Arrays are false', '`Boolean([])` checks truthiness (`objects are always truthy`), whereas `[] == false` runs weird ToPrimitive `"" == 0` coercion!', 'Bug in Node', 'Syntax error'], ans: 1, exp: 'Another reason to ALWAYS use strict `===`!' }
          ]
        },
        {
          id: 'js-project-beginner',
          title: 'Project 1 (Beginner): Interactive Expense & Budget Calculator',
          chapterTitle: 'Chapter 6: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 10,
          subtopics: ['Cent-safe integer math', 'Map category sums', 'Immutable records', 'JSON dashboard summary'],
          shortSummary: 'Build a floating-drift-free Expense Calculator summing categories with `Map`, integer cents, and clean JSON reporting.',
          whyImportant: 'Stores amounts in cents internally so `0.1 + 0.2` rounding drift never corrupts monthly totals.',
          realWorldUse: 'FinTech dashboards, cart summaries, and expense trackers.',
          explanation: [
            'Convert dollars cleanly to integer cents (`Math.round(usd * 100)`) before summing, then format back cleanly via `(cents / 100).toFixed(2)`.',
            'Group amounts per category with `Map` and emit sorted deterministic summaries.'
          ],
          howItWorks: 'Integer accumulation guarantees exact cent accuracy across arbitrarily many items.',
          syntax: 'const cents = Math.round(usd * 100);',
          keyRules: ['Accumulate amounts as integer cents rather than raw binary floats.', 'Validate `amount > 0` before inserting.', 'Sort category keys consistently before outputting reports.'],
          commonMistakes: ['Adding raw `12.1 + 7.2` floats directly inside `.reduce()`.', 'Mutating original ledger rows during aggregation.'],
          terminology: [
            { term: 'Minor-Unit (Cents) Arithmetic', definition: 'Representing monetary totals as integer cents to prevent IEEE-754 drift.' },
            { term: 'Ledger Report', definition: 'Aggregated category totals plus remaining budget computation.' }
          ],
          code: 'const budgetCents = 10000;\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "Food:14.50,Cloud:40.00,Food:5.50";\nconst byCat = new Map();\nlet spent = 0;\nfor (const part of raw.split(",")) {\n  const [cat, usd] = part.split(":");\n  const c = Math.round(Number(usd) * 100);\n  spent += c;\n  byCat.set(cat, (byCat.get(cat) ?? 0) + c);\n}\nconsole.log("Spent=$" + (spent / 100).toFixed(2) + " Left=$" + ((budgetCents - spent) / 100).toFixed(2));',
          expectedOutput: 'Spent=$60.00 Left=$40.00',
          lineByLine: [
            { line: 'Math.round(Number(usd) * 100)', explanation: 'Converts USD input safely to integer cents without binary drift.' },
            { line: '((budgetCents - spent) / 100).toFixed(2)', explanation: 'Formats exact remaining budget to 2 decimals.' }
          ],
          exercise: {
            title: 'Top Category Expense Finder',
            question: 'Parse `"Cat:Amt,..."` from stdin (default `"Food:12,Cloud:40,Food:10"`), aggregate by category in `Map`, and print highest spending `"Cloud:40"`.',
            requirements: ['Use Map to aggregate amounts', 'Find category with max total'],
            starterCode: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "Food:12,Cloud:40,Food:10";\n// Group by category and print TopCategory:Amount\n',
            hint: 'Accumulate into Map, then track bestKey and bestVal across map entries.',
            testCases: [
              { input: 'Food:12,Cloud:40,Food:10', expectedOutput: 'Cloud:40' },
              { input: 'Food:25,Tech:15,Food:30', expectedOutput: 'Food:55' }
            ],
            solutionCode: 'const raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "Food:12,Cloud:40,Food:10";\nconst totals = new Map();\nfor (const part of raw.split(",")) {\n  const [cat, amt] = part.split(":");\n  totals.set(cat, (totals.get(cat) ?? 0) + Number(amt));\n}\nlet bestCat = "", bestVal = -Infinity;\nfor (const [k, v] of totals) {\n  if (v > bestVal) { bestCat = k; bestVal = v; }\n}\nconsole.log(bestCat + ":" + bestVal);',
            solutionExplanation: 'Map tracks sums cleanly without prototype clashes and finds the top spender in O(k).'
          },
          mcqs: [
            { q: 'Why multiply dollar inputs via `Math.round(usd * 100)` into integer cents before summing?', opts: ['Faster sorting', 'Prevents `0.1 + 0.2 === 0.30000000000000004` binary float drift', 'Required by JSON', 'Avoids negative numbers'], ans: 1, exp: 'Integer arithmetic avoids fractional rounding noise.' },
            { q: 'What does `(60).toFixed(2)` return?', opts: ['60 (number)', '"60.00" (string)', '"60"', '60.0'], ans: 1, exp: 'toFixed returns a formatted String cleanly.' },
            { q: 'Why initialize `bestVal = -Infinity` rather than `0` when finding a maximum?', opts: ['Handles negative or zero totals accurately too', 'Faster', 'Avoids NaN', 'Same as 0'], ans: 0, exp: 'Initializing to -Infinity avoids bugs on negative domains.' },
            { q: 'Why does `Map` preserve key insertion order when iterating `[k, v]`?', opts: ['Sorted alphabetically', 'Guaranteed by ECMAScript Map spec', 'Random', 'Only strings'], ans: 1, exp: 'Sort `[...totals.entries()].sort()` if alphabetical display order is desired.' },
            { q: 'What happens if `Number("invalid")` slips past validation into `totals` without checking `Number.isFinite`?', opts: ['Ignored', 'Turns entire running total into `NaN` permanently!', 'Coerces to 0', 'Throws error'], ans: 1, exp: 'Always guard invalid inputs with `Number.isFinite` before adding.' }
          ]
        },
        {
          id: 'js-project-intermediate',
          title: 'Project 2 (Intermediate): Sliding-Window API Rate Limiter',
          chapterTitle: 'Chapter 6: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 12,
          subtopics: ['Sliding window timestamps', 'Per-user Map<id, number[]>', 'Closure encapsulation', 'Zero-clock unit testability'],
          shortSummary: 'Build a real production Sliding-Window Rate Limiter allowing at most N requests per T milliseconds per user.',
          whyImportant: 'Fixed-minute buckets allow 2x bursts right across minute boundaries (`00:59` + `01:01`)—a sliding window eliminates boundary bursts!',
          realWorldUse: 'Express/Fastify API gateways, Cloudflare Edge Workers, and brute-force login protection.',
          explanation: [
            'Store request timestamps per user key inside a `Map<string, number[]>`. On `allow(user, nowMs)`, prune stale timestamps `<= nowMs - windowMs`, check `arr.length < limit`, and push `nowMs` if allowed.',
            'Accepting explicit `nowMs` (defaulting to `Date.now()`) makes the rate limiter 100% deterministic in automated tests!'
          ],
          howItWorks: 'Pruning timestamps outside `(nowMs - windowMs, nowMs]` keeps every bucket bounded cleanly.',
          syntax: 'while (q.length && q[0] <= nowMs - windowMs) q.shift();',
          keyRules: ['Take `nowMs` as an injectable argument for deterministic zero-sleep unit tests.', 'Prune expired timestamps BEFORE checking `q.length < limit`.', 'Only record `nowMs` if the request was actually allowed!'],
          commonMistakes: ['Recording rejected requests into the timestamp queue (punishing users into perpetual lockouts!).', 'Hardcoding `Date.now()` inside core logic making tests slow or flaky.'],
          terminology: [
            { term: 'Sliding Window Rate Limit', definition: 'Tracks exact request timestamps over rolling `[now - W, now]` duration eliminating boundary double-bursts.' },
            { term: 'Injectable Clock', definition: 'Passing `nowMs` directly into logic for instantaneous deterministic unit tests.' }
          ],
          code: 'function createLimiter(limit, windowMs) {\n  const hits = new Map();\n  return (user, nowMs) => {\n    const q = hits.get(user) ?? [];\n    while (q.length > 0 && q[0] <= nowMs - windowMs) q.shift();\n    if (q.length >= limit) { hits.set(user, q); return false; }\n    q.push(nowMs);\n    hits.set(user, q);\n    return true;\n  };\n}\nconst limitVal = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "2");\nconst allow = createLimiter(limitVal, 1000);\nconsole.log([allow("u1", 100), allow("u1", 200), allow("u1", 300), allow("u1", 1150)].join(","));',
          expectedOutput: 'true,true,false,true',
          lineByLine: [
            { line: 'while (q.length > 0 && q[0] <= nowMs - windowMs) q.shift();', explanation: 'Evicts expired timestamps outside rolling 1000ms window.' },
            { line: 'if (q.length >= limit) return false;', explanation: 'Rejects excess request at 300ms WITHOUT pushing it into queue!' },
            { line: 'allow("u1", 1150)', explanation: 'Timestamp 100ms expired cleanly at 1150ms, admitting new request!' }
          ],
          exercise: {
            title: 'Sliding Window Remaining Quota Helper',
            question: 'Return `"OK"` if allowed or `"429"` if rejected using `limit=2, windowMs=1000` over timestamps passed via comma-separated stdin (default `"100,500,800,1200"` -> `"OK,OK,429,OK"`).',
            requirements: ['Use Map + sliding window timestamp pruning'],
            starterCode: 'function createLimiter(limit, windowMs) {\n  const hits = new Map();\n  return (user, nowMs) => {\n    const q = hits.get(user) ?? [];\n    while (q.length > 0 && q[0] <= nowMs - windowMs) q.shift();\n    if (q.length >= limit) { hits.set(user, q); return false; }\n    q.push(nowMs);\n    hits.set(user, q);\n    return true;\n  };\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "100,500,800,1200";\nconst times = raw.split(",").map(Number);\nconst allow = createLimiter(2, 1000);\nconsole.log(times.map(t => allow("api", t) ? "OK" : "429").join(","));',
            hint: 'Trace timestamps: at 1200ms, 100ms <= 200ms so 100ms shifts out freeing a slot -> OK.',
            testCases: [
              { input: '100,500,800,1200', expectedOutput: 'OK,OK,429,OK' },
              { input: '100,200,300,400', expectedOutput: 'OK,OK,429,429' }
            ],
            solutionCode: 'function createLimiter(limit, windowMs) {\n  const hits = new Map();\n  return (user, nowMs) => {\n    const q = hits.get(user) ?? [];\n    while (q.length > 0 && q[0] <= nowMs - windowMs) q.shift();\n    if (q.length >= limit) { hits.set(user, q); return false; }\n    q.push(nowMs);\n    hits.set(user, q);\n    return true;\n  };\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "100,500,800,1200";\nconst times = raw.split(",").map(Number);\nconst allow = createLimiter(2, 1000);\nconsole.log(times.map(t => allow("api", t) ? "OK" : "429").join(","));',
            solutionExplanation: 'Rolling timestamp eviction enforces exact sliding-window quotas reliably.'
          },
          mcqs: [
            { q: 'Why do API gateways avoid pushing rejected HTTP 429 timestamps into the sliding-window array?', opts: ['Uses extra string space', 'Recording rejected retries would punish users into never recovering even after real gaps!', 'Breaks JS Map', 'Strict mode'], ans: 1, exp: 'Only count admitted requests inside quota windows.' },
            { q: 'What burst bug affects fixed-window rate limits (e.g. "max 10 req/minute")?', opts: ['User can send 10 at 00:59 and 10 at 01:00 -> 20 requests in 2 seconds!', 'Slows hashing', 'Drops headers', 'Memory leak'], ans: 0, exp: 'Sliding window logs eliminate minute-boundary spikes.' },
            { q: 'Why accept `nowMs` parameter cleanly instead of hardcoding `Date.now()` internally?', opts: ['Avoids calling system clock twice', 'Makes unit tests instantaneous and 100% deterministic without `setTimeout` sleeps', 'Saves heap', 'Browser only'], ans: 1, exp: 'Time injection is a foundational testing best practice.' },
            { q: 'In long-running Node servers tracking millions of IPs, what extra step prevents the `hits` Map from leaking memory forever?', opts: ['Nothing', 'Periodically evict user keys whose timestamp arrays have emptied / aged out (or use Redis TTL!)', 'Use Array', 'Object.freeze'], ans: 1, exp: 'Clean empty entries when all timestamps expire.' },
            { q: 'Which HTTP status code officially signals Rate Limit Exceeded?', opts: ['401', '403', '429 Too Many Requests', '503'], ans: 2, exp: 'RFC 6585 standardized 429 Too Many Requests (paired with `Retry-After`).' }
          ]
        },
        {
          id: 'js-project-capstone',
          title: 'Project 3 (Capstone): Reactive Pub-Sub Store & Middleware Engine',
          chapterTitle: 'Chapter 6: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 14,
          subtopics: ['Reactive State Store (createStore)', 'Subscriber Set & unsubscribe()', 'Middleware dispatch chain', 'Immutable snapshots'],
          shortSummary: 'Build a lightweight Redux/Zustand-style reactive Store with `#private` state, `Set`-managed listeners, and middleware logging.',
          whyImportant: 'Demonstrates every core JavaScript superpower together: closures, Sets, immutability, higher-order middleware, and clean OOP encapsulation.',
          realWorldUse: 'State management libraries (Redux, Zustand), UI event buses, and plugin architectures.',
          explanation: [
            'A minimal store holds current immutable state, `dispatch(action)` updates via pure reducer `(state, action) -> nextState`, and notifies subscribed listeners stored in a `Set` (returning a clean `unsubscribe` function!).',
            'Only notify subscribers when `nextState !== prevState` cleanly avoiding redundant UI re-renders!'
          ],
          howItWorks: 'Middleware wraps `dispatch` via higher-order composition to validate/log actions before reaching reducer.',
          syntax: 'const unsub = store.subscribe(listener);\nunsub(); // deletes listener cleanly from Set',
          keyRules: ['Store listeners inside a `Set` and return an idempotent `() => listeners.delete(fn)` unsubscribe closure.', 'Only notify subscribers when state reference actually changes (`next !== prev`).', 'Keep reducer pure—never mutate existing `state` inside reducer!'],
          commonMistakes: ['Notifying listeners even when reducer returned identical state.', 'Leaving dead un-removed listeners in an array leaking component memory.'],
          terminology: [
            { term: 'Pure Reducer', definition: 'Deterministic `(state, action) => newState` function with zero external side effects or input mutations.' },
            { term: 'Unsubscribe Closure', definition: 'Cleanup function returned by `subscribe()` removing the registered callback cleanly.' }
          ],
          code: 'function createStore(reducer, initialState) {\n  let state = initialState;\n  const listeners = new Set();\n  return {\n    getState: () => state,\n    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },\n    dispatch(action) {\n      const next = reducer(state, action);\n      if (!Object.is(next, state)) {\n        state = next;\n        for (const fn of listeners) fn(state);\n      }\n    }\n  };\n}\nconst delta = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "5");\nconst store = createStore((s, a) => a.type === "ADD" ? { count: s.count + a.n } : s, { count: 10 });\nlet updates = 0;\nconst off = store.subscribe(() => updates++);\nstore.dispatch({ type: "ADD", n: delta });\noff();\nstore.dispatch({ type: "ADD", n: 100 });\nconsole.log("count=" + store.getState().count + " notified=" + updates);',
          expectedOutput: 'count=115 notified=1',
          lineByLine: [
            { line: 'if (!Object.is(next, state))', explanation: 'Skips listener notifications cleanly on no-op actions.' },
            { line: 'return () => listeners.delete(fn);', explanation: 'O(1) Set removal unsubscribe closure.' },
            { line: 'off(); store.dispatch({ type: "ADD", n: 100 });', explanation: 'Updates count to 115 without triggering unsubscribed listener!' }
          ],
          exercise: {
            title: 'Reactive Store Dispatch & Unsubscribe Verification',
            question: 'Modify/run `createStore` dispatching `"INC"` (from stdin count, default `"3"`) and `"NOOP"`, returning `"val=" + finalCount + " calls=" + listenerCalls` (`"val=13 calls=1"` when starting at 10).',
            requirements: ['Only notify subscriber when state reference changes'],
            starterCode: 'function createStore(reducer, init) {\n  let state = init;\n  const subs = new Set();\n  return {\n    getState: () => state,\n    subscribe: (fn) => { subs.add(fn); return () => subs.delete(fn); },\n    dispatch: (act) => {\n      const next = reducer(state, act);\n      if (!Object.is(next, state)) { state = next; for (const fn of subs) fn(state); }\n    }\n  };\n}\nconst add = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "3");\nconst s = createStore((st, a) => a.t === "INC" ? { c: st.c + a.v } : st, { c: 10 });\nlet calls = 0;\ns.subscribe(() => calls++);\ns.dispatch({ t: "INC", v: add });\ns.dispatch({ t: "NOOP" });\nconsole.log("val=" + s.getState().c + " calls=" + calls);',
            hint: 'Notice NOOP returns the exact same `st` reference so Object.is skips notifying!',
            testCases: [
              { input: '3', expectedOutput: 'val=13 calls=1' },
              { input: '10', expectedOutput: 'val=20 calls=1' }
            ],
            solutionCode: 'function createStore(reducer, init) {\n  let state = init;\n  const subs = new Set();\n  return {\n    getState: () => state,\n    subscribe: (fn) => { subs.add(fn); return () => subs.delete(fn); },\n    dispatch: (act) => {\n      const next = reducer(state, act);\n      if (!Object.is(next, state)) { state = next; for (const fn of subs) fn(state); }\n    }\n  };\n}\nconst add = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "3");\nconst s = createStore((st, a) => a.t === "INC" ? { c: st.c + a.v } : st, { c: 10 });\nlet calls = 0;\ns.subscribe(() => calls++);\ns.dispatch({ t: "INC", v: add });\ns.dispatch({ t: "NOOP" });\nconsole.log("val=" + s.getState().c + " calls=" + calls);',
            solutionExplanation: 'Object.is identity check suppresses redundant subscriber notifications on NOOP actions.'
          },
          mcqs: [
            { q: 'Why does `createStore` return an `unsubscribe` closure `() => listeners.delete(fn)` instead of requiring `unsubscribe(fn)`?', opts: ['Saves 1 function', 'Allows React `useEffect(() => store.subscribe(cb), [])` cleanup in one line AND guarantees O(1) Set removal without holding an array!', 'Avoids closures', 'Mutates state'], ans: 1, exp: 'useEffect hooks accept cleanup functions directly.' },
            { q: 'What happens if a reducer mutates `state.count += 1; return state;` instead of returning `{ ...state, count: state.count + 1 }`?', opts: ['Works fine', '`Object.is(next, state)` evaluates `true` (same reference!), so ZERO subscribers ever get notified!', 'Throws TypeError', 'Deletes Set'], ans: 1, exp: 'Immutable updates are mandatory for reference-equality change detection.' },
            { q: 'Why store listeners inside `new Set()` rather than an `Array`?', opts: ['Set automatically prevents duplicate registrations of the same handler and deletes in O(1)', 'Arrays cannot hold functions', 'Set sorts listeners', 'Runs async'], ans: 0, exp: 'Set handles add/delete cleanly in O(1).' },
            { q: 'In `for (const fn of listeners) fn(state)`, what subtle protection does copying `[...listeners]` provide if a listener unsubscribes DURING notification?', opts: ['No difference', 'Prevents iteration skip/mutation surprises while listeners unsubscribe mid-broadcast', 'Doubles notifications', 'Faster CPU'], ans: 1, exp: 'Snapshotting active listeners prevents mid-notify mutation glitches.' },
            { q: 'How do state stores inspect/log every dispatched action cleanly without polluting reducer purity?', opts: ['Put fetch() in reducer', 'Wrap `dispatch` in higher-order middleware (`next => action => { log(action); return next(action); }`)', 'Global variables', 'eval()'], ans: 1, exp: 'Middleware keeps reducers pure and deterministic.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'js-proj-expense-dash',
      title: 'Interactive Expense & Budget Calculator',
      difficulty: 'Beginner',
      overview: 'Build a floating-drift-free Expense Tracker accumulating minor-unit cents cleanly with Map categories and formatted dollar outputs.',
      objectives: ['Prevent binary float rounding bugs using cents', 'Aggregate category sums via Map'],
      requiredConcepts: ['Map', 'Math.round cents', 'toFixed(2)', 'Immutability'],
      steps: [
        'Parse `Category:USD` entries safely converting amounts via `Math.round(Number(usd) * 100)`.',
        'Sum spent cents and per-category totals inside a `Map`.',
        'Compute remaining budget and format fixed cents cleanly with `.toFixed(2)`.'
      ],
      sourceCode: 'const budget = 10000;\nlet spent = 0;\nfor (const amt of [14.5, 40.0, 5.5]) spent += Math.round(amt * 100);\nconsole.log("Spent=$" + (spent / 100).toFixed(2) + " Left=$" + ((budget - spent) / 100).toFixed(2));',
      expectedResult: 'Spent=$60.00 Left=$40.00',
      explanation: 'Eliminates `0.1 + 0.2 !== 0.3` currency bugs in client-side dashboards.',
      extensions: ['Persist serialized JSON safely in `localStorage` inside `try/catch`.', 'Render a live HTML summary widget.'],
      languageLabel: 'JavaScript'
    },
    {
      id: 'js-proj-rate-limiter',
      title: 'Sliding-Window API Rate Limiter',
      difficulty: 'Intermediate',
      overview: 'Implement a burst-proof Sliding-Window Rate Limiter using closures, per-user timestamp `Map`, and injectable test clocks.',
      objectives: ['Prune expired timestamps cleanly', 'Keep core timing injectable and deterministic'],
      requiredConcepts: ['Closures', 'Map', 'Array shift pruning', 'Rate limiting'],
      steps: [
        'Track per-user admitted request timestamp arrays inside a closure `Map`.',
        'Evict timestamps `<= nowMs - windowMs` before evaluating `q.length >= limit`.',
        'Reject over-limit requests without polluting admitted history.'
      ],
      sourceCode: 'function createLimiter(limit, winMs) {\n  const m = new Map();\n  return (u, now) => {\n    const q = m.get(u) ?? [];\n    while (q.length && q[0] <= now - winMs) q.shift();\n    if (q.length >= limit) { m.set(u, q); return false; }\n    q.push(now); m.set(u, q); return true;\n  };\n}\nconst ok = createLimiter(2, 1000);\nconsole.log([ok("u", 100), ok("u", 200), ok("u", 300), ok("u", 1150)].join(","));',
      expectedResult: 'true,true,false,true',
      explanation: 'Real-world Express/Edge Worker middleware architecture.',
      extensions: ['Add automatic stale-user eviction sweeps.', 'Return remaining quota + `Retry-After` milliseconds.'],
      languageLabel: 'JavaScript'
    },
    {
      id: 'js-proj-reactive-store',
      title: 'Reactive Pub-Sub Store & Middleware Engine',
      difficulty: 'Advanced',
      overview: 'Build a minimal Redux/Zustand-style reactive state store featuring pure reducers, `Set`-backed unsubscribe hooks, and `Object.is` bailouts.',
      objectives: ['Combine closures, Sets, immutability, and pure reducers', 'Prevent redundant renders via Object.is checks'],
      requiredConcepts: ['Closures', 'Set', 'Object.is', 'Pure Reducers'],
      steps: [
        'Encapsulate state inside `createStore(reducer, initialState)` closure.',
        'Notify `Set` subscribers ONLY when `!Object.is(nextState, state)`.',
        'Return an O(1) unsubscribe closure for framework teardown.'
      ],
      sourceCode: 'function createStore(r, s){ const subs=new Set(); return { getState:()=>s, subscribe:f=>{subs.add(f); return ()=>subs.delete(f);}, dispatch:a=>{ const n=r(s,a); if(!Object.is(n,s)){s=n; subs.forEach(f=>f(s));} } }; }\nconst st=createStore((s,a)=>a.t==="INC"?{c:s.c+1}:s,{c:0}); let n=0; st.subscribe(()=>n++); st.dispatch({t:"INC"}); st.dispatch({t:"NOOP"}); console.log(st.getState().c+","+n);',
      expectedResult: '1,1',
      explanation: 'Demonstrates clean frontend state architecture used across modern UI libraries.',
      extensions: ['Wrap `dispatch` with time-travel logger middleware.', 'Add selective slice subscriptions (`subscribeSelector`).'],
      languageLabel: 'JavaScript'
    }
  ]
};
