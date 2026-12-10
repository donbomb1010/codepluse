import type { Track } from '../../types/curriculum';

export const jsAndTsTracks: Track[] = [
  {
    id: 'javascript',
    name: 'JavaScript',
    shortName: 'JavaScript',
    courseTitle: 'Modern JavaScript ES2024+ & Async Architecture',
    tagline: 'From execution contexts, scope, hoisting, and closures to DOM events, promises, event loop, and functional JS.',
    category: 'popular',
    badge: 'Comprehensive Track',
    description:
      'Master JavaScript execution environments, var/let/const, hoisting, closures, array/string pipelines, DOM manipulation & events, ES6+ destructuring & modules, Promises, async/await, event loop microtasks, Fetch API, and OOP/functional testing patterns.',
    highlights: ['Live Native Execution', 'Closures & Event Loop', 'Promises, Fetch & DOM'],
    modules: [
      {
        id: 'js-m1',
        title: 'Module 1: Execution, Scope, Hoisting & Closures',
        description: 'Variables, strict equality, lexical scope, hoisting, and closures.',
        lessons: [
          {
            id: 'js-hello',
            stepNumber: 1,
            title: 'Execution Environments, Scope & Hoisting',
            chapterTitle: 'Chapter 1: JS Engine & Scoping',
            subtopics: ['Browser vs Node.js', 'const/let TDZ vs var', 'Strict ===', 'Template literals'],
            shortSummary: 'Understand how V8 hoists declarations, why let/const have a Temporal Dead Zone, and always use ===.',
            difficulty: 'Beginner',
            estimatedMinutes: 5,
            published: true,
            detailedExplanation: [
              'JavaScript runs inside engines like V8 (Chrome, Node.js, Deno). Before executing a scope, the engine allocates declarations (hoisting).',
              'var is function-scoped and initialized to undefined; let and const are block-scoped and sit in the Temporal Dead Zone (TDZ) until their declaration line.'
            ],
            keyTakeaways: [
              'Always default to const; use let only when reassigning.',
              'Use === and !== to avoid implicit type coercion bugs.'
            ],
            realWorldUse: 'Web frontends, Node.js APIs, Electron desktop apps.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `const runtime = "V8";
let reps = 0;
reps += 3;
console.log(\`\${runtime} active | reps: \${reps}\`);`,
            expectedOutput: `V8 active | reps: 3`,
            assessments: {
              mcqs: [
                {
                  id: 'js-scope-mcq-1',
                  question: 'What happens when accessing a let variable before its declaration line in the same block?',
                  options: ['Evaluates to undefined', 'Throws ReferenceError (TDZ)', 'Evaluates to null', 'Returns 0'],
                  correctIndex: 1,
                  explanation: 'let and const are hoisted into the Temporal Dead Zone and throw ReferenceError if read before initialization.'
                },
                {
                  id: 'js-scope-mcq-2',
                  question: 'What does 5 === "5" evaluate to?',
                  options: ['true', 'false', 'undefined', 'TypeError'],
                  correctIndex: 1,
                  explanation: 'Strict equality === checks both value and type without coercion.'
                },
                {
                  id: 'js-scope-mcq-3',
                  question: 'Which scope applies to a variable declared with var inside an if block?',
                  options: ['Block-scoped to the if', 'Function-scoped (or global)', 'Module-private', 'Read-only'],
                  correctIndex: 1,
                  explanation: 'var ignores block {} boundaries and scopes to the enclosing function or global scope.'
                },
                {
                  id: 'js-scope-mcq-4',
                  question: 'Which value is falsy in JavaScript?',
                  options: ['"false"', '[]', '0', '{}'],
                  correctIndex: 2,
                  explanation: 'The falsy values in JS are false, 0, -0, 0n, "", null, undefined, and NaN. Non-empty strings and objects/arrays are truthy.'
                },
                {
                  id: 'js-scope-mcq-5',
                  question: 'What does typeof null return in JavaScript (historical quirk)?',
                  options: ['"null"', '"undefined"', '"object"', '"boolean"'],
                  correctIndex: 2,
                  explanation: 'Due to a legacy JS 1.0 tag quirk, typeof null === "object". Check x === null explicitly.'
                }
              ],
              outputPredictions: [
                {
                  id: 'js-scope-op-1',
                  code: `console.log(Boolean([]), Boolean(""));`,
                  expectedOutput: 'true false',
                  explanation: 'Empty array [] is an object (truthy), while empty string "" is falsy.'
                },
                {
                  id: 'js-scope-op-2',
                  code: `console.log(null ?? "fallback");`,
                  expectedOutput: 'fallback',
                  explanation: 'Nullish coalescing ?? falls back only on null or undefined.'
                },
                {
                  id: 'js-scope-op-3',
                  code: `console.log(0 ?? 42);`,
                  expectedOutput: '0',
                  explanation: '0 is not nullish, so ?? preserves 0 (unlike ||).'
                }
              ],
              findErrors: [
                {
                  id: 'js-scope-err-1',
                  buggyCode: `const count = 1;\ncount = 2;`,
                  errorDescription: 'TypeError: Assignment to constant variable.',
                  fixedCode: `let count = 1;\ncount = 2;`
                },
                {
                  id: 'js-scope-err-2',
                  buggyCode: `if (x == null) { /* only wanted undefined? */ }`,
                  errorDescription: 'Loose == null matches both null and undefined; use === for exact checks.',
                  fixedCode: `if (x === undefined) {}`
                }
              ],
              shortAnswers: [
                {
                  question: 'Why does ?? (nullish coalescing) behave safer than || for numeric defaults like port = 0?',
                  sampleAnswer: '0 || 3000 evaluates to 3000 because 0 is falsy, whereas 0 ?? 3000 preserves 0 because 0 is neither null nor undefined.'
                }
              ],
              interviewQuestions: [
                {
                  question: 'Explain the Temporal Dead Zone (TDZ).',
                  answer: 'The TDZ is the period between entering a block scope where let/const bindings are created and the line where their initialization executes; accessing them in the TDZ throws ReferenceError.'
                }
              ]
            }
          },
          {
            id: 'js-functions',
            stepNumber: 2,
            title: 'Closures, Higher-Order Functions & Arrays',
            chapterTitle: 'Chapter 2: Closures & Functional Pipelines',
            subtopics: ['Lexical closures', 'map / filter / reduce', 'Destructuring', 'Spread & rest ...'],
            shortSummary: 'Encapsulate private state via closures and process arrays immutably.',
            difficulty: 'Intermediate',
            estimatedMinutes: 6,
            published: true,
            detailedExplanation: [
              'Functions in JavaScript form closures over their surrounding lexical environment, keeping outer variables alive for private state and factory helpers.',
              'Functional array methods (.filter, .map, .reduce) compute new data cleanly without mutating React or store state.'
            ],
            keyTakeaways: [
              'Closures retain references (not static snapshots) to outer bindings.',
              'Avoid mutating arrays with .push/.sort in React state; copy with [...arr].'
            ],
            realWorldUse: 'React hooks, Redux reducers, memoization, debouncing.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `const createCounter = (step = 1) => {
  let count = 0;
  return () => (count += step);
};
const next = createCounter(5);
console.log(next(), next(), [1, 2, 3].map((x) => x * 2));`,
            expectedOutput: `5 10 [2,4,6]`,
            assessments: {
              mcqs: [
                {
                  id: 'js-clo-mcq-1',
                  question: 'What is a closure in JavaScript?',
                  options: ['A syntax error', 'A function bundled with references to its lexical outer scope', 'A class destructor', 'A JSON parser'],
                  correctIndex: 1,
                  explanation: 'Closures remember outer scope variables even after the outer function returns.'
                },
                {
                  id: 'js-clo-mcq-2',
                  question: 'Which Array method mutates the original array in place?',
                  options: ['.map()', '.filter()', '.sort()', '.slice()'],
                  correctIndex: 2,
                  explanation: 'Array.prototype.sort() mutates the array in place (use .toSorted() or [...arr].sort() for immutability).'
                },
                {
                  id: 'js-clo-mcq-3',
                  question: 'What does Array.prototype.reduce return?',
                  options: ['Always an array', 'A single accumulated value of any type', 'Always a number', 'A boolean'],
                  correctIndex: 1,
                  explanation: 'reduce folds elements into a single accumulated value (number, object, array, etc.).'
                },
                {
                  id: 'js-clo-mcq-4',
                  question: 'In function fn(a, ...rest) {}, what is rest?',
                  options: ['The first argument', 'An Array of all remaining arguments', 'An arguments object', 'Undefined'],
                  correctIndex: 1,
                  explanation: 'Rest parameters collect trailing arguments into a real Array.'
                },
                {
                  id: 'js-clo-mcq-5',
                  question: 'How does arrow function `this` differ from regular function `this`?',
                  options: ['Arrow functions bind dynamically', 'Arrow functions inherit `this` lexically from enclosing scope', 'Arrow functions have their own prototype', 'No difference'],
                  correctIndex: 1,
                  explanation: 'Arrow functions do not create their own `this` binding; they capture outer `this`.'
                }
              ],
              outputPredictions: [
                {
                  id: 'js-clo-op-1',
                  code: `const [a, ...b] = [10, 20, 30]; console.log(b.length);`,
                  expectedOutput: '2',
                  explanation: 'a = 10, b = [20, 30] so length is 2.'
                },
                {
                  id: 'js-clo-op-2',
                  code: `console.log([1, 2, 3].reduce((acc, n) => acc + n, 10));`,
                  expectedOutput: '16',
                  explanation: '10 + 1 + 2 + 3 = 16.'
                },
                {
                  id: 'js-clo-op-3',
                  code: `const o = { x: 1 }; const c = { ...o, x: 9 }; console.log(o.x, c.x);`,
                  expectedOutput: '1 9',
                  explanation: 'Spread creates a new shallow object without mutating o.'
                }
              ],
              findErrors: [
                {
                  id: 'js-clo-err-1',
                  buggyCode: `const nums = [1, 2, 3].map(n => { n * 2 });`,
                  errorDescription: 'Curly braces without return statement return undefined for every item.',
                  fixedCode: `const nums = [1, 2, 3].map(n => n * 2);`
                },
                {
                  id: 'js-clo-err-2',
                  buggyCode: `const fn = () => { id: 1 };`,
                  errorDescription: 'Braces are parsed as function body block instead of an object literal.',
                  fixedCode: `const fn = () => ({ id: 1 });`
                }
              ],
              shortAnswers: [
                {
                  question: 'Why does copying with { ...obj } create a shallow copy rather than a deep copy?',
                  sampleAnswer: 'Top-level primitive values are copied, but nested object/array properties still point to the same heap references unless cloned with structuredClone(obj).'
                }
              ],
              interviewQuestions: [
                {
                  question: 'Explain why `for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0)` prints 3, 3, 3 while `let i` prints 0, 1, 2.',
                  answer: 'var shares one function-scoped binding across all iterations, whereas let creates a fresh block-scoped binding per iteration captured by each closure.'
                }
              ]
            }
          },
          {
            id: 'js-event-loop-async',
            stepNumber: 3,
            title: 'Promises, Async/Await, Event Loop & Fetch API',
            chapterTitle: 'Chapter 3: Asynchronous JavaScript',
            subtopics: ['Promises & Promise.all', 'async/await & try/catch', 'Microtasks vs Macrotasks', 'DOM & Fetch API'],
            shortSummary: 'Master non-blocking Promises, async/await error handling, and Event Loop microtask priority.',
            difficulty: 'Advanced',
            estimatedMinutes: 8,
            published: true,
            detailedExplanation: [
              'JavaScript executes on a single main call stack backed by the Event Loop. Synchronous frames run to completion, then all Microtasks (Promise .then / await continuations) drain before the next Macrotask (setTimeout / I/O callback).',
              'fetch() resolves even on HTTP 404/500 responses—always check response.ok before calling response.json().'
            ],
            keyTakeaways: [
              'Microtasks (Promises) always run before macrotasks (setTimeout).',
              'Use Promise.all([...]) to await independent requests in parallel.',
              'Check response.ok on fetch() calls and wrap awaits in try/catch.'
            ],
            realWorldUse: 'Frontend API layers, Node.js async gateways, browser Storage & WebSockets.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `function withRetry(fn, max = 3) {
  let lastErr;
  for (let i = 1; i <= max; i++) {
    try { return fn(i); } catch (e) { lastErr = e; }
  }
  throw lastErr;
}
console.log(withRetry((n) => (n < 2 ? (() => { throw new Error("retry"); })() : "OK#" + n)));`,
            expectedOutput: `OK#2`,
            assessments: {
              mcqs: [
                {
                  id: 'js-async-mcq-1',
                  question: 'Which queue has higher priority in the JavaScript Event Loop after the call stack clears?',
                  options: ['Macrotask queue (setTimeout)', 'Microtask queue (Promise callbacks)', 'Animation frame queue', 'Random order'],
                  correctIndex: 1,
                  explanation: 'The Event Loop drains the entire Microtask queue before picking the next Macrotask.'
                },
                {
                  id: 'js-async-mcq-2',
                  question: 'When does fetch(url) reject its Promise?',
                  options: ['On HTTP 404', 'On HTTP 500', 'Only on network failure or aborted request', 'On JSON response'],
                  correctIndex: 2,
                  explanation: 'HTTP error statuses like 404/500 still resolve fetch(); check response.ok explicitly.'
                },
                {
                  id: 'js-async-mcq-3',
                  question: 'What happens if one Promise in Promise.all([p1, p2, p3]) rejects?',
                  options: ['Waits and returns nulls', 'Promise.all rejects immediately with that error', 'Retries automatically', 'Ignores it'],
                  correctIndex: 1,
                  explanation: 'Promise.all is fail-fast; use Promise.allSettled() when you want all outcomes.'
                },
                {
                  id: 'js-async-mcq-4',
                  question: 'What does localStorage.setItem("user", obj) store if obj is not JSON.stringified?',
                  options: ['Full JSON object', '"[object Object]" string', 'Throws SyntaxError', 'Stores binary'],
                  correctIndex: 1,
                  explanation: 'localStorage stores strings only; always use JSON.stringify / JSON.parse.'
                },
                {
                  id: 'js-async-mcq-5',
                  question: 'Why call e.preventDefault() inside a DOM form submit event listener?',
                  options: ['Deletes the form', 'Stops default full-page reload so JS can validate/submit via fetch', 'Clears inputs', 'Prevents bubbling'],
                  correctIndex: 1,
                  explanation: 'e.preventDefault() cancels native browser navigation on form submit.'
                }
              ],
              outputPredictions: [
                {
                  id: 'js-async-op-1',
                  code: `console.log(1);\nsetTimeout(() => console.log(2), 0);\nPromise.resolve().then(() => console.log(3));\nconsole.log(4);`,
                  expectedOutput: '1\n4\n3\n2',
                  explanation: 'Sync logs 1, 4 run first; Microtask 3 runs before Macrotask 2.'
                },
                {
                  id: 'js-async-op-2',
                  code: `async function f() { return 42; }\nconsole.log(f() instanceof Promise);`,
                  expectedOutput: 'true',
                  explanation: 'Every async function returns a Promise.'
                },
                {
                  id: 'js-async-op-3',
                  code: `Promise.allSettled([Promise.resolve(1), Promise.reject("x")]).then(r => console.log(r.length));`,
                  expectedOutput: '2',
                  explanation: 'allSettled resolves once every input settles (fulfilled or rejected).'
                }
              ],
              findErrors: [
                {
                  id: 'js-async-err-1',
                  buggyCode: `const res = await fetch("/api");\nconst data = await res.json();`,
                  errorDescription: 'Missing !res.ok status check and try/catch error handling.',
                  fixedCode: `const res = await fetch("/api");\nif (!res.ok) throw new Error("HTTP " + res.status);\nconst data = await res.json();`
                },
                {
                  id: 'js-async-err-2',
                  buggyCode: `const a = await fetchUser();\nconst b = await fetchPosts(); // independent!`,
                  errorDescription: 'Sequential awaits double total latency when requests do not depend on each other.',
                  fixedCode: `const [a, b] = await Promise.all([fetchUser(), fetchPosts()]);`
                }
              ],
              shortAnswers: [
                {
                  question: 'Distinguish event.stopPropagation() vs event.preventDefault().',
                  sampleAnswer: 'preventDefault() cancels the browser default action (like form reload or link navigation), whereas stopPropagation() prevents the event from bubbling up to ancestor DOM listeners.'
                }
              ],
              interviewQuestions: [
                {
                  question: 'Walk through the order of execution for Call Stack, Microtask Queue, and Callback/Macrotask Queue.',
                  answer: '1) Execute current synchronous script on Call Stack until empty. 2) Drain ALL queued Microtasks (Promise.then, queueMicrotask) including any new microtasks queued during draining. 3) Render if needed, then execute ONE Macrotask (setTimeout, I/O) and repeat.'
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    shortName: 'TypeScript',
    courseTitle: 'Production TypeScript Type System',
    tagline: 'From interfaces and discriminated unions to generics, type narrowing, and utility types.',
    category: 'popular',
    badge: 'Comprehensive Track',
    description:
      'Master static typing over JavaScript: interfaces, readonly contracts, discriminated unions, narrowing guards, generic functions, and utility types.',
    highlights: ['Live TS Runner', 'Unions & Narrowing', 'Generics & Utilities'],
    modules: [
      {
        id: 'ts-m1',
        title: 'Module 1: Interfaces, Unions, Narrowing & Generics',
        description: 'Static contracts, discriminated unions, and generic helpers.',
        lessons: [
          {
            id: 'ts-interfaces',
            stepNumber: 1,
            title: 'Interfaces, Unions & Type Narrowing',
            chapterTitle: 'Chapter 1: Contracts & Type Guards',
            subtopics: ['interface vs type', 'readonly & optional ?', 'Discriminated unions', 'typeof / in narrowing'],
            shortSummary: 'Model exact API shapes and narrow union branches safely at compile time.',
            difficulty: 'Beginner',
            estimatedMinutes: 5,
            published: true,
            detailedExplanation: [
              'TypeScript uses structural typing ("duck typing"): any object matching an interface shape satisfies it.',
              'Discriminated unions pair a literal tag like status: "ok" | "error" so TypeScript narrows available fields inside each branch.'
            ],
            keyTakeaways: [
              'Prefer unknown over any for untyped external inputs.',
              'Discriminated unions make impossible states unrepresentable.'
            ],
            realWorldUse: 'React component props, API response schemas, form state machines.',
            languageLabel: 'TypeScript',
            runnerKind: 'ts',
            code: `interface Course {
  readonly id: number;
  title: string;
}
function label(c: Course): string {
  return "#" + c.id + " " + c.title;
}
console.log(label({ id: 1, title: "TypeScript" }));`,
            expectedOutput: `#1 TypeScript`,
            assessments: {
              mcqs: [
                {
                  id: 'ts-m1-mcq-1',
                  question: 'Which top type forces you to narrow before calling methods on it?',
                  options: ['any', 'unknown', 'object', 'never'],
                  correctIndex: 1,
                  explanation: 'unknown is the type-safe counterpart to any: you must narrow it before use.'
                },
                {
                  id: 'ts-m1-mcq-2',
                  question: 'What does the `never` return type indicate?',
                  options: ['Returns null', 'Function never returns normally (throws or loops forever)', 'Returns void', 'Optional'],
                  correctIndex: 1,
                  explanation: 'never represents unreachable values and enables exhaustiveness checks in switch statements.'
                },
                {
                  id: 'ts-m1-mcq-3',
                  question: 'Which utility type makes all properties of User optional?',
                  options: ['Required<User>', 'Readonly<User>', 'Partial<User>', 'Pick<User, "id">'],
                  correctIndex: 2,
                  explanation: 'Partial<T> marks every property on T optional (ideal for PATCH payloads).'
                },
                {
                  id: 'ts-m1-mcq-4',
                  question: 'What happens to TypeScript type annotations after compiling to JavaScript?',
                  options: ['Checked at runtime in browser', 'Completely erased from emitted .js output', 'Stored in CSS', 'Converted to JSON'],
                  correctIndex: 1,
                  explanation: 'TypeScript types exist at compile time only and are stripped in emitted JavaScript.'
                },
                {
                  id: 'ts-m1-mcq-5',
                  question: 'Which syntax defines a dictionary mapping string keys to number values?',
                  options: ['Record<string, number>', 'Array<string, number>', 'Tuple<string, number>', 'Pick<string>'],
                  correctIndex: 0,
                  explanation: 'Record<K, V> constructs an object type with keys K and values V.'
                }
              ],
              outputPredictions: [
                {
                  id: 'ts-m1-op-1',
                  code: `function len(x: string | number): number {\n  return typeof x === "string" ? x.length : x;\n}\nconsole.log(len("TS"), len(7));`,
                  expectedOutput: '2 7',
                  explanation: 'typeof narrows x to string in the first branch and number in the second.'
                },
                {
                  id: 'ts-m1-op-2',
                  code: `function first<T>(arr: T[]): T { return arr[0]; }\nconsole.log(first(["a", "b"]));`,
                  expectedOutput: 'a',
                  explanation: 'Type argument T infers as string.'
                },
                {
                  id: 'ts-m1-op-3',
                  code: `type Role = "admin" | "user"; const r: Role = "admin"; console.log(r);`,
                  expectedOutput: 'admin',
                  explanation: 'String literal union restricts r to "admin" or "user".'
                }
              ],
              findErrors: [
                {
                  id: 'ts-m1-err-1',
                  buggyCode: `function parse(data: unknown) {\n  return data.toUpperCase();\n}`,
                  errorDescription: 'Cannot call .toUpperCase() on unknown without typeof data === "string" guard.',
                  fixedCode: `function parse(data: unknown) {\n  return typeof data === "string" ? data.toUpperCase() : "";\n}`
                },
                {
                  id: 'ts-m1-err-2',
                  buggyCode: `interface Config { readonly port: number; }\nconst cfg: Config = { port: 3000 };\ncfg.port = 8080;`,
                  errorDescription: 'Cannot assign to port because it is a read-only property.',
                  fixedCode: `const updated: Config = { ...cfg, port: 8080 };`
                }
              ],
              shortAnswers: [
                {
                  question: 'Why prefer unknown over any when typing JSON.parse() output?',
                  sampleAnswer: 'any disables type checking completely, letting bugs propagate silently. unknown forces runtime validation (or Zod schema checks) before property access.'
                }
              ],
              interviewQuestions: [
                {
                  question: 'Difference between interface and type alias in TypeScript?',
                  answer: 'Both describe object shapes, but interfaces support declaration merging and extends inheritance cleanly, while type aliases also express unions, intersections, primitives, and mapped/conditional types.'
                }
              ]
            }
          },
          {
            id: 'ts-generics',
            stepNumber: 2,
            title: 'Generics <T>, Constraints & Utility Types',
            chapterTitle: 'Chapter 2: Reusable Generic Type Logic',
            subtopics: ['Generic functions <T>', 'extends constraints', 'keyof T', 'Pick, Omit, Partial, Record'],
            shortSummary: 'Write type-safe reusable helpers using <T>, keyof constraints, and mapped utility types.',
            difficulty: 'Intermediate',
            estimatedMinutes: 6,
            published: true,
            detailedExplanation: [
              'Generics let functions and interfaces preserve exact caller types instead of erasing them to any.',
              'Combining <T, K extends keyof T> enforces at compile time that property names actually exist on object T.'
            ],
            keyTakeaways: [
              'Use <T extends Constraint> to restrict allowed generic types.',
              'Omit<User, "password"> creates safe public DTOs.'
            ],
            realWorldUse: 'Typed fetch clients, React generic Table<T>, state stores.',
            languageLabel: 'TypeScript',
            runnerKind: 'ts',
            code: `function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
console.log(getProp({ name: "TS", version: 5 }, "name"));`,
            expectedOutput: `TS`,
            assessments: {
              mcqs: [
                {
                  id: 'ts-gen-mcq-1',
                  question: 'What does K extends keyof T enforce in `function pick<T, K extends keyof T>(obj: T, key: K)`?',
                  options: ['K must be a number', 'K must be a valid property key name of T', 'T must be an array', 'Deletes key from obj'],
                  correctIndex: 1,
                  explanation: 'keyof T produces a union of all keys on T, catching misspelled property names at compile time.'
                },
                {
                  id: 'ts-gen-mcq-2',
                  question: 'Which utility type removes "passwordHash" from a User interface?',
                  options: ['Pick<User, "passwordHash">', 'Omit<User, "passwordHash">', 'Exclude<User, "passwordHash">', 'Partial<User>'],
                  correctIndex: 1,
                  explanation: 'Omit<Type, Keys> creates an object type excluding the listed properties.'
                },
                {
                  id: 'ts-gen-mcq-3',
                  question: 'What is T[K] called in TypeScript?',
                  options: ['Indexed access type', 'Tuple slice', 'Conditional cast', 'Union spread'],
                  correctIndex: 0,
                  explanation: 'Indexed access type T[K] resolves to the exact type of property K on T.'
                },
                {
                  id: 'ts-gen-mcq-4',
                  question: 'Which utility type extracts the return type of a function type Fn?',
                  options: ['Parameters<Fn>', 'ReturnType<Fn>', 'Awaited<Fn>', 'InstanceType<Fn>'],
                  correctIndex: 1,
                  explanation: 'ReturnType<typeof fn> inspects the function return type automatically.'
                },
                {
                  id: 'ts-gen-mcq-5',
                  question: 'What does Awaited<Promise<string>> evaluate to?',
                  options: ['Promise<string>', 'string', 'unknown', 'void'],
                  correctIndex: 1,
                  explanation: 'Awaited<T> recursively unwraps Promise types.'
                }
              ],
              outputPredictions: [
                {
                  id: 'ts-gen-op-1',
                  code: `function wrap<T>(v: T): { value: T } { return { value: v }; }\nconsole.log(wrap(99).value);`,
                  expectedOutput: '99',
                  explanation: 'T infers as number so .value is 99.'
                },
                {
                  id: 'ts-gen-op-2',
                  code: `function pair<A, B>(a: A, b: B): [A, B] { return [a, b]; }\nconsole.log(pair("id", 1));`,
                  expectedOutput: '["id",1]',
                  explanation: 'Returns typed tuple ["id", 1].'
                },
                {
                  id: 'ts-gen-op-3',
                  code: `function id<T extends { length: number }>(x: T) { return x.length; }\nconsole.log(id("code"));`,
                  expectedOutput: '4',
                  explanation: 'String satisfies { length: number } and returns 4.'
                }
              ],
              findErrors: [
                {
                  id: 'ts-gen-err-1',
                  buggyCode: `function len<T>(x: T) { return x.length; }`,
                  errorDescription: 'Property length does not exist on unconstrained type T.',
                  fixedCode: `function len<T extends { length: number }>(x: T) { return x.length; }`
                },
                {
                  id: 'ts-gen-err-2',
                  buggyCode: `const u = { id: 1, name: "A" };\ngetProp(u, "email");`,
                  errorDescription: 'Argument "email" is not assignable to parameter of type "id" | "name".',
                  fixedCode: `getProp(u, "name");`
                }
              ],
              shortAnswers: [
                {
                  question: 'When should you use `as const` in TypeScript?',
                  sampleAnswer: 'Adding `as const` narrows literals to readonly exact values/tuples instead of widening ["a", "b"] to string[].'
                }
              ],
              interviewQuestions: [
                {
                  question: 'Explain the difference between Omit<T, K> and Exclude<T, U>.',
                  answer: 'Omit works on object types to drop properties by key name, whereas Exclude works on union types to filter out union members.'
                }
              ]
            }
          }
        ]
      }
    ]
  }
];
