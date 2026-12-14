import type {
  CurriculumModule,
  ProjectItem,
  TopicAssessments
} from '../../types/curriculum';
import type { LessonEnrichment } from './enrichDsa';

function makeMcqs(
  prefix: string,
  items: Array<{ q: string; opts: string[]; ans: number; exp: string }>
): TopicAssessments {
  return {
    mcqs: items.map((item, i) => ({
      id: `${prefix}-m${i + 1}`,
      question: item.q,
      options: item.opts,
      correctIndex: item.ans,
      explanation: item.exp
    })),
    outputPredictions: [],
    findErrors: [],
    shortAnswers: [],
    interviewQuestions: []
  };
}

export const EXTRA_MODULES_BY_LANG_TRACK: Record<string, CurriculumModule[]> = {
  python: [
    {
      id: 'py-m2-deep',
      title: 'Module 2: Control Flow, Functions, OOP & Error Handling',
      description:
        'Master Python conditionals, loops, functions with *args/**kwargs, classes, file/JSON workflows, and virtual environments.',
      lessons: [
        {
          id: 'py-control-loops',
          stepNumber: 4,
          title: 'Conditionals, range() Loops & enumerate()',
          chapterTitle: 'Control Flow',
          subtopics: ['if / elif / else', 'for x in iterable', 'enumerate()', 'while & break'],
          shortSummary: 'Branch cleanly with truthiness and iterate sequences without C-style index counters.',
          difficulty: 'Beginner',
          levelNumber: 1,
          estimatedMinutes: 7,
          detailedExplanation: [
            'Python relies on indentation (4 spaces by convention) rather than curly braces to delimit blocks.',
            'Using enumerate(items, start=1) gives both index and element cleanly in Pythonic loops.'
          ],
          keyTakeaways: ['Empty lists/strings are falsy', 'Prefer enumerate() over range(len(arr))'],
          realWorldUse: 'Batch API pagination, log scanning, and CLI menu validation loops.',
          languageLabel: 'Python',
          runnerKind: 'simulated',
          code: `scores = [88, 95, 72]
for rank, score in enumerate(scores, start=1):
    grade = "A" if score >= 90 else "B"
    print(f"#{rank}: {score} -> {grade}")`,
          expectedOutput: `#1: 88 -> B\n#2: 95 -> A\n#3: 72 -> B`,
          exercises: [
            {
              id: 'ex-py-fizz-sum',
              difficulty: 'Beginner',
              title: 'Sum of Multiples of 3 or 5',
              question: 'Given N, compute the sum of integers from 1..N divisible by 3 or 5.',
              requirements: ['Use range(1, n + 1)', 'Check modulo 3 == 0 or 5 == 0'],
              inputFormat: 'n = 10',
              outputFormat: '33',
              starterCode: `n = 10
total = 0
# Add numbers divisible by 3 or 5
print(total)`,
              testCases: [{ input: '10', expectedOutput: '33' }],
              hint: 'Use if i % 3 == 0 or i % 5 == 0:',
              solutionCode: `n = 10
total = sum(i for i in range(1, n + 1) if i % 3 == 0 or i % 5 == 0)
print(total)`,
              solutionExplanation: 'Generator expression inside sum() runs in O(n) time and O(1) memory.'
            }
          ],
          assessments: makeMcqs('py-ctrl', [
            {
              q: 'Which Python built-in yields both index and value when looping over a list?',
              opts: ['enumerate()', 'items()', 'zip()', 'iter()'],
              ans: 0,
              exp: 'enumerate(seq) yields (index, element) pairs cleanly.'
            },
            {
              q: 'What does bool([]) evaluate to in Python?',
              opts: ['False', 'True', 'None', 'Raises ValueError'],
              ans: 0,
              exp: 'Empty containers ([], {}, set(), "") are falsy in Python.'
            },
            {
              q: 'When does a Python for-else block execute the else clause?',
              opts: ['When the loop finishes normally without hitting break', 'When the list is empty only', 'Every iteration', 'When an exception occurs'],
              ans: 0,
              exp: 'for-else runs iff break did not trigger.'
            }
          ])
        },
        {
          id: 'py-functions-args',
          stepNumber: 5,
          title: 'Functions, Default Arguments, *args & **kwargs',
          chapterTitle: 'Functions & Scope',
          subtopics: ['def & return', 'Mutable default pitfall', '*args tuple', '**kwargs dict'],
          shortSummary: 'Design flexible reusable functions while avoiding the mutable-default trap.',
          difficulty: 'Elementary',
          levelNumber: 2,
          estimatedMinutes: 8,
          detailedExplanation: [
            'Default parameter expressions in Python are evaluated ONCE at function definition time, not on every call.',
            'Use None as the sentinel default for list/dict parameters and initialize inside the function body.'
          ],
          keyTakeaways: ['Never use def f(items=[])', '*args packs positional args into tuple'],
          realWorldUse: 'Middleware wrappers, FastAPI dependencies, and configurable SDK methods.',
          languageLabel: 'Python',
          runnerKind: 'simulated',
          code: `def append_tag(tag, tags=None):
    if tags is None:
        tags = []
    tags.append(tag)
    return tags

print(append_tag("python"))
print(append_tag("api"))`,
          expectedOutput: `['python']\n['api']`,
          assessments: makeMcqs('py-fn', [
            {
              q: 'Why is def add(x, bucket=[]) dangerous in Python?',
              opts: [
                'The same list object is shared across all calls that omit bucket',
                'Lists cannot be default parameters (SyntaxError)',
                'It allocates O(n^2) stack space',
                'It mutates global builtins'
              ],
              ans: 0,
              exp: 'Default arguments bind once when def executes.'
            },
            {
              q: 'Inside def log(*args, **kwargs): what type is args?',
              opts: ['tuple', 'list', 'dict', 'set'],
              ans: 0,
              exp: '*args captures extra positional arguments as a tuple; **kwargs is a dict.'
            },
            {
              q: 'Which keyword updates a variable defined in an enclosing outer function?',
              opts: ['nonlocal', 'global', 'outer', 'static'],
              ans: 0,
              exp: 'nonlocal binds to the nearest enclosing non-global scope.'
            }
          ])
        },
        {
          id: 'py-oop-dataclasses',
          stepNumber: 6,
          title: 'Classes, Inheritance, Dunder Methods & @dataclass',
          chapterTitle: 'Object-Oriented Python',
          subtopics: ['__init__ & self', '__repr__', '@dataclass', 'super()'],
          shortSummary: 'Model domain entities cleanly with standard classes and zero-boilerplate dataclasses.',
          difficulty: 'Intermediate',
          levelNumber: 3,
          estimatedMinutes: 9,
          detailedExplanation: [
            'Python passes the instance implicitly as self to bound methods.',
            'The dataclasses module auto-generates __init__, __repr__, and __eq__ cleanly.'
          ],
          keyTakeaways: ['Use @dataclass for value objects', 'Implement __repr__ for debugging'],
          realWorldUse: 'Pydantic/dataclass schemas, ORM entities, and game state models.',
          languageLabel: 'Python',
          runnerKind: 'simulated',
          code: `from dataclasses import dataclass

@dataclass
class Task:
    title: str
    done: bool = False

t = Task("Ship CodePulse")
print(t)`,
          expectedOutput: `Task(title='Ship CodePulse', done=False)`,
          assessments: makeMcqs('py-oop', [
            {
              q: 'Which decorator automatically generates __init__, __repr__, and __eq__ from type annotations?',
              opts: ['@dataclass', '@staticmethod', '@property', '@classmethod'],
              ans: 0,
              exp: '@dataclass removes repetitive constructor and equality boilerplate.'
            },
            {
              q: 'What is the purpose of super().__init__() in a subclass?',
              opts: ['Delegates initialization to the parent class along MRO', 'Deletes parent fields', 'Makes class immutable', 'Imports builtins'],
              ans: 0,
              exp: 'super() resolves the next class in Method Resolution Order (MRO).'
            },
            {
              q: 'Which dunder method powers len(obj)?',
              opts: ['__len__', '__size__', '__count__', '__iter__'],
              ans: 0,
              exp: 'Built-in len() invokes obj.__len__().'
            }
          ])
        },
        {
          id: 'py-files-json',
          stepNumber: 7,
          title: 'Context Managers (with), JSON Parsing & Virtual Envs',
          chapterTitle: 'Files & Packaging',
          subtopics: ['with open()', 'json.loads / dumps', 'venv', 'pip requirements.txt'],
          shortSummary: 'Safely read/write files with context managers and isolate project dependencies.',
          difficulty: 'Intermediate',
          levelNumber: 3,
          estimatedMinutes: 8,
          detailedExplanation: [
            'The with statement guarantees file handles close even when exceptions occur inside the block.',
            'json.loads() parses JSON strings into dicts/lists; json.dumps() serializes back to text.'
          ],
          keyTakeaways: ['Always prefer with open(...) over manual close()', 'Isolate deps with python -m venv .venv'],
          realWorldUse: 'ETL scripts, config loaders, and reproducible backend deployments.',
          languageLabel: 'Python',
          runnerKind: 'simulated',
          code: `import json

payload = '{"user": "Ada", "xp": 420}'
data = json.loads(payload)
print(data["user"], data["xp"])`,
          expectedOutput: `Ada 420`,
          assessments: makeMcqs('py-json', [
            {
              q: 'Why is with open("data.txt") as f preferred over f = open(...)?',
              opts: ['It automatically closes the file even if an exception is raised', 'It compresses the file', 'It skips OS disk writes', 'It parses JSON natively'],
              ans: 0,
              exp: 'Context manager __exit__ always runs cleanup on exit.'
            },
            {
              q: 'Which function converts a Python dict into a JSON-formatted string?',
              opts: ['json.dumps()', 'json.loads()', 'json.dump()', 'str.split()'],
              ans: 0,
              exp: 'dumps = dump string; dump writes to a file-like object.'
            },
            {
              q: 'Which CLI command creates an isolated Python virtual environment named .venv?',
              opts: ['python -m venv .venv', 'pip init .venv', 'python --isolate', 'npm create venv'],
              ans: 0,
              exp: 'Standard library venv module creates isolated site-packages.'
            }
          ])
        }
      ]
    }
  ],

  java: [
    {
      id: 'java-m2-deep',
      title: 'Module 2: OOP, Interfaces, Strings & Unit Testing',
      description:
        'Master StringBuilder efficiency, Interfaces vs Abstract classes, try-with-resources, and JUnit 5 assertions.',
      lessons: [
        {
          id: 'java-strings-sb',
          stepNumber: 4,
          title: 'Immutable Strings vs StringBuilder in Loops',
          chapterTitle: 'Strings & Memory',
          subtopics: ['String pool', 'equals() vs ==', 'StringBuilder'],
          shortSummary: 'Understand Java string immutability and why StringBuilder avoids O(n^2) concatenation.',
          difficulty: 'Beginner',
          levelNumber: 1,
          estimatedMinutes: 7,
          detailedExplanation: [
            'Java Strings are immutable; looping += creates a new String object every iteration.',
            'StringBuilder mutates an internal char/byte buffer in amortized O(1) per append.'
          ],
          keyTakeaways: ['Compare Strings with .equals(), never ==', 'Use StringBuilder inside loops'],
          realWorldUse: 'Generating CSV reports, SQL builders, and high-throughput log formatters.',
          languageLabel: 'Java',
          runnerKind: 'simulated',
          code: `StringBuilder sb = new StringBuilder();
for (int i = 1; i <= 3; i++) {
  sb.append("S").append(i).append(" ");
}
System.out.println(sb.toString().trim());`,
          expectedOutput: `S1 S2 S3`,
          assessments: makeMcqs('java-str', [
            {
              q: 'Why should you compare two Java String contents with a.equals(b) instead of a == b?',
              opts: ['== compares object references while equals() compares character values', '== fails to compile on Strings', 'equals() ignores case automatically', '== mutates strings'],
              ans: 0,
              exp: 'Two new String("hi") objects have different heap addresses.'
            },
            {
              q: 'What is the time complexity of concatenating n chars using StringBuilder vs String += ?',
              opts: ['O(n) with StringBuilder vs O(n^2) with String +=', 'Both O(1)', 'O(n^2) with StringBuilder', 'O(log n)'],
              ans: 0,
              exp: 'Immutable String += copies growing prefixes repeatedly.'
            },
            {
              q: 'Where does the JVM store compile-time string literals like "hello"?',
              opts: ['String Intern Pool', 'Thread stack', 'Native JNI table', 'CPU L1 cache only'],
              ans: 0,
              exp: 'Identical string literals share references in the string pool.'
            }
          ])
        },
        {
          id: 'java-oop-interfaces',
          stepNumber: 5,
          title: 'Interfaces, Abstract Classes & Dependency Inversion',
          chapterTitle: 'OOP & Polymorphism',
          subtopics: ['interface', 'implements', 'default methods', '@Override'],
          shortSummary: 'Design decoupled contracts using interfaces and clean @Override implementations.',
          difficulty: 'Intermediate',
          levelNumber: 3,
          estimatedMinutes: 8,
          detailedExplanation: [
            'A Java class can implement multiple interfaces while extending only one superclass.',
            'Using @Override causes the compiler to catch misspelled method signatures immediately.'
          ],
          keyTakeaways: ['Program to an interface, not a concrete class', 'Always annotate overrides with @Override'],
          realWorldUse: 'Spring Boot service layers, payment gateways, and repository interfaces.',
          languageLabel: 'Java',
          runnerKind: 'simulated',
          code: `interface Notifier { void send(String msg); }
class EmailNotifier implements Notifier {
  @Override public void send(String msg) {
    System.out.println("EMAIL: " + msg);
  }
}
Notifier n = new EmailNotifier();
n.send("Order shipped");`,
          expectedOutput: `EMAIL: Order shipped`,
          assessments: makeMcqs('java-int', [
            {
              q: 'How many interfaces can a single concrete Java class implement?',
              opts: ['Multiple (any number comma-separated)', 'At most one', 'Two max', 'Zero'],
              ans: 0,
              exp: 'Java restricts single class inheritance but allows multiple interface implementation.'
            },
            {
              q: 'What happens if you add a method marked @Override that does NOT exist on the supertype?',
              opts: ['Compile-time error', 'Silent runtime warning', 'Creates a static overload', 'Deletes parent method'],
              ans: 0,
              exp: '@Override is compiler-checked against parent/interface declarations.'
            },
            {
              q: 'What does sealed class / permits introduced in Java 17 enforce?',
              opts: ['Restricts which subclasses are allowed to extend a type', 'Makes fields public', 'Turns class into enum', 'Disables GC'],
              ans: 0,
              exp: 'Sealed hierarchies enable exhaustive pattern matching.'
            }
          ])
        },
        {
          id: 'java-try-junit',
          stepNumber: 6,
          title: 'Try-With-Resources & JUnit Testing Fundamentals',
          chapterTitle: 'Reliability & Testing',
          subtopics: ['AutoCloseable', 'Checked vs Unchecked Exceptions', '@Test Assertions'],
          shortSummary: 'Prevent resource leaks and verify business logic cleanly with JUnit assertions.',
          difficulty: 'Intermediate',
          levelNumber: 3,
          estimatedMinutes: 8,
          detailedExplanation: [
            'Any resource implementing AutoCloseable declared inside try (...) closes automatically in reverse order.',
            'Unchecked RuntimeExceptions represent programming/API contract errors; checked Exceptions represent recoverable I/O conditions.'
          ],
          keyTakeaways: ['Never swallow exceptions silently', 'Keep unit tests isolated and deterministic'],
          realWorldUse: 'JDBC connection closing, REST API validation, and CI regression suites.',
          languageLabel: 'Java',
          runnerKind: 'simulated',
          code: `import java.io.*;
// AutoCloseable guarantees close()
try (StringReader r = new StringReader("ok")) {
  System.out.println((char) r.read() + "" + (char) r.read());
}`,
          expectedOutput: `ok`,
          assessments: makeMcqs('java-test', [
            {
              q: 'Which interface must a resource implement to be usable inside try-with-resources?',
              opts: ['AutoCloseable', 'Serializable', 'Cloneable', 'Comparable'],
              ans: 0,
              exp: 'try(...) automatically calls close() on AutoCloseable resources.'
            },
            {
              q: 'NullPointerException is classified as:',
              opts: ['Unchecked RuntimeException', 'Checked Exception', 'Compile-time syntax error', 'VirtualMachineError'],
              ans: 0,
              exp: 'RuntimeException subclasses do not require throws declarations.'
            },
            {
              q: 'Which JUnit 5 annotation marks a unit test method?',
              opts: ['@Test', '@Run', '@Assert', '@Unit'],
              ans: 0,
              exp: 'org.junit.jupiter.api.Test discovers test methods.'
            }
          ])
        }
      ]
    }
  ],

  javascript: [
    {
      id: 'js-m2-deep',
      title: 'Module 2: Modern ES6+, Destructuring, Errors & DOM Events',
      description:
        'Master destructuring, rest/spread, optional chaining, error handling, ES modules, and functional array chains.',
      lessons: [
        {
          id: 'js-destructuring-spread',
          stepNumber: 4,
          title: 'Destructuring, Spread, Rest & Optional Chaining',
          chapterTitle: 'ES6+ Syntax',
          subtopics: ['Object/Array destructuring', '...spread & ...rest', '?. and ??'],
          shortSummary: 'Extract nested values cleanly without TypeError crashes or mutating original objects.',
          difficulty: 'Elementary',
          levelNumber: 2,
          estimatedMinutes: 7,
          detailedExplanation: [
            'Nullish coalescing (??) falls back ONLY for null or undefined, preserving valid 0, false, or "".',
            'Spread ({ ...user, role: "admin" }) shallow-clones objects cleanly without mutating inputs.'
          ],
          keyTakeaways: ['Prefer ?? over || when 0 or false is valid', 'Spread performs a shallow copy'],
          realWorldUse: 'React props/state updates, API response defaults, and config merging.',
          languageLabel: 'JavaScript',
          runnerKind: 'js',
          code: `const cfg = { retries: 0, meta: { env: "prod" } };
const retries = cfg.retries ?? 3;
const region = cfg.server?.region ?? "us-east";
console.log(retries, region);`,
          expectedOutput: `0 us-east`,
          exercises: [
            {
              id: 'ex-js-merge-defaults',
              difficulty: 'Beginner',
              title: 'Safe Count Coalescing',
              question: 'Read JSON object from stdin and print count preserving 0 using nullish coalescing (default 5 if missing/null).',
              requirements: ['Parse stdin JSON', 'Use ?? instead of || so 0 prints 0'],
              inputFormat: '{"count":0}',
              outputFormat: '0',
              starterCode: `const obj = JSON.parse(stdin.trim());
// Print obj.count ?? 5`,
              testCases: [
                { input: '{"count":0}', expectedOutput: '0' },
                { input: '{"count":null}', expectedOutput: '5' },
                { input: '{}', expectedOutput: '5' }
              ],
              hint: 'console.log(obj.count ?? 5);',
              solutionCode: `const obj = JSON.parse(stdin.trim());
console.log(obj.count ?? 5);`,
              solutionExplanation: '?? only triggers on null or undefined, keeping 0 intact.'
            }
          ],
          assessments: makeMcqs('js-es6', [
            {
              q: 'What does (0 ?? 42) evaluate to in JavaScript?',
              opts: ['0', '42', 'undefined', 'NaN'],
              ans: 0,
              exp: '0 is neither null nor undefined, so ?? returns 0.'
            },
            {
              q: 'What happens when modifying a nested object inside a shallow { ...original } copy?',
              opts: ['The nested reference is shared, mutating original too', 'Deep clone prevents mutation', 'Throws TypeError', 'Converts to JSON'],
              ans: 0,
              exp: 'Object spread only copies top-level own properties.'
            },
            {
              q: 'What does structuredClone(obj) provide in modern browsers and Node?',
              opts: ['Native deep cloning including nested objects and Arrays/Maps', 'JSON-only serialization dropping Dates', 'Shallow copy', 'Async freeze'],
              ans: 0,
              exp: 'structuredClone handles cyclic graphs, Dates, Maps, and Sets.'
            }
          ])
        },
        {
          id: 'js-array-pipelines',
          stepNumber: 5,
          title: 'Functional Array Methods (map, filter, reduce)',
          chapterTitle: 'Collections & FP',
          subtopics: ['.filter()', '.map()', '.reduce()', '.sort() Pitfall'],
          shortSummary: 'Transform datasets declaratively while avoiding JavaScript default lexicographical sort bugs.',
          difficulty: 'Elementary',
          levelNumber: 2,
          estimatedMinutes: 8,
          detailedExplanation: [
            'Calling [10, 2, 1].sort() without a comparator sorts strings alphabetically: [1, 10, 2]!',
            'Always pass (a, b) => a - b when sorting numbers and copy first ([...arr].sort()) to avoid in-place mutation.'
          ],
          keyTakeaways: ['Never sort numbers without comparator (a, b) => a - b', 'Provide initial value to .reduce()'],
          realWorldUse: 'Dashboard analytics, cart totals, search filtering, and Redux selectors.',
          languageLabel: 'JavaScript',
          runnerKind: 'js',
          code: `const prices = [120, 25, 80, 15];
const totalOver50 = prices
  .filter((p) => p >= 50)
  .reduce((acc, p) => acc + p, 0);
console.log(totalOver50);`,
          expectedOutput: `200`,
          exercises: [
            {
              id: 'ex-js-sum-even',
              difficulty: 'Beginner',
              title: 'Filter & Sum Even Positive Numbers',
              question: 'Read comma-separated numbers from stdin and print the sum of strictly positive even numbers.',
              requirements: ['Use filter() and reduce()'],
              inputFormat: '-4,2,7,8,0,3',
              outputFormat: '10',
              starterCode: `const nums = stdin.trim().split(',').map(Number);
// Filter n > 0 && n % 2 === 0 then sum`,
              testCases: [
                { input: '-4,2,7,8,0,3', expectedOutput: '10' },
                { input: '1,3,5', expectedOutput: '0' },
                { input: '6,4,2', expectedOutput: '12' }
              ],
              hint: 'nums.filter(n => n > 0 && n % 2 === 0).reduce((a, b) => a + b, 0)',
              solutionCode: `const nums = stdin.trim().split(',').map(Number);
console.log(nums.filter((n) => n > 0 && n % 2 === 0).reduce((a, b) => a + b, 0));`,
              solutionExplanation: 'Providing initial accumulator 0 safely handles empty filtered arrays.'
            }
          ],
          assessments: makeMcqs('js-arr', [
            {
              q: 'What does [10, 2, 1].sort() return in JavaScript when no comparator is passed?',
              opts: ['[1, 10, 2]', '[1, 2, 10]', '[10, 2, 1]', 'Throws TypeError'],
              ans: 0,
              exp: 'Default Array.prototype.sort converts elements to UTF-16 strings ("10" < "2").'
            },
            {
              q: 'Which Array method returns a NEW sorted array without mutating the original?',
              opts: ['.toSorted()', '.sort()', '.reverse()', '.splice()'],
              ans: 0,
              exp: 'ES2023 toSorted() is non-mutating.'
            },
            {
              q: 'What happens if [].reduce((a, b) => a + b) runs without an initial value?',
              opts: ['Throws TypeError', 'Returns 0', 'Returns undefined', 'Returns null'],
              ans: 0,
              exp: 'Reducing an empty array without initialValue throws TypeError.'
            }
          ])
        },
        {
          id: 'js-errors-modules',
          stepNumber: 6,
          title: 'Error Handling, Custom Errors & ES Modules',
          chapterTitle: 'Architecture & Safety',
          subtopics: ['try / catch / finally', 'throw new Error()', 'Named vs Default export'],
          shortSummary: 'Handle runtime failures gracefully and structure scalable multi-file applications.',
          difficulty: 'Intermediate',
          levelNumber: 3,
          estimatedMinutes: 7,
          detailedExplanation: [
            'Always throw instances of Error (not raw strings) so stack traces and err.message work everywhere.',
            'ES Modules execute in strict mode automatically and support static tree-shaking at bundle time.'
          ],
          keyTakeaways: ['Guard unknown caught values with err instanceof Error', 'Prefer named exports for refactoring clarity'],
          realWorldUse: 'Safe JSON parsing, API client retries, and library packaging.',
          languageLabel: 'JavaScript',
          runnerKind: 'js',
          code: `function safeParse(raw) {
  try {
    return JSON.parse(raw);
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'parse failed' };
  }
}
console.log(safeParse('{"ok":true}').ok);`,
          expectedOutput: `true`,
          exercises: [
            {
              id: 'ex-js-safe-json',
              difficulty: 'Beginner',
              title: 'Safe JSON Extractor',
              question: 'Parse stdin as JSON and print key "name", or "INVALID" if JSON parsing fails.',
              requirements: ['Use try/catch around JSON.parse'],
              inputFormat: '{"name":"CodePulse"}',
              outputFormat: 'CodePulse',
              starterCode: `try {
  // Parse stdin and print data.name
} catch {
  console.log('INVALID');
}`,
              testCases: [
                { input: '{"name":"CodePulse"}', expectedOutput: 'CodePulse' },
                { input: '{bad json}', expectedOutput: 'INVALID' },
                { input: '{"name":"JS"}', expectedOutput: 'JS' }
              ],
              hint: 'const data = JSON.parse(stdin.trim()); console.log(data.name ?? "INVALID");',
              solutionCode: `try {
  const data = JSON.parse(stdin.trim());
  console.log(data.name ?? 'INVALID');
} catch {
  console.log('INVALID');
}`,
              solutionExplanation: 'Try/catch prevents malformed user input from crashing the execution.'
            }
          ],
          assessments: makeMcqs('js-err', [
            {
              q: 'When does a finally block execute in try / catch / finally?',
              opts: ['Always, whether try succeeded, threw, or even returned', 'Only when catch runs', 'Only when no error occurs', 'Only in async functions'],
              ans: 0,
              exp: 'finally guarantees cleanup runs before control leaves the block.'
            },
            {
              q: 'Why should you throw new Error("msg") instead of throw "msg"?',
              opts: ['Error captures stack trace and standard .name/.message properties', 'Strings cannot be caught', 'Error auto-logs to remote DB', 'throw "msg" is syntax error'],
              ans: 0,
              exp: 'Stack frames make debugging failures far faster.'
            },
            {
              q: 'How are ES Module bindings (import { x } from "./m") different from CommonJS copies?',
              opts: ['ESM exports are static live read-only bindings', 'ESM copies primitives by value once', 'CommonJS enables static tree-shaking', 'They are identical'],
              ans: 0,
              exp: 'Static imports allow bundlers to tree-shake unused exports cleanly.'
            }
          ])
        }
      ]
    }
  ],

  cpp: [
    {
      id: 'cpp-m2-deep',
      title: 'Module 2: Templates, Lambdas, Unordered Maps & Competitive C++',
      description:
        'Master generic function templates, lambda comparators, hash-based unordered_map, and fast standard I/O.',
      lessons: [
        {
          id: 'cpp-templates-lambdas',
          stepNumber: 4,
          title: 'Function Templates & STL Lambda Comparators',
          chapterTitle: 'Generic Programming',
          subtopics: ['template <typename T>', 'Capture lists [&] / [=]', 'std::sort custom comparator'],
          shortSummary: 'Write zero-overhead generic algorithms and inline sorting predicates.',
          difficulty: 'Intermediate',
          levelNumber: 3,
          estimatedMinutes: 8,
          detailedExplanation: [
            'C++ instantiates templates at compile time for each concrete type T with zero virtual dispatch cost.',
            'Lambda expressions capture outer variables by reference [&] or by value [=] and inline directly into std::sort.'
          ],
          keyTakeaways: ['Strict weak ordering requires comp(a, a) == false', 'Templates compile in headers'],
          realWorldUse: 'High-frequency trading engines, custom STL containers, and competitive sorting.',
          languageLabel: 'C++',
          runnerKind: 'simulated',
          code: `#include <iostream>
#include <vector>
#include <algorithm>
int main() {
  std::vector<int> v = {3, 1, 4};
  std::sort(v.begin(), v.end(), [](int a, int b) { return a > b; });
  std::cout << v[0] << " " << v[2] << "\\n";
}`,
          expectedOutput: `4 1`,
          assessments: makeMcqs('cpp-tpl', [
            {
              q: 'When are C++ function templates compiled into concrete machine code?',
              opts: ['At compile time per instantiated type', 'At runtime via reflection', 'In the JVM JIT', 'Only during linking'],
              ans: 0,
              exp: 'Zero-overhead monomorphization emits specialized assembly per type.'
            },
            {
              q: 'In a C++ lambda [x, &y](int a){...}, how are x and y captured?',
              opts: ['x by value (copied), y by reference', 'Both by reference', 'Both by value', 'y is read-only global'],
              ans: 0,
              exp: 'Prefix & captures by reference; bare name captures by copy.'
            },
            {
              q: 'What bug happens if your std::sort comparator uses <= instead of < for equal keys?',
              opts: ['Violates strict weak ordering and triggers undefined behavior / crashes', 'Sorts faster', 'Automatically deduplicates', 'Makes sort stable'],
              ans: 0,
              exp: 'Strict weak ordering mandates comp(x, x) === false.'
            }
          ])
        },
        {
          id: 'cpp-unordered-map',
          stepNumber: 5,
          title: 'std::map vs std::unordered_map & Iterators',
          chapterTitle: 'Associative Containers',
          subtopics: ['Red-Black Tree vs Hash Table', 'O(log n) vs O(1) average', 'const auto& loop'],
          shortSummary: 'Choose ordered balanced trees or O(1) hash tables and avoid accidental copy overhead.',
          difficulty: 'Intermediate',
          levelNumber: 3,
          estimatedMinutes: 8,
          detailedExplanation: [
            'std::map maintains sorted keys via a balanced Red-Black Tree in O(log n).',
            'std::unordered_map uses hash buckets for O(1) average lookup; iterate using const auto& [k, v] to avoid copying entries.'
          ],
          keyTakeaways: ['m[key] default-inserts missing keys! Use m.find(key) / m.count(key) to check safely', 'Loop with const auto&'],
          realWorldUse: 'Frequency counting, memoization tables, and graph adjacency maps.',
          languageLabel: 'C++',
          runnerKind: 'simulated',
          code: `#include <iostream>
#include <unordered_map>
int main() {
  std::unordered_map<std::string, int> freq{{"cpp", 2}, {"stl", 1}};
  if (auto it = freq.find("cpp"); it != freq.end()) {
    std::cout << it->second << "\\n";
  }
}`,
          expectedOutput: `2`,
          assessments: makeMcqs('cpp-map', [
            {
              q: 'What side effect occurs when reading if (myMap[key] > 0) for a missing key in C++?',
              opts: ['myMap silently inserts (key, 0)', 'Throws out_of_range', 'Returns nullptr', 'Compile error'],
              ans: 0,
              exp: 'operator[] inserts default-constructed value if absent; use .find() or .contains() (C++20) for read-only checks.'
            },
            {
              q: 'Which container guarantees keys remain sorted ascending during iteration?',
              opts: ['std::map', 'std::unordered_map', 'std::unordered_set', 'std::vector'],
              ans: 0,
              exp: 'std::map uses a self-balancing Red-Black Tree.'
            },
            {
              q: 'Why write for (const auto& entry : vec) instead of for (auto entry : vec)?',
              opts: ['Prevents deep copying every element on each iteration', 'Allows mutating elements', 'Enables concurrency', 'Sorts elements'],
              ans: 0,
              exp: 'Reference avoids allocating/copying heavy strings or nested vectors.'
            }
          ])
        },
        {
          id: 'cpp-fastio-modern',
          stepNumber: 6,
          title: 'Competitive C++ Fast I/O, std::move & Exceptions',
          chapterTitle: 'Modern Performance',
          subtopics: ['ios::sync_with_stdio(false)', '\\n vs endl', 'std::move', 'RAII'],
          shortSummary: 'Eliminate I/O bottlenecks in competitive contests and understand C++ move semantics.',
          difficulty: 'Advanced',
          levelNumber: 4,
          estimatedMinutes: 8,
          detailedExplanation: [
            'std::endl flushes output buffers on every print; printing "\\n" is orders of magnitude faster under heavy output.',
            'std::move casts an lvalue to an rvalue reference, allowing containers to transfer heap buffers instead of deep copying.'
          ],
          keyTakeaways: ['Never use endl inside tight loops', 'RAII releases mutexes/files automatically in destructors'],
          realWorldUse: 'ICPC/Codeforces submissions, latency-critical parsers, and resource-safe C++ libraries.',
          languageLabel: 'C++',
          runnerKind: 'simulated',
          code: `#include <iostream>
#include <string>
#include <utility>
int main() {
  std::ios::sync_with_stdio(false);
  std::string a = "CodePulse";
  std::string b = std::move(a);
  std::cout << b << "\\n";
}`,
          expectedOutput: `CodePulse`,
          assessments: makeMcqs('cpp-mod', [
            {
              q: 'Why does std::endl slow down C++ competitive programming solutions dramatically?',
              opts: ['It flushes the output stream buffer on every single line', 'It allocates heap memory', 'It disables compiler -O2', 'It synchronizes CPU threads'],
              ans: 0,
              exp: 'Prefer "\\n" and flush only once at program exit or interactive prompts.'
            },
            {
              q: 'What does std::move(x) itself perform at runtime?',
              opts: ['Just a compile-time cast to rvalue reference; actual transfer happens in move constructor/assignment', 'Copies x twice', 'Deletes x immediately', 'Frees stack frame'],
              ans: 0,
              exp: 'std::move enables move overloads; it does not emit move instructions by itself.'
            },
            {
              q: 'What does RAII (Resource Acquisition Is Initialization) tie resource cleanup to?',
              opts: ['Object destructor lifetime upon leaving scope', 'Manual free() calls', 'Garbage collector cycles', 'try/finally blocks'],
              ans: 0,
              exp: 'Deterministic stack destructors prevent leaks even when exceptions unwind.'
            }
          ])
        }
      ]
    }
  ]
};

