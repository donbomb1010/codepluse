import type { Track } from '../../types/curriculum';

export const javaAndPythonTracks: Track[] = [
  {
    id: 'java',
    name: 'Java',
    shortName: 'Java',
    courseTitle: 'Complete Java Enterprise & JVM Engineering',
    tagline: 'From JVM/JDK architecture and OOP to Generics, Collections, Multithreading, Lambdas, Streams, and Records.',
    category: 'popular',
    badge: 'Comprehensive Track',
    description:
      'Master Java from JDK/JRE/JVM architecture and main() through Strings/StringBuilder, OOP interfaces & polymorphism, exceptions, Collections & Generics, multithreading/synchronization, Streams API, and modern Java records.',
    highlights: ['JVM & OOP Architecture', 'Collections & Streams', 'Concurrency & Records'],
    modules: [
      {
        id: 'java-m1-core',
        title: 'Module 1: JVM Architecture, Types, Strings & OOP',
        description: 'JDK/JRE/JVM, primitives, StringBuilder, classes, inheritance, and interfaces.',
        lessons: [
          {
            id: 'java-hello',
            stepNumber: 1,
            title: 'JVM Architecture, JDK/JRE & Hello World',
            chapterTitle: 'Chapter 1: Java Platform & Syntax',
            subtopics: ['JDK vs JRE vs JVM', 'Bytecode compilation', 'public static void main', 'Primitives & String'],
            shortSummary: 'Understand how javac compiles .java into platform-independent bytecode executed by the JVM.',
            difficulty: 'Beginner',
            estimatedMinutes: 5,
            published: true,
            detailedExplanation: [
              'Java compiles human-readable .java source files into .class bytecode using javac. The JVM (Java Virtual Machine) executes that bytecode via JIT (Just-In-Time) compilation on any OS.',
              'JDK includes developer tools (javac, javadoc, debugger) + JRE; JRE provides the JVM + core standard libraries.'
            ],
            keyTakeaways: [
              'Write Once, Run Anywhere relies on standardized .class bytecode.',
              'Public class name must match the .java filename.',
              'Strings are immutable objects in Java.'
            ],
            realWorldUse: 'Spring Boot microservices, Android internals, Kafka/Hadoop distributed systems.',
            languageLabel: 'Java',
            runnerKind: 'simulated',
            code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Hello, World!");
  }
}`,
            expectedOutput: `Hello, World!`,
            assessments: {
              mcqs: [
                {
                  id: 'java-jvm-mcq-1',
                  question: 'Which tool compiles .java source code into .class bytecode?',
                  options: ['java', 'javac', 'javadoc', 'jar'],
                  correctIndex: 1,
                  explanation: 'javac is the Java compiler; java launches the JVM to execute bytecode.'
                },
                {
                  id: 'java-jvm-mcq-2',
                  question: 'Why is main() declared static in Java?',
                  options: ['To make it private', 'So the JVM can invoke it without instantiating the class', 'To prevent inheritance', 'For garbage collection'],
                  correctIndex: 1,
                  explanation: 'The JVM invokes ClassName.main(args) before any objects of that class exist.'
                },
                {
                  id: 'java-jvm-mcq-3',
                  question: 'Which component executes .class bytecode and runs JIT optimization?',
                  options: ['JDK', 'JVM', 'Maven', 'JDBC'],
                  correctIndex: 1,
                  explanation: 'The JVM loads, verifies, and executes bytecode with Just-In-Time native compilation.'
                },
                {
                  id: 'java-jvm-mcq-4',
                  question: 'Why use StringBuilder instead of + string concatenation inside large loops?',
                  options: ['Strings are mutable', 'String + creates a new object each iteration', 'StringBuilder skips UTF-16', 'Compile error otherwise'],
                  correctIndex: 1,
                  explanation: 'Since String is immutable, concatenating in a loop allocates O(n²) temporary strings; StringBuilder appends in O(n).'
                },
                {
                  id: 'java-jvm-mcq-5',
                  question: 'How should two Java String contents be compared for equality?',
                  options: ['==', '.equals()', '!=', 'compare()'],
                  correctIndex: 1,
                  explanation: '== compares object references, whereas .equals() compares character contents.'
                }
              ],
              outputPredictions: [
                {
                  id: 'java-jvm-op-1',
                  code: `String s = "Java"; s.concat(" 21"); System.out.println(s);`,
                  expectedOutput: 'Java',
                  explanation: 'Strings are immutable; s.concat returns a new String that was not reassigned.'
                },
                {
                  id: 'java-jvm-op-2',
                  code: `System.out.println(10 + 20 + "Java");`,
                  expectedOutput: '30Java',
                  explanation: 'Left-to-right evaluation adds 10 + 20 = 30 before string concatenation.'
                },
                {
                  id: 'java-jvm-op-3',
                  code: `System.out.println("Java" + 10 + 20);`,
                  expectedOutput: 'Java1020',
                  explanation: 'Once a String appears on the left, subsequent + operators perform string concatenation.'
                }
              ],
              findErrors: [
                {
                  id: 'java-jvm-err-1',
                  buggyCode: `String a = new String("ok");\nif (a == "ok") System.out.println("Match");`,
                  errorDescription: 'Using == compares memory references instead of string contents.',
                  fixedCode: `if ("ok".equals(a)) System.out.println("Match");`
                },
                {
                  id: 'java-jvm-err-2',
                  buggyCode: `public class Main {\n  public void main(String[] args) {}\n}`,
                  errorDescription: 'Missing static modifier on main method.',
                  fixedCode: `public class Main {\n  public static void main(String[] args) {}\n}`
                }
              ],
              shortAnswers: [
                {
                  question: 'Distinguish JDK, JRE, and JVM.',
                  sampleAnswer: 'JVM executes bytecode; JRE = JVM + runtime class libraries; JDK = JRE + compiler (javac) and developer tools.'
                }
              ],
              interviewQuestions: [
                {
                  question: 'Explain the Java String Pool.',
                  answer: 'The String Pool is a special heap area storing unique string literals so identical literals share the same reference, saving memory.'
                }
              ]
            }
          },
          {
            id: 'java-hashmap',
            stepNumber: 2,
            title: 'Collections Framework, Generics & Exception Handling',
            chapterTitle: 'Chapter 2: Generics, Collections & Exceptions',
            subtopics: ['List, Set, Map interfaces', 'Generics <T>', 'Checked vs Unchecked exceptions', 'try-with-resources'],
            shortSummary: 'Store typed objects in ArrayList/HashMap and handle checked/unchecked exceptions safely.',
            difficulty: 'Intermediate',
            estimatedMinutes: 7,
            published: true,
            detailedExplanation: [
              'The Collections Framework defines clean interfaces (List, Set, Map) backed by optimized implementations (ArrayList, HashSet, HashMap, TreeMap).',
              'Generics (<K, V>) provide compile-time type safety without runtime casting.'
            ],
            keyTakeaways: [
              'Checked exceptions (IOException) must be caught or declared; RuntimeExceptions are unchecked.',
              'try-with-resources automatically closes AutoCloseable streams/connections.'
            ],
            realWorldUse: 'Spring Boot repositories, in-memory caches, JDBC resource management.',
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
            expectedOutput: `{db=1, api=2}`,
            assessments: {
              mcqs: [
                {
                  id: 'java-col-mcq-1',
                  question: 'Which Map implementation preserves insertion order?',
                  options: ['HashMap', 'TreeMap', 'LinkedHashMap', 'ConcurrentHashMap'],
                  correctIndex: 2,
                  explanation: 'LinkedHashMap maintains a doubly linked list across entries to preserve insertion order.'
                },
                {
                  id: 'java-col-mcq-2',
                  question: 'Which exception category MUST be handled or declared in throws?',
                  options: ['RuntimeException', 'Checked Exception (e.g. IOException)', 'Error', 'NullPointerException'],
                  correctIndex: 1,
                  explanation: 'Checked exceptions are verified by javac at compile time.'
                },
                {
                  id: 'java-col-mcq-3',
                  question: 'What happens to generic type parameters like List<String> at runtime in Java?',
                  options: ['Kept as separate classes', 'Type erasure replaces T with Object/bound', 'Compiled to C++ templates', 'Stored in XML'],
                  correctIndex: 1,
                  explanation: 'Java uses type erasure for backward compatibility with pre-Java 5 bytecode.'
                },
                {
                  id: 'java-col-mcq-4',
                  question: 'If two Java objects are equal via .equals(), what MUST be true about their .hashCode()?',
                  options: ['Different hashCodes', 'Identical hashCode values', 'Null hashCode', 'Zero'],
                  correctIndex: 1,
                  explanation: 'Equal objects must return equal hashCodes so HashMap/HashSet locate them in the same bucket.'
                },
                {
                  id: 'java-col-mcq-5',
                  question: 'What interface must a resource implement to work in try (Resource r = ...) {}?',
                  options: ['Serializable', 'AutoCloseable', 'Comparable', 'Runnable'],
                  correctIndex: 1,
                  explanation: 'try-with-resources invokes close() automatically on AutoCloseable objects.'
                }
              ],
              outputPredictions: [
                {
                  id: 'java-col-op-1',
                  code: `List<Integer> list = List.of(1, 2, 3);\nSystem.out.println(list.size());`,
                  expectedOutput: '3',
                  explanation: 'List.of creates an unmodifiable list of 3 integers.'
                },
                {
                  id: 'java-col-op-2',
                  code: `Set<String> s = new HashSet<>(List.of("a", "b", "a"));\nSystem.out.println(s.size());`,
                  expectedOutput: '2',
                  explanation: 'HashSet stores unique elements only.'
                },
                {
                  id: 'java-col-op-3',
                  code: `Map<String, Integer> m = new HashMap<>();\nSystem.out.println(m.getOrDefault("x", 99));`,
                  expectedOutput: '99',
                  explanation: 'getOrDefault returns 99 when key "x" is absent.'
                }
              ],
              findErrors: [
                {
                  id: 'java-col-err-1',
                  buggyCode: `List<int> nums = new ArrayList<>();`,
                  errorDescription: 'Java generics require reference types (Integer), not primitives (int).',
                  fixedCode: `List<Integer> nums = new ArrayList<>();`
                },
                {
                  id: 'java-col-err-2',
                  buggyCode: `List<String> fixed = List.of("a", "b");\nfixed.add("c");`,
                  errorDescription: 'List.of returns an immutable list; .add() throws UnsupportedOperationException.',
                  fixedCode: `List<String> mutable = new ArrayList<>(List.of("a", "b"));\nmutable.add("c");`
                }
              ],
              shortAnswers: [
                {
                  question: 'Contrast ArrayList and LinkedList in Java.',
                  sampleAnswer: 'ArrayList uses a dynamic array with O(1) random access and better cache locality; LinkedList uses doubly-linked nodes with higher memory overhead per element.'
                }
              ],
              interviewQuestions: [
                {
                  question: 'How does HashMap handle hash collisions in Java 8+?',
                  answer: 'Buckets start as linked lists and automatically convert to balanced Red-Black Trees when a bucket exceeds 8 nodes (TREEIFY_THRESHOLD), improving worst-case lookup from O(n) to O(log n).'
                }
              ]
            }
          },
          {
            id: 'java-streams-records',
            stepNumber: 3,
            title: 'Lambdas, Streams API, Multithreading & Records',
            chapterTitle: 'Chapter 3: Functional Java & Concurrency',
            subtopics: ['Lambda expressions', 'Streams filter/map/collect', 'ExecutorService & synchronized', 'Java Records'],
            shortSummary: 'Combine immutable Java records, declarative Streams pipelines, and safe concurrency.',
            difficulty: 'Advanced',
            estimatedMinutes: 7,
            published: true,
            detailedExplanation: [
              'Java 8+ lambdas implement single-method @FunctionalInterface types concisely, powering declarative Stream pipelines.',
              'Java 17+ records eliminate boilerplate on immutable DTOs, while synchronized / ExecutorService coordinate concurrent threads safely.'
            ],
            keyTakeaways: [
              'Streams are lazy: intermediate ops (filter, map) run only when a terminal op (collect, sum) executes.',
              'Records generate constructor, getters, equals, hashCode, and toString automatically.'
            ],
            realWorldUse: 'Enterprise REST microservices, Kafka stream processors, JUnit tests.',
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
            expectedOutput: `Big total: 120`,
            assessments: {
              mcqs: [
                {
                  id: 'java-str-mcq-1',
                  question: 'Which Stream operation is a terminal operation that triggers execution?',
                  options: ['.filter()', '.map()', '.collect()', '.sorted()'],
                  correctIndex: 2,
                  explanation: 'Intermediate operations are lazy; terminal operations like collect(), sum(), or forEach() execute the pipeline.'
                },
                {
                  id: 'java-str-mcq-2',
                  question: 'What is true about a Java record?',
                  options: ['Its fields are mutable', 'It is implicitly final and shallowly immutable', 'It extends Thread', 'Cannot have methods'],
                  correctIndex: 1,
                  explanation: 'Records are final immutable data carriers with generated canonical constructors and accessors.'
                },
                {
                  id: 'java-str-mcq-3',
                  question: 'Which annotation marks an interface with exactly one abstract method for lambdas?',
                  options: ['@Override', '@FunctionalInterface', '@Deprecated', '@Singleton'],
                  correctIndex: 1,
                  explanation: '@FunctionalInterface instructs javac to enforce a single abstract method.'
                },
                {
                  id: 'java-str-mcq-4',
                  question: 'How do you prevent race conditions on shared mutable counters across threads?',
                  options: ['Use float', 'Use synchronized or AtomicInteger', 'Call System.gc()', 'Make class public'],
                  correctIndex: 1,
                  explanation: 'synchronized locks monitor access; AtomicInteger uses lock-free CAS hardware instructions.'
                },
                {
                  id: 'java-str-mcq-5',
                  question: 'What does Optional<T> represent in modern Java?',
                  options: ['An asynchronous future', 'A container that may or may not hold a non-null value', 'A thread pool', 'A SQL driver'],
                  correctIndex: 1,
                  explanation: 'Optional encourages explicit handling of absent return values instead of returning null.'
                }
              ],
              outputPredictions: [
                {
                  id: 'java-str-op-1',
                  code: `long c = List.of(1, 2, 3, 4).stream().filter(n -> n % 2 == 0).count();\nSystem.out.println(c);`,
                  expectedOutput: '2',
                  explanation: '2 and 4 match the even filter, giving count 2.'
                },
                {
                  id: 'java-str-op-2',
                  code: `record Pt(int x, int y) {}\nSystem.out.println(new Pt(3, 4).x());`,
                  expectedOutput: '3',
                  explanation: 'Record accessors use the field name directly without "get" prefix.'
                },
                {
                  id: 'java-str-op-3',
                  code: `Optional<String> o = Optional.empty();\nSystem.out.println(o.orElse("default"));`,
                  expectedOutput: 'default',
                  explanation: 'orElse returns the fallback value when Optional is empty.'
                }
              ],
              findErrors: [
                {
                  id: 'java-str-err-1',
                  buggyCode: `Stream<Integer> s = List.of(1, 2).stream();\ns.count();\ns.forEach(System.out::println);`,
                  errorDescription: 'A Java Stream can only be consumed once; reusing it throws IllegalStateException.',
                  fixedCode: `List<Integer> nums = List.of(1, 2);\nnums.forEach(System.out::println);`
                },
                {
                  id: 'java-str-err-2',
                  buggyCode: `Thread t = new Thread(() -> System.out.println("Hi"));\nt.run();`,
                  errorDescription: 'Calling t.run() executes synchronously on the current thread instead of spawning a new OS thread.',
                  fixedCode: `t.start();`
                }
              ],
              shortAnswers: [
                {
                  question: 'Difference between Runnable and Callable<V> in Java concurrency?',
                  sampleAnswer: 'Runnable.run() returns void and cannot throw checked exceptions; Callable<V>.call() returns a value V via Future<V> and can throw checked exceptions.'
                }
              ],
              interviewQuestions: [
                {
                  question: 'What are Virtual Threads introduced in Java 21 (Project Loom)?',
                  answer: 'Lightweight JVM-managed threads that multiplex millions of blocking I/O tasks onto a small pool of OS carrier threads without callback complexity.'
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'python',
    name: 'Python',
    shortName: 'Python',
    courseTitle: 'Complete Python Engineering & Automation Track',
    tagline: 'From Hello World and comprehensions to decorators, generators, regex, JSON APIs, SQLite, and asyncio.',
    category: 'popular',
    badge: 'Comprehensive Track',
    description:
      'Master Python from variables, strings, lists/tuples/sets/dicts, functions/lambdas/recursion, comprehensions, modules, files, exceptions, OOP dataclasses, decorators, generators, regex, virtualenvs, APIs, testing, and asyncio.',
    highlights: ['Core to Asyncio', 'Decorators & Generators', 'APIs, Data & Testing'],
    modules: [
      {
        id: 'py-m1',
        title: 'Module 1: Python Syntax, Collections & Functions',
        description: 'Output, f-strings, control flow, comprehensions, dictionaries, and typed functions.',
        lessons: [
          {
            id: 'py-hello',
            stepNumber: 1,
            title: 'Hello World, Variables & f-Strings',
            chapterTitle: 'Chapter 1: Python Basics',
            subtopics: ['print()', 'Dynamic typing', 'f-strings', 'PEP 8 naming'],
            shortSummary: 'Write your first Python program and interpolate variables cleanly with f-strings.',
            difficulty: 'Beginner',
            estimatedMinutes: 4,
            published: true,
            detailedExplanation: [
              'Python executes top-to-bottom with dynamic typing and clean PEP 8 snake_case naming.',
              'Formatted string literals (f"...") evaluate expressions directly inside curly braces.'
            ],
            keyTakeaways: [
              'Indentation defines code blocks; no curly braces or semicolons.',
              'type(x) inspects the runtime class of any value.'
            ],
            realWorldUse: 'CLI scripts, FastAPI backends, AI/ML notebooks, automation.',
            languageLabel: 'Python',
            runnerKind: 'simulated',
            code: `service = "auth-api"
port = 8080
print(f"{service} listening on :{port}")`,
            expectedOutput: `auth-api listening on :8080`,
            assessments: {
              mcqs: [
                {
                  id: 'py-base-mcq-1',
                  question: 'How does Python delimit blocks inside if statements and loops?',
                  options: ['Curly braces {}', 'Indentation (4 spaces)', 'begin / end', 'Semicolons'],
                  correctIndex: 1,
                  explanation: 'Python enforces consistent whitespace indentation to define block scope.'
                },
                {
                  id: 'py-base-mcq-2',
                  question: 'What is the result of 7 // 2 in Python 3?',
                  options: ['3.5', '3', '4', 'Error'],
                  correctIndex: 1,
                  explanation: '// performs floor integer division; / performs true float division (3.5).'
                },
                {
                  id: 'py-base-mcq-3',
                  question: 'Which string syntax evaluates expressions inside {}?',
                  options: ['r"..."', 'b"..."', 'f"..."', 'u"..."'],
                  correctIndex: 2,
                  explanation: 'f-strings (formatted string literals) evaluate inline Python expressions.'
                },
                {
                  id: 'py-base-mcq-4',
                  question: 'Which naming style does PEP 8 recommend for Python variables and functions?',
                  options: ['camelCase', 'PascalCase', 'snake_case', 'kebab-case'],
                  correctIndex: 2,
                  explanation: 'PEP 8 recommends snake_case for functions/variables and PascalCase for classes.'
                },
                {
                  id: 'py-base-mcq-5',
                  question: 'Which function returns the number of items in a list or string?',
                  options: ['size()', 'length()', 'len()', 'count()'],
                  correctIndex: 2,
                  explanation: 'len(obj) returns the length of built-in sequences and collections.'
                }
              ],
              outputPredictions: [
                {
                  id: 'py-base-op-1',
                  code: `print("py" * 3)`,
                  expectedOutput: 'pypypy',
                  explanation: 'Multiplying a string by integer n repeats it n times.'
                },
                {
                  id: 'py-base-op-2',
                  code: `x = 10; print(type(x / 2).__name__)`,
                  expectedOutput: 'float',
                  explanation: 'True division / always returns float in Python 3.'
                },
                {
                  id: 'py-base-op-3',
                  code: `s = "Python"; print(s[-1])`,
                  expectedOutput: 'n',
                  explanation: 'Negative index -1 accesses the last character.'
                }
              ],
              findErrors: [
                {
                  id: 'py-base-err-1',
                  buggyCode: `if True:\nprint("ok")`,
                  errorDescription: 'IndentationError: expected an indented block after if.',
                  fixedCode: `if True:\n    print("ok")`
                },
                {
                  id: 'py-base-err-2',
                  buggyCode: `age = 21\nprint("Age: " + age)`,
                  errorDescription: 'TypeError: cannot concatenate str and int directly.',
                  fixedCode: `print(f"Age: {age}")`
                }
              ],
              shortAnswers: [
                {
                  question: 'Contrast / and // operators in Python 3.',
                  sampleAnswer: '/ performs floating-point division (5 / 2 == 2.5), while // performs floor integer division (5 // 2 == 2).'
                }
              ],
              interviewQuestions: [
                {
                  question: 'Is Python dynamically or statically typed, and is it strongly or weakly typed?',
                  answer: 'Python is dynamically typed (types bind at runtime) and strongly typed (it does not implicitly coerce "5" + 3 into 8 or "53").'
                }
              ]
            }
          },
          {
            id: 'py-collections-comp',
            stepNumber: 2,
            title: 'Lists, Tuples, Sets, Dicts & Comprehensions',
            chapterTitle: 'Chapter 2: Data Structures in Python',
            subtopics: ['Mutable list vs immutable tuple', 'Set deduplication', 'Dict .get()', 'List & dict comprehensions'],
            shortSummary: 'Choose the right Python collection and transform data cleanly with comprehensions.',
            difficulty: 'Intermediate',
            estimatedMinutes: 7,
            published: true,
            detailedExplanation: [
              'Python offers four foundational collections: list (ordered mutable), tuple (ordered immutable), set (unordered unique hash table), and dict (O(1) key-value hash map).'
            ],
            keyTakeaways: [
              'Use tuples for fixed heterogeneous records or dict keys.',
              'Membership check x in my_set is O(1) vs O(n) in a list.',
              'Never use mutable defaults like def fn(items=[]).'
            ],
            realWorldUse: 'ETL scripts, NLP word frequencies, configuration caching.',
            languageLabel: 'Python',
            runnerKind: 'simulated',
            code: `nums = [1, 2, 3, 4, 5, 6]
even_sq = [n * n for n in nums if n % 2 == 0]
print(even_sq)`,
            expectedOutput: `[4, 16, 36]`,
            assessments: {
              mcqs: [
                {
                  id: 'py-col-mcq-1',
                  question: 'Which Python collection is immutable and hashable (when elements are hashable)?',
                  options: ['list', 'dict', 'tuple', 'set'],
                  correctIndex: 2,
                  explanation: 'Tuples are immutable sequences and can serve as dict keys or set elements.'
                },
                {
                  id: 'py-col-mcq-2',
                  question: 'What is the average time complexity of checking x in my_set?',
                  options: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'],
                  correctIndex: 2,
                  explanation: 'Python sets and dicts use hash tables providing O(1) average lookup.'
                },
                {
                  id: 'py-col-mcq-3',
                  question: 'Why is def add(x, bucket=[]): considered a Python bug?',
                  options: ['SyntaxError', 'The default list is created once and shared across all calls', 'Tuples are faster', 'Raises KeyError'],
                  correctIndex: 1,
                  explanation: 'Default argument objects are evaluated once at function definition time. Use bucket=None instead.'
                },
                {
                  id: 'py-col-mcq-4',
                  question: 'What does counts.get("k", 0) return if "k" is not in counts?',
                  options: ['Raises KeyError', 'None', '0', 'False'],
                  correctIndex: 2,
                  explanation: 'dict.get(key, default) returns default safely without mutating the dict.'
                },
                {
                  id: 'py-col-mcq-5',
                  question: 'Which expression creates an empty set in Python?',
                  options: ['{}', 'set()', '[]', '()'],
                  correctIndex: 1,
                  explanation: '{} creates an empty dict; empty sets require set().'
                }
              ],
              outputPredictions: [
                {
                  id: 'py-col-op-1',
                  code: `a = [1, 2]; b = a; b.append(3); print(a)`,
                  expectedOutput: '[1, 2, 3]',
                  explanation: 'b references the exact same list object as a.'
                },
                {
                  id: 'py-col-op-2',
                  code: `print(len({1, 2, 2, 3}))`,
                  expectedOutput: '3',
                  explanation: 'Sets automatically deduplicate repeated elements.'
                },
                {
                  id: 'py-col-op-3',
                  code: `print([x + 1 for x in range(3)])`,
                  expectedOutput: '[1, 2, 3]',
                  explanation: 'range(3) yields 0, 1, 2.'
                }
              ],
              findErrors: [
                {
                  id: 'py-col-err-1',
                  buggyCode: `d = {[1, 2]: "ok"}`,
                  errorDescription: 'TypeError: unhashable type: list cannot be used as a dict key.',
                  fixedCode: `d = {(1, 2): "ok"}`
                },
                {
                  id: 'py-col-err-2',
                  buggyCode: `def push(v, items=[]):\n    items.append(v)\n    return items`,
                  errorDescription: 'Mutable default argument leaks state across function calls.',
                  fixedCode: `def push(v, items=None):\n    items = [] if items is None else items\n    items.append(v)\n    return items`
                }
              ],
              shortAnswers: [
                {
                  question: 'When should you prefer a generator expression (x for x in seq) over a list comprehension [x for x in seq]?',
                  sampleAnswer: 'When iterating huge datasets once, because a generator yields items lazily in O(1) memory instead of materializing the whole list.'
                }
              ],
              interviewQuestions: [
                {
                  question: 'Explain shallow copy vs deep copy in Python.',
                  answer: 'copy.copy() clones the outer container while nested mutable objects remain shared; copy.deepcopy() recursively duplicates all nested objects.'
                }
              ]
            }
          },
          {
            id: 'py-decorators-async',
            stepNumber: 3,
            title: 'Decorators, Generators, Exceptions & Asyncio',
            chapterTitle: 'Chapter 3: Advanced Python & Production Services',
            subtopics: ['Decorators & functools.wraps', 'yield Generators', 'try/except/finally', 'asyncio.gather'],
            shortSummary: 'Build reusable decorators, lazy generators, safe exception blocks, and concurrent async I/O.',
            difficulty: 'Advanced',
            estimatedMinutes: 8,
            published: true,
            detailedExplanation: [
              'Decorators wrap functions to add cross-cutting behavior like timing, caching, or auth checks without altering the core function.',
              'Generators use yield to pause execution and stream values lazily in O(1) RAM, while asyncio.gather runs concurrent I/O coroutines.'
            ],
            keyTakeaways: [
              'Always decorate wrapper functions with @functools.wraps(fn) to preserve metadata.',
              'yield turns a function into a lazy iterator.',
              'Use asyncio.gather to run independent I/O requests concurrently.'
            ],
            realWorldUse: 'FastAPI dependencies, pytest fixtures, streaming file parsers, async HTTP clients.',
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
            expectedOutput: `['users:ok', 'orders:ok']`,
            assessments: {
              mcqs: [
                {
                  id: 'py-adv-mcq-1',
                  question: 'What keyword transforms a Python function into a lazy generator?',
                  options: ['return', 'yield', 'async', 'lambda'],
                  correctIndex: 1,
                  explanation: 'yield suspends function state and produces values one by one on demand.'
                },
                {
                  id: 'py-adv-mcq-2',
                  question: 'Why apply @functools.wraps(func) inside a decorator?',
                  options: ['Improves CPU clock', 'Preserves the wrapped function __name__ and docstring', 'Prevents exceptions', 'Makes it async'],
                  correctIndex: 1,
                  explanation: 'Without @wraps, the decorated function loses its original __name__ and __doc__.'
                },
                {
                  id: 'py-adv-mcq-3',
                  question: 'Which clause in try/except always runs regardless of whether an exception occurred?',
                  options: ['else', 'finally', 'catch', 'ensure'],
                  correctIndex: 1,
                  explanation: 'finally always runs (ideal for cleanup), while else runs only if no exception occurred.'
                },
                {
                  id: 'py-adv-mcq-4',
                  question: 'What does calling an async def function directly return before awaiting?',
                  options: ['Final value', 'A coroutine object', 'A Thread', 'None'],
                  correctIndex: 1,
                  explanation: 'Calling an async def function returns a coroutine object that runs when awaited or scheduled.'
                },
                {
                  id: 'py-adv-mcq-5',
                  question: 'What is a Python Virtual Environment (venv) used for?',
                  options: ['Running GUI windows', 'Isolating project dependencies and package versions', 'Speeding up loops', 'Compiling to C'],
                  correctIndex: 1,
                  explanation: 'venv prevents dependency version conflicts across different Python projects.'
                }
              ],
              outputPredictions: [
                {
                  id: 'py-adv-op-1',
                  code: `def gen(): yield 1; yield 2\nprint(list(gen()))`,
                  expectedOutput: '[1, 2]',
                  explanation: 'list() exhausts the generator yielding 1 and 2.'
                },
                {
                  id: 'py-adv-op-2',
                  code: `try:\n    x = 1 / 0\nexcept ZeroDivisionError:\n    print("caught")`,
                  expectedOutput: 'caught',
                  explanation: 'ZeroDivisionError matches the except handler.'
                },
                {
                  id: 'py-adv-op-3',
                  code: `import re; print(re.findall(r"\\d+", "v2 beta 15"))`,
                  expectedOutput: "['2', '15']",
                  explanation: '\\d+ matches contiguous digit runs.'
                }
              ],
              findErrors: [
                {
                  id: 'py-adv-err-1',
                  buggyCode: `async def greet(): return "hi"\nprint(greet())`,
                  errorDescription: 'Coroutine was never awaited (prints <coroutine object> and emits RuntimeWarning).',
                  fixedCode: `import asyncio\nprint(asyncio.run(greet()))`
                },
                {
                  id: 'py-adv-err-2',
                  buggyCode: `try:\n    int("abc")\nexcept:\n    pass`,
                  errorDescription: 'Bare except catches KeyboardInterrupt/SystemExit and silently hides bugs.',
                  fixedCode: `try:\n    int("abc")\nexcept ValueError as err:\n    print("Invalid int:", err)`
                }
              ],
              shortAnswers: [
                {
                  question: 'Explain the Python Global Interpreter Lock (GIL) and when to use multiprocessing vs asyncio.',
                  sampleAnswer: 'In CPython, the GIL lets one thread execute Python bytecode at a time. Use asyncio for concurrent network/disk I/O, and multiprocessing for CPU-bound parallel workloads.'
                }
              ],
              interviewQuestions: [
                {
                  question: 'How do context managers (with open(...) as f:) work internally?',
                  answer: 'They implement __enter__() (setup) and __exit__(exc_type, exc_val, exc_tb) (guaranteed cleanup even on exceptions).'
                }
              ]
            }
          }
        ]
      }
    ]
  }
];
