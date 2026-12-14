import { buildAssessments, buildCompactModule, type TrackCompletionBundle } from './curriculumBuilders';

export const MOBILE_SCRIPTS_COMPLETIONS: Record<string, TrackCompletionBundle> = {
  dart: {
    lessonPatches: {
      'dart-mixins-streams': {
        assessments: buildAssessments('dart-mix', [
          {
            q: 'Which Dart keyword mixes reusable methods into multiple classes without single-inheritance limits?',
            opts: ['mixin ... with', 'extends', 'implements', 'macro'],
            ans: 0,
            exp: 'Mixins compose behavior cleanly via class MySvc with LoggerMixin.'
          },
          {
            q: 'How do you consume an asynchronous Stream<int> cleanly in an async Dart function?',
            opts: ['await for (final val in stream)', 'for (final val in await stream)', 'stream.get()', 'Future.sync(stream)'],
            ans: 0,
            exp: 'await for handles emitted values sequentially until stream completes.'
          },
          {
            q: 'Which StreamController type supports multiple active listeners simultaneously?',
            opts: ['StreamController.broadcast()', 'StreamController.single()', 'Future.wait()', 'Isolate.spawn()'],
            ans: 0,
            exp: 'Single-subscription streams throw if listened twice; broadcast streams allow multi-subscribers.'
          }
        ])
      }
    },
    extraModules: [
      buildCompactModule(
        'dart-m2-deep',
        'Module 2: Collections, Generics, Isolates & JSON Serialization',
        'Master sound null safety, typed collections, extension methods, and Isolate concurrency.',
        'Dart',
        'flutter',
        [
          {
            id: 'dart-null-extensions',
            stepNumber: 3,
            title: 'Null Safety Operators (?, ??, !.) & Extensions',
            chapterTitle: 'Null Safety',
            subtopics: ['String? nullable', '?. and ??', 'extension on String'],
            shortSummary: 'Handle optional values safely and add utility methods to existing types.',
            difficulty: 'Beginner',
            explanation: [
              'Dart checks nullability at compile time so unnullable types cannot hold null.',
              'extension helpers let you add .capitalize() cleanly onto String without subclassing.'
            ],
            keyTakeaways: ['Prefer ?? defaults over force unwrap !', 'Use extensions instead of static StringUtils classes'],
            realWorldUse: 'Flutter theme helpers (context.colors), date formatters, and safe DTO parsing.',
            code: `extension CapExt on String {\n  String cap() => isEmpty ? this : this[0].toUpperCase() + substring(1);\n}\nvoid main() => print('dart'.cap());`,
            expectedOutput: `Dart`,
            mcqs: [
              {
                q: 'What does username ?? "Guest" evaluate to when username is null?',
                opts: ['"Guest"', 'null', 'Throws error', '""'],
                ans: 0,
                exp: '?? substitutes fallback when left operand is null.'
              },
              {
                q: 'Why is the null-assertion operator value! discouraged without prior checks?',
                opts: ['Throws a runtime TypeError if value turns out null', 'Allocates double heap', 'Disables AOT', 'Converts to dynamic'],
                ans: 0,
                exp: 'Reserve ! strictly when invariance guarantees non-null.'
              },
              {
                q: 'What does cascade notation (paint..color = blue..strokeWidth = 4) return?',
                opts: ['The original paint receiver object for fluent chained configuration', 'void', 'bool', 'A copy'],
                ans: 0,
                exp: 'Cascades mutably configure an instance cleanly in Dart.'
              }
            ]
          },
          {
            id: 'dart-generics-sealed',
            stepNumber: 4,
            title: 'Dart 3 Records, Sealed Classes & Exhaustive Switch',
            chapterTitle: 'Dart 3 Features',
            subtopics: ['sealed class', '(int, String) records', 'Exhaustive switch expression'],
            shortSummary: 'Use Dart 3 sealed states and pattern matching for compile-checked UI/API modeling.',
            difficulty: 'Intermediate',
            explanation: [
              'sealed classes restrict subtyping to the same library so switch checks all subclasses.',
              'Records return multiple strongly typed values like (int code, String body) without wrapper classes.'
            ],
            keyTakeaways: ['Model Loading/Data/Error with sealed class', 'Destructure records concisely'],
            realWorldUse: 'BLoC states, Riverpod async results, and API response tuples.',
            code: `sealed class Res {}\nclass Ok extends Res { final int v; Ok(this.v); }\nString msg(Res r) => switch (r) { Ok(v: var n) => 'v=$n' };`,
            expectedOutput: `v=200`,
            mcqs: [
              {
                q: 'What benefit does sealed class UiState give inside a switch(state)?',
                opts: ['Compile error if any UiState subclass branch is missed', 'Serializes JSON automatically', 'Enables dynamic runtime inheritance anywhere', 'Makes constructors const always'],
                ans: 0,
                exp: 'Exhaustiveness eliminates missing-state bugs cleanly.'
              },
              {
                q: 'Are Dart 3 Records value types compared by fields?',
                opts: ['Yes, positional and named record fields compare structurally', 'No, reference equality only', 'Immutable classes only', 'JSON arrays'],
                ans: 0,
                exp: '(1, "a") == (1, "a") is true in Dart.'
              },
              {
                q: 'Which library converts JSON strings into Dart Maps via jsonDecode?',
                opts: ['dart:convert', 'dart:async', 'dart:io', 'dart:math'],
                ans: 0,
                exp: 'import "dart:convert"; provides jsonEncode and jsonDecode.'
              }
            ]
          },
          {
            id: 'dart-isolates-json',
            stepNumber: 5,
            title: 'Isolates (Isolate.run) & Heavy JSON Parsing',
            chapterTitle: 'Concurrency',
            subtopics: ['Single-threaded event loop', 'Isolate.run()', 'No shared mutable heap'],
            shortSummary: 'Offload CPU-heavy work off the UI isolate cleanly with Isolate.run().',
            difficulty: 'Intermediate',
            explanation: [
              'Dart threads are Isolates with independent memory heaps communicating via message ports.',
              'Isolate.run(() => heavyParse(raw)) keeps Flutter frames silky smooth at 60fps.'
            ],
            keyTakeaways: ['Use Future/async for I/O; use Isolate.run for heavy CPU parsing', 'No mutex deadlocks due to isolated heaps'],
            realWorldUse: 'Parsing huge JSON API payloads, image compression, and cryptography.',
            code: `import 'dart:isolate';\nFuture<int> compute() => Isolate.run(() => 6 * 7);`,
            expectedOutput: `42`,
            mcqs: [
              {
                q: 'When do you need Isolate.run() instead of regular async/await in Dart?',
                opts: ['CPU-bound heavy computation that would block the UI event loop', 'Simple HTTP requests', 'Button taps', 'Reading small local variables'],
                ans: 0,
                exp: 'async/await runs on the same isolate; heavy CPU work needs another Isolate.'
              },
              {
                q: 'Can two Dart Isolates mutate the same Map instance in memory directly?',
                opts: ['No, Isolates share zero mutable memory and pass messages via Ports', 'Yes using mutexes', 'Yes via global static', 'Only inside compute()'],
                ans: 0,
                exp: 'Isolated heaps eliminate shared-memory data races cleanly.'
              },
              {
                q: 'What happens to a Future awaiting Isolate.run()?',
                opts: ['Resolves with the return value cleanly once the spawned isolate finishes', 'Never completes', 'Blocks main isolate synchronously', 'Writes SQLite'],
                ans: 0,
                exp: 'Isolate.run cleans up the worker isolate automatically upon returning.'
              }
            ]
          },
          {
            id: 'dart-packages-testing',
            stepNumber: 6,
            title: 'pubspec.yaml Dependencies & dart test Unit Tests',
            chapterTitle: 'Packages & QA',
            subtopics: ['pubspec.yaml', 'test() & expect()', 'Semantic versions'],
            shortSummary: 'Manage Dart packages via pub.dev and write fast unit tests using package:test.',
            difficulty: 'Beginner',
            explanation: [
              'pubspec.yaml declares package dependencies, SDK constraints, and Flutter assets.',
              'Expect assertions verify behavior cleanly via dart test.'
            ],
            keyTakeaways: ['Caret ^1.2.3 allows minor/patch updates safely', 'Commit pubspec.lock on apps'],
            realWorldUse: 'CI pipelines, pure Dart business logic verification, and package publishing.',
            code: `import 'package:test/test.dart';\nvoid main() => test('adds', () => expect(2 + 3, equals(5)));`,
            expectedOutput: `All tests passed!`,
            mcqs: [
              {
                q: 'In pubspec.yaml, where do test-only packages like mocktail belong?',
                opts: ['dev_dependencies', 'dependencies', 'assets', 'flutter'],
                ans: 0,
                exp: 'dev_dependencies are omitted from production release builds.'
              },
              {
                q: 'What does http: ^1.2.0 allow?',
                opts: ['>= 1.2.0 and < 2.0.0', 'Only 1.2.0 exact', '>= 2.0.0', 'Any alpha'],
                ans: 0,
                exp: 'Caret syntax follows semantic non-breaking constraints.'
              },
              {
                q: 'Which command fetches dependencies declared in pubspec.yaml?',
                opts: ['dart pub get', 'dart compile exe', 'flutter doctor', 'pub push'],
                ans: 0,
                exp: 'dart pub get resolves and writes .dart_tool/package_config.json.'
              }
            ]
          }
        ]
      )
    ],
    projects: [
      {
        id: 'dart-proj-cli',
        title: 'Dart 3 Null-Safe Expense CLI',
        difficulty: 'Beginner',
        overview: 'Aggregate typed transactions cleanly using Records, List methods, and Null Safety.',
        objectives: ['Model records/classes cleanly', 'Filter & sum expenses'],
        requiredConcepts: ['Null Safety', 'Collections', 'Functions'],
        steps: ['Define record/list of expenses', 'Filter positive values', 'Print formatted total'],
        sourceCode: `void main() {\n  final items = [(name: 'Host', cost: 12), (name: 'DNS', cost: 8)];\n  final total = items.fold(0, (s, x) => s + x.cost);\n  print('Total: \\$$total');\n}`,
        expectedResult: 'Total: $20',
        explanation: 'Named records make lightweight tabular transformations expressive without boilerplate.',
        extensions: ['Add CSV file export via dart:io', 'Write dart test assertions'],
        languageLabel: 'Dart'
      }
    ]
  },

  swift: {
    lessonPatches: {
      'swift-hello': {
        assessments: buildAssessments('swift-hi', [
          {
            q: 'Which Swift keyword declares an immutable constant value?',
            opts: ['let', 'var', 'final', 'const'],
            ans: 0,
            exp: 'Prefer let by default and use var only when mutation is needed.'
          },
          {
            q: 'What does String? represent in Swift?',
            opts: ['An Optional String holding either .some(String) or .none (nil)', 'Implicit pointer', 'Reference type', 'Unsafe string'],
            ans: 0,
            exp: 'Optionals force safe unwrapping cleanly.'
          },
          {
            q: 'How is string interpolation written in Swift?',
            opts: ['"Hello, \\(name)"', '"Hello, ${name}"', '"Hello, $name"', 'f"Hello, {name}"'],
            ans: 0,
            exp: '\\(...) evaluates Swift expressions inside string literals.'
          }
        ])
      },
      'swift-guard': {
        assessments: buildAssessments('swift-grd', [
          {
            q: 'Why does Swift favor guard let over deeply nested if let blocks?',
            opts: ['Unwrapped variable stays in outer scope cleanly and enforces early return on failure', 'guard compiles faster assembly', 'if let fails on strings', 'guard ignores nil'],
            ans: 0,
            exp: 'Happy path stays flat at top indentation level.'
          },
          {
            q: 'What MUST the else branch of a Swift guard statement do?',
            opts: ['Exit current scope (return, throw, break, continue, or fatalError)', 'Return nil optionally', 'Continue downwards', 'Assign default automatically'],
            ans: 0,
            exp: 'Compiler guarantees control never falls past a failed guard.'
          },
          {
            q: 'What does a ?? b (nil-coalescing operator) evaluate to?',
            opts: ['Unwrapped a if non-nil, otherwise default b', 'Always b', 'Optional<T>', 'Boolean'],
            ans: 0,
            exp: 'Short-circuits evaluation of b when a contains a value.'
          }
        ])
      },
      'swift-struct-prod': {
        assessments: buildAssessments('swift-str', [
          {
            q: 'How do Swift structs differ fundamentally from classes?',
            opts: ['Structs are stack/value types copied on assignment; classes are heap reference types using ARC', 'Structs support inheritance chains', 'Classes cannot have methods', 'Identical'],
            ans: 0,
            exp: 'Swift prefers value-semantic structs for predictable state.'
          },
          {
            q: 'When modifying a struct property inside its own method, what keyword MUST decorate func?',
            opts: ['mutating', 'mutable', 'override', 'inout'],
            ans: 0,
            exp: 'mutating signals copy-on-write mutation permissions clearly.'
          },
          {
            q: 'How does Swift Automatic Reference Counting (ARC) break strong reference cycles cleanly?',
            opts: ['Mark back-references/delegates weak or unowned', 'Run stop-the-world GC', 'Disable closures', 'Convert classes to actors'],
            ans: 0,
            exp: '[weak self] in escaping closures prevents retain cycle memory leaks.'
          }
        ])
      }
    },
    extraModules: [
      buildCompactModule(
        'swift-m2-deep',
        'Module 2: Protocols, Closures, Error Handling & Async/Await',
        'Master protocol-oriented programming, throwing functions, Codable JSON, and Swift Concurrency.',
        'Swift',
        'simulated',
        [
          {
            id: 'swift-protocols-ext',
            stepNumber: 4,
            title: 'Protocols, Extensions & Default Implementations',
            chapterTitle: 'Protocol-Oriented Swift',
            subtopics: ['protocol contract', 'extension default body', 'Codable'],
            shortSummary: 'Compose shared capabilities cleanly across structs and classes using Swift protocols.',
            difficulty: 'Intermediate',
            explanation: [
              'Unlike class inheritance, structs and enums can conform to multiple protocols freely.',
              'Protocol extensions supply shared default behavior to every conforming type automatically.'
            ],
            keyTakeaways: ['Conforming to Codable auto-synthesizes JSON serialization', 'Favor protocols over deep base classes'],
            realWorldUse: 'UIKit/SwiftUI delegates, API model decoding, and dependency mocks.',
            code: `protocol Greetable { var name: String { get } }\nextension Greetable { func hi() -> String { "Hi \\(name)" } }\nstruct Dev: Greetable { let name: String }\nprint(Dev(name: "Swift").hi())`,
            expectedOutput: `Hi Swift`,
            mcqs: [
              {
                q: 'Which protocol enables automatic JSON encoding and decoding via JSONDecoder/JSONEncoder?',
                opts: ['Codable', 'Equatable', 'Hashable', 'Identifiable'],
                ans: 0,
                exp: 'Codable combines Encodable & Decodable with compiler-synthesized keys.'
              },
              {
                q: 'Can Swift structs conform to protocols?',
                opts: ['Yes, structs, classes, and enums all conform to protocols', 'Classes only', 'Actors only', 'Enums cannot'],
                ans: 0,
                exp: 'Swift is famously protocol-oriented.'
              },
              {
                q: 'What does Identifiable require on SwiftUI list row models?',
                opts: ['A stable var id property', 'Codable keys', 'Class inheritance', 'UIView wrapper'],
                ans: 0,
                exp: 'SwiftUI List and ForEach track row identity via id.'
              }
            ]
          },
          {
            id: 'swift-errors-closures',
            stepNumber: 5,
            title: 'Closures, [weak self] & do/try/catch Errors',
            chapterTitle: 'Closures & Safety',
            subtopics: ['Trailing closures', 'do / try / catch', 'Typed Error enums'],
            shortSummary: 'Write expressive trailing closures without retain cycles and propagate typed Errors cleanly.',
            difficulty: 'Intermediate',
            explanation: [
              'Swift functions signal recoverable errors via throws and callers invoke try inside do/catch or try?.',
              'Capturing [weak self] inside escaping async callbacks prevents memory leaks.'
            ],
            keyTakeaways: ['Define domain errors as Error-conforming enums', 'Guard [weak self] in escaping closures'],
            realWorldUse: 'Networking callbacks, URLSession errors, and disk validation.',
            code: `let nums = [1, 2, 3, 4]\nlet evens = nums.filter { $0 % 2 == 0 }\nprint(evens)`,
            expectedOutput: `[2, 4]`,
            mcqs: [
              {
                q: 'What does try? fetchData() return when fetchData throws an error?',
                opts: ['nil cleanly as an Optional', 'Crashes the app', 'Re-throws automatically', 'Retries 3 times'],
                ans: 0,
                exp: 'try? converts throwing failure into nil; try! crashes if thrown.'
              },
              {
                q: 'Why capture [weak self] inside an escaping network callback closure?',
                opts: ['Prevents self and the closure keeping strong references to each other forever (retain cycle)', 'Speeds CPU threads', 'Enables mutating structs', 'Hides self parameter'],
                ans: 0,
                exp: 'ARC frees self once view/controller dismisses safely.'
              },
              {
                q: 'In Swift closures, what does shorthand $0 refer to?',
                opts: ['The first closure parameter', 'Exit code', 'Null pointer', 'Index 0 globally'],
                ans: 0,
                exp: 'Implicit positional shorthands $0, $1 keep inline map/filter concise.'
              }
            ]
          },
          {
            id: 'swift-async-actors',
            stepNumber: 6,
            title: 'Swift Concurrency: async/await, Task & Actors',
            chapterTitle: 'Concurrency',
            subtopics: ['async throws', '@MainActor', 'actor state isolation'],
            shortSummary: 'Eliminate nested callback pyramids with structured concurrency and thread-safe Actors.',
            difficulty: 'Intermediate',
            explanation: [
              'Actors isolate mutable state automatically so concurrent reads/writes never create data races.',
              '@MainActor dispatches UI updates safely onto the main thread.'
            ],
            keyTakeaways: ['Annotate UI state classes @MainActor', 'Prefer async/await over nested completion handlers'],
            realWorldUse: 'Modern iOS networking layers, SwiftUI Observable view models, and background sync.',
            code: `func loadScore() async -> Int { 98 }\n// await loadScore() yields cleanly until resolved`,
            expectedOutput: `98`,
            mcqs: [
              {
                q: 'What problem do Swift actors solve directly?',
                opts: ['Protect shared mutable state from concurrent data races via compiler-enforced isolation', 'Replace structs in arrays', 'Draw Metal shaders', 'Eliminate JSON parsing'],
                ans: 0,
                exp: 'Cross-actor property access requires await safely.'
              },
              {
                q: 'What does @MainActor guarantee when updating SwiftUI @Published properties?',
                opts: ['UI mutations execute safely on the main UI thread', 'Runs on background GPU', 'Auto-saves UserDefaults', 'Skips layout passes'],
                ans: 0,
                exp: 'UIKit/AppKit/SwiftUI require UI updates on the main thread.'
              },
              {
                q: 'How do you await two independent async calls concurrently in Swift?',
                opts: ['async let a = fetchA(); async let b = fetchB(); return await (a, b)', 'await fetchA(); await fetchB();', 'DispatchSync', 'Thread.sleep'],
                ans: 0,
                exp: 'async let starts child tasks in parallel without blocking sequentially.'
              }
            ]
          }
        ]
      )
    ],
    projects: [
      {
        id: 'swift-proj-codable',
        title: 'Codable API Response Decoder & Validator',
        difficulty: 'Intermediate',
        overview: 'Decode nested JSON safely into immutable Swift structs using Codable and guard let.',
        objectives: ['Define Codable struct', 'Validate fields with guard'],
        requiredConcepts: ['Struct', 'Codable', 'Guard Let'],
        steps: ['Declare CourseCodable struct', 'Validate title non-empty', 'Print summary cleanly'],
        sourceCode: `struct Topic: Codable { let id: Int; let title: String }\nlet t = Topic(id: 1, title: "Optionals")\nprint("\\(t.id): \\(t.title)")`,
        expectedResult: '1: Optionals',
        explanation: 'Value-type Codable models eliminate manual dictionary casting across iOS API layers.',
        extensions: ['Add URLSession async await fetch', 'Wrap inside ViewModel @MainActor'],
        languageLabel: 'Swift'
      }
    ]
  },

  kotlin: {
    lessonPatches: {
      'kt-hello': {
        assessments: buildAssessments('kt-hi', [
          {
            q: 'How does val differ from var in Kotlin?',
            opts: ['val is read-only reference; var is reassignable', 'val compiles only constants like const val', 'var is immutable', 'No difference'],
            ans: 0,
            exp: 'Prefer val cleanly everywhere mutability isn’t required.'
          },
          {
            q: 'What does data class User(val id: Int, val name: String) auto-generate?',
            opts: ['equals(), hashCode(), toString(), copy(), and componentN()', 'Database SQL table', 'REST endpoint', 'Protected getters only'],
            ans: 0,
            exp: 'Data classes remove Java boilerplate POJO methods cleanly.'
          },
          {
            q: 'Are Kotlin types nullable or non-null by default?',
            opts: ['Non-null unless explicitly declared with ? (e.g., String?)', 'Nullable by default', 'Optional wrapper class', 'Null crashes disabled'],
            ans: 0,
            exp: 'Compile-time null safety prevents most NPEs.'
          }
        ])
      },
      'kt-null-safety': {
        assessments: buildAssessments('kt-null', [
          {
            q: 'What does name?.length ?: 0 do in Kotlin?',
            opts: ['Returns name.length safely or falls back to 0 via Elvis operator if name is null', 'Throws NPE', 'Casts to Int?', 'Clears string'],
            ans: 0,
            exp: '?. safe call pairs cleanly with ?: Elvis fallback.'
          },
          {
            q: 'Why is the !! operator discouraged outside unit tests or proven invariants?',
            opts: ['Forces NullPointerException if receiver is null', 'Slows JVM bytecode', 'Makes variable var', 'Disables coroutines'],
            ans: 0,
            exp: 'Prefer ?., ?:, or let blocks for safe null unwrapping.'
          },
          {
            q: 'What happens inside if (str != null) { println(str.length) } in Kotlin?',
            opts: ['Smart cast promotes str to non-null String inside the block automatically', 'Still needs str!!', 'Fails compile', 'Clones str'],
            ans: 0,
            exp: 'Kotlin compiler smart-casts immutable val variables after null/type checks.'
          }
        ])
      },
      'kt-sealed-prod': {
        assessments: buildAssessments('kt-sld', [
          {
            q: 'Why are sealed interface / sealed class hierarchies ideal for UiState?',
            opts: ['when(state) forces exhaustive handling of Loading, Success, Error at compile time', 'Uses reflection faster', 'Runs on UI thread automatically', 'Compresses APK'],
            ans: 0,
            exp: 'Adding a new state flags every unhandled UI branch immediately.'
          },
          {
            q: 'What does user.copy(name = "New") on a Kotlin data class create?',
            opts: ['A shallow modified copy preserving all unchanged properties', 'Mutates original user in place', 'Deep clones network sockets', 'Throws UnsupportedOperation'],
            ans: 0,
            exp: 'Clean immutable state updates inside ViewModels/Compose.'
          },
          {
            q: 'When should you prefer object Loading : UiState instead of a class?',
            opts: ['When a state holds no per-instance data (singleton marker)', 'When it holds an error string', 'When serialized to SQL', 'Never'],
            ans: 0,
            exp: 'Singletons reuse one shared instance cleanly.'
          }
        ])
      }
    },
    extraModules: [
      buildCompactModule(
        'kt-m2-deep',
        'Module 2: Collections, Extension Functions, Scope Functions & Coroutines',
        'Write expressive Kotlin with sequences, extension functions, let/apply, and suspend coroutines.',
        'Kotlin',
        'simulated',
        [
          {
            id: 'kt-collections-ext',
            stepNumber: 4,
            title: 'Immutable Collections, Extension Functions & Lambdas',
            chapterTitle: 'Idiomatic Kotlin',
            subtopics: ['listOf vs mutableListOf', 'fun String.slug()', 'map / filter / groupBy'],
            shortSummary: 'Transform collections cleanly without mutating shared lists and extend existing types.',
            difficulty: 'Beginner',
            explanation: [
              'Kotlin distinguishes read-only List from MutableList interfaces cleanly.',
              'Single-lambda trailing syntax lets .filter { it > 0 } stay concise.'
            ],
            keyTakeaways: ['Expose List in public APIs even if backed privately by MutableList', 'Use extension functions to reduce helper classes'],
            realWorldUse: 'Android adapters, Ktor API filters, and domain transformers.',
            code: `fun String.shout() = uppercase() + "!"\nfun main() = println(listOf("kt", "dev").map { it.shout() })`,
            expectedOutput: `[KT!, DEV!]`,
            mcqs: [
              {
                q: 'What does listOf(1, 2, 3) return in Kotlin?',
                opts: ['Read-only List interface without add/remove mutators', 'Mutable ArrayList exposed for writes', 'Fixed JS array', 'Set'],
                ans: 0,
                exp: 'Use mutableListOf() when mutation is genuinely needed.'
              },
              {
                q: 'Inside { it > 5 }, what does implicit keyword it represent?',
                opts: ['Single parameter of a lambda expression', 'Global scope', 'Iterator object', 'Null check'],
                ans: 0,
                exp: 'it defaults to the sole argument name when omitted.'
              },
              {
                q: 'When transforming huge datasets with chained filter + map, what avoids intermediate lists?',
                opts: ['.asSequence()', '.toList()', '.forEach()', '.copy()'],
                ans: 0,
                exp: 'Sequences evaluate lazily element-by-element like Java Streams.'
              }
            ]
          },
          {
            id: 'kt-scope-functions',
            stepNumber: 5,
            title: 'Scope Functions: let, apply, also, with & run',
            chapterTitle: 'Scope Idioms',
            subtopics: ['nullable?.let { }', 'obj.apply { } builder', 'also { log(it) }'],
            shortSummary: 'Pick the right Kotlin scope function based on receiver (this vs it) and return value.',
            difficulty: 'Elementary',
            explanation: [
              'obj.apply { prop = 1 } uses this and returns obj — ideal for object configuration.',
              'nullable?.let { nonNull -> ... } executes cleanly only when non-null and returns lambda result.'
            ],
            keyTakeaways: ['Use apply to initialize objects', 'Use let for null-checked transformations'],
            realWorldUse: 'Intent extras configuration, Retrofit builders, and nullable mapping.',
            code: `val name: String? = "Kotlin"\nval upper = name?.let { it.uppercase() } ?: "EMPTY"\nprintln(upper)`,
            expectedOutput: `KOTLIN`,
            mcqs: [
              {
                q: 'Which scope function configures an object via `this` and returns the receiver object itself?',
                opts: ['apply', 'let', 'run', 'with'],
                ans: 0,
                exp: 'apply initializes properties cleanly and returns the configured object.'
              },
              {
                q: 'What idiom safely runs a block only when nullable user != null?',
                opts: ['user?.let { use(it) }', 'user!!.apply { }', 'with(user) { }', 'also(user)'],
                ans: 0,
                exp: 'Safe-call ?. plus let skips block when user is null.'
              },
              {
                q: 'Which scope function is ideal for side-effect logging mid-chain without altering return value?',
                opts: ['also', 'map', 'let', 'run'],
                ans: 0,
                exp: 'also accesses `it` and returns the context object unchanged.'
              }
            ]
          },
          {
            id: 'kt-coroutines-flow',
            stepNumber: 6,
            title: 'Coroutines, suspend Functions & Dispatchers',
            chapterTitle: 'Structured Concurrency',
            subtopics: ['suspend fun', 'viewModelScope.launch', 'withContext(Dispatchers.IO)', 'StateFlow'],
            shortSummary: 'Run asynchronous network/DB work off the Main thread without callback hell.',
            difficulty: 'Intermediate',
            explanation: [
              'Structured concurrency scopes coroutines to lifecycle owners (viewModelScope) so leaving a screen cancels work automatically.',
              'withContext(Dispatchers.IO) offloads blocking I/O and returns results cleanly to Main.'
            ],
            keyTakeaways: ['Never use GlobalScope in production UI code', 'Switch heavy CPU work to Dispatchers.Default'],
            realWorldUse: 'Retrofit suspend calls, Room DB Flows, and Jetpack Compose collectAsState().',
            code: `suspend fun fetchTag(): String = "coroutine-ok"\n// Inside coroutine scope: val tag = fetchTag()`,
            expectedOutput: `coroutine-ok`,
            mcqs: [
              {
                q: 'Why does withContext(Dispatchers.IO) stay safe to call inside Main-thread ViewModel coroutines?',
                opts: ['Suspends caller cleanly, executes block on IO thread pool, and resumes on original dispatcher', 'Blocks UI thread until done', 'Drops exceptions silently', 'Restarts JVM'],
                ans: 0,
                exp: 'Coroutines suspend without blocking OS UI threads.'
              },
              {
                q: 'Why avoid GlobalScope.launch inside an Activity or Fragment?',
                opts: ['Runs detached from screen lifecycle causing memory leaks and crashes after close', 'Compiles slower', 'Forbids suspend functions', 'Single threaded'],
                ans: 0,
                exp: 'Always bind coroutines to viewModelScope or lifecycleScope.'
              },
              {
                q: 'Which hot reactive stream replaces LiveData cleanly in modern Kotlin MVVM?',
                opts: ['StateFlow<UiState>', 'Sequence<T>', 'ArrayList<T>', 'ThreadLocal'],
                ans: 0,
                exp: 'StateFlow always holds a current state value and integrates cleanly with Compose.'
              }
            ]
          }
        ]
      )
    ],
    projects: [
      {
        id: 'kt-proj-state',
        title: 'Sealed UiState Reducer in Kotlin',
        difficulty: 'Intermediate',
        overview: 'Model network loading/success/error states cleanly using sealed interfaces and exhaustive when.',
        objectives: ['Define sealed interface', 'Render exhaustive status messages'],
        requiredConcepts: ['Sealed Interface', 'Data Class', 'When Expression'],
        steps: ['Declare UiState hierarchy', 'Implement render(state)', 'Print handled output'],
        sourceCode: `sealed interface State { data class Ready(val msg: String): State; data object Empty: State }\nfun render(s: State) = when (s) { is State.Ready -> s.msg; State.Empty -> "None" }\nfun main() = println(render(State.Ready("200 OK")))`,
        expectedResult: '200 OK',
        explanation: 'Sealed hierarchies guarantee compile-time coverage of every possible screen state.',
        extensions: ['Wrap in MutableStateFlow', 'Test transitions with kotlinx-coroutines-test'],
        languageLabel: 'Kotlin'
      }
    ]
  },

  'react-native': {
    lessonPatches: {
      'rn-hello': {
        assessments: buildAssessments('rn-hi', [
          {
            q: 'Which React Native primitives replace HTML <div> and <p> natively on iOS/Android?',
            opts: ['<View> and <Text>', '<Container> and <Span>', '<Box> and <Label>', '<Div> and <Text>'],
            ans: 0,
            exp: 'All visible text in React Native MUST sit inside <Text>; layout containers use <View>.'
          },
          {
            q: 'What runtime crash happens if you place a plain string inside <View>hello</View> without <Text>?',
            opts: ['Invariant Violation: Text strings must be rendered within a <Text> component', 'Silently hides string', 'Renders gray box', 'Auto-wraps'],
            ans: 0,
            exp: 'Unlike Web DOM, native views require explicit Text primitives.'
          },
          {
            q: 'Which component prevents UI from colliding with iPhone notches or Android status bars?',
            opts: ['SafeAreaView', 'ScrollView', 'Modal', 'TouchableOpacity'],
            ans: 0,
            exp: 'SafeAreaView pads content safely inside physical device safe insets.'
          }
        ])
      },
      'rn-stylesheet': {
        assessments: buildAssessments('rn-ss', [
          {
            q: 'What is the default flexDirection of <View> in React Native compared to Web CSS Flexbox?',
            opts: ['column (Web defaults to row)', 'row', 'grid', 'block'],
            ans: 0,
            exp: 'Mobile screens stack vertically by default with flexDirection: "column".'
          },
          {
            q: 'What units do React Native StyleSheet numeric values like padding: 16 use?',
            opts: ['Density-independent pixels (dp), unitless numbers', 'CSS rem', 'Percentages only', 'em'],
            ans: 0,
            exp: 'Unitless numbers scale cleanly across Retina/xhdpi screens.'
          },
          {
            q: 'Why create styles via StyleSheet.create({...}) outside render?',
            opts: ['Validates style keys early and avoids recreating objects on every render', 'Injects global Tailwind classes', 'Compiles CSS files', 'Makes Views scrollable'],
            ans: 0,
            exp: 'Static style objects preserve referential equality cleanly.'
          }
        ])
      },
      'rn-usestate': {
        assessments: buildAssessments('rn-use', [
          {
            q: 'Which React Native touchable component is recommended in modern code for press ripples, hitSlop & pressed feedback?',
            opts: ['Pressable', 'div onClick', 'Anchor', 'Button only'],
            ans: 0,
            exp: 'Pressable exposes style={({ pressed }) => ...} and extensible hitSlop.'
          },
          {
            q: 'Why use setCount(c => c + 1) inside a Pressable onPress handler?',
            opts: ['Reads latest queued state safely across rapid taps', 'Runs natively without bridge', 'Persists AsyncStorage', 'Triggers vibration'],
            ans: 0,
            exp: 'Functional updates eliminate stale closure bugs.'
          },
          {
            q: 'Are CSS animations like hover states active on touch phones?',
            opts: ['No; mobile uses press/focus feedback via Pressable state callbacks instead of hover', 'Yes via :hover', 'Only on Android', 'Always'],
            ans: 0,
            exp: 'Touch devices respond to pressed states and Animated/Reanimated gestures.'
          }
        ])
      },
      'rn-flatlist': {
        assessments: buildAssessments('rn-fl', [
          {
            q: 'Why use <FlatList> instead of <ScrollView>{items.map(...)}</ScrollView> for feeds?',
            opts: ['FlatList virtualizes window items so offscreen rows stay unmounted saving RAM/CPU', 'ScrollView cannot scroll', 'FlatList auto-fetches REST', 'Map forbids keys'],
            ans: 0,
            exp: 'FlatList recycles memory windows for large lists smoothly.'
          },
          {
            q: 'Which two props are required by FlatList to render items?',
            opts: ['data and renderItem', 'items and template', 'rows and builder', 'list and component'],
            ans: 0,
            exp: 'Plus keyExtractor to assign unique keys per record.'
          },
          {
            q: 'How do you support pull-to-refresh natively inside FlatList?',
            opts: ['Pass refreshing (bool) and onRefresh callback', 'Wrap in Button', 'Use CSS pull', 'Use setInterval'],
            ans: 0,
            exp: 'Native RefreshControl activates cleanly via refreshing + onRefresh.'
          }
        ])
      },
      'rn-login': {
        assessments: buildAssessments('rn-log', [
          {
            q: 'Which TextInput prop fires whenever the user edits input text in React Native?',
            opts: ['onChangeText', 'onInput', 'onKeyPress only', 'onValue'],
            ans: 0,
            exp: 'onChangeText passes the string directly rather than a DOM event.'
          },
          {
            q: 'Which wrapper prevents the on-screen mobile keyboard from covering TextInput fields?',
            opts: ['KeyboardAvoidingView', 'SafeAreaView', 'FlatList', 'StatusBar'],
            ans: 0,
            exp: 'KeyboardAvoidingView adjusts padding/behavior when keyboard opens.'
          },
          {
            q: 'Which TextInput prop masks password entry on iOS & Android?',
            opts: ['secureTextEntry={true}', 'type="password"', 'obscure={true}', 'hidden'],
            ans: 0,
            exp: 'secureTextEntry hides typed characters.'
          }
        ])
      },
      'rn-rest-api': {
        assessments: buildAssessments('rn-api', [
          {
            q: 'What should you render cleanly while an async fetch inside useEffect is still pending?',
            opts: ['<ActivityIndicator /> loading state', 'Blank white View', 'Fake static data', 'Throw error'],
            ans: 0,
            exp: 'Distinct loading, error (with Retry button), and success UI improve UX.'
          },
          {
            q: 'Why prefer Platform.OS === "android" checks carefully over duplicating entire screens?',
            opts: ['Isolate tiny OS differences while sharing core UI logic', 'Platform breaks JS bundle', 'Android skips Views', 'iOS has no flex'],
            ans: 0,
            exp: 'Keep platform branches minimal and reusable.'
          },
          {
            q: 'Where should auth tokens be stored on device in production React Native apps?',
            opts: ['Encrypted storage (expo-secure-store / Keychain), NOT plain AsyncStorage', 'Hardcoded JS constant', 'Global object', 'URL params'],
            ans: 0,
            exp: 'AsyncStorage is unencrypted; use Keychain/Keystore wrappers for secrets.'
          }
        ])
      },
      'rn-cart-prod': {
        assessments: buildAssessments('rn-crt', [
          {
            q: 'Why store cart quantity mutations in useReducer or Zustand rather than 5 scattered useState calls?',
            opts: ['Centralizes transitions cleanly and guarantees consistent derived totals', 'Blocks Hermes engine', 'Avoids TypeScript', 'Requires native Swift'],
            ans: 0,
            exp: 'Predictable reducers simplify cart add/increment/remove logic.'
          },
          {
            q: 'What is Hermes in React Native?',
            opts: ['Open-source AOT bytecode JS engine optimizing startup time, memory, and bundle size', 'CSS grid preprocessor', 'iOS simulator tool', 'Database ORM'],
            ans: 0,
            exp: 'Hermes precompiles JS to bytecode reducing cold-start latency on phones.'
          },
          {
            q: 'Why wrap immutable list additions in [...cart, item] cleanly?',
            opts: ['Triggers React reconciliation cleanly without mutating previous state', 'Clears memory', 'Sorts keys alphabetically', 'Runs C++ bridge'],
            ans: 0,
            exp: 'Immutable updates keep React renders predictable.'
          }
        ])
      }
    },
    projects: [
      {
        id: 'react-native-proj-cart',
        title: 'Mobile Shopping Cart State & Pressable Counter',
        difficulty: 'Intermediate',
        overview: 'Manage mobile cart items immutably with live total derivation rendered inside View/Text/Pressable.',
        objectives: ['Add/increment cart quantities immutably', 'Format live cart subtotal for mobile UI'],
        requiredConcepts: ['useState', 'Pressable', 'FlatList', 'Immutable State'],
        steps: ['Represent cart items array', 'Increment item immutably', 'Derive formatted total cleanly'],
        sourceCode: `const cart = [{ name: 'Course', price: 20, qty: 2 }];\nconst total = cart.reduce((s, x) => s + x.price * x.qty, 0);\nconsole.log('Cart Total: $' + total);`,
        expectedResult: 'Cart Total: $40',
        explanation: 'Pure state reductions translate directly into predictable Flutter/React Native UI updates.',
        extensions: ['Persist cart cleanly via AsyncStorage', 'Add KeyboardAvoidingView promo code form'],
        languageLabel: 'JavaScript'
      }
    ]
  }
};

