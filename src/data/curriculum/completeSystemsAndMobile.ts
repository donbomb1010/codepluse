import { buildAssessments, buildCompactModule, type TrackCompletionBundle } from './curriculumBuilders';

export const SYSTEMS_MOBILE_COMPLETIONS: Record<string, TrackCompletionBundle> = {
  c: {
    extraModules: [
      buildCompactModule(
        'c-m2-deep',
        'Module 2: Strings, Preprocessor, File I/O & Modular C',
        'Master null-terminated strings, header guards/macros, bitwise flags, and FILE* streams.',
        'C',
        'simulated',
        [
          {
            id: 'c-strings-macros',
            stepNumber: 5,
            title: 'Null-Terminated Strings & Safe string.h Functions',
            chapterTitle: 'Strings & Buffers',
            subtopics: ['char[] null terminator \\0', 'strlen vs sizeof', 'snprintf safe formatting'],
            shortSummary: 'Avoid buffer overflows using bounded string formatting with snprintf.',
            difficulty: 'Intermediate',
            explanation: [
              'C strings end with a 0 byte (\\0); forgetting space for it corrupts adjacent stack memory.',
              'Use snprintf(buf, sizeof(buf), ...) instead of unsafe sprintf/strcpy.'
            ],
            keyTakeaways: ['Always reserve +1 byte for \\0', 'Prefer snprintf over sprintf'],
            realWorldUse: 'Embedded firmware, network packet parsers, and OS utilities.',
            code: `#include <stdio.h>\nint main(void) {\n  char buf[16];\n  snprintf(buf, sizeof(buf), "CP-%d", 42);\n  printf("%s\\n", buf);\n  return 0;\n}`,
            expectedOutput: `CP-42`,
            mcqs: [
              {
                q: 'What marks the end of a valid C string in memory?',
                opts: ['Null byte \\0 (0x00)', 'Newline \\n', 'Array length header', 'EOF'],
                ans: 0,
                exp: 'Standard functions like strlen stop when encountering \\0.'
              },
              {
                q: 'Why does snprintf(buf, sizeof(buf), ...) prevent buffer overflows compared to sprintf?',
                opts: ['Truncates output safely to sizeof(buf) - 1 plus \\0', 'Allocates heap automatically', 'Disables format args', 'Encrypts stack'],
                ans: 0,
                exp: 'Bounded buffer size stops writes past array bounds.'
              },
              {
                q: 'For char s[] = "hi"; what are sizeof(s) and strlen(s)?',
                opts: ['sizeof(s) == 3, strlen(s) == 2', 'Both equal 2', 'Both equal 3', 'sizeof(s) == 8 always'],
                ans: 0,
                exp: 'sizeof includes the trailing \\0 terminator byte.'
              }
            ]
          },
          {
            id: 'c-file-bitwise',
            stepNumber: 6,
            title: 'Bitwise Flags, Header Guards & FILE* Handling',
            chapterTitle: 'Systems & Files',
            subtopics: ['Bitwise &, |, ^, <<', '#ifndef header guard', 'fopen / fclose'],
            shortSummary: 'Pack hardware/permission flags into integers and manage files cleanly.',
            difficulty: 'Intermediate',
            explanation: [
              'Bitmasks pack multiple boolean permissions inside a single uint8_t/int using | to set and & to check.',
              'Header guards (#ifndef ... #define ... #endif) prevent duplicate struct declarations across translation units.'
            ],
            keyTakeaways: ['Always check fopen(...) != NULL', 'Wrap C macro params in parentheses: ((x)*(x))'],
            realWorldUse: 'POSIX file permissions (rwx), device drivers, and multi-file C builds.',
            code: `#include <stdio.h>\nint main(void) {\n  int flags = (1 << 0) | (1 << 2);\n  printf("%d\\n", (flags & (1 << 2)) != 0);\n  return 0;\n}`,
            expectedOutput: `1`,
            mcqs: [
              {
                q: 'Why wrap every parameter inside #define SQ(x) ((x) * (x))?',
                opts: ['Prevents operator precedence surprises like SQ(1 + 2)', 'Improves runtime speed', 'Enables recursion', 'Avoids header guards'],
                ans: 0,
                exp: 'Without parens, 1 + 2 * 1 + 2 expands to 5 instead of 9.'
              },
              {
                q: 'Which bitwise expression sets bit k without altering other bits?',
                opts: ['flags |= (1 << k)', 'flags &= (1 << k)', 'flags ^= ~0', 'flags = k'],
                ans: 0,
                exp: 'Bitwise OR with shifted 1 turns bit k on.'
              },
              {
                q: 'What does fopen return if a file cannot be opened?',
                opts: ['NULL', '-1', 'EOF', '0'],
                ans: 0,
                exp: 'Always guard FILE* f = fopen(...); against NULL before fread/fwrite.'
              }
            ]
          }
        ]
      )
    ]
  },

  csharp: {
    lessonPatches: {
      'cs-hello': {
        assessments: buildAssessments('cs-hello', [
          {
            q: 'Which .NET feature allows omitting explicit Main class ceremony in small scripts?',
            opts: ['Top-level statements (C# 9+)', 'Unsafe pointers', 'CLR reflection only', 'Nullable warnings'],
            ans: 0,
            exp: 'Top-level statements synthesize Program.Main automatically.'
          },
          {
            q: 'What does $"{name}: {score}" represent in C#?',
            opts: ['Interpolated string', 'Verbatim path', 'Regex literal', 'Dynamic expression'],
            ans: 0,
            exp: '$"..." interpolates variables safely at compile time.'
          },
          {
            q: 'What does var x = 10; do in C#?',
            opts: ['Statically infers int at compile time', 'Creates dynamically typed variable like JS', 'Makes x nullable', 'Boxes on heap'],
            ans: 0,
            exp: 'var is strictly statically typed by compiler inference.'
          }
        ])
      },
      'cs-records': {
        assessments: buildAssessments('cs-rec', [
          {
            q: 'How do C# record classes compare equality by default?',
            opts: ['Value-based equality comparing properties', 'Reference identity only', 'Hash code random seed', 'String representation'],
            ans: 0,
            exp: 'Records generate value Equals, GetHashCode, and non-destructive `with` syntax.'
          },
          {
            q: 'What does var u2 = u1 with { Role = "Admin" }; achieve?',
            opts: ['Creates a shallow non-destructive immutable copy with updated Role', 'Mutates u1 directly', 'Throws InvalidOperationException', 'Deletes u1'],
            ans: 0,
            exp: 'with expressions keep domain records immutable.'
          },
          {
            q: 'When should you prefer record struct over record class in C# 10+?',
            opts: ['Small high-frequency value objects to avoid heap allocation', 'Large inheritance trees', 'Async streams', 'SQL entities'],
            ans: 0,
            exp: 'record struct lives on stack/inline arrays reducing GC pressure.'
          }
        ])
      },
      'cs-linq': {
        assessments: buildAssessments('cs-linq', [
          {
            q: 'When do LINQ query operators like .Where() and .Select() actually execute?',
            opts: ['Deferred execution when enumerated (.ToList(), foreach, .Count())', 'Immediately upon declaration', 'In SQL only', 'Only inside async'],
            ans: 0,
            exp: 'Deferred execution avoids iterating collections multiple times.'
          },
          {
            q: 'Which LINQ method transforms each element into a new shape?',
            opts: ['Select()', 'Where()', 'Any()', 'Aggregate()'],
            ans: 0,
            exp: 'Select is C# equivalent of map; Where is filter.'
          },
          {
            q: 'Which LINQ call returns false cleanly instead of throwing if empty?',
            opts: ['.Any()', '.First()', '.Single()', '.Max()'],
            ans: 0,
            exp: 'First() throws on empty sequence; FirstOrDefault() or Any() handles empty safely.'
          }
        ])
      }
    },
    extraModules: [
      buildCompactModule(
        'cs-m2-deep',
        'Module 2: Async/Await Tasks, Interfaces & Dependency Injection',
        'Build scalable ASP.NET / .NET applications with Task, pattern matching, and DI.',
        'C#',
        'simulated',
        [
          {
            id: 'cs-async-task',
            stepNumber: 4,
            title: 'Async/Await, Task<T> & CancellationToken',
            chapterTitle: 'Concurrency',
            subtopics: ['async Task<T>', 'await non-blocking I/O', 'CancellationToken'],
            shortSummary: 'Keep UI and ASP.NET request threads free using cooperative Task async/await.',
            difficulty: 'Intermediate',
            explanation: [
              'await yields control back cleanly while I/O completes instead of blocking a thread pool worker.',
              'Accepting CancellationToken lets callers abort stale DB or HTTP work.'
            ],
            keyTakeaways: ['Avoid .Result or .Wait() (deadlock risk)', 'Return Task instead of async void'],
            realWorldUse: 'ASP.NET Core controllers, Blazor UI, and gRPC microservices.',
            code: `async Task<int> FetchCountAsync() { await Task.Delay(1); return 5; }\nConsole.WriteLine(await FetchCountAsync());`,
            expectedOutput: `5`,
            mcqs: [
              {
                q: 'Why should async void ONLY be used on UI event handlers?',
                opts: ['Callers cannot await it or catch thrown exceptions easily', 'It crashes compiler', 'Task is slower', 'It blocks UI'],
                ans: 0,
                exp: 'Prefer async Task so callers observe exceptions and completion.'
              },
              {
                q: 'Why avoid task.Result in ASP.NET or UI apps?',
                opts: ['Blocks threads and risks synchronization-context deadlocks', 'Discards generic type', 'Deletes cache', 'Throws always'],
                ans: 0,
                exp: 'Always await asynchronously end-to-end.'
              },
              {
                q: 'Which method awaits multiple independent Tasks in parallel?',
                opts: ['Task.WhenAll(t1, t2)', 'Task.RunSync()', 'Thread.Join()', 'Task.Lock()'],
                ans: 0,
                exp: 'Task.WhenAll runs tasks concurrently without sequential waiting.'
              }
            ]
          },
          {
            id: 'cs-pattern-matching',
            stepNumber: 5,
            title: 'Switch Expressions & Nullability (? / ??)',
            chapterTitle: 'Type Safety',
            subtopics: ['Nullable reference types', 'switch expression', 'is not null'],
            shortSummary: 'Write exhaustive pattern matching expressions with null-safe warnings.',
            difficulty: 'Elementary',
            explanation: [
              'Switch expressions enforce concise value mapping and exhaustive warning checks.',
              'Nullable reference types catch unguarded nulls at compile time.'
            ],
            keyTakeaways: ['Enable <Nullable>enable</Nullable>', 'Use is not null cleanly'],
            realWorldUse: 'API status mappers, AST interpreters, and domain state machines.',
            code: `int code = 404;\nstring msg = code switch { 200 => "OK", 404 => "Not Found", _ => "Error" };\nConsole.WriteLine(msg);`,
            expectedOutput: `Not Found`,
            mcqs: [
              {
                q: 'In a C# switch expression, what does _ => match?',
                opts: ['Wildcard discard / default branch', 'Null only', 'Throws NotImplementedException', 'First case alias'],
                ans: 0,
                exp: '_ catches remaining unmatched patterns.'
              },
              {
                q: 'What does string? name declare when Nullable context is enabled?',
                opts: ['name may legally hold null and requires null check before dereference', 'Converts string to int', 'Compresses string', 'Makes static'],
                ans: 0,
                exp: 'Compiler warns when dereferencing nullable references unguarded.'
              },
              {
                q: 'What does a ?? b return?',
                opts: ['a if a is not null, otherwise fallback b', 'Always b', 'Boolean check', 'a + b'],
                ans: 0,
                exp: 'Null-coalescing operator provides concise defaults.'
              }
            ]
          },
          {
            id: 'cs-di-interfaces',
            stepNumber: 6,
            title: 'Interfaces, Generics & Constructor DI',
            chapterTitle: 'Architecture',
            subtopics: ['Interface contracts', 'Constructor injection', 'IDisposable & using'],
            shortSummary: 'Decouple .NET services using interfaces and constructor dependency injection.',
            difficulty: 'Intermediate',
            explanation: [
              'Constructor injection makes service dependencies explicit and mockable in xUnit tests.',
              'using declarations call Dispose() automatically at block exit.'
            ],
            keyTakeaways: ['Prefer constructor injection over static singletons', 'Wrap unmanaged resources in using'],
            realWorldUse: 'ASP.NET Core Web APIs, Entity Framework repositories, and Worker Services.',
            code: `interface IClock { int Year(); }\nclass SystemClock : IClock { public int Year() => 2026; }\nIClock c = new SystemClock();\nConsole.WriteLine(c.Year());`,
            expectedOutput: `2026`,
            mcqs: [
              {
                q: 'In ASP.NET Core DI, how does AddScoped differ from AddSingleton?',
                opts: ['Scoped creates one instance per HTTP request; Singleton shares one across app lifetime', 'Scoped shares globally', 'Singleton creates every method call', 'Identical'],
                ans: 0,
                exp: 'DbContext typically uses Scoped lifetime per HTTP request.'
              },
              {
                q: 'What interface enables `using var conn = ...;` deterministic cleanup?',
                opts: ['IDisposable', 'ICloneable', 'IEquatable', 'IFormattable'],
                ans: 0,
                exp: 'using calls Dispose() when scope exits.'
              },
              {
                q: 'What naming convention do C# interfaces follow?',
                opts: ['Prefix uppercase I (e.g. IRepository)', 'Suffix _int', 'Lowercase only', 'Prefix @'],
                ans: 0,
                exp: '.NET standard prefixes interfaces with I.'
              }
            ]
          }
        ]
      )
    ],
    projects: [
      {
        id: 'cs-proj-orders',
        title: 'LINQ Order Analytics Console Utility',
        difficulty: 'Beginner',
        overview: 'Summarize revenue by status using C# records and LINQ aggregation.',
        objectives: ['Define immutable Order record', 'Filter & sum with LINQ'],
        requiredConcepts: ['Records', 'LINQ Where/Sum', 'Switch Expression'],
        steps: ['Define Order record', 'Filter Paid orders', 'Print formatted summary'],
        sourceCode: `record Order(int Id, bool Paid, decimal Total);\nvar list = new[] { new Order(1, true, 49.5m), new Order(2, false, 100m), new Order(3, true, 50.5m) };\nConsole.WriteLine(list.Where(o => o.Paid).Sum(o => o.Total));`,
        expectedResult: '100.0',
        explanation: 'LINQ filters Paid orders and sums decimals accurately without floating-point binary rounding drift.',
        extensions: ['Add GroupBy category', 'Expose via Minimal API GET endpoint'],
        languageLabel: 'C#'
      }
    ]
  },

  go: {
    lessonPatches: {
      'go-hello': {
        assessments: buildAssessments('go-hello', [
          {
            q: 'In Go, how do you export an identifier (function, type, field) from a package?',
            opts: ['Start its name with a Capital letter', 'Prefix with export keyword', 'Add public modifier', 'Put inside header file'],
            ans: 0,
            exp: 'Capitalized identifiers are exported; lowercase stays package-private.'
          },
          {
            q: 'Which Go declaration creates and assigns a new local variable using type inference?',
            opts: ['x := 42', 'let x = 42', 'auto x = 42', 'val x = 42'],
            ans: 0,
            exp: ':= is short variable declaration valid inside functions.'
          },
          {
            q: 'What happens if you import a Go package or declare a local variable without using it?',
            opts: ['Compile-time error', 'Runtime warning only', 'Auto-deleted at link time', 'Ignored cleanly'],
            ans: 0,
            exp: 'Go treats unused imports and variables as build errors.'
          }
        ])
      },
      'go-slices-errors': {
        assessments: buildAssessments('go-slc', [
          {
            q: 'How does Go handle recoverable failures idiomaticially instead of try/catch exceptions?',
            opts: ['Return (value, error) multiple return values and check if err != nil', 'Throw RuntimeError', 'Global errno variable', 'Silent null'],
            ans: 0,
            exp: 'Explicit error values make control flow transparent.'
          },
          {
            q: 'What header fields make up a Go slice value internally?',
            opts: ['Pointer to underlying array, length (len), and capacity (cap)', 'Linked node list', 'Hash buckets', 'Only pointer + null terminator'],
            ans: 0,
            exp: 'Appending beyond cap allocates a larger backing array.'
          },
          {
            q: 'What built-in statement schedules cleanup right before the enclosing function returns?',
            opts: ['defer', 'finally', 'ensure', 'atexit'],
            ans: 0,
            exp: 'defer file.Close() runs LIFO when function exits.'
          }
        ])
      },
      'go-goroutines': {
        assessments: buildAssessments('go-gor', [
          {
            q: 'How do you launch a lightweight concurrent execution unit in Go?',
            opts: ['go doWork()', 'async doWork()', 'new Thread(doWork)', 'spawn(doWork)'],
            ans: 0,
            exp: 'Goroutines start around ~2KB stack managed by Go scheduler (M:N).'
          },
          {
            q: 'What is Go concurrency proverb about communication?',
            opts: ['Share memory by communicating (channels), do not communicate by sharing memory', 'Lock every integer', 'Single thread only', 'Always use volatile'],
            ans: 0,
            exp: 'Typed channels synchronize goroutines cleanly.'
          },
          {
            q: 'Which standard struct waits cleanly for N goroutines to finish?',
            opts: ['sync.WaitGroup', 'sync.Pool', 'fmt.Scanner', 'os.Signal'],
            ans: 0,
            exp: 'wg.Add(n), defer wg.Done(), and wg.Wait() coordinate completion.'
          }
        ])
      },
      'go-http-prod': {
        assessments: buildAssessments('go-http', [
          {
            q: 'Why pass context.Context as the first parameter of HTTP/DB service functions in Go?',
            opts: ['Propagates request deadlines, cancellation signals, and trace values', 'Stores JSON cookies', 'Encrypts TLS keys', 'Sorts HTTP headers'],
            ans: 0,
            exp: 'ctx.Done() cancels downstream work if client disconnects.'
          },
          {
            q: 'In encoding/json, what struct tag customizes serialized JSON field name?',
            opts: ['`json:"user_name"`', '@JsonName("user_name")', '#[rename("user_name")]', 'as_json'],
            ans: 0,
            exp: 'Exported Go struct fields inspect `json:"..."` tags.'
          },
          {
            q: 'Why wrap handlers with explicit http.Server ReadHeaderTimeout / Shutdown?',
            opts: ['Protects against slow-client resource exhaustion and enables graceful container drains', 'Enables HTTP/3 automatically', 'Minifies HTML', 'Clears DNS'],
            ans: 0,
            exp: 'Production Go servers set explicit timeouts rather than default zero.'
          }
        ])
      }
    },
    extraModules: [
      buildCompactModule(
        'go-m2-deep',
        'Module 2: Structs, Implicit Interfaces & Table-Driven Testing',
        'Master Go implicit interface satisfaction, maps, pointers, and testing.T benchmarks.',
        'Go',
        'simulated',
        [
          {
            id: 'go-structs-interfaces',
            stepNumber: 5,
            title: 'Structs, Pointer Receivers & Implicit Interfaces',
            chapterTitle: 'Type Composition',
            subtopics: ['struct methods', '*T pointer vs T value receiver', 'Duck-typed interfaces'],
            shortSummary: 'Satisfy Go interfaces implicitly without verbose implements declarations.',
            difficulty: 'Intermediate',
            explanation: [
              'A Go type implements an interface automatically simply by defining matching method signatures.',
              'Use pointer receivers (*Counter) whenever methods mutate struct fields or avoid copying big structs.'
            ],
            keyTakeaways: ['No "implements" keyword exists in Go', 'Prefer small 1-2 method interfaces like io.Reader'],
            realWorldUse: 'Standard library io.Reader/Writer pipelines and cloud SDK mocks.',
            code: `package main\nimport "fmt"\ntype Greeter interface { Greet() string }\ntype Bot struct{ Name string }\nfunc (b Bot) Greet() string { return "Hi " + b.Name }\nfunc main() { var g Greeter = Bot{"Go"}; fmt.Println(g.Greet()) }`,
            expectedOutput: `Hi Go`,
            mcqs: [
              {
                q: 'How does a struct declare that it implements io.Reader in Go?',
                opts: ['Implicitly by defining matching Read([]byte) (int, error) method', 'implements io.Reader', ': public io.Reader', 'embed Reader'],
                ans: 0,
                exp: 'Go uses structural interface satisfaction.'
              },
              {
                q: 'When must a Go method use a pointer receiver (s *Store)?',
                opts: ['When it needs to mutate s fields so caller sees changes', 'For small ints', 'Always mandatory in Go', 'Only inside goroutines'],
                ans: 0,
                exp: 'Value receivers receive a copy and cannot mutate the caller struct.'
              },
              {
                q: 'In Go zero-value initialization, what is an empty var m map[string]int before make()?',
                opts: ['nil map: reads return 0 safely, but writes panic without make()', 'Ready for writes immediately', 'Empty array', 'Compile error'],
                ans: 0,
                exp: 'Always initialize maps with make() or map literals before writing keys.'
              }
            ]
          },
          {
            id: 'go-testing-modules',
            stepNumber: 6,
            title: 'Go Modules, Maps & Table-Driven Unit Tests',
            chapterTitle: 'Tooling & QA',
            subtopics: ['go.mod', 'v, ok := m[key]', 'testing.T table tests'],
            shortSummary: 'Use comma-ok map lookups cleanly and write crisp table-driven tests with go test.',
            difficulty: 'Elementary',
            explanation: [
              'v, ok := counts[key] distinguishes a missing key from a stored zero value cleanly.',
              'Go convention places tests in *_test.go files looping test cases over t.Run.'
            ],
            keyTakeaways: ['Run go test -race ./... to catch data races', 'Use comma-ok check on maps'],
            realWorldUse: 'CI pipelines, microservice contracts, and CLI utilities.',
            code: `package main\nimport "fmt"\nfunc main() {\n  m := map[string]int{"go": 1}\n  v, ok := m["rust"]\n  fmt.Println(v, ok)\n}`,
            expectedOutput: `0 false`,
            mcqs: [
              {
                q: 'Which command detects concurrent read/write data races during Go test runs?',
                opts: ['go test -race ./...', 'go build -fast', 'go vet --sync', 'go fmt -check'],
                ans: 0,
                exp: 'The built-in race detector catches unsynchronized map/variable races.'
              },
              {
                q: 'What does _, ok := cache[k] distinguish?',
                opts: ['Whether key k actually exists vs default zero value', 'Map capacity', 'Thread lock state', 'JSON tag validity'],
                ans: 0,
                exp: 'Useful whenever 0 or "" can be a valid stored entry.'
              },
              {
                q: 'How must Go test files and functions be named?',
                opts: ['Files end in _test.go and functions start with TestXxx(t *testing.T)', 'Inside test/ spec.go', '@Test attribute', 'CheckXxx()'],
                ans: 0,
                exp: 'go test discovers Test* functions in *_test.go files.'
              }
            ]
          }
        ]
      )
    ],
    projects: [
      {
        id: 'go-proj-workerpool',
        title: 'Concurrent Goroutine Job Queue',
        difficulty: 'Intermediate',
        overview: 'Fan out jobs across worker goroutines using buffered channels and collect deterministic results.',
        objectives: ['Distribute work via jobs chan', 'Close channels cleanly after producing'],
        requiredConcepts: ['Goroutines', 'Channels', 'range'],
        steps: ['Create jobs and results channels', 'Spawn workers processing square(n)', 'Collect & sum outputs'],
        sourceCode: `package main\nimport "fmt"\nfunc main() {\n  ch := make(chan int, 2)\n  ch <- 3; ch <- 4; close(ch)\n  sum := 0\n  for v := range ch { sum += v }\n  fmt.Println(sum)\n}`,
        expectedResult: '7',
        explanation: 'Closing the buffered channel allows for-range to terminate cleanly after draining items.',
        extensions: ['Add context.WithTimeout cancellation', 'Track worker latency'],
        languageLabel: 'Go'
      }
    ]
  },

  rust: {
    lessonPatches: {
      'rust-hello': {
        assessments: buildAssessments('rust-hi', [
          {
            q: 'Are variables created with let x = 5; mutable or immutable by default in Rust?',
            opts: ['Immutable unless declared let mut x = 5', 'Mutable by default', 'Heap allocated', 'Null initialized'],
            ans: 0,
            exp: 'Default immutability makes state transitions explicit.'
          },
          {
            q: 'What distinguishes println! from a normal Rust function?',
            opts: ['The ! indicates a macro expanded at compile time', 'Runs async on Tokio', 'Allocates global memory', 'Uses unsafe block'],
            ans: 0,
            exp: 'Macros verify format arguments statically at compile time.'
          },
          {
            q: 'How does Rust avoid NullPointerExceptions altogether?',
            opts: ['No null value exists; optional values use Option<T> (Some / None)', 'Garbage collection checks every line', 'Macros add null checks silently', 'Only integers exist'],
            ans: 0,
            exp: 'Option<T> forces explicit handling of absence.'
          }
        ])
      },
      'rust-ownership': {
        assessments: buildAssessments('rust-own', [
          {
            q: 'Under Rust borrowing rules, at any point in scope you may hold:',
            opts: ['Either ONE &mut reference OR multiple immutable & references (never both overlapping)', 'Unlimited &mut references', 'Zero & references for Strings', 'Only raw pointers'],
            ans: 0,
            exp: 'Aliasing XOR mutability prevents data races and iterator invalidation at compile time.'
          },
          {
            q: 'What happens after let s2 = s1; for a heap-owned String without calling .clone()?',
            opts: ['Ownership moves to s2 and s1 can no longer be used', 'Both share RC count automatically', 'Deep clone runs implicitly', 's1 resets to ""'],
            ans: 0,
            exp: 'Non-Copy heap types obey single-owner move semantics.'
          },
          {
            q: 'When does Rust automatically invoke drop() freeing owned heap memory?',
            opts: ['Deterministically when the owner goes out of scope (no GC needed)', 'When OS sleeps', 'Only via manual free()', 'Never on stack'],
            ans: 0,
            exp: 'RAII / scope-based drop runs deterministically at compile-inserted drop points.'
          }
        ])
      },
      'rust-result-prod': {
        assessments: buildAssessments('rust-res', [
          {
            q: 'What does the ? operator do on a Result<T, E> inside a function returning Result?',
            opts: ['Unwraps Ok(v) or returns Err(e) early to caller', 'Panics unconditionally', 'Logs warning only', 'Converts Err into default 0'],
            ans: 0,
            exp: '? propagates errors cleanly without nested match pyramids.'
          },
          {
            q: 'When is .unwrap() risky in production Rust request handlers?',
            opts: ['Panics and aborts current thread/task if value is Err or None', 'Slows serialization', 'Drops mutexes silently', 'Disables Cargo checks'],
            ans: 0,
            exp: 'Handle Result with match, unwrap_or, or ? instead of unguarded unwrap().'
          },
          {
            q: 'What does Cargo.lock track cleanly?',
            opts: ['Exact reproducible transitive dependency versions for builds', 'User passwords', 'LLVM assembly flags', 'Stack trace logs'],
            ans: 0,
            exp: 'Commit Cargo.lock for binary/application reproducibility.'
          }
        ])
      }
    },
    extraModules: [
      buildCompactModule(
        'rust-m2-deep',
        'Module 2: Pattern Matching, Iterators, Traits & Collections',
        'Master exhaustive match arms, zero-cost Vec iterators, HashMap, and Trait polymorphism.',
        'Rust',
        'simulated',
        [
          {
            id: 'rust-enums-match',
            stepNumber: 4,
            title: 'Enums with Payloads & Exhaustive match',
            chapterTitle: 'Algebraic Data Types',
            subtopics: ['enum variants', 'Option<T>', 'Exhaustive compiler check'],
            shortSummary: 'Model domain states safely with rich Enums checked exhaustively by rustc.',
            difficulty: 'Intermediate',
            explanation: [
              'Rust enums can hold typed data per variant (like Enum::Error { code: u16 }).',
              'The compiler refuses to build if a match statement forgets any possible variant.'
            ],
            keyTakeaways: ['Represent state machines as Enums rather than boolean flags', 'match must cover all variants'],
            realWorldUse: 'Protocol parsers, Redux-like state reducers, and compiler ASTs.',
            code: `enum Status { Ok(i32), Missing }\nfn main() {\n  let s = Status::Ok(200);\n  let msg = match s { Status::Ok(c) => c, Status::Missing => 404 };\n  println!("{}", msg);\n}`,
            expectedOutput: `200`,
            mcqs: [
              {
                q: 'What happens if you add a new variant to an enum and miss it inside a match?',
                opts: ['Compile error guaranteeing exhaustive coverage', 'Falls through silently', 'Returns None', 'Runtime panic'],
                ans: 0,
                exp: 'Exhaustiveness prevents subtle unhandled-state bugs during refactors.'
              },
              {
                q: 'Which construct cleanly executes code only for ONE enum variant while ignoring others?',
                opts: ['if let Some(x) = opt { ... }', 'try let', 'when x', 'unwrap_if'],
                ans: 0,
                exp: 'if let handles single-variant destructuring concisely.'
              },
              {
                q: 'What type replaces C/Java uninitialized nullable variables in Rust?',
                opts: ['Option<T>', 'Nullable<T>', 'Maybe<T>', 'Void*'],
                ans: 0,
                exp: 'Standard enum Option<T> { Some(T), None }.'
              }
            ]
          },
          {
            id: 'rust-iterators-traits',
            stepNumber: 5,
            title: 'Zero-Cost Iterators, Vec & HashMap',
            chapterTitle: 'Collections & FP',
            subtopics: ['.iter().filter().map()', '.collect::<Vec<_>>()', 'entry().or_insert()'],
            shortSummary: 'Process collections functionally at zero runtime abstraction overhead.',
            difficulty: 'Intermediate',
            explanation: [
              'Rust iterators compile down to tight loops identical to hand-written index code.',
              'HashMap::entry(k).or_insert(0) updates counts without double hashing.'
            ],
            keyTakeaways: ['Iterators are lazy until .collect() or .sum()', 'Use entry API to insert-or-update in one lookup'],
            realWorldUse: 'Log aggregators, JSON pipelines, and systems parsers.',
            code: `fn main() {\n  let nums = vec![1, 2, 3, 4];\n  let sum: i32 = nums.iter().filter(|x| *x % 2 == 0).sum();\n  println!("{}", sum);\n}`,
            expectedOutput: `6`,
            mcqs: [
              {
                q: 'How do nums.iter() and nums.into_iter() differ?',
                opts: ['iter() borrows (&T) cleanly keeping nums usable; into_iter() consumes ownership', 'into_iter() runs slower', 'iter() mutates elements', 'No difference'],
                ans: 0,
                exp: 'Use iter_mut() when mutating elements in place cleanly.'
              },
              {
                q: 'Why do Rust documentation describe iterators as "zero-cost abstractions"?',
                opts: ['LLVM optimizes chained map/filter down to the same machine code as raw loops', 'They require zero Cargo flags', 'Free memory twice', 'Zero stack frames'],
                ans: 0,
                exp: 'Iterators inline cleanly with bounds checks elided.'
              },
              {
                q: 'Which HashMap idiom increments a frequency counter cleanly in one lookup?',
                opts: ['*counts.entry(word).or_insert(0) += 1;', 'if contains insert else set', 'map[word]++', 'counts.push()'],
                ans: 0,
                exp: 'Entry API hashes key once.'
              }
            ]
          },
          {
            id: 'rust-traits-testing',
            stepNumber: 6,
            title: 'Traits, Derive Macros & cargo test',
            chapterTitle: 'Traits & QA',
            subtopics: ['trait Summary', '#[derive(Debug, Clone, PartialEq)]', '#[test]'],
            shortSummary: 'Share behavior cleanly via Traits and write built-in unit tests executed by cargo test.',
            difficulty: 'Intermediate',
            explanation: [
              'Traits define shared capability contracts (like Serialize, Display, Clone).',
              'Built-in #[cfg(test)] mod tests runs cleanly via cargo test with zero extra dependencies.'
            ],
            keyTakeaways: ['Derive Debug & PartialEq on data structs', 'Keep unit tests beside implementation'],
            realWorldUse: 'Serde serialization, embedded crates, and production microservices.',
            code: `trait Label { fn text(&self) -> &'static str; }\nstruct Tag;\nimpl Label for Tag { fn text(&self) -> &'static str { "rust" } }\nfn main() { println!("{}", Tag.text()); }`,
            expectedOutput: `rust`,
            mcqs: [
              {
                q: 'What does #[derive(Debug, Clone, PartialEq)] generate?',
                opts: ['Standard formatting ({:?}), explicit .clone(), and == comparison implementations', 'JSON HTTP routes', 'Multi-threading mutexes', 'SQL schemas'],
                ans: 0,
                exp: 'Derive macros eliminate boilerplate trait impls cleanly.'
              },
              {
                q: 'Which command compiles and runs all Rust unit and doc tests?',
                opts: ['cargo test', 'rustc --test-all', 'cargo check --unit', 'npm test'],
                ans: 0,
                exp: 'Cargo integrates unit, integration, and doc tests natively.'
              },
              {
                q: 'What does impl Trait in fn print(item: &impl Display) provide?',
                opts: ['Static dispatch polymorphism over any type implementing Display', 'Dynamic JS eval', 'Heap allocation always', 'Unsafe cast'],
                ans: 0,
                exp: 'Monomorphizes statically while dyn Trait performs dynamic dispatch.'
              }
            ]
          }
        ]
      )
    ],
    projects: [
      {
        id: 'rust-proj-cli',
        title: 'Safe Result-Driven Config Parser',
        difficulty: 'Intermediate',
        overview: 'Parse key=value environment settings using Option, Result, and ? without panics.',
        objectives: ['Parse trimmed lines safely', 'Return typed Result error on malformed pair'],
        requiredConcepts: ['Result', 'Option', 'split_once'],
        steps: ['Split on =', 'Validate key non-empty', 'Return Ok((k, v)) cleanly'],
        sourceCode: `fn parse_kv(line: &str) -> Result<(&str, &str), &'static str> {\n  line.split_once('=').ok_or("missing =")\n}\nfn main() {\n  println!("{:?}", parse_kv("PORT=8080"));\n}`,
        expectedResult: 'Ok(("PORT", "8080"))',
        explanation: 'split_once + ok_or avoids index slicing bugs entirely.',
        extensions: ['Wrap inside serde Config struct', 'Add #[test] assertions'],
        languageLabel: 'Rust'
      }
    ]
  }
};
