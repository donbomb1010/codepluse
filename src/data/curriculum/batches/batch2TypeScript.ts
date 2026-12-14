import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch2TypeScriptCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('TypeScript', 'js', [
    {
      id: 'ts-m1-foundations',
      title: 'Module 1: Beginner Foundations',
      description: 'TypeScript type-checker architecture, tsconfig strictness, primitives, type inference, annotations, arrays/tuples, and operators.',
      topics: [
        {
          id: 'ts-intro-uses',
          title: 'Introduction to TypeScript, Structural Typing & Type Erasure',
          chapterTitle: 'Chapter 1: TypeScript Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Compile-time type checking', 'Structural vs nominal typing', 'Type erasure on emit', 'Where TS shines'],
          shortSummary: 'TypeScript adds static structural type checking on top of JavaScript and erases all type annotations before runtime.',
          whyImportant: 'Catching renamed API properties and null dereferences at edit/compile time eliminates whole classes of production crashes.',
          realWorldUse: 'React/Next.js frontends, Node/Express REST services, monorepo shared DTO contracts, and SDK libraries.',
          explanation: [
            'TypeScript checks types structurally (`{ id: number }` matches any object having numeric `id`, even without `implements`), then emits clean standard JavaScript with zero runtime type overhead.',
            'Remember: types disappear completely at runtime—always validate external JSON or HTTP inputs at boundaries with runtime checks (`typeof`, Zod).'
          ],
          howItWorks: 'The `tsc` compiler parses AST nodes, resolves types across modules, reports diagnostics, and emits JS without type annotations.',
          syntax: 'function greet(name: string): string {\n  return "Hello " + name;\n}',
          keyRules: ['Types exist ONLY at compile time and are stripped cleanly from emitted JavaScript.', 'Structural typing compares object shapes rather than explicit class inheritance names.', 'Validate external HTTP/JSON inputs at runtime instead of trusting bare `as MyType` assertions.'],
          commonMistakes: ['Assuming `interface User` validates incoming `fetch().json()` payloads automatically at runtime.', 'Using `any` across functions, which disables type checking completely along callers.'],
          terminology: [
            { term: 'Type Erasure', definition: 'Removal of TypeScript interfaces, types, and annotations when emitting runnable JavaScript.' },
            { term: 'Structural Typing', definition: 'Type compatibility checked by member structure/shape rather than declared class name.' }
          ],
          code: 'function banner(lang: string, ver: number): string {\n  return lang + " " + ver;\n}\nconsole.log(banner("TypeScript", 5));',
          expectedOutput: 'TypeScript 5',
          lineByLine: [
            { line: 'function banner(lang: string, ver: number): string', explanation: 'Annotates parameter types and return type checked at compile time.' },
            { line: 'console.log(banner("TypeScript", 5));', explanation: 'Calls typed function and prints formatted string.' }
          ],
          exercise: {
            title: 'Typed Language Tag Formatter',
            question: 'Write typed function `formatTag(name: string, major: number): string` returning `"<name>@v<major>"`, parse `"name,major"` from `stdin` (default `"TypeScript,5"`), and print result.',
            requirements: ['Annotate parameter and return types cleanly', 'Parse name and number from stdin'],
            starterCode: 'function formatTag(name: string, major: number): string {\n  // Return name@vMajor\n  return "";\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "TypeScript,5";\nconst [n, m] = raw.split(",");\nconsole.log(formatTag(n, Number(m)));',
            hint: 'return name + "@v" + major;',
            testCases: [
              { input: 'TypeScript,5', expectedOutput: 'TypeScript@v5' },
              { input: 'Node,22', expectedOutput: 'Node@v22' }
            ],
            solutionCode: 'function formatTag(name: string, major: number): string {\n  return name + "@v" + major;\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "TypeScript,5";\nconst [n, m] = raw.split(",");\nconsole.log(formatTag(n, Number(m)));',
            solutionExplanation: 'Compile-time string/number annotations verify callers while runtime executes clean JS string concatenation.'
          },
          mcqs: [
            { q: 'What happens to TypeScript `interface` declarations in compiled JavaScript output?', opts: ['Converted to runtime classes', 'Completely erased (zero runtime bytes)', 'Stored inside JSON metadata', 'Turned into Proxies'], ans: 1, exp: 'Interfaces are compile-time constructs erased cleanly on JS emit.' },
            { q: 'If `type A = { x: number }` and `type B = { x: number }`, can a `B` value pass into a parameter expecting `A`?', opts: ['No, different type names', 'Yes—TypeScript uses structural typing so identical shapes are compatible', 'Only with extends', 'Only with any'], ans: 1, exp: 'Structural typing inspects member shapes cleanly.' },
            { q: 'Why does `const data = await res.json() as User;` NOT protect against missing backend fields at runtime?', opts: ['as User is a compile-time cast that generates zero runtime validation checks', 'JSON forbids interfaces', 'fetch ignores types', 'Syntax bug'], ans: 0, exp: 'Validate untrusted network data using runtime guards or Zod.' },
            { q: 'Which flag fails builds on implicit `any`, null misuse, and unsafe function checks?', opts: ['--loose', '--strict (strict: true in tsconfig.json)', '--es3', '--noEmitOnly'], ans: 1, exp: '`strict: true` enables `strictNullChecks`, `noImplicitAny`, and `strictFunctionTypes`.' },
            { q: 'What does `typeof` check in runtime expressions vs TypeScript type positions?', opts: ['Same everywhere', 'Runtime JS `typeof x` returns `"string"`/`"object"`; type-level `type T = typeof obj` extracts TS compile-time type!', 'Errors in expressions', 'Runs only in Node'], ans: 1, exp: 'Context (value vs type expression) selects JS runtime vs TS type operator.' }
          ]
        },
        {
          id: 'ts-setup-tsconfig',
          title: 'Compiler Setup, `tsconfig.json`, `strict: true` & Modern ESM',
          chapterTitle: 'Chapter 1: TypeScript Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['tsc --init & tsconfig.json', 'strictNullChecks', 'noUncheckedIndexedAccess', 'Bundler vs NodeNext resolution'],
          shortSummary: 'Configure `tsconfig.json` cleanly with `"strict": true`, `noUncheckedIndexedAccess`, and modern ES module resolution.',
          whyImportant: 'Without `strictNullChecks`, `null` and `undefined` silently inhabit every variable type, letting `.length` null crashes pass compilation!',
          realWorldUse: 'Vite React SPAs (`"moduleResolution": "bundler"`), Node backends (`"moduleResolution": "nodenext"`), and shared monorepo configs.',
          explanation: [
            'Always enable `"strict": true`, `"isolatedModules": true`, and strongly consider `"noUncheckedIndexedAccess": true` (so `arr[i]` produces `T | undefined` rather than pretending every index exists!).',
            'Use `"noEmit": true` when bundlers like Vite/esbuild emit JS and `tsc --noEmit` performs pure CI type checking.'
          ],
          howItWorks: '`tsc` reads nearest `tsconfig.json`, checks all included `.ts`/`.tsx` files cleanly, and enforces compiler strictness rules.',
          syntax: 'const first: string | undefined = items[0];\nconsole.log(first ?? "empty");',
          keyRules: ['Enable `"strict": true` on every new TypeScript project from day one.', 'Add `"noUncheckedIndexedAccess": true` to guard array and dictionary bracket lookups (`obj[k]`).', 'Enable `"skipLibCheck": true` so third-party `.d.ts` files do not stall clean builds.'],
          commonMistakes: ['Setting `"strict": false` and losing null safety (`strictNullChecks`) immediately.', 'Forgetting `"noEmit": true` in Vite/Next projects and accidentally generating duplicate `.js` files beside `.ts`!'],
          terminology: [
            { term: 'strictNullChecks', definition: 'Compiler flag preventing `null` or `undefined` assignment unless explicitly included in a union.' },
            { term: 'noUncheckedIndexedAccess', definition: 'Adds `| undefined` to array `[i]` and record `[key]` reads so bounds checks are enforced.' }
          ],
          code: 'function safeFirst(items: string[]): string {\n  const head: string | undefined = items[0];\n  return head ?? "empty";\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim().split(",") : [];\nconsole.log(safeFirst(inp));',
          expectedOutput: 'empty',
          lineByLine: [
            { line: 'const head: string | undefined = items[0];', explanation: 'Models unchecked array access honestly as possibly undefined.' },
            { line: 'return head ?? "empty";', explanation: 'Provides non-null fallback cleanly using nullish coalescing.' }
          ],
          exercise: {
            title: 'Unchecked Array Access Guard',
            question: 'Read comma items from `stdin` (default `""`), pick index `1` safely with `?? "NONE"`, and log the value.',
            requirements: ['Handle empty or short input arrays without crashing'],
            starterCode: 'function pickSecond(list: string[]): string {\n  // Safely return index 1 or "NONE"\n  return "";\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim().split(",") : [];\nconsole.log(pickSecond(raw));',
            hint: 'return list[1] ?? "NONE";',
            testCases: [
              { input: 'alpha', expectedOutput: 'NONE' },
              { input: 'alpha,beta,gamma', expectedOutput: 'beta' }
            ],
            solutionCode: 'function pickSecond(list: string[]): string {\n  return list[1] ?? "NONE";\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim().split(",") : [];\nconsole.log(pickSecond(raw));',
            solutionExplanation: 'Nullish coalescing catches missing index 1 (`undefined`) cleanly before returning.'
          },
          mcqs: [
            { q: 'Which flag inside `tsconfig.json` adds `| undefined` automatically whenever indexing `arr[i]` or `dict[key]`?', opts: ['noImplicitAny', 'noUncheckedIndexedAccess', 'exactOptionalPropertyTypes', 'allowJs'], ans: 1, exp: 'noUncheckedIndexedAccess exposes out-of-bounds undefined reads cleanly.' },
            { q: 'What happens when Vite handles bundling and you run `tsc --noEmit` in CI?', opts: ['Overwrites Vite output', 'Type-checks all files cleanly and reports errors without emitting `.js` artifacts', 'Deletes node_modules', 'Disables strict mode'], ans: 1, exp: '`tsc --noEmit` performs pure verification alongside fast bundlers.' },
            { q: 'Under `"strictNullChecks": true`, is `const s: string = null;` valid?', opts: ['Yes', 'Compile error: Type `null` is not assignable to type `string`', 'Warning only', 'Becomes undefined'], ans: 1, exp: 'Include `| null` explicitly (`string | null`) when nullable.' },
            { q: 'What does `"isolatedModules": true` warn about for Vite / esbuild / SWC compatibility?', opts: ['Forbids comments', 'Rejects cross-file constructs like `const enum` that single-file transpilers cannot resolve safely', 'Disables interfaces', 'Blocks async'], ans: 1, exp: 'Single-file transpilers transform each file independently.' },
            { q: 'Why include `"verbatimModuleSyntax": true` in modern TypeScript 5+?', opts: ['Forces `import type` syntax cleanly so type-only imports are never accidentally kept as side-effect JS imports', 'Faster loops', 'Adds polyfills', 'Enables decorators'], ans: 0, exp: 'Explicit `import type` guarantees clean tree-shaking and zero runtime circular imports.' }
          ]
        },
        {
          id: 'ts-variables-primitives',
          title: 'Type Inference, `const`/`let`, Primitives & `as const` Literals',
          chapterTitle: 'Chapter 1: TypeScript Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['string, number, boolean, bigint, symbol', 'Type inference vs explicit annotations', 'Literal types & const assertions', 'any vs unknown'],
          shortSummary: 'Let TypeScript infer obvious local variables automatically while reserving explicit types for function boundaries, public APIs, and `as const` literals.',
          whyImportant: '`any` turns off checking everywhere it touches, while `unknown` safely forces narrowing before property access or math.',
          realWorldUse: 'Redux/React action constants (`as const`), safe JSON wrappers (`unknown`), and crisp function signatures.',
          explanation: [
            'Declaring `const mode = "dark"` automatically narrows `mode` to the literal type `"dark"` (not broad `string`), whereas `let mode = "dark"` widens to `string`.',
            'When typing truly dynamic values (`JSON.parse` or `catch (err)`), ALWAYS prefer **`unknown`** instead of **`any`** so TypeScript verifies runtime checks before you call methods!'
          ],
          howItWorks: 'Appending `as const` freezes nested objects/tuples into deeply `readonly` literal types.',
          syntax: 'const roles = ["admin", "user"] as const;\nfunction check(v: unknown): string { return typeof v === "string" ? v : "other"; }',
          keyRules: ['Avoid redundant annotations (`const n: number = 5` -> just `const n = 5`).', 'Always annotate function parameters explicitly (`noImplicitAny`).', 'Reach for `unknown` instead of `any` for untrusted dynamic inputs.'],
          commonMistakes: ['Over-annotating trivial locals (`const flag: boolean = true`).', 'Typing incoming API payloads as `any` and losing autocomplete and null checks downstream.'],
          terminology: [
            { term: 'unknown vs any', definition: '`unknown` requires runtime type narrowing before use; `any` disables all checking unsafely.' },
            { term: 'Literal Type', definition: 'Exact primitive value type such as `"GET"` or `200` rather than broad `string` or `number`.' }
          ],
          code: 'function describeInput(val: unknown): string {\n  if (typeof val === "number") return "num:" + val;\n  if (typeof val === "string") return "str:" + val;\n  return "other";\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "42";\nconsole.log(describeInput(inp));',
          expectedOutput: 'str:42',
          lineByLine: [
            { line: 'val: unknown', explanation: 'Accepts any runtime value safely while forcing typeof checks before operations.' },
            { line: 'if (typeof val === "string")', explanation: 'Narrows `unknown` to `string` cleanly within branch.' }
          ],
          exercise: {
            title: 'Safe Unknown Normalizer',
            question: 'Write `toUpperSafe(v: unknown): string`: if `typeof v === "string"` return trimmed uppercase (`v.trim().toUpperCase()`), else return `"INVALID"`. Test with `stdin` (default `"  hello ts "`).',
            requirements: ['Use `unknown` parameter type', 'Narrow safely with `typeof`'],
            starterCode: 'function toUpperSafe(v: unknown): string {\n  // Check typeof v safely\n  return "";\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin : "  hello ts ";\nconsole.log(toUpperSafe(inp));',
            hint: 'if (typeof v === "string") return v.trim().toUpperCase(); return "INVALID";',
            testCases: [
              { input: '  hello ts ', expectedOutput: 'HELLO TS' },
              { input: 'codepulse', expectedOutput: 'CODEPULSE' }
            ],
            solutionCode: 'function toUpperSafe(v: unknown): string {\n  if (typeof v === "string") return v.trim().toUpperCase();\n  return "INVALID";\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin : "  hello ts ";\nconsole.log(toUpperSafe(inp));',
            solutionExplanation: 'Runtime typeof guard unlocks string methods on `unknown` without bypassing safety.'
          },
          mcqs: [
            { q: 'Why does `unknown` protect codebases far better than `any`?', opts: ['unknown runs faster', 'unknown forbids property access or calls until you narrow it with runtime checks (`typeof`, `instanceof`)', 'unknown strips JS checks', 'any triggers compile error always'], ans: 1, exp: '`unknown` preserves soundness across untrusted boundaries.' },
            { q: 'What type does `const port = 8080;` infer in TypeScript vs `let port = 8080;`?', opts: ['Both infer number', 'const infers literal `8080`; let widens to `number`', 'Both infer 8080', 'const infers any'], ans: 1, exp: 'Immutable primitives narrow cleanly to exact literal types.' },
            { q: 'When is omitting a type annotation GOOD idiomatic TypeScript?', opts: ['Function parameters', 'Trivial initialized variables where TS infers exact type automatically (`const count = 0`)', 'Public interface fields', 'Catch clauses'], ans: 1, exp: 'Let TS infer obvious locals while typing function boundaries explicitly.' },
            { q: 'What does `const DIRS = ["N", "S"] as const;` create?', opts: ['Mutable string[]', 'A readonly tuple `readonly ["N", "S"]` preserving exact string literals', 'A Set', 'Compile error'], ans: 1, exp: '`as const` produces deeply readonly literal types ideal for `typeof DIRS[number]`.' },
            { q: 'What type does `never` represent in TypeScript?', opts: ['Nullable values', 'Values that can NEVER occur (thrown functions, infinite loops, or exhaustive switch defaults)', 'Same as void', 'Empty arrays'], ans: 1, exp: 'Functions that always throw return `never`; functions returning nothing return `void`.' }
          ]
        },
        {
          id: 'ts-conversion-casting',
          title: 'Type Assertions (`as`), `satisfies` (TS 4.9+) & Runtime Parsing',
          chapterTitle: 'Chapter 1: TypeScript Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['`as` assertions vs runtime conversion', '`satisfies` preserving literal keys', 'Avoiding `!` non-null assertions', 'Safe Number / Boolean parsing'],
          shortSummary: 'Use `satisfies` to validate object types without widening away exact keys, and reserve runtime constructors (`Number()`) for real value conversion.',
          whyImportant: 'Writing `"42" as unknown as number` crashes math later because `as` NEVER converts strings to numbers at runtime—unlike Python/C casts!',
          realWorldUse: 'Typed color/route theme maps (`satisfies Record<string, Hex>`), validating `.env` numeric ports cleanly.',
          explanation: [
            'Critical distinction: TypeScript `x as number` ONLY silences the compiler (`tsc`)—it generates ZERO runtime conversion! Always convert values with `Number(s)`, `String(n)`, or custom parsers first.',
            'TypeScript 4.9+ **`satisfies`** checks that an object matches a contract while keeping specific autocomplete keys intact (`palette.red.toUpperCase()` instead of losing property existence under broad `Record<string, string>`!).'
          ],
          howItWorks: '`satisfies TargetType` checks constraints statically and preserves the narrower inferred literal type of the expression.',
          syntax: 'const n = Number(raw); // runtime cast\nconst palette = { primary: "#2563eb" };',
          keyRules: ['NEVER use `x as TargetType` thinking it converts types at runtime.', 'Avoid double-escape casts (`x as unknown as Y`) except tightly tested adapter boundaries.', 'Avoid non-null postfix `!` (`el!.value`)—prefer proper null guards `if (!el) return;`.'],
          commonMistakes: ['Writing `const id = req.params.id as unknown as number` (`typeof id` is STILL `"string"` at runtime!).', 'Over-typing `const cfg: Record<string, string> = { port: "80" }` and losing literal `cfg.port` checking (`satisfies` fixes it cleanly!).'],
          terminology: [
            { term: 'satisfies Operator (TS 4.9+)', definition: 'Verifies an expression conforms to a type WITHOUT widening its specific inferred literal shape.' },
            { term: 'Type Assertion (as)', definition: 'Compile-time override telling TS to trust your stated type; emits zero JavaScript code.' }
          ],
          code: 'function parsePort(raw: string, fallback: number): number {\n  const n = Number(raw);\n  if (!Number.isInteger(n) || n <= 0 || n > 65535) return fallback;\n  return n;\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "3000";\nconsole.log(parsePort(inp, 8080));',
          expectedOutput: '3000',
          lineByLine: [
            { line: 'const n = Number(raw);', explanation: 'Executes actual JS runtime parsing into numeric representation.' },
            { line: 'Number.isInteger(n) && n > 0 && n <= 65535', explanation: 'Guards NaN and invalid port bounds cleanly.' }
          ],
          exercise: {
            title: 'Validated Port Parser',
            question: 'Write `safePort(raw: string): number` converting `raw` cleanly with `Number(raw)`, returning `8080` whenever `!Number.isInteger(n) || n < 1 || n > 65535`. Test with `stdin` (default `"abc"`).',
            requirements: ['Use Number() runtime conversion + Number.isInteger validation'],
            starterCode: 'function safePort(raw: string): number {\n  // Parse integer port or default to 8080\n  return 8080;\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "abc";\nconsole.log(safePort(raw));',
            hint: 'const n = Number(raw); return Number.isInteger(n) && n >= 1 && n <= 65535 ? n : 8080;',
            testCases: [
              { input: 'abc', expectedOutput: '8080' },
              { input: '5432', expectedOutput: '5432' }
            ],
            solutionCode: 'function safePort(raw: string): number {\n  const n = Number(raw);\n  if (Number.isInteger(n) && n >= 1 && n <= 65535) return n;\n  return 8080;\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "abc";\nconsole.log(safePort(raw));',
            solutionExplanation: 'Validates both integer parse and TCP range bounds rather than relying on unchecked `as number` casts.'
          },
          mcqs: [
            { q: 'Does `const total = "12" as unknown as number; total + 8;` evaluate to `20` at runtime?', opts: ['Yes, 20', 'No—TypeScript erases `as` casts so runtime computes `"12" + 8 = "128"`!', 'Throws TypeError', 'Returns NaN'], ans: 1, exp: 'Type assertions affect compilation only; use `Number("12")` for runtime conversion.' },
            { q: 'Why does `const theme = { blue: "#2563eb" } satisfies Record<string, string>` beat `: Record<string, string>`?', opts: ['Runs faster', 'Preserves exact keys so `theme.blue` stays autocomplete-checked (`string`) rather than forcing nullable `Record` lookup', 'Makes keys mutable', 'Prevents freezing'], ans: 1, exp: '`satisfies` validates shape without discarding specific literal knowledge.' },
            { q: 'Why avoid postfix non-null assertion `document.getElementById("root")!` in production code?', opts: ['Slower DOM search', 'Silences TS without runtime check—causing null dereference crash if the element is absent!', 'Forbidden in React', 'Deprecated in JS'], ans: 1, exp: 'Check `if (!el) throw new Error(...)` explicitly instead.' },
            { q: 'What bug hits `Number("")` in JavaScript/TypeScript validation if unchecked?', opts: ['Returns NaN', 'Returns `0` cleanly—so check `raw.trim().length > 0` before calling `Number(raw)`!', 'Throws Error', 'Returns null'], ans: 1, exp: '`Number("   ")` silently becomes `0`; check non-empty strings first.' },
            { q: 'Which JSX syntax breaks `<number>val` angle-bracket casts in `.tsx` files?', opts: ['as operator', 'Angle brackets `<T>` conflict with JSX tags, so ALWAYS use `val as T` syntax cleanly', 'satisfies', 'typeof'], ans: 1, exp: '`val as Type` works identically in `.ts` and `.tsx`.' }
          ]
        },
        {
          id: 'ts-arrays-tuples-enums',
          title: 'Typed Arrays, Readonly Tuples & Const-Object Maps vs Enums',
          chapterTitle: 'Chapter 1: TypeScript Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['string[] vs Array<string>', 'readonly & fixed Tuples [string, number]', 'String union vs TS enum', 'Object.freeze + as const pattern'],
          shortSummary: 'Choose crisp readonly tuples, typed arrays, and zero-overhead `as const` union objects over legacy TypeScript `enum` quirks.',
          whyImportant: 'Numeric TS `enum` generates extra IIFE JS code and allows arbitrary numbers (`0`..`99`) cleanly unless string unions or `as const` objects are used!',
          realWorldUse: 'React custom hook return tuples (`[state, setState]`), HTTP status maps, and immutable Redux slices.',
          explanation: [
            'Tuples `[string, number]` lock both exact length and per-position types—especially useful for `[value, error]` results or hook returns (`readonly [boolean, () => void]`).',
            'Modern TypeScript favors zero-overhead **`as const` objects** plus key/value unions (`"pending" | "paid" | "failed"`) over runtime `enum` unless maintaining legacy codebases.'
          ],
          howItWorks: '`readonly string[]` prevents accidental `.push()`/`.sort()` mutations in pure helper functions.',
          syntax: 'function pair(name: string, score: number): [string, number] {\n  return [name, score];\n}',
          keyRules: ['Mark input array parameters `readonly T[]` when functions should not mutate them.', 'Prefer union types (`"idle" | "loading" | "done"`) or `as const` objects over TS numeric `enum`s.', 'Remember `.push()` on non-readonly tuples bypasses fixed-length tuple assumptions unless marked `readonly [...]`.'],
          commonMistakes: ['Passing a numeric TS `enum` value like `Role.Admin` (`0`) thinking arbitrary number `999` fails in older TS checks—string unions are far stricter!', 'Calling `.sort()` directly inside React render on a prop array instead of `[...arr].sort()` or `.toSorted()`.'],
          terminology: [
            { term: 'Tuple Type', definition: 'Fixed-length array type specifying exact types at each index (`[number, string]`).' },
            { term: 'Readonly Array', definition: 'Array interface (`readonly T[]`) omitting mutating methods (`.push`, `.pop`, `.sort`) at compile time.' }
          ],
          code: 'function sumScores(nums: readonly number[]): number {\n  return nums.reduce((a, b) => a + b, 0);\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim().split(",").map(Number) : [10, 20, 30];\nconsole.log(sumScores(inp));',
          expectedOutput: '60',
          lineByLine: [
            { line: 'nums: readonly number[]', explanation: 'Documents and enforces zero-mutation guarantee cleanly at compile time.' },
            { line: 'nums.reduce((a, b) => a + b, 0)', explanation: 'Aggregates read-only numeric values cleanly.' }
          ],
          exercise: {
            title: 'Immutable Pair Formatter & Status Union',
            question: 'Write `formatEntry(name: string, pts: number): string` taking `[name, pts]` tuple input from comma `stdin` (default `"Ada,98"`) and returning `"Ada=98"`.',
            requirements: ['Use tuple/typed helper cleanly without mutating array inputs'],
            starterCode: 'function formatEntry(name: string, pts: number): string {\n  // Format name=pts\n  return "";\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "Ada,98";\nconst parts = raw.split(",");\nconsole.log(formatEntry(parts[0], Number(parts[1])));',
            hint: 'return name + "=" + pts;',
            testCases: [
              { input: 'Ada,98', expectedOutput: 'Ada=98' },
              { input: 'Kai,75', expectedOutput: 'Kai=75' }
            ],
            solutionCode: 'function formatEntry(name: string, pts: number): string {\n  return name + "=" + pts;\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "Ada,98";\nconst parts = raw.split(",");\nconsole.log(formatEntry(parts[0], Number(parts[1])));',
            solutionExplanation: 'Explicit parameter types guarantee clean tuple argument positions cleanly.'
          },
          mcqs: [
            { q: 'Why mark pure utility array inputs as `items: readonly T[]` instead of `T[]`?', opts: ['Saves heap memory', 'Prevents accidental `.push()`, `.pop()`, or in-place `.sort()` mutations on caller arrays at compile time', 'Turns array into Set', 'Required by Vite'], ans: 1, exp: 'Compile-time `readonly` guards enforce immutability across callers cleanly.' },
            { q: 'Why do many modern TS teams prefer `"ok" | "err"` unions or `as const` objects over `enum Status { Ok, Err }`?', opts: ['Enums throw in Node 22', 'Unions emit zero JS runtime boilerplate, support tree-shaking cleanly, and fail in `isolatedModules` less often than `const enum`', 'Enums cannot be strings', 'Unions mutate arrays'], ans: 1, exp: 'Unions + `as const` maps give full safety with 0 extra runtime bundle weight.' },
            { q: 'Does a regular `readonly string[]` accept passing a mutable `string[]` argument?', opts: ['No, invariant', 'Yes—mutable `string[]` is a valid subtype of `readonly string[]`!', 'Only empty array', 'Throws'], ans: 1, exp: 'Functions accepting `readonly` inputs safely work for BOTH mutable and readonly caller arrays.' },
            { q: 'What is a labeled tuple `[id: number, label: string]` used for in TypeScript 4+?', opts: ['Sets object keys', 'Adds IDE hover parameter clarity inside return tuples without runtime cost', 'Forces strict equality', 'Creates Map'], ans: 1, exp: 'Tuple element labels improve IDE ergonomics cleanly.' },
            { q: 'Which quirk makes `tuple.push("extra")` dangerous on non-readonly TS tuples `[string, number]`?', opts: ['Throws syntax error', 'TypeScript historically permits `.push()` on mutable tuples—use `readonly [string, number]` to lock length!', 'Mutates element 0', 'Deletes element 1'], ans: 1, exp: '`readonly` tuples disallow mutating length cleanly.' }
          ]
        },
        {
          id: 'ts-control-functions',
          title: 'Typed Functions, Optional/Default Params, Overloads & Callbacks',
          chapterTitle: 'Chapter 2: Control Flow & Typed Functions',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['Explicit parameter & return types', 'Optional `p?: T` vs default `= v`', 'Function type signatures `(a: number) => string`', 'Overload signatures'],
          shortSummary: 'Design self-documenting typed functions with explicit return contracts, optional parameters, typed callbacks, and clean overload guards.',
          whyImportant: 'Omitting explicit return types on exported functions lets an accidental early `return;` widen the inferred type silently across downstream files!',
          realWorldUse: 'Event callbacks (`onChange: (val: string) => void`), REST service methods, and flexible formatters.',
          explanation: [
            'Give every parameter an explicit type, and add an explicit return type on public helpers so unintended returns fail at the function itself rather than confusing distant call sites.',
            'Prefer union parameters (`id: string | number`) over verbose function overloads whenever the return type does NOT depend conditionally on the input type!'
          ],
          howItWorks: 'Optional parameters `tag?: string` behave identically to `tag: string | undefined` and must follow required parameters.',
          syntax: 'function applyDiscount(price: number, pct?: number): number {\n  return price - Math.round((price * (pct ?? 0)) / 100);\n}',
          keyRules: ['Place optional (`?`) and default parameters AFTER required parameters.', 'Prefer simple union params (`x: string | number`) over multi-overload stacks when possible.', 'Type callback params clearly as `(item: T) => boolean` rather than vague `Function`.'],
          commonMistakes: ['Writing `(cb: Function)` which skips argument and return checking identically to `any`!', 'Writing overloaded declarations BEFORE checking if a single union return type handles all callers cleanly.'],
          terminology: [
            { term: 'Function Signature Type', definition: 'Callable type annotation `(param: A) => B` verifying argument and return types.' },
            { term: 'Overload Signature', definition: 'Multiple public call signatures backed by one compatible implementation signature.' }
          ],
          code: 'function applyDiscount(price: number, pct: number = 10): number {\n  return price - Math.round((price * pct) / 100);\n}\nconst inp = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "200");\nconsole.log(applyDiscount(inp));',
          expectedOutput: '180',
          lineByLine: [
            { line: 'pct: number = 10', explanation: 'Optional parameter defaults smoothly to 10 when caller passes only price.' },
            { line: '): number', explanation: 'Locks return contract to numeric result.' }
          ],
          exercise: {
            title: 'Typed Discount & Callback Transformer',
            question: 'Write `applyRate(amount: number, rate?: number): number` multiplying `amount` by `rate ?? 1` rounded via `Math.round`, parse `"amount,rate"` from `stdin` (default `"100,2"`), and print result.',
            requirements: ['Use optional numeric parameter cleanly with `?? 1`'],
            starterCode: 'function applyRate(amount: number, rate?: number): number {\n  // Return Math.round(amount * (rate ?? 1))\n  return 0;\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "100,2";\nconst [a, r] = raw.split(",");\nconsole.log(applyRate(Number(a), r ? Number(r) : undefined));',
            hint: 'return Math.round(amount * (rate ?? 1));',
            testCases: [
              { input: '100,2', expectedOutput: '200' },
              { input: '55', expectedOutput: '55' }
            ],
            solutionCode: 'function applyRate(amount: number, rate?: number): number {\n  return Math.round(amount * (rate ?? 1));\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "100,2";\nconst [a, r] = raw.split(",");\nconsole.log(applyRate(Number(a), r ? Number(r) : undefined));',
            solutionExplanation: 'Optional `rate?: number` defaults cleanly to `1` via nullish coalescing when omitted.'
          },
          mcqs: [
            { q: 'Why reject the built-in `Function` type on callback parameters (`cb: Function`)?', opts: ['Deprecated syntax', '`Function` accepts ANY arguments and returns `any`—always write exact signatures like `(x: number) => string`', 'Fails in browsers', 'Blocks arrow functions'], ans: 1, exp: 'Specific arrow function types keep parameter and return checking intact.' },
            { q: 'What is valid parameter ordering in TypeScript functions?', opts: ['Optional param before required param', 'Required params first, then optional (`?`) or default params, then `...rest` params', 'Rest param anywhere', 'Defaults first'], ans: 1, exp: 'TS/JS expects optional/default/rest parameters after required positional parameters.' },
            { q: 'Why explicitly annotate the return type on exported library functions?', opts: ['Faster V8 compile', 'Surfaces accidental wrong-type early returns at the definition line rather than breaking callers elsewhere', 'Required by strictNullChecks', 'Emits JS JSDoc'], ans: 1, exp: 'Explicit boundary returns act as compile-time unit tests on every return branch.' },
            { q: 'In TypeScript, what does `(x: string) => void` allow when passed a callback `() => number`?', opts: ['Compile error', 'Allowed cleanly—callbacks returning extra ignored values safely satisfy `=> void` (ideal for `.forEach`)', 'Turns number to undefined', 'Syntax error'], ans: 1, exp: '`=> void` means "caller ignores the return value" cleanly.' },
            { q: 'When writing overloaded signatures, is the final implementation signature callable directly by external callers?', opts: ['Yes', 'No—callers ONLY see the public overload signatures above the implementation', 'Only with `as`', 'Runs slower'], ans: 1, exp: 'External callers must match one of the declared overload signatures.' }
          ]
        },
        {
          id: 'ts-hello',
          title: 'TypeScript Syntax, Comments, Docstrings & First Typed Program',
          chapterTitle: 'Chapter 1: TypeScript Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          subtopics: ['TS syntax rules vs JS', 'TSDoc /** @param */ comments', 'Automatic semicolon insertion', 'Running via tsx / Node 22'],
          shortSummary: 'Write valid TypeScript syntax with TSDoc comments cleanly and run `.ts` files locally.',
          whyImportant: 'TSDoc comments drive live IDE hover tooltips across teams with zero runtime cost.',
          realWorldUse: 'SDK documentation, team style consistency, and clean `.ts` CLI entry scripts.',
          explanation: [
            'TypeScript extends JS syntax seamlessly: use 2-space indents, consistent semicolons, and `/** ... */` TSDoc blocks on exported functions.',
            'Tooling like `tsx`, Vite, and Node 22 `--experimental-strip-types` execute clean TypeScript fast without manual `tsc` watch steps.'
          ],
          howItWorks: 'Comments and static annotations strip cleanly during emit.',
          syntax: '/** Returns greeting banner. */\nfunction hi(who: string): string { return "Hi " + who; }',
          keyRules: ['Keep TSDoc focused on intent and preconditions rather than restating obvious types.', 'Place opening `{` on the declaration line.', 'Use strict ES imports cleanly across modules.'],
          commonMistakes: ['Writing JS-style untyped globals inside `.ts` files.', 'Duplicating `@param {string}` JSDoc types already visible in TS annotations.'],
          terminology: [{ term: 'TSDoc', definition: 'Markdown/JSDoc comment standard powering IDE tooltips for TypeScript APIs.' }],
          code: 'function welcome(target: string): string {\n  return "Welcome " + target;\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "TS";\nconsole.log(welcome(inp));',
          expectedOutput: 'Welcome TS',
          lineByLine: [{ line: 'function welcome(target: string): string', explanation: 'Minimal idiomatic typed entry function.' }],
          exercise: {
            title: 'Typed Hello World Banner',
            question: 'Read `who` from `stdin` (default `"World"`) and log `"Hello " + who + " from TS"` via a typed function `greet(who: string): string`.',
            requirements: ['Annotate parameter string and return string'],
            starterCode: 'function greet(who: string): string {\n  // Return formatted greeting\n  return "";\n}\nconst who = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "World";\nconsole.log(greet(who));',
            hint: 'return "Hello " + who + " from TS";',
            testCases: [{ input: 'World', expectedOutput: 'Hello World from TS' }, { input: 'Ada', expectedOutput: 'Hello Ada from TS' }],
            solutionCode: 'function greet(who: string): string {\n  return "Hello " + who + " from TS";\n}\nconst who = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "World";\nconsole.log(greet(who));',
            solutionExplanation: 'Simple typed function demonstrates signature verification and clean output.'
          },
          mcqs: [
            { q: 'Why omit `{string}` inside `@param {string} name` comments inside `.ts` files?', opts: ['Syntax error', 'TS already declares `name: string` in the signature—duplicating types in comments goes stale!', 'Slower tsc', 'Forbidden by ESLint'], ans: 1, exp: 'TSDoc pairs cleanly with native TypeScript parameter types.' },
            { q: 'Which CLI utility runs `.ts` scripts immediately without writing `.js` build folders?', opts: ['npx tsx script.ts', 'node script.html', 'tsc --zip', 'npm start only'], ans: 0, exp: '`tsx` (powered by esbuild) runs `.ts` files instantly.' },
            { q: 'Does adding 50 lines of TSDoc comments enlarge production minified `.js` bundles?', opts: ['Yes', 'No—Vite/esbuild/tsc strip comments in minified production bundles', 'Only in Node', 'Only strings'], ans: 1, exp: 'Zero runtime cost.' },
            { q: 'Which file extension enables JSX React syntax alongside TypeScript checking?', opts: ['.ts', '.tsx', '.jsx only', '.dts'], ans: 1, exp: 'Use `.tsx` whenever a file renders JSX.' },
            { q: 'What enforces consistent semicolons and spacing across a TypeScript team automatically?', opts: ['tsc --format', 'Prettier / ESLint Stylistic', 'Node strict', 'tsconfig.json spaces'], ans: 1, exp: 'Formatting belongs in Prettier/ESLint; type-checking belongs in `tsc`.' }
          ]
        },
        {
          id: 'ts-io-operators',
          title: 'Typed Operators, Nullish Coalescing (`??`), `?.` & Safe Input Handling',
          chapterTitle: 'Chapter 1: TypeScript Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Nullish ?? narrowing', 'Optional chaining ?. type collapse', 'Strict === & !== checks', 'Logical assignment ??='],
          shortSummary: 'Use `??` and `?.` to narrow nullable TypeScript expressions cleanly into guaranteed non-null values.',
          whyImportant: 'Under `strictNullChecks`, `user?.name ?? "Guest"` narrows `string | undefined` smoothly into exact `string` in one expression!',
          realWorldUse: 'Safe nested config reads (`cfg.db?.port ?? 5432`) and optional React callback invocations (`onSave?.()`).',
          explanation: [
            'Notice how TypeScript integrates with ES2020 operators: writing `cfg?.retries ?? 3` turns `number | undefined` cleanly into `number`!',
            'Wait: under `strict: true`, comparing disjoint literal types like `"a" === 1` immediately flags `"This comparison appears to be unintentional"` at compile time!'
          ],
          howItWorks: 'TypeScript control-flow narrows out `null` and `undefined` after `??` fallbacks or `if (x != null)` checks.',
          syntax: 'const port = cfg?.port ?? 8080;',
          keyRules: ['Use `??` instead of `||` when `0`, `false`, or `""` are valid typed numbers/booleans/strings.', 'Prefer `x != null` over `x !== undefined` if BOTH `null` and `undefined` need filtering together.', 'Never silence missing checks with `x!`.'],
          commonMistakes: ['Writing `retries || 3` when `retries: number = 0` (`0` gets silently erased to `3`!).', 'Comparing completely unrelated types without realizing TS stops `===` bugs early.'],
          terminology: [{ term: 'Nullish Narrowing', definition: 'Eliminating `null | undefined` from a union via `??`, `!= null`, or optional guards.' }],
          code: 'function resolvePort(port: number | null | undefined): number {\n  return port ?? 8080;\n}\nconsole.log(resolvePort(0), resolvePort(null));',
          expectedOutput: '0 8080',
          lineByLine: [{ line: 'return port ?? 8080;', explanation: 'Narrows `number | null | undefined` cleanly to `number` preserving `0`.' }],
          exercise: {
            title: 'Nullable Config Coalescer',
            question: 'Write `pickLimit(raw: string): number`: parse integer when non-empty else pass `null` into `val ?? 25` so `"0"` yields `0` and `""` yields `25`.',
            requirements: ['Preserve zero cleanly via nullish coalescing ??'],
            starterCode: 'function pickLimit(v: number | null): number {\n  return v ?? 25;\n}\nconst raw = (typeof stdin === "string") ? stdin.trim() : "";\nconst num = raw.length ? Number(raw) : null;\nconsole.log(pickLimit(num));',
            hint: 'Ensure `v ?? 25` handles null without overwriting `0`.',
            testCases: [{ input: '0', expectedOutput: '0' }, { input: '', expectedOutput: '25' }],
            solutionCode: 'function pickLimit(v: number | null): number {\n  return v ?? 25;\n}\nconst raw = (typeof stdin === "string") ? stdin.trim() : "";\nconst num = raw.length ? Number(raw) : null;\nconsole.log(pickLimit(num));',
            solutionExplanation: 'Preserves numeric `0` cleanly while replacing `null` with `25`.'
          },
          mcqs: [
            { q: 'What exact TypeScript return type is inferred from `(x: string | undefined) => x?.trim() ?? "na"`?', opts: ['string | undefined', 'string', 'unknown', 'any'], ans: 1, exp: '`?? "na"` guarantees non-null `string` output.' },
            { q: 'Why does `if (x != null)` narrow BOTH `null` and `undefined` cleanly even if linters warn on `==`?', opts: ['Browser quirk', '`!= null` is the universally recognized exception testing both nullish values concisely', 'Coerces 0', 'Fails strict mode'], ans: 1, exp: '`x != null` leaves `0`, `false`, and `""` untouched!' },
            { q: 'What compile error fires if you compare `const a: "ok" = "ok"; if (a === "fail") {}`?', opts: ['None', 'TypeScript flags impossible comparison (`"ok"` and `"fail"` have zero overlap!)', 'Runtime warning', 'Coerces to false silently'], ans: 1, exp: 'TS catches impossible branch conditions before runtime.' },
            { q: 'When invoking an optional prop `props.onClose?.()`, what happens if `onClose` is `undefined`?', opts: ['Throws TypeError', 'Safely evaluates to `undefined` without calling anything', 'Logs warning', 'Compile error'], ans: 1, exp: 'Optional call short-circuits cleanly.' },
            { q: 'Does `a ??= b` modify `a` if `a` currently holds `false`?', opts: ['Yes, sets b', 'No—nullish assignment writes ONLY when `a` is `null` or `undefined`', 'Throws', 'Converts to number'], ans: 1, exp: '`??=` honors `false`, `0`, and `""` safely.' }
          ]
        },
        {
          id: 'ts-strings-literals',
          title: 'Strings, Template Functions & Strict Literal Validation',
          chapterTitle: 'Chapter 1: TypeScript Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['string methods & trim/replaceAll', 'Typed literal prefixes', 'Template interpolation safety', 'String indexing under strict'],
          shortSummary: 'Work cleanly with typed strings, immutable formatting methods, and compile-time-safe prefix/suffix checks.',
          whyImportant: 'Under `noUncheckedIndexedAccess`, `str[0]` can be `undefined` on empty strings—guard length cleanly or use `.charAt(0)` / `.at(0)`.',
          realWorldUse: 'Slug formatting, SKU code normalization, and log masking.',
          explanation: [
            'Strings in TS are immutable UTF-16 values. Always trim and normalize untrusted strings before parsing numbers or comparing case-insensitively.',
            'Remember `s[0]` returns `string | undefined` under strict array bounds indexing—prefer explicit `if (!s)` guards before slicing.'
          ],
          howItWorks: 'All string methods return new typed strings cleanly.',
          syntax: 'function cleanTag(s: string): string { return s.trim().toLowerCase(); }',
          keyRules: ['Check empty strings cleanly (`if (!s.trim())`).', 'Use `.replaceAll()` for multi-match replacements.', 'Use `as const` or union literals for fixed string enums.'],
          commonMistakes: ['Writing `s[0].toUpperCase()` without checking empty string `""` (`Cannot read properties of undefined`!).'],
          terminology: [{ term: 'Empty-String Guard', definition: 'Checking `s.length > 0` before indexing `s[0]` or calling `.toUpperCase()`.' }],
          code: 'function capitalize(s: string): string {\n  const t = s.trim();\n  return t.length ? t[0].toUpperCase() + t.slice(1).toLowerCase() : "";\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin : "tYPEscript";\nconsole.log(capitalize(inp));',
          expectedOutput: 'Typescript',
          lineByLine: [{ line: 't.length ? t[0].toUpperCase() + ... : ""', explanation: 'Guards empty string so `t[0]` is never `undefined`.' }],
          exercise: {
            title: 'Typed Email Masker Helper',
            question: 'Mask local prefix keeping first char + `"***@"` + domain (`"ada@dev.io"` -> `"a***@dev.io"`). Return `"INVALID"` if `"@"` missing. Test with `stdin` (default `"ada@dev.io"`).',
            requirements: ['Guard missing @ cleanly without assuming non-empty slices'],
            starterCode: 'function maskEmail(email: string): string {\n  // Return a***@domain or INVALID\n  return "";\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "ada@dev.io";\nconsole.log(maskEmail(inp));',
            hint: 'const idx = email.indexOf("@"); if (idx <= 0) return "INVALID"; return email[0] + "***" + email.slice(idx);',
            testCases: [{ input: 'ada@dev.io', expectedOutput: 'a***@dev.io' }, { input: 'bad', expectedOutput: 'INVALID' }],
            solutionCode: 'function maskEmail(email: string): string {\n  const idx = email.indexOf("@");\n  if (idx <= 0) return "INVALID";\n  return email[0] + "***" + email.slice(idx);\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "ada@dev.io";\nconsole.log(maskEmail(inp));',
            solutionExplanation: 'Guarding `idx <= 0` handles both missing `@` and `@domain` safely.'
          },
          mcqs: [
            { q: 'Why guard `s.length > 0` before running `s[0].toUpperCase()`?', opts: ['Faster code', '`""[0]` returns `undefined`, crashing `.toUpperCase()` with TypeError at runtime!', 'UTF-8 conversion', 'Semicolon issue'], ans: 1, exp: 'Empty strings return `undefined` on index access.' },
            { q: 'What does `const s = "a-b-c"; s.replaceAll("-", "_")` output?', opts: ['"a_b-c"', '"a_b_c"', '"abc"', 'SyntaxError'], ans: 1, exp: '`.replaceAll` replaces every literal occurrence.' },
            { q: 'What `lib` target in `tsconfig.json` unlocks ES2021 `.replaceAll()` without TS compile errors?', opts: ['ES5', 'ES2021 or newer (`"lib": ["ES2022", "DOM"]`)', 'CommonJS', 'strict: false'], ans: 1, exp: 'Ensure `target`/`lib` includes ES2021+ methods cleanly.' },
            { q: 'How do you narrow `str: string` into a valid `HttpMethod` union safely?', opts: ['str as HttpMethod', 'Write a guard `if (str === "GET" || str === "POST")` before returning `HttpMethod`', 'Number(str)', 'any cast'], ans: 1, exp: 'Explicit runtime literal checks prove union membership cleanly.' },
            { q: 'What does `"ts".padStart(4, "0")` return?', opts: ['"ts00"', '"00ts"', '"ts"', '"0000ts"'], ans: 1, exp: 'Pads leading zero characters up to length 4.' }
          ]
        }
      ]
    },
    {
      id: 'ts-m2-core',
      title: 'Module 2: Interfaces, Type Aliases, Unions & Narrowing',
      description: 'Interfaces vs type aliases, union/intersection types, discriminated unions, exhaustive never checks, and runtime type guards.',
      topics: [
        {
          id: 'ts-interfaces',
          title: 'Interfaces vs Type Aliases (`interface` vs `type`)',
          chapterTitle: 'Chapter 2: Interfaces & Type Modeling',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Object contracts & optional fields', 'readonly modifiers', 'Extending & declaration merging', 'When to choose type vs interface'],
          shortSummary: 'Define object shapes with `interface` (`extends`, class `implements`) and model unions, tuples, or mapped types cleanly with `type`.',
          whyImportant: 'Interfaces cannot represent unions (`"ok" | "err"`) directly, while clean interfaces support clear `extends` hierarchies and declaration merging for libraries.',
          realWorldUse: 'React component `Props` contracts, REST response models, and service repository interfaces.',
          explanation: [
            'Both `interface User { id: number; }` and `type User = { id: number; }` define structural contracts with `readonly` and optional (`?`) properties.',
            'Choose **`interface`** for extensible object models and OOP contracts; choose **`type`** whenever you need unions (`A | B`), intersections (`A & B`), tuples, or mapped utility transformations.'
          ],
          howItWorks: 'Both `interface` and `type` evaporate completely during JavaScript compilation.',
          syntax: 'interface Entity {\n  readonly id: number;\n  tag?: string;\n}',
          keyRules: ['Mark invariant identifiers `readonly` to stop accidental downstream mutations.', 'Remember `prop?: string` allows omission OR `undefined`.', 'Use `type` for unions/intersections and `interface` for extensible object contracts cleanly and consistently.'],
          commonMistakes: ['Writing an optional field `email?: string` and calling `.toLowerCase()` without guarding `undefined`!', 'Forgetting `readonly id` on domain models allowing UI mutations cleanly.'],
          terminology: [
            { term: 'Declaration Merging', definition: 'Automatic combining of two identically named `interface` declarations in the same scope.' },
            { term: 'Optional Property (?)', definition: 'Member allowed to be omitted or hold `undefined`.' }
          ],
          code: 'interface ServiceInfo {\n  readonly name: string;\n  replicas?: number;\n}\nfunction formatSvc(s: ServiceInfo): string {\n  return s.name + " x" + (s.replicas ?? 1);\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "auth";\nconsole.log(formatSvc({ name: inp }));',
          expectedOutput: 'auth x1',
          lineByLine: [
            { line: 'readonly name: string;', explanation: 'Locks service name against mutation.' },
            { line: 's.replicas ?? 1', explanation: 'Defaults optional `replicas?: number` cleanly to `1`.' }
          ],
          exercise: {
            title: 'Typed Service Descriptor Formatter',
            question: 'Define `interface EnvCfg { readonly host: string; port?: number; }`, implement `fmtCfg(c: EnvCfg): string` returning `"<host>:<port ?? 8080>"`, and run on `host` from `stdin` (default `"api.local"`).',
            requirements: ['Use interface with readonly and optional property cleanly'],
            starterCode: 'interface EnvCfg {\n  readonly host: string;\n  port?: number;\n}\nfunction fmtCfg(c: EnvCfg): string {\n  // Return host:(port ?? 8080)\n  return "";\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "api.local";\nconsole.log(fmtCfg({ host: inp }));',
            hint: 'return c.host + ":" + (c.port ?? 8080);',
            testCases: [
              { input: 'api.local', expectedOutput: 'api.local:8080' },
              { input: 'db.prod', expectedOutput: 'db.prod:8080' }
            ],
            solutionCode: 'interface EnvCfg {\n  readonly host: string;\n  port?: number;\n}\nfunction fmtCfg(c: EnvCfg): string {\n  return c.host + ":" + (c.port ?? 8080);\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "api.local";\nconsole.log(fmtCfg({ host: inp }));',
            solutionExplanation: 'Combines strict interface structure with safe optional default handling.'
          },
          mcqs: [
            { q: 'Which feature works cleanly with `type` aliases (`type Mode = "light" | "dark"`) that `interface` CANNOT express directly?', opts: ['Optional fields', 'Union & tuple types (`|`, `[A, B]`)', 'Readonly properties', 'String fields'], ans: 1, exp: '`interface` only models object/callable shapes; `type` models unions and primitives too.' },
            { q: 'What happens if two `interface User` blocks exist in the same module vs two `type User` aliases?', opts: ['Both fail', 'Duplicate `interface`s merge cleanly; duplicate `type`s raise a duplicate identifier compile error', 'Both merge', 'Second wins'], ans: 1, exp: 'Only interfaces participate in declaration merging.' },
            { q: 'With `exactOptionalPropertyTypes` enabled, what differs between `age?: number` and `age: number | undefined`?', opts: ['Identical', 'Optional `?` forbids passing `{ age: undefined }` explicitly while allowing missing `age` cleanly', 'Allows strings', 'Turns into null'], ans: 1, exp: 'exactOptionalPropertyTypes tightens explicit `undefined` assignments on optional keys.' },
            { q: 'How do you extend `interface Base { id: number }` inside `interface Admin`?', opts: ['class Admin', 'interface Admin extends Base { role: string; }', 'interface Admin : Base', 'Admin = Base + Role'], ans: 1, exp: 'Interfaces extend other interfaces cleanly using `extends`.' },
            { q: 'Why does passing an extra unknown property directly in an object literal `{ host: "a", extra: 1 }` fail an interface parameter check?', opts: ['Structural mismatch', 'Excess Property Checking rejects inline misspelled literal properties even in structural typing!', 'JSON restriction', 'Runtime error'], ans: 1, exp: 'TypeScript guards direct object literals against misspelled field bugs.' }
          ]
        },
        {
          id: 'ts-unions-narrowing',
          title: 'Discriminated Unions, Type Narrowing & Exhaustive `never` Checks',
          chapterTitle: 'Chapter 2: Interfaces & Type Modeling',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Tagged discriminated unions (kind)', 'Exhaustiveness checking with `never`', 'Control-flow narrowing', 'Impossible state prevention'],
          shortSummary: 'Eliminate impossible UI states (`isLoading: true` + `error: "..."`) using tagged discriminated unions verified exhaustively with `never`.',
          whyImportant: 'Modeling async UI with 3 booleans causes contradictory states, whereas a `status: "loading" | "ok" | "error"` union makes invalid combinations unrepresentable!',
          realWorldUse: 'React state reducers, API `Result<T, E>` responses, Redux actions, and state machines.',
          explanation: [
            'Give every union member a literal discriminant field (like `kind: "ok"` or `kind: "err"`). Inside `switch (res.kind)`, TypeScript narrows each branch automatically to that exact member shape!',
            'Place `const _exhaustive: never = res;` in `default:` so adding a 3rd union case later immediately turns unhandled `switch` blocks into compile-time errors!'
          ],
          howItWorks: 'Control-flow analysis narrows types through `switch`, `if/return`, `typeof`, `in`, and `Array.isArray`.',
          syntax: 'type Outcome = { kind: "ok"; data: number } | { kind: "err"; msg: string };\nswitch (r.kind) { ... }',
          keyRules: ['Prefer discriminated unions over overlapping optional booleans (`loading?`, `error?`, `data?`).', 'Check `switch` exhaustiveness using a `never` helper function.', 'Use shared literal discriminant field names (`kind`, `type`, or `status`).'],
          commonMistakes: ['Putting `data?: T; error?: string; loading?: boolean` into one flat bag interface allowing `{ loading: true, error: "fail", data: 1 }`!', 'Omitting a `never` check inside `switch` so newly added statuses silently fall through.'],
          terminology: [
            { term: 'Discriminated Union', definition: 'Union of object types sharing a common literal tag property used to narrow each branch.' },
            { term: 'Exhaustive Check (never)', definition: 'Assigning unhandled union remnants to `never` so compiler flags missing `case` branches.' }
          ],
          code: 'function handleTag(raw: string): string {\n  const kind = raw.startsWith("ERR:") ? "err" : "ok";\n  if (kind === "err") return "FAIL:" + raw.slice(4);\n  return "OK:" + raw;\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "200";\nconsole.log(handleTag(inp));',
          expectedOutput: 'OK:200',
          lineByLine: [
            { line: 'if (kind === "err") return ...', explanation: 'Narrows state cleanly via early guard exit.' }
          ],
          exercise: {
            title: 'Discriminated Event Router',
            question: 'Write `routeMsg(tag: string, payload: string): string`: `"CLICK"` -> `"clicked:" + payload`, `"SAVE"` -> `"saved:" + payload`, else `"unknown"`. Parse `"TAG:val"` from `stdin` (default `"CLICK:btn1"`).',
            requirements: ['Switch strictly on tagged discriminant strings'],
            starterCode: 'function routeMsg(tag: string, payload: string): string {\n  // Route CLICK, SAVE, default unknown\n  return "";\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "CLICK:btn1";\nconst [t, p] = raw.split(":");\nconsole.log(routeMsg(t, p ?? ""));',
            hint: 'switch (tag) { case "CLICK": return "clicked:" + payload; case "SAVE": return "saved:" + payload; default: return "unknown"; }',
            testCases: [
              { input: 'CLICK:btn1', expectedOutput: 'clicked:btn1' },
              { input: 'SAVE:doc9', expectedOutput: 'saved:doc9' }
            ],
            solutionCode: 'function routeMsg(tag: string, payload: string): string {\n  switch (tag) {\n    case "CLICK": return "clicked:" + payload;\n    case "SAVE": return "saved:" + payload;\n    default: return "unknown";\n  }\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "CLICK:btn1";\nconst [t, p] = raw.split(":");\nconsole.log(routeMsg(t, p ?? ""));',
            solutionExplanation: 'Discriminant tag routing handles every explicit command shape cleanly.'
          },
          mcqs: [
            { q: 'Why pass `const x: never = val;` in the `default` branch of a discriminated union `switch`?', opts: ['Throws faster error', 'Forces a compile-time error if someone adds a new member to the union without updating the switch', 'Converts undefined to null', 'Optimizes V8 loops'], ans: 1, exp: 'Only `never` satisfies an unreachable default when all union cases are handled.' },
            { q: 'Which modeling cleanly prevents `{ loading: true, error: "500" }` invalid combinations?', opts: ['Optional booleans everywhere', 'Discriminated union: `{ status: "loading" } | { status: "error"; msg: string } | { status: "ok"; data: T }`', 'Using `any`', 'Global flags'], ans: 1, exp: 'Each union branch holds solely the fields valid in that state.' },
            { q: 'What narrows `x: string | string[]` inside an `if` check safely in TypeScript?', opts: ['typeof x === "array"', 'Array.isArray(x)', 'x instanceof String', 'x.isArray'], ans: 1, exp: '`typeof` returns `"object"` for arrays; `Array.isArray(x)` narrows cleanly.' },
            { q: 'How does the `in` operator narrow `type A = { swim(): void } | { fly(): void }`?', opts: ['if ("swim" in x) narrows `x` cleanly to `{ swim(): void }`', 'Checks arrays only', 'Compile error', 'Unsafe cast'], ans: 0, exp: '`prop in obj` narrows union branches cleanly by distinguishing members.' },
            { q: 'Wait—after narrowing `let v: string | null`, why might `v` lose narrowing INSIDE a nested `setTimeout(() => console.log(v.length))`?', opts: ['setTimeout changes strings', 'Because `let` is mutable so closures run later after `v` might be reassigned to `null`—bind `const safeV = v` first!', 'Bug in strict mode', 'Strict closure error'], ans: 1, exp: '`const` bindings preserve control-flow narrowing safely into callbacks.' }
          ]
        },
        {
          id: 'ts-type-guards',
          title: 'Custom Type Predicates (`x is Foo`), Assertion Functions & Safe Parsing',
          chapterTitle: 'Chapter 2: Interfaces & Type Modeling',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['`x is User` predicate guards', 'Filtering nullish arrays safely', 'Assertion functions `asserts x is T`', 'Boundary DTO parsing'],
          shortSummary: 'Build reusable runtime type predicates (`val is Target`) so dynamic JSON checks flow cleanly into type-safe code everywhere.',
          whyImportant: 'Writing `arr.filter(x => x !== null)` historically kept `| null` in older TS unless a type predicate `(x): x is T` was used (TS 5.5 infers simple inline predicates too!).',
          realWorldUse: 'Validating `catch (err: unknown)` shapes, API webhook payloads, and nullable collection filtering.',
          explanation: [
            'A **type predicate** function returns boolean at runtime while declaring `val is TargetType` in its return signature (`function isRecord(v: unknown): v is Record<string, unknown>`).',
            'Always check `typeof v === "object" && v !== null` first—because in JavaScript, `typeof null === "object"`!'
          ],
          howItWorks: 'When a type guard returns `true`, TS narrows the caller’s argument variable inside the guarded branch.',
          syntax: 'function isApiErr(e: unknown): e is { message: string } {\n  return typeof e === "object" && e !== null && "message" in e;\n}',
          keyRules: ['Always pair `typeof x === "object"` with `x !== null` (and `!Array.isArray(x)` when expecting plain objects).', 'Keep predicate logic truthful—lying inside a type predicate (`return true` unconditionally) defeats type safety!', 'Type `catch (err)` as `unknown` (`useUnknownInCatchVariables` in strict mode) and inspect via `err instanceof Error`.'],
          commonMistakes: ['Writing `typeof v === "object"` WITHOUT checking `v !== null` and crashing on `null`!', 'Casting `catch (err: any)` instead of checking `err instanceof Error ? err.message : String(err)`.'],
          terminology: [
            { term: 'Type Predicate (val is T)', definition: 'Boolean helper signature informing the compiler that returning true guarantees `val` conforms to `T`.' },
            { term: 'TypeScript 5.5 Inferred Predicates', definition: 'Automatic compiler inference turning `x => x != null` filter callbacks into narrowing predicates.' }
          ],
          code: 'function hasMsg(v: unknown): boolean {\n  return typeof v === "object" && v !== null && "msg" in v;\n}\nconsole.log(hasMsg({ msg: "ok" }), hasMsg(null));',
          expectedOutput: 'true false',
          lineByLine: [
            { line: 'typeof v === "object" && v !== null', explanation: 'Rejects JS `typeof null === "object"` trap safely before `"msg" in v`.' }
          ],
          exercise: {
            title: 'Runtime Error Message Extractor',
            question: 'Write `extractMsg(raw: string): string`: try `JSON.parse(raw)`; if it is a non-null object with string `msg`, return `"ERR:" + parsed.msg`, else catch/fallback `"UNKNOWN"`. Test with `stdin` (default `\'{"msg":"timeout"}\'`).',
            requirements: ['Guard null and missing fields cleanly inside try/catch'],
            starterCode: 'function extractMsg(raw: string): string {\n  try {\n    const data: unknown = JSON.parse(raw);\n    // Guard object !== null and typeof msg === "string"\n    return "UNKNOWN";\n  } catch {\n    return "UNKNOWN";\n  }\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "{\\"msg\\":\\"timeout\\"}";\nconsole.log(extractMsg(inp));',
            hint: 'if (typeof data === "object" && data !== null && "msg" in data && typeof (data as { msg: unknown }).msg === "string") return "ERR:" + (data as { msg: string }).msg;',
            testCases: [
              { input: '{"msg":"timeout"}', expectedOutput: 'ERR:timeout' },
              { input: 'null', expectedOutput: 'UNKNOWN' }
            ],
            solutionCode: 'function extractMsg(raw: string): string {\n  try {\n    const data: unknown = JSON.parse(raw);\n    if (typeof data === "object" && data !== null && "msg" in data) {\n      const m = (data as { msg: unknown }).msg;\n      if (typeof m === "string") return "ERR:" + m;\n    }\n    return "UNKNOWN";\n  } catch {\n    return "UNKNOWN";\n  }\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "{\\"msg\\":\\"timeout\\"}";\nconsole.log(extractMsg(inp));',
            solutionExplanation: 'Guarding null + typeof msg checks untrusted JSON shapes safely without crashing.'
          },
          mcqs: [
            { q: 'Why does `"msg" in val` throw TypeError if you ONLY checked `typeof val === "object"` without `val !== null`?', opts: ['Syntax bug', 'In JS, `typeof null` is `"object"`—checking `"msg" in null` crashes at runtime!', 'null has prototype', 'Missing array check'], ans: 1, exp: 'Always verify `val !== null` before property checks on objects.' },
            { q: 'Under TypeScript strict mode (`useUnknownInCatchVariables`), what type is `err` inside `catch (err)`?', opts: ['Error', 'any', 'unknown (forcing `err instanceof Error` check before reading `.message`)', 'string'], ans: 2, exp: 'Runtime `throw "oops"` can throw non-Errors, so TS types caught values safely as `unknown`.' },
            { q: 'What improvement arrived in TypeScript 5.5 for `items.filter(x => x !== undefined)`?', opts: ['Runtime speedup', 'TS automatically infers `(x) => x is NonNullable<T>` predicates for clean filtering!', 'Removes null from JS', 'Async filtering'], ans: 1, exp: 'TS 5.5 automatically strips filtered-out `undefined`/`null` from array types.' },
            { q: 'What happens if `function assertDefined<T>(v: T): asserts v is NonNullable<T>` throws when `v == null`?', opts: ['Caller still checks null', 'TS narrows `v` after the call cleanly on the remaining lines of the function!', 'Compiles away throw', 'Returns boolean'], ans: 1, exp: '`asserts` functions narrow types via control-flow if they return without throwing.' },
            { q: 'Why check `!Array.isArray(x)` when validating plain JSON key-value config objects?', opts: ['Arrays throw JSON.parse error', 'Because `typeof [1, 2] === "object"` in JS as well!', 'Object.keys fails on arrays', 'Strict mode rule'], ans: 1, exp: 'Arrays report `typeof === "object"`, so check `!Array.isArray(x)` when dict objects are required.' }
          ]
        },
        {
          id: 'ts-generics',
          title: 'Generics (`<T>`), Constraints (`extends`) & Type Inference',
          chapterTitle: 'Chapter 3: Generics & Utility Types',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['Generic functions & interfaces', 'Constraints `<T extends { id: string }>`', 'keyof T safe property lookup', 'Generic defaults `<T = unknown>`'],
          shortSummary: 'Author reusable type-safe wrappers, React tables, and caches using constrained `<T extends ...>` generics and `keyof T`.',
          whyImportant: 'Without `<T>`, `first(arr: any[]): any` forgets what elements were inside; `<T>(arr: readonly T[]): T | undefined` preserves full type intelligence!',
          realWorldUse: 'Typed `ApiResponse<T>`, generic `useFetch<T>()`, React `Select<T>` dropdowns, and `groupBy<T, K>` utilities.',
          explanation: [
            'Generics parameterize types just like values: `<T>` captures the caller’s exact concrete type so outputs retain full field autocomplete without duplication.',
            'Constrain generics with `extends` (`<T, K extends keyof T>(obj: T, key: K): T[K]`) to unlock member access cleanly while guaranteeing `key` genuinely belongs on `obj`!'
          ],
          howItWorks: 'TS infers `<T>` directly from call arguments in 95% of calls—only specify `fn<User>(...)` when TS has no argument to infer from.',
          syntax: 'function pluck<T, K extends keyof T>(obj: T, key: K): T[K] {\n  return obj[key];\n}',
          keyRules: ['Do NOT add unused generic type params (`function f<T>(): void`) that link nothing!', 'Use `K extends keyof T` for compile-time-safe dynamic property reads (`obj[key]`).', 'Let TS infer `<T>` from arguments automatically rather than noisy `fn<string>("hi")`.'],
          commonMistakes: ['Writing `<T>(x: T): any` and erasing the captured return type!', 'Defining `<T>` directly when simple union/base interface suffices cleanly.'],
          terminology: [
            { term: 'Type Constraint (extends)', definition: 'Minimum structural requirement (`T extends HasId`) enabling safe property reads inside a generic.' },
            { term: 'keyof Operator', definition: 'Produces exact union of an object type’s property keys (`"id" | "name"`).' }
          ],
          code: 'function firstOr<T>(arr: readonly T[], fallback: T): T {\n  return arr.length > 0 ? arr[0] : fallback;\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim().split(",") : [];\nconsole.log(firstOr(inp, "none"));',
          expectedOutput: 'none',
          lineByLine: [
            { line: 'function firstOr<T>(arr: readonly T[], fallback: T): T', explanation: 'Preserves exact element type `T` from caller’s array to return value.' }
          ],
          exercise: {
            title: 'Generic Head-or-Fallback Utility',
            question: 'Write `wrapPair<T>(first: T, second: T): string` formatting `first + "->" + second` generically; parse `"a,b"` from `stdin` (default `"ts,5"`) and log `wrapPair(a, b)`.',
            requirements: ['Use <T> generic parameter cleanly preserving input types'],
            starterCode: 'function wrapPair<T>(first: T, second: T): string {\n  // Format first->second\n  return "";\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "ts,5";\nconst [a, b] = raw.split(",");\nconsole.log(wrapPair(a, b));',
            hint: 'return String(first) + "->" + String(second);',
            testCases: [
              { input: 'ts,5', expectedOutput: 'ts->5' },
              { input: 'red,blue', expectedOutput: 'red->blue' }
            ],
            solutionCode: 'function wrapPair<T>(first: T, second: T): string {\n  return String(first) + "->" + String(second);\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "ts,5";\nconst [a, b] = raw.split(",");\nconsole.log(wrapPair(a, b));',
            solutionExplanation: 'Single generic parameter guarantees `first` and `second` share compatible types cleanly.'
          },
          mcqs: [
            { q: 'What bug happens if a generic `<T>` appears ONLY ONCE in the return type (`function parse<T>(raw: string): T`)?', opts: ['SyntaxError', 'Caller can claim ANY return type unsafely like `parse<Date>("bad")` with zero validation—avoid fake generics!', 'Runs faster', 'Throws runtime TypeError'], ans: 1, exp: 'A generic type param must appear at least twice (connecting input/structure/return) or check runtime data.' },
            { q: 'What type does `getProp<T, K extends keyof T>(user: T, key: K)` return cleanly?', opts: ['any', 'T[K] (exact indexed access property type!)', 'string', 'unknown'], ans: 1, exp: 'Indexed access type `T[K]` returns the exact property type for that key.' },
            { q: 'Why write `identity<T>(x: T): T` instead of `identity(x: any): any`?', opts: ['Shorter', 'Retains exact caller type (`identity("hi")` stays `string`, catching `.toFixed()` typos immediately!)', 'Faster JS', 'Optional'], ans: 1, exp: 'Generics preserve full type safety end-to-end.' },
            { q: 'How do you restrict `<T>` so it ALWAYS has a numeric `.length` property inside the helper?', opts: ['<T has length>', '<T extends { length: number }>', '<T implements Length>', '<T = string>'], ans: 1, exp: 'Structural `extends` constrains generic types to minimal interfaces.' },
            { q: 'Why do TypeScript guidelines advise `Golden Rule of Generics`: only add `<T>` when type info actually flows between parameters/returns?', opts: ['Over-generic signatures hurt readability without extra safety', 'TS limits 2 generics', 'Memory overhead', 'JS fails'], ans: 0, exp: 'Avoid unnecessary type parameters when a concrete interface suffices.' }
          ]
        },
        {
          id: 'ts-utility-types',
          title: 'Built-In Utility Types (`Partial`, `Pick`, `Omit`, `Record`, `ReturnType`)',
          chapterTitle: 'Chapter 3: Generics & Utility Types',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Partial<T> & Required<T>', 'Pick<T, K> & Omit<T, K>', 'Record<K, V> & Readonly<T>', 'ReturnType<typeof fn> & Parameters'],
          shortSummary: 'Derive PATCH payloads, public DTOs, and typed dictionaries from one single source of truth using TypeScript utility types.',
          whyImportant: 'Manually duplicating `User`, `CreateUserInput`, `UpdateUserInput`, and `PublicUser` drifts out of sync—`Pick`/`Omit`/`Partial` keep them derived automatically!',
          realWorldUse: 'REST PATCH DTOs (`Partial<Pick<User, ...>>`), stripping password hashes (`Omit<User, "passwordHash">`), and typed dictionaries (`Record<Role, number>`).',
          explanation: [
            'Memorize the big five: **`Partial<T>`** (all optional—PATCH forms), **`Pick<T, K>`** (keep specific fields), **`Omit<T, K>`** (strip sensitive fields like `passwordHash`), **`Record<K, V>`** (strict key-value dictionary), and **`ReturnType<typeof fn>`** (derive type directly from existing functions!).',
            'Pair **`Omit<User, "passwordHash">`** cleanly on API serializers so schema updates never accidentally leak private fields!'
          ],
          howItWorks: 'Utility types run mapped/conditional type loops during compilation with zero runtime JS size.',
          syntax: 'function mergePatch(cur: UserCfg, patch: Partial<UserCfg>): UserCfg {\n  return { ...cur, ...patch };\n}',
          keyRules: ['Derive DTO types via `Pick`/`Omit`/`Partial` from ONE source-of-truth interface.', 'Prefer `Pick<User, "name" | "bio">` for update forms rather than wide `Partial<User>` (which would let callers patch `id`!).', 'Use `ReturnType<typeof helper>` cleanly to avoid duplicating complex inferred return interfaces.'],
          commonMistakes: ['Allowing `Partial<User>` directly into DB updates (caller could pass `id` or `role: "admin"`!)—wrap with `Partial<Pick<User, "name" | "bio">>`!', 'Using `Omit<T, "misspelledKey">` without noticing `"misspelledKey"` doesn’t complain in standard `Omit`!'],
          terminology: [
            { term: 'Pick vs Omit', definition: '`Pick<T, K>` selects allowed keys cleanly; `Omit<T, K>` excludes specified keys cleanly.' },
            { term: 'Mapped Type', definition: 'Type-level loop (`{ [K in keyof T]: ... }`) powering `Partial`, `Readonly`, and `Pick`.' }
          ],
          code: 'function applyPatch(baseRetries: number, patchRetries?: number): number {\n  return patchRetries ?? baseRetries;\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? Number(stdin.trim()) : undefined;\nconsole.log(applyPatch(3, inp));',
          expectedOutput: '3',
          lineByLine: [
            { line: 'patchRetries?: number', explanation: 'Models Partial patch semantics preserving existing defaults when fields are omitted.' }
          ],
          exercise: {
            title: 'Immutable Config Patcher (`Partial` Pattern)',
            question: 'Write `mergeRole(baseRole: string, patchRole?: string): string` returning `patchRole` when non-empty else `baseRole`, reading optional `patchRole` from `stdin` (default `""` -> `"viewer"`).',
            requirements: ['Simulate Partial patch merge cleanly without mutating base'],
            starterCode: 'function mergeRole(baseRole: string, patchRole?: string): string {\n  // Return patchRole if non-empty else baseRole\n  return baseRole;\n}\nconst inp = (typeof stdin === "string") ? stdin.trim() : "";\nconsole.log(mergeRole("viewer", inp || undefined));',
            hint: 'return patchRole ?? baseRole;',
            testCases: [
              { input: '', expectedOutput: 'viewer' },
              { input: 'editor', expectedOutput: 'editor' }
            ],
            solutionCode: 'function mergeRole(baseRole: string, patchRole?: string): string {\n  return patchRole ?? baseRole;\n}\nconst inp = (typeof stdin === "string") ? stdin.trim() : "";\nconsole.log(mergeRole("viewer", inp || undefined));',
            solutionExplanation: 'Patch semantics override only provided keys cleanly via `??` while keeping base untouched.'
          },
          mcqs: [
            { q: 'Which utility type strips sensitive fields (`"passwordHash"`) cleanly from `interface User` for public API responses?', opts: ['Pick<User, "passwordHash">', 'Omit<User, "passwordHash">', 'Exclude<User, "passwordHash">', 'Partial<User>'], ans: 1, exp: '`Omit<Obj, Keys>` removes keys from object types (`Exclude` operates on union members!).' },
            { q: 'Why prefer `Partial<Pick<User, "displayName" | "bio">>` instead of raw `Partial<User>` on profile PATCH requests?', opts: ['Shorter name', 'Prevents callers from slipping protected fields like `id` or `isAdmin` into editable PATCH payloads!', 'Faster spread', 'Avoids optional chaining'], ans: 1, exp: 'Combine Pick + Partial cleanly to scope allowlisted patchable fields.' },
            { q: 'What is the subtle difference between `Omit<T, K>` and `Exclude<U, K>`?', opts: ['Identical', '`Omit` removes keys from an OBJECT interface; `Exclude` removes members from a UNION type!', 'Exclude removes object keys', 'Omit removes arrays'], ans: 1, exp: 'Think: Omit-from-Object, Exclude-from-Union.' },
            { q: 'How do you extract the return type of `function loadCfg() { return { host: "x", port: 80 }; }` without re-declaring an interface?', opts: ['typeof loadCfg', 'ReturnType<typeof loadCfg>', 'Extract<loadCfg>', 'Parameters<loadCfg>'], ans: 1, exp: '`ReturnType<typeof fn>` tracks the exact inferred return object automatically.' },
            { q: 'Which utility type requires ALL keys of union `"dev" | "prod"` to be present inside a config object?', opts: ['Partial<"dev" | "prod">', 'Record<"dev" | "prod", string>', 'Pick<string, "dev">', 'Map<"dev", string>'], ans: 1, exp: '`Record<Keys, Value>` enforces exhaustive coverage for every literal union key.' }
          ]
        },
        {
          id: 'ts-conditionals-loops',
          title: 'Typed Conditionals, `switch` Branches & Loop Iteration (`for...of`, `while`)',
          chapterTitle: 'Chapter 2: Control Flow & Data Structures',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Narrowing inside if/else & switch', 'Typed for...of iteration', 'while & early exit guards', 'Never using for...in on arrays'],
          shortSummary: 'Control flow in TypeScript automatically refines types per branch across `if`, `switch`, `for...of`, and `while` loops.',
          whyImportant: 'Early-return `if` guards eliminate `null | undefined` cleanly for every line below without nested pyramids!',
          realWorldUse: 'Validating API arrays, search loops with `break`, and state classification switches.',
          explanation: [
            'When `if (!user) return;` executes, TypeScript narrows `user` from `User | null` cleanly to non-null `User` everywhere below!',
            'Use **`for (const item of items)`** cleanly on arrays/Sets/Maps (preserving exact inferred item type!), avoiding `for...in` on arrays.'
          ],
          howItWorks: 'Control-flow analysis tracks assignments, breaks, returns, and throws across every branch.',
          syntax: 'for (const n of nums) { if (n > 0) sum += n; }',
          keyRules: ['Use early `return` guards inside functions to flatten nesting and narrow nullable arguments immediately.', 'Use `for...of` for typed array iteration (never `for...in`).', 'Ensure `while` loops make strict progress before `continue`.'],
          commonMistakes: ['Negating inside `if` without returning, leaving variable nullable below.', 'Using `.forEach()` expecting `break` to stop early.'],
          terminology: [{ term: 'Control-Flow Analysis', definition: 'TS compiler tracking narrowing facts (`return`, `throw`, `typeof`) dynamically across lines.' }],
          code: 'function countPositive(nums: readonly number[]): number {\n  let count = 0;\n  for (const n of nums) {\n    if (n <= 0) continue;\n    count++;\n  }\n  return count;\n}\nconst arr = (typeof stdin === "string" && stdin.trim()) ? stdin.trim().split(",").map(Number) : [-1, 4, 0, 7];\nconsole.log(countPositive(arr));',
          expectedOutput: '2',
          lineByLine: [{ line: 'for (const n of nums)', explanation: 'Infers `n: number` automatically from `readonly number[]`.' }],
          exercise: {
            title: 'Early-Exit Threshold Counter (`for...of`)',
            question: 'Write `firstNegativeIdx(nums: readonly number[]): number` returning the first negative number’s index via `for (let i = 0; i < nums.length; i++)` (or `-1` if none). Test comma `stdin` (default `"5,3,-2,8"`).',
            requirements: ['Use early return inside loop rather than forEach'],
            starterCode: 'function firstNegativeIdx(nums: readonly number[]): number {\n  // Return first index < 0 or -1\n  return -1;\n}\nconst arr = (typeof stdin === "string" && stdin.trim()) ? stdin.trim().split(",").map(Number) : [5, 3, -2, 8];\nconsole.log(firstNegativeIdx(arr));',
            hint: 'for (let i = 0; i < nums.length; i++) { if (nums[i] < 0) return i; } return -1;',
            testCases: [{ input: '5,3,-2,8', expectedOutput: '2' }, { input: '1,2,3', expectedOutput: '-1' }],
            solutionCode: 'function firstNegativeIdx(nums: readonly number[]): number {\n  for (let i = 0; i < nums.length; i++) {\n    if (nums[i] < 0) return i;\n  }\n  return -1;\n}\nconst arr = (typeof stdin === "string" && stdin.trim()) ? stdin.trim().split(",").map(Number) : [5, 3, -2, 8];\nconsole.log(firstNegativeIdx(arr));',
            solutionExplanation: 'Indexed `for` loop enables clean O(1) immediate `return` on match.'
          },
          mcqs: [
            { q: 'Why does `for (const v of arr)` outperform `arr.forEach(v => ...)` when searching for the first match?', opts: ['No callback type', '`for...of` supports `break` and `return` immediately AND works cleanly with `await`!', 'Faster push', 'Strict null only'], ans: 1, exp: '`.forEach()` cannot break early or await sequentially cleanly.' },
            { q: 'What happens after `if (!token) return "missing";` inside `check(token: string | undefined)`?', opts: ['Still undefined', 'TS narrows `token` cleanly to guaranteed `string` on every line afterward!', 'Throws', 'Needs !'], ans: 1, exp: 'Early exit eliminates `undefined` cleanly without deep nested `else`.' },
            { q: 'What bug hits `for (const k in [10, 20])` in JS/TS?', opts: ['Type error', '`k` is a `string` index (`"0"`, `"1"`) rather than numeric element `10`, `20`!', 'Skips 0', 'Sorts keys'], ans: 1, exp: 'Use `for...of` on arrays and `.entries()` when index + value are both needed.' },
            { q: 'How do you iterate `[index, val]` cleanly with strict types on `arr`?', opts: ['for (const [i, v] of arr.entries())', 'for (const i, v in arr)', 'arr.pairs()', 'Object.entries(arr)'], ans: 0, exp: '`arr.entries()` preserves exact `[number, T]` tuple typing.' },
            { q: 'When does `while (n > 0)` require explicit integer truncation in TS/JS?', opts: ['Never', 'When dividing `n / 10` (`Math.trunc(n / 10)`), because JS numbers are 64-bit floats!', 'Only negative numbers', 'Only strings'], ans: 1, exp: 'Always truncate division when stripping decimal digits.' }
          ]
        },
        {
          id: 'ts-arrays-collections',
          title: 'Typed Collections (`Array<T>`, `Set<T>`, `Map<K, V>`) & Pipelines',
          chapterTitle: 'Chapter 2: Control Flow & Data Structures',
          difficulty: 'Elementary',
          estimatedMinutes: 7,
          subtopics: ['Typed map/filter/reduce', 'Set<string> & Map<string, number>', 'Reduce explicit accumulator type', 'Numeric sort comparator'],
          shortSummary: 'Build bug-free `Array<T>`, `Set<T>`, and `Map<K, V>` pipelines with explicit `.reduce<Acc>` types and numeric `.sort((a, b) => a - b)`.',
          whyImportant: 'Writing `[10, 2].sort()` sorts lexicographically (`[10, 2]`!), and `.reduce((acc, x) => ...)` often needs an explicit accumulator type when reducing into an object or Map!',
          realWorldUse: 'Deduplicating tags with `Set<string>`, counting frequencies in `Map<string, number>`, and grouping state.',
          explanation: [
            'Pass numeric comparators explicitly (`[...nums].sort((a, b) => a - b)`) since default `.sort()` converts elements to strings!',
            'Use `new Map<string, number>()` instead of plain `{}` whenever storing arbitrary user keys cleanly without prototype collisions.'
          ],
          howItWorks: 'TS infers chained `.filter().map()` element types step-by-step automatically.',
          syntax: 'const counts = new Map<string, number>();\ncounts.set(k, (counts.get(k) ?? 0) + 1);',
          keyRules: ['ALWAYS pass `(a, b) => a - b` when sorting numbers cleanly without mutating readonly inputs.', 'Use `Set<T>` for O(1) membership instead of `arr.includes()` inside loops.', 'Prefer `Map<K, V>` for dynamic key dictionaries.'],
          commonMistakes: ['Calling `[10, 2, 1].sort()` without `(a, b) => a - b` -> `[1, 10, 2]`!', 'Calling `arr.sort()` directly on `readonly T[]` (copy via `[...arr].sort(...)` or `.toSorted()`!).'],
          terminology: [{ term: 'Map<K, V> vs Record<K, V>', definition: '`Map` is an insertion-ordered runtime hash map with `.get()`/`.set()`; `Record` types plain JS objects.' }],
          code: 'function freqList(words: readonly string[]): string {\n  const m = new Map<string, number>();\n  for (const w of words) m.set(w, (m.get(w) ?? 0) + 1);\n  return [...m.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([k, v]) => k + ":" + v).join(",");\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim().split(",") : ["go", "ts", "go"];\nconsole.log(freqList(inp));',
          expectedOutput: 'go:2,ts:1',
          lineByLine: [{ line: 'm.set(w, (m.get(w) ?? 0) + 1)', explanation: 'Handles missing `undefined` counts safely via `?? 0`.' }],
          exercise: {
            title: 'Unique Sorted Numbers Pipeline (`Set` + Numeric Sort)',
            question: 'Parse comma integers from `stdin` (default `"10,2,10,5"`), deduplicate via `new Set`, sort ascending NUMERICALLY `(a, b) => a - b`, and log comma-joined `"2,5,10"`.',
            requirements: ['Use Set deduplication + numeric comparator (a, b) => a - b'],
            starterCode: 'function uniqSorted(nums: readonly number[]): string {\n  // Deduplicate via Set and sort numerically ascending\n  return "";\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "10,2,10,5";\nconsole.log(uniqSorted(raw.split(",").map(Number)));',
            hint: 'return [...new Set(nums)].sort((a, b) => a - b).join(",");',
            testCases: [{ input: '10,2,10,5', expectedOutput: '2,5,10' }, { input: '30,4,100', expectedOutput: '4,30,100' }],
            solutionCode: 'function uniqSorted(nums: readonly number[]): string {\n  return [...new Set(nums)].sort((a, b) => a - b).join(",");\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "10,2,10,5";\nconsole.log(uniqSorted(raw.split(",").map(Number)));',
            solutionExplanation: 'Set deduplicates O(n) while explicit subtraction comparator fixes default alphabetical `.sort()` traps.'
          },
          mcqs: [
            { q: 'What does `[10, 2, 100].sort()` return when no comparator is passed?', opts: ['[2, 10, 100]', '[10, 100, 2] (default `.sort()` compares UTF-16 strings!)', 'Compile error in TS', '[100, 10, 2]'], ans: 1, exp: 'Always supply `(a, b) => a - b` for numbers.' },
            { q: 'Why pass an explicit initial object cleanly in `items.reduce((acc, x) => ..., {} as Record<string, number>)` (or `new Map()`)?', opts: ['Avoids empty reduce error and tells TS exact accumulator type cleanly', 'Faster GC', 'Mutates items', 'Required by ES6'], ans: 0, exp: 'Typed initial values prevent `never[]` inference errors in TS.' },
            { q: 'How do you sort a `readonly number[]` safely in ES2023+ / TS without copying manually?', opts: ['nums.sort()', 'nums.toSorted((a, b) => a - b) (or `[...nums].sort((a, b) => a - b)` everywhere)', 'nums.order()', 'nums.reverse()'], ans: 1, exp: '`.toSorted()` returns a sorted copy without mutating the source.' },
            { q: 'What check validates `m.get("key")` before numeric math under `strictNullChecks`?', opts: ['No check needed', '`m.get(k)` returns `V | undefined` so guard `const v = m.get(k); if (v !== undefined)` or `?? 0`', 'Use `m[k]`', 'Use `m.at(k)`'], ans: 1, exp: 'Even right after checking `m.has(k)`, `.get(k)` returns `V | undefined` unless narrowed.' },
            { q: 'When filtering a big array against 5,000 banned IDs, which collection beats `bannedArr.includes(id)` inside `.filter()`?', opts: ['Tuple', 'new Set(bannedArr)` (`O(1)` `.has(id)` turning `O(n*m)` into `O(n + m)`!)', 'WeakMap', 'Linked list'], ans: 1, exp: 'Convert repeated membership lookups into a `Set<T>`.' }
          ]
        },
        {
          id: 'ts-recursion-memo',
          title: 'Typed Recursion, Base Cases & `Map<K, V>` Memoization',
          chapterTitle: 'Chapter 2: Control Flow & Data Structures',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Explicit recursive return types', 'Stack depth safety (~10k)', 'Typed Map<number, number> memoizer', 'Tree / nested JSON traversal'],
          shortSummary: 'Annotate recursive TypeScript helpers explicitly and cache overlapping subproblems cleanly using `Map<K, V>`.',
          whyImportant: 'TypeScript often cannot infer return types on self-referential recursive functions without explicit `: ReturnType` annotation!',
          realWorldUse: 'Nested menu/comment tree flattening, JSON AST walkers, and dynamic programming.',
          explanation: [
            'Always provide an explicit return type (`function fib(n: number): number`) on recursive functions so TypeScript resolves self-calls cleanly.',
            'Remember V8 has no guaranteed tail-call optimization (~10,000 call-stack depth limit), so convert linear `n = 100_000` loops cleanly to iteration.'
          ],
          howItWorks: 'Check memo cache (`memo.get(n)`) before branching recursively and store result immediately.',
          syntax: 'function climb(n: number, memo: Map<number, number>): number { ... }',
          keyRules: ['Always annotate explicit return types on recursive TypeScript functions.', 'Check base cases cleanly before recursive descent.', 'Prefer iterative stacks (`const stack = [root]`) over recursion on arbitrarily deep user JSON/trees.'],
          commonMistakes: ['Omitting explicit return type on mutually recursive helpers -> circular `any` implicit warning.', 'Running deep unguarded recursion on `n > 10_000` causing `RangeError: Maximum call stack size exceeded`.'],
          terminology: [{ term: 'Circular Inference Error', definition: 'TS diagnostic requiring explicit return types when a function calls itself before inference completes.' }],
          code: 'function fibMemo(n: number, memo: Map<number, number> = new Map()): number {\n  if (n <= 1) return n;\n  const hit = memo.get(n);\n  if (hit !== undefined) return hit;\n  const res = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);\n  memo.set(n, res);\n  return res;\n}\nconst inp = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "10");\nconsole.log(fibMemo(inp));',
          expectedOutput: '55',
          lineByLine: [{ line: 'const hit = memo.get(n); if (hit !== undefined) return hit;', explanation: 'Checks numeric cache explicitly (even when result is `0`!).' }],
          exercise: {
            title: 'Memoized Grid Paths Counter',
            question: 'Write `paths(r: number, c: number, memo = new Map<string, number>()): number` counting grid paths from `(r, c)` to `(1, 1)` moving left/up cleanly (`paths(1, c)=1`, `paths(r, 1)=1`). Parse `"r,c"` from `stdin` (default `"3,3"` -> `6`).',
            requirements: ['Annotate return type number and cache via Map<string, number>'],
            starterCode: 'function paths(r: number, c: number, memo: Map<string, number> = new Map()): number {\n  // Base case r === 1 || c === 1 -> 1; memoize r+","+c\n  return 0;\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "3,3";\nconst [r, c] = raw.split(",").map(Number);\nconsole.log(paths(r, c));',
            hint: 'const k = r + "," + c; const h = memo.get(k); if (h !== undefined) return h; const ans = paths(r - 1, c, memo) + paths(r, c - 1, memo); memo.set(k, ans); return ans;',
            testCases: [{ input: '3,3', expectedOutput: '6' }, { input: '3,4', expectedOutput: '10' }],
            solutionCode: 'function paths(r: number, c: number, memo: Map<string, number> = new Map()): number {\n  if (r <= 1 || c <= 1) return 1;\n  const k = r + "," + c;\n  const hit = memo.get(k);\n  if (hit !== undefined) return hit;\n  const ans = paths(r - 1, c, memo) + paths(r, c - 1, memo);\n  memo.set(k, ans);\n  return ans;\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "3,3";\nconst [r, c] = raw.split(",").map(Number);\nconsole.log(paths(r, c));',
            solutionExplanation: 'Memoization collapses exponential lattice branching into O(r * c).'
          },
          mcqs: [
            { q: 'Why does `if (hit !== undefined) return hit;` beat `if (hit) return hit;` inside a DP `Map` cache?', opts: ['Shorter', 'Valid cached answers equal to `0` are falsy—`if (hit)` recomputes `0` subtrees exponentially!', 'Avoids GC', 'JS quirk'], ans: 1, exp: 'Compare `!== undefined` cleanly whenever zero is a valid DP value.' },
            { q: 'Why does TypeScript ask for an explicit return annotation on complex recursive functions?', opts: ['Needs JS class', 'TS evaluates return type while resolving the self-call inside the body', 'Faster CPU', 'Memory save'], ans: 1, exp: 'Explicit return types break circular inference cleanly.' },
            { q: 'Does Node / Chrome V8 guarantee Tail-Call Optimization (TCO) eliminating stack growth on recursive tail calls?', opts: ['Yes, everywhere', 'No—V8 intentionally does not optimize tail calls, so convert > 10,000-step loops to `while`!', 'Only async', 'Only TypeScript'], ans: 1, exp: 'Convert unbounded linear recursion into iterative loops.' },
            { q: 'What base case prevents infinite recursion on nested category trees?', opts: ['Leaf check / empty `children.length === 0`', 'Visited global only', 'Try/catch stack', 'Timeout'], ans: 0, exp: 'Return cleanly when nodes lack children (or track visited Set for cycles).' },
            { q: 'What runtime exception fires when recursion runs without hitting a base case?', opts: ['OutOfMemory', 'RangeError: Maximum call stack size exceeded', 'TypeError', 'SyntaxError'], ans: 1, exp: 'Stack overflow raises `RangeError` in JS/TS engines.' }
          ]
        },
        {
          id: 'ts-tuples-destructuring',
          title: 'Destructuring Types, Rest Parameters & Immutable Spread Typing',
          chapterTitle: 'Chapter 2: Control Flow & Data Structures',
          difficulty: 'Elementary',
          estimatedMinutes: 6,
          subtopics: ['Object & tuple destructuring types', 'Function param default + typing trap', 'Spread merges & overrides', 'Tuple rest elements [...string[], number]'],
          shortSummary: 'Avoid the notorious destructured-parameter type-annotation trap (`{ a }: Props`, NEVER `{ a: string }`!) and type spread/rest cleanly.',
          whyImportant: 'Writing `function Card({ title: string })` does NOT type `title` as `string`—in JS destructuring, it RENAMES property `title` to a local variable named `string`!!',
          realWorldUse: 'React component destructuring (`({ label, count = 0 }: Props)`), hook returns, and Redux state cloning.',
          explanation: [
            'Classic JS/TS pitfall: in `function f({ title: string }) {}`, `: string` is JavaScript property renaming syntax (`local var named string`), NOT a TypeScript annotation! Always put the type **outside**: `function f({ title }: { title: string }) {}` or `interface Props`!',
            'Spread merges `{ ...defaults, ...patch }` infer combined intersections cleanly.'
          ],
          howItWorks: 'Always inspect hover tooltips if unsure whether a colon inside `{ ... }` is a JS rename vs TS type.',
          syntax: 'function Card({ title }: { title: string }): string { return title; }',
          keyRules: ['Place TypeScript type annotations OUTSIDE destructuring braces (`{ a, b }: MyProps`), NEVER inside (`{ a: number }`)!', 'Assign clean fallback defaults directly inside destructuring (`{ limit = 10 }: Opts`).', 'Use spread `{ ...prev, updated: true }` cleanly on flat DTO updates.'],
          commonMistakes: ['Writing `function Button({ label: string })` and wondering why `label` is `undefined` and `string` is the value!'],
          terminology: [{ term: 'Destructuring Rename Trap', definition: 'JS `{ prop: newName }` aliasing syntax mistaken for TS `{ prop: Type }` inside parameter lists.' }],
          code: 'interface CardProps { title: string; count?: number; }\nfunction renderCard({ title, count = 1 }: CardProps): string {\n  return title + ":" + count;\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "Tasks";\nconsole.log(renderCard({ title: inp }));',
          expectedOutput: 'Tasks:1',
          lineByLine: [{ line: '({ title, count = 1 }: CardProps)', explanation: 'Places type cleanly after `{ ... }` while defaulting optional `count`.' }],
          exercise: {
            title: 'Destructured Config Helper',
            question: 'Define `interface HostCfg { host: string; port?: number; }`, write `formatHost({ host, port = 443 }: HostCfg): string` returning `"host:port"`, and test `stdin` host (default `"api.io"`).',
            requirements: ['Annotate parameter outside destructuring pattern using HostCfg interface'],
            starterCode: 'interface HostCfg {\n  host: string;\n  port?: number;\n}\nfunction formatHost({ host, port = 443 }: HostCfg): string {\n  // Return host:port\n  return "";\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "api.io";\nconsole.log(formatHost({ host: inp }));',
            hint: 'return host + ":" + port;',
            testCases: [{ input: 'api.io', expectedOutput: 'api.io:443' }, { input: 'cdn.dev', expectedOutput: 'cdn.dev:443' }],
            solutionCode: 'interface HostCfg {\n  host: string;\n  port?: number;\n}\nfunction formatHost({ host, port = 443 }: HostCfg): string {\n  return host + ":" + port;\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "api.io";\nconsole.log(formatHost({ host: inp }));',
            solutionExplanation: 'Separating destructuring keys from `: HostCfg` prevents accidental JS variable aliasing.'
          },
          mcqs: [
            { q: 'What does `function show({ name: string }) { return name; }` actually do in TypeScript?!', opts: ['Types `name` as `string`', 'Renames `obj.name` into a local `any` variable literally named `string`, leaving `name` undeclared!', 'SyntaxError', 'Sets default'], ans: 1, exp: 'Put `: { name: string }` AFTER the closing brace `}`!' },
            { q: 'How do you give `retries` a clean default of `3` when destructuring `opts: { retries?: number }`?', opts: ['({ retries: 3 })', '({ retries = 3 }: { retries?: number })', '({ retries ?? 3 })', 'opts.retries || 3'], ans: 1, exp: '`=` sets destructuring defaults (falling back cleanly when `undefined`).' },
            { q: 'Does `({ retries = 3 })` replace `{ retries: null }` with `3`?', opts: ['Yes', 'No—JS destructuring defaults trigger ONLY on `undefined`, preserving `null`!', 'Throws', 'Converts to 0'], ans: 1, exp: 'Use `retries ?? 3` if incoming API data can contain `null`.' },
            { q: 'How do you extract head and remaining rest elements cleanly from a typed tuple `[string, ...number[]]`?', opts: ['const [head, ...tail] = tuple;', 'tuple.sliceAll()', 'head & tail', 'No rest in tuples'], ans: 0, exp: 'TS types `head: string` and `tail: number[]` cleanly!' },
            { q: 'What happens if you spread two objects `{ ...a, ...b }` both defining `role`?', opts: ['Type conflict', 'Right-most object `b.role` overrides `a.role` cleanly at both runtime and type level!', 'Keeps `a.role`', 'Creates tuple'], ans: 1, exp: 'Spread properties apply left-to-right.' }
          ]
        },
        {
          id: 'ts-keyof-lookup',
          title: 'Indexed Access (`T[K]`), `keyof` & Mapped Type Modifiers',
          chapterTitle: 'Chapter 3: Generics & Utility Types',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['keyof T & indexed T[K]', 'Custom Mapped Types { +readonly [K in keyof T]: ... }', 'Type-safe dictionary getters', 'Preventing key drift'],
          shortSummary: 'Query nested API property types dynamically with `T[K]` and transform all fields uniformly using custom Mapped Types.',
          whyImportant: 'Using `User["address"]["city"]` keeps types linked straight to your API model automatically whenever `User` updates!',
          realWorldUse: 'Form field error maps (`Partial<Record<keyof FormValues, string>>`), config getters, and deep readonly types.',
          explanation: [
            'Indexed access **`User["id"]`** extracts the exact property type of `id` cleanly (even deep nested `Order["items"][number]` for array element types!).',
            'A custom Mapped Type loops over keys `{ [K in keyof T]: boolean }`—useful for validation flag maps tracking errors cleanly across every field of a form.'
          ],
          howItWorks: '`T[number]` extracts the union of all array/tuple element types neatly.',
          syntax: 'function readKey<T, K extends keyof T>(obj: T, key: K): T[K] { return obj[key]; }',
          keyRules: ['Use `Obj["field"]` or `Arr[number]` cleanly rather than re-typing nested field unions by hand.', 'Constrain dynamic object keys with `K extends keyof T` before indexing `obj[key]`.', 'Remember `keyof` on a type with an index signature `[k: string]: V` returns `string | number`!'],
          commonMistakes: ['Writing `obj[key]` where `key: string` without constraining `keyof T` (fails `noImplicitAny` index check!).', 'Duplicating nested interface field types manually instead of `Parent["child"]`.'],
          terminology: [{ term: 'Indexed Access Type (T[K])', definition: 'Look up the exact member type of property `K` on type `T` at compile time.' }],
          code: 'function readField<T, K extends keyof T>(obj: T, key: K): T[K] {\n  return obj[key];\n}\nconst cfg = { env: "prod", port: 8443 };\nconsole.log(readField(cfg, "env"), readField(cfg, "port"));',
          expectedOutput: 'prod 8443',
          lineByLine: [{ line: 'K extends keyof T', explanation: 'Restricts key argument strictly to `"env" | "port"` on `cfg`.' }],
          exercise: {
            title: 'Keyof Form Error Map Builder',
            question: 'Write `checkField(errors: Record<string, string>, field: string): string` checking `Object.hasOwn(errors, field)` cleanly and returning `errors[field]` else `"CLEAN"`. Parse field from `stdin` (default `"email"` against `{ email: "Required" }`).',
            requirements: ['Check own property cleanly avoiding prototype key collisions'],
            starterCode: 'function checkField(errors: Record<string, string>, field: string): string {\n  // Return error string if own property else CLEAN\n  return "CLEAN";\n}\nconst errs: Record<string, string> = { email: "Required" };\nconst f = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "email";\nconsole.log(checkField(errs, f));',
            hint: 'return Object.hasOwn(errors, field) ? errors[field] : "CLEAN";',
            testCases: [{ input: 'email', expectedOutput: 'Required' }, { input: 'toString', expectedOutput: 'CLEAN' }],
            solutionCode: 'function checkField(errors: Record<string, string>, field: string): string {\n  return Object.hasOwn(errors, field) ? errors[field] : "CLEAN";\n}\nconst errs: Record<string, string> = { email: "Required" };\nconst f = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "email";\nconsole.log(checkField(errs, f));',
            solutionExplanation: '`Object.hasOwn` ensures `"toString"` doesn’t leak `Object.prototype.toString` from a typed dictionary.'
          },
          mcqs: [
            { q: 'What type does `Order["lines"][number]` extract when `lines: LineItem[]`?', opts: ['LineItem[]', 'LineItem', 'number', 'string'], ans: 1, exp: 'Indexing an array type by `number` extracts its element type cleanly.' },
            { q: 'What keys does `type Flags<T> = { [K in keyof T]: boolean }` contain for `{ id: number; name: string }`?', opts: ['string', '{ id: boolean; name: boolean }', 'boolean[]', 'never'], ans: 1, exp: 'Mapped types transform every key value uniformly.' },
            { q: 'What happens if a plain string `const k: string = "name"` indexes `user[k]` in strict mode?', opts: ['Works', 'Compile error: Element implicitly has `any` type because `string` is broader than `keyof User`', 'Returns undefined', 'Runtime crash'], ans: 1, exp: 'Narrow `k` to `keyof User` or check `if (k in user)` / `Map`.' },
            { q: 'How do you strip `readonly` flags cleanly in a mapped type?', opts: ['writeable', '{ -readonly [K in keyof T]: T[K] }', 'Mutable<T> built-in', 'Omit'], ans: 1, exp: 'Prefix `-readonly` removes readonly modifiers cleanly.' },
            { q: 'Why does `keyof Record<string, number>` evaluate to `string | number` instead of just `string` in JS/TS?', opts: ['TS quirk', 'Because JS converts numeric object keys `obj[0]` cleanly to strings (`obj["0"]`), so both string & number keys exist!', 'Bug', 'Strict null'], ans: 1, exp: 'Property indices in JS objects normalize numbers to strings.' }
          ]
        },
        {
          id: 'ts-enums-const-objects',
          title: 'Const Objects (`as const`) vs TypeScript Enums & String Unions',
          chapterTitle: 'Chapter 2: Interfaces & Type Modeling',
          difficulty: 'Elementary',
          estimatedMinutes: 6,
          subtopics: ['Literal union "dev" | "prod"', '`as const` lookup objects', 'Why avoid numeric enums & const enum', 'Exhaustive iteration over constants'],
          shortSummary: 'Build tree-shakeable, runtime-iterable constant maps using `as const` objects instead of quirky TS numeric or `const enum` declarations.',
          whyImportant: '`as const` objects iterate directly with `Object.values()`, emit cleanly with zero custom TS syntax, AND work in Node type-stripping!',
          realWorldUse: 'Order statuses, RBAC permissions, HTTP status constants, and Redux action type registries.',
          explanation: [
            'Define `const ROLES = { ADMIN: "admin", USER: "user" } as const; type Role = typeof ROLES[keyof typeof ROLES];` to get BOTH runtime iteration (`Object.values(ROLES)`) AND exact union safety (`"admin" | "user"`).',
            'Meanwhile TS `const enum` breaks single-file transpilers (Babel/Vite/Node) cleanly—always prefer unions or `as const` objects!'
          ],
          howItWorks: '`typeof Obj[keyof typeof Obj]` derives the union of literal property values automatically.',
          syntax: '// Const-object enum equivalent cleanly tree-shaken & erasable',
          keyRules: ['Prefer string literal unions or `as const` objects over TS `enum`.', 'NEVER use `const enum` inside shared npm libraries or Vite/Node codebases.', 'Keep string constant values lowercase/readable cleanly for logs and APIs.'],
          commonMistakes: ['Using numeric `enum Role { User, Admin }` where reordering keys shifts saved DB numbers `0` -> `1`!!', 'Using `const enum` breaking `isolatedModules` builds.'],
          terminology: [{ term: 'Reverse Mapping Quirk', definition: 'TS numeric `enum`s emit extra `Enum[0] = "Name"` reverse keys doubling runtime objects unexpectedly.' }],
          code: 'function isValidRole(role: string): boolean {\n  return role === "admin" || role === "editor" || role === "viewer";\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "editor";\nconsole.log(isValidRole(inp));',
          expectedOutput: 'true',
          lineByLine: [{ line: 'role === "admin" || ...', explanation: 'Mirrors compile-time union membership check cleanly at runtime.' }],
          exercise: {
            title: 'Immutable HTTP Role Resolver',
            question: 'Check `role` from `stdin` (default `"admin"`) against allowed `"admin" | "member" | "guest"` returning `3 | 2 | 1` level (else `0`) and log the integer.',
            requirements: ['Map exact string literal options cleanly without numeric enum pitfalls'],
            starterCode: 'function roleLevel(role: string): number {\n  // admin=3, member=2, guest=1, else 0\n  return 0;\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "admin";\nconsole.log(roleLevel(inp));',
            hint: 'if (role === "admin") return 3; if (role === "member") return 2; if (role === "guest") return 1; return 0;',
            testCases: [{ input: 'admin', expectedOutput: '3' }, { input: 'other', expectedOutput: '0' }],
            solutionCode: 'function roleLevel(role: string): number {\n  if (role === "admin") return 3;\n  if (role === "member") return 2;\n  if (role === "guest") return 1;\n  return 0;\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "admin";\nconsole.log(roleLevel(inp));',
            solutionExplanation: 'String literal comparisons avoid numeric ordinal drift across versions.'
          },
          mcqs: [
            { q: 'Why do numeric TS `enum Status { Pending, Paid }` cause database bugs if someone inserts `Paused` at the top later?', opts: ['Throws syntax error', 'Ordinal values silently shift (`Paid` changes from `1` to `2` breaking existing stored DB rows!)', 'Deletes keys', 'Breaks JSON'], ans: 1, exp: 'Use string unions or explicit string constants (`"pending"`, `"paid"`).' },
            { q: 'What expression extracts `"red" | "green"` cleanly from `const COLORS = { R: "red", G: "green" } as const`?', opts: ['keyof typeof COLORS', '(typeof COLORS)[keyof typeof COLORS]', 'enum COLORS', 'COLORS.values'], ans: 1, exp: '`typeof OBJ[keyof typeof OBJ]` produces the value union cleanly.' },
            { q: 'Why does `"isolatedModules": true` warn on `const enum Flag`?', opts: ['Slow compiler', 'Single-file transpilers (esbuild/Vite/Babel) cannot inline constant values imported from other files safely', 'Syntax bug', 'Deprecated JS'], ans: 1, exp: 'Skip `const enum` cleanly in modern TS.' },
            { q: 'What runtime quirk doubles the key count when calling `Object.keys(NumericEnum)`?', opts: ['Prototypes', 'Numeric TS enums add reverse-lookup numeric strings `"0": "Name"` alongside `"Name": 0`!', 'Getters', 'Symbols'], ans: 1, exp: 'String enums and `as const` objects do NOT emit reverse mappings.' },
            { q: 'Does Node 22 `--experimental-strip-types` allow TypeScript `enum` keywords by default?', opts: ['Yes', 'No—TypeScript `enum` emits runtime IIFE JS so Node type-stripping rejects non-erasable `enum`s cleanly!', 'Only const enum', 'Only strings'], ans: 1, exp: 'Stick to unions and `as const` objects for erasable TS compatibility everywhere.' }
          ]
        }
      ]
    },
    {
      id: 'ts-m3-intermediate',
      title: 'Module 3: Classes, Advanced Type-Level Programming & Async/Errors',
      description: 'TS classes & access modifiers, parameter properties, template literal/conditional types, mapped types, Promise<T>, and async/error modeling.',
      topics: [
        {
          id: 'ts-classes-oop',
          title: 'Typed Classes, Visibility (`private`/`readonly`), `implements` & Abstract Classes',
          chapterTitle: 'Chapter 3: OOP & Advanced Types',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['public / protected / private vs JS #field', 'readonly class fields', 'implements contract verification', 'abstract base templates'],
          shortSummary: 'Build strongly typed TypeScript classes using `implements` interface contracts, `readonly` dependencies, and `private` vs ECMAScript `#private` encapsulation.',
          whyImportant: 'TS `private x` only exists at compile time (`obj["x"]` still accesses it in JS!), whereas native `#x` guarantees strict runtime privacy in V8!',
          realWorldUse: 'Angular DI services, NestJS controllers, domain aggregates, and pluggable adapter hierarchies.',
          explanation: [
            'Remember: TypeScript `private`, `protected`, `public`, and `implements` compile away completely to plain JS, whereas `#balance` enforces hard runtime encapsulation!',
            'Inject dependencies cleanly with `constructor(private readonly repo: Repo) {}` shorthand (note: when `"erasableSyntaxOnly": true` is enabled in TS 5.8+, write explicit field declarations + assignments instead!).'
          ],
          howItWorks: '`implements Logger` verifies statically that a class supplies every method/field required by the interface.',
          syntax: 'class Meter {\n  #val: number;\n  constructor(v: number) { this.#val = v; }\n  read(): number { return this.#val; }\n}',
          keyRules: ['Use JS `#field` when hard runtime privacy is required; use TS `private` when structural/compile-time hiding suffices.', 'Use `implements MyInterface` so missing interface methods report directly on the class line.', 'Avoid `erasableSyntaxOnly`-breaking parameter properties if targeting Node 22 `--experimental-strip-types` direct TS execution!'],
          commonMistakes: ['Assuming `private secret` hides sensitive keys from `JSON.stringify(instance)` (TS `private` fields ARE ordinary enumerable JS properties—`#secret` is omitted cleanly!).', 'Forgetting `super()` inside subclass constructors.'],
          terminology: [
            { term: 'implements Clause', definition: 'Compile-time verification ensuring a class fulfills an interface without inheriting implementation.' },
            { term: 'Hard Privacy (#field)', definition: 'ECMAScript runtime private slot excluded from external reads and `JSON.stringify`.' }
          ],
          code: 'class Counter {\n  #count: number;\n  constructor(init: number) { this.#count = init; }\n  inc(by: number): number { this.#count += by; return this.#count; }\n}\nconst n = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "5");\nconsole.log(new Counter(10).inc(n));',
          expectedOutput: '15',
          lineByLine: [
            { line: '#count: number;', explanation: 'Enforces true runtime private field invisible outside Counter.' },
            { line: 'inc(by: number): number', explanation: 'Mutates `#count` cleanly and returns updated value.' }
          ],
          exercise: {
            title: 'Encapsulated Wallet Class',
            question: 'Write `class Wallet` with `#cents: number`, `deposit(n: number): void` (ignoring `n <= 0`), and `read(): number`. Initialize with `100`, deposit value from `stdin` (default `"25"`), and print `w.read()`.',
            requirements: ['Use private `#cents` field and reject non-positive deposits'],
            starterCode: 'class Wallet {\n  #cents: number;\n  constructor(init: number) { this.#cents = init; }\n  // Add deposit(n: number) and read(): number\n}\nconst add = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "25");\nconst w = new Wallet(100);\nw.deposit(add);\nconsole.log(w.read());',
            hint: 'deposit(n: number): void { if (n > 0) this.#cents += n; } read(): number { return this.#cents; }',
            testCases: [
              { input: '25', expectedOutput: '125' },
              { input: '-50', expectedOutput: '100' }
            ],
            solutionCode: 'class Wallet {\n  #cents: number;\n  constructor(init: number) { this.#cents = init; }\n  deposit(n: number): void { if (n > 0) this.#cents += n; }\n  read(): number { return this.#cents; }\n}\nconst add = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "25");\nconst w = new Wallet(100);\nw.deposit(add);\nconsole.log(w.read());',
            solutionExplanation: 'Guarded method + `#cents` field upholds invariant `cents >= init` at both compile and runtime.'
          },
          mcqs: [
            { q: 'What happens if you call `JSON.stringify(obj)` on a class instance having TS `private token: string` vs ES `#token: string`?', opts: ['Both hidden', 'TS `private token` IS serialized into JSON output; ES `#token` stays completely private!', 'Both serialized', 'Throws SyntaxError'], ans: 1, exp: 'TS `private` evaporates into ordinary enumerable JS properties on emit.' },
            { q: 'Why does Node 22 `--experimental-strip-types` (type-stripping mode) reject `constructor(private id: number) {}`?', opts: ['Too fast', 'Parameter properties generate runtime `this.id = id` assignment statements rather than pure erasable types!', 'SyntaxError in JS', 'Forbids classes'], ans: 1, exp: 'Node type-stripping (`erasableSyntaxOnly`) only strips annotations, avoiding code-generating TS extensions.' },
            { q: 'What does `class PgRepo implements UserRepo` guarantee?', opts: ['Inherits PgRepo methods', 'Compile-time verification that `PgRepo` implements every method/property declared on `UserRepo`', 'Runtime interface check', 'Generates constructor'], ans: 1, exp: '`implements` validates contract compliance cleanly.' },
            { q: 'Which class modifier prevents subclasses from adding uninitialized `abstract` base instances?', opts: ['sealed', 'abstract class BaseRepo { abstract find(id: string): Promise<void>; }', 'interface class', 'readonly class'], ans: 1, exp: 'Abstract classes combine shared base logic with mandatory subclass method stubs.' },
            { q: 'When is `protected` appropriate over `private`?', opts: ['Public API', 'When derived subclasses need internal helper/hook access cleanly hidden from outside consumers', 'Global modules', 'React props'], ans: 1, exp: '`protected` exposes members strictly to the class and its subclasses.' }
          ]
        },
        {
          id: 'ts-conditional-template-types',
          title: 'Conditional Types (`T extends U ? X : Y`), `infer` & Template Literals',
          chapterTitle: 'Chapter 3: OOP & Advanced Types',
          difficulty: 'Advanced',
          estimatedMinutes: 8,
          subtopics: ['Conditional ternary types', '`infer R` pattern extraction', 'Template literal types `` `on${Capitalize<E>}` ``', 'Key remapping (`as`)'],
          shortSummary: 'Synthesize typed route patterns, CSS tokens, and auto-extracted Promise unwrap types cleanly with conditional and template literal types.',
          whyImportant: 'Typed routers (`/users/${string}`), event handlers (`onClick`, `onHover`), and `Awaited<T>` rely directly on conditional `infer` and template literal types!',
          realWorldUse: 'tRPC / Next.js typed routes, i18n typed keys, Tailwind/design token keys, and SDK middleware types.',
          explanation: [
            'Template literal types build checked string unions combinatorially: `type EventName = `on${Capitalize<"click" | "focus">}` produces exact `"onClick" | "onFocus"`.',
            'Conditional types check `T extends U ? A : B`, using **`infer R`** to pluck inner types cleanly (`type Unwrap<T> = T extends Promise<infer R> ? R : T`).'
          ],
          howItWorks: 'Distributive conditional types evaluate over each member of a naked union automatically unless wrapped in `[T] extends [U]`.',
          syntax: 'type HandlerKey<T extends string> = "on" + T;\n// At type level: `on${Capitalize<Event>}`',
          keyRules: ['Keep nested conditional/template types shallow so IDE hover tooltips remain readable.', 'Combine union distribution cleanly with helper built-ins `Uppercase`, `Capitalize`, and `Uncapitalize`.', 'Use `Awaited<T>` (TS 4.5+) cleanly instead of writing recursive Promise unwrappers by hand.'],
          commonMistakes: ['Generating massive 50,000-member cross-product template unions (`"a|b" x "1..1000"`) stalling IDE autocomplete!', 'Confusing runtime JS template strings with compile-time TypeScript template literal types.'],
          terminology: [
            { term: 'Template Literal Type', definition: 'Compile-time string union generator interpolating union literal types (`/` + Version).' },
            { term: 'infer Keyword', definition: 'Introduces a local type variable inside a conditional `extends` clause to extract inner types.' }
          ],
          code: 'function formatEventKey(ev: string): string {\n  if (!ev) return "on";\n  return "on" + ev[0].toUpperCase() + ev.slice(1);\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "click";\nconsole.log(formatEventKey(inp));',
          expectedOutput: 'onClick',
          lineByLine: [
            { line: '"on" + ev[0].toUpperCase() + ev.slice(1)', explanation: 'Mirrors compile-time `` `on${Capitalize<E>}` `` naming convention at runtime.' }
          ],
          exercise: {
            title: 'Typed API Route Version Prefixing',
            question: 'Write `buildRoute(ver: string, path: string): string` enforcing `/v1/` or `/v2/` prefix formatting cleanly (`"/" + ver + "/" + path.replace(/^\\/+/, "")`). Parse `"v2,users"` from `stdin` and print `"/v2/users"`.',
            requirements: ['Produce clean prefixed route strings matching template union patterns'],
            starterCode: 'function buildRoute(ver: string, path: string): string {\n  // Return /ver/cleanPath\n  return "";\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "v2,users";\nconst [v, p] = raw.split(",");\nconsole.log(buildRoute(v, p));',
            hint: 'return "/" + ver + "/" + path.replace(/^\\/+/, "");',
            testCases: [
              { input: 'v2,users', expectedOutput: '/v2/users' },
              { input: 'v1,/orders', expectedOutput: '/v1/orders' }
            ],
            solutionCode: 'function buildRoute(ver: string, path: string): string {\n  return "/" + ver + "/" + path.replace(/^\\/+/, "");\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "v2,users";\nconst [v, p] = raw.split(",");\nconsole.log(buildRoute(v, p));',
            solutionExplanation: 'Normalizes leading slashes cleanly so emitted route matches `/${Version}/${Path}` constraints.'
          },
          mcqs: [
            { q: 'What union type does `type Ev = \\`on${Capitalize<"save" | "edit">}\\`` expand to?', opts: ['"onsave" | "onedit"', '"onSave" | "onEdit"', 'string', 'Compile error'], ans: 1, exp: 'Intrinsic `Capitalize<S>` distributes across every member of the string union.' },
            { q: 'How does TypeScript `Awaited<Promise<Promise<User>>>` resolve nested Promises?', opts: ['Promise<User>', 'User (recursively unwraps nested thenables)', 'unknown', 'any'], ans: 1, exp: '`Awaited<T>` recursively extracts final resolved values cleanly.' },
            { q: 'Inside `type El<T> = T extends Array<infer U> ? U : T`, what does `El<number[]>` evaluate to?', opts: ['number[]', 'number', 'unknown', 'never'], ans: 1, exp: '`infer U` binds the inner array element type `number`.' },
            { q: 'Why wrap `[T] extends [never]` inside tuples when building custom distributive conditional checks?', opts: ['Tuple syntax rule', 'Prevents bare `T` from distributing over empty union `never` and skipping evaluation!', 'Faster checks', 'Enables recursion'], ans: 1, exp: 'Wrapping in a 1-tuple disables distributive union splitting cleanly.' },
            { q: 'What happens if you combine 4 broad string-literal unions inside one template type creating 100,000+ strings?', opts: ['No issue', 'Compiler error "Expression produces a union type that is too complex to represent"', 'OOM at runtime', 'Truncates silently'], ans: 1, exp: 'TypeScript caps union sizes (~100k members) to keep IDE latency snappy.' }
          ]
        },
        {
          id: 'ts-async-errors',
          title: 'Async TypeScript (`Promise<T>`), Typed `Result` & Concurrent Fetching',
          chapterTitle: 'Chapter 3: OOP & Advanced Types',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['Promise<T> return annotations', 'Typed Result<T, E> error unions', 'Awaited & Promise.all tuple typing', 'Unknown catch narrowing'],
          shortSummary: 'Model asynchronous operations accurately with `Promise<T>`, typed `Promise.all` tuples, and recoverable discriminated `Result` objects.',
          whyImportant: 'JavaScript throws untyped exceptions cleanly at runtime—discriminated `{ ok: true; data: T } | { ok: false; err: string }` forces callers to handle failures at compile time!',
          realWorldUse: 'Next.js Server Actions, resilient `fetch` SDK wrappers, and parallel API data loading.',
          explanation: [
            'Every `async` function MUST return `Promise<T>` cleanly. When awaiting `Promise.all([fetchUser(), fetchOrders()])`, TypeScript preserves exact heterogeneous tuple types `[User, Order[]]` automatically!',
            'For recoverable business/network errors, returning a discriminated `Result<T>` keeps error handling explicit right inside type checking rather than forgotten `try/catch` blocks.'
          ],
          howItWorks: '`Promise.allSettled` returns `{ status: "fulfilled", value } | { status: "rejected", reason }`, narrowed cleanly via `r.status === "fulfilled"`.',
          syntax: 'function toResult(ok: boolean, val: string): string {\n  return ok ? "OK:" + val : "ERR:" + val;\n}',
          keyRules: ['Annotate explicit `Promise<T>` return types on async API helpers.', 'Prefer `Promise.all` for independent awaits and `Promise.allSettled` when partial failures should survive.', 'Return structured `{ ok: true, value } | { ok: false, error }` for expected validation/network failures.'],
          commonMistakes: ['Forgetting `await` before an async function returning `Promise<boolean>` and checking `if (hasAccess())`—always truthy because a Promise object is ALWAYS truthy!!', 'Typing `catch (e: any)` instead of narrowing `unknown`.'],
          terminology: [
            { term: 'Result Union Pattern', definition: 'Explicit `{ ok: true, data } | { ok: false, error }` return ensuring failure branches cannot be ignored.' },
            { term: 'Promise Tuple Inference', definition: 'Automatic preservation of mixed array element types returned from `Promise.all([pA, pB])`.' }
          ],
          code: 'function settleLabel(status: string, payload: string): string {\n  if (status === "fulfilled") return "VALUE:" + payload;\n  return "REASON:" + payload;\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "fulfilled:ready";\nconst [st, pl] = inp.split(":");\nconsole.log(settleLabel(st, pl ?? ""));',
          expectedOutput: 'VALUE:ready',
          lineByLine: [
            { line: 'if (status === "fulfilled")', explanation: 'Models clean branching over `PromiseSettledResult<T>` states.' }
          ],
          exercise: {
            title: 'Typed Result Formatter (`ok` vs `err`)',
            question: 'Write `formatOutcome(ok: boolean, text: string): string` returning `"DATA:" + text` when true else `"ERR:" + text`. Parse `"ok,msg"` from `stdin` (default `"false,Network"`).',
            requirements: ['Model boolean/status Result discrimination cleanly'],
            starterCode: 'function formatOutcome(ok: boolean, text: string): string {\n  // Return DATA: or ERR:\n  return "";\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "false,Network";\nconst [flag, txt] = raw.split(",");\nconsole.log(formatOutcome(flag === "true", txt ?? ""));',
            hint: 'return ok ? "DATA:" + text : "ERR:" + text;',
            testCases: [
              { input: 'false,Network', expectedOutput: 'ERR:Network' },
              { input: 'true,User42', expectedOutput: 'DATA:User42' }
            ],
            solutionCode: 'function formatOutcome(ok: boolean, text: string): string {\n  return ok ? "DATA:" + text : "ERR:" + text;\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "false,Network";\nconst [flag, txt] = raw.split(",");\nconsole.log(formatOutcome(flag === "true", txt ?? ""));',
            solutionExplanation: 'Separating success and error values eliminates unguarded truthy/null bugs across async callers.'
          },
          mcqs: [
            { q: 'Why does `async function isReady(): Promise<boolean>` cause a subtle bug if a caller forgets `await` inside `if (isReady())`?', opts: ['Compile error always', 'A non-awaited `Promise` object is ALWAYS truthy! Enable ESLint `no-floating-promises` / `no-misused-promises`!', 'Throws TypeError', 'Evaluates false'], ans: 1, exp: '@typescript-eslint/no-misused-promises catches un-awaited promises inside booleans/conditionals immediately.' },
            { q: 'What type does `const [u, posts] = await Promise.all([getUser(), getPosts()])` infer in TypeScript?', opts: ['any[]', 'Exact `[User, Post[]]` heterogeneous tuple cleanly preserving both types!', 'Promise[]', 'unknown[]'], ans: 1, exp: 'TS maps `Promise.all` tuple inputs directly to unwrapped tuple outputs.' },
            { q: 'How do you filter only successful values out of `Promise.allSettled` results safely in TypeScript?', opts: ['results.filter(r => r.value)', 'Check `r.status === "fulfilled"` inside a loop or type guard to unlock `r.value`!', 'Cast as any[]', 'results.map(r => r.data)'], ans: 1, exp: 'Only `status === "fulfilled"` guarantees `.value` exists cleanly on `PromiseSettledResult`.' },
            { q: 'Why wrap expected API errors inside `Result<T, E>` instead of throwing everything?', opts: ['Faster exceptions', 'TS does not track checked thrown types, whereas `Result<T, E>` makes failure branches visible in signatures!', 'Smaller files', 'Avoids async'], ans: 1, exp: 'TS signatures only declare return types, never `throws E` lists.' },
            { q: 'Which DOM/Node option cancels in-flight async `fetch()` calls safely in React `useEffect`?', opts: ['Promise.cancel()', 'AbortController signal passed to `fetch(url, { signal })`', 'clearTimeout(fetch)', 'setImmediate'], ans: 1, exp: 'AbortController aborts stale async network calls on unmount cleanly.' }
          ]
        },
        {
          id: 'ts-inheritance-abstract',
          title: 'Inheritance (`extends`), Abstract Classes & Polymorphic Interfaces',
          chapterTitle: 'Chapter 3: OOP & Advanced Types',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['super() constructor ordering', 'override keyword (noImplicitOverride)', 'abstract classes vs interfaces', 'Composition over deep hierarchies'],
          shortSummary: 'Share base templates safely via `abstract` classes and `override` annotations while keeping inheritance hierarchies shallow.',
          whyImportant: 'Enabling `"noImplicitOverride": true` stops subclass methods from accidentally shadowing or missing renamed base methods cleanly!',
          realWorldUse: 'Framework adapter base classes, plugin drivers, and shared HTTP client wrappers.',
          explanation: [
            'Mark overridden methods with TypeScript 4.3+ **`override`** (`override area(): number`) so renaming a base method immediately catches broken subclasses at compile time!',
            'Prefer shallow 1-level `abstract` templates + interface composition rather than fragile 4-level class trees.'
          ],
          howItWorks: '`abstract` base classes cannot be instantiated directly (`new Base()` fails compilation).',
          syntax: 'class Rect {\n  constructor(w: number, h: number) {}\n}',
          keyRules: ['Enable `"noImplicitOverride": true` in `tsconfig.json`.', 'Always call `super(...)` first in derived constructors.', 'Keep concrete inheritance shallow; favor interface composition for pluggable behaviors.'],
          commonMistakes: ['Silently misspelling a base override (`overriden()` without `override`) so parent stub runs instead.', 'Deep multi-level inheritance chains locking shared state.'],
          terminology: [{ term: 'noImplicitOverride', definition: 'TS flag requiring explicit `override` keyword whenever a subclass redeclares a parent method.' }],
          code: 'class Logger {\n  fmt(m: string): string { return "LOG:" + m; }\n}\nclass PrefixLogger extends Logger {\n  fmt(m: string): string { return "[APP] " + super.fmt(m); }\n}\nconsole.log(new PrefixLogger().fmt("ok"));',
          expectedOutput: '[APP] LOG:ok',
          lineByLine: [{ line: 'super.fmt(m)', explanation: 'Delegates formatting to parent implementation cleanly before prefixing.' }],
          exercise: {
            title: 'Polymorphic Discount Calculator',
            question: 'Write `class Pricing` returning `apply(p: number): number` (`p`), subclass `PercentPricing extends Pricing` applying 20% off (`Math.round(p * 0.8)`), test on `stdin` price (default `"100"`), and log result.',
            requirements: ['Extend Pricing and override apply cleanly'],
            starterCode: 'class Pricing {\n  apply(p: number): number { return p; }\n}\n// Extend PercentPricing (20% off rounded)\nconst price = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "100");\nconsole.log(new PercentPricing().apply(price));',
            hint: 'class PercentPricing extends Pricing { apply(p: number): number { return Math.round(p * 0.8); } }',
            testCases: [{ input: '100', expectedOutput: '80' }, { input: '50', expectedOutput: '40' }],
            solutionCode: 'class Pricing {\n  apply(p: number): number { return p; }\n}\nclass PercentPricing extends Pricing {\n  apply(p: number): number { return Math.round(p * 0.8); }\n}\nconst price = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "100");\nconsole.log(new PercentPricing().apply(price));',
            solutionExplanation: 'Derived subclass overrides `apply()` cleanly while keeping `Pricing` contract.'
          },
          mcqs: [
            { q: 'What bug does `"noImplicitOverride": true` prevent in TypeScript subclasses?', opts: ['Forgetting super()', 'Silent mismatch when a parent renames or removes a method you intended to override!', 'Private leaks', 'Double inheritance'], ans: 1, exp: '`override` links subclass methods strictly to existing parent definitions.' },
            { q: 'Can you run `new BaseAdapter()` on an `abstract class BaseAdapter`?', opts: ['Yes', 'Compile error: Cannot create an instance of an abstract class', 'Returns null', 'Runtime panic'], ans: 1, exp: 'Abstract classes require a concrete subclass implementing all `abstract` members.' },
            { q: 'How many parent classes can a TypeScript class extend directly via `extends`?', opts: ['Unlimited', 'Single parent class only (though it can `implements` multiple interfaces cleanly!)', 'Two', 'None'], ans: 1, exp: 'Single class inheritance + multi-interface `implements`.' },
            { q: 'What MUST run before `this.x = 1` inside a subclass constructor?', opts: ['Object.freeze', 'super(...)', 'return this', 'async init'], ans: 1, exp: 'Parent initialization creates `this` before child assigns fields.' },
            { q: 'When should you prefer `implements Interface` + function props over `abstract class`?', opts: ['Always when shared state isn\'t needed cleanly keeping React/testing lightweight and composable', 'Never', 'Only Node', 'Only CSS'], ans: 0, exp: 'Interfaces + composition require zero inheritance coupling.' }
          ]
        },
        {
          id: 'ts-error-boundaries',
          title: 'Structured Error Handling, `Error` Subclasses & Safe `catch (err: unknown)`',
          chapterTitle: 'Chapter 3: OOP & Advanced Types',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Custom Error subclasses + cause', 'Unknown catch variable narrowing', 'Domain error codes', 'Never throwing raw strings'],
          shortSummary: 'Design inspectable typed Error hierarchies preserving original causes (`{ cause }`) and narrow `catch (err: unknown)` safely.',
          whyImportant: 'Throwing raw strings (`throw "failed"`) loses stack traces completely, whereas typed Error subclasses carry HTTP status codes and original causes cleanly!',
          realWorldUse: 'Express/Fastify global error middleware, SDK `ApiError`, and form submission error handling.',
          explanation: [
            'Always throw `Error` instances (never strings or plain objects) and pass `{ cause: err }` (ES2022) when rethrowing lower-level failures.',
            'Inside `catch (err: unknown)`, extract messages cleanly via helper `getErrorMessage(err)` inspecting `err instanceof Error`.'
          ],
          howItWorks: 'Strict mode sets caught values to `unknown`, forcing callers to prove `.message` exists before touching it.',
          syntax: 'function errMsg(e: unknown): string {\n  return e instanceof Error ? e.message : String(e);\n}',
          keyRules: ['Throw `Error` or custom `Error` subclasses exclusively—never strings.', 'Narrow `catch (err)` from `unknown` using `instanceof` checks.', 'Preserve wrapped error chains via `new Error("msg", { cause: err })`.'],
          commonMistakes: ['Writing `catch (e) { console.log(e.message); }` without `e instanceof Error` (`Property message does not exist on type unknown`).', 'Swallowing exceptions in empty `catch {}` blocks.'],
          terminology: [{ term: 'Error Cause (ES2022)', definition: 'Standard `new Error(msg, { cause })` property preserving underlying root failures.' }],
          code: 'class AppError extends Error {\n  code: number;\n  constructor(code: number, msg: string) { super(msg); this.code = code; }\n}\nfunction safeRun(bad: boolean): string {\n  try {\n    if (bad) throw new AppError(404, "Missing");\n    return "OK";\n  } catch (e: unknown) {\n    return e instanceof AppError ? e.code + ":" + e.message : "UNKNOWN";\n  }\n}\nconsole.log(safeRun(true));',
          expectedOutput: '404:Missing',
          lineByLine: [{ line: 'e instanceof AppError', explanation: 'Narrows `unknown` exception cleanly to inspect custom `.code` and `.message`.' }],
          exercise: {
            title: 'Unknown Catch Narrowing Helper',
            question: 'Write `formatCaught(mode: string): string`: throw `new Error("bad input")` when `mode === "err"`, throw `"raw-text"` when `"str"`, else return `"CLEAN"`, catching `unknown` and printing `"ERR:bad input"` / `"OTHER:raw-text"`. Test with `stdin` (default `"err"`).',
            requirements: ['Narrow unknown error using instanceof Error'],
            starterCode: 'function formatCaught(mode: string): string {\n  try {\n    if (mode === "err") throw new Error("bad input");\n    if (mode === "str") throw "raw-text";\n    return "CLEAN";\n  } catch (e: unknown) {\n    // Narrow unknown e cleanly\n    return "OTHER:" + String(e);\n  }\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "err";\nconsole.log(formatCaught(inp));',
            hint: 'if (e instanceof Error) return "ERR:" + e.message; return "OTHER:" + String(e);',
            testCases: [{ input: 'err', expectedOutput: 'ERR:bad input' }, { input: 'str', expectedOutput: 'OTHER:raw-text' }],
            solutionCode: 'function formatCaught(mode: string): string {\n  try {\n    if (mode === "err") throw new Error("bad input");\n    if (mode === "str") throw "raw-text";\n    return "CLEAN";\n  } catch (e: unknown) {\n    if (e instanceof Error) return "ERR:" + e.message;\n    return "OTHER:" + String(e);\n  }\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "err";\nconsole.log(formatCaught(inp));',
            solutionExplanation: 'Distinguishes proper Error instances cleanly from arbitrary thrown values.'
          },
          mcqs: [
            { q: 'Why does `throw "Database failed";` hurt production debugging compared to `throw new Error("Database failed")`?', opts: ['SyntaxError', 'Raw strings attach ZERO stack trace or line numbers!', 'Blocks async', 'Ignored by catch'], ans: 1, exp: 'Only `Error` instances capture call-site stack traces cleanly.' },
            { q: 'What ES2022 `Error` option preserves original root-cause exceptions when wrapping failures?', opts: ['innerError', 'new Error("User save failed", { cause: err })', 'wrap()', 'Error.chain'], ans: 1, exp: 'Setting `cause` lets loggers print the full failure chain.' },
            { q: 'Why set `"lib": ["ES2022"]` when referencing `err.cause` in TypeScript?', opts: ['Optional', 'Pre-ES2022 TS type definitions omit the `cause` option on `ErrorConstructor`', 'Browser only', 'Runtime speed'], ans: 1, exp: '`cause` was standardized in ES2022.' },
            { q: 'What compiler option turns `catch (err)` from `any` into safe `unknown`?', opts: ['noImplicitAny', 'useUnknownInCatchVariables (enabled automatically by `strict: true`!)', 'strictNullChecks', 'alwaysStrict'], ans: 1, exp: 'Included automatically inside `"strict": true` since TS 4.4.' },
            { q: 'When `class HttpError extends Error` runs in modern ES2022+ targets, why should custom error constructors set `this.name = "HttpError"`?', opts: ['Required to throw', 'Cleanly identifies the custom error class inside logs/monitoring (`HttpError: ...` instead of generic `Error: ...`)', 'Fixes stack overflow', 'Strict mode rule'], ans: 1, exp: 'Setting `this.name` improves log aggregation and alerts.' }
          ]
        },
        {
          id: 'ts-files-paths-node',
          title: 'Typed File I/O (`node:fs/promises`), Path Resolution & Env Typing',
          chapterTitle: 'Chapter 3: OOP & Advanced Types',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['node:fs/promises async reading', 'node:path join vs resolve', 'Encoding utf8 returning string vs Buffer', 'Typed EnvConfig validation'],
          shortSummary: 'Distinguish `Buffer` vs `string` returns in `@types/node` file I/O and load typed configs cleanly without unsafe `process.env` casts.',
          whyImportant: 'Calling `fs.readFile(p)` without `"utf8"` returns a binary `Buffer` whereas adding `"utf8"` returns a `string`—TypeScript overloads catch this instantly!',
          realWorldUse: 'CLI generators, Node config loaders, log parsers, and build scripts.',
          explanation: [
            'Import built-ins with explicit **`node:`** scheme (`import fs from "node:fs/promises";`) so @types/node distinguishes binary `Buffer` vs `"utf8"` `string` overloads cleanly.',
            'Type `process.env` reads honestly: every key on `process.env` has type `string | undefined`, so validate required tokens cleanly at startup!'
          ],
          howItWorks: 'Validating env keys once into a frozen `AppConfig` object protects downstream modules from repeated `undefined` checks.',
          syntax: 'function sanitizeFile(name: string): string { return name.replace(/[^a-zA-Z0-9._-]/g, ""); }',
          keyRules: ['Always pass `"utf8"` when calling `fs.readFile` for text so TS infers `string`.', 'Treat every `process.env.KEY` as `string | undefined` until validated.', 'Sanitize user filenames before joining paths to block `../` traversal.'],
          commonMistakes: ['Writing `process.env.SECRET!` directly and crashing mid-flight in CI.', 'Writing raw `"uploads/" + filename` with untrusted `../` paths.'],
          terminology: [{ term: 'node: Protocol Imports', definition: 'Explicit Node built-in specifier (`node:path`, `node:fs/promises`) preventing npm package shadowing.' }],
          code: 'function normalizeSlugPath(dir: string, file: string): string {\n  const clean = file.replaceAll("..", "").replace(/^\\/+/, "");\n  return dir.replace(/\\/+$/, "") + "/" + clean;\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "../cfg.json";\nconsole.log(normalizeSlugPath("/data", inp));',
          expectedOutput: '/data/cfg.json',
          lineByLine: [{ line: 'file.replaceAll("..", "")', explanation: 'Strips parent-traversal sequences cleanly before joining.' }],
          exercise: {
            title: 'Env Reader & Safe Path Normalizer',
            question: 'Write `resolveEnvPort(val: string | undefined): number` returning parsed integer `1..65535` if valid else `3000`. Test with `stdin` (default `""`).',
            requirements: ['Treat input cleanly as string | undefined matching process.env'],
            starterCode: 'function resolveEnvPort(val: string | undefined): number {\n  // Parse valid integer port 1..65535 else 3000\n  return 3000;\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : undefined;\nconsole.log(resolveEnvPort(inp));',
            hint: 'if (!val) return 3000; const n = Number(val); return Number.isInteger(n) && n >= 1 && n <= 65535 ? n : 3000;',
            testCases: [{ input: '', expectedOutput: '3000' }, { input: '8080', expectedOutput: '8080' }],
            solutionCode: 'function resolveEnvPort(val: string | undefined): number {\n  if (!val) return 3000;\n  const n = Number(val);\n  return Number.isInteger(n) && n >= 1 && n <= 65535 ? n : 3000;\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : undefined;\nconsole.log(resolveEnvPort(inp));',
            solutionExplanation: 'Validates optional environment variable cleanly into guaranteed bounded `number`.'
          },
          mcqs: [
            { q: 'Why does `fs.readFile("a.txt")` return `Promise<Buffer>` while `fs.readFile("a.txt", "utf8")` returns `Promise<string>`?', opts: ['Random choice', 'TypeScript function overload resolution inspects the encoding argument cleanly!', 'Buffer is deprecated', 'Async error'], ans: 1, exp: 'Providing `"utf8"` switches return overload from `Buffer` to `string`.' },
            { q: 'What type does `@types/node` assign to `process.env.DATABASE_URL`?', opts: ['string', 'string | undefined', 'any', 'string | null'], ans: 1, exp: 'Missing OS env vars always evaluate `undefined` at runtime.' },
            { q: 'Why import `"node:fs/promises"` instead of `"fs"` for Node servers?', opts: ['Older Node compat', 'Explicit `node:` built-in clarity + non-blocking async promises instead of event-loop blocking `*Sync` calls!', 'Faster strings', 'JSON built-in'], ans: 1, exp: 'Blocking `*Sync` calls freeze concurrent HTTP requests in Node.' },
            { q: 'In TypeScript paths, why avoid `import.meta.dirname` vs `fileURLToPath` without checking Node version?', opts: ['No types', '`import.meta.dirname` requires Node 20.11+ & matching `@types/node` version', 'ESM forbids paths', 'Windows fails'], ans: 1, exp: 'Check engine/types targets when choosing ESM path helpers.' },
            { q: 'What security risk happens if user path `"../../etc/passwd"` enters `path.join("/app/public", userFile)`?', opts: ['No risk—join escapes `..`', '`path.join` resolves `..` upward OUTSIDE `/app/public` unless you verify `resolved.startsWith(base + path.sep)`!', 'Throws TypeError', 'Becomes empty'], ans: 1, exp: 'Always verify resolved paths stay strictly inside the allowed root directory.' }
          ]
        }
      ]
    },
    {
      id: 'ts-m4-advanced',
      title: 'Module 4: Modules, `.d.ts` Declarations, Zod Validation & Testing',
      description: 'ESM import type & tsconfig paths, ambient .d.ts declarations, runtime schema validation (Zod), React/Node TS patterns, and Vitest.',
      topics: [
        {
          id: 'ts-modules-declarations',
          title: 'ES Modules (`import type`), `.d.ts` Declaration Files & Strict Exports',
          chapterTitle: 'Chapter 4: Ecosystem, Schemas & Tooling',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['`import type` & `export type`', 'Ambient `.d.ts` declarations', 'DefinitelyTyped (`@types/*`)', 'Dual CJS/ESM publishing'],
          shortSummary: 'Organize multi-file TS apps cleanly with `import type`, `@types/*` definitions, and ambient `.d.ts` module declarations.',
          whyImportant: 'Mixing type imports with runtime circular imports breaks Node ESM and bloats Vite chunks unless `import type` separates compile-time types cleanly.',
          realWorldUse: 'Vite env typing (`vite/client`), npm package `.d.ts` emission, and third-party `@types/node` integration.',
          explanation: [
            'Always write **`import type { User } from "./types"`** when importing interfaces/types only—bundlers drop the entire import cleanly without adding circular module dependencies.',
            'Type-only `.d.ts` files supply autocomplete for JS libraries (`@types/express`, `@types/node`) or custom asset imports (`*.svg`, `ImportMetaEnv`).'
          ],
          howItWorks: 'Setting `"declaration": true` instructs `tsc` to generate matching `.d.ts` files alongside library JS builds.',
          syntax: '// Explicit type-only export/import hygiene:\nexport function buildVersionTag(pkg: string): string { return pkg + ".d.ts"; }',
          keyRules: ['Enable `"verbatimModuleSyntax": true` to enforce clean `import type` hygiene.', 'Put shared global window/module declarations in a dedicated `env.d.ts` rather than scattering `declare global`.', 'Validate npm package `.d.ts` exports with publint / `arethetypeswrong` before publishing.'],
          commonMistakes: ['Importing a heavy module value accidentally when only its interface was needed (`import { Foo }` instead of `import type { Foo }`).', 'Putting executable code inside a `.d.ts` declaration file (forbidden!).'],
          terminology: [
            { term: 'Declaration File (.d.ts)', definition: 'Type-only signature file describing JS libraries with zero executable code.' },
            { term: 'import type', definition: 'TS syntax marking an import as purely compile-time so emitted JS drops it cleanly.' }
          ],
          code: 'function pkgManifest(name: string, hasTypes: boolean): string {\n  return name + (hasTypes ? ":@types" : ":untyped");\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "lodash";\nconsole.log(pkgManifest(inp, true));',
          expectedOutput: 'lodash:@types',
          lineByLine: [
            { line: 'hasTypes ? ":@types" : ":untyped"', explanation: 'Checks package type metadata status cleanly.' }
          ],
          exercise: {
            title: 'Package Definition Formatter',
            question: 'Write `dtsName(moduleName: string): string` stripping leading `@scope/` cleanly if present and returning `"@types/" + moduleName` (or replacing `/` with `__` for scoped packages `@a/b` -> `@types/a__b`). Test with `stdin` (default `"node"`).',
            requirements: ['Handle both unscoped (`node`) and scoped (`@org/pkg`) conventions accurately'],
            starterCode: 'function dtsName(mod: string): string {\n  // Format DefinitelyTyped package name\n  return "";\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "node";\nconsole.log(dtsName(inp));',
            hint: 'return "@types/" + (mod.startsWith("@") ? mod.slice(1).replace("/", "__") : mod);',
            testCases: [
              { input: 'node', expectedOutput: '@types/node' },
              { input: '@babel/core', expectedOutput: '@types/babel__core' }
            ],
            solutionCode: 'function dtsName(mod: string): string {\n  const clean = mod.startsWith("@") ? mod.slice(1).replace("/", "__") : mod;\n  return "@types/" + clean;\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "node";\nconsole.log(dtsName(inp));',
            solutionExplanation: 'Follows exact DefinitelyTyped naming convention for scoped and unscoped npm packages.'
          },
          mcqs: [
            { q: 'What guarantees an `import` produces ZERO runtime import side-effect or circular dependency in emitted JavaScript?', opts: ['import * as ...', 'import type { MyType } from "./mod";', 'require()', 'import default'], ans: 1, exp: '`import type` guarantees total erasure during compilation.' },
            { q: 'Where do you get TypeScript types for untyped Node packages like `express` or `node` built-ins?', opts: ['Rewrite in Rust', 'Install `npm i -D @types/express @types/node`', 'Disable strict', 'tsconfig noCheck'], ans: 1, exp: 'DefinitelyTyped (`@types/*`) supplies community `.d.ts` definitions cleanly.' },
            { q: 'Can a `.d.ts` file contain `function add(a: number, b: number) { return a + b; }` implementation bodies?', opts: ['Yes', 'No—`.d.ts` files are ambient signature-only declarations without implementations (`declare function add...`)', 'Only const', 'Only classes'], ans: 1, exp: 'Implementations belong inside `.ts` files; `.d.ts` holds declarations only.' },
            { q: 'Which `tsconfig` option tells `tsc` to generate `.d.ts` files automatically for library authors?', opts: ['emitDecoratorMetadata', 'declaration: true', 'sourceMap: true', 'noEmit: true'], ans: 1, exp: '`declaration: true` emits `.d.ts` alongside JS builds.' },
            { q: 'Why run `"moduleResolution": "nodenext"` cleanly on Node 22 ESM TypeScript servers?', opts: ['Allows omitting file extensions everywhere', 'Validates exact `.js` / `package.json` `exports` resolution matching real Node ESM runtime behavior', 'Disables import type', 'Uses CommonJS'], ans: 1, exp: '`nodenext` keeps TypeScript imports aligned 1:1 with Node’s actual ESM resolver.' }
          ]
        },
        {
          id: 'ts-zod-runtime-schemas',
          title: 'Runtime Boundary Validation (`Zod` / Manual Schema Parsers)',
          chapterTitle: 'Chapter 4: Ecosystem, Schemas & Tooling',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Compile-time vs runtime schema drift', 'Zod `z.object()` + `z.infer` single source', 'Validating `process.env` & API bodies', 'Fail-fast error formatting'],
          shortSummary: 'Bridge TypeScript’s compile-time types and runtime reality by parsing untrusted JSON, `.env`, and HTTP forms with runtime schemas.',
          whyImportant: '90% of TypeScript runtime crashes trace back to trusting unvalidated API JSON or missing env vars (`process.env.API_KEY`)!',
          realWorldUse: 'tRPC endpoints, Next.js Server Actions, Fastify/Express body parsers, and boot-time env checks.',
          explanation: [
            'With **Zod** (`const UserSchema = z.object({ id: z.number(), email: z.string().email() })`), ONE definition creates BOTH your runtime validator (`.safeParse(json)`) AND your compile-time TS type (`type User = z.infer<typeof UserSchema>`)!',
            'Validate `process.env` at server startup immediately so missing secrets crash cleanly in millisecond 1 rather than at 3 AM when a payment hits!'
          ],
          howItWorks: '`.safeParse(input)` returns a discriminated `{ success: true, data }` or `{ success: false, error }` without throwing.',
          syntax: 'function parseUserDto(raw: unknown): string {\n  // Check keys + types explicitly before returning DTO\n  return typeof raw === "string" ? raw : "";\n}',
          keyRules: ['Parse untrusted inputs (API bodies, URL params, localStorage, env vars) at the outer boundary.', 'Derive TypeScript types from schemas (`z.infer<typeof Schema>`) instead of writing matching interfaces twice.', 'Never silently treat malformed inputs as valid defaults without logging/rejecting.'],
          commonMistakes: ['Writing `const payload = req.body as OrderRequest` straight into a database write.', 'Checking only `if (payload)` truthiness without verifying nested field types (`typeof payload.qty === "number" && payload.qty > 0`).'],
          terminology: [
            { term: 'Schema-First Typing', definition: 'Single runtime validation schema from which static TypeScript types are automatically inferred.' },
            { term: 'Boundary Validation', definition: 'Checking untrusted external data once at application entry so internal core logic operates on trusted types.' }
          ],
          code: 'function validateOrder(qty: unknown, price: unknown): string {\n  if (typeof qty !== "number" || !Number.isInteger(qty) || qty <= 0) return "ERR:qty";\n  if (typeof price !== "number" || price < 0) return "ERR:price";\n  return "VALID:" + (qty * price);\n}\nconsole.log(validateOrder(3, 15));',
          expectedOutput: 'VALID:45',
          lineByLine: [
            { line: 'typeof qty !== "number" || !Number.isInteger(qty) || qty <= 0', explanation: 'Enforces integer > 0 constraint at runtime cleanly.' }
          ],
          exercise: {
            title: 'JSON Boundary Schema Validator',
            question: 'Write `parseEvent(jsonStr: string): string`: parse JSON, ensure object non-null with non-empty string `type` and finite positive number `ms` (`> 0`), returning `"OK:<type>@<ms>"` else `"INVALID"`. Test with `stdin`.',
            requirements: ['Handle invalid JSON syntax, missing keys, and bad field types safely'],
            starterCode: 'function parseEvent(jsonStr: string): string {\n  try {\n    const v: unknown = JSON.parse(jsonStr);\n    // Validate object non-null, non-empty string type, positive number ms\n    return "INVALID";\n  } catch {\n    return "INVALID";\n  }\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "{\\"type\\":\\"boot\\",\\"ms\\":120}";\nconsole.log(parseEvent(inp));',
            hint: 'Check `typeof v === "object" && v !== null && !Array.isArray(v)`, validate `typeof o.type === "string" && o.type.trim()`, and `typeof o.ms === "number" && Number.isFinite(o.ms) && o.ms > 0`.',
            testCases: [
              { input: '{"type":"boot","ms":120}', expectedOutput: 'OK:boot@120' },
              { input: '{"type":"boot","ms":-5}', expectedOutput: 'INVALID' }
            ],
            solutionCode: 'function parseEvent(jsonStr: string): string {\n  try {\n    const v: unknown = JSON.parse(jsonStr);\n    if (typeof v !== "object" || v === null || Array.isArray(v)) return "INVALID";\n    const rec = v as Record<string, unknown>;\n    if (typeof rec.type !== "string" || !rec.type.trim()) return "INVALID";\n    if (typeof rec.ms !== "number" || !Number.isFinite(rec.ms) || rec.ms <= 0) return "INVALID";\n    return "OK:" + rec.type.trim() + "@" + rec.ms;\n  } catch {\n    return "INVALID";\n  }\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "{\\"type\\":\\"boot\\",\\"ms\\":120}";\nconsole.log(parseEvent(inp));',
            solutionExplanation: 'Validates JSON parsing, object shape, non-empty string, and finite positive range at the boundary.'
          },
          mcqs: [
            { q: 'Why use `z.infer<typeof UserSchema>` in full-stack TypeScript projects?', opts: ['Smaller CSS bundle', 'Maintains ONE definition that generates both runtime validation AND static TS types without drift', 'Avoids async', 'Skips JSON.parse'], ans: 1, exp: 'Single source of truth stops runtime checks and compile-time types from diverging.' },
            { q: 'Which error arises if `validateEnv()` only runs lazily inside the `/checkout` endpoint rather than server startup?', opts: ['TypeScript fails', 'Missing API keys silently pass CI/deploy and crash only when real users hit `/checkout`!', 'Better performance', 'No impact'], ans: 1, exp: 'Fail-fast validation on boot catches misconfigured environments immediately.' },
            { q: 'How does Zod’s `.safeParse(data)` behave differently from `.parse(data)`?', opts: ['Skips number checks', '`.safeParse()` returns `{ success, data/error }` object cleanly instead of throwing exceptions', 'Mutates input', 'Runs async'], ans: 1, exp: '`.safeParse()` pairs naturally with typed `if (!res.success)` guards.' },
            { q: 'What runtime trap does `typeof payload.amount === "number"` MISS by itself unless checked alongside `Number.isFinite`?', opts: ['Strings', '`NaN` and `Infinity` both pass `typeof x === "number"` in JS!', 'Zero', 'Negative numbers'], ans: 1, exp: 'Always pair numeric validation with `Number.isFinite(n)` cleanly!' },
            { q: 'Why strip extra unknown keys cleanly (`z.object(...).strict()` or explicit pick) before saving request JSON to a database?', opts: ['Shorter SQL strings', 'Prevents mass-assignment tampering (`role: "admin"`) cleanly', 'Faster GC', 'UTF-8 compliance'], ans: 1, exp: 'Explicit allowlisted fields protect sensitive database columns.' }
          ]
        },
        {
          id: 'ts-testing-debugging',
          title: 'Testing TypeScript (Vitest, Type Tests & Clean TS Best Practices)',
          chapterTitle: 'Chapter 4: Ecosystem, Schemas & Tooling',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Vitest + tsconfig integration', 'expectTypeOf compile-time assertions', 'ESLint typescript-eslint rules', 'Clean TS idioms'],
          shortSummary: 'Test both runtime behavior and compile-time type contracts using Vitest, `expectTypeOf`, and modern `@typescript-eslint` linting.',
          whyImportant: 'Unit tests prove runtime outputs while `tsc --noEmit` + `expectTypeOf` catch silent API type regressions before teammates upgrade.',
          realWorldUse: 'Monorepo library CI (`tsc --noEmit && vitest run && eslint .`), SDK compatibility tests.',
          explanation: [
            'Run `tsc --noEmit` in CI alongside unit tests (Vitest understands `tsconfig` aliases and TypeScript directly with zero Babel setup!).',
            'Pair runtime `expect(fn(x)).toBe(y)` assertions with `expectTypeOf(fn(x)).toEqualTypeOf<MyDto>()` for critical public SDK helpers.'
          ],
          howItWorks: 'Testing pure functions decoupled from DOM/HTTP side effects makes TS test suites execute in milliseconds.',
          syntax: 'function assertEq(actual: string, expected: string): void {\n  if (actual !== expected) throw new Error("Mismatch");\n}',
          keyRules: ['Keep `tsc --noEmit` inside every CI pipeline—bundlers alone (`vite build`) often strip types WITHOUT reporting TS type errors!', 'Prefer pure functions returning typed values for trivial deterministic unit tests.', 'Ban `any` via `@typescript-eslint/no-explicit-any`.'],
          commonMistakes: ['Running ONLY `vite build` in CI and thinking types are clean (`vite build` does NOT run full `tsc` checking unless configured)!', 'Using `@ts-ignore` instead of `@ts-expect-error` (which catches fixed suppressions cleanly later!).'],
          terminology: [
            { term: '@ts-expect-error vs @ts-ignore', definition: '`@ts-expect-error` errors cleanly if the suppressed line stops failing later, preventing dead ignores.' },
            { term: 'tsc --noEmit', definition: 'Full compiler type verification pass generating zero output files.' }
          ],
          code: 'function slugify(s: string): string {\n  return s.trim().toLowerCase().replaceAll(" ", "-");\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "Clean TS Code";\nconst out = slugify(inp);\nconsole.log(out);',
          expectedOutput: 'clean-ts-code',
          lineByLine: [
            { line: 's.trim().toLowerCase().replaceAll(" ", "-")', explanation: 'Pure deterministic helper easy to assert cleanly in Vitest.' }
          ],
          exercise: {
            title: 'Assertion-Verified Pure String Normalizer',
            question: 'Implement `assertEqual(a: string, b: string): void` throwing Error on mismatch, verify `"hello-world"` on `" Hello World "`, and test `stdin` (default `"TS Unit Test"`) logging `"PASS:" + norm(inp)`.',
            requirements: ['Keep helper pure, verify base expectation with assertEqual, then print PASS result'],
            starterCode: 'function norm(s: string): string {\n  return s.trim().toLowerCase().replaceAll(" ", "-");\n}\nfunction assertEqual(a: string, b: string): void {\n  if (a !== b) throw new Error(a + " !== " + b);\n}\nassertEqual(norm(" Hello World "), "hello-world");\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "TS Unit Test";\nconsole.log("PASS:" + norm(inp));',
            hint: 'Ensure norm trims, lowercases, and replaces spaces cleanly with hyphens.',
            testCases: [
              { input: 'TS Unit Test', expectedOutput: 'PASS:ts-unit-test' },
              { input: ' Strict Mode ', expectedOutput: 'PASS:strict-mode' }
            ],
            solutionCode: 'function norm(s: string): string {\n  return s.trim().toLowerCase().replaceAll(" ", "-");\n}\nfunction assertEqual(a: string, b: string): void {\n  if (a !== b) throw new Error(a + " !== " + b);\n}\nassertEqual(norm(" Hello World "), "hello-world");\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "TS Unit Test";\nconsole.log("PASS:" + norm(inp));',
            solutionExplanation: 'Self-verifying assertion checks invariant before emitting passing output.'
          },
          mcqs: [
            { q: 'Why MUST Vite / esbuild TypeScript projects still run `tsc --noEmit` in CI?', opts: ['Minifies JS', 'Vite and esbuild strip TS types for speed WITHOUT checking type errors—only `tsc` type-checks!', 'Creates sourcemaps', 'Compiles CSS'], ans: 1, exp: 'Remember `npm run build` runs `tsc -b && vite build` specifically so `tsc` validates types!' },
            { q: 'Why choose `// @ts-expect-error` over `// @ts-ignore` when deliberately suppressing a negative type test?', opts: ['Ignores runtime', '`@ts-expect-error` notifies you immediately once the underlying bug is fixed so stale suppressions are removed!', 'Faster compile', 'Works in JSX only'], ans: 1, exp: '`@ts-expect-error` prevents dead ignore comments accumulating.' },
            { q: 'What ESLint rule catches forgotten `await` calls on async functions cleanly?', opts: ['no-unused-vars', '@typescript-eslint/no-floating-promises', 'prefer-const', 'eqeqeq'], ans: 1, exp: 'no-floating-promises guarantees Promises are awaited, returned, or `.catch()`ed.' },
            { q: 'What does Vitest’s `expectTypeOf(res).toEqualTypeOf<User>()` test?', opts: ['Runtime schema fields', 'Static TypeScript compile-time type equivalence', 'Browser rendering', 'Heap size'], ans: 1, exp: 'Type-level tests prevent breaking public generic inference across releases.' },
            { q: 'Why avoid overly broad `try { ... } catch {}` swallowing errors in TS test helpers?', opts: ['Slows loop', 'Masks real assertion/logic bugs silently instead of failing fast loudly', 'Breaks tsconfig', 'Forbids async'], ans: 1, exp: 'Only catch expected error boundaries and inspect cleanly.' }
          ]
        },
        {
          id: 'ts-dates-regex',
          title: 'Typed `Date`, `Intl` Formatting & Safe `RegExp` Captures',
          chapterTitle: 'Chapter 4: Ecosystem, Schemas & Tooling',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['ISO-8601 Date parsing', 'Intl.DateTimeFormat & Intl.NumberFormat', 'Named capture groups ?<name>', 'Guarding nullable regex match groups'],
          shortSummary: 'Format currencies/dates cleanly via `Intl`, avoid invalid `Date` traps, and narrow nullable `RegExp.exec` match groups safely.',
          whyImportant: 'Notice `match.groups?.tag` is typed `string | undefined`—strict TS protects against missing optional capture crashes!',
          realWorldUse: 'Localized prices (`Intl.NumberFormat`), invoice timestamps, and structured log parsers.',
          explanation: [
            'Check `Number.isNaN(d.getTime())` when constructing `new Date(userStr)`—invalid strings silently return an Invalid Date without throwing!',
            'Access regex match groups defensively (`const m = re.exec(s); if (m?.groups?.tag)`) since capture groups can fail or be optional.'
          ],
          howItWorks: '`Intl.NumberFormat` and `Intl.DateTimeFormat` handle locale rules cleanly with zero external weight.',
          syntax: 'const formatted = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(12.5);',
          keyRules: ['Verify `!Number.isNaN(date.getTime())` after parsing untrusted date strings.', 'Guard `RegExp.exec()` null returns and optional `groups` before indexing.', 'Avoid `/g` flags on stateful validation `.test()` regexes.'],
          commonMistakes: ['Ignoring Invalid Date (`new Date("bad").toISOString()` throws RangeError!).', 'Accessing `m[1]` without guarding `if (!m)`.'],
          terminology: [{ term: 'Named Capture Group', definition: 'Regex `(?<tag>...)` group typed safely via `match.groups?.tag` (`string | undefined`).' }],
          code: 'function extractVer(raw: string): string {\n  const m = /^v([0-9]+)\\.([0-9]+)$/.exec(raw.trim());\n  return m ? m[1] + "." + m[2] : "INVALID";\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "v2.4";\nconsole.log(extractVer(inp));',
          expectedOutput: '2.4',
          lineByLine: [{ line: 'return m ? m[1] + "." + m[2] : "INVALID";', explanation: 'Narrows nullable `RegExpExecArray | null` cleanly before indexing captures.' }],
          exercise: {
            title: 'Guarded Date & Version Parser',
            question: 'Validate `"YYYY-MM-DD"` string from `stdin` (default `"2026-12-11"`) via regex `^(\\d{4})-(\\d{2})-(\\d{2})$` ensuring valid month `1..12` and day `1..31`, returning `"YEAR=" + year` else `"BAD_DATE"`.',
            requirements: ['Guard null RegExp match cleanly before reading groups'],
            starterCode: 'function parseIsoDate(s: string): string {\n  const m = /^(\\d{4})-(\\d{2})-(\\d{2})$/.exec(s.trim());\n  // Validate m != null, month 1..12, day 1..31 -> YEAR=YYYY else BAD_DATE\n  return "BAD_DATE";\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "2026-12-11";\nconsole.log(parseIsoDate(inp));',
            hint: 'if (!m) return "BAD_DATE"; const mo = Number(m[2]), d = Number(m[3]); return mo >= 1 && mo <= 12 && d >= 1 && d <= 31 ? "YEAR=" + m[1] : "BAD_DATE";',
            testCases: [{ input: '2026-12-11', expectedOutput: 'YEAR=2026' }, { input: '2026-99-01', expectedOutput: 'BAD_DATE' }],
            solutionCode: 'function parseIsoDate(s: string): string {\n  const m = /^(\\d{4})-(\\d{2})-(\\d{2})$/.exec(s.trim());\n  if (!m) return "BAD_DATE";\n  const mo = Number(m[2]), d = Number(m[3]);\n  if (mo < 1 || mo > 12 || d < 1 || d > 31) return "BAD_DATE";\n  return "YEAR=" + m[1];\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "2026-12-11";\nconsole.log(parseIsoDate(inp));',
            solutionExplanation: 'Combines null-checked regex capture groups with numeric range checks cleanly.'
          },
          mcqs: [
            { q: 'Under `strictNullChecks`, what type is `match.groups` on `/^(?<id>\\d+)$/.exec(str)`?', opts: ['Record<string, string>', '{ [key: string]: string } | undefined (must be guarded before reading `.id`!)', 'string[]', 'any'], ans: 1, exp: 'Guard both `match !== null` and `match.groups?.id` cleanly.' },
            { q: 'Why verify `!Number.isNaN(d.getTime())` after `const d = new Date(userStr)`?', opts: ['Syntax rule', 'Invalid strings produce an Invalid Date object silently without throwing—until `.toISOString()` throws later!', 'UTC offset', 'Faster sorting'], ans: 1, exp: '`isNaN(d.getTime())` catches invalid dates immediately.' },
            { q: 'What zero-based surprise hits `new Date(2026, 1, 5)` in JavaScript/TypeScript?', opts: ['Year 2025', 'Month `1` means FEBRUARY (months are `0`-indexed `0..11`), NOT January!', 'Day shifts', 'Timezone only'], ans: 1, exp: 'Prefer ISO strings `"2026-01-05"` cleanly to avoid 0-indexed month bugs.' },
            { q: 'Which native Intl API formats localized `$1,250.50` strings cleanly without external npm packages?', opts: ['Intl.NumberFormat', 'Number.toCurrency()', 'Date.formatMoney()', 'Math.currency'], ans: 0, exp: '`Intl.NumberFormat` ships built into all modern browsers and Node.' },
            { q: 'Why omit `/g` on reusable `const EMAIL_RE = /^[^@]+@[^@]+$/` validators?', opts: ['Saves RAM', 'Stateful `.lastIndex` with `/g` causes consecutive `.test()` calls to alternate `true`/`false` unexpectedly!', 'ReDoS protection', 'ESM only'], ans: 1, exp: 'Only add `/g` with `matchAll` / `replaceAll`, never on `.test()` regexes.' }
          ]
        },
        {
          id: 'ts-http-fetch-typed',
          title: 'Typed REST Clients (`fetch` Wrapper, `AbortSignal` & Safe Response DTOs)',
          chapterTitle: 'Chapter 4: Ecosystem, Schemas & Tooling',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Typed generic fetchJson<T>()', 'if (!res.ok) boundary check', 'AbortSignal.timeout deadlines', 'Validating JSON rather than casting blindly'],
          shortSummary: 'Wrap `fetch` inside a clean typed client verifying `res.ok`, timeouts (`AbortSignal`), and schema guards before returning `Promise<T>`.',
          whyImportant: 'Typing `async function getUser(): Promise<User> { return (await fetch(...)).json(); }` returns untyped `any` under `.json()`—validating at the boundary makes API code trustworthy!',
          realWorldUse: 'Frontend React Query / SWR fetchers, microservice REST clients, and typed GraphQL/REST SDKs.',
          explanation: [
            'Browser/Node `res.json()` returns `Promise<any>` cleanly because `fetch` cannot verify remote servers at compile time! Always check `if (!res.ok)` first and validate `unknown` JSON via schema/guards.',
            'Attach `AbortSignal.timeout(5000)` or React unmount `AbortController.signal` so hung endpoints never pile up.'
          ],
          howItWorks: 'Encapsulate HTTP status checks, timeouts, and JSON decoding in ONE tested `request<T>` helper.',
          syntax: 'function apiErrorText(status: number, body: string): string { return status + ":" + body; }',
          keyRules: ['Verify `res.ok` before `.json()`.', 'Never expose `await res.json()` raw `any` downstream—validate or convert cleanly.', 'Always configure timeouts via `AbortController` / `AbortSignal.timeout(ms)`.'],
          commonMistakes: ['Returning `(await res.json()) as User` straight into UI components without checking `res.ok` or required keys.', 'Leaving React search `fetch` requests un-aborted when typing fast (out-of-order responses!).'],
          terminology: [{ term: 'HTTP Client Boundary', definition: 'Single centralized `fetch` wrapper handling `res.ok`, headers, timeout signals, and DTO validation.' }],
          code: 'function classifyHttp(status: number, ok: boolean): string {\n  if (!ok) return "FAIL:" + status;\n  return "SUCCESS:" + status;\n}\nconst inp = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "201");\nconsole.log(classifyHttp(inp, inp >= 200 && inp < 300));',
          expectedOutput: 'SUCCESS:201',
          lineByLine: [{ line: 'if (!ok) return "FAIL:" + status;', explanation: 'Handles HTTP 4xx/5xx failures explicitly rather than crashing JSON parsing.' }],
          exercise: {
            title: 'Typed HTTP Status & Payload Validator',
            question: 'Write `readApiResult(status: number, body: string): string`: if `status < 200 || status >= 300` return `"HTTP_" + status`; else parse JSON expecting string `id`, returning `"ID:" + id` else `"BAD_JSON"`. Test `stdin` `"200|{\\"id\\":\\"u7\\"}"`.',
            requirements: ['Check HTTP status range before parsing JSON cleanly'],
            starterCode: 'function readApiResult(status: number, body: string): string {\n  // Check 2xx first, then JSON.parse validating string id\n  return "BAD_JSON";\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "200|{\\"id\\":\\"u7\\"}";\nconst sep = raw.indexOf("|");\nconst code = Number(raw.slice(0, sep));\nconst json = raw.slice(sep + 1);\nconsole.log(readApiResult(code, json));',
            hint: 'if (status < 200 || status >= 300) return "HTTP_" + status; try { const d: unknown = JSON.parse(body); ... }',
            testCases: [{ input: '200|{"id":"u7"}', expectedOutput: 'ID:u7' }, { input: '503|<html>', expectedOutput: 'HTTP_503' }],
            solutionCode: 'function readApiResult(status: number, body: string): string {\n  if (status < 200 || status >= 300) return "HTTP_" + status;\n  try {\n    const d: unknown = JSON.parse(body);\n    if (typeof d === "object" && d !== null && "id" in d) {\n      const id = (d as { id: unknown }).id;\n      if (typeof id === "string") return "ID:" + id;\n    }\n    return "BAD_JSON";\n  } catch {\n    return "BAD_JSON";\n  }\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "200|{\\"id\\":\\"u7\\"}";\nconst sep = raw.indexOf("|");\nconst code = Number(raw.slice(0, sep));\nconst json = raw.slice(sep + 1);\nconsole.log(readApiResult(code, json));',
            solutionExplanation: 'Rejects non-2xx error pages cleanly before attempting JSON validation.'
          },
          mcqs: [
            { q: 'What return type does standard `Response.prototype.json()` have in TypeScript DOM types?', opts: ['Promise<unknown>', 'Promise<any> (which spreads unchecked `any` unless assigned to `unknown` or parsed via Zod!)', 'Promise<object>', 'Promise<Record<string, unknown>>'], ans: 1, exp: 'Assign `const raw: unknown = await res.json()` or validate with Zod immediately!' },
            { q: 'Why does `fetch("/missing")` NOT reject its Promise on HTTP 404?', opts: ['TS quirk', 'Fetch only rejects on network loss or AbortError—always inspect `if (!res.ok)` first!', 'Browser bug', 'Needs CORS'], ans: 1, exp: 'Always verify `res.ok` before reading body payloads.' },
            { q: 'How do you enforce a clean 3-second fetch timeout in modern Node 18+ and browsers?', opts: ['setTimeout abort manual', 'Pass `signal: AbortSignal.timeout(3000)` inside `fetch(url, { signal })`', 'Promise.race(sleep) leaves request running', 'Both B and canceling with AbortController cleanly'], ans: 1, exp: '`AbortSignal.timeout(ms)` aborts the actual network socket cleanly.' },
            { q: 'Why define explicit typed DTOs separately from internal DB row models when designing TS REST APIs?', opts: ['More files', 'Prevents accidental exposure of internal DB columns (`passwordHash`, `internalNotes`) on JSON serialization', 'Faster HTTP', 'Strict null requirement'], ans: 1, exp: 'Explicit API response types safeguard sensitive database fields.' },
            { q: 'Why pass `"Content-Type": "application/json"` alongside `body: JSON.stringify(dto)`?', opts: ['TS compile rule', 'Server frameworks (Express/Fastify) skip JSON body parsing without the JSON Content-Type header', 'Browser CORS', 'Compresses bytes'], ans: 1, exp: 'Always declare JSON content headers on structured request bodies.' }
          ]
        },
        {
          id: 'ts-clean-code-best-practices',
          title: 'TypeScript Clean Code, Strictness Checklist & Zero-Escape Architecture',
          chapterTitle: 'Chapter 4: Ecosystem, Schemas & Tooling',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Avoid any & non-null ! escapes', 'Prefer inference locally, explicit at boundaries', 'Pure functional core + typed boundary shell', 'Zero erasable-extension surprises'],
          shortSummary: 'Maintain scalable TypeScript codebases cleanly by keeping pure core domain functions isolated from I/O boundaries and eliminating escape hatches.',
          whyImportant: 'One careless `as any` or `!` escape bypasses TypeScript’s whole verification chain silently—disciplined strictness pays compounding dividends as teams grow.',
          realWorldUse: 'Code reviews, enterprise monorepo conventions, and onboarding engineering standards.',
          explanation: [
            'Keep TypeScript clean with 4 pillars: (1) `"strict": true` + zero `any` (use `unknown` + narrowing), (2) explicit return types at module boundaries, (3) `readonly` inputs + immutable updates, and (4) `satisfies` + discriminated unions instead of unsafe `as` casts.',
            'Structure features with a **Functional Core, Imperative Shell**: pure typed domain transforms (trivial to unit-test!) called by a thin validated HTTP/React/CLI outer shell.'
          ],
          howItWorks: 'Running `tsc --noEmit` + ESLint + Vitest in CI ensures types and tests remain synchronized permanently.',
          syntax: 'function cleanScore(n: number): number { return Math.max(0, Math.min(100, n)); }',
          keyRules: ['Eliminate `any`, `@ts-ignore`, and non-null `!` escapes in production diffs.', 'Keep business domain functions pure, `readonly`-annotated, and easily unit-testable.', 'Always validate untrusted JSON/env inputs once at the application boundary.'],
          commonMistakes: ['Annotating every single local `const x: number = 1` noisily while leaving exported module functions untyped.', 'Casting away compiler errors with `as any` during tight deadlines instead of narrowing cleanly.'],
          terminology: [{ term: 'Functional Core, Imperative Shell', definition: 'Keeping pure deterministic business rules separated from network/DB/UI side effects.' }],
          code: 'function normalizeDiscount(pct: number): number {\n  if (!Number.isFinite(pct) || pct < 0) return 0;\n  return pct > 50 ? 50 : pct;\n}\nconst inp = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "80");\nconsole.log(normalizeDiscount(inp));',
          expectedOutput: '50',
          lineByLine: [{ line: 'if (!Number.isFinite(pct) || pct < 0) return 0;', explanation: 'Pure boundary guard clamping NaN/negatives and capping discount at 50.' }],
          exercise: {
            title: 'Pure Boundary Validator Pipeline',
            question: 'Write `normalizeTag(raw: string | undefined): string` returning trimmed uppercase tag (`<= 12` chars sliced) or `"DEFAULT"` if missing/blank. Test with `stdin` (default `"  typeScript_pro_max "`).',
            requirements: ['Guard null/undefined and whitespace cleanly in pure helper'],
            starterCode: 'function normalizeTag(raw: string | undefined): string {\n  // Trim, return DEFAULT if empty, else uppercase first 12 chars\n  return "DEFAULT";\n}\nconst inp = (typeof stdin === "string") ? stdin : "  typeScript_pro_max ";\nconsole.log(normalizeTag(inp));',
            hint: 'const t = raw?.trim() ?? ""; return t ? t.toUpperCase().slice(0, 12) : "DEFAULT";',
            testCases: [{ input: '  typeScript_pro_max ', expectedOutput: 'TYPESCRIPT_P' }, { input: '   ', expectedOutput: 'DEFAULT' }],
            solutionCode: 'function normalizeTag(raw: string | undefined): string {\n  const t = raw?.trim() ?? "";\n  return t ? t.toUpperCase().slice(0, 12) : "DEFAULT";\n}\nconst inp = (typeof stdin === "string") ? stdin : "  typeScript_pro_max ";\nconsole.log(normalizeTag(inp));',
            solutionExplanation: 'Combines optional chaining, nullish fallback, trim guard, and bounded slicing cleanly.'
          },
          mcqs: [
            { q: 'Why do senior TS reviewers flag `obj as unknown as TargetDto` in pull requests?', opts: ['Slower runtime', 'Double-casting bypasses ALL structural overlap checks and silently hides type mismatches!', 'Breaks strictNullChecks', 'Unsupported in Vite'], ans: 1, exp: 'Verify actual shapes with guards/Zod rather than double-casting.' },
            { q: 'What is the cleanest place to use explicit TypeScript annotations (`foo: Bar`)?', opts: ['Only inside for loops', 'Module boundaries: function parameters, return types, public interfaces, and shared DTO contracts', 'Every trivial literal', 'Only tests'], ans: 1, exp: 'Let local inference reduce noise while enforcing crystal-clear public boundaries.' },
            { q: 'Why separate pure calculation functions cleanly from `fetch()` / DB queries?', opts: ['Smaller imports', 'Pure functions run deterministically in Vitest with zero network mocks or flaky timers!', 'Required by Node', 'Avoids promises'], ans: 1, exp: 'Functional core keeps tests instant and reliable.' },
            { q: 'Which ESLint rule helps remove unused `as` assertions that are already redundant?', opts: ['no-any', '@typescript-eslint/no-unnecessary-type-assertion', 'eqeqeq', 'prefer-const'], ans: 1, exp: 'Flags redundant casts cleanly so code stays lean.' },
            { q: 'Why keep `"noEmitOnError": true` or CI `tsc --noEmit` gating deployments?', opts: ['Minifies CSS', 'Ensures zero broken type definitions ever ship silently into production builds', 'Creates `.d.ts` only', 'Skips linting'], ans: 1, exp: 'Fail fast on type mismatches during build/CI.' }
          ]
        }
      ]
    },
    {
      id: 'ts-m5-projects',
      title: 'Module 5: Projects & Interview Prep',
      description: 'Senior TypeScript interview mastery plus Beginner, Intermediate, and Capstone typed engineering projects.',
      topics: [
        {
          id: 'ts-interview-prep',
          title: 'Top TypeScript Interview Questions (Structural Types, `any` vs `unknown`, Variance, Inference)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['Structural vs nominal branding', 'any vs unknown vs never', 'Pick/Omit/Exclude mechanics', 'Covariance & contravariance basics'],
          shortSummary: 'Explain structural typing, branded nominal IDs, `any`/`unknown`/`never`, and narrowing mechanics clearly in engineering interviews.',
          whyImportant: 'Senior TypeScript interviews probe real type-system intuition—why structural types accidentally mix `UserId` and `OrderId`, and how branded types prevent it!',
          realWorldUse: 'Type-safe domain IDs (`UserId` vs `OrderId`), library design reviews, and architecture interviews.',
          explanation: [
            'Because TypeScript is **structural**, two `type UserId = string` and `type OrderId = string` aliases are identical strings unless **branded** (`string & { readonly __brand: "UserId" }`)!',
            'Understand the type hierarchy cleanly: **`unknown`** sits at the top (every type assigns into `unknown`), **`never`** sits at the bottom (assignable into everything, nothing assigns into `never`).'
          ],
          howItWorks: 'Branded types keep runtime zero-cost primitives while preventing swapped `charge(orderId, userId)` argument bugs statically.',
          syntax: 'function checkId(prefix: string, id: string): boolean {\n  return id.startsWith(prefix + "_");\n}',
          keyRules: ['Keep top (`unknown`) vs bottom (`never`) vs unsafe (`any`) clear cleanly.', 'Know how structural branding prevents swapping identical underlying primitive types (`UserId` vs `OrderId`).', 'Explain clearly why TypeScript provides compile-time safety ONLY and relies on Zod/guards for runtime boundaries.'],
          commonMistakes: ['Explaining `type UserId = string` as distinct from `string` (aliases don’t create new nominal types!).', 'Confusing `never` with `void`.'],
          terminology: [
            { term: 'Branded (Opaque) Type', definition: 'Intersection adding an imaginary phantom property tag so identical strings cannot be swapped accidentally.' },
            { term: 'Top & Bottom Types', definition: '`unknown` accepts all values cleanly; `never` holds zero values cleanly.' }
          ],
          code: 'function validatePrefix(kind: string, id: string): string {\n  return id.startsWith(kind + "_") ? "OK:" + id : "WRONG_ID";\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "usr_99";\nconsole.log(validatePrefix("usr", raw));',
          expectedOutput: 'OK:usr_99',
          lineByLine: [
            { line: 'id.startsWith(kind + "_")', explanation: 'Mirrors nominal brand checks at runtime for prefix-tagged Stripe-style IDs.' }
          ],
          exercise: {
            title: 'Tagged ID Prefix Guard (Branded Domain ID)',
            question: 'Write `checkOrderId(id: string): string` verifying `id.startsWith("ord_") && id.length > 4`, returning `"ACCEPTED:" + id` else `"REJECTED"`. Test with `stdin` (default `"usr_10"`).',
            requirements: ['Enforce prefix tagging preventing UserId/OrderId mixups'],
            starterCode: 'function checkOrderId(id: string): string {\n  // Must start with "ord_" and have body after underscore\n  return "REJECTED";\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "usr_10";\nconsole.log(checkOrderId(inp));',
            hint: 'return id.startsWith("ord_") && id.length > 4 ? "ACCEPTED:" + id : "REJECTED";',
            testCases: [
              { input: 'usr_10', expectedOutput: 'REJECTED' },
              { input: 'ord_442', expectedOutput: 'ACCEPTED:ord_442' }
            ],
            solutionCode: 'function checkOrderId(id: string): string {\n  if (id.startsWith("ord_") && id.length > 4) return "ACCEPTED:" + id;\n  return "REJECTED";\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "usr_10";\nconsole.log(checkOrderId(inp));',
            solutionExplanation: 'Combines domain prefix validation with typed boundaries to prevent entity ID confusion.'
          },
          mcqs: [
            { q: 'Why does `type UserId = string; type PostId = string; function getPost(p: PostId) {}` STILL allow passing a `UserId` in TS?', opts: ['Bug in strictNullChecks', 'Type aliases do NOT create distinct nominal types—both simplify structurally to `string`', 'Needs enum', 'Only in arrays'], ans: 1, exp: 'Brand primitive IDs with a phantom tag if swapped IDs should fail compilation.' },
            { q: 'Which type sits at the TOP vs BOTTOM of TypeScript’s type lattice?', opts: ['Top: any, Bottom: void', 'Top: unknown, Bottom: never', 'Top: object, Bottom: null', 'Top: never, Bottom: unknown'], ans: 1, exp: 'Every value assigns to `unknown`; `never` represents impossible/empty values.' },
            { q: 'What is `string & number` reduced to by TypeScript?', opts: ['string | number', 'never (no value is simultaneously string and number)', 'unknown', 'any'], ans: 1, exp: 'Intersecting disjoint primitives simplifies directly to `never`.' },
            { q: 'Why are function PARAMETERS checked contravariantly under `strictFunctionTypes`?', opts: ['No reason', 'Ensures a callback expecting a narrower subtype cannot unexpectedly receive an overly broad supertype at runtime!', 'Makes loops fast', 'CJS compatibility'], ans: 1, exp: 'Strict function variance prevents unsafe callback bivariance crashes.' },
            { q: 'When is `void` NOT strictly identical to `undefined` in TS?', opts: ['Always identical', 'When typing callback returns (`() => void`), callers safely ignore arbitrary returned values', 'In interfaces', 'In arrays'], ans: 1, exp: 'Returning values from a `() => void` callback is intentionally valid.' }
          ]
        },
        {
          id: 'ts-project-beginner',
          title: 'Project 1 (Beginner): Typed CLI Expense Ledger with Discriminated Actions',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 12,
          subtopics: ['Typed ledger items', 'Integer cents precision', 'Discriminated credit/debit actions', 'Immutable summary calculation'],
          shortSummary: 'Build a floating-point-safe Typed Expense Ledger converting dollar strings to integer cents and aggregating totals cleanly.',
          whyImportant: 'Practises strict interfaces, integer cents currency hygiene, and typed summary reductions together.',
          realWorldUse: 'FinTech transaction summaries, invoice calculators, and budget apps.',
          explanation: [
            'Represent money strictly in integer `cents` (`Math.round(dollars * 100)`) so binary float errors like `0.1 + 0.2 === 0.30000000000000004` never corrupt ledgers.',
            'Model transactions as `+12.50` credits or `-4.25` debits, summing cleanly with `.reduce()`.'
          ],
          howItWorks: 'Parses signed currency entries safely, accumulates total cents, and formats `$X.YY` output.',
          syntax: 'const cents = Math.round(Number(token) * 100);',
          keyRules: ['Store monetary values in integer cents or Decimal libraries, never unrounded binary floats.', 'Use pure typed reducer helpers leaving input arrays intact.', 'Validate numeric parse results before accumulating totals.'],
          commonMistakes: ['Formatting raw float sums with `.toFixed(2)` without rounding intermediate fractional cents (`1.005`).'],
          terminology: [
            { term: 'Minor-Unit Arithmetic', definition: 'Representing money in smallest integer units (cents/paise) to avoid IEEE-754 drift.' }
          ],
          code: 'function calcBalanceCents(entries: readonly number[]): string {\n  const total = entries.reduce((sum, v) => sum + Math.round(v * 100), 0);\n  return "$" + (total / 100).toFixed(2);\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim().split(",").map(Number) : [50, -14.5, -5.5];\nconsole.log(calcBalanceCents(inp));',
          expectedOutput: '$30.00',
          lineByLine: [
            { line: 'sum + Math.round(v * 100)', explanation: 'Converts each float dollar amount into exact integer cents cleanly.' }
          ],
          exercise: {
            title: 'Typed Net Ledger Balance',
            question: 'Parse comma decimal numbers from `stdin` (default `"20,-5.25,-4.75"`), accumulate exact integer cents, and log `"NET=$10.00"`.',
            requirements: ['Convert each value with Math.round(x * 100)', 'Format with .toFixed(2)'],
            starterCode: 'function netLedger(raw: string): string {\n  // Compute NET=$X.YY cleanly in cents\n  return "";\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "20,-5.25,-4.75";\nconsole.log(netLedger(inp));',
            hint: 'const cents = raw.split(",").reduce((acc, s) => acc + Math.round(Number(s) * 100), 0); return "NET=$" + (cents / 100).toFixed(2);',
            testCases: [
              { input: '20,-5.25,-4.75', expectedOutput: 'NET=$10.00' },
              { input: '100,-25.50', expectedOutput: 'NET=$74.50' }
            ],
            solutionCode: 'function netLedger(raw: string): string {\n  const cents = raw.split(",").reduce((acc, s) => acc + Math.round(Number(s) * 100), 0);\n  return "NET=$" + (cents / 100).toFixed(2);\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "20,-5.25,-4.75";\nconsole.log(netLedger(inp));',
            solutionExplanation: 'Minor-unit cents summation prevents `0.1 + 0.2` binary representation error.'
          },
          mcqs: [
            { q: 'Why store cents (`5025`) rather than `$50.25` floats inside TypeScript financial helpers?', opts: ['Smaller JSON', 'Eliminates IEEE-754 float accumulation drift (`0.1 + 0.2 !== 0.3`) cleanly', 'Required by strictNullChecks', 'Faster JSX'], ans: 1, exp: 'Integer minor units guarantee exact addition and subtraction.' },
            { q: 'In TypeScript, what enforces that a financial reducer does NOT mutate the passed transactions array?', opts: ['const entries', 'readonly Transaction[] parameter annotation', 'as const after call', 'freeze keyword'], ans: 1, exp: '`readonly T[]` rejects `.push()` and `.sort()` mutations at compile time.' },
            { q: 'What happens if `Number("bad")` slips into a cent reducer unguarded?', opts: ['Skipped as 0', 'Turns total into `NaN` across all remaining entries!', 'Throws TypeError', 'Rounds to 1'], ans: 1, exp: 'Validate `Number.isFinite(n)` before updating state.' },
            { q: 'Why represent ledger rows as discriminated `credit` vs `debit` unions cleanly?', opts: ['Shorter JSON', 'Allows exhaustive type checking on every transaction variant cleanly', 'Faster CSS', 'Compiles smaller'], ans: 1, exp: 'Discriminated records model ledger actions without ambiguous null signs.' },
            { q: 'What does `(totalCents / 100).toFixed(2)` return?', opts: ['number', 'string formatted cleanly to 2 decimal places (`"30.00"`)', 'boolean', 'bigint'], ans: 1, exp: '`.toFixed(2)` produces display strings—never feed formatted strings back into math!' }
          ]
        },
        {
          id: 'ts-project-intermediate',
          title: 'Project 2 (Intermediate): Generic In-Memory TTL Cache & LRU Eviction',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 14,
          subtopics: ['Generic `class Cache<K, V>`', 'Insertion-ordered JS Map LRU trick', 'Explicit clock injection `nowMs`', 'Max capacity bounding'],
          shortSummary: 'Implement a reusable `Cache<K, V>` leveraging JavaScript’s insertion-ordered `Map` for O(1) LRU promotion and time-injected TTL expiry.',
          whyImportant: 'Unbounded module-level Maps leak server RAM indefinitely; clean capacity + TTL bounding keeps caches fast and deterministic.',
          realWorldUse: 'Next.js API response caching, auth session caches, and rate-limiter sliding windows.',
          explanation: [
            'Because JS `Map` preserves exact insertion order, calling `cache.delete(key); cache.set(key, entry);` promotes `key` to most-recently-used in **O(1)** time!',
            'Injecting `nowMs` as an explicit parameter lets unit tests simulate hours of expiration instantaneously without `setTimeout` sleeps.'
          ],
          howItWorks: 'Check expiry on `.get(k, nowMs)` lazily and delete oldest key `map.keys().next().value` when full.',
          syntax: 'map.delete(key); map.set(key, val); // O(1) refresh',
          keyRules: ['Bound maximum entry count to prevent unbounded heap growth.', 'Accept injectable time `nowMs` for 100% deterministic unit tests.', 'Guard `undefined` when evicting from potentially empty Maps cleanly.'],
          commonMistakes: ['Putting `setInterval` sweepers inside serverless requests without cleanup (leaks timers!).', 'Treating `Map.get()` returning `undefined` without tracking cache hits cleanly when `undefined` can be stored.'],
          terminology: [
            { term: 'O(1) Map Promotion', definition: 'Deleting and re-inserting an existing key moves it cleanly to the newest end of JS Map order.' },
            { term: 'Time Injection', definition: 'Passing current timestamp (`nowMs`) cleanly as an argument to decouple logic from wall-clock sleep.' }
          ],
          code: 'class LruCache {\n  #cap: number;\n  #map = new Map<string, string>();\n  constructor(cap: number) { this.#cap = cap; }\n  put(k: string, v: string): void {\n    if (this.#map.has(k)) this.#map.delete(k);\n    else if (this.#map.size >= this.#cap) {\n      const oldest = this.#map.keys().next().value;\n      if (oldest !== undefined) this.#map.delete(oldest);\n    }\n    this.#map.set(k, v);\n  }\n  keys(): string { return Array.from(this.#map.keys()).join(","); }\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim().split(",") : ["A", "B", "A", "C"];\nconst c = new LruCache(2);\nfor (const k of inp) c.put(k, k);\nconsole.log(c.keys());',
          expectedOutput: 'A,C',
          lineByLine: [
            { line: 'if (this.#map.has(k)) this.#map.delete(k);', explanation: 'Promotes re-used key `"A"` above `"B"` cleanly in O(1).' },
            { line: 'this.#map.keys().next().value', explanation: 'Identifies oldest unpromoted key `"B"` for eviction when full.' }
          ],
          exercise: {
            title: 'Deterministic TTL Lookup Verification',
            question: 'Parse `"ttl,readAt"` from `stdin` (default `"1000,1200"`): entry written at `t = 500` expires cleanly when `readAt - 500 > ttl`; print `"HIT"` if fresh else `"EXPIRED"`.',
            requirements: ['Check explicit injected timestamp cleanly without wall clock'],
            starterCode: 'function checkTtl(writtenAt: number, ttlMs: number, readAt: number): string {\n  // Return HIT or EXPIRED\n  return "";\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "1000,1200";\nconst [t, r] = raw.split(",").map(Number);\nconsole.log(checkTtl(500, t, r));',
            hint: 'return readAt - writtenAt <= ttlMs ? "HIT" : "EXPIRED";',
            testCases: [
              { input: '1000,1200', expectedOutput: 'HIT' },
              { input: '500,1200', expectedOutput: 'EXPIRED' }
            ],
            solutionCode: 'function checkTtl(writtenAt: number, ttlMs: number, readAt: number): string {\n  return readAt - writtenAt <= ttlMs ? "HIT" : "EXPIRED";\n}\nconst raw = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "1000,1200";\nconst [t, r] = raw.split(",").map(Number);\nconsole.log(checkTtl(500, t, r));',
            solutionExplanation: 'Compares delta against injected TTL timestamp deterministically.'
          },
          mcqs: [
            { q: 'Why does JS `Map` let you implement O(1) LRU eviction without writing a custom doubly-linked list?', opts: ['Map sorts alphabetically', 'Map preserves insertion order, so `delete(k) + set(k, v)` moves `k` to the back in O(1)!', 'Map tracks reads automatically', 'Map limits to 100 items'], ans: 1, exp: 'Oldest untouched key always sits first at `map.keys().next().value`.' },
            { q: 'Under `"noUncheckedIndexedAccess"`, what type does `map.keys().next().value` yield before guarding?', opts: ['string', 'string | undefined (because an empty iterator yields `undefined`)', 'never', 'any'], ans: 1, exp: 'Check `if (oldest !== undefined)` before using it safely.' },
            { q: 'Why prefer `Map<string, V>` over `{}` when caching dynamic user IDs?', opts: ['Avoids prototype collisions (`"constructor"`, `"toString"`) and has clean O(1) `.size`', 'Smaller strings', 'Faster regex', 'JSON native'], ans: 0, exp: 'Map safely stores arbitrary keys cleanly.' },
            { q: 'Why inject `nowMs` into TTL expiry methods?', opts: ['Saves CPU', 'Prevents flaky `setTimeout` waits inside automated test suites', 'Browser policy', 'Strict mode rule'], ans: 1, exp: 'Time parameters make expiration 100% deterministic.' },
            { q: 'If `capacity = 0`, what guard stops `put()` from holding unexpected entries?', opts: ['if (this.#cap <= 0) return;', 'Throw syntax', 'Auto-grow', 'Nothing needed'], ans: 0, exp: 'Handle zero/negative capacity boundary cleanly in constructor or `put`.' }
          ]
        },
        {
          id: 'ts-project-capstone',
          title: 'Project 3 (Capstone): Type-Safe Event Bus & Pub-Sub Middleware Engine',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 16,
          subtopics: ['Event map `<Events extends Record<string, unknown>>`', 'Per-topic Set subscribers', 'Unsubscribe cleanup closures', 'Middleware / wildcard dispatch'],
          shortSummary: 'Architect a strongly typed `EventBus` mapping event names strictly to payload shapes, returning idempotent cleanup closures.',
          whyImportant: 'Combines TypeScript generics, `keyof` constraints, `Map`/`Set` lookups, and React-friendly cleanup hooks into one production pattern.',
          realWorldUse: 'Micro-frontend cross-tab communication, typed analytics pipelines, and desktop/IDE command buses.',
          explanation: [
            'By parameterizing `<Events extends Record<string, unknown>>`, calling `bus.emit("login", { user: "Ada" })` autocompletes valid event names AND verifies exact payload shape!',
            'Store listeners per event in `Map<keyof Events, Set<Function>>`, snapshotting listeners during broadcast so handlers calling `off()` inside a callback never skip neighbors.'
          ],
          howItWorks: 'Every `on(topic, handler)` returns `() => void` deleting only that handler cleanly from its topic Set.',
          syntax: 'function dispatchTopic(count: number, topic: string): string { return topic + ":" + count; }',
          keyRules: ['Constrain `K extends keyof Events` on both `on` and `emit` so mismatched event/payload pairs fail compilation.', 'Return idempotent unsubscribe closures cleanly from `on()`.', 'Iterate a snapshot `[...set]` during dispatch so in-flight unsubscribes never corrupt iteration.'],
          commonMistakes: ['Allowing untyped `emit(event: string, payload: any)` which hides spelling typos like `"logn"` silently!', 'Never providing unsubscribe cleanup causing memory leaks on SPA route switches.'],
          terminology: [
            { term: 'Typed Event Map', definition: 'Interface mapping exact event topic names to their required payload types.' },
            { term: 'Broadcast Snapshot', definition: 'Copying active subscriber list (`[...handlers]`) right before invoking callbacks cleanly.' }
          ],
          code: 'class SimpleBus {\n  #topics = new Map<string, Set<(p: string) => void>>();\n  on(topic: string, fn: (p: string) => void): () => void {\n    const set = this.#topics.get(topic) ?? new Set();\n    set.add(fn);\n    this.#topics.set(topic, set);\n    return () => set.delete(fn);\n  }\n  emit(topic: string, payload: string): number {\n    const set = this.#topics.get(topic);\n    if (!set) return 0;\n    let calls = 0;\n    for (const fn of [...set]) { fn(payload); calls++; }\n    return calls;\n  }\n}\nconst inp = (typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "auth";\nconst bus = new SimpleBus();\nlet seen = "";\nconst off = bus.on("auth", (u) => { seen = u; });\nconst n1 = bus.emit(inp, "Ada");\noff();\nconst n2 = bus.emit(inp, "Bob");\nconsole.log(seen + ":" + n1 + ":" + n2);',
          expectedOutput: 'Ada:1:0',
          lineByLine: [
            { line: 'for (const fn of [...set])', explanation: 'Iterates snapshot cleanly so mid-dispatch unsubscribes are safe.' },
            { line: 'off(); bus.emit(inp, "Bob");', explanation: 'Unsubscribed listener no longer runs (`n2 = 0`).' }
          ],
          exercise: {
            title: 'Typed Pub-Sub Event Counter',
            question: 'Register two listeners on topic `"order"`, emit `"#99"`, call unsubscribe on listener 1, emit `"#100"`, and log `"total=" + calls` (`calls` starts 0; verify `"total=3"`—or parse initial multiplier `k` from `stdin` adding `k` per callback!).',
            requirements: ['Support multiple listeners per topic', 'Unsubscribe cleanly removes only the targeted callback'],
            starterCode: 'function runBus(weight: number): string {\n  const set = new Set<(w: number) => void>();\n  let sum = 0;\n  const l1 = (w: number) => { sum += w; };\n  const l2 = (w: number) => { sum += w; };\n  set.add(l1); set.add(l2);\n  for (const fn of [...set]) fn(weight);\n  // Delete l1, broadcast again, and return "sum=" + sum\n  return "sum=" + sum;\n}\nconst w = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "10");\nconsole.log(runBus(w));',
            hint: 'set.delete(l1); for (const fn of [...set]) fn(weight); return "sum=" + sum;',
            testCases: [
              { input: '10', expectedOutput: 'sum=30' },
              { input: '5', expectedOutput: 'sum=15' }
            ],
            solutionCode: 'function runBus(weight: number): string {\n  const set = new Set<(w: number) => void>();\n  let sum = 0;\n  const l1 = (w: number) => { sum += w; };\n  const l2 = (w: number) => { sum += w; };\n  set.add(l1); set.add(l2);\n  for (const fn of [...set]) fn(weight);\n  set.delete(l1);\n  for (const fn of [...set]) fn(weight);\n  return "sum=" + sum;\n}\nconst w = Number((typeof stdin === "string" && stdin.trim()) ? stdin.trim() : "10");\nconsole.log(runBus(w));',
            solutionExplanation: 'First emit calls both listeners (2w), second after deleting l1 calls only l2 (+w = 3w).'
          },
          mcqs: [
            { q: 'Why constrain `<Events extends Record<string, unknown>>` + `<K extends keyof Events>` on `emit(topic: K, payload: Events[K])`?', opts: ['Smaller JS size', 'Catches both misspelled topic names AND wrong payload shapes at compile time!', 'Runs faster Map lookup', 'Avoids async'], ans: 1, exp: 'Indexed access `Events[K]` links each topic key to its exact payload contract.' },
            { q: 'Why iterate `[...handlers]` during `emit()` rather than `handlers` directly?', opts: ['Prevents glitches if a callback calls `unsubscribe()` inside `emit()`', 'Sorts listeners', 'Lower GC', 'JS requirement'], ans: 0, exp: 'Snapshotting decouples traversal from cleanup mutations cleanly.' },
            { q: 'Why clean up empty topic Sets (`if (set.size === 0) map.delete(topic)`) inside unsubscribe?', opts: ['Syntax rule', 'Prevents dynamic channel names (`user:123`) from leaking empty Sets forever in long-running Node processes', 'Faster emits', 'TypeScript strict check'], ans: 1, exp: 'Prune empty Map entries when dynamic per-entity channels unsubscribe.' },
            { q: 'Which design turns an `EventBus` listener directly into a safe React `useEffect` subscription?', opts: ['Returning `this`', 'Returning `() => void` cleanup function directly from `bus.on(...)`', 'Using class inheritance', 'Passing DOM elements'], ans: 1, exp: '`useEffect(() => bus.on("update", fn), [])` works cleanly out of the box.' },
            { q: 'How can middleware intercept every emitted event cleanly without touching business listeners?', opts: ['Global variables', 'Wrap `emit` in a composable `(topic, payload, next) => void` pipeline', 'eval()', 'Proxy everywhere'], ans: 1, exp: 'Explicit middleware wrappers handle logging/metrics cleanly.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'ts-proj-ledger',
      title: 'Typed Minor-Unit Financial Ledger',
      difficulty: 'Beginner',
      overview: 'Build a compile-time-safe ledger processing credits and debits in integer cents to guarantee zero IEEE-754 rounding drift.',
      objectives: ['Apply readonly arrays and discriminated entries', 'Prevent float precision bugs using integer cents'],
      requiredConcepts: ['Interfaces', 'readonly T[]', 'Integer cents', 'reduce'],
      steps: [
        'Define `readonly` transaction amounts converted via `Math.round(amount * 100)`.',
        'Reduce net cents immutably into `$X.YY` string format.',
        'Validate input numbers cleanly before updating totals.'
      ],
      sourceCode: 'const nums = [50, -14.5, -5.5];\nconst total = nums.reduce((a, b) => a + Math.round(b * 100), 0);\nconsole.log("$" + (total / 100).toFixed(2));',
      expectedResult: '$30.00',
      explanation: 'Demonstrates clean typed boundary conversions and precision-safe formatting.',
      extensions: ['Add currency code union (`"USD" | "EUR" | "INR"`).', 'Persist snapshots validated by runtime JSON checks.'],
      languageLabel: 'TypeScript'
    },
    {
      id: 'ts-proj-lru',
      title: 'Generic In-Memory LRU + TTL Cache',
      difficulty: 'Intermediate',
      overview: 'Create a capacity-bounded cache using JavaScript Map order for O(1) eviction and injected clock testing for TTL expiration.',
      objectives: ['Use generics `<K, V>` cleanly', 'Evict oldest keys in O(1) and test deterministically'],
      requiredConcepts: ['Generics', '#private fields', 'Map LRU order', 'Time injection'],
      steps: [
        'Store entries inside a private `Map<string, CacheEntry>`.',
        'Promote keys on access/update by deleting and re-inserting in O(1).',
        'Inject `nowMs` parameter cleanly to verify expiration without sleeps.'
      ],
      sourceCode: 'const map = new Map<string, number>();\nfor (const k of ["A", "B", "A", "C"]) { if (map.has(k)) map.delete(k); else if (map.size >= 2) { const old = map.keys().next().value; if (old !== undefined) map.delete(old); } map.set(k, 1); }\nconsole.log(Array.from(map.keys()).join(","));',
      expectedResult: 'A,C',
      explanation: 'Prevents unbounded heap memory growth in API servers cleanly.',
      extensions: ['Add hit/miss telemetry counters.', 'Support per-key TTL overrides.'],
      languageLabel: 'TypeScript'
    },
    {
      id: 'ts-proj-eventbus',
      title: 'Type-Safe Event Bus & Pub-Sub Engine',
      difficulty: 'Advanced',
      overview: 'Architect a strongly typed `EventBus<Events>` constraining `on` and `emit` strictly via `keyof Events` with safe cleanup closures.',
      objectives: ['Bind event names strictly to payload shapes using generics', 'Prevent memory leaks with unsubscribe closures'],
      requiredConcepts: ['Record<string, unknown>', 'keyof K', 'Set listeners', 'Broadcast snapshots'],
      steps: [
        'Define event map interface mapping topic strings to payload types.',
        'Store subscribers per topic in `Map<keyof Events, Set<Function>>`.',
        'Snapshot active listeners on broadcast and expose idempotent cleanup functions.'
      ],
      sourceCode: 'const subs = new Set<(v: string) => void>();\nlet out = "";\nconst fn = (v: string) => { out = v; };\nsubs.add(fn);\nfor (const s of [...subs]) s("ready");\nsubs.delete(fn);\nconsole.log(out + ":" + subs.size);',
      expectedResult: 'ready:0',
      explanation: 'Powers decoupled micro-frontends, state stores, and typed client telemetry.',
      extensions: ['Add `once()` helper auto-unsubscribing after first fire.', 'Support async listener chains.'],
      languageLabel: 'TypeScript'
    }
  ]
};