// Remaining compact complete tracks in Systems & Mobile:
// android, jetpack-compose, ios, swiftui, assembly, objective-c, perl, lua
const EXTRA_SYSTEMS_SPECS: Array<{
  id: string;
  patchId: string;
  patchMcqs: Array<{ q: string; opts: string[]; ans: number; exp: string }>;
  lang: string;
  runner: 'simulated' | 'js' | 'flutter';
  modTitle: string;
  modDesc: string;
  topics: Array<{
    id: string;
    step: number;
    title: string;
    chap: string;
    subs: string[];
    sum: string;
    diff: 'Beginner' | 'Elementary' | 'Intermediate' | 'Advanced';
    exp: [string, string];
    keys: [string, string];
    use: string;
    code: string;
    out: string;
    mcqs: Array<{ q: string; opts: string[]; ans: number; exp: string }>;
  }>;
  projectTitle: string;
  projectCode: string;
  projectOut: string;
}> = [
  {
    id: 'android',
    patchId: 'and-mvvm-lifecycle',
    patchMcqs: [
      {
        q: 'Why does Android ViewModel survive configuration changes like screen rotation?',
        opts: ['ViewModelStore retains it across Activity destroy/recreate cycles', 'Saved in SharedPreferences', 'Static global singleton', 'Blocked UI'],
        ans: 0,
        exp: 'Activities recreate on rotation, while ViewModels persist until genuinely finished.'
      },
      {
        q: 'Which collection tool safely exposes Fragment Flows without leaking while UI is backgrounded?',
        opts: ['repeatOnLifecycle(Lifecycle.State.STARTED)', 'GlobalScope.launch', 'Thread.start()', 'onDestroy()'],
        ans: 0,
        exp: 'repeatOnLifecycle automatically pauses collection below STARTED.'
      },
      {
        q: 'What layer sits between ViewModel and Room/Retrofit in official Android App Architecture?',
        opts: ['Repository layer', 'BroadcastReceiver', 'Manifest XML', 'RecyclerView'],
        ans: 0,
        exp: 'Repositories mediate local cache and network data sources cleanly.'
      }
    ],
    lang: 'Kotlin',
    runner: 'simulated',
    modTitle: 'Module 2: Android Components, Room DB, Navigation & Permissions',
    modDesc: 'Master Intents, RecyclerView/DiffUtil, Room DAO persistence, Retrofit, and runtime permissions.',
    topics: [
      {
        id: 'and-activity-lifecycle',
        step: 2,
        title: 'Activity & Fragment Lifecycle Callbacks',
        chap: 'App Lifecycle',
        subs: ['onCreate / onStart / onResume', 'onPause / onStop / onDestroy', 'SavedStateHandle'],
        sum: 'Manage initialization, resource pause, and process-death survival cleanly.',
        diff: 'Beginner',
        exp: ['onCreate binds layout and observes state once; onStart/onStop handle foreground visibility.', 'SavedStateHandle preserves lightweight UI state across OS process death.'],
        keys: ['Never store Activity Context inside ViewModel (memory leak!)', 'Use SavedStateHandle for IDs/search text'],
        use: 'Every Android screen recovering gracefully from background memory kill.',
        code: `override fun onCreate(savedInstanceState: Bundle?) {\n  super.onCreate(savedInstanceState)\n  println("Activity created")\n}`,
        out: `Activity created`,
        mcqs: [
          { q: 'Why NEVER store an Activity or View reference directly inside a ViewModel?', opts: ['Outliving destroyed Activities on rotation leaks the entire Activity View hierarchy', 'Causes compile error', 'Blocks Room SQLite', 'Disables Dark Mode'], ans: 0, exp: 'ViewModels outlive rotated Activities cleanly via SavedStateHandle/Application only.' },
          { q: 'Which callback runs right when the screen leaves user focus partially (e.g. system dialog opens)?', opts: ['onPause()', 'onDestroy()', 'onRestart()', 'onAttach()'], ans: 0, exp: 'onPause runs immediately when losing focus.' },
          { q: 'What preserves ViewModel data if Android kills a backgrounded process for RAM?', opts: ['SavedStateHandle / onSaveInstanceState', 'Local RAM vars only', 'Toast message', 'Build.gradle'], ans: 0, exp: 'Process death wipes heap memory; SavedStateHandle persists Bundle state.' }
        ]
      },
      {
        id: 'and-intents-nav',
        step: 3,
        title: 'Explicit/Implicit Intents & Jetpack Navigation Graph',
        chap: 'Navigation',
        subs: ['Intent extras', 'Jetpack NavController', 'Safe Args'],
        sum: 'Navigate cleanly between screens with type-safe arguments and deep links.',
        diff: 'Elementary',
        exp: ['Explicit Intents target internal Activities/Services; Implicit Intents delegate actions like sharing text.', 'Jetpack Navigation manages Back Stack cleanly inside single-Activity apps.'],
        keys: ['Prefer single-Activity with Navigation Component', 'Always check resolveActivity before external implicit intents'],
        use: 'Multi-screen apps, Share sheets, and notification deep-links.',
        code: `val shareIntent = Intent(Intent.ACTION_SEND).apply {\n  type = "text/plain"\n  putExtra(Intent.EXTRA_TEXT, "Learn on CodePulse")\n}`,
        out: `Share intent ready`,
        mcqs: [
          { q: 'How does an Explicit Intent differ from an Implicit Intent?', opts: ['Explicit names target component class; Implicit declares an action (e.g., ACTION_VIEW) resolved by OS', 'Explicit opens browser only', 'Implicit skips permissions', 'No difference'], ans: 0, exp: 'Use Explicit inside your own app cleanly.' },
          { q: 'What benefits single-Activity architecture with Jetpack Navigation?', opts: ['Unified back stack, shared top/bottom bars, and deep-link consistency', 'Eliminates XML/Compose', 'Requires 0 Gradle deps', 'Forces dark mode'], ans: 0, exp: 'Single Activity reduces navigation state fragmentation.' },
          { q: 'Which file declares app permissions and exported entry Activities?', opts: ['AndroidManifest.xml', 'proguard-rules.pro', 'strings.xml', 'local.properties'], ans: 0, exp: 'OS inspects AndroidManifest for permissions, launcher Activity, and deep links.' }
        ]
      },
      {
        id: 'and-room-persistence',
        step: 4,
        title: 'Room Local Database (@Entity, @Dao, Flow)',
        chap: 'Persistence',
        subs: ['@Entity table', '@Dao suspend queries', 'Offline-first Flow'],
        sum: 'Store relational mobile data safely with compile-time checked SQL queries.',
        diff: 'Intermediate',
        exp: ['Room verifies every @Query SQL string against your schema at compile time.', 'Returning Flow<List<Note>> updates UI automatically whenever rows insert or delete.'],
        keys: ['Compile-time SQL verification catches typos before shipping', 'Use suspend for one-shot inserts/updates'],
        use: 'Offline caching, bookmarks, notes, and local tasks apps.',
        code: `@Dao interface NoteDao {\n  @Query("SELECT * FROM notes ORDER BY id DESC")\n  fun watchAll(): Flow<List<String>>\n}`,
        out: `Reactive Room DAO ready`,
        mcqs: [
          { q: 'What major advantage does Room offer over raw SQLiteOpenHelper?', opts: ['Verifies SQL queries and column types at compile time plus emits Kotlin Flows', 'Auto-syncs to Firebase', 'Eliminates tables', 'Runs on GPU'], ans: 0, exp: 'Prevents runtime SQL typo crashes.' },
          { q: 'Why run Room write/query operations via suspend or Dispatchers.IO?', opts: ['Room forbids blocking database I/O on the Main UI thread by default', 'Kotlin syntax requires it', 'SQLite uses floats only', 'Skips transactions'], ans: 0, exp: 'Disk I/O on Main causes ANR (Application Not Responding) freezes.' },
          { q: 'What happens if you bump @Database version cleanly with a schema change?', opts: ['Provide an explicit Migration to preserve user data without destructive wipe', 'Deletes Android OS', 'Recompiles APK twice', 'Auto-uploads data'], ans: 0, exp: 'Explicit Migrations keep user data safe across updates.' }
        ]
      },
      {
        id: 'and-retrofit-network',
        step: 5,
        title: 'Retrofit REST Networking & WorkManager Background Sync',
        chap: 'Networking & Sync',
        subs: ['Retrofit suspend endpoints', 'OkHttp interceptors', 'WorkManager constraints'],
        sum: 'Fetch API JSON cleanly and schedule battery-aware background syncs.',
        diff: 'Intermediate',
        exp: ['Retrofit maps annotated Kotlin interfaces onto OkHttp suspend calls cleanly.', 'WorkManager guarantees deferrable background jobs (e.g., upload when Wi-Fi + battery OK) survive reboots.'],
        keys: ['Use WorkManager for guaranteed background sync', 'Log/refresh auth tokens in OkHttp Interceptors'],
        use: 'REST clients, offline sync queues, and periodic telemetry.',
        code: `interface PulseApi {\n  @GET("tracks")\n  suspend fun getTracks(): List<String>\n}`,
        out: `Retrofit API interface compiled`,
        mcqs: [
          { q: 'When should Android developers choose WorkManager over a plain ViewModel coroutine?', opts: ['Work that MUST finish reliably even if user closes the app or reboots phone', 'Simple button animation', 'Sorting in-memory lists', 'Rendering RecyclerView'], ans: 0, exp: 'WorkManager persists constraints in SQLite cleanly.' },
          { q: 'What AndroidManifest permission is required for ANY app making HTTP requests?', opts: ['android.permission.INTERNET', 'CAMERA', 'ACCESS_FINE_LOCATION', 'WRITE_CONTACTS'], ans: 0, exp: 'INTERNET permission is install-time normal permission.' },
          { q: 'What OkHttp Interceptor pattern handles appending Bearer tokens cleanly?', opts: ['AuthInterceptor cloning request.newBuilder().addHeader("Authorization", ...)', 'Changing Manifest', 'Static string in Activity', 'Hardcoding in URL query'], ans: 0, exp: 'Interceptors centralize auth headers and 401 refresh across all endpoints.' }
        ]
      },
      {
        id: 'and-permissions-testing',
        step: 6,
        title: 'Runtime Permissions & Espresso / JUnit Testing',
        chap: 'Security & Testing',
        subs: ['ActivityResultContracts.RequestPermission', 'shouldShowRequestPermissionRationale', 'Unit & UI tests'],
        sum: 'Request sensitive camera/location permissions gracefully and test business logic fast.',
        diff: 'Intermediate',
        exp: ['Dangerous permissions (Camera, Location, Notifications 13+) require user runtime consent via Activity Result Contracts.', 'Keep domain logic pure Kotlin so JVM JUnit tests run in milliseconds without an emulator.'],
        keys: ['Explain WHY before re-prompting with rationale', 'Degrade gracefully if permission denied'],
        use: 'Camera scanners, maps, push notifications, and CI verification.',
        code: `// Modern permission launcher\nval granted = true // checked cleanly via ActivityResultContracts\nprintln("Permission state: $granted")`,
        out: `Permission state: true`,
        mcqs: [
          { q: 'What API replaces deprecated onRequestPermissionsResult overrides cleanly in AndroidX?', opts: ['registerForActivityResult(ActivityResultContracts.RequestPermission())', 'Thread.sleep()', 'BroadcastReceiver', 'StrictMode'], ans: 0, exp: 'Activity Result API provides type-safe permission callbacks.' },
          { q: 'Why keep business validation logic inside plain ViewModel/UseCase Kotlin rather than Activities?', opts: ['Fast JVM unit testing without launching slow Android emulators', 'Reduces colors', 'Skips Manifest', 'Required by APK'], ans: 0, exp: 'Local JVM tests execute 100x faster in CI.' },
          { q: 'What happens if a user permanently denies Camera permission ("Don’t ask again")?', opts: ['Prompt stays suppressed; guide user politely with an Intent to App Settings if feature clicked', 'Keep calling requestPermission loop', 'Crash app intentionally', 'OS grants later automatically'], ans: 0, exp: 'Never trap users in denied permission loops.' }
        ]
      }
    ],
    projectTitle: 'Offline-First Notes Sync Contract (Kotlin + Room)',
    projectCode: `data class NoteEntity(val id: Int, val text: String, val synced: Boolean = false)\nfun pending(list: List<NoteEntity>) = list.filter { !it.synced }.size\nfun main() = println(pending(listOf(NoteEntity(1,"Buy milk",true), NoteEntity(2,"Study DSA",false))))`,
    projectOut: `1`
  },
  {
    id: 'jetpack-compose',
    patchId: 'jc-state-hoisting',
    patchMcqs: [
      {
        q: 'What does State Hoisting accomplish in Jetpack Compose?',
        opts: ['Moves state up to caller, making the child composable stateless and easily reusable/testable', 'Forces global singletons', 'Stores data in SQLite', 'Disables animations'],
        ans: 0,
        exp: 'Pass `value` down and `(newValue) -> Unit` event callback up (UDF).'
      },
      {
        q: 'Why pair remember { mutableStateOf(...) } inside a @Composable?',
        opts: ['Retains state across recompositions instead of resetting to initial value on every frame', 'Saves across process death automatically', 'Creates ViewModel', 'Forces dark theme'],
        ans: 0,
        exp: 'Without remember, recomposing resets the variable cleanly back to default.'
      },
      {
        q: 'What does rememberSaveable add on top of plain remember?',
        opts: ['Survives screen rotation and process death via Bundle state saving', 'Syncs to cloud', 'Encrypts text', 'Replaces Room'],
        ans: 0,
        exp: 'Use rememberSaveable for UI state like active tab index or search queries.'
      }
    ],
    lang: 'Kotlin',
    runner: 'simulated',
    modTitle: 'Module 2: Layouts, Modifiers, LazyColumn, Effects & Navigation',
    modDesc: 'Master declarative Kotlin UI layouts, Modifier ordering, LazyColumn keys, LaunchedEffect, and Material 3.',
    topics: [
      {
        id: 'jc-layouts-modifiers',
        step: 2,
        title: 'Row, Column, Box & Modifier Chain Ordering',
        chap: 'Declarative UI',
        subs: ['Column / Row / Box', 'Modifier.padding vs clickable order', 'fillMaxWidth'],
        sum: 'Build responsive Compose layouts where Modifier chaining order shapes exact touch & border bounds.',
        diff: 'Beginner',
        exp: ['Unlike CSS props, Compose Modifiers execute sequentially outward-to-inward!', 'Putting .clickable before .padding makes padding clickable; putting .padding before .clickable shrinks touch area.'],
        keys: ['Modifier order matters!', 'Pass modifier: Modifier = Modifier as first optional param on reusable composables'],
        use: 'Material 3 cards, app bars, badges, and responsive buttons.',
        code: `@Composable fun Pill(text: String) {\n  Box(Modifier.padding(8.dp)) { Text(text) }\n}`,
        out: `Pill composable ready`,
        mcqs: [
          { q: 'Why does Modifier.padding(16.dp).background(Color.Blue) look different from .background(Color.Blue).padding(16.dp)?', opts: ['Modifiers wrap sequentially: first applies blue ONLY inside the outer margin; second paints blue INCLUDING padding area', 'Compiler reorders automatically', 'Padding fails before background', 'Identical'], ans: 0, exp: 'Sequential wrapping gives total precision without wrapper nested Views.' },
          { q: 'Which Compose container overlays children on top of each other (like Flutter Stack / CSS relative+absolute)?', opts: ['Box', 'Column', 'Row', 'Spacer'], ans: 0, exp: 'Box aligns stacked children via Alignment.* modifiers.' },
          { q: 'Best practice signature for custom public @Composables:', opts: ['Include modifier: Modifier = Modifier parameter so callers control external sizing/spacing', 'Hardcode fillMaxSize inside', 'Return View', 'Make private'], ans: 0, exp: 'Caller-supplied modifiers preserve reusability cleanly.' }
        ]
      },
      {
        id: 'jc-lazy-lists',
        step: 3,
        title: 'LazyColumn, Sticky Headers & Key Stability',
        chap: 'Lists & Grids',
        subs: ['LazyColumn items(key = ...)', 'LazyVerticalGrid', 'contentPadding'],
        sum: 'Render thousands of smooth scrollable cards lazily using stable item keys.',
        diff: 'Elementary',
        exp: ['LazyColumn only composes items currently visible in the viewport window.', 'Passing key = { it.id } preserves row state and enables animateItem placements during reorders.'],
        keys: ['Always specify unique item keys', 'Use contentPadding instead of outer padding so items scroll edge-to-edge'],
        use: 'Track catalogs, chat feeds, and searchable lesson directories.',
        code: `LazyColumn(contentPadding = PaddingValues(16.dp)) {\n  items(tracks, key = { it.id }) { t -> Text(t.name) }\n}`,
        out: `LazyColumn renders lazily`,
        mcqs: [
          { q: 'Why provide key = { item.id } inside LazyColumn items()?', opts: ['Compose tracks moved/inserted rows accurately preserving animations and local row state', 'Encrypts list data', 'Enables horizontal scroll', 'Adds dividers automatically'], ans: 0, exp: 'Stable keys match positional RecyclerView ViewHolder stability cleanly.' },
          { q: 'How does contentPadding differ from Modifier.padding() on a LazyColumn?', opts: ['contentPadding lets scrolled items pass visually under translucent bars while resting padded at top/bottom', 'Both are identical', 'contentPadding clips early', 'Modifier.padding scrolls smoother'], ans: 0, exp: 'Edges never clip abruptly when scrolling under top/bottom bars.' },
          { q: 'Which Compose container builds adaptive multi-column grids?', opts: ['LazyVerticalGrid', 'Column', 'FlowRow only', 'Box'], ans: 0, exp: 'Supports GridCells.Adaptive(180.dp) cleanly.' }
        ]
      },
      {
        id: 'jc-side-effects',
        step: 4,
        title: 'Side Effects: LaunchedEffect, DisposableEffect & derivedStateOf',
        chap: 'Effects & Performance',
        subs: ['LaunchedEffect(key)', 'DisposableEffect', 'derivedStateOf'],
        sum: 'Trigger coroutines safely once on key change and skip redundant recompositions during fast scroll.',
        diff: 'Intermediate',
        exp: ['Composable functions can run dozens of times per second during animations, so never launch coroutines directly in composition body.', 'derivedStateOf converts fast-changing inputs (e.g. firstVisibleItemIndex) into rare boolean flips cleanly.'],
        keys: ['Use rememberCoroutineScope() only inside click callbacks', 'Use LaunchedEffect for composition-driven async calls'],
        use: 'Snackbars, Scroll-to-top FAB visibility, and lifecycle listener cleanup.',
        code: `val showTopButton by remember { derivedStateOf { firstVisible > 2 } }\n// Only triggers recomposition when boolean flips!`,
        out: `Derived threshold state`,
        mcqs: [
          { q: 'When should you use rememberCoroutineScope() instead of LaunchedEffect?', opts: ['Inside user event callbacks like Button onClick { scope.launch { ... } }', 'Inside top-level composable body', 'Inside Room DAO', 'For theme colors'], ans: 0, exp: 'LaunchedEffect is for effects tied to composition keys; rememberCoroutineScope is for event callbacks.' },
          { q: 'What optimization does derivedStateOf { listState.firstVisibleItemIndex > 0 } achieve?', opts: ['Recomposes reading composables only when true/false flips rather than every pixel scrolled', 'Caches API responses', 'Disables touch events', 'Saves state to disk'], ans: 0, exp: 'Prevents high-frequency scroll recomposition jank.' },
          { q: 'Which effect guarantees cleanup via onDispose { ... } when keys change or composable leaves?', opts: ['DisposableEffect', 'LaunchedEffect', 'SideEffect', 'produceState'], ans: 0, exp: 'Ideal for registering/unregistering system broadcast listeners.' }
        ]
      },
      {
        id: 'jc-material3-themes',
        step: 5,
        title: 'MaterialTheme, ColorScheme, Dynamic Color & Previews',
        chap: 'Design System',
        subs: ['MaterialTheme.colorScheme', '@Preview', 'Dark & Light tokens'],
        sum: 'Theme Compose screens cleanly across dark mode and device sizes with @Preview.',
        diff: 'Beginner',
        exp: ['Always reference MaterialTheme.colorScheme.primary/surface instead of hardcoded hex values so Dark Mode flips automatically.', 'Annotate @Preview(uiMode = UI_MODE_NIGHT_YES) to inspect dark mode side by side in Android Studio.'],
        keys: ['Use semantic ColorScheme tokens, never hardcoded Color.Black', 'Keep Preview composables stateless'],
        use: 'Consistent app design systems and rapid multi-device UI previews.',
        code: `Text("CodePulse", color = MaterialTheme.colorScheme.primary,\n  style = MaterialTheme.typography.titleMedium)`,
        out: `Themed Material 3 text`,
        mcqs: [
          { q: 'Why reference MaterialTheme.colorScheme.onSurface instead of Color.Black?', opts: ['Automatically adapts contrast cleanly when user toggles system Dark Mode', 'Smaller APK size', 'Enables animations', 'Faster GPU shader'], ans: 0, exp: 'Semantic color roles switch automatically between light and dark palettes.' },
          { q: 'What constraint must a @Preview composable obey unless supplying defaults?', opts: ['Zero required un-defaulted parameters', 'Must launch Activity', 'Requires internet', 'Must be private'], ans: 0, exp: 'Studio instantiates Preview composables using parameter defaults or @PreviewParameter.' },
          { q: 'What Material 3 feature extracts wallpaper accent colors on Android 12+?', opts: ['dynamicLightColorScheme / dynamicDarkColorScheme', 'Material2 Colors', 'ThemeOverlay', 'Canvas.tint'], ans: 0, exp: 'Dynamic color harmonizes UI with user OS wallpaper.' }
        ]
      },
      {
        id: 'jc-navigation-testing',
        step: 6,
        title: 'Compose Navigation & Semantics Testing (ComposeTestRule)',
        chap: 'Navigation & Testing',
        subs: ['NavHost + composable()', 'collectAsStateWithLifecycle', 'onNodeWithText.performClick()'],
        sum: 'Wire multi-screen Compose routes and assert UI state declaratively with semantic tests.',
        diff: 'Intermediate',
        exp: ['collectAsStateWithLifecycle automatically pauses upstream Flows when screen goes to background.', 'Compose UI tests target semantic trees rather than fragile view IDs.'],
        keys: ['Use collectAsStateWithLifecycle instead of bare collectAsState on Android', 'Prefer typed route objects'],
        use: 'End-to-end Compose flows and automated regression testing.',
        code: `composeRule.onNodeWithText("Start Topic 1").performClick()\ncomposeRule.onNodeWithText("Topic 1").assertIsDisplayed()`,
        out: `Compose UI test passed`,
        mcqs: [
          { q: 'Why prefer collectAsStateWithLifecycle() over collectAsState() in Android ViewModel flows?', opts: ['Stops collecting flows when Activity/Fragment goes into background STOPPED state', 'Runs faster math', 'Serializes JSON', 'Persists state cleanly'], ans: 0, exp: 'Prevents wasting battery collecting location/socket flows while backgrounded.' },
          { q: 'In Compose UI testing, which modifier attaches explicit identifiers for ambiguous controls?', opts: ['Modifier.testTag("submit_btn")', 'android:id', 'key()', 'tag=""'], ans: 0, exp: 'Use onNodeWithTag("submit_btn") cleanly when text changes dynamically.' },
          { q: 'How does NavHost handle screen arguments cleanly in Navigation Compose?', opts: ['Type-safe @Serializable route classes or typed path args', 'Global mutable variables', 'Parcelable statics', 'Intent only'], ans: 0, exp: 'Type-safe routes eliminate manual string template parsing bugs.' }
        ]
      }
    ],
    projectTitle: 'Stateless + Hoisted Counter Card in Compose',
    projectCode: `@Composable fun CounterView(count: Int, onInc: () -> Unit) {\n  Button(onClick = onInc) { Text("Count: $count") }\n}`,
    projectOut: `Count: 0`
  }
];

