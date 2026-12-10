import type { Track } from '../types/curriculum';

export const coreLanguages: Track[] = [
  {
    id: 'python',
    name: 'Python',
    shortName: 'Python',
    tagline: 'From Hello World and comprehensions to dataclasses and production async services.',
    category: 'popular',
    badge: '9 Lessons',
    description:
      'Complete Python engineering path: start with print("Hello, World!"), variables, loops, comprehensions, dicts, OOP dataclasses, error handling, and async API patterns.',
    highlights: ['Hello World -> Pro', 'Comprehensions & Dicts', 'Async & Error Handling'],
    modules: [
      {
        id: 'py-m1',
        title: 'Module 1: Basics & Control Flow',
        description: 'Output, variables, types, conditionals, loops, and functions.',
        lessons: [
          {
            id: 'py-hello',
            stepNumber: 1,
            title: 'Hello World & Print',
            shortSummary: 'Write and execute your first Python program.',
            difficulty: 'Beginner',
            estimatedMinutes: 2,
            detailedExplanation: [
              'Every Python journey starts with print(). Python requires no main function boilerplate or semicolons—the interpreter executes top-to-bottom.'
            ],
            keyTakeaways: [
              'print() writes text to standard output with a newline.',
              'Strings use single or double quotes.'
            ],
            realWorldUse: 'CLI scripts, quick diagnostics, automation tools.',
            languageLabel: 'Python',
            runnerKind: 'simulated',
            code: `print("Hello, World!")
print("Python is ready.")`,
            expectedOutput: `Hello, World!\nPython is ready.`
          },
          {
            id: 'py-vars',
            stepNumber: 2,
            title: 'Variables, Types & f-Strings',
            shortSummary: 'Store values dynamically and interpolate expressions with f-strings.',
            difficulty: 'Beginner',
            estimatedMinutes: 3,
            detailedExplanation: [
              'Python binds names dynamically to objects (str, int, float, bool). Formatted f-strings evaluate expressions inside {braces}.'
            ],
            keyTakeaways: [
              'No type keyword required when assigning variables.',
              'f"{var}" formats strings cleanly.'
            ],
            realWorldUse: 'Structured logging, configuration formatting, report generation.',
            languageLabel: 'Python',
            runnerKind: 'simulated',
            code: `service = "auth-api"
port = 8080
active = True
print(f"{service} listening on :{port} (active={active})")`,
            expectedOutput: `auth-api listening on :8080 (active=True)`
          },
          {
            id: 'py-loops',
            stepNumber: 3,
            title: 'Conditionals & Loops',
            shortSummary: 'Control execution flow with if/elif/else and indented for-loops.',
            difficulty: 'Beginner',
            estimatedMinutes: 4,
            detailedExplanation: [
              'Python uses 4-space indentation instead of curly braces to group blocks inside conditions and loops.'
            ],
            keyTakeaways: [
              'for item in items iterates directly over values.',
              'Indentation defines block boundaries.'
            ],
            realWorldUse: 'Batch data processing, log scanning, input validation.',
            languageLabel: 'Python',
            runnerKind: 'simulated',
            code: `latencies = [18, 120, 45, 210]
slow = 0
for ms in latencies:
    if ms > 100:
        slow += 1
print("Slow requests:", slow)`,
            expectedOutput: `Slow requests: 2`
          },
          {
            id: 'py-functions',
            stepNumber: 4,
            title: 'Functions & Type Hints',
            shortSummary: 'Define reusable typed functions with default parameters.',
            difficulty: 'Beginner',
            estimatedMinutes: 4,
            detailedExplanation: [
              'Modern production Python uses type annotations (PEP 484) on function parameters and return types so tools like mypy/pyright catch bugs early.'
            ],
            keyTakeaways: [
              'def fn(x: int) -> int: documents and checks contracts.',
              'Default arguments simplify common calls.'
            ],
            realWorldUse: 'FastAPI endpoints, reusable business logic modules.',
            languageLabel: 'Python',
            runnerKind: 'simulated',
            code: `def calc_total(price: float, tax: float = 0.1) -> float:
    return round(price * (1 + tax), 2)

print(calc_total(50.0))
print(calc_total(50.0, 0.2))`,
            expectedOutput: `55.0\n60.0`
          }
        ]
      },
      {
        id: 'py-m2',
        title: 'Module 2: Collections & Comprehensions',
        description: 'Lists, comprehensions, dictionaries, and sets.',
        lessons: [
          {
            id: 'py-comprehensions',
            stepNumber: 5,
            title: 'Lists & List Comprehensions',
            shortSummary: 'Filter and transform lists in a single readable expression.',
            difficulty: 'Intermediate',
            estimatedMinutes: 4,
            detailedExplanation: [
              'List comprehensions replace verbose append loops with concise [transform for item in seq if cond] syntax.'
            ],
            keyTakeaways: [
              'Readable, concise, and faster than manual .append().',
              'Supports inline filtering with if.'
            ],
            realWorldUse: 'ETL pipelines, ML preprocessing, payload mapping.',
            languageLabel: 'Python',
            runnerKind: 'simulated',
            code: `nums = [1, 2, 3, 4, 5, 6]
even_sq = [n * n for n in nums if n % 2 == 0]
print(even_sq)`,
            expectedOutput: `[4, 16, 36]`
          },
          {
            id: 'py-dicts',
            stepNumber: 6,
            title: 'Dictionaries & Frequency Maps',
            shortSummary: 'Store O(1) key-value mappings and count frequencies safely with .get().',
            difficulty: 'Intermediate',
            estimatedMinutes: 4,
            detailedExplanation: [
              'Dictionaries map hashable keys to values in O(1) average time. Using counts.get(key, 0) avoids KeyError on unseen keys.'
            ],
            keyTakeaways: [
              'dict.get(key, default) is safe for missing keys.',
              'O(1) lookup and insertion.'
            ],
            realWorldUse: 'Caching, metrics aggregation, JSON payload parsing.',
            languageLabel: 'Python',
            runnerKind: 'simulated',
            code: `events = ["login", "view", "login", "buy"]
counts = {}
for ev in events:
    counts[ev] = counts.get(ev, 0) + 1
print(counts)`,
            expectedOutput: `{'login': 2, 'view': 1, 'buy': 1}`
          }
        ]
      },
      {
        id: 'py-m3',
        title: 'Module 3: OOP, Exceptions & Production Patterns',
        description: 'Dataclasses, exception handling, and production async patterns.',
        lessons: [
          {
            id: 'py-dataclasses',
            stepNumber: 7,
            title: 'Classes & @dataclass Models',
            shortSummary: 'Build structured domain models without repetitive __init__ boilerplate.',
            difficulty: 'Intermediate',
            estimatedMinutes: 5,
            detailedExplanation: [
              'Python @dataclass automatically generates __init__, __repr__, and __eq__ from typed class fields.'
            ],
            keyTakeaways: [
              '@dataclass reduces boilerplate on data models.',
              'frozen=True makes instances immutable.'
            ],
            realWorldUse: 'Domain entities, config objects, microservice schemas.',
            languageLabel: 'Python',
            runnerKind: 'simulated',
            code: `from dataclasses import dataclass

@dataclass
class User:
    name: str
    role: str = "engineer"

u = User("Aarav")
print(u)`,
            expectedOutput: `User(name='Aarav', role='engineer')`
          },
          {
            id: 'py-exceptions-json',
            stepNumber: 8,
            title: 'Try/Except & JSON Parsing',
            shortSummary: 'Handle malformed external data gracefully without crashing.',
            difficulty: 'Intermediate',
            estimatedMinutes: 4,
            detailedExplanation: [
              'Always wrap external I/O or JSON parsing in targeted try/except blocks to fail safely with clear diagnostics.'
            ],
            keyTakeaways: [
              'Catch specific exceptions (ValueError, JSONDecodeError), never bare except.',
              'json.loads parses JSON strings into dicts.'
            ],
            realWorldUse: 'Webhook handlers, config loaders, API clients.',
            languageLabel: 'Python',
            runnerKind: 'simulated',
            code: `import json

raw = '{"status": "ok", "code": 200}'
try:
    data = json.loads(raw)
    print(data["status"], data["code"])
except json.JSONDecodeError as err:
    print("Invalid JSON:", err)`,
            expectedOutput: `ok 200`
          },
          {
            id: 'py-async-prod',
            stepNumber: 9,
            title: 'Production Async Service Pattern',
            shortSummary: 'Run concurrent I/O tasks in parallel using asyncio.gather.',
            difficulty: 'Advanced',
            estimatedMinutes: 6,
            detailedExplanation: [
              'Production Python APIs (FastAPI, aiohttp) use async/await and asyncio.gather to execute independent network or DB queries concurrently on a single event loop.'
            ],
            keyTakeaways: [
              'async def defines a coroutine; await yields control while waiting for I/O.',
              'asyncio.gather runs multiple coroutines concurrently.'
            ],
            realWorldUse: 'High-concurrency FastAPI backends, microservice fan-out calls.',
            languageLabel: 'Python',
            runnerKind: 'simulated',
            code: `import asyncio

async def fetch_item(name: str) -> str:
    await asyncio.sleep(0.01)
    return f"{name}:ok"

async def main():
    res = await asyncio.gather(fetch_item("users"), fetch_item("orders"))
    print(res)

asyncio.run(main())`,
            expectedOutput: `['users:ok', 'orders:ok']`
          }
        ]
      }
    ]
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    shortName: 'JavaScript',
    tagline: 'From Hello World and DOM logic to closures, promises, and production async utilities.',
    category: 'popular',
    badge: '9 Lessons',
    description:
      'Complete live-executed JavaScript track from Hello World through modern ES6+, closures, array pipelines, classes, and production retry-enabled async helpers.',
    highlights: ['Live Native Execution', 'Hello World -> Pro', 'Async & Closures'],
    modules: [
      {
        id: 'js-m1',
        title: 'Module 1: Fundamentals & Control Flow',
        description: 'Start from console.log and master modern const/let, conditionals, and functions.',
        lessons: [
          {
            id: 'js-hello',
            stepNumber: 1,
            title: 'Hello World & console.log',
            shortSummary: 'Run your first live JavaScript program in the browser runtime.',
            difficulty: 'Beginner',
            estimatedMinutes: 2,
            detailedExplanation: [
              'JavaScript executes natively in every browser and Node.js server. console.log prints values straight to the output stream.'
            ],
            keyTakeaways: [
              'console.log accepts one or multiple values.',
              'Semicolons terminate statements cleanly.'
            ],
            realWorldUse: 'Browser scripting, Node.js CLI tools, debugging.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `console.log("Hello, World!");
console.log("JavaScript runtime active.");`,
            expectedOutput: `Hello, World!\nJavaScript runtime active.`
          },
          {
            id: 'js-vars',
            stepNumber: 2,
            title: 'const, let & Template Literals',
            shortSummary: 'Declare block-scoped bindings and interpolate strings with backticks.',
            difficulty: 'Beginner',
            estimatedMinutes: 3,
            detailedExplanation: [
              'Use const for bindings that are not reassigned and let for mutable counters or state. Template literals (`...`) embed variables cleanly with ${}.'
            ],
            keyTakeaways: [
              'Prefer const by default; avoid var.',
              'Backtick strings support ${expr} interpolation.'
            ],
            realWorldUse: 'Formatting API URLs, UI labels, dynamic SQL/log messages.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `const app = "DevPlatform";
let users = 100;
users += 25;
console.log(\`\${app}: \${users} active users\`);`,
            expectedOutput: `DevPlatform: 125 active users`
          },
          {
            id: 'js-loops',
            stepNumber: 3,
            title: 'Conditionals & Loops',
            shortSummary: 'Branch with if/else and iterate cleanly using for...of.',
            difficulty: 'Beginner',
            estimatedMinutes: 3,
            detailedExplanation: [
              'Use strict equality === (never ==) to avoid unexpected type coercion, and for...of to loop over arrays cleanly.'
            ],
            keyTakeaways: [
              'Always prefer === and !== over == and !=.',
              'for...of iterates values directly.'
            ],
            realWorldUse: 'Validating payloads, iterating UI rows, aggregating totals.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `const codes = [200, 404, 200, 500];
let okCount = 0;
for (const code of codes) {
  if (code === 200) okCount++;
}
console.log("200 OK count:", okCount);`,
            expectedOutput: `200 OK count: 2`
          },
          {
            id: 'js-functions',
            stepNumber: 4,
            title: 'Arrow Functions & Closures',
            shortSummary: 'Write concise arrow functions and preserve private state with closures.',
            difficulty: 'Intermediate',
            estimatedMinutes: 4,
            detailedExplanation: [
              'A closure allows an inner function to retain access to variables from its outer function scope even after the outer function finishes.'
            ],
            keyTakeaways: [
              'Closures encapsulate private state without classes.',
              'Arrow functions capture lexical scope cleanly.'
            ],
            realWorldUse: 'React hooks, debouncers, rate limiters, memoized selectors.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `const createIdGenerator = (prefix) => {
  let id = 0;
  return () => \`\${prefix}-\${++id}\`;
};
const nextOrder = createIdGenerator("ORD");
console.log(nextOrder(), nextOrder());`,
            expectedOutput: `ORD-1 ORD-2`
          }
        ]
      },
      {
        id: 'js-m2',
        title: 'Module 2: Arrays, Objects & Production Patterns',
        description: 'Functional array methods, destructuring, classes, and async retry patterns.',
        lessons: [
          {
            id: 'js-arrays',
            stepNumber: 5,
            title: 'Array map, filter & reduce',
            shortSummary: 'Build immutable data transformation pipelines without mutating arrays.',
            difficulty: 'Beginner',
            estimatedMinutes: 4,
            detailedExplanation: [
              'Chaining .filter(), .map(), and .reduce() produces clean, testable data pipelines with zero side effects.'
            ],
            keyTakeaways: [
              'filter selects, map transforms, reduce aggregates.',
              'Returns new values without mutating source arrays.'
            ],
            realWorldUse: 'Cart totals, analytics reducers, React list rendering.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `const items = [
  { name: "API", price: 20, active: true },
  { name: "Legacy", price: 50, active: false },
  { name: "CDN", price: 15, active: true }
];
const total = items
  .filter((x) => x.active)
  .map((x) => x.price)
  .reduce((a, b) => a + b, 0);
console.log("Active total:", total);`,
            expectedOutput: `Active total: 35`
          },
          {
            id: 'js-destructuring',
            stepNumber: 6,
            title: 'Destructuring & Spread',
            shortSummary: 'Extract properties cleanly and clone objects immutably.',
            difficulty: 'Beginner',
            estimatedMinutes: 3,
            detailedExplanation: [
              'Object destructuring unpacks keys directly, while ...spread merges defaults and updates without mutating original state.'
            ],
            keyTakeaways: [
              'Supports default values during unpacking.',
              '{ ...obj, key: newVal } creates a shallow clone.'
            ],
            realWorldUse: 'React props, Redux/Zustand updates, options merging.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `const defaults = { timeout: 3000, retries: 2 };
const config = { ...defaults, retries: 5 };
const { timeout, retries } = config;
console.log(timeout, retries);`,
            expectedOutput: `3000 5`
          },
          {
            id: 'js-classes',
            stepNumber: 7,
            title: 'ES6 Classes & Private Fields',
            shortSummary: 'Encapsulate internal state using #private class fields.',
            difficulty: 'Intermediate',
            estimatedMinutes: 4,
            detailedExplanation: [
              'Modern JavaScript supports native private class fields prefixed with #, enforced by the engine at runtime.'
            ],
            keyTakeaways: [
              '#field cannot be accessed outside the class body.',
              'Expose controlled getters or methods instead.'
            ],
            realWorldUse: 'SDK clients, stateful caches, store managers.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `class Wallet {
  #balance = 0;
  deposit(amount) {
    if (amount > 0) this.#balance += amount;
  }
  getBalance() { return this.#balance; }
}
const w = new Wallet();
w.deposit(150);
console.log("Balance:", w.getBalance());`,
            expectedOutput: `Balance: 150`
          },
          {
            id: 'js-prod-retry',
            stepNumber: 8,
            title: 'Production Resilient Retry Helper',
            shortSummary: 'Wrap flaky operations with structured error handling and retries.',
            difficulty: 'Advanced',
            estimatedMinutes: 5,
            detailedExplanation: [
              'Production frontend and Node services wrap unreliable calls in a bounded retry helper so transient failures recover cleanly without crashing.'
            ],
            keyTakeaways: [
              'Always bound retries with maxAttempts.',
              'Rethrow the final error if all attempts fail.'
            ],
            realWorldUse: 'Resilient API clients, payment webhooks, worker jobs.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `function withRetry(fn, maxAttempts = 3) {
  let lastErr;
  for (let i = 1; i <= maxAttempts; i++) {
    try {
      return fn(i);
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr;
}
const res = withRetry((attempt) => {
  if (attempt < 2) throw new Error("Transient");
  return "Connected on attempt " + attempt;
});
console.log(res);`,
            expectedOutput: `Connected on attempt 2`
          }
        ]
      }
    ]
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    shortName: 'TypeScript',
    tagline: 'Static types, generics, discriminated unions, and production-safe API contracts.',
    category: 'popular',
    badge: '8 Lessons',
    description:
      'From Hello World typed functions through interfaces, unions, generics, utility types, and type-safe production API wrappers.',
    highlights: ['Live TS Runner', 'Generics & Unions', 'API Contracts'],
    modules: [
      {
        id: 'ts-m1',
        title: 'Module 1: Core Types & Interfaces',
        description: 'Typed primitives, interfaces, unions, and narrowing.',
        lessons: [
          {
            id: 'ts-hello',
            stepNumber: 1,
            title: 'Hello World & Type Annotations',
            shortSummary: 'Annotate parameters and return types so typos fail at compile time.',
            difficulty: 'Beginner',
            estimatedMinutes: 3,
            detailedExplanation: [
              'TypeScript layers static type checking onto JavaScript. Parameter and return types document your code and catch mismatches before runtime.'
            ],
            keyTakeaways: [
              'name: string enforces string inputs.',
              'Compiles cleanly to standard JavaScript.'
            ],
            realWorldUse: 'Frontend apps, Node backends, shared NPM libraries.',
            languageLabel: 'TypeScript',
            runnerKind: 'ts',
            code: `function greet(name: string): string {
  return "Hello, " + name + "!";
}
console.log(greet("TypeScript"));`,
            expectedOutput: `Hello, TypeScript!`
          },
          {
            id: 'ts-interfaces',
            stepNumber: 2,
            title: 'Interfaces & Readonly Contracts',
            shortSummary: 'Define strict object shapes with required, optional, and readonly properties.',
            difficulty: 'Beginner',
            estimatedMinutes: 4,
            detailedExplanation: [
              'Interfaces model domain entities cleanly. Marking fields readonly prevents accidental mutation.'
            ],
            keyTakeaways: [
              'readonly protects IDs and timestamps.',
              'Optional fields use ?: syntax.'
            ],
            realWorldUse: 'React component props, REST DTOs, database models.',
            languageLabel: 'TypeScript',
            runnerKind: 'ts',
            code: `interface Service {
  readonly id: number;
  name: string;
  healthy?: boolean;
}
function status(s: Service): string {
  return s.name + ":" + (s.healthy ?? true);
}
console.log(status({ id: 1, name: "billing" }));`,
            expectedOutput: `billing:true`
          },
          {
            id: 'ts-unions',
            stepNumber: 3,
            title: 'Discriminated Unions & Narrowing',
            shortSummary: 'Model API states safely without impossible combinations.',
            difficulty: 'Intermediate',
            estimatedMinutes: 4,
            detailedExplanation: [
              'Discriminated unions pair a literal tag (kind / status) with state-specific fields, making impossible UI states unrepresentable.'
            ],
            keyTakeaways: [
              'Switch on the literal tag to narrow types automatically.',
              'Eliminates undefined property crashes.'
            ],
            realWorldUse: 'Loading/Success/Error API states, Redux actions.',
            languageLabel: 'TypeScript',
            runnerKind: 'ts',
            code: `type ApiState =
  | { status: "ok"; data: string }
  | { status: "error"; message: string };

function renderState(state: ApiState): string {
  if (state.status === "ok") return "Data: " + state.data;
  return "Err: " + state.message;
}
console.log(renderState({ status: "ok", data: "200" }));`,
            expectedOutput: `Data: 200`
          },
          {
            id: 'ts-generics',
            stepNumber: 4,
            title: 'Generics <T> & Utility Types',
            shortSummary: 'Create reusable type-safe wrappers and DTO projections.',
            difficulty: 'Intermediate',
            estimatedMinutes: 5,
            detailedExplanation: [
              'Generics parameterize types (<T>) so helpers preserve full caller type info, while built-in utilities like Partial<T> and Pick<T, K> transform shapes.'
            ],
            keyTakeaways: [
              '<T> preserves exact types without falling back to any.',
              'Record<K, V> types key-value maps cleanly.'
            ],
            realWorldUse: 'Typed fetch wrappers, pagination envelopes, form state.',
            languageLabel: 'TypeScript',
            runnerKind: 'ts',
            code: `interface ApiResult<T> {
  ok: boolean;
  payload: T;
}
function wrap<T>(payload: T): ApiResult<T> {
  return { ok: true, payload };
}
console.log(wrap<number[]>([10, 20]));`,
            expectedOutput: `{"ok":true,"payload":[10,20]}`
          }
        ]
      }
    ]
  },
  {
    id: 'java',
    name: 'Java',
    shortName: 'Java',
    tagline: 'From Hello World and OOP encapsulation to Collections, Streams, and enterprise services.',
    category: 'popular',
    badge: '7 Lessons',
    description:
      'Learn Java from class structure and main() through loops, ArrayList, HashMap, interfaces, records, and functional Streams.',
    highlights: ['Hello World -> Pro', 'Collections & Maps', 'Streams & Records'],
    modules: [
      {
        id: 'java-m1',
        title: 'Module 1: Java Syntax & Collections',
        description: 'Program entry point, variables, loops, and collections.',
        lessons: [
          {
            id: 'java-hello',
            stepNumber: 1,
            title: 'Hello World & Main Class',
            shortSummary: 'Write a clean Java class with the standard main entry point.',
            difficulty: 'Beginner',
            estimatedMinutes: 3,
            detailedExplanation: [
              'Every Java application starts execution inside public static void main(String[] args).'
            ],
            keyTakeaways: [
              'Class name matches filename in Java.',
              'System.out.println writes a formatted line.'
            ],
            realWorldUse: 'Spring Boot microservices, Android internals, enterprise systems.',
            languageLabel: 'Java',
            runnerKind: 'simulated',
            code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Hello, World!");
  }
}`,
            expectedOutput: `Hello, World!`
          },
          {
            id: 'java-vars-loops',
            stepNumber: 2,
            title: 'Primitives, Arrays & Loops',
            shortSummary: 'Declare strongly typed primitives and iterate arrays with enhanced for-loops.',
            difficulty: 'Beginner',
            estimatedMinutes: 3,
            detailedExplanation: [
              'Java separates primitive value types (int, double, boolean) from reference objects (String, arrays).'
            ],
            keyTakeaways: [
              'Enhanced for (int x : arr) iterates elements cleanly.',
              'Strong static types prevent accidental mismatches.'
            ],
            realWorldUse: 'High-throughput JVM calculation loops, batch jobs.',
            languageLabel: 'Java',
            runnerKind: 'simulated',
            code: `public class Main {
  public static void main(String[] args) {
    int[] nums = {10, 20, 30};
    int sum = 0;
    for (int n : nums) sum += n;
    System.out.println("Sum: " + sum);
  }
}`,
            expectedOutput: `Sum: 60`
          },
          {
            id: 'java-hashmap',
            stepNumber: 3,
            title: 'ArrayList & HashMap',
            shortSummary: 'Use dynamic lists and O(1) hash maps from java.util.',
            difficulty: 'Intermediate',
            estimatedMinutes: 4,
            detailedExplanation: [
              'HashMap<K, V> provides O(1) lookup, and getOrDefault handles missing keys cleanly.'
            ],
            keyTakeaways: [
              'Program to interfaces: List<T>, Map<K, V>.',
              'getOrDefault avoids null checks.'
            ],
            realWorldUse: 'In-memory caches, indexing, request routing tables.',
            languageLabel: 'Java',
            runnerKind: 'simulated',
            code: `import java.util.*;

public class Main {
  public static void main(String[] args) {
    Map<String, Integer> counts = new HashMap<>();
    for (String k : List.of("api", "db", "api")) {
      counts.put(k, counts.getOrDefault(k, 0) + 1);
    }
    System.out.println(counts);
  }
}`,
            expectedOutput: `{db=1, api=2}`
          },
          {
            id: 'java-streams-records',
            stepNumber: 4,
            title: 'Java Records & Streams API (Pro)',
            shortSummary: 'Combine concise Java 17+ records with declarative Stream pipelines.',
            difficulty: 'Intermediate',
            estimatedMinutes: 5,
            detailedExplanation: [
              'Modern Java replaces verbose POJOs with immutable record types and processes collections declaratively using .stream().'
            ],
            keyTakeaways: [
              'record generates constructor, equals, hashCode, and getters.',
              'Streams compose filter -> map -> sum cleanly.'
            ],
            realWorldUse: 'Spring Boot DTOs, reporting aggregations, domain models.',
            languageLabel: 'Java',
            runnerKind: 'simulated',
            code: `import java.util.List;

public class Main {
  record Order(String id, int amount) {}

  public static void main(String[] args) {
    var orders = List.of(new Order("A1", 40), new Order("A2", 120));
    int bigTotal = orders.stream()
      .filter(o -> o.amount() >= 50)
      .mapToInt(Order::amount)
      .sum();
    System.out.println("Big total: " + bigTotal);
  }
}`,
            expectedOutput: `Big total: 120`
          }
        ]
      }
    ]
  },
  {
    id: 'csharp',
    name: 'C#',
    shortName: 'C#',
    tagline: 'Modern .NET 9 C# from Hello World to LINQ, records, and async Task services.',
    category: 'popular',
    badge: '6 Lessons',
    description:
      'Practice modern C# from Console.WriteLine and interpolation through pattern matching, dictionaries, records, LINQ, and async Task services.',
    highlights: ['Hello World -> Pro', 'LINQ & Records', 'Async Task'],
    modules: [
      {
        id: 'cs-m1',
        title: 'Module 1: C# Fundamentals to Production',
        description: 'Progress from Console.WriteLine to LINQ and async services.',
        lessons: [
          {
            id: 'cs-hello',
            stepNumber: 1,
            title: 'Hello World & Top-Level C#',
            shortSummary: 'Output text cleanly using modern C# top-level statements.',
            difficulty: 'Beginner',
            estimatedMinutes: 2,
            detailedExplanation: [
              'Modern C# supports top-level statements so simple scripts and services start immediately without nested class boilerplate.'
            ],
            keyTakeaways: [
              'Console.WriteLine prints with newline.',
              '$"..." interpolates expressions inline.'
            ],
            realWorldUse: 'ASP.NET Core minimal APIs, .NET CLI tools.',
            languageLabel: 'C#',
            runnerKind: 'simulated',
            code: `using System;

string lang = "C# 13";
Console.WriteLine($"Hello, World from {lang}!");`,
            expectedOutput: `Hello, World from C# 13!`
          },
          {
            id: 'cs-records',
            stepNumber: 2,
            title: 'Records & Pattern Matching',
            shortSummary: 'Define immutable records and clean switch expressions.',
            difficulty: 'Intermediate',
            estimatedMinutes: 4,
            detailedExplanation: [
              'C# records give concise immutable data types, and switch expressions evaluate conditions cleanly without fallthrough.'
            ],
            keyTakeaways: [
              'record defines value equality automatically.',
              'switch expressions return values directly.'
            ],
            realWorldUse: 'Domain events, CQRS commands, Unity configs.',
            languageLabel: 'C#',
            runnerKind: 'simulated',
            code: `using System;

record TaskItem(string Title, int Priority);

var t = new TaskItem("Deploy", 1);
string label = t.Priority switch { 1 => "Urgent", _ => "Normal" };
Console.WriteLine($"{t.Title}: {label}");`,
            expectedOutput: `Deploy: Urgent`
          },
          {
            id: 'cs-linq',
            stepNumber: 3,
            title: 'LINQ Queries & Async Service (Pro)',
            shortSummary: 'Filter collections with LINQ and write async Task service methods.',
            difficulty: 'Intermediate',
            estimatedMinutes: 5,
            detailedExplanation: [
              'LINQ (.Where, .Select) unifies querying in-memory lists and Entity Framework databases, while async/await keeps ASP.NET threads non-blocking.'
            ],
            keyTakeaways: [
              'LINQ uses deferred execution.',
              'async Task<T> is standard for non-blocking I/O.'
            ],
            realWorldUse: 'ASP.NET Core Web APIs, Entity Framework queries.',
            languageLabel: 'C#',
            runnerKind: 'simulated',
            code: `using System;
using System.Linq;
using System.Threading.Tasks;

async Task<int> SumActiveAsync(int[] nums) {
  await Task.Delay(10);
  return nums.Where(n => n > 4).Select(n => n * 2).Sum();
}

Console.WriteLine(await SumActiveAsync(new[] { 2, 5, 8 }));`,
            expectedOutput: `26`
          }
        ]
      }
    ]
  }
];