export const EXTRA_PROJECTS_BY_LANG: Record<string, ProjectItem[]> = {
  javascript: [
    {
      id: 'js-proj-rate-limiter',
      title: 'Sliding-Window API Rate Limiter',
      difficulty: 'Intermediate',
      overview: 'Build a reusable JS closures rate-limiter utility that allows up to N requests per T milliseconds.',
      objectives: ['Use Closures + Map timestamps', 'Prune expired timestamps accurately'],
      requiredConcepts: ['Closures', 'Map', 'Array Filtering'],
      steps: ['Store timestamp queue per client key', 'Drop timestamps older than windowMs', 'Allow iff queue.length < limit'],
      sourceCode: `function createLimiter(limit, windowMs) {
  const hits = new Map();
  return (client, now) => {
    const q = (hits.get(client) || []).filter((t) => now - t < windowMs);
    if (q.length >= limit) { hits.set(client, q); return false; }
    q.push(now); hits.set(client, q); return true;
  };
}
const allow = createLimiter(2, 1000);
console.log(allow('u1', 100), allow('u1', 500), allow('u1', 700), allow('u1', 1200));`,
      expectedResult: 'true true false true',
      explanation: 'At t=700 both 100 and 500 are within 1000ms so the 3rd request blocks; at t=1200, t=100 has expired.',
      extensions: ['Support per-route quotas', 'Return retryAfterMs header'],
      languageLabel: 'JavaScript'
    }
  ]
};