// Compact complete definitions for remaining 10 tracks in this batch (`ios`, `swiftui`, `assembly`, `objective-c`, `perl`, `lua`, `php`, `ruby`? wait php/ruby are in Web! Yes, here: ios, swiftui, assembly, objective-c, perl, lua)
interface MiniTrackConfig {
  id: string;
  patchId: string;
  patchMcqs: Array<{ q: string; opts: string[]; ans: number; exp: string }>;
  lang: string;
  runner: 'simulated' | 'js' | 'html' | 'css' | 'sql' | 'flutter' | 'ts';
  topics: Array<{
    id: string;
    step: number;
    title: string;
    chap: string;
    subs: string[];
    sum: string;
    diff: 'Beginner' | 'Elementary' | 'Intermediate' | 'Advanced';
    exp: [string, string];
    keys: [string, string];
    use: string;
    code: string;
    out: string;
    mcqs: Array<{ q: string; opts: string[]; ans: number; exp: string }>;
  }>;
  projTitle: string;
  projCode: string;
  projOut: string;
}

const EXTRA_SYSTEMS_REST: MiniTrackConfig[] = [
  {
    id: 'ios',
    patchId: 'ios-codable-networking',
    patchMcqs: [
      { q: 'Why decode API responses cleanly using JSONDecoder().decode(MyModel.self, from: data)?', opts: ['Validates types safely and maps snake_case via keyDecodingStrategy', 'Skips HTTPS', 'Auto-saves CoreData', 'Blocks main thread'], ans: 0, exp: 'JSONDecoder fails loudly on mismatched schemas cleanly.' },
      { q: 'How do you marshal UI updates back onto Main Thread from URLSession callbacks cleanly?', opts: ['@MainActor or DispatchQueue.main.async', 'Task.sleep', 'UserDefaults.sync', 'ARC retain'], ans: 0, exp: 'UIKit/SwiftUI require Main Thread for view updates.' },
      { q: 'Which Apple tool signs and stores sensitive OAuth tokens securely on iOS?', opts: ['iOS Keychain Services', 'UserDefaults', 'Info.plist', 'Assets.xcassets'], ans: 0, exp: 'Never place auth tokens in unencrypted UserDefaults.' }
    ],
    lang: 'Swift',
    runner: 'simulated',
    topics: [
      {
        id: 'ios-app-lifecycle', step: 2, title: 'SceneDelegate, App Lifecycle & Safe Areas', chap: 'Foundation',
        subs: ['ScenePhase', 'safeAreaLayoutGuide', 'Auto Layout'], sum: 'Adapt iOS interfaces seamlessly across dynamic island, notch, and Split View scenes.', diff: 'Beginner',
        exp: ['Modern iOS apps manage window lifecycle through SceneDelegate or SwiftUI ScenePhase (active/inactive/background).', 'Safe Areas prevent controls from colliding with Home Indicator or Dynamic Island.'],
        keys: ['Save draft state on background transition', 'Always constrain views relative to safeAreaLayoutGuide'],
        use: 'Universal iPhone/iPad adaptive screens.', code: `// Respect safe area insets on iOS\nprint("Scene active -> SafeArea layout active")`, out: `Scene active -> SafeArea layout active`,
        mcqs: [
          { q: 'When should an iOS app flush unsaved user edits to disk?', opts: ['When transitioning to inactive / background ScenePhase', 'Only on terminate', 'Never', 'On touch down'], ans: 0, exp: 'iOS can suspend or evict backgrounded apps cleanly without calling terminate.' },
          { q: 'What layout guide keeps buttons clear of the rounded iPhone notch & bottom swipe bar?', opts: ['safeAreaLayoutGuide', 'frame.origin', 'window.bounds', 'UIStackView.zero'], ans: 0, exp: 'Respects hardware safe regions across all devices.' },
          { q: 'Which file declares camera/location usage privacy strings on iOS?', opts: ['Info.plist (NSCameraUsageDescription)', 'Package.swift', 'AppDelegate.swift', 'Podfile'], ans: 0, exp: 'iOS crashes immediately upon camera/location access without Info.plist usage descriptions.' }
        ]
      },
      {
        id: 'ios-mvvm-combine', step: 3, title: 'MVVM Architecture & Observable ViewModels', chap: 'Architecture',
        subs: ['Separation of UI and API state', '@Observable', 'Unit testing ViewModels'], sum: 'Keep ViewControllers/Views thin by isolating networking & validation inside ViewModels.', diff: 'Intermediate',
        exp: ['Thin Views observe ViewModel state without importing URLSession directly.', 'Protocol-abstracted API services let XCTest verify ViewModel behavior offline.'],
        keys: ['Inject API service protocol into ViewModel init', 'Keep ViewModel UIKit-free'],
        use: 'Scalable multi-screen iOS apps and CI unit tests.',
        code: `final class TrackVM {\n  private(set) var items = ["Swift", "SwiftUI"]\n  func count() -> Int { items.count }\n}\nprint(TrackVM().count())`, out: `2`,
        mcqs: [
          { q: 'Why keep UIKit/SwiftUI imports out of pure service/model layers?', opts: ['Enables fast platform-independent unit testing and cleaner dependencies', 'Required by App Store', 'Reduces colors', 'Disables ARC'], ans: 0, exp: 'Pure Swift business logic compiles and tests faster.' },
          { q: 'How do you inject a mock network layer into a ViewModel for XCTest?', opts: ['Pass a protocol parameter (e.g. service: APIServiceProtocol) in init()', 'Global singleton override', 'Network firewall', 'Plist edit'], ans: 0, exp: 'Constructor DI isolates unit tests deterministically.' },
          { q: 'Which XCTest method verifies a boolean invariant in iOS tests?', opts: ['XCTAssertTrue(condition)', 'assert.ok()', 'expect().toBe()', 'verify()'], ans: 0, exp: 'XCTAssert* assertions report exact line failures inside Xcode.' }
        ]
      },
      {
        id: 'ios-persistence-swiftdata', step: 4, title: 'UserDefaults, FileManager & SwiftData Persistence', chap: 'Storage',
        subs: ['UserDefaults for preferences', 'Documents directory', '@Model SwiftData'], sum: 'Pick the right iOS persistence store for settings, files, or structured graphs.', diff: 'Intermediate',
        exp: ['UserDefaults suits small flags (dark mode, onboarding flag) while SwiftData/CoreData manages relational models cleanly.', 'Large blobs belong in FileManager Caches/Documents directories rather than database rows.'],
        keys: ['Use UserDefaults only for lightweight prefs', 'Use Keychain for secrets/tokens'],
        use: 'Offline caches, bookmarks, and synced user state.',
        code: `UserDefaults.standard.set("dark", forKey: "theme")\nprint(UserDefaults.standard.string(forKey: "theme") ?? "light")`, out: `dark`,
        mcqs: [
          { q: 'Which storage option suits a lightweight "darkMode" toggle boolean cleanly?', opts: ['UserDefaults', 'Keychain', 'Metal buffer', 'SQLite BLOB'], ans: 0, exp: 'Keychain is for secrets; CoreData/SwiftData is for structured models.' },
          { q: 'Where should downloadable offline course PDFs be stored so iCloud skips bloating user backups if transient?', opts: ['FileManager CachesDirectory (with excludeFromBackup if needed)', 'Info.plist', 'Bundle.main', 'Clipboard'], ans: 0, exp: 'Bundle.main is read-only; Caches stores regenerable downloads cleanly.' },
          { q: 'What macro turns a Swift class into a persisted SwiftData schema?', opts: ['@Model', '@State', '@MainActor', '@Published'], ans: 0, exp: 'Introduced in iOS 17+ for concise Swift-native persistence.' }
        ]
      },
      {
        id: 'ios-accessibility-instruments', step: 5, title: 'VoiceOver Accessibility & Memory Leak Profiling (Instruments)', chap: 'Quality & Polish',
        subs: ['accessibilityLabel', 'Dynamic Type', 'Leaks & Allocations Instrument'], sum: 'Support VoiceOver, Dynamic Type scaling, and hunt ARC retain cycles.', diff: 'Intermediate',
        exp: ['Setting accessibilityLabel on icon buttons makes VoiceOver usable for blind learners.', 'Instruments -> Leaks detects retain cycles caused by un-weakened self closures.'],
        keys: ['Test Dynamic Type at Accessibility XXL text sizes', 'Inspect Memory Graph Debugger for cycles'],
        use: 'App Store accessibility compliance and 120Hz ProMotion smoothness.',
        code: `// Support scalable Dynamic Type cleanly\nprint("accessibilityLabel & DynamicType verified")`, out: `accessibilityLabel & DynamicType verified`,
        mcqs: [
          { q: 'Which Apple tool visually inspects object retain cycles inside Xcode?', opts: ['Debug Memory Graph / Instruments Leaks', 'CoreAnimation', 'Storyboard preview', 'Simulator Audio'], ans: 0, exp: 'Shows strong reference loops directly.' },
          { q: 'What does Dynamic Type enable for low-vision iOS users?', opts: ['Labels scale automatically with Settings -> Text Size using scaled UIFonts', 'Auto-rotates screen', 'Changes accent blue', 'Enables VoiceOver'], ans: 0, exp: 'Always allow labels line-wrapping rather than truncating clipped heights.' },
          { q: 'What accessibility attribute gives VoiceOver spoken context on an icon-only button?', opts: ['accessibilityLabel', 'tag', 'restorationId', 'tintColor'], ans: 0, exp: 'Essential when visible text is absent.' }
        ]
      },
      {
        id: 'ios-appstore-release', step: 6, title: 'Provisioning, TestFlight & App Store Submission Prep', chap: 'Release',
        subs: ['Bundle ID & Signing', 'TestFlight beta', 'Privacy Manifest'], sum: 'Package, beta-test, and ship release builds cleanly via Xcode Cloud & App Store Connect.', diff: 'Beginner',
        exp: ['Every iOS app uses a unique reverse-DNS Bundle Identifier signed by Apple certificates.', 'Privacy Manifests (PrivacyInfo.xcprivacy) declare any APIs/SDK tracking used.'],
        keys: ['Verify Release build configuration before submitting', 'Run TestFlight external betas with crash logs enabled'],
        use: 'Shipping production iOS binaries to users.',
        code: `// Bundle ID convention\nlet bundleId = "dev.codepulse.ios"\nprint(bundleId)`, out: `dev.codepulse.ios`,
        mcqs: [
          { q: 'Which service distributes pre-release iOS beta builds to up to 10,000 external testers?', opts: ['TestFlight', 'Simulator only', 'CocoaPods', 'AirDrop'], ans: 0, exp: 'TestFlight links directly to App Store Connect.' },
          { q: 'What uniquely identifies your app across Apple Developer Portal and App Store?', opts: ['Bundle Identifier (reverse DNS)', 'Project folder name', 'Git branch', 'Xcode version'], ans: 0, exp: 'Matches app provisioning profile cleanly.' },
          { q: 'What does Apple require regarding usage of UserDefaults or File timestamps APIs in third-party SDKs?', opts: ['Declared reasons inside PrivacyInfo.xcprivacy manifest', 'Disabling SSL', 'Removing SwiftUI', 'Hardcoding passwords'], ans: 0, exp: 'Required-reason APIs must document benign usage cleanly.' }
        ]
      }
    ],
    projTitle: 'iOS Track Decoder & Bookmark Store',
    projCode: `struct LessonDTO: Codable { let id: String; let title: String }\nlet item = LessonDTO(id: "ios-1", title: "Scene Lifecycle")\nprint(item.title)`,
    projOut: `Scene Lifecycle`
  },
  {
    id: 'swiftui',
    patchId: 'sui-state-view',
    patchMcqs: [
      { q: 'What property wrapper owns simple local value state inside a single SwiftUI View?', opts: ['@State', '@Binding', '@EnvironmentObject', '@AppStorage'], ans: 0, exp: 'Mark @State private var so parent views pass bindings via $count.' },
      { q: 'How does a child View mutate a @State toggle owned by its parent?', opts: ['Receive @Binding var isOn: Bool passed as $parentToggle', 'Declare another @State', 'Access parent directly', 'Re-instantiate parent'], ans: 0, exp: '$ creates a two-way Binding.' },
      { q: 'What happens automatically when an @State variable mutates in SwiftUI?', opts: ['SwiftUI invalidates dependent View body and diffs the updated UI subtree efficiently', 'Rebuilds entire app from main()', 'Writes disk synchronously', 'Clears navigation stack'], ans: 0, exp: 'Declarative diffing only updates changed nodes.' }
    ],
    lang: 'Swift',
    runner: 'simulated',
    topics: [
      {
        id: 'sui-stacks-modifiers', step: 2, title: 'VStack, HStack, ZStack & View Modifiers Order', chap: 'Layout',
        subs: ['VStack / HStack / ZStack', '.padding().background()', 'Spacer()'], sum: 'Compose adaptive Apple layouts fluently with directional stacks and clean modifier chains.', diff: 'Beginner',
        exp: ['SwiftUI stacks mirror Flutter Column/Row/Stack cleanly with declarative modifiers.', 'Modifiers return a new wrapped view wrapper, so .padding() before .background() differs visually from .background() before .padding().'],
        keys: ['Order modifiers logically: padding -> background -> cornerRadius', 'Use Spacer() to push siblings apart cleanly'],
        use: 'iOS dashboards, cards, and widgets.',
        code: `Text("SwiftUI").padding().background(Color.blue).foregroundStyle(.white)`, out: `Styled pill button`,
        mcqs: [
          { q: 'Which stack overlays views along the depth axis (back to front)?', opts: ['ZStack', 'VStack', 'HStack', 'LazyHGrid'], ans: 0, exp: 'ZStack layers views on top of each other.' },
          { q: 'What happens when placing .background(.blue) BEFORE .padding(16) vs AFTER .padding(16)?', opts: ['Before only colors tight text box; After includes the 16pt padding inside the blue area', 'No visual difference', 'Compiler error', 'Disables dark mode'], ans: 0, exp: 'Each modifier wraps everything accumulated above it.' },
          { q: 'What does Spacer() inside an HStack do?', opts: ['Expands along main horizontal axis pushing adjacent views apart', 'Adds fixed 8px', 'Creates divider line', 'Forces vertical layout'], ans: 0, exp: 'Distributes remaining flexible space cleanly.' }
        ]
      },
      {
        id: 'sui-list-navigation', step: 3, title: 'List, ForEach & NavigationStack Routing', chap: 'Navigation',
        subs: ['NavigationStack', 'NavigationLink(value:)', '.navigationDestination'], sum: 'Build performant scrollable lists and programmatic iOS navigation stacks.', diff: 'Elementary',
        exp: ['NavigationStack pairs NavigationLink(value:) with .navigationDestination(for:) cleanly for type-safe deep linking.', 'Lists automatically adapt grouped styling cleanly across iPhone, iPad, and macOS.'],
        keys: ['Conform models to Hashable & Identifiable for value navigation', 'Use LazyVStack inside ScrollView when needing custom styling without List chrome'],
        use: 'Catalog browsers, settings screens, and master-detail iPad split views.',
        code: `NavigationStack { List(tracks) { t in NavigationLink(t.name, value: t) } }`, out: `NavigationStack ready`,
        mcqs: [
          { q: 'What protocol allows ForEach(items) { ... } to omit explicit id: \\.self?', opts: ['Identifiable', 'Equatable', 'Comparable', 'Encodable'], ans: 0, exp: 'Identifiable guarantees each element exposes unique id.' },
          { q: 'Why does Apple recommend NavigationStack over deprecated NavigationView?', opts: ['Supports programmatic NavigationPath manipulation for clean deep links & pop-to-root', 'Simpler syntax only', 'Removes back button', 'Drops iPad support'], ans: 0, exp: 'NavigationPath array makes deep linking deterministic.' },
          { q: 'Which container lazily renders custom styled cards inside a ScrollView?', opts: ['LazyVStack', 'VStack', 'ZStack', 'Form'], ans: 0, exp: 'Eager VStack instantiates 1000 rows immediately; LazyVStack instantiates on scroll.' }
        ]
      },
      {
        id: 'sui-observable-env', step: 4, title: '@Observable Models, @Environment & Async .task', chap: 'State & Data',
        subs: ['@Observable macro', '.environment(store)', '.task async loading'], sum: 'Share clean reactive stores across view trees and run lifecycle-scoped async fetches.', diff: 'Intermediate',
        exp: ['.task { await vm.load() } launches an async task on appear AND cancels automatically if the user pops back before completion!', '@Observable tracks property reads with fine-grained precision.'],
        keys: ['Prefer .task over .onAppear { Task { ... } } for automatic cancellation', 'Use @Environment for shared auth/theme stores'],
        use: 'Authenticated dashboards and live API views.',
        code: `List(vm.items) { ... }.task { await vm.fetch() }`, out: `Auto-cancelled lifecycle task`,
        mcqs: [
          { q: 'What key lifecycle safety feature does SwiftUI .task { ... } provide automatically?', opts: ['Cancels the running async task automatically when the view disappears', 'Persists response to UserDefaults', 'Forces sync execution', 'Prevents previews'], ans: 0, exp: 'Structured concurrency cancellation avoids wasted network work.' },
          { q: 'How does @Environment propagate theme or auth managers cleanly down deep SwiftUI trees?', opts: ['Implicitly via environment injection without intermediate prop drilling', 'Global singleton static only', 'NotificationCenter', 'Disk file'], ans: 0, exp: 'Cleanly mirrors React Context / Flutter InheritedWidget.' },
          { q: 'What advantage does @Observable (Observation framework) bring over ObservableObject?', opts: ['Views re-evaluate ONLY when properties actually read inside body change', 'Uses Objective-C KVO only', 'Removes structs', 'Works on Android'], ans: 0, exp: 'Granular property observation reduces unnecessary SwiftUI body evaluations.' }
        ]
      },
      {
        id: 'sui-animations-gestures', step: 5, title: 'withAnimation, Matched Geometry & Gestures', chap: 'Animations',
        subs: ['withAnimation(.spring)', '.animation(_:value:)', 'DragGesture'], sum: 'Create physics-driven fluid transitions cleanly in lines of code.', diff: 'Intermediate',
        exp: ['withAnimation { expanded.toggle() } interpolates layout/opacity changes smoothly along spring curves.', 'Always scope .animation(..., value: trigger) to an explicit trigger value.'],
        keys: ['Use spring curves for natural physical feel', 'Respect accessibilityReduceMotion environment key'],
        use: 'Interactive progress rings, expandable cards, and swipe-to-dismiss.',
        code: `Button("Toggle") { withAnimation(.spring()) { expanded.toggle() } }`, out: `Spring animation toggle`,
        mcqs: [
          { q: 'Why specify value: inside .animation(.easeInOut, value: count)?', opts: ['Animates ONLY when count changes instead of accidentally animating unrelated layout shifts', 'Required for Color', 'Runs on background thread', 'Doubles FPS'], ans: 0, exp: 'Unscoped .animation() was deprecated due to unintended transition glitches.' },
          { q: 'Which @Environment key tells SwiftUI if user enabled Reduced Motion accessibility?', opts: ['\\.accessibilityReduceMotion', '\\.colorScheme', '\\.dismiss', '\\.locale'], ans: 0, exp: 'Fall back cleanly to simple crossfades when true.' },
          { q: 'What does @GestureState do during a DragGesture compared to @State?', opts: ['Automatically resets back to its initial value cleanly when gesture ends or cancels', 'Persists in AppStorage', 'Runs on GPU', 'Locks rotation'], ans: 0, exp: 'Prevents stuck mid-drag offsets cleanly.' }
        ]
      },
      {
        id: 'sui-forms-previews', step: 6, title: 'Forms, @AppStorage, ColorScheme & #Preview', chap: 'Polish & Shipping',
        subs: ['Form & Section', '@AppStorage persistence', '#Preview macro'], sum: 'Build native Settings forms persisted automatically and iterate rapidly with #Preview.', diff: 'Beginner',
        exp: ['@AppStorage("theme") binds directly to UserDefaults updating UI across views automatically.', 'Form renders native inset grouped iOS controls automatically.'],
        keys: ['Keep Forms accessible with clear Section headers', 'Bind @AppStorage cleanly for user preferences'],
        use: 'Settings screens, Onboarding, and Theme switchers.',
        code: `@AppStorage("isDark") private var isDark = false\nToggle("Dark Mode", isOn: $isDark)`, out: `Persisted Settings toggle`,
        mcqs: [
          { q: 'Where does @AppStorage("streak") store its value automatically?', opts: ['UserDefaults', 'iCloud Keychain', 'SwiftData SQLite', 'Memory heap only'], ans: 0, exp: 'Ideal for non-sensitive preferences synced cleanly with UI.' },
          { q: 'What macro introduced in Xcode 15 previews SwiftUI Views without boilerplate structs?', opts: ['#Preview { MyView() }', '@PreviewProvider', '@TestView', '#Inspect'], ans: 0, exp: '#Preview supports multiple named configurations concisely.' },
          { q: 'Which View container renders native grouped settings rows on iOS?', opts: ['Form { Section("Account") { ... } }', 'ZStack', 'Canvas', 'LazyHStack'], ans: 0, exp: 'Automatically styles toggles, pickers, and text fields natively.' }
        ]
      }
    ],
    projTitle: 'Interactive SwiftUI Practice Rep Counter',
    projCode: `struct RepCounter: View {\n  @State private var reps = 0\n  var body: some View { Button("Rep \\(reps)") { withAnimation { reps += 1 } } }\n}`,
    projOut: `Rep 0 -> 1 -> 2 -> 3`
  },
  {
    id: 'assembly',
    patchId: 'asm-registers-syscall',
    patchMcqs: [
      { q: 'On Linux x86-64 System V ABI, which register holds the syscall number before executing syscall?', opts: ['rax', 'rdi', 'rsp', 'rcx'], ans: 0, exp: 'rax selects syscall (e.g., 1 = sys_write, 60 = sys_exit); args go in rdi, rsi, rdx.' },
      { q: 'Which register always points to the current top of the hardware call stack?', opts: ['rsp (sp on ARM64)', 'rip', 'rbx', 'rax'], ans: 0, exp: 'push decrements rsp and writes; pop reads and increments rsp.' },
      { q: 'What does instruction pointer register rip hold?', opts: ['Address of the next machine instruction to execute', 'Heap size', 'Return exit code', 'Floating point flags'], ans: 0, exp: 'Jumps, calls, and returns mutate rip.' }
    ],
    lang: 'Assembly',
    runner: 'simulated',
    topics: [
      {
        id: 'asm-registers-alu', step: 2, title: 'General Registers, MOV, ADD & Flags Register', chap: 'CPU Architecture',
        subs: ['64/32/16/8-bit aliases (rax/eax/ax/al)', 'mov / add / sub', 'ZF & CF flags'], sum: 'Inspect data movement, arithmetic operations, and CPU condition flags (RFLAGS).', diff: 'Beginner',
        exp: ['Writing to 32-bit eax automatically zero-extends the upper 32 bits of rax cleanly on x86-64.', 'Arithmetic instructions update Zero Flag (ZF), Carry Flag (CF), and Sign Flag (SF).'],
        keys: ['xor eax, eax zeroes rax smaller & faster than mov rax, 0', 'Zeroing eax clears full 64-bit rax'],
        use: 'Compiler backend codegen, OS bootloaders, and reverse engineering.',
        code: `xor eax, eax\nadd eax, 10\nadd eax, 32  ; eax = 42`, out: `eax = 42`,
        mcqs: [
          { q: 'Why do optimizing compilers emit xor eax, eax instead of mov rax, 0?', opts: ['Shorter 2-byte encoding and breaks false CPU dependency chains', 'mov cannot accept 0', 'xor clears RAM too', 'Adds 1 to eax'], ans: 0, exp: 'Zeroing idioms recognize no prior register dependency.' },
          { q: 'Which RFLAGS bit becomes 1 when sub rax, rbx results in zero?', opts: ['ZF (Zero Flag)', 'CF', 'OF', 'DF'], ans: 0, exp: 'je/jz branch directly whenever ZF == 1.' },
          { q: 'Writing mov eax, 5 clears which bits of 64-bit rax?', opts: ['Upper 32 bits [63:32] are zeroed automatically', 'No upper bits change', 'Clears lower 8 only', 'Crashes in 64-bit mode'], ans: 0, exp: 'x86-64 zero-extends 32-bit destination writes.' }
        ]
      },
      {
        id: 'asm-cmp-branches', step: 3, title: 'Comparisons (cmp), Signed vs Unsigned Jumps & Loops', chap: 'Control Flow',
        subs: ['cmp a, b', 'je / jne / jl / jb', 'loop counter'], sum: 'Implement loops and branches accurately, distinguishing signed (jl/jg) from unsigned (jb/ja) jumps.', diff: 'Elementary',
        exp: ['cmp subtracts operands without storing the result, setting RFLAGS for subsequent jcc jumps.', 'Use jb/ja for unsigned pointers/lengths and jl/jg for signed two-s complement integers.'],
        keys: ['cmp sets flags via (left - right)', 'Signed uses jg/jl; Unsigned uses ja/jb'],
        use: 'Branch prediction tuning and bounds-check optimization.',
        code: `cmp eax, 10\njl is_small\n; executes when signed eax < 10`, out: `Branched if eax < 10`,
        mcqs: [
          { q: 'What is the critical difference between jl (jump less) and jb (jump below)?', opts: ['jl tests signed integers (SF != OF); jb tests unsigned integers (CF == 1)', 'Both are identical', 'jb is backwards only', 'jl ignores flags'], ans: 0, exp: 'Confusing signed/unsigned jumps causes classic integer-underflow security bugs.' },
          { q: 'Which instruction computes bitwise AND purely to set flags without overwriting operands?', opts: ['test rax, rax', 'mov rax, 0', 'shl rax, 1', 'nop'], ans: 0, exp: 'test eax, eax sets ZF=1 iff eax == 0 cleanly.' },
          { q: 'How does jmp differ from call?', opts: ['jmp transfers control without pushing a return address onto the stack', 'jmp saves return IP', 'call ignores rsp', 'Identical'], ans: 0, exp: 'call pushes next rip so ret returns cleanly.' }
        ]
      },
      {
        id: 'asm-stack-abi', step: 4, title: 'Call Stack, Calling Convention & Stack Alignment', chap: 'ABI & Functions',
        subs: ['System V arg regs: rdi,rsi,rdx,rcx,r8,r9', 'push/pop & call/ret', '16-byte alignment'], sum: 'Follow calling conventions cleanly so Assembly functions interoperate with C libraries.', diff: 'Intermediate',
        exp: ['System V AMD64 passes the first 6 integer args in rdi, rsi, rdx, rcx, r8, r9 and returns values in rax.', 'RSP must be 16-byte aligned before issuing call to libc functions.'],
        keys: ['Caller-saved vs callee-saved (rbx, rbp, r12-r15)', 'Preserve 16-byte rsp alignment before call'],
        use: 'Linking Assembly hot loops into C/Rust/Go binaries.',
        code: `; sum(rdi, rsi) -> rax\nlea eax, [rdi + rsi]\nret`, out: `rax = arg1 + arg2`,
        mcqs: [
          { q: 'Under Linux x86-64 System V ABI, which registers pass the first three integer arguments?', opts: ['rdi, rsi, rdx', 'rax, rbx, rcx', 'esp, ebp, esi', 'r12, r13, r14'], ans: 0, exp: 'Memorize: RDI, RSI, RDX, RCX, R8, R9.' },
          { q: 'What does ret execute?', opts: ['Pops top 8-byte return address from [rsp] directly into rip', 'Clears rax', 'Triggers syscall', 'Halts CPU'], ans: 0, exp: 'Matches the address pushed by call.' },
          { q: 'Which trick computes rdi + rsi in one instruction without altering flags?', opts: ['lea rax, [rdi + rsi]', 'imul rax, rdi', 'shl rax, 1', 'push rdi'], ans: 0, exp: 'Load Effective Address (lea) performs pointer arithmetic cleanly without touching RFLAGS.' }
        ]
      },
      {
        id: 'asm-memory-simd', step: 5, title: 'Addressing Modes & Intro to SSE/AVX SIMD Registers', chap: 'Memory & SIMD',
        subs: ['[base + index*scale + disp]', 'xmm0..xmm15', 'Data alignment'], sum: 'Traverse arrays fast with scaled indexed addressing and parallel vector registers.', diff: 'Advanced',
        exp: ['x86 addressing computes [rbx + rcx*4 + 8] directly in hardware for array indexing.', '128-bit XMM / 256-bit YMM registers process 4–8 numbers per clock cycle.'],
        keys: ['Valid scales in x86 addressing are 1, 2, 4, or 8 bytes', 'SIMD processes packed lanes simultaneously'],
        use: 'Video codecs, game physics, and cryptographic primitives.',
        code: `mov eax, [rdi + rcx*4] ; read int32 arr[rcx]`, out: `Loaded arr[rcx]`,
        mcqs: [
          { q: 'In [rdi + rcx*4], which scale factor matches accessing a 64-bit int64_t array element?', opts: ['*8', '*4', '*2', '*16'], ans: 0, exp: 'Each 64-bit integer occupies 8 bytes; x86 scales support 1, 2, 4, 8.' },
          { q: 'Which floating-point / vector register returns double results in x86-64 System V?', opts: ['xmm0', 'rax', 'rsp', 'r15'], ans: 0, exp: 'Floating args and returns use xmm0..xmm7.' },
          { q: 'What distinguishes SIMD execution from scalar execution?', opts: ['Single Instruction operates simultaneously on multiple packed data lanes', 'Skips memory completely', 'Uses half CPU clock', 'Runs interpreted'], ans: 0, exp: 'Single Instruction Multiple Data accelerates loops massively.' }
        ]
      },
      {
        id: 'asm-arm64-compare', step: 6, title: 'ARM64 (Apple Silicon / Mobile) vs x86-64 Basics', chap: 'RISC vs CISC',
        subs: ['Load/Store architecture (ldr/str)', 'x0..x7 arg regs', 'bl & ret (x30 link register)'], sum: 'Contrast RISC ARM64 register conventions with x86-64 stack calls.', diff: 'Intermediate',
        exp: ['ARM64 uses Load/Store architecture: arithmetic operates strictly on registers, never memory operands directly.', 'Function calls store return address in Link Register x30 (lr) via bl instead of pushing onto stack automatically.'],
        keys: ['ARM64 args go in x0..x7', 'bl saves return PC in x30 (LR)'],
        use: 'iOS A-series/M-series native profiling and Android NDK tuning.',
        code: `// ARM64: add(x0, x1) -> x0\nadd x0, x0, x1\nret`, out: `x0 = arg1 + arg2`,
        mcqs: [
          { q: 'Where does ARM64 instruction bl (Branch with Link) store the return address?', opts: ['Register x30 (LR Link Register)', 'On stack [sp] always', 'x0', 'pc + 8 ignored'], ans: 0, exp: 'Leaf functions can return directly via ret without touching stack memory!' },
          { q: 'What does RISC Load/Store mean on ARM64?', opts: ['ALU instructions like add work strictly on registers; ldr/str access memory', 'No stack exists', 'Every instruction reads RAM', 'Registers are 16-bit'], ans: 0, exp: 'Fixed 32-bit instructions simplify decoding cleanly.' },
          { q: 'How many general-purpose 64-bit registers x0..x30 does AArch64 provide?', opts: ['31 general registers (+ xzr zero register / sp)', '8 registers', '4 registers', '128 registers'], ans: 0, exp: 'Generous register file reduces memory spills.' }
        ]
      }
    ],
    projTitle: 'x86-64 Exit Code Calculator (Syscall 60)',
    projCode: `section .text\nglobal _start\n_start:\n  mov rdi, 21\n  add rdi, 21\n  mov rax, 60\n  syscall`,
    projOut: `Process exits with code 42`
  },
  {
    id: 'objective-c',
    patchId: 'objc-messages',
    patchMcqs: [
      { q: 'What syntax invokes a method (message send) on an Objective-C object?', opts: ['[receiver messageWithArg:value]', 'receiver->message(value)', 'receiver.message(value)', 'call(receiver)'], ans: 0, exp: 'Objective-C translates [obj msg:x] into objc_msgSend dynamic dispatch.' },
      { q: 'What happens cleanly if you send any Objective-C message to nil?', opts: ['No-op returning 0/nil safely without crashing (unlike null dereference)', 'Immediate SIGSEGV crash', 'Throws NSException', 'Loops forever'], ans: 0, exp: 'Messaging nil is well-defined no-op in Objective-C.' },
      { q: 'What prefix marks Objective-C Foundation string literals vs C strings?', opts: ['@"hello"', 'u"hello"', '$"hello"', 'f"hello"'], ans: 0, exp: '@"..." creates an NSString* literal.' }
    ],
    lang: 'Objective-C',
    runner: 'simulated',
    topics: [
      {
        id: 'objc-headers-interfaces', step: 2, title: '@interface (.h) & @implementation (.m) Files', chap: 'Classes & Modules',
        subs: ['Header @interface', 'Private extension ()', '@property attributes'], sum: 'Separate public API headers cleanly from implementation details.', diff: 'Beginner',
        exp: ['Objective-C inherits C header separation: .h declares public @interface while .m holds @implementation.', 'Class extensions `@interface Foo ()` inside .m keep internal helpers private.'],
        keys: ['Import Foundation headers using #import (auto include-once)', 'Hide private state inside .m class extension'],
        use: 'Legacy Apple frameworks, React Native iOS native modules, and Flutter iOS plugins.',
        code: `@interface Counter : NSObject\n@property (nonatomic, assign) NSInteger count;\n@end`, out: `Counter interface declared`,
        mcqs: [
          { q: 'How does #import differ from C #include in Objective-C?', opts: ['#import guarantees header is included at most once automatically without manual #ifndef guards', '#import compiles faster JS', '#import only loads Swift', 'Identical'], ans: 0, exp: 'Eliminates circular/double header inclusions cleanly.' },
          { q: 'Which @property attribute avoids expensive lock overhead on UI objects?', opts: ['nonatomic', 'atomic', 'readonly', 'unsafe_unretained'], ans: 0, exp: 'iOS UI code overwhelmingly uses nonatomic for speed.' },
          { q: 'Which @property memory attribute should hold delegates cleanly to avoid ARC retain cycles?', opts: ['weak', 'strong', 'copy', 'retain'], ans: 0, exp: 'weak zeroes automatically when delegate deallocates.' }
        ]
      },
      {
        id: 'objc-arc-memory', step: 3, title: 'ARC (Automatic Reference Counting), strong vs copy & weak', chap: 'Memory Management',
        subs: ['strong vs weak', 'Why NSString uses copy', '__weak typeof(self)'], sum: 'Prevent retain cycles and accidental mutable string sharing under ARC.', diff: 'Intermediate',
        exp: ['Declared NSString* or NSArray* properties use (copy) so passing an NSMutableString cannot mutate your object later unexpectedly!', 'Use __weak typeof(self) weakSelf = self before escaping blocks.'],
        keys: ['Use copy on NSString/NSArray/block properties', 'Break block retain cycles with weakSelf'],
        use: 'Native iOS SDK wrappers and crash-free UIKit bridges.',
        code: `@property (nonatomic, copy) NSString *title;\n// Captures immutable snapshot safely`, out: `Immutable NSString copy`,
        mcqs: [
          { q: 'Why declare NSString *name properties as (copy) instead of (strong)?', opts: ['Protects against caller mutating a passed NSMutableString behind your back', 'Compresses UTF-8', 'Disables ARC', 'Makes property nullable'], ans: 0, exp: 'NSMutableString is a subclass of NSString.' },
          { q: 'What happens to a __weak variable once its referenced object is deallocated under ARC?', opts: ['Automatically set to nil safely', 'Becomes dangling pointer', 'Triggers crash', 'Stays retained'], ans: 0, exp: 'Zeroing weak references eliminate dangling crashes.' },
          { q: 'When does ARC insert retain/release calls?', opts: ['At compile time based on scope & qualifiers', 'Runtime garbage collector scan', 'Manual free() only', 'When simulator closes'], ans: 0, exp: 'Zero runtime stop-the-world GC pauses.' }
        ]
      },
      {
        id: 'objc-blocks-gcd', step: 4, title: 'Blocks (^), Closures & Grand Central Dispatch (GCD)', chap: 'Concurrency',
        subs: ['Block typedefs', 'dispatch_async', 'dispatch_get_main_queue()'], sum: 'Run background image/JSON decoding off main thread with GCD.', diff: 'Intermediate',
        exp: ['Objective-C blocks use caret syntax void (^completion)(BOOL ok).', 'GCD dispatches work cleanly to global background queues and hops back to main queue for UIKit updates.'],
        keys: ['Never update UIViews on background GCD queue', 'Avoid dispatch_sync targeting current serial queue (deadlock!)'],
        use: 'iOS native bridges and audio/video workers.',
        code: `dispatch_async(dispatch_get_main_queue(), ^{\n  NSLog(@"Back on UI thread");\n});`, out: `Back on UI thread`,
        mcqs: [
          { q: 'Which GCD call updates UIKit cleanly from a background thread?', opts: ['dispatch_async(dispatch_get_main_queue(), ^{ ... });', 'dispatch_sync(dispatch_get_global_queue())', 'sleep(1)', 'performSelectorInBackground'], ans: 0, exp: 'Main queue owns UIKit layout & drawing.' },
          { q: 'What deadlock bug occurs if Main Thread runs dispatch_sync(dispatch_get_main_queue(), ...)?', opts: ['Main queue waits for itself to finish -> immediate deadlock!', 'Sorts queue', 'No effect', 'Uses extra RAM'], ans: 0, exp: 'Never dispatch_sync onto the queue already executing your block.' },
          { q: 'What character denotes an Objective-C closure Block type?', opts: ['Caret ^ (e.g., void (^cb)(int))', 'Arrow =>', 'Dollar $', 'Tilde ~'], ans: 0, exp: 'Blocks capture surrounding variables cleanly.' }
        ]
      },
      {
        id: 'objc-categories-protocols', step: 5, title: 'Categories, Protocols & NS_ENUM Nullability Macros', chap: 'Extensibility',
        subs: ['@protocol optional/required', 'Category extensions', 'NS_ASSUME_NONNULL_BEGIN'], sum: 'Bridge Objective-C frameworks cleanly to Swift callers using nullability annotations.', diff: 'Intermediate',
        exp: ['Categories add methods to built-in classes like NSString without subclassing (always prefix category names to avoid collisions).', 'Nonnull annotations turn Objective-C APIs into clean non-optional Swift interfaces.'],
        keys: ['Add nonnull/nullable headers for Swift interoperability', 'Prefix category methods cleanly'],
        use: 'Maintaining CocoaPods libraries bridging Swift & Obj-C.',
        code: `@interface NSString (PulseExt)\n- (BOOL)isBlank;\n@end`, out: `NSString category registered`,
        mcqs: [
          { q: 'Why wrap Objective-C headers in NS_ASSUME_NONNULL_BEGIN/END?', opts: ['Prevents Swift callers from seeing every parameter as implicitly unwrapped Type!', 'Enables ARC', 'Hides methods', 'Disables protocols'], ans: 0, exp: 'Produces crisp Swift non-optional types cleanly.' },
          { q: 'Why prefix Category method names like cp_trimmed instead of generic trimmed?', opts: ['Prevents silent runtime collisions if Apple or another library defines the same method name', 'Faster compilation', 'Mandatory syntax', 'Enables weak refs'], ans: 0, exp: 'Flat Objective-C runtime method table overwrites duplicate category selectors.' },
          { q: 'Which protocol modifier marks delegate callbacks as optional cleanly?', opts: ['@optional', '@nullable', '@weak', '@default'], ans: 0, exp: 'Always verify [delegate respondsToSelector:@selector(...)] before calling optional methods.' }
        ]
      },
      {
        id: 'objc-swift-interop', step: 6, title: 'Swift <-> Objective-C Bridging Headers & Native Modules', chap: 'Interoperability',
        subs: ['Bridging-Header.h', '@objcMembers', 'RCT_EXPORT_MODULE'], sum: 'Expose legacy Objective-C code to Swift and write React Native / Flutter native bridges.', diff: 'Intermediate',
        exp: ['Swift imports Objective-C headers cleanly through <Target>-Bridging-Header.h.', 'React Native native iOS modules export methods to JS cleanly via RCT_EXPORT_METHOD macros.'],
        keys: ['Mark Swift classes/methods @objc to expose back to Objective-C', 'Test interop nullability cleanly'],
        use: 'React Native native plugins and incrementally migrating Obj-C apps to Swift.',
        code: `// Exposing native iOS plugin method\nNSLog(@"Native iOS bridge v%d", 1);`, out: `Native iOS bridge v1`,
        mcqs: [
          { q: 'What file makes Objective-C headers visible inside Swift files in the same Xcode app target?', opts: ['Bridging Header (*-Bridging-Header.h)', 'Info.plist', 'Podfile', 'module.js'], ans: 0, exp: 'Import .h headers inside the Bridging Header cleanly.' },
          { q: 'Which attribute exposes a Swift method cleanly to Objective-C callers?', opts: ['@objc', '@State', '@MainActor', '@available'], ans: 0, exp: 'Bridges Swift declarations to Obj-C dynamic selectors.' },
          { q: 'What Xcode-generated header imports Swift classes inside Objective-C .m files?', opts: ['ProductModuleName-Swift.h', 'SwiftBridge.h', 'Foundation.h', 'UIKit.h'], ans: 0, exp: '#import "MyApp-Swift.h" exposes @objc Swift types cleanly.' }
        ]
      }
    ],
    projTitle: 'Foundation NSDictionary & NSArray Filter Utility',
    projCode: `NSArray *langs = @[@"ObjC", @"Swift", @"C"];\nNSLog(@"%lu", (unsigned long)[langs count]);`,
    projOut: `3`
  },
  {
    id: 'perl',
    patchId: 'perl-regex',
    patchMcqs: [
      { q: 'Which regex binding operator applies a pattern match or substitution s/// against a string?', opts: ['=~', '===', '~>', '->'], ans: 0, exp: '$line =~ /error/i matches and $line =~ s/a/b/g replaces cleanly.' },
      { q: 'What prefix sigils identify scalars, arrays, and hashes in Perl?', opts: ['$scalar, @array, %hash', '#scalar, $array, @hash', 'var, list, map', '&s, *a, %h'], ans: 0, exp: 'Sigils reflect the access context cleanly ($arr[0] yields single scalar).' },
      { q: 'Why always include `use strict; use warnings;` at the top of Perl scripts?', opts: ['Requires explicit my declarations and catches typos/uninitialized values cleanly', 'Enables SQL', 'Compiles C++', 'Disables regex'], ans: 0, exp: 'Prevents silent typo bugs in large scripts.' }
    ],
    lang: 'Perl',
    runner: 'simulated',
    topics: [
      {
        id: 'perl-scalars-hashes', step: 2, title: 'use strict, Scalars, Arrays (@) & Hashes (%)', chap: 'Data Types',
        subs: ['use strict; use warnings;', 'my $x / @arr / %map', 'qq{} & qw()'], sum: 'Organize structured data safely using lexical my variables and Perl sigil rules.', diff: 'Beginner',
        exp: ['Use lexical `my` declarations everywhere under `use strict`.', 'qw(red green blue) creates word arrays cleanly without extra quote marks.'],
        keys: ['Never omit use strict; use warnings;', 'Use $hash{$key} ($ sigil) to look up one value inside %hash'],
        use: 'Unix sysadmin automation, text ETL pipelines, and log processors.',
        code: `use strict; use warnings;\nmy @tags = qw(perl regex cli);\nprint scalar(@tags), "\\n";`, out: `3`,
        mcqs: [
          { q: 'What does qw(alpha beta gamma) produce cleanly?', opts: ['List ("alpha", "beta", "gamma") without typing quotes/commas', 'Hash map', 'Regex object', 'File handle'], ans: 0, exp: 'Quote Words saves boilerplate cleanly.' },
          { q: 'How do you access value for key "port" inside %config hash?', opts: ['$config{"port"}', '%config{"port"}', '@config{"port"}', 'config.port'], ans: 0, exp: 'Single value lookup switches sigil to $ with curly braces.' },
          { q: 'Which operator compares two STRINGS for equality in Perl (not numbers)?', opts: ['eq (numeric uses ==)', '==', '===', '<=>'], ans: 0, exp: 'Numeric == coerces strings like "abc" to 0; use eq/ne for strings!' }
        ]
      },
      {
        id: 'perl-substitutions-captures', step: 3, title: 'Regex Captures ($1, $2), Lookarounds & s///g', chap: 'Regex Mastery',
        subs: ['Capture groups ($1, $2)', 'Modifiers /i /g /x', 'Named captures (?<name>...)'], sum: 'Extract structured log fields concisely using native Perl regular expressions.', diff: 'Intermediate',
        exp: ['Modifiers like /x allow whitespace and comments inside complex regular expressions for readability.', 'Use s/\s+/ /g cleanly to normalize whitespace.'],
        keys: ['Use /x on complex patterns for readability', 'Always verify match success before reading $1'],
        use: 'Access log parsing, data sanitization, and bioinformatics.',
        code: `my $log = "STATUS=200 MS=14";\nif ($log =~ /STATUS=(\\d+)/) { print "Code: $1\\n"; }`, out: `Code: 200`,
        mcqs: [
          { q: 'In Perl, what happens if you read $1 after a regex match FAILED?', opts: ['$1 keeps stale value from a PREVIOUS successful match!', 'Reset to undef always', 'Throws error', 'Becomes 0'], ans: 0, exp: 'Only read $1/$2 inside if (/.../) block that succeeded.' },
          { q: 'Which regex flag matches globally across ALL occurrences rather than stopping at first?', opts: ['/g', '/i', '/m', '/x'], ans: 0, exp: '/g global flag processes every match.' },
          { q: 'What does /x modifier allow inside a regex pattern?', opts: ['Ignored literal whitespace and # comments for readable formatting', 'Binary hex', 'Case insensitivity', 'Dot matches newline'], ans: 0, exp: 'Turns cryptic one-line patterns into readable blocks cleanly.' }
        ]
      },
      {
        id: 'perl-subroutines-refs', step: 4, title: 'Subroutines (@_), References & Nested Structures', chap: 'Functions & Refs',
        subs: ['sub fn { my ($a) = @_; }', '\\@arr references', '$ref->[0]'], sum: 'Pass arrays/hashes cleanly into subroutines using references without flattening.', diff: 'Intermediate',
        exp: ['Perl flattens arguments into @_ list, so passing multiple arrays requires references \\@a, \\%b.', 'Arrow -> dereferences nested array refs ($row->[0]) and hash refs ($user->{name}).'],
        keys: ['Unpack args cleanly: my ($a, $b) = @_;', 'Pass large hashes/arrays as references \\%map'],
        use: 'Nested JSON/YAML configs and modular Perl tools.',
        code: `sub add { my ($a, $b) = @_; return $a + $b; }\nprint add(10, 15), "\\n";`, out: `25`,
        mcqs: [
          { q: 'Where do passed arguments arrive inside any Perl sub?', opts: ['Special array @_', 'arguments object', '$args', 'ARGV always'], ans: 0, exp: 'Unpack with my ($x, $y) = @_; or shift.' },
          { q: 'Why pass \\%map (hash reference) instead of %map to a sub expecting two separate structures?', opts: ['Raw lists/hashes flatten into a single @_ array unless passed by reference', 'References encrypt keys', 'Hashes cannot pass at all', 'Sub skips return'], ans: 0, exp: 'References preserve nested shapes cleanly.' },
          { q: 'How do you access key "id" from hash reference $row = { id => 7 }?', opts: ['$row->{id}', '$row[id]', '$row.id', '%row->{id}'], ans: 0, exp: 'Dereference hash refs with ->{key}.' }
        ]
      },
      {
        id: 'perl-files-oneliners', step: 5, title: 'Safe File I/O (open 3-Arg), Chomp & Shell One-Liners', chap: 'File Processing',
        subs: ['open(my $fh, "<", $file)', 'chomp()', 'perl -ne / -pe flags'], sum: 'Process gigabyte text logs line-by-line safely using 3-argument open and chomp.', diff: 'Elementary',
        exp: ['3-argument open($fh, "<", $path) avoids shell injection vulnerabilities cleanly.', 'chomp() strips trailing platform newline without risking stripping non-newline chars.'],
        keys: ['Always use 3-arg lexical filehandles + or die $!', 'Streaming while (<$fh>) stays O(1) memory'],
        use: 'Log filtering, CSV ETL cleanup, and CI release checks.',
        code: `my $line = "hello\\n";\nchomp($line);\nprint "[$line]\\n";`, out: `[hello]`,
        mcqs: [
          { q: 'Why is 3-argument open(my $fh, "<", $path) safer than 2-argument open(FH, $path)?', opts: ['Separates mode "<" from filename so filenames with > or | cannot execute shell commands', 'Doubles SSD read speed', 'Compresses UTF-8', 'Auto closes globally'], ans: 0, exp: 'Modern Perl forbids 2-arg open on untrusted filenames.' },
          { q: 'How does chomp($s) differ from chop($s)?', opts: ['chomp removes only trailing record separator ($/); chop blindly cuts the last character', 'chop removes newline only', 'chomp uppercases', 'Identical'], ans: 0, exp: 'Never use chop when chomp is intended cleanly.' },
          { q: 'Which flag lets Perl act like sed streaming every input line through a script cleanly?', opts: ['perl -pe "s/foo/bar/g"', 'perl -check', 'perl -strict', 'perl -run'], ans: 0, exp: '-p wraps loop reading lines and printing $_ cleanly.' }
        ]
      },
      {
        id: 'perl-cpan-testing', step: 6, title: 'CPAN Modules, JSON & Test::More Unit Testing', chap: 'Ecosystem & QA',
        subs: ['JSON::PP built-in', 'Test::More ok/is', 'cpanm'], sum: 'Serialize structured JSON and validate scripts with built-in TAP test suites.', diff: 'Intermediate',
        exp: ['Core Perl ships JSON::PP out of the box alongside Test::More for standard TAP (Test Anything Protocol) assertions.', 'cpanm installs community modules cleanly.'],
        keys: ['Run prove t/ to execute .t test suites cleanly', 'JSON::PP requires zero external dependencies'],
        use: 'Enterprise build scripts and automated regression suites.',
        code: `use Test::More tests => 1;\nis(2 + 2, 4, 'math holds');`, out: `1..1\nok 1 - math holds`,
        mcqs: [
          { q: 'What test protocol does Test::More emit natively?', opts: ['TAP (Test Anything Protocol)', 'SOAP XML', 'SQLite table', 'GraphQL'], ans: 0, exp: 'Command `prove` parses TAP streams across .t files cleanly.' },
          { q: 'Which JSON module comes bundled cleanly in core Perl 5.14+?', opts: ['JSON::PP', 'JSON::NPM', 'YAML::Core', 'CSV::Simple'], ans: 0, exp: 'Zero third-party installs needed for JSON encoding/decoding.' },
          { q: 'Which variable holds OS error string when open() fails (or die $!)?', opts: ['$!', '$1', '@_', '$.'], ans: 0, exp: '$! reports exact errno message cleanly.' }
        ]
      }
    ],
    projTitle: 'Log Error Frequency Extractor in Perl',
    projCode: `use strict; use warnings;\nmy %err = (404 => 2, 500 => 1);\nprint "500=$err{500}\\n";`,
    projOut: `500=1`
  },
  {
    id: 'lua',
    patchId: 'lua-tables',
    patchMcqs: [
      { q: 'What index do standard Lua array tables start at by convention?', opts: ['1 (1-based indexing)', '0', '-1', 'Depends on table size'], ans: 0, exp: 'Lua length operator #t counts consecutive integer keys starting from 1!' },
      { q: 'Which unified data structure in Lua represents arrays, dictionaries, objects, and modules?', opts: ['table {}', 'vector', 'object', 'struct'], ans: 0, exp: 'Tables are Lua sole flexible associative/sequence structure.' },
      { q: 'Are variables created inside Lua functions global or local unless local keyword is added?', opts: ['Global by default! Always write local x = ...', 'Local by default', 'Immutable', 'Stack nil'], ans: 0, exp: 'Forgetting `local` pollutes _G global table silently.' }
    ],
    lang: 'Lua',
    runner: 'simulated',
    topics: [
      {
        id: 'lua-locals-loops', step: 2, title: 'Lexical local Scope, Strings & Loops (ipairs vs pairs)', chap: 'Core Syntax',
        subs: ['local keyword', 'ipairs vs pairs', 'Concatenation ..'], sum: 'Keep scopes clean and iterate 1-indexed arrays vs arbitrary hash tables correctly.', diff: 'Beginner',
        exp: ['Use ipairs(t) for ordered array sequences 1..#t stopping at nil holes, and pairs(t) for all dictionary key-value pairs.', 'String concatenation uses .. rather than +.'],
        keys: ['Always prefix local on variables and helper functions', 'Logical not is ~= (not !=)'],
        use: 'Roblox Luau scripts, Love2D games, Neovim plugins, and Redis Lua scripts.',
        code: `local items = {"a", "b", "c"}\nfor i, v in ipairs(items) do\n  print(i .. ":" .. v)\nend`, out: `1:a\n2:b\n3:c`,
        mcqs: [
          { q: 'Which Lua comparison operator tests "not equal"?', opts: ['~=', '!=', '<>', 'not='], ans: 0, exp: 'Lua uses ~= for inequality cleanly.' },
          { q: 'How does ipairs(t) differ from pairs(t)?', opts: ['ipairs iterates sequential integer keys 1,2,3.. stopping at nil; pairs visits all arbitrary keys in unspecified order', 'pairs sorts alphabetically', 'ipairs starts at 0', 'Identical'], ans: 0, exp: 'Always pick ipairs for ordered arrays.' },
          { q: 'Which Lua value besides nil evaluates as falsy in an if condition?', opts: ['Only false (0 and "" are TRUTHY in Lua!)', '0 and ""', 'Empty table {}', 'NaN'], ans: 0, exp: 'Only false and nil are falsy in Lua — 0 and "" are truthy!' }
        ]
      },
      {
        id: 'lua-closures-modules', step: 3, title: 'First-Class Functions, Closures & Module Pattern', chap: 'Functions',
        subs: ['Multiple return values', 'Closures', 'return M modules'], sum: 'Leverage multiple return values and lightweight modules cleanly.', diff: 'Elementary',
        exp: ['Lua functions natively return multiple values without tuple wrappers (local ok, val = parse(s)).', 'Modules create a local table M = {} and finish with return M.'],
        keys: ['Use multiple return values (ok, err) cleanly', 'Return module table M at bottom of file'],
        use: 'Neovim config modules, OpenResty Nginx handlers, and game engines.',
        code: `local function minmax(a, b)\n  if a < b then return a, b else return b, a end\nend\nlocal lo, hi = minmax(9, 4)\nprint(lo, hi)`, out: `4\t9`,
        mcqs: [
          { q: 'What is true about return a, b in Lua?', opts: ['Natively returns multiple values without creating heap tuples', 'Syntax error', 'Returns array table always', 'Discards a'], ans: 0, exp: 'Fast and idiomatic for error pairs cleanly.' },
          { q: 'In Lua require("mymod"), what should mymod.lua return cleanly?', opts: ['A local module table M', 'Nothing (globals only)', 'exit(0)', 'String path'], ans: 0, exp: 'Modern Lua avoids polluting _G module globals.' },
          { q: 'What does #arr compute on an array table containing nil holes like {1, nil, 3}?', opts: ['Undefined border boundary; keep arrays contiguous or track explicit n', 'Always 3', 'Throws Error', 'Always 0'], ans: 0, exp: 'Avoid sparse nil holes inside # sequence arrays.' }
        ]
      },
      {
        id: 'lua-metatables-oop', step: 4, title: 'Metatables (__index), Colon (:) & Lightweight OOP', chap: 'Metaprogramming',
        subs: ['setmetatable', '__index lookup fallback', 'obj:method() implicit self'], sum: 'Implement clean prototypes, classes, and operator overloading with Metatables.', diff: 'Intermediate',
        exp: ['Calling obj:speak() passes obj automatically as the first argument self.', 'Setting __index = Prototype creates memory-efficient prototype inheritance in ~5 lines!'],
        keys: ['Use colon : when defining AND calling instance methods', 'Don’t mix dot . and colon : calls accidentally'],
        use: 'Custom Vector2 operators, game Entity classes, and Neovim Lua plugins.',
        code: `local Pet = {}; Pet.__index = Pet\nfunction Pet.new(n) return setmetatable({name=n}, Pet) end\nfunction Pet:hi() return "Hi " .. self.name end\nprint(Pet.new("Lua"):hi())`, out: `Hi Lua`,
        mcqs: [
          { q: 'What does defining function Player:hit(dmg) supply implicitly?', opts: ['Hidden first parameter named self', 'Static global Player', 'Weak table ref', 'Nil fallback'], ans: 0, exp: 'Colon sugar simplifies OOP cleanly.' },
          { q: 'Which metamethod triggers whenever accessing a missing key on a table?', opts: ['__index', '__newindex', '__call', '__len'], ans: 0, exp: 'Powers prototype inheritance and default properties cleanly.' },
          { q: 'What bug occurs if you define obj:move() with colon but mistakenly call obj.move() with a dot?', opts: ['self arrives as nil instead of obj, crashing when accessing self.x', 'Works identically', 'Moves twice', 'Compile error'], ans: 0, exp: 'Always match colon definition with colon invocation!' }
        ]
      },
      {
        id: 'lua-coroutines-error', step: 5, title: 'Coroutines, pcall Protected Calls & Memory Tuning', chap: 'Control & Safety',
        subs: ['coroutine.create / yield / resume', 'pcall / xpcall', 'collectgarbage'], sum: 'Write non-blocking cooperative state machines and catch runtime errors cleanly.', diff: 'Intermediate',
        exp: ['pcall(fn, arg) executes fn safely and returns (true, result) or (false, errorMsg) like try/catch.', 'Lua coroutines yield execution explicitly cleanly for frame-by-frame game cutscenes without OS threads.'],
        keys: ['Wrap untrusted calls in pcall', 'Coroutines yield cooperatively without preemptive locks'],
        use: 'Game AI behavior trees, dialogue sequences, and Redis atomic Lua scripts.',
        code: `local ok, res = pcall(function() return 10 / 2 end)\nprint(ok, res)`, out: `true\t5`,
        mcqs: [
          { q: 'What does pcall(fn) return when fn calls error("boom")?', opts: ['false, errorMessage cleanly without aborting script', 'true, nil', 'Crashes Lua VM immediately', 'nil'], ans: 0, exp: 'Protected call works like try/catch.' },
          { q: 'Are Lua coroutines true multi-core parallel OS threads?', opts: ['No, cooperative single-thread coroutines yielding explicitly via yield/resume', 'Yes, kernel threads', 'Requires Mutex', 'JS Promises alias'], ans: 0, exp: 'Deterministic cooperative execution eliminates data races.' },
          { q: 'Why pre-local standard math functions like local sin = math.sin inside 60fps tight Lua game loops?', opts: ['Fast local register slot access skips global + table hash lookups', 'Required syntax', 'Fixes floating precision', 'Reduces RAM'], ans: 0, exp: 'Classic LuaJIT / game optimization.' }
        ]
      },
      {
        id: 'lua-embed-capi', step: 6, title: 'Embedding Lua: Redis Eval, Nginx & Host Interop', chap: 'Embedding',
        subs: ['KEYS / ARGV in Redis', 'Sandboxed globals', 'Host C Stack'], sum: 'Understand why Lua dominates embedded scripting across Nginx, Redis, and games.', diff: 'Intermediate',
        exp: ['Tiny ~300KB C runtime footprint allows embedding sandboxed Lua scripts cleanly directly inside Redis and game engines.', 'Redis executes EVAL scripts atomically without race conditions.'],
        keys: ['Pass all dynamic keys via KEYS[] in Redis Lua for cluster safety', 'Keep embedded scripts fast and deterministic'],
        use: 'Redis atomic rate limiters, Neovim config, and Roblox/WoW addons.',
        code: `-- Simulate Redis atomic limit check\nlocal hits = 3\nprint(hits <= 5 and "ALLOW" or "BLOCK")`, out: `ALLOW`,
        mcqs: [
          { q: 'Why does Redis guarantee atomicity for an entire Lua EVAL script?', opts: ['Redis runs single-threaded command execution without interleaving other commands mid-script', 'Starts two transactions', 'Uses JVM lock', 'Saves RDB first'], ans: 0, exp: 'Atomic compare-and-increment rate limiters become trivial cleanly.' },
          { q: 'What ternary-like idiom works in Lua cleanly when the true branch is non-falsy?', opts: ['cond and valA or valB', 'cond ? valA : valB', 'if(cond, a, b)', 'cond -> a | b'], ans: 0, exp: 'Careful: if valA can be false/nil, use explicit if/else!' },
          { q: 'When Lua embeds inside C/C++, how do host C functions exchange values safely with Lua?', opts: ['Via a virtual LIFO Lua Stack (lua_push* / lua_to*)', 'Raw global pointers', 'JSON strings only', 'Named pipes'], ans: 0, exp: 'Stack abstraction keeps Lua GC safe across C boundaries.' }
        ]
      }
    ],
    projTitle: 'Metatable Vector2D Calculator in Lua',
    projCode: `local Vec = {}; Vec.__index = Vec\nfunction Vec.__add(a, b) return setmetatable({x=a.x+b.x, y=a.y+b.y}, Vec) end\nlocal v = setmetatable({x=1,y=2}, Vec) + setmetatable({x=3,y=4}, Vec)\nprint(v.x, v.y)`,
    projOut: `4\t6`
  }
];

for (const item of EXTRA_SYSTEMS_SPECS) {
  MOBILE_SCRIPTS_COMPLETIONS[item.id] = {
    lessonPatches: {
      [item.patchId]: {
        assessments: buildAssessments(item.patchId, item.patchMcqs)
      }
    },
    extraModules: [
      buildCompactModule(
        `${item.id}-m2-deep`,
        item.modTitle,
        item.modDesc,
        item.lang,
        item.runner,
        item.topics.map((t) => ({
          id: t.id,
          stepNumber: t.step,
          title: t.title,
          chapterTitle: t.chap,
          subtopics: t.subs,
          shortSummary: t.sum,
          difficulty: t.diff,
          explanation: t.exp,
          keyTakeaways: t.keys,
          realWorldUse: t.use,
          code: t.code,
          expectedOutput: t.out,
          mcqs: t.mcqs
        }))
      )
    ],
    projects: [
      {
        id: `${item.id}-proj-1`,
        title: item.projectTitle,
        difficulty: 'Intermediate',
        overview: `Practical ${item.lang} capstone applying the track fundamentals in real-world style.`,
        objectives: [`Apply core ${item.lang} idioms cleanly`, 'Verify deterministic output'],
        requiredConcepts: item.topics.slice(0, 3).map((t) => t.title),
        steps: ['Review template logic', 'Run or type code accurately', 'Extend with edge cases'],
        sourceCode: item.projectCode,
        expectedResult: item.projectOut,
        explanation: `Demonstrates idiomatic ${item.lang} structure verified against expected output.`,
        extensions: ['Add unit test assertions', 'Refactor into reusable module'],
        languageLabel: item.lang
      }
    ]
  };
}