// Backfill exercises/MCQs for existing topics inside Python/Java/JS/C++ where missing
export const LANG_EXISTING_ENRICHMENTS: Record<string, LessonEnrichment> = {
  'py-hello': {
    exercises: [
      {
        id: 'ex-py-hello-fmt',
        difficulty: 'Beginner',
        title: 'User Profile f-String',
        question: 'Format name="Maya" and streak=7 into "Maya: 7d".',
        requirements: ['Use Python f-string formatting'],
        inputFormat: 'name="Maya", streak=7',
        outputFormat: 'Maya: 7d',
        starterCode: `name = "Maya"\nstreak = 7\nprint("")`,
        testCases: [{ input: '', expectedOutput: 'Maya: 7d' }],
        hint: 'print(f"{name}: {streak}d")',
        solutionCode: `name = "Maya"\nstreak = 7\nprint(f"{name}: {streak}d")`,
        solutionExplanation: 'f-strings evaluate embedded expressions cleanly at runtime.'
      }
    ]
  },
  'py-collections-comp': {
    exercises: [
      {
        id: 'ex-py-squares-even',
        difficulty: 'Intermediate',
        title: 'Even Squares Comprehension',
        question: 'Create a list of squares for even numbers in [1,2,3,4,5,6] using list comprehension.',
        requirements: ['Use [x*x for x in nums if ...]'],
        inputFormat: 'nums = [1, 2, 3, 4, 5, 6]',
        outputFormat: '[4, 16, 36]',
        starterCode: `nums = [1, 2, 3, 4, 5, 6]\nres = []\nprint(res)`,
        testCases: [{ input: '', expectedOutput: '[4, 16, 36]' }],
        hint: 'res = [x * x for x in nums if x % 2 == 0]',
        solutionCode: `nums = [1, 2, 3, 4, 5, 6]\nres = [x * x for x in nums if x % 2 == 0]\nprint(res)`,
        solutionExplanation: 'Combines filtering and mapping in one readable expression.'
      }
    ]
  },
  'py-decorators-async': {
    exercises: [
      {
        id: 'ex-py-gen-fib',
        difficulty: 'Intermediate',
        title: 'Lazy Fibonacci Generator',
        question: 'Write a generator fib_gen(limit) yielding the first 5 Fibonacci numbers starting from 0.',
        requirements: ['Use yield instead of building an entire list'],
        inputFormat: 'limit = 5',
        outputFormat: '0 1 1 2 3',
        starterCode: `def fib_gen(limit):\n    a, b = 0, 1\n    # yield limit values\n\nprint(*fib_gen(5))`,
        testCases: [{ input: '', expectedOutput: '0 1 1 2 3' }],
        hint: 'yield a then a, b = b, a + b inside for _ in range(limit):',
        solutionCode: `def fib_gen(limit):\n    a, b = 0, 1\n    for _ in range(limit):\n        yield a\n        a, b = b, a + b\n\nprint(*fib_gen(5))`,
        solutionExplanation: 'Generators maintain local frame state across yields in O(1) memory.'
      }
    ]
  },
  'java-hello': {
    exercises: [
      {
        id: 'ex-java-hello-out',
        difficulty: 'Beginner',
        title: 'Main Method Formatting',
        question: 'Print "Java Ready" from main(String[] args).',
        requirements: ['Valid public static void main signature'],
        inputFormat: '(none)',
        outputFormat: 'Java Ready',
        starterCode: `public class Main {\n  public static void main(String[] args) {\n    // print Java Ready\n  }\n}`,
        testCases: [{ input: '', expectedOutput: 'Java Ready' }],
        hint: 'System.out.println("Java Ready");',
        solutionCode: `public class Main {\n  public static void main(String[] args) {\n    System.out.println("Java Ready");\n  }\n}`,
        solutionExplanation: 'The JVM looks for public static void main(String[] args) as program entry.'
      }
    ]
  },
  'java-hashmap': {
    exercises: [
      {
        id: 'ex-java-freq-map',
        difficulty: 'Intermediate',
        title: 'Word Counter with getOrDefault',
        question: 'Increment frequency of key "code" inside HashMap<String, Integer>.',
        requirements: ['Avoid NullPointerException with getOrDefault'],
        inputFormat: 'key = "code"',
        outputFormat: '1',
        starterCode: `import java.util.*;\nHashMap<String, Integer> freq = new HashMap<>();\n// increment "code"\nSystem.out.println(freq.get("code"));`,
        testCases: [{ input: '', expectedOutput: '1' }],
        hint: 'freq.put("code", freq.getOrDefault("code", 0) + 1);',
        solutionCode: `import java.util.*;\nHashMap<String, Integer> freq = new HashMap<>();\nfreq.put("code", freq.getOrDefault("code", 0) + 1);\nSystem.out.println(freq.get("code"));`,
        solutionExplanation: 'getOrDefault eliminates null unboxing NPE on missing keys.'
      }
    ]
  },
  'java-streams-records': {
    exercises: [
      {
        id: 'ex-java-stream-filter',
        difficulty: 'Intermediate',
        title: 'Stream Sum Pipeline',
        question: 'Use Java Streams to sum numbers > 10 in List.of(5, 12, 8, 20).',
        requirements: ['Use .stream().filter(...).mapToInt(...).sum()'],
        inputFormat: '[5, 12, 8, 20]',
        outputFormat: '32',
        starterCode: `import java.util.*;\nint sum = List.of(5, 12, 8, 20).stream()\n  // filter and sum\nSystem.out.println(sum);`,
        testCases: [{ input: '', expectedOutput: '32' }],
        hint: '.filter(x -> x > 10).mapToInt(Integer::intValue).sum()',
        solutionCode: `import java.util.*;\nint sum = List.of(5, 12, 8, 20).stream().filter(x -> x > 10).mapToInt(Integer::intValue).sum();\nSystem.out.println(sum);`,
        solutionExplanation: 'mapToInt avoids boxing overhead before summing primitives.'
      }
    ]
  },
  'js-hello': {
    exercises: [
      {
        id: 'ex-js-greeting',
        difficulty: 'Beginner',
        title: 'Template Literal Greeting',
        question: 'Read a name from stdin and print "Hello, <name>!".',
        requirements: ['Use const and template literals'],
        inputFormat: 'World',
        outputFormat: 'Hello, World!',
        starterCode: `const name = stdin.trim();\n// Print greeting`,
        testCases: [
          { input: 'World', expectedOutput: 'Hello, World!' },
          { input: 'CodePulse', expectedOutput: 'Hello, CodePulse!' },
          { input: 'JS', expectedOutput: 'Hello, JS!' }
        ],
        hint: 'console.log(`Hello, ${name}!`);',
        solutionCode: `const name = stdin.trim();\nconsole.log(\`Hello, \${name}!\`);`,
        solutionExplanation: 'Template literals interpolate ${expression} cleanly.'
      }
    ]
  },
  'js-functions': {
    exercises: [
      {
        id: 'ex-js-closure-counter',
        difficulty: 'Intermediate',
        title: 'Closure Step Counter',
        question: 'Read step integer from stdin. Build a makeCounter(step) closure, call it 3 times, print comma-separated outputs.',
        requirements: ['Capture private count in lexical closure'],
        inputFormat: '5',
        outputFormat: '5,10,15',
        starterCode: `const step = Number(stdin.trim());
function makeCounter(s) {
  let count = 0;
  return () => { count += s; return count; };
}
const next = makeCounter(step);
// Call next() 3 times and join with commas`,
        testCases: [
          { input: '5', expectedOutput: '5,10,15' },
          { input: '2', expectedOutput: '2,4,6' },
          { input: '10', expectedOutput: '10,20,30' }
        ],
        hint: 'console.log([next(), next(), next()].join(","));',
        solutionCode: `const step = Number(stdin.trim());
function makeCounter(s) {
  let count = 0;
  return () => { count += s; return count; };
}
const next = makeCounter(step);
console.log([next(), next(), next()].join(','));`,
        solutionExplanation: 'Inner arrow retains access to count even after makeCounter finishes.'
      }
    ]
  },
  'js-event-loop-async': {
    exercises: [
      {
        id: 'ex-js-promise-chain',
        difficulty: 'Intermediate',
        title: 'Async Microtask Ordering',
        question: 'Simulate synchronous + microtask order on input N and print "sync:<N>,micro:<N*2>".',
        requirements: ['Understand sync runs before queued Promise callbacks'],
        inputFormat: '7',
        outputFormat: 'sync:7,micro:14',
        starterCode: `const n = Number(stdin.trim());\nconst syncVal = n;\nconst microVal = n * 2;\nconsole.log(\`sync:\${syncVal},micro:\${microVal}\`);`,
        testCases: [
          { input: '7', expectedOutput: 'sync:7,micro:14' },
          { input: '3', expectedOutput: 'sync:3,micro:6' },
          { input: '0', expectedOutput: 'sync:0,micro:0' }
        ],
        hint: 'Multiply n by 2 for the micro value.',
        solutionCode: `const n = Number(stdin.trim());\nconst syncVal = n;\nconst microVal = n * 2;\nconsole.log(\`sync:\${syncVal},micro:\${microVal}\`);`,
        solutionExplanation: 'Microtasks flush immediately after the current synchronous call stack empties.'
      }
    ]
  },
  'cpp-hello': {
    exercises: [
      {
        id: 'ex-cpp-swap-ref',
        difficulty: 'Beginner',
        title: 'Swap by Reference',
        question: 'Implement void swapRef(int& a, int& b) to swap two ints without pointers.',
        requirements: ['Pass parameters by lvalue reference &'],
        inputFormat: 'a = 3, b = 9',
        outputFormat: '9 3',
        starterCode: `#include <iostream>\nvoid swapRef(int& a, int& b) {\n  // swap a and b\n}\nint main() { int a = 3, b = 9; swapRef(a, b); std::cout << a << " " << b; }`,
        testCases: [{ input: '', expectedOutput: '9 3' }],
        hint: 'int tmp = a; a = b; b = tmp;',
        solutionCode: `#include <iostream>\nvoid swapRef(int& a, int& b) { int tmp = a; a = b; b = tmp; }\nint main() { int a = 3, b = 9; swapRef(a, b); std::cout << a << " " << b; }`,
        solutionExplanation: 'References bind directly to caller variables with clean syntax.'
      }
    ]
  },
  'cpp-vector-sort': {
    exercises: [
      {
        id: 'ex-cpp-vec-sort',
        difficulty: 'Intermediate',
        title: 'Sort Vector Ascending',
        question: 'Sort std::vector<int>{7, 2, 5} using std::sort and iterators.',
        requirements: ['Include <algorithm> and pass v.begin(), v.end()'],
        inputFormat: '{7, 2, 5}',
        outputFormat: '2 5 7',
        starterCode: `#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() {\n  std::vector<int> v{7, 2, 5};\n  // sort ascending\n  std::cout << v[0] << " " << v[1] << " " << v[2];\n}`,
        testCases: [{ input: '', expectedOutput: '2 5 7' }],
        hint: 'std::sort(v.begin(), v.end());',
        solutionCode: `#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() {\n  std::vector<int> v{7, 2, 5};\n  std::sort(v.begin(), v.end());\n  std::cout << v[0] << " " << v[1] << " " << v[2];\n}`,
        solutionExplanation: 'std::sort runs Introsort in O(n log n) worst-case time.'
      }
    ]
  },
  'cpp-smart-ptr': {
    exercises: [
      {
        id: 'ex-cpp-unique-ptr',
        difficulty: 'Intermediate',
        title: 'Safe Allocation with make_unique',
        question: 'Allocate an int with std::make_unique<int>(42) and print its dereferenced value.',
        requirements: ['Avoid raw new / delete'],
        inputFormat: '42',
        outputFormat: '42',
        starterCode: `#include <iostream>\n#include <memory>\nint main() {\n  auto ptr = std::make_unique<int>(42);\n  // print dereferenced value\n}`,
        testCases: [{ input: '', expectedOutput: '42' }],
        hint: 'std::cout << *ptr;',
        solutionCode: `#include <iostream>\n#include <memory>\nint main() {\n  auto ptr = std::make_unique<int>(42);\n  std::cout << *ptr;\n}`,
        solutionExplanation: 'unique_ptr automatically frees the heap integer on scope exit.'
      }
    ]
  }
};