for (const item of EXTRA_SYSTEMS_REST) {
  MOBILE_SCRIPTS_COMPLETIONS[item.id] = {
    lessonPatches: {
      [item.patchId]: {
        assessments: buildAssessments(item.patchId, item.patchMcqs)
      }
    },
    extraModules: [
      buildCompactModule(
        `${item.id}-m2-deep`,
        `Module 2: Core ${item.lang} Mastery`,
        `Complete structured learning path for ${item.lang} syntax, idioms, safety, and workflows.`,
        item.lang,
        item.runner,
        item.topics.map((t) => ({
          id: t.id,
          stepNumber: t.step,
          title: t.title,
          chapterTitle: t.chap,
          subtopics: t.subs,
          shortSummary: t.sum,
          difficulty: t.diff,
          explanation: t.exp,
          keyTakeaways: t.keys,
          realWorldUse: t.use,
          code: t.code,
          expectedOutput: t.out,
          mcqs: t.mcqs
        }))
      )
    ],
    projects: [
      {
        id: `${item.id}-proj-1`,
        title: item.projTitle,
        difficulty: 'Intermediate',
        overview: `Hands-on ${item.lang} project applying core track skills.`,
        objectives: [`Build practical ${item.lang} module`, 'Verify output'],
        requiredConcepts: item.topics.slice(0, 3).map((t) => t.title),
        steps: ['Implement logic cleanly', 'Verify edge cases', 'Extend capabilities'],
        sourceCode: item.projCode,
        expectedResult: item.projOut,
        explanation: `Practical reference pattern in ${item.lang}.`,
        extensions: ['Add tests', 'Handle error inputs'],
        languageLabel: item.lang
      }
    ]
  };
}
